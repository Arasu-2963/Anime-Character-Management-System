import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from '../axiosConfig';
import '../enhanced-ui.css';

const AdminRegister = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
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
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);
    
    try {
      await axios.post('/auth/admin/register', {
        email: form.email,
        password: form.password,
        username: form.email.split('@')[0]
      });
      
      setSuccess('🎉 Admin registration successful! Redirecting to login...');
      setTimeout(() => navigate('/admin/login'), 1500);
    } catch (err) {
      console.error('Admin registration error:', err);
      if (err.code === 'ERR_NETWORK' || err.message?.includes('Network')) {
        setError('❌ Cannot reach backend. Make sure Spring Boot is running on port 8080.');
      } else {
        setError('❌ ' + (err.response?.data?.message || err.message || 'Registration failed. Try again.'));
      }
    }
    setIsLoading(false);
  };

  return (
    <div className="enhanced-auth-page" style={{ background: 'linear-gradient(135deg, #9370DB 0%, #BA55D3 100%, #FFD700 200%)' }}>
      <div className="particles-bg"></div>
      
      <div className="enhanced-auth-container">
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{ fontSize: '4rem', marginBottom: '10px' }}>👑</div>
          <h1 style={{ 
            fontSize: '2.5rem', 
            fontWeight: '800', 
            background: 'linear-gradient(45deg, #9370DB, #BA55D3)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '10px'
          }}>
            Admin Registration
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem' }}>
            Create your admin account
          </p>
        </div>

        {success && <div className="alert-anime alert-success">{success}</div>}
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
            <label>🔒 Admin Password</label>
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
              background: 'linear-gradient(45deg, #9370DB, #BA55D3)'
            }}
          >
            {isLoading ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                <div className="loading-spinner" style={{ width: '20px', height: '20px', margin: '0' }}></div>
                Creating Account...
              </div>
            ) : (
              '👑 Register as Admin'
            )}
          </button>
        </form>

        <div style={{ 
          textAlign: 'center', 
          marginTop: '30px', 
          padding: '20px 0', 
          borderTop: '1px solid rgba(255,255,255,0.2)' 
        }}>
          <span style={{ color: 'rgba(255,255,255,0.8)' }}>Already have an account? </span>
          <Link 
            to="/admin/login" 
            style={{ 
              color: '#9370DB', 
              textDecoration: 'none', 
              fontWeight: '600'
            }}
          >
            Admin Sign In ⚡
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

export default AdminRegister;
