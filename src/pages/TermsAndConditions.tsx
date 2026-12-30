import { Link } from 'react-router-dom';
import { LegalLayout } from '../components/common/LegalLayout';
import { contact, site } from '../config/site';

export default function TermsAndConditions() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      path="/terms-and-conditions"
      description="Terms and conditions for enquiries, bookings and security services provided by Royal Empire Bouncer, Patna."
      updated="30 December 2026"
    >
      <p>
        These Terms & Conditions apply to enquiries made through this website and to security services arranged by {site.name}
        (“we”, “us”, “our”), Patna, Bihar. By submitting an enquiry or confirming a booking, you agree to these terms. Specific
        bookings may be governed by a separate written agreement or quotation, which will take precedence where it differs.
      </p>

      <h2>1. Enquiries and bookings</h2>
      <ul>
        <li>Submitting an enquiry does not create a booking or guarantee availability.</li>
        <li>A booking is confirmed only when we confirm it in writing (including by WhatsApp or email) and the agreed advance payment is received.</li>
        <li>You must provide accurate information about the event, venue, timings, expected attendance, and any known risks.</li>
      </ul>

      <h2>2. Service availability</h2>
      <p>
        Services are subject to the availability of suitable personnel on the requested date. Our primary service area is Patna;
        requirements elsewhere in Bihar are subject to availability, logistics, and any additional charges.
      </p>

      <h2>3. Pricing and quotations</h2>
      <ul>
        <li>Quotations depend on the number of personnel, duration, location, type of service, and special requirements.</li>
        <li>Quotations are valid for 7 days unless stated otherwise.</li>
        <li>Additional hours, personnel, travel, or changes in scope will be charged extra at the agreed rates.</li>
        <li>An advance may be required to confirm a booking. The balance is payable on or before the day of service by cash, UPI or bank transfer.</li>
      </ul>

      <h2>4. Service arrangements</h2>
      <p>
        We will deploy personnel as agreed and brief them on the requirement. Deployment details — such as personnel placement —
        may be adjusted on the day where reasonably necessary for safety or operational reasons, in consultation with the client
        where practical.
      </p>

      <h2>5. Client responsibilities</h2>
      <ul>
        <li>Obtain any permissions required for the event (venue, police, local authority or other) unless otherwise agreed in writing.</li>
        <li>Provide a point of contact on the day and share relevant guest lists, passes, or access rules in advance.</li>
        <li>Ensure the safety, dignity, and reasonable welfare of deployed personnel (including access to water and rest where needed).</li>
        <li>Not request personnel to act unlawfully, use excessive force, or perform duties outside the agreed scope.</li>
      </ul>

      <h2>6. Cancellation and rescheduling</h2>
      <p>
        Please inform us of any cancellation as early as possible. For cancellations made at least 48 hours before the scheduled
        service, the advance may be refunded after deducting any costs already incurred. Advances for cancellations made within 48
        hours of the service are generally not refundable. Rescheduling requests are subject to personnel availability on the new date.
      </p>

      <h2>7. Applicable laws and regulatory requirements</h2>
      <p>
        All services are provided in accordance with applicable Indian laws and the laws of the State of Bihar. Armed security
        (gunman) services are provided only where personnel hold valid licences and the arrangement is permissible under the Arms
        Act, 1959, the Arms Rules, the Private Security Agencies (Regulation) Act, 2005, and applicable state rules. We may decline
        any request that we believe is unlawful or unsafe.
      </p>

      <h2>8. Limitation of liability</h2>
      <p>
        Our personnel act with reasonable care and professionalism. However, security services reduce risk but cannot eliminate it,
        and we do not guarantee that no incident, loss, or injury will occur. To the extent permitted by law, our liability for any
        claim relating to a booking is limited to the fees paid for that booking. We are not liable for
        losses caused by events outside our reasonable control, or by inaccurate information provided to us.
      </p>

      <h2>9. Governing law</h2>
      <p>These terms are governed by the laws of India. Courts at Patna, Bihar shall have jurisdiction.</p>

      <h2>10. Contact</h2>
      <p>
        Questions about these terms: {contact.emailDisplay} / {contact.phoneDisplay}, or via our <Link to="/contact">contact page</Link>.
      </p>
    </LegalLayout>
  );
}
