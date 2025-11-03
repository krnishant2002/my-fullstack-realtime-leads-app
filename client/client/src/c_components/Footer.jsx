// import React from "react";
// import "../styles/Footer.css";

// export default function Footer() {
//   return (
//     <footer className="footer">
//       <p>© {new Date().getFullYear()} RealTime Leads — All Rights Reserved.</p>
//       <div className="footer-links">
//         <a href="#">Privacy Policy</a>
//         <a href="#">Terms of Service</a>
//       </div>
//     </footer>
//   );
// }


import React from "react";
import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left Section */}
        <div className="footer-brand">
          <h2>🚀 RealTime Leads</h2>
          <p>
            Helping businesses capture and manage leads in real time.  
            Fast, secure, and beautifully simple.
          </p>
        </div>

        {/* Middle Links */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p>Email: support@realtimeleads.com</p>
          <p>Phone: +91 98765 43210</p>
          <div className="social-icons">
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-linkedin"></i></a>
            <a href="#"><i className="fab fa-github"></i></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} RealTime Leads. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
