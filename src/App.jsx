
import React, { useState, useEffect } from 'react';
import '../src/App.css';
import Header from './components/Header';
import LoginForm from './components/LoginForm';
import SignupForm from './components/SignupForm';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';
import Dashboard from './Pages/Dashboard';
import Students from './Pages/Students';
import "./App.css"
import { apiUrl } from './apiBase';





function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [page, setPage] = useState('dashboard'); // 'dashboard' or 'students'

  const fetchStudents = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(apiUrl('/api/students.php'), {
        credentials: 'include'
      });
      const data = await res.json();
      if (Array.isArray(data)) {
        setStudents(data);
      } else if (data.students) {
        setStudents(data.students);
      } else {
        setError("No students found");
      }
    } catch (err) {
      setError("Failed to fetch students");
    }
    setLoading(false);
  };

  // Check session on mount
  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await fetch(apiUrl('/api/check_session.php'), {
          credentials: 'include'
        });
        const data = await res.json();
        if (data.loggedIn) {
          setLoggedIn(true);
        } else {
          setLoggedIn(false);
        }
      } catch (err) {
        setLoggedIn(false);
      }
    };
    checkSession();
  }, []);

  useEffect(() => {
    if (loggedIn) {
      fetchStudents();
    }
  }, [loggedIn]);

  const handleLogout = async () => {
    await fetch(apiUrl('/api/logout.php'), {
      method: 'POST',
      credentials: 'include'
    });
    setLoggedIn(false);
    setStudents([]);
    setShowSignup(false);
  };

  return (
    <div className="page-wrapper">
      <Header />
      {loggedIn && (
        <>
          <nav className="navbar">
            <button onClick={() => setPage('dashboard')} className={page === 'dashboard' ? 'active' : ''}>Dashboard</button>
            <button onClick={() => setPage('students')} className={page === 'students' ? 'active' : ''}>Students</button>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </nav>
          <div className="main-content">
            {page === 'dashboard' && <Dashboard />}
            {page === 'students' && (
              <Students
                students={students}
                loading={loading}
                error={error}
                fetchStudents={fetchStudents}
                editingStudent={editingStudent}
                setEditingStudent={setEditingStudent}
                setStudents={setStudents}
              />
            )}
          </div>
        </>
      )}
      {!loggedIn && !showSignup && (
        <div className="login-backdrop">
          <div className="modal-header">Student Management System</div>
          <LoginForm setLoggedIn={setLoggedIn} onShowSignup={() => setShowSignup(true)} />
        </div>
      )}
      {!loggedIn && showSignup && (
        <div className="modal-backdrop">
          <div className="modal-header">Student Management System</div>
          <SignupForm onBackToLogin={() => setShowSignup(false)} />
        </div>
      )}
    </div>
  );
}

  export default App;

