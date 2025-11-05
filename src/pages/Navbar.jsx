import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { getUser } from "../utils/auth.js";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Navbar() {
  const [role, setRole] = useState(null);

  useEffect(() => {
    const storedRole = getUser(); // "admin", "student", "driver"
    setRole(storedRole);
  }, []);

  return (
    <div className="d-flex flex-column bg-dark text-white vh-100 p-3" style={{ width: "250px" }}>
      {/* Brand */}
      <h4 className="text-center mb-4">
        🚍 {role === "student" ? "Student Panel" : role === "driver" ? "Driver Panel" : "Admin Panel"}
      </h4>

      {/* Navigation */}
      <nav className="nav flex-column">
        <Link className="nav-link text-white" to="/dashboard">Dashboard</Link>

        {role === "admin" && (
          <>
            <Link className="nav-link text-white" to="/admin/buses">Manage Buses</Link>
            <Link className="nav-link text-white" to="/admin/routes">Manage Routes</Link>
            <Link className="nav-link text-white" to="/admin/students">Manage Students</Link>
            <Link className="nav-link text-white" to="/admin/drivers">Manage Drivers</Link>
          </>
        )}

        {role === "driver" && (
          <Link className="nav-link text-white" to="/driver/students">My Assigned Students</Link>
        )}

        {role === "student" && (
          <>
            <Link className="nav-link text-white" to="/student/profile">My Profile</Link>
            <Link className="nav-link text-white" to="/student/fees">Fees</Link>
            <Link className="nav-link text-white" to="/student/transport">Bus Info</Link>
          </>
        )}

        <Link className="nav-link text-danger mt-3" to="/logout">Logout</Link>
      </nav>
    </div>
  );
}
