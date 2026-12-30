import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { contact } from '../../config/site';
import { WhatsAppIcon } from './SocialIcons';

/**
 * Floating Call + WhatsApp buttons (bottom-right), shown on every page, every section and every screen size.
 * Colours are intentionally attention-grabbing: WhatsApp brand green and call blue.
 * Unconfigured numbers fall back to the contact page instead of a dead link.
 */
const WHATSAPP_GREEN = '#25D366';
const CALL_BLUE = '#1E88E5';

export function FloatingWhatsApp() {
  const wa = contact.whatsappHref();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.5 }}
      className="fixed bottom-4 right-4 z-40 flex flex-row-reverse items-end gap-3 md:bottom-8 md:right-8 md:flex-col md:items-end"
    >
      <Fab
        color={CALL_BLUE}
        label="Call Now"
        ariaLabel={contact.phoneHref ? `Call Royal Empire Bouncer at ${contact.phoneDisplay}` : 'Call — see contact options'}
        href={contact.phoneHref}
        fallbackTo="/contact#contact-options"
        icon={<Phone size={22} strokeWidth={2} fill="currentColor" />}
      />
      <Fab
        color={WHATSAPP_GREEN}
        label="WhatsApp Us"
        ariaLabel={wa ? 'Chat on WhatsApp (opens in a new tab)' : 'Send an enquiry'}
        href={wa}
        external
        fallbackTo="/contact#enquiry"
        icon={<WhatsAppIcon size={28} />}
        pulse
      />
    </motion.div>
  );
}

interface FabProps {
  color: string;
  label: string;
  ariaLabel: string;
  href: string | null;
  fallbackTo: string;
  icon: ReactNode;
  external?: boolean;
  pulse?: boolean;
}

function Fab({ color, label, ariaLabel, href, fallbackTo, icon, external, pulse }: FabProps) {
  const cls =
    'group relative flex h-[52px] w-[52px] items-center md:h-14 md:w-14 justify-center rounded-full text-white shadow-[0_10px_30px_-6px_rgba(0,0,0,0.65)] ring-2 ring-white/15 transition-transform duration-300 hover:-translate-y-1 hover:scale-105 focus-visible:outline-white';
  const inner = (
    <>
      {pulse && (
        <span
          className="absolute inset-0 animate-ping rounded-full opacity-40 [animation-duration:2.4s]"
          style={{ backgroundColor: color }}
          aria-hidden="true"
        />
      )}
      <span className="relative">{icon}</span>
      <span className="pointer-events-none absolute right-[calc(100%+12px)] whitespace-nowrap rounded-md border border-line bg-charcoal px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 max-md:hidden">
        {label}
      </span>
    </>
  );
  const style = { backgroundColor: color };
  if (href) {
    return (
      <a href={href} className={cls} style={style} aria-label={ariaLabel} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link to={fallbackTo} className={cls} style={style} aria-label={ariaLabel}>
      {inner}
    </Link>
  );
}
