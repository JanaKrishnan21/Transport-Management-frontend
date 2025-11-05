import React, { useState } from "react";
import api from "../utils/api";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock, faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import "./Login.css" ;// <-- Import the CSS file

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
      const { token, role, id } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      localStorage.setItem("id", id);

      if (role === "admin") navigate("/admin/dashboard");
      else if (role === "driver") navigate("/driver/dashboard");
      else navigate("/student/dashboard");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className="login-page">
      <div className="background"
        style={{
          backgroundImage: "url('/travel.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(5px)",
          position: "fixed",
          width: "100%",
          height: "100%",
          zIndex: "-1",
        }}
      ></div>
      <div className="login-container">
        <h2>Transport Management Login</h2>
        <form onSubmit={handleLogin}>
          <div className="input-box">
            <input
              type="email"
              placeholder="Enter your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <i className="fa fa-user"></i>
          </div>

          <div className="input-box">
             <input
        type={showPassword ? "text" : "password"}
        // padding-end to make space for icon
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      {/* Eye icon inside the input box */}
      <span
        onClick={() => setShowPassword(!showPassword)}
        style={{
          position: "absolute",
          top: "55%",
          right: "35px",
          transform: "translateY(-50%)",
          cursor: "pointer",
          color: "#6c757d",
          fontSize: "1.2rem",
        }}
      >
        {showPassword ? "👁️":"🙈" }
      </span>
          </div>

          <button type="submit">Login</button>

          
        </form>
      </div>
    </div>
  );
}
