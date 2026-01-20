// src/pages/Dashboard.jsx
import { useNavigate } from 'react-router-dom';
import React from 'react';
import './Dashboard.css';

export default function Dashboard() {
  const navigate = useNavigate();
  const [search, setSearch] = React.useState("");

  const cards = [
    { title: "Dashboard", value: "Overview", meta: "Main dashboard", onClick: () => navigate('/') },
    { title: "Attendance", value: "93%", meta: "Last 7 days", onClick: () => navigate('/students') },
            { title: "Weekly Schedule", value: "View/Edit", meta: "Manage weekly schedule", onClick: () => navigate('/create-student') },
    { title: "Fees", value: "$12,340", meta: "This semester", onClick: () => navigate('/fees') },
          { title: "Performance Tracker", value: "Daily Overview", meta: "Track daily performance metrics", onClick: () => navigate('/performance-tracker') },
  ];

  return (
    <>
      <h1>Dashboard</h1>
      <p>Welcome to Student Management System</p>
      <div style={{ maxWidth: 600, margin: '0 auto', width: '100%', padding: '0 16px', marginBottom: 24 }}>
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search dashboard..."
          style={{
            width: '100%',
            padding: '0.9em 1.2em',
            borderRadius: 10,
            border: '2px solid #6366f1',
            fontSize: 18,
            margin: '0 auto',
            boxSizing: 'border-box',
            background: '#f8fafc',
            marginBottom: 8,
            transition: 'border 0.2s',
            outline: 'none',
            maxWidth: 480,
            display: 'block',
          }}
        />
      </div>
      <div className="grid4" style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '0 16px' }}>
        {cards
          .filter(card => card.title.toLowerCase().includes(search.toLowerCase()))
          .map((card) => (
            <div className="dashboard-card" style={{ cursor: 'pointer' }} onClick={card.onClick} key={card.title}>
              <div className="cardTitle">{card.title}</div>
              <div className="cardValue">{card.value}</div>
              <div className="cardMeta">{card.meta}</div>
            </div>
          ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 14, marginTop: 14, maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '0 16px' }}>
        <div className="dashboard-card" style={{ minHeight: 260 }}>
          <div className="cardTitle">Attendance Trend</div>
          <svg width="100%" height="120" viewBox="0 0 320 120" style={{ background: '#305091', color: '#fff', borderRadius: 8, margin: '16px 0' }}>
            <polyline
              fill="none"
              stroke="#6366f1"
              strokeWidth="4"
              points="0,100 40,80 80,60 120,70 160,40 200,50 240,30 280,60 320,20"
            />
            <circle cx="0" cy="100" r="4" fill="#6366f1" />
            <circle cx="40" cy="80" r="4" fill="#6366f1" />
            <circle cx="80" cy="60" r="4" fill="#6366f1" />
            <circle cx="120" cy="70" r="4" fill="#6366f1" />
            <circle cx="160" cy="40" r="4" fill="#6366f1" />
            <circle cx="200" cy="50" r="4" fill="#6366f1" />
            <circle cx="240" cy="30" r="4" fill="#6366f1" />
            <circle cx="280" cy="60" r="4" fill="#6366f1" />
            <circle cx="320" cy="20" r="4" fill="#6366f1" />
            <text x="10" y="115" fontSize="12" fill="#888">Mon</text>
            <text x="50" y="115" fontSize="12" fill="#888">Tue</text>
            <text x="90" y="115" fontSize="12" fill="#888">Wed</text>
            <text x="130" y="115" fontSize="12" fill="#888">Thu</text>
            <text x="170" y="115" fontSize="12" fill="#888">Fri</text>
            <text x="210" y="115" fontSize="12" fill="#888">Sat</text>
            <text x="250" y="115" fontSize="12" fill="#888">Sun</text>
          </svg>
          <div className="cardMeta">Attendance for the last 8 days</div>
        </div>

        <div className="dashboard-card" style={{ minHeight: 260 }}>
          <div className="cardTitle">Recent Activity</div>
          <ul style={{ margin: 10, paddingLeft: 16, color: "var(--muted)" }}>
            <li>Added student: Sara Ali</li>
            <li>Updated fees: John Smith</li>
            <li>Marked attendance: Class 5A</li>
            <li>Edited profile: Ahmad Khan</li>
          </ul>
        </div>
      </div>
    </>
  );
}
