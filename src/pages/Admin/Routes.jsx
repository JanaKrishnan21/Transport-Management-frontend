import React, { useState, useEffect } from "react";
import api from "../../utils/api";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Routes.css";

export default function Routes() {
  const [routes, setRoutes] = useState([]);
  const [formData, setFormData] = useState({ name: "", stops: [""] });
  const [editingId, setEditingId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchRoutes();
  }, []);

  const fetchRoutes = () => {
    api.get("/routes/list")
      .then(res => setRoutes(res.data))
      .catch(() => alert("Failed to fetch routes"));
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleStopChange = (index, value) => {
    const updatedStops = [...formData.stops];
    updatedStops[index] = value;
    setFormData(prev => ({ ...prev, stops: updatedStops }));
  };

  const addStop = () => setFormData(prev => ({ ...prev, stops: [...prev.stops, ""] }));
  const removeStop = index =>
    setFormData(prev => ({
      ...prev,
      stops: prev.stops.filter((_, i) => i !== index)
    }));

  const handleSubmit = e => {
    e.preventDefault();
    const payload = {
      name: formData.name,
      stops: formData.stops.map(stop => ({ stop_name: stop }))
    };

    const request = editingId
      ? api.put(`/routes/assign-bus/${editingId}`, payload)
      : api.post("/routes/add", payload);

    request
      .then(() => {
        fetchRoutes();
        resetForm();
      })
      .catch(() => alert(editingId ? "Failed to update route" : "Failed to create route"));
  };

  const handleEdit = route => {
    setFormData({
      name: route.name || "",
      stops: Array.isArray(route.stops) ? route.stops.map(s => s.stop_name) : [""]
    });
    setEditingId(route.id);
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({ name: "", stops: [""] });
    setEditingId(null);
    setShowModal(false);
  };

  return (
    <div className="page-container px-4">
      <div className="d-flex justify-content-between align-items-center mt-4 mb-3">
        <h4>Manage Routes</h4>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>Add Route</button>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog">
            <form className="modal-content" onSubmit={handleSubmit}>
              <div className="modal-header">
                <h5 className="modal-title">{editingId ? "Edit Route" : "Add Route"}</h5>
                <button type="button" className="btn-close" onClick={resetForm}></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Route Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-control uppercase-input"
                    required
                  />
                </div>

                <label className="form-label">Bus Stops</label>
                {formData.stops.map((stop, index) => (
                  <div key={index} className="d-flex mb-2">
                    <input
                      type="text"
                      value={stop}
                      onChange={e => handleStopChange(index, e.target.value)}
                      placeholder={`Stop ${index + 1}`}
                      className="form-control me-2"
                      required
                    />
                    {formData.stops.length > 1 && (
                      <button type="button" className="btn btn-outline-danger" onClick={() => removeStop(index)}>✕</button>
                    )}
                  </div>
                ))}
                <button type="button" className="btn btn-outline-secondary mb-3" onClick={addStop}>+ Add Stop</button>
              </div>
              <div className="modal-footer">
                <button type="submit" className="btn btn-success">
                  {editingId ? "Update" : "Create"}
                </button>
                <button type="button" className="btn btn-secondary" onClick={resetForm}>Cancel</button>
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
              <th>Route Name</th>
              <th>Stops</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {routes.map(r => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.name}</td>
                <td>
                  {Array.isArray(r.stops)
                    ? r.stops.map(s => s.stop_name).join(", ")
                    : "No Stops"}
                </td>
                <td>
                  <button className="btn btn-sm btn-warning" onClick={() => handleEdit(r)}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
