import React, { useState, useEffect } from 'react';
import '../src/App.css';
import Header from './components/Header';
import LoginForm from './components/LoginForm';
import SignupForm from './components/SignupForm';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';
import Dashboard from './Pages/Dashboard';
import Students from './Pages/Students';
import CreateStudent from './Pages/CreateStudent';
import FeePage from './Pages/FeePage';
import NewFeature from './Pages/NewFeature';
import AppShell from './layout/appShell';
import { Routes, Route, NavLink } from 'react-router-dom';
import "./App.css"
import { apiUrl } from './apiBase';





function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  const fetchStudents = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(apiUrl('/api/students.php'), {
        credentials: 'include'
      });
      const data = await res.json();
      console.log('Fetched students:', data);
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
      {loggedIn && <Header />}
      {!loggedIn && !showSignup && (
        <div className="login-container">
          <div className="modal-header">Student Management System</div>
          <LoginForm setLoggedIn={setLoggedIn} onShowSignup={() => setShowSignup(true)} />
        </div>
      )}
      {!loggedIn && showSignup && (
        <div className="signup-container">
          <div className="modal-header">Student Management System</div>
          <SignupForm onBackToLogin={() => setShowSignup(false)} />
        </div>
      )}
      {loggedIn && (
        <>
          <nav className="navbar">
            <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>Dashboard</NavLink>
            <NavLink to="/students" className={({ isActive }) => isActive ? 'active' : ''}>Attendance</NavLink>
            <NavLink to="/create-student" className={({ isActive }) => isActive ? 'active' : ''}>Weekly Schedule</NavLink>
            <NavLink to="/fees" className={({ isActive }) => isActive ? 'active' : ''}>Fees</NavLink>
              <NavLink to="/performance-tracker" className={({ isActive }) => isActive ? 'active' : ''}>Performance Tracker</NavLink>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </nav>
          <div className="main-content">
            <Routes>
              <Route path="/dashboard" element={<AppShell title="Dashboard"><Dashboard /></AppShell>} />
              <Route path="/students" element={
                <AppShell title="Attendance">
                  <Students
                    students={students}
                    loading={loading}
                    error={error}
                    fetchStudents={fetchStudents}
                    editingStudent={editingStudent}
                    setEditingStudent={setEditingStudent}
                    setStudents={setStudents}
                  />
                </AppShell>
              } />
              <Route path="/create-student" element={<AppShell title="Weekly Schedule"><CreateStudent fetchStudents={fetchStudents} /></AppShell>} />
              <Route path="/fees" element={<AppShell title="Fees"><FeePage /></AppShell>} />
                <Route path="/performance-tracker" element={<AppShell title="Performance Tracker"><NewFeature /></AppShell>} />
              <Route path="*" element={<AppShell title="Dashboard"><Dashboard /></AppShell>} />
            </Routes>
          </div>
        </>
      )}
    </div>
  );
}

  export default App;

