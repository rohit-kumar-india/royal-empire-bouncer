import { images, galleryVideos, type SiteImage } from './images';

export interface GalleryVideo {
  src: string;
  poster: string;
  label: string;
}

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
  /** when set, the tile shows a play badge and the lightbox plays this clip */
  video?: GalleryVideo;
  /** layout hint for the editorial grid */
  shape?: 'tall' | 'wide' | 'square';
}

/**
 * Gallery data. To add real photos: run them through `npm run assets`, register them in
 * data/images.ts, then add an entry here. Items whose image.source === 'stock' are labelled
 * "Illustrative" on screen so stock imagery is never presented as a company deployment.
 */
export const gallery: GalleryItem[] = [
  { id: 'hero-team', image: { ...images.heroTeamNight, focus: '50% 62%' }, category: 'Bouncer Services', caption: 'Royal Empire Bouncer team at a night event', shape: 'tall' },
  { id: 'v-team-patna', image: images.gvTeamPatna, video: galleryVideos.teamPatna, category: 'Bouncer Services', caption: 'Royal Empire Bouncers on duty in Patna', shape: 'tall' },
  { id: 'male-team', image: images.maleBouncerTeam, category: 'Bouncer Services', caption: 'Male bouncer team at a banquet hall', shape: 'tall' },
  { id: 'wedding-stage-team', image: images.weddingStageTeam, category: 'Wedding Security', caption: 'Our team with the bride and groom on stage', shape: 'square' },
  { id: 'v-celebrity-airport', image: images.gvCelebrityAirport, video: galleryVideos.celebrityAirport, category: 'Celebrity Security', caption: 'Airport security for actress Shraddha Kapoor', shape: 'tall' },
  { id: 'female-team', image: images.femaleTeam, category: 'Bouncer Services', caption: 'Female security personnel at an event', shape: 'tall' },
  { id: 'airport-team', image: images.airportVipTeam, category: 'VIP Protection', caption: 'Accompanying a guest at an airport terminal', shape: 'wide' },
  { id: 'v-wedding-walk', image: images.gvWeddingWalk, video: galleryVideos.weddingWalk, category: 'Wedding Security', caption: 'Escorting guests through a wedding venue', shape: 'tall' },
  { id: 'wedding-couple', image: images.weddingCoupleGuard, category: 'Wedding Security', caption: 'Bodyguard beside the newlyweds', shape: 'tall' },
  { id: 'vip-duo', image: images.vipDuo, category: 'VIP Protection', caption: 'Personal security officers with a guest', shape: 'square' },
  { id: 'v-apna-system', image: images.gvApnaSystem, video: galleryVideos.apnaSystem, category: 'Wedding Security', caption: 'Guest escort through a wedding venue', shape: 'tall' },
  { id: 'night-event-team', image: images.nightEventTeam, category: 'Bouncer Services', caption: 'Team at an outdoor night event', shape: 'tall' },
  { id: 'v-red-carpet', image: images.gvRedCarpet, video: galleryVideos.redCarpet, category: 'Professional Security', caption: 'Red-carpet guest escort', shape: 'tall' },
  { id: 'male-lineup', image: images.maleBouncerLineup, category: 'Bouncer Services', caption: 'Bouncers lined up before an event', shape: 'tall' },
  { id: 'v-venue-team', image: images.gvVenueTeam, video: galleryVideos.venueTeam, category: 'Professional Security', caption: 'Team on duty outside an event venue', shape: 'tall' },
  { id: 'celebrity-escort', image: images.celebrityEscort, category: 'Celebrity Security', caption: 'Personal bodyguard on a hotel assignment', shape: 'tall' },
  { id: 'v-convoy', image: images.gvConvoy, video: galleryVideos.convoy, category: 'Celebrity Security', caption: 'Crowd management around a VIP vehicle', shape: 'tall' },
  { id: 'wedding-stage', image: images.weddingVenueBouncer, category: 'Wedding Security', caption: 'On duty beside a decorated wedding stage', shape: 'tall' },
  { id: 'hotel-lobby', image: images.hotelLobbyBouncer, category: 'VIP Protection', caption: 'Security professional at a hotel', shape: 'square' },
  { id: 'v-wedding-entry', image: images.gvWeddingEntry, video: galleryVideos.weddingEntry, category: 'Wedding Security', caption: 'Organised entry at a wedding venue', shape: 'tall' },
  { id: 'client-escort', image: images.clientEscort, category: 'VIP Protection', caption: 'Personal security for a private client', shape: 'tall' },
  { id: 'v-team-walk', image: images.gvTeamWalk, video: galleryVideos.teamWalk, category: 'Bouncer Services', caption: 'Team moving in formation', shape: 'tall' },
  { id: 'armed-guard', image: images.armedGuardPortrait, category: 'Professional Security', caption: 'Security personnel on duty', shape: 'tall' },
  { id: 'gunman', image: images.gunmanDetail, category: 'Professional Security', caption: 'Security personnel standing watch at a venue', shape: 'tall' },
  { id: 'v-night-venue', image: images.gvNightVenue, video: galleryVideos.nightVenue, category: 'Bouncer Services', caption: 'Team on duty at a night venue', shape: 'tall' },
  { id: 'wedding-gate', image: images.weddingGateTeam, category: 'Wedding Security', caption: 'Bouncers stationed at a wedding gate', shape: 'square' },
  { id: 'team-trio', image: images.teamTrio, category: 'Bouncer Services', caption: 'Royal Empire Bouncer team members', shape: 'square' },
  { id: 'corporate-hall', image: images.stockCorporateGathering, category: 'Corporate Events', caption: 'Corporate gathering in a grand hall', shape: 'wide' },
  { id: 'corporate-audience', image: images.stockDarkAudience, category: 'Corporate Events', caption: 'Conference audience', shape: 'square' },
];
