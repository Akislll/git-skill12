function StudentList({ students, onDelete, onEdit, loading }) {
  return (
    <section className="glass-card list-section">
      <div className="section-top">
        <div>
          <p className="section-tag">DATABASE RECORDS</p>
          <h2>Student List</h2>
        </div>
      </div>

      {loading ? (
        <p className="empty-text">Loading students...</p>
      ) : students.length === 0 ? (
        <p className="empty-text">No students found.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Student</th>
                <th>Email</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>
                    <span className="id-pill">#{student.id}</span>
                  </td>
                  <td>
                    <div className="student-cell">
                      <div className="avatar">
                        {student.name ? student.name.charAt(0).toUpperCase() : "S"}
                      </div>
                      <div>
                        <div className="student-name">{student.name}</div>
                        <div className="student-subtext">Active Record</div>
                      </div>
                    </div>
                  </td>
                  <td>{student.email}</td>
                  <td>
                    <span className="course-chip">{student.course}</span>
                  </td>
                  <td>
                    <div className="action-group">
                      <button className="edit-btn" onClick={() => onEdit(student)}>
                        Update
                      </button>
                      <button className="delete-btn" onClick={() => onDelete(student.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default StudentList;