import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import Container from '@/components/Container';
import { getNewsList } from '@/lib/news';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export async function generateMetadata({ params }: { params: { lang: Locale } }) {
  const messages = getMessages(params.lang);
  const title = params.lang === 'en' ? 'News' : 'Новости';
  return buildPageMetadata({
    title: `${title} — VRability`,
    description: messages.news.subtitle
  });
}

export default async function NewsPage({ params }: { params: { lang: Locale } }) {
  const messages = getMessages(params.lang);
  const items = await getNewsList(params.lang);

  return (
    <section className="bg-sand-50 py-16">
      <Container>
        <h1 className="text-3xl font-semibold text-ink-900 md:text-4xl">{messages.news.title}</h1>
        <p className="mt-4 text-ink-700">{messages.news.subtitle}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {items.map((item) => (
            <Link
              key={item.slug}
              href={`/${params.lang}/news/${item.slug}`}
              className="rounded-2xl border border-sand-100 bg-white p-6 shadow-soft"
            >
              <div className="text-xs font-semibold uppercase text-ink-500">
                {new Date(item.date).toLocaleDateString(params.lang === 'en' ? 'en-US' : 'ru-RU')}
              </div>
              <h2 className="mt-2 text-xl font-semibold text-ink-900">{item.title}</h2>
              <p className="mt-3 text-sm text-ink-700">{item.summary}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
