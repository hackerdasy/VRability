import Link from 'next/link';
export default function MiniProgress({
  raised,
  goal,
  locale,
  label
}: {
  raised: number;
  goal: number;
  locale: string;
  label: string;
}) {
  const percentage = Math.min(100, Math.round((raised / goal) * 100));
  return (
    <Link
      href={`/${locale}/support`}
      className="block rounded-2xl border border-sand-100 bg-white p-6 shadow-soft"
    >
      <div className="flex items-center justify-between text-sm text-ink-600">
        <span>{label}</span>
        <span>{percentage}%</span>
      </div>
      <div className="mt-3 text-xl font-semibold text-ink-900">
        {raised.toLocaleString(locale === 'en' ? 'en-US' : 'ru-RU')} ₽
      </div>
      <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-sand-100">
        <div className="h-full rounded-full bg-ink-900" style={{ width: `${percentage}%` }} />
      </div>
    </Link>
  );
}
