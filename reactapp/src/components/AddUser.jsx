import React, { useState } from 'react';
import axios from '../axiosConfig';
import { useNavigate } from 'react-router-dom';
import '../enhanced-ui.css';

const AddUser = () => {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    role: 'USER',
    specialty: '',
    studioId: '',
    isActive: true
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    if (!form.username.trim() || !form.email.trim() || !form.password.trim()) {
      setError('Username, email, and password are required');
      return;
    }
    
    try {
      const payload = {
        username: form.username.trim(),
        email: form.email.trim(),
        password: form.password,
        role: form.role || 'USER'
      };
      
      await axios.post('/users', payload);
      setSuccess('User created successfully!');
      setTimeout(() => navigate('/users'), 1500);
    } catch (err) {
      console.error('Error creating user:', err);
      setError(err.response?.data?.message || 'Failed to create user');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <form onSubmit={handleSubmit} style={{ background: 'rgba(255,255,255,0.95)', padding: '40px', borderRadius: '25px', boxShadow: '0 15px 50px rgba(0,0,0,0.3)', width: '100%', maxWidth: '550px', animation: 'slideIn 0.6s ease' }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #667eea, #764ba2)', borderRadius: '50%', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', animation: 'bounce 1s ease infinite' }}>
            👤
          </div>
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#333', margin: 0 }}>Create New User</h2>
          <p style={{ color: '#666', marginTop: '10px' }}>Fill in the details below</p>
        </div>

        {success && <div style={{ background: 'linear-gradient(135deg, #4caf50, #45a049)', color: 'white', padding: '15px', marginBottom: '20px', borderRadius: '12px', textAlign: 'center', fontWeight: '600', animation: 'fadeIn 0.5s ease' }}>✅ {success}</div>}
        {error && <div style={{ background: 'linear-gradient(135deg, #f44336, #e53935)', color: 'white', padding: '15px', marginBottom: '20px', borderRadius: '12px', textAlign: 'center', fontWeight: '600', animation: 'shake 0.5s ease' }}>❌ {error}</div>}

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', fontWeight: '600', color: '#333', marginBottom: '8px', fontSize: '0.95rem' }}>👤 Username *</label>
          <input type="text" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} required
            style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '2px solid #e0e0e0', fontSize: '1rem', outline: 'none', transition: 'all 0.3s ease', boxSizing: 'border-box' }}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'} />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', fontWeight: '600', color: '#333', marginBottom: '8px', fontSize: '0.95rem' }}>📧 Email *</label>
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required
            style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '2px solid #e0e0e0', fontSize: '1rem', outline: 'none', transition: 'all 0.3s ease', boxSizing: 'border-box' }}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'} />
        </div>

        <div style={{ marginBottom: '20px', position: 'relative' }}>
          <label style={{ display: 'block', fontWeight: '600', color: '#333', marginBottom: '8px', fontSize: '0.95rem' }}>🔒 Password *</label>
          <input type={showPassword ? 'text' : 'password'} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required
            style={{ width: '100%', padding: '14px 45px 14px 14px', borderRadius: '12px', border: '2px solid #e0e0e0', fontSize: '1rem', outline: 'none', transition: 'all 0.3s ease', boxSizing: 'border-box' }}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'} />
          <span onClick={() => setShowPassword(!showPassword)}
            style={{ position: 'absolute', right: '15px', top: '43px', cursor: 'pointer', fontSize: '1.3rem', transition: 'transform 0.3s ease' }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.2)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}>
            {showPassword ? '🙈' : '👁️'}
          </span>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', fontWeight: '600', color: '#333', marginBottom: '8px', fontSize: '0.95rem' }}>👑 Role *</label>
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}
            style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '2px solid #e0e0e0', fontSize: '1rem', outline: 'none', transition: 'all 0.3s ease', boxSizing: 'border-box', cursor: 'pointer' }}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}>
            <option value="USER">👤 User</option>
            <option value="ADMIN">👑 Admin</option>
          </select>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', fontWeight: '600', color: '#333', marginBottom: '8px', fontSize: '0.95rem' }}>🎯 Specialty</label>
          <input type="text" value={form.specialty} onChange={(e) => setForm({ ...form, specialty: e.target.value })}
            placeholder="e.g., Character Design, Animation"
            style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '2px solid #e0e0e0', fontSize: '1rem', outline: 'none', transition: 'all 0.3s ease', boxSizing: 'border-box' }}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'} />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', fontWeight: '600', color: '#333', marginBottom: '8px', fontSize: '0.95rem' }}>🏢 Studio ID</label>
          <input type="number" value={form.studioId} onChange={(e) => setForm({ ...form, studioId: e.target.value })}
            placeholder="Optional"
            style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '2px solid #e0e0e0', fontSize: '1rem', outline: 'none', transition: 'all 0.3s ease', boxSizing: 'border-box' }}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'} />
        </div>

        <div style={{ marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '10px', padding: '15px', background: '#f8f9fa', borderRadius: '12px' }}>
          <input type="checkbox" id="isActive" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
            style={{ width: '20px', height: '20px', cursor: 'pointer' }} />
          <label htmlFor="isActive" style={{ fontWeight: '600', color: '#333', cursor: 'pointer', fontSize: '0.95rem' }}>✅ Active User</label>
        </div>

        <button type="submit"
          style={{ width: '100%', background: 'linear-gradient(135deg, #667eea, #764ba2)', color: 'white', padding: '16px', borderRadius: '12px', border: 'none', fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.3s ease', boxShadow: '0 4px 15px rgba(102,126,234,0.4)' }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-3px)';
            e.target.style.boxShadow = '0 8px 25px rgba(102,126,234,0.6)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 15px rgba(102,126,234,0.4)';
          }}>
          ✨ Create User
        </button>
      </form>

      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
      `}</style>
    </div>
  );
};

export default AddUser;
