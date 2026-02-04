'use client';

import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';

export default function ProgramSticky({
  sessionsTitle,
  sessionsText,
  timelineTitle,
  timeline,
  stepLabel
}: {
  sessionsTitle: string;
  sessionsText: string;
  timelineTitle: string;
  timeline: string[];
  stepLabel: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] });
  const progress = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section ref={containerRef} className="relative bg-white py-20">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-[1.2fr,1fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">{sessionsTitle}</p>
          <h2 className="mt-3 text-2xl font-semibold text-ink-900 md:text-3xl">{timelineTitle}</h2>
          <p className="mt-4 text-ink-700">{sessionsText}</p>
          <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-sand-100">
            <motion.div
              style={{ width: shouldReduceMotion ? '100%' : progress }}
              className="h-full rounded-full bg-ink-900"
              aria-hidden="true"
            />
          </div>
        </div>
        <div className="space-y-4">
          {timeline.map((item, index) => (
            <motion.div
              key={item}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            className="rounded-2xl border border-sand-100 bg-sand-50 p-5 text-sm text-ink-700"
          >
              <div className="text-xs font-semibold uppercase text-ink-500">
                {stepLabel} {index + 1}
              </div>
              <p className="mt-2 text-base text-ink-900">{item}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
