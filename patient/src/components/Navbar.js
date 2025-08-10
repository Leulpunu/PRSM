import React from 'react';

const Navbar = ({ setView }) => {
  return (
    <nav className="navbar">
      <h1>Patient Record Management System</h1>
      <div className="nav-links">
        <button onClick={() => setView('list')}>All Patients</button>
      </div>
    </nav>
  );
};

export default Navbar;