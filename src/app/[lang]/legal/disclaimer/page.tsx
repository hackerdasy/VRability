import type { Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import Container from '@/components/Container';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: { lang: Locale } }) {
  const messages = getMessages(params.lang);
  return buildPageMetadata({
    title: `${messages.legal.disclaimer.title} — VRability`,
    description: messages.legal.disclaimer.intro
  });
}

export default function DisclaimerPage({ params }: { params: { lang: Locale } }) {
  const messages = getMessages(params.lang);

  return (
    <section className="bg-sand-50 py-16">
      <Container className="max-w-3xl prose-legal">
        <h1 className="text-3xl font-semibold text-ink-900 md:text-4xl">{messages.legal.disclaimer.title}</h1>
        <p>{messages.legal.disclaimer.intro}</p>
        <h2>{params.lang === 'en' ? 'Not medical care' : 'Не медицинская услуга'}</h2>
        <p>
          {params.lang === 'en'
            ? 'VRability provides social support and gentle activity in VR. It does not replace medical treatment or rehabilitation.'
            : 'VRability предоставляет социальную поддержку и мягкую активность в VR. Это не заменяет лечение или медицинскую реабилитацию.'}
        </p>
        <h2>{params.lang === 'en' ? 'Personal responsibility' : 'Личная ответственность'}</h2>
        <p>
          {params.lang === 'en'
            ? 'Participants are responsible for informing us about health limitations and stopping the session if they feel unwell.'
            : 'Участники несут ответственность за информирование о медицинских ограничениях и прекращение сессии при ухудшении самочувствия.'}
        </p>
      </Container>
    </section>
  );
}
