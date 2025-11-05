import React, { useEffect, useState } from "react";
import api from "../../utils/api";
import { logout } from "../../utils/auth";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    bus_id: "",
    roll_no: "",
    username: "",
    password: "",
    route_id: "",
    role: "student"
  });
  const [editingId, setEditingId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    api.get("/students/list")
      .then(res => setStudents(res.data))
      .catch(() => alert("Failed to fetch students"));
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (editingId) {
      api.put(`/students/students/${editingId}`, formData)
        .then(() => {
          fetchStudents();
          resetForm();
        })
        .catch(() => alert("Failed to update student"));
    } else {
      api.post("/auth/register", formData)
        .then(() => {
          fetchStudents();
          resetForm();
        })
        .catch(() => alert("Failed to create student"));
    }
  };

  const handleEdit = student => {
    setFormData({
      name: student.name || "",
      email: student.email || "",
      bus_id: student.bus_id ?? "",
      roll_no: student.roll_no ?? "",
      username: "",
      password: "",
      route_id: student.route_id ?? "",
      role: "student"
    });
    setEditingId(student.id);
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      bus_id: "",
      roll_no: "",
      username: "",
      password: "",
      route_id: "",
      role: "student"
    });
    setEditingId(null);
    setShowModal(false);
  };

  return (
    <div className="container-fluid mt-4 px-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Student Management</h4>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>Add Student</button>
      </div>

      <button className="btn btn-outline-danger mb-3" onClick={logout}>Logout</button>

      {/* Modal */}
      {showModal && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog">
            <form className="modal-content" onSubmit={handleSubmit}>
              <div className="modal-header">
                <h5 className="modal-title">{editingId ? "Edit Student" : "Add Student"}</h5>
                <button type="button" className="btn-close" onClick={resetForm}></button>
              </div>
              <div className="modal-body">
                {[
                  { label: "Student Name", name: "name" },
                  { label: "Email", name: "email", type: "email" },
                  { label: "Password", name: "password", type: "password" },
                  { label: "Bus ID", name: "bus_id" },
                  { label: "Roll No", name: "roll_no" },
                  { label: "Username", name: "username" },
                  { label: "Route ID", name: "route_id" }
                ].map(({ label, name, type = "text" }) => (
                  <div className="mb-3" key={name}>
                    <label className="form-label">{label}</label>
                    <input
                      type={type}
                      className="form-control"
                      name={name}
                      value={formData[name]}
                      onChange={handleChange}
                      required
                    />
                  </div>
                ))}
              </div>
              <div className="modal-footer">
                <button type="submit" className="btn btn-success">
                  {editingId ? "Update" : "Create"}
                </button>
                <button type="button" className="btn btn-secondary" onClick={resetForm}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="table-responsive">
        <table className="table table-bordered table-hover w-100">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Roll No</th>
              <th>Bus</th>
              <th>Route</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length > 0 ? (
              students.map((student, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.roll_no}</td>
                  <td>{student.bus_id}</td>
                  <td>{student.route_id}</td>
                  <td>
                    <button className="btn btn-sm btn-warning" onClick={() => handleEdit(student)}>
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center text-muted">No student records found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
