import React, { useState } from 'react';
import axios from '../axiosConfig';
import { useNavigate } from 'react-router-dom';
import '../enhanced-ui.css';

const AddCharacter = () => {
	const [form, setForm] = useState({
		characterName: '',
		animeSeries: '',
		role: '',
		age: '',
		powerLevel: ''
	});
	const [error, setError] = useState('');
	const [success, setSuccess] = useState('');
	const [isLoading, setIsLoading] = useState(false);
	const navigate = useNavigate();

	const handleChange = (e) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setError('');
		setSuccess('');
		setIsLoading(true);
		
		try {
			console.log('Posting to:', 'http://localhost:8080/api/characters');
			const response = await axios.post('/characters', {
				...form,
				age: Number(form.age),
				powerLevel: Number(form.powerLevel)
			});
			console.log('Response:', response.data);
			setSuccess('🎉 Character added successfully!');
			setTimeout(() => navigate('/characters'), 1500);
		} catch (err) {
			console.error('ERROR DETAILS:', {
				message: err.message,
				code: err.code,
				response: err.response?.data,
				status: err.response?.status
			});
			if (err.code === 'ERR_NETWORK' || err.message?.includes('Network')) {
				setError('❌ Cannot reach backend. Make sure Spring Boot is running on port 8080');
			} else if (err.response) {
				setError(`❌ ${err.response.data?.message || err.response.statusText}`);
			} else {
				setError(`❌ ${err.message}`);
			}
		} finally {
			setIsLoading(false);
		}
	};

	const roleOptions = [
		{ value: 'Protagonist', icon: '🏆', color: '#FFD700' },
		{ value: 'Deuteragonist', icon: '🥈', color: '#C0C0C0' },
		{ value: 'Antagonist', icon: '👿', color: '#FF6B6B' },
		{ value: 'Supporting', icon: '👥', color: '#4ECDC4' }
	];

	return (
		<div className="animated-bg" style={{ minHeight: '100vh', padding: '40px 20px' }}>
			<div style={{ maxWidth: '800px', margin: '0 auto' }}>
				
				{/* Header */}
				<div className="glass-card animate-fadeInDown" style={{ padding: '40px', marginBottom: '40px', textAlign: 'center' }}>
					<h1 style={{ 
						fontSize: '3rem', 
						fontWeight: '800', 
						background: 'linear-gradient(45deg, #FF6B6B, #FF8E53)',
						WebkitBackgroundClip: 'text',
						WebkitTextFillColor: 'transparent',
						backgroundClip: 'text',
						marginBottom: '20px'
					}}>
						🎭 Add New Character
					</h1>
					<p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.2rem' }}>
						Create a new anime character for your collection
					</p>
				</div>

				{/* Form */}
				<div className="glass-card animate-scaleIn" style={{ padding: '50px' }}>
					{success && <div className="alert-anime alert-success">{success}</div>}
					{error && <div className="alert-anime alert-danger">{error}</div>}
					
					<form onSubmit={handleSubmit}>
						<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
							
							<div className="floating-input">
								<input 
									type="text" 
									name="characterName" 
									value={form.characterName} 
									onChange={handleChange} 
									placeholder=" "
									required 
								/>
								<label>🎭 Character Name</label>
							</div>

							<div className="floating-input">
								<input 
									type="text" 
									name="animeSeries" 
									value={form.animeSeries} 
									onChange={handleChange} 
									placeholder=" "
									required 
								/>
								<label>📺 Anime Series</label>
							</div>

							<div className="floating-input">
								<select 
									name="role" 
									value={form.role} 
									onChange={handleChange} 
									style={{
										width: '100%',
										padding: '15px 20px',
										border: '2px solid rgba(255, 255, 255, 0.3)',
										borderRadius: '15px',
										background: 'rgba(255, 255, 255, 0.1)',
										color: 'white',
										fontSize: '16px'
									}}
									required
								>
									<option value="" style={{ background: '#333', color: 'white' }}>Select Role</option>
									{roleOptions.map(role => (
										<option key={role.value} value={role.value} style={{ background: '#333', color: 'white' }}>
											{role.icon} {role.value}
										</option>
									))}
								</select>
							</div>

							<div className="floating-input">
								<input 
									type="number" 
									name="age" 
									value={form.age} 
									onChange={handleChange} 
									placeholder=" "
									min="1"
									max="10000"
									required 
								/>
								<label>🎂 Age (years)</label>
							</div>

							<div className="floating-input">
								<input 
									type="number" 
									name="powerLevel" 
									value={form.powerLevel} 
									onChange={handleChange} 
									placeholder=" "
									min="1"
									max="999999"
									required 
								/>
								<label>⚡ Power Level</label>
							</div>
						</div>

						<div style={{ display: 'flex', gap: '20px', marginTop: '40px' }}>
							<button 
								type="submit" 
								className="btn-anime" 
								disabled={isLoading}
								style={{ flex: 1 }}
							>
								{isLoading ? (
									<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
										<div className="loading-spinner" style={{ width: '20px', height: '20px', margin: '0' }}></div>
										Creating...
									</div>
								) : (
									'🎆 Create Character'
								)}
							</button>
							
							<button 
								type="button" 
								onClick={() => navigate('/characters')}
								style={{
									flex: 1,
									background: 'linear-gradient(45deg, #667eea, #764ba2)',
									color: 'white',
									padding: '15px 30px',
									border: 'none',
									borderRadius: '15px',
									fontWeight: '600',
									cursor: 'pointer',
									transition: 'all 0.3s ease'
								}}
							>
								← Back to Characters
							</button>
						</div>
					</form>
				</div>
			</div>
		</div>
	);
};

export default AddCharacter;
