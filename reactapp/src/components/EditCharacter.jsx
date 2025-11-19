import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from '../axiosConfig';

const EditCharacter = () => {
  const { id } = useParams();
  const [form, setForm] = useState({
    characterName: '',
    animeSeries: '',
    role: '',
    age: '',
    powerLevel: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCharacter = async () => {
      try {
        const res = await axios.get(`/characters/${id}`);
        setForm({
          characterName: res.data.characterName || '',
          animeSeries: res.data.animeSeries || '',
          role: res.data.role || '',
          age: res.data.age || '',
          powerLevel: res.data.powerLevel || ''
        });
      } catch (err) {
        setError(err.response?.data?.message || err.response?.data?.error || err.message || 'Failed to fetch character');
      }
      setLoading(false);
    };
    fetchCharacter();
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await axios.put(`/characters/${id}`, {
        ...form,
        age: Number(form.age),
        powerLevel: Number(form.powerLevel)
      });
      setSuccess('Character updated successfully!');
      setTimeout(() => navigate('/'), 1000);
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.error || err.message || 'Failed to update character');
    }
  };

  if (loading) return <div className="container"><div className="loading">Loading...</div></div>;

  return (
    <div className="container">
      <div className="card">
        <h2>Edit Character</h2>
        {success && <div className="alert alert-success">{success}</div>}
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input type="text" className="form-control" name="characterName" value={form.characterName} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Anime Series</label>
          <input type="text" className="form-control" name="animeSeries" value={form.animeSeries} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Role</label>
          <input type="text" className="form-control" name="role" value={form.role} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Age</label>
          <input type="number" className="form-control" name="age" value={form.age} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Power Level</label>
          <input type="number" className="form-control" name="powerLevel" value={form.powerLevel} onChange={handleChange} required />
        </div>
        <button type="submit" className="btn btn-primary">Update Character</button>
        </form>
      </div>
    </div>
  );
};

export default EditCharacter;
