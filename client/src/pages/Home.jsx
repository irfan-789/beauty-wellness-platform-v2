import { Link } from "react-router-dom";
import { Card, Gate } from "../components.jsx";
export default function Home() {
  return <Gate url="/api/content">{({ project: p }) => <>
    <section className="hero"><span className="pill">Data Science Project · Weeks 1–2</span><h1>{p.title}</h1>
      <p>{p.solution}</p><div className="cta"><Link className="btn" to="/sources">Explore data sources</Link><Link className="btn ghost" to="/eda">Open dashboard</Link></div></section>
    <div className="grid2"><Card title="Business problem"><p>{p.problem}</p></Card><Card title="Proposed solution"><p>{p.solution}</p></Card></div>
    <div className="grid2"><Card title="Key objectives"><ul>{p.objectives.map(o => <li key={o}>{o}</li>)}</ul></Card>
      <Card title="Industry overview"><ul>{p.industry.map(o => <li key={o}>{o}</li>)}</ul></Card></div></>}</Gate>;
}
