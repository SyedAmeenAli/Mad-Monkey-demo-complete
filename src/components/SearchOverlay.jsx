import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/products';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';

export default function SearchOverlay({ isOpen, onClose }) {
  const [query, setQuery] = useState('');

  const searchResults = query.trim() === '' 
    ? [] 
    : products.filter(p => {
        const q = query.toLowerCase();
        return (
          p.name?.toLowerCase().includes(q) || 
          p.category?.toLowerCase().includes(q) ||
          p.collection?.toLowerCase().includes(q) ||
          p.tags?.some(tag => tag.toLowerCase().includes(q))
        );
      }).slice(0, 6);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
          animate={{ opacity: 1, backdropFilter: 'blur(24px)' }}
          exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
          style={{ position: 'fixed', inset: 0, background: 'rgba(242, 237, 228, 0.85)', zIndex: 100, padding: 'clamp(40px, 8vw, 80px)' }}
        >
          <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative' }}>
            <button onClick={onClose} style={{ position: 'absolute', right: 0, top: 0, background: 'none', border: 'none', color: '#2A0707', cursor: 'pointer', opacity: 0.7, transition: 'opacity 0.2s', padding: '8px' }}>
              <X size={40} style={{ strokeWidth: 1.5 }} />
            </button>
            
            <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid rgba(168, 0, 12, 0.2)', paddingBottom: '16px', marginTop: '100px' }}>
              <Search size={36} color="#A8000C" style={{ strokeWidth: 1.5 }} />
              <input 
                type="text" 
                placeholder="What are you looking for?" 
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{ flexGrow: 1, border: 'none', background: 'transparent', fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 300, color: '#2A0707', marginLeft: '24px', outline: 'none', letterSpacing: '-0.02em', fontFamily: 'Outfit, sans-serif' }}
              />
            </div>

            <div style={{ marginTop: '56px' }}>
              {searchResults.length > 0 ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '24px' }}>
                  {searchResults.map((product, idx) => (
                    <motion.div 
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Link to={`/products/${product.slug}`} onClick={onClose} style={{ display: 'flex', alignItems: 'center', gap: '24px', padding: '16px', background: 'rgba(255, 249, 239, 0.6)', borderRadius: '16px', border: '1px solid rgba(227,6,19,0.08)', textDecoration: 'none', transition: 'all 0.3s ease', cursor: 'pointer' }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = '#FFF9EF'; e.currentTarget.style.borderColor = 'rgba(227,6,19,0.2)'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(168,0,12,0.06)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255, 249, 239, 0.6)'; e.currentTarget.style.borderColor = 'rgba(227,6,19,0.08)'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
                        <img src={product.image || product.images?.[0]} alt={product.name} style={{ width: '80px', height: '100px', objectFit: 'cover', borderRadius: '8px' }} />
                        <div style={{ flexGrow: 1 }}>
                          <p style={{ color: '#E30613', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>{product.collection}</p>
                          <h4 style={{ color: '#2A0707', fontWeight: 700, fontSize: '1.2rem', marginBottom: '8px', lineHeight: 1.2 }}>{product.name}</h4>
                          <p style={{ color: '#8A6F66', fontSize: '1rem', fontWeight: 500 }}>₹{product.price}</p>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              ) : query.trim() !== '' ? (
                <p style={{ color: '#8A6F66', textAlign: 'center', fontSize: '1.25rem', fontWeight: 300 }}>No results found for "<span style={{ color: '#2A0707', fontWeight: 500 }}>{query}</span>"</p>
              ) : (
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                  <span style={{ color: '#8A6F66', fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center' }}>POPULAR:</span>
                  {['T-Shirt', 'Oversized', 'Hoodie', 'Cricket'].map(term => (
                    <button key={term} onClick={() => setQuery(term)} style={{ background: 'transparent', border: '1px solid rgba(227,6,19,0.15)', borderRadius: '99px', padding: '6px 16px', color: '#2A0707', cursor: 'pointer', transition: 'all 0.2s', fontSize: '0.9rem', fontWeight: 500 }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = '#E30613'; e.currentTarget.style.color = '#FFF9EF'; e.currentTarget.style.borderColor = '#E30613'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#2A0707'; e.currentTarget.style.borderColor = 'rgba(227,6,19,0.15)'; }}>
                      {term}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
