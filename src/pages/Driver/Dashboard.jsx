import React from "react";
import { getUser } from "../../utils/auth";
import Navbar from "../Navbar";

export default function DriverDashboard() {
  const user = getUser();

  return (
    <>
    <Navbar />
    </>
  );
}
