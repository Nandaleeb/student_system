
import React, { useState, useEffect } from "react";
import { apiUrl } from "../apiBase";

export default function StudentForm({ onStudentAdded, editingStudent, onEditDone, onStudentUpdated }) {
  const [studentId, setStudentId] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [addError, setAddError] = useState("");
  const [addSuccess, setAddSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editingStudent) {
      setStudentId(editingStudent.student_id || "");
      setFirstName(editingStudent.first_name || "");
      setLastName(editingStudent.last_name || "");
      setStudentEmail(editingStudent.email || "");
      setPhone(editingStudent.phone || "");
      setAddError("");
      setAddSuccess("");
    } else {
      setStudentId("");
      setFirstName("");
      setLastName("");
      setStudentEmail("");
      setPhone("");
      setAddError("");
      setAddSuccess("");
    }
  }, [editingStudent]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAddError("");
    setAddSuccess("");
    setLoading(true);
    if (editingStudent) {
      // Update student
      try {
        const res = await fetch(apiUrl('/api/students.php'), {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: 'include',
          body: JSON.stringify({
            id: editingStudent.id,
            student_id: studentId,
            first_name: firstName,
            last_name: lastName,
            email: studentEmail,
            phone: phone,
          }),
        });
          const data = await res.json();
          if (data.success) {
            setAddSuccess("Student updated successfully!");
            if (onStudentUpdated) {
              onStudentUpdated({
                ...editingStudent,
                last_name: lastName,
                email: studentEmail,
                phone: phone,
              });
            }
          } else {
            setAddError(data.error || "Failed to update student");
          }
      } catch (err) {
        setAddError("Network error");
      }
      setLoading(false);
      return;
    }
    // Add student
    try {
      const body = {
        student_id: studentId,
        first_name: firstName,
        last_name: lastName,
        email: studentEmail,
        phone: phone,
      };
      console.log('Submitting student:', body);
      const res = await fetch(apiUrl('/api/students_create.php'), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: 'include',
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (data.success) {
        setAddSuccess("Student added successfully!");
        setStudentId("");
        setFirstName("");
        setLastName("");
        setStudentEmail("");
        setPhone("");
        if (onStudentAdded) onStudentAdded();
      } else {
        setAddError(data.message || "Failed to add student");
      }
    } catch (err) {
      setAddError("Network error");
    }
    setLoading(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
      
        background: "#f3f4f6",
        padding: "1em",
        borderRadius: 8,
      }}
    >
      <div className="form-inputs" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <input
          type="text"
          id="student_id"
          name="student_id"
          placeholder="Student ID"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          required
          autoComplete="off"
        />
        <input
          type="text"
          id="first_name"
          name="first_name"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
          autoComplete="given-name"
        />
        <input
          type="text"
          id="last_name"
          name="last_name"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          required
          autoComplete="family-name"
        />
        <input
          type="email"
          id="student_email"
          name="email"
          placeholder="Email"
          value={studentEmail}
          onChange={(e) => setStudentEmail(e.target.value)}
          autoComplete="email"
        />
        <input
          type="tel"
          id="student_phone"
          name="phone"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          autoComplete="tel"
        />
        {/* dob and address fields removed as requested */}
      </div>
      <div style={{ marginTop: 8 }}>
        <button
          type="submit"
          style={{
            background: editingStudent ? "#38bdf8" : "#6366f1",
            color: "#fff",
            border: "none",
            borderRadius: 4,
            padding: "0.5em 1.2em",
            fontSize: "1em",
            cursor: "pointer",
          }}
          disabled={loading}
        >
          {editingStudent ? "Update Student" : "Add Student"}
        </button>
        {editingStudent && (
          <button
            type="button"
            style={{ marginLeft: 8, background: "#ef4444", color: "#fff", border: "none", borderRadius: 4, padding: "0.5em 1.2em", fontSize: "1em", cursor: "pointer" }}
            onClick={onEditDone}
            disabled={loading}
          >
            Cancel
          </button>
        )}
      </div>
      {addError && (
        <div className="error" style={{ marginTop: 8 }}>
          {addError}
        </div>
      )}
      {addSuccess && (
        <div className="success" style={{ marginTop: 8 }}>
          {addSuccess}
        </div>
      )}
    </form>
  );
}
