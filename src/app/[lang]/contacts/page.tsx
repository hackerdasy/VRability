import type { Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import Container from '@/components/Container';
import ContactForm from '@/components/ContactForm';
import { siteConfig } from '@/lib/site';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: { lang: Locale } }) {
  const messages = getMessages(params.lang);
  const title = params.lang === 'en' ? 'Contacts' : 'Контакты';
  return buildPageMetadata({
    title: `${title} — VRability`,
    description: messages.contacts.subtitle
  });
}

export default function ContactsPage({ params }: { params: { lang: Locale } }) {
  const messages = getMessages(params.lang);
  const labels = {
    name: messages.forms.labels.name,
    contact: params.lang === 'en' ? 'Telegram / Email / Phone' : 'Telegram / Email / Телефон',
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
      <Container className="grid gap-10 lg:grid-cols-[1.1fr,1fr]">
        <div>
          <h1 className="text-3xl font-semibold text-ink-900 md:text-4xl">{messages.contacts.title}</h1>
          <p className="mt-4 text-ink-700">{messages.contacts.subtitle}</p>
          <div className="mt-6 space-y-3 text-sm text-ink-700">
            <a className="inline-flex items-center gap-2 font-semibold text-ink-900" href={siteConfig.telegram}>
              {messages.contacts.telegram}
            </a>
            <div>
              <div className="text-xs font-semibold uppercase text-ink-500">{messages.contacts.addressLabel}</div>
              <div className="text-sm text-ink-700">
                {siteConfig.address || messages.contacts.addressPlaceholder}
              </div>
            </div>
            <div className="mt-4 rounded-2xl border border-sand-100 bg-white p-4 text-xs text-ink-500 shadow-soft">
              {siteConfig.address
                ? (params.lang === 'en' ? 'Map will be added in the next update.' : 'Карта будет добавлена в следующем обновлении.')
                : (params.lang === 'en' ? 'Map will appear after the venue address is confirmed.' : 'Карта появится после уточнения адреса площадки.')}
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-sand-100 bg-white p-6 shadow-soft">
          <h2 className="text-lg font-semibold text-ink-900">{messages.contacts.formTitle}</h2>
          <div className="mt-4">
            <ContactForm labels={labels} copy={copy} cooldownLabel={messages.forms.cooldown} />
          </div>
        </div>
      </Container>
    </section>
  );
}
