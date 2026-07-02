import React, { useState } from 'react';

export default function TrackOrder() {
  const chips = ['Order Issue', 'Size Help', 'Return Query', 'Bulk Order'];
  const [supportType, setSupportType] = useState('Order Issue');
  const [orderId, setOrderId] = useState('');
  const [phone, setPhone] = useState('');

  const whatsappMessage = encodeURIComponent(
    `Hi Mad Monkey, I need help with: ${supportType}. My order/name is: ${orderId || "not provided"}. My WhatsApp number is: ${phone || "not provided"}.`
  );
  
  const whatsappLink = `https://wa.me/919999999999?text=${whatsappMessage}`;

  return (
    <section className="track-section">
      <div className="section-inner">
        <div className="track-card">
          <h2>TRACK & ORDER</h2>
          <p>Need support or looking to order via WhatsApp?</p>
          
          <div className="support-chips">
            {chips.map((chip, idx) => (
              <button 
                type="button"
                key={idx} 
                className={supportType === chip ? "support-chip active" : "support-chip"}
                onClick={() => setSupportType(chip)}
                style={{
                  background: supportType === chip ? '#E30613' : 'transparent',
                  color: supportType === chip ? '#FFF' : 'inherit',
                  borderColor: supportType === chip ? '#E30613' : 'rgba(227, 6, 19, 0.2)'
                }}
              >
                {chip}
              </button>
            ))}
          </div>

          <form className="track-form" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="text" 
              placeholder="Order ID / Name" 
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
            />
            <input 
              type="tel" 
              placeholder="WhatsApp Number" 
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <a 
              href={whatsappLink} 
              target="_blank" 
              rel="noreferrer" 
              className="btn-whatsapp"
              style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}
            >
              CONNECT ON WHATSAPP
            </a>
          </form>
        </div>
      </div>
    </section>
  );
}
