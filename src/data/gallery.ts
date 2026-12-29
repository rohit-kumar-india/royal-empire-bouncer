import { images, type SiteImage } from './images';

export const galleryCategories = [
  'Bouncer Services',
  'VIP Protection',
  'Wedding Security',
  'Corporate Events',
  'Celebrity Security',
  'Professional Security',
] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

export interface GalleryItem {
  id: string;
  image: SiteImage;
  category: GalleryCategory;
  caption: string;
  /** layout hint for the editorial grid */
  shape?: 'tall' | 'wide' | 'square';
}

/**
 * Gallery data. To add real photos: run them through `npm run assets`, register them in
 * data/images.ts, then add an entry here. Items whose image.source === 'stock' are labelled
 * "Illustrative" on screen so stock imagery is never presented as a company deployment.
 */
export const gallery: GalleryItem[] = [
  { id: 'night-team', image: images.nightVenueTeam, category: 'Bouncer Services', caption: 'Team on duty at an evening venue', shape: 'tall' },
  { id: 'female-team', image: images.femaleTeam, category: 'Bouncer Services', caption: 'Female security personnel at an event', shape: 'tall' },
  { id: 'airport-team', image: images.airportVipTeam, category: 'VIP Protection', caption: 'Accompanying a guest at an airport terminal', shape: 'wide' },
  { id: 'wedding-lineup', image: images.weddingEntryLineup, category: 'Wedding Security', caption: 'Organised entry at a wedding venue', shape: 'tall' },
  { id: 'vip-duo', image: images.vipDuo, category: 'VIP Protection', caption: 'Personal security officers with a guest', shape: 'square' },
  { id: 'airport-formation', image: images.airportFormation, category: 'Celebrity Security', caption: 'Protective corridor for an arriving guest', shape: 'square' },
  { id: 'red-carpet', image: images.redCarpetEscort, category: 'Professional Security', caption: 'Escort along a red-carpet corridor', shape: 'tall' },
  { id: 'wedding-gate', image: images.weddingGateTeam, category: 'Wedding Security', caption: 'Bouncers stationed at a wedding gate', shape: 'tall' },
  { id: 'convoy', image: images.convoyCrowd, category: 'Celebrity Security', caption: 'Crowd management around a VIP vehicle', shape: 'tall' },
  { id: 'celebrity-escort', image: images.celebrityEscort, category: 'Celebrity Security', caption: 'Personal bodyguard on a hotel assignment', shape: 'tall' },
  { id: 'wedding-stage', image: images.weddingVenueBouncer, category: 'Wedding Security', caption: 'On duty beside a decorated wedding stage', shape: 'tall' },
  { id: 'team-move', image: images.teamOnTheMove, category: 'Bouncer Services', caption: 'Team moving in formation', shape: 'square' },
  { id: 'client-escort', image: images.clientEscort, category: 'VIP Protection', caption: 'Personal security for a private client', shape: 'tall' },
  { id: 'gunman', image: images.gunmanDetail, category: 'Professional Security', caption: 'Security personnel standing watch at a venue', shape: 'tall' },
  { id: 'team-trio', image: images.teamTrio, category: 'Bouncer Services', caption: 'Royal Empire Bouncer team members', shape: 'square' },
  { id: 'corporate-hall', image: images.stockCorporateGathering, category: 'Corporate Events', caption: 'Corporate gathering in a grand hall', shape: 'wide' },
  { id: 'corporate-audience', image: images.stockDarkAudience, category: 'Corporate Events', caption: 'Conference audience', shape: 'square' },
];
