import { motion } from 'framer-motion';

export default function BrandStatement({ text, bg = "#FAF6EE" }) {
  return (
    <section style={{ background: bg, padding: '80px 0', overflow: 'hidden' }}>
      <div className="section-inner" style={{ textAlign: 'center' }}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ 
            fontSize: 'clamp(32px, 5vw, 64px)', 
            fontWeight: 950, 
            letterSpacing: '-0.04em', 
            color: '#E30613', 
            margin: 0,
            lineHeight: 1.1
          }}
        >
          {text}
        </motion.h2>
      </div>
    </section>
  );
}
