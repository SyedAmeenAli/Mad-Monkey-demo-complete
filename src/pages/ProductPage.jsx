import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ShieldCheck, Truck, MessageCircle } from 'lucide-react';

export default function ProductPage() {
  const { slug } = useParams();
  const { addToCart } = useCart();
  
  const product = products.find(p => p.slug === slug);
  
  if (!product) {
    return (
      <main className="product-page" style={{ paddingTop: '140px', minHeight: '100vh', background: '#F2EDE4', textAlign: 'center' }}>
        <h1 style={{ color: '#A8000C', marginBottom: '24px' }}>Product not found</h1>
        <Link to="/shop" className="btn btn-primary" style={{ display: 'inline-block' }}>Back to shop</Link>
      </main>
    );
  }
  
  const [selectedImage, setSelectedImage] = useState(product.images?.[0] || product.image);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);

  const { scrollY } = useScroll();
  const bgTextY = useTransform(scrollY, [0, 1000], [0, 120]);
  const mainImgY = useTransform(scrollY, [0, 1000], [0, 40]);
  const thumbsY = useTransform(scrollY, [0, 1000], [0, 20]);

  const galleryImages = product.images?.length ? [...product.images] : (product.image ? [product.image] : []);
  while (galleryImages.length > 0 && galleryImages.length < 4) {
    galleryImages.push(galleryImages[galleryImages.length - 1]);
  }

  return (
    <main className="product-detail-page">
      <section className="product-parallel-layout">

        
        {/* LEFT: Storytelling */}
        <aside className="product-left-sticky">
          <div className="editorial-eyebrow">FROM MEME TO MERCH</div>
          <h1 style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 950, color: '#2A0707', lineHeight: 1, marginBottom: '24px', letterSpacing: '-0.04em' }}>
            {product.name}
          </h1>
          {product.memeMeaning && (
            <p style={{ fontSize: '1.2rem', color: '#E30613', fontStyle: 'italic', fontWeight: 600, marginBottom: '24px' }}>
              “{product.memeMeaning}”
            </p>
          )}
          <p style={{ color: '#8A6F66', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '32px' }}>
            {product.description}
          </p>
          
          <div style={{ marginBottom: '32px' }}>
            <h4 style={{ color: '#3A0507', fontWeight: 800, marginBottom: '12px' }}>Details:</h4>
            <ul style={{ color: '#8A6F66', paddingLeft: '20px', lineHeight: 1.8 }}>
              <li>{product.fabric}</li>
              {product.gsm && <li>{product.gsm}</li>}
              <li>{product.fit}</li>
              <li>Screen printed Telugu artwork</li>
              <li>Made for everyday streetwear</li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ color: '#3A0507', fontWeight: 800, marginBottom: '12px' }}>Care:</h4>
            <ul style={{ color: '#8A6F66', paddingLeft: '20px', lineHeight: 1.8 }}>
              <li>Machine wash cold</li>
              <li>Do not bleach</li>
              <li>Dry inside out</li>
              <li>Iron inside out</li>
            </ul>
          </div>
        </aside>

        {/* CENTER: Visuals */}
        <section className="product-center-gallery">
          {galleryImages.map((image, index) => (
            <div className="product-large-panel" key={`${image}-${index}`}>
              <img src={image} alt={`${product.name} ${index + 1}`} />
            </div>
          ))}
        </section>

        {/* RIGHT: Buying Panel */}
        <aside className="product-right-sticky">
          <div style={{ marginBottom: '24px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#E30613', marginBottom: '8px' }}>
              ₹{product.price}
            </h2>
            {product.oldPrice && (
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <span style={{ color: '#8A6F66', textDecoration: 'line-through' }}>MRP ₹{product.oldPrice}</span>
                <span style={{ background: 'rgba(227, 6, 19, 0.1)', color: '#A8000C', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 800 }}>
                  Save ₹{product.oldPrice - product.price}
                </span>
              </div>
            )}
          </div>

          <div style={{ background: '#F2EDE4', border: '1px dashed rgba(227, 6, 19, 0.3)', padding: '16px', borderRadius: '12px', marginBottom: '32px' }}>
            <strong style={{ color: '#3A0507', display: 'block', marginBottom: '4px' }}>Offer:</strong>
            <span style={{ color: '#8A6F66', fontSize: '0.9rem' }}>Get 10% off on FIRST purchase. Use code <strong style={{color: '#E30613'}}>BONIKOTTU</strong>.</span>
          </div>

          <div style={{ marginBottom: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <h4 style={{ color: '#3A0507', fontWeight: 800 }}>Size:</h4>
              <Link to="/size-guide" style={{ color: '#8A6F66', fontSize: '0.85rem', textDecoration: 'underline' }}>Size Guide</Link>
            </div>
            <div className="size-options">
              {product.sizes.map(size => (
                <button 
                  key={size}
                  className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '32px' }}>
            <h4 style={{ color: '#3A0507', fontWeight: 800, marginBottom: '12px' }}>Quantity:</h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', background: '#F2EDE4', width: 'fit-content', borderRadius: '999px', padding: '4px' }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ background: 'none', border: 'none', width: '32px', height: '32px', cursor: 'pointer', fontWeight: 900, fontSize: '1.2rem', color: '#E30613' }}>-</button>
              <span style={{ fontWeight: 800, width: '20px', textAlign: 'center', color: '#2A0707' }}>{qty}</span>
              <button onClick={() => setQty(qty + 1)} style={{ background: 'none', border: 'none', width: '32px', height: '32px', cursor: 'pointer', fontWeight: 900, fontSize: '1.2rem', color: '#E30613' }}>+</button>
            </div>
          </div>

          <div className="action-buttons" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <button 
              className="btn-primary"
              style={{ width: '100%', padding: '16px', border: 'none', cursor: 'pointer' }}
              onClick={() => addToCart(product, selectedSize, qty)}
            >
              ADD TO CART
            </button>
            <button 
              className="btn-secondary"
              style={{ width: '100%', padding: '16px', cursor: 'pointer' }}
            >
              BUY NOW
            </button>
          </div>

          <div style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', color: '#8A6F66', fontSize: '0.9rem' }}>
              <ShieldCheck size={20} color="#E30613" /> 100% Cotton Comfort
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', color: '#8A6F66', fontSize: '0.9rem' }}>
              <Truck size={20} color="#E30613" /> {product.shippingNote}
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', color: '#8A6F66', fontSize: '0.9rem' }}>
              <MessageCircle size={20} color="#E30613" /> WhatsApp Support Available
            </div>
          </div>

        </aside>

      </section>

      <div className="mobile-sticky-cart">
        <button className="add-to-cart-btn" style={{ margin: 0 }} onClick={() => addToCart(product, selectedSize, qty)}>
          ADD TO CART - ₹{product.price}
        </button>
      </div>

    </main>
  );
}
