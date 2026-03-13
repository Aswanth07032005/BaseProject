import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <a className="logo" href="#">
        <div className="logo-icon">🩺</div>

        <div className="logo-text">
          <div className="brand">VisitMyDoc</div>
          <div className="tagline">Care that respects your time.</div>
        </div>
      </a>

      <ul className="nav-links">
        <li><a href="#">Services</a></li>
        <li><a href="#">For Providers</a></li>
        <li><a href="#">About Us</a></li>
      </ul>

      <div className="nav-actions">
        <button className="btn-ghost">Log In</button>
        <button className="btn-teal">Sign Up</button>
      </div>
    </nav>
  );
};

export default Navbar;