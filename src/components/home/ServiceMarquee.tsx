import { services } from '../../data/services';

/** Slow, elegant ribbon of service names beneath the hero. */
export function ServiceMarquee() {
  const items = [...services, ...services];
  return (
    <div className="relative overflow-hidden border-y border-line bg-charcoal py-6" aria-hidden="true">
      <div className="marquee flex w-max">
        {items.map((s, i) => (
          <span key={i} className="flex items-center gap-12 pr-12 whitespace-nowrap font-display text-2xl italic text-ivory/70 md:text-3xl">
            {s.title}
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-charcoal to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-charcoal to-transparent" />
    </div>
  );
}
