import type { Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import Container from '@/components/Container';
import ApplyForm from '@/components/ApplyForm';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: { lang: Locale } }) {
  const messages = getMessages(params.lang);
  const title = params.lang === 'en' ? 'Apply' : 'Заявка';
  return buildPageMetadata({
    title: `${title} — VRability`,
    description: messages.forms.applySubtitle
  });
}

export default function ApplyPage({ params }: { params: { lang: Locale } }) {
  const messages = getMessages(params.lang);
  const labels = {
    name: messages.forms.labels.name,
    age: messages.forms.labels.age,
    sochi: messages.forms.labels.sochi,
    telegram: messages.forms.labels.telegram,
    phone: messages.forms.labels.phone,
    email: messages.forms.labels.email,
    category: messages.forms.labels.category,
    categoryOptionsMobility: messages.forms.labels.categoryOptions.mobility,
    categoryOptionsDepression: messages.forms.labels.categoryOptions.depression,
    categoryOptionsOther: messages.forms.labels.categoryOptions.other,
    details: messages.forms.labels.details,
    consent: messages.forms.labels.consent,
    sensitive: messages.forms.labels.sensitive,
    photoVideo: messages.forms.labels.photoVideo,
    photoYes: messages.forms.labels.photoYes,
    photoNo: messages.forms.labels.photoNo
  };
  const copy = {
    step: messages.forms.step,
    next: messages.forms.next,
    back: messages.forms.back,
    submit: messages.forms.submit,
    sending: messages.forms.sending,
    success: messages.forms.success,
    error: messages.forms.error,
    cooldown: messages.forms.cooldown
  };

  return (
    <section className="bg-sand-50 py-16">
      <Container className="max-w-3xl">
        <h1 className="text-3xl font-semibold text-ink-900 md:text-4xl">{messages.forms.applyTitle}</h1>
        <p className="mt-4 text-ink-700">{messages.forms.applySubtitle}</p>
        <div className="mt-8 rounded-2xl border border-sand-100 bg-white p-6 shadow-soft">
          <ApplyForm labels={labels} copy={copy} ageHint={params.lang === 'en' ? 'Age must be between 18 and 45.' : 'Возраст от 18 до 45 лет.'} />
        </div>
      </Container>
    </section>
  );
}
