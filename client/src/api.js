import { useEffect, useState } from "react";
export function useApi(url) {
  const [s, set] = useState({ data: null, error: null, loading: true });
  useEffect(() => {
    let live = true; set(p => ({ ...p, loading: true, error: null }));
    fetch(url).then(r => { if (!r.ok) throw new Error("Request failed (" + r.status + ")"); return r.json(); })
      .then(d => live && set({ data: d, error: null, loading: false }))
      .catch(e => live && set({ data: null, error: e.message + ". Is the API running on port 5000?", loading: false }));
    return () => { live = false; };
  }, [url]);
  return s;
}
