// src/News.jsx
import React, { useEffect, useState } from "react";

const NEWS_KEY = "mf_news";

function loadNews() {
  try {
    const raw = localStorage.getItem(NEWS_KEY);
    if (!raw) {
      const sample = [
        { id: "n1", title: "Global Markets Rally", date: "2025-11-20", excerpt: "Global markets rallied on risk appetite..." },
        { id: "n2", title: "New Fund Launches", date: "2025-10-15", excerpt: "Several AMCs launched thematic funds this month." }
      ];
      localStorage.setItem(NEWS_KEY, JSON.stringify(sample));
      return sample;
    }
    return JSON.parse(raw || "[]");
  } catch {
    return [];
  }
}

export default function News() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    setNews(loadNews());
    const onStorage = (e) => {
      if (e.key === NEWS_KEY) setNews(loadNews());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return (
    <main className="container" role="main" aria-labelledby="news-heading">
      <h1 id="news-heading">Latest Market News</h1>

      <section style={{marginTop:12,display:"grid",gap:12}}>
        {news.map(n => (
          <article key={n.id} className="dash-card" aria-labelledby={`news-${n.id}`}>
            <h3 id={`news-${n.id}`}>{n.title}</h3>
            <p className="muted">{new Date(n.date).toLocaleDateString()}</p>
            <p style={{marginTop:8}}>{n.excerpt}</p>
          </article>
        ))}

        {news.length === 0 && <div className="muted">No news available.</div>}
      </section>
    </main>
  );
}
