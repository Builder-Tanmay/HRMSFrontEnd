import { X, Inbox } from "lucide-react";

export function Card({ children, className = "", ...rest }) {
  return <div className={`card ${className}`} {...rest}>{children}</div>;
}

export function StatCard({ label, value, icon: Icon, tint = "teal" }) {
  return (
    <Card className="stat-card">
      <div className="stat-icon" style={{ background: `var(--${tint}-tint)`, color: `var(--${tint}${tint === "teal" ? "-dark" : ""})` }}>
        <Icon size={17} />
      </div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
    </Card>
  );
}

export function Button({ variant = "primary", size, children, className = "", loading, ...rest }) {
  return (
    <button className={`btn btn-${variant} ${size === "sm" ? "btn-sm" : ""} ${className}`} disabled={loading || rest.disabled} {...rest}>
      {loading ? <span className={`spinner ${variant !== "primary" ? "spinner-dark" : ""}`} /> : children}
    </button>
  );
}

export function Field({ label, error, children }) {
  return (
    <div className="field">
      {label && <label>{label}</label>}
      {children}
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}

const statusMap = {
  PRESENT: "green", CHECKED_IN: "green", CHECKED_OUT: "gray", NOT_MARKED: "amber",
  ABSENT: "red", HALF_DAY: "amber",
  APPROVED: "green", PENDING: "amber", REJECTED: "red",
  HR: "teal", EMPLOYEE: "gray",
};

export function StatusBadge({ status }) {
  const tone = statusMap[status] || "gray";
  return <span className={`badge badge-${tone}`}>{status?.replace(/_/g, " ")}</span>;
}

export function Modal({ title, onClose, children, footer }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="modal-close" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
}

export function EmptyState({ text = "Nothing here yet" }) {
  return (
    <div className="empty-state">
      <Inbox />
      <p>{text}</p>
    </div>
  );
}

export function Loader() {
  return <div className="loader-full"><span className="spinner spinner-dark" style={{ width: 26, height: 26 }} /></div>;
}

export function Alert({ type = "error", children }) {
  if (!children) return null;
  return <div className={`alert alert-${type}`}>{children}</div>;
}

export function initials(name = "") {
  return name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}
