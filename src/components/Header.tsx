import Link from 'next/link';
import Container from '@/components/Container';
import Logo from '@/components/Logo';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import type { Locale } from '@/lib/i18n';
import { Button } from '@/components/Button';
import type { Messages } from '@/lib/messages';

export default function Header({ locale, messages }: { locale: Locale; messages: Messages }) {
  return (
    <header className="sticky top-0 z-40 border-b border-sand-100 bg-sand-50/80 backdrop-blur">
      <Container className="flex items-center justify-between py-4">
        <Link href={`/${locale}`} className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ink-900 text-white shadow-soft">
            <Logo className="text-white" />
          </div>
          <div className="hidden text-sm font-semibold text-ink-900 md:block">VRability</div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-ink-700 lg:flex">
          <Link href={`/${locale}/program`} className="hover:text-ink-900">{messages.nav.program}</Link>
          <Link href={`/${locale}/apply`} className="hover:text-ink-900">{messages.nav.apply}</Link>
          <Link href={`/${locale}/partners`} className="hover:text-ink-900">{messages.nav.partners}</Link>
          <Link href={`/${locale}/support`} className="hover:text-ink-900">{messages.nav.support}</Link>
          <Link href={`/${locale}/news`} className="hover:text-ink-900">{messages.nav.news}</Link>
          <Link href={`/${locale}/contacts`} className="hover:text-ink-900">{messages.nav.contacts}</Link>
        </nav>
        <div className="flex items-center gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Button href={`/${locale}/apply`} variant="primary" className="px-4 py-2 text-xs md:text-sm">
              {messages.cta.primary}
            </Button>
            <Button href={`/${locale}/partners`} variant="secondary" className="px-4 py-2 text-xs md:text-sm">
              {messages.cta.secondary}
            </Button>
            <Button href={`/${locale}/support`} variant="secondary" className="px-4 py-2 text-xs md:text-sm">
              {messages.cta.tertiary}
            </Button>
          </div>
          <LanguageSwitcher current={locale} />
        </div>
      </Container>
    </header>
  );
}
