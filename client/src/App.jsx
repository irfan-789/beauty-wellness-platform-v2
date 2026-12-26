import { useState } from "react";
import { NavLink, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Sources from "./pages/Sources.jsx";
import { Collection, Quality, Hypotheses, Cleaning, Insights } from "./pages/Content.jsx";
import EDA from "./pages/EDA.jsx";

const nav = [["/", "Home", "🏠"], ["/sources", "Data Sources", "🗂"], ["/collection", "Collection Strategy", "🔄"], ["/quality", "Data Quality", "✅"],
  ["/eda", "EDA Dashboard", "📊"], ["/hypotheses", "Hypotheses", "🧪"], ["/cleaning", "Cleaning", "🧹"], ["/insights", "Insights & Reports", "💡"]];

export default function App() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  return (
    <div className="shell">
      <aside className={"side" + (open ? " open" : "")}>
        <div className="brand">◈ <span>BW Intelligence</span></div>
        <nav aria-label="Main">{nav.map(([to, label, icon]) =>
          <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)}><i aria-hidden>{icon}</i>{label}</NavLink>)}</nav>
        <div className="sidefoot">Beauty & Wellness · Data Science Project</div>
      </aside>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}
      <div className="main">
        <div className="topbar"><button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button><strong>Beauty & Wellness Data Intelligence Platform</strong></div>
        <main key={loc.pathname} className="page">
          <Routes>
            <Route path="/" element={<Home />} /><Route path="/sources" element={<Sources />} /><Route path="/collection" element={<Collection />} />
            <Route path="/quality" element={<Quality />} /><Route path="/eda" element={<EDA />} /><Route path="/hypotheses" element={<Hypotheses />} />
            <Route path="/cleaning" element={<Cleaning />} /><Route path="/insights" element={<Insights />} />
            <Route path="*" element={<div className="state">Page not found.</div>} />
          </Routes>
        </main>
        <footer className="footer">© 2026 Beauty & Wellness Data Intelligence Platform · Academic data science project · Cosmetic insights only, not medical advice.</footer>
      </div>
    </div>
  );
}
