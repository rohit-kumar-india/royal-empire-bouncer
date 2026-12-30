import { Users, SlidersHorizontal, Eye, Handshake } from 'lucide-react';
import { Reveal, Stagger, StaggerItem } from '../common/Reveal';
import { ResponsiveImage } from '../common/ResponsiveImage';
import { Button } from '../common/Button';
import { images } from '../../data/images';

export const reasons = [
  { icon: Users, title: 'Disciplined Personnel', text: 'Uniformed, well-presented and briefed before duty — firm where needed, courteous always.' },
  { icon: SlidersHorizontal, title: 'Customised Planning', text: 'Team size, roles, entry points and VIP movement planned around your event.' },
  { icon: Eye, title: 'Crowd & Safety Focus', text: 'Close attention to queues, stages, exits and pressure points where crowds gather.' },
  { icon: Handshake, title: 'One Point of Contact', text: 'Coordination with you, your planner or venue — available 24/7.' },
];

export function WhyChooseUs({ showCta = true }: { showCta?: boolean }) {
  return (
    <section id="why-choose-us" className="section relative overflow-hidden" aria-labelledby="why-heading">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="hidden lg:block">
          <div className="aspect-[4/5] overflow-hidden rounded-xl border border-line">
            <ResponsiveImage image={images.teamOnTheMove} sizes="(min-width:1024px) 34vw, 100vw" className="h-full w-full object-cover" />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">Why Choose Us</p>
            <h2 id="why-heading" className="t-section mt-6 uppercase text-ivory">
              Why Royal Empire <span className="text-gold-gradient">Bouncer?</span>
            </h2>
            <p className="lead mt-6 max-w-xl">Preparation, presence, and coordinated teamwork — security that is planned, not improvised.</p>
          </Reveal>

          <Stagger as="ul" className="mt-10 grid gap-x-10 sm:grid-cols-2">
            {reasons.map((r) => (
              <StaggerItem as="li" key={r.title} className="group flex gap-4 border-t border-line py-6">
                <r.icon size={22} strokeWidth={1.4} className="mt-1 shrink-0 text-gold transition-transform duration-500 group-hover:-translate-y-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-[1.35rem] leading-snug text-ivory">{r.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{r.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          {showCta && (
            <Reveal className="mt-8">
              <Button to="/contact">Get a Free Consultation</Button>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
