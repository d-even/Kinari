import { Facebook, Instagram, Mail, Phone } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_EMAIL, FACEBOOK_URL, INSTAGRAM_URL, WA_DISPLAY } from '../config';
import { getWhatsAppLink } from '../utils/whatsapp';
import { WhatsAppIcon } from './Icons';

const COLUMNS = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Collection', to: '/collection' },
      { label: 'About', to: '/about' },
    ],
  },
  {
    title: 'Customer Care',
    links: [
      { label: 'FAQs', to: '/contact#faqs' },
      { label: 'Shipping & Delivery', to: '/contact#shipping' },
      { label: 'Size & Care Guide', to: '/contact#size-guide' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms', to: '/terms' },
      { label: 'Contact', to: '/contact' },
    ],
  },
];

const linkCls = 'inline-flex min-h-[32px] items-center text-ink-muted transition-colors hover:text-maroon';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  const subscribe = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      return;
    }
    // No backend: hook this up to your newsletter tool (Mailchimp, Brevo, etc.)
    setStatus('done');
    setEmail('');
  };

  return (
    <footer
      className="relative bg-cream-soft bg-no-repeat pb-40 pt-16 sm:pb-52 md:pb-64 lg:pb-72"
      style={{ backgroundImage: 'url(/kinari-skyline.svg)', backgroundPosition: 'bottom center', backgroundSize: '100% auto' }}
    >
      <div className="container-site">
        {/* Top row */}
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <Link to="/" aria-label="Kinari Ethnic Wear, home" className="inline-block">
              <img src="/logo.png" alt="Kinari Ethnic Wear" loading="lazy" className="h-14 w-auto" />
            </Link>
            <p className="mt-4 max-w-md text-ink-muted">
              <span className="block">Everyday ethnic, made to feel special.</span>
              <span className="block">Pure cotton kurtis, sets and co-ords, ordered on WhatsApp.</span>
            </p>
          </div>
          <div className="lg:justify-self-end lg:text-left">
            <h2 className="font-serif text-xl text-maroon">Newsletter</h2>
            <form onSubmit={subscribe} noValidate className="mt-3 flex w-full max-w-md flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Your email address"
                className="field sm:flex-1"
                aria-invalid={status === 'error'}
                aria-describedby="newsletter-help"
              />
              <button type="submit" className="btn-primary shrink-0">
                Subscribe
              </button>
            </form>
            <p id="newsletter-help" className="mt-2 text-sm text-ink-muted" role="status">
              {status === 'done'
                ? 'Thank you! You are on the list for new drops.'
                : status === 'error'
                  ? 'Please enter a valid email address.'
                  : 'New drops and restocks, once or twice a month. No spam.'}
            </p>
          </div>
        </div>

        <hr className="my-10 border-gold/60" />

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-serif text-lg text-maroon">{col.title}</h3>
              <ul className="mt-3 space-y-1.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className={linkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 md:col-span-1">
            <h3 className="font-serif text-lg text-maroon">Connect With Us</h3>
            <ul className="mt-3 space-y-1.5">
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className={`${linkCls} gap-2 break-all`}>
                  <Mail className="h-4 w-4 shrink-0 text-gold-text" aria-hidden="true" />
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a href={getWhatsAppLink('Hi Kinari!')} target="_blank" rel="noopener noreferrer" className={`${linkCls} gap-2`}>
                  <Phone className="h-4 w-4 shrink-0 text-gold-text" aria-hidden="true" />
                  {WA_DISPLAY}
                </a>
              </li>
            </ul>
            <div className="mt-4 flex gap-3">
              <SocialButton href={INSTAGRAM_URL} label="Kinari on Instagram">
                <Instagram className="h-5 w-5" />
              </SocialButton>
              <SocialButton href={getWhatsAppLink('Hi Kinari!')} label="Chat with Kinari on WhatsApp">
                <WhatsAppIcon className="h-5 w-5" />
              </SocialButton>
              <SocialButton href={FACEBOOK_URL} label="Kinari on Facebook">
                <Facebook className="h-5 w-5" />
              </SocialButton>
            </div>
          </div>
        </div>

        <hr className="my-10 border-gold/60" />
        <p className="text-center text-sm text-ink-muted">© 2026 Kinari Ethnic Wear. All rights reserved.</p>
      </div>
    </footer>
  );
}

function SocialButton({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens in a new tab)`}
      className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/70 bg-white text-maroon shadow-sm transition hover:-translate-y-0.5 hover:bg-maroon hover:text-white"
    >
      {children}
    </a>
  );
}
