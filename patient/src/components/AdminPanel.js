import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const AdminPanel = () => {
  useAuth();

  return (
    <div className="admin-panel">
      <h2>Admin Dashboard</h2>
      <div className="admin-content">
        <div className="stats">
          <div className="stat-card">
            <h3>Total Patients</h3>
            <p>125</p>
          </div>
          <div className="stat-card">
            <h3>Active Users</h3>
            <p>8</p>
          </div>
        </div>
        <div className="admin-actions">
          <h3>Administrative Actions</h3>
          <button>Manage Users</button>
          <button>System Settings</button>
          <button>Generate Reports</button>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;