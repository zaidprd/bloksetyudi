import { createHash, randomUUID } from 'node:crypto';
import { link, mkdir, readFile, readdir, rename, unlink, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sanitizeHtml from 'sanitize-html';

const maxRequestBytes = 8 * 1024 * 1024;
const maxImageBytes = 1024 * 1024;
const jakartaDay = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta', dateStyle: 'short' });

function fail(status, message) {
  throw Object.assign(new Error(message), { status });
}

async function readPayload(request) {
  let size = 0;
  const chunks = [];
  for await (const chunk of request) {
    size += chunk.length;
    if (size > maxRequestBytes) fail(413, 'Draf terlalu besar untuk diterbitkan.');
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { fail(400, 'Data artikel tidak valid.'); }
}

function text(value, limit) {
  return typeof value === 'string' ? value.trim().slice(0, limit) : '';
}

function officeLink(href) {
  try {
    const { hostname } = new URL(href, 'https://simetribloksetpanel.com');
    return hostname === 'simetriputra.co.id' || hostname.endsWith('.simetriputra.co.id');
  } catch { return true; }
}

// Keep editorial links on this site or on reference domains.
function allowedArticleLink(href) {
  try {
    const url = new URL(href, 'https://simetribloksetpanel.com');
    if (!['https:', 'http:'].includes(url.protocol)) return false;
    const allowedDomains = ['simetribloksetpanel.com', 'se.com', 'schneider-electric.com', 'wikipedia.org', 'esdm.go.id'];
    return allowedDomains.some(domain => url.hostname === domain || url.hostname.endsWith('.' + domain));
  } catch { return false; }
}

export function createArticleHandler({ root, directory, mediaDirectory, logger = console }) {
  const pending = new Set();
  let scheduling = false;
  return async (req, res) => {
    const respond = (status, body) => {
      res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(body));
    };
    let activeSlug;
    let ownsSchedule = false;
    try {
      const host = req.headers.host ?? '';
      if (req.method !== 'POST') return respond(405, { message: 'Gunakan tombol Terbitkan lokal.' });
      if (!/^(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/.test(host) ||
          req.headers.origin !== 'http://' + host ||
          !req.headers['content-type']?.startsWith('application/json')) {
        return respond(403, { message: 'Terbitkan lokal hanya tersedia dari admin di localhost.' });
      }
      const input = await readPayload(req);
      const action = input?.action ?? 'create';
      await mkdir(directory, { recursive: true });
      if (action === 'list') {
        const files = (await readdir(directory)).filter(name => name.endsWith('.json'));
        const articles = await Promise.all(files.map(async name => {
          const { slug, title, publishedAt, updatedAt, unpublishedAt } = JSON.parse(await readFile(join(directory, name), 'utf8'));
          return { slug, title, publishedAt, updatedAt, unpublishedAt };
        }));
        return respond(200, { articles: articles.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)) });
      }
      if (!['create', 'open', 'update', 'unpublish', 'schedule', 'cancelSchedule'].includes(action)) fail(400, 'Tindakan tidak dikenal.');
      const slug = text(input?.slug, 100);
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) fail(400, 'Slug artikel tidak valid.');
      if (pending.has(slug)) fail(409, 'Artikel sedang disimpan. Coba lagi.');
      pending.add(slug);
      activeSlug = slug;
      const filename = join(directory, slug + '.json');
      const previous = await readFile(filename, 'utf8').then(JSON.parse).catch(error => {
        if (error.code !== 'ENOENT') throw error;
        return null;
      });
      if (action === 'create' && previous) fail(409, 'Slug ini sudah dipakai. Buka artikelnya dari daftar kelola.');
      if (!['create', 'schedule'].includes(action) && !previous) fail(404, 'Artikel tidak ditemukan.');
      if (action === 'open') return respond(200, { article: previous });
      if (previous && input.version !== (previous.updatedAt ?? previous.publishedAt)) {
        fail(409, 'Artikel sudah berubah. Buka ulang dari daftar sebelum menyimpan.');
      }

      async function saveRecord(record) {
        const temporary = join(directory, '.' + randomUUID() + '.tmp');
        await writeFile(temporary, JSON.stringify(record, null, 2), { flag: 'wx' });
        try {
          if (previous) await rename(temporary, filename);
          else await link(temporary, filename);
        } finally {
          await unlink(temporary).catch(error => { if (error.code !== 'ENOENT') throw error; });
        }
      }

      const now = new Date().toISOString();
      const previousTime = previous ? Date.parse(previous.publishedAt) : NaN;
      const scheduled = previous && !previous.unpublishedAt && previousTime > Date.parse(now);
      if (action === 'cancelSchedule' && !scheduled) fail(409, 'Jadwal sudah berubah. Muat ulang daftar artikel.');
      if (action === 'unpublish' && scheduled) fail(409, 'Gunakan Batalkan jadwal untuk artikel ini.');

      if (action === 'unpublish' || action === 'cancelSchedule') {
        const article = { ...previous, unpublishedAt: now, updatedAt: now };
        await saveRecord(article);
        return respond(200, { article });
      }
      let publishAt;
      if (action === 'schedule') {
        if (previous && !scheduled && !previous.unpublishedAt) {
          fail(409, 'Artikel sudah terbit. Gunakan Simpan perubahan.');
        }
        const date = new Date(text(input?.publishAt, 40));
        if (!Number.isFinite(date.getTime()) || date.getTime() <= Date.now()) {
          fail(400, 'Pilih waktu terbit WIB yang masih akan datang.');
        }
        if (scheduling) fail(409, 'Jadwal lain sedang disimpan. Coba lagi.');
        scheduling = true;
        ownsSchedule = true;
        publishAt = date.toISOString();
        const files = (await readdir(directory)).filter(name => name.endsWith('.json') && name !== slug + '.json');
        const articles = await Promise.all(files.map(name => readFile(join(directory, name), 'utf8').then(JSON.parse)));
        const day = jakartaDay.format(date);
        if (articles.some(article => !article.unpublishedAt && jakartaDay.format(new Date(article.publishedAt)) === day)) {
          fail(409, 'Tanggal ini sudah punya artikel. Pilih tanggal lain.');
        }
      }
      const title = text(input?.title, 180);
      const description = text(input?.description, 350);
      const author = text(input?.author, 100) || 'Admin';
      const coverAlt = text(input?.coverAlt, 220);
      if (!title || !description || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
        fail(400, 'Isi judul, deskripsi, dan slug dengan huruf kecil, angka, atau tanda hubung.');
      }
      const pageFiles = await readdir(join(root, 'src', 'pages'), { withFileTypes: true });
      const reserved = new Set(['assets', 'img', 'uploads', 'sitemap', 'index']);
      const legacy = (process.env.LEGACY_ARTICLE_SLUGS ?? '').split(',').map(item => item.trim());
      if (reserved.has(slug) || legacy.includes(slug) ||
          pageFiles.some(file => file.name.replace(/\.(?:astro|md|mdx|ts|js|mjs)$/, '') === slug)) {
        fail(409, 'Slug ini sudah digunakan. Pilih slug baru.');
      }
      const media = new Map();
      function imageUrl(value) {
        if (typeof value !== 'string') return '';
        const match = value.match(/^data:image\/(jpeg|png|webp|gif|avif);base64,([A-Za-z0-9+/]+={0,2})$/);
        if (match) {
          const bytes = Buffer.from(match[2], 'base64');
          if (!bytes.length || bytes.length > maxImageBytes) fail(400, 'Foto lokal maksimal 1 MB per file.');
          const filename = createHash('sha256').update(bytes).digest('hex') + '.' + match[1];
          media.set(filename, bytes);
          return '/uploads/articles/' + filename;
        }
        if (/^\/(?:img|uploads\/articles)\/[\w.-]+$/.test(value)) return value;
        try {
          const url = new URL(value);
          return url.protocol === 'https:' && !officeLink(value) ? url.href : '';
        } catch { return ''; }
      }

      const headings = [];
      const html = sanitizeHtml(typeof input?.html === 'string' ? input.html : '', {
        allowedTags: [...sanitizeHtml.defaults.allowedTags, 'img', 'figure', 'figcaption', 'del', 's'],
        allowedAttributes: {
          a: ['href'], img: ['src', 'alt', 'loading'], h2: ['id'], h3: ['id'],
          td: ['colspan', 'rowspan'], th: ['colspan', 'rowspan'], ol: ['start'],
        },
        allowedSchemes: ['https', 'http', 'mailto', 'tel'],
        allowProtocolRelative: false,
        transformTags: {
          a: (tagName, attribs) => !allowedArticleLink(attribs.href) ? { tagName: 'span', attribs: {} } : { tagName, attribs },
          img: (tagName, attribs) => ({ tagName, attribs: { src: imageUrl(attribs.src), alt: attribs.alt ?? '', loading: 'lazy' } }),
          h1: () => ({ tagName: 'h2', attribs: { id: 'bagian-' + (headings.push(null)) } }),
          h2: () => ({ tagName: 'h2', attribs: { id: 'bagian-' + (headings.push(null)) } }),
        },
        exclusiveFilter: frame => frame.tag === 'img' && !frame.attribs.src,
      });
      if (!sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} }).trim()) fail(400, 'Isi artikel masih kosong.');
      const cover = imageUrl(input.cover);
      if (input.cover && (!cover || !coverAlt)) fail(400, 'Isi teks alternatif untuk foto sampul.');
      if (media.size) {
        await mkdir(mediaDirectory, { recursive: true });
        await Promise.all([...media].map(([name, bytes]) => writeFile(join(mediaDirectory, name), bytes, { flag: 'wx' })
          .catch(error => { if (error.code !== 'EEXIST') throw error; })));
      }

      if (publishAt && Date.parse(publishAt) <= Date.now()) fail(409, 'Waktu terbit sudah lewat. Pilih jadwal baru.');
      const publishedAt = publishAt ?? (previous && previousTime <= Date.parse(now) && !(Date.parse(previous.unpublishedAt) < previousTime) ? previous.publishedAt : now);
      const article = { title, description, slug, author, cover, coverAlt, html, publishedAt, updatedAt: now };
      await saveRecord(article);
      respond(previous ? 200 : 201, { href: publishAt ? '' : '/' + slug, article });
    } catch (error) {
      if (!error.status) logger.error(error.message);
      respond(error.status ?? 500, { message: error.status ? error.message : 'Artikel belum tersimpan. Coba lagi.' });
    } finally {
      if (activeSlug) pending.delete(activeSlug);
      if (ownsSchedule) scheduling = false;
    }
  };
}

export default function localPublishing() {
  return {
    name: 'simetri-local-publishing',
    configureServer(server) {
      const root = server.config.root;
      server.middlewares.use('/__local-publish', createArticleHandler({
        root,
        directory: join(root, 'src', 'published'),
        mediaDirectory: join(root, 'public', 'uploads', 'articles'),
        logger: server.config.logger,
      }));
    },
  };
}
