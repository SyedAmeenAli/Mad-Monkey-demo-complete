import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Ruler } from 'lucide-react';

const sizeData = {
  'Unisex T-Shirts': [
    { size: 'S', chest: '38"', length: '26"', shoulder: '16"', sleeve: '7.5"' },
    { size: 'M', chest: '40"', length: '27"', shoulder: '17"', sleeve: '8"' },
    { size: 'L', chest: '42"', length: '28"', shoulder: '18"', sleeve: '8.5"' },
    { size: 'XL', chest: '44"', length: '29"', shoulder: '19"', sleeve: '9"' },
    { size: 'XXL', chest: '46"', length: '30"', shoulder: '20"', sleeve: '9.5"' },
  ],
  'Women T-Shirts / Crop Tops': [
    { size: 'XS', chest: '32"', length: '16"', shoulder: '13"', sleeve: '5"' },
    { size: 'S', chest: '34"', length: '17"', shoulder: '14"', sleeve: '5.5"' },
    { size: 'M', chest: '36"', length: '18"', shoulder: '15"', sleeve: '6"' },
    { size: 'L', chest: '38"', length: '19"', shoulder: '16"', sleeve: '6.5"' },
  ],
  'Hoodies': [
    { size: 'S', chest: '40"', length: '27"', shoulder: '18"', sleeve: '24"' },
    { size: 'M', chest: '42"', length: '28"', shoulder: '19"', sleeve: '24.5"' },
    { size: 'L', chest: '44"', length: '29"', shoulder: '20"', sleeve: '25"' },
    { size: 'XL', chest: '46"', length: '30"', shoulder: '21"', sleeve: '25.5"' },
    { size: 'XXL', chest: '48"', length: '31"', shoulder: '22"', sleeve: '26"' },
  ],
  'Oversized Tees': [
    { size: 'S', chest: '44"', length: '28"', shoulder: '22"', sleeve: '9"' },
    { size: 'M', chest: '46"', length: '29"', shoulder: '23"', sleeve: '9.5"' },
    { size: 'L', chest: '48"', length: '30"', shoulder: '24"', sleeve: '10"' },
    { size: 'XL', chest: '50"', length: '31"', shoulder: '25"', sleeve: '10.5"' },
  ]
};

export default function SizeGuide() {
  const [activeTab, setActiveTab] = useState('Unisex T-Shirts');

  const whatsappMessage = encodeURIComponent(`Hi Mad Monkey, I need size help. I usually wear size ___ and my height is ___.`);
  const whatsappLink = `https://wa.me/919110598995?text=${whatsappMessage}`;

  return (
    <main className="size-guide-page policy-page">
      <div className="section-inner" style={{ maxWidth: '1000px' }}>
        
        <div className="policy-hero">
          <h1>SIZE GUIDE</h1>
          <p>Find your fit before you go mad.</p>
        </div>

        <div style={{ background: '#FFF9EF', borderRadius: '24px', padding: '40px', border: '1px solid rgba(227, 6, 19, 0.1)', boxShadow: '0 20px 40px rgba(168,0,12,0.05)', marginBottom: '40px' }}>
          
          {/* Tabs */}
          <div style={{ display: 'flex', overflowX: 'auto', gap: '12px', paddingBottom: '16px', marginBottom: '32px', borderBottom: '1px solid rgba(227,6,19,0.1)' }} className="hide-scrollbar">
            {Object.keys(sizeData).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '12px 24px',
                  borderRadius: '99px',
                  fontWeight: 800,
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  border: 'none',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s',
                  background: activeTab === tab ? '#E30613' : 'transparent',
                  color: activeTab === tab ? '#FFF9EF' : '#8A6F66',
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Table */}
          <div style={{ overflowX: 'auto' }}>
            <AnimatePresence mode="wait">
              <motion.table
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}
              >
                <thead>
                  <tr style={{ borderBottom: '2px solid rgba(227,6,19,0.2)' }}>
                    {['Size', 'Chest', 'Length', 'Shoulder', 'Sleeve'].map(h => (
                      <th key={h} style={{ padding: '16px', textAlign: 'left', color: '#2A0707', fontWeight: 900 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sizeData[activeTab].map((row, idx) => (
                    <tr key={idx} className="size-row" style={{ borderBottom: '1px solid rgba(227,6,19,0.1)', transition: 'background 0.2s' }}>
                      <td style={{ padding: '16px', fontWeight: 800, color: '#E30613' }}>{row.size}</td>
                      <td style={{ padding: '16px', color: '#2A0707' }}>{row.chest}</td>
                      <td style={{ padding: '16px', color: '#2A0707' }}>{row.length}</td>
                      <td style={{ padding: '16px', color: '#2A0707' }}>{row.shoulder}</td>
                      <td style={{ padding: '16px', color: '#2A0707' }}>{row.sleeve}</td>
                    </tr>
                  ))}
                </tbody>
              </motion.table>
            </AnimatePresence>
            <p style={{ marginTop: '16px', fontSize: '0.85rem', color: '#8A6F66', fontStyle: 'italic' }}>* Measurements are in inches. Allow a variance of +/- 0.5 inches due to manual cutting.</p>
          </div>
        </div>

        {/* How to Measure & Fit Notes */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '40px' }}>
          <div style={{ background: '#FFF9EF', padding: '32px', borderRadius: '16px', border: '1px solid rgba(227,6,19,0.1)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{ background: '#E30613', padding: '8px', borderRadius: '8px', color: '#FFF9EF' }}><Ruler size={24} /></div>
              <h3 style={{ fontSize: '1.2rem', color: '#2A0707', fontWeight: 800 }}>How to Measure</h3>
            </div>
            <ul style={{ color: '#8A6F66', lineHeight: 1.6, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><strong>Chest:</strong> Measure across the chest, 1 inch below the armhole.</li>
              <li><strong>Length:</strong> Measure from the highest point of the shoulder down to the bottom hem.</li>
              <li><strong>Shoulder:</strong> Measure straight across the back from shoulder seam to shoulder seam.</li>
            </ul>
          </div>

          <div style={{ background: '#FFF9EF', padding: '32px', borderRadius: '16px', border: '1px solid rgba(227,6,19,0.1)' }}>
            <h3 style={{ fontSize: '1.2rem', color: '#2A0707', fontWeight: 800, marginBottom: '16px' }}>Fit Notes</h3>
            <ul style={{ color: '#8A6F66', lineHeight: 1.6, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li>Unisex tees have a regular, slightly relaxed fit. Size up if you want it loose.</li>
              <li>Oversized tees are meant to be baggy. Stick to your usual size for the oversized look.</li>
              <li>Hoodies run slightly snug due to fleece lining. Size up for a comfortable layer.</li>
            </ul>
          </div>
        </div>

        {/* WhatsApp CTA */}
        <div style={{ background: '#A8000C', padding: '48px', borderRadius: '24px', textAlign: 'center', color: '#FFF9EF' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '16px' }}>Still Confused?</h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '24px', opacity: 0.9 }}>Send us your height and usual size. We'll help you pick the perfect fit.</p>
          <a 
            href={whatsappLink} 
            target="_blank" 
            rel="noreferrer"
            className="btn"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', padding: '16px 32px', background: '#FFF9EF', color: '#A8000C', fontSize: '1.1rem', borderRadius: '12px', fontWeight: 800, textDecoration: 'none' }}
          >
            <MessageCircle size={24} /> WhatsApp Size Help
          </a>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .size-row:hover {
          background: rgba(227, 6, 19, 0.05);
        }
      `}} />
    </main>
  );
}
