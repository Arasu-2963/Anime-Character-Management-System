import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '../axiosConfig';
import '../enhanced-ui.css';

const AnimeSeriesList = () => {
  const [series, setSeries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGenre, setFilterGenre] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const isAdmin = localStorage.getItem('userRole') === 'ADMIN';

  useEffect(() => {
    fetchSeries();
  }, []);

  const fetchSeries = async () => {
    try {
      const res = await axios.get('/anime-series');
      setSeries(res.data);
    } catch (err) {
      // Demo data
      setSeries([
        { id: 1, title: 'Naruto', genre: 'Action', studio: 'Pierrot', episodes: 720, status: 'Completed' },
        { id: 2, title: 'Dragon Ball Z', genre: 'Action', studio: 'Toei Animation', episodes: 291, status: 'Completed' },
        { id: 3, title: 'One Piece', genre: 'Adventure', studio: 'Toei Animation', episodes: 1000, status: 'Ongoing' },
        { id: 4, title: 'Attack on Titan', genre: 'Drama', studio: 'Mappa', episodes: 87, status: 'Completed' }
      ]);
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('🗑️ Delete this series?')) return;
    try {
      await axios.delete(`/anime-series/${id}`);
      fetchSeries();
    } catch (err) {
      setSeries(prev => prev.filter(s => s.id !== id));
    }
  };

  const filteredSeries = series.filter(s => {
    const matchesSearch = s.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         s.studio?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = filterGenre === '' || s.genre === filterGenre;
    const matchesStatus = filterStatus === '' || s.status === filterStatus;
    return matchesSearch && matchesGenre && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Ongoing': return '#4ECDC4';
      case 'Completed': return '#FFD700';
      case 'Upcoming': return '#FF6B6B';
      default: return '#9370DB';
    }
  };

  const getGenreIcon = (genre) => {
    switch (genre) {
      case 'Action': return '💥';
      case 'Adventure': return '🏴‍☠️';
      case 'Drama': return '🎭';
      case 'Comedy': return '😂';
      case 'Romance': return '💖';
      case 'Fantasy': return '🧚';
      default: return '📺';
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
            background: 'linear-gradient(45deg, #4ECDC4, #44A08D)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '20px'
          }}>
            📺 Anime Series Library
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.2rem' }}>
            Explore your anime collection
          </p>
        </div>

        {/* Filters */}
        <div className="glass-card" style={{ padding: '30px', marginBottom: '30px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', alignItems: 'end' }}>
            <div className="floating-input">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder=" "
              />
              <label>🔍 Search Series</label>
            </div>
            
            <div className="floating-input">
              <select
                value={filterGenre}
                onChange={(e) => setFilterGenre(e.target.value)}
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
                <option value="" style={{ background: '#333', color: 'white' }}>All Genres</option>
                <option value="Action" style={{ background: '#333', color: 'white' }}>💥 Action</option>
                <option value="Adventure" style={{ background: '#333', color: 'white' }}>🏴‍☠️ Adventure</option>
                <option value="Drama" style={{ background: '#333', color: 'white' }}>🎭 Drama</option>
                <option value="Comedy" style={{ background: '#333', color: 'white' }}>😂 Comedy</option>
                <option value="Romance" style={{ background: '#333', color: 'white' }}>💖 Romance</option>
              </select>
            </div>
            
            <div className="floating-input">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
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
                <option value="" style={{ background: '#333', color: 'white' }}>All Status</option>
                <option value="Ongoing" style={{ background: '#333', color: 'white' }}>🔄 Ongoing</option>
                <option value="Completed" style={{ background: '#333', color: 'white' }}>✅ Completed</option>
                <option value="Upcoming" style={{ background: '#333', color: 'white' }}>🕰️ Upcoming</option>
              </select>
            </div>
            
            {isAdmin && (
              <Link to="/anime-series/add" className="btn-anime" style={{ textDecoration: 'none', textAlign: 'center' }}>
                📺 Add New Series
              </Link>
            )}
          </div>
        </div>

        {/* Series Grid */}
        {filteredSeries.length === 0 ? (
          <div className="glass-card" style={{ padding: '60px', textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: '20px' }}>😔</div>
            <h3 style={{ color: 'white', marginBottom: '10px' }}>No Series Found</h3>
            <p style={{ color: 'rgba(255,255,255,0.7)' }}>Try adjusting your search or add a new series</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '25px' }}>
            {filteredSeries.map((s, index) => (
              <div key={s.id} className={`anime-card animate-scaleIn delay-${index * 100}`} style={{ position: 'relative' }}>
                
                {/* Series Info */}
                <div style={{ marginBottom: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                    <span style={{ fontSize: '2rem' }}>{getGenreIcon(s.genre)}</span>
                    <div>
                      <h3 style={{ 
                        color: 'white', 
                        fontSize: '1.4rem', 
                        fontWeight: '700',
                        margin: '0'
                      }}>
                        {s.title}
                      </h3>
                      <p style={{ 
                        color: 'rgba(255,255,255,0.7)', 
                        margin: '0',
                        fontSize: '0.9rem'
                      }}>
                        ID: {s.id}
                      </p>
                    </div>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
                    <div>
                      <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', marginBottom: '5px' }}>GENRE</div>
                      <div style={{ color: '#4ECDC4', fontWeight: '600' }}>{s.genre}</div>
                    </div>
                    <div>
                      <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', marginBottom: '5px' }}>STUDIO</div>
                      <div style={{ color: '#FFD700', fontWeight: '600' }}>{s.studio}</div>
                    </div>
                    <div>
                      <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', marginBottom: '5px' }}>EPISODES</div>
                      <div style={{ color: 'white', fontWeight: '600' }}>{s.episodes}</div>
                    </div>
                    <div>
                      <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', marginBottom: '5px' }}>STATUS</div>
                      <div style={{ 
                        color: getStatusColor(s.status), 
                        fontWeight: '700',
                        fontSize: '1.1rem'
                      }}>
                        {s.status}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                {isAdmin && (
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <Link 
                      to={`/anime-series/edit/${s.id}`} 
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
                      onClick={() => handleDelete(s.id)}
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

export default AnimeSeriesList;
