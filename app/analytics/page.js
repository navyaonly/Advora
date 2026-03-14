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
    --accent:#c8ff00; --accent-dim:rgba(200,255,0,0.07); --accent-mid:rgba(200,255,0,0.13);
    --text:#f0f0f0; --text-muted:#555; --text-sub:#888;
    --mono:'DM Mono',monospace; --sans:'Syne',sans-serif; --r:2px;
    --green:#c8ff00; --yellow:#ffd900; --red:#ff4d4d; --blue:#4db8ff;
  }
  body { background:var(--bg); color:var(--text); font-family:var(--sans); min-height:100vh; -webkit-font-smoothing:antialiased; }
  .page { max-width:1080px; margin:0 auto; padding:40px 24px 100px; }

  /* NAV */
  .nav-bar { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:36px; flex-wrap:wrap; gap:12px; }
  .nav-left { display:flex; align-items:center; gap:8px; font-family:var(--mono); font-size:10px; color:var(--text-muted); letter-spacing:.08em; flex-wrap:wrap; }
  .nav-left span { color:var(--text-sub); }
  .nav-left .sep { color:var(--border-bright); }
  .nav-back { display:inline-flex; align-items:center; gap:6px; font-family:var(--mono); font-size:10px; color:var(--text-muted); border:1px solid var(--border); border-radius:var(--r); padding:5px 12px; transition:all .15s; cursor:pointer; background:transparent; }
  .nav-back:hover { border-color:var(--text-muted); color:var(--text); }
  .nav-right { display:flex; align-items:center; gap:8px; }
  .time-pill { display:flex; border:1px solid var(--border-bright); border-radius:var(--r); overflow:hidden; }
  .time-btn { font-family:var(--mono); font-size:10px; padding:5px 12px; color:var(--text-muted); cursor:pointer; transition:all .15s; background:transparent; border:none; }
  .time-btn:hover { color:var(--text); }
  .time-btn.active { background:var(--accent); color:#000; font-weight:500; }

  /* HEADER */
  .header { margin-bottom:32px; display:flex; align-items:flex-start; justify-content:space-between; flex-wrap:wrap; gap:16px; }
  .header-left {}
  .header-label { font-family:var(--mono); font-size:10px; letter-spacing:.18em; color:var(--accent); text-transform:uppercase; margin-bottom:10px; display:flex; align-items:center; gap:10px; }
  .header-label::before { content:''; display:inline-block; width:20px; height:1px; background:var(--accent); }
  .header h1 { font-size:clamp(22px,3vw,30px); font-weight:800; letter-spacing:-.03em; line-height:1.1; margin-bottom:6px; }
  .header p { font-size:12px; color:var(--text-sub); font-family:var(--mono); }
  .live-badge { display:inline-flex; align-items:center; gap:6px; font-family:var(--mono); font-size:10px; padding:5px 12px; border:1px solid rgba(200,255,0,.3); border-radius:999px; color:var(--accent); }
  .live-dot { width:6px; height:6px; border-radius:50%; background:var(--accent); animation:pulse 1.5s ease-in-out infinite; }
  @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(.8)} }

  /* KPI ROW */
  .kpi-row { display:grid; grid-template-columns:repeat(6,1fr); gap:10px; margin-bottom:16px; }
  @media(max-width:900px){ .kpi-row { grid-template-columns:repeat(3,1fr); } }
  @media(max-width:480px){ .kpi-row { grid-template-columns:repeat(2,1fr); } }
  .kpi { background:var(--surface); border:1px solid var(--border); border-radius:var(--r); padding:16px 14px; cursor:default; transition:border-color .15s; }
  .kpi:hover { border-color:var(--border-bright); }
  .kpi.accent { border-color:rgba(200,255,0,.2); background:var(--accent-dim); }
  .kpi-label { font-family:var(--mono); font-size:9px; letter-spacing:.1em; text-transform:uppercase; color:var(--text-muted); margin-bottom:8px; }
  .kpi-val { font-size:20px; font-weight:800; letter-spacing:-.03em; color:var(--text); font-family:var(--sans); line-height:1; margin-bottom:5px; }
  .kpi.accent .kpi-val { color:var(--accent); }
  .kpi-delta { font-family:var(--mono); font-size:10px; display:flex; align-items:center; gap:4px; }
  .delta-up { color:#c8ff00; }
  .delta-down { color:#ff4d4d; }
  .delta-neutral { color:var(--text-muted); }

  /* GRID LAYOUT */
  .dashboard-grid { display:grid; grid-template-columns:2fr 1fr; gap:14px; margin-bottom:14px; }
  .dashboard-grid.three { grid-template-columns:1fr 1fr 1fr; }
  .dashboard-grid.two { grid-template-columns:1fr 1fr; }
  @media(max-width:760px){ .dashboard-grid,.dashboard-grid.three,.dashboard-grid.two { grid-template-columns:1fr; } }

  /* CARDS */
  .card { background:var(--surface); border:1px solid var(--border); border-radius:var(--r); overflow:hidden; }
  .card.full { grid-column:1/-1; }
  .card-head { padding:14px 18px; border-bottom:1px solid var(--border); display:flex; align-items:center; justify-content:space-between; }
  .card-title { font-family:var(--mono); font-size:9px; letter-spacing:.12em; text-transform:uppercase; color:var(--accent); }
  .card-sub { font-family:var(--mono); font-size:10px; color:var(--text-muted); }
  .card-body { padding:18px; }

  /* SPARKLINE / LINE CHART — pure CSS bars */
  .sparkline { display:flex; align-items:flex-end; gap:3px; height:80px; }
  .spark-col { display:flex; flex-direction:column; align-items:center; gap:3px; flex:1; }
  .spark-bar { width:100%; border-radius:1px 1px 0 0; transition:height .8s cubic-bezier(.16,1,.3,1); min-height:2px; }
  .spark-label { font-family:var(--mono); font-size:8px; color:var(--text-muted); white-space:nowrap; }

  /* MULTI-LINE SVG CHART */
  .chart-svg-wrap { width:100%; overflow:hidden; }

  /* PLATFORM TABLE */
  .plat-table { width:100%; border-collapse:collapse; }
  .plat-table th { font-family:var(--mono); font-size:9px; letter-spacing:.1em; text-transform:uppercase; color:var(--text-muted); padding:8px 10px; text-align:left; border-bottom:1px solid var(--border); }
  .plat-table td { font-family:var(--mono); font-size:11px; color:var(--text-sub); padding:10px 10px; border-bottom:1px solid var(--border); vertical-align:middle; }
  .plat-table tr:last-child td { border-bottom:none; }
  .plat-table tr:hover td { background:var(--surface2); }
  .plat-name-cell { display:flex; align-items:center; gap:8px; }
  .plat-ico { width:24px; height:24px; border-radius:50%; background:var(--accent-dim); border:1px solid rgba(200,255,0,.15); display:flex; align-items:center; justify-content:center; font-family:var(--mono); font-size:9px; color:var(--accent); flex-shrink:0; }
  .status-dot { width:6px; height:6px; border-radius:50%; display:inline-block; }
  .status-active { background:#c8ff00; }
  .status-paused { background:#ffd900; }
  .status-ended  { background:#555; }
  .mini-bar-wrap { width:80px; height:4px; background:var(--border-bright); border-radius:999px; overflow:hidden; }
  .mini-bar { height:100%; background:var(--accent); border-radius:999px; transition:width 1s ease; }

  /* ACTIVITY FEED */
  .activity-list { display:flex; flex-direction:column; gap:0; }
  .activity-item { display:flex; align-items:flex-start; gap:12px; padding:12px 0; border-bottom:1px solid var(--border); }
  .activity-item:last-child { border-bottom:none; }
  .activity-icon { width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:11px; flex-shrink:0; margin-top:1px; }
  .activity-icon.green { background:var(--accent-dim); color:var(--accent); }
  .activity-icon.yellow { background:rgba(255,217,0,.08); color:#ffd900; }
  .activity-icon.blue { background:rgba(77,184,255,.08); color:#4db8ff; }
  .activity-icon.red { background:rgba(255,77,77,.08); color:#ff4d4d; }
  .activity-text { flex:1; }
  .activity-main { font-family:var(--mono); font-size:11px; color:var(--text); line-height:1.5; margin-bottom:2px; }
  .activity-main strong { color:var(--accent); font-weight:400; }
  .activity-time { font-family:var(--mono); font-size:10px; color:var(--text-muted); }

  /* CAMPAIGN CARDS */
  .campaigns-list { display:flex; flex-direction:column; gap:10px; }
  .camp-card { display:flex; align-items:center; gap:14px; padding:14px 16px; background:var(--surface2); border:1px solid var(--border); border-radius:var(--r); transition:border-color .15s; cursor:pointer; }
  .camp-card:hover { border-color:var(--border-bright); }
  .camp-card.active-camp { border-color:rgba(200,255,0,.2); }
  .camp-dot { width:8px; height:8px; border-radius:50%; flex-shrink:0; }
  .camp-info { flex:1; }
  .camp-name { font-size:12px; font-weight:600; letter-spacing:-.01em; margin-bottom:3px; }
  .camp-meta { font-family:var(--mono); font-size:10px; color:var(--text-muted); }
  .camp-stat { text-align:right; }
  .camp-stat-val { font-family:var(--mono); font-size:13px; color:var(--accent); font-weight:500; }
  .camp-stat-label { font-family:var(--mono); font-size:9px; color:var(--text-muted); }

  /* DONUT */
  .donut-row { display:flex; align-items:center; gap:16px; flex-wrap:wrap; }
  .donut-legend { display:flex; flex-direction:column; gap:8px; }
  .d-leg-item { display:flex; align-items:center; gap:8px; font-family:var(--mono); font-size:11px; color:var(--text-sub); }
  .d-leg-dot { width:8px; height:8px; border-radius:50%; flex-shrink:0; }

  /* ACTION ROW */
  .action-row { display:flex; gap:10px; margin-top:24px; flex-wrap:wrap; }
  .btn { padding:11px 22px; border-radius:var(--r); font-family:var(--sans); font-size:12px; font-weight:600; letter-spacing:.04em; text-transform:uppercase; cursor:pointer; transition:all .15s; border:1px solid; display:flex; align-items:center; gap:7px; }
  .btn-primary { background:var(--accent); color:#000; border-color:var(--accent); }
  .btn-primary:hover { background:#d4ff1a; }
  .btn-ghost { background:transparent; color:var(--text-sub); border-color:var(--border-bright); }
  .btn-ghost:hover { border-color:var(--text-muted); color:var(--text); }
  .btn-outline { background:transparent; color:var(--accent); border-color:var(--accent); }
  .btn-outline:hover { background:var(--accent-dim); }

  /* SECTION DIVIDER */
  .sec-divider { height:1px; background:var(--border); margin:8px 0 16px; }

  /* LOADING STATE */
  .loading-wrap { display:flex; align-items:center; justify-content:center; flex-direction:column; gap:14px; padding:60px 0; }
  .loading-spinner { width:28px; height:28px; border:2px solid var(--border-bright); border-top-color:var(--accent); border-radius:50%; animation:spin .7s linear infinite; }
  @keyframes spin { to{transform:rotate(360deg)} }
  .loading-text { font-family:var(--mono); font-size:11px; color:var(--text-muted); }

  /* TOOLTIP */
  .tooltip-wrap { position:relative; display:inline-flex; }
  .tooltip-wrap:hover .tooltip { opacity:1; transform:translateY(-4px); }
  .tooltip { position:absolute; bottom:calc(100% + 6px); left:50%; transform:translateX(-50%) translateY(0); background:#1e1e1e; border:1px solid var(--border-bright); border-radius:var(--r); padding:4px 8px; font-family:var(--mono); font-size:10px; color:var(--text); white-space:nowrap; opacity:0; pointer-events:none; transition:all .15s; z-index:10; }
`;

/* ─────────────────────────────────────────
   MOCK DATA + HELPERS
───────────────────────────────────────── */
const WEEKS  = ["W1","W2","W3","W4","W5","W6","W7","W8"];
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun"];
const P_ICONS = { google:"G", instagram:"◎", facebook:"f", linkedin:"in", youtube:"▶", twitter:"✕" };

function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

function generateAnalytics(period) {
  const mul = period === "7d" ? 0.25 : period === "30d" ? 1 : period === "90d" ? 3 : 0.5;
  return {
    totalReach:      `${(84 * mul).toFixed(0)}K`,
    totalClicks:     `${(3.2 * mul).toFixed(1)}K`,
    totalConversions:`${(775 * mul).toFixed(0)}`,
    avgCTR:          "3.8%",
    avgCPC:          "$0.42",
    totalSpend:      `$${(1240 * mul).toFixed(0)}`,
    roiActual:       "218%",
    engagementRate:  "6.1%",
    reachDelta:  "+12.4%",
    clicksDelta: "+8.7%",
    convDelta:   "+15.2%",
    ctrDelta:    "+0.3%",
    cpcDelta:    "-$0.05",
    spendDelta:  `+$${(120 * mul).toFixed(0)}`,
    roiDelta:    "+24%",
    engDelta:    "+1.2%",
    weeklyReach:    WEEKS.map(() => rand(6000, 18000)),
    weeklyClicks:   WEEKS.map(() => rand(200, 600)),
    weeklyConv:     WEEKS.map(() => rand(50, 200)),
    weeklySpend:    WEEKS.map(() => rand(100, 400)),
    platformData: [
      { name:"Instagram",  icon:"◎",  status:"active", reach:"38K", clicks:"1.4K", ctr:"3.7%",  conv:"312", spend:"$480", score:88 },
      { name:"Google Ads", icon:"G",  status:"active", reach:"26K", clicks:"1.1K", ctr:"4.2%",  conv:"298", spend:"$520", score:82 },
      { name:"YouTube",    icon:"▶",  status:"active", reach:"14K", clicks:"420",  ctr:"3.0%",  conv:"98",  spend:"$180", score:74 },
      { name:"LinkedIn",   icon:"in", status:"paused", reach:"6K",  clicks:"280",  ctr:"4.7%",  conv:"67",  spend:"$60",  score:68 },
    ],
    activeCampaigns: [
      { name:"Summer Launch 2025",     platform:"Instagram · Google", status:"active", kpi:"3.8% CTR",  color:"#c8ff00" },
      { name:"Fitness App Promotion",  platform:"YouTube · Facebook", status:"active", kpi:"218% ROI",  color:"#4db8ff" },
      { name:"B2B SaaS Outreach",      platform:"LinkedIn",           status:"paused", kpi:"4.7% CTR",  color:"#ffd900" },
    ],
    channelSplit: [
      { label:"Instagram",  pct:45, color:"#c8ff00" },
      { label:"Google Ads", pct:31, color:"#4db8ff" },
      { label:"YouTube",    pct:16, color:"#ffd900" },
      { label:"LinkedIn",   pct:8,  color:"#888" },
    ],
    activityFeed: [
      { icon:"◈", type:"green",  main:"<strong>Instagram</strong> campaign hit 38K reach milestone",  time:"2 min ago" },
      { icon:"▲", type:"green",  main:"CTR increased to <strong>4.2%</strong> on Google Ads",          time:"18 min ago" },
      { icon:"⚠", type:"yellow", main:"LinkedIn campaign <strong>paused</strong> — budget limit hit",  time:"1 hr ago" },
      { icon:"◉", type:"blue",   main:"275 new <strong>conversions</strong> recorded today",           time:"3 hr ago" },
      { icon:"↓", type:"red",    main:"YouTube CPC increased by <strong>$0.08</strong>",               time:"5 hr ago" },
      { icon:"✓", type:"green",  main:"Ad creative A/B test <strong>completed</strong>",               time:"Yesterday" },
    ],
  };
}

/* ─────────────────────────────────────────
   SPARKLINE BAR CHART
───────────────────────────────────────── */
function SparkBars({ data, color = "#c8ff00", ready }) {
  const max = Math.max(...data);
  return (
    <div className="sparkline">
      {data.map((v, i) => (
        <div key={i} className="spark-col">
          <div
            className="spark-bar"
            style={{
              height: ready ? `${(v / max) * 72}px` : "2px",
              background: i === data.length - 1 ? color : `${color}55`,
              transition: `height ${0.5 + i * 0.06}s cubic-bezier(.16,1,.3,1)`,
            }}
          />
          <span className="spark-label">{WEEKS[i]}</span>
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────
   SVG LINE CHART
───────────────────────────────────────── */
function LineChart({ datasets, labels, ready }) {
  const W = 520, H = 120, PAD = 12;
  const all = datasets.flatMap(d => d.data);
  const max = Math.max(...all) * 1.1;
  const min = 0;
  const points = (data) => data.map((v, i) => {
    const x = PAD + (i / (data.length - 1)) * (W - PAD * 2);
    const y = ready ? H - PAD - ((v - min) / (max - min)) * (H - PAD * 2) : H - PAD;
    return [x, y];
  });
  const pathD = (pts) => pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");

  return (
    <div className="chart-svg-wrap">
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width:"100%", height:H }}>
        {datasets.map((ds, di) => {
          const pts = points(ds.data);
          return (
            <g key={di}>
              <path d={pathD(pts)} fill="none" stroke={ds.color} strokeWidth={1.5}
                strokeLinecap="round" strokeLinejoin="round"
                style={{ transition:"all 1s cubic-bezier(.16,1,.3,1)", opacity: ready ? 1 : 0 }} />
              {pts.map((p, i) => (
                <circle key={i} cx={p[0]} cy={p[1]} r={3} fill={ds.color}
                  style={{ transition:`all ${0.8 + i * 0.05}s ease`, opacity: ready ? 1 : 0 }} />
              ))}
            </g>
          );
        })}
        {labels.map((l, i) => (
          <text key={i} x={PAD + (i / (labels.length - 1)) * (W - PAD * 2)} y={H - 1}
            textAnchor="middle" fill="#555" fontSize="8" fontFamily="DM Mono">{l}</text>
        ))}
      </svg>
    </div>
  );
}

/* ─────────────────────────────────────────
   DONUT CHART
───────────────────────────────────────── */
function DonutChart({ slices, ready }) {
  const r = 44, cx = 56, cy = 56, stroke = 14;
  const circ = 2 * Math.PI * r;
  let cumOffset = 0;
  return (
    <svg width={112} height={112} viewBox="0 0 112 112">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1e1e1e" strokeWidth={stroke} />
      {slices.map((s, i) => {
        const dash = ready ? (s.pct / 100) * circ : 0;
        const offset = -(cumOffset / 100) * circ;
        cumOffset += s.pct;
        return (
          <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={s.color}
            strokeWidth={stroke} strokeDasharray={`${dash} ${circ}`}
            strokeDashoffset={offset} strokeLinecap="butt"
            transform={`rotate(-90 ${cx} ${cy})`}
            style={{ transition:`stroke-dasharray 1s ${i * 0.15}s ease` }} />
        );
      })}
      <text x={cx} y={cy-4}  textAnchor="middle" fill="#f0f0f0" fontSize="11" fontFamily="Syne" fontWeight="800">Budget</text>
      <text x={cx} y={cy+9}  textAnchor="middle" fill="#555"    fontSize="8"  fontFamily="DM Mono">Split</text>
    </svg>
  );
}

/* ─────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────── */
export default function AnalyticsDashboard() {
  const router       = useRouter();
  const searchParams = useSearchParams();
  const campaignName = searchParams.get("campaign") || "All Campaigns";
  const brandName    = searchParams.get("brand")    || "";

  const [period,   setPeriod]   = useState("30d");
  const [loading,  setLoading]  = useState(true);
  const [data,     setData]     = useState(null);
  const [ready,    setReady]    = useState(false);

  /* simulate data load */
  useEffect(() => {
    setLoading(true);
    setReady(false);
    const t = setTimeout(() => {
      setData(generateAnalytics(period));
      setLoading(false);
      setTimeout(() => setReady(true), 100);
    }, 900);
    return () => clearTimeout(t);
  }, [period]);

  const d = data;

  return (
    <>
      <style>{FONTS + CSS}</style>
      <div className="page">

        {/* NAV */}
        <div className="nav-bar">
          <div className="nav-left">
            <button className="nav-back" onClick={() => window.history.back()}>← Back</button>
            <span className="sep" style={{ marginLeft:8 }}>›</span>
            <span>Dashboard</span>
            <span className="sep">›</span>
            <span style={{ color:"var(--text)" }}>Analytics</span>
          </div>
          <div className="nav-right">
            <div className="time-pill">
              {["7d","30d","90d"].map(p => (
                <button key={p} className={`time-btn ${period === p ? "active" : ""}`} onClick={() => setPeriod(p)}>
                  {p === "7d" ? "7 Days" : p === "30d" ? "30 Days" : "90 Days"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* HEADER */}
        <div className="header">
          <div className="header-left">
            <div className="header-label">Page 6 — Analytics Dashboard</div>
            <h1>Campaign Analytics<br />& Performance</h1>
            <p style={{ marginTop:6 }}>
              {campaignName}{brandName ? ` · ${brandName}` : ""} · Last {period === "7d" ? "7 days" : period === "30d" ? "30 days" : "90 days"}
            </p>
          </div>
          <div className="live-badge">
            <span className="live-dot" />
            Live Data
          </div>
        </div>

        {loading ? (
          <div className="loading-wrap">
            <div className="loading-spinner" />
            <p className="loading-text">Loading analytics…</p>
          </div>
        ) : d && (
          <>
            {/* ── KPI ROW ── */}
            <div className="kpi-row">
              {[
                { label:"Total Reach",      val:d.totalReach,       delta:d.reachDelta,  up:true  },
                { label:"Total Clicks",     val:d.totalClicks,      delta:d.clicksDelta, up:true  },
                { label:"Conversions",      val:d.totalConversions, delta:d.convDelta,   up:true  },
                { label:"Avg CTR",          val:d.avgCTR,           delta:d.ctrDelta,    up:true  },
                { label:"Avg CPC",          val:d.avgCPC,           delta:d.cpcDelta,    up:false },
                { label:"ROI",              val:d.roiActual,        delta:d.roiDelta,    up:true, accent:true },
              ].map((k, i) => (
                <div key={i} className={`kpi ${k.accent ? "accent" : ""}`}>
                  <div className="kpi-label">{k.label}</div>
                  <div className="kpi-val">{k.val}</div>
                  <div className={`kpi-delta ${k.up ? "delta-up" : "delta-down"}`}>
                    {k.up ? "▲" : "▼"} {k.delta}
                  </div>
                </div>
              ))}
            </div>

            {/* ── REACH TREND + ACTIVITY ── */}
            <div className="dashboard-grid" style={{ marginBottom:14 }}>

              {/* Reach over time */}
              <div className="card">
                <div className="card-head">
                  <span className="card-title">Reach Over Time</span>
                  <span className="card-sub">Weekly impressions</span>
                </div>
                <div className="card-body">
                  <SparkBars data={d.weeklyReach} color="#c8ff00" ready={ready} />
                </div>
              </div>

              {/* Activity Feed */}
              <div className="card">
                <div className="card-head">
                  <span className="card-title">Activity Feed</span>
                  <span className="card-sub">Recent events</span>
                </div>
                <div className="card-body" style={{ padding:"0 18px" }}>
                  <div className="activity-list">
                    {d.activityFeed.map((a, i) => (
                      <div key={i} className="activity-item">
                        <div className={`activity-icon ${a.type}`}>{a.icon}</div>
                        <div className="activity-text">
                          <div className="activity-main" dangerouslySetInnerHTML={{ __html: a.main }} />
                          <div className="activity-time">{a.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ── MULTI-LINE TREND + BUDGET DONUT ── */}
            <div className="dashboard-grid" style={{ marginBottom:14 }}>

              {/* Clicks + Conversions trend */}
              <div className="card">
                <div className="card-head">
                  <span className="card-title">Clicks vs Conversions</span>
                  <div style={{ display:"flex", gap:12 }}>
                    <span style={{ fontFamily:"var(--mono)", fontSize:9, color:"#4db8ff", display:"flex", alignItems:"center", gap:5 }}>
                      <span style={{ width:16, height:2, background:"#4db8ff", display:"inline-block", borderRadius:1 }} />Clicks
                    </span>
                    <span style={{ fontFamily:"var(--mono)", fontSize:9, color:"#c8ff00", display:"flex", alignItems:"center", gap:5 }}>
                      <span style={{ width:16, height:2, background:"#c8ff00", display:"inline-block", borderRadius:1 }} />Conversions
                    </span>
                  </div>
                </div>
                <div className="card-body">
                  <LineChart
                    datasets={[
                      { data: d.weeklyClicks, color:"#4db8ff" },
                      { data: d.weeklyConv,   color:"#c8ff00" },
                    ]}
                    labels={WEEKS}
                    ready={ready}
                  />
                </div>
              </div>

              {/* Budget split donut */}
              <div className="card">
                <div className="card-head">
                  <span className="card-title">Budget Split</span>
                  <span className="card-sub">By platform</span>
                </div>
                <div className="card-body">
                  <div className="donut-row">
                    <DonutChart slices={d.channelSplit} ready={ready} />
                    <div className="donut-legend">
                      {d.channelSplit.map((s, i) => (
                        <div key={i} className="d-leg-item">
                          <span className="d-leg-dot" style={{ background:s.color }} />
                          <span style={{ flex:1 }}>{s.label}</span>
                          <span style={{ color:s.color }}>{s.pct}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ── PLATFORM PERFORMANCE TABLE ── */}
            <div className="card" style={{ marginBottom:14 }}>
              <div className="card-head">
                <span className="card-title">Platform Performance Breakdown</span>
                <span className="card-sub">{period} period</span>
              </div>
              <div className="card-body" style={{ padding:0, overflowX:"auto" }}>
                <table className="plat-table">
                  <thead>
                    <tr>
                      <th>Platform</th>
                      <th>Status</th>
                      <th>Reach</th>
                      <th>Clicks</th>
                      <th>CTR</th>
                      <th>Conversions</th>
                      <th>Spend</th>
                      <th>Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.platformData.map((pl, i) => (
                      <tr key={i}>
                        <td>
                          <div className="plat-name-cell">
                            <div className="plat-ico">{pl.icon}</div>
                            {pl.name}
                          </div>
                        </td>
                        <td>
                          <span className={`status-dot status-${pl.status}`} style={{ marginRight:6 }} />
                          {pl.status.charAt(0).toUpperCase() + pl.status.slice(1)}
                        </td>
                        <td style={{ color:"var(--text)" }}>{pl.reach}</td>
                        <td style={{ color:"var(--text)" }}>{pl.clicks}</td>
                        <td style={{ color:"var(--accent)" }}>{pl.ctr}</td>
                        <td style={{ color:"var(--text)" }}>{pl.conv}</td>
                        <td>{pl.spend}</td>
                        <td>
                          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                            <div className="mini-bar-wrap">
                              <div className="mini-bar" style={{ width: ready ? `${pl.score}%` : "0%" }} />
                            </div>
                            <span style={{ color:"var(--accent)", minWidth:24 }}>{pl.score}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* ── SPEND TREND + ACTIVE CAMPAIGNS ── */}
            <div className="dashboard-grid" style={{ marginBottom:14 }}>

              {/* Spend trend */}
              <div className="card">
                <div className="card-head">
                  <span className="card-title">Weekly Spend</span>
                  <span className="card-sub">Total: {d.totalSpend}</span>
                </div>
                <div className="card-body">
                  <SparkBars data={d.weeklySpend} color="#4db8ff" ready={ready} />
                </div>
              </div>

              {/* Active campaigns */}
              <div className="card">
                <div className="card-head">
                  <span className="card-title">Active Campaigns</span>
                  <span className="card-sub">{d.activeCampaigns.filter(c => c.status === "active").length} running</span>
                </div>
                <div className="card-body">
                  <div className="campaigns-list">
                    {d.activeCampaigns.map((c, i) => (
                      <div key={i} className={`camp-card ${c.status === "active" ? "active-camp" : ""}`}>
                        <span className="camp-dot" style={{ background: c.status === "active" ? "#c8ff00" : "#ffd900" }} />
                        <div className="camp-info">
                          <div className="camp-name">{c.name}</div>
                          <div className="camp-meta">{c.platform} · {c.status}</div>
                        </div>
                        <div className="camp-stat">
                          <div className="camp-stat-val">{c.kpi}</div>
                          <div className="camp-stat-label">performance</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="action-row">
              <button className="btn btn-primary"
                onClick={() => router.push(`/campaign/create`)}>
                ◈ New Campaign
              </button>
              <button className="btn btn-ghost"
                onClick={() => setPeriod("30d")}>
                ↺ Refresh Data
              </button>
              <button className="btn btn-outline"
                onClick={() => router.push(`/campaign/platform-recommendation?campaign=${encodeURIComponent(campaignName)}&brand=${encodeURIComponent(brandName)}`)}>
                → Platform Recommendation
              </button>
            </div>
          </>
        )}

      </div>
    </>
  );
}
