/**
 * Stylised, self-contained service-area graphic: the Ganga's course past Patna with a
 * city-level marker. Deliberately shows NO office location — replace with a real map
 * embed only once a verified business address is available.
 */
export function PatnaPanel() {
  return (
    <div className="relative min-h-[360px] overflow-hidden border-t border-line bg-charcoal lg:min-h-[480px] lg:border-l lg:border-t-0">
      <svg viewBox="0 0 600 480" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Stylised map of the Patna region along the river Ganga — general service area, not an office location">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0v40" fill="none" stroke="#34302A" strokeWidth=".6" />
          </pattern>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#C9A44C" stopOpacity=".35" />
            <stop offset="1" stopColor="#C9A44C" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="480" fill="url(#grid)" />
        {/* Ganga */}
        <path d="M-20 170 C 90 150, 160 205, 260 190 S 430 140, 520 175 S 600 210, 640 200" fill="none" stroke="#2c4a55" strokeWidth="22" strokeLinecap="round" opacity=".55" />
        <path d="M-20 170 C 90 150, 160 205, 260 190 S 430 140, 520 175 S 600 210, 640 200" fill="none" stroke="#5f8b99" strokeWidth="1.2" opacity=".6" />
        {/* Sone & Punpun hints */}
        <path d="M120 480 C 130 380, 150 300, 175 210" fill="none" stroke="#2c4a55" strokeWidth="8" opacity=".4" />
        <path d="M430 480 C 410 400, 380 320, 360 250" fill="none" stroke="#2c4a55" strokeWidth="5" opacity=".35" />
        {/* city band */}
        <path d="M190 222 C 260 230, 360 205, 450 215" fill="none" stroke="#C9A44C" strokeOpacity=".25" strokeWidth="30" strokeLinecap="round" />
        <circle cx="320" cy="225" r="120" fill="url(#glow)" />
        <circle cx="320" cy="225" r="70" fill="none" stroke="#C9A44C" strokeOpacity=".35" strokeDasharray="3 6" />
        <circle cx="320" cy="225" r="130" fill="none" stroke="#C9A44C" strokeOpacity=".18" strokeDasharray="3 8" />
        <circle cx="320" cy="225" r="6" fill="#E5C77A" />
        <circle cx="320" cy="225" r="14" fill="none" stroke="#E5C77A" strokeOpacity=".6">
          <animate attributeName="r" values="8;22;8" dur="3s" repeatCount="indefinite" />
          <animate attributeName="stroke-opacity" values=".7;0;.7" dur="3s" repeatCount="indefinite" />
        </circle>
        <text x="320" y="272" textAnchor="middle" fill="#F5F1E8" fontFamily="'Cormorant Garamond', Georgia, serif" fontSize="30" letterSpacing="4">PATNA</text>
        <text x="320" y="294" textAnchor="middle" fill="#C9A44C" fontFamily="Manrope, sans-serif" fontSize="10" letterSpacing="5">BIHAR · INDIA</text>
        <text x="520" y="160" fill="#5f8b99" fontFamily="'Cormorant Garamond', Georgia, serif" fontStyle="italic" fontSize="16">Ganga</text>
      </svg>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-transparent" aria-hidden="true" />
      <p className="absolute bottom-4 right-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">General service area · not to scale</p>
    </div>
  );
}
