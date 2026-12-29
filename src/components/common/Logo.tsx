import { Link } from 'react-router-dom';

/** RE monogram — a crest-shaped shield with interlocking serif initials. */
export function Monogram({ size = 44, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="re-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E5C77A" />
          <stop offset=".55" stopColor="#C9A44C" />
          <stop offset="1" stopColor="#9C7A2E" />
        </linearGradient>
      </defs>
      <path d="M32 3.5 56 12v18.5C56 45 46 56 32 60.5 18 56 8 45 8 30.5V12z" fill="none" stroke="url(#re-gold)" strokeWidth="1.6" />
      <path d="M32 8.5 51.5 15.5v15C51.5 42.5 43.5 51.8 32 55.6 20.5 51.8 12.5 42.5 12.5 30.5v-15z" fill="none" stroke="url(#re-gold)" strokeWidth=".6" opacity=".6" />
      <path d="M26 15.5l1.6 2.6 2.4-2 2 2.6 2-2.6 2.4 2 1.6-2.6.9 4.2H25.1z" fill="url(#re-gold)" />
      <text x="32" y="43" textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontSize="22" fontWeight="600" fill="url(#re-gold)" letterSpacing="-0.5">
        RE
      </text>
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="Royal Empire Bouncer — home">
      <Monogram size={compact ? 40 : 46} className="transition-transform duration-500 group-hover:scale-105" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.35rem] font-semibold tracking-[0.08em] text-ivory sm:text-[1.5rem]">ROYAL EMPIRE</span>
        <span className="mt-1 text-[0.6rem] font-semibold tracking-[0.42em] text-gold">BOUNCER · PATNA</span>
      </span>
    </Link>
  );
}
