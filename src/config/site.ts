/**
 * ─────────────────────────────────────────────────────────────
 *  BUSINESS CONFIGURATION — single source of truth.
 *  Every value marked TODO must be supplied / verified by
 *  Royal Empire Bouncer before the site is published.
 *  Leave a value as `null` and the site hides or gracefully
 *  replaces any button that depends on it (no dead links).
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  name: 'Royal Empire Bouncer',
  shortName: 'Royal Empire',
  tagline: 'Premium Security & Protection Services',
  /** Live production domain (no trailing slash). Used for canonical URLs, Open Graph and schema. */
  url: 'https://www.royalempirebouncerpatna.com',
  city: 'Patna',
  region: 'Bihar',
  country: 'India',
  locationLabel: 'Patna, Bihar, India',

  /** TODO: full verified street address. Keep null until confirmed — it is NOT shown or used in structured data while null. */
  streetAddress: null as string | null,
  postalCode: null as string | null,

  /** Google Business Profile location (from the business's own Maps link). */
  map: {
    url: 'https://maps.app.goo.gl/Xjh8GckkZC5oNyT86',
    lat: 25.5906917,
    lng: 85.135582,
  } as { url: string; lat: number; lng: number } | null,

  /** Digits only incl. country code. */
  phone: '916202910036' as string | null,
  /** Digits only incl. country code. */
  whatsapp: '916202910036' as string | null,
  email: 'royalempirebouncer@gmail.com' as string | null,

  hours: 'Open 24 hours, 7 days a week' as string | null,
  /** Used for structured data; set false if hours change. */
  open24x7: true,

  social: {
    /** Handle seen in the brand's own reel caption — TODO: confirm this is the official account. */
    instagram: 'https://www.instagram.com/royal_empire__bouncer__patna1/' as string | null,
    facebook: null as string | null,
    youtube: null as string | null,
  },

  defaultWhatsAppMessage:
    'Hello Royal Empire Bouncer, I would like to enquire about security services. ',
} as const;

export const placeholders = {
  phone: '[PHONE NUMBER]',
  whatsapp: '[WHATSAPP NUMBER]',
  email: '[EMAIL ADDRESS]',
  address: '[VERIFIED OFFICE ADDRESS]',
  hours: '[BUSINESS HOURS]',
};

const fmtIndian = (digits: string) => {
  const d = digits.replace(/\D/g, '');
  const local = d.startsWith('91') && d.length === 12 ? d.slice(2) : d;
  return local.length === 10 ? `+91 ${local.slice(0, 5)} ${local.slice(5)}` : `+${d}`;
};

export const contact = {
  phoneDisplay: site.phone ? fmtIndian(site.phone) : placeholders.phone,
  phoneHref: site.phone ? `tel:+${site.phone.replace(/\D/g, '')}` : null,
  whatsappDisplay: site.whatsapp ? fmtIndian(site.whatsapp) : placeholders.whatsapp,
  emailDisplay: site.email ?? placeholders.email,
  emailHref: site.email ? `mailto:${site.email}` : null,
  whatsappHref: (message: string = site.defaultWhatsAppMessage) =>
    site.whatsapp
      ? `https://wa.me/${site.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
      : null,
};

export const absoluteUrl = (path = '/') => `${site.url}${path === '/' ? '/' : path}`;
