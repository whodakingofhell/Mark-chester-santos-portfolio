// ============================================================================
// Mark Chester Santos — Portfolio, 7-Theme Data Dashboard, Live Auditor,
// 3D Voice Mae AI
// Security-Hardened (Strict Escaping, Zero Layout Reflow)
// ============================================================================

const DEFAULT_SOCIALS = {
  github: "https://github.com/whodakingofhell",
  facebook: "https://www.facebook.com/search/top?q=Mark%20Chester%20Santos",
  instagram: "https://www.instagram.com/"
};

const CASE_STUDIES = {
  bground: {
    badge: "Browser-Local AI Media App",
    title: "BGround — 0-Credit Background Removal & Studio Exporter",
    challenge: "Cloud background removers charge per-image AI credits and force sellers to upload product photos to third-party servers.",
    solution: "Built a browser-local cutout studio running WASM/ONNX on the user's device, paired with realistic contact shadows, studio color grades, and 1:1, 4:5, and 1–30s social reel exports under a hardened CSP.",
    metrics: [
      "0 AI credits consumed — background isolation executes locally in browser",
      "Exports exact 1:1 Marketplace, 4:5 Carousel, and 9:16 Social Reel formats",
      "Production CSP + X-Frame-Options: DENY security headers verified live"
    ],
    stack: ["Next.js", "TypeScript", "WASM / ONNX", "Canvas API", "Vercel", "Strict CSP"],
    github: "https://github.com/whodakingofhell",
    live: "https://bground.vercel.app/"
  },
  skyland: {
    badge: "Enterprise SaaS • 11-Layer Security",
    title: "Philippine Skyland — Real Estate & Appraiser Platform",
    challenge: "Philippine licensed brokers and appraisers needed a secure, multi-language system for listings, appraisals, and client inquiries.",
    solution: "Shipped Next.js 16 + Prisma + PostgreSQL 16 with 13 models, 14+ endpoints, 4-role RBAC, 5-attempt lockout, HMAC signing, CSRF, Turnstile, and Playwright E2E tests.",
    metrics: [
      "13 Prisma models and 14+ authenticated endpoints in production",
      "11-layer defense stack covering auth, input validation, and audit trails",
      "EN/FIL/ZH localization with 30-minute idle auto-signout"
    ],
    stack: ["Next.js 16", "TypeScript", "Prisma ORM", "PostgreSQL 16", "NextAuth", "Playwright E2E"],
    github: "https://github.com/whodakingofhell/MarkChesterSantosRealEstateProj",
    live: "https://philippine-skyland.vercel.app"
  },
  sonata: {
    badge: "Fulfillment & Support Pipeline",
    title: "Sonata — Microsoft Setup Form (LicenseDesk)",
    challenge: "Manual Microsoft activation bookings caused duplicate requests and missed notifications.",
    solution: "Built Next.js 15 + React 19 intake with Zod validation, deduplication, email rate limiting, 3-attempt Discord webhook retry, Resend emails, Turnstile, and Sentry.",
    metrics: [
      "3-attempt webhook retry eliminates dropped fulfillment alerts",
      "Automated deduplication and Cloudflare Turnstile bot filtering",
      "Live deployed at microsoft-setup-form1.vercel.app"
    ],
    stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS 4", "Zod", "Supabase", "Resend", "Sentry"],
    github: "https://github.com/whodakingofhell/MarkChesterSantosSoftwareDeveloperAutomationEngineer1",
    live: "https://microsoft-setup-form1.vercel.app"
  },
  appointment: {
    badge: "Serverless API • Remote PC Support",
    title: "AI Appointment Assistant — Backend API",
    challenge: "Remote AnyDesk/TeamViewer PC support bookings needed timezone normalization and spam protection.",
    solution: "Built 3 standalone Vercel serverless endpoints with Supabase RLS, audit logging, 5 req/IP/hr rate limiting, and Discord dispatch embeds.",
    metrics: [
      "3 independently curl-testable serverless endpoints on Vercel",
      "Supabase Row-Level Security and audit trail on every booking",
      "Philippine timezone handling with 5 bookings/IP/hr spam cap"
    ],
    stack: ["Node.js", "Vercel Serverless", "Supabase RLS", "PostgreSQL", "Discord Webhooks"],
    github: "https://github.com/whodakingofhell",
    live: "https://appointment-backend-one.vercel.app"
  },
  "content-os": {
    badge: "AI Operating System & Python Skills",
    title: "PAIOS, AI Engineering OS & 14-Stage Pipeline",
    challenge: "Running multi-tool AI engineering and research manually created fragmented docs and high API bills.",
    solution: "Built PAIOS (TypeScript), system-intel-scanner (Python), youtube-transcript-pro (5-layer fallback), dashboard-extras, and a 14-stage n8n + Python workflow designed at $0/month.",
    metrics: [
      "12 public GitHub repositories spanning TypeScript, Python, Java, and PowerShell",
      "$0/month free-tier orchestration across Gemini, Supabase, Vercel, and GitHub Actions",
      "5-layer YouTube transcript fallback chain for reliable research ingestion"
    ],
    stack: ["TypeScript", "Python", "n8n", "PowerShell", "Obsidian", "Agent-Reach"],
    github: "https://github.com/whodakingofhell/PAIOS",
    live: "https://github.com/whodakingofhell"
  },
  inventory: {
    badge: "Enterprise Java 17 • 10,400+ LOC",
    title: "SMC Inventory System — POS & Warehouse Core",
    challenge: "Multi-register checkout environments risk stock overselling and database deadlocks.",
    solution: "Engineered 47 Java 17 source files in layered architecture with MySQL 8.0, HikariCP, BCrypt, SELECT FOR UPDATE locking, deadlock retry, and 100+ JUnit 5/Mockito tests.",
    metrics: [
      "47 source files and 10,400+ lines of tested Java 17 code",
      "100+ automated unit and integration tests (JUnit 5 + Mockito + H2)",
      "Transaction-locked inventory math and Gradle Shadow fat JAR build"
    ],
    stack: ["Java 17", "MySQL 8.0", "HikariCP", "BCrypt", "JUnit 5", "Mockito", "Gradle 8.14"],
    github: "https://github.com/whodakingofhell/MarkChesterSantosSoftwareDeveloperAutomationEngineer",
    live: "https://github.com/whodakingofhell/MarkChesterSantosSoftwareDeveloperAutomationEngineer"
  },
  "ops-vault": {
    badge: "SHA-256 Asset Governance",
    title: "Autonomous File Organizer & Critical Skill Evaluator",
    challenge: "Growing AI asset directories quickly accumulate duplicate files and untested prompt skills.",
    solution: "Combined a Python SHA-256 deduplicator (`auto_organize.py`) maintaining JSON catalogs with `critical-skill-evaluator` and `hermes-restore-point` snapshots.",
    metrics: [
      "Zero bit-exact duplicates via SHA-256 collision hashing",
      "Structured CATALOG.json + INDEX.md generated automatically",
      "100/100 safe score verified by repo-security-auditor"
    ],
    stack: ["Python", "SHA-256", "PowerShell", "JSON Catalog", "Security Auditing"],
    github: "https://github.com/whodakingofhell/critical-skill-evaluator",
    live: "https://github.com/whodakingofhell/hermes-restore-point"
  }
};

const WAVE_TOOLS = [
  { name: "BGround WASM / ONNX", abbr: "BG", desc: "Browser-local 0-credit background removal, studio shadows, and 1–30s social reel exports." },
  { name: "Next.js 15 / 16", abbr: "NX", desc: "App Router, Server Components, and Serverless APIs powering BGround, Skyland, and Sonata." },
  { name: "TypeScript", abbr: "TS", desc: "Strict type safety paired with Zod schema validation across frontend and API boundaries." },
  { name: "Python", abbr: "PY", desc: "Powers system-intel-scanner, youtube-transcript-pro, dashboard-extras, and SHA-256 asset tools." },
  { name: "Technical Support", abbr: "TSR", desc: "Enterprise phone/chat/email escalations for Walmart US (IBEX Global) and IGT Solutions." },
  { name: "n8n Automation", abbr: "N8", desc: "14-stage workflows connecting webhooks, LLMs, voice synthesis, and YouTube APIs." },
  { name: "Supabase & Postgres", abbr: "PG", desc: "13+ Prisma models, Row-Level Security (RLS), audit tables, and rate-limited endpoints." },
  { name: "Java 17 & MySQL", abbr: "JV", desc: "10,400+ LOC enterprise POS with SELECT FOR UPDATE row locking and 100+ JUnit tests." },
  { name: "Web Security", abbr: "SEC", desc: "HSTS, strict CSP, timing-safe HMAC auth, SSRF IP blocking, BCrypt, and Turnstile." },
  { name: "Vercel Edge", abbr: "VC", desc: "Production deployments and Node.js serverless functions with hardened security headers." },
  { name: "PowerShell", abbr: "PS", desc: "Built hermes-restore-point snapshots and automated Windows workflow launchers." },
  { name: "Agent-Reach", abbr: "AR", desc: "Zero-API-fee web discovery across GitHub and public documentation." }
];

const NO_AI_SLOP_PATTERNS = [
  { regex: /\bdelve\b/gi, label: "delve", fix: "Use 'examine' or 'review'." },
  { regex: /\bunlock(ing|s|ed)?\b/gi, label: "unlock", fix: "Name the actual capability." },
  { regex: /\belevate(s|d|ing)?\b/gi, label: "elevate", fix: "State the concrete improvement." },
  { regex: /\bempower(s|ed|ing)?\b/gi, label: "empower", fix: "Say what the user can now do." },
  { regex: /\bseamless(ly)?\b/gi, label: "seamless", fix: "Describe how the steps connect." },
  { regex: /\bgame[- ]changer\b/gi, label: "game-changer", fix: "State the measurable result." },
  { regex: /\bcutting[- ]edge\b/gi, label: "cutting-edge", fix: "Name the exact version or tool." },
  { regex: /\bnext[- ]level\b/gi, label: "next-level", fix: "Remove hype wording." },
  { regex: /\brobust\b/gi, label: "robust", fix: "Specify the reliability mechanism." },
  { regex: /\btestament\b/gi, label: "testament", fix: "Show direct proof instead." },
  { regex: /\bsynergy\b/gi, label: "synergy", fix: "Describe the actual collaboration." },
  { regex: /\bpassionate self-starter\b/gi, label: "passionate self-starter", fix: "Cite shipped work instead." },
  { regex: /\bhit the ground running\b/gi, label: "hit the ground running", fix: "State Day-1 deliverables." },
  { regex: /\bi am writing to express\b/gi, label: "I am writing to express", fix: "Open with the team's need." },
  { regex: /\bit['’]?s not just\b/gi, label: "It's not just X", fix: "State the fact directly." },
  { regex: /\bhere['’]?s the thing\b/gi, label: "Here's the thing", fix: "Delete throat-clearing opener." }
];

// Verified Portfolio Dataset for the 7-Theme Interactive Editorial Dashboard
const PORTFOLIO_DEFAULT_DATASET = {
  name: "Mark Chester Santos — Verified Shipped Systems & GitHub Repos",
  labelCol: "System",
  categoryCol: "Domain",
  metricCol: "Engineering Score",
  secondaryCol: "Key Metric",
  columns: ["System", "Domain", "Primary Stack", "Engineering Score", "Key Metric", "Status"],
  rows: [
    { System: "BGround Studio", Domain: "Live Web App", "Primary Stack": "Next.js + WASM/ONNX", "Engineering Score": 96, "Key Metric": "0 AI credits / 3 formats", Status: "Live on Vercel" },
    { System: "Philippine Skyland", Domain: "Live Web App", "Primary Stack": "Next.js 16 + Prisma + PG", "Engineering Score": 98, "Key Metric": "13 models / 11-layer sec", Status: "Live on Vercel" },
    { System: "Sonata LicenseDesk", Domain: "Live Web App", "Primary Stack": "Next.js 15 + Zod + Resend", "Engineering Score": 94, "Key Metric": "3-attempt webhook retry", Status: "Live on Vercel" },
    { System: "SMC Inventory POS", Domain: "Ops & Backend", "Primary Stack": "Java 17 + MySQL 8.0", "Engineering Score": 97, "Key Metric": "10,400+ LOC / 100+ tests", Status: "GitHub Public" },
    { System: "AI Appointment API", Domain: "Ops & Backend", "Primary Stack": "Node.js + Supabase RLS", "Engineering Score": 92, "Key Metric": "3 endpoints / 5 req/hr", Status: "Live on Vercel" },
    { System: "PAIOS", Domain: "AI & Python", "Primary Stack": "TypeScript + n8n", "Engineering Score": 95, "Key Metric": "Personal AI OS", Status: "GitHub Public" },
    { System: "system-intel-scanner", Domain: "AI & Python", "Primary Stack": "Python CLI", "Engineering Score": 92, "Key Metric": "GitHub + SO + YT intel", Status: "GitHub Public" },
    { System: "youtube-transcript-pro", Domain: "AI & Python", "Primary Stack": "Python 5-Layer", "Engineering Score": 91, "Key Metric": "5-layer caption fallback", Status: "GitHub Public" },
    { System: "dashboard-extras", Domain: "AI & Python", "Primary Stack": "Python Voice API", "Engineering Score": 90, "Key Metric": "Monitor & voice backend", Status: "GitHub Public" },
    { System: "hermes-restore-point", Domain: "Ops & Backend", "Primary Stack": "PowerShell", "Engineering Score": 89, "Key Metric": "Snapshot & rollback", Status: "GitHub Public" },
    { System: "critical-skill-evaluator", Domain: "AI & Python", "Primary Stack": "QA + SHA-256", "Engineering Score": 90, "Key Metric": "Error-driven skill QA", Status: "GitHub Public" },
    { System: "Walmart & IGT Ops", Domain: "Technical Support", "Primary Stack": "Phone/Chat/Email + CRM", "Engineering Score": 95, "Key Metric": "Top CSAT / AHT / FCR", Status: "Verified Role" }
  ]
};

// Global App State
const STATE = {
  maeOpen: false,
  maeListening: false,
  maeHistory: [],
  dataset: JSON.parse(JSON.stringify(PORTFOLIO_DEFAULT_DATASET)),
  sortCol: null,
  sortAsc: false,
  bgroundCutout: true,
  bgroundBackdrop: "studio",
  bgroundAspect: "1:1"
};

// ============================================================================
// SAFE UTILITIES
// ============================================================================
function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeUrl(url) {
  try {
    const u = new URL(url, window.location.origin);
    if (u.protocol === "http:" || u.protocol === "https:") return u.href;
  } catch {
    return "#";
  }
  return "#";
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast-notification");
  const txt = document.getElementById("toast-text");
  if (!el || !txt) return;
  txt.textContent = msg;
  el.classList.add("show");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
}

function copyText(text, label) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => showToast(label || "Copied")).catch(() => fallbackCopy(text, label));
  } else {
    fallbackCopy(text, label);
  }
}

function fallbackCopy(text, label) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.left = "-9999px";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showToast(label || "Copied");
  } catch {
    showToast("Copy unavailable");
  }
  document.body.removeChild(ta);
}

function auditTextForAiSlop(text) {
  const hits = [];
  for (const p of NO_AI_SLOP_PATTERNS) {
    const m = String(text || "").match(p.regex);
    if (m && m.length) hits.push({ pattern: p.label, count: m.length, fix: p.fix });
  }
  return hits;
}

// ============================================================================
// 1. ANTIGRAVITY PARTICLE CANVASES & FIRM MICRO-INTERACTIONS
// ============================================================================
function initAntigravityCanvas(canvasId, theme) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const colors = theme === "dark"
    ? ["#4285f4", "#60a5fa", "#818cf8", "#a855f7", "#38bdf8", "#f59e0b"]
    : ["#4285f4", "#5e6ad2", "#7c3aed", "#db2777", "#ea580c", "#d97706", "#2563eb"];

  let width = 0;
  let height = 0;
  let particles = [];
  let visible = true;
  const mouse = { x: -9999, y: -9999, active: false };

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(300, rect.width);
    height = Math.max(260, rect.height);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = theme === "dark" ? Math.min(115, Math.floor(width / 10)) : Math.min(150, Math.floor(width / 8));
    const cx = width * 0.56;
    const cy = height * 0.42;
    particles = [];
    for (let i = 0; i < count; i++) {
      const ring = (i % 7) + 1;
      const baseRadius = Math.min(width, height) * (0.18 + ring * 0.11) + (Math.random() - 0.5) * 40;
      const angle = (i / count) * Math.PI * 2 * 3 + Math.random() * 0.5;
      const x = cx + Math.cos(angle) * baseRadius * 1.35;
      const y = cy + Math.sin(angle) * baseRadius * 0.85;
      particles.push({
        x, y, vx: 0, vy: 0, angle,
        orbitSpeed: (0.0005 + Math.random() * 0.0008) * (ring % 2 === 0 ? 1 : -1),
        radius: baseRadius,
        len: 4 + Math.random() * 5.5,
        thick: 1.5 + Math.random() * 1.3,
        color: colors[i % colors.length],
        alpha: theme === "dark" ? (0.35 + Math.random() * 0.5) : (0.42 + Math.random() * 0.42)
      });
    }
  }

  resize();
  window.addEventListener("resize", resize);

  const parent = canvas.parentElement;
  parent.addEventListener("mousemove", (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
    mouse.active = true;
  });
  parent.addEventListener("mouseleave", () => { mouse.active = false; });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => { visible = entries[0]?.isIntersecting ?? true; }, { threshold: 0.02 }).observe(parent);
  }

  function render() {
    if (visible) {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.55;
      const cy = height * (theme === "dark" ? 0.5 : 0.36);

      for (const p of particles) {
        if (!prefersReduced) p.angle += p.orbitSpeed;
        const tx = cx + Math.cos(p.angle) * p.radius * 1.36;
        const ty = cy + Math.sin(p.angle) * p.radius * 0.82;

        if (mouse.active && !prefersReduced) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 145 && dist > 1) {
            const f = (145 - dist) / 145;
            p.vx += (dx / dist) * f * 2.0;
            p.vy += (dy / dist) * f * 2.0;
          }
        }
        p.vx += (tx - p.x) * 0.045;
        p.vy += (ty - p.y) * 0.045;
        p.vx *= 0.82;
        p.vy *= 0.82;
        p.x += p.vx;
        p.y += p.vy;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(Math.atan2(p.y - cy, p.x - cx));
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.roundRect(-p.len * 0.5, -p.thick * 0.5, p.len, p.thick, p.thick);
        ctx.fill();
        ctx.restore();
      }
    }
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
}

// Floating magnetic hover STRICTLY on small pills (never shifting prose boxes!)
function initMagneticPills() {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".float-pill[data-float]").forEach((el) => {
    const s = Number(el.getAttribute("data-float")) || 5;
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      el.style.transform = `translate3d(${(nx * s).toFixed(1)}px, ${(ny * s - 2).toFixed(1)}px, 0)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  });
}

function initTypewriterMorph() {
  const el = document.getElementById("typewriter-role");
  if (!el) return;
  const phrases = ["web apps & AI tools", "BGround & SaaS", "technical support ops", "Python & n8n flows", "Java 17 systems"];
  let pi = 0;
  let ci = phrases[0].length;
  let del = false;
  function step() {
    const cur = phrases[pi];
    if (!del) {
      ci++;
      el.textContent = cur.slice(0, ci);
      if (ci >= cur.length) { del = true; setTimeout(step, 2200); return; }
      setTimeout(step, 58);
    } else {
      ci--;
      el.textContent = cur.slice(0, ci);
      if (ci <= 0) { del = false; pi = (pi + 1) % phrases.length; setTimeout(step, 240); return; }
      setTimeout(step, 32);
    }
  }
  setTimeout(() => { del = true; step(); }, 2500);
}

function initScrollManifesto() {
  const el = document.getElementById("scroll-manifesto");
  if (!el) return;
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words.map((w) => `<span class="scroll-reveal-word">${escapeHtml(w)}</span>`).join(" ") + `<span class="prismatic-cursor" aria-hidden="true"></span>`;
  const spans = Array.from(el.querySelectorAll(".scroll-reveal-word"));
  function update() {
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const prog = Math.max(0.1, Math.min(1, (vh * 0.85 - rect.top) / (vh * 0.5 + rect.height)));
    const lit = Math.ceil(prog * spans.length);
    spans.forEach((sp, i) => sp.classList.toggle("lit", i < lit));
  }
  window.addEventListener("scroll", update, { passive: true });
  update();
}

function initWaveRibbon() {
  const container = document.getElementById("wave-ribbon");
  const nameEl = document.getElementById("wave-detail-name");
  const descEl = document.getElementById("wave-detail-desc");
  if (!container) return;

  const total = WAVE_TOOLS.length;
  container.innerHTML = WAVE_TOOLS.map((t, i) => {
    const y = Math.round(Math.sin((i / (total - 1)) * Math.PI) * -18 + 8);
    return `<button type="button" class="wave-node ${i === 0 ? "active" : ""}" style="--wave-y:${y}px" data-idx="${i}" aria-label="${escapeHtml(t.name)}" title="${escapeHtml(t.name)}"><span class="font-mono-code text-[11px] font-bold">${escapeHtml(t.abbr)}</span></button>`;
  }).join("");

  const nodes = container.querySelectorAll(".wave-node");
  function pick(idx) {
    const t = WAVE_TOOLS[idx];
    if (!t) return;
    nodes.forEach((n, j) => n.classList.toggle("active", j === idx));
    if (nameEl) nameEl.textContent = t.name;
    if (descEl) descEl.textContent = t.desc;
  }
  nodes.forEach((n) => {
    const idx = Number(n.getAttribute("data-idx"));
    n.addEventListener("mouseenter", () => pick(idx));
    n.addEventListener("focus", () => pick(idx));
    n.addEventListener("click", () => pick(idx));
  });
}

function filterWork(cat) {
  document.querySelectorAll("#work-filter-bar .studio-tab").forEach((b) => b.classList.toggle("active", b.getAttribute("data-filter") === cat));
  document.querySelectorAll(".work-card").forEach((c) => c.classList.toggle("hidden", cat !== "all" && c.getAttribute("data-category") !== cat));
}

// ============================================================================
// 2. INTERACTIVE PROJECT LIVE PREVIEW SANDBOXES (BGround, Skyland, Sonata, CLI)
// ============================================================================
function openProjectDemo(key) {
  switchLiveDemo(key);
  document.getElementById("demos")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function switchLiveDemo(key) {
  ["bground", "skyland", "sonata", "intel"].forEach((k) => {
    const btn = document.getElementById(`demo-tab-${k}`);
    if (!btn) return;
    if (k === key) {
      btn.classList.add("bg-white", "text-[#111215]");
      btn.classList.remove("text-white/75");
    } else {
      btn.classList.remove("bg-white", "text-[#111215]");
      btn.classList.add("text-white/75");
    }
  });

  const stage = document.getElementById("live-demo-stage");
  if (!stage) return;

  if (key === "bground") {
    renderBGroundPreview(stage);
  } else if (key === "skyland") {
    renderSkylandPreview(stage);
  } else if (key === "sonata") {
    renderSonataPreview(stage);
  } else {
    renderIntelPreview(stage);
  }
}

function renderBGroundPreview(stage) {
  const bgs = {
    studio: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
    obsidian: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
    sand: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
    cobalt: "linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)"
  };
  const clutterBg = "repeating-linear-gradient(45deg, #334155 0 12px, #475569 12px 24px)";
  const activeBg = STATE.bgroundCutout ? bgs[STATE.bgroundBackdrop] : clutterBg;
  const aspectClass = STATE.bgroundAspect === "1:1" ? "w-48 h-48" : STATE.bgroundAspect === "4:5" ? "w-44 h-56" : "w-36 h-60";

  stage.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div class="lg:col-span-5 flex flex-col items-center justify-center p-4 rounded-2xl bg-black/40 border border-white/10 min-h-[270px]">
        <div class="${aspectClass} rounded-2xl flex flex-col items-center justify-center relative transition-all duration-300 shadow-2xl border border-white/20" style="background:${activeBg}">
          <span class="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-[10px] font-mono-code bg-black/70 text-white">${escapeHtml(STATE.bgroundAspect)} • ${STATE.bgroundCutout ? "0-Credit Cutout" : "Original Raw"}</span>
          <!-- Minimal Studio Sneaker/Product Silhouette SVG -->
          <svg class="w-24 h-24 drop-shadow-xl" viewBox="0 0 120 120" fill="none">
            <ellipse cx="60" cy="96" rx="${STATE.bgroundCutout ? 36 : 0}" ry="7" fill="rgba(0,0,0,0.28)"/>
            <rect x="34" y="28" width="52" height="62" rx="14" fill="#111215" stroke="#ffffff" stroke-width="2.5"/>
            <rect x="44" y="42" width="32" height="16" rx="4" fill="#1a73e8"/>
            <circle cx="60" cy="72" r="7" fill="#34d399"/>
          </svg>
        </div>
      </div>

      <div class="lg:col-span-7 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-mono-code text-[#34d399]">bground.vercel.app • Browser-Local WASM/ONNX</span>
          <a href="https://bground.vercel.app/" target="_blank" rel="noopener noreferrer" class="btn-white px-4 py-1.5 text-xs">Launch Full BGround App ↗</a>
        </div>
        <h3 class="font-display font-bold text-xl text-white">Interactive Cutout, Studio Shadow &amp; Reel Format Preview</h3>
        <p class="text-xs text-[#9aa0ad] leading-relaxed">
          BGround enforces <code class="text-white">X-Frame-Options: DENY</code> for strict clickjacking security. Test the workflow mechanics right here, then launch the full production app in one click.
        </p>

        <div class="space-y-3 pt-1">
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="text-[#9aa0ad] w-24">1. Isolation:</span>
            <button type="button" onclick="STATE.bgroundCutout=false;switchLiveDemo('bground')" class="px-3 py-1 rounded-full border ${!STATE.bgroundCutout ? "bg-white text-[#111215] border-white font-semibold" : "border-white/20 text-white/80"}">Raw Cluttered Photo</button>
            <button type="button" onclick="STATE.bgroundCutout=true;switchLiveDemo('bground')" class="px-3 py-1 rounded-full border ${STATE.bgroundCutout ? "bg-white text-[#111215] border-white font-semibold" : "border-white/20 text-white/80"}">0-Credit Cutout + Shadow</button>
          </div>
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="text-[#9aa0ad] w-24">2. Backdrop:</span>
            ${["studio", "obsidian", "sand", "cobalt"].map((b) => `<button type="button" onclick="STATE.bgroundCutout=true;STATE.bgroundBackdrop='${b}';switchLiveDemo('bground')" class="px-3 py-1 rounded-full border capitalize ${STATE.bgroundBackdrop === b && STATE.bgroundCutout ? "bg-[#1a73e8] text-white border-[#1a73e8]" : "border-white/20 text-white/80"}">${b}</button>`).join("")}
          </div>
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="text-[#9aa0ad] w-24">3. Export:</span>
            ${["1:1", "4:5", "9:16"].map((a) => `<button type="button" onclick="STATE.bgroundAspect='${a}';switchLiveDemo('bground')" class="px-3 py-1 rounded-full border ${STATE.bgroundAspect === a ? "bg-white text-[#111215] border-white font-semibold" : "border-white/20 text-white/80"}">${a} Export</button>`).join("")}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderSkylandPreview(stage) {
  stage.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div class="lg:col-span-6 space-y-3">
        <span class="text-xs font-mono-code text-[#60a5fa]">philippine-skyland.vercel.app • Next.js 16 + PostgreSQL 16</span>
        <h3 class="font-display font-bold text-xl text-white">11-Layer Security &amp; 4-Role RBAC Matrix</h3>
        <p class="text-xs text-[#9aa0ad] leading-relaxed">Built for licensed Philippine brokers and appraisers with 13 Prisma models, 5-attempt lockout, 30-min idle signout, EN/FIL/ZH localization, and Playwright E2E coverage.</p>
        <div class="flex flex-wrap gap-2 pt-2">
          <a href="https://philippine-skyland.vercel.app/" target="_blank" rel="noopener noreferrer" class="btn-white px-4 py-2 text-xs">Open Philippine Skyland ↗</a>
          <a href="https://github.com/whodakingofhell/MarkChesterSantosRealEstateProj" target="_blank" rel="noopener noreferrer" class="btn-ghost-dark px-4 py-2 text-xs">View Source ↗</a>
        </div>
      </div>
      <div class="lg:col-span-6 grid grid-cols-2 gap-2.5 text-xs font-mono-code">
        <div class="p-3.5 rounded-xl bg-white/[0.05] border border-white/10"><div class="text-[#34d399] font-semibold">Admin Role</div><div class="text-[#9aa0ad] mt-1">Full audit logs, RBAC approvals, lockouts</div></div>
        <div class="p-3.5 rounded-xl bg-white/[0.05] border border-white/10"><div class="text-[#60a5fa] font-semibold">Broker Role</div><div class="text-[#9aa0ad] mt-1">Listings CRUD, verified client leads</div></div>
        <div class="p-3.5 rounded-xl bg-white/[0.05] border border-white/10"><div class="text-[#fbbf24] font-semibold">Appraiser Role</div><div class="text-[#9aa0ad] mt-1">Valuation queue, PDF report uploads</div></div>
        <div class="p-3.5 rounded-xl bg-white/[0.05] border border-white/10"><div class="text-[#c084fc] font-semibold">11-Layer Guard</div><div class="text-[#9aa0ad] mt-1">Zod + CSRF + HMAC + BCrypt + Turnstile</div></div>
      </div>
    </div>
  `;
}

function renderSonataPreview(stage) {
  stage.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div class="lg:col-span-6 space-y-3">
        <span class="text-xs font-mono-code text-[#34d399]">microsoft-setup-form1.vercel.app • Next.js 15 + React 19</span>
        <h3 class="font-display font-bold text-xl text-white">Sonata Booking &amp; 3-Attempt Webhook Retry Flow</h3>
        <p class="text-xs text-[#9aa0ad] leading-relaxed">Test how incoming support/activation submissions pass Zod schema checks, deduplication, Turnstile anti-bot validation, Discord webhook retries, and Resend email confirmations.</p>
        <div class="flex flex-wrap gap-2 pt-2">
          <button type="button" onclick="simulateSonataPipeline()" class="btn-white px-4 py-2 text-xs">Run Live Pipeline Simulation</button>
          <a href="https://microsoft-setup-form1.vercel.app/" target="_blank" rel="noopener noreferrer" class="btn-ghost-dark px-4 py-2 text-xs">Open Live App ↗</a>
        </div>
      </div>
      <div id="sonata-sim-log" class="lg:col-span-6 p-4 rounded-xl bg-black/60 border border-white/10 font-mono-code text-[11px] text-[#d1d5db] space-y-1.5 min-h-[175px]">
        <div class="text-[#9aa0ad]">// Ready — click "Run Live Pipeline Simulation"</div>
        <div>1. POST /api/submit-booking (Zod strict validation)</div>
        <div>2. Cloudflare Turnstile + IP Rate Limiter check</div>
        <div>3. Duplicate email/ticket hash check</div>
        <div>4. Discord webhook dispatch (up to 3 exponential retries)</div>
        <div>5. Resend transactional receipt + Sentry trace</div>
      </div>
    </div>
  `;
}

function simulateSonataPipeline() {
  const log = document.getElementById("sonata-sim-log");
  if (!log) return;
  const steps = [
    "[0ms] ✓ Zod schema validated (service: Windows Activation)",
    "[24ms] ✓ Cloudflare Turnstile token verified",
    "[41ms] ✓ SHA-256 deduplication check passed (unique submission)",
    "[118ms] ✓ Discord fulfillment embed delivered (attempt 1/3 — HTTP 204)",
    "[165ms] ✓ Resend confirmation queued + Sentry transaction OK"
  ];
  log.innerHTML = "";
  steps.forEach((line, idx) => {
    setTimeout(() => {
      const d = document.createElement("div");
      d.className = "text-[#34d399]";
      d.textContent = line;
      log.appendChild(d);
    }, idx * 240);
  });
}

function renderIntelPreview(stage) {
  stage.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div class="lg:col-span-5 space-y-3">
        <span class="text-xs font-mono-code text-[#fbbf24]">github.com/whodakingofhell • 12 Public Repositories</span>
        <h3 class="font-display font-bold text-xl text-white">Python &amp; TypeScript Agentic Tooling</h3>
        <p class="text-xs text-[#9aa0ad] leading-relaxed">Open-source utilities shipped alongside Mark's web apps: unified intel scanning, 5-layer YouTube transcript extraction, PowerShell restore snapshots, and PAIOS.</p>
        <a href="https://github.com/whodakingofhell?tab=repositories" target="_blank" rel="noopener noreferrer" class="btn-white px-4 py-2 text-xs">Browse All 12 Repos ↗</a>
      </div>
      <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
        <a href="https://github.com/whodakingofhell/PAIOS" target="_blank" rel="noopener noreferrer" class="p-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10"><div class="font-mono-code text-white font-semibold">PAIOS (TypeScript) ↗</div><div class="text-[#9aa0ad] mt-1">Personal AI Operating System governance &amp; prompts</div></a>
        <a href="https://github.com/whodakingofhell/system-intel-scanner" target="_blank" rel="noopener noreferrer" class="p-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10"><div class="font-mono-code text-white font-semibold">system-intel-scanner (Python) ↗</div><div class="text-[#9aa0ad] mt-1">GitHub, StackOverflow &amp; YouTube unified scanner</div></a>
        <a href="https://github.com/whodakingofhell/youtube-transcript-pro" target="_blank" rel="noopener noreferrer" class="p-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10"><div class="font-mono-code text-white font-semibold">youtube-transcript-pro (Python) ↗</div><div class="text-[#9aa0ad] mt-1">Resilient 5-layer fallback transcript extractor</div></a>
        <a href="https://github.com/whodakingofhell/dashboard-extras" target="_blank" rel="noopener noreferrer" class="p-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10"><div class="font-mono-code text-white font-semibold">dashboard-extras (Python) ↗</div><div class="text-[#9aa0ad] mt-1">Monitoring &amp; voice control backend endpoints</div></a>
      </div>
    </div>
  `;
}

// ============================================================================
// 3. INTERACTIVE 7-THEME EDITORIAL DASHBOARD + CSV AI DATA ANALYST
// ============================================================================
function setDashTheme(theme) {
  const shell = document.getElementById("dash-shell");
  if (!shell) return;
  shell.setAttribute("data-dash-theme", theme);
  document.querySelectorAll(".dash-theme-btn").forEach((b) => {
    b.style.boxShadow = b.getAttribute("data-theme") === theme ? "0 0 0 2px #1a73e8" : "none";
  });
  showToast(`Dashboard theme: ${theme}`);
}

function populateDashCategoryFilter() {
  const sel = document.getElementById("dash-category-filter");
  if (!sel) return;
  const ds = STATE.dataset;
  const cats = Array.from(new Set(ds.rows.map((r) => String(r[ds.categoryCol] ?? "Other"))));
  sel.innerHTML = `<option value="__ALL__">All Categories (${ds.rows.length} rows)</option>` +
    cats.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
}

function renderDashboard() {
  const ds = STATE.dataset;
  const filterVal = document.getElementById("dash-category-filter")?.value || "__ALL__";
  let rows = filterVal === "__ALL__"
    ? [...ds.rows]
    : ds.rows.filter((r) => String(r[ds.categoryCol] ?? "Other") === filterVal);

  if (STATE.sortCol) {
    rows.sort((a, b) => {
      const av = a[STATE.sortCol];
      const bv = b[STATE.sortCol];
      const an = Number(av);
      const bn = Number(bv);
      if (!Number.isNaN(an) && !Number.isNaN(bn)) return STATE.sortAsc ? an - bn : bn - an;
      return STATE.sortAsc ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
    });
  }

  const nums = rows.map((r) => Number(r[ds.metricCol])).filter((n) => !Number.isNaN(n));
  const avg = nums.length ? (nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(1) : "—";
  const maxVal = nums.length ? Math.max(...nums) : 0;
  const sumVal = nums.length ? nums.reduce((a, b) => a + b, 0).toFixed(0) : "—";
  const topRow = rows.slice().sort((a, b) => Number(b[ds.metricCol] || 0) - Number(a[ds.metricCol] || 0))[0];

  // KPI Grid
  const kpiEl = document.getElementById("dash-kpi-grid");
  if (kpiEl) {
    kpiEl.innerHTML = `
      <div class="dash-card p-3.5"><div class="text-[10px] font-mono-code uppercase dash-muted">Rows Shown</div><div class="font-display font-bold text-xl mt-0.5">${rows.length}</div></div>
      <div class="dash-card p-3.5"><div class="text-[10px] font-mono-code uppercase dash-muted">Average ${escapeHtml(ds.metricCol)}</div><div class="font-display font-bold text-xl mt-0.5">${escapeHtml(avg)}</div></div>
      <div class="dash-card p-3.5"><div class="text-[10px] font-mono-code uppercase dash-muted">Peak Value</div><div class="font-display font-bold text-xl mt-0.5">${escapeHtml(maxVal)}</div></div>
      <div class="dash-card p-3.5"><div class="text-[10px] font-mono-code uppercase dash-muted">Cumulative Sum</div><div class="font-display font-bold text-xl mt-0.5">${escapeHtml(sumVal)}</div></div>
    `;
  }

  // Editorial Story
  const stTitle = document.getElementById("dash-story-title");
  const stBody = document.getElementById("dash-story-body");
  if (stTitle) stTitle.textContent = ds.name;
  if (stBody) {
    stBody.textContent = topRow
      ? `Across ${rows.length} filtered record(s), "${topRow[ds.labelCol]}" leads ${ds.metricCol} at ${topRow[ds.metricCol]} (average: ${avg}). Click any column header below to sort or ask a natural-language question above.`
      : "No matching rows for this filter.";
  }

  // Responsive SVG Bar Chart
  const barEl = document.getElementById("dash-svg-bar");
  const barTitle = document.getElementById("dash-bar-title");
  if (barTitle) barTitle.textContent = `${ds.metricCol} by ${ds.labelCol}`;
  if (barEl) {
    const topRows = rows.slice(0, 8);
    const maxM = Math.max(1, ...topRows.map((r) => Math.abs(Number(r[ds.metricCol]) || 0)));
    const barH = 26;
    const svgH = Math.max(140, topRows.length * 34 + 16);
    barEl.innerHTML = `
      <svg viewBox="0 0 420 ${svgH}" class="w-full h-auto" role="img" aria-label="Bar chart of ${escapeHtml(ds.metricCol)}">
        ${topRows
          .map((r, i) => {
            const val = Number(r[ds.metricCol]) || 0;
            const w = Math.max(6, Math.round((Math.abs(val) / maxM) * 215));
            const y = i * 34 + 8;
            const lbl = String(r[ds.labelCol] || "").slice(0, 18);
            return `
              <text x="0" y="${y + 16}" fill="currentColor" font-size="11" font-family="Inter, sans-serif">${escapeHtml(lbl)}</text>
              <rect x="148" y="${y + 3}" width="${w}" height="${barH - 8}" rx="5" fill="var(--d-accent)" opacity="${(0.95 - i * 0.06).toFixed(2)}"/>
              <text x="${155 + w}" y="${y + 16}" fill="var(--d-muted)" font-size="11" font-family="JetBrains Mono, monospace">${escapeHtml(val)}</text>
            `;
          })
          .join("")}
      </svg>`;
  }

  // Responsive SVG Donut Chart (Category Distribution)
  const donutEl = document.getElementById("dash-svg-donut");
  if (donutEl) {
    const counts = {};
    rows.forEach((r) => {
      const k = String(r[ds.categoryCol] ?? "Other");
      counts[k] = (counts[k] || 0) + 1;
    });
    const entries = Object.entries(counts);
    const total = Math.max(1, rows.length);
    const palette = ["var(--d-accent)", "var(--d-accent-2)", "var(--d-accent-3)", "#7c3aed", "#ec4899", "#0ea5e9"];
    let offset = 0;
    const circ = 2 * Math.PI * 46;
    const slices = entries.map(([k, cnt], idx) => {
      const len = (cnt / total) * circ;
      const seg = `<circle cx="64" cy="64" r="46" fill="none" stroke="${palette[idx % palette.length]}" stroke-width="16" stroke-dasharray="${len.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 64 64)"/>`;
      offset += len;
      return { k, cnt, seg, color: palette[idx % palette.length] };
    });

    donutEl.innerHTML = `
      <div class="flex flex-col sm:flex-row items-center gap-5 w-full justify-center">
        <svg viewBox="0 0 128 128" class="w-36 h-36 shrink-0" role="img" aria-label="Category distribution donut chart">
          ${slices.map((s) => s.seg).join("")}
          <text x="64" y="62" text-anchor="middle" fill="currentColor" font-size="18" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">${rows.length}</text>
          <text x="64" y="76" text-anchor="middle" fill="var(--d-muted)" font-size="9" font-family="JetBrains Mono, monospace">RECORDS</text>
        </svg>
        <div class="space-y-1.5 text-xs">
          ${slices.map((s) => `<div class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${s.color}"></span><span>${escapeHtml(s.k)}</span><span class="font-mono-code dash-muted">(${s.cnt})</span></div>`).join("")}
        </div>
      </div>`;
  }

  // Accessible Sortable Data Table
  const thead = document.getElementById("dash-table-head");
  const tbody = document.getElementById("dash-table-body");
  if (thead) {
    thead.innerHTML = `<tr>${ds.columns.map((c) => `<th><button type="button" onclick="sortDashTable('${escapeHtml(c)}')" class="hover:underline text-left font-semibold">${escapeHtml(c)}${STATE.sortCol === c ? (STATE.sortAsc ? " ↑" : " ↓") : ""}</button></th>`).join("")}</tr>`;
  }
  if (tbody) {
    tbody.innerHTML = rows
      .slice(0, 40)
      .map((r) => `<tr>${ds.columns.map((c) => `<td>${escapeHtml(r[c] ?? "")}</td>`).join("")}</tr>`)
      .join("");
  }
}

function sortDashTable(col) {
  if (STATE.sortCol === col) STATE.sortAsc = !STATE.sortAsc;
  else { STATE.sortCol = col; STATE.sortAsc = false; }
  renderDashboard();
}

function parseCsvSafe(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (ch === '"') inQuotes = false;
      else field += ch;
    } else {
      if (ch === '"') inQuotes = true;
      else if (ch === ",") { row.push(field.trim()); field = ""; }
      else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && text[i + 1] === "\n") i++;
        row.push(field.trim());
        if (row.some((v) => v !== "")) rows.push(row);
        row = [];
        field = "";
      } else field += ch;
    }
  }
  if (field !== "" || row.length > 0) {
    row.push(field.trim());
    if (row.some((v) => v !== "")) rows.push(row);
  }
  return rows;
}

function handleCsvUpload(ev) {
  const file = ev.target.files?.[0];
  if (!file) return;
  if (file.size > 1024 * 1024) {
    showToast("CSV must be under 1 MB for browser analysis");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const parsed = parseCsvSafe(String(reader.result || ""));
    if (parsed.length < 2 || parsed[0].length < 2) {
      showToast("CSV needs a header row and at least 1 data row");
      return;
    }
    const headers = parsed[0].slice(0, 8);
    const dataRows = parsed.slice(1, 201).map((vals) => {
      const obj = {};
      headers.forEach((h, i) => { obj[h] = vals[i] ?? ""; });
      return obj;
    });

    // Auto-detect first numeric column for charts
    const numericCol = headers.find((h) => dataRows.some((r) => r[h] !== "" && !Number.isNaN(Number(r[h])))) || headers[headers.length - 1];
    const labelCol = headers.find((h) => h !== numericCol) || headers[0];
    const categoryCol = headers.find((h) => h !== numericCol && h !== labelCol) || labelCol;

    STATE.dataset = {
      name: `Custom CSV Report: ${file.name}`,
      labelCol,
      categoryCol,
      metricCol: numericCol,
      columns: headers,
      rows: dataRows
    };
    STATE.sortCol = null;
    populateDashCategoryFilter();
    renderDashboard();
    showToast(`Loaded ${dataRows.length} rows from ${file.name}`);
  };
  reader.readAsText(file);
}

function resetPortfolioDataset() {
  STATE.dataset = JSON.parse(JSON.stringify(PORTFOLIO_DEFAULT_DATASET));
  STATE.sortCol = null;
  document.getElementById("dash-analyst-answer")?.classList.add("hidden");
  populateDashCategoryFilter();
  renderDashboard();
  showToast("Restored Mark's verified portfolio dataset");
}

function runDataAnalystQuery() {
  const q = (document.getElementById("dash-analyst-query")?.value || "").trim().toLowerCase();
  const box = document.getElementById("dash-analyst-answer");
  if (!box || !q) return;
  const ds = STATE.dataset;
  const nums = ds.rows.map((r) => ({ label: r[ds.labelCol], cat: r[ds.categoryCol], val: Number(r[ds.metricCol]) })).filter((x) => !Number.isNaN(x.val));

  let ans = "";
  if (/(highest|top|max|best|most)/.test(q) && nums.length) {
    const best = nums.slice().sort((a, b) => b.val - a.val)[0];
    ans = `Highest ${ds.metricCol}: "${best.label}" (${best.cat}) at ${best.val}.`;
  } else if (/(lowest|min|least|bottom)/.test(q) && nums.length) {
    const low = nums.slice().sort((a, b) => a.val - b.val)[0];
    ans = `Lowest ${ds.metricCol}: "${low.label}" (${low.cat}) at ${low.val}.`;
  } else if (/(average|mean|avg)/.test(q) && nums.length) {
    const avg = (nums.reduce((a, b) => a + b.val, 0) / nums.length).toFixed(2);
    ans = `Average ${ds.metricCol} across ${nums.length} rows is ${avg}.`;
  } else if (/(total|sum)/.test(q) && nums.length) {
    const sum = nums.reduce((a, b) => a + b.val, 0).toFixed(2);
    ans = `Total ${ds.metricCol} sum across ${nums.length} rows is ${sum}.`;
  } else {
    const matches = ds.rows.filter((r) => Object.values(r).join(" ").toLowerCase().includes(q));
    if (matches.length) {
      ans = `Found ${matches.length} matching record(s): ` + matches.slice(0, 4).map((m) => `${m[ds.labelCol]} (${ds.metricCol}: ${m[ds.metricCol]})`).join(" • ");
    } else {
      const avg = nums.length ? (nums.reduce((a, b) => a + b.val, 0) / nums.length).toFixed(1) : "N/A";
      ans = `Dataset "${ds.name}" has ${ds.rows.length} rows across columns [${ds.columns.join(", ")}]. Average ${ds.metricCol}: ${avg}. Try asking for highest, lowest, average, total, or a specific project/keyword.`;
    }
  }
  box.textContent = `AI Data Analyst: ${ans}`;
  box.classList.remove("hidden");
}

// ============================================================================
// 4. LIVE WEBSITE ACCESSIBILITY, PERFORMANCE & SECURITY CHECKER (/api/audit)
// ============================================================================
function setAuditTarget(url) {
  const inp = document.getElementById("audit-url-input");
  if (inp) inp.value = url;
  runWebsiteAudit();
}

async function runWebsiteAudit() {
  const inp = document.getElementById("audit-url-input");
  const out = document.getElementById("audit-results-container");
  const btn = document.getElementById("btn-run-audit");
  if (!inp || !out) return;

  const targetUrl = inp.value.trim();
  if (!targetUrl.startsWith("http://") && !targetUrl.startsWith("https://")) {
    showToast("Enter a valid https:// URL");
    return;
  }

  out.classList.remove("hidden");
  out.innerHTML = `<div class="lg:col-span-12 text-xs text-[#9aa0ad] font-mono-code py-4">Running live DNS SSRF check, security header inspection, WCAG landmark scan &amp; SEO audit on ${escapeHtml(targetUrl)}...</div>`;
  if (btn) btn.disabled = true;

  try {
    const res = await fetch(`/api/audit?url=${encodeURIComponent(targetUrl)}`);
    const data = await res.json();
    if (!res.ok || !data.ok) {
      out.innerHTML = `<div class="lg:col-span-12 p-4 rounded-xl bg-red-500/15 border border-red-400/30 text-xs text-red-200">Audit blocked or failed: ${escapeHtml(data.error || "Network unavailable in local file preview")}</div>`;
      if (btn) btn.disabled = false;
      return;
    }

    const scoreCard = (label, val) => {
      const color = val >= 85 ? "#34d399" : val >= 65 ? "#fbbf24" : "#f87171";
      return `
        <div class="p-4 rounded-xl bg-white/[0.05] border border-white/10 text-center">
          <div class="text-2xl font-display font-bold" style="color:${color}">${val}</div>
          <div class="text-[11px] text-[#9aa0ad] mt-1">${label}</div>
        </div>`;
    };

    const renderList = (title, items) => `
      <div class="p-4 rounded-xl bg-white/[0.04] border border-white/10 space-y-2">
        <div class="text-xs font-semibold text-white">${title}</div>
        ${items.map((c) => `<div class="flex items-center gap-2 text-xs"><span class="${c.pass ? "text-[#34d399]" : "text-[#f87171]"} font-bold">${c.pass ? "✓" : "✕"}</span><span class="text-[#d1d5db]">${escapeHtml(c.name)}</span></div>`).join("")}
      </div>`;

    out.innerHTML = `
      <div class="lg:col-span-12 flex flex-wrap items-center justify-between gap-2 text-xs font-mono-code text-[#9aa0ad]">
        <span>Target: <strong class="text-white">${escapeHtml(data.title || data.url)}</strong> (HTTP ${data.httpStatus})</span>
        <span>TTFB: ${data.ttfbMs}ms • HTML: ${data.htmlKb} KB • AI Slop Terms: ${data.slopFound.length}</span>
      </div>
      <div class="lg:col-span-12 grid grid-cols-2 sm:grid-cols-5 gap-3">
        ${scoreCard("Overall", data.scores.overall)}
        ${scoreCard("Security", data.scores.security)}
        ${scoreCard("Accessibility", data.scores.accessibility)}
        ${scoreCard("SEO / Google", data.scores.seo)}
        ${scoreCard("Performance", data.scores.performance)}
      </div>
      <div class="lg:col-span-4">${renderList("Security Headers", data.checks.security)}</div>
      <div class="lg:col-span-4">${renderList("Accessibility (WCAG)", data.checks.accessibility)}</div>
      <div class="lg:col-span-4">${renderList("Google SEO &amp; Indexing", data.checks.seo)}</div>
    `;
  } catch {
    out.innerHTML = `<div class="lg:col-span-12 p-4 rounded-xl bg-white/[0.06] border border-white/15 text-xs text-[#d1d5db]">Live serverless audit runs on the deployed Vercel domain (<code class="text-white">/api/audit</code>). Open the live Vercel URL to scan any website in real time.</div>`;
  }
  if (btn) btn.disabled = false;
}

// ============================================================================
// 7. MAE — LIVE 3D VIDEO AVATAR (SILENT) + VOICE RECORD INPUT (MIC ONLY)
// ============================================================================
const MAE_HOVER_GREETINGS = [
  "Sorry, may I help you?",
  "Hi there! I'm Mae — happy to help you with this website.",
  "Need a hand? Click me anytime for a quick site tour."
];

const SITE_TOUR_STEPS = [
  {
    selector: "#demos",
    title: "Live Project Demos",
    body: "Switch tabs here to test BGround's 0-credit cutout studio, Philippine Skyland, Sonata, and Mark's CLI tools directly in your browser."
  },
  {
    selector: "#work",
    title: "All 12 Useful GitHub Projects",
    body: "Browse every shipped app and open-source repository from Mark's GitHub — filter by Live Web Apps, AI & Python Tools, or Ops & Backend."
  },
  {
    selector: "#analytics-dashboard",
    title: "7-Theme Data Studio & CSV Explorer",
    body: "Switch among 7 high-contrast themes, sort any table column, ask data questions, or upload your own .csv file for instant SVG charts."
  },
  {
    selector: "#website-checker",
    title: "Live Website Security & Accessibility Checker",
    body: "Enter any public URL (or click one of Mark's live apps) to run a real-time HTTPS/HSTS, CSP, WCAG accessibility, and Google SEO audit."
  },
  {
    selector: "#mae-dock",
    title: "Ask Mae Anytime",
    body: "Open Mae anytime to ask questions by typing or tapping the mic button to record your voice — or press Ctrl+K as a shortcut."
  }
];

let maeAnimTimer = null;
let maeHoverCooldownAt = 0;
let maeHoverBubbleTimer = null;
let maeHoverIdx = 0;
let currentTourIndex = -1;
let currentHighlightedEl = null;

function setMaeAvatarState(mode, autoResetMs = 0) {
  clearTimeout(maeAnimTimer);
  const shell = document.getElementById("mae-video-shell");
  const vIdle = document.getElementById("mae-vid-idle");
  const vHover = document.getElementById("mae-vid-hover");
  const vTalk = document.getElementById("mae-vid-talk");
  const orbVid = document.getElementById("mae-orb-video");

  const activeMode = mode === "talking" ? "talk" : mode === "hover" ? "hover" : "idle";
  [
    ["idle", vIdle],
    ["hover", vHover],
    ["talk", vTalk]
  ].forEach(([key, vid]) => {
    if (!vid) return;
    if (key === activeMode) {
      vid.classList.add("active");
      try {
        if (key !== "idle" && vid.paused) vid.currentTime = 0;
        const p = vid.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch {}
    } else {
      vid.classList.remove("active");
      if (key !== "idle") {
        try { vid.pause(); } catch {}
      }
    }
  });

  if (orbVid) {
    const targetSrc = activeMode === "talk" ? "media/mae-talk.mp4" : activeMode === "hover" ? "media/mae-hover.mp4" : "media/mae-idle.mp4";
    if (!orbVid.getAttribute("src")?.endsWith(targetSrc)) {
      orbVid.setAttribute("src", targetSrc);
      const p = orbVid.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
  }

  shell?.classList.toggle("speaking", mode === "talking" || mode === "hover");
  shell?.classList.toggle("listening", mode === "listening");

  if (autoResetMs > 0) {
    maeAnimTimer = setTimeout(() => {
      if (!STATE.maeListening) setMaeAvatarState("idle");
    }, autoResetMs);
  }
}

function showMaeHoverTooltip(text, durationMs = 3400) {
  const tip = document.getElementById("mae-hover-bubble");
  if (!tip) return;
  tip.textContent = text;
  tip.classList.add("visible");
  clearTimeout(maeHoverBubbleTimer);
  maeHoverBubbleTimer = setTimeout(() => tip.classList.remove("visible"), durationMs);
}

function triggerMaeHoverGreeting() {
  const now = Date.now();
  if (now - maeHoverCooldownAt < 4000) {
    setMaeAvatarState("hover", 2000);
    return;
  }
  maeHoverCooldownAt = now;
  const text = MAE_HOVER_GREETINGS[maeHoverIdx % MAE_HOVER_GREETINGS.length];
  maeHoverIdx += 1;

  const bubble = document.getElementById("mae-avatar-bubble");
  if (bubble) bubble.textContent = text;
  if (!STATE.maeOpen) showMaeHoverTooltip(text, 3600);
  setMaeAvatarState("hover", 2400);
}

function initMae3DAvatarInteraction() {
  const launcher = document.getElementById("mae-launcher");
  if (launcher) {
    launcher.addEventListener("mouseenter", () => {
      if (!STATE.maeOpen) triggerMaeHoverGreeting();
    });
  }

  const stage = document.getElementById("mae-avatar-stage");
  const shell = document.getElementById("mae-video-shell");
  if (stage && shell) {
    stage.addEventListener("mouseenter", () => {
      if (!STATE.maeListening) triggerMaeHoverGreeting();
    });
    stage.addEventListener("mousemove", (e) => {
      const r = stage.getBoundingClientRect();
      const rx = (((e.clientY - r.top) / r.height) - 0.5) * -14;
      const ry = (((e.clientX - r.left) / r.width) - 0.5) * 18;
      shell.style.transform = `perspective(700px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) scale(1.03)`;
    });
    stage.addEventListener("mouseleave", () => {
      shell.style.transform = "";
    });
  }
}

function interactWithMaeAvatar() {
  const bubble = document.getElementById("mae-avatar-bubble");
  if (bubble) bubble.textContent = "Hi! I'm Mae. I'm happy to help you explore Mark's website.";
  setMaeAvatarState("hover", 2400);
}

let activeRecognition = null;
function toggleMaeMic() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const micBtn = document.getElementById("mae-mic-btn");
  const bubble = document.getElementById("mae-avatar-bubble");

  if (!SpeechRec) {
    showToast("Voice recording requires Chrome or Edge");
    if (bubble) bubble.textContent = "Voice recording works in Chrome or Edge — or just type below!";
    return;
  }

  if (STATE.maeListening && activeRecognition) {
    activeRecognition.stop();
    return;
  }

  const rec = new SpeechRec();
  rec.lang = "en-US";
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  activeRecognition = rec;

  rec.onstart = () => {
    STATE.maeListening = true;
    micBtn?.classList.add("mic-btn-active");
    setMaeAvatarState("listening");
    if (bubble) bubble.textContent = "Listening... go ahead!";
  };
  rec.onresult = (event) => {
    const transcript = event.results?.[0]?.[0]?.transcript || "";
    if (transcript) {
      const inp = document.getElementById("mae-input");
      if (inp) inp.value = transcript;
      sendToMae(transcript);
    }
  };
  rec.onerror = () => {
    showToast("Mic permission needed or no voice heard");
  };
  rec.onend = () => {
    STATE.maeListening = false;
    micBtn?.classList.remove("mic-btn-active");
    setMaeAvatarState("idle");
  };
  rec.start();
}

function toggleMaePanel(force) {
  const panel = document.getElementById("mae-panel");
  if (!panel) return;
  const wasOpen = STATE.maeOpen;
  STATE.maeOpen = typeof force === "boolean" ? force : !STATE.maeOpen;
  panel.classList.toggle("open", STATE.maeOpen);

  if (STATE.maeOpen) {
    document.getElementById("mae-hover-bubble")?.classList.remove("visible");
    if (!wasOpen) setMaeAvatarState("hover", 2200);
    setTimeout(() => document.getElementById("mae-input")?.focus(), 140);
  } else {
    setMaeAvatarState("idle");
  }
}

function appendMaeMessage(role, text) {
  const box = document.getElementById("mae-messages");
  if (!box) return;
  const d = document.createElement("div");
  d.className = role === "user" ? "mae-msg-user" : "mae-msg-bot";
  d.textContent = text;
  box.appendChild(d);
  box.scrollTop = box.scrollHeight;
}

function maeQuickPrompt(text) {
  toggleMaePanel(true);
  sendToMae(text);
}

async function handleMaeSubmit(ev) {
  ev.preventDefault();
  const inp = document.getElementById("mae-input");
  const text = (inp?.value || "").trim();
  if (!text) return;
  inp.value = "";
  await sendToMae(text);
}

function runLocalMaeFallback(message) {
  const q = message.toLowerCase().trim();
  if (/(what date|today'?s date|what day|current date|what time|time is it)/.test(q)) {
    const now = new Date();
    const dStr = now.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
    const tStr = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    return `Today is ${dStr}, and it's ${tStr}. How can I help you with the website?`;
  }
  if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(q)) {
    return "Hi! I'm Mae. I'm happy to help you explore Mark's website.";
  }
  if (/(walkthrough|tour|how to use|guide)/.test(q)) {
    setTimeout(() => startSiteWalkthrough(), 350);
    return "Starting the 5-step website walkthrough for you now!";
  }
  if (/(contact|email|hire|phone|social|github|facebook|instagram)/.test(q)) {
    return "You can reach Mark at chesrakzxc@gmail.com, +63 995-814-0991, or on GitHub at github.com/whodakingofhell.";
  }
  if (/(bground|project|demo|github|skyland|sonata|paios|scanner|inventory|transcript)/.test(q)) {
    return "Mark has 12 useful projects listed under Projects — including BGround, Philippine Skyland, Sonata, PAIOS, system-intel-scanner, youtube-transcript-pro, and his Java 17 POS.";
  }
  if (/(security|pentest|csp|ssrf|hsts|checker|audit)/.test(q)) {
    return "Try the Website Checker section to audit any public URL live. This site enforces HSTS, strict CSP, anti-clickjacking, and SSRF protection.";
  }
  return "I'm happy to help you around Mark's website — ask me about his projects, how to use any tool, or click Site Walkthrough for a quick tour.";
}

async function sendToMae(text) {
  appendMaeMessage("user", text);
  STATE.maeHistory.push({ role: "user", text });
  const bubble = document.getElementById("mae-avatar-bubble");
  const badge = document.getElementById("mae-engine-badge");
  if (bubble) bubble.textContent = "Just a second...";

  let reply = null;
  let eng = "Live 3D";
  if (window.location.protocol !== "file:") {
    try {
      const r = await fetch("/api/mae", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: STATE.maeHistory.slice(-6) })
      });
      if (r.ok) {
        const d = await r.json();
        if (d?.reply) {
          reply = d.reply;
          eng = d.engine === "gemini-live" ? "Gemini Live" : "Assistant";
        }
      }
    } catch {}
  }
  if (!reply) reply = runLocalMaeFallback(text);

  if (badge) badge.textContent = `Mae • ${eng}`;
  if (bubble) bubble.textContent = reply.length > 110 ? reply.slice(0, 108) + "..." : reply;
  appendMaeMessage("assistant", reply);
  STATE.maeHistory.push({ role: "assistant", text: reply });
  setMaeAvatarState("talking", 2800);
}

// ============================================================================
// 7B. REWORKED INTERACTIVE WEBSITE WALKTHROUGH (Smooth Transitions, Silent)
// ============================================================================
function startSiteWalkthrough() {
  toggleMaePanel(false);
  currentTourIndex = 0;
  renderTourStep("next");
}

function goToTourStep(idx) {
  if (idx < 0 || idx >= SITE_TOUR_STEPS.length || idx === currentTourIndex) return;
  const dir = idx > currentTourIndex ? "next" : "prev";
  currentTourIndex = idx;
  renderTourStep(dir);
}

function stepSiteWalkthrough(delta) {
  const next = currentTourIndex + delta;
  if (next < 0) return;
  if (next >= SITE_TOUR_STEPS.length) {
    closeSiteWalkthrough();
    showToast("Walkthrough complete");
    return;
  }
  currentTourIndex = next;
  renderTourStep(delta > 0 ? "next" : "prev");
}

function renderTourStep(direction = "next") {
  const step = SITE_TOUR_STEPS[currentTourIndex];
  const card = document.getElementById("site-tour-card");
  const backdrop = document.getElementById("tour-backdrop");
  const content = document.getElementById("tour-content");
  if (!step || !card) return;

  if (currentHighlightedEl) {
    currentHighlightedEl.classList.remove("tour-highlight");
    currentHighlightedEl = null;
  }

  const target = document.querySelector(step.selector);
  if (target) {
    currentHighlightedEl = target;
    target.classList.add("tour-highlight");
    if (step.selector !== "#mae-dock") {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  // Smooth progress bar + clickable step dots
  const pct = ((currentTourIndex + 1) / SITE_TOUR_STEPS.length) * 100;
  const fill = document.getElementById("tour-progress-fill");
  if (fill) fill.style.width = `${pct}%`;

  const dotsEl = document.getElementById("tour-dots");
  if (dotsEl) {
    dotsEl.innerHTML = SITE_TOUR_STEPS.map((_, i) =>
      `<button type="button" onclick="goToTourStep(${i})" class="tour-dot ${i === currentTourIndex ? "active" : ""}" aria-label="Go to step ${i + 1}"></button>`
    ).join("");
  }

  document.getElementById("tour-step-badge").textContent = `Step ${currentTourIndex + 1} of ${SITE_TOUR_STEPS.length}`;
  document.getElementById("tour-step-title").textContent = step.title;
  document.getElementById("tour-step-body").textContent = step.body;

  if (content) {
    content.classList.remove("tour-slide-next", "tour-slide-prev");
    void content.offsetWidth;
    content.classList.add(direction === "prev" ? "tour-slide-prev" : "tour-slide-next");
  }

  const prevBtn = document.getElementById("tour-prev-btn");
  const nextBtn = document.getElementById("tour-next-btn");
  if (prevBtn) {
    prevBtn.disabled = currentTourIndex === 0;
    prevBtn.style.opacity = currentTourIndex === 0 ? "0.35" : "1";
  }
  if (nextBtn) {
    nextBtn.textContent = currentTourIndex === SITE_TOUR_STEPS.length - 1 ? "Finish ✓" : "Next →";
  }

  backdrop?.classList.add("active");
  card.classList.add("open");
  card.setAttribute("aria-hidden", "false");
}

function closeSiteWalkthrough() {
  currentTourIndex = -1;
  if (currentHighlightedEl) {
    currentHighlightedEl.classList.remove("tour-highlight");
    currentHighlightedEl = null;
  }
  document.getElementById("tour-backdrop")?.classList.remove("active");
  const card = document.getElementById("site-tour-card");
  if (card) {
    card.classList.remove("open");
    card.setAttribute("aria-hidden", "true");
  }
}

// ============================================================================
// 8. CASE STUDY MODAL
// ============================================================================
function openCaseStudy(key) {
  const cs = CASE_STUDIES[key];
  const m = document.getElementById("case-study-modal");
  if (!cs || !m) return;
  document.getElementById("cs-badge").textContent = cs.badge;
  document.getElementById("cs-title").textContent = cs.title;
  document.getElementById("cs-challenge").textContent = cs.challenge;
  document.getElementById("cs-solution").textContent = cs.solution;
  document.getElementById("cs-metrics").innerHTML = cs.metrics.map((x) => `<li>${escapeHtml(x)}</li>`).join("");
  document.getElementById("cs-stack").innerHTML = cs.stack.map((x) => `<span class="px-2.5 py-1 rounded-full bg-[#f1f3f6] text-[11px] font-mono-code">${escapeHtml(x)}</span>`).join("");
  document.getElementById("cs-github").href = safeUrl(cs.github);
  document.getElementById("cs-live").href = safeUrl(cs.live);
  m.classList.remove("hidden");
  m.classList.add("flex");
}
function closeCaseStudy() {
  const m = document.getElementById("case-study-modal");
  m?.classList.add("hidden");
  m?.classList.remove("flex");
}

// ============================================================================
// BOOTSTRAP
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  const bar = document.getElementById("reading-progress-bar");
  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (bar && h > 0) bar.style.width = `${Math.min(100, (window.scrollY / h) * 100)}%`;
  }, { passive: true });

  // Keyboard shortcuts:
  // Ctrl + K -> Open Mae Voice AI
  // Escape -> Close active modal/panel
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      toggleMaePanel();
    } else if (e.key === "ArrowRight" && currentTourIndex >= 0) {
      e.preventDefault();
      stepSiteWalkthrough(1);
    } else if (e.key === "ArrowLeft" && currentTourIndex >= 0) {
      e.preventDefault();
      stepSiteWalkthrough(-1);
    } else if (e.key === "Escape") {
      closeCaseStudy();
      closeSiteWalkthrough();
      toggleMaePanel(false);
    }
  });

  initAntigravityCanvas("hero-particle-canvas", "light");
  initAntigravityCanvas("obsidian-particle-canvas", "dark");
  initAntigravityCanvas("cta-particle-canvas", "dark");
  initMagneticPills();
  initTypewriterMorph();
  initScrollManifesto();
  initWaveRibbon();
  initMae3DAvatarInteraction();

  // Default Demo + 7-Theme Dashboard + Live GitHub Pulse + Mae Greeting
  switchLiveDemo("bground");
  populateDashCategoryFilter();
  renderDashboard();
  loadReachGithub();
  appendMaeMessage("assistant", "Hi! I'm Mae. I'm happy to help you explore Mark's website.");
});

// ============================================================================
// 9. AGENT-REACH LIVE INTELLIGENCE HUB (GitHub Pulse + Radar + Clean Reader)
// ============================================================================
let reachRadarLoaded = false;

function switchReachTab(tab) {
  ["github", "radar", "read"].forEach((k) => {
    document.getElementById(`reach-tab-${k}`)?.classList.toggle("active", k === tab);
    document.getElementById(`reach-pane-${k}`)?.classList.toggle("hidden", k !== tab);
  });
  if (tab === "radar" && !reachRadarLoaded) {
    reachRadarLoaded = true;
    loadReachRadar("ai");
  }
}

async function loadReachGithub() {
  const grid = document.getElementById("reach-github-grid");
  if (!grid) return;
  if (window.location.protocol === "file:") {
    grid.innerHTML = `<div class="firm-card p-5 text-xs text-[#5a5f69]">Live GitHub telemetry loads on the deployed Vercel domain (<code class="font-mono-code">/api/reach?mode=github</code>).</div>`;
    return;
  }
  try {
    const res = await fetch("/api/reach?mode=github");
    const data = await res.json();
    if (!res.ok || !data.ok || !Array.isArray(data.items)) throw new Error("fail");
    grid.innerHTML = data.items
      .slice(0, 9)
      .map(
        (r) => `
        <a href="${safeUrl(r.url)}" target="_blank" rel="noopener noreferrer" class="firm-card p-4 block hover:border-[#111215] transition-colors space-y-2">
          <div class="flex items-center justify-between gap-2 text-[11px] font-mono-code text-[#5a5f69]">
            <span class="px-2 py-0.5 rounded-full bg-[#f1f3f6] text-[#111215]">${escapeHtml(r.language)}</span>
            <span>Updated ${escapeHtml(r.updated)}</span>
          </div>
          <div class="font-display font-bold text-sm text-[#111215] truncate">${escapeHtml(r.name)}</div>
          <p class="text-xs text-[#5a5f69] line-clamp-2">${escapeHtml(r.description)}</p>
        </a>`
      )
      .join("");
  } catch {
    grid.innerHTML = `<div class="firm-card p-5 text-xs text-[#5a5f69]">Could not load live GitHub feed right now. Visit <a href="https://github.com/whodakingofhell" target="_blank" rel="noopener noreferrer" class="text-[#1a73e8] underline">github.com/whodakingofhell</a> directly.</div>`;
  }
}

async function loadReachRadar(topic = "ai") {
  const list = document.getElementById("reach-radar-list");
  if (!list) return;
  list.innerHTML = `<div class="firm-card p-5 text-xs text-[#5a5f69]">Fetching live Hacker News &amp; Dev.to stories (${escapeHtml(topic)})...</div>`;
  if (window.location.protocol === "file:") {
    list.innerHTML = `<div class="firm-card p-5 text-xs text-[#5a5f69]">Live AI &amp; Dev Radar runs via <code class="font-mono-code">/api/reach?mode=radar</code> on Vercel.</div>`;
    return;
  }
  try {
    const res = await fetch(`/api/reach?mode=radar&topic=${encodeURIComponent(topic)}`);
    const data = await res.json();
    if (!res.ok || !data.ok || !Array.isArray(data.items)) throw new Error("fail");
    list.innerHTML = data.items
      .map(
        (it) => `
        <a href="${safeUrl(it.url)}" target="_blank" rel="noopener noreferrer" class="firm-card p-4 block hover:border-[#111215] transition-colors space-y-1.5">
          <div class="flex items-center justify-between text-[11px] font-mono-code">
            <span class="px-2 py-0.5 rounded-full bg-[#e6f4ea] text-[#137333] font-semibold">${escapeHtml(it.source)}</span>
            <span class="text-[#767c89]">${escapeHtml(it.date)}</span>
          </div>
          <div class="font-display font-bold text-sm text-[#111215] leading-snug">${escapeHtml(it.title)}</div>
          <div class="text-[11px] text-[#5a5f69]">${escapeHtml(it.meta)}</div>
        </a>`
      )
      .join("");
  } catch {
    list.innerHTML = `<div class="firm-card p-5 text-xs text-[#5a5f69]">Live radar temporarily unreachable. Try again shortly.</div>`;
  }
}

async function runReachReader() {
  const inp = document.getElementById("reach-read-url");
  const out = document.getElementById("reach-read-output");
  if (!inp || !out) return;
  const target = inp.value.trim();
  if (!target.startsWith("http://") && !target.startsWith("https://")) {
    showToast("Enter a valid public https:// URL");
    return;
  }
  out.classList.remove("hidden");
  out.innerHTML = `<div class="font-mono-code text-[#5a5f69]">Running SSRF check &amp; extracting clean readable text from ${escapeHtml(target)}...</div>`;
  try {
    const res = await fetch(`/api/reach?mode=read&url=${encodeURIComponent(target)}`);
    const data = await res.json();
    if (!res.ok || !data.ok) {
      out.innerHTML = `<div class="text-[#b91c1c] font-medium">Blocked or unreadable: ${escapeHtml(data.error || "Unavailable")}</div>`;
      return;
    }
    const slopBadge = data.slopHits.length === 0
      ? `<span class="px-2 py-0.5 rounded-full bg-[#e6f4ea] text-[#137333] font-semibold">0 AI Slop</span>`
      : `<span class="px-2 py-0.5 rounded-full bg-[#fef2f2] text-[#b91c1c] font-semibold">${data.slopHits.length} AI Slop (${escapeHtml(data.slopHits.join(", "))})</span>`;
    out.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#dcdfe6]">
        <strong class="font-display text-sm text-[#111215]">${escapeHtml(data.title)}</strong>
        <div class="flex flex-wrap items-center gap-2 font-mono-code text-[11px]">
          <span>${data.wordCount} words • ${data.readMinutes} min read</span>
          ${slopBadge}
        </div>
      </div>
      <pre class="whitespace-pre-wrap font-sans text-xs text-[#2b303a] leading-relaxed max-h-[280px] overflow-y-auto thin-scroll">${escapeHtml(data.excerpt)}</pre>`;
  } catch {
    out.innerHTML = `<div class="text-[#5a5f69]">Clean Web Reader runs live on the deployed Vercel domain (<code class="font-mono-code">/api/reach?mode=read</code>).</div>`;
  }
}
