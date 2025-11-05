import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import Buses from "./pages/Admin/Buses";
import RoutesPage from "./pages/Admin/Routes";
import Students from "./pages/Admin/students";
import Drivers from "./pages/Admin/Drivers";
import StudentDashboard from "./pages/Student/Dashboard";
import Fees from "./pages/Student/fees";
import Transport from "./pages/Student/Transport";
import DriverDashboard from "./pages/Driver/Dashboard";
import DriverStudents from "./pages/Driver/students";
import { getUser } from "./utils/auth";
import "./App.css";

function PrivateRoute({ children, role }) {
  console.log("dfkjghdgj");
  
  const user = getUser();
  if (!user) return <Navigate to="/login" />;
  console.log("userr", localStorage.getItem('role') );
  if (role && user !== role) return <Navigate to="/login" />;
  return children;
}

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login />} />

        {/* Admin */}
        <Route path="/admin/dashboard" element={<PrivateRoute role="admin"><AdminDashboard /></PrivateRoute>} />
        <Route path="/admin/buses" element={<PrivateRoute role="admin"><Buses /></PrivateRoute>} />
        <Route path="/admin/routes" element={<PrivateRoute role="admin"><RoutesPage /></PrivateRoute>} />
        <Route path="/admin/students" element={<PrivateRoute role="admin"><Students /></PrivateRoute>} />
        <Route path="/admin/drivers" element={<PrivateRoute role="admin"><Drivers /></PrivateRoute>} />

        {/* Student */}
        <Route path="/student/dashboard" element={<PrivateRoute role="student"><StudentDashboard /></PrivateRoute>} />
        <Route path="/student/fees" element={<PrivateRoute role="student"><Fees /></PrivateRoute>} />
        <Route path="/student/transport" element={<PrivateRoute role="student"><Transport /></PrivateRoute>} />

        {/* Driver */}
        <Route path="/driver/dashboard" element={<PrivateRoute role="driver"><DriverDashboard /></PrivateRoute>} />
        <Route path="/driver/students" element={<PrivateRoute role="driver"><DriverStudents /></PrivateRoute>} />

        {/* Default */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}
