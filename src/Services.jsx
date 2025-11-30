// src/Services.jsx
import React from "react";

export default function Services(){
  const LINKS = [
    { href:"https://www.morningstar.in", title:"Morningstar India", desc:"Fund research & ratings" },
    { href:"https://www.valueresearchonline.com", title:"Value Research Online", desc:"Mutual fund data" },
    { href:"https://www.tradingview.com", title:"TradingView", desc:"Charting & technical analysis" },
    { href:"https://plotly.com/", title:"Plotly / Recharts", desc:"Charting libraries" },
    { href:"https://www.alphavantage.co", title:"Alpha Vantage", desc:"Market data APIs" },
  ];

  return (
    <main className="container" role="main" aria-labelledby="services-heading">
      <h1 id="services-heading">Services & External Tools</h1>

      <section style={{marginTop:12,display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12}}>
        {LINKS.map((l) => (
          <article key={l.href} className="dash-card" style={{padding:12}}>
            <h4 style={{margin:0}}>{l.title}</h4>
            <p className="muted" style={{marginTop:8}}>{l.desc}</p>
            <a href={l.href} target="_blank" rel="noreferrer" className="btn-small" style={{marginTop:10}}>Open</a>
          </article>
        ))}
      </section>
    </main>
  );
}
