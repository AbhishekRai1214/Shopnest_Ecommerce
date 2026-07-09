import React from 'react';
import { Link } from 'react-router-dom';

const OrderSuccess = () => {
  return (
    <div style={{
      maxWidth: '600px',
      margin: '80px auto',
      padding: '50px 30px',
      background: 'rgba(24, 24, 27, 0.85)',
      borderRadius: '16px',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      backdropFilter: 'blur(8px)',
      textAlign: 'center',
      animation: 'fadeIn 0.8s ease-in-out'
    }}>
      <div style={{
        width: '80px',
        height: '80px',
        borderRadius: '50%',
        background: 'rgba(249, 115, 22, 0.1)',
        border: '2px solid #f97316',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 30px'
      }}>
        <svg style={{ width: '40px', height: '40px', color: '#f97316' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h2 style={{
        color: '#f97316',
        fontSize: '2.2rem',
        marginBottom: '15px',
        background: 'linear-gradient(to right, #f97316, #ea580c)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        Order Placed Successfully!
      </h2>
      
      <p style={{
        color: '#d4d4d8',
        fontSize: '1.1rem',
        lineHeight: '1.6',
        marginBottom: '35px'
      }}>
        Thank you for your purchase. We have received your order and are preparing it for shipment.
        A confirmation email has been sent to your registered address.
      </p>

      <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
        <Link to="/shop" className="btn">
          Continue Shopping
        </Link>
        <Link to="/profile" style={{
          padding: '12px 24px',
          background: 'transparent',
          color: '#fff',
          border: '1px solid rgba(255,255,255,0.15)',
          borderRadius: '8px',
          fontWeight: '600',
          fontSize: '15px',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.05)'}
        onMouseLeave={(e) => e.target.style.background = 'transparent'}
        >
          View Profile & Orders
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccess;
