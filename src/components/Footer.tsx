import Link from 'next/link';
import Container from '@/components/Container';
import type { Locale } from '@/lib/i18n';
import type { Messages } from '@/lib/messages';
import { siteConfig } from '@/lib/site';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function Footer({ locale, messages }: { locale: Locale; messages: Messages }) {
  return (
    <footer className="border-t border-sand-100 bg-white">
      <Container className="py-12">
        <div className="grid gap-8 lg:grid-cols-[2fr,1fr,1fr]">
          <div>
            <div className="text-lg font-semibold text-ink-900">VRability</div>
            <p className="mt-3 max-w-md text-sm text-ink-600">{messages.footer.mission}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link className="rounded-full bg-ink-900 px-4 py-2 text-xs font-semibold text-white" href={`/${locale}/apply`}>
                {messages.cta.primary}
              </Link>
              <Link className="rounded-full border border-sand-200 px-4 py-2 text-xs font-semibold text-ink-700" href={`/${locale}/partners`}>
                {messages.cta.secondary}
              </Link>
              <Link className="rounded-full border border-sand-200 px-4 py-2 text-xs font-semibold text-ink-700" href={`/${locale}/support`}>
                {messages.cta.tertiary}
              </Link>
            </div>
          </div>
          <div className="space-y-2 text-sm text-ink-700">
            <div className="font-semibold text-ink-900">{messages.nav.contacts}</div>
            <a className="block hover:text-ink-900" href={siteConfig.telegram}>
              Telegram: @VRability
            </a>
            <Link className="block hover:text-ink-900" href={`/${locale}/support`}>
              {messages.nav.support}
            </Link>
          </div>
          <div className="space-y-2 text-sm text-ink-700">
            <div className="font-semibold text-ink-900">{messages.nav.legal}</div>
            <Link className="block hover:text-ink-900" href={`/${locale}/legal/privacy`}>
              {messages.legal.privacy.title}
            </Link>
            <Link className="block hover:text-ink-900" href={`/${locale}/legal/consent`}>
              {messages.legal.consent.title}
            </Link>
            <Link className="block hover:text-ink-900" href={`/${locale}/legal/disclaimer`}>
              {messages.legal.disclaimer.title}
            </Link>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-sand-100 pt-6 text-xs text-ink-500">
          <span>{messages.footer.rights} © {new Date().getFullYear()}</span>
          <LanguageSwitcher current={locale} />
        </div>
      </Container>
    </footer>
  );
}
