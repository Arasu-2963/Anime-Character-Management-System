import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '../axiosConfig';
import '../enhanced-ui.css';

const Dashboard = () => {
  const [stats, setStats] = useState({ characters: 0, series: 0, abilities: 0, users: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchStats();
    createFloatingElements();
  }, []);

  const createFloatingElements = () => {
    const container = document.querySelector('.dashboard-bg');
    if (!container) return;
    
    for (let i = 0; i < 20; i++) {
      const element = document.createElement('div');
      element.className = 'floating-element';
      element.style.cssText = `
        position: absolute;
        width: ${Math.random() * 6 + 3}px;
        height: ${Math.random() * 6 + 3}px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: float ${Math.random() * 6 + 4}s ease-in-out infinite;
        animation-delay: ${Math.random() * 3}s;
      `;
      container.appendChild(element);
    }
  };

  const fetchStats = async () => {
    try {
      const [chars, series, abilities, users] = await Promise.all([
        axios.get('/characters'),
        axios.get('/anime-series'),
        axios.get('/abilities'),
        axios.get('/users')
      ]);
      setStats({
        characters: chars.data.length,
        series: series.data.length,
        abilities: abilities.data.length,
        users: users.data.length
      });
    } catch (err) {
      console.error(err);
      // Fallback data for demo
      setStats({ characters: 42, series: 15, abilities: 128, users: 8 });
    } finally {
      setIsLoading(false);
    }
  };

  const cards = [
    { 
      title: 'Characters', 
      count: stats.characters, 
      icon: '🎭', 
      link: '/characters', 
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      description: 'Manage anime characters'
    },
    { 
      title: 'Anime Series', 
      count: stats.series, 
      icon: '📺', 
      link: '/anime-series', 
      gradient: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)',
      description: 'Browse anime series'
    },
    { 
      title: 'Abilities', 
      count: stats.abilities, 
      icon: '⚡', 
      link: '/abilities', 
      gradient: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
      description: 'Character powers & skills'
    },
    { 
      title: 'Users', 
      count: stats.users, 
      icon: '👥', 
      link: '/users', 
      gradient: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
      description: 'Community members'
    }
  ];

  const quickActions = [
    { title: 'Add Character', icon: '🎭', link: '/add', gradient: 'linear-gradient(45deg, #FF6B6B, #FF8E53)' },
    { title: 'Add Series', icon: '📺', link: '/anime-series/add', gradient: 'linear-gradient(45deg, #4ECDC4, #44A08D)' },
    { title: 'Add Ability', icon: '⚡', link: '/abilities/add', gradient: 'linear-gradient(45deg, #667eea, #764ba2)' },
    { title: 'Add User', icon: '👥', link: '/users/add', gradient: 'linear-gradient(45deg, #9370DB, #BA55D3)' }
  ];

  if (isLoading) {
    return (
      <div className="animated-bg" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="dashboard-bg animated-bg" style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px 20px', position: 'relative', zIndex: 10 }}>
        
        {/* Header Section */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }} className="animate-fadeInDown">
          <h1 style={{ 
            fontSize: 'clamp(2.5rem, 5vw, 4rem)', 
            fontWeight: '800', 
            background: 'linear-gradient(45deg, #FFD700, #FFA500, #FF6B6B, #4ECDC4)',
            backgroundSize: '300% 300%',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '20px',
            animation: 'gradient 8s ease infinite'
          }}>
            AnimeVerse Dashboard
          </h1>
          <p style={{ 
            fontSize: '1.2rem', 
            color: 'rgba(255,255,255,0.8)', 
            maxWidth: '600px', 
            margin: '0 auto' 
          }}>
            Welcome to your anime character management hub
          </p>
        </div>

        {/* Stats Cards */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '30px', 
          marginBottom: '60px' 
        }}>
          {cards.map((card, idx) => (
            <Link 
              key={idx} 
              to={card.link} 
              style={{ textDecoration: 'none' }} 
              className={`animate-scaleIn delay-${idx * 100}`}
            >
              <div className="anime-card" style={{
                background: card.gradient,
                color: 'white',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{
                  position: 'absolute',
                  top: '-50%',
                  right: '-50%',
                  width: '100px',
                  height: '100px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '50%',
                  transform: 'rotate(45deg)'
                }}></div>
                
                <div style={{ position: 'relative', zIndex: 2 }}>
                  <div style={{ 
                    fontSize: '4rem', 
                    marginBottom: '20px',
                    filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.3))'
                  }}>
                    {card.icon}
                  </div>
                  <h3 style={{ 
                    fontSize: '1.5rem', 
                    marginBottom: '10px', 
                    fontWeight: '700' 
                  }}>
                    {card.title}
                  </h3>
                  <div style={{ 
                    fontSize: '3rem', 
                    fontWeight: '900', 
                    marginBottom: '10px',
                    textShadow: '0 0 20px rgba(255,255,255,0.5)'
                  }}>
                    {card.count}
                  </div>
                  <p style={{ 
                    fontSize: '0.9rem', 
                    opacity: 0.9 
                  }}>
                    {card.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="animate-fadeInUp delay-400 glass-card" style={{ padding: '50px 40px' }}>
          <h2 style={{ 
            fontSize: '2.5rem', 
            color: 'white', 
            marginBottom: '40px', 
            textAlign: 'center',
            fontWeight: '700'
          }}>
            🚀 Quick Actions
          </h2>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '25px' 
          }}>
            {quickActions.map((action, idx) => (
              <Link 
                key={idx}
                to={action.link} 
                className="hover-scale" 
                style={{ 
                  background: action.gradient,
                  color: 'white', 
                  padding: '25px 20px', 
                  borderRadius: '20px', 
                  textAlign: 'center', 
                  textDecoration: 'none', 
                  fontWeight: '600', 
                  fontSize: '1.1rem', 
                  transition: 'all 0.3s ease', 
                  boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'rgba(255,255,255,0.1)',
                  transform: 'translateX(-100%)',
                  transition: 'transform 0.3s ease'
                }}></div>
                
                <div style={{ position: 'relative', zIndex: 2 }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>
                    {action.icon}
                  </div>
                  {action.title}
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity Section */}
        <div className="animate-fadeInUp delay-600 glass-card" style={{ padding: '40px', marginTop: '40px' }}>
          <h3 style={{ 
            fontSize: '2rem', 
            color: 'white', 
            marginBottom: '30px',
            textAlign: 'center'
          }}>
            📊 System Overview
          </h3>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '30px',
            textAlign: 'center'
          }}>
            <div>
              <div style={{ fontSize: '2.5rem', color: '#4ECDC4', fontWeight: 'bold' }}>98%</div>
              <div style={{ color: 'rgba(255,255,255,0.8)' }}>System Health</div>
            </div>
            <div>
              <div style={{ fontSize: '2.5rem', color: '#FFD700', fontWeight: 'bold' }}>24/7</div>
              <div style={{ color: 'rgba(255,255,255,0.8)' }}>Uptime</div>
            </div>
            <div>
              <div style={{ fontSize: '2.5rem', color: '#FF6B6B', fontWeight: 'bold' }}>∞</div>
              <div style={{ color: 'rgba(255,255,255,0.8)' }}>Possibilities</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
