import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Package, Clock, MapPin, AlertCircle, PhoneCall } from 'lucide-react';

export default function ShippingPolicy() {
  const policyCards = [
    { icon: <Truck size={32} />, title: "Shipping Charges", desc: "Free prepaid shipping where applicable. COD charges ₹70 if applicable." },
    { icon: <Package size={32} />, title: "Dispatch Timeline", desc: "Orders usually ship in 3–4 business days." },
    { icon: <Clock size={32} />, title: "Delivery Timeline", desc: "Delivery usually takes 8–12 business days after dispatch." },
    { icon: <MapPin size={32} />, title: "Tracking", desc: "Tracking details are shared via email/SMS after dispatch." },
    { icon: <AlertCircle size={32} />, title: "Delays", desc: "Delivery timelines may change due to courier delays, holidays, or high order volume." },
    { icon: <PhoneCall size={32} />, title: "Support", desc: "Email: namasthe@madmonkeystore.com | WhatsApp: +91 91105 98995" }
  ];

  const timelineSteps = [
    "Ordered", "Packed", "Shipped", "Out for Delivery", "Delivered"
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

        .timeline-section {
          max-width: 1000px;
          margin: 0 auto 80px;
          padding: 40px 24px;
          background: #FFF9EF;
          border-radius: 24px;
          border: 1px dashed rgba(227, 6, 19, 0.2);
        }
        .timeline-wrapper {
          display: flex;
          justify-content: space-between;
          position: relative;
          align-items: center;
        }
        .timeline-wrapper::before {
          content: '';
          position: absolute;
          top: 24px;
          left: 40px;
          right: 40px;
          height: 2px;
          background: rgba(227, 6, 19, 0.2);
          z-index: 1;
        }
        .timeline-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 2;
          flex: 1;
        }
        .step-circle {
          width: 48px;
          height: 48px;
          background: #F2EDE4;
          border: 2px solid #E30613;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 900;
          color: #E30613;
          margin-bottom: 16px;
        }
        .step-label {
          font-weight: 800;
          color: #2A0707;
          text-align: center;
        }

        @media (max-width: 768px) {
          .timeline-wrapper {
            flex-direction: column;
            align-items: flex-start;
            gap: 32px;
          }
          .timeline-wrapper::before {
            top: 0;
            bottom: 0;
            left: 24px;
            width: 2px;
            height: 100%;
            right: auto;
          }
          .timeline-step {
            flex-direction: row;
            gap: 24px;
            width: 100%;
          }
          .step-circle {
            margin-bottom: 0;
          }
        }

        .policy-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px 100px;
        }
        .policy-card {
          background: #FFF9EF;
          border-radius: 24px;
          padding: 32px;
          border: 1px solid rgba(227, 6, 19, 0.05);
          display: flex;
          gap: 24px;
          align-items: flex-start;
          transition: transform 0.3s ease;
        }
        .policy-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(168, 0, 12, 0.05);
        }
        .policy-card-icon {
          color: #E30613;
          background: rgba(227, 6, 19, 0.1);
          padding: 16px;
          border-radius: 16px;
        }
        .policy-card-content h3 {
          font-size: 1.2rem;
          font-weight: 900;
          color: #2A0707;
          margin-bottom: 8px;
        }
        .policy-card-content p {
          color: #8A6F66;
          line-height: 1.6;
        }
      `}</style>

      <section className="policy-header">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          SHIPPING POLICY
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          From Mad Monkey to your doorstep.
        </motion.p>
      </section>

      <section className="timeline-section">
        <div className="timeline-wrapper">
          {timelineSteps.map((step, idx) => (
            <motion.div 
              className="timeline-step" 
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + (idx * 0.1) }}
            >
              <div className="step-circle">{idx + 1}</div>
              <div className="step-label">{step}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="policy-grid">
        {policyCards.map((card, idx) => (
          <motion.div 
            key={idx}
            className="policy-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
          >
            <div className="policy-card-icon">
              {card.icon}
            </div>
            <div className="policy-card-content">
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          </motion.div>
        ))}
      </section>

    </main>
  );
}
