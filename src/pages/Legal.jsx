import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import { CONTACT_EMAIL } from '../config';
import usePageMeta from '../hooks/usePageMeta';

const CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    heading: (
      <>
        Privacy <em>Policy</em>
      </>
    ),
    body: [
      'We collect only what we need to complete your order: your name, phone number, delivery address and the details you share with us on WhatsApp.',
      'Your wishlist is saved only in your own browser. We do not use it to track you, and you can clear it at any time.',
      'We never sell your details. We share your address only with our delivery partner so your parcel can reach you.',
      '[Replace this page with your full privacy policy before launch.]',
    ],
  },
  terms: {
    title: 'Terms',
    heading: (
      <>
        Terms of <em>Use</em>
      </>
    ),
    body: [
      'Orders are confirmed on WhatsApp once availability, size and the total including delivery have been agreed and payment is received.',
      'Hand-painted and printed pieces can vary slightly from the photos. That is part of their charm, and no two are exactly alike.',
      '[Add your exchange, cancellation and delivery terms here before launch.]',
    ],
  },
};

export default function Legal({ page }) {
  const c = CONTENT[page];
  usePageMeta(c.title, `${c.title} for Kinari Ethnic Wear, pure cotton ethnic wear ordered on WhatsApp.`);
  return (
    <section className="section pt-12 md:pt-16">
      <div className="container-site max-w-3xl">
        <SectionHeading as="h1" eyebrow="Kinari" title={c.heading} />
        <div className="mt-8 space-y-4 text-ink-muted md:text-lg">
          {c.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>
            Questions? Write to us at{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-maroon underline underline-offset-4">
              {CONTACT_EMAIL}
            </a>{' '}
            or <Link to="/contact" className="text-maroon underline underline-offset-4">contact us</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
