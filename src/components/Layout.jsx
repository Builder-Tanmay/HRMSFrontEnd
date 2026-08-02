import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, Users, CalendarCheck, ClipboardList, UserCircle, LogOut, Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { initials } from "./ui";

const hrNav = [
  { to: "/hr", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/hr/employees", label: "Employees", icon: Users },
  { to: "/hr/attendance", label: "Attendance", icon: CalendarCheck },
  { to: "/hr/leaves", label: "Leave Requests", icon: ClipboardList },
];

const empNav = [
  { to: "/employee", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/employee/attendance", label: "Attendance", icon: CalendarCheck },
  { to: "/employee/leaves", label: "Leave Requests", icon: ClipboardList },
  { to: "/employee/profile", label: "Profile", icon: UserCircle },
];

export default function Layout({ title, subtitle, children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const nav = user?.role === "HR" ? hrNav : empNav;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const closeNav = () => setOpen(false);

  return (
    <div className="app-shell">
      <div className={`sidebar-backdrop ${open ? "show" : ""}`} onClick={closeNav} />

      <aside className={`sidebar ${open ? "open" : ""}`}>
        <button className="sidebar-close" onClick={closeNav} aria-label="Close menu"><X size={18} /></button>
        <div className="brand">
          <div className="brand-mark">Z</div>
          <div>
            <div className="brand-name">ZeeroStock</div>
            <div className="brand-sub">HRMS</div>
          </div>
        </div>
        <nav className="nav-group">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={closeNav} className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
              <Icon /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="user-chip">
            <div className="user-avatar">{initials(user?.name)}</div>
            <div>
              <div className="user-name">{user?.name}</div>
              <div className="user-role">{user?.role === "HR" ? "HR Manager" : "Employee"}</div>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={14} /> Log out
          </button>
        </div>
      </aside>

      <div className="main">
        <div className="topbar">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button className="menu-btn" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={18} /></button>
            <div>
              <div className="page-title">{title}</div>
              {subtitle && <div className="page-sub">{subtitle}</div>}
            </div>
          </div>
        </div>
        <div className="content">{children}</div>
      </div>
    </div>
  );
}
