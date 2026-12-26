import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis } from "recharts";
import { useApi } from "../api.js";
import { Card, DemoTag, ErrorBox, Loading, PageHead } from "../components.jsx";
const C = ["#0b2a4a", "#14a3a0", "#f2a7b8", "#9ad1d4", "#c7b8ea"];
const Chart = ({ children }) => <div className="chart"><ResponsiveContainer width="100%" height="100%">{children}</ResponsiveContainer></div>;
export default function EDA() {
  const [cat, setCat] = useState("");
  const { data: d, error, loading } = useApi("/api/eda?category=" + encodeURIComponent(cat));
  if (error) return <ErrorBox msg={error} />;
  if (!d) return <Loading />;
  const k = d.kpis, tiles = [["Total records", k.records], ["Datasets", k.datasets], ["Missing values", k.missingTotal], ["Duplicate records", k.duplicates], ["Avg price", "$" + k.avgPrice], ["Avg rating", k.avgRating]];
  const { names, matrix } = d.correlation;
  return <>
    <PageHead title="Exploratory Data Analysis Dashboard" />
    <DemoTag text={d.label + " Replace with collected data before drawing conclusions."} />
    <div className="filters"><select aria-label="Filter by category" value={cat} onChange={e => setCat(e.target.value)}><option value="">All categories</option>{d.categories.map(c => <option key={c}>{c}</option>)}</select>{loading && <Loading />}</div>
    <div className="kpis">{tiles.map(([l, v]) => <div className="kpi" key={l}><small>{l}</small><strong>{v}</strong></div>)}</div>
    <div className="grid2">
      <Card title="Category-wise average price"><Chart><BarChart data={d.byCategory}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="avgPrice" fill={C[0]} radius={[6, 6, 0, 0]} /></BarChart></Chart></Card>
      <Card title="Monthly units sold (trend)"><Chart><LineChart data={d.trend}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" tick={{ fontSize: 11 }} /><YAxis /><Tooltip /><Line dataKey="units" stroke={C[1]} strokeWidth={3} dot /></LineChart></Chart></Card>
      <Card title="Records by sales channel"><Chart><PieChart><Pie data={d.channel} dataKey="value" nameKey="name" outerRadius={95} label>{d.channel.map((_, i) => <Cell key={i} fill={C[i % 5]} />)}</Pie><Tooltip /><Legend /></PieChart></Chart></Card>
      <Card title="Rating distribution (histogram)"><Chart><BarChart data={d.histogram}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="bin" tick={{ fontSize: 11 }} /><YAxis /><Tooltip /><Bar dataKey="count" fill={C[2]} radius={[6, 6, 0, 0]} /></BarChart></Chart></Card>
      <Card title="Price vs rating (scatter)"><Chart><ScatterChart><CartesianGrid strokeDasharray="3 3" /><XAxis type="number" dataKey="price" name="Price" /><YAxis type="number" dataKey="rating" name="Rating" domain={[2.5, 5]} /><Tooltip cursor={{ strokeDasharray: "3 3" }} /><Scatter data={d.scatter} fill={C[1]} /></ScatterChart></Chart></Card>
      <Card title="Missing values by column"><div className="scroll"><table><tbody>{Object.entries(d.missing).map(([c, n]) => <tr key={c}><td>{c}</td><td>{n}</td></tr>)}</tbody></table></div></Card>
    </div>
    <Card title="Correlation heatmap (Pearson, all records)"><div className="scroll"><table className="heat"><thead><tr><th />{names.map(n => <th key={n}>{n}</th>)}</tr></thead>
      <tbody>{matrix.map((r, i) => <tr key={i}><th>{names[i]}</th>{r.map((v, j) => <td key={j} style={{ background: `rgba(20,163,160,${Math.abs(v)})`, color: Math.abs(v) > 0.5 ? "#fff" : "#0b2a4a" }}>{v}</td>)}</tr>)}</tbody></table></div></Card>
  </>;
}
