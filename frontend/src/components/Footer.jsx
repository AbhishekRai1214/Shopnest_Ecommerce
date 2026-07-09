import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{
      background: '#09090b',
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      padding: '60px 40px 30px',
      marginTop: '80px',
      fontFamily: "'Outfit', sans-serif"
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '40px',
        paddingBottom: '40px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
      }}>
        {/* Brand Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src="/ShopNestLogo.png" alt="ShopNest" style={{ height: '36px', width: '36px', borderRadius: '8px', objectFit: 'cover' }} />
            <h3 style={{ color: '#f97316', margin: 0, fontSize: '1.5rem', fontWeight: '700' }}>ShopNest</h3>
          </div>
          <p style={{ color: '#a1a1aa', fontSize: '0.95rem', lineHeight: '1.6' }}>
            Your premium destination for modern and curated essentials. We deliver high-quality electronics, furniture, and clothing straight to your door.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '20px', fontWeight: '600' }}>Useful Links</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Link to="/shop" style={linkStyle} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>Browse Products</Link>
            <Link to="/about" style={linkStyle} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>About Us</Link>
            <Link to="/return" style={linkStyle} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>Return Policy</Link>
            <Link to="/disclaimer" style={linkStyle} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>Disclaimer Details</Link>
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h4 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '20px', fontWeight: '600' }}>Contact Us</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: '#a1a1aa', fontSize: '0.95rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#f97316' }}>✉</span>
              <a href="mailto:support@shopnest.com" style={{ color: 'inherit' }} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>support@shopnest.com</a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#f97316' }}>📞</span>
              <span>+1 (800) 555-NEST</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
              <span style={{ color: '#f97316', marginTop: '2px' }}>📍</span>
              <span style={{ lineHeight: '1.4' }}>123 E-Commerce Block,<br />Sector 62, Noida, UP 201301</span>
            </div>
          </div>
        </div>

        {/* Social Connections */}
        <div>
          <h4 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '20px', fontWeight: '600' }}>Follow Us</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {/* Instagram */}
            <a href="https://instagram.com/ShopNest_Official" target="_blank" rel="noreferrer" style={socialLinkStyle} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
              <span style={iconSpanStyle}>📸</span>
              <span>@ShopNest_Official</span>
            </a>
            {/* Twitter */}
            <a href="https://twitter.com/ShopNest_Shop" target="_blank" rel="noreferrer" style={socialLinkStyle} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
              <span style={iconSpanStyle}>🐦</span>
              <span>@ShopNest_Shop</span>
            </a>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        paddingTop: '30px',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '15px',
        fontSize: '0.9rem',
        color: '#71717a'
      }}>
        <div>
          &copy; {new Date().getFullYear()} ShopNest. All rights reserved.
        </div>
        <div style={{ display: 'flex', gap: '20px' }}>
          <span>Secure Payments</span>
          <span>Fast Shipping</span>
        </div>
      </div>
    </footer>
  );
};

// Styling Helpers
const linkStyle = {
  color: '#a1a1aa',
  fontSize: '0.95rem',
  transition: 'color 0.25s ease',
  textDecoration: 'none'
};

const socialLinkStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  color: '#a1a1aa',
  fontSize: '0.95rem',
  transition: 'color 0.25s ease',
  textDecoration: 'none'
};

const iconSpanStyle = {
  fontSize: '1.1rem',
  color: '#f97316'
};

// Hover State Event Handlers
const handleMouseEnter = (e) => {
  e.target.style.color = '#f97316';
};

const handleMouseLeave = (e) => {
  e.target.style.color = '#a1a1aa';
};

export default Footer;