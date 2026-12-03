import { Instagram, Mail, MapPin, Truck } from 'lucide-react';
import { useState } from 'react';
import FadeUp from '../components/FadeUp';
import { WhatsAppIcon } from '../components/Icons';
import SectionHeading from '../components/SectionHeading';
import { CITY, CONTACT_EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL, WA_DISPLAY } from '../config';
import usePageMeta from '../hooks/usePageMeta';
import { contactMessage, getWhatsAppLink } from '../utils/whatsapp';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Please tell us your name.';
  if (email.trim() && !EMAIL_RE.test(email.trim())) errors.email = 'That email doesn’t look quite right.';
  if (message.trim().length < 5) errors.message = 'Please write a short message (at least 5 characters).';
  return errors;
}

const FAQS = [
  {
    id: 'faqs',
    q: 'How do I place an order?',
    a: 'Tap “Order on WhatsApp” on any piece, or send us your wishlist. Tell us the piece and your size, and we will confirm availability, the total with delivery, and payment details. Once you have paid, we pack and ship your order.',
  },
  {
    id: 'shipping',
    q: 'Do you deliver across India?',
    a: 'Yes, we ship pan India. Delivery charges and timelines depend on your pin code and are confirmed on WhatsApp before you pay. We share your tracking details on WhatsApp as soon as your parcel is on its way.',
  },
  {
    id: 'size-guide',
    q: 'How do I find my size, and how do I care for cotton?',
    a: 'Our pieces come in S, M, L and XL. Share your bust and height on WhatsApp and we will recommend the right size. For care, hand wash or use a gentle cycle in cold water, wash hand-painted pieces inside out, dry in shade, and iron on the reverse.',
  },
  {
    id: 'payments',
    q: 'How can I pay?',
    a: '[Add your payment options, e.g. UPI or bank transfer.] We will share the details on WhatsApp once your order is confirmed.',
  },
  {
    id: 'exchanges',
    q: 'Can I exchange if the size doesn’t fit?',
    a: '[Add your exchange policy here, e.g. size exchanges within 7 days for unworn pieces with tags.]',
  },
];

export default function Contact() {
  usePageMeta(
    'Contact us',
    'Message Kinari on WhatsApp for size help, availability and orders. Pure cotton ethnic wear, shipping pan India.'
  );
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    const msg = contactMessage({ name: form.name.trim(), email: form.email.trim(), message: form.message.trim() });
    window.open(getWhatsAppLink(msg), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const details = [
    { icon: WhatsAppIcon, title: 'WhatsApp', text: `${WA_DISPLAY} · usually replies within a few hours`, href: getWhatsAppLink('Hi Kinari!'), external: true },
    { icon: Instagram, title: 'Instagram', text: `${INSTAGRAM_HANDLE} · new drops every week`, href: INSTAGRAM_URL, external: true },
    { icon: Mail, title: 'Email', text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
    { icon: MapPin, title: `Based in ${CITY}`, text: 'Made with love in India' },
    { icon: Truck, title: 'Shipping pan India', text: 'Charges and timelines confirmed on WhatsApp' },
  ];

  return (
    <>
      <section className="section pt-12 md:pt-16" aria-labelledby="contact-heading">
        <div className="container-site grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              as="h1"
              eyebrow="Say hello"
              title={
                <span id="contact-heading">
                  Let's find your next <em>favourite</em>
                </span>
              }
              intro="Send us a note and it opens straight in WhatsApp, so you get a reply from a real person, fast."
            />

            <FadeUp>
              <form
                onSubmit={onSubmit}
                noValidate
                className="mt-10 space-y-5 rounded-[2rem] border border-gold/60 bg-white/70 p-6 sm:p-8"
              >
                <Field label="Your name" id="contact-name" error={errors.name} required>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={onChange}
                    placeholder="e.g. Priya"
                    className="field"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    required
                  />
                </Field>
                <Field label="Email" hint="(optional)" id="contact-email" error={errors.email}>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={onChange}
                    placeholder="you@example.com"
                    className="field"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  />
                </Field>
                <Field label="Message" id="contact-message" error={errors.message} required>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={onChange}
                    placeholder="Which piece are you looking at? Share your usual size too."
                    className="field resize-y"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    required
                  />
                </Field>
                <button type="submit" className="btn-primary w-full">
                  <WhatsAppIcon /> Send on WhatsApp
                </button>
                <p className="text-center text-sm text-ink-muted" role="status">
                  {sent
                    ? 'WhatsApp has opened in a new tab. Just press send there and we will reply soon.'
                    : 'Opens WhatsApp in a new tab with your message ready to send.'}
                </p>
              </form>
            </FadeUp>
          </div>

          <FadeUp delay={0.1} className="lg:pt-32">
            <ul className="space-y-4">
              {details.map(({ icon: Icon, title, text, href, external }) => {
                const inner = (
                  <>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-maroon text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-medium text-ink">{title}</span>
                      <span className="block break-words text-[15px] text-ink-muted">{text}</span>
                    </span>
                  </>
                );
                const cls = 'flex items-center gap-4 rounded-3xl border border-gold/50 bg-white/70 p-4 sm:p-5';
                return (
                  <li key={title}>
                    {href ? (
                      <a
                        href={href}
                        className={`${cls} lift`}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className={cls}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </FadeUp>
        </div>
      </section>

      <section className="section bg-cream-soft" aria-labelledby="faq-heading">
        <div className="container-site max-w-3xl">
          <SectionHeading
            align="center"
            eyebrow="Questions"
            title={
              <span id="faq-heading">
                Good to <em>know</em>
              </span>
            }
          />
          <div className="mt-10 space-y-3">
            {FAQS.map((f, i) => (
              <details
                key={f.id}
                id={f.id}
                open={i === 0}
                className="group scroll-mt-28 rounded-3xl border border-gold/60 bg-white/70 px-6 open:bg-white"
              >
                <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 py-4 font-serif text-lg text-maroon [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold text-gold-text transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-5 text-ink-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, hint, id, error, required, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-medium text-ink">
        {label}
        {required && (
          <span className="text-maroon" aria-hidden="true">
            {' '}
            *
          </span>
        )}
        {hint && <span className="ml-1 text-sm font-normal text-ink-muted">{hint}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-medium text-maroon">
          {error}
        </p>
      )}
    </div>
  );
}
