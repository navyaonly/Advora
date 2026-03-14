"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&display=swap');
`;

const CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #080808;
    --surface: #0f0f0f;
    --surface2: #161616;
    --border: #1e1e1e;
    --border-bright: #2e2e2e;
    --accent: #c8ff00;
    --accent-dim: rgba(200,255,0,0.08);
    --accent-mid: rgba(200,255,0,0.15);
    --text: #f0f0f0;
    --text-muted: #555;
    --text-sub: #888;
    --mono: 'DM Mono', monospace;
    --sans: 'Syne', sans-serif;
    --radius: 2px;
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--sans);
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
  }

  .page {
    max-width: 860px;
    margin: 0 auto;
    padding: 48px 24px 120px;
  }

  /* ── Header ── */
  .header {
    margin-bottom: 56px;
    padding-bottom: 32px;
    border-bottom: 1px solid var(--border);
  }
  .header-label {
    font-family: var(--mono);
    font-size: 10px;
    letter-spacing: 0.18em;
    color: var(--accent);
    text-transform: uppercase;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .header-label::before {
    content: '';
    display: inline-block;
    width: 20px;
    height: 1px;
    background: var(--accent);
  }
  .header h1 {
    font-size: clamp(26px, 4vw, 36px);
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1.1;
    color: var(--text);
    margin-bottom: 12px;
  }
  .header p {
    font-size: 13px;
    color: var(--text-sub);
    font-family: var(--mono);
    font-weight: 300;
  }

  /* ── Step indicator ── */
  .steps-bar {
    display: flex;
    align-items: center;
    gap: 0;
    margin-bottom: 40px;
    overflow-x: auto;
    padding-bottom: 2px;
    scrollbar-width: none;
  }
  .steps-bar::-webkit-scrollbar { display: none; }
  .step-item {
    display: flex;
    align-items: center;
    gap: 0;
    flex-shrink: 0;
  }
  .step-dot {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
  }
  .step-num {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    border: 1px solid var(--border-bright);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--mono);
    font-size: 10px;
    color: var(--text-muted);
    transition: all 0.2s;
    flex-shrink: 0;
  }
  .step-label {
    font-size: 11px;
    font-family: var(--mono);
    color: var(--text-muted);
    white-space: nowrap;
    transition: color 0.2s;
  }
  .step-item.active .step-num {
    background: var(--accent);
    border-color: var(--accent);
    color: #000;
    font-weight: 500;
  }
  .step-item.active .step-label { color: var(--accent); }
  .step-item.done .step-num {
    background: var(--accent-dim);
    border-color: var(--accent);
    color: var(--accent);
  }
  .step-item.done .step-label { color: var(--text-sub); }
  .step-line {
    width: 32px;
    height: 1px;
    background: var(--border);
    margin: 0 4px;
    flex-shrink: 0;
  }
  .step-item.done + .step-item .step-line,
  .step-line.done { background: var(--accent); }

  /* ── Section ── */
  .section {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 32px;
    margin-bottom: 20px;
    animation: fadeUp 0.3s ease both;
  }
  @keyframes fadeUp {
    from { opacity:0; transform:translateY(10px); }
    to   { opacity:1; transform:translateY(0); }
  }
  .section-title {
    font-size: 11px;
    font-family: var(--mono);
    letter-spacing: 0.12em;
    color: var(--accent);
    text-transform: uppercase;
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .section-title::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border);
  }

  /* ── Inputs ── */
  .field-group {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-bottom: 16px;
  }
  .field-group.single { grid-template-columns: 1fr; }
  .field-group.triple { grid-template-columns: 1fr 1fr 1fr; }
  @media(max-width:600px) {
    .field-group, .field-group.triple { grid-template-columns: 1fr; }
  }

  .field { display: flex; flex-direction: column; gap: 6px; }
  .field label {
    font-size: 10px;
    font-family: var(--mono);
    color: var(--text-sub);
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }
  .field input,
  .field select {
    background: var(--surface2);
    border: 1px solid var(--border-bright);
    border-radius: var(--radius);
    color: var(--text);
    font-family: var(--mono);
    font-size: 13px;
    padding: 10px 14px;
    outline: none;
    transition: border-color 0.15s, background 0.15s;
    appearance: none;
    -webkit-appearance: none;
  }
  .field input::placeholder { color: var(--text-muted); }
  .field input:focus,
  .field select:focus {
    border-color: var(--accent);
    background: rgba(200,255,0,0.03);
  }
  .field select {
    cursor: pointer;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23555' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 14px center;
    padding-right: 36px;
  }
  .field select option { background: #111; }

  /* ── Objective cards ── */
  .obj-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 10px;
  }
  .obj-card {
    border: 1px solid var(--border-bright);
    border-radius: var(--radius);
    padding: 14px 16px;
    cursor: pointer;
    transition: all 0.15s;
    position: relative;
  }
  .obj-card:hover { border-color: var(--text-muted); background: var(--surface2); }
  .obj-card.selected {
    border-color: var(--accent);
    background: var(--accent-dim);
  }
  .obj-icon { font-size: 18px; margin-bottom: 6px; }
  .obj-label {
    font-size: 11px;
    font-family: var(--mono);
    color: var(--text-sub);
    line-height: 1.3;
  }
  .obj-card.selected .obj-label { color: var(--accent); }
  .obj-check {
    position: absolute;
    top: 8px; right: 8px;
    width: 14px; height: 14px;
    background: var(--accent);
    border-radius: 50%;
    display: none;
  }
  .obj-card.selected .obj-check { display: block; }

  /* ── Gender pills ── */
  .pill-row { display: flex; gap: 8px; flex-wrap: wrap; }
  .pill {
    border: 1px solid var(--border-bright);
    border-radius: 999px;
    padding: 6px 16px;
    font-size: 11px;
    font-family: var(--mono);
    color: var(--text-sub);
    cursor: pointer;
    transition: all 0.15s;
    user-select: none;
  }
  .pill:hover { border-color: var(--text-muted); color: var(--text); }
  .pill.selected { border-color: var(--accent); color: var(--accent); background: var(--accent-dim); }

  /* ── Interests / Platform tags ── */
  .tag-grid { display: flex; flex-wrap: wrap; gap: 8px; }
  .tag {
    border: 1px solid var(--border-bright);
    border-radius: var(--radius);
    padding: 7px 14px;
    font-size: 11px;
    font-family: var(--mono);
    color: var(--text-sub);
    cursor: pointer;
    transition: all 0.15s;
    user-select: none;
    display: flex; align-items: center; gap: 6px;
  }
  .tag:hover { border-color: var(--text-muted); color: var(--text); }
  .tag.selected { border-color: var(--accent); color: var(--accent); background: var(--accent-dim); }
  .tag-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: currentColor;
    display: none;
  }
  .tag.selected .tag-dot { display: block; }

  /* ── Age slider ── */
  .range-row { display: flex; align-items: center; gap: 12px; }
  .range-val {
    font-family: var(--mono);
    font-size: 13px;
    color: var(--accent);
    min-width: 32px;
  }
  input[type=range] {
    flex: 1;
    -webkit-appearance: none;
    height: 2px;
    background: var(--border-bright);
    border-radius: 2px;
    outline: none;
    cursor: pointer;
  }
  input[type=range]::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 14px; height: 14px;
    border-radius: 50%;
    background: var(--accent);
    cursor: pointer;
    border: 2px solid var(--bg);
    box-shadow: 0 0 0 1px var(--accent);
  }

  /* ── Generate button ── */
  .gen-section {
    margin: 32px 0;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 10px;
  }
  .gen-btn {
    position: relative;
    background: var(--accent);
    color: #000;
    border: none;
    border-radius: var(--radius);
    padding: 14px 36px;
    font-family: var(--sans);
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.2s;
    overflow: hidden;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .gen-btn:hover { background: #d4ff1a; transform: translateY(-1px); }
  .gen-btn:active { transform: translateY(0); }
  .gen-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
  .gen-btn .spinner {
    width: 14px; height: 14px;
    border: 2px solid rgba(0,0,0,0.3);
    border-top-color: #000;
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .gen-note {
    font-family: var(--mono);
    font-size: 10px;
    color: var(--text-muted);
  }

  /* ── Strategy output ── */
  .strategy-wrap {
    animation: fadeUp 0.4s ease both;
    margin-top: 32px;
  }
  .strategy-header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 28px;
    padding-bottom: 20px;
    border-bottom: 1px solid var(--border);
  }
  .strategy-header h2 {
    font-size: 18px;
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  .badge {
    background: var(--accent);
    color: #000;
    font-family: var(--mono);
    font-size: 9px;
    font-weight: 500;
    letter-spacing: 0.1em;
    padding: 3px 8px;
    border-radius: 2px;
    text-transform: uppercase;
  }

  .strategy-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-bottom: 16px;
  }
  @media(max-width:600px) { .strategy-grid { grid-template-columns: 1fr; } }

  .s-card {
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 20px;
  }
  .s-card-title {
    font-family: var(--mono);
    font-size: 9px;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--text-muted);
    margin-bottom: 14px;
  }
  .s-card-content {
    font-size: 12px;
    font-family: var(--mono);
    color: var(--text-sub);
    line-height: 1.7;
  }
  .s-card-content .hl { color: var(--accent); }

  .metric-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    padding: 8px 0;
    border-bottom: 1px solid var(--border);
  }
  .metric-row:last-child { border-bottom: none; }
  .metric-label { font-family: var(--mono); font-size: 11px; color: var(--text-muted); }
  .metric-val { font-family: var(--mono); font-size: 13px; color: var(--accent); font-weight: 500; }

  .timeline-item {
    display: flex;
    gap: 14px;
    margin-bottom: 12px;
    align-items: flex-start;
  }
  .tl-week {
    font-family: var(--mono);
    font-size: 10px;
    color: var(--accent);
    min-width: 56px;
    padding-top: 1px;
  }
  .tl-desc { font-family: var(--mono); font-size: 11px; color: var(--text-sub); line-height: 1.5; }
  .tl-phase {
    display: inline-block;
    font-family: var(--mono);
    font-size: 9px;
    padding: 2px 7px;
    border: 1px solid var(--border-bright);
    border-radius: 2px;
    color: var(--text-muted);
    margin-top: 4px;
  }

  /* ── Action buttons ── */
  .action-row {
    display: flex;
    gap: 12px;
    margin-top: 28px;
    flex-wrap: wrap;
  }
  .btn {
    padding: 12px 24px;
    border-radius: var(--radius);
    font-family: var(--sans);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.15s;
    border: 1px solid;
    display: flex;
    align-items: center;
    gap: 7px;
  }
  .btn-primary {
    background: var(--accent);
    color: #000;
    border-color: var(--accent);
  }
  .btn-primary:hover { background: #d4ff1a; }
  .btn-ghost {
    background: transparent;
    color: var(--text-sub);
    border-color: var(--border-bright);
  }
  .btn-ghost:hover { border-color: var(--text-muted); color: var(--text); }
  .btn-outline {
    background: transparent;
    color: var(--accent);
    border-color: var(--accent);
  }
  .btn-outline:hover { background: var(--accent-dim); }

  /* ── Nav breadcrumb ── */
  .nav-bar {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 40px;
    font-family: var(--mono);
    font-size: 10px;
    color: var(--text-muted);
    letter-spacing: 0.08em;
  }
  .nav-bar span { color: var(--text-sub); }
  .nav-bar .sep { color: var(--border-bright); }

  /* ── Section full width ── */
  .section-full { grid-column: 1 / -1; }

  .platform-icon { font-size: 14px; }

  .overview-text {
    font-family: var(--mono);
    font-size: 12px;
    color: var(--text-sub);
    line-height: 1.75;
  }
  .overview-text strong { color: var(--text); font-weight: 400; }
`;

const OBJECTIVES = [
  { id: "awareness", icon: "◎", label: "Brand Awareness" },
  { id: "leads",     icon: "◈", label: "Lead Generation" },
  { id: "traffic",   icon: "◆", label: "Website Traffic" },
  { id: "sales",     icon: "◉", label: "Sales / Conversions" },
  { id: "app",       icon: "◐", label: "App Downloads" },
];

const INTERESTS = ["Technology","Fashion","Fitness","Business","Gaming","Travel","Food","Finance"];
const PLATFORMS = [
  { id: "google",    icon: "G", label: "Google Ads" },
  { id: "facebook",  icon: "f", label: "Facebook Ads" },
  { id: "instagram", icon: "◎", label: "Instagram Ads" },
  { id: "linkedin",  icon: "in", label: "LinkedIn Ads" },
  { id: "youtube",   icon: "▶", label: "YouTube Ads" },
  { id: "twitter",   icon: "✕", label: "Twitter/X Ads" },
];
const INDUSTRIES = ["E-commerce","Education","Finance","Technology","Healthcare","Food & Beverage","Real Estate","SaaS"];
const STEPS = ["Basics","Objective","Audience","Platforms","Schedule","Budget"];

export default function CampaignCreation() {

  const [form, setForm] = useState({
    name: "", brand: "", industry: "",
    objective: "",
    ageMin: 18, ageMax: 45,
    location: "", gender: "All",
    interests: [],
    platforms: [],
    startDate: "", endDate: "",
    totalBudget: "", dailyBudget: "",
  });
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [strategy, setStrategy] = useState(null);
  const [saved, setSaved] = useState(false);
  const strategyRef = useRef(null);
  const router = useRouter();

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const toggle = (k, v) => setForm(f => ({
    ...f,
    [k]: f[k].includes(v) ? f[k].filter(x => x !== v) : [...f[k], v]
  }));

  const stepsCompleted = () => {
    let done = 0;
    if (form.name && form.brand && form.industry) done = Math.max(done, 1);
    if (form.objective) done = Math.max(done, 2);
    if (form.location && form.interests.length) done = Math.max(done, 3);
    if (form.platforms.length) done = Math.max(done, 4);
    if (form.startDate && form.endDate) done = Math.max(done, 5);
    if (form.totalBudget) done = Math.max(done, 6);
    return done;
  };

  const canGenerate = stepsCompleted() >= 4;

  async function generateStrategy() {
    setLoading(true);
    setStrategy(null);
    try {
      const prompt = `You are an expert digital marketing strategist. A user wants to create a campaign with these details:

Campaign Name: ${form.name}
Brand: ${form.brand}
Industry: ${form.industry}
Objective: ${form.objective}
Target Age: ${form.ageMin}–${form.ageMax}
Location: ${form.location || "Global"}
Gender: ${form.gender}
Interests: ${form.interests.join(", ")}
Platforms: ${form.platforms.join(", ")}
Duration: ${form.startDate || "TBD"} to ${form.endDate || "TBD"}
Total Budget: $${form.totalBudget || "TBD"}, Daily Budget: $${form.dailyBudget || "TBD"}

Respond ONLY with a valid JSON object (no markdown, no explanation) with this exact structure:
{
  "overview": "2-3 sentence strategic overview",
  "primaryPlatform": "platform name",
  "secondaryPlatform": "platform name",
  "supportPlatform": "platform name",
  "adTypes": ["type1","type2","type3"],
  "timeline": [
    {"weeks":"1–2","phase":"Awareness","desc":"brief action"},
    {"weeks":"3–4","phase":"Engagement","desc":"brief action"},
    {"weeks":"5–6","phase":"Conversion","desc":"brief action"}
  ],
  "estimatedReach": "number like 120,000 users",
  "expectedCTR": "number like 3.2%",
  "expectedConversions": "number like 1,500"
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
      const data = await res.json();
      const text = data.content?.map(b => b.text || "").join("") || "";
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setStrategy(parsed);
      setTimeout(() => strategyRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } catch (e) {
      console.error(e);
      setStrategy({ error: true });
    }
    setLoading(false);
  }

  function saveCampaign() {
    const payload = {
      campaign_id: `cmp_${Date.now()}`,
      campaign_name: form.name,
      brand_name: form.brand,
      industry: form.industry,
      objective: form.objective,
      target_audience: { ageMin: form.ageMin, ageMax: form.ageMax, location: form.location, gender: form.gender, interests: form.interests },
      platforms: form.platforms,
      budget: { total: form.totalBudget, daily: form.dailyBudget },
      duration: { start: form.startDate, end: form.endDate },
      ai_strategy: strategy,
      created_at: new Date().toISOString(),
    };
    console.log("Campaign saved:", payload);
    setSaved(true);
  }

  const completed = stepsCompleted();

  return (
    <>
      <style>{FONTS + CSS}</style>
      <div className="page">

        {/* Nav */}
        <div className="nav-bar">
          <span>Dashboard</span>
          <span className="sep">›</span>
          <span>Campaigns</span>
          <span className="sep">›</span>
          <span style={{ color: "var(--text)" }}>New Campaign</span>
        </div>

        {/* Header */}
        <div className="header">
          <div className="header-label">Campaign Creation</div>
          <h1>Create New<br />Marketing Campaign</h1>
          <p>Set up your campaign details and let AI generate a smart marketing strategy.</p>
        </div>

        {/* Steps bar */}
        <div className="steps-bar">
          {STEPS.map((s, i) => (
            <div key={s} className="step-item" style={{ display: "flex", alignItems: "center" }}>
              <div
                className={`step-dot step-item ${i < completed ? "done" : ""} ${i === Math.min(completed, STEPS.length - 1) ? "active" : ""}`}
                onClick={() => {}}
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <div className="step-num">{i < completed ? "✓" : i + 1}</div>
                <span className="step-label">{s}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className="step-line" style={{ background: i < completed ? "var(--accent)" : "var(--border)" }} />
              )}
            </div>
          ))}
        </div>

        {/* ── Step 1: Basics ── */}
        <div className="section">
          <div className="section-title">01 — Campaign Basics</div>
          <div className="field-group">
            <div className="field">
              <label>Campaign Name</label>
              <input placeholder="e.g. Summer Launch 2025" value={form.name} onChange={e => set("name", e.target.value)} />
            </div>
            <div className="field">
              <label>Brand / Product Name</label>
              <input placeholder="e.g. NovaTech Pro" value={form.brand} onChange={e => set("brand", e.target.value)} />
            </div>
          </div>
          <div className="field-group single">
            <div className="field">
              <label>Industry Type</label>
              <select value={form.industry} onChange={e => set("industry", e.target.value)}>
                <option value="">Select industry…</option>
                {INDUSTRIES.map(i => <option key={i}>{i}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* ── Step 2: Objective ── */}
        <div className="section">
          <div className="section-title">02 — Campaign Objective</div>
          <div className="obj-grid">
            {OBJECTIVES.map(o => (
              <div
                key={o.id}
                className={`obj-card ${form.objective === o.id ? "selected" : ""}`}
                onClick={() => set("objective", o.id)}
              >
                <div className="obj-check" />
                <div className="obj-icon">{o.icon}</div>
                <div className="obj-label">{o.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Step 3: Audience ── */}
        <div className="section">
          <div className="section-title">03 — Target Audience</div>
          <div style={{ marginBottom: 20 }}>
            <div className="field" style={{ marginBottom: 10 }}>
              <label>Age Range &nbsp;<span style={{ color: "var(--accent)", fontFamily: "var(--mono)" }}>{form.ageMin} – {form.ageMax}</span></label>
            </div>
            <div className="range-row">
              <span className="range-val">{form.ageMin}</span>
              <input type="range" min={13} max={form.ageMax - 1} value={form.ageMin}
                onChange={e => set("ageMin", +e.target.value)} />
              <span className="range-val" style={{ textAlign: "right" }}>{form.ageMax}</span>
              <input type="range" min={form.ageMin + 1} max={80} value={form.ageMax}
                onChange={e => set("ageMax", +e.target.value)} />
            </div>
          </div>
          <div className="field-group" style={{ marginBottom: 20 }}>
            <div className="field">
              <label>Location (Country / City)</label>
              <input placeholder="e.g. India, New York" value={form.location} onChange={e => set("location", e.target.value)} />
            </div>
            <div className="field">
              <label>Gender</label>
              <div className="pill-row" style={{ marginTop: 8 }}>
                {["Male","Female","All"].map(g => (
                  <div key={g} className={`pill ${form.gender === g ? "selected" : ""}`} onClick={() => set("gender", g)}>{g}</div>
                ))}
              </div>
            </div>
          </div>
          <div className="field">
            <label style={{ marginBottom: 8, display: "block" }}>Interests</label>
            <div className="tag-grid">
              {INTERESTS.map(i => (
                <div key={i} className={`tag ${form.interests.includes(i) ? "selected" : ""}`} onClick={() => toggle("interests", i)}>
                  <span className="tag-dot" />
                  {i}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Step 4: Platforms ── */}
        <div className="section">
          <div className="section-title">04 — Campaign Platforms</div>
          <div className="tag-grid">
            {PLATFORMS.map(p => (
              <div key={p.id} className={`tag ${form.platforms.includes(p.id) ? "selected" : ""}`} onClick={() => toggle("platforms", p.id)}>
                <span className="tag-dot" />
                <span style={{ fontFamily: "var(--mono)", fontSize: 10 }}>{p.icon}</span>
                {p.label}
              </div>
            ))}
          </div>
        </div>

        {/* ── Step 5: Duration ── */}
        <div className="section">
          <div className="section-title">05 — Campaign Duration</div>
          <div className="field-group">
            <div className="field">
              <label>Start Date</label>
              <input type="date" value={form.startDate} onChange={e => set("startDate", e.target.value)} />
            </div>
            <div className="field">
              <label>End Date</label>
              <input type="date" value={form.endDate} onChange={e => set("endDate", e.target.value)} />
            </div>
          </div>
        </div>

        {/* ── Step 6: Budget ── */}
        <div className="section">
          <div className="section-title">06 — Campaign Budget</div>
          <div className="field-group">
            <div className="field">
              <label>Total Budget (USD)</label>
              <input type="number" placeholder="5000" value={form.totalBudget} onChange={e => set("totalBudget", e.target.value)} />
            </div>
            <div className="field">
              <label>Daily Budget (USD)</label>
              <input type="number" placeholder="100" value={form.dailyBudget} onChange={e => set("dailyBudget", e.target.value)} />
            </div>
          </div>
        </div>

        {/* ── Generate ── */}
        <div className="gen-section">
          <button
            className="gen-btn"
            disabled={!canGenerate || loading}
            onClick={generateStrategy}
          >
            {loading ? <span className="spinner" /> : "◈"}
            {loading ? "Generating Strategy…" : "Generate AI Campaign Strategy"}
          </button>
          {!canGenerate && (
            <p className="gen-note">Complete at least Steps 1–4 to generate a strategy.</p>
          )}
        </div>

        {/* ── Strategy Output ── */}
        {strategy && !strategy.error && (
          <div className="strategy-wrap" ref={strategyRef}>
            <div className="section" style={{ marginBottom: 0 }}>
              <div className="strategy-header">
                <h2>Campaign Strategy</h2>
                <span className="badge">AI Generated</span>
              </div>

              {/* Overview */}
              <div style={{ marginBottom: 24 }}>
                <div className="section-title">Strategy Overview</div>
                <p className="overview-text">{strategy.overview}</p>
              </div>

              <div className="strategy-grid">
                {/* Recommended Channels */}
                <div className="s-card">
                  <div className="s-card-title">Recommended Channels</div>
                  <div className="s-card-content">
                    {[["Primary", strategy.primaryPlatform], ["Secondary", strategy.secondaryPlatform], ["Support", strategy.supportPlatform]].map(([role, val]) => (
                      <div key={role} style={{ marginBottom: 8 }}>
                        <span style={{ color: "var(--text-muted)" }}>{role}:&nbsp;</span>
                        <span className="hl">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Ad Types */}
                <div className="s-card">
                  <div className="s-card-title">Recommended Ad Types</div>
                  <div className="tag-grid">
                    {(strategy.adTypes || []).map(t => (
                      <div key={t} className="tag selected" style={{ cursor: "default" }}>
                        <span className="tag-dot" />{t}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Timeline */}
                <div className="s-card">
                  <div className="s-card-title">Campaign Timeline</div>
                  {(strategy.timeline || []).map((t, i) => (
                    <div key={i} className="timeline-item">
                      <span className="tl-week">Wk {t.weeks}</span>
                      <div>
                        <div className="tl-desc">{t.desc}</div>
                        <span className="tl-phase">{t.phase}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Impact */}
                <div className="s-card">
                  <div className="s-card-title">Expected Impact</div>
                  <div className="metric-row"><span className="metric-label">Est. Reach</span><span className="metric-val">{strategy.estimatedReach}</span></div>
                  <div className="metric-row"><span className="metric-label">Expected CTR</span><span className="metric-val">{strategy.expectedCTR}</span></div>
                  <div className="metric-row"><span className="metric-label">Conversions</span><span className="metric-val">{strategy.expectedConversions}</span></div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="action-row">
                <button className="btn btn-primary" onClick={saveCampaign}>
                  {saved ? "✓ Saved" : "◈ Save Campaign"}
                </button>
                <button className="btn btn-ghost" onClick={() => setStrategy(null)}>
                  ✎ Edit Campaign
                </button>
                {/* ↓↓↓ CHANGE 2: THIS BUTTON NAVIGATES TO PAGE 2 ↓↓↓ */}
                <button
                  className="btn btn-outline"
                  onClick={() =>
                    router.push(
                      `/campaign/ad-generator?campaign=${encodeURIComponent(form.name)}&brand=${encodeURIComponent(form.brand)}`
                    )
                  }
                >
                  → Ad Content Generator
                </button>
              </div>
            </div>
          </div>
        )}

        {strategy?.error && (
          <div className="section" style={{ textAlign: "center", padding: "40px" }}>
            <p style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--text-muted)" }}>
              Could not generate strategy. Please check your API key or try again.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
