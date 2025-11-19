// src/components/LandingPage.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentFeature, setCurrentFeature] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentFeature(prev => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    { icon: '🎭', title: 'Manage Characters', desc: 'Create and organize your favorite anime characters' },
    { icon: '⚡', title: 'Track Power Levels', desc: 'Monitor and compare character abilities' },
    { icon: '🌟', title: 'Build Universe', desc: 'Create your own anime multiverse' }
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', overflow: 'hidden' }}>
      {/* Animated Background Elements */}
      <div style={{ position: 'absolute', width: '100%', height: '100%', overflow: 'hidden' }}>
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '4px',
              height: '4px',
              background: 'rgba(255,255,255,0.3)',
              borderRadius: '50%',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <nav style={{ 
        position: 'relative', 
        zIndex: 10, 
        padding: '20px 40px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        transform: isVisible ? 'translateY(0)' : 'translateY(-50px)',
        opacity: isVisible ? 1 : 0,
        transition: 'all 0.8s ease'
      }}>
        <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'white' }}>
          AnimeVerse
        </div>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <Link 
            to="/login" 
            style={{ 
              color: 'white', 
              textDecoration: 'none', 
              padding: '10px 20px',
              border: '2px solid white',
              borderRadius: '25px',
              transition: 'all 0.3s ease',
              fontSize: '14px'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'white';
              e.target.style.color = '#667eea';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.color = 'white';
            }}
          >
           👤 User Login
          </Link>
          <Link 
            to="/admin/login" 
            style={{ 
              color: 'white', 
              textDecoration: 'none', 
              padding: '10px 20px',
              border: '2px solid #FFD700',
              borderRadius: '25px',
              transition: 'all 0.3s ease',
              fontSize: '14px'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#FFD700';
              e.target.style.color = '#667eea';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.color = 'white';
            }}
          >
            👑 Admin Login
          </Link>
          <Link 
            to="/register" 
            style={{ 
              color: '#667eea', 
              textDecoration: 'none', 
              padding: '10px 20px',
              background: 'white',
              borderRadius: '25px',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              fontSize: '14px'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div style={{ 
        position: 'relative', 
        zIndex: 5, 
        textAlign: 'center', 
        padding: '80px 20px',
        transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
        opacity: isVisible ? 1 : 0,
        transition: 'all 1s ease 0.3s'
      }}>
        <h1 style={{ 
          fontSize: '4rem', 
          fontWeight: 'bold', 
          color: 'white', 
          margin: '0 0 20px 0',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
        }}>
          Anime Character
          <br />
          <span style={{ 
            background: 'linear-gradient(45deg, #FFD700, #FFA500)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Management System
          </span>
        </h1>
        
        <p style={{ 
          fontSize: '1.3rem', 
          color: 'rgba(255,255,255,0.9)', 
          maxWidth: '600px', 
          margin: '0 auto 40px auto',
          lineHeight: '1.6'
        }}>
          Create, manage, and explore your favorite anime characters. Build your own universe with detailed character profiles, power levels, and epic storylines.
        </p>

        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            to="/register"
            style={{
              display: 'inline-block',
              padding: '15px 40px',
              background: 'linear-gradient(45deg, #FF6B6B, #FF8E53)',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '30px',
              fontSize: '18px',
              fontWeight: '600',
              boxShadow: '0 10px 30px rgba(255,107,107,0.4)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-3px)';
              e.target.style.boxShadow = '0 15px 40px rgba(255,107,107,0.6)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 10px 30px rgba(255,107,107,0.4)';
            }}
          >
            Start Building
          </Link>
          
          <button
            style={{
              padding: '15px 40px',
              background: 'transparent',
              color: 'white',
              border: '2px solid white',
              borderRadius: '30px',
              fontSize: '18px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(255,255,255,0.1)';
              e.target.style.transform = 'translateY(-3px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            Watch Demo
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div style={{ 
        position: 'relative', 
        zIndex: 5, 
        padding: '60px 20px',
        transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
        opacity: isVisible ? 1 : 0,
        transition: 'all 1s ease 0.6s'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ 
            textAlign: 'center', 
            fontSize: '2.5rem', 
            color: 'white', 
            marginBottom: '60px',
            fontWeight: 'bold'
          }}>
            Why Choose AnimeVerse?
          </h2>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '40px' 
          }}>
            {features.map((feature, index) => (
              <div
                key={index}
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(10px)',
                  padding: '40px 30px',
                  borderRadius: '20px',
                  textAlign: 'center',
                  border: '1px solid rgba(255,255,255,0.2)',
                  transform: currentFeature === index ? 'scale(1.05)' : 'scale(1)',
                  transition: 'all 0.5s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-10px)';
                  e.target.style.background = 'rgba(255,255,255,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.background = 'rgba(255,255,255,0.1)';
                }}
              >
                <div style={{ fontSize: '4rem', marginBottom: '20px' }}>
                  {feature.icon}
                </div>
                <h3 style={{ 
                  fontSize: '1.5rem', 
                  color: 'white', 
                  marginBottom: '15px',
                  fontWeight: '600'
                }}>
                  {feature.title}
                </h3>
                <p style={{ 
                  color: 'rgba(255,255,255,0.8)', 
                  fontSize: '1.1rem',
                  lineHeight: '1.5'
                }}>
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div style={{ 
        position: 'relative', 
        zIndex: 5, 
        padding: '80px 20px',
        background: 'rgba(0,0,0,0.2)',
        transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
        opacity: isVisible ? 1 : 0,
        transition: 'all 1s ease 0.9s'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px' }}>
            {[
              { number: '10K+', label: 'Characters Created' },
              { number: '500+', label: 'Active Users' },
              { number: '50+', label: 'Anime Series' },
              { number: '99%', label: 'User Satisfaction' }
            ].map((stat, index) => (
              <div key={index} style={{ color: 'white' }}>
                <div style={{ 
                  fontSize: '3rem', 
                  fontWeight: 'bold', 
                  marginBottom: '10px',
                  background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  {stat.number}
                </div>
                <div style={{ fontSize: '1.1rem', opacity: 0.9 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div style={{ 
        position: 'relative', 
        zIndex: 5, 
        textAlign: 'center', 
        padding: '80px 20px',
        transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
        opacity: isVisible ? 1 : 0,
        transition: 'all 1s ease 1.2s'
      }}>
        <h2 style={{ 
          fontSize: '2.5rem', 
          color: 'white', 
          marginBottom: '20px',
          fontWeight: 'bold'
        }}>
          Ready to Build Your Anime Universe?
        </h2>
        <p style={{ 
          fontSize: '1.2rem', 
          color: 'rgba(255,255,255,0.9)', 
          marginBottom: '40px',
          maxWidth: '500px',
          margin: '0 auto 40px auto'
        }}>
          Join thousands of anime fans creating epic character collections
        </p>
        <Link
          to="/register"
          style={{
            display: 'inline-block',
            padding: '20px 50px',
            background: 'linear-gradient(45deg, #4ECDC4, #44A08D)',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '35px',
            fontSize: '20px',
            fontWeight: '600',
            boxShadow: '0 15px 35px rgba(78,205,196,0.4)',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-5px)';
            e.target.style.boxShadow = '0 20px 45px rgba(78,205,196,0.6)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 15px 35px rgba(78,205,196,0.4)';
          }}
        >
          Get Started Free
        </Link>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @media (max-width: 768px) {
          h1 { font-size: 2.5rem !important; }
          .hero-buttons { flex-direction: column; align-items: center; }
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
