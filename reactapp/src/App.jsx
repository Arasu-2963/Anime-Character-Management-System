import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import CharacterList from './components/CharacterList';
import AddCharacter from './components/AddCharacter';
import EditCharacter from './components/EditCharacter';
import AbilityList from './components/AbilityList';
import AddAbility from './components/AddAbility';
import AnimeSeriesList from './components/AnimeSeriesList';
import AddAnimeSeries from './components/AddAnimeSeries';
import UserManagement from './components/UserManagement';
import AddUser from './components/AddUser';
import Login from './components/Login';
import Register from './components/Register';
import AdminLogin from './components/AdminLogin';
import AdminRegister from './components/AdminRegister';
import './App.css';

function App() {
  const [auth, setAuth] = useState(() => {
    return localStorage.getItem('token') !== null;
  });

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    setAuth(false);
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    setAuth(token !== null);
  }, []);

  return (
    <Router>
      <div className="App">
        {auth && <Navbar isAuthenticated={auth} onLogout={handleLogout} />}
        
        <div style={{ paddingTop: auth ? '80px' : '0' }}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={!auth ? <LandingPage /> : <Navigate to="/dashboard" />} />
            <Route path="/login" element={!auth ? <Login setAuth={setAuth} /> : <Navigate to="/dashboard" />} />
            <Route path="/register" element={!auth ? <Register /> : <Navigate to="/dashboard" />} />
            <Route path="/admin/login" element={!auth ? <AdminLogin setAuth={setAuth} /> : <Navigate to="/dashboard" />} />
            <Route path="/admin/register" element={!auth ? <AdminRegister /> : <Navigate to="/dashboard" />} />

            {/* Protected Routes */}
            <Route path="/dashboard" element={auth ? <Dashboard /> : <Navigate to="/login" />} />
            
            {/* Character Management */}
            <Route path="/characters" element={auth ? <CharacterList /> : <Navigate to="/login" />} />
            <Route path="/add" element={auth ? <AddCharacter /> : <Navigate to="/login" />} />
            <Route path="/edit/:id" element={auth ? <EditCharacter /> : <Navigate to="/login" />} />
            
            {/* Abilities Management */}
            <Route path="/abilities" element={auth ? <AbilityList /> : <Navigate to="/login" />} />
            <Route path="/abilities/add" element={auth ? <AddAbility /> : <Navigate to="/login" />} />
            
            {/* Anime Series Management */}
            <Route path="/anime-series" element={auth ? <AnimeSeriesList /> : <Navigate to="/login" />} />
            <Route path="/anime-series/add" element={auth ? <AddAnimeSeries /> : <Navigate to="/login" />} />
            
            {/* User Management */}
            <Route path="/users" element={auth ? <UserManagement /> : <Navigate to="/login" />} />
            <Route path="/users/add" element={auth ? <AddUser /> : <Navigate to="/login" />} />

            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;