import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Card from "../components/Card.jsx";
import Table from "../components/Table.jsx";
import API from "../utils/api.js";
import { getUser } from "../utils/auth.js";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  const [stats, setStats] = useState({
    totalBuses: 0,
    totalRoutes: 0,
    totalStudents: 0,
  });

  const [recentStudents, setRecentStudents] = useState([]);

  useEffect(() => {
    const loggedUser = getUser();
    if (!loggedUser) {
      navigate("/login");
      return;
    }
    setUser(loggedUser);
    fetchStats(loggedUser);
  }, [navigate]);

  const fetchStats = async (currentUser) => {
    try {
      if (currentUser.role === "admin") {
        const [buses, routes, students] = await Promise.all([
          API.get("/buses/list"),
          API.get("/routes/list"),
          API.get("/students/list"),
        ]);

        setStats({
          totalBuses: buses.data.length,
          totalRoutes: routes.data.length,
          totalStudents: students.data.length,
        });

        setRecentStudents(students.data.slice(-5).reverse());
      }

      if (currentUser.role === "driver") {
        const res = await API.get(`/students/by-driver/${currentUser.id}`);
        const students = res.data;

        setStats({
          totalBuses: 1,
          totalRoutes: students.length ? (students[0].route ? 1 : 0) : 0,
          totalStudents: students.length,
        });

        setRecentStudents(students.slice(-5).reverse());
      }

      if (currentUser.role === "student") {
        const res = await API.get(`/students/profile/${currentUser.id}`);
        const studentProfile = res.data;

        setStats({
          totalBuses: studentProfile.bus ? 1 : 0,
          totalRoutes: studentProfile.route ? 1 : 0,
          totalStudents: 1,
        });
      }
    } catch (err) {
      console.error("Dashboard fetch error:", err);
    }
  };

  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Name", accessor: "name" },
    { header: "Bus", accessor: "bus", render: (row) => row.bus?.bus_no || "-" },
    { header: "Route", accessor: "route", render: (row) => row.route?.name || "-" },
  ];

  if (!user) return null;

  return (
    <>
      <Navbar />
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card title="Total Buses" value={stats.totalBuses} />
          <Card title="Total Routes" value={stats.totalRoutes} />
          <Card title="Total Students" value={stats.totalStudents} />
          <Card title="Pending Fees" value={stats.pendingFees} />
        </div>

        {(user.role === "admin" || user.role === "driver") && recentStudents.length > 0 && (
          <div className="bg-white shadow-md rounded p-4">
            <h2 className="text-xl font-semibold mb-2">Recent Students</h2>
            <Table columns={columns} data={recentStudents} />
          </div>
        )}
      </div>
    </>
  );
}
