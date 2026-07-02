import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { damping: 50, stiffness: 400 });
  const smoothY = useSpring(mouseY, { damping: 50, stiffness: 400 });

  const teluguX = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
  const teluguY = useTransform(smoothY, [-0.5, 0.5], [-20, 20]);
  
  const videoX = useTransform(smoothX, [-0.5, 0.5], [15, -15]);
  const videoY = useTransform(smoothY, [-0.5, 0.5], [15, -15]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = e.clientX / innerWidth - 0.5;
      const y = e.clientY / innerHeight - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.section 
      className="hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="hero-radial-glow" />
      <div className="hero-inner">
        <motion.div 
          className="hero-left"
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="hero-copy" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', textAlign: 'left' }}>
            <div className="hero-eyebrow">TELUGU DRIP</div>
            <h1 className="hero-title">WEAR<br/>YOUR<br/>CULTURE.</h1>
            <p className="hero-text">
              Premium streetwear built for the mad ones. Authentic designs inspired by local slang and cinema.
            </p>
            <div className="hero-buttons" style={{ display: 'flex', alignItems: 'center', gap: '20px', marginTop: '24px' }}>
              <Link to="/collections/best-sellers" style={{ textDecoration: 'none' }}>
                <motion.div 
                  className="btn btn-primary"
                  style={{ padding: '16px 34px' }}
                  whileHover={{ scale: 1.05, translateY: -4 }}
                  whileTap={{ scale: 0.95 }}
                >
                  SHOP BEST SELLERS
                </motion.div>
              </Link>
              <Link to="/collections/new-arrivals" style={{ textDecoration: 'none' }}>
                <motion.div 
                  className="btn btn-secondary"
                  style={{ padding: '16px 34px' }}
                  whileHover={{ scale: 1.05, translateY: -4 }}
                  whileTap={{ scale: 0.95 }}
                >
                  EXPLORE NEW DROPS
                </motion.div>
              </Link>
            </div>
          </div>
        </motion.div>

        <div className="hero-center">
          <motion.div 
            className="hero-model-area"
            style={{ x: teluguX, y: teluguY }}
          >
            {/* Secondary Telugu Texture */}
            <div className="hero-telugu-bg" style={{ opacity: 0.05 }}>
              <span>మాడ్ మంకీ</span>
              <span>తెలుగు డ్రిప్ | మన భాష మన గౌరవం</span>
              <span>సినిమా మాటలు | లోకల్ స్వాగ్</span>
            </div>

            {/* Primary Brand Masthead */}
            <div className="hero-bg-brand">
              <span className="line1">MAD</span>
              <span className="line2">MONKEY</span>
            </div>
            
            <motion.div 
              className="hero-model-video-container"
              style={{ x: videoX, y: videoY }}
            >
              <video className="hero-model-video" autoPlay muted loop playsInline preload="metadata">
                <source src="/videos/mad-monkey-no-bg-2.webm" type="video/webm" />
                <source src="/videos/mad-monkey-no-bg-2.mp4" type="video/mp4" />
              </video>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          className="hero-right"
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div>
            <div className="hero-stat">10K+</div>
            <div className="hero-stat-label">Happy Monkeys</div>
          </div>
          <div>
            <div className="hero-stat">4.9</div>
            <div className="hero-stat-label">Star Rating</div>
          </div>
          <div className="hero-socials">
            <a href="#">Insta</a>
            <a href="#">X (Twitter)</a>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
