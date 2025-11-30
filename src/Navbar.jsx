// src/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function Navbar() {
  const { user, logout, onlineUsers } = useAuth();

  return (
    <header className="topbar" role="banner">
      <div className="topbar-inner">
        {/* BRAND */}
        <div className="brand-left">
          <div className="logo-blank" aria-hidden="true" />
          <div className="brand-title">AgriConnect</div>
        </div>

        {/* MAIN NAVIGATION */}
        <nav className="top-nav" role="navigation" aria-label="Main navigation">
          <Link to="/" className="nav-item">Home</Link>
          <Link to="/about" className="nav-item">About</Link>

          {/* VALUE-ADDED AGRICULTURE SERVICES */}
          <Link to="/services" className="nav-item">Farmer Services</Link>

          {/* FARM PRODUCTS / MARKETPLACE */}
          <Link to="/products" className="nav-item">Products</Link>

          {/* ADMIN PANEL */}
          <Link to="/admin-dashboard" className="nav-item">Admin</Link>
        </nav>

        {/* USER SECTION */}
        <div className="user-area" role="region" aria-label="User actions">
          <div className="online-count" title="Currently active users">
            👥 {onlineUsers?.length || 0}
          </div>

          {user ? (
            <>
              <span className="welcome">
                Welcome, <strong>{user.username}</strong>
              </span>

              {/* Redirect to correct dashboard */}
              {user.role === "farmer" && (
                <Link to="/dashboard" className="nav-item small">Dashboard</Link>
              )}
              {user.role === "buyer" && (
                <Link to="/buyer-dashboard" className="nav-item small">Buyer Dashboard</Link>
              )}
              {user.role === "admin" && (
                <Link to="/admin-dashboard" className="nav-item small">Admin Dashboard</Link>
              )}

              <button
                className="logout"
                onClick={logout}
                aria-label="Log out"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="login-link">Login</Link>
              <Link to="/register" className="register-link">Register</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
