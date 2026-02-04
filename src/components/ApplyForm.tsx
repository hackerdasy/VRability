'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useState } from 'react';
import { submitApplication } from '@/lib/actions';

type FormState = {
  ok?: boolean;
  cooldownMs?: number;
};

const initialState: FormState = {};

export default function ApplyForm({
  labels,
  copy,
  ageHint
}: {
  labels: Record<string, string>;
  copy: Record<string, string>;
  ageHint: string;
}) {
  const [state, formAction] = useFormState(submitApplication, initialState);
  const [step, setStep] = useState(1);
  const [cooldown, setCooldown] = useState(false);

  useEffect(() => {
    if (state.ok && state.cooldownMs) {
      setCooldown(true);
      const timeout = setTimeout(() => setCooldown(false), state.cooldownMs);
      return () => clearTimeout(timeout);
    }
  }, [state]);

  return (
    <form action={formAction} className="space-y-6">
      <input type="text" name="company" className="hidden" tabIndex={-1} autoComplete="off" />

      <div className="flex items-center justify-between text-sm text-ink-500">
        <span>{copy.step} {step}/2</span>
        {cooldown && <span>{copy.cooldown}</span>}
      </div>

      <fieldset className={step === 1 ? 'space-y-4' : 'hidden'}>
        <div>
          <label className="text-sm font-medium text-ink-900" htmlFor="name">{labels.name}</label>
          <input
            id="name"
            name="name"
            required
            className="mt-2 w-full rounded-xl border border-sand-200 bg-white px-4 py-3 text-sm"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-ink-900" htmlFor="age">{labels.age}</label>
          <input
            id="age"
            name="age"
            type="number"
            min={18}
            max={45}
            required
            className="mt-2 w-full rounded-xl border border-sand-200 bg-white px-4 py-3 text-sm"
          />
          <p className="mt-2 text-xs text-ink-500">{ageHint}</p>
        </div>
        <label className="flex items-center gap-3 text-sm text-ink-700">
          <input type="checkbox" name="sochi" required className="h-4 w-4 rounded border-sand-200" />
          {labels.sochi}
        </label>
        <div>
          <label className="text-sm font-medium text-ink-900" htmlFor="telegram">{labels.telegram}</label>
          <input
            id="telegram"
            name="telegram"
            required
            placeholder="@username"
            className="mt-2 w-full rounded-xl border border-sand-200 bg-white px-4 py-3 text-sm"
          />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm font-medium text-ink-900" htmlFor="phone">{labels.phone}</label>
            <input id="phone" name="phone" className="mt-2 w-full rounded-xl border border-sand-200 bg-white px-4 py-3 text-sm" />
          </div>
          <div>
            <label className="text-sm font-medium text-ink-900" htmlFor="email">{labels.email}</label>
            <input id="email" name="email" type="email" className="mt-2 w-full rounded-xl border border-sand-200 bg-white px-4 py-3 text-sm" />
          </div>
        </div>
        <button type="button" onClick={() => setStep(2)} className="rounded-full bg-ink-900 px-5 py-2 text-sm font-semibold text-white">
          {copy.next}
        </button>
      </fieldset>

      <fieldset className={step === 2 ? 'space-y-4' : 'hidden'}>
        <div>
          <label className="text-sm font-medium text-ink-900" htmlFor="category">{labels.category}</label>
          <select id="category" name="category" required className="mt-2 w-full rounded-xl border border-sand-200 bg-white px-4 py-3 text-sm">
            <option value="">—</option>
            <option value={labels.categoryOptionsMobility}>{labels.categoryOptionsMobility}</option>
            <option value={labels.categoryOptionsDepression}>{labels.categoryOptionsDepression}</option>
            <option value={labels.categoryOptionsOther}>{labels.categoryOptionsOther}</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-ink-900" htmlFor="details">{labels.details}</label>
          <textarea id="details" name="details" rows={4} className="mt-2 w-full rounded-xl border border-sand-200 bg-white px-4 py-3 text-sm" />
        </div>
        <div className="space-y-3 text-sm text-ink-700">
          <label className="flex items-center gap-3">
            <input type="checkbox" name="consent" required className="h-4 w-4 rounded border-sand-200" />
            {labels.consent}
          </label>
          <label className="flex items-center gap-3">
            <input type="checkbox" name="sensitive" required className="h-4 w-4 rounded border-sand-200" />
            {labels.sensitive}
          </label>
          <fieldset className="space-y-2">
            <legend className="text-sm font-medium text-ink-900">{labels.photoVideo}</legend>
            <label className="flex items-center gap-3">
              <input type="radio" name="photo" value={labels.photoYes} required className="h-4 w-4 border-sand-200" />
              {labels.photoYes}
            </label>
            <label className="flex items-center gap-3">
              <input type="radio" name="photo" value={labels.photoNo} required className="h-4 w-4 border-sand-200" />
              {labels.photoNo}
            </label>
          </fieldset>
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => setStep(1)} className="rounded-full border border-sand-200 px-5 py-2 text-sm font-semibold text-ink-700">
            {copy.back}
          </button>
          <SubmitButton label={copy.submit} sending={copy.sending} disabled={cooldown} />
        </div>
        {state.ok && <p className="text-sm text-moss-500">{copy.success}</p>}
        {state.ok === false && <p className="text-sm text-red-600">{copy.error}</p>}
      </fieldset>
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
