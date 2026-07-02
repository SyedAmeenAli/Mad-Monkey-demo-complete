import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import CollectionPage from "./pages/CollectionPage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import About from "./pages/About.jsx";
import TrackOrder from "./components/TrackOrder.jsx"; // Wait, user said ./pages/TrackOrder.jsx but list_dir says it's in components?
// Wait, looking at list_dir, TrackOrder is not in src/pages. In current App.jsx it's imported as `import TrackOrder from './components/TrackOrder';`
import Contact from "./pages/Contact.jsx";
import Cart from "./pages/Cart.jsx";
import SizeGuide from "./pages/SizeGuide.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";
import TermsPolicy from "./pages/TermsPolicy.jsx";
import RaiseTicket from "./pages/RaiseTicket.jsx";
import MadSquad from "./pages/MadSquad.jsx";
import PricingPolicy from "./pages/PricingPolicy.jsx";
import ShippingPolicy from "./pages/ShippingPolicy.jsx";
import ReturnsPolicy from "./pages/ReturnsPolicy.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import SearchOverlay from './components/SearchOverlay';
import { CartProvider } from './context/CartContext';
import ScrollToTop from './components/ScrollToTop';
import MouseFollower from './components/MouseFollower';
import { useLocation } from 'react-router-dom';

export default function App() {
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <CartProvider>
      <ScrollToTop />
      {!isAdmin && <MouseFollower />}
      {!isAdmin && <CartDrawer />}
      {!isAdmin && <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />}
      {!isAdmin && <Navbar onOpenSearch={() => setIsSearchOpen(true)} />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/collections/:collectionSlug" element={<CollectionPage />} />
        <Route path="/products/:slug" element={<ProductPage />} />

        <Route path="/about" element={<About />} />
        <Route path="/track-order" element={<TrackOrder />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/size-guide" element={<SizeGuide />} />

        <Route path="/policies/privacy" element={<PrivacyPolicy />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />

        <Route path="/policies/terms" element={<TermsPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsPolicy />} />
        <Route path="/terms" element={<TermsPolicy />} />

        <Route path="/raise-ticket" element={<RaiseTicket />} />

        <Route path="/madsquad" element={<MadSquad />} />

        <Route path="/policies/pricing" element={<PricingPolicy />} />
        <Route path="/pricing-policy" element={<PricingPolicy />} />

        <Route path="/policies/shipping" element={<ShippingPolicy />} />
        <Route path="/shipping-policy" element={<ShippingPolicy />} />

        <Route path="/policies/returns" element={<ReturnsPolicy />} />
        <Route path="/return-policy" element={<ReturnsPolicy />} />
        <Route path="/returns" element={<ReturnsPolicy />} />

        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminDashboard />} />

        <Route path="*" element={<Home />} />
      </Routes>
      {!isAdmin && (
        <a 
          href="https://wa.me/919110598995?text=Hi%20Mad%20Monkey%2C%20I%20need%20help" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="sticky-wa"
        >
          Need help?
        </a>
      )}
      {!isAdmin && <Footer />}
    </CartProvider>
  );
}
