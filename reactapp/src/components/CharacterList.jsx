import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '../axiosConfig';
import '../enhanced-ui.css';

const CharacterList = () => {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('');
  const isAdmin = localStorage.getItem('userRole') === 'ADMIN';

  const fetchCharacters = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get('/characters');
      setCharacters(res.data);
    } catch (err) {
      console.error('Error fetching characters:', err);
      setError('Failed to load characters. Please ensure backend is running.');
      setCharacters([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCharacters();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('🚨 Are you sure you want to delete this character?')) return;
    setError('');
    setSuccess('');
    try {
      await axios.delete(`/characters/${id}`);
      setSuccess('✨ Character deleted successfully');
      fetchCharacters();
    } catch (err) {
      console.error('Error deleting character:', err);
      setError('Failed to delete character. Please try again.');
    }
  };

  const filteredCharacters = characters.filter(char => {
    const matchesSearch = char.characterName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         char.animeSeries.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === '' || char.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const getPowerLevelColor = (level) => {
    if (level >= 10000) return '#FF6B6B';
    if (level >= 5000) return '#FFD700';
    if (level >= 1000) return '#4ECDC4';
    return '#9370DB';
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'Protagonist': return '🏆';
      case 'Deuteragonist': return '🥈';
      case 'Antagonist': return '👿';
      case 'Supporting': return '👥';
      default: return '🎭';
    }
  };

  if (loading) {
    return (
      <div className="animated-bg" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="animated-bg" style={{ minHeight: '100vh', padding: '40px 20px' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* Header */}
        <div className="glass-card" style={{ padding: '40px', marginBottom: '40px', textAlign: 'center' }}>
          <h1 style={{ 
            fontSize: '3rem', 
            fontWeight: '800', 
            background: 'linear-gradient(45deg, #667eea, #764ba2)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '20px'
          }}>
            🎭 Anime Characters
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.2rem' }}>
            Manage your anime character collection
          </p>
        </div>

        {/* Filters */}
        <div className="glass-card" style={{ padding: '30px', marginBottom: '30px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', alignItems: 'end' }}>
            <div className="floating-input">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder=" "
              />
              <label>🔍 Search Characters</label>
            </div>
            
            <div className="floating-input">
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                style={{ 
                  width: '100%',
                  padding: '15px 20px',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '15px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  fontSize: '16px'
                }}
              >
                <option value="" style={{ background: '#333', color: 'white' }}>All Roles</option>
                <option value="Protagonist" style={{ background: '#333', color: 'white' }}>Protagonist</option>
                <option value="Deuteragonist" style={{ background: '#333', color: 'white' }}>Deuteragonist</option>
                <option value="Antagonist" style={{ background: '#333', color: 'white' }}>Antagonist</option>
                <option value="Supporting" style={{ background: '#333', color: 'white' }}>Supporting</option>
              </select>
            </div>
            
            {isAdmin && (
              <Link to="/add" className="btn-anime" style={{ textDecoration: 'none', textAlign: 'center' }}>
                ➕ Add New Character
              </Link>
            )}
          </div>
        </div>

        {/* Alerts */}
        {success && <div className="alert-anime alert-success">{success}</div>}
        {error && <div className="alert-anime alert-danger">{error}</div>}

        {/* Characters Grid */}
        {filteredCharacters.length === 0 ? (
          <div className="glass-card" style={{ padding: '60px', textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: '20px' }}>😭</div>
            <h3 style={{ color: 'white', marginBottom: '10px' }}>No Characters Found</h3>
            <p style={{ color: 'rgba(255,255,255,0.7)' }}>Try adjusting your search or add a new character</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '25px' }}>
            {filteredCharacters.map((char, index) => (
              <div key={char.id} className={`anime-card animate-scaleIn delay-${index * 100}`} style={{ position: 'relative' }}>
                
                {/* Character Info */}
                <div style={{ marginBottom: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                    <span style={{ fontSize: '2rem' }}>{getRoleIcon(char.role)}</span>
                    <div>
                      <h3 style={{ 
                        color: 'white', 
                        fontSize: '1.4rem', 
                        fontWeight: '700',
                        margin: '0'
                      }}>
                        {char.characterName}
                      </h3>
                      <p style={{ 
                        color: 'rgba(255,255,255,0.7)', 
                        margin: '0',
                        fontSize: '0.9rem'
                      }}>
                        ID: {char.id}
                      </p>
                    </div>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
                    <div>
                      <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', marginBottom: '5px' }}>SERIES</div>
                      <div style={{ color: '#4ECDC4', fontWeight: '600' }}>{char.animeSeries}</div>
                    </div>
                    <div>
                      <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', marginBottom: '5px' }}>ROLE</div>
                      <div style={{ color: '#FFD700', fontWeight: '600' }}>{char.role}</div>
                    </div>
                    <div>
                      <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', marginBottom: '5px' }}>AGE</div>
                      <div style={{ color: 'white', fontWeight: '600' }}>{char.age} years</div>
                    </div>
                    <div>
                      <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', marginBottom: '5px' }}>POWER</div>
                      <div style={{ 
                        color: getPowerLevelColor(char.powerLevel), 
                        fontWeight: '700',
                        fontSize: '1.1rem'
                      }}>
                        {char.powerLevel?.toLocaleString() || 'Unknown'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                {isAdmin && (
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <Link 
                      to={`/edit/${char.id}`} 
                      style={{
                        flex: 1,
                        background: 'linear-gradient(45deg, #4ECDC4, #44A08D)',
                        color: 'white',
                        padding: '12px',
                        borderRadius: '10px',
                        textDecoration: 'none',
                        textAlign: 'center',
                        fontWeight: '600',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 5px 15px rgba(78, 205, 196, 0.4)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      ✏️ Edit
                    </Link>
                    
                    <button 
                      onClick={() => handleDelete(char.id)}
                      style={{
                        flex: 1,
                        background: 'linear-gradient(45deg, #FF6B6B, #FF8E53)',
                        color: 'white',
                        padding: '12px',
                        border: 'none',
                        borderRadius: '10px',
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
                      🗑️ Delete
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CharacterList;
