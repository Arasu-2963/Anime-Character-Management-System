import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '../axiosConfig';
import '../enhanced-ui.css';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get('/users');
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await axios.delete(`/users/${id}`);
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = users.filter(u =>
    u.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ width: '64px', height: '64px', border: '4px solid rgba(255,255,255,0.3)', borderTop: '4px solid white', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto' }}></div>
        <p style={{ color: 'white', marginTop: '20px', fontSize: '1.2rem' }}>Loading...</p>
      </div>
      <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); }}`}</style>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <div style={{ background: 'linear-gradient(90deg, rgba(102,126,234,0.9), rgba(118,75,162,0.9))', backdropFilter: 'blur(10px)', color: 'white', padding: '60px 20px', textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 'bold', margin: '0 0 16px 0', animation: 'fadeInDown 0.8s ease' }}>👥 User Management</h1>
        <p style={{ fontSize: '1.2rem', opacity: 0.9, margin: 0, animation: 'fadeInUp 0.8s ease' }}>Manage System Users & Roles</p>
      </div>

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '20px' }}>
          <input
            type="text"
            placeholder="🔍 Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ flex: '1', minWidth: '300px', padding: '14px 20px', borderRadius: '30px', border: 'none', fontSize: '16px', outline: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.2)', transition: 'all 0.3s ease' }}
            onFocus={(e) => e.target.style.boxShadow = '0 6px 25px rgba(102,126,234,0.4)'}
            onBlur={(e) => e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)'}
          />
          <Link to="/users/add" style={{ padding: '14px 30px', background: 'linear-gradient(45deg, #FF6B6B, #FF8E53)', color: 'white', textDecoration: 'none', borderRadius: '30px', fontWeight: '600', fontSize: '1rem', boxShadow: '0 4px 15px rgba(255,107,107,0.4)', transition: 'all 0.3s ease', display: 'inline-block' }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-3px)';
              e.target.style.boxShadow = '0 8px 25px rgba(255,107,107,0.6)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 15px rgba(255,107,107,0.4)';
            }}>
            ➕ Add New User
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '30px' }}>
          {filtered.map((user, idx) => (
            <div key={user.id} style={{ background: 'rgba(255,255,255,0.95)', borderRadius: '20px', boxShadow: '0 8px 32px rgba(0,0,0,0.15)', overflow: 'hidden', transition: 'all 0.4s ease', animation: `fadeInUp 0.6s ease ${idx * 0.1}s both` }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 15px 45px rgba(0,0,0,0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.15)';
              }}>
              <div style={{ background: user.role === 'ADMIN' ? 'linear-gradient(135deg, #FF6B6B, #FF8E53)' : 'linear-gradient(135deg, #667eea, #764ba2)', padding: '30px 20px', textAlign: 'center', position: 'relative' }}>
                <div style={{ width: '80px', height: '80px', background: 'rgba(255,255,255,0.3)', borderRadius: '50%', margin: '0 auto 15px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', border: '3px solid rgba(255,255,255,0.5)', animation: 'pulse 2s ease infinite' }}>
                  {user.role === 'ADMIN' ? '👑' : '👤'}
                </div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 'bold', color: 'white', margin: '0 0 5px 0' }}>{user.username || 'N/A'}</h3>
                <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem', margin: 0 }}>{user.email}</p>
                <div style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(255,255,255,0.3)', padding: '5px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold', color: 'white' }}>
                  {user.role || 'USER'}
                </div>
              </div>

              <div style={{ padding: '25px' }}>
                <div style={{ marginBottom: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', padding: '10px', background: '#f8f9fa', borderRadius: '8px' }}>
                    <span style={{ color: '#666', fontWeight: '500' }}>🎯 Specialty:</span>
                    <span style={{ fontWeight: '600', color: '#333' }}>{user.specialty || 'N/A'}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', padding: '10px', background: '#f8f9fa', borderRadius: '8px' }}>
                    <span style={{ color: '#666', fontWeight: '500' }}>🏢 Studio ID:</span>
                    <span style={{ fontWeight: '600', color: '#333' }}>{user.studioId || 'N/A'}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', background: '#f8f9fa', borderRadius: '8px' }}>
                    <span style={{ color: '#666', fontWeight: '500' }}>📅 Joined:</span>
                    <span style={{ fontWeight: '600', color: '#333' }}>{user.createdDate ? new Date(user.createdDate).toLocaleDateString() : 'N/A'}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <Link to={`/users/edit/${user.id}`} style={{ flex: 1, background: 'linear-gradient(90deg, #667eea, #764ba2)', color: 'white', padding: '12px', borderRadius: '10px', textAlign: 'center', textDecoration: 'none', fontWeight: '600', transition: 'all 0.3s ease' }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}>
                    ✏️ Edit
                  </Link>
                  <button onClick={() => handleDelete(user.id)} style={{ flex: 1, background: 'linear-gradient(90deg, #ff6b6b, #ee5a52)', color: 'white', padding: '12px', borderRadius: '10px', border: 'none', fontWeight: '600', cursor: 'pointer', transition: 'all 0.3s ease' }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}>
                    🗑️ Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '80px 20px', animation: 'fadeIn 0.8s ease' }}>
            <div style={{ fontSize: '5rem', marginBottom: '20px' }}>👥</div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'white', marginBottom: '10px' }}>No Users Found</h3>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem' }}>Start by adding your first user!</p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
    </div>
  );
};

export default UserManagement;
