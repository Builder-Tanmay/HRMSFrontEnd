import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";

import HrDashboard from "./pages/hr/Dashboard";
import HrEmployees from "./pages/hr/Employees";
import HrAttendance from "./pages/hr/Attendance";
import HrLeaves from "./pages/hr/Leaves";

import EmpDashboard from "./pages/employee/Dashboard";
import EmpAttendance from "./pages/employee/Attendance";
import EmpLeaves from "./pages/employee/Leaves";
import EmpProfile from "./pages/employee/Profile";

export default function App() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route path="/hr" element={<ProtectedRoute role="HR"><HrDashboard /></ProtectedRoute>} />
      <Route path="/hr/employees" element={<ProtectedRoute role="HR"><HrEmployees /></ProtectedRoute>} />
      <Route path="/hr/attendance" element={<ProtectedRoute role="HR"><HrAttendance /></ProtectedRoute>} />
      <Route path="/hr/leaves" element={<ProtectedRoute role="HR"><HrLeaves /></ProtectedRoute>} />

      <Route path="/employee" element={<ProtectedRoute role="EMPLOYEE"><EmpDashboard /></ProtectedRoute>} />
      <Route path="/employee/attendance" element={<ProtectedRoute role="EMPLOYEE"><EmpAttendance /></ProtectedRoute>} />
      <Route path="/employee/leaves" element={<ProtectedRoute role="EMPLOYEE"><EmpLeaves /></ProtectedRoute>} />
      <Route path="/employee/profile" element={<ProtectedRoute role="EMPLOYEE"><EmpProfile /></ProtectedRoute>} />

      <Route path="/" element={<Navigate to={user ? (user.role === "HR" ? "/hr" : "/employee") : "/login"} replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
