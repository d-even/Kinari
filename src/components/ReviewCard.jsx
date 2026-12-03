import { Star } from 'lucide-react';
import { FlowerIcon } from './Icons';

export default function ReviewCard({ quote, name, city, product }) {
  return (
    <figure className="lift relative flex h-full flex-col rounded-3xl border border-gold/50 bg-white/70 p-7">
      <FlowerIcon className="absolute right-6 top-6 h-5 w-5 text-gold" />
      <div className="flex gap-1 text-gold" role="img" aria-label="Rated 5 out of 5 stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-5 w-5" fill="currentColor" strokeWidth={0} aria-hidden="true" />
        ))}
      </div>
      <blockquote className="mt-5 flex-1 font-serif text-lg italic leading-relaxed text-ink">“{quote}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-gold/40 pt-5">
        <span
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream-soft font-serif text-lg text-maroon"
          aria-hidden="true"
        >
          {name.replace(/[^A-Za-z]/g, '').charAt(0) || 'K'}
        </span>
        <span>
          <span className="block font-medium text-ink">{name}</span>
          <span className="block text-sm text-ink-muted">
            {city}
            {product && ` · bought ${product}`}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
