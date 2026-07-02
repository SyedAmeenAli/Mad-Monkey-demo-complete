import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import PixelatedImageTrail from "./PixelatedImageTrail";

export default function EditorialSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const posterY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const trailImages = [
    "/trail-images/image1.jpg",
    "/trail-images/image2.jpg",
    "/trail-images/image3.jpg",
    "/trail-images/image4.jpg"
  ];

  return (
    <section className="editorial" ref={ref}>
      <div className="section-inner">
        <div className="editorial-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="editorial-eyebrow">FROM MEME TO MERCH</div>
            <h2 className="editorial-title">TELUGU CULTURE,<br/>STITCHED LOUD.</h2>
            <p className="editorial-text">
              From Hyderabad to Dallas, streetwear that carries Telugu culture globally. Every quote, print, and drop is inspired by Tollywood, viral memes, and local slang that define our generation.
            </p>
            <p className="editorial-quote">
              “Built for the ones who quote movies like scripture.”
            </p>
            <div className="editorial-buttons">
              <Link to="/about" style={{ textDecoration: 'none' }}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn btn-primary">READ OUR STORY</motion.div>
              </Link>
              <Link to="/madsquad" style={{ textDecoration: 'none' }}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn btn-outline">EXPLORE MADSQUAD</motion.div>
              </Link>
            </div>
          </motion.div>
          <motion.div 
            className="editorial-poster-trail-wrap"
            style={{ y: posterY }}
          >
            <img src="/assets/poster.jpeg" alt="Mad Monkey Collection" className="editorial-poster-img" />
            <div className="poster-overlay-text">
              <span className="overlay-eyebrow">URBAN MASS HYPE</span>
              <span className="overlay-main">COLLECTION 01</span>
            </div>

            <PixelatedImageTrail
              images={trailImages}
              slices={6}
              imageSize={190}
              spawnThreshold={28}
              smoothing={0.28}
              config={{
                imageLifespan: 1300,
                inDuration: 240,
                outDuration: 560,
                staggerIn: 10,
                staggerOut: 8,
                slideDuration: 1000,
                slideEasing: "cubic-bezier(0.16, 1, 0.3, 1)",
                easing: "cubic-bezier(0.16, 1, 0.3, 1)"
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
