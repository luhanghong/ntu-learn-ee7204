// Check the exam trainer data without a browser: required fields, references between problems,
// steps, knowledge points and guide pages, statements against the transcription they come from,
// UI labels, animation parameters and their formulas, and leftovers such as placeholders.
// A WARN line is a hint and does not fail the check.
//
// Usage: node scripts/checks/check_trainer.js    (exit code 1 when a check fails)
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "../../course-materials/06-study-guides");
const A = path.join(root, "assets");
const PAGE_DIR = path.join(root, "exam-prep"); // links in the data files resolve from exam-trainer.html
const katex = require(path.join(A, "third-party/katex/katex.min.js"));

const errors = [];
const warns = [];
const err = (w, m) => errors.push(w + ": " + m);
const warn = (w, m) => warns.push(w + ": " + m);

const REG = { problems: {}, kps: {}, slots: [], files: [] };
const sandbox = {
  window: {},
  TRAINER: {
    slots: (d) => { REG.slots = d.slots; REG.files = d.files; REG.kpFiles = d.kpFiles; },
    kp: (l) => (Array.isArray(l) ? l : [l]).forEach((k) => {
      if (REG.kps[k.id]) { err("kp", "duplicate id " + k.id); }
      REG.kps[k.id] = k;
    }),
    add: (p) => {
      if (REG.problems[p.id]) { err(p.id, "duplicate problem id"); }
      REG.problems[p.id] = p;
    }
  },
  Math
};
vm.createContext(sandbox);

function textChecks(file, text) {
  const w = path.relative(root, file);
  if (/\$\{/.test(text)) { err(w, "contains '${' (template interpolation inside String.raw)"); }
  const dash = text.match(/[\u2012\u2013\u2014\u2015\u2e3a\u2e3b\ufe58\ufe63\uff0d]/g);
  if (dash) { err(w, "dash characters: " + [...new Set(dash)].map((c) => "U+" + c.charCodeAt(0).toString(16)).join(",")); }
  if (/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/.test(text)) { err(w, "control characters (a lost backslash, e.g. \\f or \\25 read as an escape)"); }
  const ph = text.match(/\b(TODO|TBD|FIXME|XXX|PLACEHOLDER|lorem)\b|<!--\s*NEXT/gi);
  if (ph) { err(w, "placeholder markers: " + ph.join(",")); }
}
function load(file) {
  const text = fs.readFileSync(file, "utf8");
  textChecks(file, text);
  try { vm.runInContext(text, sandbox, { filename: file }); } catch (e) { err(path.relative(root, file), "script error " + e.message); }
}

load(path.join(A, "trainer/data/ui.js"));
load(path.join(A, "trainer/data/slots.js"));
for (const k of REG.kpFiles || []) { load(path.join(A, "trainer/data/kp", k + ".js")); }
const files = REG.files;
for (const f of files) {
  const p = path.join(A, "trainer/data/problems", f + ".js");
  if (!fs.existsSync(p)) { err(f, "problem file missing"); continue; }
  load(p);
}
const UI = sandbox.window.TRAINER_UI || {};

// ---------- engine source must stay ASCII ----------
for (const f of ["trainer.js", "mindmap.js", "anim.js", "anim3d.js", "trainer.css"]) {
  const b = fs.readFileSync(path.join(A, "trainer", f));
  let n = 0;
  let ctl = 0;
  for (const x of b) { if (x > 127) { n += 1; } if ((x < 32 && x !== 9 && x !== 10 && x !== 13) || x === 127) { ctl += 1; } }
  if (n) { err(f, n + " non-ASCII bytes in engine file"); }
  if (ctl) { err(f, ctl + " control bytes in engine file"); }
}

// ---------- math ----------
// The macros come from the trainer itself, so there is no second copy to update.
const macroSource = fs.readFileSync(path.join(A, "trainer/trainer.js"), "utf8").match(/MACROS\s*=\s*(\{[\s\S]*?\n\s*\})/);
if (!macroSource) { throw new Error("no MACROS object in trainer.js"); }
const MACROS = vm.runInNewContext("(" + macroSource[1] + ")");
let mathCount = 0;
function splitMath(s) {
  const out = []; let text = ""; let i = 0;
  while (i < s.length) {
    if (s[i] === "\\" && s[i + 1] === "$") { text += "$"; i += 2; continue; }
    if (s.startsWith("$$", i)) {
      const j = s.indexOf("$$", i + 2);
      if (j < 0) { out.push({ bad: "unclosed $$" }); break; }
      out.push({ tex: s.slice(i + 2, j), display: true }); i = j + 2; text += " "; continue;
    }
    if (s[i] === "$") {
      let j = i + 1;
      while (j < s.length && !(s[j] === "$" && s[j - 1] !== "\\")) { j += 1; }
      if (j >= s.length) { out.push({ bad: "unclosed $" }); break; }
      out.push({ tex: s.slice(i + 1, j), display: false }); i = j + 1; text += " "; continue;
    }
    text += s[i]; i += 1;
  }
  return { math: out, text };
}
function checkHtml(where, s) {
  if (s == null) { return; }
  if (typeof s !== "string") { err(where, "expected a string"); return; }
  const { math, text } = splitMath(s);
  for (const m of math) {
    if (m.bad) { err(where, m.bad); continue; }
    mathCount += 1;
    if (/<[A-Za-z!\/]/.test(m.tex)) { err(where, "'<' followed by a letter inside math is read as an HTML tag; write \\lt: " + m.tex.slice(0, 60)); }
    try {
      katex.renderToString(m.tex, { displayMode: m.display, macros: Object.assign({}, MACROS), throwOnError: true, strict: "ignore" });
    } catch (e) { err(where, "KaTeX: " + e.message.slice(0, 160) + "  in  " + m.tex.slice(0, 80)); }
    if (/[\u4e00-\u9fff]/.test(m.tex) && !/\\text\{[^}]*[\u4e00-\u9fff]/.test(m.tex)) { warn(where, "Chinese inside math: " + m.tex.slice(0, 60)); }
  }
  const plainText = text.replace(/<[^>]*>/g, " ");
  if (/[A-Za-z0-9)\]]\^[A-Za-z0-9({]|[A-Za-z]_[A-Za-z0-9{]/.test(plainText)) { warn(where, "plain-text math outside $...$: " + plainText.trim().slice(0, 90)); }
  if (/\\[a-zA-Z]{2,}/.test(plainText)) { warn(where, "TeX command outside math: " + (plainText.match(/\\[a-zA-Z]{2,}/) || [""])[0]); }
  const tags = (s.match(/<(\/?)(p|ol|ul|li|div|span|b|i|em|mark|small|details|summary|table|tr|td|th|thead|tbody)\b[^>]*>/g) || []);
  const stack = [];
  for (const t of tags) {
    const m = t.match(/<(\/?)(\w+)/);
    if (m[1]) { if (stack.pop() !== m[2]) { err(where, "unbalanced HTML near " + t); break; } } else { stack.push(m[2]); }
  }
  if (stack.length) { err(where, "unclosed HTML tags: " + stack.join(",")); }
}

// ---------- schema ----------
const LEVELS = ["core", "high", "med", "low", "out"];
const KINDS = ["final", "assignment", "lecture", "class", "reading"];
const ANIMS = ["derive", "plot", "splane", "phase3d", "surface3d"];
const slotIds = REG.slots.map((s) => s.id);
for (const s of REG.slots) {
  checkHtml("slot " + s.id + " title", s.title);
  checkHtml("slot " + s.id + " zh", s.zh);
  const ids = new Set((s.method || []).map((m) => m.id));
  for (const m of s.method || []) {
    checkHtml("slot " + s.id + " method " + m.id, m.label);
    for (const d of m.deps || []) { if (!ids.has(d)) { err("slot " + s.id, "method " + m.id + " dep " + d + " missing"); } }
  }
}
const OLD_KP = new Set(["det-expand", "charpoly", "rank", "tf", "response", "partial-fraction", "hidden-mode", "geo-mult", "jordan-chain", "similarity", "eJt", "eAt"]);
for (const k of Object.values(REG.kps)) {
  if (!k.title || !k.body) { err("kp " + k.id, "title and body required"); }
  if (!OLD_KP.has(k.id) && !/^(q1|q2|q3a|q3b|q4|q5|core)-/.test(k.id)) { err("kp " + k.id, "new ids start with their file name (q2-, q4-, core-, ...)"); }
  checkHtml("kp " + k.id + " title", k.title);
  checkHtml("kp " + k.id + " body", k.body);
  if (k.guide) {
    const [file, hash] = k.guide.split("#");
    const fp = path.join(PAGE_DIR, file);
    if (!fs.existsSync(fp)) { err("kp " + k.id, "guide file missing " + file); }
    else if (hash && !new RegExp("id=\"" + hash + "\"").test(fs.readFileSync(fp, "utf8"))) { err("kp " + k.id, "guide anchor missing " + k.guide); }
  }
}
const usedKp = new Set();
for (const p of Object.values(REG.problems)) {
  const w = p.id;
  if (!files.includes(p.id)) { err(w, "id does not match its file name"); }
  if (!slotIds.includes(p.slot)) { err(w, "unknown slot " + p.slot); }
  if (!LEVELS.includes(p.level)) { err(w, "bad level " + p.level); }
  if (!["I", "II"].includes(p.part)) { err(w, "part must be I or II"); }
  if (!p.source || !KINDS.includes(p.source.kind) || !p.source.label || !p.source.short) { err(w, "source.kind/label/short required"); }
  if (p.source && p.source.ref) {
    const rp = path.join(PAGE_DIR, p.source.ref.split("#")[0]);
    if (!fs.existsSync(rp)) { err(w, "source.ref missing " + p.source.ref); }
    else if (/\.md$/.test(rp) && p.statement) {
      // source gate: every number of the statement occurs in the transcription (as often),
      // and for finals and assignments the English words of the statement occur there too
      const src = fs.readFileSync(rp, "utf8");
      // a cropped source figure is checked for its file only, not against the transcription
      const figs = p.statement.match(/<figure class="src-fig">[\s\S]*?<\/figure>/g) || [];
      figs.forEach((f) => (f.match(/(?:src|href)="([^"]+)"/g) || []).forEach((a) => {
        const rel = a.replace(/^(?:src|href)="|"$/g, "");
        if (!fs.existsSync(path.join(PAGE_DIR, rel))) { err(w, "figure file missing " + rel); }
      }));
      const stmt = p.statement.replace(/<figure class="src-fig">[\s\S]*?<\/figure>/g, " ");
      const nums = (s) => (s.match(/\d+(?:\.\d+)?/g) || []);
      const bag = {};
      nums(src).forEach((n) => { bag[n] = (bag[n] || 0) + 1; });
      const need = {};
      nums(stmt.replace(/<span class="m">[^<]*<\/span>/g, "")).forEach((n) => { need[n] = (need[n] || 0) + 1; });
      const missing = Object.keys(need).filter((n) => (bag[n] || 0) < need[n]);
      if (missing.length) { err(w, "statement numbers not in the transcription (or more often): " + missing.join(",")); }
      if (["final", "assignment"].includes(p.source.kind)) {
        const text = stmt.replace(/<[^>]*>/g, " ").replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, " ");
        const lowSrc = src.toLowerCase();
        const words = [...new Set((text.match(/[A-Za-z]{5,}/g) || []).map((x) => x.toLowerCase()))];
        const absent = words.filter((x) => !lowSrc.includes(x) && !["marks"].includes(x));
        if (absent.length > 2) { err(w, "statement words not in the transcription: " + absent.join(",")); }
        else if (absent.length) { warn(w, "statement words not in the transcription: " + absent.join(",")); }
      }
    }
  }
  if (p.levelRef) {
    const [file, hash] = p.levelRef.split("#");
    const t = fs.existsSync(path.join(PAGE_DIR, file)) ? fs.readFileSync(path.join(PAGE_DIR, file), "utf8") : "";
    if (!t || (hash && !t.includes("id=\"" + hash + "\""))) { err(w, "levelRef missing " + p.levelRef); }
  }
  for (const f of ["title", "titleZh", "statement", "idea", "levelWhy", "time"]) { checkHtml(w + " " + f, p[f]); }
  if (!p.statement || !p.title || !p.idea) { err(w, "title, statement and idea required"); }
  (p.route || []).forEach((r, i) => checkHtml(w + " route " + i, r));
  (p.notes || []).forEach((r, i) => checkHtml(w + " notes " + i, r));
  (p.badges || []).forEach((b, i) => checkHtml(w + " badge " + i, b.text));
  (p.kps || []).forEach((k) => { usedKp.add(k); if (!REG.kps[k]) { err(w, "unknown kp " + k); } });
  const slot = REG.slots.find((s) => s.id === p.slot) || {};
  const methodIds = new Set((slot.method || []).map((m) => m.id));
  const sids = new Set();
  if (!Array.isArray(p.steps) || !p.steps.length) { err(w, "steps required"); continue; }
  p.steps.forEach((st, i) => {
    const ws = w + " " + st.id;
    if (!st.id || sids.has(st.id)) { err(ws, "missing or duplicate step id"); }
    sids.add(st.id);
    if (!st.title || !st.math || !st.why) { err(ws, "title, math and why required"); }
    for (const f of ["title", "short", "math", "why", "deep", "trap", "check", "prompt", "mustWhy", "out", "partNote"]) { checkHtml(ws + " " + f, st[f]); }
    if (st.method && !methodIds.has(st.method)) { err(ws, "unknown method " + st.method); }
    for (const d of st.deps || []) { if (!p.steps.some((x) => x.id === d)) { err(ws, "dep " + d + " missing"); } }
    for (const k of (st.kps || []).concat(st.pre || [])) { usedKp.add(k); if (!REG.kps[k]) { err(ws, "unknown kp " + k); } }
    if (st.anim) {
      if (!ANIMS.includes(st.anim.type)) { err(ws, "unknown anim " + st.anim.type); }
      checkHtml(ws + " anim title", st.anim.title);
      const fr = (st.anim.params || {}).frames || [];
      if (!fr.length) { err(ws, "anim without frames"); }
      fr.forEach((f, j) => { checkHtml(ws + " frame " + j + " note", f.note); checkHtml(ws + " frame " + j + " tex", f.tex); });
      for (const c of (Array.isArray((st.anim.params || {}).curves) ? st.anim.params.curves : [])) {
        checkHtml(ws + " curve", c.tex);
        if (typeof c.f !== "function") { err(ws, "curve without f"); } else {
          const lo = st.anim.params.t[0], hi = st.anim.params.t[1];
          for (let q = 0; q <= 10; q += 1) { const v = c.f(lo + (hi - lo) * q / 10); if (typeof v !== "number" || Number.isNaN(v)) { err(ws, "curve f gives " + v); break; } }
        }
      }
      if (st.anim.type === "phase3d") {
        const P = st.anim.params;
        const names = new Set([].concat(Object.keys(P.vecs || {}), Object.keys(P.planes || {}), Object.keys(P.maps || {}), Object.keys(P.trajs || {})));
        [P.vecs, P.planes, P.maps].forEach((parts) => Object.values(parts || {}).forEach((x) => checkHtml(ws + " 3D label", x.tex ? "$" + x.tex + "$" : null)));
        Object.values(P.maps || {}).forEach((m) => { if (!P.vecs[m.from] || !P.vecs[m.to]) { err(ws, "map refers to a missing vector"); } });
        Object.values(P.planes || {}).forEach((m) => { if (!P.vecs[m.span[0]] || !P.vecs[m.span[1]]) { err(ws, "plane refers to a missing vector"); } });
        fr.forEach((f, j) => (f.show || []).forEach((n) => { if (!names.has(n)) { err(ws, "frame " + j + " shows unknown part " + n); } }));
      }
      if (st.anim.type === "surface3d") {
        const P = st.anim.params;
        if (typeof P.f !== "function" || !Array.isArray(P.box) || P.box.length !== 4) { err(ws, "surface3d needs f(x, y) and box"); }
        else {
          const v = P.f((P.box[0] + P.box[1]) / 2 + 0.1, (P.box[2] + P.box[3]) / 2 + 0.1);
          if (typeof v !== "number" || Number.isNaN(v)) { err(ws, "surface3d f gives " + v); }
        }
        if (P.trajs && typeof P.field !== "function") { err(ws, "surface3d trajs need field(x, y)"); }
        Object.values(P.curves || {}).forEach((cv) => { if (typeof cv.p !== "function" || !Array.isArray(cv.s)) { err(ws, "surface3d curve needs p(s) and s"); } else { checkHtml(ws + " curve", cv.tex ? "$" + cv.tex + "$" : null); } });
        Object.values(P.points || {}).forEach((pt) => checkHtml(ws + " point", pt.tex ? "$" + pt.tex + "$" : null));
        const names = new Set(["surface"].concat(Object.keys(P.trajs || {}), Object.keys(P.curves || {}), Object.keys(P.points || {})));
        fr.forEach((f, j) => (f.show || []).forEach((n) => { if (!names.has(n)) { err(ws, "frame " + j + " shows unknown part " + n); } }));
        (P.axes || []).forEach((a) => checkHtml(ws + " axis", "$" + a + "$"));
      }
    }
  });
  if (!p.steps.some((st) => st.must) && p.level !== "out") { warn(w, "no must step"); }
  if (!p.steps.some((st) => st.result)) { warn(w, "no result step"); }
}
// UI keys referenced in engine files exist
const engine = ["trainer.js", "mindmap.js", "anim.js"].map((f) => fs.readFileSync(path.join(A, "trainer", f), "utf8")).join("\n");
const keys = new Set();
for (const m of engine.matchAll(/\b(?:UI|ui|opt\.ui|o\.ui)\("([A-Za-z0-9_]+)"\)/g)) { keys.add(m[1]); }
for (const k of keys) { if (UI[k] == null) { err("ui.js", "missing label " + k); } }
for (const l of LEVELS) { for (const pre of ["lvl_", "lvlDesc_"]) { if (UI[pre + l] == null) { err("ui.js", "missing " + pre + l); } } }
for (let i = 0; i < 4; i += 1) { if (UI["rate" + i] == null) { err("ui.js", "missing rate" + i); } }

const nP = Object.keys(REG.problems).length;
const nS = Object.values(REG.problems).reduce((a, p) => a + p.steps.length, 0);
console.log("problems " + nP + ", steps " + nS + ", kps " + Object.keys(REG.kps).length + " (" + usedKp.size + " used), formulas parsed " + mathCount);
for (const w of warns) { console.log("WARN  " + w); }
for (const e of errors) { console.log("ERROR " + e); }
console.log(errors.length ? "FAIL: " + errors.length + " problem(s)" : "PASS");
process.exitCode = errors.length ? 1 : 0;
