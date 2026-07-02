import { motion } from 'framer-motion';

export default function Reviews() {
  const reviews = [
    {
      name: "Sai K.",
      city: "Hyderabad",
      text: "“Quality is actually good and the Telugu print hits different. First time seeing streetwear that feels this local.”",
      featured: true,
      image: '/assets/categories/1.jpeg'
    },
    {
      name: "Varsha G.",
      city: "Vizag",
      text: "“Finally merch that feels local but looks premium.”",
      featured: false,
      image: '/assets/categories/2.jpeg'
    },
    {
      name: "Rohit M.",
      city: "Vijayawada",
      text: "“The oversized fit is clean. Worth it.”",
      featured: false,
      image: '/assets/categories/4.jpeg'
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="reviews-section">
      <div className="section-inner">
        <motion.div 
          className="section-header text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title" style={{ fontSize: 'clamp(32px, 5vw, 64px)' }}>WORN BY THE MAD ONES</h2>
          <p style={{ color: '#8A6F66', fontSize: '1.2rem', marginTop: '16px' }}>Telugu fits, movie quotes, meme energy — straight from the Monkey Army.</p>
        </motion.div>
        
        <motion.div 
          className="reviews-bento-grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {reviews.map((rev, idx) => (
            <motion.div key={idx} variants={item} className={`review-card ${rev.featured ? 'featured' : ''}`}>
              <div className="review-stars">★★★★★</div>
              <p className="review-text" style={{ fontSize: rev.featured ? '1.5rem' : '1.1rem', fontWeight: 600, color: '#2A0707', margin: '16px 0' }}>{rev.text}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: 'auto' }}>
                <img src={rev.image} alt="" className="review-avatar" />
                <div>
                  <div className="review-name" style={{ fontWeight: 800, color: '#E30613' }}>{rev.name}</div>
                  <div className="review-city" style={{ fontSize: '0.85rem', color: '#8A6F66', fontWeight: 600 }}>{rev.city}</div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Stat Card */}
          <motion.div variants={item} className="review-card stat-card" style={{ background: '#E30613', color: '#FFF9EF', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h3 style={{ fontSize: '3rem', margin: 0, lineHeight: 1 }}>10,000+</h3>
            <p style={{ fontSize: '1.2rem', fontWeight: 800, margin: '8px 0 24px' }}>Happy Monkeys</p>
            <div style={{ background: 'rgba(255, 249, 239, 0.1)', padding: '16px', borderRadius: '12px' }}>
              <span style={{ fontWeight: 800 }}>WhatsApp Support</span>
              <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.8 }}>We're always here to help.</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
