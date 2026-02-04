import type { Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import Container from '@/components/Container';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: { lang: Locale } }) {
  const messages = getMessages(params.lang);
  return buildPageMetadata({
    title: `${messages.safety.fullTitle} — VRability`,
    description: messages.safety.fullIntro
  });
}

export default function SafetyPage({ params }: { params: { lang: Locale } }) {
  const messages = getMessages(params.lang);

  return (
    <section className="bg-sand-50 py-16">
      <Container className="max-w-3xl">
        <h1 className="text-3xl font-semibold text-ink-900 md:text-4xl">{messages.safety.fullTitle}</h1>
        <p className="mt-4 text-ink-700">{messages.safety.fullIntro}</p>
        <ul className="mt-6 space-y-3 text-sm text-ink-700">
          {messages.safety.rules.map((rule) => (
            <li key={rule} className="rounded-xl border border-sand-100 bg-white p-4 shadow-soft">
              {rule}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
