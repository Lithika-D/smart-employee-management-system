import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';

const Sidebar = ({ collapsed, onToggle }) => {
  const { user, logout, isAdminOrHR } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.info('Logged out successfully');
    navigate('/login');
  };

  const navItem = (to, icon, label) => (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `sidebar-link d-flex align-items-center gap-3 px-3 py-2 rounded mb-1 text-decoration-none ${isActive ? 'active' : ''}`
      }
    >
      <i className={`bi ${icon} fs-5`}></i>
      {!collapsed && <span>{label}</span>}
    </NavLink>
  );

  return (
    <div className={`sidebar d-flex flex-column ${collapsed ? 'collapsed' : ''}`}>
      {/* Brand */}
      <div className="sidebar-brand d-flex align-items-center gap-2 px-3 py-4">
        <i className="bi bi-people-fill fs-4 text-primary"></i>
        {!collapsed && <span className="fw-bold fs-5">EMS Portal</span>}
      </div>

      {/* User Badge */}
      {!collapsed && (
        <div className="sidebar-user mx-3 mb-3 p-2 rounded">
          <div className="d-flex align-items-center gap-2">
            <div className="user-avatar">
              {user?.fullName?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className="overflow-hidden">
              <div className="fw-semibold text-truncate small">{user?.fullName}</div>
              <div className="badge bg-primary-subtle text-primary" style={{ fontSize: '10px' }}>
                {user?.role}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Nav Links */}
      <nav className="flex-grow-1 px-2">
        <div className="sidebar-section-label px-2 mb-1">{!collapsed && 'MAIN'}</div>
        {navItem('/dashboard', 'bi-speedometer2', 'Dashboard')}
        {navItem('/employees', 'bi-people', 'Employees')}
        {isAdminOrHR() && navItem('/analytics', 'bi-bar-chart-line', 'Analytics')}

        {!collapsed && (
          <div className="sidebar-section-label px-2 mt-3 mb-1">ACCOUNT</div>
        )}
        {navItem('/profile', 'bi-person-circle', 'My Profile')}
      </nav>

      {/* Collapse Toggle & Logout */}
      <div className="px-2 pb-3">
        <button
          className="sidebar-link d-flex align-items-center gap-3 px-3 py-2 rounded mb-1 w-100 border-0 bg-transparent text-danger"
          onClick={handleLogout}
        >
          <i className="bi bi-box-arrow-left fs-5"></i>
          {!collapsed && <span>Logout</span>}
        </button>
        <button
          className="sidebar-link d-flex align-items-center gap-3 px-3 py-2 rounded w-100 border-0 bg-transparent"
          onClick={onToggle}
        >
          <i className={`bi ${collapsed ? 'bi-chevron-double-right' : 'bi-chevron-double-left'} fs-5`}></i>
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;