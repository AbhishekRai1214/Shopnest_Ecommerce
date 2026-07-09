import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div style={{
      maxWidth: '800px',
      margin: '60px auto',
      padding: '40px',
      background: 'rgba(24, 24, 27, 0.85)',
      borderRadius: '16px',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      backdropFilter: 'blur(8px)',
      animation: 'fadeIn 0.8s ease-in-out'
    }}>
      <h2 style={{
        color: '#f97316',
        fontSize: '2.5rem',
        marginBottom: '20px',
        background: 'linear-gradient(to right, #f97316, #ea580c)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        About ShopNest
      </h2>
      <p style={{
        color: '#d4d4d8',
        fontSize: '1.1rem',
        lineHeight: '1.8',
        marginBottom: '25px'
      }}>
        Welcome to <strong>ShopNest</strong>, your premier destination for modern and curated essentials.
        We believe in connecting discerning customers with high-quality products across Electronics,
        Furniture, and Premium Apparel.
      </p>
      
      <div style={{
        borderLeft: '4px solid #f97316',
        paddingLeft: '20px',
        margin: '30px 0',
        color: '#a1a1aa',
        fontStyle: 'italic',
        fontSize: '1.05rem'
      }}>
        "Our mission is simple: to make premium shopping accessible, secure, and inspiring. We offer an interface designed for the future, backed by robust services and lightning-fast logistics."
      </div>

      <h3 style={{ color: '#fafafa', marginTop: '30px', marginBottom: '15px' }}>Why Choose Us?</h3>
      <ul style={{
        color: '#a1a1aa',
        fontSize: '1rem',
        lineHeight: '1.8',
        listStyleType: 'none',
        paddingLeft: 0,
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px',
        marginTop: '15px'
      }}>
        <li style={{ background: '#18181b', padding: '15px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)' }}>
          <strong style={{ color: '#f97316', display: 'block', marginBottom: '5px' }}>✨ Curated Quality</strong>
          Every item is handpicked to guarantee excellence.
        </li>
        <li style={{ background: '#18181b', padding: '15px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)' }}>
          <strong style={{ color: '#f97316', display: 'block', marginBottom: '5px' }}>🔒 Secure Checkout</strong>
          Encrypted, safe and flexible payment workflows.
        </li>
        <li style={{ background: '#18181b', padding: '15px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)' }}>
          <strong style={{ color: '#f97316', display: 'block', marginBottom: '5px' }}>⚡ Fast Support</strong>
          24/7 client care to assist you at every step.
        </li>
      </ul>

      <div style={{ marginTop: '40px', textAlign: 'center' }}>
        <Link to="/shop" className="btn">
          Explore Products
        </Link>
      </div>
    </div>
  );
};

export default About;
