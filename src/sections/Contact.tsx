import { useEffect, useState, type FormEvent } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2, MessageCircle, AlertCircle } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { supabase } from '@/lib/supabase';
import { CONTACT, INTEREST_OPTIONS, type InterestOption } from '@/data/contact';

interface FormState {
  name: string;
  company: string;
  phone: string;
  email: string;
  interest: string;
  message: string;
}

const EMPTY: FormState = { name: '', company: '', phone: '', email: '', interest: '', message: '' };

type Errors = Partial<Record<keyof FormState, string>>;

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (!form.name.trim()) errors.name = 'Please enter your name.';
  if (!form.phone.trim()) errors.phone = 'Please enter your phone number.';
  else if (!/^[+\d][\d\s-]{7,15}$/.test(form.phone.trim())) errors.phone = 'Please enter a valid phone number.';
  if (!form.email.trim()) errors.email = 'Please enter your email.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Please enter a valid email address.';
  if (!form.interest) errors.interest = 'Please select an area of interest.';
  return errors;
}

interface ContactProps {
  preselectedInterest?: string;
  preselectKey?: number;
}

export default function Contact({ preselectedInterest, preselectKey }: ContactProps) {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Apply interest pre-selected from the Products section "Enquire" buttons.
  useEffect(() => {
    if (preselectedInterest && INTEREST_OPTIONS.includes(preselectedInterest as InterestOption)) {
      setStatus('idle');
      setErrorMessage('');
      setForm((f) => ({ ...f, interest: preselectedInterest }));
      setErrors((er) => ({ ...er, interest: undefined }));
    }
  }, [preselectedInterest, preselectKey]);

  const set = (key: keyof FormState) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (!supabase) {
      setStatus('error');
      setErrorMessage(
        'Enquiry storage is not configured in this preview. Please reach us directly on WhatsApp, phone, or email.'
      );
      return;
    }

    setStatus('submitting');
    setErrorMessage('');
    const { error } = await supabase.from('contact_leads').insert({
      name: form.name.trim(),
      company: form.company.trim() || null,
      phone: form.phone.trim(),
      email: form.email.trim(),
      interest: form.interest,
      message: form.message.trim() || null,
    });

    if (error) {
      setStatus('error');
      setErrorMessage('Something went wrong while sending your enquiry. Please try again or call us.');
      return;
    }
    setStatus('success');
    setForm(EMPTY);
  };

  const fieldCls = (hasError: boolean) =>
    `w-full rounded-2xl border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/35 focus:outline-none focus:ring-2 transition-colors dark:bg-forest-800 dark:text-gray-100 dark:placeholder:text-gray-500 ${
      hasError
        ? 'border-red-400 focus:ring-red-300'
        : 'border-charcoal/15 focus:border-leaf focus:ring-leaf/40 dark:border-white/15'
    }`;

  return (
    <section id="contact" className="section-pad bg-gradient-to-b from-white to-offwhite dark:from-forest-800/40 dark:to-forest-900">
      <div className="container-x">
        <SectionHeading
          eyebrow="Contact"
          title="Let&rsquo;s talk about your waste — and what it could become"
          subtitle="Tell us a little about your requirements and our team will get back to you."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          {/* Form */}
          <div className="reveal card p-8 lg:col-span-3">
            {status === 'success' ? (
              <div className="flex h-full flex-col items-center justify-center gap-4 py-16 text-center">
                <CheckCircle2 size={56} className="text-leaf-dark" aria-hidden="true" />
                <h3 className="heading-3">Thank you — your enquiry is on its way.</h3>
                <p className="max-w-sm text-sm text-charcoal/65 dark:text-gray-300">
                  Our team will reach out within 1–2 working days. For anything urgent, call us directly.
                </p>
                <button onClick={() => setStatus('idle')} className="btn-outline mt-2">
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-charcoal/60 dark:text-gray-300">
                    Name *
                  </label>
                  <input id="name" type="text" autoComplete="name" value={form.name} onChange={set('name')} className={fieldCls(!!errors.name)} placeholder="Your full name" aria-invalid={!!errors.name} />
                  {errors.name && <p role="alert" className="mt-1.5 text-xs text-red-500">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="company" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-charcoal/60 dark:text-gray-300">
                    Company
                  </label>
                  <input id="company" type="text" autoComplete="organization" value={form.company} onChange={set('company')} className={fieldCls(false)} placeholder="Company / organisation" />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-charcoal/60 dark:text-gray-300">
                    Phone *
                  </label>
                  <input id="phone" type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} className={fieldCls(!!errors.phone)} placeholder="+91 ..." aria-invalid={!!errors.phone} />
                  {errors.phone && <p role="alert" className="mt-1.5 text-xs text-red-500">{errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-charcoal/60 dark:text-gray-300">
                    Email *
                  </label>
                  <input id="email" type="email" autoComplete="email" value={form.email} onChange={set('email')} className={fieldCls(!!errors.email)} placeholder="you@example.com" aria-invalid={!!errors.email} />
                  {errors.email && <p role="alert" className="mt-1.5 text-xs text-red-500">{errors.email}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="interest" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-charcoal/60 dark:text-gray-300">
                    I&rsquo;m interested in *
                  </label>
                  <select id="interest" value={form.interest} onChange={set('interest')} className={fieldCls(!!errors.interest)} aria-invalid={!!errors.interest}>
                    <option value="">Select an option…</option>
                    {INTEREST_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.interest && <p role="alert" className="mt-1.5 text-xs text-red-500">{errors.interest}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-charcoal/60 dark:text-gray-300">
                    Message
                  </label>
                  <textarea id="message" rows={4} value={form.message} onChange={set('message')} className={fieldCls(false)} placeholder="Tell us about your waste volumes, location or requirements…" />
                </div>

                {status === 'error' && (
                  <p role="alert" className="flex items-center gap-2 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600 sm:col-span-2 dark:bg-red-500/10 dark:text-red-300">
                    <AlertCircle size={16} className="shrink-0" aria-hidden="true" />{' '}
                    {errorMessage || 'Something went wrong while sending your enquiry. Please try again or call us.'}
                  </p>
                )}

                <div className="sm:col-span-2">
                  <button type="submit" disabled={status === 'submitting'} className="btn-primary w-full !py-3.5 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:!px-10">
                    <Send size={16} aria-hidden="true" /> {status === 'submitting' ? 'Sending…' : 'Submit Enquiry'}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col gap-5 lg:col-span-2">
            <div className="reveal card p-7">
              <ul className="flex flex-col gap-5">
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-leaf/[0.12] text-forest-600 dark:bg-leaf/15 dark:text-leaf">
                    <Phone size={19} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-charcoal/50 dark:text-gray-400">Phone</h3>
                    {CONTACT.phones.map((phone) => (
                      <a key={phone} href={`tel:${phone.replace(/\s/g, '')}`} className="mt-1 block text-sm font-semibold text-charcoal hover:text-forest-600 dark:text-gray-100 dark:hover:text-leaf">
                        {phone}
                      </a>
                    ))}
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-leaf/[0.12] text-forest-600 dark:bg-leaf/15 dark:text-leaf">
                    <Mail size={19} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-charcoal/50 dark:text-gray-400">Email</h3>
                    <a href={`mailto:${CONTACT.email}`} className="mt-1 block break-all text-sm font-semibold text-charcoal hover:text-forest-600 dark:text-gray-100 dark:hover:text-leaf">
                      {CONTACT.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-leaf/[0.12] text-forest-600 dark:bg-leaf/15 dark:text-leaf">
                    <MapPin size={19} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-charcoal/50 dark:text-gray-400">Address</h3>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal dark:text-gray-100">{CONTACT.address}</p>
                  </div>
                </li>
              </ul>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href={`https://wa.me/${CONTACT.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn flex-1 bg-[#25D366] text-white hover:brightness-95"
                >
                  <MessageCircle size={17} aria-hidden="true" /> WhatsApp Us
                </a>
                <a href={`tel:${CONTACT.phones[0].replace(/\s/g, '')}`} className="btn-outline flex-1">
                  <Phone size={16} aria-hidden="true" /> Call Now
                </a>
              </div>
            </div>

            {/* Map placeholder — replace src with a real Google Maps embed when ready */}
            <div className="reveal relative flex-1 overflow-hidden rounded-3xl bg-forest-600/[0.08] ring-1 ring-forest-600/10 dark:bg-white/5 dark:ring-white/10" style={{ minHeight: 260 }}>
              <iframe
                title="Ecoflame Biopower location — Jaunpur, Uttar Pradesh"
                src="https://www.google.com/maps?q=Mariahun,%20Jaunpur,%20Uttar%20Pradesh%20222161&output=embed"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
