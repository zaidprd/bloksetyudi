import { createServer } from 'node:http';
import { createHash, randomUUID } from 'node:crypto';
import { constants } from 'node:fs';
import { copyFile, mkdir, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import sirv from 'sirv';
import { handler } from './dist/server/entry.mjs';
import { createArticleHandler } from './src/lib/local-publishing.mjs';
import { scheduleEditorialBatch } from './src/lib/schedule-editorial-batch.mjs';
import { approvedEditorialSlugs, editorialArticleSlugs, suspendedEditorialSlugs } from './src/data/editorial-articles.mjs';
import { editorialDraftBaselines } from './src/data/editorial-draft-baselines.mjs';

const root = process.cwd();
const dataDirectory = resolve(process.env.SIMETRI_DATA_DIR || './data');
const directory = join(dataDirectory, 'published');
const mediaDirectory = join(dataDirectory, 'uploads');
process.env.SIMETRI_DATA_DIR = dataDirectory;
await Promise.all([mkdir(directory, { recursive: true }), mkdir(mediaDirectory, { recursive: true })]);

// Preserve articles that have already been edited or withdrawn from the admin.
const initialArticles = ['panel-listrik', 'perbedaan-lvmdp-mdp-sdp', ...editorialArticleSlugs];
for (const slug of initialArticles) {
  const filename = slug + '.json';
  const seed = join(root, 'src', 'published', filename);
  const destination = join(directory, filename);
  try {
    await copyFile(seed, destination, constants.COPYFILE_EXCL);
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    const baseline = editorialDraftBaselines[slug];
    if (!baseline) continue;
    const existing = (await readFile(destination, 'utf8')).replace(/\r\n/g, '\n');
    // Only replace the unchanged first draft. Keep admin edits and publication state.
    if (createHash('sha256').update(existing).digest('hex') !== baseline) continue;
    const pending = destination + '.' + randomUUID() + '.tmp';
    try {
      await copyFile(seed, pending, constants.COPYFILE_EXCL);
      await rename(pending, destination);
    } finally {
      await rm(pending, { force: true });
    }
  }
}

// Assign a publication slot only to the editorial seeds approved for this batch.
// A changed fingerprint means the admin already owns that article's schedule or content.
const publicationDay = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta', dateStyle: 'short' });
const articleFiles = (await readdir(directory)).filter(name => name.endsWith('.json'));
const savedArticles = await Promise.all(articleFiles.map(async filename => {
  const raw = (await readFile(join(directory, filename), 'utf8')).replace(/\r\n/g, '\n');
  return [filename, { raw, article: JSON.parse(raw) }];
}));
const byFilename = new Map(savedArticles);
const now = Date.now();
const updatedAt = new Date(now).toISOString();
async function saveEditorialArticle(filename, article) {
  const destination = join(directory, filename);
  const pending = destination + '.' + randomUUID() + '.tmp';
  try {
    await writeFile(pending, JSON.stringify(article, null, 2) + '\n', { flag: 'wx' });
    await rename(pending, destination);
  } finally {
    await rm(pending, { force: true });
  }
}

const editorialHoldMarker = join(dataDirectory, '.editorial-hold-december-length-review');
const holdApplied = await readFile(editorialHoldMarker, 'utf8').catch(error => {
  if (error.code !== 'ENOENT') throw error;
  return '';
});
if (!holdApplied) {
  for (const slug of suspendedEditorialSlugs) {
    const filename = slug + '.json';
    const saved = byFilename.get(filename);
    if (!saved || saved.article.unpublishedAt || !(Date.parse(saved.article.publishedAt) > now)) continue;
    saved.article = { ...saved.article, unpublishedAt: updatedAt, updatedAt };
    await saveEditorialArticle(filename, saved.article);
  }
  await writeFile(editorialHoldMarker, updatedAt + '\n');
}

// Replace the prior checklist text only when it still matches the seeded content.
const checklistSlug = approvedEditorialSlugs[0];
const checklistFilename = checklistSlug + '.json';
const checklist = byFilename.get(checklistFilename);
const checklistSeed = (await readFile(join(root, 'src', 'published', checklistFilename), 'utf8')).replace(/\r\n/g, '\n');
if (checklist) {
  const { publishedAt, updatedAt: previousUpdate, unpublishedAt, ...content } = checklist.article;
  const fingerprint = createHash('sha256').update(JSON.stringify(content)).digest('hex');
  if (fingerprint === '1d69d68f4283020ecd5f99b16d7cd75c9ac2de1bf9580968ac6e5dd8a613782c') {
    const { html } = JSON.parse(checklistSeed);
    checklist.article = { ...checklist.article, html, updatedAt };
    checklist.raw = checklistSeed;
    await saveEditorialArticle(checklistFilename, checklist.article);
  }
}

const occupiedDays = new Set(savedArticles.flatMap(([, { article }]) =>
  !article.unpublishedAt && Number.isFinite(Date.parse(article.publishedAt))
    ? [publicationDay.format(new Date(article.publishedAt))]
    : []));
let slot = Date.parse('2026-12-08T08:00:00+07:00');
for (const slug of approvedEditorialSlugs) {
  const filename = slug + '.json';
  const saved = byFilename.get(filename);
  if (!saved?.article.unpublishedAt) continue;
  const reviewed = createHash('sha256').update(checklistSeed).digest('hex');
  if (createHash('sha256').update(saved.raw).digest('hex') !== reviewed) continue;
  while (slot <= now || occupiedDays.has(publicationDay.format(new Date(slot)))) slot += 86_400_000;

  const publishedAt = new Date(slot).toISOString();
  const { unpublishedAt, ...draft } = saved.article;
  await saveEditorialArticle(filename, { ...draft, publishedAt, updatedAt });
  occupiedDays.add(publicationDay.format(new Date(slot)));
}

const serveAssets = sirv(join(root, 'dist', 'client'), { etag: true, extensions: ['html'] });
const serveMedia = sirv(mediaDirectory, { dev: true, etag: true, extensions: [] });
const manageArticles = createArticleHandler({ root, directory, mediaDirectory });
const batchOptions = { root, dataDirectory, byFilename, occupiedDays, publicationDay, manageArticles };
const editorialBatch = await scheduleEditorialBatch(batchOptions);
const fatBatch = await scheduleEditorialBatch(batchOptions, true);

function serve(req, res, privateAdmin) {
  const requestUrl = new URL(req.url, 'http://localhost');
  const path = requestUrl.pathname;
  const isAdmin = /^\/admin(?:\/|$)/.test(path) || path === '/__local-publish';
  if (isAdmin && !privateAdmin) {
    res.writeHead(404);
    return res.end('Not found');
  }
  const host = req.headers.host?.toLowerCase();
  if (!privateAdmin && (host === 'www.simetribloksetpanel.com' || host === 'www.simetribloksetpanel.com:443' || host === 'www.simetribloksetpanel.com:80')) {
    res.writeHead(308, {
      Location: 'https://simetribloksetpanel.com' + path + requestUrl.search,
    });
    return res.end();
  }
  if (path === '/__local-publish') return void manageArticles(req, res);
  if (path.startsWith('/uploads/articles/')) {
    req.url = req.url.slice('/uploads/articles'.length);
    return serveMedia(req, res, () => { res.writeHead(404); res.end('Not found'); });
  }
  if (!privateAdmin && path === '/sitemap-0.xml') {
    res.setHeader('Simetri-Editorial-Batch', 'december-2026; added=' + editorialBatch.added + '; existing=' + editorialBatch.existing + '; fat-added=' + fatBatch.added);
  }
  serveAssets(req, res, () => handler(req, res, () => { res.writeHead(404); res.end('Not found'); }));
}

for (const [port, privateAdmin] of [[Number(process.env.PORT || 4321), false], [Number(process.env.ADMIN_PORT || 4322), true]]) {
  const host = process.env.SIMETRI_BIND_HOST || '127.0.0.1';
  createServer((req, res) => serve(req, res, privateAdmin)).listen(port, host, () => {
    console.log((privateAdmin ? 'Private admin' : 'Public website') + ' listening on port ' + port);
  });
}
