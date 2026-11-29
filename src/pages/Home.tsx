import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Puzzle, Search, ShieldCheck, ArrowUpRight, RefreshCw } from "lucide-react";
import { getProviders, type Provider } from "../services/providers";

export default function Home() {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    let active = true;
    getProviders().then(data => { if (active) setProviders(data); })
      .catch(e => { if (active) setError(e instanceof Error ? e.message : String(e)); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  const enabled = useMemo(() => providers.filter(p => !p.disabled), [providers]);
  const disabled = providers.length - enabled.length;
  return <section className="page-section">
    <section className="hero" style={{ backgroundImage: "linear-gradient(90deg,#09090b 0%,rgba(9,9,11,.82) 58%,rgba(9,9,11,.45)),linear-gradient(0deg,#09090b,transparent 80%)" }}>
      <div className="hero-copy"><span className="eyebrow"><i/> PROVIDER-POWERED STREAMING</span><h1>Semua sumber film,<br/>dalam satu tempat.</h1><p>MovieKu menggunakan provider sebagai sumber katalog, detail, pencarian, dan stream. Tidak membutuhkan TMDB API key.</p><div className="hero-actions"><button className="primary-btn" onClick={() => navigate("/providers")}><Puzzle size={17}/> Jelajahi Providers</button><button className="ghost-btn" onClick={() => navigate("/search")}><Search size={17}/> Cari provider</button></div></div>
    </section>
    <div className="section-head"><div><h2>Provider tersedia</h2><p className="muted">Sumber konten yang disertakan dalam paket provider.</p></div><button className="ghost-btn" onClick={() => location.reload()}><RefreshCw size={15}/> Refresh</button></div>
    {loading && <div className="loading-line">Memuat provider...</div>}
    {error && <div className="notice error">{error}</div>}
    {!loading && !error && <><div className="stats-grid"><div className="settings-group"><b>{enabled.length}</b><span>Provider aktif dalam manifest</span></div><div className="settings-group"><b>{disabled}</b><span>Provider dinonaktifkan upstream</span></div><div className="settings-group"><b>{providers.length}</b><span>Total entri provider</span></div></div><div className="provider-grid">{enabled.slice(0,8).map(p=><button className="provider-card provider-card-button" key={p.value} onClick={()=>navigate(`/providers/${p.value}`)}><div className="provider-icon"><Puzzle/></div><div><h3>{p.display_name}</h3><p>{p.type} · v{p.version}</p></div><ArrowUpRight size={17}/></button>)}</div><div className="notice"><ShieldCheck size={17}/> Data film dan tautan pemutaran berasal dari provider. Keberhasilan akses bergantung pada kompatibilitas browser, CORS, proteksi situs sumber, dan ketersediaan provider.</div></>}
  </section>;
}
