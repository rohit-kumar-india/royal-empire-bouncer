import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { PageHero } from '../components/common/PageHero';
import { breadcrumbSchema } from '../components/common/Breadcrumb';
import { Reveal } from '../components/common/Reveal';
import { ResponsiveImage, StockTag } from '../components/common/ResponsiveImage';
import { Button } from '../components/common/Button';
import { CTASection } from '../components/common/CTASection';
import { services } from '../data/services';
import { images } from '../data/images';
import { absoluteUrl } from '../config/site';

const crumbs = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
];

export default function Services() {
  return (
    <>
      <Seo
        title="Security Services in Patna | Bouncers, Bodyguards & Event Security"
        description="Explore Royal Empire Bouncer's security services in Patna: male & female bouncers, VIP security, celebrity bodyguards, wedding, corporate event and gunman services."
        path="/services"
        jsonLd={[
          breadcrumbSchema(crumbs),
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.title, url: absoluteUrl(`/services/${s.slug}`) })),
          },
        ]}
      />
      <PageHero
        eyebrow="Our Services"
        title={<>Security solutions for <span className="text-gold-gradient">every requirement.</span></>}
        description="Eight specialised services — each planned around the people, the place, and the occasion."
        image={images.nightVenueTeam}
        crumbs={crumbs}
      >
        <Button to="/contact">Request Security</Button>
      </PageHero>

      {/* Quick index */}
      <nav aria-label="Services index" className="sticky top-[72px] z-30 border-y border-line bg-ink/90 backdrop-blur-xl">
        <ul className="container-x flex gap-8 overflow-x-auto py-4 [scrollbar-width:none]">
          {services.map((s, i) => (
            <li key={s.slug} className="shrink-0">
              <a href={`#${s.slug}`} className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-muted transition-colors hover:text-champagne">
                <span className="text-gold/70">{String(i + 1).padStart(2, '0')}</span> {s.navLabel}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="section" aria-label="All services">
        <div className="container-x space-y-24 md:space-y-32">
          {services.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={s.slug} id={s.slug} className="grid scroll-mt-40 items-center gap-10 lg:grid-cols-2 lg:gap-20">
                <Reveal className={`relative ${flip ? 'lg:order-2' : ''}`}>
                  <Link to={`/services/${s.slug}`} className="group relative block aspect-[5/4] overflow-hidden rounded-xl border border-line" aria-label={`${s.title} — learn more`}>
                    <ResponsiveImage
                      image={s.image}
                      sizes="(min-width:1024px) 45vw, 92vw"
                      className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                    {s.image.source === 'stock' && <StockTag />}
                  </Link>
                  <span className={`absolute -top-8 font-display text-[7rem] leading-none text-gold/15 md:text-[9rem] ${flip ? '-right-2 lg:-right-6' : '-left-2 lg:-left-6'}`} aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </Reveal>
                <Reveal delay={0.1}>
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 text-gold">
                    <s.icon size={22} strokeWidth={1.4} aria-hidden="true" />
                  </span>
                  <h2 className="mt-7 font-display text-[clamp(2rem,1.6rem+1.6vw,3rem)] leading-tight text-ivory">{s.title}</h2>
                  <p className="lead mt-5">{s.overview}</p>
                  <ul className="mt-7 grid gap-3 sm:grid-cols-3 sm:gap-4">
                    {s.highlights.map((h) => (
                      <li key={h} className="border-l border-gold/50 pl-4 text-[14px] font-medium leading-snug text-ivory/85">{h}</li>
                    ))}
                  </ul>
                  {s.notice && (
                    <p className="mt-6 text-[13px] leading-relaxed text-champagne/80">
                      Subject to valid licences, authorisation and applicable Indian law.
                    </p>
                  )}
                  <div className="mt-9 flex flex-wrap items-center gap-6">
                    <Button to={`/services/${s.slug}`} variant="secondary">Learn More</Button>
                    <Link to={`/contact?service=${s.slug}#enquiry`} className="link-arrow">
                      Enquire <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <CTASection
        title="Not sure which service you need?"
        description="Describe your event or situation and we’ll recommend an appropriate combination of personnel and services."
        primary={{ label: 'Get a Free Consultation', to: '/contact' }}
        secondary={{ label: 'Why Choose Us', to: '/why-choose-us' }}
      />
    </>
  );
}
