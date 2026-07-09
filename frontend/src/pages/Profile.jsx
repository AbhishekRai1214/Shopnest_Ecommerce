import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchMyOrders = async () => {
      try {
        const res = await fetch('/api/orders/myorders', {
          headers: {
            Authorization: `Bearer ${user.token}`
          }
        });
        if (res.ok) {
          const data = await res.json();
          setOrders(data);
        }
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyOrders();
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div style={{
      maxWidth: '1000px',
      margin: '40px auto',
      animation: 'fadeIn 0.8s ease-in-out'
    }}>
      <h2 style={{
        color: '#f97316',
        fontSize: '2.2rem',
        marginBottom: '30px',
        background: 'linear-gradient(to right, #f97316, #ea580c)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        User Profile
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '30px',
        alignItems: 'start'
      }}>
        
        {/* User Card */}
        <div style={{
          background: 'rgba(24, 24, 27, 0.85)',
          borderRadius: '16px',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          padding: '30px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)'
        }}>
          <h3 style={{ color: '#fafafa', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px', marginBottom: '20px' }}>Personal Details</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <span style={{ display: 'block', color: '#a1a1aa', fontSize: '0.85rem', textTransform: 'uppercase' }}>Name</span>
              <strong style={{ color: '#fff', fontSize: '1.1rem' }}>{user.name}</strong>
            </div>
            <div>
              <span style={{ display: 'block', color: '#a1a1aa', fontSize: '0.85rem', textTransform: 'uppercase' }}>Email Address</span>
              <strong style={{ color: '#fff', fontSize: '1.1rem' }}>{user.email}</strong>
            </div>
            <div>
              <span style={{ display: 'block', color: '#a1a1aa', fontSize: '0.85rem', textTransform: 'uppercase' }}>Account Role</span>
              <span style={{
                display: 'inline-block',
                marginTop: '5px',
                padding: '4px 10px',
                background: user.role === 'admin' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(249, 115, 22, 0.15)',
                color: user.role === 'admin' ? '#f87171' : '#fb923c',
                borderRadius: '6px',
                fontSize: '0.9rem',
                fontWeight: '600',
                border: user.role === 'admin' ? '1px solid rgba(239,68,68,0.2)' : '1px solid rgba(249,115,22,0.2)'
              }}>{user.role}</span>
            </div>
          </div>
        </div>

        {/* Orders Card */}
        <div style={{
          background: 'rgba(24, 24, 27, 0.85)',
          borderRadius: '16px',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          padding: '30px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)'
        }}>
          <h3 style={{ color: '#fafafa', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px', marginBottom: '20px' }}>Order History</h3>
          
          {loading ? (
            <div style={{ color: '#a1a1aa' }}>Loading your orders...</div>
          ) : orders.length === 0 ? (
            <div style={{ color: '#a1a1aa', padding: '10px 0' }}>
              <p style={{ marginBottom: '15px' }}>You haven't placed any orders yet.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxHeight: '400px', overflowY: 'auto', paddingRight: '5px' }}>
              {orders.map((order) => (
                <div key={order._id} style={{
                  padding: '15px',
                  background: '#18181b',
                  borderRadius: '8px',
                  border: '1px solid rgba(255,255,255,0.03)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <span style={{ color: '#a1a1aa', fontSize: '0.85rem' }}>ID: {order._id}</span>
                    <span style={{
                      padding: '2px 8px',
                      background: order.status === 'Delivered' ? 'rgba(34, 197, 94, 0.15)' : 'rgba(249, 115, 22, 0.15)',
                      color: order.status === 'Delivered' ? '#4ade80' : '#fb923c',
                      borderRadius: '4px',
                      fontSize: '0.8rem',
                      fontWeight: '600'
                    }}>{order.status}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#fff', fontWeight: '500' }}>
                      {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                    </span>
                    <strong style={{ color: '#f97316', fontSize: '1.05rem' }}>₹{order.totalAmount.toFixed(2)}</strong>
                  </div>
                  <div style={{ color: '#71717a', fontSize: '0.8rem', marginTop: '10px' }}>
                    Date: {new Date(order.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Profile;
