import { Reveal } from './Reveal';
import { Button } from './Button';
import { ResponsiveImage } from './ResponsiveImage';
import { images, type SiteImage } from '../../data/images';

interface Props {
  title?: string;
  description?: string;
  primary?: { label: string; to: string };
  secondary?: { label: string; to: string };
  image?: SiteImage;
}

export function CTASection({
  title = 'Your event deserves professional protection.',
  description = 'Tell us about your security requirements. Our team is ready to discuss an appropriate security arrangement.',
  primary = { label: 'Request a Quote', to: '/contact' },
  secondary = { label: 'Contact Us', to: '/contact#contact-options' },
  image = images.nightVenueTeam,
}: Props) {
  return (
    <section className="relative isolate overflow-hidden border-y border-line" aria-labelledby="cta-heading">
      <div className="absolute inset-0 -z-10">
        <ResponsiveImage image={image} grade="deep" className="h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(9,9,9,0.55)_0%,rgba(9,9,9,0.92)_70%)]" />
      </div>
      <div className="container-x py-24 text-center md:py-36">
        <Reveal>
          <p className="eyebrow eyebrow--plain justify-center">Request Security</p>
          <h2 id="cta-heading" className="t-section mx-auto mt-6 max-w-4xl uppercase text-ivory">
            {title}
          </h2>
          <p className="lead mx-auto mt-6 max-w-2xl">{description}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button to={primary.to}>{primary.label}</Button>
            <Button to={secondary.to} variant="secondary">{secondary.label}</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
