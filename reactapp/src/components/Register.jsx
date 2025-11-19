import React, { useState, useEffect } from 'react';
import axios from '../axiosConfig';
import { useNavigate } from 'react-router-dom';
import '../enhanced-ui.css';

const Register = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Create floating particles
  useEffect(() => {
    const container = document.querySelector('.particles-bg');
    if (!container) return;
    
    container.innerHTML = '';
    for (let i = 0; i < 50; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      particle.style.width = Math.random() * 4 + 2 + 'px';
      particle.style.height = particle.style.width;
      particle.style.animationDelay = Math.random() * 6 + 's';
      container.appendChild(particle);
    }
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    
    try {
      await axios.post('/auth/register', form);
      setSuccess('🎉 Registration successful! Redirecting to login...');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      console.error('Registration error:', err);
      if (err.code === 'ERR_NETWORK' || err.message?.includes('Network')) {
        setError('❌ Cannot reach backend. Make sure Spring Boot is running on port 8080');
      } else {
        setError(err.response?.data?.message || err.response?.data?.error || err.message || '❌ Registration failed. Try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="enhanced-auth-page animated-bg">
      <div className="particles-bg"></div>
      
      <div className="enhanced-auth-container">
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 style={{
            background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontSize: '2.5rem',
            fontWeight: '800',
            marginBottom: '10px',
            fontFamily: 'Orbitron, sans-serif'
          }}>AnimeVerse</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '16px' }}>Create your account</p>
        </div>

        {success && (
          <div className="alert-anime alert-success">
            {success}
          </div>
        )}
        
        {error && (
          <div className="alert-anime alert-danger">
            {error}
          </div>
        )}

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
            <label>Email Address</label>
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
            <label>Password</label>
          </div>

          <div className="anime-checkbox">
            <input
              type="checkbox"
              id="showPassword"
              checked={showPassword}
              onChange={() => setShowPassword(!showPassword)}
            />
            <label htmlFor="showPassword">Show Password</label>
          </div>

          <button
            type="submit"
            className="btn-anime"
            disabled={loading}
            style={{ width: '100%', marginTop: '20px' }}
          >
            {loading ? (
              <div className="loading-spinner" style={{ width: '20px', height: '20px', margin: '0 auto' }}></div>
            ) : (
              '🚀 Create Account'
            )}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <p style={{ color: 'rgba(255,255,255,0.7)' }}>
            Already have an account?{' '}
            <span
              onClick={() => navigate('/login')}
              style={{
                color: '#4ECDC4',
                cursor: 'pointer',
                textDecoration: 'underline',
                fontWeight: '600'
              }}
            >
              Sign In
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;