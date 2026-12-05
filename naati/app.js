/* NAATI CCL Daily: one short dialogue a day, interpreted aloud segment by segment, each segment marked by AI.
   Shares the IELTS page's AI key (band8.ai) and gist connection (band8.sync); writes only naati-progress.json in the gist. */
(() => {
  "use strict";
  const KEY = "naati.v1", CFG = "naati.cfg", SYNC = "band8.sync", AIK = "band8.ai", FILE = "naati-progress.json", MODEL = "gemini-3.5-flash-lite";
  const LANGS = { Tamil: "en-IN", Hindi: "hi", Telugu: "te", Malayalam: "ml", Kannada: "kn", Punjabi: "pa", Bengali: "bn", Gujarati: "gu", Marathi: "mr", Urdu: "ur", Nepali: "ne", Sinhala: "si", Mandarin: "zh-CN", Cantonese: "zh-HK", Vietnamese: "vi", Arabic: "ar", Korean: "ko", Japanese: "ja", Indonesian: "id", Filipino: "fil" };
  const DOMAINS = ["Health (GP visit)", "Legal (police or court)", "Immigration", "Education (parent-teacher)", "Housing (rental dispute)", "Employment (workplace issue)", "Social services (Centrelink)", "Consumer affairs (faulty product)", "Banking and finance", "Insurance claim", "Community (council services)", "Business (small business licence)"];
  const $ = (id) => document.getElementById(id);
  const app = $("app"), fb = $("feedback"), btn = $("actionBtn"), bar = $("bottombar");
  const read = (k) => { try { return JSON.parse(localStorage.getItem(k) || "{}") || {}; } catch { return {}; } };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const z = (n) => String(n).padStart(2, "0");
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; };


  // Formal Tamil script -> consistent Tanglish (fixed rules, so spelling never drifts)
  const TV = { "அ": "a", "ஆ": "aa", "இ": "i", "ஈ": "ee", "உ": "u", "ஊ": "oo", "எ": "e", "ஏ": "e", "ஐ": "ai", "ஒ": "o", "ஓ": "o", "ஔ": "au" };
  const TS = { "ா": "aa", "ி": "i", "ீ": "ee", "ு": "u", "ூ": "oo", "ெ": "e", "ே": "e", "ை": "ai", "ொ": "o", "ோ": "o", "ௌ": "au" };
  const TC = { "க": "k", "ங": "ng", "ச": "s", "ஞ": "nj", "ட": "d", "ண": "n", "த": "th", "ந": "n", "ப": "p", "ம": "m", "ய": "y", "ர": "r", "ல": "l", "வ": "v", "ழ": "zh", "ள": "l", "ற": "r", "ன": "n", "ஜ": "j", "ஷ": "sh", "ஸ": "s", "ஹ": "h", "ஶ": "sh" };
  const TA = /[஀-௿]/, SOFT = "யரலழள";
  function tanglish(t) {
    const a = [...String(t || "").normalize("NFC")], out = [];
    for (let i = 0; i < a.length; i++) {
      const c = a[i];
      if (c === "ஃ") { if (a[i + 1] !== "ப") out.push("h"); continue; }
      if (TV[c]) { out.push(TV[c]); continue; }
      if (TS[c]) { out.push(TS[c]); continue; }
      if (c >= "௦" && c <= "௯") { out.push(String(c.charCodeAt(0) - 0xBE6)); continue; }
      if (!TC[c]) { if (!TA.test(c)) out.push(c); continue; }
      const prev = a[i - 1], next = a[i + 1], dead = prev === "்", pc = dead ? a[i - 2] : "", mute = next === "்", nc = mute ? a[i + 2] : "";
      const start = !prev || !TA.test(prev);
      const sandhi = start && prev === " " && a[i - 2] === "்" && a[i - 3] === c;
      let r = TC[c];
      if (c === "க") r = mute || start ? "k" : dead ? ("ஙனண".includes(pc) || SOFT.includes(pc) ? "g" : "k") : "g";
      else if (c === "ங") r = mute && nc === "க" ? "n" : "ng";
      else if (c === "ஞ") r = mute && (nc === "ச" || nc === "ஞ") ? "n" : dead && pc === "ஞ" ? "j" : start ? "gn" : "nj";
      else if (c === "ச") r = mute ? (nc === "ச" ? "c" : "ch") : dead && "சடற".includes(pc) ? "ch" : dead && pc === "ஞ" ? "j" : sandhi ? "ch" : "s";
      else if (c === "ட") r = mute ? (nc !== "ட" && dead && "ணன".includes(pc) ? "d" : "t") : dead && pc === "ட" ? "t" : "d";
      else if (c === "ற") r = mute ? (nc === "ற" ? "t" : "r") : dead && pc === "ற" ? "r" : dead && pc === "ன" ? "dr" : "r";
      else if (c === "த") r = mute || start ? "th" : dead ? ("நய".includes(pc) ? "dh" : "th") : "dh";
      else if (c === "ப") r = prev === "ஃ" ? "f" : mute || start ? "p" : dead && "மனண".includes(pc) ? "b" : "p";
      if (mute) { out.push(r); i++; }
      else if (TS[next]) { out.push(r + TS[next]); i++; }
      else out.push(r + "a");
    }
    return out.join("");
  }

  // ---------- store + sync ----------
  let store = read(KEY); if (!Array.isArray(store.history)) store = { version: 1, history: [] };
  const merge = (a, b) => { const m = new Map(); [...(a.history || []), ...(b.history || [])].forEach((h) => h && h.ts && m.set(h.ts, h)); return { version: 1, history: [...m.values()].sort((x, y) => x.ts - y.ts) }; };
  const save = () => { store = merge(read(KEY), store); localStorage.setItem(KEY, JSON.stringify(store)); };
  const cfg = () => read(CFG), setCfg = (p) => localStorage.setItem(CFG, JSON.stringify({ ...cfg(), ...p }));
  async function gh(path, opts = {}) {
    const s = read(SYNC);
    const r = await fetch(`https://api.github.com${path}`, { ...opts, cache: "no-store", headers: { Authorization: `Bearer ${s.token}`, Accept: "application/vnd.github+json", ...(opts.body ? { "Content-Type": "application/json" } : {}) } }).catch(() => { throw new Error("Could not reach GitHub. Check your connection."); });
    if (!r.ok) throw new Error(`GitHub error ${r.status}`); return r.json();
  }
  let syncNote = "";
  async function sync() {
    const s = read(SYNC); if (!s.token || !s.gistId) { syncNote = "Not synced: connect cloud sync on the IELTS tab."; return; }
    try {
      const g = await gh(`/gists/${s.gistId}`), f = g.files && g.files[FILE];
      if (f) { const t = f.truncated ? await (await fetch(f.raw_url)).text() : f.content; const remote = JSON.parse(t || "{}"); if (!Array.isArray(remote.history)) throw new Error("Cloud copy looks wrong, left untouched"); store = merge(store, remote); save(); }
      if (!f || JSON.parse(f.truncated ? "{}" : f.content || "{}").history?.length !== store.history.length)
        await gh(`/gists/${s.gistId}`, { method: "PATCH", body: JSON.stringify({ files: { [FILE]: { content: JSON.stringify(store) } } }) });
      syncNote = "Synced ✓";
    } catch (e) { syncNote = `Not synced: ${e.message}`; }
  }

  // ---------- AI ----------
  async function ask(parts) {
    const a = read(AIK); if (!a.key) throw new Error("Add your Gemini key on the IELTS tab first.");
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(a.model || MODEL)}:generateContent`, {
      method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": a.key },
      body: JSON.stringify({ contents: [{ role: "user", parts }], generationConfig: { responseMimeType: "application/json", temperature: 0.4 } }),
    });
    if (!r.ok) { let m = `AI error ${r.status}`; try { m = (await r.json()).error.message || m; } catch {} throw new Error(r.status === 429 ? "Free AI limit reached. Wait a minute and try again." : m); }
    const j = await r.json(), t = ((j.candidates || [])[0]?.content?.parts || []).filter((p) => !p.thought).map((p) => p.text || "").join("");
    if (!t) throw new Error("The AI returned nothing. Try again.");
    return JSON.parse(t.replace(/^```(json)?\s*|\s*```$/g, ""));
  }

  // ---------- speech out (device voices) ----------
  const voiceFor = (code) => { const vs = speechSynthesis.getVoices(), c = code.toLowerCase(); return vs.find((v) => v.lang.toLowerCase() === c) || vs.find((v) => v.lang.toLowerCase().startsWith(c.split("-")[0])); };
  speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => {};
  function speak(text, code) {
    return new Promise((res) => { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); const v = voiceFor(code); if (v) u.voice = v; u.lang = v ? v.lang : code; u.rate = 0.95; u.onend = u.onerror = res; speechSynthesis.speak(u); });
  }

  // ---------- recording to 16 kHz WAV ----------
  let rec = null;
  async function startRec() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    const ctx = new (window.AudioContext || window.webkitAudioContext)(), src = ctx.createMediaStreamSource(stream), node = ctx.createScriptProcessor(4096, 1, 1), chunks = [];
    node.onaudioprocess = (e) => chunks.push(new Float32Array(e.inputBuffer.getChannelData(0)));
    src.connect(node); node.connect(ctx.destination);
    rec = { stream, ctx, node, chunks, t0: Date.now() };
  }
  function stopRec() {
    const { stream, ctx, node, chunks } = rec; rec = null;
    node.disconnect(); stream.getTracks().forEach((t) => t.stop());
    const rate = ctx.sampleRate; ctx.close();
    const all = new Float32Array(chunks.reduce((n, c) => n + c.length, 0)); let o = 0; chunks.forEach((c) => { all.set(c, o); o += c.length; });
    const ratio = rate / 16000, n = Math.floor(all.length / ratio), pcm = new Int16Array(n);
    for (let i = 0; i < n; i++) { const s = Math.max(-1, Math.min(1, all[Math.floor(i * ratio)])); pcm[i] = s < 0 ? s * 0x8000 : s * 0x7fff; }
    const buf = new ArrayBuffer(44 + pcm.length * 2), v = new DataView(buf), w = (p, s) => [...s].forEach((ch, i) => v.setUint8(p + i, ch.charCodeAt(0)));
    w(0, "RIFF"); v.setUint32(4, 36 + pcm.length * 2, true); w(8, "WAVE"); w(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 16000, true); v.setUint32(28, 32000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, pcm.length * 2, true);
    new Int16Array(buf, 44).set(pcm);
    let bin = ""; const bytes = new Uint8Array(buf); for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return { b64: btoa(bin), secs: pcm.length / 16000 };
  }

  // ---------- UI helpers ----------
  let action = null;
  const setAction = (label, on, fn) => { if (btn.textContent !== label) Shared.screen(); btn.textContent = label; btn.disabled = !on; action = fn; };
  btn.onclick = () => { if (!btn.disabled && action) action(); };
  const setFb = (kind, text, sub) => { bar.classList.remove("good", "bad"); if (kind) bar.classList.add(kind); fb.innerHTML = text ? `${esc(text)}${sub ? `<small>${esc(sub)}</small>` : ""}` : ""; };
  const days = () => [...new Set(store.history.filter((h) => h.done).map((h) => h.date))];
  const top = () => { const s = Shared.status().naati; $("streak").textContent = s.streak; $("xp").textContent = store.history.reduce((n, h) => n + (h.segs || []).filter((x) => x.score != null).length, 0); };

  // ---------- home ----------
  let ses = null, epoch = 0;
  function home() {
    ses = null; epoch++; speechSynthesis.cancel(); if (rec) stopRec();
    Shared.exit(); Shared.lesson(false); Shared.paint(); top(); setFb(null, "");
    $("progressFill").style.width = "0";
    const lang = "Tamil", done = Shared.status().naati.done, last = store.history.filter((h) => h.done).slice(-5).reverse();
    const hasKey = !!read(AIK).key, n = days().length, domain = DOMAINS[n % DOMAINS.length];
    app.innerHTML = `<span class="tag">NAATI CCL · daily dialogue</span>
      <h1>${done ? "Done for today ✓" : `Day ${n + 1}: ${esc(domain)}`}</h1>
      <p class="sub">About 15 minutes. One CCL-style dialogue, ${lang ? `English and ${esc(lang)}` : "English and your language"}, in segments of up to 35 words. Listen once (one repeat allowed, like the test), then interpret aloud. The AI marks each segment for accuracy, omissions, distortions and language quality. The test pass mark is 29 of 45 per dialogue.</p>
      ${!hasKey ? `<div class="home-card warn"><b>Needs AI.</b> Add your free Gemini key on the IELTS tab (AI feedback card). This tab uses the same key.</div>` : ""}
      <div class="home-card"><span class="tag">Vocab drills · 10 terms, about 3 minutes</span><div class="row">${Object.entries(BANK.vocab || {}).map(([k, v]) => `<button class="secondary" data-voc="${k}">${esc(v.title)} <small>${mastery(k)}%</small></button>`).join("")}</div></div>
      <div class="home-card"><span class="tag">Note-taking · one segment, about 2 minutes</span><p class="sub" style="margin:6px 0 10px">Hear it once, note only what memory drops: numbers, dates, names, negatives, conditions, lists. Digits and symbols, one detail per line.</p><button class="secondary" id="notesBtn">Practise notes</button></div>
      ${last.length ? `<div class="home-card"><span class="tag">Recent</span><ul class="history">${last.map((h) => `<li><span>${esc(h.date)} · ${esc(h.domain)}</span><span>${h.mark}/45 ${h.mark >= 29 ? "✓" : ""}</span></li>`).join("")}</ul></div>` : ""}
      <p class="sub">${esc(syncNote)}</p>`;
    setAction(done ? "Extra dialogue" : "Start", hasKey, () => start(domain));
    app.querySelectorAll("[data-voc]").forEach((x) => x.onclick = () => vocab(x.dataset.voc));
    const nb = $("notesBtn"); if (nb) nb.onclick = notes;
  }
  $("homeBtn").onclick = () => { if (!ses || ses.light || confirm("Leave this dialogue? It won't be saved.")) home(); };

  // ---------- session ----------
  async function start(domain) {
    const lang = "Tamil";
    Shared.lesson(true); Shared.enter(() => { if (ses && !confirm("Leave this dialogue? It won't be saved.")) return false; home(); }, true);
    app.innerHTML = `<span class="tag">${esc(domain)}</span><h2>Writing today's dialogue…</h2>`; setAction("Loading…", false);
    const me = epoch;
    try {
      const recent = store.history.slice(-6).map((h) => h.title).join("; ");
      const d = await ask([{ text: `Write a NAATI CCL (Credentialed Community Language) practice dialogue for the ${lang} test, domain: ${domain}, set in Australia, matching the real test in format and difficulty. Two speakers: an English-speaking professional (for example a GP, nurse, police officer, solicitor, case officer, teacher, real estate agent, employer or bank officer) and a ${lang}-speaking member of the public. 12 segments, strictly alternating, starting with English (6 English, 6 ${lang}). Each segment 22 to 35 words and never more than 35; the whole dialogue 300 to 350 words. Natural spoken style with one clear purpose, where each segment adds new information and the ${lang} speaker answers what was just asked. Pack in what CCL markers check: exact numbers, dates, times, dollar amounts, durations, frequencies, names of people, places and services, negatives (not, never, unless), conditions and qualifiers (only, at least, about), short lists of 2 or 3 items, 3 or 4 domain terms, and one common English idiom in an English segment. Use realistic Australian details: real agencies and documents (Medicare, Centrelink, Services Australia, NCAT, Fair Work, Home Affairs, NDIS, Legal Aid), Australian spelling, AUD amounts, Sydney or NSW place names and Australian dates (12 March, Term 2). Write the ${lang} segments in Tamil script, in the formal, polite register a professional NAATI interpreter uses: standard written-formal Tamil vocabulary with full verb endings (செய்கிறேன், not செய்றேன்), respectful forms (நீங்கள், உங்கள்), no slang, no casual contractions, no Tanglish, wording that Sri Lankan and Indian Tamils both understand, and the proper Tamil term for domain words, keeping the English only for names Tamils in Australia always use (Medicare, Centrelink, NDIS). Count words before answering. Avoid repeating these recent scenarios: ${recent || "none"}. Return JSON {"title":"short scenario title","intro":"one-sentence scenario as NAATI reads it","segments":[{"lang":"en"|"lo","text":"..."}],"glossary":[{"en":"term","lo":"formal Tamil term in Tamil script"}]} with 6 glossary terms.` }]);
      if (me !== epoch) return;
      if (!Array.isArray(d.segments) || d.segments.length < 4) throw new Error("The dialogue came back malformed. Try again.");
      ses = { domain, lang, title: d.title, intro: d.intro, glossary: (d.glossary || []).map((g) => ({ en: g.en, lo: tanglish(g.lo) })), segs: d.segments.map((s) => s.lang === "en" ? { dir: "en", src: s.text } : { dir: "lo", src: tanglish(s.text), ta: s.text }), i: 0 };
      intro();
    } catch (e) { if (me !== epoch) return; app.innerHTML = `<p class="sync-note bad">${esc(e.message)}</p>`; setAction("Try again", true, () => start(domain)); }
  }
  function intro() {
    app.innerHTML = `<span class="tag">${esc(ses.domain)}</span><h1>${esc(ses.title)}</h1><div class="prompt">${esc(ses.intro)}</div>
      <div class="home-card"><span class="tag">Key terms (study now, they won't show during the dialogue)</span><ul class="history">${ses.glossary.map((g) => `<li><span>${esc(g.en)}</span><span>${esc(g.lo)}</span></li>`).join("")}</ul></div>`;
    setAction("Begin", true, seg);
  }
  function seg() {
    const s = ses.segs[ses.i], code = s.dir === "en" ? "en-AU" : LANGS[ses.lang], to = s.dir === "en" ? ses.lang : "English";
    const voice = !!voiceFor(code);
    $("progressFill").style.width = `${Math.round((ses.i / ses.segs.length) * 100)}%`; setFb(null, ""); window.scrollTo(0, 0);
    s.plays = 0; s.peek = !voice;
    app.innerHTML = `<span class="tag">Segment ${ses.i + 1} of ${ses.segs.length} · ${s.dir === "en" ? "English" : esc(ses.lang)} → ${esc(to)}</span>
      <h2>Listen, then interpret into ${esc(to)}</h2>
      <div class="row"><button class="secondary" id="play">▶ Play</button><button class="secondary" id="peek">${voice ? "Show text" : "Text (no voice)"}</button></div>
      <div id="srcBox" class="prompt" style="margin-top:12px;${s.peek ? "" : "display:none"}">${esc(s.src)}</div>
      <div class="row"><button class="secondary" id="recBtn">🎙 Record answer</button><button class="secondary" id="typeBtn">Type instead</button></div>
      <p class="sub" id="recNote"></p><textarea id="typed" rows="3" style="display:none" placeholder="Type your interpretation" aria-label="Your interpretation"></textarea><div id="out"></div>`;
    const play = async () => { const b = $("play"); if (!b || s.plays >= 2) return; s.plays++; b.disabled = true; await speak(s.src, code); b.disabled = s.plays >= 2; b.textContent = s.plays >= 2 ? "No more repeats" : "↻ Repeat (once)"; };
    $("play").onclick = play;
    $("peek").onclick = () => { s.peek = true; $("srcBox").style.display = ""; };
    $("typeBtn").onclick = () => { $("typed").style.display = ""; $("typed").focus(); $("typed").oninput = () => setAction("Mark it", $("typed").value.trim().length > 3, () => mark(null)); };
    $("recBtn").onclick = async () => {
      if (!rec) {
        try { speechSynthesis.cancel(); await startRec(); } catch { $("recNote").textContent = "Microphone blocked. Allow it, or type instead."; return; }
        $("recBtn").textContent = "⏹ Stop"; $("recNote").textContent = "Recording… interpret now.";
      } else { const a = stopRec(); $("recBtn").textContent = "🎙 Record again"; $("recNote").textContent = `Recorded ${a.secs.toFixed(0)} s.`; s.audio = a; setAction("Mark it", a.secs > 1, () => mark(a)); }
    };
    if (voice) setTimeout(play, 400);
    setAction("Mark it", false);
  }
  async function mark(audio) {
    const s = ses.segs[ses.i], to = s.dir === "en" ? ses.lang : "English";
    setAction("Marking…", false);
    const me = epoch;
    const prompt = `You are a strict NAATI CCL examiner. Source segment (${s.dir === "en" ? "English" : ses.lang}): """${s.ta || s.src}"""
The candidate interpreted it into ${to}${audio ? " in the attached audio" : `, typed as: """${$("typed").value.trim()}"""`}. ${s.plays > 1 ? "They used the one allowed repeat." : ""}
Mark against NAATI's CCL criteria in this order. 1 Accuracy of meaning: list every omission (any detail left out, including numbers, dates, names, negatives, qualifiers such as only, about, at least, and items of a list), distortion (meaning changed, including a wrong number, unit, date, tense or who did what), and insertion (content added, including the candidate's own explanation). 2 Quality of language: grammar, idiom and natural phrasing in ${to}; word-for-word calques that a native speaker would not say; English words left in when a common ${to} word exists (well-known names such as Medicare or Centrelink are fine). 3 Register: polite and appropriate to a professional setting (நீங்கள், respectful verb forms); everyday spoken Tamil is acceptable if polite and clear, but slang, நீ forms or rude tone are errors. 4 Delivery, for audio only: long pauses, false starts, repeated self-corrections, unfinished sentences. Score 0 to 5: 5 every detail kept, nothing changed or added, natural and well delivered; 4 complete meaning with only minor language or delivery slips; 3 one meaningful omission or distortion (a single wrong or missing number, date, name, negative or condition is meaningful), or several language errors; 2 two or more meaningful errors; 1 most of the meaning lost; 0 no attempt, wrong language or only fragments. A segment the real test would penalise for meaning can never score above 3. When unsure between two scores, give the lower. Do not reward effort or partial recall, and do not inflate. Whenever you write Tamil (the transcript or the model answer), use Tamil script in the formal register. Return JSON {"heard":"what the candidate said, transcribed","score":0,"omissions":[],"distortions":[],"insertions":[],"language":"one line","fix":"one imperative line","model":"a complete natural ${to} interpretation${to === "Tamil" ? " in formal Tamil" : ""}"}`;
    try {
      const r = await ask(audio ? [{ text: prompt }, { inline_data: { mime_type: "audio/wav", data: audio.b64 } }] : [{ text: prompt }]);
      if (me !== epoch) return;
      r.heard = tanglish(r.heard); r.model = tanglish(r.model);
      Object.assign(s, { heard: r.heard, score: Math.max(0, Math.min(5, +r.score || 0)), issues: [...(r.omissions || []).map((x) => `Omitted: ${x}`), ...(r.distortions || []).map((x) => `Distorted: ${x}`), ...(r.insertions || []).map((x) => `Added: ${x}`)], fix: r.fix, typed: !audio });
      delete s.audio;
      $("srcBox").style.display = "";
      $("out").innerHTML = `<div class="bands"><div class="overall"><b>${s.score}/5</b>this segment</div></div>
        <div class="model"><b>What you said</b>${esc(r.heard || "")}</div>
        ${s.issues.length ? `<ul class="checks">${s.issues.map((x) => `<li class="no">${esc(x)}</li>`).join("")}</ul>` : `<ul class="checks"><li class="ok">No omissions, distortions or additions ✓</li></ul>`}
        ${r.language ? `<div class="trap"><b>Language</b>${esc(r.language)}</div>` : ""}
        <div class="model fixbox"><b>One fix</b>${esc(r.fix || "")}</div>
        <details><summary>Model interpretation</summary><p>${esc(r.model || "")}</p></details>`;
      setFb(s.score >= 4 ? "good" : "bad", s.score >= 4 ? "Good segment." : "Meaning lost. Read the fix.", s.peek ? "You saw the text this time. In the test you only hear it." : "");
      setAction(ses.i + 1 < ses.segs.length ? "Next segment" : "Finish", true, () => { ses.i++; ses.i < ses.segs.length ? seg() : finish(); });
    } catch (e) { if (me !== epoch) return; setFb("bad", e.message); setAction("Try again", true, () => mark(audio)); }
  }
  async function finish() {
    const scored = ses.segs.filter((s) => s.score != null), avg = scored.reduce((n, s) => n + s.score, 0) / Math.max(1, scored.length);
    const mark = Math.round((avg / 5) * 45);
    store.history.push({ ts: Date.now(), date: today(), done: true, lang: ses.lang, domain: ses.domain, title: ses.title, mark, segs: ses.segs.map(({ dir, src, heard, score, issues, fix, plays, peek, typed }) => ({ dir, src, heard, score, issues, fix, plays, peek, typed })) });
    save(); ses = null; Shared.unguard(); Shared.paint(); top();
    $("progressFill").style.width = "100%";
    const weak = scored.filter((s) => s.score <= 3).length;
    app.innerHTML = `<span class="tag">Dialogue complete 🎉</span><h1>${mark} / 45 ${mark >= 29 ? "· pass level" : "· below 29"}</h1>
      <p class="sub">${weak ? `${weak} segment${weak > 1 ? "s" : ""} lost meaning. The usual cause is dropped numbers and qualifiers: take quick notes of them as you listen.` : "Every segment kept its meaning."}</p>`;
    setFb("good", "Saved.", "Syncing to your gist.");
    const nx = Shared.next("naati"), saving = sync();
    setAction(nx.todo ? nx.label : "Home", true, () => nx.todo ? Shared.go(nx.key, saving) : home());
  }


  // ---------- vocab drills (bank.js, formal Tamil shown as Tanglish) ----------
  const BANK = window.NAATI_BANK || { vocab: {}, notes: [] };
  const lastOk = (sec) => { const m = {}; store.history.filter((h) => h.kind === "vocab" && h.sec === sec).forEach((h) => (h.res || []).forEach(([en, ok]) => (m[en] = ok))); return m; };
  function mastery(sec) { const t = (BANK.vocab[sec] || {}).terms || [], m = lastOk(sec); return t.length ? Math.round((100 * t.filter((x) => m[x.en]).length) / t.length) : 0; }
  function vocab(sec) {
    const v = BANK.vocab[sec], m = lastOk(sec);
    const rank = (x) => (m[x.en] === false ? 0 : m[x.en] === undefined ? 1 : 2) + Math.random() * 0.9;
    const pick = [...v.terms].sort((a, b) => rank(a) - rank(b)).slice(0, 10);
    ses = { light: true, sec, pick, i: 0, res: [] };
    Shared.lesson(true); Shared.enter(() => { home(); }, false);
    vq();
  }
  function vq() {
    const { sec, pick, i } = ses, t = pick[i], terms = BANK.vocab[sec].terms, toTa = i % 2 === 0;
    const others = terms.filter((x) => x !== t).sort(() => Math.random() - 0.5).slice(0, 3);
    const opts = [t, ...others].sort(() => Math.random() - 0.5);
    const show = (x) => (toTa ? tanglish(x.ta) : x.en);
    $("progressFill").style.width = `${Math.round((i / pick.length) * 100)}%`; setFb(null, "");
    app.innerHTML = `<span class="tag">${esc(BANK.vocab[sec].title)} · ${i + 1} of ${pick.length}</span>
      <h2>${toTa ? "How would you say this in formal Tamil?" : "What does this mean in English?"}</h2>
      <div class="prompt" style="font-size:20px;font-weight:800">${esc(toTa ? t.en : tanglish(t.ta))}${toTa ? "" : ` <button class="secondary" id="say" style="padding:6px 10px">🔊</button>`}</div>
      <div class="options">${opts.map((o, k) => `<button class="opt" data-k="${k}">${esc(show(o))}</button>`).join("")}</div>`;
    const say = $("say"); if (say) say.onclick = () => speak(tanglish(t.ta), LANGS.Tamil);
    app.querySelectorAll(".opt").forEach((b) => b.onclick = () => {
      const ok = opts[+b.dataset.k] === t;
      app.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (opts[+x.dataset.k] === t) x.classList.add("right"); else if (x === b) x.classList.add("wrong"); else x.classList.add("dim"); });
      app.querySelector(".options").insertAdjacentHTML("afterend", `<div class="model"><b>${esc(t.en)} = ${esc(tanglish(t.ta))}</b>${esc(t.ta)}${t.note ? `<br><small>${esc(t.note)}</small>` : ""}</div>`);
      ses.res.push([t.en, ok]);
      setFb(ok ? "good" : "bad", ok ? "Correct!" : "Not quite. It comes back next round.");
      setAction(ses.i + 1 < pick.length ? "Continue" : "Finish", true, () => { ses.i++; ses.i < pick.length ? vq() : vdone(); });
    });
    setAction("Pick one", false);
  }
  function vdone() {
    const right = ses.res.filter((r) => r[1]).length;
    store.history.push({ ts: Date.now(), date: today(), kind: "vocab", sec: ses.sec, res: ses.res }); save();
    const sec = ses.sec; ses = null; Shared.unguard(); sync();
    $("progressFill").style.width = "100%";
    app.innerHTML = `<span class="tag">${esc(BANK.vocab[sec].title)}</span><h1>${right} / 10</h1><p class="sub">Section mastery: ${mastery(sec)}%. Missed terms come first next time.</p>`;
    setFb("good", "Saved."); setAction("Home", true, home);
  }

  // ---------- note-taking ----------
  function notes() {
    const seen = {}; store.history.filter((h) => h.kind === "notes").forEach((h) => (seen[h.id] = h.ts));
    const list = BANK.notes || []; if (!list.length) return;
    const n = [...list].sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0) || Math.random() - 0.5)[0];
    const heard = n.lang === "ta" ? tanglish(n.text) : n.text;
    ses = { light: true }; Shared.lesson(true); Shared.enter(() => { home(); }, false);
    $("progressFill").style.width = "0"; setFb(null, "");
    app.innerHTML = `<span class="tag">Note-taking · ${esc((BANK.vocab[n.domain] || {}).title || n.domain)} · ${n.lang === "ta" ? "Tamil" : "English"}</span>
      <h2>Play it once and note only the details</h2>
      <div class="trap"><b>Method</b>Digits for every number, date, dose and amount (3x/d, 15/3, $60/wk). First 3 or 4 letters of names (Centr). ✗ for not or never. "if" and "unless" as is. → then, ↑ ↓ more or less, ? asked, b/c because. One detail per line. Never write the, is or that.</div>
      <div class="row"><button class="secondary" id="play">▶ Play once</button></div>
      <textarea id="nt" rows="8" placeholder="Your notes, one detail per line" aria-label="Your notes" style="margin-top:12px"></textarea><div id="out"></div>`;
    let played = false;
    const me = epoch;
    $("play").onclick = async () => { const b = $("play"); if (played) return; played = true; b.disabled = true; b.textContent = "Playing…"; await speak(heard, n.lang === "ta" ? LANGS.Tamil : "en-AU"); if (me !== epoch || !b.isConnected) return; b.textContent = "Played"; setAction("Check my notes", true, check); };
    $("nt").focus({ preventScroll: true });
    setAction("Check my notes", false);
    async function check() {
      const text = $("nt").value.trim(), words = (text.match(/\S+/g) || []).length;
      setAction("Checking…", false);
      let r = null;
      if (read(AIK).key) {
        try { r = await ask([{ text: `You check interpreter notes for a NAATI CCL candidate. The segment (${n.lang === "ta" ? "Tamil" : "English"}): """${n.text}"""\nKey details that must survive:\n${n.keys.map((k, i) => `${i}. ${k.d} (${k.t})`).join("\n")}\nThe candidate's notes:\n"""${text}"""\nBe strict. A key detail counts as caught only if the notes would let them recall it exactly; abbreviations and symbols are fine. Numbers, dates, times, amounts, percentages, durations and frequencies are caught only if the exact value is written (in digits or words) with its unit and relation: 15 for 50, 418 for 481, 3 for 13, the wrong month, a missing "a week", "per hour" or "at least", or one end of a range missing means NOT caught, and the key goes in "wrong" with the reason. A negative is caught only if the notes mark it (✗, no, not). A list is caught only if every item is there. A condition is caught only if the "if" or "unless" link is shown. Never give credit for a detail the candidate could only guess. List words in the notes that carry nothing a memory would drop (articles, filler, words copied from the obvious context). Return JSON {"caught":[indices],"wrong":[{"i":0,"why":"..."}],"wasted":["..."],"tip":"one imperative line"}` }]); } catch (e) { r = null; }
      }
      if (me !== epoch || !$("nt")) return;
      if (!r) { const low = text.toLowerCase(); r = { caught: n.keys.map((k, i) => ((k.d.match(/[\w$%]+/g) || []).some((w) => w.length > 1 && low.includes(w.toLowerCase())) ? i : -1)).filter((i) => i >= 0), wasted: (text.match(/\b(the|a|an|is|are|was|that|and|to|of)\b/gi) || []), tip: "Without AI this check is rough: compare your notes with the list yourself.", rough: true }; }
      const caught = new Set(r.caught || []), wrong = {}; (r.wrong || []).forEach((w) => (wrong[w.i] = w.why));
      $("out").innerHTML = `<div class="bands"><div class="overall"><b>${caught.size}/${n.keys.length}</b>details caught</div><div><b>${words}</b>words written</div></div>
        <ul class="checks">${n.keys.map((k, i) => `<li class="${caught.has(i) ? "ok" : "no"}"><b>${caught.has(i) ? "✓" : "✗"} ${esc(k.d)}</b> <small>${esc(k.t)}${wrong[i] ? ` · ${esc(wrong[i])}` : ""}</small></li>`).join("")}</ul>
        ${(r.wasted || []).length ? `<div class="trap"><b>Wasted words</b>${esc([...new Set(r.wasted)].join(", "))}</div>` : ""}
        <div class="model fixbox"><b>One tip</b>${esc(r.tip || "")}</div>
        <details><summary>What was said</summary><p>${esc(heard)}</p></details>`;
      $("nt").readOnly = true;
      store.history.push({ ts: Date.now(), date: today(), kind: "notes", id: n.id, caught: caught.size, of: n.keys.length, words }); save(); sync();
      ses = null; Shared.unguard();
      setFb(caught.size === n.keys.length ? "good" : "bad", caught.size === n.keys.length ? "Every detail caught." : `${n.keys.length - caught.size} detail${n.keys.length - caught.size > 1 ? "s" : ""} would be lost.`);
      setAction("Another segment", true, notes);
    }
  }

  addEventListener("shared:return", () => { if (!ses) home(); });
  home();
  sync().then(() => { if (!ses) home(); });
})();
