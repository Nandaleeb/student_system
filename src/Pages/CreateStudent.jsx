import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// Standalone schedule entry form
function ScheduleEntryForm({ entries }) {
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [course, setCourse] = useState("");
  const [newEntries, setNewEntries] = useState([]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!day || !time || !course) return;
    setNewEntries([...newEntries, { day, time, course }]);
    entries.current.push({ day, time, course }); // for parent table
    setDay("");
    setTime("");
    setCourse("");
  };

  return (
    <>
      <form onSubmit={handleAdd} style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap', background: '#eef2ff', padding: 16, borderRadius: 10, boxShadow: '0 2px 8px rgba(99,102,241,0.08)' }}>
        <select id="schedule-day" name="day" value={day} onChange={e => setDay(e.target.value)} style={{ padding: 8, borderRadius: 6, border: '1px solid #6366f1', background: '#fff' }}>
          <option value="">Day</option>
          <option>Monday</option>
          <option>Tuesday</option>
          <option>Wednesday</option>
          <option>Thursday</option>
          <option>Friday</option>
          <option>Saturday</option>
          <option>Sunday</option>
        </select>
        <input id="schedule-time" name="time" type="text" value={time} onChange={e => setTime(e.target.value)} placeholder="Time" style={{ padding: 8, borderRadius: 6, border: '1px solid #6366f1', background: '#fff' }} />
        <input id="schedule-course" name="course" type="text" value={course} onChange={e => setCourse(e.target.value)} placeholder="Course" style={{ padding: 8, borderRadius: 6, border: '1px solid #6366f1', background: '#fff' }} />
        <button type="submit" style={{ background: 'linear-gradient(90deg,#6366f1,#818cf8)', color: '#fff', border: 'none', borderRadius: 6, padding: '8px 20px', fontWeight: 600, boxShadow: '0 2px 8px rgba(99,102,241,0.12)' }}>Add</button>
      </form>
      <div style={{ marginTop: 24, background: '#f8fafc', borderRadius: 10, boxShadow: '0 2px 8px rgba(99,102,241,0.08)', padding: 16 }}>
        <h4 style={{ color: '#6366f1', marginBottom: 12, fontWeight: 700, fontSize: 18 }}>Your Added Entries</h4>
        {newEntries.length === 0 ? (
          <div style={{ color: '#64748b', fontStyle: 'italic', padding: 12, textAlign: 'center' }}>No entries added yet.</div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: 8, overflow: 'hidden', boxShadow: '0 2px 8px rgba(99,102,241,0.04)' }}>
            <thead>
              <tr style={{ background: '#6366f1', color: '#fff' }}>
                <th style={{ padding: '10px', fontWeight: 600 }}>Day</th>
                <th style={{ padding: '10px', fontWeight: 600 }}>Time</th>
                <th style={{ padding: '10px', fontWeight: 600 }}>Course</th>
              </tr>
            </thead>
            <tbody>
              {newEntries.map((entry, idx) => (
                <tr key={idx} style={{ background: idx % 2 === 0 ? '#9599a3' : '#fff' }}>
                  <td style={{ padding: '10px', color: '#6366f1', fontWeight: 500 }}>{entry.day}</td>
                  <td style={{ padding: '10px', color: '#334155' }}>{entry.time}</td>
                  <td style={{ padding: '10px', color: '#334155' }}>{entry.course}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

// Main page component
export default function CreateStudent({ fetchStudents }) {
  const [studentId, setStudentId] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const scheduleEntries = React.useRef([
    { day: "Monday", time: "08:00 - 09:00", course: "Mathematics" },
    { day: "Monday", time: "09:15 - 10:15", course: "English Literature" },
    { day: "Tuesday", time: "10:30 - 11:30", course: "Science" },
    { day: "Wednesday", time: "11:45 - 12:45", course: "History" },
    { day: "Thursday", time: "13:30 - 14:30", course: "Computer Lab" },
    { day: "Friday", time: "14:45 - 15:30", course: "Physical Education" },
  ]);

  const navigate = useNavigate();

  const clearForm = () => {
    setStudentId("");
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setStudentClass("");
    setErrorMsg("");
    setSuccessMsg("");
  };

  const submit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setLoading(true);
    try {
      const res = await fetch("http://localhost/student_system/api/students_create.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: 'include',
        body: JSON.stringify({
          student_id: studentId,
          first_name: firstName,
          last_name: lastName,
          email: email,
          phone: phone
        })
      });
      const data = await res.json();
      if (data.success) {
        setSuccessMsg("Student added successfully!");
        if (fetchStudents) fetchStudents();
        setTimeout(() => {
          navigate("/students");
        }, 1200);
        clearForm();
      } else {
        setErrorMsg(data.message || data.error || "Unknown error");
      }
    } catch (err) {
      setErrorMsg("Network error. Please try again.");
    }
    setLoading(false);
  };

  return (
    <>
      <h1 style={{ color: '#6366f1', fontWeight: 700, fontSize: 32, letterSpacing: 1 }}>Weekly Schedule Manager</h1>
      <div style={{ margin: '2em 0', background: '#f3f4f6', borderRadius: 12, padding: 18, boxShadow: '0 2px 8px rgba(99,102,241,0.08)', maxWidth: 500, marginLeft: 'auto', marginRight: 'auto' }}>
        <h2 style={{ color: '#6366f1', marginBottom: 8 }}>Today's Course Schedule</h2>
        <ul style={{ listStyle: 'none', padding: 0, color: '#333', fontWeight: 500 }}>
          <li><span style={{ color: '#6366f1' }}>08:00 - 09:00</span> Mathematics</li>
          <li><span style={{ color: '#6366f1' }}>09:15 - 10:15</span> English Literature</li>
          <li><span style={{ color: '#6366f1' }}>10:30 - 11:30</span> Science</li>
          <li><span style={{ color: '#6366f1' }}>11:45 - 12:45</span> History</li>
          <li><span style={{ color: '#6366f1' }}>13:30 - 14:30</span> Computer Lab</li>
          <li><span style={{ color: '#6366f1' }}>14:45 - 15:30</span> Physical Education</li>
        </ul>
      </div>
      {errorMsg && <div className="error">{errorMsg}</div>}
      {successMsg && <div className="success">{successMsg}</div>}
      {/* Weekly Schedule Section */}
      <div style={{ background: '#f3f4f6', borderRadius: 12, padding: 24, maxWidth: 600, margin: '0 auto', boxShadow: '0 4px 16px rgba(99,102,241,0.08)' }}>
        <h2 style={{ color: '#6366f1', marginBottom: 16 }}>Weekly Course Schedule</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
          <thead>
            <tr style={{ background: '#6366f1', color: '#fff' }}>
              <th style={{ padding: '8px' }}>Day</th>
              <th style={{ padding: '8px' }}>Time</th>
              <th style={{ padding: '8px' }}>Course</th>
            </tr>
          </thead>
          <tbody style={{ color: '#222' }}>
            {scheduleEntries.current.map((entry, idx) => (
              <tr key={idx}>
                <td>{entry.day}</td>
                <td>{entry.time}</td>
                <td>{entry.course}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h3 style={{ color: '#6366f1', marginBottom: 8 }}>Add New Schedule Entry</h3>
        <ScheduleEntryForm entries={scheduleEntries} />
      </div>
    </>
  );
}
