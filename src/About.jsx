// src/About.jsx
import React from "react";

export default function About(){
  return (
    <main className="container" role="main" aria-labelledby="about-heading">
      <h1 id="about-heading">About AGRI-CONNECT</h1>

      <section style={{marginTop:12,display:"grid",gridTemplateColumns:"1fr 320px",gap:16}}>
        <article style={{background:"linear-gradient(180deg, rgba(255,255,255,0.01), rgba(255,255,255,0.02))",padding:16,borderRadius:12}}>
          <h2>Our mission</h2>
          <p className="muted">To Empower farmers with techlogy.</p>

          <h3 style={{marginTop:14}}>What we provide</h3>
          <ul>
            <li>Support to farmers</li>
            <li>Having a safe and healthy transactions</li>
            <li>Educating Farmers</li>
            <li>Customer Support</li>
          </ul>
        </article>

        <aside style={{background:"transparent",padding:8}}>
          <div style={{background:"linear-gradient(180deg, rgba(255,255,255,0.01), rgba(255,255,255,0.02))",padding:12,borderRadius:10}}>
            <h4>Contact</h4>
            <p className="muted">support@fedf.example</p>
            <p className="muted">Phone: +91 98765 43210</p>
          </div>
        </aside>
      </section>
    </main>
  );
}
