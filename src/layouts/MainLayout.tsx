import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Header } from '../components/common/Header';
import { Footer } from '../components/common/Footer';
import { FloatingWhatsApp } from '../components/common/FloatingWhatsApp';
import { BackToTop } from '../components/common/BackToTop';
import { EASE } from '../utils/motion';

export function MainLayout() {
  const location = useLocation();
  // Captured here so the exiting <motion.main> keeps rendering the previous route during its exit animation.
  const outlet = useOutlet();

  return (
    <>
      <Header />
      <AnimatePresence mode="wait" initial={false} onExitComplete={() => scrollToTarget(window.location.hash)}>
        <motion.main
          id="main"
          key={location.pathname}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.45, ease: EASE }}
          tabIndex={-1}
          className="outline-none"
        >
          {outlet}
        </motion.main>
      </AnimatePresence>
      <Footer />
      <FloatingWhatsApp />
      <BackToTop />
      <HashScroller />
    </>
  );
}

function scrollToTarget(hash: string) {
  // wait one frame so the incoming page is in the DOM
  requestAnimationFrame(() => {
    const el = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
    else window.scrollTo(0, 0);
  });
}

/** Same-page hash links (e.g. /contact → /contact#enquiry) and hash on first load. */
function HashScroller() {
  const { pathname, hash } = useLocation();
  const prevPath = useRef<string | null>(null);
  useLayoutEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  }, []);
  useEffect(() => {
    const samePage = prevPath.current === null || prevPath.current === pathname;
    prevPath.current = pathname;
    if (!hash || !samePage) return;
    const t = window.setTimeout(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
    return () => window.clearTimeout(t);
  }, [pathname, hash]);
  return null;
}
