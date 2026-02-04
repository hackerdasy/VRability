'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useState } from 'react';
import { submitContact } from '@/lib/actions';

type FormState = {
  ok?: boolean;
  cooldownMs?: number;
};

const initialState: FormState = {};

export default function ContactForm({
  labels,
  copy,
  cooldownLabel
}: {
  labels: Record<string, string>;
  copy: Record<string, string>;
  cooldownLabel: string;
}) {
  const [state, formAction] = useFormState(submitContact, initialState);
  const [cooldown, setCooldown] = useState(false);

  useEffect(() => {
    if (state.ok && state.cooldownMs) {
      setCooldown(true);
      const timeout = setTimeout(() => setCooldown(false), state.cooldownMs);
      return () => clearTimeout(timeout);
    }
  }, [state]);

  return (
    <form action={formAction} className="space-y-5">
      <input type="text" name="company" className="hidden" tabIndex={-1} autoComplete="off" />
      {cooldown && <p className="text-xs text-ink-500">{cooldownLabel}</p>}
      <div>
        <label className="text-sm font-medium text-ink-900" htmlFor="name">{labels.name}</label>
        <input id="name" name="name" required className="mt-2 w-full rounded-xl border border-sand-200 px-4 py-3 text-sm" />
      </div>
      <div>
        <label className="text-sm font-medium text-ink-900" htmlFor="contact">{labels.contact}</label>
        <input id="contact" name="contact" required className="mt-2 w-full rounded-xl border border-sand-200 px-4 py-3 text-sm" />
      </div>
      <div>
        <label className="text-sm font-medium text-ink-900" htmlFor="message">{labels.message}</label>
        <textarea id="message" name="message" rows={4} className="mt-2 w-full rounded-xl border border-sand-200 px-4 py-3 text-sm" />
      </div>
      <label className="flex items-center gap-3 text-sm text-ink-700">
        <input type="checkbox" name="consent" required className="h-4 w-4 rounded border-sand-200" />
        {labels.consent}
      </label>
      <SubmitButton label={copy.submit} sending={copy.sending} disabled={cooldown} />
      {state.ok && <p className="text-sm text-moss-500">{copy.success}</p>}
      {state.ok === false && <p className="text-sm text-red-600">{copy.error}</p>}
    </form>
  );
}

function SubmitButton({ label, sending, disabled }: { label: string; sending: string; disabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending || disabled}
      className="rounded-full bg-ink-900 px-5 py-2 text-sm font-semibold text-white disabled:opacity-50"
    >
      {pending ? sending : label}
    </button>
  );
}
