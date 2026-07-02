import { motion } from 'framer-motion';
import { useState } from 'react';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const [liked, setLiked] = useState(false);
  const { addToCart } = useCart();

  return (
    <article className="product-card group">
      <Link to={`/products/${product.slug}`} className="product-card-link" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
        <div className="product-card-image">
          {product.badge && <span className="product-badge" style={{ zIndex: 10 }}>{product.badge}</span>}
          <button 
            className="wishlist-btn" 
            style={{ zIndex: 10 }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setLiked(!liked);
            }}
          >
            <Heart fill={liked ? "#E30613" : "transparent"} color={liked ? "#E30613" : "#2A0707"} size={16} />
          </button>
          <img className="primary-img" src={product.image || product.images?.[0]} alt={product.name} />
          {product.images?.[1] && (
            <img className="secondary-img" src={product.images[1]} alt={product.name} />
          )}
        </div>
        <div className="product-body">
          <div className="product-meta-top">
            <div className="product-cat">{product.category}</div>
          </div>
          <h3 className="product-name">{product.name}</h3>
          <div className="product-rating" style={{ color: '#8A6F66', fontSize: '0.8rem', letterSpacing: '2px', marginBottom: '8px' }}>★★★★★</div>
          <div className="product-price-row">
            <span className="product-price">₹{product.price}</span>
            {product.oldPrice && <span className="product-old-price">₹{product.oldPrice}</span>}
          </div>
        </div>
      </Link>
      <div className="product-actions" style={{ padding: '0 16px 16px', position: 'relative', zIndex: 2 }}>
        <button 
          className="quick-add"
          style={{ width: '100%', cursor: 'pointer' }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            addToCart({ ...product, qty: 1 });
          }}
        >
          Quick Add
        </button>
      </div>
    </article>
  );
}
