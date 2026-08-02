import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import { Card, Loader, EmptyState, StatusBadge } from "../../components/ui";
import { attendanceApi, employeesApi } from "../../lib/api";

export default function HrAttendance() {
  const [employees, setEmployees] = useState([]);
  const [employeeId, setEmployeeId] = useState("");
  const [date, setDate] = useState("");
  const [rows, setRows] = useState(null);

  useEffect(() => { employeesApi.list().then(setEmployees).catch(() => {}); }, []);

  useEffect(() => {
    setRows(null);
    attendanceApi.all(employeeId || undefined, date || undefined).then(setRows).catch(() => setRows(false));
  }, [employeeId, date]);

  return (
    <Layout title="Attendance" subtitle="View and filter attendance records">
      <div style={{ display: "flex", gap: 12, marginBottom: 18, flexWrap: "wrap" }}>
        <select value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} style={{ padding: "9px 12px", border: "1px solid var(--line)", borderRadius: 8, fontSize: 13.5, background: "#fff" }}>
          <option value="">All employees</option>
          {employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
        </select>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} style={{ padding: "9px 12px", border: "1px solid var(--line)", borderRadius: 8, fontSize: 13.5, background: "#fff" }} />
        {(employeeId || date) && (
          <button className="btn btn-ghost btn-sm" onClick={() => { setEmployeeId(""); setDate(""); }}>Clear filters</button>
        )}
      </div>

      <Card>
        {rows === null && <Loader />}
        {rows === false && <EmptyState text="Couldn't load attendance records." />}
        {rows && rows.length === 0 && <EmptyState text="No attendance records match these filters." />}
        {rows && rows.length > 0 && (
          <div className="table-responsive-wrap">
          <table>
            <thead>
              <tr><th>Employee</th><th>Date</th><th>Check In</th><th>Check Out</th><th>Status</th></tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 600 }}>{r.employeeName}</td>
                  <td>{r.date}</td>
                  <td>{r.checkIn || "—"}</td>
                  <td>{r.checkOut || "—"}</td>
                  <td><StatusBadge status={r.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        )}
      </Card>
    </Layout>
  );
}
