import type { Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import Container from '@/components/Container';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: { lang: Locale } }) {
  const messages = getMessages(params.lang);
  return buildPageMetadata({
    title: `${messages.legal.consent.title} — VRability`,
    description: messages.legal.consent.intro
  });
}

export default function ConsentPage({ params }: { params: { lang: Locale } }) {
  const messages = getMessages(params.lang);

  return (
    <section className="bg-sand-50 py-16">
      <Container className="max-w-3xl prose-legal">
        <h1 className="text-3xl font-semibold text-ink-900 md:text-4xl">{messages.legal.consent.title}</h1>
        <p>{messages.legal.consent.intro}</p>
        <h2>{params.lang === 'en' ? 'Personal data consent' : 'Согласие на обработку ПД'}</h2>
        <p>
          {params.lang === 'en'
            ? 'By submitting forms, you consent to the processing of personal data for organizing participation and communication.'
            : 'Отправляя формы, вы даёте согласие на обработку персональных данных для организации участия и связи.'}
        </p>
        <h2>{params.lang === 'en' ? 'Sensitive data consent' : 'Согласие на чувствительные данные'}</h2>
        <p>
          {params.lang === 'en'
            ? 'We may receive information about wellbeing or health-related limitations. We process it only with explicit consent.'
            : 'Мы можем получить информацию о самочувствии или ограничениях по здоровью. Обрабатываем её только с явного согласия.'}
        </p>
        <h2>{params.lang === 'en' ? 'Photo/video consent' : 'Согласие на фото/видео'}</h2>
        <p>
          {params.lang === 'en'
            ? 'You can explicitly consent or refuse to be photographed or recorded. Your choice does not affect participation.'
            : 'Вы можете явно согласиться или отказаться от фото/видео. Это не влияет на участие.'}
        </p>
      </Container>
    </section>
  );
}
