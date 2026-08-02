import { useEffect, useState } from "react";
import { Users, UserCheck, CalendarOff, Clock } from "lucide-react";
import Layout from "../../components/Layout";
import { Card, StatCard, Loader, EmptyState, StatusBadge } from "../../components/ui";
import { dashboardApi } from "../../lib/api";

export default function HrDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    dashboardApi.hr().then(setData).catch(() => setData(false));
  }, []);

  return (
    <Layout title="Dashboard" subtitle="Overview of today's workforce">
      {data === null && <Loader />}
      {data === false && <EmptyState text="Couldn't load dashboard data." />}
      {data && (
        <>
          <div className="row g-3 mb-4">
            <div className="col-12 col-sm-6 col-lg-4">
              <StatCard label="Total Employees" value={data.totalEmployees} icon={Users} tint="teal" />
            </div>
            <div className="col-12 col-sm-6 col-lg-4">
              <StatCard label="Present Today" value={data.presentToday} icon={UserCheck} tint="green" />
            </div>
            <div className="col-12 col-sm-6 col-lg-4">
              <StatCard label="On Leave Today" value={data.onLeaveToday} icon={CalendarOff} tint="amber" />
            </div>
          </div>

          <Card>
            <div className="card-header">
              <h3><Clock size={14} style={{ verticalAlign: -2, marginRight: 6 }} />Recent Attendance Activity</h3>
            </div>
            {!data.recentActivity?.length ? (
              <EmptyState text="No attendance activity yet today." />
            ) : (
              <div className="table-responsive-wrap">
              <table>
                <thead>
                  <tr><th>Employee</th><th>Date</th><th>Check In</th><th>Check Out</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {data.recentActivity.map((r) => (
                    <tr key={r.id}>
                      <td>{r.employeeName}</td>
                      <td className="mono">{r.date}</td>
                      <td className="mono">{r.checkIn || "—"}</td>
                      <td className="mono">{r.checkOut || "—"}</td>
                      <td><StatusBadge status={r.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            )}
          </Card>
        </>
      )}
    </Layout>
  );
}
