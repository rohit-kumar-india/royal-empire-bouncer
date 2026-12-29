import manifest from '../../public/media/images/manifest.json';

/**
 * Central image registry. Files are produced by `npm run assets` into /public/media/images.
 * `source: 'team'`  → genuine Royal Empire Bouncer photograph supplied by the business.
 * `source: 'stock'` → illustrative Unsplash atmosphere imagery (NOT a company deployment).
 */
export type ImageKey = keyof typeof manifest;

export interface SiteImage {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
  source: 'team' | 'stock';
  /** CSS object-position focus for cropping */
  focus?: string;
}

const base = '/media/images/';

export const img = (key: ImageKey, alt: string, focus?: string): SiteImage => {
  const m = manifest[key];
  const lgW = Math.min(1600, m.w);
  const smW = Math.min(720, m.w);
  return {
    src: `${base}${key}-lg.webp`,
    srcSet: `${base}${key}-sm.webp ${smW}w, ${base}${key}-lg.webp ${lgW}w`,
    width: lgW,
    height: Math.round((m.h / m.w) * lgW),
    alt,
    source: key.startsWith('stock-') ? 'stock' : 'team',
    focus,
  };
};

export const images = {
  nightVenueTeam: img('night-venue-team', 'Royal Empire Bouncer team in black uniforms walking across an illuminated event venue at night', '50% 40%'),
  redCarpetEscort: img('red-carpet-escort', 'Security personnel escorting guests along a red-carpet corridor', '50% 45%'),
  convoyCrowd: img('convoy-crowd-control', 'Security team managing a crowd around a VIP vehicle during a street appearance', '50% 50%'),
  weddingEntryLineup: img('wedding-entry-lineup', 'Line of uniformed bouncers forming an organised entry path at a decorated wedding venue', '50% 50%'),
  weddingGateTeam: img('wedding-gate-team', 'Bouncers stationed at a festively lit wedding venue gate', '50% 45%'),
  teamOnTheMove: img('team-on-the-move', 'Royal Empire Bouncer personnel walking together in formation', '50% 45%'),
  airportFormation: img('airport-formation', 'Security personnel forming a protective corridor for a guest arriving at an airport terminal', '50% 50%'),
  gunmanDetail: img('gunman-detail', 'Security professional in black tactical attire standing watch at an event venue', '40% 15%'),
  airportVipTeam: img('airport-vip-team', 'Royal Empire Bouncer team accompanying a guest outside an airport terminal', '50% 35%'),
  femaleTeam: img('female-bouncer-team', 'Three female security professionals in black uniforms at an event venue', '50% 12%'),
  weddingVenueBouncer: img('wedding-venue-bouncer', 'Bouncer on duty at a floral-decorated wedding stage', '40% 35%'),
  clientEscort: img('client-escort', 'Personal security officer in formal black attire accompanying a client', '50% 30%'),
  vipDuo: img('vip-protection-duo', 'Two personal security officers standing beside a guest in a hotel lounge', '50% 10%'),
  teamTrio: img('team-trio', 'Three Royal Empire Bouncer team members in black uniforms', '50% 40%'),
  celebrityEscort: img('celebrity-escort', 'Personal bodyguard accompanying a guest in a hotel corridor', '50% 25%'),

  stockConcertCrowd: img('stock-concert-crowd', 'Large crowd at a stage event under warm lights (illustrative)', '50% 40%'),
  stockCorporateGathering: img('stock-corporate-gathering', 'Guests at a corporate gathering in a grand hall (illustrative)', '50% 50%'),
  stockDarkAudience: img('stock-dark-audience', 'Audience seated at a conference in low light (illustrative)', '50% 50%'),
  stockCelebrationLights: img('stock-celebration-lights', 'Crowd at a celebration with colourful stage lighting (illustrative)', '50% 50%'),
} satisfies Record<string, SiteImage>;

export const videos = {
  hero: { src: '/media/video/hero-night-team.mp4', poster: '/media/video/hero-night-team-poster.webp', label: 'Royal Empire Bouncer team walking across a lit venue at night' },
  teamWalk: { src: '/media/video/reel-team-walk.mp4', poster: '/media/video/reel-team-walk-poster.webp', label: 'Team moving together in formation' },
  weddingEntry: { src: '/media/video/reel-wedding-entry.mp4', poster: '/media/video/reel-wedding-entry-poster.webp', label: 'Bouncers forming an organised entry at a wedding venue' },
  redCarpet: { src: '/media/video/reel-red-carpet.mp4', poster: '/media/video/reel-red-carpet-poster.webp', label: 'Guest escort along a red-carpet corridor' },
  convoy: { src: '/media/video/reel-convoy.mp4', poster: '/media/video/reel-convoy-poster.webp', label: 'Crowd management around a VIP vehicle' },
};
export type SiteVideo = (typeof videos)[keyof typeof videos];
