import { FlowerIcon } from './Icons';

/** Thin gold line with a small four-petal flower in the middle. */
export default function Divider({ className = '' }) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gold/70" />
      <FlowerIcon className="h-4 w-4 text-gold" />
      <span className="h-px flex-1 bg-gold/70" />
    </div>
  );
}
