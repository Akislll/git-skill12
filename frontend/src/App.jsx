import { useEffect, useState } from "react";
import axios from "axios";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";

const API_URL = "http://localhost:8080/students";

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setStudents(response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
      alert("Unable to fetch students. Check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const addStudent = async (studentData) => {
    try {
      await axios.post(API_URL, studentData);
      await fetchStudents();
    } catch (error) {
      console.error("Error adding student:", error);
      alert("Failed to add student.");
    }
  };

  const updateStudent = async (id, studentData) => {
    try {
      await axios.put(`${API_URL}/${id}`, studentData);
      setEditingStudent(null);
      await fetchStudents();
    } catch (error) {
      console.error("Error updating student:", error);
      alert("Failed to update student.");
    }
  };

  const deleteStudent = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this student?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      await fetchStudents();
    } catch (error) {
      console.error("Error deleting student:", error);
      alert("Failed to delete student.");
    }
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingStudent(null);
  };

  return (
    <div className="app-shell">
      <div className="bg-orb orb-one"></div>
      <div className="bg-orb orb-two"></div>
      <div className="bg-orb orb-three"></div>

      <div className="container">
        <header className="hero-card">
          <p className="hero-badge">FULL STACK CRUD PROJECT</p>
          <h1>Nova Student Hub</h1>
          <p className="hero-text">
            Student Management System using React, Axios, Spring Boot, REST API and MySQL.
          </p>

          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-label">Total Students</span>
              <span className="stat-value">{students.length}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Mode</span>
              <span className="stat-value">{editingStudent ? "Update" : "Add"}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Backend</span>
              <span className="stat-value">Spring Boot</span>
            </div>
          </div>
        </header>

        <AddStudent
          addStudent={addStudent}
          updateStudent={updateStudent}
          editingStudent={editingStudent}
          cancelEdit={cancelEdit}
        />

        <StudentList
          students={students}
          onDelete={deleteStudent}
          onEdit={handleEdit}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default App;