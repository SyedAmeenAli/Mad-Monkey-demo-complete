import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

export default function ReturnsPolicy() {
  const [openIndex, setOpenIndex] = useState(0);

  const accordions = [
    { title: "1. Return Window", content: "Returns and exchanges are accepted within 7 days of delivery." },
    { title: "2. Exchange", content: "Size exchange is available, but the product must be couriered from the customer's side to our HQ." },
    { title: "3. Used Products", content: "Used or washed products cannot be returned or exchanged under any circumstances." },
    { title: "4. Damaged / Missing Product", content: "Disputes regarding damaged or missing products must be raised within 72 hours of delivery with unboxing video proof." },
    { title: "5. Non-returnable Items", content: "Phone cases are made to order and cannot be returned or exchanged unless there is a clear manufacturing defect." },
    { title: "6. Courier Reimbursement", content: "For self-shipped returns, a maximum of ₹100 reimbursement will be provided as a store coupon." },
    { title: "7. Cancellation", content: "Order cancellations are only accepted within 2 hours of placing the order." },
    { title: "8. Refund", content: "Refunds will usually be provided in the form of a store coupon unless otherwise specified by the support team." },
    { title: "9. Support", content: "Email: namasthe@madmonkeystore.com | WhatsApp: +91 91105 98995" }
  ];

  const whatsappMessage = encodeURIComponent("Hi Mad Monkey, I need help with a return/exchange. My order ID is: ");
  const whatsappLink = `https://wa.me/919110598995?text=${whatsappMessage}`;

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
          font-size: clamp(2rem, 4vw, 3.5rem);
          font-weight: 950;
          color: #E30613;
          margin-bottom: 16px;
        }
        .policy-header p {
          font-size: 1.2rem;
          color: #8A6F66;
        }

        .accordion-section {
          max-width: 800px;
          margin: 0 auto 80px;
          padding: 0 24px;
        }
        .accordion-item {
          background: #FFF9EF;
          border: 1px solid rgba(227, 6, 19, 0.1);
          border-radius: 16px;
          margin-bottom: 16px;
          overflow: hidden;
        }
        .accordion-header {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px;
          background: transparent;
          border: none;
          cursor: pointer;
          font-size: 1.2rem;
          font-weight: 800;
          color: #2A0707;
          text-align: left;
        }
        .accordion-icon {
          color: #E30613;
          flex-shrink: 0;
        }
        .accordion-content-inner {
          padding: 0 24px 24px;
          color: #8A6F66;
          line-height: 1.6;
        }

        .returns-cta-section {
          text-align: center;
          padding: 0 24px 120px;
        }
        .returns-cta-btn {
          display: inline-block;
          background: #E30613;
          color: #FFF9EF;
          padding: 18px 40px;
          border-radius: 99px;
          font-size: 1.2rem;
          font-weight: 900;
          text-decoration: none;
          transition: background 0.3s ease, transform 0.3s ease;
        }
        .returns-cta-btn:hover {
          background: #A8000C;
          transform: translateY(-2px);
        }
      `}</style>

      <section className="policy-header">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          RETURN & REFUND POLICY
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          Wrong size? Damaged product? We got you.
        </motion.p>
      </section>

      <section className="accordion-section">
        {accordions.map((acc, idx) => (
          <motion.div 
            key={idx} 
            className="accordion-item"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
          >
            <button 
              className="accordion-header"
              onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
            >
              <span>{acc.title}</span>
              <span className="accordion-icon">
                {openIndex === idx ? <Minus size={20} /> : <Plus size={20} />}
              </span>
            </button>
            <AnimatePresence>
              {openIndex === idx && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="accordion-content-inner">
                    {acc.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </section>

      <section className="returns-cta-section">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="returns-cta-btn">
            Start Return on WhatsApp
          </a>
        </motion.div>
      </section>
    </main>
  );
}
