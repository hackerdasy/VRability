import type { Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/messages';
import Container from '@/components/Container';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: { lang: Locale } }) {
  const messages = getMessages(params.lang);
  return buildPageMetadata({
    title: `${messages.legal.privacy.title} — VRability`,
    description: messages.legal.privacy.intro
  });
}

export default function PrivacyPage({ params }: { params: { lang: Locale } }) {
  const messages = getMessages(params.lang);

  return (
    <section className="bg-sand-50 py-16">
      <Container className="max-w-3xl prose-legal">
        <h1 className="text-3xl font-semibold text-ink-900 md:text-4xl">{messages.legal.privacy.title}</h1>
        <p>{messages.legal.privacy.intro}</p>
        <h2>{params.lang === 'en' ? 'What data we collect' : 'Какие данные собираем'}</h2>
        <ul>
          <li>{params.lang === 'en' ? 'Name, age, and contact details provided in forms.' : 'Имя, возраст и контакты, указанные в формах.'}</li>
          <li>{params.lang === 'en' ? 'Participation category and comments shared voluntarily.' : 'Категория участия и комментарии, которые вы оставляете добровольно.'}</li>
        </ul>
        <h2>{params.lang === 'en' ? 'Purpose of processing' : 'Цели обработки'}</h2>
        <ul>
          <li>{params.lang === 'en' ? 'Contacting you about participation or partnership.' : 'Связь с вами по участию или партнёрству.'}</li>
          <li>{params.lang === 'en' ? 'Organizing VR sessions and project reporting.' : 'Организация VR-сессий и отчётность проекта.'}</li>
        </ul>
        <h2>{params.lang === 'en' ? 'Storage and protection' : 'Хранение и защита'}</h2>
        <p>
          {params.lang === 'en'
            ? 'We store data only as long as needed for the project and apply reasonable protection measures.'
            : 'Мы храним данные только столько, сколько необходимо для проекта, и применяем разумные меры защиты.'}
        </p>
      </Container>
    </section>
  );
}
