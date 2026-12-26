import { useState } from "react";
import { useApi } from "../api.js";
import { Badge, Card, Empty, ErrorBox, Loading, PageHead } from "../components.jsx";
export default function Sources() {
  const [q, setQ] = useState(""), [cat, setCat] = useState("");
  const all = useApi("/api/sources");
  const { data, error, loading } = useApi(`/api/sources?q=${encodeURIComponent(q)}&category=${encodeURIComponent(cat)}`);
  const cats = [...new Set((all.data || []).map(s => s.category))];
  return <>
    <PageHead title="Data Sources" sub="Public datasets and APIs identified for this project. Reliability ratings are planning-stage judgements." />
    <div className="filters"><input aria-label="Search sources" placeholder="Search sources…" value={q} onChange={e => setQ(e.target.value)} />
      <select aria-label="Filter category" value={cat} onChange={e => setCat(e.target.value)}><option value="">All categories</option>{cats.map(c => <option key={c}>{c}</option>)}</select></div>
    {loading && <Loading />}{error && <ErrorBox msg={error} />}
    {data && !data.length && <Empty msg="No sources match your search." />}
    {data && data.length > 0 && <>
      <div className="cards">{data.map(s => <Card key={s.id} className="src"><div className="row"><h3>{s.name}</h3><Badge v={s.reliability} /></div>
        <p className="muted">{s.category} · {s.format}</p><p><b>Access:</b> {s.access} · <b>Update:</b> {s.frequency}</p>
        <p><b>Pros:</b> {s.pros}</p><p><b>Cons:</b> {s.cons}</p><a href={s.url} target="_blank" rel="noopener noreferrer">Open source ↗</a></Card>)}</div>
      <Card title="Source comparison"><div className="scroll"><table><thead><tr><th>Source</th><th>Category</th><th>Format</th><th>Access</th><th>Frequency</th><th>Reliability</th></tr></thead>
        <tbody>{data.map(s => <tr key={s.id}><td>{s.name}</td><td>{s.category}</td><td>{s.format}</td><td>{s.access}</td><td>{s.frequency}</td><td><Badge v={s.reliability} /></td></tr>)}</tbody></table></div></Card></>}
  </>;
}
