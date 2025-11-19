import React, { useEffect, useState } from 'react';
import axios from '../axiosConfig';

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const userId = localStorage.getItem('userId');
      if (userId) {
        const res = await axios.get(`/users/${userId}`);
        setUser(res.data);
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ width: '64px', height: '64px', border: '4px solid rgba(255,255,255,0.3)', borderTop: '4px solid white', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto' }}></div>
        <p style={{ color: 'white', marginTop: '20px', fontSize: '1.2rem' }}>Loading...</p>
      </div>
      <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); }}`}</style>
    </div>
  );

  if (!user) return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}><p style={{ color: 'white', fontSize: '1.5rem' }}>User not found</p></div>;

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '40px 20px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ background: 'rgba(255,255,255,0.95)', borderRadius: '25px', boxShadow: '0 15px 50px rgba(0,0,0,0.3)', overflow: 'hidden', animation: 'slideIn 0.6s ease' }}>
          <div style={{ background: user.role === 'ADMIN' ? 'linear-gradient(135deg, #FF6B6B, #FF8E53)' : 'linear-gradient(135deg, #667eea, #764ba2)', padding: '60px 40px', textAlign: 'center', position: 'relative' }}>
            <div style={{ width: '120px', height: '120px', background: 'rgba(255,255,255,0.3)', borderRadius: '50%', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '4rem', border: '4px solid rgba(255,255,255,0.5)', animation: 'pulse 2s ease infinite' }}>
              {user.role === 'ADMIN' ? '👑' : '👤'}
            </div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', margin: '0 0 10px 0' }}>{user.username}</h1>
            <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.2rem', margin: 0 }}>{user.email}</p>
            <div style={{ position: 'absolute', top: '20px', right: '20px', background: 'rgba(255,255,255,0.3)', padding: '8px 16px', borderRadius: '25px', fontSize: '0.9rem', fontWeight: 'bold', color: 'white' }}>
              {user.role || 'USER'}
            </div>
          </div>

          <div style={{ padding: '40px' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#333', marginBottom: '30px', textAlign: 'center' }}>Profile Information</h2>
            
            <div style={{ display: 'grid', gap: '20px' }}>
              <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#666', fontWeight: '600', fontSize: '1.1rem' }}>🎯 Specialty:</span>
                <span style={{ fontWeight: '600', color: '#333', fontSize: '1.1rem' }}>{user.specialty || 'Not specified'}</span>
              </div>
              
              <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#666', fontWeight: '600', fontSize: '1.1rem' }}>🏢 Studio ID:</span>
                <span style={{ fontWeight: '600', color: '#333', fontSize: '1.1rem' }}>{user.studioId || 'N/A'}</span>
              </div>
              
              <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#666', fontWeight: '600', fontSize: '1.1rem' }}>📅 Member Since:</span>
                <span style={{ fontWeight: '600', color: '#333', fontSize: '1.1rem' }}>{user.createdDate ? new Date(user.createdDate).toLocaleDateString() : 'N/A'}</span>
              </div>
              
              <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#666', fontWeight: '600', fontSize: '1.1rem' }}>🕐 Last Login:</span>
                <span style={{ fontWeight: '600', color: '#333', fontSize: '1.1rem' }}>{user.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'N/A'}</span>
              </div>
              
              <div style={{ padding: '20px', background: user.isActive ? '#d4edda' : '#f8d7da', borderRadius: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: user.isActive ? '#155724' : '#721c24', fontWeight: '600', fontSize: '1.1rem' }}>Status:</span>
                <span style={{ fontWeight: 'bold', color: user.isActive ? '#155724' : '#721c24', fontSize: '1.1rem' }}>
                  {user.isActive ? '✅ Active' : '❌ Inactive'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
    </div>
  );
};

export default UserProfile;
