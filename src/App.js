import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './contexts/CartContext';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { PlayerProvider, usePlayer } from './contexts/PlayerContext';
import { RemixesProvider } from './contexts/RemixesContext';

// Components
import Navigation from './components/Navigation/Navigation';
import Footer from './components/Footer/Footer';
import Player from './components/Player/Player';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import AboutUs from './pages/AboutUs';
import Project from './pages/Project';
import ContactUs from './pages/ContactUs';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Layout() {
  const { t } = useLanguage();
  const { current } = usePlayer();

  return (
    <div className={`app ${current ? 'has-player' : ''}`}>
      <a href="#main" className="skip-link">{t.nav.skip}</a>
      <ScrollToTop />
      <Navigation />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/project" element={<Project />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Player />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <RemixesProvider>
        <CartProvider>
          <PlayerProvider>
            <Router>
              <Layout />
            </Router>
          </PlayerProvider>
        </CartProvider>
      </RemixesProvider>
    </LanguageProvider>
  );
}

export default App;
