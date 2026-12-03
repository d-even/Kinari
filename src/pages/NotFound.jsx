import { Link } from 'react-router-dom';
import { FlowerIcon } from '../components/Icons';
import usePageMeta from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Page not found', 'This page could not be found. Explore the Kinari collection of pure cotton ethnic wear.');
  return (
    <section className="section">
      <div className="container-site flex flex-col items-center text-center">
        <FlowerIcon className="h-8 w-8 text-gold" />
        <h1 className="mt-4 text-4xl md:text-5xl">
          This page has <em>wandered off</em>
        </h1>
        <p className="mt-4 max-w-md text-ink-muted">
          The link may be old or mistyped. Our kurtis, sets and co-ords are right where you left them.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn-outline">
            Back to home
          </Link>
          <Link to="/collection" className="btn-primary">
            Explore Collection
          </Link>
        </div>
      </div>
    </section>
  );
}
