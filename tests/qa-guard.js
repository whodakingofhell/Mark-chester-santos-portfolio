// Automated CI & Weekly Security/QA Guard for Mark Chester Portfolio
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const root = path.resolve(__dirname, "..");
let passed = 0;
let failed = 0;

function check(label, cond, err) {
  if (cond) {
    console.log(`[PASS] ${label}`);
    passed++;
  } else {
    console.error(`[FAIL] ${label}${err ? " -> " + err : ""}`);
    failed++;
  }
}

function mockRes() {
  return {
    statusCode: 200,
    headers: {},
    body: null,
    setHeader(k, v) { this.headers[k] = v; },
    status(c) { this.statusCode = c; return this; },
    json(b) { this.body = b; return this; },
    send(b) { this.body = b; return this; }
  };
}

(async () => {
  // 1. JS Syntax Checks
  for (const f of ["app.js", "pdf-export.js", "attention-rl-engine.js", "api/owner-auth.js", "api/audit.js", "api/jobs.js", "api/mae.js", "api/reach.js"]) {
    try {
      execFileSync(process.execPath, ["--check", path.join(root, f)]);
      check(`Syntax OK: ${f}`, true);
    } catch (e) {
      check(`Syntax OK: ${f}`, false, e.message);
    }
  }

  // 2. HTML, Anti-Slop, No 404 Sonata URL, No Print/PDF Bug
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  check("No dead 404 microsoft-setup-form1 link", !html.includes("microsoft-setup-form1.vercel.app"));
  check("No Print/PDF or window.print() bug", !/Print \/ PDF|window\.print\(\)/.test(html));
  check("@media print free of position:fixed", !/position\s*:\s*fixed/i.test(css.slice(css.indexOf("@media print"))));

  const visibleText = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]+>/g, " ").toLowerCase();
  const slopHits = ["delve", "unlock", "elevate", "empower", "seamless", "game-changer", "cutting-edge", "synergy", "unleash"]
    .filter((w) => new RegExp(`\\b${w}\\b`, "i").test(visibleText));
  check("Zero AI-slop clichés in visible HTML", slopHits.length === 0, slopHits.join(", "));

  // 3. Transformer Self-Attention & RL Engine Unit Tests
  const rlEngine = require(path.join(root, "attention-rl-engine.js"));
  const attnAi = rlEngine.computeSelfAttention("Build remote AI automation n8n Python webhook pipeline");
  const attnIt = rlEngine.computeSelfAttention("IT technical support representative AnyDesk Walmart escalations");
  check("Self-Attention produces normalized rows (sum ~ 1.0)", Math.abs(attnAi.matrix[0].reduce((a, b) => a + b, 0) - 1) < 1e-4);
  check("Self-Attention routes AI Automation JD to ai_automation", attnAi.trackScores[0].id === "ai_automation", attnAi.trackScores[0]?.id);
  check("Self-Attention routes IT Support JD to it_support", attnIt.trackScores[0].id === "it_support", attnIt.trackScores[0]?.id);
  const pAfter = rlEngine.recordRlReward("ai_automation", 1.0, "unit test");
  check("RL policy records episode & positive reward", pAfter.totalEpisodes >= 1 && pAfter.cumulativeReward > 0);

  // 4. ATS Vector PDF Generator Test (1-2 pages, never 13 duplicates)
  const pdfExp = require(path.join(root, "pdf-export.js"));
  const samplePdf = pdfExp.buildResumePdf({
    fullName: "MARK CHESTER R. SANTOS",
    contactLine: "Muntinlupa, PH | chesrakzxc@gmail.com",
    targetLine: "AI Automation Specialist",
    jobTitle: "AI Automation Specialist",
    company: "TestCo",
    summary: "Summary text.",
    skills: [["AI", "n8n, Python"]],
    experienceFirst: false,
    projects: [{ name: "PAIOS", meta: "TypeScript", bullets: ["Built automation."] }],
    experience: [{ role: "CSR", company: "IBEX", dates: "2025-2026", bullets: ["Resolved tickets."] }],
    education: { degree: "BSIT", school: "SMC", dates: "2017-2023" },
    certifications: ["ISC2"]
  });
  check("ATS PDF generates 1 clean page with valid %PDF header", samplePdf.pageCount === 1 && Buffer.from(samplePdf.bytes).toString("latin1", 0, 8) === "%PDF-1.4");

  // 5. SSRF Penetration Tests (/api/audit & /api/reach)
  const auditApi = require(path.join(root, "api/audit.js"));
  const reachApi = require(path.join(root, "api/reach.js"));
  for (const badUrl of ["http://169.254.169.254/latest/meta-data/", "http://127.0.0.1/", "http://localhost/", "file:///etc/passwd"]) {
    const ra = mockRes();
    await auditApi({ method: "GET", headers: { "x-forwarded-for": "10.1.0.1" }, query: { url: badUrl } }, ra);
    check(`SSRF blocked on /api/audit (${badUrl})`, ra.statusCode === 400);
    const rr = mockRes();
    await reachApi({ method: "GET", headers: { "x-forwarded-for": "10.1.0.2" }, query: { mode: "read", url: badUrl } }, rr);
    check(`SSRF blocked on /api/reach (${badUrl})`, rr.statusCode === 400);
  }

  console.log(`\nQA GUARD SUMMARY: ${passed} PASSED | ${failed} FAILED`);
  if (failed > 0) process.exit(1);
})();
