import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { locales, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HtmlLangSetter from '@/components/HtmlLangSetter';
import { siteConfig } from '@/lib/site';

export function generateStaticParams() {
  return locales.map((locale) => ({ lang: locale }));
}

export async function generateMetadata({ params }: { params: { lang: Locale } }): Promise<Metadata> {
  if (!locales.includes(params.lang)) {
    return {};
  }
  const messages = getMessages(params.lang);
  const base = siteConfig.domain ? `https://${siteConfig.domain}` : undefined;
  return {
    title: messages.meta.title,
    description: messages.meta.description,
    metadataBase: base ? new URL(base) : undefined,
    openGraph: {
      title: messages.meta.title,
      description: messages.meta.description,
      type: 'website',
      url: base,
      images: [{ url: '/og-default.svg', width: 1200, height: 630, alt: 'VRability' }]
    },
    twitter: {
      card: 'summary_large_image',
      title: messages.meta.title,
      description: messages.meta.description,
      images: ['/og-default.svg']
    }
  };
}

export default function LocaleLayout({ children, params }: { children: ReactNode; params: { lang: Locale } }) {
  if (!locales.includes(params.lang)) {
    notFound();
  }
  const messages = getMessages(params.lang);
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'VRability',
    url: siteConfig.domain ? `https://${siteConfig.domain}` : undefined,
    sameAs: [siteConfig.telegram]
  };

  return (
    <div className="min-h-screen bg-sand-50 text-ink-900">
      <HtmlLangSetter lang={params.lang} />
      <Header locale={params.lang} messages={messages} />
      <main>{children}</main>
      <Footer locale={params.lang} messages={messages} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
    </div>
  );
}
