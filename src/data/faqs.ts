import type { ServiceSlug } from './services';

export interface Faq {
  q: string;
  a: string;
}

/** General questions shared by every service page (shown after service-specific ones). */
export const generalFaqs: Faq[] = [
  {
    q: 'How do I book security with Royal Empire Bouncer?',
    a: 'Send an enquiry through the contact form, WhatsApp, or a phone call with your date, location, type of event, and an estimate of guests. Our team will discuss the requirement with you and share a suitable arrangement and quotation.',
  },
  {
    q: 'How far in advance should I enquire?',
    a: 'As early as possible — especially for weddings and peak-season dates. Short-notice requests are considered based on personnel availability at that time.',
  },
  {
    q: 'Do you provide services outside Patna?',
    a: 'Our base is Patna. Requirements in other cities and towns across Bihar can be discussed and are subject to availability and logistics.',
  },
  {
    q: 'How is pricing decided?',
    a: 'Pricing depends on the number of personnel, duration, location, type of service, and any special requirements. We share a quotation after understanding your requirement — there is no fixed one-size price.',
  },
];

export const serviceFaqs: Record<ServiceSlug, Faq[]> = {
  'male-bouncer': [
    { q: 'How many bouncers will my event need?', a: 'It depends on guest numbers, the number of entry points, the venue layout, and the nature of the event. We recommend a team size after understanding these details.' },
    { q: 'What do your bouncers wear?', a: 'Personnel are typically deployed in formal black attire. If your event has a specific dress code, let us know in advance and we will discuss it.' },
    { q: 'Can bouncers handle guest-list or pass checks?', a: 'Yes. Share your guest list, wristband, or pass system in advance and personnel will be briefed to follow it.' },
  ],
  'female-bouncer': [
    { q: 'Can female bouncers carry out frisking for women guests?', a: 'Yes. Female personnel can conduct respectful security checks for women guests where checks are part of your event’s entry process.' },
    { q: 'Can I book female bouncers along with male bouncers?', a: 'Yes. Mixed teams are common for weddings and public events and are coordinated under one security plan.' },
    { q: 'Are female bouncers available for bridal assistance?', a: 'Female personnel can accompany the bride, family members, and women guests during functions, subject to availability for your date.' },
  ],
  'vip-personal-security': [
    { q: 'Can I hire a personal bodyguard for a single day?', a: 'Yes. Personal security can be arranged for a single day, a specific appearance, or a longer engagement, subject to availability.' },
    { q: 'Will my schedule be kept confidential?', a: 'Your itinerary and personal details are shared only with the personnel and coordinators assigned to your requirement.' },
    { q: 'Can you arrange security for an airport arrival in Patna?', a: 'Yes, arrivals and departures can be planned as part of a personal security arrangement. Airport-specific rules and permissions apply.' },
  ],
  'professional-security': [
    { q: 'Do you provide security for shops and offices?', a: 'Yes. Security personnel can be arranged for showrooms, offices, hotels, residences, and other premises — for short-term or ongoing duty.' },
    { q: 'Can personnel follow our visitor policy?', a: 'Yes. Share your visitor and access rules and personnel will be briefed to follow them.' },
    { q: 'Do you offer night-shift security?', a: 'Day, night, and event-specific shifts can be discussed based on your requirement and availability.' },
  ],
  'celebrity-bodyguard': [
    { q: 'Do you coordinate with event organisers and artist management?', a: 'Yes. We prefer to coordinate in advance with organisers, managers, and venue teams so arrivals, stage access, and exits are planned.' },
    { q: 'Can you manage fans and crowds at public appearances?', a: 'Yes. Crowd and fan management — including corridors, barricade lines, and organised meet-and-greet moments — is a core part of celebrity security planning.' },
    { q: 'Is the celebrity’s visit kept confidential?', a: 'Schedules, hotel details, and movement plans are shared only with assigned personnel.' },
  ],
  'wedding-reception-security': [
    { q: 'Can you prevent uninvited guests at a wedding?', a: 'Personnel can manage entry points according to your instructions — such as invitation checks or family-member verification — and handle unwanted entries politely and firmly.' },
    { q: 'Do you provide security for baraat processions?', a: 'Yes. Personnel can accompany the baraat to help keep the route organised and the procession safe, in coordination with any local permissions.' },
    { q: 'Can security help with wedding parking?', a: 'Yes. Parking coordination and vehicle flow can be included in the wedding security arrangement.' },
  ],
  'corporate-event-security': [
    { q: 'Can your team work with our registration or badge system?', a: 'Yes. Personnel are briefed on your registration and badge process and help enforce access to restricted areas.' },
    { q: 'Do you coordinate with event management agencies?', a: 'Yes. We work alongside your event agency or admin team and align with the run of show.' },
    { q: 'Can you provide security for a chief guest or senior leadership?', a: 'Yes. Escort and movement security for dignitaries and leadership can be planned as part of the event arrangement.' },
  ],
  'gunman-services': [
    { q: 'Is it legal to hire an armed security guard in India?', a: 'Armed private security is regulated in India. It may be arranged only where personnel hold valid licences and the deployment complies with the Arms Act, the Private Security Agencies (Regulation) Act and applicable state rules. We assess every request against these requirements.' },
    { q: 'Can armed security be provided at short notice?', a: 'Not always. Because licensing and authorisation requirements must be satisfied, armed arrangements may take longer to confirm than unarmed security.' },
    { q: 'What if armed security is not permissible for my requirement?', a: 'We will tell you clearly and suggest suitable unarmed security arrangements instead.' },
  ],
};
