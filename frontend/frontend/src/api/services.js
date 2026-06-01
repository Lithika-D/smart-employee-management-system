import API from './axiosConfig';

// ─── AUTH ─────────────────────────────────────────────
export const loginUser = (data) => API.post('/auth/login', data);
export const registerUser = (data) => API.post('/auth/register', data);

// ─── EMPLOYEES ────────────────────────────────────────
export const getEmployees = (params) => API.get('/employees', { params });
export const getEmployeeById = (id) => API.get(`/employees/${id}`);
export const addEmployee = (data) => API.post('/employees', data);
export const updateEmployee = (id, data) => API.put(`/employees/${id}`, data);
export const deleteEmployee = (id) => API.delete(`/employees/${id}`);
export const searchEmployees = (name) => API.get(`/employees/search/${name}`);
export const uploadEmployeePhoto = (id, formData) =>
  API.post(`/employees/${id}/photo`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
export const getEmployeesForExport = () => API.get('/employees/export');
export const getDepartments = () => API.get('/employees/departments');

// ─── DASHBOARD ────────────────────────────────────────
export const getDashboardStats = () => API.get('/dashboard/stats');
export const getDeptDistribution = () => API.get('/dashboard/department-distribution');
export const getSalaryDistribution = () => API.get('/dashboard/salary-distribution');
export const getMonthlyHiring = (year) => API.get('/dashboard/monthly-hiring', { params: { year } });