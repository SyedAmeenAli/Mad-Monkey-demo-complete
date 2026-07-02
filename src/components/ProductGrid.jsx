import { motion } from 'framer-motion';
import { products } from '../data/products';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';

export default function ProductGrid({ title, subtitle, productsList, viewAllLink }) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const displayProducts = productsList || products;

  return (
    <section className="products-section">
      <div className="section-inner">
        <motion.div 
          className="products-header"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">{title || "NEW DROPS FOR THE MAD ONES"}</h2>
          {subtitle && <p style={{ color: '#8A6F66' }}>{subtitle}</p>}
        </motion.div>
        
        <motion.div 
          className="products-grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {displayProducts.map((product) => (
            <motion.div key={product.id} variants={item}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>

        {viewAllLink && (
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link to={viewAllLink} className="btn-outline" style={{ display: 'inline-block', textDecoration: 'none', border: '1px solid #2A0707', padding: '12px 32px', borderRadius: '30px', fontWeight: 800, color: '#2A0707' }}>
              View Full Collection
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
