import { InViewVideo } from '../common/InViewVideo';
import { Stagger, StaggerItem } from '../common/Reveal';
import { galleryVideos } from '../../data/images';

const reels = Object.values(galleryVideos);

/**
 * All of the team's own clips (muted, play only while visible).
 * Mobile: swipeable row with snap. Desktop: 5-column grid.
 */
export function ReelsStrip() {
  return (
    <Stagger
      as="ul"
      className="-mx-[var(--gutter)] flex snap-x snap-mandatory gap-3 overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible md:px-0 md:pb-0"
      gap={0.06}
    >
      {reels.map((v) => (
        <StaggerItem
          as="li"
          key={v.src}
          className="group relative aspect-[9/16] w-[62vw] max-w-[260px] shrink-0 snap-start overflow-hidden rounded-xl border border-line bg-graphite md:w-auto md:max-w-none"
        >
          <InViewVideo video={v} className="grade h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
          <p className="absolute inset-x-0 bottom-0 p-4 text-[11px] font-semibold uppercase leading-snug tracking-[0.16em] text-ivory/85">{v.label}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
