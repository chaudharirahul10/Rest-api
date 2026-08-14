import { useEffect, useState } from "react";
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "../services/studentApi";

function StudentDashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
  });

  const [editingId, setEditingId] = useState(null);

  const loadStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getStudents();

      setStudents(response.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to connect to the backend API"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError("");

      const studentData = {
        name: form.name,
        email: form.email,
        age: Number(form.age),
      };

      if (editingId) {
        await updateStudent(editingId, studentData);
      } else {
        await createStudent(studentData);
      }

      setForm({
        name: "",
        email: "",
        age: "",
      });

      setEditingId(null);

      await loadStudents();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Student operation failed"
      );
    }
  };

  const handleEdit = (student) => {
    setEditingId(student.id);

    setForm({
      name: student.name,
      email: student.email,
      age: student.age,
    });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await deleteStudent(id);

      await loadStudents();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete student"
      );
    }
  };

  const handleCancel = () => {
    setEditingId(null);

    setForm({
      name: "",
      email: "",
      age: "",
    });
  };

  return (
    <div className="dashboard">

      <header className="dashboard-header">
        <div>
          <p className="eyebrow">
            SPRING BOOT REST API
          </p>

          <h1>Student Management</h1>

          <p className="subtitle">
            Manage students through a RESTful backend.
          </p>
        </div>

        <div className="api-status">
          <span className="status-dot"></span>
          API Connected
        </div>
      </header>

      {error && (
        <div className="error-box">
          <strong>Error:</strong> {error}
        </div>
      )}

      <section className="stats-grid">

        <div className="stat-card">
          <span>Total Students</span>
          <strong>{students.length}</strong>
        </div>

        <div className="stat-card">
          <span>API Status</span>
          <strong>Online</strong>
        </div>

        <div className="stat-card">
          <span>Backend</span>
          <strong>Spring Boot</strong>
        </div>

      </section>

      <section className="content-grid">

        {/* ADD / EDIT STUDENT */}

        <div className="panel">

          <div className="panel-header">
            <div>

              <h2>
                {editingId
                  ? "Edit Student"
                  : "Add Student"}
              </h2>

              <p>
                {editingId
                  ? "Update student information"
                  : "Create a new student"}
              </p>

            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="student-form"
          >

            <label>
              Name

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter student name"
                required
              />
            </label>

            <label>
              Email

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter email"
                required
              />
            </label>

            <label>
              Age

              <input
                type="number"
                name="age"
                value={form.age}
                onChange={handleChange}
                placeholder="Enter age"
                min="18"
                required
              />
            </label>

            <div className="form-actions">

              <button
                type="submit"
                className="primary-btn"
              >
                {editingId
                  ? "Update Student"
                  : "Add Student"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              )}

            </div>

          </form>

        </div>

        {/* STUDENT TABLE */}

        <div className="panel students-panel">

          <div className="panel-header">

            <div>

              <h2>Students</h2>

              <p>
                Students stored in the backend
              </p>

            </div>

            <button
              className="refresh-btn"
              onClick={loadStudents}
            >
              Refresh
            </button>

          </div>

          {loading ? (
            <div className="empty-state">
              Loading students...
            </div>
          ) : students.length === 0 ? (
            <div className="empty-state">
              No students found.
              Add your first student.
            </div>
          ) : (
            <div className="table-wrapper">

              <table>

                <thead>

                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Age</th>
                    <th>Actions</th>
                  </tr>

                </thead>

                <tbody>

                  {students.map((student) => (
                    <tr key={student.id}>

                      <td>
                        #{student.id}
                      </td>

                      <td className="student-name">
                        {student.name}
                      </td>

                      <td>
                        {student.email}
                      </td>

                      <td>
                        {student.age}
                      </td>

                      <td>

                        <div className="actions">

                          <button
                            className="edit-btn"
                            onClick={() =>
                              handleEdit(student)
                            }
                          >
                            Edit
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() =>
                              handleDelete(student.id)
                            }
                          >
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

        </div>

      </section>

    </div>
  );
}

export default StudentDashboard;