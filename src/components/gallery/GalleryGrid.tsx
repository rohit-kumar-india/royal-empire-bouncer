import { AnimatePresence, motion } from 'motion/react';
import { Expand, Play } from 'lucide-react';
import type { GalleryItem } from '../../data/gallery';
import { ResponsiveImage, StockTag } from '../common/ResponsiveImage';
import { EASE } from '../../utils/motion';

const shapeClass = {
  tall: 'row-span-2',
  wide: 'col-span-2',
  square: '',
} as const;

export function GalleryGrid({ items, onOpen }: { items: GalleryItem[]; onOpen: (index: number) => void }) {
  return (
    <motion.ul layout className="grid grid-flow-dense auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-3 md:gap-4 lg:grid-cols-4">
      <AnimatePresence mode="popLayout">
        {items.map((item, i) => (
          <motion.li
            layout
            key={item.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.5, ease: EASE }}
            className={`${shapeClass[item.shape ?? 'square']} relative`}
          >
            <button
              type="button"
              onClick={() => onOpen(i)}
              className="group relative block h-full w-full overflow-hidden rounded-lg border border-line text-left"
              aria-label={`${item.video ? 'Play video' : 'Open image'}: ${item.caption}`}
            >
              <ResponsiveImage
                image={item.image}
                sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
                className="h-full w-full object-cover transition-transform duration-[1000ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]"
              />
              {item.image.source === 'stock' && <StockTag className="absolute left-3 top-3" />}
              {item.video && (
                <span className="pointer-events-none absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold/60 bg-ink/60 text-champagne backdrop-blur transition-transform duration-500 group-hover:scale-110" aria-hidden="true">
                  <Play size={22} strokeWidth={1.5} className="translate-x-[2px] fill-current" />
                </span>
              )}
              <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 flex translate-y-3 items-end justify-between gap-3 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">{item.category}</span>
                  <span className="mt-1 block font-display text-lg leading-tight text-ivory">{item.caption}</span>
                </span>
                <Expand size={18} strokeWidth={1.5} className="shrink-0 text-champagne" aria-hidden="true" />
              </span>
            </button>
          </motion.li>
        ))}
      </AnimatePresence>
    </motion.ul>
  );
}
