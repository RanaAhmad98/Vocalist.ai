import { useState, useEffect, useRef } from "react";

// ─── Design tokens ────────────────────────────────────────────────────────────
const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Clash+Display:wght@400;500;600;700&family=Cabinet+Grotesk:wght@300;400;500;600;700&display=swap');
`;

const CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #06080f;
    --bg2: #0c0f1a;
    --bg3: #111627;
    --card: rgba(255,255,255,0.04);
    --border: rgba(255,255,255,0.08);
    --border2: rgba(255,255,255,0.14);
    --accent: #4f8eff;
    --accent2: #7c5cfc;
    --accent3: #00e5c0;
    --text: #f0f4ff;
    --text2: #8b95b0;
    --text3: #4a5270;
    --glow: rgba(79,142,255,0.18);
    --glow2: rgba(124,92,252,0.15);
    --red: #ff5b7e;
    --amber: #ffb547;
    --green: #00e5c0;
  }
  .light {
    --bg: #f2f5ff;
    --bg2: #e8eeff;
    --bg3: #ffffff;
    --card: rgba(255,255,255,0.8);
    --border: rgba(0,0,0,0.08);
    --border2: rgba(0,0,0,0.14);
    --text: #0d1230;
    --text2: #4a5580;
    --text3: #8b95b0;
    --glow: rgba(79,142,255,0.1);
    --glow2: rgba(124,92,252,0.08);
  }
  body { font-family: 'Cabinet Grotesk', sans-serif; background: var(--bg); color: var(--text); min-height: 100vh; overflow-x: hidden; }
  h1,h2,h3,h4 { font-family: 'Clash Display', sans-serif; }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: var(--bg2); }
  ::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 3px; }

  /* Keyframes */
  @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:none; } }
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
  @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:.4; } }
  @keyframes shimmer { 0% { background-position: -400px 0; } 100% { background-position: 400px 0; } }
  @keyframes float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-12px); } }
  @keyframes spin { to { transform:rotate(360deg); } }
  @keyframes wave { 0%,100% { height:8px; } 50% { height:28px; } }
  @keyframes glow-pulse { 0%,100% { box-shadow:0 0 20px var(--glow); } 50% { box-shadow:0 0 40px var(--glow),0 0 60px var(--glow2); } }

  .fade-up { animation: fadeUp .6s ease both; }
  .fade-in { animation: fadeIn .4s ease both; }
  .float { animation: float 4s ease-in-out infinite; }
  .glow-pulse { animation: glow-pulse 3s ease-in-out infinite; }

  /* Glassmorphism card */
  .glass {
    background: var(--card);
    backdrop-filter: blur(20px);
    border: 1px solid var(--border);
    border-radius: 16px;
  }
  .glass:hover { border-color: var(--border2); }

  /* Gradient text */
  .grad { background: linear-gradient(135deg, var(--accent), var(--accent2), var(--accent3)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }

  /* Buttons */
  .btn {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 10px 22px; border-radius: 10px; border: none; cursor: pointer;
    font-family: 'Cabinet Grotesk', sans-serif; font-weight: 600; font-size: 14px;
    transition: all .2s ease; letter-spacing: 0.01em;
  }
  .btn-primary {
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    color: #fff;
    box-shadow: 0 4px 20px rgba(79,142,255,0.3);
  }
  .btn-primary:hover { transform:translateY(-2px); box-shadow: 0 8px 30px rgba(79,142,255,0.4); }
  .btn-ghost { background: var(--card); color: var(--text); border: 1px solid var(--border); }
  .btn-ghost:hover { border-color: var(--accent); color: var(--accent); }
  .btn-danger { background: rgba(255,91,126,0.15); color: var(--red); border: 1px solid rgba(255,91,126,0.3); }

  /* Nav */
  .nav { position:fixed; top:0; left:0; right:0; z-index:100; padding:0 32px; height:64px; display:flex; align-items:center; justify-content:space-between; background:rgba(6,8,15,0.8); backdrop-filter:blur(20px); border-bottom:1px solid var(--border); }
  .light .nav { background:rgba(242,245,255,0.85); }
  .nav-logo { font-family:'Clash Display',sans-serif; font-size:22px; font-weight:700; display:flex; align-items:center; gap:8px; }
  .nav-links { display:flex; align-items:center; gap:8px; }

  /* Sidebar */
  .sidebar { position:fixed; left:0; top:64px; bottom:0; width:240px; background:var(--bg2); border-right:1px solid var(--border); padding:20px 12px; display:flex; flex-direction:column; gap:4px; overflow-y:auto; z-index:50; }
  .sidebar-item { display:flex; align-items:center; gap:10px; padding:10px 14px; border-radius:10px; cursor:pointer; font-size:14px; font-weight:500; color:var(--text2); transition:all .15s; }
  .sidebar-item:hover { background:var(--card); color:var(--text); }
  .sidebar-item.active { background:linear-gradient(135deg,rgba(79,142,255,0.15),rgba(124,92,252,0.1)); color:var(--accent); border:1px solid rgba(79,142,255,0.2); }
  .sidebar-label { font-size:11px; font-weight:600; color:var(--text3); text-transform:uppercase; letter-spacing:.08em; padding:8px 14px 4px; }

  /* Main content */
  .main { margin-left:240px; margin-top:64px; padding:32px; min-height:calc(100vh - 64px); }

  /* Stats card */
  .stat-card { padding:24px; display:flex; flex-direction:column; gap:8px; position:relative; overflow:hidden; }
  .stat-card::before { content:''; position:absolute; top:0; left:0; right:0; height:2px; background:linear-gradient(90deg,var(--accent),var(--accent2)); }

  /* Meeting card */
  .meeting-card { padding:20px; display:grid; grid-template-columns:1fr auto; gap:12px; align-items:start; cursor:pointer; transition:transform .2s; }
  .meeting-card:hover { transform:translateY(-2px); }

  /* Badge */
  .badge { display:inline-flex; align-items:center; gap:4px; padding:3px 10px; border-radius:999px; font-size:11px; font-weight:600; }
  .badge-blue { background:rgba(79,142,255,0.15); color:var(--accent); }
  .badge-purple { background:rgba(124,92,252,0.15); color:var(--accent2); }
  .badge-green { background:rgba(0,229,192,0.15); color:var(--accent3); }
  .badge-amber { background:rgba(255,181,71,0.15); color:var(--amber); }
  .badge-red { background:rgba(255,91,126,0.15); color:var(--red); }

  /* Upload zone */
  .upload-zone { border:2px dashed var(--border2); border-radius:16px; padding:48px; display:flex; flex-direction:column; align-items:center; gap:16px; cursor:pointer; transition:all .2s; }
  .upload-zone:hover, .upload-zone.drag { border-color:var(--accent); background:rgba(79,142,255,0.05); }

  /* Wave bars (recording indicator) */
  .wave-bar { width:4px; background:var(--accent); border-radius:2px; animation:wave .8s ease-in-out infinite; }

  /* Progress bar */
  .progress-bar { height:6px; border-radius:3px; background:var(--bg3); overflow:hidden; }
  .progress-fill { height:100%; border-radius:3px; background:linear-gradient(90deg,var(--accent),var(--accent2)); transition:width .3s ease; }

  /* Tab */
  .tab { padding:8px 18px; border-radius:8px; cursor:pointer; font-size:14px; font-weight:500; color:var(--text2); transition:all .15s; border:1px solid transparent; }
  .tab.active { background:linear-gradient(135deg,rgba(79,142,255,0.15),rgba(124,92,252,0.1)); color:var(--accent); border-color:rgba(79,142,255,0.2); }
  .tab:hover:not(.active) { color:var(--text); background:var(--card); }

  /* Input */
  .input { width:100%; background:var(--bg3); border:1px solid var(--border); border-radius:10px; padding:11px 16px; color:var(--text); font-family:'Cabinet Grotesk',sans-serif; font-size:14px; outline:none; transition:border .15s; }
  .input:focus { border-color:var(--accent); }
  .input::placeholder { color:var(--text3); }

  /* Transcript line */
  .transcript-line { display:flex; gap:14px; padding:12px 0; border-bottom:1px solid var(--border); }
  .speaker-dot { width:32px; height:32px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:700; flex-shrink:0; margin-top:2px; }

  /* Pricing card */
  .pricing-card { padding:32px; display:flex; flex-direction:column; gap:16px; position:relative; overflow:hidden; }
  .pricing-card.featured::after { content:'Most Popular'; position:absolute; top:16px; right:-24px; background:linear-gradient(135deg,var(--accent),var(--accent2)); color:#fff; font-size:10px; font-weight:700; padding:4px 36px; transform:rotate(35deg); letter-spacing:.08em; }

  /* Chart bars */
  .chart-bar { flex:1; display:flex; flex-direction:column; align-items:center; gap:6px; cursor:pointer; }
  .chart-bar-fill { width:100%; border-radius:6px 6px 0 0; background:linear-gradient(180deg,var(--accent),var(--accent2)); transition:height .4s ease; min-width:20px; }

  /* Notification dot */
  .notif-dot { width:8px; height:8px; border-radius:50%; background:var(--red); }

  /* Mobile nav */
  @media(max-width:768px) {
    .sidebar { display:none; }
    .main { margin-left:0; padding:16px; }
    .nav { padding:0 16px; }
  }
  @media(max-width:640px) {
    .stats-grid { grid-template-columns:1fr 1fr !important; }
  }
`;

// ─── Icons (inline SVG) ───────────────────────────────────────────────────────
const Icon = ({ name, size = 18, color = "currentColor" }) => {
  const icons = {
    mic: <><path d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></>,
    upload: <><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></>,
    dashboard: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></>,
    meeting: <><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
    search: <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>,
    logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>,
    star: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>,
    users: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
    bot: <><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M12 2v9"/><circle cx="12" cy="5" r="3"/><path d="M9 17h.01M15 17h.01"/></>,
    check: <polyline points="20 6 9 17 4 12"/>,
    clock: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></>,
    moon: <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>,
    sun: <><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></>,
    chart: <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>,
    play: <><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></>,
    tag: <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></>,
    bell: <><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></>,
    zap: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>,
    mail: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>,
    grid: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></>,
    plus: <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
    arrow: <><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></>,
    globe: <><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></>,
    credit: <><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></>,
    eye: <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
    x: <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
};

// ─── Mock data ────────────────────────────────────────────────────────────────
const MEETINGS = [
  { id: 1, title: "Q2 Product Roadmap Review", date: "May 6, 2026", duration: "52 min", speakers: 4, status: "processed", type: "zoom", summary: "Team reviewed Q2 milestones, discussed feature prioritization for the mobile app, and aligned on sprint goals for the next 6 weeks.", keyPoints: ["Mobile app launch pushed to July 15", "Design system v2 approved for development", "API rate limits to be addressed in Sprint 14", "User research sessions scheduled for end of May"], actionItems: [{ task: "Finalize mobile wireframes", owner: "Sarah K.", due: "May 12", priority: "high" }, { task: "Update API documentation", owner: "David L.", due: "May 10", priority: "medium" }, { task: "Schedule user interviews", owner: "Maria R.", due: "May 9", priority: "high" }, { task: "Review Sprint 13 retro notes", owner: "James T.", due: "May 8", priority: "low" }], transcript: [{ speaker: "Alex M.", color: "#4f8eff", time: "0:00", text: "Good morning everyone, let's get started with the Q2 roadmap review. I'll share my screen with the current milestone tracker." }, { speaker: "Sarah K.", color: "#7c5cfc", time: "2:14", text: "Thanks Alex. Before we dive in, I wanted to flag that the mobile design system needs a final sign-off before we can proceed with development." }, { speaker: "David L.", color: "#00e5c0", time: "4:32", text: "I've been working on the API documentation — should be ready by end of week. We also need to discuss the rate limiting issue that came up in staging." }, { speaker: "Maria R.", color: "#ffb547", time: "8:11", text: "User research is critical here. I've drafted an interview guide — can we get 5 participants lined up before the end of May?" }] },
  { id: 2, title: "Investor Update Call — Series A", date: "May 4, 2026", duration: "38 min", speakers: 3, status: "processed", type: "google-meet", summary: "Monthly investor update covering growth metrics, burn rate, and upcoming fundraise timeline.", keyPoints: ["MRR grew 18% month-over-month", "Runway extended to 14 months", "Series A targeting $8M at $40M valuation", "Two lead investors confirmed interest"], actionItems: [{ task: "Send updated cap table", owner: "CEO", due: "May 7", priority: "high" }, { task: "Prepare data room", owner: "CFO", due: "May 14", priority: "high" }], transcript: [{ speaker: "CEO", color: "#4f8eff", time: "0:00", text: "Welcome everyone. Excited to share some strong numbers this month." }, { speaker: "Investor A", color: "#7c5cfc", time: "3:20", text: "The 18% MoM growth is impressive. What's driving that?" }, { speaker: "CEO", color: "#4f8eff", time: "4:10", text: "Primarily our new self-serve onboarding flow. Conversion went from 8% to 14%." }] },
  { id: 3, title: "Design System Sprint Planning", date: "May 2, 2026", duration: "29 min", speakers: 5, status: "processed", type: "zoom", summary: "Sprint planning for the new design system, component library scope defined.", keyPoints: ["15 components in scope for Sprint 1", "Storybook integration required", "Token system to follow Figma variables"], actionItems: [{ task: "Set up Storybook", owner: "Dev Team", due: "May 5", priority: "medium" }], transcript: [{ speaker: "Lead Designer", color: "#4f8eff", time: "0:00", text: "Let's map out the component scope for this sprint." }] },
  { id: 4, title: "Customer Success Review", date: "Apr 29, 2026", duration: "44 min", speakers: 3, status: "processed", type: "google-meet", summary: "Monthly customer success metrics and churn analysis.", keyPoints: ["NPS score improved to 68", "Churn rate down 2.3%", "3 enterprise accounts at risk"], actionItems: [{ task: "Schedule QBR with enterprise accounts", owner: "CS Team", due: "May 10", priority: "high" }], transcript: [] },
];

const STATS = [
  { label: "Meetings This Month", value: "24", delta: "+12%", icon: "meeting", color: "var(--accent)" },
  { label: "Hours Transcribed", value: "18.4h", delta: "+8%", icon: "clock", color: "var(--accent2)" },
  { label: "Action Items", value: "47", delta: "+21%", icon: "check", color: "var(--accent3)" },
  { label: "Team Members", value: "8", delta: "+2", icon: "users", color: "var(--amber)" },
];

const PLANS = [
  { name: "Free", price: 0, features: ["5 meetings/month", "60 min per meeting", "Basic transcription", "Summary & key points", "Export TXT"], cta: "Start Free", variant: "ghost" },
  { name: "Pro", price: 19, features: ["Unlimited meetings", "Unlimited duration", "Advanced AI summaries", "Speaker identification", "Action items & tasks", "Export PDF/DOCX/TXT", "Zoom & Meet integration", "Priority support"], cta: "Start Pro Trial", variant: "primary", featured: true },
  { name: "Team", price: 49, features: ["Everything in Pro", "Up to 20 members", "Team dashboard", "Shared meeting library", "Advanced analytics", "Custom integrations", "SSO / SAML", "Dedicated success manager"], cta: "Contact Sales", variant: "ghost" },
];

const CHART_DATA = [12, 19, 8, 24, 16, 31, 22, 28, 18, 35, 24, 29];
const CHART_LABELS = ["Apr 1", "", "", "Apr 7", "", "", "Apr 14", "", "", "Apr 21", "", "Apr 27"];

// ─── Components ───────────────────────────────────────────────────────────────

function Avatar({ name, color, size = 32 }) {
  const initials = name.split(" ").map(n => n[0]).join("").slice(0, 2);
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: color + "33", border: `1px solid ${color}55`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.35, fontWeight: 700, color, flexShrink: 0 }}>
      {initials}
    </div>
  );
}

function WaveIndicator() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 3, height: 28 }}>
      {[0, 0.15, 0.3, 0.15, 0].map((delay, i) => (
        <div key={i} className="wave-bar" style={{ animationDelay: `${delay}s` }} />
      ))}
    </div>
  );
}

function ProgressBar({ value }) {
  return (
    <div className="progress-bar">
      <div className="progress-fill" style={{ width: `${value}%` }} />
    </div>
  );
}

// ─── Pages ────────────────────────────────────────────────────────────────────

function LandingPage({ onNavigate }) {
  const [hovered, setHovered] = useState(null);
  return (
    <div style={{ minHeight: "100vh", overflowX: "hidden" }}>
      {/* Hero */}
      <div style={{ padding: "100px 32px 80px", maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
        <div className="fade-up" style={{ animationDelay: "0s" }}>
          <div className="badge badge-blue" style={{ marginBottom: 24, fontSize: 12 }}>
            <Icon name="zap" size={12} /> Powered by GPT-4 & Whisper AI
          </div>
        </div>
        <h1 className="fade-up" style={{ fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 700, lineHeight: 1.1, animationDelay: ".1s", marginBottom: 24 }}>
          Your meetings,<br />
          <span className="grad">intelligently captured</span>
        </h1>
        <p className="fade-up" style={{ fontSize: 18, color: "var(--text2)", maxWidth: 560, margin: "0 auto 40px", lineHeight: 1.7, animationDelay: ".2s" }}>
          NoteFlow AI transcribes, summarizes, and extracts action items from every meeting — so your team can focus on what matters.
        </p>
        <div className="fade-up" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", animationDelay: ".3s" }}>
          <button className="btn btn-primary" style={{ fontSize: 15, padding: "13px 28px" }} onClick={() => onNavigate("register")}>
            Start for free <Icon name="arrow" size={16} />
          </button>
          <button className="btn btn-ghost" style={{ fontSize: 15, padding: "13px 28px" }} onClick={() => onNavigate("dashboard")}>
            <Icon name="play" size={16} /> Watch demo
          </button>
        </div>

        {/* Floating dashboard preview */}
        <div className="fade-up float" style={{ marginTop: 64, animationDelay: ".5s", position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 100%, rgba(79,142,255,0.2), transparent 70%)", pointerEvents: "none" }} />
          <div className="glass glow-pulse" style={{ padding: "24px", borderRadius: 20, textAlign: "left", maxWidth: 800, margin: "0 auto" }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
              {["#ff5b7e", "#ffb547", "#00e5c0"].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />)}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 16 }}>
              {STATS.slice(0, 3).map((s, i) => (
                <div key={i} className="glass stat-card" style={{ padding: 16 }}>
                  <div style={{ fontSize: 11, color: "var(--text2)" }}>{s.label}</div>
                  <div style={{ fontSize: 24, fontWeight: 700, fontFamily: "Clash Display" }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: "var(--accent3)" }}>{s.delta}</div>
                </div>
              ))}
            </div>
            <div className="glass" style={{ padding: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10, color: "var(--text2)" }}>Recent Meetings</div>
              {MEETINGS.slice(0, 2).map(m => (
                <div key={m.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{m.title}</div>
                    <div style={{ fontSize: 11, color: "var(--text2)" }}>{m.date} · {m.duration}</div>
                  </div>
                  <div className="badge badge-green">processed</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div style={{ padding: "80px 32px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, marginBottom: 12 }}>Everything your team needs</h2>
          <p style={{ color: "var(--text2)", fontSize: 16 }}>From transcription to action items — all in one place.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {[
            { icon: "mic", title: "AI Transcription", desc: "Whisper AI converts speech to text with 99% accuracy across 50+ languages.", color: "var(--accent)" },
            { icon: "bot", title: "Smart Summaries", desc: "GPT-4 generates concise summaries, key points, and action items automatically.", color: "var(--accent2)" },
            { icon: "users", title: "Speaker ID", desc: "Automatically identifies and labels each speaker throughout the conversation.", color: "var(--accent3)" },
            { icon: "zap", title: "Real-time Mode", desc: "Live transcription during your Zoom or Google Meet calls with instant processing.", color: "var(--amber)" },
            { icon: "download", title: "Export Anywhere", desc: "Export your notes as PDF, DOCX, or TXT. Send summaries via email automatically.", color: "var(--red)" },
            { icon: "globe", title: "Integrations", desc: "Native Zoom, Google Meet, Google Calendar, and Slack integrations.", color: "var(--accent)" },
          ].map((f, i) => (
            <div key={i} className="glass" style={{ padding: "28px", transition: "transform .2s", transform: hovered === i ? "translateY(-4px)" : "none" }}
              onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: f.color + "22", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                <Icon name={f.icon} size={20} color={f.color} />
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
              <p style={{ color: "var(--text2)", fontSize: 14, lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div style={{ padding: "80px 32px", maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, marginBottom: 12 }}>Simple, honest pricing</h2>
          <p style={{ color: "var(--text2)", fontSize: 16 }}>No hidden fees. Cancel anytime.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
          {PLANS.map((p, i) => (
            <div key={i} className={`glass pricing-card ${p.featured ? "featured" : ""}`} style={{ border: p.featured ? "1px solid rgba(79,142,255,0.4)" : undefined }}>
              <div>
                <div className={`badge ${p.featured ? "badge-blue" : "badge-purple"}`} style={{ marginBottom: 12 }}>{p.name}</div>
                <div style={{ fontSize: 40, fontWeight: 700, fontFamily: "Clash Display" }}>${p.price}<span style={{ fontSize: 16, color: "var(--text2)", fontFamily: "Cabinet Grotesk" }}>/mo</span></div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {p.features.map((f, j) => (
                  <div key={j} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 14 }}>
                    <Icon name="check" size={14} color="var(--accent3)" />
                    <span style={{ color: "var(--text2)" }}>{f}</span>
                  </div>
                ))}
              </div>
              <button className={`btn btn-${p.variant}`} style={{ width: "100%", justifyContent: "center" }} onClick={() => onNavigate("register")}>
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ padding: "80px 32px", textAlign: "center" }}>
        <div className="glass" style={{ maxWidth: 600, margin: "0 auto", padding: "56px 40px", background: "linear-gradient(135deg,rgba(79,142,255,0.1),rgba(124,92,252,0.1))", borderColor: "rgba(79,142,255,0.2)" }}>
          <h2 style={{ fontSize: 36, fontWeight: 700, marginBottom: 16 }}>Ready to never miss a detail?</h2>
          <p style={{ color: "var(--text2)", marginBottom: 32 }}>Join 12,000+ teams using NoteFlow AI</p>
          <button className="btn btn-primary" style={{ fontSize: 15, padding: "14px 32px" }} onClick={() => onNavigate("register")}>
            Get started free — no credit card <Icon name="arrow" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

function AuthPage({ mode, onNavigate, onLogin }) {
  const [form, setForm] = useState({ email: "", password: "", name: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 1200);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ position: "fixed", inset: 0, background: "radial-gradient(ellipse at 30% 50%, rgba(79,142,255,0.08), transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(124,92,252,0.06), transparent 60%)", pointerEvents: "none" }} />
      <div className="glass fade-up" style={{ width: "100%", maxWidth: 420, padding: 40 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 28, fontWeight: 700, fontFamily: "Clash Display", marginBottom: 8 }}>
            {mode === "login" ? "Welcome back" : "Create account"}
          </div>
          <div style={{ color: "var(--text2)", fontSize: 14 }}>
            {mode === "login" ? "Sign in to your NoteFlow AI workspace" : "Start capturing smarter meeting notes"}
          </div>
        </div>

        {/* OAuth buttons */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
          {[{ name: "Google", color: "#ea4335" }, { name: "Zoom", color: "#2D8CFF" }].map(p => (
            <button key={p.name} className="btn btn-ghost" style={{ justifyContent: "center", gap: 10 }} onClick={handleSubmit}>
              <div style={{ width: 16, height: 16, borderRadius: "50%", background: p.color }} />
              Continue with {p.name}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
          <span style={{ color: "var(--text3)", fontSize: 12 }}>or</span>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {mode === "register" && (
            <input className="input" placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          )}
          <input className="input" placeholder="Email address" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <input className="input" placeholder="Password" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
          <button className="btn btn-primary" style={{ justifyContent: "center", padding: "13px", marginTop: 4 }} onClick={handleSubmit} disabled={loading}>
            {loading ? <><div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 1s linear infinite" }} /> Processing...</> : (mode === "login" ? "Sign in" : "Create account")}
          </button>
        </div>

        <div style={{ textAlign: "center", marginTop: 20, fontSize: 13, color: "var(--text2)" }}>
          {mode === "login" ? "Don't have an account? " : "Already have an account? "}
          <span style={{ color: "var(--accent)", cursor: "pointer" }} onClick={() => onNavigate(mode === "login" ? "register" : "login")}>
            {mode === "login" ? "Sign up" : "Sign in"}
          </span>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ onNavigate, setSelectedMeeting }) {
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [drag, setDrag] = useState(false);
  const [search, setSearch] = useState("");

  const filteredMeetings = MEETINGS.filter(m =>
    m.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleUpload = () => {
    setUploading(true);
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(p => {
        if (p >= 100) { clearInterval(interval); setTimeout(() => setUploading(false), 800); return 100; }
        return p + 8;
      });
    }, 200);
  };

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 4 }}>Dashboard</h1>
        <p style={{ color: "var(--text2)" }}>Welcome back, Alex. You have 3 meetings this week.</p>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 32 }}>
        {STATS.map((s, i) => (
          <div key={i} className="glass stat-card" style={{ "--accent": s.color }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ fontSize: 12, color: "var(--text2)" }}>{s.label}</div>
              <Icon name={s.icon} size={16} color={s.color} />
            </div>
            <div style={{ fontSize: 30, fontWeight: 700, fontFamily: "Clash Display", color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 12, color: "var(--accent3)" }}>{s.delta} this month</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24, marginBottom: 32 }}>
        {/* Upload */}
        <div className="glass" style={{ padding: 24 }}>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
            <Icon name="upload" size={16} color="var(--accent)" /> Upload Meeting
          </div>
          {uploading ? (
            <div style={{ textAlign: "center", padding: "32px 0" }}>
              <div style={{ marginBottom: 16, display: "flex", justifyContent: "center" }}><WaveIndicator /></div>
              <div style={{ fontSize: 14, marginBottom: 12, color: "var(--text2)" }}>
                {uploadProgress < 40 ? "Uploading file..." : uploadProgress < 75 ? "Transcribing audio..." : uploadProgress < 95 ? "Generating summary..." : "Complete!"}
              </div>
              <ProgressBar value={uploadProgress} />
              <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 8 }}>{uploadProgress}%</div>
            </div>
          ) : (
            <div className={`upload-zone ${drag ? "drag" : ""}`}
              onDragOver={e => { e.preventDefault(); setDrag(true); }}
              onDragLeave={() => setDrag(false)}
              onDrop={e => { e.preventDefault(); setDrag(false); handleUpload(); }}
              onClick={handleUpload}>
              <div style={{ width: 56, height: 56, borderRadius: 16, background: "rgba(79,142,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="upload" size={24} color="var(--accent)" />
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>Drop your meeting file here</div>
                <div style={{ fontSize: 13, color: "var(--text2)" }}>or click to browse · MP4, MP3, WAV, M4A</div>
              </div>
            </div>
          )}
          <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
            <button className="btn btn-ghost" style={{ flex: 1, justifyContent: "center", fontSize: 13 }}>
              <Icon name="zap" size={14} /> Zoom
            </button>
            <button className="btn btn-ghost" style={{ flex: 1, justifyContent: "center", fontSize: 13 }}>
              <Icon name="globe" size={14} /> Google Meet
            </button>
            <button className="btn btn-ghost" style={{ flex: 1, justifyContent: "center", fontSize: 13 }}>
              <Icon name="mic" size={14} /> Record
            </button>
          </div>
        </div>

        {/* Mini chart */}
        <div className="glass" style={{ padding: 24 }}>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4, display: "flex", alignItems: "center", gap: 8 }}>
            <Icon name="chart" size={16} color="var(--accent2)" /> Meeting Activity
          </div>
          <div style={{ fontSize: 12, color: "var(--text2)", marginBottom: 20 }}>Last 30 days</div>
          <div style={{ display: "flex", gap: 4, alignItems: "flex-end", height: 80 }}>
            {CHART_DATA.map((v, i) => {
              const max = Math.max(...CHART_DATA);
              return (
                <div key={i} className="chart-bar">
                  <div className="chart-bar-fill" style={{ height: `${(v / max) * 70}px`, opacity: i === CHART_DATA.length - 1 ? 1 : 0.5 + (i / CHART_DATA.length) * 0.5 }} />
                </div>
              );
            })}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
            <span style={{ fontSize: 10, color: "var(--text3)" }}>Apr 1</span>
            <span style={{ fontSize: 10, color: "var(--text3)" }}>Apr 27</span>
          </div>
          <div style={{ marginTop: 16, padding: "12px", background: "var(--bg3)", borderRadius: 10, textAlign: "center" }}>
            <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "Clash Display", color: "var(--accent)" }}>29</div>
            <div style={{ fontSize: 11, color: "var(--text2)" }}>meetings this month</div>
          </div>
        </div>
      </div>

      {/* Meeting list */}
      <div className="glass" style={{ padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div style={{ fontSize: 15, fontWeight: 700 }}>Recent Meetings</div>
          <div style={{ position: "relative" }}>
            <Icon name="search" size={14} color="var(--text3)" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }} />
            <input className="input" placeholder="Search meetings..." value={search} onChange={e => setSearch(e.target.value)}
              style={{ paddingLeft: 36, width: 220, fontSize: 13 }} />
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {filteredMeetings.map(m => (
            <div key={m.id} className="glass meeting-card" style={{ borderRadius: 12, cursor: "pointer" }}
              onClick={() => { setSelectedMeeting(m); onNavigate("meeting"); }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{m.title}</div>
                  <div className={`badge badge-${m.type === "zoom" ? "blue" : "purple"}`}>{m.type}</div>
                </div>
                <div style={{ fontSize: 12, color: "var(--text2)", display: "flex", gap: 16 }}>
                  <span><Icon name="clock" size={11} /> {m.date}</span>
                  <span>⏱ {m.duration}</span>
                  <span><Icon name="users" size={11} /> {m.speakers} speakers</span>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                <div className="badge badge-green">{m.status}</div>
                <div style={{ display: "flex", gap: 6 }}>
                  {["pdf", "download", "eye"].map(ic => (
                    <button key={ic} className="btn btn-ghost" style={{ padding: "6px", borderRadius: 6 }}>
                      <Icon name={ic} size={13} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MeetingPage({ meeting }) {
  const [tab, setTab] = useState("summary");

  if (!meeting) return <div style={{ padding: 40, color: "var(--text2)" }}>No meeting selected.</div>;

  const tabs = ["summary", "transcript", "action items", "export"];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div className="badge badge-green" style={{ marginBottom: 10 }}>{meeting.type} · {meeting.status}</div>
        <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 6 }}>{meeting.title}</h1>
        <div style={{ display: "flex", gap: 20, fontSize: 13, color: "var(--text2)" }}>
          <span>{meeting.date}</span>
          <span>{meeting.duration}</span>
          <span>{meeting.speakers} speakers</span>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 6, marginBottom: 24, flexWrap: "wrap" }}>
        {tabs.map(t => (
          <div key={t} className={`tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}
            style={{ textTransform: "capitalize" }}>{t}</div>
        ))}
      </div>

      {tab === "summary" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div className="glass" style={{ padding: 24 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text2)", marginBottom: 12, textTransform: "uppercase", letterSpacing: ".06em" }}>AI Summary</div>
            <p style={{ lineHeight: 1.7, color: "var(--text)" }}>{meeting.summary}</p>
          </div>
          <div className="glass" style={{ padding: 24 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text2)", marginBottom: 16, textTransform: "uppercase", letterSpacing: ".06em" }}>Key Points</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {meeting.keyPoints.map((kp, i) => (
                <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", background: "rgba(79,142,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                    <Icon name="check" size={11} color="var(--accent)" />
                  </div>
                  <span style={{ fontSize: 14, lineHeight: 1.5 }}>{kp}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "transcript" && (
        <div className="glass" style={{ padding: 24 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text2)", marginBottom: 16, textTransform: "uppercase", letterSpacing: ".06em" }}>Full Transcript</div>
          {meeting.transcript.length === 0 && <p style={{ color: "var(--text2)" }}>No transcript available.</p>}
          {meeting.transcript.map((line, i) => (
            <div key={i} className="transcript-line">
              <Avatar name={line.speaker} color={line.color} size={32} />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 4 }}>
                  <span style={{ fontWeight: 600, fontSize: 13, color: line.color }}>{line.speaker}</span>
                  <span style={{ fontSize: 11, color: "var(--text3)" }}>{line.time}</span>
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--text2)" }}>{line.text}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "action items" && (
        <div className="glass" style={{ padding: 24 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text2)", marginBottom: 16, textTransform: "uppercase", letterSpacing: ".06em" }}>Action Items</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {meeting.actionItems.map((item, i) => (
              <div key={i} className="glass" style={{ padding: 16, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <div style={{ width: 20, height: 20, borderRadius: 6, border: "2px solid var(--border2)", flexShrink: 0 }} />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 3 }}>{item.task}</div>
                    <div style={{ fontSize: 12, color: "var(--text2)" }}>Assigned to {item.owner} · Due {item.due}</div>
                  </div>
                </div>
                <div className={`badge badge-${item.priority === "high" ? "red" : item.priority === "medium" ? "amber" : "blue"}`}>{item.priority}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "export" && (
        <div className="glass" style={{ padding: 24 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text2)", marginBottom: 16, textTransform: "uppercase", letterSpacing: ".06em" }}>Export Options</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
            {[
              { format: "PDF", desc: "Full meeting notes with branding", icon: "file", color: "var(--red)" },
              { format: "DOCX", desc: "Editable Word document", icon: "file", color: "var(--accent)" },
              { format: "TXT", desc: "Plain text transcript", icon: "file", color: "var(--accent2)" },
              { format: "Email", desc: "Send summary to attendees", icon: "mail", color: "var(--accent3)" },
            ].map((ex, i) => (
              <div key={i} className="glass" style={{ padding: 20, cursor: "pointer", transition: "transform .2s" }}
                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "none"}>
                <Icon name={ex.icon} size={24} color={ex.color} />
                <div style={{ fontWeight: 700, marginTop: 10, marginBottom: 4 }}>{ex.format}</div>
                <div style={{ fontSize: 12, color: "var(--text2)" }}>{ex.desc}</div>
                <button className="btn btn-ghost" style={{ width: "100%", justifyContent: "center", marginTop: 16, fontSize: 12 }}>
                  <Icon name="download" size={13} /> Export
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function AIChat() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hi! I'm your NoteFlow AI assistant. Ask me anything about your meetings, action items, or decisions." }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  const SAMPLE_ANSWERS = {
    default: "Based on your recent meetings, the main action items are: finalizing mobile wireframes (due May 12), updating API documentation (due May 10), and scheduling user interviews (due May 9). Would you like more details on any of these?",
    summary: "Your Q2 Product Roadmap Review highlighted the mobile app launch being pushed to July 15, approval of the design system v2, and API rate limit issues to address in Sprint 14.",
    action: "You have 4 pending action items from your last meeting. The highest priority is finalizing mobile wireframes (Sarah K., due May 12) and scheduling user interviews (Maria R., due May 9).",
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    setMessages(m => [...m, { role: "user", text: userMsg }]);
    setLoading(true);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `You are NoteFlow AI's meeting assistant. You have access to these meetings:
${MEETINGS.map(m => `- "${m.title}" (${m.date}): ${m.summary}. Key points: ${m.keyPoints.join(", ")}. Action items: ${m.actionItems.map(a => a.task + " (" + a.owner + ", due " + a.due + ")").join(", ")}`).join("\n")}
Answer questions about these meetings concisely and helpfully. Keep responses under 150 words.`,
          messages: [{ role: "user", content: userMsg }]
        })
      });
      const data = await response.json();
      const text = data.content?.map(c => c.text || "").join("") || SAMPLE_ANSWERS.default;
      setMessages(m => [...m, { role: "assistant", text }]);
    } catch {
      const lower = userMsg.toLowerCase();
      const text = lower.includes("action") ? SAMPLE_ANSWERS.action : lower.includes("summary") ? SAMPLE_ANSWERS.summary : SAMPLE_ANSWERS.default;
      setMessages(m => [...m, { role: "assistant", text }]);
    }
    setLoading(false);
  };

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>AI Meeting Assistant</h1>
        <p style={{ color: "var(--text2)" }}>Ask anything about your meetings, action items, or decisions.</p>
      </div>
      <div className="glass" style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 220px)" }}>
        <div style={{ flex: 1, overflowY: "auto", padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
          {messages.map((msg, i) => (
            <div key={i} style={{ display: "flex", gap: 12, justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
              {msg.role === "assistant" && (
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,var(--accent),var(--accent2))", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon name="bot" size={16} color="#fff" />
                </div>
              )}
              <div style={{
                maxWidth: "70%", padding: "12px 16px", borderRadius: msg.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                background: msg.role === "user" ? "linear-gradient(135deg,var(--accent),var(--accent2))" : "var(--bg3)",
                border: msg.role === "assistant" ? "1px solid var(--border)" : "none",
                fontSize: 14, lineHeight: 1.6
              }}>
                {msg.text}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,var(--accent),var(--accent2))", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="bot" size={16} color="#fff" />
              </div>
              <div style={{ padding: "12px 16px", borderRadius: "16px 16px 16px 4px", background: "var(--bg3)", border: "1px solid var(--border)", display: "flex", gap: 6, alignItems: "center" }}>
                {[0, 0.2, 0.4].map(d => <div key={d} style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", animation: `pulse 1s ease ${d}s infinite` }} />)}
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>
        <div style={{ padding: 16, borderTop: "1px solid var(--border)", display: "flex", gap: 10 }}>
          <input className="input" value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && sendMessage()}
            placeholder="Ask about your meetings..." style={{ flex: 1 }} />
          <button className="btn btn-primary" onClick={sendMessage} disabled={loading || !input.trim()}>
            <Icon name="arrow" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

function PricingPage({ onNavigate }) {
  return (
    <div>
      <div style={{ marginBottom: 40, textAlign: "center" }}>
        <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Choose your plan</h1>
        <p style={{ color: "var(--text2)" }}>Scale as your team grows. Cancel anytime.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20, maxWidth: 900, margin: "0 auto" }}>
        {PLANS.map((p, i) => (
          <div key={i} className={`glass pricing-card ${p.featured ? "featured" : ""}`}
            style={{ border: p.featured ? "1px solid rgba(79,142,255,0.4)" : undefined }}>
            <div>
              <div className={`badge ${p.featured ? "badge-blue" : "badge-purple"}`} style={{ marginBottom: 12 }}>{p.name}</div>
              <div style={{ fontSize: 44, fontWeight: 700, fontFamily: "Clash Display" }}>
                ${p.price}<span style={{ fontSize: 16, color: "var(--text2)", fontFamily: "Cabinet Grotesk" }}>/mo</span>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {p.features.map((f, j) => (
                <div key={j} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 14 }}>
                  <Icon name="check" size={14} color="var(--accent3)" />
                  <span style={{ color: "var(--text2)" }}>{f}</span>
                </div>
              ))}
            </div>
            <button className={`btn btn-${p.variant}`} style={{ width: "100%", justifyContent: "center" }}
              onClick={() => onNavigate("register")}>
              {p.cta}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsPage({ theme, setTheme }) {
  const [saved, setSaved] = useState(false);
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Settings</h1>
        <p style={{ color: "var(--text2)" }}>Manage your account and preferences.</p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 640 }}>
        {/* Profile */}
        <div className="glass" style={{ padding: 24 }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Profile</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", gap: 12 }}>
              <input className="input" defaultValue="Alex" placeholder="First name" />
              <input className="input" defaultValue="Morgan" placeholder="Last name" />
            </div>
            <input className="input" defaultValue="alex@company.com" placeholder="Email" />
          </div>
        </div>

        {/* Appearance */}
        <div className="glass" style={{ padding: 24 }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Appearance</div>
          <div style={{ display: "flex", gap: 10 }}>
            {["dark", "light"].map(t => (
              <button key={t} className={`btn ${theme === t ? "btn-primary" : "btn-ghost"}`} onClick={() => setTheme(t)}>
                <Icon name={t === "dark" ? "moon" : "sun"} size={14} />
                {t.charAt(0).toUpperCase() + t.slice(1)} mode
              </button>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="glass" style={{ padding: 24 }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Notifications</div>
          {[
            { label: "Email meeting summaries", desc: "Receive summaries after each processed meeting" },
            { label: "Action item reminders", desc: "Get reminders for upcoming due dates" },
            { label: "Team activity", desc: "Notifications when teammates share meetings" },
          ].map((n, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: i < 2 ? "1px solid var(--border)" : "none" }}>
              <div>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{n.label}</div>
                <div style={{ fontSize: 12, color: "var(--text2)" }}>{n.desc}</div>
              </div>
              <div style={{ width: 40, height: 22, borderRadius: 11, background: i === 1 ? "var(--bg3)" : "linear-gradient(90deg,var(--accent),var(--accent2))", cursor: "pointer", position: "relative", border: "1px solid var(--border2)" }}>
                <div style={{ position: "absolute", width: 16, height: 16, borderRadius: "50%", background: "#fff", top: 2, left: i === 1 ? 2 : 20, transition: "left .2s" }} />
              </div>
            </div>
          ))}
        </div>

        {/* Subscription */}
        <div className="glass" style={{ padding: 24 }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Subscription</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div>
              <div className="badge badge-blue" style={{ marginBottom: 6 }}>Pro Plan</div>
              <div style={{ fontSize: 13, color: "var(--text2)" }}>$19/month · Renews June 7, 2026</div>
            </div>
            <button className="btn btn-ghost" style={{ fontSize: 13 }}><Icon name="credit" size={14} /> Manage</button>
          </div>
          <ProgressBar value={68} />
          <div style={{ fontSize: 12, color: "var(--text2)", marginTop: 8 }}>340 / 500 minutes used this month</div>
        </div>

        <button className="btn btn-primary" style={{ alignSelf: "flex-start" }} onClick={handleSave}>
          {saved ? <><Icon name="check" size={14} /> Saved!</> : "Save changes"}
        </button>
      </div>
    </div>
  );
}

// ─── App Shell ────────────────────────────────────────────────────────────────
export default function NoteFlowAI() {
  const [page, setPage] = useState("landing");
  const [theme, setTheme] = useState("dark");
  const [loggedIn, setLoggedIn] = useState(false);
  const [selectedMeeting, setSelectedMeeting] = useState(null);

  const navigate = (p) => setPage(p);

  const sidebarItems = [
    { id: "dashboard", icon: "dashboard", label: "Dashboard" },
    { id: "meeting", icon: "meeting", label: "Meetings" },
    { id: "chat", icon: "bot", label: "AI Assistant" },
    { id: "pricing", icon: "star", label: "Upgrade" },
    { id: "settings", icon: "settings", label: "Settings" },
  ];

  const isApp = loggedIn && !["landing", "login", "register"].includes(page);

  return (
    <div className={theme === "light" ? "light" : ""} style={{ minHeight: "100vh" }}>
      <style>{FONTS}{CSS}</style>

      {/* Noise overlay */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, opacity: 0.025, backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")" }} />

      {/* Navbar */}
      <nav className="nav">
        <div className="nav-logo" onClick={() => navigate(loggedIn ? "dashboard" : "landing")} style={{ cursor: "pointer" }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: "linear-gradient(135deg,var(--accent),var(--accent2))", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="mic" size={16} color="#fff" />
          </div>
          NoteFlow AI
        </div>

        {!isApp && (
          <div className="nav-links">
            <button className="btn btn-ghost" style={{ fontSize: 13 }} onClick={() => navigate("landing")}>Features</button>
            <button className="btn btn-ghost" style={{ fontSize: 13 }} onClick={() => navigate("landing")}>Pricing</button>
            {loggedIn ? (
              <button className="btn btn-primary" style={{ fontSize: 13 }} onClick={() => navigate("dashboard")}>Dashboard</button>
            ) : (
              <>
                <button className="btn btn-ghost" style={{ fontSize: 13 }} onClick={() => navigate("login")}>Sign in</button>
                <button className="btn btn-primary" style={{ fontSize: 13 }} onClick={() => navigate("register")}>Get started</button>
              </>
            )}
          </div>
        )}

        {isApp && (
          <div className="nav-links">
            <button className="btn btn-ghost" style={{ padding: "8px", borderRadius: 8 }} onClick={() => setTheme(t => t === "dark" ? "light" : "dark")}>
              <Icon name={theme === "dark" ? "sun" : "moon"} size={16} />
            </button>
            <button className="btn btn-ghost" style={{ padding: "8px", borderRadius: 8, position: "relative" }}>
              <Icon name="bell" size={16} />
              <div className="notif-dot" style={{ position: "absolute", top: 6, right: 6, width: 6, height: 6 }} />
            </button>
            <Avatar name="Alex Morgan" color="var(--accent)" size={32} />
          </div>
        )}
      </nav>

      {/* Sidebar (app only) */}
      {isApp && (
        <aside className="sidebar">
          <div className="sidebar-label">Navigation</div>
          {sidebarItems.slice(0, 3).map(item => (
            <div key={item.id} className={`sidebar-item ${page === item.id ? "active" : ""}`} onClick={() => navigate(item.id)}>
              <Icon name={item.icon} size={16} />
              {item.label}
            </div>
          ))}
          <div className="sidebar-label" style={{ marginTop: 16 }}>Account</div>
          {sidebarItems.slice(3).map(item => (
            <div key={item.id} className={`sidebar-item ${page === item.id ? "active" : ""}`} onClick={() => navigate(item.id)}>
              <Icon name={item.icon} size={16} />
              {item.label}
            </div>
          ))}
          <div style={{ flex: 1 }} />
          <div className="glass" style={{ padding: "14px 12px", borderRadius: 12, margin: "8px 0" }}>
            <div style={{ fontSize: 11, color: "var(--text2)", marginBottom: 6 }}>Pro Plan · 68% used</div>
            <ProgressBar value={68} />
            <div style={{ fontSize: 10, color: "var(--text3)", marginTop: 4 }}>340 / 500 min</div>
          </div>
          <div className="sidebar-item" onClick={() => { setLoggedIn(false); navigate("landing"); }}>
            <Icon name="logout" size={16} />
            Sign out
          </div>
        </aside>
      )}

      {/* Page content */}
      <div className={isApp ? "main" : ""} style={{ position: "relative", zIndex: 1 }}>
        {page === "landing" && <LandingPage onNavigate={navigate} />}
        {page === "login" && <AuthPage mode="login" onNavigate={navigate} onLogin={() => { setLoggedIn(true); navigate("dashboard"); }} />}
        {page === "register" && <AuthPage mode="register" onNavigate={navigate} onLogin={() => { setLoggedIn(true); navigate("dashboard"); }} />}
        {page === "dashboard" && <Dashboard onNavigate={navigate} setSelectedMeeting={setSelectedMeeting} />}
        {page === "meeting" && <MeetingPage meeting={selectedMeeting || MEETINGS[0]} />}
        {page === "chat" && <AIChat />}
        {page === "pricing" && <PricingPage onNavigate={navigate} />}
        {page === "settings" && <SettingsPage theme={theme} setTheme={setTheme} />}
      </div>
    </div>
  );
}
