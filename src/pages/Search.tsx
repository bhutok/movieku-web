import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Search as SearchIcon, Puzzle, Clock3, X } from "lucide-react";
import { getProviders, type Provider } from "../services/providers";
import { storage } from "../lib/storage";

function ProviderSkeletons() {
  return <div className="provider-grid" aria-label="Memuat provider">{Array.from({ length: 6 }, (_, i) => <div className="provider-card provider-skeleton" key={i}><span className="skeleton-block skeleton-icon" /><span className="skeleton-copy"><i /><i /></span></div>)}</div>;
}

export default function Search() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get("q") || "");
  const [providers, setProviders] = useState<Provider[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [history, setHistory] = useState<string[]>(() => storage.getHistory());
  const nav = useNavigate();

  useEffect(() => {
    getProviders().then(setProviders).catch(e => setError(e.message)).finally(() => setLoading(false));
  }, []);
  useEffect(() => setQuery(params.get("q") || ""), [params]);

  const results = useMemo(() => providers.filter(p => !p.disabled && p.display_name.toLowerCase().includes((params.get("q") || "").toLowerCase())), [providers, params]);
  const submitSearch = (value: string) => {
    const term = value.trim();
    setParams(term ? { q: term } : {});
    if (term) {
      const next = [term, ...history.filter(item => item.toLowerCase() !== term.toLowerCase())].slice(0, 10);
      setHistory(next);
      storage.setHistory(next);
    }
  };
  const clearHistory = () => { setHistory([]); storage.setHistory([]); };

  return <section className="page-section"><div className="page-heading"><div><span className="eyebrow">DISCOVER SOURCES</span><h1>Cari Provider</h1><p>Pencarian ini mencari sumber/provider yang tersedia, bukan indeks film TMDB.</p></div></div>
    <form className="search-large" onSubmit={e => { e.preventDefault(); submitSearch(query); }}><SearchIcon /><input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder="Nama provider..." /><button type="submit">Cari</button></form>
    {history.length > 0 && <div className="history"><h3><Clock3 size={14} /> Pencarian terakhir <button className="history-clear" onClick={clearHistory} type="button">Hapus riwayat</button></h3>{history.map(term => <button key={term} type="button" onClick={() => { setQuery(term); submitSearch(term); }}>{term}<span><X size={12} /></span></button>)}</div>}
    {error && <div className="notice error">{error}</div>}
    {params.get("q") && <div className="section-head results-head"><h2>Hasil untuk “{params.get("q")}"</h2><span>{results.length} providers</span></div>}
    {loading ? <ProviderSkeletons /> : <div className="provider-grid">{results.map(p => <button className="provider-card provider-card-button" key={p.value} onClick={() => nav(`/providers/${p.value}`)}><div className="provider-icon"><Puzzle /></div><div><h3>{p.display_name}</h3><p>{p.type} · v{p.version}</p></div></button>)}</div>}
    {!loading && params.get("q") && !results.length && !error && <div className="empty-state">Tidak ada provider aktif dengan nama tersebut.</div>}
  </section>;
}
