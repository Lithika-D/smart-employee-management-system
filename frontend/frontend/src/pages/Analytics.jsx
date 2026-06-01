import React, { useEffect, useState } from 'react';
import { getDeptDistribution, getSalaryDistribution, getMonthlyHiring } from '../api/services';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement,
  LineElement, ArcElement, Title, Tooltip, Legend
} from 'chart.js';
import { toast } from 'react-toastify';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Title, Tooltip, Legend);

const COLORS = ['#4361ee','#3a0ca3','#7209b7','#f72585','#4cc9f0','#4895ef','#560bad','#480ca8'];

const Analytics = () => {
  const [deptData, setDeptData] = useState(null);
  const [salaryData, setSalaryData] = useState(null);
  const [hiringData, setHiringData] = useState(null);
  const [year, setYear] = useState(new Date().getFullYear());
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [d, s, h] = await Promise.all([
        getDeptDistribution(),
        getSalaryDistribution(),
        getMonthlyHiring(year),
      ]);
      setDeptData(d.data);
      setSalaryData(s.data);
      setHiringData(h.data);
    } catch {
      toast.error('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, [year]); // eslint-disable-line

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
      <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} />
    </div>
  );

  const deptChart = {
    labels: deptData?.map(d => d.department) || [],
    datasets: [{
      data: deptData?.map(d => d.count) || [],
      backgroundColor: COLORS,
      borderWidth: 2,
      borderColor: '#fff',
    }]
  };

  const deptBarChart = {
    labels: deptData?.map(d => d.department) || [],
    datasets: [{
      label: 'Employees',
      data: deptData?.map(d => d.count) || [],
      backgroundColor: COLORS,
      borderRadius: 8,
    }]
  };

  const salaryChart = {
    labels: salaryData?.labels || [],
    datasets: [{
      label: 'Employees',
      data: salaryData?.data || [],
      backgroundColor: '#4361ee',
      borderRadius: 8,
    }]
  };

  const hiringChart = {
    labels: hiringData?.labels || [],
    datasets: [{
      label: `New Hires (${year})`,
      data: hiringData?.data || [],
      borderColor: '#f72585',
      backgroundColor: '#f7258520',
      tension: 0.4,
      fill: true,
      pointRadius: 6,
      pointBackgroundColor: '#f72585',
    }]
  };

  const opts = { responsive: true, plugins: { legend: { position: 'bottom' } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-1">Analytics</h4>
          <p className="text-muted mb-0 small">Workforce insights and trends</p>
        </div>
      </div>

      {/* Row 1: Doughnut + Bar */}
      <div className="row mb-4">
        <div className="col-lg-5 mb-4 mb-lg-0">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-transparent border-0 pt-3 px-4">
              <h6 className="fw-bold mb-0">Department Distribution</h6>
              <small className="text-muted">Employees per department</small>
            </div>
            <div className="card-body d-flex align-items-center justify-content-center">
              {deptData?.length > 0
                ? <div style={{ maxHeight: '300px', width: '100%' }}>
                    <Doughnut data={deptChart} options={{ responsive: true, plugins: { legend: { position: 'bottom' } } }} />
                  </div>
                : <p className="text-muted">No data available. Add employees first.</p>
              }
            </div>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-transparent border-0 pt-3 px-4">
              <h6 className="fw-bold mb-0">Headcount by Department</h6>
              <small className="text-muted">Bar chart comparison</small>
            </div>
            <div className="card-body">
              {deptData?.length > 0
                ? <Bar data={deptBarChart} options={opts} />
                : <p className="text-muted text-center mt-5">No data available</p>
              }
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Salary */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent border-0 pt-3 px-4">
              <h6 className="fw-bold mb-0">Salary Distribution</h6>
              <small className="text-muted">Employees grouped by salary range</small>
            </div>
            <div className="card-body">
              {salaryData?.data?.some(v => v > 0)
                ? <Bar data={salaryChart} options={opts} />
                : <p className="text-muted text-center mt-4">No salary data. Add employee salaries to see distribution.</p>
              }
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Monthly Hiring */}
      <div className="row">
        <div className="col-12">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent border-0 pt-3 px-4 d-flex justify-content-between align-items-start">
              <div>
                <h6 className="fw-bold mb-0">Monthly Hiring Trend</h6>
                <small className="text-muted">New hires per month</small>
              </div>
              <select className="form-select form-select-sm" style={{ width: 'auto' }}
                value={year} onChange={e => setYear(Number(e.target.value))}>
                {[2022, 2023, 2024, 2025, 2026].map(y => <option key={y}>{y}</option>)}
              </select>
            </div>
            <div className="card-body">
              {hiringData?.data?.some(v => v > 0)
                ? <Line data={hiringChart} options={opts} />
                : <p className="text-muted text-center mt-4">No hiring data for {year}. Set joining dates on employees to see this chart.</p>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;