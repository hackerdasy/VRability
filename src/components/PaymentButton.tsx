'use client';

import { useState } from 'react';
import { siteConfig } from '@/lib/site';

export default function PaymentButton({
  label,
  fallbackTitle,
  fallbackText,
  telegramLabel
}: {
  label: string;
  fallbackTitle: string;
  fallbackText: string;
  telegramLabel: string;
}) {
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    if (siteConfig.paymentUrl) {
      window.open(siteConfig.paymentUrl, '_blank', 'noopener');
    } else {
      setOpen(true);
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleClick}
        className="rounded-full bg-ink-900 px-5 py-2 text-sm font-semibold text-white"
      >
        {label}
      </button>
      {open && (
        <div className="mt-4 rounded-2xl border border-sand-100 bg-sand-50 p-5 text-sm text-ink-700">
          <p className="text-base font-semibold text-ink-900">{fallbackTitle}</p>
          <p className="mt-2">{fallbackText}</p>
          <a
            className="mt-3 inline-flex text-sm font-semibold text-ink-900 underline"
            href={siteConfig.telegram}
            target="_blank"
            rel="noreferrer"
          >
            {telegramLabel}
          </a>
        </div>
      )}
    </div>
  );
}
