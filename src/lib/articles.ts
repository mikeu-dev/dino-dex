import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { ArticleFrontmatter, ArticleMeta } from './types';
import readingTime from 'reading-time';

const articlesDirectory = path.join(process.cwd(), 'content/articles');

export function getArticleSlugs() {
  return fs.readdirSync(articlesDirectory);
}

export async function getArticleBySlug(slug: string) {
  const realSlug = slug.replace(/\.mdx$/, '');
  const fullPath = path.join(articlesDirectory, `${realSlug}.mdx`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  const frontmatter = data as ArticleFrontmatter;

  return {
    meta: {
        ...frontmatter,
        readingTime: readingTime(content).text,
    } as ArticleMeta,
    content,
  };
}

export async function getAllArticlesMeta(): Promise<ArticleMeta[]> {
  const slugs = getArticleSlugs();
  const articles = await Promise.all(slugs.map(slug => getArticleBySlug(slug)));

  return articles.map(article => article.meta);
}
