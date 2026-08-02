import { useEffect, useState } from "react";
import { CalendarCheck2, Wallet, Clock } from "lucide-react";
import Layout from "../../components/Layout";
import { Card, StatCard, Loader, EmptyState, StatusBadge } from "../../components/ui";
import { dashboardApi } from "../../lib/api";

export default function EmpDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => { dashboardApi.employee().then(setData).catch(() => setData(false)); }, []);

  return (
    <Layout title="Dashboard" subtitle="Your day at a glance">
      {data === null && <Loader />}
      {data === false && <EmptyState text="Couldn't load dashboard data." />}
      {data && (
        <>
          <div className="row g-3 mb-4">
            <div className="col-12 col-sm-6 col-lg-4">
              <StatCard label="Today's Status" value={data.todayStatus.replace(/_/g, " ")} icon={Clock} tint="teal" />
            </div>
            <div className="col-12 col-sm-6 col-lg-4">
              <StatCard label="Leave Balance" value={`${data.leaveBalance} days`} icon={Wallet} tint="green" />
            </div>
            <div className="col-12 col-sm-6 col-lg-4">
              <StatCard label="Department" value={data.profile.department || "—"} icon={CalendarCheck2} tint="amber" />
            </div>
          </div>

          <div className="row g-3">
            <div className="col-12 col-lg-6">
            <Card>
              <div className="card-header"><h3>Personal Information</h3></div>
              <div className="card-pad" style={{ display: "grid", gap: 10, fontSize: 13.5 }}>
                <Row label="Name" value={data.profile.name} />
                <Row label="Email" value={data.profile.email} />
                <Row label="Phone" value={data.profile.phone || "—"} />
                <Row label="Designation" value={data.profile.designation || "—"} />
                <Row label="Date of Joining" value={data.profile.dateOfJoining} />
              </div>
            </Card>
            </div>

            <div className="col-12 col-lg-6">
            <Card>
              <div className="card-header"><h3>Recent Leave Requests</h3></div>
              {!data.recentLeaves?.length ? (
                <EmptyState text="No leave requests yet." />
              ) : (
                <div style={{ padding: "6px 22px 18px" }}>
                  {data.recentLeaves.map((l) => (
                    <div key={l.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid var(--line)", gap: 10, flexWrap: "wrap" }}>
                      <div>
                        <div className="mono" style={{ fontWeight: 600, fontSize: 12.5 }}>{l.fromDate} → {l.toDate}</div>
                        <div style={{ fontSize: 12, color: "var(--text-soft)" }}>{l.reason}</div>
                      </div>
                      <StatusBadge status={l.status} />
                    </div>
                  ))}
                </div>
              )}
            </Card>
            </div>
          </div>
        </>
      )}
    </Layout>
  );
}

function Row({ label, value }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between" }}>
      <span style={{ color: "var(--text-soft)" }}>{label}</span>
      <span style={{ fontWeight: 600 }}>{value}</span>
    </div>
  );
}
