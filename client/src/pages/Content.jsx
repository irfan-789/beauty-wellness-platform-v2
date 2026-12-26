import { useApi } from "../api.js";
import { Badge, Card, Empty, Gate, PageHead, Loading, ErrorBox } from "../components.jsx";

export const Collection = () => <Gate url="/api/content">{({ collection: c }) => <>
  <PageHead title="Data Collection Strategy" sub="How data moves from public sources to analysis." />
  <Card title="Sourcing pipeline"><ol className="flow">{c.steps.map((s, i) => <li key={s}><b>{i + 1}</b>{s}</li>)}</ol></Card>
  <Card title="Collection methods"><div className="scroll"><table><thead><tr><th>Method</th><th>Format</th><th>Used for</th></tr></thead>
    <tbody>{c.methods.map(m => <tr key={m.m}><td>{m.m}</td><td>{m.f}</td><td>{m.use}</td></tr>)}</tbody></table></div></Card>
  <Card title="Privacy and ethical considerations"><ul>{c.ethics.map(e => <li key={e}>{e}</li>)}</ul></Card></>}</Gate>;

const dims = ["accuracy", "completeness", "consistency", "validity", "reliability", "relevance"];
export const Quality = () => <Gate url="/api/content">{({ quality, qualityNote }) => <>
  <PageHead title="Data Quality Assessment" sub={qualityNote} />
  <Card title="Quality comparison"><div className="scroll"><table><thead><tr><th>Source</th>{dims.map(d => <th key={d}>{d}</th>)}</tr></thead>
    <tbody>{quality.map(r => <tr key={r.source}><td>{r.source}</td>{dims.map(d => <td key={d}><Badge v={r[d]} /></td>)}</tr>)}</tbody></table></div></Card></>}</Gate>;

export const Hypotheses = () => <Gate url="/api/content">{({ hypotheses, hypothesesStatus }) => <>
  <PageHead title="Hypothesis Analysis" sub="Planned tests only. No results have been computed." />
  {hypothesesStatus === "PLACEHOLDER" && <div className="demo warn">These are placeholders. Replace them with your Week 1 hypotheses in <code>server/data/content.json</code> (hypotheses array), then set <code>hypothesesStatus</code> to "FINAL".</div>}
  <div className="cards">{hypotheses.map(h => <Card key={h.id}><div className="row"><h3>{h.id}</h3><Badge v={h.status} /></div><p>{h.text}</p>
    <p><b>Variables:</b> {h.variables.join(", ")}</p><p><b>Proposed test:</b> {h.test}</p><p><b>Business decision:</b> {h.decision}</p></Card>)}</div></>}</Gate>;

export const Cleaning = () => <Gate url="/api/content">{({ cleaning }) => <>
  <PageHead title="Data Cleaning & Preprocessing" sub="Workflow from raw data to analysis-ready data." />
  <Card><ol className="flow">{cleaning.map((c, i) => <li key={c.step}><b>{i + 1}</b><span><strong>{c.step}</strong><br /><small>{c.detail}</small></span></li>)}</ol></Card></>}</Gate>;

export function Insights() {
  const rep = useApi("/api/reports");
  return <Gate url="/api/content">{({ insights: i }) => <>
    <PageHead title="Insights & Reports" />
    <div className="grid2"><Card title="Expected outcomes"><ul>{i.expected.map(x => <li key={x}>{x}</li>)}</ul></Card><Card title="Recommendations"><ul>{i.recommendations.map(x => <li key={x}>{x}</li>)}</ul></Card></div>
    <Card title="Downloadable reports">{rep.loading ? <Loading /> : rep.error ? <ErrorBox msg={rep.error} /> : rep.data.length === 0 ?
      <Empty msg="No report files yet. Drop your Week 1/Week 2 DOC or PDF into server/reports/ and it will appear here." /> :
      <ul>{rep.data.map(f => <li key={f.name}><a href={f.url} download>{f.name}</a></li>)}</ul>}</Card></>}</Gate>;
}
