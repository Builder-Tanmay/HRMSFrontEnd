import { useEffect, useState } from "react";
import { LogIn, LogOut } from "lucide-react";
import Layout from "../../components/Layout";
import { Card, Button, Loader, EmptyState, StatusBadge, Alert } from "../../components/ui";
import { attendanceApi, errMsg } from "../../lib/api";

export default function EmpAttendance() {
  const [rows, setRows] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const load = () => attendanceApi.me().then(setRows).catch(() => setRows(false));
  useEffect(() => { load(); }, []);

 const getLocalDateString = () => {
  const d = new Date();
  const offset = d.getTimezoneOffset();
  const local = new Date(d.getTime() - offset * 60000);
  return local.toISOString().slice(0, 10);
};

const today = rows && rows.find((r) => r.date === getLocalDateString()); 

  const handle = async (fn) => {
    setBusy(true);
    setError("");
    try {
      await fn();
      await load();
    } catch (err) {
      setError(errMsg(err, "Action failed"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Layout title="Attendance" subtitle="Check in, check out, and track your history">
      <Alert>{error}</Alert>
      <Card className="card-pad" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 14 }}>
            {today?.checkOut ? "You've checked out for today" : today?.checkIn ? "You're checked in" : "You haven't checked in today"}
          </div>
          <div style={{ fontSize: 12.5, color: "var(--text-soft)", marginTop: 2 }}>
            {today ? `In: ${today.checkIn || "—"}  ·  Out: ${today.checkOut || "—"}` : "Mark your attendance for today"}
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <Button variant="ghost" loading={busy} disabled={!!today?.checkIn} onClick={() => handle(attendanceApi.checkIn)}>
            <LogIn size={15} /> Check In
          </Button>
          <Button loading={busy} disabled={!today?.checkIn || !!today?.checkOut} onClick={() => handle(attendanceApi.checkOut)}>
            <LogOut size={15} /> Check Out
          </Button>
        </div>
      </Card>

      <Card>
        <div className="card-header"><h3>Attendance History</h3></div>
        {rows === null && <Loader />}
        {rows === false && <EmptyState text="Couldn't load attendance history." />}
        {rows && rows.length === 0 && <EmptyState text="No attendance recorded yet." />}
        {rows && rows.length > 0 && (
          <div className="table-responsive-wrap">
          <table>
            <thead><tr><th>Date</th><th>Check In</th><th>Check Out</th><th>Status</th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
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
