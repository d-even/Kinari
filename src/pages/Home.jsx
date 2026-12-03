import { ArrowRight, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import ArchImage from '../components/ArchImage';
import FadeUp from '../components/FadeUp';
import { FlowerIcon, WhatsAppIcon } from '../components/Icons';
import ProductCard from '../components/ProductCard';
import ReviewCard from '../components/ReviewCard';
import SectionHeading from '../components/SectionHeading';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../config';
import { CATEGORIES, products } from '../data/products';
import usePageMeta from '../hooks/usePageMeta';
import { getWhatsAppLink } from '../utils/whatsapp';

const REVIEWS = [
  {
    quote: '[Customer review: how the fabric felt, the fit, and how quickly they got help on WhatsApp.]',
    name: '[Customer name]',
    city: '[City]',
    product: 'Chandani',
  },
  {
    quote: '[Customer review: compliments they received, the print in person, the packaging.]',
    name: '[Customer name]',
    city: '[City]',
    product: 'Warli',
  },
  {
    quote: '[Customer review: size help, delivery experience, would order again.]',
    name: '[Customer name]',
    city: '[City]',
    product: 'Megh',
  },
];

const HERO_IMAGES = [
  { src: '/images/hero-chandani.webp', alt: 'Model in the Chandani co-ord: white cotton with hand-painted yellow flowers', h: 'h-[78%]' },
  { src: '/images/hero-warli.webp', alt: 'Model in the Warli co-ord: navy cotton with white Warli folk-art motifs', h: 'h-full' },
  { src: '/images/hero-megh.webp', alt: 'Model in the Megh kurti: olive green cotton with white motifs', h: 'h-[84%]' },
];

export default function Home() {
  usePageMeta(
    'Pure cotton kurtis, kurti sets & co-ords',
    'Kinari makes everyday ethnic wear feel special: pure cotton kurtis, kurti with dupatta sets and co-ords in sizes S to XL. Order on WhatsApp, shipped pan India.'
  );
  const featured = products.filter((p) => p.isFeatured).slice(0, 6);

  return (
    <>
      <Hero />

      {/* Collections */}
      <section className="section" aria-labelledby="collections-heading">
        <div className="container-site">
          <SectionHeading
            eyebrow="Shop by category"
            title={
              <span id="collections-heading">
                Find your <em>kind</em> of comfort
              </span>
            }
            intro="Three easy ways to wear cotton: on its own, with a dupatta, or as a matching set."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c, i) => (
              <FadeUp key={c.id} delay={i * 0.08}>
                <Link
                  to={`/collection?category=${c.id}`}
                  className="group lift relative block aspect-[4/5] overflow-hidden rounded-arch border border-gold/60 bg-cream-soft sm:aspect-[3/4]"
                >
                  <img
                    src={c.image}
                    alt={`${c.label} from Kinari`}
                    loading="lazy"
                    decoding="async"
                    className="zoom-img h-full w-full object-cover"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#3b211c]/85 via-[#3b211c]/20 to-transparent" aria-hidden="true" />
                  <span className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#f3dfb4]">{c.tagline}</span>
                    <span className="mt-1 block font-serif text-3xl">{c.label}</span>
                    <span className="mt-2 block text-[15px] text-white/90">{c.description}</span>
                    <span className="mt-4 inline-flex items-center gap-2 text-[15px] font-medium">
                      Shop {c.label}
                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="section bg-cream-soft" aria-labelledby="featured-heading">
        <div className="container-site">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="New in"
              title={
                <span id="featured-heading">
                  The Kinari <em>Collection</em>
                </span>
              }
            />
            <FadeUp className="max-w-sm text-ink-muted">
              Tap ♡ to save what you love, then send your whole wishlist to us in one WhatsApp message.
            </FadeUp>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <FadeUp key={p.id} delay={(i % 3) * 0.08}>
                <ProductCard product={p} />
              </FadeUp>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/collection" className="btn-outline">
              See the full collection <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section" aria-labelledby="reviews-heading">
        <div className="container-site">
          <SectionHeading
            align="center"
            eyebrow="Kind words"
            title={
              <span id="reviews-heading">
                Loved by our <em>customers</em>
              </span>
            }
            intro="Real notes from women who wear Kinari to work, to college and to every family function in between."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {REVIEWS.map((r, i) => (
              <FadeUp key={i} delay={i * 0.08}>
                <ReviewCard {...r} />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Say hello */}
      <section className="pb-20 md:pb-28" aria-labelledby="hello-heading">
        <div className="container-site">
          <FadeUp className="relative overflow-hidden rounded-[2.5rem] border border-gold/60 bg-cream-soft px-6 py-14 text-center sm:px-12 md:py-20">
            <FlowerIcon className="absolute left-8 top-8 h-6 w-6 text-gold" />
            <FlowerIcon className="absolute bottom-8 right-8 h-6 w-6 text-gold" />
            <p className="eyebrow justify-center">Say hello</p>
            <h2 id="hello-heading" className="mx-auto mt-4 max-w-2xl text-3xl sm:text-4xl md:text-5xl">
              Let's find your next <em>favourite</em>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-ink-muted md:text-lg">
              Not sure about a size, or want to see a print up close? Send us a message. A real person replies, usually
              within a few hours, and we'll help you choose like a friend would.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={getWhatsAppLink("Hi Kinari! I'd love some help finding the right piece.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full sm:w-auto"
              >
                <WhatsAppIcon /> Message us on WhatsApp
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-outline w-full sm:w-auto">
                <Instagram className="h-5 w-5" aria-hidden="true" /> Follow {INSTAGRAM_HANDLE}
              </a>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-cream" aria-labelledby="hero-heading">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[45%] bg-bottom bg-repeat-x opacity-40 md:block"
        style={{ backgroundImage: 'url(/images/palace-lineart.svg)', backgroundSize: 'auto 100%' }}
        aria-hidden="true"
      />
      <div className="container-site relative grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:py-20">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">The Kinari collection</p>
          <h1 id="hero-heading" className="mt-5 text-[2.6rem] leading-[1.08] sm:text-6xl lg:text-[4.25rem]">
            Everyday ethnic, <em>made to feel special.</em>
          </h1>
          <p className="mt-6 max-w-xl text-base text-ink-muted md:text-lg">
            Pure cotton kurtis, kurti with dupatta sets and co-ords, with hand-painted florals and Warli folk art.
            Breathable enough for Indian summers, pretty enough for every occasion, in sizes S to XL.
          </p>
          <div className="mt-8">
            <Link to="/collection" className="btn-primary">
              Explore Collection <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted">
            {['Breathable pure cotton', 'Sizes S to XL', 'Shipping pan India'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <FlowerIcon className="h-3.5 w-3.5 text-gold" />
                {t}
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="relative mx-auto w-full max-w-xl">
          <FlowerIcon className="absolute -left-2 top-10 h-6 w-6 text-gold" />
          <FlowerIcon className="absolute -top-2 right-4 h-8 w-8 text-gold" />
          <div className="flex h-[380px] items-end justify-center gap-3 sm:h-[480px] sm:gap-4 lg:h-[540px]">
            {HERO_IMAGES.map((img, i) => (
              <motion.div
                key={img.src}
                className={`w-1/3 ${img.h}`}
                initial={reduce ? false : { opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <ArchImage
                  src={img.src}
                  alt={img.alt}
                  eager
                  className="h-full w-full shadow-soft"
                  imgClassName="object-contain object-bottom pt-6"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
