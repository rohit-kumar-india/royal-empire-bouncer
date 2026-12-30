import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Menu, X, ArrowRight, Phone } from 'lucide-react';
import { Logo } from './Logo';
import { Button } from './Button';
import { mainNav } from '../../data/navigation';
import { services } from '../../data/services';
import { images } from '../../data/images';
import { contact } from '../../config/site';
import { useScrolledPast } from '../../hooks/useScrollPosition';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import { EASE } from '../../utils/motion';
import { ResponsiveImage } from './ResponsiveImage';
import { WhatsAppIcon } from './SocialIcons';

export function Header() {
  const scrolled = useScrolledPast(30);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const { pathname, hash } = useLocation();
  const closeTimer = useRef<number | undefined>(undefined);

  // Close all menus after navigation
  useEffect(() => {
    setMobileOpen(false);
    setDropdown(false);
  }, [pathname, hash]);

  useLockBodyScroll(mobileOpen);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdown(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openDropdown = () => {
    window.clearTimeout(closeTimer.current);
    setDropdown(true);
  };
  const scheduleClose = () => {
    closeTimer.current = window.setTimeout(() => setDropdown(false), 160);
  };

  const solid = scrolled || mobileOpen || dropdown;

  return (
    <>
      <a href="#main" className="sr-only z-[60] rounded bg-gold px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          solid ? 'border-b border-line/80 bg-ink/90 backdrop-blur-xl' : 'border-b border-transparent bg-gradient-to-b from-ink/70 to-transparent'
        }`}
      >
        <div className={`container-x flex items-center justify-between gap-6 transition-[height] duration-500 ${scrolled ? 'h-[72px]' : 'h-[var(--header-h)]'}`}>
          <Logo compact={scrolled} />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-5 xl:gap-9">
              {mainNav.map((item) =>
                item.children ? (
                  <li key={item.to} className="relative" onMouseEnter={openDropdown} onMouseLeave={scheduleClose}>
                    <div className="flex items-center gap-1.5">
                      <NavLink to={item.to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                        {item.label}
                      </NavLink>
                      <button
                        type="button"
                        aria-expanded={dropdown}
                        aria-controls="services-menu"
                        aria-label="Show all services"
                        onClick={() => setDropdown((v) => !v)}
                        className="flex h-7 w-5 items-center justify-center text-gold"
                      >
                        <ChevronDown size={14} strokeWidth={1.75} className={`transition-transform duration-300 ${dropdown ? 'rotate-180' : ''}`} />
                      </button>
                    </div>
                  </li>
                ) : (
                  <li key={item.to}>
                    <NavLink to={item.to} end={item.to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                      {item.label}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Button to="/contact" size="sm" className="hidden sm:inline-flex lg:hidden xl:inline-flex">
              Get Security
            </Button>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-md border border-line text-ivory transition-colors hover:border-gold hover:text-champagne lg:hidden"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {/* Desktop services mega-dropdown */}
        <AnimatePresence>
          {dropdown && (
            <motion.div
              id="services-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE }}
              onMouseEnter={openDropdown}
              onMouseLeave={scheduleClose}
              className="absolute inset-x-0 top-full hidden border-b border-line bg-ink/95 backdrop-blur-xl lg:block"
            >
              <div className="container-x grid grid-cols-[1fr_320px] gap-10 py-10">
                <ul className="grid grid-cols-2 gap-x-8 gap-y-1">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        to={`/services/${s.slug}`}
                        className="group flex items-start gap-4 rounded-md p-4 transition-colors hover:bg-graphite"
                      >
                        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-gold transition-colors group-hover:border-gold">
                          <s.icon size={17} strokeWidth={1.5} aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block font-display text-xl text-ivory transition-colors group-hover:text-champagne">{s.title}</span>
                          <span className="mt-1 block text-[13px] leading-snug text-muted">{s.highlights.slice(0, 2).join(' · ')}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link to="/services" className="group relative block overflow-hidden rounded-lg border border-line">
                  <ResponsiveImage image={images.airportVipTeam} sizes="320px" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="overlay-card absolute inset-0" />
                  <span className="absolute inset-x-0 bottom-0 p-6">
                    <span className="block font-display text-2xl text-ivory">All Security Services</span>
                    <span className="link-arrow mt-3">
                      Explore Services <ArrowRight size={14} />
                    </span>
                  </span>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MobileMenu open={mobileOpen} />
    </>
  );
}

function MobileMenu({ open }: { open: boolean }) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const wa = contact.whatsappHref();
  useEffect(() => {
    if (!open) setServicesOpen(false);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.55, ease: EASE }}
          className="fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-ink pt-[88px] lg:hidden"
        >
          <motion.nav
            aria-label="Mobile"
            className="container-x flex-1"
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
          >
            <ul className="divide-y divide-line border-b border-line">
              {mainNav.map((item) => (
                <motion.li key={item.to} variants={{ hidden: { opacity: 0, x: 30 }, show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } } }}>
                  {item.children ? (
                    <>
                      <div className="flex items-center justify-between">
                        <NavLink to={item.to} className={({ isActive }) => `block py-4 font-display text-3xl ${isActive ? 'text-champagne' : 'text-ivory'}`}>
                          {item.label}
                        </NavLink>
                        <button
                          type="button"
                          onClick={() => setServicesOpen((v) => !v)}
                          aria-expanded={servicesOpen}
                          aria-controls="mobile-services"
                          aria-label="Toggle services list"
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-gold"
                        >
                          <ChevronDown size={18} strokeWidth={1.5} className={`transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`} />
                        </button>
                      </div>
                      <AnimatePresence initial={false}>
                        {servicesOpen && (
                          <motion.ul
                            id="mobile-services"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: EASE }}
                            className="overflow-hidden pb-4"
                          >
                            {item.children.map((c) => (
                              <li key={c.to}>
                                <NavLink
                                  to={c.to}
                                  className={({ isActive }) => `flex items-center gap-3 py-2.5 pl-1 text-[15px] ${isActive ? 'text-champagne' : 'text-muted'}`}
                                >
                                  <span className="h-px w-4 bg-gold/60" aria-hidden="true" />
                                  {c.label}
                                </NavLink>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <NavLink to={item.to} end={item.to === '/'} className={({ isActive }) => `block py-4 font-display text-3xl ${isActive ? 'text-champagne' : 'text-ivory'}`}>
                      {item.label}
                    </NavLink>
                  )}
                </motion.li>
              ))}
            </ul>
          </motion.nav>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.5 }}
            className="container-x grid gap-3 py-8"
          >
            <Button to="/contact" className="w-full">Request Security</Button>
            <div className="grid grid-cols-2 gap-3">
              {contact.phoneHref ? (
                <Button href={contact.phoneHref} variant="secondary" icon={Phone} className="w-full">Call</Button>
              ) : (
                <Button to="/contact#contact-options" variant="secondary" icon={Phone} className="w-full">Call</Button>
              )}
              {wa ? (
                <Button href={wa} variant="secondary" icon={null} className="w-full">
                  WhatsApp
                </Button>
              ) : (
                <Button to="/contact#enquiry" variant="secondary" icon={null} className="w-full">
                  <span className="inline-flex items-center gap-2"><WhatsAppIcon size={16} /> Enquire</span>
                </Button>
              )}
            </div>
            <p className="mt-2 text-center text-xs uppercase tracking-[0.2em] text-muted">Patna · Bihar</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
