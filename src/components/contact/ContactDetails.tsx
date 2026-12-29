import type { ReactNode } from 'react';
import { MapPin, Phone, Mail, Clock, Building2, ArrowUpRight } from 'lucide-react';
import { site, contact, placeholders } from '../../config/site';
import { WhatsAppIcon } from '../common/SocialIcons';
import { Stagger, StaggerItem } from '../common/Reveal';

/** Contact information list (left column of the contact page). */
export function ContactDetails() {
  const wa = contact.whatsappHref();
  const rows: { icon: ReactNode; label: string; value: string; href?: string | null; pending?: boolean }[] = [
    { icon: <Building2 size={18} strokeWidth={1.5} />, label: 'Business Name', value: site.name },
    { icon: <MapPin size={18} strokeWidth={1.5} />, label: 'Location', value: site.streetAddress ? `${site.streetAddress}, Patna, Bihar` : 'Patna, Bihar, India' },
    { icon: <Phone size={18} strokeWidth={1.5} />, label: 'Phone', value: contact.phoneDisplay, href: contact.phoneHref, pending: !contact.phoneHref },
    { icon: <WhatsAppIcon size={18} />, label: 'WhatsApp', value: contact.whatsappDisplay, href: wa, pending: !wa },
    { icon: <Mail size={18} strokeWidth={1.5} />, label: 'Email', value: contact.emailDisplay, href: contact.emailHref, pending: !contact.emailHref },
    { icon: <Clock size={18} strokeWidth={1.5} />, label: 'Hours', value: site.hours ?? placeholders.hours, pending: !site.hours },
  ];
  return (
    <Stagger as="ul" className="divide-y divide-line border-y border-line">
      {rows.map((r) => (
        <StaggerItem as="li" key={r.label} className="flex items-start gap-5 py-5">
          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-gold" aria-hidden="true">{r.icon}</span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">{r.label}</p>
            {r.href ? (
              <a href={r.href} {...(r.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="mt-1 block break-words font-display text-2xl text-ivory transition-colors hover:text-champagne">
                {r.value}
              </a>
            ) : (
              <p className={`mt-1 break-words font-display text-2xl ${r.pending ? 'text-ivory/50' : 'text-ivory'}`}>{r.value}</p>
            )}
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/** Call / WhatsApp / Email action cards. Unconfigured channels render as clearly-labelled, non-clickable placeholders. */
export function ContactAlternatives() {
  const wa = contact.whatsappHref();
  const items = [
    { icon: <Phone size={24} strokeWidth={1.3} />, title: 'Call Now', text: 'Speak with our team about your requirement.', href: contact.phoneHref, value: contact.phoneDisplay },
    { icon: <WhatsAppIcon size={24} />, title: 'WhatsApp Enquiry', text: 'Message us with your date, location and event details.', href: wa, value: contact.whatsappDisplay },
    { icon: <Mail size={24} strokeWidth={1.3} />, title: 'Email Us', text: 'Send detailed requirements or event documents.', href: contact.emailHref, value: contact.emailDisplay },
  ];
  return (
    <Stagger as="ul" className="grid gap-5 md:grid-cols-3">
      {items.map((i) => {
        const body = (
          <>
            <span className="text-gold" aria-hidden="true">{i.icon}</span>
            <h3 className="mt-7 font-display text-3xl text-ivory">{i.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{i.text}</p>
            <p className={`mt-6 flex items-center justify-between gap-3 border-t border-line pt-5 text-[13px] font-semibold uppercase tracking-[0.14em] ${i.href ? 'text-champagne' : 'text-muted/70'}`}>
              <span className="truncate">{i.href ? i.value : `${i.value} — to be added`}</span>
              {i.href && <ArrowUpRight size={16} className="shrink-0 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />}
            </p>
          </>
        );
        return (
          <StaggerItem as="li" key={i.title}>
            {i.href ? (
              <a href={i.href} {...(i.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="card group block h-full p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold/60">
                {body}
              </a>
            ) : (
              <div className="card h-full p-8 opacity-80" aria-label={`${i.title} — contact detail not yet available`}>{body}</div>
            )}
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
