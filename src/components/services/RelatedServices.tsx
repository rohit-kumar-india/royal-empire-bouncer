import { services, type ServiceSlug } from '../../data/services';
import { SectionHeading } from '../common/SectionHeading';
import { Stagger, StaggerItem } from '../common/Reveal';
import { ServiceCard } from './ServiceCard';

export function RelatedServices({ slugs }: { slugs: ServiceSlug[] }) {
  const items = slugs.map((s) => services.findIndex((x) => x.slug === s)).filter((i) => i >= 0);
  return (
    <section className="section border-t border-line bg-charcoal" aria-labelledby="related-heading">
      <div className="container-x">
        <SectionHeading eyebrow="Related Services" title={<span id="related-heading" className="uppercase">You may also need</span>} className="mb-14" />
        <Stagger as="ul" className="grid gap-6 md:grid-cols-3">
          {items.map((i) => (
            <StaggerItem as="li" key={services[i].slug}>
              <ServiceCard service={services[i]} index={i} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
