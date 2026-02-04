import fs from 'fs/promises';
import path from 'path';
import matter from 'gray-matter';
import { compileMDX } from 'next-mdx-remote/rsc';
import type { Locale } from '@/lib/i18n';

const newsDir = path.join(process.cwd(), 'src', 'content', 'news');

export type NewsFrontmatter = {
  title: string;
  date: string;
  summary: string;
  tags?: string[];
  lang: Locale;
  cover?: string;
};

export type NewsItem = NewsFrontmatter & { slug: string };

export async function getNewsList(locale: Locale) {
  const files = await fs.readdir(newsDir);
  const items = await Promise.all(
    files.filter((file) => file.endsWith('.mdx')).map(async (file) => {
      const slug = file.replace(/\.mdx$/, '');
      const raw = await fs.readFile(path.join(newsDir, file), 'utf8');
      const { data } = matter(raw);
      return { ...(data as NewsFrontmatter), slug } as NewsItem;
    })
  );

  return items
    .filter((item) => item.lang === locale)
    .sort((a, b) => Number(new Date(b.date)) - Number(new Date(a.date)));
}

export async function getNewsSlugs() {
  const files = await fs.readdir(newsDir);
  return files.filter((file) => file.endsWith('.mdx')).map((file) => file.replace(/\.mdx$/, ''));
}

export async function getNewsBySlug(slug: string) {
  const raw = await fs.readFile(path.join(newsDir, `${slug}.mdx`), 'utf8');
  const { content, data } = matter(raw);
  const compiled = await compileMDX<{ title: string }>({ source: content });
  return {
    frontmatter: data as NewsFrontmatter,
    content: compiled.content
  };
}
