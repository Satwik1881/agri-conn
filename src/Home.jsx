// src/Home.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function Home() {
  const { user } = useAuth();

  return (
    <main className="container" role="main" aria-labelledby="home-heading">
      <h1 id="home-heading" style={{ display: "none" }}>
        AgriConnect Online Agriculture Platform - Home
      </h1>

      {/* 1️⃣ Top hero section */}
      <section className="hero-card" aria-labelledby="hero-title">
        <div
          className="hero-visual"
          role="img"
          aria-label="fields, crops and agriculture technology visual"
        />
        <div className="hero-body">
          <h2 id="hero-title">AgriConnect – Smarter farming, simple tools</h2>
          <p>
            Plan your crops, track soil health, check weather, and connect with
            experts – all in one online agriculture platform built for farmers,
            FPOs and advisors.
          </p>

          {/* Key features – now agriculture-related */}
          <div className="feature-row" role="list" aria-label="Key agriculture features">
            <article className="feature" role="listitem" aria-labelledby="feat-crops">
              <h4 id="feat-crops">Crop Advisory</h4>
              <p>
                Get crop-wise guidance on sowing time, spacing, fertilizers and
                pest management.
              </p>
            </article>

            <article className="feature" role="listitem" aria-labelledby="feat-weather">
              <h4 id="feat-weather">Weather & Alerts</h4>
              <p>
                View local forecast, rainfall chances and alerts that impact
                irrigation and spraying.
              </p>
            </article>

            <article className="feature" role="listitem" aria-labelledby="feat-market">
              <h4 id="feat-market">Market Prices</h4>
              <p>
                Track mandi prices and demand trends to decide when and where to
                sell your produce.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 2️⃣ Main grid layout */}
      <div className="content-grid" style={{ marginTop: 20 }}>
        {/* CENTER – main content / highlights */}
        <main className="main-col" role="region" aria-labelledby="main-title">
          <h2 id="main-title" style={{ marginTop: 0 }}>
            What&apos;s happening on AgriConnect
          </h2>

          {/* A. Why AgriConnect + Quick stats */}
          <section
            style={{
              marginTop: 6,
              display: "grid",
              gridTemplateColumns: "minmax(0, 1.6fr) minmax(0, 1fr)",
              gap: 16,
            }}
            aria-label="Platform overview and quick stats"
          >
            <article className="fedf-card">
              <h3>Why use this online agriculture system?</h3>
              <ul>
                <li>Crop and region-specific advisory instead of generic tips.</li>
                <li>
                  Soil, weather and market information brought together in one
                  dashboard.
                </li>
                <li>
                  Farmer profiles with plots, crops and previous season history.
                </li>
              </ul>
              <Link to="/crops" className="fedf-explore-btn">
                View crop library
              </Link>
            </article>

            <aside className="quick-stats">
              <h4>Platform snapshot</h4>
              <p className="muted">Current user</p>
              <p>
                <strong>{user ? user.username : "Guest farmer"}</strong>
              </p>
              <p className="muted">
                New training sessions and advisories are added every week for
                major crops.
              </p>
            </aside>
          </section>

          {/* B. Upcoming workshops – now agri trainings */}
          <section
            className="workshops-card"
            style={{ marginTop: 18 }}
            aria-labelledby="workshops-title"
          >
            <h3 id="workshops-title">Upcoming agriculture trainings</h3>

            <div
              className="table-sim"
              role="table"
              aria-label="Upcoming agriculture workshops"
            >
              <div className="row header" role="row">
                <div role="columnheader">Date</div>
                <div role="columnheader">Mode</div>
                <div role="columnheader">Theme</div>
                <div role="columnheader">Topic</div>
                <div role="columnheader">Expert</div>
                <div role="columnheader">Profile</div>
                <div role="columnheader">Join</div>
              </div>

              <div className="row" role="row">
                <div role="cell" className="muted">
                  Dec 12, 2025
                </div>
                <div role="cell">Online</div>
                <div role="cell">Soil Health</div>
                <div role="cell">Soil testing & nutrient management</div>
                <div role="cell">Dr. Anitha Reddy</div>
                <div role="cell">
                  <img
                    className="avatar"
                    src="https://i.pravatar.cc/40?img=18"
                    alt="Dr Anitha Reddy"
                  />
                </div>
                <div role="cell">
                  <button
                    className="btn-small"
                    aria-label="Register for soil health training"
                  >
                    Register
                  </button>
                </div>
              </div>

              <div className="row" role="row">
                <div role="cell" className="muted">
                  Dec 20, 2025
                </div>
                <div role="cell">Offline</div>
                <div role="cell">Water Management</div>
                <div role="cell">Drip irrigation & micro-irrigation design</div>
                <div role="cell">Prof. Mahesh Verma</div>
                <div role="cell">
                  <img
                    className="avatar"
                    src="https://i.pravatar.cc/40?img=21"
                    alt="Prof Mahesh Verma"
                  />
                </div>
                <div role="cell">
                  <button
                    className="btn-small"
                    aria-label="Register for irrigation workshop"
                  >
                    Register
                  </button>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* LEFT – Quick Links now agriculture-based */}
        <aside
          className="left-col"
          aria-labelledby="quick-links-title"
          role="complementary"
        >
          <h3 id="quick-links-title">Quick farmer links</h3>
          <nav aria-label="Quick agriculture links">
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              <li>
                <Link to="/crops">🌾 Crop information & best practices</Link>
              </li>
              <li>
                <Link to="/soil">🧪 Soil tests & recommendations</Link>
              </li>
              <li>
                <Link to="/weather">☁️ Local weather & rainfall</Link>
              </li>
              <li>
                <Link to="/market">💱 Market prices & demand</Link>
              </li>
              <li>
                <Link to="/training">🎓 Training & demo plots</Link>
              </li>
            </ul>
          </nav>

          <hr
            style={{
              borderColor: "rgba(0,0,0,0.06)",
              margin: "14px 0",
            }}
          />

          <div>
            <h4 style={{ marginBottom: 8 }}>Start using the platform</h4>
            <div style={{ display: "grid", gap: 8 }}>
              <Link to="/register" className="btn-small outline" role="button">
                Register as farmer
              </Link>
              <Link to="/login" className="btn-small" role="button">
                Login
              </Link>
            </div>
          </div>
        </aside>

        {/* RIGHT – roles + news now agriculture */}
        <aside
          className="right-col"
          role="complementary"
          aria-labelledby="right-col-title"
        >
          <h4 id="right-col-title">Users of this system</h4>
          <ul aria-label="User roles">
            <li>👨‍🌾 Farmer / FPO</li>
            <li>🧑‍💼 Agriculture Officer</li>
            <li>🧪 Soil & Lab Expert</li>
            <li>🏭 Input Dealer / Company</li>
          </ul>

          <hr
            style={{
              borderColor: "rgba(0,0,0,0.06)",
              margin: "14px 0",
            }}
          />

          <div>
            <h4>Agri news & updates</h4>
            <ul>
              <li>
                <a href="#" className="muted">
                  New MSP announced for major crops
                </a>
              </li>
              <li>
                <a href="#" className="muted">
                  Govt schemes for drip irrigation subsidies
                </a>
              </li>
              <li>
                <a href="#" className="muted">
                  Pest alert for cotton-growing regions
                </a>
              </li>
              <li>
                <a href="#" className="muted">
                  Rainfall outlook for upcoming season
                </a>
              </li>
            </ul>
          </div>

          <div style={{ marginTop: 14 }}>
            <h4>Help & support</h4>
            <p className="muted">
              Need assistance using the system?{" "}
              <Link to="/support">Contact our agri helpdesk</Link>
            </p>
          </div>
        </aside>
      </div>

      {/* 3️⃣ Bottom CTA row */}
      <div className="call-to-action" style={{ marginTop: 20 }}>
        {user ? (
          <Link
            to="/dashboard"
            className="btn-cta"
            aria-label="Open your agriculture dashboard"
          >
            Open farmer dashboard
          </Link>
        ) : (
          <>
            <Link to="/login" className="btn-cta">
              Login
            </Link>
            <Link to="/register" className="btn-cta outline">
              Register as farmer
            </Link>

            <Link to="/training">View trainings</Link>
            <Link to="/market">Market prices</Link>
            <Link to="/crops">Crop advisory</Link>
            <Link to="/weather">Weather details</Link>
          </>
        )}
      </div>
    </main>
  );
}
