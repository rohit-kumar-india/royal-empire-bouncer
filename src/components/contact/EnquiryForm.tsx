import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'motion/react';
import { CircleCheck, CircleAlert, LoaderCircle, Send, Copy, Check, Info } from 'lucide-react';
import { enquirySchema, minEventDate, type EnquiryValues } from '../../utils/validation';
import { submitEnquiry, enquiryToText, type SubmitResult } from '../../utils/submitEnquiry';
import { services } from '../../data/services';
import { contact } from '../../config/site';
import { Button } from '../common/Button';
import { WhatsAppIcon } from '../common/SocialIcons';

type Status = 'idle' | SubmitResult['status'];

export function EnquiryForm() {
  const [params] = useSearchParams();
  const preset = services.some((s) => s.slug === params.get('service')) ? (params.get('service') as string) : '';
  const startedAt = useRef(Date.now());
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [lastValues, setLastValues] = useState<EnquiryValues | null>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    mode: 'onTouched',
    defaultValues: { fullName: '', mobile: '', email: '', service: preset as EnquiryValues['service'], eventDate: '', location: '', personnel: '', message: '', website: '' },
  });

  // keep dropdown in sync when arriving from a service page link
  useEffect(() => {
    if (preset) setValue('service', preset as EnquiryValues['service']);
  }, [preset, setValue]);

  useEffect(() => {
    if (status !== 'idle') statusRef.current?.focus();
  }, [status]);

  const onSubmit = async (values: EnquiryValues) => {
    setStatus('idle');
    const result = await submitEnquiry(values, startedAt.current);
    setLastValues(values);
    if (result.status === 'error') setErrorMsg(result.message);
    if (result.status === 'sent') reset();
    setStatus(result.status);
  };

  const err = (name: keyof EnquiryValues) =>
    errors[name] ? (
      <p id={`${name}-error`} role="alert" className="mt-2 flex items-center gap-1.5 text-[13px] text-danger">
        <CircleAlert size={14} strokeWidth={1.75} aria-hidden="true" /> {errors[name]?.message as string}
      </p>
    ) : null;
  const a11y = (name: keyof EnquiryValues) => ({
    'aria-invalid': errors[name] ? ('true' as const) : ('false' as const),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });

  return (
    <div className="card relative overflow-hidden p-6 sm:p-10 lg:p-12">
      <div className="absolute -right-32 -top-32 h-72 w-72 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
      <p className="eyebrow">Enquiry Form</p>
      <h2 className="mt-4 font-display text-4xl leading-tight text-ivory md:text-5xl">Request security</h2>
      <p className="mt-3 text-[15px] text-muted">
        Fields marked <span className="text-gold">*</span> are required. We use your details only to respond to this enquiry.
      </p>

      <AnimatePresence mode="wait">
        {status !== 'idle' && (
          <motion.div
            key={status}
            ref={statusRef}
            tabIndex={-1}
            role="status"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-8 outline-none"
          >
            {status === 'sent' && (
              <Banner tone="success" icon={<CircleCheck size={20} strokeWidth={1.75} />} title="Thank you — your enquiry has been sent.">
                Our team will contact you on the mobile number you provided to discuss your requirement.
              </Banner>
            )}
            {status === 'error' && (
              <Banner tone="error" icon={<CircleAlert size={20} strokeWidth={1.75} />} title="Your enquiry could not be sent.">
                {errorMsg} Please try again, or reach us directly using the contact options on this page.
              </Banner>
            )}
            {status === 'not-configured' && lastValues && <NotConfigured values={lastValues} />}
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-10 grid gap-6 sm:grid-cols-2" aria-label="Security enquiry form">
        <div>
          <label htmlFor="fullName" className="field-label">Full Name <Req /></label>
          <input id="fullName" type="text" autoComplete="name" className="field" placeholder="Your full name" {...register('fullName')} {...a11y('fullName')} />
          {err('fullName')}
        </div>
        <div>
          <label htmlFor="mobile" className="field-label">Mobile Number <Req /></label>
          <input id="mobile" type="tel" inputMode="tel" autoComplete="tel" className="field" placeholder="10-digit mobile number" {...register('mobile')} {...a11y('mobile')} />
          {err('mobile')}
        </div>
        <div>
          <label htmlFor="email" className="field-label">Email Address <Opt /></label>
          <input id="email" type="email" autoComplete="email" className="field" placeholder="you@example.com" {...register('email')} {...a11y('email')} />
          {err('email')}
        </div>
        <div>
          <label htmlFor="service" className="field-label">Service Required <Req /></label>
          <select id="service" className="field" {...register('service')} {...a11y('service')}>
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>{s.title}</option>
            ))}
          </select>
          {err('service')}
        </div>
        <div>
          <label htmlFor="eventDate" className="field-label">Event / Requirement Date <Req /></label>
          <input id="eventDate" type="date" min={minEventDate()} className="field" {...register('eventDate')} {...a11y('eventDate')} />
          {err('eventDate')}
        </div>
        <div>
          <label htmlFor="location" className="field-label">Event Location <Req /></label>
          <input id="location" type="text" autoComplete="address-level2" className="field" placeholder="Venue / area, city" {...register('location')} {...a11y('location')} />
          {err('location')}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="personnel" className="field-label">Number of Security Personnel Required <Opt /></label>
          <input id="personnel" type="text" inputMode="numeric" className="field sm:max-w-xs" placeholder="e.g. 6 — or leave blank for our advice" {...register('personnel')} {...a11y('personnel')} />
          {err('personnel')}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="field-label">Additional Requirements <Opt /></label>
          <textarea id="message" rows={5} className="field resize-y" placeholder="Type of event, expected guests, timings, male/female personnel, any special concerns…" {...register('message')} {...a11y('message')} />
          {err('message')}
        </div>

        {/* Honeypot — hidden from people, visible to bots */}
        <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
        </div>

        <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] leading-relaxed text-muted sm:max-w-sm">
            By submitting, you agree to be contacted about your enquiry as described in our{' '}
            <Link to="/privacy-policy" className="text-gold underline underline-offset-2">Privacy Policy</Link>.
          </p>
          <Button type="submit" disabled={isSubmitting} icon={isSubmitting ? null : Send} className="w-full sm:w-auto">
            {isSubmitting ? (
              <span className="inline-flex items-center gap-2"><LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> Submitting…</span>
            ) : (
              'Submit Enquiry'
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}

const Req = () => <span className="text-gold" aria-hidden="true">*</span>;
const Opt = () => <span className="ml-1 normal-case tracking-normal text-muted">(optional)</span>;

function Banner({ tone, icon, title, children }: { tone: 'success' | 'error' | 'info'; icon: React.ReactNode; title: string; children: React.ReactNode }) {
  const styles = {
    success: 'border-success/60 bg-success/10 text-[#9cc7ad]',
    error: 'border-danger/60 bg-danger/10 text-danger',
    info: 'border-gold/50 bg-gold/[0.07] text-champagne',
  }[tone];
  return (
    <div className={`flex gap-4 rounded-lg border p-5 ${styles}`}>
      <span className="mt-0.5 shrink-0">{icon}</span>
      <div>
        <p className="font-semibold text-ivory">{title}</p>
        <div className="mt-1 text-[14px] leading-relaxed text-ivory/75">{children}</div>
      </div>
    </div>
  );
}

/** Honest state when no backend is connected: nothing was sent; offer alternatives that will actually reach the business. */
function NotConfigured({ values }: { values: EnquiryValues }) {
  const [copied, setCopied] = useState(false);
  const text = enquiryToText(values);
  const wa = contact.whatsappHref(text);
  const mail = contact.emailHref ? `${contact.emailHref}?subject=${encodeURIComponent('Security enquiry')}&body=${encodeURIComponent(text)}` : null;
  return (
    <Banner tone="info" icon={<Info size={20} strokeWidth={1.75} />} title="Your enquiry has not been sent yet.">
      <p>Online form submission is not connected on this website yet. Your details are still on this page — please send them to us directly:</p>
      <div className="mt-4 flex flex-wrap gap-3">
        {wa && (
          <Button href={wa} size="sm" icon={null}>
            <span className="inline-flex items-center gap-2"><WhatsAppIcon size={16} /> Send via WhatsApp</span>
          </Button>
        )}
        {mail && <Button href={mail} size="sm" variant="secondary">Send via Email</Button>}
        {contact.phoneHref && <Button href={contact.phoneHref} size="sm" variant="secondary">Call Us</Button>}
        <button
          type="button"
          onClick={() => navigator.clipboard?.writeText(text).then(() => setCopied(true))}
          className="btn btn-secondary btn-sm"
        >
          <span>{copied ? 'Copied' : 'Copy Enquiry Details'}</span>
          {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        </button>
      </div>
    </Banner>
  );
}
