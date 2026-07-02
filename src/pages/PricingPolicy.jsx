import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function PricingPolicy() {
  const pricingTiers = [
    { title: "Regular T-Shirts", price: "Mostly ₹599", mrp: "MRP ₹699", desc: "Everyday Telugu streetwear fits.", link: "/collections/unisex-tees" },
    { title: "Oversized Tees", price: "₹749 – ₹899", desc: "Premium drop shoulders with heavy GSM.", link: "/collections/oversized-tees" },
    { title: "Hoodies", price: "Mostly ₹999", mrp: "MRP ₹1299", desc: "Cozy winter layers with loud graphics.", link: "/collections/hoodies" },
    { title: "Cricket Tees", price: "₹599", desc: "Bleed blue in authentic Telugu style.", link: "/collections/cricket" },
    { title: "Cricket Hoodies", price: "₹999", desc: "Support the boys in blue comfortably.", link: "/collections/cricket" },
    { title: "Accessories", price: "From ₹399", desc: "Caps, totes, and add-ons.", link: "/collections/accessories" }
  ];

  return (
    <main className="policy-page">
      <style>{`
        .policy-header {
          text-align: center;
          padding: 140px 24px 60px;
          max-width: 800px;
          margin: 0 auto;
        }
        .policy-header h1 {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 950;
          color: #E30613;
          margin-bottom: 16px;
        }
        .policy-header p {
          font-size: 1.2rem;
          color: #8A6F66;
        }
        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px 80px;
        }
        .pricing-card {
          background: #FFF9EF;
          border-radius: 24px;
          padding: 32px;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border: 1px solid rgba(227, 6, 19, 0.05);
          display: flex;
          flex-direction: column;
        }
        .pricing-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(168, 0, 12, 0.08);
        }
        .pricing-title {
          font-size: 1.4rem;
          font-weight: 900;
          color: #2A0707;
          margin-bottom: 16px;
        }
        .pricing-price {
          font-size: 2rem;
          font-weight: 950;
          color: #E30613;
          margin-bottom: 8px;
        }
        .pricing-mrp {
          font-size: 0.9rem;
          color: #8A6F66;
          text-decoration: line-through;
          margin-bottom: 16px;
          display: block;
        }
        .pricing-desc {
          color: #8A6F66;
          margin-bottom: 32px;
          line-height: 1.6;
          flex: 1;
        }
        .pricing-btn {
          display: inline-block;
          text-align: center;
          padding: 14px 24px;
          border-radius: 99px;
          background: rgba(227, 6, 19, 0.1);
          color: #E30613;
          font-weight: 800;
          text-decoration: none;
          transition: background 0.3s ease;
        }
        .pricing-card:hover .pricing-btn {
          background: #E30613;
          color: #FFF9EF;
        }
        .pricing-disclaimer {
          text-align: center;
          padding: 0 24px 100px;
          color: #8A6F66;
          font-style: italic;
          max-width: 600px;
          margin: 0 auto;
        }
      `}</style>

      <section className="policy-header">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          PRICING POLICY
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          Fair prices for loud Telugu culture.
        </motion.p>
      </section>

      <section className="pricing-grid">
        {pricingTiers.map((tier, idx) => (
          <motion.div 
            key={idx}
            className="pricing-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + (idx * 0.1) }}
          >
            <h3 className="pricing-title">{tier.title}</h3>
            <div>
              <span className="pricing-price">{tier.price}</span>
              {tier.mrp && <span className="pricing-mrp">{tier.mrp}</span>}
            </div>
            <p className="pricing-desc">{tier.desc}</p>
            <Link to={tier.link} className="pricing-btn">Shop {tier.title}</Link>
          </motion.div>
        ))}
      </section>

      <div className="pricing-disclaimer">
        * Prices may vary by collection, drop, fabric, design complexity, and active offers.
      </div>
    </main>
  );
}
