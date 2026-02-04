import type { Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import Container from '@/components/Container';
import ProgressBar from '@/components/ProgressBar';
import PaymentButton from '@/components/PaymentButton';
import Accordion from '@/components/Accordion';
import donations from '@/data/donations.json';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: { lang: Locale } }) {
  const messages = getMessages(params.lang);
  const title = params.lang === 'en' ? 'Support' : 'Поддержать';
  return buildPageMetadata({
    title: `${title} — VRability`,
    description: messages.support.subtitle
  });
}

export default function SupportPage({ params }: { params: { lang: Locale } }) {
  const messages = getMessages(params.lang);
  const remaining = donations.goal - donations.raised;

  return (
    <div>
      <section className="bg-sand-50 py-16">
        <Container className="grid gap-10 lg:grid-cols-[1.2fr,1fr]">
          <div>
            <h1 className="text-3xl font-semibold text-ink-900 md:text-4xl">{messages.support.title}</h1>
            <p className="mt-4 text-ink-700">{messages.support.subtitle}</p>
            <div className="mt-6">
              <PaymentButton
                label={messages.cta.donate}
                fallbackTitle={messages.support.donateFallback.title}
                fallbackText={messages.support.donateFallback.text}
                telegramLabel={messages.contacts.telegram}
              />
            </div>
          </div>
          <div className="rounded-2xl border border-sand-100 bg-white p-6 shadow-soft">
            <p className="text-xs font-semibold uppercase text-ink-500">{messages.support.goal}</p>
            <p className="text-sm text-ink-600">
              {params.lang === 'en'
                ? `Raised: ${donations.raised.toLocaleString('en-US')} ₽ of ${donations.goal.toLocaleString('en-US')} ₽`
                : `Собрано: ${donations.raised.toLocaleString('ru-RU')} ₽ из ${donations.goal.toLocaleString('ru-RU')} ₽`}
            </p>
            <ProgressBar raised={donations.raised} goal={donations.goal} />
            <p className="mt-4 text-sm text-ink-600">
              {params.lang === 'en'
                ? `Remaining: ${remaining.toLocaleString('en-US')} ₽`
                : `Осталось: ${remaining.toLocaleString('ru-RU')} ₽`}
            </p>
            <p className="text-xs text-ink-500">
              {params.lang === 'en'
                ? `Updated: ${donations.updatedAt}`
                : `Обновлено: ${donations.updatedAt}`}
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container className="grid gap-10 lg:grid-cols-[1.2fr,1fr]">
          <div className="rounded-2xl border border-sand-100 bg-sand-50 p-6 shadow-soft">
            <h2 className="text-xl font-semibold text-ink-900">{messages.support.spent}</h2>
            <ul className="mt-4 space-y-2 text-sm text-ink-700">
              {messages.support.spentItems.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-ink-900">{messages.support.faqTitle}</h2>
            <div className="mt-4">
              <Accordion items={messages.support.faq} />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
