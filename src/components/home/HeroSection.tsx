import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, FileText, Phone } from 'lucide-react';
import { Button } from '../common/Button';
import { WhatsAppIcon } from '../common/SocialIcons';
import { images } from '../../data/images';
import { contact } from '../../config/site';
import { EASE } from '../../utils/motion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const hero = images.heroTeamNight;

const lines = [
  { key: 'l1', content: <>Premium Security &amp;</>, gold: false },
  { key: 'l2', content: <>Protection Services</>, gold: true },
  {
    key: 'l3',
    content: (
      <>
        <span className="font-medium normal-case italic text-ivory/75">in </span>
        <span className="text-gold-gradient">Patna, Bihar</span>
      </>
    ),
    gold: false,
  },
];

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  // Parallax on desktop only — on mobile the photo is the full hero background.
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce || !isDesktop ? '0%' : '12%']);
  const fadeOut = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const wa = contact.whatsappHref('Hello Royal Empire Bouncer, I would like a quotation for security services. ');

  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay },
  });

  return (
    <section
      ref={ref}
      className="grain relative isolate flex h-[100svh] min-h-[600px] overflow-hidden bg-ink lg:h-auto lg:min-h-[100svh] lg:items-center"
      aria-labelledby="hero-heading"
    >
      {/*
        Team photograph.
        Mobile: full-bleed behind the whole hero — content sits on top of it.
        Desktop: fills the right side at full height, fading into black on the left.
      */}
      <motion.div style={{ y: imgY }} className="absolute inset-0 -z-20 lg:left-auto lg:w-[60%] xl:w-[56%]">
        <motion.img
          src={hero.src}
          srcSet={hero.srcSet}
          sizes="(min-width:1024px) 60vw, 100vw"
          width={hero.width}
          height={hero.height}
          alt={hero.alt}
          fetchPriority="high"
          decoding="async"
          initial={reduce ? false : { scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: EASE }}
          className="h-full w-full object-cover object-[50%_50%] [filter:saturate(0.85)_contrast(1.06)_brightness(0.92)] lg:object-[50%_68%]"
        />
      </motion.div>

      {/* Mobile overlay — darkened sky behind the headline, clear middle for the team, dark base for the buttons */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(9,9,9,0.85)_0%,rgba(9,9,9,0.55)_28%,rgba(9,9,9,0.05)_48%,rgba(9,9,9,0.15)_66%,rgba(9,9,9,0.92)_88%,#090909_100%)] lg:hidden" />
      {/* Desktop overlay — fade to black on the left */}
      <div className="absolute inset-0 -z-10 hidden lg:block lg:bg-[linear-gradient(90deg,#090909_0%,#090909_38%,rgba(9,9,9,0.75)_52%,rgba(9,9,9,0.15)_75%,rgba(9,9,9,0.35)_100%),linear-gradient(180deg,rgba(9,9,9,0.6)_0%,transparent_25%,transparent_70%,#090909_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_60%,rgba(201,164,76,0.10),transparent_55%)]" />

      <div className="container-x relative flex w-full flex-col pb-[84px] pt-[92px] md:pb-10 lg:block lg:pb-24 lg:pt-32">
        <motion.div
          style={{ opacity: isDesktop ? fadeOut : 1 }}
          className="flex h-full flex-col justify-between lg:block lg:h-auto lg:max-w-[52%] xl:max-w-[50%]"
        >
          {/* Top block — headline (sits in the dark sky on mobile) */}
          <div>
            <h1
              id="hero-heading"
              className="font-display text-[clamp(1.75rem,8.2vw,2.75rem)] font-semibold uppercase leading-[1.02] text-ivory sm:text-[clamp(2.5rem,6vw,3.75rem)] lg:text-[min(4.75rem,3.7vw)]"
            >
              {lines.map((l, i) => (
                <span key={l.key} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className={`block ${l.gold ? 'text-gold-gradient' : ''}`}
                    initial={reduce ? false : { y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.1, ease: EASE, delay: 0.3 + i * 0.13 }}
                  >
                    {l.content}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p {...reveal(0.85)} className="mt-4 max-w-md text-[14px] leading-relaxed text-ivory/80 sm:hidden">
              Bouncers, bodyguards &amp; event security — available 24/7.
            </motion.p>
            <motion.p {...reveal(0.85)} className="lead mt-7 hidden max-w-xl sm:block lg:mt-8">
              Professional security solutions tailored for individuals, VIPs, celebrities, weddings, corporate events, and special occasions.
            </motion.p>
          </div>

          {/* Bottom block — actions: Call, WhatsApp, then Quote */}
          <div>
            <motion.div {...reveal(1)} className="mt-9 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4 lg:mt-11">
              {contact.phoneHref ? (
                <Button href={contact.phoneHref} icon={Phone} ariaLabel={`Call ${contact.phoneDisplay}`}>
                  Call Now
                </Button>
              ) : (
                <Button to="/contact#contact-options" icon={Phone}>Call Now</Button>
              )}
              {wa ? (
                <Button href={wa} variant="secondary" icon={null} ariaLabel="Chat on WhatsApp (opens in a new tab)" className="bg-ink/40 backdrop-blur-sm">
                  <span className="inline-flex items-center gap-2"><WhatsAppIcon size={17} /> WhatsApp</span>
                </Button>
              ) : (
                <Button to="/contact#enquiry" variant="secondary" icon={null} className="bg-ink/40 backdrop-blur-sm">
                  <span className="inline-flex items-center gap-2"><WhatsAppIcon size={17} /> WhatsApp</span>
                </Button>
              )}
              <Button to="/contact#enquiry" variant="secondary" icon={FileText} className="col-span-2 bg-ink/40 backdrop-blur-sm sm:col-span-1">
                Get a Free Quote
              </Button>
            </motion.div>

            <motion.div {...reveal(1.2)} className="mt-7 hidden flex-wrap items-center gap-x-6 gap-y-3 sm:flex">
              <Link to="/services" className="link-arrow">
                Explore Our Services <ArrowRight size={14} aria-hidden="true" />
              </Link>
              {contact.phoneHref && (
                <a href={contact.phoneHref} className="text-[13px] font-semibold tracking-[0.08em] text-ivory/70 transition-colors hover:text-champagne">
                  {contact.phoneDisplay} · Available 24/7
                </a>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator (large desktop) */}
      <motion.a
        href="#introduction"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-muted transition-colors hover:text-champagne xl:flex"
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
