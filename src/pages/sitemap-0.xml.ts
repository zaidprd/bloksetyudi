import type { APIRoute } from 'astro';
import { readPublishedArticles } from '../data/published';

export const prerender = false;
const staticPaths = ['/', '/about', '/artikel', '/apa-itu-panel-blokset', '/panel-blokset',
  '/panel-blokset-tipe-d', '/panel-blokset-tipe-dc', '/panel-lokal', '/panel-matrix'];

export const GET: APIRoute = async ({ site, url }) => {
  const base = site ?? url;
  const entries = staticPaths.map(path => '<url><loc>' + new URL(path, base).href + '</loc></url>');
  for (const article of await readPublishedArticles()) {
    entries.push('<url><loc>' + new URL('/' + article.slug, base).href +
      '</loc><lastmod>' + new Date(article.updatedAt ?? article.publishedAt).toISOString() + '</lastmod></url>');
  }
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries.join('') + '</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};