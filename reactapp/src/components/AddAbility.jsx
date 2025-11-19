import React, { useState, useEffect } from 'react';
import axios from '../axiosConfig';
import { useNavigate } from 'react-router-dom';

const AddAbility = () => {
  const [form, setForm] = useState({ characterId: '', abilityName: '', description: '', powerLevel: '', category: '' });
  const [characters, setCharacters] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const res = await axios.get('/characters');
        setCharacters(res.data);
      } catch (err) {
        console.error('Error fetching characters:', err);
        setCharacters([]);
      }
      setLoading(false);
    };
    fetchCharacters();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    if (!form.characterId) {
      setError('Please select a character');
      return;
    }
    
    if (!form.abilityName.trim()) {
      setError('Ability name is required');
      return;
    }
    
    try {
      const payload = {
        characterId: Number(form.characterId),
        abilityName: form.abilityName.trim(),
        description: form.description.trim() || null,
        powerLevel: form.powerLevel ? Number(form.powerLevel) : null,
        category: form.category || null
      };
      
      await axios.post('/abilities', payload);
      setSuccess('✨ Ability added!');
      setTimeout(() => navigate('/abilities'), 1000);
    } catch (err) {
      console.error('Error adding ability:', err);
      setError(err.response?.data?.message || 'Failed to add ability');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #E6E6FA 0%, #87CEEB 50%, #FFB347 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <form onSubmit={handleSubmit} style={{ background: 'linear-gradient(135deg, #6a11cb, #2575fc)', color: 'white', padding: '30px 40px', borderRadius: '20px', boxShadow: '0 8px 25px rgba(0, 0, 0, 0.3)', width: '100%', maxWidth: '500px' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', fontWeight: 'bold', color: '#fff', marginBottom: '20px' }}>⚡ Add Ability</h2>
        {success && <div style={{ background: 'rgba(76, 175, 80, 0.2)', color: '#4caf50', padding: '12px', marginBottom: '15px', borderRadius: '10px', textAlign: 'center', fontWeight: 'bold' }}>{success}</div>}
        {error && <div style={{ background: 'rgba(244, 67, 54, 0.2)', color: '#f44336', padding: '12px', marginBottom: '15px', borderRadius: '10px', textAlign: 'center', fontWeight: 'bold' }}>{error}</div>}
        
        {loading ? (
          <div style={{ textAlign: 'center', color: '#fff' }}>Loading characters...</div>
        ) : (
          <>
            <label style={{ fontWeight: 'bold', color: '#ffe082', fontSize: '1rem', marginBottom: '8px', display: 'block' }}>🎭 Select Character *</label>
            <select 
              value={form.characterId} 
              onChange={(e) => setForm({ ...form, characterId: e.target.value })} 
              required 
              style={{ width: '100%', padding: '12px 14px', marginBottom: '15px', borderRadius: '8px', border: 'none', fontSize: '1rem', outline: 'none', boxSizing: 'border-box', background: '#333', color: '#fff' }}
            >
              <option value="">-- Select a character --</option>
              {characters.map(char => (
                <option key={char.id} value={char.id} style={{ background: '#333', color: '#fff' }}>
                  {char.characterName} ({char.animeSeries})
                </option>
              ))}
            </select>
            
            <label style={{ fontWeight: 'bold', color: '#ffe082', fontSize: '1rem', marginBottom: '8px', display: 'block' }}>💥 Ability Name *</label>
            <input type="text" name="abilityName" value={form.abilityName} onChange={(e) => setForm({ ...form, abilityName: e.target.value })} required style={{ width: '100%', padding: '12px 14px', marginBottom: '15px', borderRadius: '8px', border: 'none', fontSize: '1rem', outline: 'none', boxSizing: 'border-box' }} />
            
            <label style={{ fontWeight: 'bold', color: '#ffe082', fontSize: '1rem', marginBottom: '8px', display: 'block' }}>📝 Description</label>
            <textarea name="description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows="3" style={{ width: '100%', padding: '12px 14px', marginBottom: '15px', borderRadius: '8px', border: 'none', fontSize: '1rem', outline: 'none', boxSizing: 'border-box', resize: 'vertical' }} />
            
            <label style={{ fontWeight: 'bold', color: '#ffe082', fontSize: '1rem', marginBottom: '8px', display: 'block' }}>⚡ Power Level</label>
            <input type="number" name="powerLevel" value={form.powerLevel} onChange={(e) => setForm({ ...form, powerLevel: e.target.value })} min="1" style={{ width: '100%', padding: '12px 14px', marginBottom: '15px', borderRadius: '8px', border: 'none', fontSize: '1rem', outline: 'none', boxSizing: 'border-box' }} />
            
            <label style={{ fontWeight: 'bold', color: '#ffe082', fontSize: '1rem', marginBottom: '8px', display: 'block' }}>🏷️ Category</label>
            <select name="category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} style={{ width: '100%', padding: '12px 14px', marginBottom: '15px', borderRadius: '8px', border: 'none', fontSize: '1rem', outline: 'none', boxSizing: 'border-box', background: '#333', color: '#fff' }}>
              <option value="">Select Category</option>
              <option value="Attack">⚔️ Attack</option>
              <option value="Defense">🛡️ Defense</option>
              <option value="Support">💚 Support</option>
              <option value="Special">✨ Special</option>
            </select>
            
            <button type="submit" style={{ width: '100%', background: 'linear-gradient(90deg, #ff6f61, #ff8e53)', border: 'none', color: 'white', fontWeight: 'bold', padding: '12px', borderRadius: '8px', fontSize: '1.1rem', cursor: 'pointer' }}>🎆 Add Ability</button>
          </>
        )}
      </form>
    </div>
  );
};

export default AddAbility;
