import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { contact } from '../../config/site';
import { WhatsAppIcon } from './SocialIcons';

/**
 * Floating enquiry actions (bottom-right).
 * - WhatsApp opens a prefilled chat once `site.whatsapp` is configured; until then it routes to the enquiry form.
 * - A click-to-call button appears on mobile once `site.phone` is configured.
 */
export function FloatingWhatsApp() {
  const wa = contact.whatsappHref();
  const cls =
    'group relative flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-ink/85 text-champagne shadow-[0_10px_40px_-10px_rgba(201,164,76,0.5)] backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:bg-gold hover:text-ink';
  const tooltip = (
    <span className="pointer-events-none absolute right-[calc(100%+12px)] whitespace-nowrap rounded-sm border border-line bg-charcoal px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory opacity-0 transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 max-md:hidden">
      {wa ? 'WhatsApp Enquiry' : 'Send an Enquiry'}
    </span>
  );
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.6 }}
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 md:bottom-8 md:right-8"
    >
      {contact.phoneHref && (
        <a href={contact.phoneHref} className={`${cls} md:hidden`} aria-label={`Call Royal Empire Bouncer at ${contact.phoneDisplay}`}>
          <Phone size={20} strokeWidth={1.75} />
        </a>
      )}
      {wa ? (
        <a href={wa} target="_blank" rel="noopener noreferrer" className={cls} aria-label="Enquire on WhatsApp (opens in a new tab)">
          <span className="absolute inset-0 animate-ping rounded-full border border-gold/40 [animation-duration:2.8s]" aria-hidden="true" />
          <WhatsAppIcon />
          {tooltip}
        </a>
      ) : (
        <Link to="/contact#enquiry" className={cls} aria-label="Send a security enquiry">
          <WhatsAppIcon />
          {tooltip}
        </Link>
      )}
    </motion.div>
  );
}
