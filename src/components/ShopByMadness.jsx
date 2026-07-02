import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function ShopByMadness() {
  const categories = [
    { title: "T-Shirts", slug: "unisex-tees", path: "/collections/unisex-tees", image: '/assets/categories/1.jpeg' },
    { title: "Oversized", slug: "oversized-tees", path: "/collections/oversized-tees", image: '/assets/categories/2.jpeg' },
    { title: "Hoodies", slug: "hoodies", path: "/collections/hoodies", image: '/assets/categories/3.jpeg' },
    { title: "Telugu Minimals", slug: "telugu-minimals", path: "/collections/telugu-minimals", image: '/assets/categories/4.jpeg' },
    { title: "Cricket", slug: "cricket", path: "/collections/cricket", image: '/assets/categories/5.jpeg' },
    { title: "Movie Dialogues", slug: "movie-dialogues", path: "/collections/movie-dialogues", image: '/assets/categories/6.jpeg' },
    { title: "Accessories", slug: "accessories", path: "/collections/accessories", image: '/assets/categories/7.jpeg' },
    { title: "Best Sellers", slug: "best-sellers", path: "/collections/best-sellers", image: '/assets/categories/8.jpeg' }
  ];

  const classMap = {
    "T-Shirts": "large",
    "Oversized": "large",
    "Hoodies": "normal",
    "Telugu Minimals": "normal",
    "Cricket": "normal",
    "Movie Dialogues": "normal",
    "Accessories": "wide",
    "Best Sellers": "wide"
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section className="shop-by-madness-section">
      <div className="shop-by-madness-inner">
        <h2 className="section-title">SHOP BY MADNESS</h2>
        <motion.div 
          className="category-bento-grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {categories.map((cat, idx) => {
            const bentoClass = classMap[cat.title] || "normal";
            return (
              <motion.div key={idx} variants={item} className={`category-card ${bentoClass}`}>
                <img src={cat.image} alt={cat.title} />
                <Link to={cat.path} aria-label={cat.title} style={{ display: 'block', width: '100%', height: '100%', position: 'absolute', inset: 0, zIndex: 4 }}></Link>
                <div className="category-card-content">
                  <h3>{cat.title} <span className="category-arrow">→</span></h3>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
