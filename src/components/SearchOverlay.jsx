import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, SearchX, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCategory, products } from '../data/products';
import useDialog from '../hooks/useDialog';
import { formatPrice } from '../utils/whatsapp';

const SUGGESTIONS = ['Co-ord', 'Dupatta', 'White', 'Navy', 'Warli'];

function matches(product, q) {
  const haystack = [product.name, product.colour, product.description, getCategory(product.category)?.label]
    .join(' ')
    .toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

export default function SearchOverlay({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const ref = useDialog(isOpen, onClose);
  const results = useMemo(() => (query.trim() ? products.filter((p) => matches(p, query.trim())) : []), [query]);

  const handleClose = () => {
    onClose();
    setQuery('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60]">
          <motion.div
            className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            aria-hidden="true"
          />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
            className="relative mx-auto mt-0 w-full max-w-2xl bg-cream px-4 pb-6 pt-4 shadow-2xl sm:mt-20 sm:rounded-3xl sm:px-6"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
          >
            <form
              role="search"
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center gap-2 border-b border-gold/60 pb-3"
            >
              <Search className="h-5 w-5 shrink-0 text-gold-text" aria-hidden="true" />
              <label htmlFor="site-search" className="sr-only">
                Search by name, category or colour
              </label>
              <input
                id="site-search"
                type="search"
                autoFocus
                autoComplete="off"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search kurtis, sets, colours…"
                className="min-h-[48px] flex-1 bg-transparent text-lg text-ink placeholder:text-ink-muted/70 focus:outline-none"
              />
              <button type="button" onClick={handleClose} className="icon-btn" aria-label="Close search">
                <X className="h-6 w-6" />
              </button>
            </form>

            <div className="max-h-[65vh] overflow-y-auto pt-4" aria-live="polite">
              {!query.trim() && (
                <div>
                  <p className="text-sm text-ink-muted">Try searching for</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setQuery(s)}
                        className="min-h-[44px] rounded-full border border-gold/70 bg-white px-4 text-sm text-ink hover:border-maroon hover:text-maroon"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {query.trim() && results.length === 0 && (
                <div className="flex flex-col items-center py-8 text-center">
                  <SearchX className="h-8 w-8 text-gold-text" aria-hidden="true" />
                  <p className="mt-3 font-serif text-xl text-maroon">No pieces match “{query}”</p>
                  <p className="mt-1 text-ink-muted">Try a colour like “white” or a category like “co-ord”.</p>
                </div>
              )}

              {results.length > 0 && (
                <>
                  <p className="mb-2 text-sm text-ink-muted">
                    {results.length} result{results.length > 1 ? 's' : ''}
                  </p>
                  <ul className="divide-y divide-gold/40">
                    {results.map((p) => (
                      <li key={p.id}>
                        <Link
                          to={`/collection?category=${p.category}#product-${p.slug}`}
                          onClick={handleClose}
                          className="group flex items-center gap-4 rounded-2xl px-2 py-3 hover:bg-cream-soft"
                        >
                          <span className="h-16 w-14 shrink-0 overflow-hidden rounded-t-full rounded-b-lg bg-gradient-to-b from-[#f6e6c6] to-[#fbefd9]">
                            <img src={p.image} alt="" loading="lazy" className="h-full w-full object-contain object-bottom" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-serif text-lg text-maroon">{p.name}</span>
                            <span className="block text-sm text-ink-muted">
                              {getCategory(p.category)?.label} · {p.colour} · {formatPrice(p.price)}
                            </span>
                          </span>
                          <ArrowRight className="h-5 w-5 text-gold-text transition group-hover:translate-x-1" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
