import { ArrowRight, Eye, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal, Stagger, StaggerItem } from '../common/Reveal';
import { ResponsiveImage } from '../common/ResponsiveImage';
import { images } from '../../data/images';

const values = [
  { icon: ShieldCheck, title: 'Professional Approach', text: 'Briefed, uniformed personnel who conduct themselves with discipline.' },
  { icon: Eye, title: 'Vigilant Protection', text: 'Constant awareness of people, entry points, and surroundings.' },
  { icon: SlidersHorizontal, title: 'Tailored Security', text: 'Arrangements shaped around your event, venue, and expectations.' },
];

export function AboutPreview() {
  return (
    <section id="introduction" className="section relative overflow-hidden" aria-labelledby="intro-heading">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <Reveal>
            <p className="eyebrow">Royal Empire Bouncer</p>
            <h2 id="intro-heading" className="t-section mt-6 uppercase text-ivory">
              Security that commands <span className="text-gold-gradient">confidence.</span>
            </h2>
            <p className="lead mt-8">
              At Royal Empire Bouncer, we understand that every occasion demands a different level of protection. From personal
              security to large-scale events, our focus is on delivering professional security solutions with discipline,
              vigilance, and responsibility.
            </p>
          </Reveal>

          <Stagger className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
            {values.map((v) => (
              <StaggerItem key={v.title} className="bg-ink p-6">
                <v.icon size={22} strokeWidth={1.4} className="text-gold" aria-hidden="true" />
                <h3 className="mt-5 font-sans text-[13px] font-semibold uppercase tracking-[0.14em] text-ivory">{v.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{v.text}</p>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.2}>
            <Link to="/about" className="link-arrow mt-10">
              Discover Our Approach <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>

        <Reveal className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-line">
            <ResponsiveImage image={images.vipDuo} sizes="(min-width:1024px) 45vw, 90vw" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-10 -left-4 w-[42%] overflow-hidden rounded-lg border-4 border-ink shadow-2xl sm:-left-10">
            <div className="aspect-[3/4]">
              <ResponsiveImage image={images.femaleTeam} sizes="25vw" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="absolute -right-3 -top-3 h-28 w-28 border-r border-t border-gold/60 sm:-right-6 sm:-top-6" aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  );
}
