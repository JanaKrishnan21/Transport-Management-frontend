import React, { useEffect, useState } from "react";
import api from "../../utils/api";
// import { getUser } from "../../utils/auth";

export default function DriverStudents() {
  const [students, setStudents] = useState([]);
  const [route, setRoute] = useState(null);
  const [bus, setBus] = useState(null);
  const [loading, setLoading] = useState(true);
  // const user = getUser();
  // const driverId = user?.id;
  const driverId = localStorage.getItem('id');
  console.log("Driver ID:", driverId);


  useEffect(() => {
    if (driverId) {
      api.get(`/drivers/students/${driverId}`)
        .then(res => {
          console.log("API response:", res.data);
          console.log("Route object:", res.data.bus?.route);
          console.log("Route name:", res.data.bus?.route?.name);
          console.log("Bus object:", res.data.bus);
          console.log("Students array:", res.data.bus?.students);
          console.log("Rendering students:", students);
          setStudents(res.data.bus?.students || []);
          setRoute(res.data.bus?.route); // ✅ correct casing
          setBus(res.data.Bus);
          setRoute(res.data.Bus?.route || null); // ✅ lowercase 'route'
        })
        .catch(() => alert("Failed to fetch students"))
        .finally(() => setLoading(false));
    }
  }, [driverId]);


  if (loading) return <p>Loading students...</p>;

  return (
    <div className="page-container">
      <h2>Assigned Students</h2>
      {students.length > 0 ? (
        <>
          <ul>
            {students.map(student => (
              <li key={student.id}>
                {student.name} ({student.roll_no})
              </li>
            ))}
          </ul>
          <p>Bus Number: {bus?.bus_no}</p>
          <p>Route: {route?.name || "Route not assigned"}</p>
        </>
      ) : (
        <p>No students assigned</p>
      )}
    </div>
  );
}