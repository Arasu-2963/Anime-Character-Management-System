import React, { useState, useEffect } from 'react';

const Feedback = () => {
  const [form, setForm] = useState({ subject: '', message: '', rating: '5' });
  const [success, setSuccess] = useState('');
  const [feedbacks, setFeedbacks] = useState([]);
  const userRole = localStorage.getItem('userRole') || 'USER';
  const username = localStorage.getItem('username') || 'Anonymous';

  useEffect(() => {
    loadFeedbacks();
  }, []);

  const loadFeedbacks = () => {
    try {
      const stored = localStorage.getItem('feedbacks');
      const parsed = stored ? JSON.parse(stored) : [];
      setFeedbacks(parsed);
    } catch (error) {
      setFeedbacks([]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const stored = localStorage.getItem('feedbacks');
      const existing = stored ? JSON.parse(stored) : [];
      
      const newFeedback = {
        id: Date.now(),
        subject: form.subject,
        message: form.message,
        rating: form.rating,
        user: username,
        date: new Date().toISOString(),
        read: false
      };
      
      const updated = [...existing, newFeedback];
      localStorage.setItem('feedbacks', JSON.stringify(updated));
      
      setFeedbacks(updated);
      setSuccess(`Thank you for your feedback! (Total: ${updated.length})`);
      setForm({ subject: '', message: '', rating: '5' });
      setTimeout(() => setSuccess(''), 5000);
    } catch (error) {
      // Error saving feedback
    }
  };

  const addSampleData = () => {
    const sample = [
      { 
        id: Date.now(), 
        subject: 'Great Platform!', 
        message: 'Love the anime character management system!', 
        rating: '5', 
        user: 'TestUser', 
        date: new Date().toISOString(), 
        read: false 
      },
      { 
        id: Date.now() + 1, 
        subject: 'Feature Request', 
        message: 'Please add character comparison feature.', 
        rating: '4', 
        user: 'User123', 
        date: new Date().toISOString(), 
        read: false 
      }
    ];
    localStorage.setItem('feedbacks', JSON.stringify(sample));
    loadFeedbacks();
  };

  const clearAll = () => {
    localStorage.removeItem('feedbacks');
    setFeedbacks([]);
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#333' }}>
        📝 {userRole === 'ADMIN' ? 'User Feedback' : 'Feedback'}
      </h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>
        {userRole === 'ADMIN' ? 'View user feedback submissions' : "We'd love to hear your thoughts!"}
      </p>

      {success && (
        <div style={{ background: '#4caf50', color: 'white', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
          {success}
        </div>
      )}

      {userRole === 'ADMIN' ? (
        <div>
          <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button 
              onClick={loadFeedbacks} 
              style={{ padding: '0.5rem 1rem', background: '#667eea', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
            >
              🔄 Refresh
            </button>
            <button 
              onClick={addSampleData} 
              style={{ padding: '0.5rem 1rem', background: '#4caf50', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
            >
              ➕ Add Sample Data
            </button>
            <button 
              onClick={clearAll} 
              style={{ padding: '0.5rem 1rem', background: '#ff4444', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
            >
              🗑️ Clear All
            </button>
            <span style={{ padding: '0.5rem 1rem', color: '#666', fontSize: '0.9rem', alignSelf: 'center' }}>
              Total: {feedbacks.length}
            </span>
          </div>

          {feedbacks.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', background: 'white', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
              <p style={{ color: '#999', fontSize: '1.1rem', marginBottom: '1rem' }}>No feedback received yet</p>
              <p style={{ color: '#666', fontSize: '0.9rem' }}>Click "Add Sample Data" to see how feedback appears</p>
            </div>
          ) : (
            <div>
              {feedbacks.slice().reverse().map((fb) => (
                <div 
                  key={fb.id} 
                  style={{ 
                    background: 'white', 
                    padding: '1.5rem', 
                    borderRadius: '12px', 
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)', 
                    marginBottom: '1rem' 
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                    <h3 style={{ color: '#333', margin: 0 }}>{fb.subject}</h3>
                    <span style={{ color: '#FFD700', fontSize: '1.2rem' }}>
                      {'⭐'.repeat(parseInt(fb.rating))}
                    </span>
                  </div>
                  <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                    From: <strong>{fb.user}</strong> | {new Date(fb.date).toLocaleString()}
                  </p>
                  <p style={{ color: '#333', lineHeight: '1.6', margin: 0 }}>{fb.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Subject</label>
            <input
              type="text"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              required
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '8px', fontSize: '1rem', color: '#333' }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Rating</label>
            <select
              value={form.rating}
              onChange={(e) => setForm({ ...form, rating: e.target.value })}
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '8px', fontSize: '1rem', color: '#333' }}
            >
              <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
              <option value="4">⭐⭐⭐⭐ Good</option>
              <option value="3">⭐⭐⭐ Average</option>
              <option value="2">⭐⭐ Poor</option>
              <option value="1">⭐ Very Poor</option>
            </select>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Message</label>
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
              rows="6"
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '8px', fontSize: '1rem', resize: 'vertical', color: '#333' }}
            />
          </div>

          <button 
            type="submit" 
            style={{ 
              background: 'linear-gradient(90deg, #667eea, #764ba2)', 
              color: 'white', 
              padding: '0.75rem 2rem', 
              border: 'none', 
              borderRadius: '8px', 
              fontSize: '1rem', 
              fontWeight: '600', 
              cursor: 'pointer' 
            }}
          >
            Submit Feedback
          </button>
        </form>
      )}
    </div>
  );
};

export default Feedback;
