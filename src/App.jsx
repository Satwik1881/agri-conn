// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./AuthContext";
import Navbar from "./Navbar";

import Home from "./Home";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import Funds from "./Funds";
import FundDetail from "./FundDetail";
import Calculator from "./Calculator";
import Services from "./Services";
import About from "./About";
import Admin from "./Admin";
import Profile from "./Profile";
import Workshops from "./Workshops";
import News from "./News";
import Advisor from "./Advisor";      // ➜ ADDED
import Analyst from "./Analyst";      // ➜ ADDED

import "./style.css";

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: window.location.pathname }}
      />
    );
  }
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <main className="app-main">
          <div className="container">
            <Routes>
              {/* Public pages */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/news" element={<News />} />
              <Route path="/workshops" element={<Workshops />} />

              {/* Auth pages */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Protected pages */}
              <Route
                path="/dashboard"
                element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
              />
              <Route
                path="/funds"
                element={<ProtectedRoute><Funds /></ProtectedRoute>}
              />
              <Route
                path="/funds/:id"
                element={<ProtectedRoute><FundDetail /></ProtectedRoute>}
              />
              <Route
                path="/calculator"
                element={<ProtectedRoute><Calculator /></ProtectedRoute>}
              />
              <Route
                path="/profile"
                element={<ProtectedRoute><Profile /></ProtectedRoute>}
              />
              <Route
                path="/admin"
                element={<ProtectedRoute><Admin /></ProtectedRoute>}
              />

              {/* NEW ROLE-BASED PAGES */}
              <Route
                path="/advisor"
                element={<ProtectedRoute><Advisor /></ProtectedRoute>}
              />
              <Route
                path="/analyst"
                element={<ProtectedRoute><Analyst /></ProtectedRoute>}
              />

              {/* fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
      </AuthProvider>
    </BrowserRouter>
  );
}
