// src/layout/AppShell.jsx
import "./AppShell.css";
import { Link } from "react-router-dom";

export default function AppShell({ title = "Dashboard", children }) {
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

        <nav>
          <Link to="/">Dashboard</Link>
          <Link to="/students">Students</Link>
          <Link to="/students/new">Add Student</Link>
        </nav>

        <div className="sidebarFooter">
          <button className="btnGhost">Logout</button>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="pageTitle">{title}</div>

          <div className="topbarRight">
            <div className="search">
              <input id="search_students" name="search_students" placeholder="Search students..." />
            </div>
            <div className="avatar">A</div>
          </div>
        </header>

        <main className="content">{children}</main>
      </div>
    </div>
  );
}
