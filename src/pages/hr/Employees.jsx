import { useEffect, useState } from "react";
import { Search, Plus, Pencil } from "lucide-react";
import Layout from "../../components/Layout";
import { Card, Button, Field, Modal, Loader, EmptyState, StatusBadge, Alert } from "../../components/ui";
import { employeesApi, errMsg } from "../../lib/api";


const emptyForm = { name: "", email: "", password: "", phone: "", department: "", designation: "", dateOfJoining: "", role: "EMPLOYEE" };

export default function HrEmployees() {
  const [list, setList] = useState(null);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null); // null | 'add' | employee object (edit)
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const load = (q) => employeesApi.list(q).then(setList).catch(() => setList(false));

  useEffect(() => { load(); }, []);

  useEffect(() => {
    const t = setTimeout(() => load(search || undefined), 350);
    return () => clearTimeout(t);
  }, [search]);

  const openAdd = () => { setForm(emptyForm); setError(""); setModal("add"); };
  const openEdit = (emp) => {
    setForm({ name: emp.name, phone: emp.phone || "", department: emp.department || "", designation: emp.designation || "", dateOfJoining: emp.dateOfJoining || "" });
    setError("");
    setModal(emp);
  };
  const close = () => setModal(null);

  const handleSave = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      if (modal === "add") {
        await employeesApi.create(form);
      } else {
        await employeesApi.update(modal.id, form);
      }
      close();
      load(search || undefined);
    } catch (err) {
      setError(errMsg(err, "Could not save employee"));
    } finally {
      setSaving(false);
    }
  };
  const handleDelete = async (id) => {
  if (!window.confirm('Delete this employee? This also removes their attendance and leave history.')) return;
  try {
    await employeesApi.delete(id);   // ← fixed: matches the import
    load(search);
  } catch (err) {
    alert(errMsg(err, "Could not delete employee."));  // reuse your existing errMsg helper too
  }
};

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <Layout title="Employees" subtitle="Manage your workforce">
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18, flexWrap: "wrap", gap: 12 }}>
        <div className="search-input">
          <Search />
          <input placeholder="Search by name, email, department…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Button onClick={openAdd}><Plus size={15} /> Add Employee</Button>
      </div>

      <Card>
        {list === null && <Loader />}
        {list === false && <EmptyState text="Couldn't load employees." />}
        {list && list.length === 0 && <EmptyState text="No employees found." />}
        {list && list.length > 0 && (
          <div className="table-responsive-wrap">
          <table>
            <thead>
              <tr><th>Name</th><th>Email</th><th>Department</th><th>Designation</th><th>Joined</th><th>Role</th><th></th></tr>
            </thead>
            <tbody>
              {list.map((emp) => (
                <tr key={emp.id}>
                  <td style={{ fontWeight: 600 }}>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.department || "—"}</td>
                  <td>{emp.designation || "—"}</td>
                  <td>{emp.dateOfJoining}</td>
                  <td><StatusBadge status={emp.role} /></td>
                  <td>
                    <Button variant="ghost" size="sm" onClick={() => openEdit(emp)}><Pencil size={13} /> Edit</Button>
                    <button className="btn btn-danger btn-sm m-1" onClick={() => handleDelete(emp.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        )}
      </Card>

      {modal && (
        <Modal
          title={modal === "add" ? "Add Employee" : `Edit ${modal.name}`}
          onClose={close}
          footer={<>
            <Button variant="ghost" onClick={close}>Cancel</Button>
            <Button onClick={handleSave} loading={saving}>Save</Button>
          </>}
        >
          <form onSubmit={handleSave}>
            <Alert>{error}</Alert>
            <Field label="Full Name"><input required value={form.name} onChange={set("name")} /></Field>
            {modal === "add" && (
              <>
                <Field label="Email"><input type="email" required value={form.email} onChange={set("email")} /></Field>
                <Field label="Password"><input type="password" required value={form.password} onChange={set("password")} /></Field>
              </>
            )}
            <div className="field-row">
              <Field label="Phone"><input value={form.phone} onChange={set("phone")} /></Field>
              <Field label="Date of Joining"><input type="date" required value={form.dateOfJoining} onChange={set("dateOfJoining")} /></Field>
            </div>
            <div className="field-row">
              <Field label="Department"><input value={form.department} onChange={set("department")} /></Field>
              <Field label="Designation"><input value={form.designation} onChange={set("designation")} /></Field>
            </div>
            {modal === "add" && (
              <Field label="Role">
                <select value={form.role} onChange={set("role")}>
                  <option value="EMPLOYEE">Employee</option>
                  <option value="HR">HR</option>
                </select>
              </Field>
            )}
          </form>
        </Modal>
      )}
    </Layout>
  );
}
