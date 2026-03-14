"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

/* ─────────────────────────────────────────
   FONTS
───────────────────────────────────────── */
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&display=swap');`;

/* ─────────────────────────────────────────
   CSS
───────────────────────────────────────── */
const CSS = `
  *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
  :root {
    --bg:#080808; --surface:#0f0f0f; --surface2:#161616; --surface3:#1c1c1c;
    --border:#1e1e1e; --border-bright:#2e2e2e;
    --accent:#c8ff00; --accent-dim:rgba(200,255,0,0.07); --accent-mid:rgba(200,255,0,0.14);
    --text:#f0f0f0; --text-muted:#555; --text-sub:#888;
    --mono:'DM Mono',monospace; --sans:'Syne',sans-serif; --r:2px;
  }
  body { background:var(--bg); color:var(--text); font-family:var(--sans); min-height:100vh; -webkit-font-smoothing:antialiased; }
  .page { max-width:940px; margin:0 auto; padding:48px 24px 120px; }

  /* NAV */
  .nav-bar { display:flex; align-items:center; gap:8px; margin-bottom:40px; font-family:var(--mono); font-size:10px; color:var(--text-muted); letter-spacing:.08em; flex-wrap:wrap; }
  .nav-bar span { color:var(--text-sub); }
  .nav-bar .sep { color:var(--border-bright); }
  .nav-back { display:inline-flex; align-items:center; gap:6px; font-family:var(--mono); font-size:10px; color:var(--text-muted); border:1px solid var(--border); border-radius:var(--r); padding:5px 12px; transition:all .15s; cursor:pointer; background:transparent; }
  .nav-back:hover { border-color:var(--text-muted); color:var(--text); }

  /* HEADER */
  .header { margin-bottom:48px; padding-bottom:28px; border-bottom:1px solid var(--border); }
  .header-label { font-family:var(--mono); font-size:10px; letter-spacing:.18em; color:var(--accent); text-transform:uppercase; margin-bottom:14px; display:flex; align-items:center; gap:10px; }
  .header-label::before { content:''; display:inline-block; width:20px; height:1px; background:var(--accent); }
  .header h1 { font-size:clamp(24px,3.5vw,34px); font-weight:800; letter-spacing:-.03em; line-height:1.1; margin-bottom:10px; }
  .header p { font-size:13px; color:var(--text-sub); font-family:var(--mono); font-weight:300; }
  .campaign-pill { display:inline-flex; align-items:center; gap:8px; margin-top:14px; padding:5px 14px; border:1px solid var(--border-bright); border-radius:999px; font-family:var(--mono); font-size:10px; color:var(--text-sub); }
  .campaign-pill .dot { width:6px; height:6px; border-radius:50%; background:var(--accent); }

  /* SECTION */
  .section { background:var(--surface); border:1px solid var(--border); border-radius:var(--r); padding:28px; margin-bottom:16px; animation:fadeUp .3s ease both; }
  @keyframes fadeUp { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
  .section-title { font-size:10px; font-family:var(--mono); letter-spacing:.12em; color:var(--accent); text-transform:uppercase; margin-bottom:20px; display:flex; align-items:center; gap:10px; }
  .section-title::after { content:''; flex:1; height:1px; background:var(--border); }

  /* INPUTS */
  .field-group { display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:14px; }
  .field-group.single { grid-template-columns:1fr; }
  @media(max-width:600px){ .field-group { grid-template-columns:1fr; } }
  .field { display:flex; flex-direction:column; gap:6px; }
  .field label { font-size:10px; font-family:var(--mono); color:var(--text-sub); letter-spacing:.1em; text-transform:uppercase; }
  .field input, .field select {
    background:var(--surface2); border:1px solid var(--border-bright); border-radius:var(--r);
    color:var(--text); font-family:var(--mono); font-size:13px; padding:10px 14px;
    outline:none; transition:border-color .15s,background .15s; appearance:none;
  }
  .field input::placeholder { color:var(--text-muted); }
  .field input:focus, .field select:focus { border-color:var(--accent); background:rgba(200,255,0,.03); }
  .field select { cursor:pointer; background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23555' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E"); background-repeat:no-repeat; background-position:right 14px center; padding-right:36px; }
  .field select option { background:#111; }

  /* PILLS */
  .pill-grid { display:flex; flex-wrap:wrap; gap:8px; }
  .pill { border:1px solid var(--border-bright); border-radius:999px; padding:7px 16px; font-size:11px; font-family:var(--mono); color:var(--text-sub); cursor:pointer; transition:all .15s; user-select:none; }
  .pill:hover { border-color:var(--text-muted); color:var(--text); }
  .pill.selected { border-color:var(--accent); color:var(--accent); background:var(--accent-dim); }

  /* OBJECTIVE CARDS */
  .obj-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(140px,1fr)); gap:10px; }
  .obj-card { border:1px solid var(--border-bright); border-radius:var(--r); padding:14px 16px; cursor:pointer; transition:all .15s; position:relative; }
  .obj-card:hover { border-color:var(--text-muted); background:var(--surface2); }
  .obj-card.selected { border-color:var(--accent); background:var(--accent-dim); }
  .obj-icon { font-size:18px; margin-bottom:6px; }
  .obj-label { font-size:11px; font-family:var(--mono); color:var(--text-sub); }
  .obj-card.selected .obj-label { color:var(--accent); }
  .obj-check { position:absolute; top:8px; right:8px; width:14px; height:14px; background:var(--accent); border-radius:50%; display:none; }
  .obj-card.selected .obj-check { display:block; }

  /* BUDGET CARDS */
  .budget-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:10px; }
  @media(max-width:480px){ .budget-grid { grid-template-columns:1fr; } }
  .budget-card { border:1px solid var(--border-bright); border-radius:var(--r); padding:16px; cursor:pointer; transition:all .15s; }
  .budget-card:hover { border-color:var(--text-muted); background:var(--surface2); }
  .budget-card.selected { border-color:var(--accent); background:var(--accent-dim); }
  .budget-tier { font-size:12px; font-family:var(--mono); color:var(--text-muted); margin-bottom:4px; }
  .budget-range { font-size:13px; font-family:var(--mono); color:var(--text-sub); font-weight:500; }
  .budget-card.selected .budget-range { color:var(--accent); }

  /* PREDICT BUTTON */
  .gen-section { margin:28px 0 0; display:flex; align-items:center; justify-content:center; flex-direction:column; gap:10px; }
  .gen-btn { background:var(--accent); color:#000; border:none; border-radius:var(--r); padding:14px 40px; font-family:var(--sans); font-size:13px; font-weight:700; letter-spacing:.05em; text-transform:uppercase; cursor:pointer; transition:all .2s; display:flex; align-items:center; gap:10px; }
  .gen-btn:hover { background:#d4ff1a; transform:translateY(-1px); }
  .gen-btn:active { transform:translateY(0); }
  .gen-btn:disabled { opacity:.5; cursor:not-allowed; transform:none; }
  .gen-btn .spinner { width:14px; height:14px; border:2px solid rgba(0,0,0,.3); border-top-color:#000; border-radius:50%; animation:spin .6s linear infinite; }
  @keyframes spin { to{transform:rotate(360deg)} }
  .gen-note { font-family:var(--mono); font-size:10px; color:var(--text-muted); }

  /* OUTPUT */
  .output-wrap { margin-top:36px; animation:fadeUp .4s ease both; }
  .output-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:24px; padding-bottom:20px; border-bottom:1px solid var(--border); flex-wrap:wrap; gap:12px; }
  .output-header h2 { font-size:18px; font-weight:700; letter-spacing:-.02em; }
  .badge { background:var(--accent); color:#000; font-family:var(--mono); font-size:9px; font-weight:500; letter-spacing:.1em; padding:3px 8px; border-radius:2px; text-transform:uppercase; }

  /* INSIGHT GRID */
  .insight-grid { display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:14px; }
  @media(max-width:640px){ .insight-grid { grid-template-columns:1fr; } }
  .i-card { background:var(--surface2); border:1px solid var(--border); border-radius:var(--r); overflow:hidden; }
  .i-card.full { grid-column:1/-1; }
  .i-card-head { padding:12px 16px; border-bottom:1px solid var(--border); display:flex; align-items:center; justify-content:space-between; }
  .i-card-type { font-family:var(--mono); font-size:9px; letter-spacing:.12em; text-transform:uppercase; color:var(--accent); }
  .i-card-body { padding:16px; }

  /* PLATFORM RANKING CARDS */
  .rank-list { display:flex; flex-direction:column; gap:12px; }
  .rank-card { display:flex; align-items:flex-start; gap:14px; padding:16px; background:var(--surface); border:1px solid var(--border); border-radius:var(--r); transition:border-color .15s; }
  .rank-card:hover { border-color:var(--border-bright); }
  .rank-card.top { border-color:rgba(200,255,0,.25); background:var(--accent-dim); }
  .rank-num { font-family:var(--sans); font-size:22px; font-weight:800; color:var(--border-bright); min-width:28px; line-height:1; padding-top:2px; }
  .rank-card.top .rank-num { color:var(--accent); }
  .rank-icon { width:38px; height:38px; border-radius:50%; background:var(--surface2); border:1px solid var(--border-bright); display:flex; align-items:center; justify-content:center; font-family:var(--mono); font-size:12px; color:var(--text-sub); flex-shrink:0; }
  .rank-card.top .rank-icon { background:var(--accent-mid); border-color:rgba(200,255,0,.3); color:var(--accent); }
  .rank-info { flex:1; }
  .rank-name { font-size:14px; font-weight:700; letter-spacing:-.01em; margin-bottom:4px; }
  .rank-tagline { font-family:var(--mono); font-size:10px; color:var(--accent); margin-bottom:8px; letter-spacing:.06em; }
  .rank-reason { font-family:var(--mono); font-size:11px; color:var(--text-muted); line-height:1.65; }
  .rank-score-wrap { display:flex; flex-direction:column; align-items:flex-end; gap:4px; flex-shrink:0; }
  .rank-score { font-family:var(--sans); font-size:20px; font-weight:800; color:var(--accent); line-height:1; }
  .rank-score-label { font-family:var(--mono); font-size:9px; color:var(--text-muted); }
  .rank-score-bar { width:48px; height:3px; background:var(--border-bright); border-radius:999px; overflow:hidden; margin-top:4px; }
  .rank-score-fill { height:100%; background:var(--accent); border-radius:999px; transition:width 1s ease; }

  /* STRATEGY CHIPS */
  .strategy-chip { display:inline-flex; align-items:center; gap:6px; font-family:var(--mono); font-size:10px; padding:4px 10px; border:1px solid var(--border-bright); border-radius:999px; color:var(--text-sub); margin-top:8px; }
  .strategy-chip span { color:var(--accent); }

  /* AUDIENCE PRESENCE — PIE */
  .presence-wrap { display:flex; align-items:center; gap:24px; flex-wrap:wrap; }
  .presence-legend { display:flex; flex-direction:column; gap:10px; flex:1; }
  .presence-row { display:flex; align-items:center; gap:10px; }
  .presence-dot { width:8px; height:8px; border-radius:50%; flex-shrink:0; }
  .presence-name { font-family:var(--mono); font-size:11px; color:var(--text-sub); flex:1; }
  .presence-pct { font-family:var(--mono); font-size:11px; color:var(--accent); }
  .presence-track { flex:1; max-width:80px; height:3px; background:var(--border-bright); border-radius:999px; overflow:hidden; }
  .presence-fill { height:100%; border-radius:999px; transition:width 1s ease; }

  /* ACTION ROW */
  .action-row { display:flex; gap:10px; margin-top:24px; flex-wrap:wrap; }
  .btn { padding:11px 22px; border-radius:var(--r); font-family:var(--sans); font-size:12px; font-weight:600; letter-spacing:.04em; text-transform:uppercase; cursor:pointer; transition:all .15s; border:1px solid; display:flex; align-items:center; gap:7px; }
  .btn-primary { background:var(--accent); color:#000; border-color:var(--accent); }
  .btn-primary:hover { background:#d4ff1a; }
  .btn-ghost { background:transparent; color:var(--text-sub); border-color:var(--border-bright); }
  .btn-ghost:hover { border-color:var(--text-muted); color:var(--text); }
  .btn-outline { background:transparent; color:var(--accent); border-color:var(--accent); }
  .btn-outline:hover { background:var(--accent-dim); }
`;

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const INDUSTRIES  = ["E-commerce","Technology","Education","Finance","Healthcare","Food & Beverage","Fitness","SaaS","Fashion","Real Estate"];
const AGE_GROUPS  = ["13–18","18–24","25–34","35–44","45+"];
const AUD_TYPES   = ["Students","Professionals","Business Owners","Parents","Gamers","Online Shoppers","Creators","Entrepreneurs"];
const OBJECTIVES  = [
  { id:"awareness", icon:"◎", label:"Brand Awareness" },
  { id:"traffic",   icon:"◆", label:"Website Traffic" },
  { id:"leads",     icon:"◈", label:"Lead Generation" },
  { id:"sales",     icon:"◉", label:"Product Sales" },
  { id:"app",       icon:"◐", label:"App Downloads" },
];
const BUDGETS = [
  { id:"low",    tier:"Low Budget",    range:"< $1,000" },
  { id:"medium", tier:"Medium Budget", range:"$1,000 – $5,000" },
  { id:"high",   tier:"High Budget",   range:"> $5,000" },
];

/* platform icon map */
const P_ICONS = {
  "instagram":  "◎", "instagram ads": "◎",
  "google":     "G",  "google ads":    "G",
  "facebook":   "f",  "facebook ads":  "f",
  "linkedin":   "in", "linkedin ads":  "in",
  "youtube":    "▶",  "youtube ads":   "▶",
  "twitter":    "✕",  "twitter/x ads": "✕", "twitter/x":  "✕",
  "tiktok":     "♪",  "tiktok ads":    "♪",
};
const pIcon = (name = "") => P_ICONS[name.toLowerCase()] || name[0]?.toUpperCase() || "◈";

/* presence dot colors */
const DOT_COLORS = ["#c8ff00","#8fcc00","#5a8800","#3a5500","#1e2e00","#888"];

/* ─────────────────────────────────────────
   PIE CHART SVG
───────────────────────────────────────── */
function PieChart({ slices }) {
  const cx = 70, cy = 70, r = 58;
  let cumulative = 0;
  const arcs = slices.map((s, i) => {
    const start = cumulative;
    cumulative += s.pct;
    const startAngle = (start / 100) * 2 * Math.PI - Math.PI / 2;
    const endAngle   = (cumulative / 100) * 2 * Math.PI - Math.PI / 2;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = s.pct > 50 ? 1 : 0;
    return { d: `M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${largeArc},1 ${x2},${y2} Z`, color: DOT_COLORS[i] };
  });
  return (
    <svg width={140} height={140} viewBox="0 0 140 140" style={{ flexShrink:0 }}>
      {arcs.map((a, i) => <path key={i} d={a.d} fill={a.color} opacity={0.9} />)}
      <circle cx={cx} cy={cy} r={28} fill="#0f0f0f" />
      <text x={cx} y={cy-4} textAnchor="middle" fill="#888" fontSize="8" fontFamily="DM Mono">AUDIENCE</text>
      <text x={cx} y={cy+8} textAnchor="middle" fill="#888" fontSize="8" fontFamily="DM Mono">PRESENCE</text>
    </svg>
  );
}

/* ─────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────── */
export default function PlatformRecommendation() {
  const router       = useRouter();
  const searchParams = useSearchParams();
  const campaignName = searchParams.get("campaign") || "";
  const brandName    = searchParams.get("brand")    || "";

  const [form, setForm] = useState({
    productName: brandName,
    industry:    "",
    ageGroup:    "",
    audienceType:"",
    objective:   "",
    budget:      "",
  });

  const [loading, setLoading]     = useState(false);
  const [result,  setResult]      = useState(null);
  const [saved,   setSaved]       = useState(false);
  const [barsReady, setBarsReady] = useState(false);
  const outputRef                 = useRef(null);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  useEffect(() => { if (result) setTimeout(() => setBarsReady(true), 150); }, [result]);

  const canFind = form.productName && form.industry && form.ageGroup && form.objective && form.budget;

  /* ── AI Call ── */
  async function findPlatforms() {
    setLoading(true);
    setResult(null);
    setBarsReady(false);
    try {
      const prompt = `You are a senior digital marketing strategist. Recommend the best advertising platforms for:

Product/Service: ${form.productName}
Campaign: ${campaignName || "New Campaign"}
Industry: ${form.industry}
Primary Age Group: ${form.ageGroup}
Audience Type: ${form.audienceType || "General"}
Campaign Objective: ${form.objective}
Budget Range: ${form.budget}

Use real platform benchmarks. Respond ONLY with valid JSON, no markdown:
{
  "topPick": "Platform name",
  "platforms": [
    {
      "name": "Platform name",
      "score": 92,
      "tagline": "Best for Engagement",
      "reason": "2-sentence explanation of why this platform suits the campaign",
      "strategy": "Specific ad format / strategy tip e.g. Use Reels and Carousel Ads"
    }
  ],
  "audiencePresence": [
    { "platform": "Instagram",   "pct": 40 },
    { "platform": "YouTube",     "pct": 25 },
    { "platform": "Google Ads",  "pct": 18 },
    { "platform": "Facebook",    "pct": 10 },
    { "platform": "LinkedIn",    "pct": 7  }
  ],
  "summary": "2-sentence summary of why this platform mix is ideal for this campaign"
}
Return 4–5 platforms ranked by suitability. audiencePresence must sum to 100.`;

      const res   = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data  = await res.json();
      const text  = data.content?.map(b => b.text || "").join("") || "";
      const clean = text.replace(/```json|```/g, "").trim();
      setResult(JSON.parse(clean));
      setTimeout(() => outputRef.current?.scrollIntoView({ behavior:"smooth", block:"start" }), 120);
    } catch(e) {
      console.error(e);
      setResult({ error: true });
    }
    setLoading(false);
  }

  function saveRecommendation() {
    setSaved(true);
    const payload = {
      recommendation_id: `rec_${Date.now()}`,
      campaign_id: campaignName,
      industry: form.industry,
      target_audience: { age: form.ageGroup, type: form.audienceType },
      recommended_platforms: result?.platforms?.map(p => p.name),
      platform_scores: result?.platforms?.reduce((acc, p) => ({ ...acc, [p.name]: p.score }), {}),
      created_at: new Date().toISOString(),
    };
    console.log("Recommendation saved:", payload);
  }

  const r = result;

  return (
    <>
      <style>{FONTS + CSS}</style>
      <div className="page">

        {/* NAV */}
        <div className="nav-bar">
          <button className="nav-back" onClick={() => window.history.back()}>← Back</button>
          <span className="sep" style={{ marginLeft:8 }}>›</span>
          <span>Dashboard</span>
          <span className="sep">›</span>
          <span>Campaigns</span>
          <span className="sep">›</span>
          {campaignName && <><span>{campaignName}</span><span className="sep">›</span></>}
          <span style={{ color:"var(--text)" }}>Platform Recommendation</span>
        </div>

        {/* HEADER */}
        <div className="header">
          <div className="header-label">Page 5 — Platform Recommendation</div>
          <h1>AI Platform<br />Recommendation Engine</h1>
          <p>Discover the best advertising platforms for your campaign using AI insights.</p>
          {(campaignName || brandName) && (
            <div className="campaign-pill">
              <span className="dot" />
              {campaignName && <span>{campaignName}</span>}
              {campaignName && brandName && <span style={{ color:"var(--border-bright)" }}>·</span>}
              {brandName && <span>{brandName}</span>}
            </div>
          )}
        </div>

        {/* ── STEP 1: Product / Business Info ── */}
        <div className="section">
          <div className="section-title">01 — Product / Business Information</div>
          <div className="field-group">
            <div className="field">
              <label>Product / Service Name</label>
              <input placeholder="e.g. NovaTech Pro" value={form.productName} onChange={e => set("productName", e.target.value)} />
            </div>
            <div className="field">
              <label>Industry Type</label>
              <select value={form.industry} onChange={e => set("industry", e.target.value)}>
                <option value="">Select industry…</option>
                {INDUSTRIES.map(i => <option key={i}>{i}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* ── STEP 2: Age Group ── */}
        <div className="section">
          <div className="section-title">02 — Target Audience Age Group</div>
          <div className="pill-grid">
            {AGE_GROUPS.map(ag => (
              <div key={ag} className={`pill ${form.ageGroup === ag ? "selected" : ""}`} onClick={() => set("ageGroup", ag)}>
                {ag}
              </div>
            ))}
          </div>
        </div>

        {/* ── STEP 3: Audience Type ── */}
        <div className="section">
          <div className="section-title">03 — Target Audience Type</div>
          <div className="pill-grid">
            {AUD_TYPES.map(at => (
              <div key={at} className={`pill ${form.audienceType === at ? "selected" : ""}`} onClick={() => set("audienceType", at)}>
                {at}
              </div>
            ))}
          </div>
        </div>

        {/* ── STEP 4: Objective ── */}
        <div className="section">
          <div className="section-title">04 — Campaign Objective</div>
          <div className="obj-grid">
            {OBJECTIVES.map(o => (
              <div key={o.id} className={`obj-card ${form.objective === o.id ? "selected" : ""}`} onClick={() => set("objective", o.id)}>
                <div className="obj-check" />
                <div className="obj-icon">{o.icon}</div>
                <div className="obj-label">{o.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── STEP 5: Budget Range ── */}
        <div className="section">
          <div className="section-title">05 — Budget Range</div>
          <div className="budget-grid">
            {BUDGETS.map(b => (
              <div key={b.id} className={`budget-card ${form.budget === b.id ? "selected" : ""}`} onClick={() => set("budget", b.id)}>
                <div className="budget-tier">{b.tier}</div>
                <div className="budget-range">{b.range}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── FIND BUTTON ── */}
        <div className="gen-section">
          <button className="gen-btn" disabled={!canFind || loading} onClick={findPlatforms}>
            {loading ? <span className="spinner" /> : "◈"}
            {loading ? "Analyzing Platforms…" : "Find Best Platforms"}
          </button>
          {!canFind && <p className="gen-note">Fill in product, industry, age group, objective and budget to continue.</p>}
        </div>

        {/* ── OUTPUT DASHBOARD ── */}
        {r && !r.error && (
          <div className="output-wrap" ref={outputRef}>

            {/* Header */}
            <div className="output-header">
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <h2>Recommended Platforms</h2>
                <span className="badge">AI Ranked</span>
              </div>
              {r.topPick && (
                <div style={{ fontFamily:"var(--mono)", fontSize:11, color:"var(--text-sub)", display:"flex", alignItems:"center", gap:8 }}>
                  Top Pick <span style={{ color:"var(--accent)", fontWeight:600 }}>{r.topPick}</span>
                </div>
              )}
            </div>

            {/* Summary note */}
            {r.summary && (
              <div style={{ padding:"14px 16px", border:"1px solid var(--border)", borderLeft:"2px solid var(--accent)", borderRadius:"var(--r)", fontFamily:"var(--mono)", fontSize:12, color:"var(--text-sub)", lineHeight:1.7, marginBottom:16 }}>
                {r.summary}
              </div>
            )}

            <div className="insight-grid">

              {/* ── PLATFORM RANKING ── */}
              <div className="i-card full">
                <div className="i-card-head"><span className="i-card-type">Platform Ranking</span></div>
                <div className="i-card-body">
                  <div className="rank-list">
                    {(r.platforms || []).map((pl, i) => (
                      <div key={i} className={`rank-card ${i === 0 ? "top" : ""}`}>
                        <div className="rank-num">#{i + 1}</div>
                        <div className="rank-icon">{pIcon(pl.name)}</div>
                        <div className="rank-info">
                          <div className="rank-name">{pl.name}</div>
                          <div className="rank-tagline">{pl.tagline}</div>
                          <div className="rank-reason">{pl.reason}</div>
                          {pl.strategy && (
                            <div className="strategy-chip">
                              <span>Strategy:</span> {pl.strategy}
                            </div>
                          )}
                        </div>
                        <div className="rank-score-wrap">
                          <div className="rank-score">{pl.score}</div>
                          <div className="rank-score-label">/ 100</div>
                          <div className="rank-score-bar">
                            <div className="rank-score-fill" style={{ width: barsReady ? `${pl.score}%` : "0%" }} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── AUDIENCE PRESENCE PIE ── */}
              <div className="i-card full">
                <div className="i-card-head"><span className="i-card-type">Audience Presence Distribution</span></div>
                <div className="i-card-body">
                  <div className="presence-wrap">
                    <PieChart slices={r.audiencePresence || []} />
                    <div className="presence-legend">
                      {(r.audiencePresence || []).map((ap, i) => (
                        <div key={i} className="presence-row">
                          <span className="presence-dot" style={{ background: DOT_COLORS[i] }} />
                          <span className="presence-name">{ap.platform}</span>
                          <div className="presence-track">
                            <div className="presence-fill" style={{ width: barsReady ? `${ap.pct}%` : "0%", background: DOT_COLORS[i] }} />
                          </div>
                          <span className="presence-pct">{ap.pct}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* ACTION BUTTONS */}
            <div className="action-row">
              <button className="btn btn-primary" onClick={saveRecommendation}>
                {saved ? "✓ Recommendation Saved" : "◈ Save Recommendation"}
              </button>
              <button className="btn btn-ghost" onClick={() => { setResult(null); setSaved(false); setBarsReady(false); }}>
                ↺ Adjust Inputs
              </button>
              {/* ↓↓↓ THIS BUTTON NAVIGATES TO PAGE 6 ↓↓↓ */}
              <button
                className="btn btn-outline"
                onClick={() =>
                  router.push(
                    `/campaign/budget-optimization?campaign=${encodeURIComponent(campaignName)}&brand=${encodeURIComponent(form.productName)}`
                  )
                }
              >
                → Budget Optimization
              </button>
            </div>

          </div>
        )}

        {r?.error && (
          <div className="section" style={{ textAlign:"center", padding:40 }}>
            <p style={{ fontFamily:"var(--mono)", fontSize:12, color:"var(--text-muted)" }}>
              Recommendation failed. Check your API connection and try again.
            </p>
          </div>
        )}

      </div>
    </>
  );
}
