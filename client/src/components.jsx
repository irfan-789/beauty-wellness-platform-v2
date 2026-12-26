import { useApi } from "./api.js";
export const Badge = ({ v }) => <span className={"badge b-" + String(v).toLowerCase().replace(/[^a-z]/g, "")}>{v}</span>;
export const Card = ({ title, children, className = "" }) => <section className={"card " + className}>{title && <h3>{title}</h3>}{children}</section>;
export const PageHead = ({ title, sub }) => <header className="pagehead"><h1>{title}</h1>{sub && <p>{sub}</p>}</header>;
export const Loading = () => <div className="state" role="status"><span className="spin" /> Loading…</div>;
export const ErrorBox = ({ msg }) => <div className="state err" role="alert">⚠ {msg}</div>;
export const Empty = ({ msg }) => <div className="state">{msg}</div>;
export const DemoTag = ({ text }) => <div className="demo">{text}</div>;
export function Gate({ url, children }) {
  const { data, error, loading } = useApi(url);
  if (loading) return <Loading />;
  if (error) return <ErrorBox msg={error} />;
  return children(data);
}
