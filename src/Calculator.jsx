// src/Calculator.jsx
import React, { useState } from "react";

export default function Calculator(){
  const [sip, setSip] = useState(5000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(5);
  const monthlyRate = rate / 100 / 12;

  const months = years * 12;
  const maturity = Math.round(sip * ( (Math.pow(1+monthlyRate, months) - 1) / monthlyRate ) * (1+monthlyRate));

  return (
    <div>
      <h2>Investment Calculator (SIP)</h2>
      <div className="calc-grid">
        <label>Monthly SIP
          <input type="number" value={sip} onChange={e=>setSip(Number(e.target.value))}/>
        </label>
        <label>Expected Annual Return %
          <input type="number" value={rate} onChange={e=>setRate(Number(e.target.value))}/>
        </label>
        <label>Years
          <input type="number" value={years} onChange={e=>setYears(Number(e.target.value))}/>
        </label>
      </div>

      <div className="result-card">
        <h3>Projected Maturity</h3>
        <p className="muted">After {years} years</p>
        <p style={{fontSize:22,fontWeight:700}}>₹ {maturity.toLocaleString()}</p>
      </div>
    </div>
  );
}
