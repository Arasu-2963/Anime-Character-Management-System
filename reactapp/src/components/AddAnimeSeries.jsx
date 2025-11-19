import React, { useState } from 'react';
import axios from '../axiosConfig';
import { useNavigate } from 'react-router-dom';

const AddAnimeSeries = () => {
  const [form, setForm] = useState({ title: '', genre: '', studio: '', episodes: '', status: '', popularity: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    if (!form.title.trim()) {
      setError('Title is required');
      return;
    }
    
    try {
      const payload = {
        title: form.title.trim(),
        genre: form.genre.trim() || null,
        studio: form.studio.trim() || null,
        episodes: form.episodes ? Number(form.episodes) : null,
        releaseDate: null,
        status: form.status || null,
        popularity: form.popularity ? Number(form.popularity) : null
      };
      
      await axios.post('/anime-series', payload);
      setSuccess('Series added!');
      setTimeout(() => navigate('/anime-series'), 1000);
    } catch (err) {
      console.error('Error adding series:', err);
      setError(err.response?.data?.message || 'Failed to add series');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #E6E6FA 0%, #87CEEB 50%, #FFB347 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <form onSubmit={handleSubmit} style={{ background: 'linear-gradient(135deg, #6a11cb, #2575fc)', color: 'white', padding: '30px 40px', borderRadius: '20px', boxShadow: '0 8px 25px rgba(0, 0, 0, 0.3)', width: '100%', maxWidth: '500px' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', fontWeight: 'bold', color: '#fff', marginBottom: '20px' }}>Add Anime Series</h2>
        {success && <div style={{ background: 'rgba(76, 175, 80, 0.2)', color: '#4caf50', padding: '12px', marginBottom: '15px', borderRadius: '10px', textAlign: 'center', fontWeight: 'bold' }}>{success}</div>}
        {error && <div style={{ background: 'rgba(244, 67, 54, 0.2)', color: '#f44336', padding: '12px', marginBottom: '15px', borderRadius: '10px', textAlign: 'center', fontWeight: 'bold' }}>{error}</div>}
        
        <label style={{ fontWeight: 'bold', color: '#ffe082', fontSize: '1rem', marginBottom: '8px', display: 'block' }}>Title</label>
        <input type="text" name="title" value={form.title} onChange={handleChange} required style={{ width: '100%', padding: '12px 14px', marginBottom: '15px', borderRadius: '8px', border: 'none', fontSize: '1rem', outline: 'none', boxSizing: 'border-box' }} />
        
        <label style={{ fontWeight: 'bold', color: '#ffe082', fontSize: '1rem', marginBottom: '8px', display: 'block' }}>Genre</label>
        <input type="text" name="genre" value={form.genre} onChange={handleChange} style={{ width: '100%', padding: '12px 14px', marginBottom: '15px', borderRadius: '8px', border: 'none', fontSize: '1rem', outline: 'none', boxSizing: 'border-box' }} />
        
        <label style={{ fontWeight: 'bold', color: '#ffe082', fontSize: '1rem', marginBottom: '8px', display: 'block' }}>Studio</label>
        <input type="text" name="studio" value={form.studio} onChange={handleChange} style={{ width: '100%', padding: '12px 14px', marginBottom: '15px', borderRadius: '8px', border: 'none', fontSize: '1rem', outline: 'none', boxSizing: 'border-box' }} />
        
        <label style={{ fontWeight: 'bold', color: '#ffe082', fontSize: '1rem', marginBottom: '8px', display: 'block' }}>Episodes</label>
        <input type="number" name="episodes" value={form.episodes} onChange={handleChange} style={{ width: '100%', padding: '12px 14px', marginBottom: '15px', borderRadius: '8px', border: 'none', fontSize: '1rem', outline: 'none', boxSizing: 'border-box' }} />
        
        <label style={{ fontWeight: 'bold', color: '#ffe082', fontSize: '1rem', marginBottom: '8px', display: 'block' }}>Status</label>
        <select name="status" value={form.status} onChange={handleChange} style={{ width: '100%', padding: '12px 14px', marginBottom: '15px', borderRadius: '8px', border: 'none', fontSize: '1rem', outline: 'none', boxSizing: 'border-box' }}>
          <option value="">Select Status</option>
          <option value="Ongoing">Ongoing</option>
          <option value="Completed">Completed</option>
          <option value="Upcoming">Upcoming</option>
        </select>
        
        <label style={{ fontWeight: 'bold', color: '#ffe082', fontSize: '1rem', marginBottom: '8px', display: 'block' }}>Popularity (1-100)</label>
        <input type="number" name="popularity" value={form.popularity} onChange={handleChange} style={{ width: '100%', padding: '12px 14px', marginBottom: '15px', borderRadius: '8px', border: 'none', fontSize: '1rem', outline: 'none', boxSizing: 'border-box' }} />
        
        <button type="submit" style={{ width: '100%', background: 'linear-gradient(90px, #ff6f61, #ff8e53)', border: 'none', color: 'white', fontWeight: 'bold', padding: '12px', borderRadius: '8px', fontSize: '1.1rem', cursor: 'pointer' }}>Add Series</button>
      </form>
    </div>
  );
};

export default AddAnimeSeries;
