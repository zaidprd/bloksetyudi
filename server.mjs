import { createServer } from 'node:http';
import { createHash, randomUUID } from 'node:crypto';
import { constants } from 'node:fs';
import { copyFile, mkdir, readFile, rename, rm } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import sirv from 'sirv';
import { handler } from './dist/server/entry.mjs';
import { createArticleHandler } from './src/lib/local-publishing.mjs';
import { editorialArticleSlugs } from './src/data/editorial-articles.mjs';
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

const serveAssets = sirv(join(root, 'dist', 'client'), { etag: true, extensions: ['html'] });
const serveMedia = sirv(mediaDirectory, { dev: true, etag: true, extensions: [] });
const manageArticles = createArticleHandler({ root, directory, mediaDirectory });

function serve(req, res, privateAdmin) {
  const path = new URL(req.url, 'http://localhost').pathname;
  const isAdmin = /^\/admin(?:\/|$)/.test(path) || path === '/__local-publish';
  if (isAdmin && !privateAdmin) {
    res.writeHead(404);
    return res.end('Not found');
  }
  if (path === '/__local-publish') return void manageArticles(req, res);
  if (path.startsWith('/uploads/articles/')) {
    req.url = req.url.slice('/uploads/articles'.length);
    return serveMedia(req, res, () => { res.writeHead(404); res.end('Not found'); });
  }
  serveAssets(req, res, () => handler(req, res, () => { res.writeHead(404); res.end('Not found'); }));
}

for (const [port, privateAdmin] of [[Number(process.env.PORT || 4321), false], [Number(process.env.ADMIN_PORT || 4322), true]]) {
  const host = process.env.SIMETRI_BIND_HOST || '127.0.0.1';
  createServer((req, res) => serve(req, res, privateAdmin)).listen(port, host, () => {
    console.log((privateAdmin ? 'Private admin' : 'Public website') + ' listening on port ' + port);
  });
}
