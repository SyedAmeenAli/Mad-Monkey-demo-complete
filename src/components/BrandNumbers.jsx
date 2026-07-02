import { motion } from 'framer-motion';

export default function BrandNumbers() {
  const stats = [
    { num: "10K+", label: "Culture-first customers" },
    { num: "4.9★", label: "Loved by the Monkey Army" },
    { num: "100%", label: "Cotton comfort" },
    { num: "Telugu", label: "First designs" }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section className="brand-numbers-section" style={{ background: '#F2EDE4', padding: '64px 0', borderTop: '1px solid rgba(227, 6, 19, 0.08)' }}>
      <div className="section-inner">
        <motion.h3 
          style={{ textAlign: 'center', color: '#2A0707', marginBottom: '40px', fontSize: '1.2rem', fontWeight: 800, letterSpacing: '2px' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          BUILT FOR THE MAD ONES
        </motion.h3>
        <motion.div 
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx} 
              variants={item}
              style={{ background: '#FFF9EF', padding: '32px', borderRadius: '20px', textAlign: 'center', boxShadow: '0 10px 30px rgba(42,7,7,0.05)', transition: 'transform 0.3s', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
              whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(227,6,19,0.1)' }}
            >
              <h4 style={{ color: '#E30613', fontSize: '3.5rem', fontWeight: 900, marginBottom: '8px', lineHeight: 1 }}>{stat.num}</h4>
              <p style={{ color: '#8A6F66', fontWeight: 600, margin: 0 }}>{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
