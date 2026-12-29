import { Link } from 'react-router-dom';
import { LegalLayout } from '../components/common/LegalLayout';
import { contact, site } from '../config/site';

export default function PrivacyPolicy() {
  return (
    <LegalLayout
      title="Privacy Policy"
      path="/privacy-policy"
      description="How Royal Empire Bouncer collects, uses and protects information submitted through its website and enquiry form."
      updated="[DATE OF PUBLICATION]"
    >
      <p>
        This Privacy Policy explains how {site.name} (“we”, “us”, “our”), based in Patna, Bihar, India, collects, uses and protects
        personal information that you share with us through this website, including our enquiry form, WhatsApp, phone and email.
      </p>

      <h2>1. Information we collect</h2>
      <p>When you submit an enquiry, we may collect:</p>
      <ul>
        <li>Your full name and mobile number.</li>
        <li>Your email address, if you choose to provide it.</li>
        <li>Details of your requirement — service required, event or requirement date, event location, number of personnel, and any additional information you share.</li>
        <li>Basic technical information automatically sent by your browser (such as the page you submitted from).</li>
      </ul>
      <p>Please do not share sensitive personal information (such as identity documents or financial details) through the enquiry form.</p>

      <h2>2. How we use your information</h2>
      <ul>
        <li>To respond to your enquiry and discuss your security requirement.</li>
        <li>To prepare quotations and plan security arrangements you request.</li>
        <li>To contact you about the enquiry or booking by phone, WhatsApp, SMS or email.</li>
        <li>To maintain basic records of enquiries and bookings for our business operations.</li>
      </ul>
      <p>We do not sell your personal information. We do not use it for unrelated marketing without your consent.</p>

      <h2>3. Sharing of information</h2>
      <p>Your information may be shared only where necessary:</p>
      <ul>
        <li>With our personnel and coordinators assigned to your requirement.</li>
        <li>With service providers that help us operate this website or receive form submissions — [NAME OF FORM / HOSTING PROVIDER].</li>
        <li>Where required by law, regulation, or a lawful request from a government authority.</li>
      </ul>

      <h2>4. Data protection and retention</h2>
      <p>
        We take reasonable steps to protect the information you share from unauthorised access, loss or misuse. However, no method
        of transmission over the internet is completely secure. We retain enquiry information only for as long as reasonably
        necessary for the purposes described above — [RETENTION PERIOD, e.g. 12 months] — unless a longer period is required by law.
      </p>

      <h2>5. Cookies and analytics</h2>
      <p>
        This website does not currently use advertising cookies or third-party analytics. [If analytics such as Google Analytics are
        added, describe them here, including what is collected and how visitors can opt out.] Our contact page embeds a Google Maps view of
        our location; Google may receive standard technical information from your browser and set its own cookies when the map loads.
      </p>

      <h2>6. Your choices and privacy requests</h2>
      <p>
        You may ask us to access, correct or delete the personal information you have shared with us, or withdraw consent to be
        contacted. To make a request, contact us at {contact.emailDisplay} or {contact.phoneDisplay}. We will respond within a
        reasonable time, in line with applicable Indian law, including the Digital Personal Data Protection Act, 2023 where applicable.
      </p>

      <h2>7. Third-party links</h2>
      <p>
        Our website may link to third-party services such as WhatsApp, Instagram and Google Maps. Their own privacy policies apply
        when you use them.
      </p>

      <h2>8. Changes to this policy</h2>
      <p>We may update this policy from time to time. The “Last updated” date above shows when it was last revised.</p>

      <h2>9. Contact</h2>
      <p>
        {site.name}, {site.locationLabel}. Email: {contact.emailDisplay}. Phone: {contact.phoneDisplay}. You can also reach us via our{' '}
        <Link to="/contact">contact page</Link>.
      </p>
    </LegalLayout>
  );
}
