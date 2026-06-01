# 🏢 Enterprise Employee Management System
### React + Spring Boot + JWT + MySQL

---

## 📁 Project Structure

```
ems-backend/                          ← Spring Boot Project
├── pom.xml
└── src/main/
    ├── java/com/employee/ems/
    │   ├── EmsApplication.java
    │   ├── config/
    │   │   ├── SecurityConfig.java   ← JWT + Spring Security
    │   │   └── WebConfig.java        ← Static file serving
    │   ├── controller/
    │   │   ├── AuthController.java   ← /api/auth/login, /register
    │   │   ├── EmployeeController.java
    │   │   └── DashboardController.java
    │   ├── dto/
    │   │   ├── AuthRequest.java
    │   │   ├── AuthResponse.java
    │   │   └── RegisterRequest.java
    │   ├── model/
    │   │   ├── Employee.java         ← Updated with phone, designation, photo, joiningDate
    │   │   └── User.java             ← NEW: ADMIN / HR / EMPLOYEE roles
    │   ├── repository/
    │   │   ├── EmployeeRepository.java  ← Pagination, search, analytics queries
    │   │   └── UserRepository.java
    │   ├── security/
    │   │   ├── JwtUtil.java
    │   │   ├── JwtAuthFilter.java
    │   │   └── CustomUserDetailsService.java
    │   └── service/
    │       ├── AuthService.java
    │       └── EmployeeService.java
    └── resources/
        └── application.properties

ems-frontend/                         ← React Project
├── package.json
├── public/index.html
└── src/
    ├── App.js                        ← Routes
    ├── index.js
    ├── index.css                     ← Full design system + dark mode
    ├── api/
    │   ├── axiosConfig.js            ← JWT interceptor
    │   └── services.js               ← All API calls
    ├── context/
    │   └── AuthContext.js            ← Global auth state
    ├── components/
    │   ├── auth/
    │   │   └── ProtectedRoute.js
    │   ├── employee/
    │   │   ├── EmployeeForm.js       ← Add/Edit modal
    │   │   ├── EmployeeProfile.js    ← Profile + photo upload
    │   │   └── exportUtils.js        ← Excel + PDF export
    │   └── layout/
    │       ├── Layout.js
    │       ├── Sidebar.js
    │       └── Topbar.js
    └── pages/
        ├── Login.js
        ├── Register.js
        ├── Dashboard.js              ← Stats + Charts
        ├── Employees.js              ← Full CRUD + pagination + search
        ├── Analytics.js              ← 3 chart types
        └── Profile.js
```

---

## 🚀 Setup & Run

### Step 1 — MySQL Database

```sql
CREATE DATABASE employee_db;
```

### Step 2 — Backend

```bash
# In your Spring Boot project folder
# Replace your existing files with the ones provided
# Then run:
./mvnw spring-boot:run
# OR open in IntelliJ and click Run
```

Backend runs on: **http://localhost:8081**

### Step 3 — Frontend

```bash
cd ems-frontend
npm install
npm start
```

Frontend runs on: **http://localhost:3000**

---

## 🔑 API Endpoints

### Auth (Public)
| Method | URL | Description |
|--------|-----|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login, returns JWT token |

### Employees (Protected)
| Method | URL | Role Required |
|--------|-----|---------------|
| GET | `/api/employees?page=0&size=10&search=&department=` | All roles |
| GET | `/api/employees/{id}` | All roles |
| POST | `/api/employees` | ADMIN, HR |
| PUT | `/api/employees/{id}` | ADMIN, HR |
| DELETE | `/api/employees/{id}` | ADMIN only |
| POST | `/api/employees/{id}/photo` | ADMIN, HR |
| GET | `/api/employees/export` | ADMIN, HR |
| GET | `/api/employees/departments` | All roles |

### Dashboard (ADMIN, HR only)
| Method | URL |
|--------|-----|
| GET | `/api/dashboard/stats` |
| GET | `/api/dashboard/department-distribution` |
| GET | `/api/dashboard/salary-distribution` |
| GET | `/api/dashboard/monthly-hiring?year=2025` |

---

## ✅ Features Implemented

### Authentication
- ✅ Register with role selection (ADMIN / HR / EMPLOYEE)
- ✅ Login with JWT token
- ✅ Auto-logout on token expiry (401 interceptor)
- ✅ Protected routes (redirect to login if not authenticated)
- ✅ Role-based access control

### Employee Management
- ✅ Add / Edit / Delete employees (role-gated)
- ✅ Search by name (debounced)
- ✅ Filter by department
- ✅ Pagination (10 per page)
- ✅ View employee profile
- ✅ Upload profile photo
- ✅ Export to Excel (.xlsx)
- ✅ Export to PDF

### Dashboard
- ✅ Total / Active / Inactive employee count
- ✅ Department count
- ✅ Department pie chart
- ✅ Salary distribution bar chart
- ✅ Monthly hiring line chart

### UI/UX
- ✅ Dark mode toggle
- ✅ Collapsible sidebar
- ✅ Toast notifications
- ✅ Responsive layout
- ✅ Loading spinners

---

## 🎤 Interview Talking Points

> *"I built a full-stack Employee Management Portal using React, Spring Boot, MySQL, and JWT authentication. The backend uses Spring Security with a custom JWT filter for stateless authentication. I implemented role-based access control with three roles — Admin, HR, and Employee — where Admins can delete employees but HR can only add and edit. The frontend uses React Router v6 for protected routes, an Axios interceptor to attach JWT tokens on every request and handle automatic logout on 401 errors, Chart.js for an analytics dashboard with department distribution and salary analytics, and jsPDF/SheetJS for exporting employee data to PDF and Excel."*

---

## ⚠️ Notes

1. **pom.xml** — Replace your existing pom.xml completely (adds JWT, Security, Validation deps)
2. **Employee.java** — Upgraded with `phone`, `designation`, `photoUrl`, `joiningDate` fields
3. **EmployeeController.java** — Old one used `/employees`, new one uses `/api/employees`
4. **application.properties** — Same DB config, added JWT secret and upload path
5. MySQL `employee_db` will auto-create tables on first run (`ddl-auto=update`)