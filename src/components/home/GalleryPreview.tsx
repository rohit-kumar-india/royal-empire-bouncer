import { SectionHeading } from '../common/SectionHeading';
import { Reveal, Stagger, StaggerItem } from '../common/Reveal';
import { ResponsiveImage } from '../common/ResponsiveImage';
import { Button } from '../common/Button';
import { ReelsStrip } from './ReelsStrip';
import { images } from '../../data/images';

const preview = [
  { image: images.airportVipTeam, className: 'col-span-2 row-span-1 md:col-span-2' },
  { image: images.femaleTeam, className: 'row-span-2' },
  { image: images.weddingEntryLineup, className: 'row-span-2' },
  { image: images.vipDuo, className: '' },
  { image: images.airportFormation, className: '' },
];

export function GalleryPreview() {
  return (
    <section className="section border-t border-line bg-charcoal" aria-labelledby="gallery-heading">
      <div className="container-x">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Gallery"
            title={<span id="gallery-heading" className="uppercase">Professionalism in action</span>}
            description="Moments from our team’s deployments — at weddings, arrivals, venues, and public appearances."
          />
          <Reveal delay={0.15}>
            <Button to="/gallery" variant="secondary">View Full Gallery</Button>
          </Reveal>
        </div>

        <Stagger as="ul" className="grid auto-rows-[200px] grid-cols-2 gap-4 md:auto-rows-[230px] md:grid-cols-4 md:gap-5" gap={0.07}>
          {preview.map((p) => (
            <StaggerItem as="li" key={p.image.src} className={`group relative overflow-hidden rounded-xl border border-line ${p.className}`}>
              <ResponsiveImage image={p.image} sizes="(min-width:768px) 25vw, 50vw" className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]" />
              <div className="absolute inset-0 bg-ink/10 transition-colors duration-500 group-hover:bg-transparent" />
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-20">
          <Reveal className="mb-8 flex items-center gap-6">
            <p className="eyebrow eyebrow--plain">In Motion</p>
            <span className="h-px flex-1 bg-line" />
          </Reveal>
          <ReelsStrip />
        </div>
      </div>
    </section>
  );
}
