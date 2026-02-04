'use server';

import { siteConfig } from '@/lib/site';

const cooldownMs = 20000;

function sanitize(value: string) {
  return value.trim();
}

function withinRange(value: number, min: number, max: number) {
  return value >= min && value <= max;
}

async function sendTelegram(message: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return { ok: false, error: 'Telegram not configured' };
  }
  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text: message })
  });
  if (!response.ok) {
    return { ok: false, error: 'Telegram request failed' };
  }
  return { ok: true };
}

function buildMeta() {
  return `\n\nИсточник: ${siteConfig.domain || 'домен не задан'}\nСайт: VRability`;
}

export async function submitApplication(formData: FormData) {
  const honeypot = sanitize(String(formData.get('company') || ''));
  if (honeypot) {
    return { ok: true };
  }

  const name = sanitize(String(formData.get('name') || ''));
  const age = Number(formData.get('age'));
  const sochi = formData.get('sochi') === 'on';
  const telegram = sanitize(String(formData.get('telegram') || ''));
  const phone = sanitize(String(formData.get('phone') || ''));
  const email = sanitize(String(formData.get('email') || ''));
  const category = sanitize(String(formData.get('category') || ''));
  const details = sanitize(String(formData.get('details') || ''));
  const consent = formData.get('consent') === 'on';
  const sensitive = formData.get('sensitive') === 'on';
  const photo = sanitize(String(formData.get('photo') || ''));

  if (!name || !telegram || !sochi || !consent || !sensitive || !photo || !category) {
    return { ok: false };
  }
  if (!Number.isFinite(age) || !withinRange(age, 18, 45)) {
    return { ok: false };
  }

  const message = [
    'Новая заявка участника VRability',
    `Имя: ${name}`,
    `Возраст: ${age}`,
    `Сочи: ${sochi ? 'да' : 'нет'}`,
    `Telegram: ${telegram}`,
    phone ? `Телефон: ${phone}` : null,
    email ? `Email: ${email}` : null,
    `Категория: ${category}`,
    `Комментарий: ${details}`,
    `Фото/видео: ${photo}`,
    buildMeta()
  ]
    .filter(Boolean)
    .join('\n');

  const result = await sendTelegram(message);
  return { ok: result.ok, cooldownMs };
}

export async function submitPartner(formData: FormData) {
  const honeypot = sanitize(String(formData.get('company') || ''));
  if (honeypot) {
    return { ok: true };
  }

  const org = sanitize(String(formData.get('org') || ''));
  const contact = sanitize(String(formData.get('contact') || ''));
  const format = formData.getAll('supportFormat').map(String).join(', ');
  const messageText = sanitize(String(formData.get('message') || ''));
  const consent = formData.get('consent') === 'on';

  if (!org || !contact || !consent) {
    return { ok: false };
  }

  const message = [
    'Заявка партнёра VRability',
    `Организация: ${org}`,
    `Контакт: ${contact}`,
    `Формат поддержки: ${format}`,
    `Комментарий: ${messageText}`,
    buildMeta()
  ]
    .filter(Boolean)
    .join('\n');

  const result = await sendTelegram(message);
  return { ok: result.ok, cooldownMs };
}

export async function submitContact(formData: FormData) {
  const honeypot = sanitize(String(formData.get('company') || ''));
  if (honeypot) {
    return { ok: true };
  }

  const name = sanitize(String(formData.get('name') || ''));
  const contact = sanitize(String(formData.get('contact') || ''));
  const messageText = sanitize(String(formData.get('message') || ''));
  const consent = formData.get('consent') === 'on';

  if (!name || !contact || !messageText || !consent) {
    return { ok: false };
  }

  const message = [
    'Сообщение через форму VRability',
    `Имя: ${name}`,
    `Контакт: ${contact}`,
    `Сообщение: ${messageText}`,
    buildMeta()
  ].join('\n');

  const result = await sendTelegram(message);
  return { ok: result.ok, cooldownMs };
}
