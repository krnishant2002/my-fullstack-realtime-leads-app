import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Agn_nav.css";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    localStorage.removeItem("email");
    navigate("/"); // ✅ React Router navigation
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1 className="logo">Agent Portal</h1>
      </div>

      <div className="navbar-center">
        <ul>
          <li><Link to="/agent">Dashboard</Link></li>
          <li><Link to="#">Clients</Link></li>
          <li><Link to="#">Leads</Link></li>
          <li><Link to="#">Reports</Link></li>
        </ul>
      </div>

      <div className="navbar-right">
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}
