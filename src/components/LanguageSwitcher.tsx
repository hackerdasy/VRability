'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { locales, type Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

function getPathnameForLocale(pathname: string, locale: Locale) {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 0) {
    return `/${locale}`;
  }
  if (locales.includes(segments[0] as Locale)) {
    segments[0] = locale;
    return `/${segments.join('/')}`;
  }
  return `/${locale}/${segments.join('/')}`;
}

export default function LanguageSwitcher({ current }: { current: Locale }) {
  const pathname = usePathname();
  return (
    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide">
      {locales.map((locale) => (
        <Link
          key={locale}
          href={getPathnameForLocale(pathname, locale)}
          className={cn(
            'rounded-full border px-3 py-1 transition',
            locale === current
              ? 'border-ink-900 bg-ink-900 text-white'
              : 'border-ink-200 text-ink-700 hover:border-ink-400'
          )}
        >
          {locale.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
