import React from 'react';

export default function Header({ user, onLogout }) {
  return (
    <div style={{ background: '#6366f1', color: '#fff', padding: '1em 2em', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ fontWeight: 'bold', fontSize: '1.3em' }}>Student Management System</div>
      {user && (
        <div>
          <span style={{ marginRight: 16 }}>{user.name} (Admin)</span>
          <button onClick={onLogout} style={{ background: '#fff', color: '#6366f1', border: 'none', borderRadius: 4, padding: '0.4em 1em', cursor: 'pointer' }}>Logout</button>
        </div>
      )}
    </div>
  );
}
