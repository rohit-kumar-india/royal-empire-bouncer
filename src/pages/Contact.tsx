import { ExternalLink } from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { PageHero } from '../components/common/PageHero';
import { breadcrumbSchema } from '../components/common/Breadcrumb';
import { Reveal } from '../components/common/Reveal';
import { SectionHeading } from '../components/common/SectionHeading';
import { EnquiryForm } from '../components/contact/EnquiryForm';
import { ContactDetails, ContactAlternatives } from '../components/contact/ContactDetails';
import { PendingNote } from '../components/common/PendingNote';
import { images } from '../data/images';
import { site } from '../config/site';
import { localBusinessSchema } from '../utils/seo';
import { PatnaPanel } from '../components/contact/PatnaPanel';

const crumbs = [
  { label: 'Home', to: '/' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Contact() {
  const hasContact = Boolean(site.phone || site.whatsapp || site.email);
  return (
    <>
      <Seo
        title="Contact Royal Empire Bouncer | Book Security Services in Patna"
        description="Request bouncer, bodyguard, VIP or event security in Patna, Bihar. Send an enquiry to Royal Empire Bouncer with your date, location and requirements."
        path="/contact"
        jsonLd={[breadcrumbSchema(crumbs), localBusinessSchema()]}
      />
      <PageHero
        eyebrow="Contact Us"
        title={<>Let’s discuss your <span className="text-gold-gradient">security requirements.</span></>}
        description="Share a few details and our team will get back to you to plan an appropriate arrangement."
        image={images.redCarpetEscort}
        crumbs={crumbs}
      />

      <section id="enquiry" className="section scroll-mt-20 !pt-20" aria-label="Enquiry">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow">Get in Touch</p>
              <h2 className="t-section mt-6 uppercase text-ivory">Royal Empire <span className="text-gold-gradient">Bouncer</span></h2>
              <p className="lead mt-6">
                Tell us the date, location, and type of occasion. The more we know, the better we can recommend the right
                personnel.
              </p>
            </Reveal>
            <div className="mt-10">
              <ContactDetails />
            </div>
            {!hasContact && (
              <PendingNote className="mt-8">
                Phone, WhatsApp and email details will appear here once provided by the business. Until then, please use the enquiry form.
              </PendingNote>
            )}
          </div>
          <Reveal delay={0.1}>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>

      <section id="contact-options" className="section scroll-mt-20 border-t border-line bg-charcoal" aria-labelledby="alt-heading">
        <div className="container-x">
          <SectionHeading eyebrow="Prefer to talk?" title={<span id="alt-heading" className="uppercase">Other ways to reach us</span>} className="mb-14" />
          <ContactAlternatives />
        </div>
      </section>

      {/* Location — Google Business Profile map when configured, otherwise a general Patna graphic */}
      <section className="relative isolate overflow-hidden border-t border-line" aria-labelledby="area-heading">
        <div className="grid lg:grid-cols-2">
          <div className="container-x flex flex-col justify-center py-20 lg:max-w-none lg:pl-[max(var(--gutter),calc((100vw-var(--container))/2+var(--gutter)))] lg:pr-16">
            <Reveal>
              <p className="eyebrow">Find Us</p>
              <h2 id="area-heading" className="t-section mt-6 uppercase text-ivory">Based in <span className="text-gold-gradient">Patna, Bihar.</span></h2>
              <p className="lead mt-6">
                Our team is available 24 hours a day and serves clients across Patna. Requirements in other cities and towns
                across Bihar can be discussed and are subject to availability.
              </p>
              <a
                href={site.map?.url ?? "https://www.google.com/maps/search/?api=1&query=Patna%2C%20Bihar"}
                target="_blank"
                rel="noopener noreferrer"
                className="link-arrow mt-8"
              >
                {site.map ? "Get Directions on Google Maps" : "View Patna on Google Maps"} <ExternalLink size={14} aria-hidden="true" />
              </a>
            </Reveal>
          </div>
          {site.map ? (
            <div className="relative min-h-[360px] border-t border-line lg:min-h-[480px] lg:border-l lg:border-t-0">
              <iframe
                title="Royal Empire Bouncer location on Google Maps"
                src={`https://www.google.com/maps?q=${site.map.lat},${site.map.lng}&z=16&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0 [filter:grayscale(0.85)_invert(0.9)_hue-rotate(180deg)_contrast(0.9)]"
              />
            </div>
          ) : (
            <PatnaPanel />
          )}
        </div>
      </section>
    </>
  );
}
