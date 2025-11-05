import React, { useState, useEffect } from "react";
import api from "../../utils/api";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Buses.css";

export default function Buses() {
  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [formData, setFormData] = useState({
    bus_no: "",
    capacity: "",
    route_id: ""
  });
  const [editingId, setEditingId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchBuses();
    fetchRoutes();
  }, []);

  const fetchBuses = () => {
    api.get("/buses/list")
      .then(res => setBuses(res.data))
      .catch(() => alert("Failed to fetch buses"));
  };

  const fetchRoutes = () => {
    api.get("/routes/list")
      .then(res => setRoutes(res.data))
      .catch(() => alert("Failed to fetch routes"));
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value.toUpperCase() }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    const endpoint = editingId ? `/buses/update/${editingId}` : "/buses/add";
    const method = editingId ? api.put : api.post;

    method(endpoint, formData)
      .then(() => {
        fetchBuses();
        resetForm();
      })
      .catch(() => alert(`Failed to ${editingId ? "update" : "create"} bus`));
  };

  const handleEdit = bus => {
    setFormData({
      bus_no: bus.bus_no || "",
      capacity: bus.capacity || "",
      route_id: bus.route?.id?.toString() || ""
    });
    setEditingId(bus.id);
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({ bus_no: "", capacity: "", route_id: "" });
    setEditingId(null);
    setShowModal(false);
  };

  return (
    <div className="container-fluid mt-4 px-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Manage Buses</h4>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>Add Bus</button>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog">
            <form className="modal-content" onSubmit={handleSubmit}>
              <div className="modal-header">
                <h5 className="modal-title">{editingId ? "Edit Bus" : "Add Bus"}</h5>
                <button type="button" className="btn-close" onClick={resetForm}></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Bus Number</label>
                  <input
                    type="text"
                    name="bus_no"
                    value={formData.bus_no}
                    onChange={handleChange}
                    className="form-control uppercase-input"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Capacity</label>
                  <input
                    type="number"
                    name="capacity"
                    value={formData.capacity}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Assign Route</label>
                  <select
                    name="route_id"
                    value={formData.route_id}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    <option value="">Select Route</option>
                    {routes.map(route => (
                      <option key={route.id} value={route.id}>
                        {route.name}
                      </option>
                    ))}
                  </select>
                </div>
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
              <th>Bus Number</th>
              <th>Capacity</th>
              <th>Route</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {buses.map(bus => (
              <tr key={bus.id}>
                <td>{bus.id}</td>
                <td>{bus.bus_no}</td>
                <td>{bus.capacity}</td>
                <td>{bus.route?.name || "Unassigned"}</td>
                <td>
                  <button className="btn btn-sm btn-warning" onClick={() => handleEdit(bus)}>
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
