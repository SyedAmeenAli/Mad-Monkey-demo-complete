import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { X, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CartDrawer() {
  const { isCartOpen, setIsCartOpen, cartItems, updateQty, removeFromCart, getCartTotal } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div 
            className="cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(42, 7, 7, 0.4)', zIndex: 100 }}
          />
          <motion.div 
            className="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{ 
              position: 'fixed', top: 0, right: 0, bottom: 0, width: '100%', maxWidth: '420px', 
              background: '#FFF9EF', zIndex: 101, display: 'flex', flexDirection: 'column',
              boxShadow: '-20px 0 60px rgba(168, 0, 12, 0.1)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px', background: '#E30613', color: '#FFF9EF' }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 900 }}>YOUR CART ({cartItems.reduce((a,c)=>a+c.qty, 0)})</h2>
              <button onClick={() => setIsCartOpen(false)} style={{ background: 'none', border: 'none', color: '#FFF9EF', cursor: 'pointer' }}>
                <X size={24} />
              </button>
            </div>

            <div style={{ flexGrow: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {cartItems.length === 0 ? (
                <div style={{ textAlign: 'center', color: '#8A6F66', marginTop: '40px' }}>
                  <p style={{ marginBottom: '20px' }}>Your cart is empty.</p>
                  <button className="btn-secondary" style={{ padding: '12px 24px', cursor: 'pointer' }} onClick={() => setIsCartOpen(false)}>Continue Shopping</button>
                </div>
              ) : (
                cartItems.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '16px', borderBottom: '1px solid rgba(227, 6, 19, 0.1)', paddingBottom: '16px' }}>
                    <div style={{ width: '80px', height: '100px', background: '#F2EDE4', borderRadius: '8px', overflow: 'hidden' }}>
                      <img src={item.product.image} alt={item.product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ flexGrow: 1 }}>
                      <h4 style={{ color: '#3A0507', fontWeight: 800, fontSize: '0.9rem', marginBottom: '4px' }}>{item.product.name}</h4>
                      <div style={{ color: '#8A6F66', fontSize: '0.8rem', marginBottom: '8px' }}>Size: {item.size}</div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#F2EDE4', borderRadius: '999px', padding: '2px 8px' }}>
                          <button onClick={() => updateQty(item.product.id, item.size, item.qty - 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#E30613' }}>-</button>
                          <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#3A0507' }}>{item.qty}</span>
                          <button onClick={() => updateQty(item.product.id, item.size, item.qty + 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#E30613' }}>+</button>
                        </div>
                        <span style={{ color: '#E30613', fontWeight: 900 }}>₹{item.product.price * item.qty}</span>
                      </div>
                    </div>
                    <button onClick={() => removeFromCart(item.product.id, item.size)} style={{ background: 'none', border: 'none', color: '#8A6F66', cursor: 'pointer', alignSelf: 'flex-start' }}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div style={{ padding: '24px', background: '#F2EDE4', borderTop: '1px solid rgba(227, 6, 19, 0.1)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '1.2rem', fontWeight: 900, color: '#3A0507' }}>
                  <span>SUBTOTAL</span>
                  <span style={{ color: '#E30613' }}>₹{getCartTotal()}</span>
                </div>
                <p style={{ fontSize: '0.8rem', color: '#8A6F66', marginBottom: '20px' }}>Shipping & taxes calculated at checkout. Use code <strong>BONIKOTTU</strong> for 10% off!</p>
                <Link to="/cart" onClick={() => setIsCartOpen(false)} className="btn-primary" style={{ width: '100%', padding: '16px' }}>
                  CHECKOUT
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
