import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PriceListPage } from './pages/PriceListPage';
import { Loader } from './components/Loader';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './components/ToastProvider';
import { CartPage } from './pages/CartPage';
function ScrollToTop() {
  const {
    pathname
  } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
export function App() {
  const [loading, setLoading] = useState(document.readyState !== 'complete');
  useEffect(() => {
    const finish = () => {
      setTimeout(() => setLoading(false), 3000);
    };
    if (document.readyState === 'complete') {
      finish();
    } else {
      window.addEventListener('load', finish);
    }
    return () => window.removeEventListener('load', finish);
  }, []);
  return <Router>
      <CartProvider>
        <ToastProvider>
      <div className="flex flex-col min-h-screen bg-white text-black font-sans antialiased selection:bg-black selection:text-white">
        <AnimatePresence>{loading && <Loader />}</AnimatePresence>
        <ScrollToTop />
        <Navigation />
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/prices" element={<PriceListPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/cart" element={<CartPage />} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
        </ToastProvider>
      </CartProvider>
    </Router>;
}
