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

export const img = (key: ImageKey, alt: string, focus?: string, lgMax = 1600): SiteImage => {
  const m = manifest[key];
  const lgW = Math.min(lgMax, m.w);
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
  heroTeamNight: img('hero-team-night', 'Royal Empire Bouncer security team in uniform standing together at a night event venue in Patna', '50% 68%', 1400),
  nightVenueTeam: img('night-venue-team', 'Royal Empire Bouncer team in black uniforms walking across an illuminated event venue at night', '50% 40%'),
  redCarpetEscort: img('red-carpet-escort', 'Security personnel escorting guests along a red-carpet corridor', '50% 45%'),
  convoyCrowd: img('convoy-crowd-control', 'Security team managing a crowd around a VIP vehicle during a street appearance', '50% 50%'),
  weddingEntryLineup: img('wedding-entry-lineup', 'Line of uniformed bouncers forming an organised entry path at a decorated wedding venue', '50% 50%'),
  weddingGateTeam: img('wedding-gate-team', 'Bouncers stationed at a festively lit wedding venue gate', '50% 45%'),
  teamOnTheMove: img('team-on-the-move', 'Royal Empire Bouncer personnel walking together in formation', '50% 45%'),
  airportFormation: img('airport-formation', 'Royal Empire Bouncer team forming a protective corridor for actress Shraddha Kapoor at an airport terminal', '50% 50%'),
  gunmanDetail: img('gunman-detail', 'Security professional in black tactical attire standing watch at an event venue', '40% 15%'),
  airportVipTeam: img('airport-vip-team', 'Royal Empire Bouncer team accompanying a guest outside an airport terminal', '50% 35%'),
  femaleTeam: img('female-bouncer-team', 'Three female security professionals in black uniforms at an event venue', '50% 12%'),
  weddingVenueBouncer: img('wedding-venue-bouncer', 'Bouncer on duty at a floral-decorated wedding stage', '40% 35%'),
  clientEscort: img('client-escort', 'Personal security officer in formal black attire accompanying a client', '50% 30%'),
  vipDuo: img('vip-protection-duo', 'Two personal security officers standing beside a guest in a hotel lounge', '50% 10%'),
  teamTrio: img('team-trio', 'Three Royal Empire Bouncer team members in black uniforms', '50% 40%'),
  celebrityEscort: img('celebrity-escort', 'Personal bodyguard accompanying a guest in a hotel corridor', '50% 25%'),
  maleBouncerTeam: img('male-bouncer-team', 'Four Royal Empire Bouncer male bouncers in black uniforms standing in a banquet hall in Patna', '50% 30%'),
  maleBouncerLineup: img('male-bouncer-lineup', 'Royal Empire Bouncer male bouncer team lined up with arms crossed inside an event hall', '50% 30%'),
  weddingStageTeam: img('wedding-stage-team', 'Royal Empire Bouncer team standing guard with the bride and groom on a floral wedding stage', '50% 55%'),
  weddingCoupleGuard: img('wedding-couple-guard', 'Royal Empire Bouncer bodyguard on duty beside the bride and groom at a wedding stage', '35% 40%'),
  hotelLobbyBouncer: img('hotel-lobby-bouncer', 'Royal Empire Bouncer security professional in black attire in a hotel lobby', '50% 30%'),
  armedGuardPortrait: img('armed-guard-portrait', 'Royal Empire Bouncer security personnel in black uniform on duty at a venue entrance', '50% 25%'),
  nightEventTeam: img('night-event-team', 'Royal Empire Bouncer team standing together at an outdoor night event in Patna', '50% 60%', 1400),

  // Gallery video posters (stills from the clips)
  gvTeamWalk: img('gv-team-walk', 'Royal Empire Bouncer personnel walking together in formation', '50% 45%'),
  gvTeamPatna: img('gv-team-patna', 'Royal Empire Bouncer team at a wedding venue in Patna', '50% 50%'),
  gvApnaSystem: img('gv-apna-system', 'Royal Empire Bouncer team escorting a guest through a wedding venue', '50% 55%'),
  gvCelebrityAirport: img('gv-celebrity-airport', 'Royal Empire Bouncer team forming a protective corridor for actress Shraddha Kapoor at an airport', '50% 50%'),
  gvWeddingEntry: img('gv-wedding-entry', 'Bouncers forming an organised entry at a wedding venue', '50% 50%'),
  gvWeddingWalk: img('gv-wedding-walk', 'Royal Empire Bouncer team escorting guests through a decorated wedding venue', '50% 60%'),
  gvVenueTeam: img('gv-venue-team', 'Royal Empire Bouncer personnel with ID cards on duty outside an event venue', '50% 40%'),
  gvNightVenue: img('gv-night-venue', 'Royal Empire Bouncer team walking across an illuminated venue at night', '50% 40%'),
  gvRedCarpet: img('gv-red-carpet', 'Security personnel escorting guests along a red-carpet corridor', '50% 45%'),
  gvConvoy: img('gv-convoy', 'Security team managing a crowd around a VIP vehicle', '50% 50%'),

  stockConcertCrowd: img('stock-concert-crowd', 'Large crowd at a stage event under warm lights (illustrative)', '50% 40%'),
  stockCorporateGathering: img('stock-corporate-gathering', 'Guests at a corporate gathering in a grand hall (illustrative)', '50% 50%'),
  stockDarkAudience: img('stock-dark-audience', 'Audience seated at a conference in low light (illustrative)', '50% 50%'),
  stockCelebrationLights: img('stock-celebration-lights', 'Crowd at a celebration with colourful stage lighting (illustrative)', '50% 50%'),
} satisfies Record<string, SiteImage>;

const gv = (name: string, label: string): SiteVideo => ({ src: `/media/video/${name}.mp4`, poster: `/media/images/${name}-sm.webp`, label });
export const galleryVideos = {
  teamWalk: gv('gv-team-walk', 'Team moving together in formation'),
  teamPatna: gv('gv-team-patna', 'Royal Empire Bouncers on duty in Patna'),
  apnaSystem: gv('gv-apna-system', 'Guest escort through a wedding venue'),
  celebrityAirport: gv('gv-celebrity-airport', 'Airport security for actress Shraddha Kapoor'),
  weddingEntry: gv('gv-wedding-entry', 'Organised entry at a wedding venue'),
  weddingWalk: gv('gv-wedding-walk', 'Escorting guests through a wedding venue'),
  venueTeam: gv('gv-venue-team', 'Team briefing outside an event venue'),
  nightVenue: gv('gv-night-venue', 'Team on duty at a night venue'),
  redCarpet: gv('gv-red-carpet', 'Red-carpet guest escort'),
  convoy: gv('gv-convoy', 'Crowd management around a VIP vehicle'),
};

export interface SiteVideo {
  src: string;
  poster: string;
  label: string;
}
