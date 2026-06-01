import React, { useRef } from 'react';
import { uploadEmployeePhoto } from '../../api/services';
import { toast } from 'react-toastify';

const EmployeeProfile = ({ employee, onClose, onPhotoUpdate }) => {
  const fileRef = useRef();

  if (!employee) return null;

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await uploadEmployeePhoto(employee.id, formData);
      toast.success('Photo updated!');
      onPhotoUpdate(employee.id, res.data.photoUrl);
    } catch {
      toast.error('Photo upload failed');
    }
  };

  const photoSrc = employee.photoUrl
    ? `http://localhost:8081${employee.photoUrl}`
    : null;

  return (
    <div className="modal show d-block" tabIndex="-1" style={{ background: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg">
          <div className="modal-header border-0">
            <h5 className="modal-title fw-bold">
              <i className="bi bi-person-badge me-2 text-primary"></i>Employee Profile
            </h5>
            <button className="btn-close" onClick={onClose} />
          </div>

          <div className="modal-body">
            {/* Photo */}
            <div className="text-center mb-4">
              <div
                className="profile-photo-wrapper mx-auto mb-2"
                style={{ width: '100px', height: '100px', position: 'relative', cursor: 'pointer' }}
                onClick={() => fileRef.current.click()}
              >
                {photoSrc ? (
                  <img src={photoSrc} alt="Profile" className="rounded-circle w-100 h-100"
                    style={{ objectFit: 'cover', border: '3px solid #4361ee' }} />
                ) : (
                  <div className="rounded-circle w-100 h-100 d-flex align-items-center justify-content-center fw-bold fs-2"
                    style={{ background: '#4361ee20', color: '#4361ee', border: '3px solid #4361ee' }}>
                    {employee.name?.[0]?.toUpperCase()}
                  </div>
                )}
                <div className="position-absolute bottom-0 end-0 bg-primary rounded-circle p-1"
                  style={{ width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <i className="bi bi-camera-fill text-white" style={{ fontSize: '12px' }}></i>
                </div>
              </div>
              <input type="file" ref={fileRef} accept="image/*" hidden onChange={handlePhotoUpload} />
              <small className="text-muted">Click photo to update</small>
            </div>

            {/* Info */}
            <div className="row g-2">
              {[
                ['Employee Code', employee.employeeCode, 'bi-hash'],
                ['Full Name', employee.name, 'bi-person'],
                ['Email', employee.email, 'bi-envelope'],
                ['Phone', employee.phone || '—', 'bi-telephone'],
                ['Department', employee.department, 'bi-building'],
                ['Designation', employee.designation || '—', 'bi-briefcase'],
                ['Salary', employee.salary ? `₹${employee.salary.toLocaleString()}` : '—', 'bi-currency-rupee'],
                ['Joining Date', employee.joiningDate || '—', 'bi-calendar'],
              ].map(([label, val, icon]) => (
                <div className="col-6" key={label}>
                  <div className="p-2 rounded" style={{ background: 'var(--bs-light)' }}>
                    <div className="d-flex align-items-center gap-1 mb-1">
                      <i className={`bi ${icon} text-primary small`}></i>
                      <span className="text-muted" style={{ fontSize: '11px' }}>{label}</span>
                    </div>
                    <div className="fw-semibold small">{val}</div>
                  </div>
                </div>
              ))}

              <div className="col-6">
                <div className="p-2 rounded" style={{ background: 'var(--bs-light)' }}>
                  <div className="d-flex align-items-center gap-1 mb-1">
                    <i className="bi bi-circle-fill text-primary small"></i>
                    <span className="text-muted" style={{ fontSize: '11px' }}>Status</span>
                  </div>
                  <span className={`badge ${employee.status === 'Active' ? 'bg-success' : 'bg-danger'}`}>
                    {employee.status}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="modal-footer border-0">
            <button className="btn btn-light px-4" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;