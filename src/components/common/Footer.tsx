import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';
import { Monogram } from './Logo';
import { mainNav, legalNav } from '../../data/navigation';
import { services } from '../../data/services';
import { site, contact, placeholders } from '../../config/site';
import { InstagramIcon, WhatsAppIcon } from './SocialIcons';
import { Button } from './Button';

export function Footer() {
  const year = new Date().getFullYear();
  const wa = contact.whatsappHref();
  const socials = [
    site.social.instagram && { label: 'Instagram', href: site.social.instagram, icon: <InstagramIcon /> },
  ].filter(Boolean) as { label: string; href: string; icon: React.ReactNode }[];

  return (
    <footer className="relative border-t border-line bg-charcoal" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>

      {/* Enquiry band */}
      <div className="border-b border-line">
        <div className="container-x flex flex-col items-start justify-between gap-6 py-12 md:flex-row md:items-center">
          <p className="font-display text-3xl leading-tight text-ivory md:text-4xl">
            Planning an event in Patna? <span className="text-gold-gradient">Let’s secure it.</span>
          </p>
          <Button to="/contact">Book Security Services</Button>
        </div>
      </div>

      <div className="container-x grid gap-14 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.1fr] lg:gap-10">
        <div>
          <Link to="/" className="inline-flex flex-col items-start gap-4" aria-label="Royal Empire Bouncer — home">
            <Monogram size={84} />
            <span className="whitespace-nowrap font-display text-[1.2rem] font-semibold tracking-[0.06em] text-ivory sm:text-[1.4rem] lg:text-[1.1rem] xl:text-[1.35rem]">
              ROYAL EMPIRE BOUNCER
              <span className="mt-1 block font-sans text-[0.62rem] font-semibold tracking-[0.42em] text-gold">PATNA</span>
            </span>
          </Link>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted">
            Professional bouncer, personal security, bodyguard and event security services based in Patna, Bihar — planned with discipline, delivered with discretion.
          </p>
          {socials.length > 0 && (
            <ul className="mt-7 flex gap-3" aria-label="Social media">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (opens in a new tab)`}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-gold transition-colors hover:border-gold hover:bg-gold hover:text-ink"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <FooterCol title="Navigate">
          {mainNav.map((n) => (
            <FooterLink key={n.to} to={n.to}>{n.label}</FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Services">
          {services.map((s) => (
            <FooterLink key={s.slug} to={`/services/${s.slug}`}>{s.title}</FooterLink>
          ))}
        </FooterCol>

        <div>
          <h3 className="mb-6 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">Contact</h3>
          <ul className="space-y-4 text-[15px] text-muted">
            <li className="flex gap-3">
              <MapPin size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
              {site.map ? <a href={site.map.url} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">{site.locationLabel}</a> : <span>{site.locationLabel}</span>}
            </li>
            <li className="flex gap-3">
              <Phone size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
              {contact.phoneHref ? <a href={contact.phoneHref} className="hover:text-ivory">{contact.phoneDisplay}</a> : <span>{placeholders.phone}</span>}
            </li>
            <li className="flex gap-3">
              <span className="mt-0.5 shrink-0 text-gold"><WhatsAppIcon size={18} /></span>
              {wa ? <a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">{contact.whatsappDisplay}</a> : <span>{placeholders.whatsapp}</span>}
            </li>
            <li className="flex gap-3">
              <Mail size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
              {contact.emailHref ? <a href={contact.emailHref} className="break-all hover:text-ivory">{contact.emailDisplay}</a> : <span>{placeholders.email}</span>}
            </li>
            <li className="flex gap-3">
              <Clock size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
              <span>{site.hours ?? placeholders.hours}</span>
            </li>
          </ul>
          <Link to="/contact#enquiry" className="link-arrow mt-7">
            Send an Enquiry <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-4 pb-24 pt-7 text-[13px] text-muted md:flex-row md:items-center md:justify-between md:pb-7 md:pr-28">
          <p>© {year} {site.name}. All rights reserved. · Patna, Bihar, India</p>
          <ul className="flex flex-wrap gap-6">
            {legalNav.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-champagne">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-6 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">{title}</h3>
      <ul className="space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <Link to={to} className="text-[15px] text-muted transition-colors hover:text-ivory">
        {children}
      </Link>
    </li>
  );
}
