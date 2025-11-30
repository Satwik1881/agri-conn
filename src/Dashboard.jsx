// src/Dashboard.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function Dashboard() {
  const { user, listUsers, onlineUsers } = useAuth();
  const users = listUsers();

  return (
    <main className="container" role="main" aria-labelledby="dashboard-heading">
      <h1 id="dashboard-heading">Dashboard</h1>

      <section style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,marginTop:10}}>
        <div>
          <h2 style={{margin:"6px 0"}}>Welcome back, <strong>{user?.username}</strong></h2>
          <p className="muted">Your personalized investment portal — quick access to tools and portfolio insights.</p>
        </div>

        <div style={{display:"flex",gap:12,alignItems:"center"}}>
          <Link to="/funds" className="btn-small">Explore Funds</Link>
          <Link to="/calculator" className="btn-small outline">Calculator</Link>
        </div>
      </section>

      <section style={{marginTop:18}}>
        <div className="dash-grid" aria-label="Dashboard quick links">
          <Link to="/funds" className="dash-card"><h4>Funds</h4><p className="muted">Compare funds & view details</p></Link>
          <Link to="/calculator" className="dash-card"><h4>Calculator</h4><p className="muted">SIP & projection tools</p></Link>
          <Link to="/profile" className="dash-card"><h4>Profile</h4><p className="muted">Account & preferences</p></Link>
          <Link to="/services" className="dash-card"><h4>Services</h4><p className="muted">Third-party tools</p></Link>
        </div>
      </section>

      <section style={{marginTop:20,display:"grid",gridTemplateColumns:"1fr 360px",gap:18}}>
        <div style={{background:"linear-gradient(180deg, rgba(255,255,255,0.01), rgba(255,255,255,0.02))",padding:12,borderRadius:12}}>
          <h3>Your activity</h3>
          <p className="muted">Recent events and quick portfolio summary (demo)</p>
          <ul>
            <li>Viewed Alpha Equity Fund</li>
            <li>Simulated SIP for Balanced Growth</li>
          </ul>
        </div>

        <aside style={{background:"linear-gradient(180deg, rgba(255,255,255,0.01), rgba(255,255,255,0.02))",padding:12,borderRadius:12}}>
          <h3>Active Investors ({onlineUsers?.length || 0})</h3>
          {onlineUsers && onlineUsers.length > 0 ? (
            <ul>
              {onlineUsers.map(u => <li key={u}>{u}</li>)}
            </ul>
          ) : <p className="muted">No active investors now.</p>}
          <hr style={{borderColor:"rgba(255,255,255,0.03)",margin:"12px 0"}}/>
          <h4>Registered ({users.length})</h4>
          <p className="muted">Manage users on the Admin page.</p>
          <Link to="/admin" className="btn-small outline">Open Admin</Link>
        </aside>
      </section>
    </main>
  );
}
