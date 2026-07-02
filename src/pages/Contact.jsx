import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone } from 'lucide-react';
import { addLead } from '../utils/adminStore';

const supportCategories = [
  'Order Issue',
  'Size Help',
  'Return Query',
  'Bulk Order',
  'Collaboration',
  'Custom Merch'
];

export default function Contact() {
  const [activeSupport, setActiveSupport] = useState('Order Issue');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [comment, setComment] = useState('');

  const whatsappMessage = encodeURIComponent(`Hi Mad Monkey, I need help with: ${activeSupport}. My name is ${name || "not provided"}.`);
  const whatsappLink = `https://wa.me/919110598995?text=${whatsappMessage}`;

  return (
    <main className="contact-page" style={{ paddingTop: '140px', paddingBottom: '100px', background: '#F2EDE4', minHeight: '100vh' }}>
      <div className="section-inner">
        
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', color: '#A8000C', fontWeight: 950, letterSpacing: '-0.02em', marginBottom: '16px' }}>
            CHEPANDI..<br/>MEMU UNNAMU!
          </h1>
          <p style={{ color: '#8A6F66', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            Order issue? Size confusion? Bulk order? Collab idea? Tell us.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '64px', maxWidth: '1000px', margin: '0 auto' }}>
          
          {/* Left Column: Form */}
          <div style={{ background: '#FFF9EF', padding: '40px', borderRadius: '24px', border: '1px solid rgba(227, 6, 19, 0.1)', boxShadow: '0 20px 40px rgba(168,0,12,0.05)' }}>
            <h2 style={{ fontSize: '1.5rem', color: '#2A0707', fontWeight: 900, marginBottom: '24px' }}>Send a Message</h2>
            <form className="contact-form" onSubmit={(e) => {
              e.preventDefault();
              addLead({ name, email, phone, source: 'Contact Form', interest: activeSupport });
              alert('Message sent successfully!');
              setName(''); setEmail(''); setPhone(''); setComment('');
            }} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <input 
                type="hidden" 
                value={activeSupport} 
                name="subject" 
              />
              <input 
                type="text" 
                placeholder="Name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ padding: '16px', borderRadius: '12px', border: '1px solid rgba(227,6,19,0.2)', background: '#F2EDE4', outline: 'none', color: '#2A0707', fontSize: '1rem' }}
                className="focus-glow"
              />
              <input 
                type="email" 
                placeholder="Email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ padding: '16px', borderRadius: '12px', border: '1px solid rgba(227,6,19,0.2)', background: '#F2EDE4', outline: 'none', color: '#2A0707', fontSize: '1rem' }}
                className="focus-glow"
              />
              <input 
                type="tel" 
                placeholder="Phone Number" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={{ padding: '16px', borderRadius: '12px', border: '1px solid rgba(227,6,19,0.2)', background: '#F2EDE4', outline: 'none', color: '#2A0707', fontSize: '1rem' }}
                className="focus-glow"
              />
              <textarea 
                placeholder="How can we help?" 
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={4}
                style={{ padding: '16px', borderRadius: '12px', border: '1px solid rgba(227,6,19,0.2)', background: '#F2EDE4', outline: 'none', color: '#2A0707', fontSize: '1rem', resize: 'vertical' }}
                className="focus-glow"
              />
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn btn-primary"
                style={{ padding: '16px', fontSize: '1.1rem', borderRadius: '12px', marginTop: '8px' }}
              >
                Send Message
              </motion.button>
            </form>
          </div>

          {/* Right Column: Support Cards & Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            
            {/* Support Categories */}
            <div>
              <h3 style={{ fontSize: '1.2rem', color: '#8A6F66', fontWeight: 800, marginBottom: '20px', textTransform: 'uppercase' }}>What is it regarding?</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {supportCategories.map(cat => (
                  <motion.button
                    key={cat}
                    whileHover={{ y: -2 }}
                    onClick={() => setActiveSupport(cat)}
                    style={{
                      padding: '12px 20px',
                      borderRadius: '99px',
                      fontWeight: 700,
                      fontSize: '0.95rem',
                      cursor: 'pointer',
                      border: '1px solid',
                      transition: 'all 0.2s',
                      background: activeSupport === cat ? '#E30613' : '#FFF9EF',
                      color: activeSupport === cat ? '#FFF9EF' : '#2A0707',
                      borderColor: activeSupport === cat ? '#E30613' : 'rgba(227,6,19,0.2)',
                      boxShadow: activeSupport === cat ? '0 8px 20px rgba(227,6,19,0.3)' : 'none'
                    }}
                  >
                    {cat}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Contact Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ background: '#FFF9EF', padding: '24px', borderRadius: '16px', border: '1px solid rgba(227,6,19,0.1)', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <MapPin color="#E30613" />
                <div>
                  <h4 style={{ color: '#2A0707', fontWeight: 800, marginBottom: '8px' }}>MAD MONKEY STORE</h4>
                  <p style={{ color: '#8A6F66', fontSize: '0.95rem', lineHeight: 1.5 }}>
                    Moosapet, Pragathi Nagar, Road No. 9,<br/>
                    Hanuman Temple Line,<br/>
                    K.V. Rangareddy, Telangana 500018
                  </p>
                </div>
              </div>

              <div style={{ background: '#FFF9EF', padding: '24px', borderRadius: '16px', border: '1px solid rgba(227,6,19,0.1)', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <Mail color="#E30613" />
                <div>
                  <h4 style={{ color: '#2A0707', fontWeight: 800, marginBottom: '8px' }}>EMAIL</h4>
                  <p style={{ color: '#8A6F66', fontSize: '0.95rem' }}>namasthe@madmonkeystore.com</p>
                </div>
              </div>

              <div style={{ background: '#FFF9EF', padding: '24px', borderRadius: '16px', border: '1px solid rgba(227,6,19,0.1)', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <Phone color="#E30613" />
                <div>
                  <h4 style={{ color: '#2A0707', fontWeight: 800, marginBottom: '8px' }}>PHONE / WHATSAPP</h4>
                  <p style={{ color: '#8A6F66', fontSize: '0.95rem', marginBottom: '8px' }}>+91 91105 98995<br/><span style={{ fontSize: '0.8rem' }}>Timing: 10AM - 6PM, WhatsApp only</span></p>
                  <a 
                    href={whatsappLink} 
                    target="_blank" 
                    rel="noreferrer"
                    className="btn btn-outline"
                    style={{ padding: '8px 16px', fontSize: '0.85rem', display: 'inline-block' }}
                  >
                    Connect on WhatsApp
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .focus-glow:focus {
          border-color: #E30613 !important;
          box-shadow: 0 0 0 4px rgba(227, 6, 19, 0.1);
        }
      `}} />
    </main>
  );
}
