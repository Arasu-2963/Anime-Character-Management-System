import React, { useState } from 'react';

const Rating = () => {
  const [ratings] = useState([
    { id: 1, anime: 'Naruto', rating: 4.8, reviews: 1250 },
    { id: 2, anime: 'One Piece', rating: 4.9, reviews: 2100 },
    { id: 3, anime: 'Attack on Titan', rating: 4.7, reviews: 1800 },
    { id: 4, anime: 'My Hero Academia', rating: 4.6, reviews: 950 },
    { id: 5, anime: 'Demon Slayer', rating: 4.8, reviews: 1600 }
  ]);

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#333' }}>⭐ Anime Ratings</h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>Top rated anime series</p>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {ratings.map((item) => (
          <div key={item.id} style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: '#333' }}>{item.anime}</h3>
              <p style={{ color: '#666', fontSize: '0.9rem' }}>{item.reviews} reviews</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#667eea' }}>{item.rating}</div>
              <div style={{ color: '#FFD700', fontSize: '1.2rem' }}>{'⭐'.repeat(Math.round(item.rating))}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Rating;
