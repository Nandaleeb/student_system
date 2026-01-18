import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateStudent() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [studentClass, setStudentClass] = useState("");

  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost/student_system/api/add_student.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        class: studentClass
      })
    });

    const data = await res.json();

    if (data.success) {
      alert("Student added!");
      navigate("/students");
    } else {
      alert("Error adding student");
    }
  };

  return (
    <>
      <h1>Add Student</h1>

      <form onSubmit={submit}>
        <input 
          id="student_name"
          name="student_name"
          placeholder="Name"
          value={name}
          onChange={e=>setName(e.target.value)}
        /><br/>
        <input
          id="student_email"
          name="student_email"
          placeholder="Email"
          value={email}
          onChange={e=>setEmail(e.target.value)}
        /><br/>
        <input
          id="student_class"
          name="student_class"
          placeholder="Class"
          value={studentClass}
          onChange={e=>setStudentClass(e.target.value)}
        /><br/>
        <button>Add</button>
      </form>
    </>
  );
}
