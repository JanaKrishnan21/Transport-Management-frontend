import React from "react";
import { getUser, logout } from "../../utils/auth";
import Navbar from "../Navbar";

export default function StudentDashboard() {
  const user = getUser();

  return (
    <>
    <Navbar />
    </>
  );
}
