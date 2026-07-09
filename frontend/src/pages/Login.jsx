import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import '../styles/auth.css';

const Login = () => {
  const { login } = useContext(AuthContext);
  const { showNotification } = useNotification();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAdminTab, setIsAdminTab] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('role') === 'admin') {
      setIsAdminTab(true);
    } else {
      setIsAdminTab(false);
    }
  }, [location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok) {
        if (isAdminTab && data.role !== 'admin') {
          showNotification('Access Denied: Not an admin account!', 'error');
          return;
        }
        login(data);
        showNotification('Signed in successfully!', 'success');
        if (data.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } else {
        showNotification(data.message || 'Invalid email or password', 'error');
      }
    } catch (error) {
      console.error(error);
      showNotification('An error occurred during login. Please try again.', 'error');
    }
  };

  return (
    <div className="auth-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <div className="auth-card" style={{
        background: 'rgba(24, 24, 27, 0.85)',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        borderRadius: '16px',
        padding: '40px',
        maxWidth: '450px',
        width: '100%',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(8px)',
        animation: 'fadeIn 0.6s ease-in-out'
      }}>
        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', marginBottom: '30px' }}>
          <button 
            type="button"
            onClick={() => setIsAdminTab(false)}
            style={{
              flex: 1,
              padding: '12px',
              background: 'transparent',
              color: !isAdminTab ? '#f97316' : '#a1a1aa',
              border: 'none',
              borderBottom: !isAdminTab ? '2px solid #f97316' : 'none',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              outline: 'none'
            }}
          >
            User Login
          </button>
          <button 
            type="button"
            onClick={() => setIsAdminTab(true)}
            style={{
              flex: 1,
              padding: '12px',
              background: 'transparent',
              color: isAdminTab ? '#fb923c' : '#a1a1aa',
              border: 'none',
              borderBottom: isAdminTab ? '2px solid #fb923c' : 'none',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              outline: 'none'
            }}
          >
            Admin Portal
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h2 style={{ 
            textAlign: 'center', 
            margin: 0,
            fontSize: '1.8rem',
            color: isAdminTab ? '#fb923c' : '#fff' 
          }}>
            {isAdminTab ? 'Admin Sign In' : 'Sign In'}
          </h2>
          
          {isAdminTab && (
            <p style={{ color: '#fb923c', fontSize: '0.85rem', textAlign: 'center', margin: '-10px 0 5px', fontWeight: '500' }}>
              ⚠️ Authorized Administrative Access Only
            </p>
          )}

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
          <button type="submit" className="btn" style={{
            background: isAdminTab ? 'linear-gradient(135deg, #fb923c 0%, #ea580c 100%)' : 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
            boxShadow: isAdminTab ? '0 4px 14px rgba(251, 146, 60, 0.3)' : '0 4px 14px rgba(234, 88, 12, 0.3)',
            marginTop: '10px'
          }}>
            {isAdminTab ? 'Access Dashboard' : 'Login'}
          </button>
          
          <p style={{ textAlign: 'center', color: '#a1a1aa', margin: '15px 0 0', fontSize: '0.9rem' }}>
            Don't have an account? <Link to="/register" style={{ color: '#f97316' }}>Register</Link>
          </p>
        </form>
      </div>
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

export default Login;