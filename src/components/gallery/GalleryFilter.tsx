import { motion } from 'motion/react';

interface Props<T extends string> {
  categories: readonly T[];
  active: T | 'All';
  counts: Record<string, number>;
  onChange: (c: T | 'All') => void;
}

export function GalleryFilter<T extends string>({ categories, active, counts, onChange }: Props<T>) {
  const all = ['All', ...categories] as (T | 'All')[];
  return (
    <div role="group" aria-label="Filter gallery by category" className="-mx-[var(--gutter)] overflow-x-auto px-[var(--gutter)] [scrollbar-width:none]">
      <ul className="flex w-max gap-2 md:w-auto md:flex-wrap md:justify-center">
        {all.map((c) => {
          const isActive = active === c;
          return (
            <li key={c}>
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => onChange(c)}
                className={`relative rounded-full border px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
                  isActive ? 'border-gold text-ink' : 'border-line text-muted hover:border-gold/60 hover:text-ivory'
                }`}
              >
                {isActive && <motion.span layoutId="gallery-pill" className="absolute inset-0 -z-0 rounded-full bg-gold" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
                <span className="relative z-10">
                  {c} <span className={isActive ? 'text-ink/60' : 'text-gold/60'}>{counts[c] ?? 0}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
