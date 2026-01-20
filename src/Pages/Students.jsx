import React, { useState } from 'react';
import StudentForm from '../components/StudentForm';
import StudentTable from '../components/StudentTable';
import { apiUrl } from '../apiBase';

export default function Students({ students, loading, error, fetchStudents, editingStudent, setEditingStudent, setStudents }) {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState("id");
  const [sortOrder, setSortOrder] = useState("desc");
  const [showPresentOnly, setShowPresentOnly] = useState(false);
  const [attendance, setAttendance] = React.useState(() => {
    const saved = localStorage.getItem('attendance');
    return saved ? JSON.parse(saved) : {};
  });

  React.useEffect(() => {
    localStorage.setItem('attendance', JSON.stringify(attendance));
  }, [attendance]);

  // Simulate attendance status for demo (random for each student)
  const studentsWithAttendance = students.map(s => ({ ...s, present: s.present !== undefined ? s.present : Math.random() > 0.3 }));

  // Filter and sort students
  const filtered = studentsWithAttendance.filter(s => {
    const term = search.toLowerCase();
    const matches = (
      s.student_id?.toLowerCase().includes(term) ||
      s.first_name?.toLowerCase().includes(term) ||
      s.last_name?.toLowerCase().includes(term) ||
      s.email?.toLowerCase().includes(term)
    );
    return matches && (!showPresentOnly || s.present);
  });
  const sorted = [...filtered].sort((a, b) => {
    if (!a[sortKey] || !b[sortKey]) return 0;
    if (sortOrder === "asc") {
      return a[sortKey] > b[sortKey] ? 1 : -1;
    } else {
      return a[sortKey] < b[sortKey] ? 1 : -1;
    }
  });

  const handleSignIn = (student) => {
    setAttendance(prev => ({
      ...prev,
      [student.id]: { ...(prev[student.id] || {}), signIn: new Date().toLocaleTimeString() }
    }));
  };

  const handleSignOut = (student) => {
    setAttendance(prev => ({
      ...prev,
      [student.id]: { ...(prev[student.id] || {}), signOut: new Date().toLocaleTimeString() }
    }));
  };

  return (
    <div className="centered-content">
      <h1 style={{ color: '#6366f1', fontWeight: 700, fontSize: 32, letterSpacing: 1, marginBottom: 24 }}>Attendance</h1>
      <div className="form-wrapper">
        {editingStudent && (
          <div className="modal-backdrop" style={{ zIndex: 2000 }}>
            <div className="modal-header">Edit Student</div>
            <div style={{ background: '#fff', padding: 24, borderRadius: 12, minWidth: 320 }}>
              <StudentForm 
                onStudentAdded={fetchStudents} 
                editingStudent={editingStudent}
                onEditDone={() => setEditingStudent(null)}
                onStudentUpdated={fetchStudents}
              />
            </div>
          </div>
        )}
      </div>
      <div className="content-wrapper">
        <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 16 }}>
          <input
            type="text"
            placeholder="Search students..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ padding: '0.7em', borderRadius: 8, border: '2px solid #6366f1', minWidth: 220 }}
          />
          <select value={sortKey} onChange={e => setSortKey(e.target.value)} style={{ padding: '0.7em', borderRadius: 8, border: '2px solid #6366f1' }}>
            <option value="id">ID</option>
            <option value="student_id">Student ID</option>
            <option value="first_name">First Name</option>
            <option value="last_name">Last Name</option>
            <option value="email">Email</option>
          </select>
          <button onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
            style={{ background: '#6366f1', color: '#fff', border: 'none', borderRadius: 8, padding: '0.7em 1.2em', fontWeight: 600 }}>
            {sortOrder === "asc" ? "↑" : "↓"}
          </button>
          <label style={{ display: 'flex', alignItems: 'center', gap: 6, marginLeft: 16, fontWeight: 500 }}>
            <input type="checkbox" checked={showPresentOnly} onChange={e => setShowPresentOnly(e.target.checked)} />
            Show Present Only
          </label>
        </div>
        <StudentTable 
          students={sorted.map(s => ({
            ...s,
            signIn: attendance[s.id]?.signIn,
            signOut: attendance[s.id]?.signOut,
          }))}
          loading={loading} 
          error={error} 
          onDelete={async (id) => {
            if (!window.confirm('Are you sure you want to delete this student? This action cannot be undone.')) return;
            try {
              const res = await fetch(apiUrl(`/api/students.php?id=${id}`), {
                method: 'DELETE',
                credentials: 'include',
              });
              if (res.ok) {
                setStudents(students.filter(s => s.id !== id));
              } else {
                alert('Failed to delete student');
              }
            } catch (err) {
              alert('Error deleting student');
            }
          }}
          onEdit={setEditingStudent}
          onSignIn={handleSignIn}
          onSignOut={handleSignOut}
        />
      </div>
    </div>
  );
}