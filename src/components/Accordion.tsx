'use client';

import { useState } from 'react';

export type AccordionItem = {
  question: string;
  answer: string;
};

export default function Accordion({ items }: { items: AccordionItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <AccordionRow key={item.question} item={item} index={index} />
      ))}
    </div>
  );
}

function AccordionRow({ item, index }: { item: AccordionItem; index: number }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <div className="rounded-2xl border border-sand-100 bg-white p-5 shadow-soft">
      <button
        type="button"
        className="flex w-full items-center justify-between text-left text-base font-semibold text-ink-900"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{item.question}</span>
        <span className="text-ink-500">{open ? '−' : '+'}</span>
      </button>
      {open && <p className="mt-3 text-sm text-ink-700">{item.answer}</p>}
    </div>
  );
}
