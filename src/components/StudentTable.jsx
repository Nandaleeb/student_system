import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function StudentTable({ students, loading, error, onDelete, onEdit, onSignIn, onSignOut }) {
  const navigate = useNavigate();
  return (
    <div className="table-container">
      {loading && <div className="loading">Loading students...</div>}
      {error && <div className="error">{error}</div>}
      <div className="responsive-table-wrapper">
        <table className="students-table" style={{ boxShadow: '0 8px 24px rgba(99,102,241,0.15)', borderRadius: 16, overflow: 'hidden', background: '#fff' }}>
          <thead style={{ background: '#6366f1', color: '#fff' }}>
            <tr>
              <th>ID</th>
              <th>Student ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Sign In</th>
              <th>Sign Out</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student.id} style={{ background: '#f3f4f6', color: '#222', fontWeight: 500 }}>
                <td>{student.id}</td>
                <td>{student.student_id}</td>
                <td>{student.first_name}</td>
                <td>{student.last_name}</td>
                <td>{student.email}</td>
                <td>{student.phone}</td>
                <td>
                  <button
                    className="edit-btn"
                    style={{ marginBottom: 4 }}
                    onClick={() => onSignIn && onSignIn(student)}
                  >
                    Sign In
                  </button>
                  <div style={{ fontSize: '0.85em', color: '#6366f1' }}>
                    {student.signIn ? `At ${student.signIn}` : ''}
                  </div>
                </td>
                <td>
                  <button
                    className="delete-btn"
                    style={{ marginBottom: 4 }}
                    onClick={() => onSignOut && onSignOut(student)}
                  >
                    Sign Out
                  </button>
                  <div style={{ fontSize: '0.85em', color: '#ef4444' }}>
                    {student.signOut ? `At ${student.signOut}` : ''}
                  </div>
                </td>
                <td>
                  <button className="edit-btn" style={{ marginRight: 8 }} onClick={() => onEdit(student)}>Edit</button>
                  <button className="delete-btn" onClick={() => onDelete(student.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className="add-student-fab" onClick={() => navigate('/create-student')} title="Add Student">
        <span style={{ fontSize: '2em', fontWeight: 700 }}>+</span>
      </button>
    </div>
  );
}
