import ru from '@/messages/ru.json';
import en from '@/messages/en.json';
import type { Locale } from '@/lib/i18n';

const fallback = ru as Messages;

export type Messages = typeof ru;

export function getMessages(locale: Locale): Messages {
  if (locale === 'en') {
    return mergeMessages(fallback, en as Messages);
  }
  return fallback;
}

function mergeMessages(base: Messages, override: Messages): Messages {
  return deepMerge(base, override) as Messages;
}

function deepMerge(target: Record<string, unknown>, source: Record<string, unknown>) {
  const output = { ...target } as Record<string, unknown>;
  Object.keys(source).forEach((key) => {
    if (isObject(source[key]) && isObject(target[key])) {
      output[key] = deepMerge(target[key] as Record<string, unknown>, source[key] as Record<string, unknown>);
    } else {
      output[key] = source[key];
    }
  });
  return output;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function createTranslator(messages: Messages) {
  return (path: string) => {
    const value = path.split('.').reduce<unknown>((acc, key) => {
      if (acc && typeof acc === 'object' && key in acc) {
        return (acc as Record<string, unknown>)[key];
      }
      return undefined;
    }, messages);
    if (typeof value === 'string') {
      return value;
    }
    return '';
  };
}
