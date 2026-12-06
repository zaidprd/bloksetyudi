import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

export type PublishedArticle = {
  title: string;
  description: string;
  slug: string;
  author: string;
  cover: string;
  coverAlt: string;
  html: string;
  publishedAt: string;
  updatedAt?: string;
  unpublishedAt?: string;
};

function directory() {
  return process.env.SIMETRI_DATA_DIR
    ? join(process.env.SIMETRI_DATA_DIR, 'published')
    : join(process.cwd(), 'src', 'published');
}

export async function readPublishedArticle(slug: string): Promise<PublishedArticle | undefined> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return;
  try {
    const article = JSON.parse(await readFile(join(directory(), slug + '.json'), 'utf8')) as PublishedArticle;
    return article.unpublishedAt || Date.parse(article.publishedAt) > Date.now() ? undefined : article;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
  }
}

export async function readPublishedArticles() {
  const files = await readdir(directory()).catch(error => {
    if (error.code === 'ENOENT') return [];
    throw error;
  });
  const articles = await Promise.all(files.filter(name => name.endsWith('.json')).map(name => readPublishedArticle(name.slice(0, -5))));
  return articles.filter((article): article is PublishedArticle => Boolean(article))
    .sort((first, second) => second.publishedAt.localeCompare(first.publishedAt));
}
export const distributionPanelImage = '/img/panel_listrik_distribusi_simetri.webp';
