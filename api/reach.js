// Vercel Serverless Function: Hardened Agent-Reach Multi-Platform Intelligence Hub
// Inspired by github.com/Panniantong/Agent-Reach — zero API fees, strict DNS SSRF defense.
// Modes:
//   - github: Live public repository telemetry for github.com/whodakingofhell
//   - radar:  Live AI, Automation, Web & Security stories from Hacker News + Dev.to
//   - read:   SSRF-safe Clean Web Page Reader (extracts readable text + reading time + slop score)

const dns = require("dns").promises;
const net = require("net");

const rateBucket = new Map();
const MAX_REQ_PER_MIN = 18;

const SLOP_WORDS = [
  "delve", "unlock", "elevate", "empower", "seamless", "seamlessly",
  "game-changer", "cutting-edge", "next-level", "synergy", "revolutionize",
  "supercharge", "transformative", "unleash", "it's not just"
];

function getClientIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.length > 0) return fwd.split(",")[0].trim();
  return req.socket?.remoteAddress || "unknown";
}

function isPrivateIp(ip) {
  if (!ip) return true;
  if (net.isIPv4(ip)) {
    const p = ip.split(".").map(Number);
    if (p[0] === 10) return true;
    if (p[0] === 127) return true;
    if (p[0] === 0) return true;
    if (p[0] === 169 && p[1] === 254) return true;
    if (p[0] === 172 && p[1] >= 16 && p[1] <= 31) return true;
    if (p[0] === 192 && p[1] === 168) return true;
    if (p[0] === 100 && p[1] >= 64 && p[1] <= 127) return true;
    return false;
  }
  if (net.isIPv6(ip)) {
    const low = ip.toLowerCase();
    return low === "::1" || low.startsWith("fc") || low.startsWith("fd") || low.startsWith("fe80") || low.startsWith("::ffff:127.") || low.startsWith("::ffff:169.254.") || low.startsWith("::ffff:10.");
  }
  return true;
}

async function assertSafePublicUrl(rawUrl) {
  let u;
  try {
    u = new URL(String(rawUrl || "").trim());
  } catch {
    throw new Error("Enter a valid public https:// URL.");
  }
  if (u.protocol !== "https:" && u.protocol !== "http:") {
    throw new Error("Only http:// and https:// URLs are allowed.");
  }
  const host = u.hostname.toLowerCase();
  if (host === "localhost" || host.endsWith(".local") || host.endsWith(".internal")) {
    throw new Error("Local or internal hostnames are blocked.");
  }
  if (net.isIP(host)) {
    if (isPrivateIp(host)) throw new Error("Private IP addresses are blocked.");
    return u.href;
  }
  const records = await dns.lookup(host, { all: true }).catch(() => []);
  if (!records.length) throw new Error("Could not resolve domain.");
  for (const r of records) {
    if (isPrivateIp(r.address)) throw new Error("Blocked private network destination.");
  }
  return u.href;
}

async function fetchWithTimeout(url, opts = {}, timeoutMs = 6500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...opts, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function cleanHtmlToText(html) {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].replace(/\s+/g, " ").trim() : "Web Page";
  const body = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<nav[\s\S]*?<\/nav>/gi, " ")
    .replace(/<footer[\s\S]*?<\/footer>/gi, " ")
    .replace(/<(h1|h2|h3|p|li|br|div|article|section)[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return { title, text: body };
}

module.exports = async function handler(req, res) {
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const ip = getClientIp(req);
  const now = Date.now();
  const bucket = rateBucket.get(ip) || { count: 0, resetAt: now + 60000 };
  if (now > bucket.resetAt) {
    bucket.count = 0;
    bucket.resetAt = now + 60000;
  }
  bucket.count += 1;
  rateBucket.set(ip, bucket);
  if (bucket.count > MAX_REQ_PER_MIN) {
    return res.status(429).json({ error: "Rate limit reached. Wait a moment." });
  }

  const mode = String(req.query.mode || "github").toLowerCase();

  // MODE 1: Live GitHub Telemetry for Mark Chester Santos
  if (mode === "github") {
    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=900");
    try {
      const ghRes = await fetchWithTimeout(
        "https://api.github.com/users/whodakingofhell/repos?per_page=30&sort=updated",
        { headers: { "User-Agent": "MarkChesterPortfolio-AgentReach/1.0", Accept: "application/vnd.github+json" } }
      );
      if (!ghRes.ok) return res.status(502).json({ ok: false, error: "GitHub feed temporarily unavailable." });
      const repos = await ghRes.json();
      const useful = (Array.isArray(repos) ? repos : [])
        .filter((r) => !r.fork && r.name !== "Coursera")
        .slice(0, 12)
        .map((r) => ({
          name: r.name,
          description: r.description || "Production repository by Mark Chester Santos",
          language: r.language || "Web / Config",
          stars: r.stargazers_count || 0,
          updated: String(r.pushed_at || r.updated_at || "").slice(0, 10),
          url: r.html_url
        }));
      return res.status(200).json({ ok: true, mode: "github", count: useful.length, items: useful });
    } catch {
      return res.status(502).json({ ok: false, error: "Could not reach GitHub API." });
    }
  }

  // MODE 2: Live Multi-Platform AI & Engineering Radar (Hacker News + Dev.to — 0 API Keys!)
  if (mode === "radar") {
    res.setHeader("Cache-Control", "s-maxage=240, stale-while-revalidate=600");
    const topic = String(req.query.topic || "ai").toLowerCase().slice(0, 32);
    const topicMap = {
      ai: { hn: "AI agents automation", dev: "ai" },
      automation: { hn: "n8n workflow automation", dev: "automation" },
      security: { hn: "web security CSP SSRF", dev: "security" },
      nextjs: { hn: "Next.js React TypeScript", dev: "nextjs" }
    };
    const cfg = topicMap[topic] || topicMap.ai;

    try {
      const [hnRes, devRes] = await Promise.all([
        fetchWithTimeout(`https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(cfg.hn)}&tags=story&hitsPerPage=6`),
        fetchWithTimeout(`https://dev.to/api/articles?tag=${encodeURIComponent(cfg.dev)}&per_page=6&top=7`)
      ]);

      const items = [];
      if (hnRes.ok) {
        const hn = await hnRes.json();
        for (const h of (hn.hits || []).slice(0, 5)) {
          if (!h.title) continue;
          items.push({
            source: "Hacker News",
            title: h.title,
            url: h.url || `https://news.ycombinator.com/item?id=${h.objectID}`,
            meta: `${h.points || 0} pts • ${h.num_comments || 0} comments`,
            date: String(h.created_at || "").slice(0, 10)
          });
        }
      }
      if (devRes.ok) {
        const devs = await devRes.json();
        for (const d of (Array.isArray(devs) ? devs : []).slice(0, 5)) {
          if (!d.title || !d.url) continue;
          items.push({
            source: "Dev.to",
            title: d.title,
            url: d.url,
            meta: `${d.public_reactions_count || 0} reactions • ${d.reading_time_minutes || 3} min read`,
            date: String(d.published_at || "").slice(0, 10)
          });
        }
      }
      return res.status(200).json({ ok: true, mode: "radar", topic, count: items.length, items });
    } catch {
      return res.status(502).json({ ok: false, error: "Could not load live tech radar." });
    }
  }

  // MODE 3: SSRF-Hardened Clean URL Reader (like `agent-reach read <url>`)
  if (mode === "read") {
    res.setHeader("Cache-Control", "no-store");
    try {
      const safeUrl = await assertSafePublicUrl(req.query.url);
      const pageRes = await fetchWithTimeout(safeUrl, {
        redirect: "manual",
        headers: { "User-Agent": "MarkChesterPortfolio-AgentReach/1.0" }
      }, 7000);

      if (pageRes.status >= 300 && pageRes.status < 400) {
        return res.status(400).json({ ok: false, error: "Redirects are blocked for SSRF safety. Enter the final canonical URL." });
      }
      if (!pageRes.ok) {
        return res.status(502).json({ ok: false, error: `Target returned HTTP ${pageRes.status}` });
      }

      const ct = String(pageRes.headers.get("content-type") || "");
      if (!/text\/html|text\/plain|application\/json/i.test(ct)) {
        return res.status(400).json({ ok: false, error: "Only readable HTML/text pages are supported." });
      }

      const raw = (await pageRes.text()).slice(0, 180000);
      const { title, text } = cleanHtmlToText(raw);
      const words = text.split(/\s+/).filter(Boolean);
      const lower = text.toLowerCase();
      const slopHits = SLOP_WORDS.filter((w) => new RegExp(`\\b${w}\\b`, "i").test(lower));

      return res.status(200).json({
        ok: true,
        mode: "read",
        url: safeUrl,
        title: title.slice(0, 140),
        wordCount: words.length,
        readMinutes: Math.max(1, Math.round(words.length / 220)),
        slopHits,
        excerpt: text.slice(0, 1600)
      });
    } catch (err) {
      return res.status(400).json({ ok: false, error: err.message || "Blocked or unreadable URL." });
    }
  }

  return res.status(400).json({ ok: false, error: "Invalid mode. Use github, radar, or read." });
};
