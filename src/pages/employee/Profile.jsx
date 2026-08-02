import { useEffect, useState } from "react";
import { Save, KeyRound } from "lucide-react";
import Layout from "../../components/Layout";
import { Card, Button, Field, Loader, Alert, initials } from "../../components/ui";
import { profileApi, errMsg } from "../../lib/api";

export default function EmpProfile() {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "" });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState({ type: "success", text: "" });

  const [pwForm, setPwForm] = useState({ currentPassword: "", newPassword: "" });
  const [pwSaving, setPwSaving] = useState(false);
  const [pwMsg, setPwMsg] = useState({ type: "success", text: "" });

  useEffect(() => {
    profileApi.get().then((p) => { setProfile(p); setForm({ name: p.name, phone: p.phone || "" }); });
  }, []);

  const saveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg({ type: "success", text: "" });
    try {
      const updated = await profileApi.update(form);
      setProfile(updated);
      setMsg({ type: "success", text: "Profile updated." });
    } catch (err) {
      setMsg({ type: "error", text: errMsg(err, "Could not update profile") });
    } finally {
      setSaving(false);
    }
  };

  const savePassword = async (e) => {
    e.preventDefault();
    setPwSaving(true);
    setPwMsg({ type: "success", text: "" });
    try {
      await profileApi.changePassword(pwForm);
      setPwForm({ currentPassword: "", newPassword: "" });
      setPwMsg({ type: "success", text: "Password changed successfully." });
    } catch (err) {
      setPwMsg({ type: "error", text: errMsg(err, "Could not change password") });
    } finally {
      setPwSaving(false);
    }
  };

  if (!profile) return <Layout title="Profile"><Loader /></Layout>;

  return (
    <Layout title="Profile" subtitle="View and update your personal information">
      <div className="row g-3">
        <div className="col-12 col-lg-6">
        <Card>
          <div className="card-header"><h3>Basic Information</h3></div>
          <form className="card-pad" onSubmit={saveProfile}>
            <Alert type={msg.type}>{msg.text}</Alert>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
              <div className="user-avatar" style={{ width: 44, height: 44, fontSize: 16, background: "var(--ink)" }}>{initials(profile.name)}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{profile.email}</div>
                <div style={{ fontSize: 12, color: "var(--text-soft)" }}>{profile.designation || profile.role} · {profile.department || "—"}</div>
              </div>
            </div>
            <Field label="Full Name"><input required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} /></Field>
            <Field label="Phone"><input value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} /></Field>
            <Button type="submit" loading={saving}><Save size={14} /> Save Changes</Button>
          </form>
        </Card>
        </div>

        <div className="col-12 col-lg-6">
        <Card>
          <div className="card-header"><h3>Change Password</h3></div>
          <form className="card-pad" onSubmit={savePassword}>
            <Alert type={pwMsg.type}>{pwMsg.text}</Alert>
            <Field label="Current Password">
              <input type="password" required value={pwForm.currentPassword} onChange={(e) => setPwForm((f) => ({ ...f, currentPassword: e.target.value }))} />
            </Field>
            <Field label="New Password">
              <input type="password" required minLength={6} value={pwForm.newPassword} onChange={(e) => setPwForm((f) => ({ ...f, newPassword: e.target.value }))} />
            </Field>
            <Button type="submit" loading={pwSaving}><KeyRound size={14} /> Update Password</Button>
          </form>
        </Card>
        </div>
      </div>
    </Layout>
  );
}
