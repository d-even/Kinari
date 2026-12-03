import { Heart } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { getCategory } from '../data/products';
import { formatPrice, getWhatsAppLink, productEnquiryMessage } from '../utils/whatsapp';
import { WhatsAppIcon } from './Icons';

export default function ProductCard({ product, highlighted = false }) {
  const { has, toggle } = useWishlist();
  const saved = has(product.id);
  const category = getCategory(product.category);

  return (
    <article
      id={`product-${product.slug}`}
      className={`group lift flex h-full scroll-mt-28 flex-col overflow-hidden rounded-3xl border bg-white/60 ${
        highlighted ? 'border-maroon ring-2 ring-maroon/40' : 'border-gold/50'
      }`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-[#f6e6c6] to-[#fbefd9]">
        <img
          src={product.image}
          alt={`${product.name}: ${product.colour.toLowerCase()} ${category?.label.toLowerCase() ?? ''} in pure cotton`}
          loading="lazy"
          decoding="async"
          className="zoom-img h-full w-full object-contain object-bottom pt-4"
        />
        {product.isNew && (
          <span className="absolute left-3 top-3 rounded-full bg-maroon px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
            New
          </span>
        )}
        <button
          type="button"
          onClick={() => toggle(product.id)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-maroon shadow-soft transition hover:scale-105"
        >
          <Heart className="h-5 w-5" fill={saved ? 'currentColor' : 'none'} strokeWidth={1.8} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-text">{category?.label}</p>
        <h3 className="mt-1.5 text-2xl">{product.name}</h3>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-muted sm:text-base">{product.description}</p>
        <div className="mt-4 flex items-center justify-between border-t border-gold/40 pt-4">
          <span className="text-sm text-ink-muted">Cotton · S–XL</span>
          <span className="font-serif text-lg font-semibold text-maroon">{formatPrice(product.price)}</span>
        </div>
        <a
          href={getWhatsAppLink(productEnquiryMessage(product))}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-4 w-full text-[15px]"
          aria-label={`Order ${product.name} on WhatsApp (opens in a new tab)`}
        >
          <WhatsAppIcon className="h-5 w-5" />
          Order on WhatsApp
        </a>
      </div>
    </article>
  );
}
