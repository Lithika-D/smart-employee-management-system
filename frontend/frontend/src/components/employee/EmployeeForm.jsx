import React, { useState, useEffect } from 'react';

const DEPARTMENTS = ['HR', 'IT', 'Finance', 'Marketing', 'Operations', 'Sales', 'Legal', 'Admin'];
const DESIGNATIONS = ['Manager', 'Senior Engineer', 'Engineer', 'Analyst', 'Executive', 'Lead', 'Intern', 'Director'];

const generateCode = () => `EMP${Math.floor(100 + Math.random() * 900)}`;

const EmployeeForm = ({ employee, onSubmit, onClose, loading }) => {
  const [form, setForm] = useState({
    employeeCode: '', name: '', email: '', phone: '',
    department: 'IT', designation: 'Engineer',
    salary: '', status: 'Active', joiningDate: '',
  });

  useEffect(() => {
    if (employee) {
      setForm({
        employeeCode: employee.employeeCode || '',
        name: employee.name || '',
        email: employee.email || '',
        phone: employee.phone || '',
        department: employee.department || 'IT',
        designation: employee.designation || 'Engineer',
        salary: employee.salary || '',
        status: employee.status || 'Active',
        joiningDate: employee.joiningDate || '',
      });
    } else {
      setForm(f => ({ ...f, employeeCode: generateCode() }));
    }
  }, [employee]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="modal show d-block" tabIndex="-1" style={{ background: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg">
          <div className="modal-header border-0 pb-0">
            <h5 className="modal-title fw-bold">
              <i className={`bi ${employee ? 'bi-pencil-square' : 'bi-person-plus'} me-2 text-primary`}></i>
              {employee ? 'Update Employee' : 'Add New Employee'}
            </h5>
            <button className="btn-close" onClick={onClose} />
          </div>

          <div className="modal-body pt-2">
            <form onSubmit={handleSubmit} id="empForm">
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold small">Employee Code</label>
                  <input type="text" name="employeeCode" className="form-control"
                    value={form.employeeCode} readOnly style={{ background: '#f8f9fa' }} />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold small">Full Name *</label>
                  <input type="text" name="name" className="form-control"
                    placeholder="John Doe" value={form.name} onChange={handleChange} required />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold small">Email *</label>
                  <input type="email" name="email" className="form-control"
                    placeholder="john@company.com" value={form.email} onChange={handleChange} required />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold small">Phone</label>
                  <input type="tel" name="phone" className="form-control"
                    placeholder="+91 98765 43210" value={form.phone} onChange={handleChange} />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold small">Department *</label>
                  <select name="department" className="form-select" value={form.department} onChange={handleChange} required>
                    {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold small">Designation *</label>
                  <select name="designation" className="form-select" value={form.designation} onChange={handleChange}>
                    {DESIGNATIONS.map(d => <option key={d}>{d}</option>)}
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold small">Salary (₹) *</label>
                  <input type="number" name="salary" className="form-control"
                    placeholder="50000" value={form.salary} onChange={handleChange} required min="0" />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold small">Joining Date</label>
                  <input type="date" name="joiningDate" className="form-control"
                    value={form.joiningDate} onChange={handleChange} />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold small">Status</label>
                  <select name="status" className="form-select" value={form.status} onChange={handleChange}>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
            </form>
          </div>

          <div className="modal-footer border-0 pt-0">
            <button className="btn btn-light px-4" onClick={onClose}>Cancel</button>
            <button type="submit" form="empForm" className="btn btn-primary px-4 fw-semibold" disabled={loading}>
              {loading
                ? <><span className="spinner-border spinner-border-sm me-2" />{employee ? 'Updating...' : 'Adding...'}</>
                : <><i className={`bi ${employee ? 'bi-check-lg' : 'bi-plus-lg'} me-2`}></i>{employee ? 'Update Employee' : 'Add Employee'}</>
              }
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeForm;