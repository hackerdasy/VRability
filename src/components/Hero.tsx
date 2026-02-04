'use client';

import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/Button';

export default function Hero({
  title,
  subtitle,
  badge,
  trust,
  partner,
  trustLabel,
  partnerLabel,
  ctaPrimary,
  ctaSecondary,
  ctaTertiary,
  locale
}: {
  title: string;
  subtitle: string;
  badge: string;
  trust: string;
  partner: string;
  trustLabel: string;
  partnerLabel: string;
  ctaPrimary: string;
  ctaSecondary: string;
  ctaTertiary: string;
  locale: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 400], [0, shouldReduceMotion ? 0 : -80]);
  const opacity = useTransform(scrollY, [0, 300], [1, shouldReduceMotion ? 1 : 0.7]);

  return (
    <section className="relative overflow-hidden bg-sand-50 pb-24 pt-20">
      <motion.div
        style={{ y, opacity }}
        className="pointer-events-none absolute inset-0 bg-hero-glow"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center rounded-full border border-ink-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wide text-ink-600">
            {badge}
          </div>
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-6 text-3xl font-semibold leading-tight text-ink-900 md:text-5xl"
          >
            {title}
          </motion.h1>
          <p className="mt-5 text-lg text-ink-700">{subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={`/${locale}/apply`} variant="primary">
              {ctaPrimary}
            </Button>
            <Button href={`/${locale}/partners`} variant="secondary">
              {ctaSecondary}
            </Button>
            <Button href={`/${locale}/support`} variant="secondary">
              {ctaTertiary}
            </Button>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-sand-100 bg-white p-6 text-sm text-ink-700 shadow-soft">
            <div className="text-xs font-semibold uppercase text-ink-500">{trustLabel}</div>
            <p className="mt-2 text-base font-medium text-ink-900">{trust}</p>
          </div>
          <div className="rounded-2xl border border-sand-100 bg-white p-6 text-sm text-ink-700 shadow-soft">
            <div className="text-xs font-semibold uppercase text-ink-500">{partnerLabel}</div>
            <p className="mt-2 text-base font-medium text-ink-900">{partner}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
