import type { Locale } from '@/lib/i18n';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Container from '@/components/Container';
import { getNewsBySlug, getNewsList, getNewsSlugs } from '@/lib/news';
import { siteConfig } from '@/lib/site';
import Link from 'next/link';

export async function generateStaticParams() {
  const slugs = await getNewsSlugs();
  return slugs.flatMap((slug) => [{ lang: 'ru', slug }, { lang: 'en', slug }]);
}

export async function generateMetadata({ params }: { params: { lang: Locale; slug: string } }): Promise<Metadata> {
  const { frontmatter } = await getNewsBySlug(params.slug);
  const base = siteConfig.domain ? `https://${siteConfig.domain}` : undefined;
  return {
    title: frontmatter.title,
    description: frontmatter.summary,
    openGraph: {
      title: frontmatter.title,
      description: frontmatter.summary,
      type: 'article',
      images: [{ url: frontmatter.cover || '/og-default.svg', width: 1200, height: 630 }]
    },
    twitter: {
      card: 'summary_large_image',
      title: frontmatter.title,
      description: frontmatter.summary,
      images: [frontmatter.cover || '/og-default.svg']
    },
    metadataBase: base ? new URL(base) : undefined
  };
}

export default async function NewsDetailPage({ params }: { params: { lang: Locale; slug: string } }) {
  const { frontmatter, content } = await getNewsBySlug(params.slug);
  if (frontmatter.lang !== params.lang) {
    notFound();
  }
  const list = await getNewsList(params.lang);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: frontmatter.title,
    datePublished: frontmatter.date,
    description: frontmatter.summary,
    mainEntityOfPage: siteConfig.domain ? `https://${siteConfig.domain}/${params.lang}/news/${params.slug}` : undefined
  };

  return (
    <article className="bg-sand-50 py-16">
      <Container className="max-w-3xl">
        <div className="text-xs font-semibold uppercase text-ink-500">
          {new Date(frontmatter.date).toLocaleDateString(params.lang === 'en' ? 'en-US' : 'ru-RU')}
        </div>
        <h1 className="mt-2 text-3xl font-semibold text-ink-900 md:text-4xl">{frontmatter.title}</h1>
        <p className="mt-4 text-ink-700">{frontmatter.summary}</p>
        <div className="prose prose-neutral mt-8 max-w-none">{content}</div>
        <div className="mt-10 border-t border-sand-100 pt-6">
          <h2 className="text-lg font-semibold text-ink-900">
            {params.lang === 'en' ? 'More news' : 'Другие новости'}
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-ink-700">
            {list.filter((item) => item.slug !== params.slug).slice(0, 3).map((item) => (
              <li key={item.slug}>
                <Link className="font-semibold text-ink-900" href={`/${params.lang}/news/${item.slug}`}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
    </article>
  );
}
