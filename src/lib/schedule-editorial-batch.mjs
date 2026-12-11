import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Readable } from 'node:stream';
import { marked } from 'marked';
import { parse } from 'yaml';

export async function scheduleEditorialBatch({ root, dataDirectory, byFilename, occupiedDays, publicationDay, manageArticles }, followUp = false) {
  const receiptPath = join(dataDirectory, followUp ? '.editorial-scheduled-fat-2026.json' : '.editorial-scheduled-december-2026.json');
  const receipt = await readFile(receiptPath, 'utf8').then(JSON.parse).catch(error => {
    if (error.code !== 'ENOENT') throw error;
    return null;
  });
  if (receipt) return receipt;

  const editorial = join(root, 'editorial');
  const slugs = followUp ? ['checklist-fat-panel-blokset'] : JSON.parse(await readFile(join(editorial, 'antrean-desember-2026.json'), 'utf8'));
  const drafts = await Promise.all(slugs.map(async slug => {
    if (!/^[a-z0-9-]+$/.test(slug)) throw new Error('Slug antrean tidak valid');
    const [, yaml, body] = (await readFile(join(editorial, 'draf', slug + '.md'), 'utf8')).split(/^---[ \t]*$/m);
    const { title, description, cover, coverAlt, status, slug: draftSlug } = parse(yaml);
    if (slug !== draftSlug || status !== 'draf' || !title || !description || !cover || !coverAlt || !body?.trim()) {
      throw new Error('Draf antrean tidak lengkap: ' + slug);
    }
    return { title, description, cover, coverAlt, slug, html: marked.parse(body) };
  }));
  const result = { added: 0, existing: 0, first: null, last: null };
  let slot = Date.parse('2026-12-12T08:00:00+07:00');
  for (const draft of drafts) {
    // Keep articles and decisions already recorded by the production editor.
    const filename = draft.slug + '.json';
    const previous = byFilename.get(filename)?.article;
    if (previous && (!followUp || !previous.unpublishedAt || !await matchesSeed(root, filename, previous))) {
      result.existing++;
      continue;
    }
    while (slot <= Date.now() || occupiedDays.has(publicationDay.format(new Date(slot)))) slot += 86_400_000;
    const publishAt = new Date(slot).toISOString();
    const request = Readable.from([Buffer.from(JSON.stringify({
      action: 'schedule', ...draft, version: previous?.updatedAt ?? previous?.publishedAt, author: 'Simetri BlokSeT Panel', publishAt,
    }))]);
    request.method = 'POST';
    request.headers = { host: 'localhost', origin: 'http://localhost', 'content-type': 'application/json' };
    let statusCode;
    let responseBody;
    await manageArticles(request, {
      writeHead(code) { statusCode = code; },
      end(body) { responseBody = body; },
    });
    if (statusCode !== (previous ? 200 : 201)) throw new Error('Gagal menjadwalkan ' + draft.slug + ': ' + responseBody);
    occupiedDays.add(publicationDay.format(new Date(slot)));
    result.added++;
    result.first ??= publishAt;
    result.last = publishAt;
  }
  await writeFile(receiptPath, JSON.stringify(result) + '\n', { flag: 'wx' });
  return result;
}

async function matchesSeed(root, filename, previous) {
  const seed = JSON.parse(await readFile(join(root, 'src', 'published', filename), 'utf8'));
  return ['slug', 'title', 'description', 'cover', 'coverAlt', 'author', 'html'].every(key => previous[key] === seed[key]);
}
