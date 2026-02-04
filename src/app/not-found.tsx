import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-sand-50 px-6">
      <div className="max-w-md text-center">
        <p className="text-xs font-semibold uppercase text-ink-500">404</p>
        <h1 className="mt-3 text-3xl font-semibold text-ink-900">Страница не найдена</h1>
        <p className="mt-3 text-sm text-ink-700">
          Мы не нашли эту страницу. Возможно, ссылка устарела или вы ошиблись в адресе.
        </p>
        <Link href="/ru" className="mt-6 inline-flex rounded-full bg-ink-900 px-5 py-2 text-sm font-semibold text-white">
          Вернуться на главную
        </Link>
      </div>
    </div>
  );
}
