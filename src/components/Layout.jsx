import { Outlet } from 'react-router-dom';
import FloatingWhatsApp from './FloatingWhatsApp';
import Footer from './Footer';
import Navbar from './Navbar';
import ScrollToTop from './ScrollToTop';
import WishlistDrawer from './WishlistDrawer';

export default function Layout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Outlet />
      </main>
      <Footer />
      <WishlistDrawer />
      <FloatingWhatsApp />
    </>
  );
}
