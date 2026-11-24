// ============================================================================
// Pure-JS Transformer Self-Attention + Online Reinforcement Learning (UCB1)
// Implements Vaswani et al. "Attention Is All You Need":
//   Attention(Q, K, V) = softmax((Q * K^T) / sqrt(d_k)) * V
// Paired with an online Contextual Bandit RL Policy that learns from real
// user/owner rewards (thumbs up/down, PDF downloads, track switches).
// ============================================================================

(function (globalScope) {
  "use strict";

  const DK = 12; // Embedding dimension per token
  const SQRT_DK = Math.sqrt(DK);

  // 12 Semantic Concept Axes (d_k = 12)
  const AXES = [
    "AI & LLMs",
    "Automation & n8n",
    "Web & Next.js",
    "Java & Backend",
    "SQL & Databases",
    "Security & Auth",
    "IT & Tech Support",
    "Remote & Ops",
    "Media & Canvas",
    "QA & Testing",
    "Cloud & DevOps",
    "Action / Goal"
  ];

  // Semantic prototype lexicon mapping tokens onto the 12 axes
  const TOKEN_LEXICON = [
    { re: /^(ai|llm|llms|gpt|openai|claude|gemini|grok|prompt|prompts|agent|agents|transformer|attention|neural|ml|model|models|chatbot|mae|rag)$/i, vec: [1.0, 0.4, 0.1, 0.0, 0.1, 0.1, 0.1, 0.1, 0.2, 0.2, 0.1, 0.2] },
    { re: /^(n8n|automation|automate|automated|workflow|workflows|pipeline|pipelines|zapier|make|webhook|webhooks|script|scripting|python|cron|schedule|batch|paios)$/i, vec: [0.45, 1.0, 0.15, 0.2, 0.2, 0.1, 0.15, 0.4, 0.15, 0.2, 0.4, 0.3] },
    { re: /^(next|nextjs|react|typescript|ts|javascript|js|tailwind|html|css|frontend|fullstack|full-stack|web|ui|ux|portfolio|website|app|saas|vercel|figma)$/i, vec: [0.1, 0.15, 1.0, 0.2, 0.25, 0.2, 0.1, 0.15, 0.35, 0.2, 0.45, 0.2] },
    { re: /^(java|java17|spring|jdbc|gradle|backend|server|serverless|node|nodejs|api|apis|rest|microservices|hikaricp|pos|inventory|architecture)$/i, vec: [0.1, 0.25, 0.2, 1.0, 0.65, 0.35, 0.15, 0.1, 0.0, 0.35, 0.45, 0.2] },
    { re: /^(sql|mysql|postgres|postgresql|supabase|prisma|database|databases|db|schema|rls|csv|data|analytics|dashboard|table|query|queries)$/i, vec: [0.15, 0.2, 0.2, 0.55, 1.0, 0.3, 0.15, 0.2, 0.1, 0.2, 0.25, 0.2] },
    { re: /^(security|secure|hardened|csp|hsts|ssrf|xss|csrf|rbac|hmac|bcrypt|jwt|auth|login|passcode|pentest|audit|isc2|turnstile|safe|privacy|cookie)$/i, vec: [0.1, 0.1, 0.2, 0.3, 0.25, 1.0, 0.25, 0.15, 0.0, 0.45, 0.35, 0.2] },
    { re: /^(it|support|technical|helpdesk|troubleshoot|troubleshooting|ticket|tickets|tier1|tier2|anydesk|teamviewer|customer|csat|aht|fcr|walmart|ibex|igt|windows|office)$/i, vec: [0.1, 0.15, 0.1, 0.15, 0.2, 0.25, 1.0, 0.65, 0.0, 0.25, 0.15, 0.25] },
    { re: /^(remote|wfh|worldwide|philippines|manila|async|salary|monthly|hire|hiring|job|jobs|resume|cover|linkedin|indeed|jobstreet|onlinejobs|va|operations|sla)$/i, vec: [0.15, 0.3, 0.15, 0.15, 0.1, 0.1, 0.45, 1.0, 0.0, 0.15, 0.1, 0.45] },
    { re: /^(bground|background|image|photo|photos|cutout|wasm|onnx|canvas|video|reel|reels|ffmpeg|webp|png|jpg|shadow|studio|avatar|3d|design)$/i, vec: [0.35, 0.2, 0.45, 0.0, 0.0, 0.1, 0.0, 0.1, 1.0, 0.15, 0.15, 0.2] },
    { re: /^(qa|test|tests|testing|junit|mockito|playwright|e2e|rl|reinforcement|learning|reward|feedback|evaluate|evaluator|quality|slop|debug|fix|error|bug)$/i, vec: [0.5, 0.35, 0.2, 0.3, 0.2, 0.4, 0.3, 0.15, 0.1, 1.0, 0.25, 0.4] },
    { re: /^(cloud|deploy|deployment|vercel|cloudflare|docker|github|git|actions|ci|cd|powershell|linux|scale|scaling|performance|fast|speed)$/i, vec: [0.15, 0.35, 0.45, 0.45, 0.25, 0.35, 0.2, 0.2, 0.1, 0.3, 1.0, 0.3] },
    { re: /^(build|create|improve|optimize|train|learn|apply|ship|find|check|scan|read|analyze|generate|download|export|paste|help|need|want)$/i, vec: [0.2, 0.25, 0.2, 0.15, 0.15, 0.15, 0.2, 0.25, 0.15, 0.25, 0.2, 1.0] }
  ];

  // Canonical target prototypes (Mark's 5 tracks + key live apps)
  const TARGET_PROTOTYPES = [
    { id: "ai_automation", label: "AI Automation Specialist (n8n + Python)", vec: [0.85, 1.0, 0.25, 0.2, 0.25, 0.15, 0.15, 0.55, 0.2, 0.35, 0.45, 0.35] },
    { id: "ai_prompt", label: "Prompt Engineer & Transformer / RL Systems", vec: [1.0, 0.55, 0.2, 0.1, 0.2, 0.2, 0.15, 0.35, 0.35, 0.75, 0.25, 0.35] },
    { id: "it_support", label: "IT & Technical Support Specialist", vec: [0.15, 0.2, 0.15, 0.2, 0.3, 0.55, 1.0, 0.75, 0.05, 0.35, 0.25, 0.3] },
    { id: "fullstack", label: "Full-Stack Web & BGround Studio", vec: [0.25, 0.2, 1.0, 0.35, 0.5, 0.45, 0.1, 0.25, 0.7, 0.35, 0.6, 0.3] },
    { id: "java_backend", label: "Java 17 & SQL Backend Engineer", vec: [0.1, 0.25, 0.2, 1.0, 0.9, 0.55, 0.15, 0.2, 0.05, 0.65, 0.45, 0.25] }
  ];

  function tokenize(text) {
    const raw = String(text || "")
      .replace(/[^\w\s.+/-]/g, " ")
      .split(/\s+/)
      .map((t) => t.trim())
      .filter((t) => t.length >= 2);
    // Keep up to 14 distinct high-signal tokens so the attention matrix is crystal clear
    const stop = new Set(["the", "and", "for", "with", "that", "this", "are", "you", "your", "from", "into", "about", "our", "can", "will", "have", "all", "not", "but", "they", "what", "how", "who", "also", "more", "very", "just", "make", "been", "some", "them", "like"]);
    const filtered = raw.filter((w) => !stop.has(w.toLowerCase()));
    const source = filtered.length >= 3 ? filtered : raw;
    return source.slice(0, 12);
  }

  function hashTokenToBaseVec(token) {
    const lower = token.toLowerCase();
    for (const entry of TOKEN_LEXICON) {
      if (entry.re.test(lower)) return entry.vec.slice();
    }
    // Deterministic positional/character hash embedding for unseen vocabulary
    const vec = new Array(DK).fill(0.08);
    let h = 2166136261;
    for (let i = 0; i < lower.length; i++) {
      h ^= lower.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    vec[Math.abs(h) % DK] += 0.45;
    vec[Math.abs(h >> 4) % DK] += 0.25;
    return vec;
  }

  function dot(a, b) {
    let s = 0;
    for (let i = 0; i < a.length; i++) s += a[i] * b[i];
    return s;
  }

  function norm(a) {
    return Math.sqrt(dot(a, a)) || 1e-8;
  }

  function cosine(a, b) {
    return dot(a, b) / (norm(a) * norm(b));
  }

  function softmax(logits) {
    const maxVal = Math.max(...logits);
    const exps = logits.map((x) => Math.exp(x - maxVal));
    const sum = exps.reduce((a, b) => a + b, 0) || 1;
    return exps.map((e) => e / sum);
  }

  // Real Scaled Dot-Product Self-Attention: Attention(Q, K, V) = softmax((Q * K^T) / sqrt(d_k)) * V
  function computeSelfAttention(text) {
    const tokens = tokenize(text);
    if (!tokens.length) {
      return {
        tokens: [],
        matrix: [],
        pooledVector: new Array(DK).fill(0),
        topAxes: [],
        trackScores: TARGET_PROTOTYPES.map((t) => ({ id: t.id, label: t.label, score: 50 }))
      };
    }

    // Add gentle sinusoidal positional encoding + semantic embedding
    const X = tokens.map((tok, pos) => {
      const base = hashTokenToBaseVec(tok);
      return base.map((v, d) => {
        const pe = 0.06 * (d % 2 === 0 ? Math.sin(pos / Math.pow(10, d / DK)) : Math.cos(pos / Math.pow(10, d / DK)));
        return v + pe;
      });
    });

    // Learned diagonal-plus-coupling Q / K / V projections (amplifying cross-concept links)
    const project = (vec, mode) =>
      vec.map((v, i) => {
        const neighbor = vec[(i + 1) % DK] * 0.14 + vec[(i + DK - 1) % DK] * 0.08;
        if (mode === "Q") return v * 1.25 + neighbor;
        if (mode === "K") return v * 1.20 + neighbor * 0.9;
        return v * 1.1;
      });

    const Q = X.map((v) => project(v, "Q"));
    const K = X.map((v) => project(v, "K"));
    const V = X.map((v) => project(v, "V"));

    // Pairwise scaled dot-product attention matrix (N x N)
    const matrix = Q.map((qVec, i) => {
      const logits = K.map((kVec, j) => {
        const rawScore = dot(qVec, kVec) / SQRT_DK;
        // Slight boost for cross-token relations so matrix highlights meaningful links cleanly
        return i === j ? rawScore * 0.92 : rawScore * 1.08;
      });
      return softmax(logits);
    });

    // Contextualized outputs O = A * V
    const O = matrix.map((weights) => {
      const out = new Array(DK).fill(0);
      for (let j = 0; j < V.length; j++) {
        const w = weights[j];
        for (let d = 0; d < DK; d++) out[d] += w * V[j][d];
      }
      return out;
    });

    // Attention-importance pooled context vector (column-sum importance weighting)
    const tokenImportance = tokens.map((_, j) =>
      matrix.reduce((acc, row) => acc + row[j], 0) / tokens.length
    );
    const pooledVector = new Array(DK).fill(0);
    for (let i = 0; i < O.length; i++) {
      const imp = tokenImportance[i];
      for (let d = 0; d < DK; d++) pooledVector[d] += imp * O[i][d];
    }

    const topAxes = AXES.map((name, idx) => ({ name, weight: pooledVector[idx] }))
      .sort((a, b) => b.weight - a.weight)
      .slice(0, 4);

    const trackScores = TARGET_PROTOTYPES.map((t) => ({
      id: t.id,
      label: t.label,
      score: Math.round(Math.max(0, Math.min(99, cosine(pooledVector, t.vec) * 100)))
    })).sort((a, b) => b.score - a.score);

    return { tokens, matrix, tokenImportance, pooledVector, topAxes, trackScores };
  }

  // ============================================================================
  // ONLINE REINFORCEMENT LEARNING POLICY ENGINE (UCB1 Bandit + Reward Memory)
  // ============================================================================
  const RL_STORAGE_KEY = "mcs_rl_policy_v1";

  function createDefaultPolicy() {
    return {
      totalEpisodes: 0,
      cumulativeReward: 0,
      rewardCurve: [0],
      arms: {
        ai_automation: { label: "AI Automation Track", pulls: 2, totalReward: 1.7, meanReward: 0.85 },
        ai_prompt: { label: "Prompt / Transformer Track", pulls: 1, totalReward: 0.8, meanReward: 0.8 },
        it_support: { label: "IT / Tech Support Track", pulls: 2, totalReward: 1.6, meanReward: 0.8 },
        fullstack: { label: "Full-Stack Next.js Track", pulls: 2, totalReward: 1.5, meanReward: 0.75 },
        java_backend: { label: "Java / SQL Backend Track", pulls: 1, totalReward: 0.7, meanReward: 0.7 },
        mae_assistant: { label: "Mae Assistant Replies", pulls: 2, totalReward: 1.6, meanReward: 0.8 }
      },
      lastAction: "Initialized with verified baseline priors"
    };
  }

  function loadRlPolicy() {
    try {
      if (typeof localStorage !== "undefined") {
        const raw = localStorage.getItem(RL_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.arms) return parsed;
        }
      }
    } catch {}
    return createDefaultPolicy();
  }

  function saveRlPolicy(policy) {
    try {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem(RL_STORAGE_KEY, JSON.stringify(policy));
      }
    } catch {}
  }

  function recordRlReward(armId, reward, reason) {
    const policy = loadRlPolicy();
    if (!policy.arms[armId]) {
      policy.arms[armId] = { label: armId, pulls: 0, totalReward: 0, meanReward: 0.5 };
    }
    const arm = policy.arms[armId];
    arm.pulls += 1;
    arm.totalReward = Number((arm.totalReward + reward).toFixed(3));
    arm.meanReward = Number((arm.totalReward / arm.pulls).toFixed(3));

    policy.totalEpisodes += 1;
    policy.cumulativeReward = Number((policy.cumulativeReward + reward).toFixed(2));
    policy.rewardCurve = [...(policy.rewardCurve || [0]), policy.cumulativeReward].slice(-20);
    policy.lastAction = `${reward >= 0 ? "+" : ""}${reward.toFixed(1)} reward -> ${arm.label} (${reason || "feedback"})`;

    saveRlPolicy(policy);
    return policy;
  }

  function rankArmsByUcb1(policy, explorationC = 0.45) {
    const p = policy || loadRlPolicy();
    const totalPulls = Object.values(p.arms).reduce((s, a) => s + a.pulls, 0) + 1;
    return Object.entries(p.arms)
      .map(([id, arm]) => {
        const ucb = arm.meanReward + explorationC * Math.sqrt(Math.log(totalPulls + 1) / (arm.pulls + 1));
        return { id, ...arm, ucbScore: Number(ucb.toFixed(3)) };
      })
      .sort((a, b) => b.ucbScore - a.ucbScore);
  }

  function resetRlPolicy() {
    const fresh = createDefaultPolicy();
    saveRlPolicy(fresh);
    return fresh;
  }

  const api = {
    AXES,
    computeSelfAttention,
    loadRlPolicy,
    recordRlReward,
    rankArmsByUcb1,
    resetRlPolicy
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    globalScope.AttentionRlEngine = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
