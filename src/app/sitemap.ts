import type { MetadataRoute } from 'next';
import { locales } from '@/lib/i18n';
import { siteConfig } from '@/lib/site';
import { getNewsList } from '@/lib/news';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.domain ? `https://${siteConfig.domain}` : 'http://localhost:3000';
  const staticPaths = ['/', '/program', '/apply', '/partners', '/support', '/news', '/contacts', '/safety', '/legal/privacy', '/legal/consent', '/legal/disclaimer'];
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    staticPaths.forEach((path) => {
      entries.push({
        url: `${base}/${locale}${path === '/' ? '' : path}`,
        lastModified: new Date()
      });
    });
    const news = await getNewsList(locale);
    news.forEach((item) => {
      entries.push({
        url: `${base}/${locale}/news/${item.slug}`,
        lastModified: new Date(item.date)
      });
    });
  }

  return entries;
}
