import React from 'react';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();

  const roleColors = { ADMIN: '#f72585', HR: '#4361ee', EMPLOYEE: '#2dc653' };
  const color = roleColors[user?.role] || '#4361ee';

  return (
    <div>
      <h4 className="fw-bold mb-4">My Profile</h4>
      <div className="row">
        <div className="col-md-4 mb-4">
          <div className="card border-0 shadow-sm text-center p-4">
            <div className="mx-auto mb-3 rounded-circle d-flex align-items-center justify-content-center fw-bold"
              style={{ width: '80px', height: '80px', background: color + '20', color, fontSize: '32px', border: `3px solid ${color}` }}>
              {user?.fullName?.[0]?.toUpperCase()}
            </div>
            <h5 className="fw-bold mb-1">{user?.fullName}</h5>
            <p className="text-muted mb-2">{user?.email}</p>
            <span className="badge rounded-pill px-3 py-2" style={{ background: color + '20', color }}>
              {user?.role}
            </span>
          </div>
        </div>

        <div className="col-md-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent border-0 pt-3 px-4">
              <h6 className="fw-bold mb-0">Account Details</h6>
            </div>
            <div className="card-body">
              <div className="row g-3">
                {[
                  ['Full Name', user?.fullName, 'bi-person'],
                  ['Email Address', user?.email, 'bi-envelope'],
                  ['Role', user?.role, 'bi-shield-check'],
                ].map(([label, val, icon]) => (
                  <div className="col-12" key={label}>
                    <label className="form-label fw-semibold small text-muted">{label}</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0">
                        <i className={`bi ${icon} text-primary`}></i>
                      </span>
                      <input type="text" className="form-control bg-light border-start-0" value={val || ''} readOnly />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-3 rounded" style={{ background: '#f8f9ff', border: '1px solid #e0e7ff' }}>
                <h6 className="fw-bold mb-2"><i className="bi bi-shield-check text-primary me-2"></i>Role Permissions</h6>
                <div className="row g-2 small">
                  {user?.role === 'ADMIN' && (
                    <>
                      <div className="col-6"><i className="bi bi-check-circle-fill text-success me-1"></i>View Employees</div>
                      <div className="col-6"><i className="bi bi-check-circle-fill text-success me-1"></i>Add Employees</div>
                      <div className="col-6"><i className="bi bi-check-circle-fill text-success me-1"></i>Edit Employees</div>
                      <div className="col-6"><i className="bi bi-check-circle-fill text-success me-1"></i>Delete Employees</div>
                      <div className="col-6"><i className="bi bi-check-circle-fill text-success me-1"></i>View Analytics</div>
                      <div className="col-6"><i className="bi bi-check-circle-fill text-success me-1"></i>Export Data</div>
                    </>
                  )}
                  {user?.role === 'HR' && (
                    <>
                      <div className="col-6"><i className="bi bi-check-circle-fill text-success me-1"></i>View Employees</div>
                      <div className="col-6"><i className="bi bi-check-circle-fill text-success me-1"></i>Add Employees</div>
                      <div className="col-6"><i className="bi bi-check-circle-fill text-success me-1"></i>Edit Employees</div>
                      <div className="col-6"><i className="bi bi-x-circle-fill text-danger me-1"></i>Delete Employees</div>
                      <div className="col-6"><i className="bi bi-check-circle-fill text-success me-1"></i>View Analytics</div>
                      <div className="col-6"><i className="bi bi-check-circle-fill text-success me-1"></i>Export Data</div>
                    </>
                  )}
                  {user?.role === 'EMPLOYEE' && (
                    <>
                      <div className="col-6"><i className="bi bi-check-circle-fill text-success me-1"></i>View Employees</div>
                      <div className="col-6"><i className="bi bi-x-circle-fill text-danger me-1"></i>Add Employees</div>
                      <div className="col-6"><i className="bi bi-x-circle-fill text-danger me-1"></i>Edit Employees</div>
                      <div className="col-6"><i className="bi bi-x-circle-fill text-danger me-1"></i>Delete Employees</div>
                      <div className="col-6"><i className="bi bi-x-circle-fill text-danger me-1"></i>View Analytics</div>
                      <div className="col-6"><i className="bi bi-x-circle-fill text-danger me-1"></i>Export Data</div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;