
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import "../styles/Agn_nav.css";
 // bell icon ke CSS

// ✅ Socket.io server URL
const socket = io("http://localhost:3333"); // apna backend ka URL daal (e.g. ngrok ya VPS IP)

export default function Navbar() {
  const navigate = useNavigate();
  const [leadCount, setLeadCount] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [latestLead, setLatestLead] = useState(null);

  useEffect(() => {
    // ✅ Socket listener for new leads
    socket.on("new-lead", (lead) => {
      setLeadCount((prev) => prev + 1);
      setLatestLead(lead);
      setShowPopup(true);

      // Optional sound notification
      const audio = new Audio("/notification.mp3");
      audio.play();
    });

    return () => {
      socket.off("new-lead");
    };
  }, []);

  const handleBellClick = () => {
    setLeadCount(0);
    setShowPopup(false);
    // Optionally open leads page or popup
    // navigate("/admin/leads");
  };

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
        <h1 className="logo">Admin Portal</h1>
      </div>

      <div className="navbar-center">
        <ul>
          <li><Link to="/admin">Dashboard</Link></li>
          <li><Link to="#">Leads</Link></li>
          <li><Link to="#">Reports</Link></li>
        </ul>
      </div>


          {/* 🔔 Lead Notification Bell */}
        <div className="bell-container" onClick={handleBellClick}>
          🔔
          {leadCount > 0 && <span className="count">{leadCount}</span>}
        </div>

        {/* ✅ Popup when new lead arrives */}
        {showPopup && latestLead && (
          <div className="lead-popup">
            <strong>New Lead!</strong><br />
            <span>{latestLead.name}</span> - {latestLead.contact}
          </div>
        )}


      <div className="navbar-right">
    
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

