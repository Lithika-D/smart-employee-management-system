import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const exportToExcel = (employees) => {
  const data = employees.map(emp => ({
    'Employee Code': emp.employeeCode,
    'Name': emp.name,
    'Email': emp.email,
    'Phone': emp.phone || '',
    'Department': emp.department,
    'Designation': emp.designation || '',
    'Salary (₹)': emp.salary,
    'Status': emp.status,
    'Joining Date': emp.joiningDate || '',
  }));

  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();

  // Set column widths
  ws['!cols'] = [
    { wch: 15 }, { wch: 20 }, { wch: 28 }, { wch: 16 },
    { wch: 14 }, { wch: 18 }, { wch: 14 }, { wch: 10 }, { wch: 14 }
  ];

  XLSX.utils.book_append_sheet(wb, ws, 'Employees');
  XLSX.writeFile(wb, `employees_${new Date().toISOString().slice(0, 10)}.xlsx`);
};

export const exportToPDF = (employees) => {
  const doc = new jsPDF();

  // Header
  doc.setFillColor(67, 97, 238);
  doc.rect(0, 0, 220, 28, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.text('Employee Management System', 14, 12);
  doc.setFontSize(10);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 22);

  doc.setTextColor(0, 0, 0);

  autoTable(doc, {
    startY: 35,
    head: [['Code', 'Name', 'Email', 'Department', 'Designation', 'Salary', 'Status']],
    body: employees.map(emp => [
      emp.employeeCode,
      emp.name,
      emp.email,
      emp.department,
      emp.designation || '—',
      emp.salary ? `₹${emp.salary.toLocaleString()}` : '—',
      emp.status,
    ]),
    headStyles: {
      fillColor: [67, 97, 238],
      textColor: 255,
      fontStyle: 'bold',
    },
    alternateRowStyles: { fillColor: [245, 247, 255] },
    styles: { fontSize: 9, cellPadding: 4 },
  });

  doc.save(`employees_${new Date().toISOString().slice(0, 10)}.pdf`);
};