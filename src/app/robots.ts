import { siteConfig } from '@/lib/site';
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const base = siteConfig.domain ? `https://${siteConfig.domain}` : undefined;
  return {
    rules: {
      userAgent: '*',
      allow: '/'
    },
    sitemap: base ? `${base}/sitemap.xml` : undefined
  };
}
