import { site, absoluteUrl } from '../config/site';

/**
 * LocalBusiness structured data. Only verified fields are included — phone, email,
 * street address and opening hours are added automatically once set in config/site.ts.
 * No ratings, reviews or Google Business data are emitted.
 */
export function localBusinessSchema() {
  const sameAs = Object.values(site.social).filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${site.url}/#business`,
    name: site.name,
    description:
      'Professional bouncer, personal security, bodyguard and event security services based in Patna, Bihar.',
    url: absoluteUrl('/'),
    image: absoluteUrl('/og-image.jpg'),
    logo: absoluteUrl('/brand/crest-448.webp'),
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: 'IN',
      ...(site.streetAddress ? { streetAddress: site.streetAddress } : {}),
      ...(site.postalCode ? { postalCode: site.postalCode } : {}),
    },
    areaServed: [
      { '@type': 'City', name: 'Patna' },
      { '@type': 'State', name: 'Bihar' },
    ],
    ...(site.map
      ? { geo: { '@type': 'GeoCoordinates', latitude: site.map.lat, longitude: site.map.lng }, hasMap: site.map.url }
      : {}),
    ...(site.open24x7
      ? {
          openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: '00:00',
            closes: '23:59',
          },
        }
      : {}),
    ...(site.phone ? { telephone: `+${site.phone}` } : {}),
    ...(site.email ? { email: site.email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function serviceSchema(name: string, description: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: absoluteUrl(path),
    serviceType: name,
    areaServed: { '@type': 'City', name: 'Patna' },
    provider: { '@id': `${site.url}/#business` },
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
