// src/FundDetail.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";

const DETAILS = { 
  "fund-1": { name: "Alpha Equity Fund", desc: "Large cap focus, long term growth.", aum: "₹ 1,200 Cr", expense: "1.2%" },
  "fund-2": { name: "Secure Debt Fund", desc: "Low volatility debt instruments.", aum: "₹ 800 Cr", expense: "0.8%" },
  "fund-3": { name: "Balanced Growth Fund", desc: "Equity+Debt balanced portfolio.", aum: "₹ 650 Cr", expense: "1.0%" },
};

export default function FundDetail() {
  const { id } = useParams();
  const f = DETAILS[id] || null;

  if (!f) return (
    <div>
      <h2>Fund not found</h2>
      <Link to="/funds" className="btn-small">Back to funds</Link>
    </div>
  );

  return (
    <div>
      <h2>{f.name}</h2>
      <p className="muted">{f.desc}</p>
      <ul>
        <li>AUM: {f.aum}</li>
        <li>Expense Ratio: {f.expense}</li>
      </ul>
      <Link to="/funds" className="btn-small">Back</Link>
    </div>
  );
}
