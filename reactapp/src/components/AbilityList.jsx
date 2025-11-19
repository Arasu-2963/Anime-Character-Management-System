import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '../axiosConfig';
import '../enhanced-ui.css';

const AbilityList = () => {
  const [abilities, setAbilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const isAdmin = localStorage.getItem('userRole') === 'ADMIN';

  useEffect(() => {
    fetchAbilities();
  }, []);

  const fetchAbilities = async () => {
    try {
      const res = await axios.get('/abilities');
      setAbilities(res.data);
    } catch (err) {
      // Demo data
      setAbilities([
        { id: 1, abilityName: 'Rasengan', category: 'Ninjutsu', description: 'A spinning ball of chakra', powerLevel: 8500 },
        { id: 2, abilityName: 'Kamehameha', category: 'Energy Attack', description: 'Powerful energy wave', powerLevel: 12000 },
        { id: 3, abilityName: 'Sharingan', category: 'Dojutsu', description: 'Copy wheel eye technique', powerLevel: 9000 }
      ]);
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('🗑️ Delete this ability?')) return;
    try {
      await axios.delete(`/abilities/${id}`);
      fetchAbilities();
    } catch (err) {
      setAbilities(prev => prev.filter(a => a.id !== id));
    }
  };

  const filteredAbilities = abilities.filter(ability => {
    const matchesSearch = ability.abilityName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ability.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === '' || ability.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const getPowerLevelColor = (level) => {
    if (level >= 10000) return '#FF6B6B';
    if (level >= 7500) return '#FFD700';
    if (level >= 5000) return '#4ECDC4';
    return '#9370DB';
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Ninjutsu': return '🥷';
      case 'Energy Attack': return '⚡';
      case 'Dojutsu': return '👁️';
      case 'Physical': return '💪';
      case 'Magic': return '🔮';
      default: return '✨';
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
            background: 'linear-gradient(45deg, #FFD700, #FFA500)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '20px'
          }}>
            ⚡ Character Abilities
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.2rem' }}>
            Powers & Skills Database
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
              <label>🔍 Search Abilities</label>
            </div>
            
            <div className="floating-input">
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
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
                <option value="" style={{ background: '#333', color: 'white' }}>All Categories</option>
                <option value="Ninjutsu" style={{ background: '#333', color: 'white' }}>🥷 Ninjutsu</option>
                <option value="Energy Attack" style={{ background: '#333', color: 'white' }}>⚡ Energy Attack</option>
                <option value="Dojutsu" style={{ background: '#333', color: 'white' }}>👁️ Dojutsu</option>
                <option value="Physical" style={{ background: '#333', color: 'white' }}>💪 Physical</option>
                <option value="Magic" style={{ background: '#333', color: 'white' }}>🔮 Magic</option>
              </select>
            </div>
            
            {isAdmin && (
              <Link to="/abilities/add" className="btn-anime" style={{ textDecoration: 'none', textAlign: 'center' }}>
                ⚡ Add New Ability
              </Link>
            )}
          </div>
        </div>

        {/* Abilities Grid */}
        {filteredAbilities.length === 0 ? (
          <div className="glass-card" style={{ padding: '60px', textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: '20px' }}>😔</div>
            <h3 style={{ color: 'white', marginBottom: '10px' }}>No Abilities Found</h3>
            <p style={{ color: 'rgba(255,255,255,0.7)' }}>Try adjusting your search or add a new ability</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '25px' }}>
            {filteredAbilities.map((ability, index) => (
              <div key={ability.id} className={`anime-card animate-scaleIn delay-${index * 100}`} style={{ position: 'relative' }}>
                
                {/* Ability Info */}
                <div style={{ marginBottom: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                    <span style={{ fontSize: '2rem' }}>{getCategoryIcon(ability.category)}</span>
                    <div>
                      <h3 style={{ 
                        color: 'white', 
                        fontSize: '1.4rem', 
                        fontWeight: '700',
                        margin: '0'
                      }}>
                        {ability.abilityName}
                      </h3>
                      <p style={{ 
                        color: 'rgba(255,255,255,0.7)', 
                        margin: '0',
                        fontSize: '0.9rem'
                      }}>
                        ID: {ability.id}
                      </p>
                    </div>
                  </div>
                  
                  <div style={{ marginBottom: '20px' }}>
                    <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', marginBottom: '5px' }}>CATEGORY</div>
                    <div style={{ color: '#4ECDC4', fontWeight: '600', marginBottom: '15px' }}>{ability.category}</div>
                    
                    <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', marginBottom: '5px' }}>DESCRIPTION</div>
                    <div style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '15px', lineHeight: '1.4' }}>{ability.description}</div>
                    
                    <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', marginBottom: '5px' }}>POWER LEVEL</div>
                    <div style={{ 
                      color: getPowerLevelColor(ability.powerLevel), 
                      fontWeight: '700',
                      fontSize: '1.5rem'
                    }}>
                      {ability.powerLevel?.toLocaleString() || 'Unknown'}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                {isAdmin && (
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <Link 
                      to={`/abilities/edit/${ability.id}`} 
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
                    >
                      ✏️ Edit
                    </Link>
                    
                    <button 
                      onClick={() => handleDelete(ability.id)}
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

export default AbilityList;
