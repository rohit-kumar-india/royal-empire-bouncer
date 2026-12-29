import { SectionHeading } from '../common/SectionHeading';
import { ServiceGrid } from '../services/ServiceGrid';
import { Button } from '../common/Button';
import { Reveal } from '../common/Reveal';
import { services } from '../../data/services';

export function ServicesSection() {
  return (
    <section className="section relative border-t border-line bg-charcoal" aria-labelledby="services-heading">
      <div className="container-x">
        <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="What We Offer"
            title={<span id="services-heading" className="uppercase">Our Security Services</span>}
            description="Comprehensive protection solutions for every requirement."
          />
          <Reveal delay={0.15}>
            <Button to="/services" variant="secondary">View All Services</Button>
          </Reveal>
        </div>
        <ServiceGrid items={services} />
      </div>
    </section>
  );
}
