

import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import "../styles/Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const [userName, setUserName] = useState("Guest User");
const [userEmail, setUserEmail] = useState("guest@example.com");


  useEffect(() => {
  const storedName = localStorage.getItem("name");
  const storedEmail = localStorage.getItem("email");

  if (storedName) setUserName(storedName);
  if (storedEmail) setUserEmail(storedEmail);

  // Optional: auto-update if localStorage changes from another tab or login
  const handleStorageChange = () => {
    setUserName(localStorage.getItem("name") || "Guest User");
    setUserEmail(localStorage.getItem("email") || "guest@example.com");
  };

  window.addEventListener("storage", handleStorageChange);
  return () => window.removeEventListener("storage", handleStorageChange);
}, []);






  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    localStorage.removeItem("email");
    window.location.href = "/";
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="logo">🚀 RealTime Leads</div>
      <ul className="nav-links">
        <li>
          <Link to="home" smooth={true} duration={600} offset={-70} spy={true}>
            Home
          </Link>
        </li>
        <li>
          <Link to="faq" smooth={true} duration={600} offset={-70} spy={true}>
            FAQ
          </Link>
        </li>
        <li>
          <Link
            to="contact"
            smooth={true}
            duration={600}
            offset={-70}
            spy={true}
          >
            Contact
          </Link>
        </li>
      </ul>

      {/* 👤 Profile Circle */}
      <div className="profile-section">
        <div
          className="profile-icon"
          onClick={() => setShowPopup(!showPopup)}
          title="Profile"
        >
          👤
        </div>

        {showPopup && (
          <div className="profile-popup">
            <p className="user-name">{userName}</p>
            <p className="user-email">{userEmail}</p>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>

      <div className="highlight-bar"></div>
    </nav>
  );
}
