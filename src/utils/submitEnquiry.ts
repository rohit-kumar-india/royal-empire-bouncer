import type { EnquiryValues } from './validation';
import { services } from '../data/services';

/**
 * ─── FORM INTEGRATION POINT ───────────────────────────────────────────
 * Set VITE_ENQUIRY_ENDPOINT in `.env` to any endpoint that accepts a JSON POST
 * (e.g. Formspree "https://formspree.io/f/xxxx", Getform, Web3Forms, or your own API).
 * Until it is set, submissions return `not-configured` and the UI tells the visitor
 * honestly that nothing was sent, offering WhatsApp / call / email instead.
 * ──────────────────────────────────────────────────────────────────────
 */
export type SubmitResult = { status: 'sent' } | { status: 'not-configured' } | { status: 'error'; message: string };

const ENDPOINT = (import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined)?.trim();

export const isEnquiryConfigured = Boolean(ENDPOINT);

export function enquiryToText(v: EnquiryValues) {
  const service = services.find((s) => s.slug === v.service)?.title ?? v.service;
  return [
    'New security enquiry — Royal Empire Bouncer',
    `Name: ${v.fullName}`,
    `Mobile: ${v.mobile}`,
    v.email && `Email: ${v.email}`,
    `Service: ${service}`,
    `Date: ${v.eventDate}`,
    `Location: ${v.location}`,
    v.personnel && `Personnel required: ${v.personnel}`,
    v.message && `Details: ${v.message}`,
  ]
    .filter(Boolean)
    .join('\n');
}

export async function submitEnquiry(values: EnquiryValues, startedAt: number): Promise<SubmitResult> {
  // Spam protection: honeypot filled, or submitted implausibly fast → silently treat as sent (bots get no signal).
  if (values.website || Date.now() - startedAt < 2500) return { status: 'sent' };
  if (!ENDPOINT) return { status: 'not-configured' };

  const { website: _hp, ...payload } = values;
  void _hp;
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        ...payload,
        serviceTitle: services.find((s) => s.slug === values.service)?.title,
        submittedAt: new Date().toISOString(),
        source: typeof window !== 'undefined' ? window.location.href : '',
      }),
    });
    if (!res.ok) return { status: 'error', message: `The server responded with ${res.status}.` };
    return { status: 'sent' };
  } catch {
    return { status: 'error', message: 'We could not reach the server. Please check your connection.' };
  }
}
