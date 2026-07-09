import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import '../styles/auth.css';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const { login } = useContext(AuthContext);
  const { showNotification } = useNotification();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role })
      });
      const data = await res.json();
      if (res.ok) {
        showNotification(`Registration Successful! Welcome ${role === 'admin' ? 'Admin' : 'to ShopNest'}.`, 'success');
        login(data);
        if (data.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } else {
        showNotification(data.message || 'Error occurred during registration.', 'error');
      }
    } catch (error) {
      console.error(error);
      showNotification('An error occurred during registration. Please try again.', 'error');
    }
  };

  return (
    <div className="auth-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <form onSubmit={handleSubmit} className="auth-form" style={{
        background: 'rgba(24, 24, 27, 0.85)',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        borderRadius: '16px',
        padding: '40px',
        maxWidth: '450px',
        width: '100%',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
      }}>
        <h2 style={{ textAlign: 'center', margin: 0, fontSize: '1.8rem', color: '#fff' }}>Create Account</h2>
        
        <input 
          type="text" 
          placeholder="Full Name" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required 
          style={inputStyle}
        />
        <input 
          type="email" 
          placeholder="Email Address" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
          style={inputStyle}
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
          style={inputStyle}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.9rem', color: '#a1a1aa', fontWeight: '500' }}>Account Type</label>
          <select 
            value={role} 
            onChange={(e) => setRole(e.target.value)} 
            style={selectStyle}
          >
            <option value="user">Customer (Standard User)</option>
            <option value="admin">Administrator (Upload & Manage Products)</option>
          </select>
        </div>

        <button type="submit" className="btn" style={{
          background: role === 'admin' ? 'linear-gradient(135deg, #fb923c 0%, #ea580c 100%)' : 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
          boxShadow: role === 'admin' ? '0 4px 14px rgba(251, 146, 60, 0.3)' : '0 4px 14px rgba(234, 88, 12, 0.3)',
          marginTop: '10px'
        }}>
          Register
        </button>
        <p style={{ textAlign: 'center', color: '#a1a1aa', margin: '5px 0 0', fontSize: '0.9rem' }}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
};

const inputStyle = {
  padding: '12px 16px',
  background: '#09090b',
  border: '1px solid #27272a',
  borderRadius: '8px',
  color: '#fff',
  fontSize: '15px',
  outline: 'none',
  width: '100%',
  transition: 'border-color 0.3s ease'
};

const selectStyle = {
  padding: '12px 16px',
  background: '#09090b',
  border: '1px solid #27272a',
  borderRadius: '8px',
  color: '#fff',
  fontSize: '15px',
  outline: 'none',
  width: '100%',
  cursor: 'pointer'
};

export default Register;