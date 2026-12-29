import { z } from 'zod';
import { services } from '../data/services';

/** Accepts 10-digit Indian mobiles starting 6–9, optionally prefixed by +91 / 91 / 0, with spaces or dashes. */
export const INDIAN_MOBILE = /^(?:\+?91|0)?[6-9]\d{9}$/;
export const normaliseMobile = (v: string) => v.replace(/[\s\-()]/g, '');

const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};
export const minEventDate = todayISO;

const serviceSlugs = services.map((s) => s.slug) as [string, ...string[]];

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name.')
    .max(80, 'Name is too long.')
    .regex(/^[\p{L} .'-]+$/u, 'Please use letters only.'),
  mobile: z
    .string()
    .trim()
    .min(1, 'Please enter your mobile number.')
    .refine((v) => INDIAN_MOBILE.test(normaliseMobile(v)), 'Enter a valid 10-digit Indian mobile number.'),
  email: z.union([z.literal(''), z.email('Enter a valid email address.')]),
  service: z.enum(serviceSlugs, { message: 'Please select the service you need.' }),
  eventDate: z
    .string()
    .min(1, 'Please choose the event or requirement date.')
    .refine((v) => v >= todayISO(), 'Date cannot be in the past.'),
  location: z.string().trim().min(2, 'Please enter the event location.').max(120, 'Location is too long.'),
  personnel: z
    .string()
    .trim()
    .refine((v) => v === '' || (/^\d{1,4}$/.test(v) && Number(v) >= 1), 'Enter a number (e.g. 4).'),
  message: z.string().trim().max(1500, 'Please keep this under 1500 characters.'),
  /** honeypot — must stay empty */
  website: z.string().max(0),
});

export type EnquiryValues = z.infer<typeof enquirySchema>;
