import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Video, Image } from 'lucide-react';
import { motion } from 'framer-motion';
import { addLead } from '../utils/adminStore';

export default function Footer() {
  return (
    <footer className="site-footer" style={{ position: 'relative', overflow: 'hidden', paddingTop: '120px' }}>
      <div className="footer-bg-text" style={{ position: 'absolute', top: '40px', left: '50%', transform: 'translateX(-50%)', fontSize: 'clamp(80px, 15vw, 250px)', fontWeight: 900, color: '#E30613', opacity: 0.035, whiteSpace: 'nowrap', pointerEvents: 'none', lineHeight: 0.8, userSelect: 'none' }}>
        MAD MONKEY
      </div>
      <div className="section-inner footer-inner" style={{ position: 'relative', zIndex: 2 }}>
        <div className="footer-columns">
          
          <div className="footer-col brand-col">
            <h3 className="footer-logo" style={{ color: '#E30613', fontWeight: 950, fontSize: '2rem', marginBottom: '8px', letterSpacing: '-0.04em' }}>MAD MONKEY</h3>
            <p className="footer-tagline" style={{ fontWeight: 800, color: '#2A0707', marginBottom: '16px' }}>Wear Telugu. Wear Madness.</p>
            <p className="footer-copy" style={{ color: '#8A6F66', lineHeight: 1.5 }}>
              India’s first Telugu merch culture brand built for movie quoters, meme lords, and streetwear addicts.
            </p>
          </div>
          
          <div className="footer-col">
            <h4 style={{ color: '#2A0707', fontWeight: 900, marginBottom: '24px' }}>Shop</h4>
            <div className="footer-links">
              <Link to="/collections/best-sellers" className="hover-link">Best Sellers</Link>
              <Link to="/collections/new-arrivals" className="hover-link">New Arrivals</Link>
              <Link to="/collections/hoodies" className="hover-link">Hoodies</Link>
              <Link to="/collections/cricket" className="hover-link">Cricket</Link>
              <Link to="/collections/telugu-minimals" className="hover-link">Telugu Minimals</Link>
              <Link to="/collections/oversized-tees" className="hover-link">Oversized</Link>
            </div>
          </div>
          
          <div className="footer-col">
            <h4 style={{ color: '#2A0707', fontWeight: 900, marginBottom: '24px' }}>Support</h4>
            <div className="footer-links">
              <Link to="/track-order" className="hover-link">Track Order</Link>
              <Link to="/policies/returns" className="hover-link">Returns</Link>
              <Link to="/policies/shipping" className="hover-link">Shipping</Link>
              <Link to="/size-guide" className="hover-link">Size Guide</Link>
              <Link to="/contact" className="hover-link">Contact</Link>
              <Link to="/raise-ticket" className="hover-link">Raise a Ticket</Link>
            </div>
          </div>
          
          <div className="footer-col">
            <h4 style={{ color: '#2A0707', fontWeight: 900, marginBottom: '24px' }}>Legal</h4>
            <div className="footer-links">
              <Link to="/policies/privacy" className="hover-link">Privacy Policy</Link>
              <Link to="/policies/terms" className="hover-link">Terms & Conditions</Link>
              <Link to="/policies/pricing" className="hover-link">Pricing Policy</Link>
            </div>
          </div>
          
          <div className="footer-col newsletter-col">
            <h4 style={{ color: '#2A0707', fontWeight: 900, marginBottom: '16px' }}>Get mad drops first.</h4>
            <p>Get drops before anyone else. No spam.</p>
            <form className="footer-newsletter-form" onSubmit={(e) => {
              e.preventDefault();
              try {
                const email = e.target.querySelector('input').value;
                addLead({ email, name: 'Newsletter Sub', phone: '', source: 'Newsletter', interest: 'New Drops' });
                alert('Thanks for subscribing!');
                e.target.reset();
              } catch(e) {}
            }}>
              <input type="email" placeholder="Email address" required />
              <button 
                type="submit"
                className="btn-primary"
                style={{ padding: '0 24px', height: '48px', border: 'none', cursor: 'pointer' }}
              >
                Join
              </button>
            </form>
          </div>
          
        </div>
        
        <div className="footer-bottom-row" style={{ marginTop: '64px', paddingTop: '32px', borderTop: '1px solid rgba(42,7,7,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px' }}>
          <p style={{ color: '#8A6F66', margin: 0 }}>© 2026 Mad Monkey Store. <Link to="/admin-login" style={{ opacity: 0.2, fontSize: '0.7rem', marginLeft: '12px', textDecoration: 'none', color: 'inherit' }}>Admin</Link></p>
          <div className="footer-socials" style={{ display: 'flex', gap: '16px' }}>
            <a href="#" className="social-pill" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#2A0707', textDecoration: 'none', fontWeight: 700 }}><MessageCircle size={18} /> Instagram</a>
            <a href="#" className="social-pill" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#2A0707', textDecoration: 'none', fontWeight: 700 }}><Video size={18} /> YouTube</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
