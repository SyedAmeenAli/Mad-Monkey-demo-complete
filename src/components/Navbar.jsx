import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Search, User, ShoppingCart, ChevronRight } from 'lucide-react';
import { getOffer } from '../utils/adminStore';

export default function Navbar({ onOpenSearch }) {
  const { cartItems, setIsCartOpen } = useCart();
  const { pathname } = useLocation();
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [offer, setOffer] = useState({ enabled: true, text: "Get 10% off on FIRST purchase, Use code 'BONIKOTTU'" });
  const [scrolled, setScrolled] = useState(false);
  const [isSearchInlineOpen, setIsSearchInlineOpen] = useState(false);
  const searchInputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchInlineOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchInlineOpen]);

  useEffect(() => {
    setOffer(getOffer());
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  const { scrollY } = useScroll();
  const navbarY = useTransform(scrollY, [0, 100], [34, 0]);
  const navbarPadding = useTransform(scrollY, [0, 100], [16, 8]);
  const navbarBg = useTransform(scrollY, [0, 100], [
    'rgba(242, 237, 228, 0.85)',
    'rgba(242, 237, 228, 0.98)'
  ]);

  const megaMenuData = [
    { title: 'Unisex Tees', desc: 'Classic meme tees', slug: 'unisex-tees' },
    { title: 'Oversized Tees', desc: 'Boxy streetwear fits', slug: 'oversized-tees' },
    { title: 'Hoodies', desc: 'Premium fleece outerwear', slug: 'hoodies' },
    { title: 'Telugu Minimals', desc: 'Clean local typography', slug: 'telugu-minimals' },
    { title: 'Cricket', desc: 'Tribute to the legends', slug: 'cricket' },
    { title: 'Movie Dialogues', desc: 'Iconic cinematic quotes', slug: 'movie-dialogues' },
    { title: 'Accessories', desc: 'Cases and essentials', slug: 'accessories' },
    { title: 'Best Sellers', desc: 'Our most loved drops', slug: 'best-sellers' },
    { title: 'New Arrivals', desc: 'Latest madness added', slug: 'new-arrivals' }
  ];

  const totalCartItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <>
      {offer.enabled && (
        <motion.div 
          className="offer-bar"
          style={{ y: useTransform(scrollY, [0, 34], [0, -34]) }}
        >
          <span className="offer-text-glint">{offer.text}</span>
        </motion.div>
      )}
      <motion.nav 
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        style={{ top: offer.enabled ? navbarY : 0 }}
        onMouseLeave={() => setIsMegaMenuOpen(false)}
      >
        <motion.div 
          className="section-inner nav-inner"
          style={{ paddingTop: navbarPadding, paddingBottom: navbarPadding }}
        >
          <Link to="/" className="nav-logo">MAD MONKEY</Link>
          
          <div className="nav-links">
            <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink>
            <div 
              className="nav-shop-wrapper"
              onMouseEnter={() => setIsMegaMenuOpen(true)}
            >
              <NavLink to="/shop" className={({ isActive }) => isActive ? "active" : ""}>Shop</NavLink>
            </div>
            <NavLink to="/collections/oversized-tees" className={({ isActive }) => isActive ? "active" : ""}>Oversized</NavLink>
            <NavLink to="/collections/hoodies" className={({ isActive }) => isActive ? "active" : ""}>Hoodies</NavLink>
            <NavLink to="/collections/telugu-minimals" className={({ isActive }) => isActive ? "active" : ""}>Telugu Minimals</NavLink>
            <NavLink to="/collections/cricket" className={({ isActive }) => isActive ? "active" : ""}>Cricket</NavLink>
            <NavLink to="/track-order" className={({ isActive }) => isActive ? "active" : ""}>Track Order</NavLink>
          </div>

          <div className="nav-actions">
            <div className="nav-search-container" style={{ display: 'flex', alignItems: 'center', background: isSearchInlineOpen ? 'rgba(227,6,19,0.05)' : 'transparent', borderRadius: '999px', padding: isSearchInlineOpen ? '4px 12px' : '0', transition: 'all 0.3s' }}>
              <button onClick={() => setIsSearchInlineOpen(!isSearchInlineOpen)} aria-label="Search">
                <Search size={20} />
              </button>
              <AnimatePresence>
                {isSearchInlineOpen && (
                  <motion.input 
                    ref={searchInputRef}
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: '150px', opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    type="text"
                    placeholder="Search..."
                    style={{ border: 'none', background: 'transparent', outline: 'none', marginLeft: '8px', fontSize: '0.9rem', color: '#2A0707' }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        setIsSearchInlineOpen(false);
                        navigate('/shop');
                      }
                    }}
                  />
                )}
              </AnimatePresence>
            </div>
            <button aria-label="Account"><User size={20} /></button>
            <Link to="/cart" className="cart-btn" aria-label="Cart">
              <ShoppingCart size={20} />
              <AnimatePresence>
                {totalCartItems > 0 && (
                  <motion.span 
                    className="cart-badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                  >
                    {totalCartItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          </div>
        </motion.div>

        <AnimatePresence>
          {isMegaMenuOpen && (
            <motion.div 
              className="mega-menu"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="section-inner mega-menu-grid">
                {megaMenuData.map((item) => (
                  <Link 
                    to={`/collections/${item.slug}`} 
                    key={item.slug}
                    className="mega-card"
                    onClick={() => setIsMegaMenuOpen(false)}
                  >
                    <div className="mega-card-content">
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                    <ChevronRight size={20} className="mega-card-arrow" />
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
