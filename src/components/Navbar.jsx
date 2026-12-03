import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import SearchOverlay from './SearchOverlay';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/collection', label: 'Collection' },
  { to: '/contact', label: 'Contact' },
];

const linkClass = ({ isActive }) =>
  `relative inline-flex min-h-[48px] items-center px-1 text-[15px] font-medium transition-colors after:absolute after:bottom-2 after:left-0 after:h-0.5 after:w-full after:origin-left after:rounded-full after:bg-maroon after:transition-transform after:duration-300 ${
    isActive ? 'text-maroon after:scale-x-100' : 'text-ink hover:text-maroon after:scale-x-0 hover:after:scale-x-100'
  }`;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count, open: openWishlist } = useWishlist();
  const location = useLocation();

  useEffect(() => setMenuOpen(false), [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-maroon focus:px-5 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>
      <header
        className={`sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-300 ${
          scrolled ? 'border-gold/50 bg-cream/95 shadow-soft backdrop-blur' : 'border-transparent bg-cream'
        }`}
      >
        <nav className="container-site flex h-[72px] items-center justify-between gap-4" aria-label="Main">
          <Link to="/" className="shrink-0" aria-label="Kinari Ethnic Wear, home">
            <img src="/logo.png" alt="Kinari Ethnic Wear" className="h-10 w-auto sm:h-12" width="143" height="48" />
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {LINKS.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.end} className={linkClass}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <button type="button" className="icon-btn" aria-label="Search products" onClick={() => setSearchOpen(true)}>
              <Search className="h-[22px] w-[22px]" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              className="icon-btn relative"
              aria-label={`Open wishlist, ${count} item${count === 1 ? '' : 's'} saved`}
              onClick={openWishlist}
            >
              <Heart className="h-[22px] w-[22px]" strokeWidth={1.8} />
              {count > 0 && (
                <span
                  className="absolute right-1 top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-maroon px-1 text-[11px] font-semibold text-white"
                  aria-hidden="true"
                >
                  {count}
                </span>
              )}
            </button>
            <button
              type="button"
              className="icon-btn md:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-menu"
              className="overflow-hidden border-t border-gold/50 bg-cream md:hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <ul className="container-site flex flex-col py-3">
                {LINKS.map((l) => (
                  <li key={l.to}>
                    <NavLink
                      to={l.to}
                      end={l.end}
                      className={({ isActive }) =>
                        `flex min-h-[52px] items-center border-l-2 pl-4 font-serif text-xl ${
                          isActive ? 'border-maroon text-maroon' : 'border-transparent text-ink'
                        }`
                      }
                    >
                      {l.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
