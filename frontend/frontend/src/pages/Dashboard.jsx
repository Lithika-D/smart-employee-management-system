import React, { useEffect, useState } from 'react';
import { getDashboardStats, getDeptDistribution, getSalaryDistribution, getMonthlyHiring } from '../api/services';
import { Bar, Pie, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement,
  LineElement, ArcElement, Title, Tooltip, Legend
} from 'chart.js';
import { toast } from 'react-toastify';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Title, Tooltip, Legend);

const DEPT_COLORS = ['#4361ee','#3a0ca3','#7209b7','#f72585','#4cc9f0','#4895ef','#560bad','#480ca8'];

const StatCard = ({ label, value, icon, color, subtitle }) => (
  <div className="col-md-3 col-sm-6 mb-4">
    <div className={`stat-card card h-100 border-0 shadow-sm`}>
      <div className="card-body d-flex align-items-center gap-3">
        <div className={`stat-icon rounded-3 p-3`} style={{ background: color + '20', color }}>
          <i className={`bi ${icon} fs-3`}></i>
        </div>
        <div>
          <div className="text-muted small">{label}</div>
          <div className="fw-bold fs-2 lh-1">{value}</div>
          {subtitle && <div className="text-muted" style={{ fontSize: '11px' }}>{subtitle}</div>}
        </div>
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [deptData, setDeptData] = useState(null);
  const [salaryData, setSalaryData] = useState(null);
  const [hiringData, setHiringData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [s, d, sal, h] = await Promise.all([
          getDashboardStats(),
          getDeptDistribution(),
          getSalaryDistribution(),
          getMonthlyHiring(new Date().getFullYear()),
        ]);
        setStats(s.data);
        setDeptData(d.data);
        setSalaryData(sal.data);
        setHiringData(h.data);
      } catch (err) {
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" style={{ width: '3rem', height: '3rem' }} />
          <div className="text-muted">Loading dashboard...</div>
        </div>
      </div>
    );
  }

  const deptChartData = {
    labels: deptData?.map(d => d.department) || [],
    datasets: [{
      label: 'Employees',
      data: deptData?.map(d => d.count) || [],
      backgroundColor: DEPT_COLORS,
      borderWidth: 0,
    }]
  };

  const salaryChartData = {
    labels: salaryData?.labels || [],
    datasets: [{
      label: 'Employees',
      data: salaryData?.data || [],
      backgroundColor: '#4361ee',
      borderRadius: 8,
    }]
  };

  const hiringChartData = {
    labels: hiringData?.labels || [],
    datasets: [{
      label: 'New Hires',
      data: hiringData?.data || [],
      borderColor: '#f72585',
      backgroundColor: '#f7258520',
      tension: 0.4,
      fill: true,
      pointRadius: 5,
      pointBackgroundColor: '#f72585',
    }]
  };

  const chartOptions = {
    responsive: true,
    plugins: { legend: { position: 'bottom' } },
    scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
  };

  return (
    <div>
      <div className="mb-4">
        <h4 className="fw-bold mb-1">Dashboard Overview</h4>
        <p className="text-muted mb-0">Real-time workforce statistics</p>
      </div>

      {/* Stat Cards */}
      <div className="row">
        <StatCard label="Total Employees" value={stats?.totalEmployees ?? 0}
          icon="bi-people-fill" color="#4361ee" subtitle="All workforce" />
        <StatCard label="Active Employees" value={stats?.activeEmployees ?? 0}
          icon="bi-person-check-fill" color="#2dc653" subtitle="Currently working" />
        <StatCard label="Inactive Employees" value={stats?.inactiveEmployees ?? 0}
          icon="bi-person-dash-fill" color="#f72585" subtitle="Not active" />
        <StatCard label="Departments" value={stats?.departmentCount ?? 0}
          icon="bi-building" color="#f4a261" subtitle="Active departments" />
      </div>

      {/* Charts Row 1 */}
      <div className="row mt-2">
        <div className="col-lg-5 mb-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-transparent border-0 pt-3 px-4">
              <h6 className="fw-bold mb-0">Department Distribution</h6>
            </div>
            <div className="card-body d-flex align-items-center justify-content-center">
              {deptData?.length > 0
                ? <div style={{ maxHeight: '280px', width: '100%' }}>
                    <Pie data={deptChartData} options={{ responsive: true, plugins: { legend: { position: 'bottom' } } }} />
                  </div>
                : <p className="text-muted">No department data available</p>
              }
            </div>
          </div>
        </div>

        <div className="col-lg-7 mb-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-transparent border-0 pt-3 px-4">
              <h6 className="fw-bold mb-0">Salary Distribution</h6>
            </div>
            <div className="card-body">
              {salaryData?.data?.some(v => v > 0)
                ? <Bar data={salaryChartData} options={chartOptions} />
                : <p className="text-muted text-center mt-5">No salary data available</p>
              }
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="row">
        <div className="col-12 mb-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent border-0 pt-3 px-4 d-flex justify-content-between align-items-center">
              <h6 className="fw-bold mb-0">Monthly Hiring Trend ({hiringData?.year})</h6>
            </div>
            <div className="card-body">
              {hiringData?.data?.some(v => v > 0)
                ? <Line data={hiringChartData} options={chartOptions} />
                : <p className="text-muted text-center mt-4">No hiring data for this year. Add employees with joining dates to see this chart.</p>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;