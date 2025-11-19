import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from '../axiosConfig';
import '../enhanced-ui.css';

const Login = ({ setAuth }) => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const container = document.querySelector('.particles-bg');
    if (!container) return;
    
    container.innerHTML = '';
    for (let i = 0; i < 15; i++) {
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
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      const res = await axios.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userRole', 'user');
      setAuth(true);
      navigate('/');
    } catch (err) {
      console.error('Login error:', err);
      if (err.code === 'ERR_NETWORK' || err.message?.includes('Network')) {
        setError('❌ Cannot reach backend. Make sure Spring Boot is running on port 8080');
      } else {
        setError(err.response?.data?.message || err.response?.data?.error || err.message || '❌ Invalid email or password');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="enhanced-auth-page animated-bg">
      <div className="particles-bg"></div>
      
      <div className="enhanced-auth-container">
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{ 
            fontSize: '2.5rem', 
            fontWeight: '800', 
            background: 'linear-gradient(45deg, #4ECDC4, #44A08D)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '10px'
          }}>
            Welcome Back
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem' }}>
            Continue your anime adventure
          </p>
        </div>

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
            <label>📧 Email Address</label>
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
            <label>🔐 Password</label>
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
            style={{ width: '100%', marginTop: '20px' }}
          >
            {isLoading ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                <div className="loading-spinner" style={{ width: '20px', height: '20px', margin: '0' }}></div>
                Signing In...
              </div>
            ) : (
              '🚀 Sign In'
            )}
          </button>
        </form>

        <div style={{ 
          textAlign: 'center', 
          marginTop: '30px', 
          padding: '20px 0', 
          borderTop: '1px solid rgba(255,255,255,0.2)' 
        }}>
          <div style={{ marginBottom: '15px' }}>
            <span style={{ color: 'rgba(255,255,255,0.8)' }}>Don't have an account? </span>
            <Link 
              to="/register" 
              style={{ 
                color: '#4ECDC4', 
                textDecoration: 'none', 
                fontWeight: '600',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.color = '#44A08D';
                e.target.style.textShadow = '0 0 10px rgba(78, 205, 196, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.target.style.color = '#4ECDC4';
                e.target.style.textShadow = 'none';
              }}
            >
              Join Now ✨
            </Link>
          </div>
          <div>
            <span style={{ color: 'rgba(255,255,255,0.8)' }}>Admin? </span>
            <Link 
              to="/admin/login" 
              style={{ 
                color: '#FFD700', 
                textDecoration: 'none', 
                fontWeight: '600',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.color = '#FFA500';
                e.target.style.textShadow = '0 0 10px rgba(255, 215, 0, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.target.style.color = '#FFD700';
                e.target.style.textShadow = 'none';
              }}
            >
              Admin Login 👑
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
