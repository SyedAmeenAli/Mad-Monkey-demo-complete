import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, ChevronLeft, Zap, Heart, Star } from 'lucide-react';

const catalogueItems = [
  { id: 1, title: 'Telugu Meme Tees', desc: 'Loud & proud.', img: '/products/raw/colour%201%20(44).jpg', link: '/collections/unisex-tees' },
  { id: 2, title: 'Movie Dialogue Drops', desc: 'Quote it like scripture.', img: '/products/raw/colour%201%20(39).jpg', link: '/collections/movie-dialogues' },
  { id: 3, title: 'Cricket Fever', desc: 'For the match days.', img: '/products/raw/colour%201%20(4).jpg', link: '/collections/cricket' },
  { id: 4, title: 'Oversized Fits', desc: 'Comfort & attitude.', img: '/products/raw/colour%201%20(9).jpg', link: '/collections/oversized-tees' },
  { id: 5, title: 'Hoodies', desc: 'Warm madness.', img: '/products/raw/colour%201%20(17).jpg', link: '/collections/hoodies' },
  { id: 6, title: 'Minimals', desc: 'Clean typography.', img: '/products/raw/colour%201%20(5).jpg', link: '/collections/telugu-minimals' },
  { id: 7, title: 'Accessories', desc: 'Phone cases & more.', img: '/products/raw/colour%201%20(11).jpg', link: '/collections/accessories' },
];

const shuffleCards = [
  { id: 1, title: 'Mana Basha', img: '/products/raw/colour%201%20(25).jpg' },
  { id: 2, title: 'Movie Madness', img: '/products/raw/colour%201%20(30).jpg' },
  { id: 3, title: 'Local Swag', img: '/products/raw/colour%201%20(22).jpg' },
  { id: 4, title: 'Telugu Drip', img: '/products/raw/colour%201%20(24).jpg' },
  { id: 5, title: 'Monkey Army', img: '/products/raw/colour%201%20(26).jpg' },
];

const timeline = [
  { num: '01', title: 'Telugu Pride', desc: 'It started with a simple idea: why isn’t there a premium streetwear brand for our language?' },
  { num: '02', title: 'Movie Madness', desc: 'We infused iconic dialogues and pure nostalgia into high-quality fabrics.' },
  { num: '03', title: 'First Drops', desc: 'The initial collection sold out. The Monkey Army was born.' },
  { num: '04', title: 'MadSquad Community', desc: 'Thousands of creators, memers, and fans joined the movement.' },
  { num: '05', title: 'Streetwear Future', desc: 'Taking regional pride to global streetwear standards. This is just the beginning.' }
];

export default function About() {
  const [cards, setCards] = useState(shuffleCards);
  const carouselRef = useRef(null);

  const handleShuffle = () => {
    setCards(prev => {
      const newCards = [...prev];
      const first = newCards.shift();
      newCards.push(first);
      return newCards;
    });
  };

  const scrollCatalogue = (dir) => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: dir === 'left' ? -350 : 350, behavior: 'smooth' });
    }
  };

  return (
    <main className="about-page" style={{ background: '#F2EDE4', overflow: 'hidden' }}>
      
      {/* HERO SECTION */}
      <section className="about-hero" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', paddingTop: '80px', paddingBottom: '80px' }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', overflow: 'hidden' }}>
          <span style={{ fontSize: 'clamp(80px, 20vw, 300px)', fontWeight: 950, color: 'rgba(227,6,19,0.06)', whiteSpace: 'nowrap', letterSpacing: '-0.05em' }}>MAD MONKEY</span>
        </div>
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="section-inner" 
          style={{ position: 'relative', zIndex: 2, maxWidth: '800px' }}
        >
          <h1 style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)', color: '#2A0707', fontWeight: 950, lineHeight: 0.9, letterSpacing: '-0.04em', marginBottom: '24px' }}>
            KASEPU,<br/>MA GURINCHI!
          </h1>
          <p style={{ fontSize: '1.25rem', color: '#E30613', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '24px' }}>From Telugu memes to wearable culture.</p>
          <p style={{ fontSize: '1.1rem', color: '#8A6F66', lineHeight: 1.6, marginBottom: '40px' }}>
            We are a young, passionate, proud team building India’s first Telugu merchandise brand. Mad Monkey is for the ones who quote movies like scripture, speak Telugu with pride, and wear their madness like a badge. We believe in #manabashamanagouravam and #itsgoodtobemad.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/collections/best-sellers" className="btn btn-primary" style={{ padding: '16px 32px', fontSize: '1rem' }}>Ichhi Padedham!</Link>
            <Link to="/madsquad" className="btn btn-outline" style={{ padding: '16px 32px', fontSize: '1rem' }}>Join MadSquad</Link>
          </div>
        </motion.div>
      </section>

      {/* HORIZONTAL CATALOGUE */}
      <section style={{ padding: '100px 0', background: '#FFF9EF', borderTop: '1px solid rgba(227,6,19,0.1)', borderBottom: '1px solid rgba(227,6,19,0.1)' }}>
        <div className="section-inner" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
          <div>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: '#A8000C', fontWeight: 950, letterSpacing: '-0.02em' }}>THE MADNESS<br/>CATALOGUE</h2>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button onClick={() => scrollCatalogue('left')} style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#F2EDE4', border: '1px solid rgba(227,6,19,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#A8000C' }}><ChevronLeft /></button>
            <button onClick={() => scrollCatalogue('right')} style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#F2EDE4', border: '1px solid rgba(227,6,19,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#A8000C' }}><ChevronRight /></button>
          </div>
        </div>
        
        <div 
          ref={carouselRef}
          style={{ display: 'flex', gap: '24px', overflowX: 'auto', padding: '0 clamp(20px, 4vw, 64px) 40px', scrollbarWidth: 'none', scrollSnapType: 'x mandatory' }}
          className="hide-scrollbar"
        >
          {catalogueItems.map(item => (
            <Link key={item.id} to={item.link} style={{ minWidth: '320px', scrollSnapAlign: 'start', textDecoration: 'none' }}>
              <div style={{ position: 'relative', height: '400px', borderRadius: '20px', overflow: 'hidden', marginBottom: '16px', background: '#F2EDE4' }} className="cat-card">
                <img src={item.img} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} className="cat-img" />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(227,6,19,0.8), transparent)', opacity: 0, transition: 'opacity 0.3s' }} className="cat-overlay" />
              </div>
              <h3 style={{ fontSize: '1.25rem', color: '#2A0707', fontWeight: 800, marginBottom: '4px' }}>{item.title}</h3>
              <p style={{ color: '#8A6F66', fontSize: '0.95rem' }}>{item.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* SHUFFLE CARDS */}
      <section style={{ padding: '120px 0', overflow: 'hidden' }}>
        <div className="section-inner" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#2A0707', fontWeight: 950, marginBottom: '64px', textAlign: 'center' }}>SHUFFLE THE MADNESS</h2>
          
          <div style={{ position: 'relative', width: '300px', height: '400px', marginBottom: '64px' }}>
            <AnimatePresence>
              {cards.map((card, idx) => {
                const isTop = idx === 0;
                return (
                  <motion.div
                    key={card.id}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ 
                      opacity: 1, 
                      scale: 1 - (idx * 0.05),
                      y: idx * 20,
                      zIndex: cards.length - idx,
                      rotate: isTop ? 0 : (idx % 2 === 0 ? 3 : -3)
                    }}
                    exit={{ opacity: 0, x: 200, scale: 0.8 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: '#FFF9EF', borderRadius: '24px', padding: '16px', boxShadow: '0 20px 40px rgba(227,6,19,0.15)', border: '1px solid rgba(227,6,19,0.1)', cursor: isTop ? 'pointer' : 'default', display: 'flex', flexDirection: 'column' }}
                    onClick={isTop ? handleShuffle : undefined}
                  >
                    <div style={{ flexGrow: 1, borderRadius: '12px', overflow: 'hidden', marginBottom: '16px' }}>
                      <img src={card.img} alt={card.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <h3 style={{ textAlign: 'center', color: '#A8000C', fontWeight: 900, fontSize: '1.25rem' }}>{card.title}</h3>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
          
          <button onClick={handleShuffle} className="btn btn-primary" style={{ padding: '16px 40px', fontSize: '1.1rem' }}>Shuffle Cards</button>
        </div>
      </section>

      {/* TIMELINE */}
      <section style={{ padding: '120px 0', background: '#FFF9EF', borderTop: '1px solid rgba(227,6,19,0.1)' }}>
        <div className="section-inner">
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#A8000C', fontWeight: 950, marginBottom: '16px' }}>FROM MEME TO MERCH</h2>
            <p style={{ color: '#8A6F66', fontSize: '1.1rem' }}>The journey of Mad Monkey.</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '32px', position: 'relative' }}>
            {/* Horizontal Line for Desktop */}
            <div className="timeline-line" style={{ position: 'absolute', top: '24px', left: '0', width: '100%', height: '2px', background: 'rgba(227,6,19,0.2)', zIndex: 1 }}></div>
            
            {timeline.map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -8 }}
                style={{ position: 'relative', zIndex: 2, background: '#F2EDE4', padding: '32px 24px', borderRadius: '16px', border: '1px solid rgba(227,6,19,0.1)', boxShadow: '0 10px 30px rgba(168,0,12,0.05)' }}
              >
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#E30613', color: '#FFF9EF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '1.2rem', marginBottom: '24px', margin: '0 auto 24px', transform: 'translateY(-56px)', border: '6px solid #FFF9EF' }}>
                  {item.num}
                </div>
                <h3 style={{ color: '#2A0707', fontWeight: 800, fontSize: '1.25rem', marginBottom: '12px', textAlign: 'center', marginTop: '-32px' }}>{item.title}</h3>
                <p style={{ color: '#8A6F66', fontSize: '0.95rem', lineHeight: 1.5, textAlign: 'center' }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MANIFESTO */}
      <section style={{ padding: '120px 0' }}>
        <div className="section-inner">
          <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#2A0707', fontWeight: 950, marginBottom: '64px', textAlign: 'center' }}>WHAT WE BELIEVE</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            {[
              { title: 'Mana Basha', icon: <Zap size={32}/>, desc: 'We wear our mother tongue with pride. Telugu typography built for the streets.' },
              { title: 'Mana Gouravam', icon: <Star size={32}/>, desc: 'Premium quality always. We do not compromise on the fit, the fabric, or the feel.' },
              { title: 'Mana Madness', icon: <Heart size={32}/>, desc: 'Unapologetic, loud, and uniquely ours. If it’s not mad, it’s not us.' }
            ].map((card, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ backgroundColor: '#E30613', color: '#FFF9EF', translateY: -8 }}
                style={{ background: '#FFF9EF', padding: '48px 32px', borderRadius: '24px', border: '1px solid rgba(227,6,19,0.1)', textAlign: 'center', transition: 'all 0.3s ease', cursor: 'default' }}
                className="manifesto-card"
              >
                <div className="manifesto-icon" style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(227,6,19,0.1)', color: '#E30613', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', transition: 'all 0.3s' }}>
                  {card.icon}
                </div>
                <h3 style={{ fontWeight: 900, fontSize: '1.5rem', marginBottom: '16px' }}>{card.title}</h3>
                <p style={{ opacity: 0.9, lineHeight: 1.6 }}>{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ padding: '120px 0', background: '#A8000C', color: '#FFF9EF', textAlign: 'center' }}>
        <div className="section-inner">
          <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', fontWeight: 950, marginBottom: '32px', letterSpacing: '-0.02em' }}>READY TO WEAR YOUR CULTURE?</h2>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/collections/best-sellers" className="btn" style={{ background: '#FFF9EF', color: '#A8000C', padding: '16px 32px', fontSize: '1rem' }}>Shop Best Sellers</Link>
            <Link to="/collections/new-arrivals" className="btn" style={{ background: 'transparent', border: '2px solid #FFF9EF', color: '#FFF9EF', padding: '16px 32px', fontSize: '1rem' }}>Explore New Drops</Link>
          </div>
        </div>
      </section>

      {/* Extra CSS for hover effects */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .cat-card:hover .cat-img { transform: scale(1.1) !important; }
        .cat-card:hover .cat-overlay { opacity: 1 !important; }
        .manifesto-card:hover .manifesto-icon { background: #FFF9EF !important; color: #E30613 !important; }
        @media (max-width: 900px) {
          .timeline-line { display: none !important; }
        }
      `}} />
    </main>
  );
}
