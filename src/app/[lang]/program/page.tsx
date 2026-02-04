import type { Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import Container from '@/components/Container';
import ProgramSticky from '@/components/ProgramSticky';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export async function generateMetadata({ params }: { params: { lang: Locale } }) {
  const messages = getMessages(params.lang);
  const title = params.lang === 'en' ? 'Program' : 'Программа';
  return buildPageMetadata({
    title: `${title} — VRability`,
    description: messages.program.subtitle
  });
}

export default function ProgramPage({ params }: { params: { lang: Locale } }) {
  const messages = getMessages(params.lang);
  const stepLabel = params.lang === 'en' ? 'Step' : 'Этап';

  return (
    <div>
      <section className="bg-sand-50 py-16">
        <Container>
          <h1 className="text-3xl font-semibold text-ink-900 md:text-4xl">{messages.program.title}</h1>
          <p className="mt-4 max-w-2xl text-ink-700">{messages.program.subtitle}</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-sand-100 bg-white p-6 shadow-soft">
              <h2 className="text-lg font-semibold text-ink-900">{messages.program.formatTitle}</h2>
              <ul className="mt-4 space-y-2 text-sm text-ink-700">
                {messages.program.formatItems.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-sand-100 bg-white p-6 shadow-soft">
              <h2 className="text-lg font-semibold text-ink-900">{messages.impact.title}</h2>
              <p className="mt-3 text-sm text-ink-700">{messages.impact.text}</p>
            </div>
          </div>
        </Container>
      </section>

      <ProgramSticky
        sessionsTitle={messages.program.sessionsTitle}
        sessionsText={messages.program.sessionsText}
        timelineTitle={messages.program.timelineTitle}
        timeline={messages.program.timeline}
        stepLabel={stepLabel}
      />
    </div>
  );
}
