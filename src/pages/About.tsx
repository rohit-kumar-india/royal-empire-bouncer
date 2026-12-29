import { Target, Telescope, ShieldCheck, Scale, Eye, Award, ClipboardCheck, HeartHandshake } from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { PageHero } from '../components/common/PageHero';
import { breadcrumbSchema } from '../components/common/Breadcrumb';
import { Reveal, Stagger, StaggerItem } from '../components/common/Reveal';
import { ResponsiveImage } from '../components/common/ResponsiveImage';
import { SectionHeading } from '../components/common/SectionHeading';
import { CTASection } from '../components/common/CTASection';
import { Button } from '../components/common/Button';
import { images } from '../data/images';

const crumbs = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
];

const values = [
  { icon: ShieldCheck, title: 'Discipline', text: 'Punctuality, uniform standards, and clear conduct on every deployment.' },
  { icon: Scale, title: 'Integrity', text: 'Honest advice about what your event needs — and what it does not.' },
  { icon: Eye, title: 'Vigilance', text: 'Constant awareness of people, entrances, and changing situations.' },
  { icon: Award, title: 'Professionalism', text: 'Composed, courteous behaviour that reflects well on our clients.' },
  { icon: ClipboardCheck, title: 'Responsibility', text: 'Owning the arrangements we agree to, from briefing to the final guest.' },
  { icon: HeartHandshake, title: 'Client Confidence', text: 'Clear coordination so you always know who is in charge of security.' },
];

const philosophy = [
  { title: 'Preparation', text: 'Understanding the venue, the guests, and the sensitive moments before the event begins.' },
  { title: 'Awareness', text: 'Watching entrances, crowds, and behaviour — noticing early, acting calmly.' },
  { title: 'Coordination', text: 'Working as one team with hosts, planners, venue staff, and other agencies.' },
  { title: 'Professionalism', text: 'Presentation and conduct that guests notice for the right reasons.' },
  { title: 'Responsible Conduct', text: 'Firm when needed, respectful always, and within the bounds of the law.' },
];

export default function About() {
  return (
    <>
      <Seo
        title="About Royal Empire Bouncer | Security Services Company in Patna"
        description="Royal Empire Bouncer is a Patna-based provider of bouncer, bodyguard, VIP and event security services. Learn about our mission, values and security philosophy."
        path="/about"
        jsonLd={[breadcrumbSchema(crumbs)]}
      />
      <PageHero
        eyebrow="About Royal Empire Bouncer"
        title={<>Protection built on <span className="text-gold-gradient">professionalism.</span></>}
        description="A Patna-based security team providing bouncers, personal protection, and event security — with discipline at the core of everything we do."
        image={images.weddingGateTeam}
        crumbs={crumbs}
      />

      {/* Introduction */}
      <section className="section" aria-labelledby="story-heading">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal className="relative order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[3/4] overflow-hidden rounded-xl border border-line">
                <ResponsiveImage image={images.teamOnTheMove} sizes="(min-width:1024px) 22vw, 45vw" className="h-full w-full object-cover" />
              </div>
              <div className="mt-14 aspect-[3/4] overflow-hidden rounded-xl border border-line">
                <ResponsiveImage image={images.femaleTeam} sizes="(min-width:1024px) 22vw, 45vw" className="h-full w-full object-cover" />
              </div>
            </div>
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-gold/40 bg-ink px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne">
              Based in Patna · Serving Bihar
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <p className="eyebrow">Who We Are</p>
              <h2 id="story-heading" className="t-section mt-6 uppercase text-ivory">
                More than a presence <span className="text-gold-gradient">at the door.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-8 space-y-5 text-[16px] leading-relaxed text-[#c4c1ba]">
              <p>
                Royal Empire Bouncer provides professional bouncer services, personal security, and event protection for
                families, businesses, organisers, and public personalities in Patna and across Bihar.
              </p>
              <p>
                Our work spans weddings and receptions, private celebrations, corporate gatherings, venue security, VIP
                arrivals, and celebrity appearances. Each occasion is different — so each arrangement is planned around the
                people, the place, and the moments that matter most.
              </p>
              <p>
                We believe a security team should make guests feel welcome and hosts feel at ease. That means personnel who
                are briefed, well presented, and disciplined — and who understand that authority works best when it is
                calm and courteous.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="mt-10">
              <Button to="/services" variant="secondary">Explore Our Services</Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-line bg-charcoal" aria-label="Mission and vision">
        <div className="container-x grid md:grid-cols-2">
          {[
            { icon: Target, label: 'Our Mission', text: 'To provide professional and responsible security arrangements that help individuals and organisations feel confident and protected.' },
            { icon: Telescope, label: 'Our Vision', text: 'To become a trusted name in professional security and protection services across Patna and Bihar.' },
          ].map((m, i) => (
            <Reveal key={m.label} delay={i * 0.12} className={`py-16 md:py-24 ${i === 0 ? 'md:border-r md:border-line md:pr-16' : 'border-t border-line md:border-t-0 md:pl-16'}`}>
              <m.icon size={30} strokeWidth={1.2} className="text-gold" aria-hidden="true" />
              <h2 className="mt-8 font-sans text-[12px] font-semibold uppercase tracking-[0.26em] text-gold">{m.label}</h2>
              <p className="mt-5 font-display text-[1.75rem] leading-snug text-ivory md:text-[2.1rem]">“{m.text}”</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section" aria-labelledby="values-heading">
        <div className="container-x">
          <SectionHeading
            eyebrow="Core Values"
            title={<span id="values-heading" className="uppercase">The standards we <span className="text-gold-gradient">hold ourselves to.</span></span>}
            className="mb-16"
          />
          <Stagger as="ul" className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <StaggerItem as="li" key={v.title} className="group bg-ink p-8 transition-colors duration-500 hover:bg-graphite md:p-10">
                <v.icon size={26} strokeWidth={1.3} className="text-gold" aria-hidden="true" />
                <h3 className="mt-7 font-display text-3xl text-ivory">{v.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{v.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section relative overflow-hidden border-t border-line bg-charcoal" aria-labelledby="philosophy-heading">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <p className="eyebrow">Our Security Philosophy</p>
              <h2 id="philosophy-heading" className="t-section mt-6 uppercase text-ivory">
                Security is not simply <span className="text-gold-gradient">physical presence.</span>
              </h2>
              <p className="lead mt-8">
                Standing at a gate is the visible part of security. The real work happens before and around it — in
                preparation, awareness, coordination, professionalism, and responsible conduct.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-10 aspect-[16/10] overflow-hidden rounded-xl border border-line">
              <ResponsiveImage image={images.weddingEntryLineup} sizes="(min-width:1024px) 40vw, 90vw" className="h-full w-full object-cover" />
            </Reveal>
          </div>
          <Stagger as="ol" className="space-y-0">
            {philosophy.map((p, i) => (
              <StaggerItem as="li" key={p.title} className="flex gap-8 border-t border-line py-9 last:border-b">
                <span className="font-display text-2xl text-gold/70">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-display text-[2rem] leading-tight text-ivory">{p.title}</h3>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">{p.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTASection
        title="Let’s plan the right protection for you."
        description="Share your event or personal security requirement, and our team will discuss an arrangement that fits."
        primary={{ label: 'Contact Our Team', to: '/contact' }}
        secondary={{ label: 'Explore Services', to: '/services' }}
        image={images.nightVenueTeam}
      />
    </>
  );
}
