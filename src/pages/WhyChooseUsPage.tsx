import { Seo } from '../components/common/Seo';
import { PageHero } from '../components/common/PageHero';
import { breadcrumbSchema } from '../components/common/Breadcrumb';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { OurApproach } from '../components/home/OurApproach';
import { SecurityOccasions } from '../components/home/SecurityOccasions';
import { CTASection } from '../components/common/CTASection';
import { Button } from '../components/common/Button';
import { Reveal, Stagger, StaggerItem } from '../components/common/Reveal';
import { images } from '../data/images';

const crumbs = [
  { label: 'Home', to: '/' },
  { label: 'Why Choose Us', to: '/why-choose-us' },
];

const commitments = [
  { title: 'We listen first', text: 'Every arrangement starts with understanding your event, venue, guests, and concerns.' },
  { title: 'We advise honestly', text: 'We recommend the personnel your occasion needs — not more, not less.' },
  { title: 'We stay coordinated', text: 'One point of contact keeps you informed before and during the event.' },
  { title: 'We respect your guests', text: 'Firmness is never a substitute for courtesy.' },
];

export default function WhyChooseUsPage() {
  return (
    <>
      <Seo
        title="Why Choose Royal Empire Bouncer | Professional Security in Patna"
        description="Why clients in Patna choose Royal Empire Bouncer: professional personnel, customised security arrangements, event-focused planning and client-focused coordination."
        path="/why-choose-us"
        jsonLd={[breadcrumbSchema(crumbs)]}
      />
      <PageHero
        eyebrow="Why Choose Us"
        title={<>Presence you can <span className="text-gold-gradient">rely on.</span></>}
        description="Discipline, planning, and coordination — the quiet details that make an event feel effortlessly secure."
        image={images.airportFormation}
        crumbs={crumbs}
      >
        <Button to="/contact">Get a Free Consultation</Button>
      </PageHero>
      <WhyChooseUs showCta={false} />

      <section className="border-y border-line bg-charcoal" aria-labelledby="commit-heading">
        <div className="container-x py-20 md:py-28">
          <Reveal>
            <h2 id="commit-heading" className="t-section max-w-3xl uppercase text-ivory">
              Our commitments <span className="text-gold-gradient">to every client.</span>
            </h2>
          </Reveal>
          <Stagger as="ul" className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {commitments.map((c, i) => (
              <StaggerItem as="li" key={c.title} className="border-t border-gold/40 pt-7">
                <span className="font-display text-xl text-gold/70">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 font-display text-[1.7rem] text-ivory">{c.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <OurApproach />
      <SecurityOccasions />
      <CTASection />
    </>
  );
}
