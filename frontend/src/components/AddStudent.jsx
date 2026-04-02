import { useEffect, useState } from "react";

function AddStudent({ addStudent, updateStudent, editingStudent, cancelEdit }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
  });

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name,
        email: editingStudent.email,
        course: editingStudent.course,
      });
    } else {
      setFormData({
        name: "",
        email: "",
        course: "",
      });
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.course) {
      alert("Please fill all fields");
      return;
    }

    if (editingStudent) {
      await updateStudent(editingStudent.id, formData);
    } else {
      await addStudent(formData);
    }

    setFormData({
      name: "",
      email: "",
      course: "",
    });
  };

  return (
    <section className="glass-card form-section">
      <div className="section-top">
        <div>
          <p className="section-tag">{editingStudent ? "EDIT RECORD" : "NEW RECORD"}</p>
          <h2>{editingStudent ? "Update Student" : "Add Student"}</h2>
        </div>
        {editingStudent && (
          <button type="button" className="ghost-btn" onClick={cancelEdit}>
            Cancel Edit
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="student-form">
        <div className="input-group">
          <label>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter student name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter student email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label>Course</label>
          <input
            type="text"
            name="course"
            placeholder="Enter course"
            value={formData.course}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="primary-btn submit-btn">
          {editingStudent ? "Update Student" : "Add Student"}
        </button>
      </form>
    </section>
  );
}

export default AddStudent;