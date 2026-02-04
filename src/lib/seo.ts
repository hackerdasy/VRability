import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site';

export function buildPageMetadata({
  title,
  description
}: {
  title: string;
  description: string;
}): Metadata {
  const base = siteConfig.domain ? `https://${siteConfig.domain}` : undefined;
  return {
    title,
    description,
    metadataBase: base ? new URL(base) : undefined,
    openGraph: {
      title,
      description,
      type: 'website',
      url: base,
      images: [{ url: '/og-default.svg', width: 1200, height: 630, alt: title }]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-default.svg']
    }
  };
}
