import React, { useEffect, useState } from "react";
import api from "../../utils/api";
import { getUser } from "../../utils/auth";

export default function Transport() {
  const [bus, setBus] = useState(null);
  const [route, setRoute] = useState(null);
  const user = getUser();
  const studentId = localStorage.getItem('id');
  console.log("student ID:", studentId);
  console.log("user object:", user);


  useEffect(() => {
    // if (!user?.id) return;
    // console.log("fetching bus for user", user.id);
    if (studentId) {

      api.get(`/students/${studentId}`)
        .then(res => {
          console.log("Full response:", res.data);
          setBus(res.data.bus);
          setRoute(res.data.bus?.route); // or res.data.Route if no alias
        })
        .catch(() => alert("Failed to fetch transport details"));
    }
  }, [studentId]);


  return (
    <div className="page-container">
      <h2>Bus Information</h2>
      {bus ? (
        <>
          <p>Bus Number: {bus.bus_no}</p>
          <p>Route: {route?.name}</p>
        </>
      ) : (
        <p>No bus assigned</p>
      )}
    </div>
  );
}
