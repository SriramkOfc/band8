/* Shared by both trainers: the switcher, today's status, and Back-button safety. Reads progress, never writes it. */
window.Shared = (() => {
  "use strict";
  const read = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null") || {}; } catch { return {}; } };
  const z = (n) => String(n).padStart(2, "0");
  const ds = (d) => `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
  const today = () => ds(new Date());
  const prev = (s) => { const d = new Date(`${s}T12:00:00`); d.setDate(d.getDate() - 1); return ds(d); };
  function run(days) { let d = days.has(today()) ? today() : prev(today()), n = 0; while (days.has(d)) { n++; d = prev(d); } return n; }
  const TOPICS = /^(py|prod|algo|llm|rag|agent|mcp|eval|infer|api|test|sec|arch|ml)$/;
  const okDraft = (d) => !!(d && d.day === today() && d.ses && Array.isArray(d.ses.used) && Array.isArray(d.scores) && Array.isArray(d.redo) && (!d.what || d.what.mock || TOPICS.test(d.what.topic)));
  function ielts() {
    const h = read("band8.v2").history, list = Array.isArray(h) ? h.filter((x) => x && x.date <= today() && Array.isArray(x.items)) : [];
    return { streak: run(new Set(list.map((x) => x.date))), done: list.some((x) => x.date === today() && (x.mode === "daily" || x.mode === "review")), resume: false };
  }
  function ai() {
    const e = read("aieng.v1").events, n = {}, days = new Set();
    for (const v of Array.isArray(e) ? e : []) {
      if (!v) continue;
      if (v.fin) { if (v.n >= 4 || (v.mock && v.n > 0)) days.add(v.d); }
      else if (!v.hide && !v.redo && TOPICS.test(v.t) && typeof v.s === "number" && (n[v.d] = (n[v.d] || 0) + 1) >= 6) days.add(v.d);
    }
    return { streak: run(days), done: days.has(today()), resume: okDraft(read("aieng.draft")) };
  }
  function naati() {
    const h = read("naati.v1").history, list = Array.isArray(h) ? h.filter((x) => x && x.done && x.date <= today()) : [];
    return { streak: run(new Set(list.map((x) => x.date))), done: list.some((x) => x.date === today()), resume: false };
  }
  const status = () => ({ ielts: ielts(), ai: ai(), naati: naati() });
  const NAME = { ielts: "IELTS", ai: "AI", naati: "NAATI" }, LABEL = { ielts: "IELTS", ai: "AI Engineer", naati: "NAATI CCL" };
  function paint() {
    const s = status();
    for (const a of document.querySelectorAll(".switcher [data-app]")) {
      const k = a.dataset.app, x = s[k];
      const days = `${x.streak} day${x.streak === 1 ? "" : "s"}`;
      a.querySelector(".sw-n").textContent = x.resume ? "Resume lesson" : x.done ? "Done today" : x.streak ? `${days} streak`.replace("days streak", "day streak") : "Start today";
      a.setAttribute("aria-label", `${LABEL[k]}, ${x.streak} day streak, ${x.resume ? "lesson to resume" : x.done ? "done today" : "not done today"}`);
    }
  }
  const el = (k) => document.querySelector(`.switcher [data-app=${k}]`);
  function next(me) { const s = status(), ks = ["ielts", "ai", "naati"].filter((k) => k !== me), k = ks.find((q) => s[q].resume || !s[q].done) || ks[0], x = s[k]; return { key: k, todo: x.resume || !x.done, label: x.resume ? "Resume AI lesson" : `Next: ${NAME[k]}` }; }
  // Waits briefly for the cloud save, then moves on. Local data is already saved by then.
  let trip = 0;
  async function go(k, saving) { const t = ++trip; await Promise.race([Promise.resolve(saving).catch(() => {}), new Promise((r) => setTimeout(r, 1500))]); if (t !== trip) return; leaving(); location.replace(el(k).href); }

  // Back during a lesson asks first, exactly like the close button.
  let active = false, ask = null, skip = 0;
  const leaving = () => { active = false; ask = null; removeEventListener("beforeunload", warn); };
  const warn = (e) => { e.preventDefault(); e.returnValue = ""; };
  function enter(onBack, guardUnload) {
    trip++; ask = onBack;
    if (!active) { active = true; if (!(history.state && history.state.lesson)) history.pushState({ lesson: 1 }, ""); }
    if (guardUnload) addEventListener("beforeunload", warn);
  }
  const unguard = () => removeEventListener("beforeunload", warn);
  function exit() { trip++; const was = active; leaving(); if (was && history.state && history.state.lesson) { skip++; history.back(); } }
  addEventListener("popstate", () => {
    if (skip) { skip--; if (active && !skip && !(history.state && history.state.lesson)) history.pushState({ lesson: 1 }, ""); return; }
    if (!active) { if (history.state && history.state.lesson) { skip++; history.back(); } return; }
    const f = ask; active = false;
    if (f && f() === false) { active = true; ask = f; history.pushState({ lesson: 1 }, ""); } else leaving();
  });
  // Reloading mid-lesson leaves a marker on this entry; step back off it so Back is not swallowed later.
  if (history.state && history.state.lesson) { skip++; history.back(); }

  document.addEventListener("click", (e) => {
    const a = e.target.closest(".switcher a");
    if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (a.getAttribute("aria-current")) return;
    a.classList.add("going"); location.replace(a.href);
  });
  addEventListener("pageshow", (e) => { paint(); document.querySelectorAll(".going").forEach((x) => x.classList.remove("going")); if (e.persisted) dispatchEvent(new Event("shared:return")); });
  addEventListener("storage", paint);
  let shown = today();
  document.addEventListener("visibilitychange", () => { if (!document.hidden) { paint(); if (shown !== today()) { shown = today(); dispatchEvent(new Event("shared:return")); } } });
  // A second tap meant for the old button must not land on the new one in the same place.
  let changed = 0;
  const screen = () => { changed = Date.now(); };
  addEventListener("click", (e) => { if (e.isTrusted && e.target.closest && e.target.closest(".bottombar .primary, #foot button") && (Date.now() - changed < 400 || e.detail > 1)) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  addEventListener("keydown", (e) => { if (e.repeat && e.key === "Enter" && e.target.tagName !== "TEXTAREA") { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  // Keep the last option reachable above the fixed bottom bar.
  const bar = document.querySelector("#bottombar, #foot"), main = document.querySelector("main");
  const fit = () => { const b = bar.matches("#foot") ? bar.firstElementChild : bar; main.style.paddingBottom = `${(b ? b.offsetHeight : 0) + 28}px`; };
  const sizes = new ResizeObserver(fit); sizes.observe(bar);
  new MutationObserver(() => { sizes.disconnect(); sizes.observe(bar); if (bar.firstElementChild) sizes.observe(bar.firstElementChild); fit(); }).observe(bar, { childList: true });
  const focusHeading = () => { const h = document.querySelector("main h1, main .q, main h2"); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } };
  const lesson = (on) => document.body.classList.toggle("in-lesson", on);
  paint();
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1500));
  idle(() => { const here = document.querySelector(".switcher [aria-current]"); const other = here && here.dataset.app === "naati" ? ["../", "../curriculum.js?v=10", "../app.js?v=11"] : here && here.dataset.app === "ielts" ? ["ai/", "ai/ai.css?v=10", "ai/bank.js?v=10", "ai/engine.js?v=10", "ai/store.js?v=11", "../app.js?v=11"] : ["../", "../curriculum.js?v=10", "../app.js?v=11"]; for (const href of other) { const l = document.createElement("link"); l.rel = "prefetch"; l.href = href; document.head.append(l); } });
  const settled = () => Date.now() - changed >= 400;
  return { settled, screen, okDraft, status, paint, next, go, enter, exit, unguard, lesson, focusHeading };
})();
