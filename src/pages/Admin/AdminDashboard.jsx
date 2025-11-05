import React from "react";
import { useNavigate } from "react-router-dom";
import { text} from "../../component/about.js"

import Navbar from "../Navbar.jsx";


export default function Dashboard() {
  const navigate = useNavigate();

  
return (
  <>
    <Navbar />
    <div className="card p-3 mb-4">
  <h5>Transport Overview</h5>
  <p style={{ whiteSpace: "pre-line" }}>{text}</p>
</div>

</>
  );
}
