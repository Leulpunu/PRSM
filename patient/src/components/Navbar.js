import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <h1>Patient Record Management System</h1>
      <div className="nav-links">
        {user && (
          <>
            <button onClick={() => navigate('/')}>Patients</button>
            {isAdmin() && (
              <button onClick={() => navigate('/admin')}>Admin Panel</button>
            )}
            <button onClick={handleLogout}>Logout</button>
            <span className="user-info">Welcome, {user.name} ({user.role})</span>
          </>
        )}
        {!user && (
          <button onClick={() => navigate('/login')}>Login</button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;