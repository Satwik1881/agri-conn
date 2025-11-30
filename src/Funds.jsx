// src/Funds.jsx
import React from "react";
import { Link } from "react-router-dom";

const SAMPLE = [
  { id: "fund-1", name: "Alpha Equity Fund", category: "Equity", aum: "₹ 1,200 Cr", rating: 4.5 },
  { id: "fund-2", name: "Secure Debt Fund", category: "Debt", aum: "₹ 800 Cr", rating: 4.0 },
  { id: "fund-3", name: "Balanced Growth Fund", category: "Hybrid", aum: "₹ 650 Cr", rating: 4.2 },
];

export default function Funds() {
  return (
    <div>
      <h2>Funds</h2>
      <div className="funds-list">
        {SAMPLE.map(f => (
          <div className="fund-row" key={f.id}>
            <div>
              <strong>{f.name}</strong>
              <div className="muted">{f.category} • AUM: {f.aum}</div>
            </div>
            <div style={{textAlign:"right"}}>
              <div>Rating: {f.rating} ★</div>
              <Link to={`/funds/${f.id}`} className="btn-small">View</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
