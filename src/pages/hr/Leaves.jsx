import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import Layout from "../../components/Layout";
import { Card, Button, Loader, EmptyState, StatusBadge } from "../../components/ui";
import { leavesApi } from "../../lib/api";

export default function HrLeaves() {
  const [rows, setRows] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const load = () => leavesApi.all().then(setRows).catch(() => setRows(false));
  useEffect(() => { load(); }, []);

  const act = async (id, action) => {
    setBusyId(id);
    try {
      await (action === "approve" ? leavesApi.approve(id) : leavesApi.reject(id));
      await load();
    } finally {
      setBusyId(null);
    }
  };

  return (
    <Layout title="Leave Requests" subtitle="Review and act on employee leave applications">
      <Card>
        {rows === null && <Loader />}
        {rows === false && <EmptyState text="Couldn't load leave requests." />}
        {rows && rows.length === 0 && <EmptyState text="No leave requests yet." />}
        {rows && rows.length > 0 && (
          <div className="table-responsive-wrap">
          <table>
            <thead>
              <tr><th>Employee</th><th>From</th><th>To</th><th>Reason</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 600 }}>{r.employeeName}</td>
                  <td>{r.fromDate}</td>
                  <td>{r.toDate}</td>
                  <td style={{ maxWidth: 240 }}>{r.reason}</td>
                  <td><StatusBadge status={r.status} /></td>
                  <td>
                    {r.status === "PENDING" ? (
                      <div style={{ display: "flex", gap: 6 }}>
                        <Button variant="success" size="sm" loading={busyId === r.id} onClick={() => act(r.id, "approve")}><Check size={13} /> Approve</Button>
                        <Button variant="danger" size="sm" loading={busyId === r.id} onClick={() => act(r.id, "reject")}><X size={13} /> Reject</Button>
                      </div>
                    ) : "—"}
                  </td>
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
