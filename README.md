# ZeeroStock HRMS — Frontend

React (Vite) frontend for the HRMS assignment. Built against the Spring Boot backend's REST API (`/api/**`, port 8080).

## Setup

```bash
npm install
npm run dev
```

Runs on **http://localhost:5173** (matches the backend's `app.cors.allowed-origin`).

Make sure the backend is running on `http://localhost:8080` first. The API base URL is set in `src/lib/api.js` — update it there if your backend runs elsewhere.

## Login

Default seeded HR account:
- Email: `hr@zeerostock.com`
- Password: `HrAdmin@123`

Employee accounts are created via **HR → Employees → Add Employee**.

## Structure

```
src/
  lib/api.js                axios client + all API calls (auth, employees, attendance, leaves, dashboard, profile)
  context/AuthContext.jsx   login/logout state, persisted in localStorage
  components/               ProtectedRoute, Layout (sidebar/topbar), shared UI primitives (ui.jsx)
  pages/Login.jsx
  pages/hr/                 Dashboard, Employees, Attendance, Leaves
  pages/employee/            Dashboard, Attendance, Leaves, Profile
```

## Notes

- JWT is stored in `localStorage` and attached to every request; a 401 response clears it and redirects to `/login`.
- Routes are role-gated (`ProtectedRoute`) — an Employee can't reach `/hr/*` and vice versa.
- Employee search on the HR Employees page is debounced (350ms) and calls `GET /api/employees?search=`.
