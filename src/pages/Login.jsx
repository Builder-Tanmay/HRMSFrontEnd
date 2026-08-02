import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { LogIn } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Button, Field, Alert } from "../components/ui";
import { errMsg } from "../lib/api";

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to={user.role === "HR" ? "/hr" : "/employee"} replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const u = await login(email, password);
      navigate(u.role === "HR" ? "/hr" : "/employee");
    } catch (err) {
      setError(errMsg(err, "Invalid email or password"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-glow" />
      <div className="login-card">
        <div className="login-brand">
          <div className="brand-mark">Z</div>
          <div>
            <div style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: 15 }}>ZeeroStock</div>
            <div style={{ fontSize: 11, color: "var(--text-soft)" }}>HRMS</div>
          </div>
        </div>
        <div className="login-title">Welcome back</div>
        <div className="login-sub">Sign in to manage your workday.</div>

        <Alert>{error}</Alert>

        <form onSubmit={handleSubmit}>
          <Field label="Email">
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@zeerostock.com" />
          </Field>
          <Field label="Password">
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
          </Field>
          <Button type="submit" className="btn-block" loading={loading} style={{ marginTop: 6 }}>
            <LogIn size={15} /> Sign in
          </Button>
        </form>

        <div className="login-hint">
          {/* Demo HR login: hr@zeerostock.com / HrAdmin@123 */}
        </div>
      </div>
    </div>
  );
}
