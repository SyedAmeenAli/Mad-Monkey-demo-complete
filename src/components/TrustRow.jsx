export default function TrustRow() {
  const items = [
    '100% Cotton Comfort',
    'Telugu Culture Prints',
    'Easy Size Guide',
    'WhatsApp Support',
    'Prepaid Shipping'
  ];

  return (
    <section className="trust-section">
      <div className="section-inner">
        <div className="trust-row">
          {items.map((item, idx) => (
            <div key={idx} className="trust-item">
              <span className="trust-icon">✓</span>
              <span className="trust-text">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
