import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Heart, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { getCategory } from '../data/products';
import useDialog from '../hooks/useDialog';
import { formatPrice, getWhatsAppLink, wishlistMessage } from '../utils/whatsapp';
import { FlowerIcon, WhatsAppIcon } from './Icons';

export default function WishlistDrawer() {
  const { items, isOpen, close, remove, clear } = useWishlist();
  const ref = useDialog(isOpen, close);
  const reduce = useReducedMotion();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60]">
          <motion.div
            className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            aria-hidden="true"
          />
          <motion.aside
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby="wishlist-title"
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl"
            initial={reduce ? { opacity: 0 } : { x: '100%' }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="flex items-center justify-between border-b border-gold/50 px-6 py-4">
              <div>
                <h2 id="wishlist-title" className="text-2xl">
                  Your <em>wishlist</em>
                </h2>
                <p className="text-sm text-ink-muted">
                  {items.length === 0 ? 'Nothing saved yet' : `${items.length} piece${items.length > 1 ? 's' : ''} saved`}
                </p>
              </div>
              <button type="button" onClick={close} className="icon-btn" aria-label="Close wishlist" autoFocus>
                <X className="h-6 w-6" />
              </button>
            </header>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cream-soft text-maroon">
                  <Heart className="h-7 w-7" strokeWidth={1.6} />
                </span>
                <p className="mt-5 font-serif text-xl text-maroon">Your wishlist is waiting</p>
                <p className="mt-2 text-ink-muted">
                  Tap the heart on any piece you love. When you are ready, send the whole list to us in one message.
                </p>
                <Link to="/collection" onClick={close} className="btn-primary mt-6">
                  Browse the collection
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-gold/40 overflow-y-auto px-6">
                  {items.map((p) => (
                    <li key={p.id} className="flex items-center gap-4 py-4">
                      <div className="h-24 w-20 shrink-0 overflow-hidden rounded-t-full rounded-b-xl bg-gradient-to-b from-[#f6e6c6] to-[#fbefd9]">
                        <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-contain object-bottom" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold uppercase tracking-wider text-gold-text">
                          {getCategory(p.category)?.label}
                        </p>
                        <Link
                          to={`/collection?category=${p.category}#product-${p.slug}`}
                          onClick={close}
                          className="font-serif text-lg text-maroon hover:underline"
                        >
                          {p.name}
                        </Link>
                        <p className="text-sm text-ink-muted">
                          {p.colour} · {formatPrice(p.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(p.id)}
                        className="icon-btn shrink-0 text-ink-muted hover:text-maroon"
                        aria-label={`Remove ${p.name} from wishlist`}
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </li>
                  ))}
                </ul>
                <footer className="border-t border-gold/50 bg-cream-soft px-6 py-5">
                  <p className="mb-3 flex items-center gap-2 text-sm text-ink-muted">
                    <FlowerIcon className="h-4 w-4 text-gold" />
                    We'll confirm sizes, price and delivery on WhatsApp.
                  </p>
                  <a
                    href={getWhatsAppLink(wishlistMessage(items))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full"
                  >
                    <WhatsAppIcon />
                    Send wishlist on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={clear}
                    className="mt-2 min-h-[48px] w-full rounded-full text-sm font-medium text-ink-muted underline-offset-4 hover:text-maroon hover:underline"
                  >
                    Clear wishlist
                  </button>
                </footer>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
