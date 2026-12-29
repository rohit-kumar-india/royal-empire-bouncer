import { InViewVideo } from '../common/InViewVideo';
import { Stagger, StaggerItem } from '../common/Reveal';
import { videos } from '../../data/images';

const reels = [videos.teamWalk, videos.weddingEntry, videos.redCarpet, videos.convoy];

/** Row of short, muted vertical clips from the team's own footage. */
export function ReelsStrip() {
  return (
    <Stagger as="ul" className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5" gap={0.1}>
      {reels.map((v) => (
        <StaggerItem as="li" key={v.src} className="group relative aspect-[9/16] overflow-hidden rounded-xl border border-line bg-graphite">
          <InViewVideo video={v} className="grade h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
          <p className="absolute inset-x-0 bottom-0 p-4 text-[11px] font-semibold uppercase leading-snug tracking-[0.16em] text-ivory/85 md:p-5">{v.label}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
