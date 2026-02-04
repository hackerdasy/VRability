import type { Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import Container from '@/components/Container';
import PartnerForm from '@/components/PartnerForm';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: { lang: Locale } }) {
  const messages = getMessages(params.lang);
  const title = params.lang === 'en' ? 'Partners' : 'Партнёрство';
  return buildPageMetadata({
    title: `${title} — VRability`,
    description: messages.forms.partnersSubtitle
  });
}

export default function PartnersPage({ params }: { params: { lang: Locale } }) {
  const messages = getMessages(params.lang);
  const labels = {
    org: messages.forms.labels.org,
    contact: params.lang === 'en' ? 'Contact' : 'Контакт',
    supportFormat: messages.forms.labels.supportFormat,
    supportOptions: Object.values(messages.forms.labels.supportOptions),
    message: messages.forms.labels.message,
    consent: messages.forms.labels.consent
  };
  const copy = {
    submit: messages.forms.submit,
    sending: messages.forms.sending,
    success: messages.forms.success,
    error: messages.forms.error
  };

  return (
    <section className="bg-sand-50 py-16">
      <Container className="max-w-3xl">
        <h1 className="text-3xl font-semibold text-ink-900 md:text-4xl">{messages.forms.partnersTitle}</h1>
        <p className="mt-4 text-ink-700">{messages.forms.partnersSubtitle}</p>
        <div className="mt-8 rounded-2xl border border-sand-100 bg-white p-6 shadow-soft">
          <PartnerForm labels={labels} copy={copy} cooldownLabel={messages.forms.cooldown} />
        </div>
      </Container>
    </section>
  );
}
