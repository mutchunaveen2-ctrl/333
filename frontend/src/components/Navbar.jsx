import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav
      style={{
        background: "#b01a76ff",
        padding: "15px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "white",
      }}
    >
      {/* Logo */}

<div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
  <img
    src="/logo.png"       // path to your logo
    alt="Food App Logo"
    style={{ width: "50px", height: "50px" }}
  />
  <h2 style={{ margin: 0 }}>FoodApp</h2>
</div>


      {/* Menu Items */}
      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/home" style={navStyle}>Home</Link>
        <Link to="/profile" style={navStyle}>Profile</Link>
        <Link to="/last-login" style={navStyle}>Last Login</Link>
        <Link to="/" style={navStyle}>Logout</Link>
      </div>
    </nav>
  );
};

// Link Style
const navStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "18px",
};

export default Navbar;
