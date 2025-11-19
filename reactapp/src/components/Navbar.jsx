import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../enhanced-ui.css';

const Navbar = ({ isAuthenticated, onLogout }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'Dashboard', icon: '🏠' },
    { path: '/characters', label: 'Characters', icon: '🎭' },
    { path: '/anime-series', label: 'Series', icon: '📺' },
    { path: '/abilities', label: 'Abilities', icon: '⚡' },
    { path: '/users', label: 'Users', icon: '👥' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      background: isScrolled 
        ? 'rgba(255, 255, 255, 0.1)' 
        : 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      transition: 'all 0.3s ease',
      padding: '15px 0'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        
        {/* Logo */}
        <Link 
          to="/" 
          style={{
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}
        >
          <div style={{
            fontSize: '2rem',
            background: 'linear-gradient(45deg, #FFD700, #FFA500)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontWeight: '800'
          }}>
            AnimeVerse
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '30px',
          '@media (max-width: 768px)': {
            display: 'none'
          }
        }}>
          {isAuthenticated && navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                textDecoration: 'none',
                color: isActive(item.path) ? '#FFD700' : 'rgba(255, 255, 255, 0.8)',
                fontWeight: isActive(item.path) ? '600' : '500',
                fontSize: '1rem',
                transition: 'all 0.3s ease',
                padding: '8px 16px',
                borderRadius: '20px',
                background: isActive(item.path) 
                  ? 'rgba(255, 215, 0, 0.1)' 
                  : 'transparent',
                border: isActive(item.path) 
                  ? '1px solid rgba(255, 215, 0, 0.3)' 
                  : '1px solid transparent'
              }}
              onMouseEnter={(e) => {
                if (!isActive(item.path)) {
                  e.target.style.color = '#4ECDC4';
                  e.target.style.background = 'rgba(78, 205, 196, 0.1)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive(item.path)) {
                  e.target.style.color = 'rgba(255, 255, 255, 0.8)';
                  e.target.style.background = 'transparent';
                }
              }}
            >
              {item.icon} {item.label}
            </Link>
          ))}
          
          {isAuthenticated ? (
            <button
              onClick={onLogout}
              style={{
                background: 'linear-gradient(45deg, #FF6B6B, #FF8E53)',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '20px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 5px 15px rgba(255, 107, 107, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              🚪 Logout
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '15px' }}>
              <Link
                to="/login"
                style={{
                  color: 'white',
                  textDecoration: 'none',
                  padding: '10px 20px',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '20px',
                  transition: 'all 0.3s ease'
                }}
              >
                Login
              </Link>
              <Link
                to="/register"
                style={{
                  background: 'linear-gradient(45deg, #4ECDC4, #44A08D)',
                  color: 'white',
                  textDecoration: 'none',
                  padding: '10px 20px',
                  borderRadius: '20px',
                  fontWeight: '600'
                }}
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{
            display: 'none',
            '@media (max-width: 768px)': {
              display: 'block'
            },
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            color: 'white',
            padding: '10px',
            borderRadius: '10px',
            cursor: 'pointer'
          }}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'rgba(0, 0, 0, 0.9)',
          backdropFilter: 'blur(20px)',
          padding: '20px',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          {isAuthenticated && navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsMobileMenuOpen(false)}
              style={{
                display: 'block',
                color: 'white',
                textDecoration: 'none',
                padding: '15px 0',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                fontSize: '1.1rem'
              }}
            >
              {item.icon} {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
