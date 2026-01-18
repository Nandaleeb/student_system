// src/pages/Dashboard.jsx
import AppShell from "../layout/appShell.jsx";

export default function Dashboard() {
  return (
    <>
       <h1>Dashboard</h1>
      <p>Welcome to Student Management System</p>
    <AppShell title="Dashboard">
      <div className="grid4">
        <div className="card">
          <div className="cardTitle">Total Students</div>
          <div className="cardValue">248</div>
          <div className="cardMeta">+12 this month</div>
        </div>
        <div className="card">
          <div className="cardTitle">Classes</div>
          <div className="cardValue">14</div>
          <div className="cardMeta">2 new classes</div>
        </div>
        <div className="card">
          <div className="cardTitle">Attendance</div>
          <div className="cardValue">93%</div>
          <div className="cardMeta">Last 7 days</div>
        </div>
        <div className="card">
          <div className="cardTitle">Fees Collected</div>
          <div className="cardValue">$12,340</div>
          <div className="cardMeta">This semester</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 14, marginTop: 14 }}>
        <div className="card" style={{ minHeight: 260 }}>
          <div className="cardTitle">Attendance Trend</div>
          <div className="cardMeta">Add chart later (or show a simple SVG)</div>
        </div>

        <div className="card" style={{ minHeight: 260 }}>
          <div className="cardTitle">Recent Activity</div>
          <ul style={{ margin: 10, paddingLeft: 16, color: "var(--muted)" }}>
            <li>Added student: Sara Ali</li>
            <li>Updated fees: John Smith</li>
            <li>Marked attendance: Class 5A</li>
            <li>Edited profile: Ahmad Khan</li>
          </ul>
        </div>
      </div>
    </AppShell>
    </>
  );
}
