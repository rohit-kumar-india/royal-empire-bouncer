import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Button } from '../common/Button';
import { ResponsiveImage } from '../common/ResponsiveImage';
import { InViewVideo } from '../common/InViewVideo';
import { images, videos } from '../../data/images';
import { EASE } from '../../utils/motion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const lines = [
  { text: 'Your Safety.', gold: false },
  { text: 'Our Royal', gold: true },
  { text: 'Responsibility.', gold: true },
];

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%']);
  const frameY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-10%']);
  const fadeOut = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden" aria-labelledby="hero-heading">
      {/* Desktop backdrop — atmospheric event lights; Mobile backdrop — full-bleed team video */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-20">
        {isDesktop ? (
          <div className="h-full w-full" style={{ animation: reduce ? undefined : 'slow-zoom 3s cubic-bezier(.22,1,.36,1) both' }}>
          <ResponsiveImage image={images.stockConcertCrowd} priority grade="deep" alt="" className="h-full w-full object-cover opacity-60" />
        </div>
        ) : (
          <InViewVideo video={videos.hero} eager className="h-full w-full object-cover opacity-55" />
        )}
      </motion.div>
      <div className="overlay-hero absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_45%,rgba(201,164,76,0.12),transparent_55%)]" />

      <div className="container-x grid w-full items-center gap-16 pb-28 pt-36 lg:grid-cols-[1.3fr_0.7fr] lg:pb-24 lg:pt-32">
        <motion.div style={{ opacity: fadeOut }}>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
            className="eyebrow !items-start !leading-relaxed [&::before]:mt-[0.7em]"
          >
            <span>Premium Security &amp; Protection Services<span className="hidden text-ivory/50 sm:inline"> &nbsp;|&nbsp; </span><span className="block sm:inline">Patna, Bihar</span></span>
          </motion.p>

          <h1 id="hero-heading" className="t-hero mt-7 uppercase text-ivory">
            {lines.map((l, i) => (
              <span key={l.text} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block ${l.gold ? 'text-gold-gradient' : ''}`}
                  initial={reduce ? false : { y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.35 + i * 0.13 }}
                >
                  {l.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.9 }}
            className="lead mt-8 max-w-xl"
          >
            Professional security solutions tailored for individuals, VIPs, celebrities, weddings, corporate events, and special occasions.
            Experience confidence with Royal Empire Bouncer.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.05 }}
            className="mt-11 flex flex-col gap-4 sm:flex-row"
          >
            <Button to="/services">Explore Our Services</Button>
            <Button to="/contact" variant="secondary">Request Security</Button>
          </motion.div>
        </motion.div>

        {/* Framed vertical reel — desktop */}
        {isDesktop && (
        <motion.figure
          style={{ y: frameY }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.5 }}
          className="relative justify-self-end"
        >
          <div className="absolute -inset-4 rounded-[18px] border border-gold/25" aria-hidden="true" />
          <div className="relative aspect-[9/16] h-[min(68vh,640px)] overflow-hidden rounded-xl border border-gold/40 bg-graphite shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]">
            <InViewVideo video={videos.hero} eager className="grade h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory/90">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
              </span>
              Our team on duty
            </figcaption>
          </div>
        </motion.figure>
        )}
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#introduction"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden md:flex -translate-x-1/2 flex-col items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-muted transition-colors hover:text-champagne"
        aria-label="Scroll to introduction"
      >
        Scroll
        <span className="relative h-12 w-px overflow-hidden bg-line">
          <span className="scroll-line absolute inset-x-0 top-0 h-1/2 bg-gold" />
        </span>
      </motion.a>
    </section>
  );
}
