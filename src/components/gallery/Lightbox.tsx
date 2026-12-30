import { useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../../data/gallery';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import { EASE } from '../../utils/motion';

interface Props {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}

export function Lightbox({ items, index, onClose, onIndex }: Props) {
  const open = index !== null;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  useLockBodyScroll(open);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onIndex((index + dir + items.length) % items.length);
    },
    [index, items.length, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();
    return () => returnFocus.current?.focus?.();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'Tab' && dialogRef.current) {
        // focus trap
        const f = dialogRef.current.querySelectorAll<HTMLElement>('button, video');
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, go, onClose]);

  const item = index !== null ? items[index] : null;

  return (
    <AnimatePresence>
      {open && item && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[70] flex flex-col bg-ink/95 backdrop-blur-xl"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <div className="flex items-center justify-between px-5 py-4 md:px-8">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-muted" aria-live="polite">
              <span className="text-champagne">{String(index! + 1).padStart(2, '0')}</span> / {String(items.length).padStart(2, '0')}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ivory transition-colors hover:border-gold hover:text-champagne"
              aria-label="Close viewer (Escape)"
            >
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="flex h-full max-h-full flex-col items-center justify-center"
                drag={item.video ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) go(1);
                  else if (info.offset.x > 80) go(-1);
                }}
              >
                {item.video ? (
                  <video
                    key={item.video.src}
                    src={item.video.src}
                    poster={item.image.src}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    aria-label={item.video.label}
                    className="max-h-[calc(100svh-12rem)] w-auto max-w-full rounded-md bg-black object-contain"
                  />
                ) : (
                <img
                  src={item.image.src}
                  srcSet={item.image.srcSet}
                  sizes="90vw"
                  alt={item.image.alt}
                  className="max-h-[calc(100svh-12rem)] w-auto max-w-full select-none rounded-md object-contain"
                  draggable={false}
                />
                )}
                <figcaption className="mt-4 text-center">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                    {item.category}
                    {item.image.source === 'stock' && ' · Illustrative image'}
                  </span>
                  <span className="mt-1 block font-display text-xl text-ivory">{item.caption}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <NavButton dir="prev" onClick={() => go(-1)} />
            <NavButton dir="next" onClick={() => go(1)} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function NavButton({ dir, onClick }: { dir: 'prev' | 'next'; onClick: () => void }) {
  const Icon = dir === 'prev' ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === 'prev' ? 'Previous image' : 'Next image'}
      className={`absolute top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-ink/70 text-ivory backdrop-blur transition-colors hover:border-gold hover:bg-gold hover:text-ink ${dir === 'prev' ? 'left-3 md:left-8' : 'right-3 md:right-8'}`}
    >
      <Icon size={22} strokeWidth={1.5} />
    </button>
  );
}
