import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function AdminLogin() {
  const navigate = useNavigate();

  const handleLogin = () => {
    try {
      localStorage.setItem("madMonkeyAdmin", "true");
    } catch (e) {
      console.warn('localStorage blocked in sandbox.');
    }
    navigate("/admin");
  };

  return (
    <main className="admin-login-page" style={{ 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '100vh', 
      background: '#F2EDE4',
      padding: '24px'
    }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          background: '#FFF9EF',
          padding: '48px',
          borderRadius: '24px',
          boxShadow: '0 20px 40px rgba(168, 0, 12, 0.1)',
          textAlign: 'center',
          maxWidth: '400px',
          width: '100%',
          border: '1px solid rgba(227, 6, 19, 0.1)'
        }}
      >
        <h1 style={{ color: '#E30613', fontWeight: 950, fontSize: '2rem', marginBottom: '8px' }}>MAD MONKEY ADMIN</h1>
        <p style={{ color: '#8A6F66', marginBottom: '32px' }}>Local dashboard access</p>
        <button 
          onClick={handleLogin}
          style={{
            background: '#E30613',
            color: '#FFF9EF',
            border: 'none',
            padding: '16px 32px',
            borderRadius: '99px',
            fontWeight: 800,
            cursor: 'pointer',
            width: '100%',
            fontSize: '1.1rem'
          }}
        >
          Enter Admin
        </button>
      </motion.div>
    </main>
  );
}
