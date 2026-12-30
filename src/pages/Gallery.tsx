import { useCallback, useMemo, useState } from 'react';
import { Seo } from '../components/common/Seo';
import { PageHero } from '../components/common/PageHero';
import { breadcrumbSchema } from '../components/common/Breadcrumb';
import { GalleryFilter } from '../components/gallery/GalleryFilter';
import { GalleryGrid } from '../components/gallery/GalleryGrid';
import { Lightbox } from '../components/gallery/Lightbox';
import { ReelsStrip } from '../components/home/ReelsStrip';
import { Reveal } from '../components/common/Reveal';
import { CTASection } from '../components/common/CTASection';
import { gallery, galleryCategories, type GalleryCategory } from '../data/gallery';
import { images } from '../data/images';

const crumbs = [
  { label: 'Home', to: '/' },
  { label: 'Gallery', to: '/gallery' },
];

export default function Gallery() {
  const [filter, setFilter] = useState<GalleryCategory | 'All'>('All');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items = useMemo(() => (filter === 'All' ? gallery : gallery.filter((g) => g.category === filter)), [filter]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { All: gallery.length };
    gallery.forEach((g) => (c[g.category] = (c[g.category] ?? 0) + 1));
    return c;
  }, []);
  const close = useCallback(() => setLightbox(null), []);

  return (
    <>
      <Seo
        title="Gallery | Royal Empire Bouncer – Security Services in Patna"
        description="Photos and footage of Royal Empire Bouncer's security teams at weddings, VIP arrivals, celebrity appearances and events in Patna and Bihar."
        path="/gallery"
        jsonLd={[breadcrumbSchema(crumbs)]}
      />
      <PageHero
        eyebrow="Gallery"
        title={<>Professionalism <span className="text-gold-gradient">in action.</span></>}
        description="A look at our team on duty — at weddings, arrivals, venues, and public appearances."
        image={images.weddingEntryLineup}
        crumbs={crumbs}
      />

      <section className="section !pt-16" aria-label="Photo and video gallery">
        <div className="container-x">
          <Reveal className="mb-12">
            <GalleryFilter
              categories={galleryCategories}
              active={filter}
              counts={counts}
              onChange={(c) => {
                setFilter(c);
                setLightbox(null);
              }}
            />
          </Reveal>
          <GalleryGrid items={items} onOpen={setLightbox} />
          <p className="mt-8 text-center text-[13px] text-muted">
            Images marked “Illustrative image” are representative stock photography and do not show Royal Empire Bouncer deployments.
          </p>
        </div>
      </section>

      <section className="section border-t border-line bg-charcoal" aria-labelledby="reels-heading">
        <div className="container-x">
          <Reveal className="mb-12 text-center">
            <p className="eyebrow eyebrow--plain justify-center">In Motion</p>
            <h2 id="reels-heading" className="t-section mt-5 uppercase text-ivory">On the ground</h2>
          </Reveal>
          <ReelsStrip />
        </div>
      </section>

      <Lightbox items={items} index={lightbox} onClose={close} onIndex={setLightbox} />

      <CTASection
        title="Want this level of presence at your event?"
        primary={{ label: 'Request Security', to: '/contact' }}
        secondary={{ label: 'Explore Services', to: '/services' }}
        image={images.weddingGateTeam}
      />
    </>
  );
}
