import React, { useEffect, useState, useCallback } from 'react';
import {
  getEmployees, addEmployee, updateEmployee,
  deleteEmployee, getEmployeesForExport, getDepartments
} from '../api/services'
import { useAuth } from '../context/AuthContext';
import EmployeeForm from '../components/employee/EmployeeForm';
import EmployeeProfile from '../components/employee/EmployeeProfile';
import { exportToExcel, exportToPDF } from '../components/employee/exportUtils';
import { toast } from 'react-toastify';

const ITEMS_PER_PAGE = 10;

const Employees = () => {
  const { isAdminOrHR, isAdmin } = useAuth();

  const [employees, setEmployees] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);

  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [departments, setDepartments] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [editEmployee, setEditEmployee] = useState(null);
  const [profileEmployee, setProfileEmployee] = useState(null);

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page, size: ITEMS_PER_PAGE, sort: 'name',
        ...(search && { search }),
        ...(deptFilter !== 'All' && { department: deptFilter }),
      };
      const res = await getEmployees(params);
      setEmployees(res.data.content);
      setTotalPages(res.data.totalPages);
      setTotalElements(res.data.totalElements);
    } catch {
      toast.error('Failed to load employees');
    } finally {
      setLoading(false);
    }
  }, [page, search, deptFilter]);

  useEffect(() => { fetchEmployees(); }, [fetchEmployees]);

  useEffect(() => {
    getDepartments().then(r => setDepartments(['All', ...r.data])).catch(() => {});
  }, []);

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => { setPage(0); fetchEmployees(); }, 400);
    return () => clearTimeout(t);
  }, [search]); // eslint-disable-line

  const handleAddOrUpdate = async (formData) => {
    setFormLoading(true);
    try {
      if (editEmployee) {
        await updateEmployee(editEmployee.id, formData);
        toast.success('Employee updated successfully!');
      } else {
        await addEmployee(formData);
        toast.success('Employee added successfully!');
      }
      setShowForm(false);
      setEditEmployee(null);
      fetchEmployees();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    try {
      await deleteEmployee(id);
      toast.success('Employee deleted');
      fetchEmployees();
    } catch {
      toast.error('Delete failed');
    }
  };

  const handleExportExcel = async () => {
    try {
      const res = await getEmployeesForExport();
      exportToExcel(res.data);
      toast.success('Exported to Excel!');
    } catch { toast.error('Export failed'); }
  };

  const handleExportPDF = async () => {
    try {
      const res = await getEmployeesForExport();
      exportToPDF(res.data);
      toast.success('Exported to PDF!');
    } catch { toast.error('Export failed'); }
  };

  const handlePhotoUpdate = (id, photoUrl) => {
    setEmployees(prev => prev.map(e => e.id === id ? { ...e, photoUrl } : e));
    if (profileEmployee?.id === id) setProfileEmployee(p => ({ ...p, photoUrl }));
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div>
          <h4 className="fw-bold mb-1">Employees</h4>
          <p className="text-muted mb-0 small">{totalElements} total employees</p>
        </div>
        <div className="d-flex gap-2 flex-wrap">
          {isAdminOrHR() && (
            <button className="btn btn-primary fw-semibold" onClick={() => { setEditEmployee(null); setShowForm(true); }}>
              <i className="bi bi-plus-lg me-2"></i>Add Employee
            </button>
          )}
          <div className="dropdown">
            <button className="btn btn-outline-secondary dropdown-toggle" data-bs-toggle="dropdown">
              <i className="bi bi-download me-2"></i>Export
            </button>
            <ul className="dropdown-menu shadow">
              <li><button className="dropdown-item" onClick={handleExportExcel}>
                <i className="bi bi-file-earmark-excel text-success me-2"></i>Export to Excel
              </button></li>
              <li><button className="dropdown-item" onClick={handleExportPDF}>
                <i className="bi bi-file-earmark-pdf text-danger me-2"></i>Export to PDF
              </button></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Search + Filter */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body py-3">
          <div className="row g-3">
            <div className="col-md-6">
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0">
                  <i className="bi bi-search text-muted"></i>
                </span>
                <input type="text" className="form-control border-start-0 ps-0"
                  placeholder="Search by name..."
                  value={search} onChange={e => { setSearch(e.target.value); setPage(0); }} />
                {search && (
                  <button className="btn btn-outline-secondary" onClick={() => { setSearch(''); setPage(0); }}>
                    <i className="bi bi-x"></i>
                  </button>
                )}
              </div>
            </div>
            <div className="col-md-4">
              <select className="form-select" value={deptFilter}
                onChange={e => { setDeptFilter(e.target.value); setPage(0); }}>
                {departments.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div className="col-md-2">
              <button className="btn btn-outline-secondary w-100" onClick={() => { setSearch(''); setDeptFilter('All'); setPage(0); }}>
                <i className="bi bi-arrow-counterclockwise me-1"></i>Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card border-0 shadow-sm">
        <div className="card-body p-0">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" />
              <div className="text-muted mt-2 small">Loading employees...</div>
            </div>
          ) : employees.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-people fs-1 text-muted"></i>
              <p className="text-muted mt-2">No employees found</p>
              {isAdminOrHR() && (
                <button className="btn btn-primary btn-sm" onClick={() => setShowForm(true)}>
                  Add First Employee
                </button>
              )}
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th className="ps-4">Employee</th>
                    <th>Department</th>
                    <th>Designation</th>
                    <th>Salary</th>
                    <th>Status</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map(emp => (
                    <tr key={emp.id}>
                      <td className="ps-4">
                        <div className="d-flex align-items-center gap-3">
                          {emp.photoUrl ? (
                            <img src={`http://localhost:8081${emp.photoUrl}`} alt=""
                              className="rounded-circle" width="40" height="40" style={{ objectFit: 'cover' }} />
                          ) : (
                            <div className="emp-avatar rounded-circle d-flex align-items-center justify-content-center fw-bold"
                              style={{ width: '40px', height: '40px', background: '#4361ee20', color: '#4361ee', flexShrink: 0 }}>
                              {emp.name?.[0]?.toUpperCase()}
                            </div>
                          )}
                          <div>
                            <div className="fw-semibold">{emp.name}</div>
                            <div className="text-muted small">{emp.email}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="badge bg-primary-subtle text-primary rounded-pill px-3">
                          {emp.department}
                        </span>
                      </td>
                      <td className="text-muted small">{emp.designation || '—'}</td>
                      <td className="fw-semibold">₹{emp.salary?.toLocaleString() ?? '—'}</td>
                      <td>
                        <span className={`badge rounded-pill px-3 ${emp.status === 'Active' ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`}>
                          <i className={`bi bi-circle-fill me-1`} style={{ fontSize: '8px' }}></i>
                          {emp.status}
                        </span>
                      </td>
                      <td>
                        <div className="d-flex gap-1 justify-content-center">
                          <button className="btn btn-sm btn-light" title="View Profile"
                            onClick={() => setProfileEmployee(emp)}>
                            <i className="bi bi-eye text-primary"></i>
                          </button>
                          {isAdminOrHR() && (
                            <button className="btn btn-sm btn-light" title="Edit"
                              onClick={() => { setEditEmployee(emp); setShowForm(true); }}>
                              <i className="bi bi-pencil text-warning"></i>
                            </button>
                          )}
                          {isAdmin() && (
                            <button className="btn btn-sm btn-light" title="Delete"
                              onClick={() => handleDelete(emp.id, emp.name)}>
                              <i className="bi bi-trash text-danger"></i>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="card-footer bg-transparent border-0 d-flex justify-content-between align-items-center px-4 py-3">
            <small className="text-muted">
              Page {page + 1} of {totalPages} · {totalElements} employees
            </small>
            <nav>
              <ul className="pagination pagination-sm mb-0 gap-1">
                <li className={`page-item ${page === 0 ? 'disabled' : ''}`}>
                  <button className="page-link rounded" onClick={() => setPage(p => p - 1)}>
                    <i className="bi bi-chevron-left"></i>
                  </button>
                </li>
                {[...Array(Math.min(totalPages, 5))].map((_, i) => {
                  const p = Math.max(0, Math.min(page - 2, totalPages - 5)) + i;
                  return (
                    <li key={p} className={`page-item ${p === page ? 'active' : ''}`}>
                      <button className="page-link rounded" onClick={() => setPage(p)}>{p + 1}</button>
                    </li>
                  );
                })}
                <li className={`page-item ${page >= totalPages - 1 ? 'disabled' : ''}`}>
                  <button className="page-link rounded" onClick={() => setPage(p => p + 1)}>
                    <i className="bi bi-chevron-right"></i>
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </div>

      {/* Modals */}
      {showForm && (
        <EmployeeForm
          employee={editEmployee}
          onSubmit={handleAddOrUpdate}
          onClose={() => { setShowForm(false); setEditEmployee(null); }}
          loading={formLoading}
        />
      )}
      {profileEmployee && (
        <EmployeeProfile
          employee={profileEmployee}
          onClose={() => setProfileEmployee(null)}
          onPhotoUpdate={handlePhotoUpdate}
        />
      )}
    </div>
  );
};

export default Employees;