import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from '../axiosConfig';
import '../enhanced-ui.css';

const AdminLogin = ({ setAuth }) => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const container = document.querySelector('.particles-bg');
    if (!container) return;
    
    container.innerHTML = '';
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      particle.style.width = (Math.random() * 4 + 2) + 'px';
      particle.style.height = particle.style.width;
      particle.style.animationDelay = Math.random() * 6 + 's';
      particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
      container.appendChild(particle);
    }
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const res = await axios.post('/auth/login', form);
      const data = res.data;
      
      if (data.role !== 'ADMIN') {
        setError('🚫 Access denied. Admin credentials required.');
        setIsLoading(false);
        return;
      }
      
      localStorage.setItem('token', data.token);
      localStorage.setItem('userId', data.userId);
      localStorage.setItem('username', data.username);
      localStorage.setItem('userEmail', data.email);
      localStorage.setItem('userRole', data.role);
      setAuth(true);
      navigate('/dashboard');
    } catch (err) {
      console.error('Admin login error:', err);
      if (err.code === 'ERR_NETWORK' || err.message?.includes('Network')) {
        setError('❌ Cannot reach backend. Make sure Spring Boot is running on port 8080.');
      } else {
        setError('❌ ' + (err.response?.data?.message || err.message || 'Invalid credentials'));
      }
    }
    setIsLoading(false);
  };

  return (
    <div className="enhanced-auth-page" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%, #FFD700 200%)' }}>
      <div className="particles-bg"></div>
      
      <div className="enhanced-auth-container">
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{ fontSize: '4rem', marginBottom: '10px' }}>👑</div>
          <h1 style={{ 
            fontSize: '2.5rem', 
            fontWeight: '800', 
            background: 'linear-gradient(45deg, #FFD700, #FFA500)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '10px'
          }}>
            Admin Portal
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem' }}>
            Administrator Access Only
          </p>
        </div>

        {error && <div className="alert-anime alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="floating-input">
            <input 
              type="email" 
              name="email" 
              value={form.email} 
              onChange={handleChange} 
              placeholder=" "
              required 
            />
            <label>👑 Admin Email</label>
          </div>

          <div className="floating-input">
            <input 
              type={showPassword ? 'text' : 'password'} 
              name="password" 
              value={form.password} 
              onChange={handleChange} 
              placeholder=" "
              required 
            />
            <label>🔐 Admin Password</label>
          </div>

          <div className="anime-checkbox">
            <input 
              type="checkbox" 
              id="showPassword" 
              checked={showPassword} 
              onChange={() => setShowPassword(!showPassword)} 
            />
            <label htmlFor="showPassword">👁️ Show Password</label>
          </div>

          <button 
            type="submit" 
            className="btn-anime" 
            disabled={isLoading}
            style={{ 
              width: '100%', 
              marginTop: '20px',
              background: 'linear-gradient(45deg, #FFD700, #FFA500)'
            }}
          >
            {isLoading ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                <div className="loading-spinner" style={{ width: '20px', height: '20px', margin: '0' }}></div>
                Authenticating...
              </div>
            ) : (
              '👑 Admin Sign In'
            )}
          </button>
        </form>

        <div style={{ 
          textAlign: 'center', 
          marginTop: '30px', 
          padding: '20px 0', 
          borderTop: '1px solid rgba(255,255,255,0.2)' 
        }}>
          <span style={{ color: 'rgba(255,255,255,0.8)' }}>Need admin access? </span>
          <Link 
            to="/admin/register" 
            style={{ 
              color: '#FFD700', 
              textDecoration: 'none', 
              fontWeight: '600'
            }}
          >
            Register as Admin ⚡
          </Link>
          <br />
          <Link 
            to="/" 
            style={{ 
              color: '#4ECDC4', 
              textDecoration: 'none', 
              fontSize: '0.9rem',
              marginTop: '10px',
              display: 'inline-block'
            }}
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
