import { Link } from 'react-router-dom';

/**
 * Royal Empire Bouncer crest ("Regal Gold Bodyguard Crest").
 * Generated from /resources by `npm run assets` into /public/brand at 56–448px wide.
 * `size` is the rendered HEIGHT in px; width follows the crest's aspect ratio.
 */
const CREST_RATIO = 845 / 1003;

export function Monogram({ size = 44, className = '', alt = '' }: { size?: number; className?: string; alt?: string }) {
  const width = Math.round(size * CREST_RATIO);
  return (
    <img
      src="/brand/crest-112.webp"
      srcSet="/brand/crest-56.webp 56w, /brand/crest-112.webp 112w, /brand/crest-224.webp 224w, /brand/crest-448.webp 448w"
      sizes={`${width}px`}
      width={width}
      height={size}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      decoding="async"
      className={`shrink-0 select-none object-contain ${className}`}
      draggable={false}
    />
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="Royal Empire Bouncer — home">
      <Monogram size={compact ? 48 : 58} className="transition-transform duration-500 group-hover:scale-105" />
      <span className="flex flex-col leading-none">
        <span className="whitespace-nowrap font-display text-[clamp(0.92rem,4.3vw,1.12rem)] font-semibold tracking-[0.06em] text-ivory sm:text-[1.4rem] lg:text-[1.15rem] 2xl:text-[1.4rem]">ROYAL EMPIRE BOUNCER</span>
        <span className="mt-1 text-[0.6rem] font-semibold tracking-[0.42em] text-gold">PATNA</span>
      </span>
    </Link>
  );
}
