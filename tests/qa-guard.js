// Automated CI & Security/QA Guard for Mark Chester Portfolio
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
  for (const f of ["app.js", "api/audit.js", "api/mae.js", "api/reach.js"]) {
    try {
      execFileSync(process.execPath, ["--check", path.join(root, f)]);
      check(`Syntax OK: ${f}`, true);
    } catch (e) {
      check(`Syntax OK: ${f}`, false, e.message);
    }
  }

  // 2. HTML, Anti-Slop, No 404 Sonata URL, No Print/PDF Bug, No AI Lab Widget Gimmick
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  check("No dead 404 microsoft-setup-form1 link", !html.includes("microsoft-setup-form1.vercel.app"));
  check("No Print/PDF or window.print() bug", !/Print \/ PDF|window\.print\(\)/.test(html));
  check("@media print free of position:fixed", !/position\s*:\s*fixed/i.test(css.slice(css.indexOf("@media print"))));
  check("No gimmicky RL/Attention widget in portfolio UI", !html.includes("transformer-rl-lab"));

  const visibleText = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]+>/g, " ").toLowerCase();
  const slopHits = ["delve", "unlock", "elevate", "empower", "seamless", "game-changer", "cutting-edge", "synergy", "unleash"]
    .filter((w) => new RegExp(`\\b${w}\\b`, "i").test(visibleText));
  check("Zero AI-slop clichés in visible HTML", slopHits.length === 0, slopHits.join(", "));

  // 4. SSRF Penetration Tests (/api/audit & /api/reach)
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
