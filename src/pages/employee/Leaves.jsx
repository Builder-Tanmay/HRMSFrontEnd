import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import Layout from "../../components/Layout";
import { Card, Button, Field, Modal, Loader, EmptyState, StatusBadge, Alert } from "../../components/ui";
import { leavesApi, errMsg } from "../../lib/api";

const emptyForm = { fromDate: "", toDate: "", reason: "" };

export default function EmpLeaves() {
  const [rows, setRows] = useState(null);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const load = () => leavesApi.me().then(setRows).catch(() => setRows(false));
  useEffect(() => { load(); }, []);

  const openModal = () => { setForm(emptyForm); setError(""); setOpen(true); };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await leavesApi.apply(form);
      setOpen(false);
      await load();
    } catch (err) {
      setError(errMsg(err, "Could not submit leave request"));
    } finally {
      setSaving(false);
    }
  };

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <Layout title="Leave Requests" subtitle="Apply for leave and track your requests">
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 18 }}>
        <Button onClick={openModal}><Plus size={15} /> Apply for Leave</Button>
      </div>

      <Card>
        {rows === null && <Loader />}
        {rows === false && <EmptyState text="Couldn't load leave requests." />}
        {rows && rows.length === 0 && <EmptyState text="You haven't applied for leave yet." />}
        {rows && rows.length > 0 && (
          <div className="table-responsive-wrap">
          <table>
            <thead><tr><th>From</th><th>To</th><th>Reason</th><th>Applied On</th><th>Status</th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>{r.fromDate}</td>
                  <td>{r.toDate}</td>
                  <td style={{ maxWidth: 260 }}>{r.reason}</td>
                  <td>{r.appliedOn?.slice(0, 10)}</td>
                  <td><StatusBadge status={r.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        )}
      </Card>

      {open && (
        <Modal
          title="Apply for Leave"
          onClose={() => setOpen(false)}
          footer={<>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={submit} loading={saving}>Submit Request</Button>
          </>}
        >
          <form onSubmit={submit}>
            <Alert>{error}</Alert>
            <div className="field-row">
              <Field label="From"><input type="date" required value={form.fromDate} onChange={set("fromDate")} /></Field>
              <Field label="To"><input type="date" required value={form.toDate} onChange={set("toDate")} /></Field>
            </div>
            <Field label="Reason"><textarea rows={3} required value={form.reason} onChange={set("reason")} /></Field>
          </form>
        </Modal>
      )}
    </Layout>
  );
}
