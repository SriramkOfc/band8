(() => {
  "use strict";

  const DRILLS = window.DRILLS;
  const TYPES = window.QUESTION_TYPES;
  const SPELLING = window.SPELLING;
  const KEY = "band8.v1";
  const STEPS = ["type", "parts", "ideas", "position", "map", "spell", "done"];

  const $ = (id) => document.getElementById(id);
  const app = $("app");
  const bar = $("bottombar");
  const fb = $("feedback");
  const btn = $("actionBtn");

  // ---------- storage ----------
  const blank = { xp: 0, streak: 0, lastDate: null, done: 0, history: [], spellMiss: {} };
  function load() {
    try { return Object.assign({}, blank, JSON.parse(localStorage.getItem(KEY) || "{}")); }
    catch { return { ...blank }; }
  }
  let store = load();
  const save = () => localStorage.setItem(KEY, JSON.stringify(store));

  const dateStr = (d) => {
    const z = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
  };
  const today = () => dateStr(new Date());
  const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dateStr(d); };
  const doneToday = () => store.lastDate === today();
  const practiceDays = () => new Set(store.history.map((h) => h.date)).size;
  const liveStreak = () => (store.lastDate === today() || store.lastDate === yesterday() ? store.streak : 0);

  // ---------- helpers ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const needsOpinion = (d) => !d.modelPosition.startsWith("(No opinion");

  function updateTop() {
    $("streak").textContent = liveStreak();
    $("xp").textContent = store.xp;
  }
  function setProgress(i) {
    $("progressFill").style.width = `${Math.round((i / (STEPS.length - 1)) * 100)}%`;
  }
  function setFeedback(kind, text, sub) {
    bar.classList.remove("good", "bad");
    if (kind) bar.classList.add(kind);
    fb.innerHTML = text ? `${esc(text)}${sub ? `<small>${esc(sub)}</small>` : ""}` : "";
  }
  let action = null;
  function setAction(label, enabled, fn) {
    btn.textContent = label;
    btn.disabled = !enabled;
    action = fn;
  }
  btn.addEventListener("click", () => { if (!btn.disabled && action) action(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.tagName !== "TEXTAREA" && !btn.disabled && action) { e.preventDefault(); action(); }
  });
  function toast(msg) {
    const t = document.createElement("div");
    t.className = "toast"; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 1800);
  }

  // ---------- home ----------
  function home() {
    session = null;
    setProgress(0);
    updateTop();
    setFeedback(null, "");
    const next = DRILLS[store.done % DRILLS.length];
    const day = practiceDays() + (doneToday() ? 0 : 1);
    const recent = store.history.slice(-7).reverse();
    app.innerHTML = `
      <span class="tag">${doneToday() ? "Done for today" : `Day ${day}`}</span>
      <h1>${doneToday() ? "Nice work today ✓" : "Today's mapping drill"}</h1>
      <p class="sub">About 5 minutes. Spot the question type, list every part, cut off-topic ideas,
      commit to a position, then map one idea as claim, because, example. No essay yet: full essays start around Day 10.</p>
      <div class="big-stat">
        <div><b>🔥 ${liveStreak()}</b>day streak</div>
        <div><b>⚡ ${store.xp}</b>total XP</div>
        <div><b>📅 ${practiceDays()}</b>days practised</div>
      </div>
      <div class="home-card">
        <span class="tag">${doneToday() ? "Extra practice" : "Up next"}</span>
        <p style="margin:6px 0 0;line-height:1.5">${esc(next.prompt)}</p>
      </div>
      ${recent.length ? `<div class="home-card"><span class="tag">Recent</span><ul class="history">${recent.map((h) =>
        `<li><span>${esc(h.date)} · ${esc(TYPES[h.type].split(" (")[0])}</span><span>${h.auto} auto · ${esc(h.selfMap || "")}</span></li>`).join("")}</ul></div>` : ""}
      <div class="row">
        <button class="secondary" id="resetBtn" title="Clear all progress on this device">Reset progress</button>
      </div>`;
    $("resetBtn").onclick = () => {
      if (confirm("Clear your streak, XP and history on this device?")) { localStorage.removeItem(KEY); store = load(); home(); }
    };
    setAction(doneToday() ? "Extra drill" : "Start", true, () => start(next));
  }
  $("homeBtn").onclick = () => { if (!session || confirm("Leave this drill? Progress on it will be lost.")) home(); };

  // ---------- drill session ----------
  let session = null;
  function start(drill) {
    session = { drill, step: 0, xp: 0, a: {}, auto: { got: 0, of: 0 } };
    render();
  }
  function next() { session.step++; render(); }
  function award(xp, got, of) { session.xp += xp; session.auto.got += got; session.auto.of += of; }

  function promptBox() { return `<div class="prompt">${esc(session.drill.prompt)}</div>`; }

  function render() {
    setProgress(session.step);
    setFeedback(null, "");
    window.scrollTo(0, 0);
    ({ type: stepType, parts: stepParts, ideas: stepIdeas, position: stepPosition, map: stepMap, spell: stepSpell, done: stepDone })[STEPS[session.step]]();
  }

  // 1. question type
  function stepType() {
    const d = session.drill;
    app.innerHTML = `<span class="tag">Step 1 · Question type</span><h2>What type of question is this?</h2>${promptBox()}
      <div class="options">${Object.entries(TYPES).map(([k, v]) => `<button class="opt" data-k="${k}">${esc(v)}</button>`).join("")}</div>`;
    let pick = null;
    app.querySelectorAll(".opt").forEach((b) => b.onclick = () => {
      app.querySelectorAll(".opt").forEach((x) => x.classList.remove("selected"));
      b.classList.add("selected"); pick = b.dataset.k;
      setAction("Check", true, check);
    });
    setAction("Check", false);
    function check() {
      const ok = pick === d.type;
      app.querySelectorAll(".opt").forEach((x) => {
        x.disabled = true;
        if (x.dataset.k === d.type) x.classList.add("right");
        else if (x.dataset.k === pick) x.classList.add("wrong");
      });
      session.a.type = { pick, ok };
      award(ok ? 10 : 0, ok ? 1 : 0, 1);
      setFeedback(ok ? "good" : "bad", ok ? "Correct!" : "Not quite.", ok ? "" : `It's: ${TYPES[d.type]}. Misreading the type caps Task Response.`);
      setAction("Continue", true, next);
    }
  }

  // 2. parts to cover
  function stepParts() {
    const d = session.drill;
    const opts = shuffle(d.parts.map((p, i) => ({ ...p, i })));
    app.innerHTML = `<span class="tag">Step 2 · Parts</span><h2>Which parts must your essay cover?</h2>
      <p class="sub">Select every part the question asks for. Leave out anything it doesn't.</p>${promptBox()}
      <div class="options">${opts.map((p) => `<button class="opt" data-i="${p.i}">${esc(p.text)}</button>`).join("")}</div>`;
    const picked = new Set();
    app.querySelectorAll(".opt").forEach((b) => b.onclick = () => {
      const i = +b.dataset.i;
      picked.has(i) ? picked.delete(i) : picked.add(i);
      b.classList.toggle("selected");
      setAction("Check", picked.size > 0, check);
    });
    setAction("Check", false);
    function check() {
      let right = 0;
      app.querySelectorAll(".opt").forEach((b) => {
        const p = d.parts[+b.dataset.i];
        const sel = picked.has(+b.dataset.i);
        b.disabled = true; b.classList.remove("selected");
        if (p.correct && sel) { b.classList.add("right"); right++; }
        else if (p.correct && !sel) { b.classList.add("missed"); b.insertAdjacentHTML("beforeend", `<span class="why">You missed this one. The question asks for it.</span>`); }
        else if (!p.correct && sel) { b.classList.add("wrong"); b.insertAdjacentHTML("beforeend", `<span class="why">${esc(p.why || "Not asked.")}</span>`); }
        else { right++; if (p.why) b.insertAdjacentHTML("beforeend", `<span class="why">✓ Correctly left out. ${esc(p.why)}</span>`); }
      });
      const all = right === d.parts.length;
      session.a.parts = { right, of: d.parts.length };
      award(all ? 10 : right * 2, right, d.parts.length);
      setFeedback(all ? "good" : "bad", all ? "Every part covered!" : `${right} of ${d.parts.length} right.`,
        all ? "" : "A missing part or an extra topic is exactly what held your essays at 7.5.");
      setAction("Continue", true, next);
    }
  }

  // 3. relevance filter
  function stepIdeas() {
    const d = session.drill;
    const ideas = shuffle(d.ideas.map((x, i) => ({ ...x, i })));
    app.innerHTML = `<span class="tag">Step 3 · Relevance filter</span><h2>Keep or cut each idea?</h2>
      <p class="sub">Keep it only if it helps answer <i>this</i> question. True but off-topic ideas get cut.</p>${promptBox()}
      <div class="options">${ideas.map((x) => `<div class="idea" data-i="${x.i}"><p>${esc(x.text)}</p>
        <div class="seg"><button data-v="keep">Keep</button><button data-v="cut">Cut</button></div></div>`).join("")}</div>`;
    const choice = {};
    app.querySelectorAll(".idea").forEach((row) => {
      row.querySelectorAll(".seg button").forEach((b) => b.onclick = () => {
        choice[row.dataset.i] = b.dataset.v;
        row.querySelectorAll(".seg button").forEach((x) => x.className = "");
        b.className = b.dataset.v === "keep" ? "on-keep" : "on-cut";
        setAction("Check", Object.keys(choice).length === d.ideas.length, check);
      });
    });
    setAction("Check", false);
    function check() {
      let right = 0;
      app.querySelectorAll(".idea").forEach((row) => {
        const x = d.ideas[+row.dataset.i];
        const ok = (choice[row.dataset.i] === "keep") === x.keep;
        if (ok) right++;
        row.classList.add(ok ? "right" : "wrong");
        row.querySelectorAll("button").forEach((b) => b.disabled = true);
        const note = x.why || (x.keep ? "Directly answers the question." : "Off topic.");
        row.querySelector("p").insertAdjacentHTML("beforeend", `<span class="why">${ok ? "✓" : `Should be <b>${x.keep ? "Keep" : "Cut"}</b>.`} ${esc(note)}</span>`);
      });
      session.a.ideas = { right, of: d.ideas.length };
      award(right * 2, right, d.ideas.length);
      const all = right === d.ideas.length;
      setFeedback(all ? "good" : "bad", all ? "Sharp filter!" : `${right} of ${d.ideas.length} right.`, all ? "" : "Ask of every idea: does this answer what was asked?");
      setAction("Continue", true, next);
    }
  }

  // self-rating widget shared by position and map
  function rateWidget(onPick) {
    const wrap = document.createElement("div");
    wrap.innerHTML = `<p style="font-weight:800;margin:16px 0 0">How close was yours?</p>
      <div class="rate"><button data-v="Nailed it">Nailed it</button><button data-v="Close">Close</button><button data-v="Missed">Missed</button></div>`;
    wrap.querySelectorAll("button").forEach((b) => b.onclick = () => {
      wrap.querySelectorAll("button").forEach((x) => x.classList.remove("selected"));
      b.classList.add("selected");
      onPick(b.dataset.v);
    });
    return wrap;
  }
  const rateXp = { "Nailed it": 10, Close: 6, Missed: 3 };

  // 4. position or overview
  function stepPosition() {
    const d = session.drill;
    const op = needsOpinion(d);
    app.innerHTML = `<span class="tag">Step 4 · ${op ? "Position" : "Overview"}</span>
      <h2>${op ? "Write your position in one sentence" : "Write your one-sentence overview"}</h2>
      <p class="sub">${op ? "Be exact: fully agree, partly agree, or which side outweighs. This sentence must match your introduction and conclusion." : "No opinion is asked. Name what your essay will cover, for example the two causes and two solutions."}</p>
      ${promptBox()}<textarea id="pos" rows="3" placeholder="${op ? "I partly agree that..." : "This is mainly caused by... and could be addressed by..."}"></textarea>
      <div id="reveal"></div>`;
    const ta = $("pos");
    ta.oninput = () => setAction("Compare", ta.value.trim().length >= 12, compare);
    ta.focus();
    setAction("Compare", false);
    function compare() {
      ta.readOnly = true;
      session.a.position = ta.value.trim();
      const r = $("reveal");
      r.innerHTML = `<div class="model"><b>A Band 8 ${op ? "position" : "overview"}</b>${esc(d.modelPosition.replace(/^\(No opinion needed\.\)\s*/, ""))}</div>
        <p class="sub" style="margin:0">Yours doesn't need the same opinion. Check that it is just as <b>clear and specific</b>.</p>`;
      r.appendChild(rateWidget((v) => { session.a.selfPos = v; setAction("Continue", true, () => { award(rateXp[v], 0, 0); next(); }); }));
      setAction("Continue", false);
    }
  }

  // 5. map one idea
  function stepMap() {
    const d = session.drill;
    app.innerHTML = `<span class="tag">Step 5 · Map one idea</span><h2>Map your strongest idea</h2>
      <p class="sub">One idea, three steps. The "because" chain is where Band 8 is won: each "because" or "so" adds a new step, not a repeat.</p>
      ${promptBox()}
      <label class="field">Claim <small>(the point, one sentence)</small></label><textarea id="mClaim" rows="2"></textarea>
      <label class="field">Because <small>(how it happens: because... so...)</small></label><textarea id="mBecause" rows="3"></textarea>
      <label class="field">Example <small>(one concrete case)</small></label><textarea id="mExample" rows="2"></textarea>
      <div id="reveal"></div>`;
    const fields = ["mClaim", "mBecause", "mExample"].map($);
    const ready = () => fields.every((f) => f.value.trim().length >= 6);
    fields.forEach((f) => f.oninput = () => setAction("Compare", ready(), compare));
    fields[0].focus();
    setAction("Compare", false);
    function compare() {
      fields.forEach((f) => f.readOnly = true);
      session.a.map = { claim: fields[0].value.trim(), because: fields[1].value.trim(), example: fields[2].value.trim() };
      const r = $("reveal");
      r.innerHTML = `<div class="model"><b>Band 8 maps for this question</b><ol>${d.modelMap.map((m) =>
        `<li><b style="display:inline">Claim:</b> ${esc(m.claim)}<br><b style="display:inline">Because:</b> ${esc(m.because)}<br><b style="display:inline">Example:</b> ${esc(m.example)}</li>`).join("")}</ol></div>
        <div class="trap"><b>Trap on this question:</b> ${esc(d.trap)}</div>`;
      r.appendChild(rateWidget((v) => { session.a.selfMap = v; setAction("Continue", true, () => { award(rateXp[v] + 5, 0, 0); next(); }); }));
      setAction("Continue", false);
    }
  }

  // 6. spelling sprint
  function pickWords(n) {
    const missed = shuffle(Object.keys(store.spellMiss).filter((w) => store.spellMiss[w] > 0));
    const pool = SPELLING.filter((s) => !missed.includes(s[0]));
    const chosen = missed.slice(0, 2).map((w) => SPELLING.find((s) => s[0] === w)).filter(Boolean);
    return chosen.concat(shuffle(pool)).slice(0, n);
  }
  function stepSpell() {
    if (!session.words) { session.words = pickWords(3); session.wi = 0; session.a.spell = { right: 0, of: 3, missed: [] }; }
    const w = session.words[session.wi];
    app.innerHTML = `<span class="tag">Step 6 · Spelling sprint ${session.wi + 1}/3</span>
      <h2>Which spelling is correct?</h2><p class="sub">These come from words you've misspelled in practice.</p>
      <div class="options">${shuffle(w).map((s) => `<button class="opt" data-s="${esc(s)}">${esc(s)}</button>`).join("")}</div>`;
    setAction("Check", false);
    app.querySelectorAll(".opt").forEach((b) => b.onclick = () => {
      const ok = b.dataset.s === w[0];
      app.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (x.dataset.s === w[0]) x.classList.add("right"); });
      if (!ok) b.classList.add("wrong");
      if (ok) { session.a.spell.right++; store.spellMiss[w[0]] = Math.max(0, (store.spellMiss[w[0]] || 0) - 1); }
      else { session.a.spell.missed.push(w[0]); store.spellMiss[w[0]] = (store.spellMiss[w[0]] || 0) + 2; }
      award(ok ? 3 : 0, ok ? 1 : 0, 1);
      setFeedback(ok ? "good" : "bad", ok ? "Correct!" : `It's "${w[0]}".`);
      setAction("Continue", true, () => {
        session.wi++;
        if (session.wi < session.words.length) stepSpell(); else next();
      });
    });
  }

  // 7. done
  function stepDone() {
    const d = session.drill;
    const firstToday = !doneToday();
    if (firstToday) {
      store.streak = store.lastDate === yesterday() ? store.streak + 1 : 1;
      store.lastDate = today();
    }
    store.xp += session.xp;
    store.done++;
    store.history.push({
      date: today(), id: d.id, type: d.type,
      auto: `${session.auto.got}/${session.auto.of}`,
      selfPos: session.a.selfPos, selfMap: session.a.selfMap,
    });
    save();
    updateTop();
    setFeedback("good", `+${session.xp} XP`, firstToday ? `Streak: ${store.streak} day${store.streak === 1 ? "" : "s"} 🔥` : "Extra practice logged.");
    app.innerHTML = `<span class="tag">Drill complete</span><h1>${session.auto.got === session.auto.of ? "Perfect auto score! 🎉" : "Drill done ✓"}</h1>
      <div class="big-stat">
        <div><b>${session.auto.got}/${session.auto.of}</b>auto-checked</div>
        <div><b>${esc(session.a.selfPos || "-")}</b>position</div>
        <div><b>${esc(session.a.selfMap || "-")}</b>idea map</div>
      </div>
      <div class="home-card">
        <span class="tag">Get it graded</span>
        <p style="margin:6px 0 12px;line-height:1.5">Copy your answers and paste them into your chat with Claude for a Band 8 check of your position and map.</p>
        <button class="secondary" id="copyBtn">📋 Copy for Claude</button>
      </div>`;
    $("copyBtn").onclick = () => copy(summary());
    setAction("Home", true, home);
  }

  function summary() {
    const d = session.drill, a = session.a;
    return [
      `Band 8 mapping drill: ${today()} (day ${practiceDays()}), drill ${d.id}`,
      `Prompt: ${d.prompt}`,
      `Question type: picked "${TYPES[a.type.pick]}" (${a.type.ok ? "correct" : `wrong, it is "${TYPES[d.type]}"`})`,
      `Parts: ${a.parts.right}/${a.parts.of} · Relevance filter: ${a.ideas.right}/${a.ideas.of} · Spelling: ${a.spell.right}/3${a.spell.missed.length ? ` (missed: ${a.spell.missed.join(", ")})` : ""}`,
      `My ${needsOpinion(d) ? "position" : "overview"}: ${a.position}`,
      `My map. Claim: ${a.map.claim} | Because: ${a.map.because} | Example: ${a.map.example}`,
      `Self-ratings: position ${a.selfPos}, map ${a.selfMap}`,
      `Please grade my position and map against Band 8 and tell me the one thing to fix tomorrow.`,
    ].join("\n");
  }

  function copy(text) {
    const done = () => toast("Copied. Paste it into Claude.");
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, () => fallback());
    } else fallback();
    function fallback() {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch { prompt("Copy this:", text); }
      ta.remove();
    }
  }

  home();
})();
