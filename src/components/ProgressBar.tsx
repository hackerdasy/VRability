'use client';

import { motion, useReducedMotion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

export default function ProgressBar({
  raised,
  goal
}: {
  raised: number;
  goal: number;
}) {
  const percentage = Math.min(100, Math.round((raised / goal) * 100));
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 120, damping: 20 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView && !shouldReduceMotion) {
      motionValue.set(raised);
    }
    if (inView && shouldReduceMotion) {
      setDisplay(raised);
    }
  }, [inView, raised, shouldReduceMotion, motionValue]);

  useEffect(() => {
    const unsubscribe = spring.on('change', (latest) => {
      setDisplay(Math.round(latest));
    });
    return () => unsubscribe();
  }, [spring]);

  return (
    <div ref={ref} className="space-y-4">
      <div className="flex items-end justify-between">
        <div className="text-3xl font-semibold text-ink-900">{display.toLocaleString('ru-RU')} ₽</div>
        <div className="text-sm text-ink-600">{percentage}%</div>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-sand-100">
        <motion.div
          initial={{ width: shouldReduceMotion ? `${percentage}%` : '0%' }}
          animate={{ width: shouldReduceMotion ? `${percentage}%` : inView ? `${percentage}%` : '0%' }}
          transition={{ duration: 0.8 }}
          className="h-full rounded-full bg-ink-900"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
