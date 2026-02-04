import { getMessages, createTranslator } from '@/lib/messages';
import type { Locale } from '@/lib/i18n';
import Hero from '@/components/Hero';
import Container from '@/components/Container';
import ProgramSticky from '@/components/ProgramSticky';
import MiniProgress from '@/components/MiniProgress';
import { getNewsList } from '@/lib/news';
import Link from 'next/link';
import donations from '@/data/donations.json';
import Image from 'next/image';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: { lang: Locale } }) {
  const messages = getMessages(params.lang);
  const title = params.lang === 'en' ? 'Home' : 'Главная';
  return buildPageMetadata({
    title: `${title} — VRability`,
    description: messages.meta.description
  });
}

export default async function HomePage({ params }: { params: { lang: Locale } }) {
  const messages = getMessages(params.lang);
  const t = createTranslator(messages);
  const news = await getNewsList(params.lang);

  return (
    <div>
      <Hero
        title={messages.hero.title}
        subtitle={messages.hero.subtitle}
        badge={messages.hero.badge}
        trust={messages.hero.trust}
        partner={messages.hero.partner}
        trustLabel={params.lang === 'en' ? 'Trust proof' : 'Достижения'}
        partnerLabel={params.lang === 'en' ? 'Partner' : 'Партнёр'}
        ctaPrimary={messages.cta.primary}
        ctaSecondary={messages.cta.secondary}
        ctaTertiary={messages.cta.tertiary}
        locale={params.lang}
      />

      <section className="bg-white py-16">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <h2 className="text-2xl font-semibold text-ink-900 md:text-3xl">{messages.about.title}</h2>
            <Image src="/vrability-mark.svg" alt="VRability mark" width={120} height={120} />
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {messages.about.points.map((point) => (
              <div key={point.title} className="rounded-2xl border border-sand-100 bg-sand-50 p-6 shadow-soft">
                <h3 className="text-lg font-semibold text-ink-900">{point.title}</h3>
                <p className="mt-3 text-sm text-ink-700">{point.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ProgramSticky
        sessionsTitle={messages.program.sessionsTitle}
        sessionsText={messages.program.sessionsText}
        timelineTitle={messages.program.timelineTitle}
        timeline={messages.program.timeline}
        stepLabel={t('forms.step') || 'Step'}
      />

      <section className="bg-sand-50 py-16">
        <Container>
          <h2 className="text-2xl font-semibold text-ink-900 md:text-3xl">{messages.audience.title}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {messages.audience.cards.map((card) => (
              <div key={card.title} className="rounded-2xl border border-sand-100 bg-white p-6 shadow-soft">
                <h3 className="text-lg font-semibold text-ink-900">{card.title}</h3>
                <p className="mt-3 text-sm text-ink-700">{card.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container className="grid gap-8 lg:grid-cols-[1.2fr,1fr]">
          <div>
            <h2 className="text-2xl font-semibold text-ink-900 md:text-3xl">{messages.safety.title}</h2>
            <p className="mt-4 text-ink-700">{messages.safety.short}</p>
            <Link href={`/${params.lang}/safety`} className="mt-6 inline-flex text-sm font-semibold text-ink-900">
              {messages.safety.cta} →
            </Link>
          </div>
          <div className="rounded-2xl border border-sand-100 bg-sand-50 p-6 text-sm text-ink-700 shadow-soft">
            <p className="text-sm font-semibold uppercase text-ink-500">{messages.impact.title}</p>
            <p className="mt-3 text-base text-ink-900">{messages.impact.text}</p>
          </div>
        </Container>
      </section>

      <section className="bg-sand-50 py-16">
        <Container className="grid gap-8 lg:grid-cols-[1.2fr,1fr]">
          <div>
            <h2 className="text-2xl font-semibold text-ink-900 md:text-3xl">{messages.support.title}</h2>
            <p className="mt-4 text-ink-700">{messages.support.subtitle}</p>
            <Link href={`/${params.lang}/support`} className="mt-6 inline-flex text-sm font-semibold text-ink-900">
              {messages.cta.support} →
            </Link>
          </div>
          <MiniProgress
            raised={donations.raised}
            goal={donations.goal}
            locale={params.lang}
            label={params.lang === 'en' ? 'Raised' : 'Собрано'}
          />
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-ink-900 md:text-3xl">{messages.news.title}</h2>
              <p className="mt-2 text-sm text-ink-600">{messages.news.subtitle}</p>
            </div>
            <Link href={`/${params.lang}/news`} className="text-sm font-semibold text-ink-900">
              {messages.news.readMore}
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {news.slice(0, 3).map((item) => (
              <Link key={item.slug} href={`/${params.lang}/news/${item.slug}`} className="rounded-2xl border border-sand-100 bg-sand-50 p-6 shadow-soft">
                <div className="text-xs font-semibold uppercase text-ink-500">{new Date(item.date).toLocaleDateString(params.lang === 'en' ? 'en-US' : 'ru-RU')}</div>
                <h3 className="mt-2 text-lg font-semibold text-ink-900">{item.title}</h3>
                <p className="mt-3 text-sm text-ink-700">{item.summary}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
