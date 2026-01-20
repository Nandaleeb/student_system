// src/layout/AppShell.jsx
import "./AppShell.css";
import { NavLink, useLocation } from "react-router-dom";

export default function AppShell({ title = "Dashboard", children }) {
  const location = useLocation();
  // Map routes to page titles
  const routeTitles = {
    "/": "Dashboard",
    "/students": "Attendance",
    "/students/new": "Weekly Schedule",
    "/fees": "Fees",
      "/performance-tracker": "Performance Tracker",
  };
  const pageTitle = routeTitles[location.pathname] || title;

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="logo">SM</div>
          
          <div>
            <div className="brandTitle">Student Manager</div>
            <div className="brandSub">Admin Portal</div>
          </div>
        </div>

        <nav className="nav">
          <NavLink to="/" className={({ isActive }) => isActive ? "navItem active" : "navItem"}>Dashboard</NavLink>
          <NavLink to="/students" className={({ isActive }) => isActive ? "navItem active" : "navItem"}>Attendance</NavLink>
          <NavLink to="/create-student" className={({ isActive }) => isActive ? "navItem active" : "navItem"}>Weekly Schedule</NavLink>
          <NavLink to="/fees" className={({ isActive }) => isActive ? "navItem active" : "navItem"}>Fees</NavLink>
            <NavLink to="/performance-tracker" className={({ isActive }) => isActive ? "navItem active" : "navItem"}>Performance Tracker</NavLink>
        </nav>

        <div className="sidebarFooter">
          <button className="btnGhost">Logout</button>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="pageTitle">{pageTitle}</div>

          <div className="topbarRight">
            <div className="avatar">A</div>
          </div>
        </header>

        <main className="content">{children}</main>
      </div>
    </div>
  );
}
