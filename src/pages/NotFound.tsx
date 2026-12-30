import { Seo } from '../components/common/Seo';
import { Button } from '../components/common/Button';
import { Monogram } from '../components/common/Logo';

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found | Royal Empire Bouncer" description="The page you are looking for could not be found." path="/404" noindex />
      <section className="grain relative flex min-h-[90svh] items-center justify-center overflow-hidden text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,164,76,0.1),transparent_60%)]" aria-hidden="true" />
        <div className="container-x relative">
          <Monogram size={130} className="mx-auto" />
          <p className="mt-10 font-display text-[clamp(5rem,15vw,10rem)] leading-none text-gold-gradient">404</p>
          <h1 className="mt-4 font-display text-4xl uppercase text-ivory">This area is restricted.</h1>
          <p className="lead mx-auto mt-4 max-w-md">The page you’re looking for doesn’t exist or has moved.</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Button to="/">Return Home</Button>
            <Button to="/services" variant="secondary">Explore Services</Button>
          </div>
        </div>
      </section>
    </>
  );
}
