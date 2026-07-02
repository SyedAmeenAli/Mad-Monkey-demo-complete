import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, AlertCircle } from 'lucide-react';

const termsData = [
  { id: 'ordering', title: '1. Ordering', content: 'When you place an order on the Mad Monkey website, you are offering to buy the product(s) at the price set out at the time of order. We reserve the right to reject any order. Once an order is placed, you will receive an email confirmation. This email is an acknowledgment, not an acceptance of your order.' },
  { id: 'conformity', title: '2. Conformity of Goods', content: 'We take every care to ensure that the description and specification of our products are correct. However, specifications and descriptions on the website are not intended to be binding and are intended only to give a general description of the products. Furthermore, while the color reproduction of the products is a close representation, we cannot accept any responsibility for any variation in color caused by the browser software or computer system used to view the products.' },
  { id: 'delivery', title: '3. Delivery', content: 'We aim to deliver your products by the estimated delivery date set out in the acceptance email. If we are unable to meet the estimated delivery date because of an event outside our control, we will contact you with a revised estimated delivery date. Delivery will be completed when we deliver the products to the address you gave us.' },
  { id: 'pricing', title: '4. Pricing & Availability', content: 'All prices are inclusive of GST. Delivery costs will be charged in addition; such additional charges are clearly displayed where applicable and included in the Total Cost. We reserve the right to change prices and availability without notice.' },
  { id: 'offers', title: '5. Offers', content: 'Promotional offers, discount codes, and coupons are subject to specific terms and conditions. Only one discount code can be used per order unless stated otherwise. We reserve the right to withdraw or cancel offers at any time.' },
  { id: 'payment', title: '6. Payment', content: 'We accept payment via major credit cards, debit cards, UPI, and Cash on Delivery (where applicable). Your payment card will be debited upon completion of checkout. We use a secure encrypted connection to process all transactions.' },
  { id: 'contact', title: '7. Contact', content: 'For any legal or terms-related queries, please reach out to us at namasthe@madmonkeystore.com. We are available Monday to Saturday, 10 AM to 6 PM.' }
];

export default function TermsConditions() {
  const [activeTab, setActiveTab] = useState(termsData[0].id);
  const [openAccordion, setOpenAccordion] = useState(termsData[0].id);

  const handleNavClick = (id) => {
    setActiveTab(id);
    setOpenAccordion(id);
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const toggleAccordion = (id) => {
    setOpenAccordion(openAccordion === id ? null : id);
    setActiveTab(id);
  };

  return (
    <main className="policy-page">
      <div className="section-inner" style={{ maxWidth: '1200px' }}>
        
        <div className="policy-hero">
          <h1>TERMS & CONDITIONS</h1>
          <p>The boring stuff, made simple.</p>
        </div>

        <div style={{ background: '#FFF9EF', padding: '24px', borderRadius: '16px', border: '1px solid rgba(227,6,19,0.2)', display: 'flex', gap: '16px', alignItems: 'flex-start', marginBottom: '64px' }}>
          <AlertCircle color="#E30613" style={{ flexShrink: 0, marginTop: '2px' }} />
          <p style={{ color: '#2A0707', fontSize: '1rem', fontWeight: 500, lineHeight: 1.5 }}>
            By placing an order with Mad Monkey, you agree to these terms. Please check this page before purchase, as terms may change without notice.
          </p>
        </div>

        <div className="policy-layout">
          
          {/* Sticky Left Nav */}
          <nav className="policy-nav">
            {termsData.map(item => (
              <button 
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`policy-nav-link ${activeTab === item.id ? 'active' : ''}`}
              >
                {item.title}
              </button>
            ))}
          </nav>

          {/* Right Accordions */}
          <div className="policy-content">
            {termsData.map((item) => (
              <div key={item.id} id={item.id} style={{ marginBottom: '16px' }}>
                <button 
                  onClick={() => toggleAccordion(item.id)}
                  className="accordion-header"
                  style={{ width: '100%', borderBottomLeftRadius: openAccordion === item.id ? 0 : '12px', borderBottomRightRadius: openAccordion === item.id ? 0 : '12px' }}
                >
                  <span className="accordion-title">{item.title}</span>
                  <span style={{ color: '#E30613' }}>
                    {openAccordion === item.id ? <Minus size={20} /> : <Plus size={20} />}
                  </span>
                </button>
                
                <AnimatePresence>
                  {openAccordion === item.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ overflow: 'hidden', background: '#FFF9EF', border: '1px solid rgba(227, 6, 19, 0.1)', borderTop: 'none', borderBottomLeftRadius: '12px', borderBottomRightRadius: '12px' }}
                    >
                      <div className="accordion-content">
                        {item.content}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

        </div>
      </div>
    </main>
  );
}
