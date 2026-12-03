import { BadgeCheck, Brush, Grid3x3, Leaf, MessageCircle, Package, Scissors, Sprout, Truck, Wind } from 'lucide-react';
import { Link } from 'react-router-dom';
import ArchImage from '../components/ArchImage';
import Divider from '../components/Divider';
import FadeUp from '../components/FadeUp';
import SectionHeading from '../components/SectionHeading';
import Timeline from '../components/Timeline';
import usePageMeta from '../hooks/usePageMeta';

const STEPS = [
  {
    title: 'Cotton farming',
    icon: Sprout,
    text: 'It begins in sunny cotton fields, where the bolls are grown and hand-picked once they burst open soft and white.',
  },
  {
    title: 'Ginning & spinning',
    icon: Wind,
    text: 'The seeds and dust are cleaned away, and the fluffy fibres are combed and spun into fine, strong yarn.',
  },
  {
    title: 'Weaving',
    icon: Grid3x3,
    text: 'The yarn is woven into soft, breathable fabric with an easy drape that feels good against the skin all day.',
  },
  {
    title: 'Dyeing & printing',
    icon: Brush,
    text: 'The fabric takes on its colour, then its character: Warli figures, folk motifs and flowers painted by hand.',
  },
  {
    title: 'Cutting & stitching',
    icon: Scissors,
    text: 'Each pattern is cut and tailored in sizes S to XL, with neat seams and the small details that make it ours.',
  },
  {
    title: 'Quality check',
    icon: BadgeCheck,
    text: 'Every piece is checked by hand for finish, fit and loose threads before it is allowed to leave us.',
  },
  {
    title: 'Packing with care',
    icon: Package,
    text: 'Your outfit is folded neatly and packed with care, so it arrives looking just the way it left.',
  },
  {
    title: 'Delivered to you',
    icon: Truck,
    text: 'We ship pan India and share your tracking details on WhatsApp, so you always know where your parcel is.',
  },
];

const VALUES = [
  { icon: Leaf, title: 'Pure cotton', text: 'Soft, breathable and easy to wash, made for long Indian summers.' },
  { icon: Brush, title: 'Art you can wear', text: 'Warli motifs and hand-painted florals instead of mass prints.' },
  { icon: MessageCircle, title: 'Real help', text: 'Size advice and styling tips from a real person on WhatsApp.' },
];

export default function About() {
  usePageMeta(
    'Our story',
    'Kinari means the border, the finishing touch that completes a fabric. Discover our pure cotton ethnic wear, Warli and hand-painted designs, and how each piece reaches you.'
  );

  return (
    <>
      {/* Our story */}
      <section className="section" aria-labelledby="story-heading">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeUp className="order-2 lg:order-1">
            <div className="relative mx-auto max-w-md">
              <ArchImage
                src="/images/detail-warli.webp"
                alt="Close-up of hand-painted white Warli figures on navy cotton"
                className="aspect-[4/5] w-full shadow-soft"
                eager
              />
              <div className="absolute -bottom-6 -right-4 hidden w-40 sm:block">
                <ArchImage
                  src="/images/detail-chandani.webp"
                  alt="Hand-painted yellow flowers on white cotton"
                  className="aspect-[3/4] w-full border-4 border-cream shadow-lift"
                />
              </div>
            </div>
          </FadeUp>
          <div className="order-1 lg:order-2">
            <SectionHeading
              as="h1"
              eyebrow="Our story"
              title={
                <span id="story-heading">
                  A little bit of India's <em>art</em>, in every outfit
                </span>
              }
            />
            <FadeUp className="mt-6 space-y-4 text-ink-muted md:text-lg">
              <p>
                In Hindi, <span className="font-serif italic text-maroon">kinari</span> is the border: the finishing touch
                that makes a fabric feel complete. That is what we want every piece to be for you, the outfit that turns an
                ordinary Tuesday into a day you feel a little special.
              </p>
              <p>
                We choose pure cotton that breathes through Indian summers and only gets softer with every wash. Then we give
                it a story, from Warli figures of Maharashtra to flowers painted by hand, so you wear art instead of another
                mass print.
              </p>
              <p>
                There is no big warehouse and no faceless checkout. Just us, your WhatsApp chat, and honest help finding the
                size and style that fits you beautifully.
              </p>
            </FadeUp>
            <FadeUp className="mt-8">
              <Link to="/collection" className="btn-primary">
                Explore the collection
              </Link>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream-soft py-14" aria-label="What makes Kinari different">
        <div className="container-site grid gap-8 md:grid-cols-3">
          {VALUES.map(({ icon: Icon, title, text }, i) => (
            <FadeUp key={title} delay={i * 0.08} className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold bg-cream text-maroon">
                <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-xl">{title}</h2>
                <p className="mt-1 text-ink-muted">{text}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="section" aria-labelledby="journey-heading">
        <div className="container-site">
          <SectionHeading
            align="center"
            eyebrow="The journey"
            title={
              <span id="journey-heading">
                From cotton to your <em>doorstep</em>
              </span>
            }
            intro="Eight careful steps stand between a cotton field and the outfit in your wardrobe. Here is how each Kinari piece comes together."
          />
          <Divider className="mx-auto my-12 max-w-xs" />
          <Timeline steps={STEPS} />
        </div>
      </section>
    </>
  );
}
