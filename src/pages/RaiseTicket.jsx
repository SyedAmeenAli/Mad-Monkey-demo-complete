import React, { useState } from 'react';
import { addTicket } from '../utils/adminStore';

const categories = [
  "Order Issue",
  "Size Help",
  "Return / Exchange",
  "Payment Issue",
  "Damaged Product",
  "Bulk Order",
  "Collaboration",
  "Other"
];

export default function RaiseTicket() {
  const [category, setCategory] = useState("Order Issue");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [orderId, setOrderId] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    addTicket({ category, name, email, phone, orderId, message });
    setSuccess(true);
    setTimeout(() => setSuccess(false), 5000);
    setName(""); setEmail(""); setPhone(""); setOrderId(""); setMessage("");
  };

  const whatsappText = encodeURIComponent(`Hi Mad Monkey, I want to raise a ticket.
Category: ${category}
Name: ${name}
Phone: ${phone}
Order ID: ${orderId}
Message: ${message}`);

  const whatsappLink = `https://wa.me/919110598995?text=${whatsappText}`;

  return (
    <main className="ticket-page">
      <div className="ticket-shell">
        <div className="ticket-hero">
          <h1>RAISE A TICKET</h1>
          <p>Tell us what went wrong. We’ll help you sort it.</p>
        </div>

        <div className="ticket-card">
          <form className="ticket-form" onSubmit={handleSubmit}>
            <div className="ticket-category-grid">
              {categories.map(cat => (
                <div 
                  key={cat} 
                  className={`ticket-chip ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </div>
              ))}
            </div>

            <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
            <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
            <input type="tel" placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} required />
            <input type="text" placeholder="Order ID" value={orderId} onChange={e => setOrderId(e.target.value)} />
            <textarea placeholder="Message" value={message} onChange={e => setMessage(e.target.value)} required></textarea>

            {success && (
              <p style={{ color: '#E30613', fontWeight: 800 }}>Ticket ready. Please send it on WhatsApp or email for now.</p>
            )}

            <div className="ticket-actions">
              <button type="submit" className="ticket-submit">Submit Ticket</button>
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="whatsapp-btn">Send on WhatsApp</a>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
