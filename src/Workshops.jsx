// src/Workshops.jsx
import React, { useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

const WORKSHOPS_KEY = "mf_workshops";
const REG_KEY = "mf_workshop_regs";

// helper to load workshops (default sample if none)
function loadWorkshops() {
  try {
    const raw = localStorage.getItem(WORKSHOPS_KEY);
    if (!raw) {
      const sample = [
        { id: "w1", date: "2025-12-05", mode: "Online", track: "Equity Funds", topic: "Long-term Growth Strategies", speaker: "Dr. Sarah Johnson" },
        { id: "w2", date: "2025-12-20", mode: "Hybrid", track: "Debt Funds", topic: "Income Preservation", speaker: "Prof. Alan Reed" }
      ];
      localStorage.setItem(WORKSHOPS_KEY, JSON.stringify(sample));
      return sample;
    }
    return JSON.parse(raw || "[]");
  } catch {
    return [];
  }
}

function loadRegs() {
  try {
    return JSON.parse(localStorage.getItem(REG_KEY) || "[]");
  } catch {
    return [];
  }
}
function saveRegs(arr) {
  localStorage.setItem(REG_KEY, JSON.stringify(arr));
}

export default function Workshops() {
  const { user } = useAuth();
  const [workshops, setWorkshops] = useState([]);
  const [regs, setRegs] = useState([]);

  useEffect(() => {
    setWorkshops(loadWorkshops());
    setRegs(loadRegs());
    // listen storage events for cross-tab updates
    const onStorage = (e) => {
      if (e.key === WORKSHOPS_KEY) setWorkshops(loadWorkshops());
      if (e.key === REG_KEY) setRegs(loadRegs());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const isRegistered = (workshopId) => {
    if (!user) return false;
    return regs.some(r => r.workshopId === workshopId && r.username === user.username);
  };

  const handleRegister = (workshopId) => {
    if (!user) {
      alert("Please register and login to sign up for workshops.");
      return;
    }
    if (isRegistered(workshopId)) {
      alert("You are already registered for this workshop.");
      return;
    }
    const next = [...regs, { workshopId, username: user.username, registeredAt: new Date().toISOString() }];
    saveRegs(next);
    setRegs(next);
    // also trigger storage event for other tabs
    try { localStorage.setItem(REG_KEY, JSON.stringify(next)); } catch {}
    alert("Registration successful!");
  };

  return (
    <main className="container" role="main" aria-labelledby="workshops-heading">
      <h1 id="workshops-heading">Upcoming Investment Workshops</h1>

      <section className="workshops-card" aria-label="workshops list">
        <div className="table-sim" role="table" aria-live="polite">
          <div className="row header" role="row">
            <div role="columnheader">Date</div>
            <div role="columnheader">Mode</div>
            <div role="columnheader">Track</div>
            <div role="columnheader">Topic</div>
            <div role="columnheader">Speaker</div>
            <div role="columnheader">Profile</div>
            <div role="columnheader">Register</div>
          </div>

          {workshops.map(w => (
            <div key={w.id} className="row" role="row">
              <div role="cell" className="muted">{new Date(w.date).toLocaleDateString()}</div>
              <div role="cell">{w.mode}</div>
              <div role="cell">{w.track}</div>
              <div role="cell">{w.topic}</div>
              <div role="cell">{w.speaker}</div>
              <div role="cell"><img className="avatar" src={`https://i.pravatar.cc/40?u=${w.speaker}`} alt={`Speaker ${w.speaker}`} /></div>
              <div role="cell">
                <button
                  className="btn-small"
                  onClick={() => handleRegister(w.id)}
                  disabled={!user || isRegistered(w.id)}
                  aria-disabled={!user || isRegistered(w.id)}
                  aria-label={isRegistered(w.id) ? "Already registered" : `Register for ${w.topic}`}
                >
                  {isRegistered(w.id) ? "Registered" : "Register"}
                </button>
              </div>
            </div>
          ))}

          {workshops.length === 0 && (
            <div className="row" role="row"><div role="cell" colSpan="7">No workshops scheduled.</div></div>
          )}
        </div>
      </section>
    </main>
  );
}
