// src/Admin.jsx
import React, { useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

const WORKSHOPS_KEY = "mf_workshops";
const NEWS_KEY = "mf_news";

function loadWorkshops() {
  try { return JSON.parse(localStorage.getItem(WORKSHOPS_KEY) || "[]"); } catch { return []; }
}
function saveWorkshops(list) { localStorage.setItem(WORKSHOPS_KEY, JSON.stringify(list)); }

function loadNews() {
  try { return JSON.parse(localStorage.getItem(NEWS_KEY) || "[]"); } catch { return []; }
}
function saveNews(list) { localStorage.setItem(NEWS_KEY, JSON.stringify(list)); }

export default function Admin(){
  const { listUsers, onlineUsers } = useAuth();
  const users = listUsers();

  const [workshops, setWorkshops] = useState(loadWorkshops());
  const [news, setNews] = useState(loadNews());

  // form states
  const [wForm, setWForm] = useState({ date:"", mode:"Online", track:"", topic:"", speaker:"" });
  const [nForm, setNForm] = useState({ title:"", date:"", excerpt:"" });

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === WORKSHOPS_KEY) setWorkshops(loadWorkshops());
      if (e.key === NEWS_KEY) setNews(loadNews());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const addWorkshop = (e) => {
    e.preventDefault();
    const id = "w" + Date.now();
    const next = [...workshops, { id, ...wForm }];
    setWorkshops(next); saveWorkshops(next);
    setWForm({ date:"", mode:"Online", track:"", topic:"", speaker:"" });
  };

  const addNews = (e) => {
    e.preventDefault();
    const id = "n" + Date.now();
    const next = [{ id, ...nForm }, ...news];
    setNews(next); saveNews(next);
    setNForm({ title:"", date:"", excerpt:"" });
  };

  return (
    <main className="container" role="main" aria-labelledby="admin-heading">
      <h1 id="admin-heading">Admin — Manage Content & Users</h1>

      <section style={{display:"grid",gridTemplateColumns:"1fr 420px",gap:18,marginTop:12}}>
        <div style={{background:"linear-gradient(180deg, rgba(255,255,255,0.01), rgba(255,255,255,0.02))",padding:12,borderRadius:12}}>
          <h3>Registered Users ({users.length})</h3>
          <div style={{maxHeight:260,overflow:"auto",marginTop:8}}>
            <table aria-label="Registered users">
              <thead><tr><th>Username</th><th>Email</th><th>Created</th></tr></thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id}>
                    <td>{u.username}</td>
                    <td>{u.email}</td>
                    <td>{new Date(u.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h4 style={{marginTop:14}}>Workshops ({workshops.length})</h4>
          <div style={{maxHeight:180,overflow:"auto",marginTop:8}}>
            <ul style={{paddingLeft:12}}>
              {workshops.map(w => <li key={w.id}>{new Date(w.date).toLocaleDateString()} — {w.topic} ({w.mode})</li>)}
            </ul>
          </div>
        </div>

        <aside style={{background:"linear-gradient(180deg, rgba(255,255,255,0.01), rgba(255,255,255,0.02))",padding:12,borderRadius:12}}>
          <h3>Active Users ({onlineUsers?.length || 0})</h3>
          {onlineUsers && onlineUsers.length > 0 ? <ul>{onlineUsers.map(u=> <li key={u}>{u}</li>)}</ul> : <p className="muted">No active users currently.</p>}
        </aside>
      </section>

      <section style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18,marginTop:18}}>
        <form onSubmit={addWorkshop} style={{background:"transparent",padding:12, borderRadius:10}}>
          <h3>Add Workshop</h3>
          <label style={{display:"block",marginTop:8}}>Date<input type="date" required value={wForm.date} onChange={e=>setWForm({...wForm,date:e.target.value})} /></label>
          <label style={{display:"block",marginTop:8}}>Mode<select value={wForm.mode} onChange={e=>setWForm({...wForm,mode:e.target.value})}><option>Online</option><option>Offline</option><option>Hybrid</option></select></label>
          <label style={{display:"block",marginTop:8}}>Track<input required value={wForm.track} onChange={e=>setWForm({...wForm,track:e.target.value})} /></label>
          <label style={{display:"block",marginTop:8}}>Topic<input required value={wForm.topic} onChange={e=>setWForm({...wForm,topic:e.target.value})} /></label>
          <label style={{display:"block",marginTop:8}}>Speaker<input required value={wForm.speaker} onChange={e=>setWForm({...wForm,speaker:e.target.value})} /></label>
          <div style={{marginTop:10}}><button className="btn-small" type="submit">Add Workshop</button></div>
        </form>

        <form onSubmit={addNews} style={{background:"transparent",padding:12,borderRadius:10}}>
          <h3>Add News Item</h3>
          <label style={{display:"block",marginTop:8}}>Title<input required value={nForm.title} onChange={e=>setNForm({...nForm,title:e.target.value})} /></label>
          <label style={{display:"block",marginTop:8}}>Date<input type="date" required value={nForm.date} onChange={e=>setNForm({...nForm,date:e.target.value})} /></label>
          <label style={{display:"block",marginTop:8}}>Excerpt<textarea required value={nForm.excerpt} onChange={e=>setNForm({...nForm,excerpt:e.target.value})} /></label>
          <div style={{marginTop:10}}><button className="btn-small" type="submit">Add News</button></div>
        </form>
      </section>
    </main>
  );
}
