import { Stagger, StaggerItem, Reveal } from '../common/Reveal';
import { Button } from '../common/Button';

export const steps = [
  { n: '01', title: 'Understand Your Requirement', text: 'Understand the event, location, security expectations, and required personnel.' },
  { n: '02', title: 'Plan Your Security', text: 'Discuss the appropriate personnel, deployment, and security arrangements.' },
  { n: '03', title: 'Execute Professionally', text: 'Coordinate the agreed security arrangements with professionalism and discipline.' },
];

export function OurApproach() {
  return (
    <section className="section relative overflow-hidden" aria-labelledby="approach-heading">
      <div className="pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full bg-gold/5 blur-[120px]" aria-hidden="true" />
      <div className="container-x">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="eyebrow eyebrow--plain justify-center">Our Approach</p>
          <h2 id="approach-heading" className="t-section mt-6 uppercase text-ivory">
            Every detail matters. <span className="text-gold-gradient">Every moment counts.</span>
          </h2>
        </Reveal>

        <Stagger as="ol" className="relative mt-20 grid gap-12 md:grid-cols-3 md:gap-8" gap={0.15}>
          <span className="gold-rule absolute left-[16%] right-[16%] top-[3.25rem] hidden md:block" aria-hidden="true" />
          {steps.map((s) => (
            <StaggerItem as="li" key={s.n} className="relative text-center">
              <span className="relative mx-auto flex h-[6.5rem] w-[6.5rem] items-center justify-center rounded-full border border-gold/50 bg-ink">
                <span className="absolute inset-2 rounded-full border border-line" aria-hidden="true" />
                <span className="font-display text-4xl text-gold-gradient">{s.n}</span>
              </span>
              <h3 className="mt-8 font-display text-[1.75rem] text-ivory">{s.title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-[15px] leading-relaxed text-muted">{s.text}</p>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-16 flex justify-center">
          <Button to="/contact">Discuss Your Security Requirements</Button>
        </Reveal>
      </div>
    </section>
  );
}
