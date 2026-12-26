const express = require("express"), cors = require("cors"), fs = require("fs"), path = require("path");
const app = express(); app.use(cors());
const content = JSON.parse(fs.readFileSync(path.join(__dirname, "data/content.json"), "utf8"));
const CSV = path.join(__dirname, "data/demo_dataset.csv");

function loadRows() {
  const [h, ...lines] = fs.readFileSync(CSV, "utf8").trim().split("\n");
  const cols = h.split(",");
  return { cols, rows: lines.map(l => Object.fromEntries(l.split(",").map((v, i) => [cols[i], v]))) };
}
const num = v => (v === "" || v === undefined ? null : Number(v));
const mean = a => a.reduce((x, y) => x + y, 0) / (a.length || 1);
function corr(x, y) {
  const p = x.map((v, i) => [v, y[i]]).filter(([a, b]) => a !== null && b !== null);
  const mx = mean(p.map(q => q[0])), my = mean(p.map(q => q[1]));
  let n = 0, dx = 0, dy = 0;
  p.forEach(([a, b]) => { n += (a - mx) * (b - my); dx += (a - mx) ** 2; dy += (b - my) ** 2; });
  return +(n / Math.sqrt(dx * dy)).toFixed(2);
}

app.get("/api/health", (_, res) => res.json({ ok: true }));
app.get("/api/content", (_, res) => res.json(content));
app.get("/api/sources", (req, res) => {
  const { q = "", category = "" } = req.query, t = q.toLowerCase();
  res.json(content.sources.filter(s => (!category || s.category === category) && (!t || (s.name + s.category + s.format).toLowerCase().includes(t))));
});
app.get("/api/eda", (req, res) => {
  try {
    const { cols, rows } = loadRows(), category = req.query.category || "";
    const seen = new Set(); let dups = 0;
    rows.forEach(r => { const k = JSON.stringify(r); seen.has(k) ? dups++ : seen.add(k); });
    const missing = {}; cols.forEach(c => (missing[c] = rows.filter(r => r[c] === "").length));
    const f = category ? rows.filter(r => r.category === category) : rows;
    const price = f.map(r => num(r.price)), rating = f.map(r => num(r.rating)), reviews = f.map(r => num(r.review_count)), units = f.map(r => num(r.units_sold));
    const valid = a => a.filter(v => v !== null);
    const group = (key, fn) => Object.entries(f.reduce((o, r) => ((o[r[key]] = o[r[key]] || []).push(r), o), {})).map(([k, v]) => fn(k, v));
    const byCategory = group("category", (k, v) => ({ name: k, count: v.length, avgPrice: +mean(v.map(r => num(r.price))).toFixed(2), avgRating: +mean(valid(v.map(r => num(r.rating)))).toFixed(2) }));
    const trend = group("month", (k, v) => ({ month: k, units: v.reduce((s, r) => s + (num(r.units_sold) || 0), 0) })).sort((a, b) => a.month.localeCompare(b.month));
    const channel = group("channel", (k, v) => ({ name: k, value: v.length }));
    const bins = Array.from({ length: 6 }, (_, i) => ({ bin: `${(i + 1) * 0.5 + 2}-${(i + 1) * 0.5 + 2.5}`, count: 0 }));
    valid(rating).forEach(r => { const i = Math.min(5, Math.max(0, Math.floor((r - 2.5) / 0.5))); bins[i].count++; });
    const names = ["price", "rating", "review_count", "units_sold"], series = [price, rating, reviews, units];
    res.json({
      demo: true, label: "Demonstration data (synthetic, seeded). Not real market data.",
      kpis: { records: rows.length, datasets: 1, columns: cols.length, missingTotal: Object.values(missing).reduce((a, b) => a + b, 0), duplicates: dups, avgPrice: +mean(valid(price)).toFixed(2), avgRating: +mean(valid(rating)).toFixed(2) },
      missing, byCategory, trend, channel, histogram: bins, categories: [...new Set(rows.map(r => r.category))],
      scatter: f.filter(r => r.rating !== "").slice(0, 200).map(r => ({ price: num(r.price), rating: num(r.rating) })),
      correlation: { names, matrix: series.map(a => series.map(b => corr(a, b))) }
    });
  } catch (e) { res.status(500).json({ error: "Failed to compute EDA: " + e.message }); }
});
app.get("/api/reports", (_, res) => {
  const dir = path.join(__dirname, "reports");
  res.json(fs.readdirSync(dir).filter(f => !f.startsWith(".")).map(f => ({ name: f, url: "/api/reports/" + encodeURIComponent(f) })));
});
app.use("/api/reports", express.static(path.join(__dirname, "reports")));
const client = path.join(__dirname, "../client/dist");
if (fs.existsSync(client)) app.use(express.static(client));
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("API on http://localhost:" + PORT));
