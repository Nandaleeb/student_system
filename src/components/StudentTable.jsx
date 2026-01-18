import React from 'react';

export default function StudentTable({ students, loading, error, onDelete, onEdit }) {
  return (
    <div className="table-container">
      {loading && <div className="loading">Loading students...</div>}
      {error && <div className="error">{error}</div>}
      <table className="students-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Student ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.student_id}</td>
              <td>{student.first_name}</td>
              <td>{student.last_name}</td>
              <td>{student.email}</td>
              <td>{student.phone}</td>
              <td>
                <button className="edit-btn" onClick={() => onEdit(student)}>Edit</button>
                <button className="delete-btn" onClick={() => onDelete(student.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
