export default function Marquee() {
  const items = [
    "WEAR YOUR CULTURE",
    "★",
    "INDIA'S FIRST TELUGU MERCH",
    "★",
    "MAD MONKEY ARMY",
    "★",
    "MANA BASHA MANA GOURAVAM",
    "★",
    "IT'S GOOD TO BE MAD",
    "★"
  ];

  return (
    <section className="marquee">
      <div className="marquee-track">
        {items.map((item, idx) => (
          <div key={idx} className="marquee-item">{item}</div>
        ))}
        {items.map((item, idx) => (
          <div key={`dup-${idx}`} className="marquee-item">{item}</div>
        ))}
      </div>
    </section>
  );
}
