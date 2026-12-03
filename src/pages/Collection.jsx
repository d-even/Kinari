import { SearchX } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import FadeUp from '../components/FadeUp';
import ProductCard from '../components/ProductCard';
import SectionHeading from '../components/SectionHeading';
import { CATEGORIES, getCategory, products } from '../data/products';
import usePageMeta from '../hooks/usePageMeta';

const FILTERS = [{ id: 'all', label: 'All' }, ...CATEGORIES.map((c) => ({ id: c.id, label: c.label }))];

const priceValue = (p) => (typeof p.price === 'number' ? p.price : Number.POSITIVE_INFINITY);

export default function Collection() {
  const [params, setParams] = useSearchParams();
  const { hash } = useLocation();
  const activeId = params.get('category');
  const active = getCategory(activeId) ? activeId : 'all';
  const sort = params.get('sort') === 'price' ? 'price' : 'newest';
  const [highlight, setHighlight] = useState(null);

  usePageMeta(
    active === 'all' ? 'The collection' : getCategory(active).label,
    'Browse Kinari pure cotton kurtis, kurti with dupatta sets and co-ord sets in sizes S to XL. Save your favourites and order on WhatsApp.'
  );

  useEffect(() => {
    if (!hash.startsWith('#product-')) return undefined;
    setHighlight(hash.replace('#product-', ''));
    const t = window.setTimeout(() => setHighlight(null), 2400);
    return () => window.clearTimeout(t);
  }, [hash]);

  const list = useMemo(() => {
    const filtered = active === 'all' ? products : products.filter((p) => p.category === active);
    return [...filtered].sort((a, b) =>
      sort === 'price' ? priceValue(a) - priceValue(b) : (b.addedOn || '').localeCompare(a.addedOn || '')
    );
  }, [active, sort]);

  const update = (key, value, fallback) => {
    const next = new URLSearchParams(params);
    if (value === fallback) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: key === 'sort' });
  };

  return (
    <section className="section pt-12 md:pt-16" aria-labelledby="collection-heading">
      <div className="container-site">
        <SectionHeading
          as="h1"
          eyebrow="Shop Kinari"
          title={
            <span id="collection-heading">
              The Kinari <em>Collection</em>
            </span>
          }
          intro="Pure cotton pieces with hand-painted flowers and folk-art motifs, all in sizes S to XL. Tap the heart to save your favourites, or order any piece straight on WhatsApp."
        />

        <div className="mt-10 flex flex-col gap-4 border-y border-gold/50 py-4 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label="Filter by category" className="-mx-1 flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const isActive = active === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => update('category', f.id, 'all')}
                  className={`min-h-[48px] rounded-full border px-5 text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'border-maroon bg-maroon text-white'
                      : 'border-gold/70 bg-white text-ink hover:border-maroon hover:text-maroon'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-3">
            <label htmlFor="sort" className="text-sm text-ink-muted">
              Sort by
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => update('sort', e.target.value, 'newest')}
              className="min-h-[48px] rounded-full border border-gold/70 bg-white px-4 pr-10 text-[15px] text-ink focus:border-maroon focus:outline-none focus:ring-2 focus:ring-maroon/30"
            >
              <option value="newest">Newest</option>
              <option value="price">Price: low to high</option>
            </select>
          </div>
        </div>

        <p className="mt-6 text-sm text-ink-muted" aria-live="polite">
          Showing {list.length} piece{list.length === 1 ? '' : 's'}
          {active !== 'all' && ` in ${getCategory(active).label}`}
        </p>

        {list.length === 0 ? (
          <div className="mt-10 flex flex-col items-center rounded-[2rem] border border-dashed border-gold bg-cream-soft px-6 py-16 text-center">
            <SearchX className="h-10 w-10 text-gold-text" aria-hidden="true" />
            <h2 className="mt-4 text-2xl">Nothing here just yet</h2>
            <p className="mt-2 max-w-md text-ink-muted">
              New pieces are on their way. Try another category, or ask us on WhatsApp what's coming next.
            </p>
            <Link to="/collection" className="btn-primary mt-6">
              View all pieces
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {list.map((p, i) => (
              <FadeUp key={p.id} delay={(i % 4) * 0.06}>
                <ProductCard product={p} highlighted={highlight === p.slug} />
              </FadeUp>
            ))}
          </div>
        )}

        <p className="mt-12 text-center text-sm text-ink-muted">
          Prices are for one outfit. Delivery charges and timelines are confirmed on WhatsApp before you pay.
        </p>
      </div>
    </section>
  );
}
