import { Link } from 'react-router-dom';
import { Check, AlertTriangle, MessageCircle } from 'lucide-react';
import type { Service } from '../../data/services';
import { serviceFaqs, generalFaqs } from '../../data/faqs';
import { PageHero } from '../common/PageHero';
import { Reveal, Stagger, StaggerItem } from '../common/Reveal';
import { ResponsiveImage, StockTag } from '../common/ResponsiveImage';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';
import { Faq } from '../common/Faq';
import { CTASection } from '../common/CTASection';
import { RelatedServices } from './RelatedServices';
import type { Crumb } from '../common/Breadcrumb';
import { contact } from '../../config/site';

export function ServiceDetailLayout({ service, crumbs }: { service: Service; crumbs: Crumb[] }) {
  const faqs = [...serviceFaqs[service.slug], ...generalFaqs];
  const enquire = `/contact?service=${service.slug}#enquiry`;
  const wa = contact.whatsappHref(`Hello Royal Empire Bouncer, I would like to enquire about ${service.title}. `);
  const { icon: Icon } = service;

  return (
    <>
      {/* 1–2. Hero */}
      <PageHero eyebrow={service.title} title={service.headline} description={service.summary} image={service.heroImage} crumbs={crumbs} size="lg">
        <Button to={enquire}>Request This Service</Button>
        {wa ? (
          <Button href={wa} variant="secondary" icon={MessageCircle}>WhatsApp Enquiry</Button>
        ) : (
          <Button to="/services" variant="secondary">All Services</Button>
        )}
      </PageHero>

      {/* 3. Introduction */}
      <section className="section" aria-labelledby="intro-heading">
        <div className="container-x grid items-start gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24">
          <div>
            <Reveal>
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 text-gold">
                <Icon size={26} strokeWidth={1.3} aria-hidden="true" />
              </span>
              <h2 id="intro-heading" className="t-section mt-8 uppercase text-ivory">
                {service.title} <span className="text-gold-gradient">in Patna</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-8 space-y-5 text-[16px] leading-relaxed text-[#c4c1ba]">
              {service.intro.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </Reveal>
            {service.notice && (
              <Reveal delay={0.15}>
                <div role="note" className="mt-10 flex gap-4 rounded-lg border border-gold/40 bg-gold/[0.06] p-6">
                  <AlertTriangle size={22} strokeWidth={1.5} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold">Legal &amp; Licensing Notice</p>
                    <p className="mt-2 text-[15px] leading-relaxed text-ivory/85">{service.notice}</p>
                  </div>
                </div>
              </Reveal>
            )}
          </div>
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-line">
              <ResponsiveImage image={service.image} sizes="(min-width:1024px) 42vw, 90vw" className="h-full w-full object-cover" />
              {service.image.source === 'stock' && <StockTag />}
            </div>
            <div className="absolute -bottom-5 -left-5 h-24 w-24 border-b border-l border-gold/60" aria-hidden="true" />
          </Reveal>
        </div>
      </section>

      {/* 4. What it covers */}
      <section className="section border-t border-line bg-charcoal" aria-labelledby="covers-heading">
        <div className="container-x">
          <SectionHeading eyebrow="What the Service Covers" title={<span id="covers-heading" className="uppercase">Scope of protection</span>} className="mb-14" />
          <Stagger as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.covers.map((c, i) => (
              <StaggerItem as="li" key={c.title} className="card group relative h-full p-8 transition-colors duration-500 hover:border-gold/50">
                <span className="font-display text-5xl text-gold/25 transition-colors duration-500 group-hover:text-gold/60">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-6 font-display text-[1.6rem] leading-tight text-ivory">{c.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{c.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 5. Suitable occasions */}
      <section className="section" aria-labelledby="occasions-heading">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <SectionHeading
            eyebrow="Suitable For"
            title={<span id="occasions-heading" className="uppercase">Occasions &amp; requirements</span>}
            description="Common situations where clients choose this service. Not sure if it fits yours? Ask us."
          />
          <Stagger as="ul" className="grid gap-3 sm:grid-cols-2" gap={0.06}>
            {service.occasions.map((o) => (
              <StaggerItem as="li" key={o} className="flex items-center gap-4 rounded-md border border-line bg-graphite/60 px-5 py-4 transition-colors hover:border-gold/50">
                <span className="h-2 w-2 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                <span className="text-[15px] font-medium text-ivory/90">{o}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 6. Highlights */}
      <section className="section border-y border-line bg-charcoal" aria-labelledby="highlights-heading">
        <div className="container-x">
          <SectionHeading eyebrow="Service Highlights" title={<span id="highlights-heading" className="uppercase">How we deliver it</span>} align="center" className="mb-16" />
          <Stagger as="ul" className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
            {service.features.map((f) => (
              <StaggerItem as="li" key={f.title} className="bg-charcoal p-8 md:p-10">
                <span className="block h-px w-10 bg-gold" aria-hidden="true" />
                <h3 className="mt-7 font-display text-[1.55rem] leading-tight text-ivory">{f.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{f.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 7. Why choose */}
      <section className="section" aria-labelledby="why-heading">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <SectionHeading eyebrow="Why Choose This Service" title={<span id="why-heading" className="uppercase">Planned around <span className="text-gold-gradient">your occasion.</span></span>} />
            <Stagger as="ul" className="mt-10 space-y-4">
              {service.why.map((w) => (
                <StaggerItem as="li" key={w} className="flex items-start gap-4">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/60 text-gold">
                    <Check size={13} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="text-[16px] text-ivory/90">{w}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <Reveal className="card relative self-start overflow-hidden p-10 md:p-12">
            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
            <p className="eyebrow">Enquire Now</p>
            <h3 className="mt-5 font-display text-4xl leading-tight text-ivory">Tell us about your requirement.</h3>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              Share your date, location, and expected guests. We’ll discuss the right number of personnel and the arrangement
              that suits your occasion.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to={enquire}>Book Security Services</Button>
              {contact.phoneHref && <Button href={contact.phoneHref} variant="secondary">Call Now</Button>}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. Related */}
      <RelatedServices slugs={service.related} />

      {/* 9. FAQ */}
      <section className="section" aria-labelledby="faq-heading">
        <div className="container-x grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <SectionHeading
            eyebrow="FAQ"
            title={<span id="faq-heading" className="uppercase">Questions, answered</span>}
            description={<>Can’t find what you’re looking for? <Link to={enquire} className="text-gold underline underline-offset-4 hover:text-champagne">Send us your question.</Link></>}
          />
          <Reveal><Faq items={faqs} /></Reveal>
        </div>
      </section>

      {/* 10. CTA */}
      <CTASection
        title={`Request ${service.title.replace(/ Services?$/, '')} in Patna.`}
        primary={{ label: 'Request a Quote', to: enquire }}
        image={service.heroImage}
      />
    </>
  );
}
