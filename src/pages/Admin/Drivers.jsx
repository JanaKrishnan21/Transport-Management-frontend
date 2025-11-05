import React, { useEffect, useState } from "react";
import api from "../../utils/api";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    bus_id: "",
    license_no: "",
    username: "",
    password: "",
    route_id: "",
    role: "driver"
  });
  const [editingId, setEditingId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchDrivers();
  }, []);

  const fetchDrivers = () => {
    api.get("/drivers/list")
      .then(res => setDrivers(res.data))
      .catch(() => alert("Failed to fetch drivers"));
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!formData.license_no.trim()) {
      alert("License number is required");
      return;
    }

    const request = editingId
      ? api.put(`/drivers/${editingId}`, formData)
      : api.post("/auth/register", formData);

    request
      .then(() => {
        fetchDrivers();
        resetForm();
      })
      .catch(() => alert(editingId ? "Failed to update driver" : "Failed to create driver"));
  };

  const handleEdit = driver => {
    setEditingId(driver.id);
    setFormData({
      name: driver.name ?? "",
      email: driver.email ?? "",
      bus_id: driver.bus_id ?? "",
      license_no: driver.license_no ?? "",
      route_id: driver.route_id ?? "",
      username: "",
      password: "",
      role: "driver"
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      bus_id: "",
      license_no: "",
      username: "",
      password: "",
      route_id: "",
      role: "driver"
    });
    setEditingId(null);
    setShowModal(false);
  };

  return (
    <div className="container-fluid mt-4 px-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Manage Drivers</h4>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>Add Driver</button>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog">
            <form className="modal-content" onSubmit={handleSubmit}>
              <div className="modal-header">
                <h5 className="modal-title">{editingId ? "Edit Driver" : "Add Driver"}</h5>
                <button type="button" className="btn-close" onClick={resetForm}></button>
              </div>
              <div className="modal-body">
                {[
                  { label: "Driver Name", name: "name" },
                  { label: "Email", name: "email", type: "email" },
                  { label: "Bus ID", name: "bus_id" },
                  { label: "License No", name: "license_no" },
                  { label: "Username", name: "username" },
                  { label: "Password", name: "password", type: "password" },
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
              <th>License</th>
              <th>Bus</th>
              <th>Route</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {drivers.length > 0 ? (
              drivers.map((driver, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{driver.name}</td>
                  <td>{driver.email}</td>
                  <td>{driver.license_no}</td>
                  <td>{driver.bus_id}</td>
                  <td>{driver.route_id}</td>
                  <td>
                    <button className="btn btn-sm btn-warning" onClick={() => handleEdit(driver)}>
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center text-muted">No driver records found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
