(() => {
  "use strict";

  const C = window.CURRICULUM;
  const ITEMS = C.items;
  const BY_ID = Object.fromEntries(ITEMS.map((i) => [i.id, i]));
  const RUBRICS = C.rubrics;
  const KEY = "band8.v2";
  const SKILLS = ["scope", "thesis", "relevance", "development", "example", "cohesion", "lexis", "spelling"];
  const SKILL_LABEL = {
    scope: "Scope: answer what is asked", thesis: "Thesis: precise position", relevance: "Relevance: no drift",
    development: "Development: causal chains", example: "Examples that prove", cohesion: "Cohesion",
    lexis: "Precise vocabulary", spelling: "Spelling",
  };
  const STAGE_NAME = { 1: "Stage 1 · Rewire how you read the question", 2: "Stage 2 · Paragraphs and plans", 3: "Stage 3 · Full timed essays" };
  const XP = { right: 10, pass: 15, revise: 5 };
  const DEFAULT_MODEL = "gemini-3.5-flash-lite";
  // Retired models are swapped for the current one. Only the AI setting changes, never progress.
  const RETIRED = /^gemini-(1\.|2\.)/;

  const $ = (id) => document.getElementById(id);
  const app = $("app");
  const bar = $("bottombar");
  const fb = $("feedback");
  const btn = $("actionBtn");

  // ---------- storage ----------
  // history: one entry per finished session
  // { ts, date, stage, day, mode: "daily"|"review"|"extra", xp, items: [{ id, skill, kind, ok, pick?, text?, text2?, ai?, ai2?, verdict? }] }
  const blank = { version: 2, xp: 0, history: [] };
  function load() {
    try {
      const s = Object.assign({}, blank, JSON.parse(localStorage.getItem(KEY) || "{}"));
      s.history = (Array.isArray(s.history) ? s.history : []).filter((h) => h && Array.isArray(h.items));
      return s;
    } catch {
      try { const raw = localStorage.getItem(KEY); if (raw) localStorage.setItem(`${KEY}.broken.${Date.now()}`, raw); } catch {}
      return { ...blank, history: [] };
    }
  }
  let store = load();
  // another tab may have saved since we loaded
  const save = () => { store = merge(load(), store); store.updatedAt = Date.now(); localStorage.setItem(KEY, JSON.stringify(store)); };

  // ---------- dates ----------
  const dateStr = (d) => { const z = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; };
  const today = () => dateStr(new Date());
  const daysBetween = (a, b) => Math.round((new Date(`${b}T00:00:00`) - new Date(`${a}T00:00:00`)) / 86400000);

  // ---------- derived progress ----------
  const dailies = () => store.history.filter((h) => h.mode === "daily" || h.mode === "review");
  const doneToday = () => dailies().some((h) => h.date === today());
  const practiceDates = () => [...new Set(store.history.map((h) => h.date))].sort();
  function streak() {
    const days = practiceDates().filter((d) => d <= today());
    if (!days.length) return 0;
    if (daysBetween(days[days.length - 1], today()) > 1) return 0;
    let s = 1;
    for (let i = days.length - 1; i > 0; i--) { if (daysBetween(days[i - 1], days[i]) === 1) s++; else break; }
    return s;
  }
  const graded = (a) => a.ok === true || a.ok === false;
  const attempts = () => store.history.flatMap((h) => h.items.map((it) => ({ ...it, date: h.date, ts: h.ts, stage: h.stage })));
  const autoAttempts = () => attempts().filter((a) => a.kind !== "free");
  const pct = (arr) => (arr.length ? Math.round((100 * arr.filter((a) => a.ok).length) / arr.length) : null);

  function skillStats() {
    const out = {};
    const all = attempts().filter(graded);
    SKILLS.forEach((s) => {
      const mine = all.filter((a) => a.skill === s);
      out[s] = { n: mine.length, life: pct(mine), recent: pct(mine.slice(-12)) };
    });
    return out;
  }

  // Which stage and curriculum day are we on?
  function position() {
    const d = dailies();
    const s1days = new Set(d.filter((h) => h.stage === 1 && h.mode === "daily").map((h) => h.day));
    const s1review = d.filter((h) => h.stage === 1 && h.mode === "review").length;
    const s2 = d.filter((h) => h.stage === 2);
    const s2days = new Set(s2.filter((h) => h.mode === "daily").map((h) => h.day));
    const s3 = d.filter((h) => h.stage === 3);
    const later = d.some((h) => h.stage >= 2);

    // Stage 1: days 1 to 10, then review days until the gate is met (at most 4)
    const s1DayList = [...new Set(ITEMS.filter((i) => i.stage === 1).map((i) => i.day))].sort((a, b) => a - b);
    const nextS1 = s1DayList.find((x) => !s1days.has(x));
    if (!later && nextS1 !== undefined) return { stage: 1, day: nextS1, mode: "daily" };
    const g1 = gate1();
    if (!later && !g1.met && s1review < 4) return { stage: 1, day: s1DayList[s1DayList.length - 1], mode: "review", gate: g1, reviewLeft: 4 - s1review };

    // Stage 2
    const s2DayList = [...new Set(ITEMS.filter((i) => i.stage === 2).map((i) => i.day))].sort((a, b) => a - b);
    const nextS2 = s2DayList.find((x) => !s2days.has(x));
    const g2 = gate2();
    const s2review = s2.filter((h) => h.mode === "review").length;
    if (!s3.length && !g2.met) {
      if (nextS2 !== undefined) return { stage: 2, day: nextS2, mode: "daily", gate: g2, warned: !g1.met };
      if (s2review < 4) return { stage: 2, day: s2DayList[s2DayList.length - 1] || 25, mode: "review", gate: g2, reviewLeft: 4 - s2review };
    }

    // Stage 3: an essay every second day, skill practice in between
    const essays = s3.filter((h) => h.mode === "daily");
    const last = s3[s3.length - 1];
    const s3Items = ITEMS.filter((i) => i.stage === 3).sort((a, b) => a.day - b.day);
    return {
      stage: 3, day: 26 + s3.length, mode: !last || last.mode !== "daily" ? "daily" : "review",
      essay: s3Items[essays.length % s3Items.length], gate: gate3(), warned: !g2.met,
    };
  }

  function gate1() {
    const acc = pct(autoAttempts().filter((a) => a.stage === 1).slice(-30)) ?? 0;
    const st = skillStats();
    const avail = (s) => ITEMS.filter((i) => i.stage === 1 && i.skill === s && i.kind !== "free").length;
    const weak = SKILLS.filter((s) => st[s].n > 0 && (st[s].n < Math.min(4, avail(s)) || st[s].life < 75));
    const frees = attempts().filter((a) => a.stage === 1 && a.kind === "free" && graded(a)).slice(-10);
    const passes = frees.filter((a) => a.ok).length;
    return {
      met: acc >= 85 && !weak.length && passes >= 7,
      lines: [
        [`Accuracy on your last 30 questions: ${acc}%`, acc >= 85, "need 85%"],
        [weak.length ? `Skills below 75% (or too few attempts): ${weak.map((s) => SKILL_LABEL[s]).join(", ")}` : "Every skill at 75% or more", !weak.length, "need all"],
        [`Sentences passed (last 10): ${passes}`, passes >= 7, "need 7"],
      ],
    };
  }
  function gate2() {
    const s2 = attempts().filter((a) => a.stage === 2);
    const days = new Set(store.history.filter((h) => h.stage === 2 && h.mode === "daily").map((h) => h.day)).size;
    const acc = pct(s2.filter((a) => a.kind !== "free").slice(-15)) ?? 0;
    const plans = s2.filter((a) => a.kind === "free" && graded(a));
    let run = 0;
    for (let i = plans.length - 1; i >= 0 && plans[i].ok; i--) run++;
    return {
      met: days >= 12 && acc >= 80 && run >= 3,
      lines: [
        [`Stage 2 days done: ${days}`, days >= 12, "need 12"],
        [`Paragraph accuracy (last 15): ${acc}%`, acc >= 80, "need 80%"],
        [`Plans rated ready in a row: ${run}`, run >= 3, "need 3"],
      ],
    };
  }
  function gate3() {
    const es = attempts().filter((a) => a.stage === 3 && a.kind === "free" && a.ai && a.ai.TR).slice(-5);
    const at8 = es.filter((e) => ["TR", "CC", "LR", "GRA"].every((k) => e.ai[k] && e.ai[k].band >= 8)).length;
    return { met: at8 >= 4, lines: [[`Essays at 8+ in every criterion (last 5): ${at8}`, at8 >= 4, "need 4 to be test-ready"]] };
  }

  // ---------- spaced repetition ----------
  // A question you miss returns after 1, then 3, then 7 days. Two right in a row after the miss retires it.
  function dueReviews() {
    const byItem = {};
    autoAttempts().forEach((a) => (byItem[a.id] = byItem[a.id] || []).push(a));
    const due = [];
    Object.entries(byItem).forEach(([id, list]) => {
      if (!BY_ID[id]) return;
      let m = -1;
      list.forEach((a, k) => { if (!a.ok) m = k; });
      if (m < 0) return;
      const rightSince = list.length - 1 - m;
      if (rightSince >= 2) return;
      const gap = [1, 3, 7][rightSince];
      const last = list[list.length - 1];
      if (daysBetween(last.date, today()) >= gap) due.push({ id, skill: BY_ID[id].skill });
    });
    return due;
  }
  function weakSkills() {
    const st = skillStats();
    return SKILLS.filter((s) => st[s].n >= 4 && st[s].recent < 80).sort((a, b) => st[a].recent - st[b].recent);
  }
  // auto items of a skill from stages up to `stage`, least recently seen first
  function itemsForSkill(skill, stage, n, exclude) {
    const seen = {};
    attempts().forEach((a) => (seen[a.id] = a.ts));
    return ITEMS.filter((i) => i.skill === skill && i.stage <= Math.min(stage, 2) && i.kind !== "free" && !exclude.has(i.id))
      .sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0))
      .slice(0, n);
  }

  function buildSession() {
    const pos = position();
    let list = [];
    const used = new Set();
    const add = (it, review) => { if (it && !used.has(it.id)) { used.add(it.id); list.push({ item: it, review }); } };
    const fill = (skills, target) => {
      for (let r = 0; list.length < target && r < 6; r++) {
        skills.forEach((s) => { if (list.length < target) itemsForSkill(s, pos.stage, 1, used).forEach((i) => add(i, true)); });
      }
    };

    if (pos.mode === "daily" && pos.stage < 3) {
      ITEMS.filter((i) => i.stage === pos.stage && i.day === pos.day).forEach((i) => add(i, false));
    } else if (pos.stage === 3 && pos.mode === "daily") {
      add(pos.essay, false);
    } else {
      let skills = weakSkills();
      if (pos.stage === 3) {
        const lastEssay = attempts().filter((a) => a.stage === 3 && a.ai && a.ai.fixTomorrow).pop();
        const tag = lastEssay && lastEssay.ai.fixTomorrow.tag;
        if (SKILLS.includes(tag)) skills = [tag, ...skills.filter((s) => s !== tag)];
      }
      dueReviews().forEach((d) => list.length < 3 && add(BY_ID[d.id], true));
      fill(skills.length ? skills : shuffle(SKILLS), pos.stage === 3 ? 3 : 5);
    }

    if (pos.mode === "daily" && pos.stage < 3) {
      const weak = weakSkills();
      const rank = (s) => (weak.includes(s) ? weak.indexOf(s) : 99);
      const due = dueReviews().sort((a, b) => rank(a.skill) - rank(b.skill));
      due.slice(0, 2).forEach((d) => add(BY_ID[d.id], true));
      if (weak.length && !due.slice(0, 2).some((d) => d.skill === weak[0])) itemsForSkill(weak[0], pos.stage, 1, used).forEach((i) => add(i, true));
    }
    // the free-write always comes last
    list = [...list.filter((x) => x.item.kind !== "free"), ...list.filter((x) => x.item.kind === "free")];
    return { pos, list };
  }

  // ---------- AI feedback (Gemini, key stays on this device) ----------
  const AIKEY = "band8.ai"; // { key, model }
  const aiCfg = () => { try { return JSON.parse(localStorage.getItem(AIKEY) || "{}"); } catch { return {}; } };
  try { const c = aiCfg(); if (c.key && (!c.model || /^gemini-(1\.|2\.)/.test(c.model))) localStorage.setItem(AIKEY, JSON.stringify({ ...c, model: "gemini-3.5-flash-lite" })); } catch {}
  const hasAI = () => !!aiCfg().key;

  function graderInput(item, text, extra = {}) {
    const r = item.rubric || {};
    const ref = r.ref || "freeWrite";
    const parts = [`IELTS Task 2 prompt: ${item.prompt || "(none)"}`, `Task: ${item.stem}`];
    if (item.passage) parts.push(`Passage: ${item.passage}`);
    if (ref === "freeWrite") {
      parts.push(`Allowed sentences: ${r.maxSentences || 1}`);
      parts.push(`Checks:\n${(r.checks || []).map((c, i) => `${i + 1}. ${c}`).join("\n")}`);
      parts.push(`Common failure: ${r.commonFailure}`);
      parts.push(`Band 8 reference: ${r.band8}`);
    } else if (ref === "plan") {
      parts.push(`Rubric lines:\n${RUBRICS.plan.lines.join("\n")}`);
      parts.push(`Known traps in this prompt:\n${(r.traps || []).join("\n")}`);
      if (r.band8) parts.push(`Band 8 reference plan: ${r.band8}`);
    } else {
      parts.push(`Known traps in this prompt:\n${(r.traps || []).join("\n")}`);
      parts.push(`Word count: ${extra.words}. Time taken: ${extra.minutes} minutes (limit ${r.minutes || 40}).`);
    }
    parts.push(`Learner's text:\n"""${text}"""`);
    return { system: RUBRICS[ref].systemPrompt, user: parts.join("\n\n"), ref };
  }

  async function askAI(item, text, extra) {
    try { return await askOnce(item, text, extra); } catch (e) {
      const m = aiCfg().model || DEFAULT_MODEL;
      if (m === DEFAULT_MODEL || !/no longer available|not found|not supported|deprecated/i.test(e.message || "")) throw e;
      localStorage.setItem(AIKEY, JSON.stringify({ ...aiCfg(), model: DEFAULT_MODEL }));
      return askOnce(item, text, extra);
    }
  }
  async function askOnce(item, text, extra) {
    const { key, model } = aiCfg();
    const g = graderInput(item, text, extra);
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model || DEFAULT_MODEL)}:generateContent`;
    const ctl = new AbortController(), lim = setTimeout(() => ctl.abort(), 120000);
    try {
    const res = await fetch(url, {
      signal: ctl.signal,
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: g.system }] },
        contents: [{ role: "user", parts: [{ text: g.user }] }],
        generationConfig: { responseMimeType: "application/json", temperature: 0.2 },
      }),
    });
    if (!res.ok) {
      let msg = `AI error ${res.status}`;
      try { const j = await res.json(); if (j.error && j.error.message) msg = j.error.message; } catch {}
      if (res.status === 429) msg = "Free-tier limit reached for now. Wait a minute and try again, or use Copy for Claude.";
      throw new Error(msg);
    }
    const j = await res.json();
    const cand = j.candidates && j.candidates[0];
    const t = cand && cand.content && (cand.content.parts || []).filter((p) => !p.thought).map((p) => p.text || "").join("");
    if (!t) throw new Error("The AI returned nothing. Try again.");
    return JSON.parse(t.replace(/^```(json)?\s*|\s*```$/g, ""));
    } catch (e) { throw e.name === "AbortError" ? new Error("The AI took too long. Your writing is still here: try again.") : e; }
    finally { clearTimeout(lim); }
  }

  function claudePrompt(item, text, extra) {
    const g = graderInput(item, text, extra);
    return `${g.system}\n\nReply in plain readable text rather than JSON, with the same content.\n\n${g.user}`;
  }

  // ---------- cloud sync (private GitHub Gist) ----------
  const SYNC = "band8.sync";
  const FILE = "band8-progress.json";
  const syncCfg = () => { try { return JSON.parse(localStorage.getItem(SYNC) || "{}"); } catch { return {}; } };
  const setSync = (patch) => localStorage.setItem(SYNC, JSON.stringify({ ...syncCfg(), ...patch }));
  let syncState = "idle", syncError = "";

  async function ghApi(path, opts = {}) {
    const ctl = new AbortController(), lim = setTimeout(() => ctl.abort(), 20000);
    try {
    const res = await fetch(`https://api.github.com${path}`, {
      ...opts, signal: ctl.signal, cache: "no-store",
      headers: {
        Authorization: `Bearer ${syncCfg().token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28",
        ...(opts.body ? { "Content-Type": "application/json" } : {}),
      },
    });
    if (!res.ok) throw new Error(res.status === 401 ? "Token rejected (expired or wrong)" : res.status === 404 ? "Gist not found, or the token lacks gist access" : `GitHub error ${res.status}`);
    return await res.json();
    } catch (e) { throw e.name === "AbortError" ? new Error("GitHub took too long") : e instanceof TypeError ? new Error("Could not reach GitHub. Check your connection.") : e; }
    finally { clearTimeout(lim); }
  }
  function merge(a, b) {
    const hist = new Map();
    [...(a.history || []), ...(b.history || [])].filter((h) => h && Array.isArray(h.items)).forEach((h) => hist.set(h.ts, h));
    const history = [...hist.values()].sort((x, y) => x.ts - y.ts);
    return { ...blank, history, xp: history.reduce((n, h) => n + (h.xp || 0), 0), updatedAt: Math.max(a.updatedAt || 0, b.updatedAt || 0) };
  }
  async function pull() {
    const g = await ghApi(`/gists/${syncCfg().gistId}`);
    const f = g.files && g.files[FILE];
    const other = !!(g.files && g.files["aieng-progress.json"]);
    if (!f && !other) throw new Error("Progress file missing from the gist");
    // A cloud copy that cannot be read is never treated as empty: that would overwrite it.
    let remote = { history: [] };
    if (f) {
      let text = f.content;
      if (f.truncated) {
        const ctl = new AbortController(), lim = setTimeout(() => ctl.abort(), 30000);
        try {
          const raw = await fetch(f.raw_url, { cache: "no-store", signal: ctl.signal });
          if (!raw.ok) throw new Error();
          text = await raw.text();
        } catch { throw new Error("Could not read the cloud copy, so it was left untouched"); } finally { clearTimeout(lim); }
      }
      try { remote = JSON.parse(text); } catch { throw new Error("The cloud copy could not be read, so it was left untouched"); }
      if (!remote || !Array.isArray(remote.history)) throw new Error("The cloud copy looks wrong, so it was left untouched");
    }
    store = merge(merge(load(), store), remote);
    localStorage.setItem(KEY, JSON.stringify(store));
    return !f || JSON.stringify(store.history) !== JSON.stringify(remote.history);
  }
  async function push() {
    await ghApi(`/gists/${syncCfg().gistId}`, { method: "PATCH", body: JSON.stringify({ files: { [FILE]: { content: JSON.stringify(store, null, 1) } } }) });
  }
  async function syncNow() {
    if (!syncCfg().token || !syncCfg().gistId) return;
    syncState = "syncing"; refreshCards();
    try {
      // push only when there is something new, then read back in case another device saved at the same moment
      for (let i = 0; await pull(); i++) {
        if (i >= 3) throw new Error("GitHub did not keep the save yet. It will retry.");
        await push();
      }
      setSync({ lastSync: Date.now(), pending: false }); syncState = "ok"; }
    catch (e) { setSync({ pending: true }); syncState = "error"; syncError = e.message || "Could not reach GitHub"; }
    if (!session) home(); else refreshCards();
  }
  async function connect(token) {
    setSync({ token, gistId: null });
    syncState = "syncing"; refreshCards();
    try {
      let gistId = null;
      for (let page = 1; page <= 5 && !gistId; page++) {
        const list = await ghApi(`/gists?per_page=100&page=${page}`);
        const hit = list.find((g) => g.files && g.files[FILE]) || list.find((g) => g.files && g.files["aieng-progress.json"]);
        if (hit) gistId = hit.id;
        if (list.length < 100) break;
      }
      if (!gistId) {
        const g = await ghApi("/gists", { method: "POST", body: JSON.stringify({ description: "Band 8 IELTS drill progress", public: false, files: { [FILE]: { content: JSON.stringify(store, null, 1) } } }) });
        gistId = g.id;
      }
      setSync({ gistId });
      await syncNow();
    } catch (e) {
      localStorage.removeItem(SYNC); syncState = "error"; syncError = e.message || "Could not connect";
      if (!session) home();
    }
  }

  // ---------- UI helpers ----------
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const words = (t) => (t.trim().match(/\S+/g) || []).length;

  function updateTop() { $("streak").textContent = streak(); $("xp").textContent = store.xp; }
  function setProgress(frac) { $("progressFill").style.width = `${Math.round(frac * 100)}%`; }
  function setFeedback(kind, text, sub) {
    bar.classList.remove("good", "bad");
    if (kind) bar.classList.add(kind);
    fb.innerHTML = text ? `${esc(text)}${sub ? `<small>${esc(sub)}</small>` : ""}` : "";
  }
  let action = null;
  function setAction(label, enabled, fn) { if (btn.textContent !== label) Shared.screen(); btn.textContent = label; btn.disabled = !enabled; action = fn; }
  btn.addEventListener("click", () => { if (!btn.disabled && action) action(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !["TEXTAREA", "INPUT"].includes(e.target.tagName) && !e.repeat && Shared.settled() && !e.target.closest("a, summary, button:not(#actionBtn):not(.opt.selected)") && !btn.disabled && action) { e.preventDefault(); action(); }
  });
  function toast(msg) {
    const t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), 2200);
  }

  // ---------- home ----------
  let session = null;
  function home(opts) {
    session = null;
    Shared.exit(); Shared.lesson(false);
    stopTimer();
    setProgress(0); updateTop(); setFeedback(null, "");
    const pos = position();
    const st = skillStats();
    const done = doneToday();
    const focus = (C.stages[0].focusByDay || {})[pos.day];
    const plan = pos.stage === 3 && pos.mode === "daily" ? `Timed essay, 40 minutes: ${esc(pos.essay.prompt)}`
      : pos.mode === "review" ? (pos.stage === 3 ? "Skill day: short questions on the skill your last essay flagged." : `Review day: your weakest skills and the questions you missed. ${pos.reviewLeft} review day${pos.reviewLeft === 1 ? "" : "s"} at most before you move up anyway.`)
      : pos.stage === 1 ? `Focus: <b>${esc(focus || "")}</b>. Five quick questions with feedback on every option, then one sentence graded by AI.`
      : "Three paragraph-level questions, then a full essay plan graded by AI.";
    const recent = store.history.slice(-6).reverse();
    const gate = pos.gate || null;
    const shown = SKILLS.filter((s) => st[s].n);

    app.innerHTML = `
      <section class="hero"><span class="tag">${esc(STAGE_NAME[pos.stage])}</span>
      <h1>${done ? "Done for today ✓" : pos.mode === "review" && pos.stage < 3 ? "Review day" : `Day ${pos.day}`}</h1>
      <p class="sub">${done ? "Come back tomorrow. Extra practice targets your weakest skills and doesn't move your day forward." : plan}</p></section>
      ${pos.warned ? `<p class="sync-note bad">You moved up without hitting every target, so review questions for weak skills will keep appearing.</p>` : ""}
      <div class="big-stat">
        <div><b>🔥 ${streak()}</b>day streak</div>
        <div><b>⚡ ${store.xp}</b>total XP</div>
        <div><b>📅 ${practiceDates().length}</b>days practised</div>
      </div>
      ${!hasAI() ? `<div class="home-card warn"><b>Turn on AI feedback.</b> Each day ends with a sentence, plan or essay graded by AI. Add a free Gemini key below, or copy each answer to Claude instead.</div>` : ""}
      ${gate ? `<div class="home-card"><span class="tag">To unlock ${pos.stage === 3 ? "test-ready" : `Stage ${pos.stage + 1}`}</span>
        <ul class="checklist">${gate.lines.map(([t, ok, need]) => `<li class="${ok ? "ok" : ""}">${ok ? "✓" : "○"} ${esc(t)} <small>${esc(need)}</small></li>`).join("")}</ul></div>` : ""}
      <div class="home-card"><span class="tag">Skills (last 12 attempts)</span>
        ${shown.length ? shown.map((s) => `<div class="skill"><span>${esc(SKILL_LABEL[s])}</span>
          <div class="meter"><div style="width:${st[s].recent}%" class="${st[s].recent >= 80 ? "" : "low"}"></div></div><b>${st[s].recent}%</b></div>`).join("")
          : `<p class="sub" style="margin:6px 0 0">Your accuracy per skill shows here after your first day.</p>`}
      </div>
      ${recent.length ? `<div class="home-card"><span class="tag">Recent</span><ul class="history">${recent.map((h) => {
        const auto = h.items.filter((i) => i.kind !== "free");
        const free = h.items.find((i) => i.kind === "free");
        return `<li><span>${esc(h.date)} · S${h.stage} ${h.mode === "daily" ? `Day ${h.day}` : esc(h.mode)}</span><span>${auto.length ? `${auto.filter((i) => i.ok).length}/${auto.length} right` : ""}${free ? ` · ${free.ok === true ? "AI ✓" : free.ok === false ? "AI ✗" : "ungraded"}` : ""}</span></li>`;
      }).join("")}</ul></div>` : ""}
      <div class="home-card" id="aiCard"></div>
      <div class="home-card" id="syncCard"></div>
      <div class="row"><button class="secondary" id="resetBtn">Reset progress</button></div>`;
    refreshCards();
    $("resetBtn").onclick = async () => {
      const synced = syncCfg().token && syncCfg().gistId;
      if (!confirm(`Clear all progress${synced ? " here and in your cloud gist" : " on this device"}? Another device that still has your progress can bring it back.`)) return;
      localStorage.removeItem(KEY); localStorage.removeItem(DRAFT); store = load(); save();
      if (synced) { try { await push(); setSync({ lastSync: Date.now(), pending: false }); } catch { setSync({ pending: true }); } }
      home();
    };
    setAction(done ? "Extra practice" : "Start", true, () => start(done));
    Shared.paint();
    if (opts && opts.focus) Shared.focusHeading();
  }
  const mayLeave = () => !session || session.finished || confirm("Leave this session? Answers so far won't be saved.");
  $("homeBtn").onclick = () => { if (mayLeave()) home({ focus: true }); };
  addEventListener("shared:return", () => { if (session && session.finished) session = null;
    if (!session) { store = merge(store, load()); home(); } });

  function aiCardHtml() {
    const c = aiCfg();
    if (!c.key) return `<span class="tag">🤖 AI feedback</span>
      <p class="sub" style="margin:6px 0 10px">Free with Google Gemini. <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Create an API key in Google AI Studio</a>, then paste it here once per device. It stays in this browser, is sent only to Google, and is never synced to your gist.</p>
      <input id="aiKeyIn" type="password" autocomplete="off" placeholder="Paste Gemini API key" class="token-in" aria-label="Gemini API key">
      <div class="row" style="margin-top:10px"><button class="secondary" id="aiSaveBtn">Save key</button></div>`;
    return `<span class="tag">🤖 AI feedback</span>
      <p class="sync-note">On (${esc(c.model || DEFAULT_MODEL)})</p>
      <div class="row"><button class="secondary" id="aiTestBtn">Test</button><button class="secondary" id="aiModelBtn">Change model</button><button class="secondary" id="aiOffBtn">Remove key</button></div>`;
  }
  function syncCardHtml() {
    const c = syncCfg();
    if (!c.token || !c.gistId) return `<span class="tag">☁️ Cloud sync</span>
      <p class="sub" style="margin:6px 0 10px">Save progress to a private gist so it follows you across devices.
      <a href="https://github.com/settings/tokens/new?scopes=gist&description=Band%208%20sync" target="_blank" rel="noopener">Create a token with only "gist" ticked</a>, then paste it here once per device.</p>
      <input id="tokenIn" type="password" autocomplete="off" placeholder="Paste GitHub token" class="token-in" aria-label="GitHub token">
      <div class="row" style="margin-top:10px"><button class="secondary" id="connectBtn">Connect</button></div>
      ${syncState === "syncing" ? `<p class="sync-note">Connecting…</p>` : syncState === "error" ? `<p class="sync-note bad">${esc(syncError)}</p>` : ""}`;
    const when = c.lastSync ? new Date(c.lastSync).toLocaleString([], { dateStyle: "medium", timeStyle: "short" }) : "not yet";
    const status = syncState === "syncing" ? "Syncing…" : syncState === "error" ? `Not synced: ${esc(syncError)}` : c.pending ? "Changes waiting to sync" : `Synced ✓ (last: ${esc(when)})`;
    return `<span class="tag">☁️ Cloud sync</span><p class="sync-note ${syncState === "error" ? "bad" : ""}">${status}</p>
      <div class="row"><button class="secondary" id="syncBtn">Sync now</button><button class="secondary" id="disconnectBtn">Disconnect this device</button></div>`;
  }
  function refreshCards() {
    const ai = $("aiCard");
    if (ai) {
      ai.innerHTML = aiCardHtml();
      const sv = $("aiSaveBtn");
      if (sv) sv.onclick = () => { const k = $("aiKeyIn").value.trim(); if (k) { localStorage.setItem(AIKEY, JSON.stringify({ key: k, model: DEFAULT_MODEL })); home(); } };
      const off = $("aiOffBtn");
      if (off) off.onclick = () => { if (confirm("Remove the AI key from this device?")) { localStorage.removeItem(AIKEY); home(); } };
      const mb = $("aiModelBtn");
      if (mb) mb.onclick = () => { const m = prompt("Gemini model name", aiCfg().model || DEFAULT_MODEL); if (m && m.trim()) { localStorage.setItem(AIKEY, JSON.stringify({ ...aiCfg(), model: m.trim() })); home(); } };
      const tb = $("aiTestBtn");
      if (tb) tb.onclick = async () => {
        tb.disabled = true; tb.textContent = "Testing…";
        try {
          const r = await askAI(BY_ID["s1d1-6"], "I disagree, because helmets are good.");
          toast(r.verdict ? `Working ✓ (sample verdict: ${r.verdict})` : "Working ✓");
        } catch (e) { alert(`AI test failed: ${e.message}`); }
        tb.disabled = false; tb.textContent = "Test";
      };
    }
    const card = $("syncCard");
    if (card) {
      card.innerHTML = syncCardHtml();
      const cb = $("connectBtn"); if (cb) cb.onclick = () => { const t = $("tokenIn").value.trim(); if (t) connect(t); };
      const sb = $("syncBtn"); if (sb) sb.onclick = syncNow;
      const db = $("disconnectBtn");
      if (db) db.onclick = () => { if (confirm("Stop syncing on this device? Your progress stays in the gist and here.")) { localStorage.removeItem(SYNC); syncState = "idle"; refreshCards(); } };
    }
  }

  const DRAFT = "band8.draft";
  const readDraft = () => { try { return JSON.parse(localStorage.getItem(DRAFT) || "null"); } catch { return null; } };

  // ---------- session ----------
  function start(extra) {
    let { pos, list } = buildSession();
    let mode = pos.mode;
    if (extra) {
      const used = new Set(); list = [];
      const skills = weakSkills().length ? weakSkills() : shuffle(SKILLS);
      for (let r = 0; list.length < 5 && r < 6; r++) skills.forEach((s) => { if (list.length < 5) itemsForSkill(s, pos.stage, 1, used).forEach((i) => { used.add(i.id); list.push({ item: i, review: true }); }); });
      mode = "extra";
    }
    if (!list.length) { toast("Nothing to practise yet."); return; }
    session = { pos, mode, list, i: 0, results: [], xp: 0 };
    Shared.lesson(true);
    Shared.enter(() => { if (!mayLeave()) return false; home({ focus: true }); }, true);
    render();
  }

  function render() {
    stopTimer();
    const { list, i } = session;
    setProgress(i / list.length);
    setFeedback(null, "");
    window.scrollTo(0, 0);
    const { item, review } = list[i];
    const head = `<span class="tag">${review ? "🔁 Review · " : ""}${esc(SKILL_LABEL[item.skill] || item.skill)} · ${i + 1} of ${list.length}</span>
      ${item.prompt ? `<div class="prompt">${esc(item.prompt)}</div>` : ""}
      <h2>${esc(item.stem)}</h2>
      ${item.passage ? `<div class="passage">${esc(item.passage)}</div>` : ""}`;
    ({ mcq: renderChoice, multi: renderChoice, order: renderOrder, free: renderFree })[item.kind](item, head);
    if (item.kind !== "free") Shared.focusHeading();
  }

  function finishItem(result, xp) { session.results.push(result); session.xp += xp; }
  function nextItem() { session.i++; if (session.i < session.list.length) render(); else done(); }
  function showTip(item, ok) { setFeedback(ok ? "good" : "bad", ok ? "Correct!" : "Not quite. Read why below.", item.tip); }

  // mcq + multi: every option's "why" is shown after checking
  function renderChoice(item, head) {
    const multi = item.kind === "multi";
    const opts = shuffle(item.options.map((o, k) => ({ ...o, k })));
    app.innerHTML = `${head}${multi ? `<p class="sub">Select all that apply.</p>` : ""}
      <div class="options">${opts.map((o) => `<button class="opt" data-k="${o.k}">${esc(o.text)}</button>`).join("")}</div>`;
    const picked = new Set();
    app.querySelectorAll(".opt").forEach((b) => b.onclick = () => {
      const k = +b.dataset.k;
      if (multi) { picked.has(k) ? picked.delete(k) : picked.add(k); b.classList.toggle("selected"); }
      else { picked.clear(); picked.add(k); app.querySelectorAll(".opt").forEach((x) => x.classList.remove("selected")); b.classList.add("selected"); }
      setAction("Check", picked.size > 0, check);
    });
    setAction("Check", false);
    function check() {
      let ok = true;
      app.querySelectorAll(".opt").forEach((b) => {
        const o = item.options[+b.dataset.k];
        const sel = picked.has(+b.dataset.k);
        b.disabled = true; b.classList.remove("selected");
        if (o.correct && sel) b.classList.add("right");
        else if (o.correct) { b.classList.add("missed"); ok = false; }
        else if (sel) { b.classList.add("wrong"); ok = false; }
        else b.classList.add("dim");
        b.insertAdjacentHTML("beforeend", `<span class="why">${o.correct && !sel ? "<b>You missed this one.</b> " : ""}${esc(o.why)}</span>`);
      });
      finishItem({ id: item.id, skill: item.skill, kind: item.kind, ok, pick: [...picked] }, ok ? XP.right : 0);
      showTip(item, ok);
      setAction("Continue", true, nextItem);
    }
  }

  // order: tap options to build the sequence
  function renderOrder(item, head) {
    const opts = shuffle(item.options.map((o, k) => ({ ...o, k })));
    app.innerHTML = `${head}<p class="sub">Tap them in order. Tap a placed one to take it back.</p>
      <ol class="order-slots" id="slots"></ol>
      <div class="options" id="pool">${opts.map((o) => `<button class="opt" data-k="${o.k}">${esc(o.text)}</button>`).join("")}</div>`;
    const seq = [];
    const draw = () => {
      $("slots").innerHTML = seq.map((k) => `<li><button class="opt selected" data-k="${k}">${esc(item.options[k].text)}</button></li>`).join("");
      $("slots").querySelectorAll("button").forEach((b) => b.onclick = () => { seq.splice(seq.indexOf(+b.dataset.k), 1); draw(); });
      $("pool").querySelectorAll("button").forEach((b) => (b.style.display = seq.includes(+b.dataset.k) ? "none" : ""));
      setAction("Check", seq.length === item.options.length, check);
    };
    $("pool").querySelectorAll("button").forEach((b) => b.onclick = () => { seq.push(+b.dataset.k); draw(); });
    draw();
    function check() {
      const ans = item.answer;
      const ok = seq.every((k, n) => k === ans[n]);
      $("pool").remove();
      $("slots").innerHTML = seq.map((k, n) => `<li><div class="opt ${k === ans[n] ? "right" : "wrong"}">${esc(item.options[k].text)}</div></li>`).join("");
      $("slots").insertAdjacentHTML("afterend", `<div class="model"><b>${ok ? "Why this order works" : "The correct order"}</b><ol>${ans.map((k) =>
        `<li>${ok ? "" : `${esc(item.options[k].text)}<span class="why">`}${esc(item.options[k].why)}${ok ? "" : "</span>"}</li>`).join("")}</ol></div>`);
      finishItem({ id: item.id, skill: item.skill, kind: item.kind, ok, pick: seq.slice() }, ok ? XP.right : 0);
      showTip(item, ok);
      setAction("Continue", true, nextItem);
    }
  }

  // free: one sentence (stage 1), a plan (stage 2), or a timed essay (stage 3)
  let timer = null;
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function renderFree(item, head) {
    const r0 = item.rubric || {};
    const ref = r0.ref || "freeWrite";
    const essay = ref === "essay";
    const maxS = r0.maxSentences || 1;
    const hint = ref === "freeWrite" ? `${maxS === 1 ? "One sentence" : `At most ${maxS} sentences`}. Write it yourself, first instinct. The AI checks it against this prompt's traps; if it fails you get one fix and one retry.`
      : ref === "plan" ? "Thesis, two topic sentences, and for each body a two-step because-chain and one example. Notes are fine."
      : `${r0.minutes || 40} minutes, ${r0.minWords || 250} to ${r0.maxWords || 300} words. Plan for 5 minutes, proofread for 3. Don't look anything up.`;
    app.innerHTML = `${head}<p class="sub">${esc(hint)}</p>
      ${essay ? `<div class="essay-meta"><span id="clock">${r0.minutes || 40}:00</span><span id="wc">0 words</span></div>` : ""}
      <textarea id="txt" aria-label="Your answer" rows="${essay ? 18 : ref === "plan" ? 9 : 3}" placeholder="Write here…"></textarea>
      <div id="out"></div>`;
    const ta = $("txt");
    let t0 = Date.now();
    if (essay) {
      const lim = (r0.minutes || 40) * 60;
      timer = setInterval(() => {
        const left = lim - Math.floor((Date.now() - t0) / 1000);
        const a = Math.abs(left);
        $("clock").textContent = `${left < 0 ? "+" : ""}${Math.floor(a / 60)}:${String(a % 60).padStart(2, "0")}`;
        $("clock").classList.toggle("over", left < 0);
      }, 1000);
    }
    let attempt = 1, firstText = "", firstAI = null;
    const minLen = essay ? 200 : 15;
    const label = () => (hasAI() ? (attempt === 1 ? "Get feedback" : "Check again") : "Grade");
    ta.oninput = () => { keepDraft();  if (essay) $("wc").textContent = `${words(ta.value)} words`; setAction(label(), ta.value.trim().length >= minLen, grade); };
    function keepDraft(next) {
      try { localStorage.setItem(DRAFT, JSON.stringify({ id: item.id, date: today(), text: next ? "" : ta.value, secs: Math.round((Date.now() - t0) / 1000), attempt: next ? 2 : attempt, firstText, firstAI })); } catch {}
    }
    // Autosave the writing, so an accidental exit does not cost an essay.
    const kept = readDraft();
    if (kept && kept.id === item.id && kept.date === today()) {
      ta.value = kept.text || "";
      if (kept.secs > 0) t0 -= kept.secs * 1000;
      if (kept.attempt === 2 && kept.firstAI && ref === "freeWrite") {
        attempt = 2; firstText = kept.firstText; firstAI = kept.firstAI;
        $("out").innerHTML = `<div class="model fixbox"><b>Rewrite: apply this fix</b>${esc(firstAI.fix || "")}</div>`;
      }
      if (essay) $("wc").textContent = `${words(ta.value)} words`;
    }
    ta.focus();
    setAction(label(), ta.value.trim().length >= minLen, grade);

    async function grade() {
      const text = ta.value.trim();
      const extra = { words: words(text), minutes: Math.max(1, Math.round((Date.now() - t0) / 60000)) };
      keepDraft();
      ta.readOnly = true;
      if (!hasAI()) { stopTimer(); return manual(text, extra); }
      setAction("Grading…", false);
      $("out").insertAdjacentHTML("afterbegin", `<p class="sub" id="wait">The examiner is reading${essay ? " (up to a minute)" : ""}…</p>`);
      const me = session;
      try {
        const r = await askAI(item, text, extra);
        if (session !== me || !ta.isConnected) return;
        stopTimer();
        show(text, r, extra);
      } catch (e) {
        if (session !== me || !ta.isConnected) return;
        const w = $("wait"); if (w) w.remove();
        $("out").innerHTML = `<p class="sync-note bad">${esc(e.message)}</p>`;
        ta.readOnly = false;
        setAction("Try again", true, grade);
        addCopyButton(text, extra);
      }
    }

    const verdictOf = (r) => ref === "freeWrite" ? r.verdict === "pass" : ref === "plan" ? !!r.ready : ["TR", "CC", "LR", "GRA"].every((k) => r[k] && r[k].band >= 8);

    function show(text, r, extra) {
      const ok = verdictOf(r);
      let html = "";
      if (ref === "freeWrite") {
        html = `<ul class="checks">${(r.checks || []).map((c) => `<li class="${c.pass ? "ok" : "no"}"><b>${c.pass ? "✓" : "✗"} ${esc(c.check)}</b><span class="why">${esc(c.evidence)}</span></li>`).join("")}</ul>
          ${r.matchesCommonFailure ? `<div class="trap"><b>You fell into this prompt's trap.</b> ${esc(r0.commonFailure)}</div>` : ""}`;
      } else if (ref === "plan") {
        html = `<table class="scores">${Object.entries(r.scores || {}).map(([k, v]) => `<tr><td>${esc(k)}</td><td class="s${esc(v)}">${esc(v)}/2</td><td>${esc((r.evidence || {})[k] || "")}</td></tr>`).join("")}</table>
          <div class="trap"><b>The trap: ${r.trapHit ? "you fell into it" : "avoided ✓"}</b>${(r0.traps || []).map((t) => `<br>• ${esc(t)}`).join("")}</div>`;
      } else {
        const K = ["TR", "CC", "LR", "GRA"];
        html = `<div class="bands">${K.map((k) => `<div><b>${esc(r[k] && r[k].band)}</b>${k}</div>`).join("")}<div class="overall"><b>${esc(r.overall)}</b>Overall</div></div>
          ${(r.coverage || []).length ? `<details open><summary>Did you answer every part?</summary><ul>${r.coverage.map((c) => `<li class="${c.status === "full" ? "ok" : "no"}">${esc(c.part)}: <b>${esc(c.status)}</b></li>`).join("")}</ul></details>` : ""}
          ${K.map((k) => r[k] ? `<details><summary>${k} ${esc(r[k].band)}: what blocks the next band</summary><p>${esc(r[k].blocksNextBand)}</p><ul>${(r[k].evidence || []).map((e) => `<li>${esc(e)}</li>`).join("")}</ul></details>` : "").join("")}
          ${(r.errors || []).length ? `<details><summary>${r.errors.length} language errors</summary><ul>${r.errors.map((e) => `<li>${esc(e.sentence)}: ${esc(e.error)} → <b>${esc(e.correction)}</b></li>`).join("")}</ul></details>` : ""}`;
      }
      const fix = essay ? r.fixTomorrow && `${r.fixTomorrow.instruction} (skill: ${r.fixTomorrow.tag})` : r.fix;
      const rw = essay ? r.rewrite && r.rewrite.improved : r.rewrite;
      if (fix) html += `<div class="model fixbox"><b>${essay ? "One fix for tomorrow" : "One fix"}</b>${esc(fix)}</div>`;
      if (rw && (ok || attempt > 1 || ref !== "freeWrite")) html += `<div class="model"><b>Your idea, at Band 8</b>${esc(rw)}</div>`;
      if (ref === "freeWrite" && (r.language || []).length) html += `<div class="trap"><b>Language</b>${r.language.map((l) => `<br>• ${esc(l)}`).join("")}</div>`;
      if (ref === "freeWrite" && r0.band8 && (ok || attempt > 1)) html += `<details><summary>The examiner's model</summary><p>${esc(r0.band8)}</p></details>`;
      $("out").innerHTML = html;

      if (attempt === 1) { firstText = text; firstAI = r; if (!ok && ref === "freeWrite") keepDraft(true); }
      const firstOk = verdictOf(firstAI);
      const record = () => finishItem({
        id: item.id, skill: item.skill, kind: "free", ok: firstOk, text: firstText, ai: firstAI,
        ...(attempt > 1 ? { text2: text, ai2: r, ok2: ok } : {}), minutes: extra.minutes, words: extra.words,
      }, firstOk ? XP.pass : XP.revise);

      if (ok) {
        setFeedback("good", attempt === 1 ? "Pass. Every check met." : "Fixed. That's the habit to keep.", r0.ref === "freeWrite" ? item.tip : "");
        setAction("Continue", true, () => { record(); nextItem(); });
      } else if (ref === "freeWrite" && attempt === 1) {
        setFeedback("bad", "Not yet. Apply the one fix and rewrite it.", "Your first try counts for your stats. The retry builds the habit.");
        setAction("Rewrite", true, () => {
          attempt = 2; ta.readOnly = false; ta.value = ""; ta.placeholder = "Rewrite it in your own words using the fix.";
          ta.focus(); setFeedback(null, ""); setAction(label(), false);
        });
      } else {
        setFeedback("bad", essay ? `Overall ${r.overall}. Not yet 8 in every criterion.` : ref === "plan" ? "Not ready yet." : "Still not there. Compare with the model.", "The fix is your focus next time.");
        setAction("Continue", true, () => { record(); nextItem(); });
      }
    }

    function addCopyButton(text, extra) {
      $("out").insertAdjacentHTML("beforeend", `<div class="row"><button class="secondary" id="copyBtn">Copy for Claude</button></div>`);
      $("copyBtn").onclick = () => navigator.clipboard.writeText(claudePrompt(item, text, extra)).then(() => toast("Copied. Paste it to Claude."), () => alert(claudePrompt(item, text, extra)));
    }
    function manual(text, extra) {
      $("out").innerHTML = `<div class="model"><b>Check it strictly against these</b>${ref === "freeWrite"
        ? `<ol>${(r0.checks || []).map((c) => `<li>${esc(c)}</li>`).join("")}</ol><p><b>Common failure:</b> ${esc(r0.commonFailure)}</p>`
        : `<ul>${(r0.traps || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`}</div>
        <p class="sub">Better: copy it to Claude for a strict grade, then record the verdict here.</p>`;
      addCopyButton(text, extra);
      $("out").insertAdjacentHTML("beforeend", `<div class="rate"><button data-v="pass">${essay ? "8+ everywhere" : ref === "plan" ? "Ready" : "Pass"}</button><button data-v="revise">Not yet</button><button data-v="skip">Ungraded</button></div>`);
      $("out").querySelectorAll(".rate button").forEach((b) => b.onclick = () => {
        $("out").querySelectorAll(".rate button").forEach((x) => x.classList.remove("selected")); b.classList.add("selected");
        const v = b.dataset.v;
        setAction("Continue", true, () => {
          if (attempt === 2 && firstAI) finishItem({ id: item.id, skill: item.skill, kind: "free", ok: verdictOf(firstAI), text: firstText, ai: firstAI, text2: text, ok2: v === "skip" ? null : v === "pass", verdict2: v, minutes: extra.minutes, words: extra.words }, verdictOf(firstAI) ? XP.pass : XP.revise);
          else finishItem({ id: item.id, skill: item.skill, kind: "free", ok: v === "skip" ? null : v === "pass", text, verdict: v, minutes: extra.minutes, words: extra.words }, v === "pass" ? XP.pass : XP.revise);
          nextItem();
        });
      });
      setAction("Continue", false);
    }
  }

  function done() {
    stopTimer();
    setProgress(1);
    const { pos, mode, results, xp } = session;
    if (!session.entry) {
      session.entry = { ts: Date.now(), date: today(), stage: pos.stage, day: pos.day, mode, xp, items: results };
      store.history.push(session.entry);
      store.xp += xp;
    }
    try { save(); } catch {
      setFeedback("bad", "Not saved: this browser is out of storage.", "Keep this page open. Free some space, then try again.");
      setAction("Try saving again", true, done);
      return;
    }
    try { localStorage.removeItem(DRAFT); } catch {}
    updateTop();
    session.finished = true; Shared.unguard(); Shared.paint();
    const auto = results.filter((r) => r.kind !== "free");
    const free = results.find((r) => r.kind === "free");
    const missed = [...new Set(auto.filter((r) => !r.ok).map((r) => SKILL_LABEL[r.skill]))];
    app.innerHTML = `<span class="tag">${esc(STAGE_NAME[pos.stage])}</span><h1>Session complete 🎉</h1>
      <div class="big-stat">
        ${auto.length ? `<div><b>${auto.filter((r) => r.ok).length}/${auto.length}</b>questions right</div>` : ""}
        ${free ? `<div><b>${free.ok === true ? "✓" : free.ok === false ? "✗" : "–"}</b>${free.ai && free.ai.overall ? `band ${esc(free.ai.overall)}` : "AI verdict"}</div>` : ""}
        <div><b>+${xp}</b>XP</div>
      </div>
      <div class="home-card">${missed.length ? `<span class="tag">Coming back for review</span><p style="margin:6px 0 0">${esc(missed.join(", "))}. Questions you missed return in 1, 3 and 7 days until you get them right twice.</p>`
        : `<p style="margin:0">Clean sweep. Nothing to review from today.</p>`}</div>`;
    setFeedback("good", "Saved.", syncCfg().gistId ? "Syncing to your gist." : "On this device only. Connect cloud sync to keep it safe.");
    const nx = Shared.next("ielts");
    const goHome = () => home({ focus: true });
    const saving = syncNow();
    if (nx.todo) {
      app.insertAdjacentHTML("beforeend", `<div class="row"><button class="secondary" id="finHome">Home</button></div>`);
      $("finHome").onclick = goHome;
      setAction(nx.label, true, () => { setAction("Saving…", false); Shared.go(nx.key, saving); });
    } else {
      setFeedback("good", "All done today 🔥", syncCfg().gistId ? "Syncing to your gist." : "");
      setAction("Home", true, goHome);
    }
    Shared.focusHeading();
  }

  addEventListener("online", () => syncNow());
  home();
  syncNow();
})();
