
/*import '../src/App.css';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';
import "./App.css"
import { apiUrl } from './apiBase';





function TableEntry () {
 

  return (

    <div>
        <div className="centered-content">
          <div className="form-wrapper">
            <StudentForm 
              onStudentAdded={fetchStudents} 
              editingStudent={editingStudent}
              onEditDone={() => setEditingStudent(null)}
              onStudentUpdated={fetchStudents}
            />
          </div>
          <div className="content-wrapper">
            <StudentTable 
              students={students} 
              loading={loading} 
              error={error} 
              onDelete={async (id) => {
                if (!window.confirm('Are you sure you want to delete this student?')) return;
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
            />
          </div>
        </div>
    </div>
  );
}
export default TableEntry;*/