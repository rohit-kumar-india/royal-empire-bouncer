import type { LucideIcon } from 'lucide-react';
import { Shield, ShieldUser, Crown, ShieldCheck, Star, Gem, Briefcase, Scale } from 'lucide-react';
import { images, type SiteImage } from './images';

export type ServiceSlug =
  | 'male-bouncer'
  | 'female-bouncer'
  | 'vip-personal-security'
  | 'professional-security'
  | 'celebrity-bodyguard'
  | 'wedding-reception-security'
  | 'corporate-event-security'
  | 'gunman-services';

export interface Service {
  slug: ServiceSlug;
  title: string;
  /** short label for menus */
  navLabel: string;
  icon: LucideIcon;
  image: SiteImage;
  heroImage: SiteImage;
  /** one-line card description */
  summary: string;
  /** compelling page headline */
  headline: string;
  /** 2–3 sentence description for the services overview page */
  overview: string;
  highlights: string[];
  intro: string[];
  covers: { title: string; text: string }[];
  occasions: string[];
  features: { title: string; text: string }[];
  why: string[];
  related: ServiceSlug[];
  /** Optional compliance notice shown prominently */
  notice?: string;
  seo: { title: string; description: string };
}

export const services: Service[] = [
  {
    slug: 'male-bouncer',
    title: 'Male Bouncer Services',
    navLabel: 'Male Bouncers',
    icon: Shield,
    image: images.maleBouncerTeam,
    heroImage: images.nightVenueTeam,
    summary: 'Professional male bouncers for venues, private gatherings, and events.',
    headline: 'A composed presence at every entrance.',
    overview:
      'Trained male bouncers who manage entry points, guide guests, and keep crowds orderly — from club nights and private parties to large public gatherings across Patna.',
    highlights: ['Entry & access control', 'Crowd flow management', 'Venue & stage security'],
    intro: [
      'A well-run event depends on the people at its doors. Our male bouncers are deployed to manage access, guide guests, and keep the atmosphere calm and organised — so hosts can focus on the occasion, not the crowd.',
      'Every deployment is planned around the venue layout, expected guest numbers, and the kind of event you are hosting. Our personnel are briefed on entry rules, sensitive areas, and how you want guests to be treated before the first guest arrives.',
    ],
    covers: [
      { title: 'Access control', text: 'Guest-list checks, wristband or pass verification, and managing entry and exit points.' },
      { title: 'Crowd management', text: 'Keeping queues, dance floors, stage fronts, and exits moving safely and in order.' },
      { title: 'Incident response', text: 'Calm, measured handling of disputes or disruptive behaviour, escalated appropriately.' },
      { title: 'Stage & VIP zones', text: 'Restricting access to backstage, performer, and VIP areas to authorised people.' },
    ],
    occasions: ['Clubs, lounges & bars', 'Private parties', 'Concerts & live shows', 'Exhibitions & fairs', 'Political & public rallies', 'Restaurant & hotel events'],
    features: [
      { title: 'Briefed before deployment', text: 'Personnel understand your venue, timings, and house rules before duty begins.' },
      { title: 'Formal, uniform appearance', text: 'A disciplined dress code that complements the tone of your event.' },
      { title: 'Firm but courteous', text: 'Protection that respects guests — authority without aggression.' },
      { title: 'Scalable team sizes', text: 'From a two-person door team to larger deployments for crowded events.' },
    ],
    why: [
      'Deployment planned around your venue and guest count',
      'One point of coordination for the security team',
      'Disciplined conduct that reflects well on your event',
      'Flexible for one-time events or recurring venue duty',
    ],
    related: ['female-bouncer', 'wedding-reception-security', 'corporate-event-security'],
    seo: {
      title: 'Male Bouncer Services in Patna | Royal Empire Bouncer',
      description:
        'Hire professional male bouncers in Patna for clubs, parties, concerts and events. Access control, crowd management and venue security by Royal Empire Bouncer.',
    },
  },
  {
    slug: 'female-bouncer',
    title: 'Female Bouncer Services',
    navLabel: 'Female Bouncers',
    icon: ShieldUser,
    image: images.femaleTeam,
    heroImage: images.femaleTeam,
    summary: 'Female security professionals for events and situations requiring dedicated female personnel.',
    headline: 'Dedicated female security, handled with care.',
    overview:
      'Female security personnel for women-only areas, guest frisking, bridal and family assistance, and any situation where a female officer is the appropriate choice.',
    highlights: ['Women guest frisking & checks', 'Bridal & family assistance', 'Privacy-sensitive areas'],
    intro: [
      'Many events need female security personnel — for respectful guest checks, women-only enclosures, bridal rooms, or simply so every guest feels comfortable approaching security.',
      'Our female bouncers work alongside or independently of male teams, bringing the same discipline and alertness with the sensitivity these situations require.',
    ],
    covers: [
      { title: 'Respectful guest checks', text: 'Frisking and bag checks for women guests, carried out discreetly and courteously.' },
      { title: 'Women-only enclosures', text: 'Managing ladies’ sections, green rooms, and changing areas at events.' },
      { title: 'Bridal & family support', text: 'Accompanying the bride, family members, and women guests during ceremonies.' },
      { title: 'Female VIP accompaniment', text: 'Personal security for women executives, artists, and public figures.' },
    ],
    occasions: ['Weddings & sangeet nights', 'Women-centric events', 'College & cultural festivals', 'Fashion shows & launches', 'Religious & community gatherings', 'Hospital & institutional events'],
    features: [
      { title: 'Sensitive situations', text: 'Trained to handle privacy-sensitive duties with discretion.' },
      { title: 'Works with mixed teams', text: 'Coordinates seamlessly with male bouncers on the same deployment.' },
      { title: 'Guest-friendly approach', text: 'Approachable for women and families who need assistance.' },
      { title: 'Professional presentation', text: 'Uniformed, formal, and in keeping with your event’s tone.' },
    ],
    why: [
      'Female personnel for checks that should not be done by men',
      'Greater comfort for women guests and families',
      'Can be combined with male teams under one plan',
      'Suitable for traditional and modern events alike',
    ],
    related: ['male-bouncer', 'wedding-reception-security', 'vip-personal-security'],
    seo: {
      title: 'Female Bouncer Services in Patna | Lady Bouncers for Events',
      description:
        'Book female bouncers in Patna for weddings, women-only areas, guest frisking and event security. Professional lady security personnel by Royal Empire Bouncer.',
    },
  },
  {
    slug: 'vip-personal-security',
    title: 'VIP Personal Security',
    navLabel: 'VIP Personal Security',
    icon: Crown,
    image: images.vipDuo,
    heroImage: images.airportVipTeam,
    summary: 'Personalised protection arrangements for VIPs, executives, and individuals.',
    headline: 'Discreet protection, planned around you.',
    overview:
      'Personal security officers who accompany VIPs, business leaders, and private individuals — planned around your schedule, routes, and the level of visibility you prefer.',
    highlights: ['Close protection officers', 'Movement & route coordination', 'Discreet, low-profile options'],
    intro: [
      'Personal security is personal. Some clients want a visible presence that deters unwanted attention; others prefer officers who blend into the background. We plan the arrangement around your schedule, your routes, and the impression you want to create.',
      'Whether you need protection for a single day — an airport arrival, a meeting, a public appearance — or for a longer period, our officers coordinate closely with you or your team at every step.',
    ],
    covers: [
      { title: 'Close protection', text: 'Officers who stay near the principal and manage their immediate surroundings.' },
      { title: 'Arrival & departure', text: 'Airport, railway station, hotel, and venue arrivals handled in an organised way.' },
      { title: 'Movement coordination', text: 'Planning routes, entry points, and vehicle drop-offs in advance.' },
      { title: 'Privacy & discretion', text: 'Low-profile deployments that keep attention away from the principal.' },
    ],
    occasions: ['Business leaders & executives', 'Visiting dignitaries', 'Airport & station arrivals', 'High-profile meetings', 'Family & private outings', 'Short or extended engagements'],
    features: [
      { title: 'Tailored to your routine', text: 'Arrangements built around your itinerary, not a fixed template.' },
      { title: 'Confidential by default', text: 'Your schedule and details are shared only with assigned personnel.' },
      { title: 'Visible or discreet', text: 'Choose a deterrent presence or a low-profile escort.' },
      { title: 'Single point of contact', text: 'One coordinator for timings, changes, and updates.' },
    ],
    why: [
      'Arrangements planned around your schedule and routes',
      'Discretion and confidentiality in every assignment',
      'Officers in formal attire suited to business settings',
      'Available for short visits or longer engagements',
    ],
    related: ['celebrity-bodyguard', 'gunman-services', 'professional-security'],
    seo: {
      title: 'VIP Security & Personal Bodyguard Services in Patna',
      description:
        'Personal bodyguard and VIP security services in Patna. Close protection, airport arrivals and movement coordination for executives and individuals.',
    },
  },
  {
    slug: 'professional-security',
    title: 'Professional Security Service',
    navLabel: 'Professional Security',
    icon: ShieldCheck,
    image: images.redCarpetEscort,
    heroImage: images.redCarpetEscort,
    summary: 'Professional security arrangements for establishments, venues, and private requirements.',
    headline: 'Order, vigilance, and a reassuring presence.',
    overview:
      'Security personnel for establishments, showrooms, offices, venues, and private properties — for single events or ongoing duty, arranged around your premises and hours.',
    highlights: ['Premises & venue security', 'Visitor management', 'Short-term or ongoing duty'],
    intro: [
      'Not every security need is an event. Showrooms, offices, hotels, residences, and venues often need dependable personnel who keep watch, manage visitors, and respond calmly when something is out of place.',
      'We discuss your premises, operating hours, and specific concerns, then suggest a deployment that fits — whether for a single day, a season, or on an ongoing basis.',
    ],
    covers: [
      { title: 'Premises watch', text: 'Visible presence at entrances, parking areas, and key points of your property.' },
      { title: 'Visitor management', text: 'Greeting, verifying, and directing visitors according to your policy.' },
      { title: 'Opening & closing support', text: 'Personnel present during sensitive times such as cash handling or closing hours.' },
      { title: 'Special requirements', text: 'Temporary cover for renovations, inaugurations, sales, or high-footfall days.' },
    ],
    occasions: ['Showrooms & retail outlets', 'Offices & business premises', 'Hotels & restaurants', 'Residences & farmhouses', 'Inaugurations & openings', 'Construction & storage sites'],
    features: [
      { title: 'Planned around your premises', text: 'Deployment points chosen after understanding the layout.' },
      { title: 'Shift flexibility', text: 'Day, night, or event-specific timings as required.' },
      { title: 'Policy-aware personnel', text: 'Officers follow your visitor and access rules.' },
      { title: 'Courteous to customers', text: 'Security that supports, not deters, your genuine visitors.' },
    ],
    why: [
      'Suitable for commercial, hospitality, and private premises',
      'Arrangements that follow your own access policies',
      'Short-term cover or ongoing deployment',
      'Coordinated through a single point of contact',
    ],
    related: ['male-bouncer', 'corporate-event-security', 'gunman-services'],
    seo: {
      title: 'Professional Security Agency in Patna | Royal Empire Bouncer',
      description:
        'Professional security services in Patna for showrooms, offices, hotels, residences and venues. Visitor management and premises security, short-term or ongoing.',
    },
  },
  {
    slug: 'celebrity-bodyguard',
    title: 'Celebrity Bodyguard Services',
    navLabel: 'Celebrity Bodyguards',
    icon: Star,
    image: images.airportFormation,
    heroImage: images.convoyCrowd,
    summary: 'Personal protection and movement security for celebrities and public personalities.',
    headline: 'Composure in the spotlight.',
    overview:
      'Bodyguards and crowd-control teams for artists, performers, and public personalities — from airport arrivals and hotel stays to stage appearances and fan meet-ups.',
    highlights: ['Arrival & airport movement', 'Fan & crowd management', 'Stage & backstage control'],
    intro: [
      'Public appearances bring excitement — and crowds. Our celebrity security arrangements are designed to let artists and personalities meet their audience while keeping movement controlled and their personal space respected.',
      'We coordinate with organisers, managers, and venue teams in advance so arrival points, holding rooms, stage access, and exit routes are planned before the principal arrives in Patna.',
    ],
    covers: [
      { title: 'Personal bodyguards', text: 'Officers who stay close to the personality throughout the engagement.' },
      { title: 'Crowd & fan control', text: 'Human corridors, barricade lines, and organised photo or meet-and-greet moments.' },
      { title: 'Movement security', text: 'Airport, hotel, vehicle, and venue transitions planned step by step.' },
      { title: 'Backstage & green rooms', text: 'Restricting access to authorised crew and guests only.' },
    ],
    occasions: ['Film promotions & premieres', 'Concerts & live shows', 'Brand launches & store openings', 'Airport & hotel arrivals', 'College & cultural festivals', 'Private appearances'],
    features: [
      { title: 'Advance coordination', text: 'Plans shared with organisers and managers before the visit.' },
      { title: 'Calm crowd handling', text: 'Firm, respectful management of enthusiastic fans.' },
      { title: 'Team formations', text: 'Personnel positioned to create clear movement corridors.' },
      { title: 'Discretion', text: 'Schedules and locations kept confidential.' },
    ],
    why: [
      'Planning built for crowded public appearances',
      'Coordination with event organisers and artist management',
      'Formations that keep movement smooth and controlled',
      'Respectful handling of fans and media',
    ],
    related: ['vip-personal-security', 'male-bouncer', 'corporate-event-security'],
    seo: {
      title: 'Celebrity Bodyguard Services in Patna | Royal Empire Bouncer',
      description:
        'Celebrity bodyguard and crowd-control services in Patna for film promotions, concerts, launches and airport arrivals. Planned movement security for public figures.',
    },
  },
  {
    slug: 'wedding-reception-security',
    title: 'Wedding & Reception Security',
    navLabel: 'Wedding Security',
    icon: Gem,
    image: images.weddingStageTeam,
    heroImage: images.weddingGateTeam,
    summary: 'Guest entry, crowd management, venue monitoring, and event security for weddings.',
    headline: 'Celebrate freely. We’ll keep it graceful.',
    overview:
      'Bouncers and security teams for weddings, receptions, and family functions — managing gates, baraat movement, stage areas, gifts, and parking so the celebration stays organised.',
    highlights: ['Gate & guest entry', 'Baraat & stage management', 'Parking coordination'],
    intro: [
      'Indian weddings are joyous, crowded, and full of moving parts. Uninvited guests, overcrowded stages, gift counters, parking queues, and late-night celebrations all need quiet, organised supervision.',
      'We plan with the family or wedding planner — understanding the venue, functions, guest numbers, and sensitive moments — so the security team supports the celebration rather than standing apart from it.',
    ],
    covers: [
      { title: 'Guest entry', text: 'Managing main gates and entrances, and politely handling uninvited entries.' },
      { title: 'Crowd & stage management', text: 'Keeping the varmala stage, dance floor, and photo areas orderly.' },
      { title: 'Baraat & procession', text: 'Accompanying the baraat and keeping the route clear and safe.' },
      { title: 'Parking & venue monitoring', text: 'Coordinating vehicle flow and watching over gifts, valuables, and exits.' },
    ],
    occasions: ['Wedding ceremonies', 'Receptions', 'Sangeet & mehendi nights', 'Tilak & engagement functions', 'Anniversary celebrations', 'Destination & farmhouse weddings'],
    features: [
      { title: 'Function-by-function planning', text: 'Different arrangements for each ceremony and timing.' },
      { title: 'Male & female personnel', text: 'Mixed teams for respectful handling of all guests.' },
      { title: 'Family-friendly conduct', text: 'Courteous with elders, children, and guests.' },
      { title: 'Planner coordination', text: 'Works alongside decorators, caterers, and event managers.' },
    ],
    why: [
      'Arrangements shaped around your ceremonies and venue',
      'Male and female bouncers available together',
      'Discreet presence that keeps the celebration graceful',
      'Support for parking, gates, stage, and valuables',
    ],
    related: ['female-bouncer', 'male-bouncer', 'vip-personal-security'],
    seo: {
      title: 'Wedding Security Services in Patna | Bouncers for Weddings',
      description:
        'Wedding and reception security in Patna — bouncers for guest entry, baraat, stage and crowd management, and parking coordination. Male & female personnel available.',
    },
  },
  {
    slug: 'corporate-event-security',
    title: 'Corporate Event Security',
    navLabel: 'Corporate Events',
    icon: Briefcase,
    image: images.stockDarkAudience,
    heroImage: images.stockCorporateGathering,
    summary: 'Security for corporate gatherings, conferences, launches, and business events.',
    headline: 'Security that matches your brand standard.',
    overview:
      'Formal security teams for conferences, AGMs, product launches, dealer meets, and award nights — managing registrations, delegate access, stage areas, and VIP movement.',
    highlights: ['Delegate & guest access', 'Stage & speaker security', 'VIP & dignitary movement'],
    intro: [
      'Corporate events reflect your brand. Security personnel are often the first people guests meet, so their presentation and conduct matter as much as their vigilance.',
      'We coordinate with your admin, HR, or event agency to align with registration processes, badge systems, run-of-show timings, and the movement of senior leadership or chief guests.',
    ],
    covers: [
      { title: 'Access & registration', text: 'Supporting registration desks, badge checks, and restricted-area access.' },
      { title: 'Stage & speaker areas', text: 'Keeping stages, podiums, and green rooms secure during the programme.' },
      { title: 'Dignitary movement', text: 'Escorting chief guests and leadership between arrival, stage, and exit.' },
      { title: 'Asset & venue watch', text: 'Monitoring equipment, product displays, and exits throughout the event.' },
    ],
    occasions: ['Conferences & seminars', 'Product & brand launches', 'Dealer & distributor meets', 'AGMs & board events', 'Award nights & galas', 'Exhibitions & trade shows'],
    features: [
      { title: 'Corporate presentation', text: 'Formal attire and conduct suited to business audiences.' },
      { title: 'Process alignment', text: 'Works with your registration, badge, and access rules.' },
      { title: 'Run-of-show awareness', text: 'Personnel briefed on programme timings and key moments.' },
      { title: 'Agency-friendly', text: 'Coordinates smoothly with event management partners.' },
    ],
    why: [
      'Professional presentation that suits corporate audiences',
      'Alignment with your registration and access processes',
      'Planned movement for leadership and chief guests',
      'One coordinator for your event or admin team',
    ],
    related: ['professional-security', 'vip-personal-security', 'male-bouncer'],
    seo: {
      title: 'Corporate Event Security in Patna | Royal Empire Bouncer',
      description:
        'Corporate event security in Patna for conferences, product launches, dealer meets and award nights. Delegate access, stage security and VIP movement.',
    },
  },
  {
    slug: 'gunman-services',
    title: 'Gunman Services',
    navLabel: 'Gunman Services',
    icon: Scale,
    image: images.gunmanDetail,
    heroImage: images.gunmanDetail,
    summary: 'Armed security personnel, subject to applicable licensing, authorisation, and Indian legal requirements.',
    headline: 'Armed protection — strictly within the law.',
    overview:
      'Where the situation genuinely requires it, licensed armed security personnel can be arranged — only with valid licences, proper authorisation, and full compliance with Indian law.',
    highlights: ['Licensed personnel only', 'Legal compliance first', 'Assessed case by case'],
    notice:
      'Armed security services are provided only where permitted under applicable Indian laws, including the Arms Act, 1959, the Arms Rules, the Private Security Agencies (Regulation) Act, 2005 and the rules of the State of Bihar. Availability depends on valid licences, authorisation, and the specific requirement. Royal Empire Bouncer does not deploy armed personnel without the necessary legal authorisation.',
    intro: [
      'Some situations — high-value movement, sensitive locations, or specific risk concerns — may call for armed security. These arrangements are serious, regulated, and never offered casually.',
      'Every enquiry is assessed individually. Armed personnel are deployed only where they hold valid licences, where the arrangement is legally permissible, and where all required authorisations are in place. If armed security is not appropriate or permissible for your requirement, we will tell you and suggest suitable unarmed alternatives.',
    ],
    covers: [
      { title: 'Requirement assessment', text: 'Understanding why armed security is being considered and whether it is appropriate.' },
      { title: 'Licence verification', text: 'Deployment only of personnel holding valid, applicable licences.' },
      { title: 'Authorised deployment', text: 'Arrangements made strictly within the scope permitted by law and authorities.' },
      { title: 'Combined teams', text: 'Armed personnel coordinated with unarmed bouncers where suitable.' },
    ],
    occasions: ['High-value asset movement', 'Sensitive business premises', 'Assessed personal-risk situations', 'Large events with specific risk concerns', 'Remote or farmhouse properties', 'Other lawfully permitted requirements'],
    features: [
      { title: 'Compliance before commitment', text: 'No arrangement is confirmed until legal requirements are satisfied.' },
      { title: 'Restraint and discipline', text: 'Armed personnel are expected to act with the highest restraint.' },
      { title: 'Transparent advice', text: 'Clear guidance when unarmed security is the better option.' },
      { title: 'Documentation', text: 'Relevant documentation discussed and shared as required by law.' },
    ],
    why: [
      'Legal compliance is a precondition, not an afterthought',
      'Honest assessment of whether armed security is needed',
      'Integration with wider unarmed security arrangements',
      'Disciplined personnel and clear conduct expectations',
    ],
    related: ['vip-personal-security', 'professional-security', 'celebrity-bodyguard'],
    seo: {
      title: 'Gunman Services in Patna | Licensed Armed Security',
      description:
        'Licensed armed security (gunman) services in Patna, provided only with valid licences and authorisation under applicable Indian law. Assessed case by case.',
    },
  },
];

export const getService = (slug?: string) => services.find((s) => s.slug === slug);
