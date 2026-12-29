import { Users, SlidersHorizontal, CalendarDays, Award, Eye, Handshake } from 'lucide-react';
import { Reveal, Stagger, StaggerItem } from '../common/Reveal';
import { ResponsiveImage } from '../common/ResponsiveImage';
import { Button } from '../common/Button';
import { images } from '../../data/images';

export const reasons = [
  { icon: Users, title: 'Professional Security Personnel', text: 'Uniformed, well-presented personnel briefed on your event before duty begins.' },
  { icon: SlidersHorizontal, title: 'Customised Security Arrangements', text: 'Team size, roles, and placement planned around your specific requirement.' },
  { icon: CalendarDays, title: 'Event-Focused Protection Planning', text: 'Entry points, VIP movement, and crowd flow considered in advance — not on the day.' },
  { icon: Award, title: 'Professional Conduct & Discipline', text: 'Firm where necessary, courteous always — security that reflects well on your event.' },
  { icon: Eye, title: 'Safety & Crowd Management', text: 'Attention to queues, stages, exits, and pressure points where crowds gather.' },
  { icon: Handshake, title: 'Client-Focused Coordination', text: 'A single point of contact who coordinates with you, your planner, or your venue.' },
];

export function WhyChooseUs({ showCta = true }: { showCta?: boolean }) {
  return (
    <section id="why-choose-us" className="section relative overflow-hidden" aria-labelledby="why-heading">
      <div className="container-x grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal className="relative lg:sticky lg:top-28 lg:self-start">
          <div className="grid grid-cols-5 gap-4">
            <div className="col-span-3 aspect-[3/4] overflow-hidden rounded-xl border border-line">
              <ResponsiveImage image={images.teamOnTheMove} sizes="(min-width:1024px) 26vw, 60vw" className="h-full w-full object-cover" />
            </div>
            <div className="col-span-2 flex flex-col gap-4 pt-16">
              <div className="aspect-[3/4] overflow-hidden rounded-xl border border-line">
                <ResponsiveImage image={images.celebrityEscort} sizes="(min-width:1024px) 17vw, 40vw" className="h-full w-full object-cover" />
              </div>
              <div className="rounded-xl border border-gold/30 bg-graphite p-5">
                <p className="font-display text-4xl leading-none text-gold-gradient">RE</p>
                <p className="mt-3 text-[10px] font-semibold uppercase leading-relaxed tracking-[0.1em] sm:text-[12px] sm:tracking-[0.16em] text-ivory/80">Discipline · Vigilance · Responsibility</p>
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">Why Choose Us</p>
            <h2 id="why-heading" className="t-section mt-6 uppercase text-ivory">
              Why Royal Empire <span className="text-gold-gradient">Bouncer?</span>
            </h2>
            <p className="lead mt-7 max-w-xl">
              Good security is rarely noticed — because it was planned well. Our approach is built on preparation, presence, and
              coordinated teamwork.
            </p>
          </Reveal>

          <Stagger as="ul" className="mt-12 grid gap-x-10 gap-y-2 sm:grid-cols-2">
            {reasons.map((r) => (
              <StaggerItem as="li" key={r.title} className="group border-t border-line py-7">
                <r.icon size={24} strokeWidth={1.3} className="text-gold transition-transform duration-500 group-hover:-translate-y-1" aria-hidden="true" />
                <h3 className="mt-5 font-display text-[1.45rem] leading-snug text-ivory">{r.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{r.text}</p>
              </StaggerItem>
            ))}
          </Stagger>

          {showCta && (
            <Reveal className="mt-10">
              <Button to="/contact">Get a Free Consultation</Button>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
