import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function MadSquad() {
  const squadCards = [
    { title: "Movie Quoters", copy: "For those who speak strictly in Tollywood dialogues.", img: "/products/raw/colour 1 (5).jpg" },
    { title: "Meme Lords", copy: "Internet culture meets streetwear fits.", img: "/products/raw/colour 1 (11).jpg" },
    { title: "Cricket Batch", copy: "Bleed blue, scream loud, wear it proud.", img: "/products/raw/colour 1 (25).jpg" },
    { title: "Telugu Drip Gang", copy: "Elevating local typography to global streetwear.", img: "/products/raw/colour 1 (30).jpg" }
  ];

  const communityImages = [
    "/products/raw/colour 1 (2).jpg",
    "/products/raw/colour 1 (8).jpg",
    "/products/raw/colour 1 (14).jpg",
    "/products/raw/colour 1 (18).jpg",
    "/products/raw/colour 1 (22).jpg",
    "/products/raw/colour 1 (28).jpg",
    "/products/raw/colour 1 (33).jpg",
    "/products/raw/colour 1 (40).jpg"
  ];

  return (
    <main className="madsquad-page">
      <style>{`
        .madsquad-page {
          padding-top: 100px;
          background: #F2EDE4;
          color: #2A0707;
          min-height: 100vh;
        }
        .madsquad-hero {
          text-align: center;
          padding: 80px 24px;
          max-width: 900px;
          margin: 0 auto;
        }
        .madsquad-hero h1 {
          font-size: clamp(3rem, 8vw, 6rem);
          font-weight: 950;
          color: #E30613;
          line-height: 0.9;
          margin-bottom: 24px;
          letter-spacing: -0.04em;
        }
        .madsquad-hero p {
          font-size: clamp(1.2rem, 3vw, 1.5rem);
          color: #8A6F66;
          margin-bottom: 40px;
          font-weight: 500;
        }
        .madsquad-actions {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }
        .madsquad-btn {
          padding: 16px 32px;
          border-radius: 99px;
          font-weight: 800;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        .madsquad-btn-primary {
          background: #E30613;
          color: #FFF9EF;
        }
        .madsquad-btn-primary:hover {
          background: #A8000C;
          transform: translateY(-2px);
        }
        .madsquad-btn-outline {
          background: transparent;
          border: 2px solid #E30613;
          color: #E30613;
        }
        .madsquad-btn-outline:hover {
          background: rgba(227, 6, 19, 0.1);
          transform: translateY(-2px);
        }

        .squad-grid-section {
          padding: 60px 24px;
          max-width: 1440px;
          margin: 0 auto;
        }
        .squad-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
        }
        .squad-card {
          background: #FFF9EF;
          border-radius: 24px;
          overflow: hidden;
          position: relative;
          transition: transform 0.4s ease, box-shadow 0.4s ease;
          border: 1px solid rgba(227, 6, 19, 0.05);
        }
        .squad-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(227, 6, 19, 0.15);
        }
        .squad-card::after {
          content: '';
          position: absolute;
          inset: 0;
          box-shadow: inset 0 0 0 0px rgba(227, 6, 19, 0);
          transition: box-shadow 0.4s ease;
          border-radius: 24px;
          pointer-events: none;
        }
        .squad-card:hover::after {
          box-shadow: inset 0 0 0 2px rgba(227, 6, 19, 0.3);
        }
        .squad-card img {
          width: 100%;
          aspect-ratio: 4/5;
          object-fit: cover;
        }
        .squad-card-content {
          padding: 24px;
        }
        .squad-card h3 {
          font-size: 1.5rem;
          font-weight: 900;
          color: #2A0707;
          margin-bottom: 8px;
        }
        .squad-card p {
          color: #8A6F66;
          line-height: 1.5;
        }

        .community-strip-section {
          padding: 80px 0;
          overflow: hidden;
        }
        .community-strip {
          display: flex;
          gap: 20px;
          padding: 0 24px;
          overflow-x: auto;
          scrollbar-width: none;
        }
        .community-strip::-webkit-scrollbar {
          display: none;
        }
        .community-img {
          min-width: 280px;
          height: 380px;
          border-radius: 20px;
          object-fit: cover;
          flex-shrink: 0;
          background: #FFF9EF;
        }

        .madsquad-final-cta {
          text-align: center;
          padding: 100px 24px 140px;
        }
        .madsquad-final-cta h2 {
          font-size: clamp(2.5rem, 6vw, 4rem);
          font-weight: 950;
          color: #2A0707;
          margin-bottom: 32px;
          letter-spacing: -0.02em;
        }
      `}</style>

      <section className="madsquad-hero">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          JOIN THE MADSQUAD
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          For movie quoters, meme lords, cricket screamers, and Telugu culture-first fits.
        </motion.p>
        <motion.div 
          className="madsquad-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link to="/collections/best-sellers" className="madsquad-btn madsquad-btn-primary">Shop Best Sellers</Link>
          <Link to="/collections/new-arrivals" className="madsquad-btn madsquad-btn-outline">Explore New Drops</Link>
        </motion.div>
      </section>

      <section className="squad-grid-section">
        <div className="squad-grid">
          {squadCards.map((card, idx) => (
            <motion.div 
              key={idx}
              className="squad-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <img src={card.img} alt={card.title} />
              <div className="squad-card-content">
                <h3>{card.title}</h3>
                <p>{card.copy}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="community-strip-section">
        <div className="community-strip">
          {communityImages.map((img, idx) => (
            <img key={idx} src={img} alt={`Community ${idx}`} className="community-img" />
          ))}
        </div>
      </section>

      <section className="madsquad-final-cta">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          WEAR YOUR CULTURE.<br />JOIN THE MADNESS.
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Link to="/shop" className="madsquad-btn madsquad-btn-primary" style={{ padding: '20px 48px', fontSize: '1.2rem' }}>
            Start Shopping
          </Link>
        </motion.div>
      </section>

    </main>
  );
}
