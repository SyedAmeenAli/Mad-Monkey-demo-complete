import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';

export default function Cart() {
  const { cartItems, updateQty, removeFromCart, getCartTotal } = useCart();

  return (
    <div className="cart-page" style={{ paddingTop: '140px', minHeight: '100vh', background: '#F2EDE4', paddingBottom: '100px' }}>
      <div className="section-inner" style={{ maxWidth: '1000px' }}>
        <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 950, color: '#A8000C', marginBottom: '40px', textAlign: 'center' }}>
          YOUR CART
        </h1>

        {cartItems.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px', background: '#FFF9EF', borderRadius: '24px', border: '1px solid rgba(227,6,19,0.1)' }}>
            <p style={{ fontSize: '1.2rem', color: '#8A6F66', marginBottom: '24px' }}>Your cart is empty.</p>
            <Link to="/shop" className="btn btn-primary" style={{ display: 'inline-block' }}>CONTINUE SHOPPING</Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '40px', alignItems: 'start' }}>
            
            <div style={{ background: '#FFF9EF', borderRadius: '24px', padding: '32px', border: '1px solid rgba(227,6,19,0.1)' }}>
              {cartItems.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '24px', paddingBottom: '24px', marginBottom: '24px', borderBottom: '1px solid rgba(227,6,19,0.1)' }}>
                  <div style={{ width: '120px', aspectRatio: '4/5', background: '#F2EDE4', borderRadius: '12px', overflow: 'hidden' }}>
                    <img src={item.product.image} alt={item.product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ flexGrow: 1 }}>
                    <h3 style={{ color: '#2A0707', fontWeight: 800, fontSize: '1.2rem', marginBottom: '8px' }}>{item.product.name}</h3>
                    <p style={{ color: '#8A6F66', marginBottom: '16px' }}>Size: {item.size}</p>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', background: '#F2EDE4', borderRadius: '999px', padding: '4px 12px' }}>
                        <button onClick={() => updateQty(item.product.id, item.size, item.qty - 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#E30613', fontWeight: 900, fontSize: '1.2rem' }}>-</button>
                        <span style={{ fontSize: '1rem', fontWeight: 800, color: '#3A0507' }}>{item.qty}</span>
                        <button onClick={() => updateQty(item.product.id, item.size, item.qty + 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#E30613', fontWeight: 900, fontSize: '1.2rem' }}>+</button>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                        <span style={{ color: '#E30613', fontWeight: 900, fontSize: '1.2rem' }}>₹{item.product.price * item.qty}</span>
                        <button onClick={() => removeFromCart(item.product.id, item.size)} style={{ background: 'none', border: 'none', color: '#8A6F66', cursor: 'pointer' }}>
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: '#FFF9EF', borderRadius: '24px', padding: '32px', border: '1px solid rgba(227,6,19,0.1)', position: 'sticky', top: '140px' }}>
              <h3 style={{ color: '#2A0707', fontWeight: 900, marginBottom: '24px' }}>ORDER SUMMARY</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', color: '#8A6F66' }}>
                <span>Subtotal</span>
                <span>₹{getCartTotal()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', color: '#8A6F66', borderBottom: '1px solid rgba(227,6,19,0.1)', paddingBottom: '24px' }}>
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '32px', color: '#2A0707', fontWeight: 900, fontSize: '1.5rem' }}>
                <span>Total</span>
                <span style={{ color: '#E30613' }}>₹{getCartTotal()}</span>
              </div>
              <button className="btn btn-primary" style={{ width: '100%', marginBottom: '16px' }}>CHECKOUT</button>
              <p style={{ textAlign: 'center', color: '#8A6F66', fontSize: '0.85rem' }}>Secure checkout powered by Razorpay</p>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
