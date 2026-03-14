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
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #080808;
    --surface: #0f0f0f;
    --surface2: #161616;
    --surface3: #1c1c1c;
    --border: #1e1e1e;
    --border-bright: #2e2e2e;
    --accent: #c8ff00;
    --accent-dim: rgba(200,255,0,0.07);
    --accent-mid: rgba(200,255,0,0.14);
    --text: #f0f0f0;
    --text-muted: #555;
    --text-sub: #888;
    --mono: 'DM Mono', monospace;
    --sans: 'Syne', sans-serif;
    --r: 2px;
  }
  body { background:var(--bg); color:var(--text); font-family:var(--sans); min-height:100vh; -webkit-font-smoothing:antialiased; }
  .page { max-width:920px; margin:0 auto; padding:48px 24px 120px; }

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

  /* SECTION */
  .section { background:var(--surface); border:1px solid var(--border); border-radius:var(--r); padding:28px; margin-bottom:16px; animation:fadeUp .3s ease both; }
  @keyframes fadeUp { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
  .section-title { font-size:10px; font-family:var(--mono); letter-spacing:.12em; color:var(--accent); text-transform:uppercase; margin-bottom:20px; display:flex; align-items:center; gap:10px; }
  .section-title::after { content:''; flex:1; height:1px; background:var(--border); }

  /* INPUTS */
  .field-group { display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:14px; }
  .field-group.single { grid-template-columns:1fr; }
  .field-group.triple { grid-template-columns:1fr 1fr 1fr; }
  @media(max-width:600px){ .field-group,.field-group.triple { grid-template-columns:1fr; } }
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

  /* TAGS */
  .tag-grid { display:flex; flex-wrap:wrap; gap:8px; }
  .tag { border:1px solid var(--border-bright); border-radius:var(--r); padding:7px 14px; font-size:11px; font-family:var(--mono); color:var(--text-sub); cursor:pointer; transition:all .15s; user-select:none; display:flex; align-items:center; gap:6px; }
  .tag:hover { border-color:var(--text-muted); color:var(--text); }
  .tag.selected { border-color:var(--accent); color:var(--accent); background:var(--accent-dim); }
  .tag-dot { width:6px; height:6px; border-radius:50%; background:currentColor; display:none; }
  .tag.selected .tag-dot { display:block; }

  /* GOAL CARDS */
  .goal-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(140px,1fr)); gap:10px; }
  .goal-card { border:1px solid var(--border-bright); border-radius:var(--r); padding:14px 16px; cursor:pointer; transition:all .15s; position:relative; }
  .goal-card:hover { border-color:var(--text-muted); background:var(--surface2); }
  .goal-card.selected { border-color:var(--accent); background:var(--accent-dim); }
  .goal-icon { font-size:18px; margin-bottom:6px; }
  .goal-label { font-size:11px; font-family:var(--mono); color:var(--text-sub); }
  .goal-card.selected .goal-label { color:var(--accent); }
  .goal-check { position:absolute; top:8px; right:8px; width:14px; height:14px; background:var(--accent); border-radius:50%; display:none; }
  .goal-card.selected .goal-check { display:block; }

  /* GENERATE */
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

  /* CHARTS — pure CSS */
  .bar-chart { display:flex; flex-direction:column; gap:10px; }
  .bar-row { display:flex; align-items:center; gap:10px; }
  .bar-label { font-family:var(--mono); font-size:11px; color:var(--text-sub); min-width:52px; }
  .bar-track { flex:1; height:6px; background:var(--border-bright); border-radius:999px; overflow:hidden; }
  .bar-fill { height:100%; background:var(--accent); border-radius:999px; transition:width 1s cubic-bezier(.16,1,.3,1); }
  .bar-pct { font-family:var(--mono); font-size:11px; color:var(--accent); min-width:34px; text-align:right; }

  /* DONUT CHART */
  .donut-wrap { display:flex; align-items:center; gap:24px; flex-wrap:wrap; }
  .donut-svg { flex-shrink:0; }
  .donut-legend { display:flex; flex-direction:column; gap:10px; }
  .legend-item { display:flex; align-items:center; gap:8px; font-family:var(--mono); font-size:11px; color:var(--text-sub); }
  .legend-dot { width:8px; height:8px; border-radius:50%; flex-shrink:0; }

  /* INTEREST BUBBLES */
  .bubble-wrap { display:flex; flex-wrap:wrap; gap:8px; }
  .bubble { font-family:var(--mono); font-size:11px; padding:6px 14px; border-radius:999px; border:1px solid; transition:all .15s; }

  /* PLATFORM CARDS */
  .platform-list { display:flex; flex-direction:column; gap:10px; }
  .platform-item { display:flex; align-items:flex-start; gap:14px; padding:12px 14px; background:var(--surface); border:1px solid var(--border); border-radius:var(--r); }
  .platform-icon-wrap { width:32px; height:32px; border-radius:50%; background:var(--accent-dim); border:1px solid rgba(200,255,0,.2); display:flex; align-items:center; justify-content:center; font-family:var(--mono); font-size:11px; color:var(--accent); flex-shrink:0; }
  .platform-info { flex:1; }
  .platform-name { font-family:var(--mono); font-size:12px; color:var(--text); margin-bottom:4px; }
  .platform-reason { font-family:var(--mono); font-size:11px; color:var(--text-muted); line-height:1.6; }

  /* PERSONA CARD */
  .persona-card { background:var(--surface2); border:1px solid var(--border-bright); border-radius:var(--r); padding:20px; position:relative; overflow:hidden; }
  .persona-card::before { content:''; position:absolute; top:0; right:0; width:120px; height:120px; background:radial-gradient(circle,rgba(200,255,0,.06) 0%,transparent 70%); pointer-events:none; }
  .persona-avatar { width:48px; height:48px; border-radius:50%; background:var(--accent-dim); border:1px solid rgba(200,255,0,.3); display:flex; align-items:center; justify-content:center; font-size:20px; margin-bottom:14px; }
  .persona-name { font-size:16px; font-weight:700; letter-spacing:-.01em; margin-bottom:2px; }
  .persona-meta { font-family:var(--mono); font-size:11px; color:var(--text-muted); margin-bottom:16px; }
  .persona-row { display:flex; gap:8px; flex-wrap:wrap; margin-top:10px; }
  .persona-chip { font-family:var(--mono); font-size:10px; padding:4px 10px; border:1px solid var(--border-bright); border-radius:999px; color:var(--text-sub); }

  /* BEHAVIORAL */
  .behavior-list { display:flex; flex-direction:column; gap:8px; }
  .behavior-item { display:flex; align-items:center; gap:10px; padding:9px 12px; border:1px solid var(--border); border-radius:var(--r); background:var(--surface); font-family:var(--mono); font-size:11px; color:var(--text-sub); }
  .behavior-dot { width:6px; height:6px; border-radius:50%; background:var(--accent); flex-shrink:0; }

  /* AUDIENCE SIZE */
  .size-display { display:flex; align-items:baseline; gap:8px; margin-bottom:6px; }
  .size-num { font-size:36px; font-weight:800; letter-spacing:-.04em; color:var(--accent); font-family:var(--sans); }
  .size-unit { font-family:var(--mono); font-size:12px; color:var(--text-muted); }
  .size-note { font-family:var(--mono); font-size:11px; color:var(--text-muted); line-height:1.6; }

  /* DEMOGRAPHIC STAT */
  .demo-row { display:flex; justify-content:space-between; align-items:center; padding:9px 0; border-bottom:1px solid var(--border); }
  .demo-row:last-child { border-bottom:none; }
  .demo-label { font-family:var(--mono); font-size:11px; color:var(--text-muted); }
  .demo-val { font-family:var(--mono); font-size:12px; color:var(--text); font-weight:500; }
  .demo-accent { color:var(--accent); }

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
const INDUSTRIES = ["E-commerce","Technology","Education","Healthcare","Finance","Fitness","Food","SaaS","Fashion","Real Estate"];
const COUNTRIES  = ["India","USA","UK","Global","Europe","Southeast Asia","Middle East","Australia","Canada"];
const CATEGORIES = ["Clothing","Electronics","Online Courses","Mobile Apps","Fitness Products","Food Products","SaaS Tools","Financial Services","Healthcare","Beauty"];
const GOALS = [
  { id:"awareness", icon:"◎", label:"Brand Awareness" },
  { id:"leads",     icon:"◈", label:"Lead Generation" },
  { id:"traffic",   icon:"◆", label:"Website Traffic" },
  { id:"sales",     icon:"◉", label:"Product Sales" },
  { id:"app",       icon:"◐", label:"App Installs" },
];

const PLATFORM_ICONS = { Instagram:"◎", YouTube:"▶", "Google Ads":"G", LinkedIn:"in", Facebook:"f", "Twitter/X":"✕", TikTok:"♪" };

/* ─────────────────────────────────────────
   DONUT SVG COMPONENT
───────────────────────────────────────── */
function DonutChart({ male, female }) {
  const r = 44, cx = 56, cy = 56, stroke = 18;
  const circ = 2 * Math.PI * r;
  const maleDash   = (male / 100) * circ;
  const femaleDash = (female / 100) * circ;
  return (
    <div className="donut-wrap">
      <svg className="donut-svg" width={112} height={112} viewBox="0 0 112 112">
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1e1e1e" strokeWidth={stroke} />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#c8ff00" strokeWidth={stroke}
          strokeDasharray={`${maleDash} ${circ}`} strokeLinecap="butt"
          transform={`rotate(-90 ${cx} ${cy})`} />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#3a3a3a" strokeWidth={stroke}
          strokeDasharray={`${femaleDash} ${circ}`}
          strokeDashoffset={-maleDash}
          strokeLinecap="butt"
          transform={`rotate(-90 ${cx} ${cy})`} />
        <text x={cx} y={cy - 5} textAnchor="middle" fill="#f0f0f0" fontSize="13" fontFamily="Syne" fontWeight="700">{male}%</text>
        <text x={cx} y={cy + 12} textAnchor="middle" fill="#888" fontSize="9" fontFamily="DM Mono">Male</text>
      </svg>
      <div className="donut-legend">
        <div className="legend-item"><span className="legend-dot" style={{ background:"#c8ff00" }} />Male — <span style={{ color:"#c8ff00", marginLeft:4 }}>{male}%</span></div>
        <div className="legend-item"><span className="legend-dot" style={{ background:"#3a3a3a", border:"1px solid #555" }} />Female — <span style={{ color:"var(--text)", marginLeft:4 }}>{female}%</span></div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────── */
export default function AudienceAnalysis() {
  const router       = useRouter();
  const searchParams = useSearchParams();
  const campaignName = searchParams.get("campaign") || "";
  const brandName    = searchParams.get("brand")    || "";

  const [form, setForm] = useState({
    productName: brandName,
    industry: "",
    country: "",
    city: "",
    category: "",
    goal: "",
  });

  const [loading, setLoading]   = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [saved, setSaved]       = useState(false);
  const outputRef               = useRef(null);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const canAnalyze = form.productName && form.industry && form.country && form.goal;

  /* ── Animate bars after render ── */
  const [barsReady, setBarsReady] = useState(false);
  useEffect(() => { if (analysis) setTimeout(() => setBarsReady(true), 100); }, [analysis]);

  /* ── AI Analysis ── */
  async function analyze() {
    setLoading(true);
    setAnalysis(null);
    setBarsReady(false);
    try {
      const prompt = `You are a senior audience strategist and market research analyst. Analyze the ideal target audience for:

Product/Service: ${form.productName}
Industry: ${form.industry}
Country: ${form.country}${form.city ? `, ${form.city}` : ""}
Product Category: ${form.category || "General"}
Campaign Goal: ${form.goal}
Campaign Context: ${campaignName || "New Campaign"}

Respond ONLY with a valid JSON object — no markdown, no explanation:
{
  "potentialAudienceSize": "number with unit e.g. 4.2M",
  "audienceSizeNote": "one sentence context about this audience size",
  "demographics": {
    "primaryAge": "e.g. 18–30",
    "secondaryAge": "e.g. 31–40",
    "topCity": "most likely city/region",
    "deviceUsage": "e.g. 78% Mobile"
  },
  "genderDistribution": { "male": 58, "female": 42 },
  "ageDistribution": [
    { "label": "18–24", "pct": 35 },
    { "label": "25–34", "pct": 38 },
    { "label": "35–44", "pct": 17 },
    { "label": "45+",   "pct": 10 }
  ],
  "interests": [
    { "label": "Interest name", "strength": 92 },
    { "label": "Interest name", "strength": 85 },
    { "label": "Interest name", "strength": 78 },
    { "label": "Interest name", "strength": 70 },
    { "label": "Interest name", "strength": 65 }
  ],
  "behaviors": [
    "Behavioral insight 1",
    "Behavioral insight 2",
    "Behavioral insight 3",
    "Behavioral insight 4"
  ],
  "platforms": [
    { "name": "Platform name", "reason": "One sentence reason why this platform works for this audience" },
    { "name": "Platform name", "reason": "One sentence reason" },
    { "name": "Platform name", "reason": "One sentence reason" }
  ],
  "persona": {
    "name": "Realistic full name matching the location",
    "age": 27,
    "profession": "Relevant job title",
    "location": "City, Country",
    "interests": ["interest1","interest2","interest3","interest4"],
    "bio": "2-sentence description of this person's daily life and relationship with the product"
  }
}`;

      const res = await fetch("https://api.anthropic.com/v1/messages", {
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
      setAnalysis(JSON.parse(clean));
      setTimeout(() => outputRef.current?.scrollIntoView({ behavior:"smooth", block:"start" }), 120);
    } catch(e) {
      console.error(e);
      setAnalysis({ error: true });
    }
    setLoading(false);
  }

  function saveAnalysis() {
    setSaved(true);
    const payload = {
      analysis_id: `aud_${Date.now()}`,
      product_name: form.productName,
      industry: form.industry,
      location: `${form.country}${form.city ? `, ${form.city}` : ""}`,
      audience_age_distribution: analysis?.ageDistribution,
      gender_distribution: analysis?.genderDistribution,
      interests: analysis?.interests?.map(i => i.label),
      recommended_platforms: analysis?.platforms?.map(p => p.name),
      persona: analysis?.persona,
      created_at: new Date().toISOString(),
    };
    console.log("Analysis saved:", payload);
  }

  const a = analysis;

  /* interest strength → color */
  const strengthColor = (s) => s > 85 ? "#c8ff00" : s > 70 ? "#8fcc00" : s > 55 ? "#5a8800" : "#2e2e2e";
  const strengthBorder = (s) => s > 85 ? "rgba(200,255,0,.4)" : s > 70 ? "rgba(143,204,0,.3)" : s > 55 ? "rgba(90,136,0,.25)" : "#2e2e2e";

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
          <span style={{ color:"var(--text)" }}>Audience Analysis</span>
        </div>

        {/* HEADER */}
        <div className="header">
          <div className="header-label">Page 3 — Audience Analysis</div>
          <h1>AI-Powered Audience<br />Analysis & Insights</h1>
          <p>Understand your ideal audience with AI-driven demographic and behavioral insights.</p>
        </div>

        {/* ── STEP 1: Business Info ── */}
        <div className="section">
          <div className="section-title">01 — Business / Product Information</div>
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

        {/* ── STEP 2: Location ── */}
        <div className="section">
          <div className="section-title">02 — Target Market Location</div>
          <div className="field-group">
            <div className="field">
              <label>Country</label>
              <select value={form.country} onChange={e => set("country", e.target.value)}>
                <option value="">Select country…</option>
                {COUNTRIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="field">
              <label>Region / City (optional)</label>
              <input placeholder="e.g. Mumbai, California" value={form.city} onChange={e => set("city", e.target.value)} />
            </div>
          </div>
        </div>

        {/* ── STEP 3: Category ── */}
        <div className="section">
          <div className="section-title">03 — Product Category</div>
          <div className="tag-grid">
            {CATEGORIES.map(c => (
              <div key={c} className={`tag ${form.category === c ? "selected" : ""}`} onClick={() => set("category", c)}>
                <span className="tag-dot" />{c}
              </div>
            ))}
          </div>
        </div>

        {/* ── STEP 4: Goal ── */}
        <div className="section">
          <div className="section-title">04 — Campaign Goal</div>
          <div className="goal-grid">
            {GOALS.map(g => (
              <div key={g.id} className={`goal-card ${form.goal === g.id ? "selected" : ""}`} onClick={() => set("goal", g.id)}>
                <div className="goal-check" />
                <div className="goal-icon">{g.icon}</div>
                <div className="goal-label">{g.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── ANALYZE BUTTON ── */}
        <div className="gen-section">
          <button className="gen-btn" disabled={!canAnalyze || loading} onClick={analyze}>
            {loading ? <span className="spinner" /> : "◉"}
            {loading ? "Analyzing Audience…" : "Analyze Target Audience"}
          </button>
          {!canAnalyze && <p className="gen-note">Fill in product name, industry, country and select a goal to begin.</p>}
        </div>

        {/* ── OUTPUT DASHBOARD ── */}
        {a && !a.error && (
          <div className="output-wrap" ref={outputRef}>

            {/* Header */}
            <div className="output-header">
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <h2>Audience Insights</h2>
                <span className="badge">AI Analyzed</span>
              </div>
              <div style={{ fontFamily:"var(--mono)", fontSize:11, color:"var(--text-sub)", display:"flex", alignItems:"baseline", gap:6 }}>
                Potential Reach <span style={{ color:"var(--accent)", fontSize:16, fontWeight:700, marginLeft:4 }}>{a.potentialAudienceSize}</span>
              </div>
            </div>

            <div className="insight-grid">

              {/* ── Demographics ── */}
              <div className="i-card">
                <div className="i-card-head"><span className="i-card-type">Demographic Overview</span></div>
                <div className="i-card-body">
                  <div className="size-display">
                    <span className="size-num">{a.potentialAudienceSize}</span>
                    <span className="size-unit">potential users</span>
                  </div>
                  <p className="size-note">{a.audienceSizeNote}</p>
                  <div style={{ marginTop:16 }}>
                    {[
                      ["Primary Age",    a.demographics?.primaryAge,   true],
                      ["Secondary Age",  a.demographics?.secondaryAge,  false],
                      ["Top Region",     a.demographics?.topCity,       false],
                      ["Device Usage",   a.demographics?.deviceUsage,   false],
                    ].map(([label, val, accent]) => (
                      <div key={label} className="demo-row">
                        <span className="demo-label">{label}</span>
                        <span className={`demo-val ${accent ? "demo-accent" : ""}`}>{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── Gender Donut ── */}
              <div className="i-card">
                <div className="i-card-head"><span className="i-card-type">Gender Distribution</span></div>
                <div className="i-card-body">
                  {a.genderDistribution && (
                    <DonutChart male={a.genderDistribution.male} female={a.genderDistribution.female} />
                  )}
                </div>
              </div>

              {/* ── Age Distribution Bar Chart ── */}
              <div className="i-card full">
                <div className="i-card-head"><span className="i-card-type">Age Distribution</span></div>
                <div className="i-card-body">
                  <div className="bar-chart">
                    {(a.ageDistribution || []).map((row, i) => (
                      <div key={i} className="bar-row">
                        <span className="bar-label">{row.label}</span>
                        <div className="bar-track">
                          <div className="bar-fill" style={{ width: barsReady ? `${row.pct}%` : "0%" }} />
                        </div>
                        <span className="bar-pct">{row.pct}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── Interests ── */}
              <div className="i-card full">
                <div className="i-card-head"><span className="i-card-type">Audience Interests</span></div>
                <div className="i-card-body">
                  <div className="bubble-wrap">
                    {(a.interests || []).map((int, i) => (
                      <span key={i} className="bubble" style={{ color: strengthColor(int.strength), borderColor: strengthBorder(int.strength), background: `rgba(200,255,0,${(int.strength/100)*0.08})` }}>
                        {int.label} · {int.strength}%
                      </span>
                    ))}
                  </div>
                  <div style={{ marginTop:16 }}>
                    <div className="bar-chart">
                      {(a.interests || []).map((int, i) => (
                        <div key={i} className="bar-row">
                          <span className="bar-label" style={{ minWidth:110 }}>{int.label}</span>
                          <div className="bar-track">
                            <div className="bar-fill" style={{ width: barsReady ? `${int.strength}%` : "0%", background: strengthColor(int.strength) }} />
                          </div>
                          <span className="bar-pct">{int.strength}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* ── Behavioral Insights ── */}
              <div className="i-card">
                <div className="i-card-head"><span className="i-card-type">Behavioral Insights</span></div>
                <div className="i-card-body">
                  <div className="behavior-list">
                    {(a.behaviors || []).map((b, i) => (
                      <div key={i} className="behavior-item">
                        <span className="behavior-dot" />
                        {b}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── Recommended Platforms ── */}
              <div className="i-card">
                <div className="i-card-head"><span className="i-card-type">Recommended Platforms</span></div>
                <div className="i-card-body">
                  <div className="platform-list">
                    {(a.platforms || []).map((p, i) => (
                      <div key={i} className="platform-item">
                        <div className="platform-icon-wrap">
                          {PLATFORM_ICONS[p.name] || p.name[0]}
                        </div>
                        <div className="platform-info">
                          <div className="platform-name">{p.name}</div>
                          <div className="platform-reason">{p.reason}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── AI Persona ── */}
              {a.persona && (
                <div className="i-card full">
                  <div className="i-card-head">
                    <span className="i-card-type">AI Audience Persona</span>
                    <span className="badge">Generated</span>
                  </div>
                  <div className="i-card-body">
                    <div className="persona-card">
                      <div className="persona-avatar">👤</div>
                      <div className="persona-name">{a.persona.name}</div>
                      <div className="persona-meta">
                        {a.persona.age} yrs · {a.persona.profession} · {a.persona.location}
                      </div>
                      <p style={{ fontFamily:"var(--mono)", fontSize:12, color:"var(--text-sub)", lineHeight:1.75, marginBottom:12 }}>
                        {a.persona.bio}
                      </p>
                      <div style={{ fontFamily:"var(--mono)", fontSize:10, color:"var(--text-muted)", marginBottom:6, letterSpacing:".08em", textTransform:"uppercase" }}>Interests</div>
                      <div className="persona-row">
                        {(a.persona.interests || []).map((int, i) => (
                          <span key={i} className="persona-chip">{int}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Action Buttons */}
            <div className="action-row">
              <button className="btn btn-primary" onClick={saveAnalysis}>
                {saved ? "✓ Insights Saved" : "◉ Save Audience Insights"}
              </button>
              <button className="btn btn-ghost" onClick={() => { setAnalysis(null); setSaved(false); setBarsReady(false); }}>
                ↺ Re-Analyze
              </button>
              {/* ↓↓↓ THIS BUTTON NAVIGATES TO PAGE 4 ↓↓↓ */}
              <button
                className="btn btn-outline"
                onClick={() =>
                  router.push(
                    `/campaign/performance?campaign=${encodeURIComponent(campaignName)}&brand=${encodeURIComponent(form.productName)}`
                  )
                }
              >
                → Campaign Performance
              </button>
            </div>

          </div>
        )}

        {a?.error && (
          <div className="section" style={{ textAlign:"center", padding:40 }}>
            <p style={{ fontFamily:"var(--mono)", fontSize:12, color:"var(--text-muted)" }}>
              Analysis failed. Check your API connection and try again.
            </p>
          </div>
        )}

      </div>
    </>
  );
}
