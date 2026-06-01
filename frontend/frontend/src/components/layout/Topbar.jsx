import React from 'react';
import { useAuth } from '../../context/AuthContext';

const Topbar = ({ onDarkModeToggle, darkMode }) => {
  const { user } = useAuth();

  return (
    <header className="topbar d-flex align-items-center justify-content-between px-4">
      <div>
        <h5 className="mb-0 fw-bold">Employee Management Portal</h5>
        <small className="text-muted">Manage your workforce efficiently</small>
      </div>
      <div className="d-flex align-items-center gap-3">
        {/* Dark Mode Toggle */}
        <button
          className="btn btn-sm btn-outline-secondary rounded-circle p-2"
          onClick={onDarkModeToggle}
          title={darkMode ? 'Light Mode' : 'Dark Mode'}
        >
          <i className={`bi ${darkMode ? 'bi-sun-fill' : 'bi-moon-fill'}`}></i>
        </button>

        {/* User Info */}
        <div className="d-flex align-items-center gap-2">
          <div className="user-avatar-sm">{user?.fullName?.[0]?.toUpperCase()}</div>
          <div className="d-none d-md-block">
            <div className="fw-semibold small">{user?.fullName}</div>
            <div className="text-muted" style={{ fontSize: '11px' }}>{user?.email}</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;