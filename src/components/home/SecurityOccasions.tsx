import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { Stagger, StaggerItem } from '../common/Reveal';
import { ResponsiveImage, StockTag } from '../common/ResponsiveImage';
import { images } from '../../data/images';

const occasions = [
  { title: 'Weddings & Receptions', text: 'Gates, baraat, stage & parking', image: images.weddingGateTeam, to: '/services/wedding-reception-security', span: 'lg:col-span-5 lg:row-span-2' },
  { title: 'VIP Appearances', text: 'Arrivals, escorts & movement', image: images.redCarpetEscort, to: '/services/vip-personal-security', span: 'lg:col-span-7' },
  { title: 'Celebrity Events', text: 'Fans, crowds & stage access', image: images.convoyCrowd, to: '/services/celebrity-bodyguard', span: 'lg:col-span-3' },
  { title: 'Corporate Events', text: 'Delegates, stages & dignitaries', image: images.stockCorporateGathering, to: '/services/corporate-event-security', span: 'lg:col-span-4' },
  { title: 'Private Gatherings', text: 'Parties, functions & celebrations', image: images.stockCelebrationLights, to: '/services/male-bouncer', span: 'lg:col-span-7' },
  { title: 'Personal Protection', text: 'Discreet close protection', image: images.clientEscort, to: '/services/vip-personal-security', span: 'lg:col-span-5' },
];

export function SecurityOccasions() {
  return (
    <section className="section border-t border-line bg-charcoal" aria-labelledby="occasions-heading">
      <div className="container-x">
        <SectionHeading
          eyebrow="Security for Every Occasion"
          title={<span id="occasions-heading" className="uppercase">Wherever people gather, <span className="text-gold-gradient">we stand ready.</span></span>}
          description="From intimate family functions to large public appearances, every setting calls for a different kind of presence."
          className="mb-16"
        />
        <Stagger as="ul" className="grid auto-rows-[300px] gap-5 sm:grid-cols-2 lg:auto-rows-[280px] lg:grid-cols-12" gap={0.08}>
          {occasions.map((o) => (
            <StaggerItem as="li" key={o.title} className={o.span}>
              <Link to={o.to} className="group relative block h-full overflow-hidden rounded-xl border border-line">
                <ResponsiveImage
                  image={o.image}
                  sizes="(min-width:1024px) 45vw, (min-width:640px) 50vw, 100vw"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
                />
                <div className="overlay-card absolute inset-0 transition-opacity duration-500 group-hover:opacity-90" />
                {o.image.source === 'stock' && <StockTag />}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 md:p-7">
                  <div>
                    <h3 className="font-display text-[1.75rem] leading-tight text-ivory md:text-3xl">{o.title}</h3>
                    <p className="mt-1 text-[13px] font-medium uppercase tracking-[0.14em] text-champagne/80">{o.text}</p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-all duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                    <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
