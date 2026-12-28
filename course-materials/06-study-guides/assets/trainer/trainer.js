/* EE7204 Exam Trainer: engine (state, routing, panes, table of contents, steps,
   analysis pane, ratings, flags, notes, XP, review queue, search, export).
   Course: EE7204 Linear Systems, Part I (Prof. Xie Lihua, School of EEE) and
   Part II (Prof. Su Rong, School of EEE).

   This file stays ASCII. Every user-visible label comes from data/ui.js
   (window.TRAINER_UI); slot definitions, knowledge points and problems come from
   data/slots.js, data/kp.js and data/problems/<id>.js, which call the registry below.
   Page: exam-trainer.html. Animations: anim.js (2D player and templates), anim3d.js
   (three.js templates, loaded on first use). Mind map: mindmap.js.

   Data format: see the README of 06-study-guides (section "Exam trainer"). */
(function () {
  "use strict";

  /* ---------- configuration ---------- */
  var CFG = {
    storeKey: "ee7204-trainer-v1",
    homeHref: "../index.html",
    noticeHref: "https://github.com/luhanghong/ntu-learn-ee7204/blob/main/NOTICE.md",
    /* table of contents groups, in this order; any other source kind goes to "other" */
    sourceKinds: ["final", "assignment", "lecture", "class", "other"],
    problemDir: "../assets/trainer/data/problems/",
    kpDir: "../assets/trainer/data/kp/",
    narrowQuery: "(max-width: 899px)",
    tocMin: 72, tocMaxFrac: 0.55, tocDefault: 190,
    mapMin: 110, mapMaxFrac: 0.6, mapDefault: 210,
    leftMin: 0.25, leftMax: 0.75, leftDefault: 0.54,
    mainMinFrac: 0.45, splitPx: 7, tocAutoHideBelow: 760,
    fitMin: 0.62,
    warmGapMs: 60, warmTimeoutMs: 1500, eagerSteps: 4, fitMargin: "300px 0px",
    xp: { firstRate: 5, master: 10, solved: 30 },
    xpPerLevel: 120,
    review: { days: [0, 1, 3, 7] },
    toastMs: 1800,
    searchLimit: 40
  };
  var LEVELS = ["core", "high", "med", "low", "out"];
  var SLOT_IDS = ["q1", "q2", "q3a", "q3b", "q4", "q5"];
  var MACROS = {
    "\\cA": "\\textcolor{##c8324b}{#1}",
    "\\cB": "\\textcolor{##c9711a}{#1}",
    "\\cC": "\\textcolor{##1f8a70}{#1}",
    "\\cD": "\\textcolor{##6b4fbb}{#1}",
    "\\cX": "\\textcolor{##1d5fd0}{#1}",
    "\\bm": "\\begin{bmatrix}#1\\end{bmatrix}",
    "\\rank": "\\operatorname{rank}",
    "\\diag": "\\operatorname{diag}",
    "\\adj": "\\operatorname{adj}",
    "\\lcm": "\\operatorname{lcm}",
    "\\Dhc": "D_{hc}"
  };

  /* ---------- registry (filled by the data files) ---------- */
  var REG = { problems: {}, kps: {}, slots: [], files: [], kpFiles: [], loadErrors: [] };
  window.TRAINER = {
    slots: function (def) { REG.slots = def.slots || []; REG.files = def.files || []; REG.kpFiles = def.kpFiles || []; },
    kp: function (list) { (Array.isArray(list) ? list : [list]).forEach(function (k) { REG.kps[k.id] = k; }); },
    add: function (p) { REG.problems[p.id] = p; },
    reg: REG,
    macros: MACROS
  };

  function UI(key) {
    var u = window.TRAINER_UI || {};
    return u[key] != null ? u[key] : key;
  }

  /* ---------- small DOM helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) { e.className = cls; }
    if (html != null) { e.innerHTML = html; }
    return e;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c];
    });
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  /* Scroll one pane so that node is visible (centered when asked). Unlike scrollIntoView,
     this never scrolls the page itself, so the top bar stays in place. */
  function scrollInto(box, node, center) {
    if (!box || !node) { return; }
    var c = box.getBoundingClientRect(), r = node.getBoundingClientRect();
    if (center) { box.scrollTop += (r.top - c.top) - Math.max(0, (c.height - r.height) / 2); }
    else if (r.top < c.top) { box.scrollTop += r.top - c.top - 6; }
    else if (r.bottom > c.bottom) { box.scrollTop += r.bottom - c.bottom + 6; }
    if (r.left < c.left) { box.scrollLeft += r.left - c.left - 6; }
    else if (r.right > c.right) { box.scrollLeft += r.right - c.right + 6; }
  }
  function today() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function plain(html) {
    return String(html || "").replace(/<[^>]*>/g, " ").replace(/\$+/g, " ").replace(/\\[a-zA-Z]+/g, " ").replace(/[{}^_]/g, " ").replace(/\s+/g, " ").trim();
  }

  /* ---------- math ---------- */
  function renderMath(node) {
    if (!node || typeof window.renderMathInElement !== "function") { return; }
    window.renderMathInElement(node, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false }
      ],
      macros: MACROS,
      throwOnError: false,
      ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code", "input"],
      ignoredClasses: ["katex", "katex-display"]
    });
    fitMath(node);
  }
  /* Rendered HTML of a data string, cached by the string itself: a problem is rendered once
     (on its first visit, or earlier by the idle warm-up below) and later visits only insert
     ready HTML, which keeps switching fast. */
  var TEX_CACHE = new Map();
  function T$(s) {
    if (s == null || s === "") { return ""; }
    var c = TEX_CACHE.get(s);
    if (c != null) { return c; }
    if (s.indexOf("$") < 0 || typeof window.renderMathInElement !== "function") { TEX_CACHE.set(s, s); return s; }
    var d = document.createElement("div");
    d.innerHTML = s;
    window.renderMathInElement(d, {
      delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
      macros: MACROS, throwOnError: false
    });
    c = d.innerHTML;
    TEX_CACHE.set(s, c);
    return c;
  }
  function warm(p) {
    [p.title, p.titleZh, p.statement, p.idea, p.levelWhy, p.time].forEach(T$);
    (p.route || []).concat(p.notes || [], (p.badges || []).map(function (b) { return b.text; })).forEach(T$);
    (p.kps || []).forEach(function (k) { if (REG.kps[k]) { T$(REG.kps[k].title); T$(REG.kps[k].body); } });
    p.steps.forEach(function (st) {
      [st.title, st.short, st.math, st.why, st.deep, st.trap, st.check, st.prompt, st.out, st.mustWhy, st.partNote].forEach(T$);
      (st.kps || []).concat(st.pre || []).forEach(function (k) { if (REG.kps[k]) { T$(REG.kps[k].title); T$(REG.kps[k].body); } });
    });
  }
  /* Warm the other problems one per idle slot, nearest first, after the current one shows. */
  var warmQueue = [], warmed = {};
  function scheduleWarm() {
    var i = ORDER.indexOf(cur.p);
    warmQueue = ORDER.slice(i + 1).concat(ORDER.slice(0, Math.max(0, i)).reverse()).filter(function (id) { return !warmed[id]; });
    var idle = window.requestIdleCallback || function (f) { return setTimeout(function () { f({ timeRemaining: function () { return 8; } }); }, CFG.warmGapMs); };
    function step(deadline) {
      while (warmQueue.length && deadline.timeRemaining() > 4) {
        var id = warmQueue.shift();
        if (!warmed[id]) { warm(REG.problems[id]); warmed[id] = true; }
      }
      if (warmQueue.length) { idle(step, { timeout: CFG.warmTimeoutMs }); }
    }
    idle(step, { timeout: CFG.warmTimeoutMs });
  }
  /* Shrink display formulas that are wider than their box (read all, then write all). */
  function fitMath(root) {
    var boxes = $all(".katex-display", root || document);
    var jobs = [];
    boxes.forEach(function (b) {
      var k = b.firstElementChild;
      if (!k) { return; }
      k.style.fontSize = "";
      jobs.push([b, k]);
    });
    var widths = jobs.map(function (j) { return [j[0].clientWidth, j[1].scrollWidth]; });
    jobs.forEach(function (j, i) {
      var w = widths[i];
      if (w[0] > 0 && w[1] > w[0] + 1) {
        j[1].style.fontSize = Math.max(CFG.fitMin, (w[0] - 2) / w[1]).toFixed(3) + "em";
      }
    });
  }

  /* Steps use content-visibility: auto (trainer.css), so the browser skips the layout of
     steps far off screen. Their formulas are fitted when a step comes near the view, which
     keeps a problem switch from laying out every formula of a long solution at once. */
  var stepObserver = null;
  function fitSteps(list) {
    var steps = $all(".step", list);
    if (!window.IntersectionObserver) { fitMath(list); return; }
    if (stepObserver) { stepObserver.disconnect(); }
    stepObserver = new IntersectionObserver(function (entries) {
      var hits = entries.filter(function (e) { return e.isIntersecting; }).map(function (e) { return e.target; });
      hits.forEach(function (s) { stepObserver.unobserve(s); });
      hits.forEach(function (s) { fitMath(s); });
    }, { root: left, rootMargin: CFG.fitMargin });
    steps.forEach(function (s) { stepObserver.observe(s); });
  }

  /* ---------- persistent state ---------- */
  function blankState() {
    return {
      v: 1, xp: 0, days: {}, ratings: {}, flags: {}, notes: {}, done: {}, seen: {},
      layout: { toc: CFG.tocDefault, map: CFG.mapDefault, left: CFG.leftDefault, showToc: window.innerHeight >= CFG.tocAutoHideBelow, showMap: true },
      mode: "learn", last: null
    };
  }
  var S = blankState();
  function loadState() {
    try {
      var raw = window.localStorage.getItem(CFG.storeKey);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && o.v === 1) {
          var b = blankState();
          Object.keys(b).forEach(function (k) { if (o[k] == null) { o[k] = b[k]; } });
          Object.keys(b.layout).forEach(function (k) { if (o.layout[k] == null) { o.layout[k] = b.layout[k]; } });
          S = o;
        }
      }
    } catch (e) { /* private mode or blocked storage: keep the blank state */ }
  }
  var saveTimer = 0;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { window.localStorage.setItem(CFG.storeKey, JSON.stringify(S)); } catch (e) { /* ignore */ }
    }, 120);
  }

  /* ---------- derived data ---------- */
  var ORDER = [];        // problem ids in TOC order
  var BY_SLOT = {};      // slot id -> [problem]
  var SLOT = {};         // slot id -> slot def
  var KP_USE = {};       // kp id -> [{p, s}]
  function prepare() {
    REG.slots.forEach(function (s) { SLOT[s.id] = s; BY_SLOT[s.id] = []; });
    Object.keys(REG.problems).forEach(function (id) {
      var p = REG.problems[id];
      if (!BY_SLOT[p.slot]) { REG.loadErrors.push("unknown slot " + p.slot + " in " + id); return; }
      BY_SLOT[p.slot].push(p);
      (p.steps || []).forEach(function (st, i) {
        st._i = i;
        if (!st.deps) { st.deps = i > 0 ? [p.steps[i - 1].id] : []; }
        (st.kps || []).concat(st.pre || []).forEach(function (k) {
          (KP_USE[k] = KP_USE[k] || []).push({ p: p.id, s: st.id });
        });
      });
      (p.kps || []).forEach(function (k) { (KP_USE[k] = KP_USE[k] || []).push({ p: p.id, s: null }); });
    });
    REG.slots.forEach(function (s) {
      BY_SLOT[s.id].sort(function (a, b) { return (a.order || 0) - (b.order || 0) || (a.id < b.id ? -1 : 1); });
      BY_SLOT[s.id].forEach(function (p) { ORDER.push(p.id); });
    });
  }
  function key(pid, sid) { return pid + "/" + sid; }
  function rating(pid, sid) { var r = S.ratings[key(pid, sid)]; return r ? r.r : -1; }
  function mastery(p) {
    var n = (p.steps || []).length;
    if (!n) { return 0; }
    var sum = 0;
    p.steps.forEach(function (st) { var r = rating(p.id, st.id); if (r > 0) { sum += r; } });
    return sum / (3 * n);
  }
  function ratedCount(p) {
    return (p.steps || []).filter(function (st) { return rating(p.id, st.id) >= 0; }).length;
  }
  function slotMastery(sid) {
    var list = BY_SLOT[sid] || [];
    if (!list.length) { return 0; }
    return list.reduce(function (a, p) { return a + mastery(p); }, 0) / list.length;
  }
  function totalMastery() {
    if (!ORDER.length) { return 0; }
    return ORDER.reduce(function (a, id) { return a + mastery(REG.problems[id]); }, 0) / ORDER.length;
  }
  function flagsOf(pid, sid) { return S.flags[key(pid, sid || "_")] || {}; }
  function anyFlag(pid) {
    return Object.keys(S.flags).some(function (k) {
      if (k.indexOf(pid + "/") !== 0) { return false; }
      var f = S.flags[k];
      return f.review || f.doubt || f.star;
    });
  }
  function streak() {
    var n = 0;
    var d = new Date();
    for (;;) {
      var k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      if (S.days[k]) { n += 1; d.setDate(d.getDate() - 1); } else { break; }
      if (n > 400) { break; }
    }
    return n;
  }
  function reviewItems() {
    var now = Date.now();
    var out = [];
    ORDER.forEach(function (pid) {
      var p = REG.problems[pid];
      (p.steps || []).forEach(function (st) {
        var k = key(pid, st.id);
        var r = S.ratings[k];
        var f = S.flags[k] || {};
        var due = false;
        if (r) {
          var days = CFG.review.days[clamp(r.r, 0, 3)];
          due = r.r <= 1 || now - r.t >= days * 86400000;
          if (r.r === 3 && now - r.t < CFG.review.days[3] * 86400000) { due = false; }
        }
        if (f.review || f.doubt || (r && due && r.r <= 2)) {
          out.push({ p: p, st: st, r: r ? r.r : -1, f: f });
        }
      });
    });
    out.sort(function (a, b) { return a.r - b.r; });
    return out;
  }

  /* ---------- XP ---------- */
  function gainXP(n, why) {
    if (!n) { return; }
    S.xp += n;
    var d = today();
    S.days[d] = (S.days[d] || 0) + n;
    toast("+" + n + " XP" + (why ? "  " + why : ""));
    renderHud();
  }
  function levelInfo() {
    var lvl = Math.floor(S.xp / CFG.xpPerLevel) + 1;
    return { lvl: lvl, frac: (S.xp % CFG.xpPerLevel) / CFG.xpPerLevel };
  }

  /* ---------- toast ---------- */
  var toastBox;
  function toast(text) {
    if (!toastBox) { return; }
    var t = el("div", "toast", esc(text));
    toastBox.appendChild(t);
    setTimeout(function () { t.classList.add("out"); }, CFG.toastMs);
    setTimeout(function () { t.remove(); }, CFG.toastMs + 400);
  }

  /* ---------- routing ---------- */
  var cur = { p: null, s: null };
  function parseHash() {
    var h = location.hash.replace(/^#/, "");
    var o = {};
    h.split("&").forEach(function (kv) {
      var i = kv.indexOf("=");
      if (i > 0) {
        try { o[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); } catch (e) { /* ignore */ }
      }
    });
    return o;
  }
  function setHash(pid, sid, replace) {
    var h = "#p=" + encodeURIComponent(pid) + (sid ? "&s=" + encodeURIComponent(sid) : "");
    if (location.hash === h) { return; }
    if (replace) { history.replaceState(null, "", h); } else { history.pushState(null, "", h); }
  }
  function go(pid, sid, opts) {
    opts = opts || {};
    if (!REG.problems[pid]) { return; }
    var changed = cur.p !== pid;
    cur.p = pid;
    if (changed) {
      cur.s = null;
      revealed = {};
      openTarget = sid || null;
      renderProblem();
      openTarget = null;
      renderTocActive();
      S.seen[pid] = Date.now();
    }
    selectStep(sid || null, { scroll: opts.scroll !== false, fromRoute: true });
    S.last = { p: cur.p, s: cur.s };
    save();
    setHash(cur.p, cur.s, !changed || opts.replace);
    if (narrow() && opts.view) { setView(opts.view); }
  }
  function onHash() {
    var h = parseHash();
    if (h.p && REG.problems[h.p]) {
      if (h.p !== cur.p || (h.s || null) !== cur.s) { go(h.p, h.s, { replace: true }); }
    }
  }

  /* ---------- layout and panes ---------- */
  var app, hud, toc, main, left, right, map, sp1, sp2, spv;
  function narrow() { return window.matchMedia(CFG.narrowQuery).matches; }
  function applyLayout() {
    var L = S.layout;
    var vh = window.innerHeight;
    L.toc = clamp(L.toc, CFG.tocMin, vh * CFG.tocMaxFrac);
    L.map = clamp(L.map, CFG.mapMin, vh * CFG.mapMaxFrac);
    L.left = clamp(L.left, CFG.leftMin, CFG.leftMax);
    /* On short windows the contents and map shrink (not below their minimum) so that the
       problem row keeps at least CFG.mainMinFrac of the height; the saved sizes are kept. */
    var t = L.showToc ? L.toc : 0, m = L.showMap ? L.map : 0;
    var room = vh - (hud ? hud.offsetHeight : 0) - 2 * CFG.splitPx - CFG.mainMinFrac * vh;
    if (t + m > room && t + m > 0) {
      var k = Math.max(0, room) / (t + m);
      if (t) { t = Math.max(CFG.tocMin, t * k); }
      if (m) { m = Math.max(CFG.mapMin, m * k); }
    }
    app.style.setProperty("--toc-h", (L.showToc ? t : L.toc) + "px");
    app.style.setProperty("--map-h", (L.showMap ? m : L.map) + "px");
    app.style.setProperty("--left-w", (L.left * 100).toFixed(2) + "%");
    app.classList.toggle("no-toc", !L.showToc);
    app.classList.toggle("no-map", !L.showMap);
    $all("[data-act=toc]").forEach(function (b) { b.setAttribute("aria-pressed", String(L.showToc)); });
    $all("[data-act=map]").forEach(function (b) { b.setAttribute("aria-pressed", String(L.showMap)); });
  }
  function dragSplit(handle, onMove) {
    handle.addEventListener("pointerdown", function (ev) {
      ev.preventDefault();
      handle.setPointerCapture(ev.pointerId);
      app.classList.add("dragging");
      function mv(e) { onMove(e); applyLayout(); }
      function up() {
        handle.removeEventListener("pointermove", mv);
        handle.removeEventListener("pointerup", up);
        handle.removeEventListener("pointercancel", up);
        app.classList.remove("dragging");
        save();
        refitSoon();
        if (window.TRAINER_MAP) { window.TRAINER_MAP.resize(); }
      }
      handle.addEventListener("pointermove", mv);
      handle.addEventListener("pointerup", up);
      handle.addEventListener("pointercancel", up);
    });
  }
  function initSplitters() {
    dragSplit(sp1, function (e) {
      var top = toc.getBoundingClientRect().top;
      S.layout.toc = e.clientY - top;
    });
    dragSplit(sp2, function (e) {
      S.layout.map = window.innerHeight - e.clientY;
    });
    dragSplit(spv, function (e) {
      var r = main.getBoundingClientRect();
      S.layout.left = (e.clientX - r.left) / r.width;
    });
    sp1.addEventListener("dblclick", function () { S.layout.toc = CFG.tocDefault; applyLayout(); save(); });
    sp2.addEventListener("dblclick", function () { S.layout.map = CFG.mapDefault; applyLayout(); save(); });
    spv.addEventListener("dblclick", function () { S.layout.left = CFG.leftDefault; applyLayout(); save(); refitSoon(); });
  }
  var refitT = 0;
  function refitSoon() {
    clearTimeout(refitT);
    refitT = setTimeout(function () {
      fitMath($(".p-head", left));
      fitMath($(".qbox", left));
      var list = $(".steps", left);
      if (list) { fitSteps(list); }
      fitMath(right);
    }, 60);
  }
  function setView(v) {
    app.setAttribute("data-view", v);
    $all(".tabs-narrow button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-view") === v)); });
    if (v === "map" && window.TRAINER_MAP) { window.TRAINER_MAP.resize(); }
    refitSoon();
  }

  /* ---------- HUD (top bar) ---------- */
  function hudButton(act, label, title) {
    var b = el("button", "hb", label);
    b.type = "button";
    b.setAttribute("data-act", act);
    if (title) { b.title = title; b.setAttribute("aria-label", title); }
    return b;
  }
  function buildHud() {
    hud.innerHTML = "";
    var brand = el("a", "brand", "<i class=\"home\">" + esc(UI("homeIcon")) + "</i> <b>EE7204</b> <span>" + esc(UI("appName")) + "</span>");
    brand.href = CFG.homeHref;
    brand.title = UI("homeTitle");
    hud.appendChild(brand);
    var slots = el("nav", "slot-tabs");
    slots.setAttribute("aria-label", UI("slotsAria"));
    REG.slots.forEach(function (s) {
      var b = el("button", "st", "<span class=\"sl\">" + esc(s.label) + "</span><i class=\"bar\"><b></b></i>");
      b.type = "button";
      b.setAttribute("data-slot", s.id);
      b.title = plain(s.zh || s.title);
      /* a tab picks the slot listed in the table of contents; the open problem stays */
      b.addEventListener("click", function () {
        showTocSlot(s.id);
        if (narrow()) { setView("toc"); }
        else if (!S.layout.showToc) { S.layout.showToc = true; applyLayout(); save(); }
      });
      slots.appendChild(b);
    });
    hud.appendChild(slots);
    var stats = el("div", "stats");
    stats.innerHTML =
      "<span class=\"lvl\" title=\"" + esc(UI("levelTitle")) + "\"><b class=\"lv\"></b><i class=\"xpbar\"><b></b></i><span class=\"xp\"></span></span>" +
      "<span class=\"streak\" title=\"" + esc(UI("streakTitle")) + "\"></span>" +
      "<span class=\"overall\" title=\"" + esc(UI("overallTitle")) + "\"></span>";
    hud.appendChild(stats);
    var tools = el("div", "tools");
    tools.appendChild(hudButton("mode", "", UI("modeTitle")));
    tools.appendChild(hudButton("review", UI("reviewBtn"), UI("reviewTitle")));
    tools.appendChild(hudButton("search", UI("searchBtn"), UI("searchTitle")));
    tools.appendChild(hudButton("toc", UI("tocBtn"), UI("tocTitle")));
    tools.appendChild(hudButton("map", UI("mapBtn"), UI("mapTitle")));
    tools.appendChild(hudButton("menu", UI("menuBtn"), UI("menuTitle")));
    hud.appendChild(tools);
    hud.addEventListener("click", function (e) {
      var b = e.target.closest("[data-act]");
      if (!b) { return; }
      act(b.getAttribute("data-act"));
    });
  }
  function act(a) {
    if (a === "toc") { S.layout.showToc = !S.layout.showToc; applyLayout(); save(); if (narrow()) { setView("toc"); } }
    else if (a === "map") { S.layout.showMap = !S.layout.showMap; applyLayout(); save(); if (window.TRAINER_MAP) { window.TRAINER_MAP.resize(); } if (narrow()) { setView("map"); } }
    else if (a === "mode") { S.mode = S.mode === "try" ? "learn" : "try"; revealed = {}; save(); renderHud(); renderSteps(); }
    else if (a === "review") { openReview(); }
    else if (a === "search") { openSearch(); }
    else if (a === "menu") { openMenu(); }
  }
  function renderHud() {
    if (!hud) { return; }
    var li = levelInfo();
    var lv = $(".lv", hud); if (lv) { lv.textContent = UI("levelShort") + li.lvl; }
    var xb = $(".xpbar b", hud); if (xb) { xb.style.width = (li.frac * 100).toFixed(1) + "%"; }
    var xp = $(".xp", hud); if (xp) { xp.textContent = S.xp + " XP"; }
    var sk = $(".streak", hud); if (sk) { sk.textContent = UI("streakIcon") + " " + streak(); }
    var ov = $(".overall", hud); if (ov) { ov.textContent = UI("overallShort") + " " + Math.round(totalMastery() * 100) + "%"; }
    $all(".slot-tabs .st", hud).forEach(function (b) {
      var sid = b.getAttribute("data-slot");
      $(".bar b", b).style.width = (slotMastery(sid) * 100).toFixed(1) + "%";
      b.classList.toggle("on", sid === tocSlot);
      b.setAttribute("aria-pressed", String(sid === tocSlot));
      b.classList.toggle("cur", !!(cur.p && REG.problems[cur.p].slot === sid));
    });
    var m = $("[data-act=mode]", hud);
    if (m) {
      m.textContent = S.mode === "try" ? UI("modeTry") : UI("modeLearn");
      m.setAttribute("aria-pressed", String(S.mode === "try"));
    }
    var rv = $("[data-act=review]", hud);
    if (rv) { var n = reviewItems().length; rv.innerHTML = esc(UI("reviewBtn")) + (n ? " <b class=\"cnt\">" + n + "</b>" : ""); }
  }

  /* ---------- table of contents (top pane) ---------- */
  function lvlDot(level) {
    return level ? "<i class=\"ld\" data-lvl=\"" + esc(level) + "\" title=\"" + esc(UI("lvl_" + level)) + "\"></i>" : "";
  }
  /* The top bar tabs choose the slot; the table of contents lists only that slot's problems,
     grouped by source kind. It follows the open problem whenever that moves to another slot. */
  var tocSlot = null;
  function kindOf(p) {
    var k = p.source && p.source.kind;
    return CFG.sourceKinds.indexOf(k) >= 0 ? k : "other";
  }
  function buildToc() {
    toc.innerHTML = "";
    REG.slots.forEach(function (s) {
      var list = BY_SLOT[s.id] || [];
      var sec = el("section", "toc-slot");
      sec.setAttribute("data-slot", s.id);
      sec.hidden = true;
      sec.appendChild(el("header", "tc-head",
        "<b>" + esc(s.label) + "</b> <span class=\"tc-t\">" + (s.zh || s.title) + "</span>" +
        "<span class=\"tc-m\">" + esc(s.marks ? s.marks + UI("marksUnit") : "") + "</span>" +
        "<span class=\"tc-sum\"></span>"));
      if (!list.length) { sec.appendChild(el("p", "tc-empty", esc(UI("slotEmpty")))); }
      CFG.sourceKinds.forEach(function (k) {
        var items = list.filter(function (p) { return kindOf(p) === k; });
        if (!items.length) { return; }
        var group = el("div", "tc-group");
        group.setAttribute("data-kind", k);
        group.appendChild(el("div", "tc-kind", esc(UI("src_" + k))));
        var ul = el("ul", "tc-list");
        items.forEach(function (p) {
          var li = el("li", "tc-item");
          li.setAttribute("data-p", p.id);
          li.tabIndex = 0;
          li.title = plain(p.source && p.source.label || "");
          li.innerHTML =
            lvlDot(p.level) +
            "<span class=\"tc-src\">" + esc(p.source && p.source.short || "") + "</span>" +
            "<span class=\"tc-name\">" + (p.titleZh || p.title) + "</span>" +
            "<span class=\"tc-fl\"></span>" +
            "<i class=\"tc-bar\"><b></b></i>";
          li.addEventListener("click", function () { go(p.id, null, { view: "prob" }); });
          li.addEventListener("keydown", function (e) { if (e.key === "Enter") { go(p.id, null, { view: "prob" }); } });
          ul.appendChild(li);
        });
        group.appendChild(ul);
        sec.appendChild(group);
      });
      toc.appendChild(sec);
    });
    renderMath(toc);
    renderTocState();
  }
  function showTocSlot(sid) {
    if (!SLOT[sid]) { return; }
    tocSlot = sid;
    $all(".toc-slot", toc).forEach(function (sec) { sec.hidden = sec.getAttribute("data-slot") !== sid; });
    toc.scrollTop = 0;
    var on = $(".toc-slot[data-slot=" + sid + "] .tc-item.on", toc);
    if (on) { scrollInto(toc, on, false); }
    renderHud();
  }
  function renderTocState() {
    $all(".tc-item", toc).forEach(function (li) {
      var p = REG.problems[li.getAttribute("data-p")];
      $(".tc-bar b", li).style.width = (mastery(p) * 100).toFixed(1) + "%";
      li.classList.toggle("solved", !!S.done[p.id]);
      $(".tc-fl", li).textContent = anyFlag(p.id) ? UI("flagIcon") : "";
    });
    $all(".toc-slot", toc).forEach(function (sec) {
      var sid = sec.getAttribute("data-slot"), list = BY_SLOT[sid] || [];
      var done = list.filter(function (p) { return S.done[p.id]; }).length;
      $(".tc-sum", sec).textContent = list.length ? UI("slotSum")
        .split("{done}").join(String(done))
        .split("{total}").join(String(list.length))
        .split("{pct}").join(String(Math.round(slotMastery(sid) * 100))) : "";
    });
  }
  function renderTocActive() {
    $all(".tc-item", toc).forEach(function (li) { li.classList.toggle("on", li.getAttribute("data-p") === cur.p); });
    var p = cur.p && REG.problems[cur.p];
    if (p && p.slot !== tocSlot) { showTocSlot(p.slot); return; }
    var on = $(".toc-slot:not([hidden]) .tc-item.on", toc);
    if (on) { scrollInto(toc, on, false); }
    renderHud();
  }

  /* ---------- problem (left pane) ---------- */
  var revealed = {};
  var renderToken = 0;
  var openTarget = null;
  function badge(cls, html, title) {
    return "<span class=\"bd " + cls + "\"" + (title ? " title=\"" + esc(title) + "\"" : "") + ">" + html + "</span>";
  }
  function renderProblem() {
    var p = REG.problems[cur.p];
    var s = SLOT[p.slot] || {};
    left.innerHTML = "";
    left.scrollTop = 0;
    var head = el("header", "p-head");
    var src = p.source || {};
    var bd = [];
    bd.push(badge("lvl", UI("lvl_" + p.level), p.levelWhy ? plain(p.levelWhy) : ""));
    bd.push(badge("src k-" + esc(src.kind || ""), esc(src.label || "")));
    if (p.part) { bd.push(badge("part", esc(UI("part_" + p.part)))); }
    if (src.marks) { bd.push(badge("marks", esc(src.marks) + " " + esc(UI("marksUnit")))); }
    (p.badges || []).forEach(function (b) { bd.push(badge("extra k-" + esc(b.kind || ""), T$(b.text))); });
    head.innerHTML =
      "<div class=\"crumb\">" + esc(s.label || "") + " <span>" + T$(s.zh || s.title || "") + "</span></div>" +
      "<h1>" + T$(p.title) + "</h1>" +
      "<div class=\"badges\">" + bd.join("") + "</div>";
    head.querySelector(".lvl").setAttribute("data-lvl", p.level);
    left.appendChild(head);

    /* the statement box works like a step: clicking it shows the problem overview on the right */
    var q = el("section", "qbox");
    q.tabIndex = 0;
    q.title = UI("statementTitle");
    q.innerHTML = "<div class=\"qb-h\"><span>" + esc(UI("statement")) + " <span class=\"qb-hint\">" + esc(UI("statementHint")) + "</span></span>" + (src.ref ? " <a class=\"srcl\" href=\"" + esc(src.ref) + "\" target=\"_blank\" rel=\"noopener\">" + esc(UI("openSource")) + "</a>" : "") + "</div>" + T$(p.statement);
    left.appendChild(q);

    var solHead = el("div", "sol-head");
    solHead.innerHTML =
      "<h2>" + esc(UI("solution")) + "</h2>" +
      "<span class=\"sol-prog\"></span>" +
      "<span class=\"sol-tools\">" +
      "<button type=\"button\" class=\"lb\" data-sa=\"reveal-all\">" + esc(UI("revealAll")) + "</button>" +
      "</span>";
    left.appendChild(solHead);
    solHead.addEventListener("click", function (e) {
      var b = e.target.closest("[data-sa]");
      if (!b) { return; }
      var a = b.getAttribute("data-sa");
      if (a === "reveal-all") { p.steps.forEach(function (st) { revealed[st.id] = true; }); renderSteps(); }
    });

    var list = el("ol", "steps");
    left.appendChild(list);
    renderSteps();

    var nav = el("nav", "p-nav");
    var i = ORDER.indexOf(p.id);
    var prev = ORDER[i - 1], next = ORDER[i + 1];
    nav.innerHTML =
      (prev ? "<button type=\"button\" class=\"pn\" data-go=\"" + esc(prev) + "\">" + esc(UI("prevProblem")) + "<small>" + T$(REG.problems[prev].titleZh || REG.problems[prev].title) + "</small></button>" : "<span></span>") +
      (next ? "<button type=\"button\" class=\"pn nx\" data-go=\"" + esc(next) + "\">" + esc(UI("nextProblem")) + "<small>" + T$(REG.problems[next].titleZh || REG.problems[next].title) + "</small></button>" : "<span></span>");
    nav.addEventListener("click", function (e) {
      var b = e.target.closest("[data-go]");
      if (b) { go(b.getAttribute("data-go"), null, {}); }
    });
    left.appendChild(nav);
    fitMath(head);
    fitMath(q);
    warmed[p.id] = true;
    scheduleWarm();
    if (window.TRAINER_MAP) { window.TRAINER_MAP.show(p, SLOT[p.slot], { rating: rating, kps: REG.kps, problems: REG.problems }); }
  }
  function ratingBar(pid, sid) {
    var r = rating(pid, sid);
    var h = "<span class=\"rate\" role=\"group\" aria-label=\"" + esc(UI("rateAria")) + "\">";
    for (var i = 0; i < 4; i += 1) {
      h += "<button type=\"button\" class=\"rb r" + i + (r === i ? " on" : "") + "\" data-rate=\"" + i + "\" title=\"" + esc(UI("rate" + i + "Title")) + "\">" + esc(UI("rate" + i)) + "</button>";
    }
    return h + "</span>";
  }
  function flagBar(pid, sid) {
    var f = flagsOf(pid, sid);
    return "<span class=\"flags\">" +
      ["review", "doubt", "star"].map(function (k) {
        return "<button type=\"button\" class=\"fb" + (f[k] ? " on" : "") + "\" data-flag=\"" + k + "\" title=\"" + esc(UI("flag_" + k)) + "\">" + esc(UI("flagIcon_" + k)) + "</button>";
      }).join("") + "</span>";
  }
  function renderSteps() {
    var p = REG.problems[cur.p];
    var list = $(".steps", left);
    if (!list) { return; }
    var keepScroll = left.scrollTop;
    list.innerHTML = "";
    var lastPart = null;
    /* First visit: the formulas of the first steps (and of the step being opened) render now,
       the rest one frame later, so the problem appears at once. */
    var target = p.steps.findIndex(function (x) { return x.id === (openTarget || cur.s); });
    var eagerUntil = Math.max(CFG.eagerSteps, target + 2);
    var pending = [];
    var token = renderToken = renderToken + 1;
    p.steps.forEach(function (st, i) {
      if (st.part && st.part !== lastPart) {
        var ph = el("li", "part-h", esc(st.part) + (st.partNote ? " <span>" + T$(st.partNote) + "</span>" : ""));
        list.appendChild(ph);
        lastPart = st.part;
      }
      var li = el("li", "step" + (st.must ? " must" : "") + (st.result ? " result" : "") + (st.out ? " out" : ""));
      li.setAttribute("data-s", st.id);
      var hidden = S.mode === "try" && !revealed[st.id];
      var r = rating(p.id, st.id);
      li.setAttribute("data-r", String(r));
      li.innerHTML =
        "<div class=\"sh\">" +
        "<span class=\"num\">" + (i + 1) + "</span>" +
        "<span class=\"stitle\">" + T$(st.title) + "</span>" +
        (st.must ? "<span class=\"mustb\" title=\"" + esc(UI("mustTitle")) + "\">" + esc(UI("mustTag")) + "</span>" : "") +
        (st.anim ? "<span class=\"animb\" title=\"" + esc(UI("animTitle")) + "\">" + esc(UI("animIcon")) + "</span>" : "") +
        "</div>" +
        (hidden
          ? "<div class=\"cover\" tabindex=\"0\"><span>" + esc(UI("coverText")) + "</span>" + (st.prompt ? "<em>" + T$(st.prompt) + "</em>" : "") + "</div>"
          : (i < eagerUntil || TEX_CACHE.has(st.math)
            ? "<div class=\"sb\">" + T$(st.math) + "</div>"
            : (pending.push(st), "<div class=\"sb\" data-pending=\"" + esc(st.id) + "\"></div>"))) +
        "<div class=\"sf\">" +
        "<button type=\"button\" class=\"lost\" data-lost=\"1\">" + esc(UI("lostBtn")) + "</button>" +
        ratingBar(p.id, st.id) + flagBar(p.id, st.id) +
        (S.notes[key(p.id, st.id)] ? "<span class=\"hasnote\" title=\"" + esc(UI("hasNote")) + "\">" + esc(UI("noteIcon")) + "</span>" : "") +
        "</div>";
      list.appendChild(li);
    });
    fitSteps(list);
    left.scrollTop = keepScroll;
    markActive();
    renderProgress();
    if (pending.length) {
      requestAnimationFrame(function () {
        setTimeout(function () {
          if (token !== renderToken || !list.isConnected) { return; }
          pending.forEach(function (st) {
            var box = list.querySelector("[data-pending=\"" + st.id + "\"]");
            if (box) { box.innerHTML = T$(st.math); box.removeAttribute("data-pending"); }
          });
          fitSteps(list);
        }, 0);
      });
    }
  }
  function renderProgress() {
    var p = REG.problems[cur.p];
    var sp = $(".sol-prog", left);
    if (sp) { sp.textContent = UI("rated") + " " + ratedCount(p) + "/" + p.steps.length + "  " + UI("masteryShort") + " " + Math.round(mastery(p) * 100) + "%"; }
  }
  function markActive() {
    $all(".step", left).forEach(function (li) { li.classList.toggle("on", li.getAttribute("data-s") === cur.s); });
    var q = $(".qbox", left);
    if (q) { q.classList.toggle("on", !cur.s); }
  }
  function onLeftClick(e) {
    var qb = e.target.closest(".qbox");
    if (qb) {
      /* a link inside opens the transcription; a drag that selected text is not a click */
      var sel = window.getSelection && window.getSelection();
      if (!e.target.closest("a") && !(sel && !sel.isCollapsed && qb.contains(sel.anchorNode))) { selectStep(null, {}); }
      return;
    }
    var li = e.target.closest(".step");
    if (!li) { return; }
    var sid = li.getAttribute("data-s");
    var p = REG.problems[cur.p];
    var st = p.steps.filter(function (x) { return x.id === sid; })[0];
    var rb = e.target.closest("[data-rate]");
    if (rb) { rate(p, st, +rb.getAttribute("data-rate")); return; }
    var fb = e.target.closest("[data-flag]");
    if (fb) { toggleFlag(p.id, sid, fb.getAttribute("data-flag")); return; }
    if (e.target.closest(".cover")) { revealed[sid] = true; renderSteps(); selectStep(sid, { scroll: false }); return; }
    if (e.target.closest("[data-lost]")) { selectStep(sid, { scroll: false, deep: true }); if (narrow()) { setView("info"); } return; }
    if (e.target.closest("a")) { return; }
    selectStep(sid, { scroll: false });
  }
  function rate(p, st, r) {
    var k = key(p.id, st.id);
    var old = S.ratings[k];
    var gain = 0;
    if (!old) { gain += CFG.xp.firstRate; }
    if (r === 3 && (!old || !old.m)) { gain += CFG.xp.master; }
    S.ratings[k] = { r: r, t: Date.now(), n: (old ? old.n : 0) + 1, m: (old && old.m) || r === 3 };
    if (!S.done[p.id] && p.steps.every(function (x) { return rating(p.id, x.id) >= 2; })) {
      S.done[p.id] = Date.now();
      gain += CFG.xp.solved;
      celebrate();
    }
    save();
    gainXP(gain, gain ? "" : null);
    var li = $(".step[data-s=\"" + st.id + "\"]", left);
    if (li) {
      li.setAttribute("data-r", String(r));
      $all(".rb", li).forEach(function (b) { b.classList.toggle("on", +b.getAttribute("data-rate") === r); });
    }
    /* Update the analysis pane in place: rebuilding it would reset its scroll position,
       restart the animation and close the opened explanation layers. */
    if (cur.s === st.id) {
      $all(".i-rate .rb", right).forEach(function (b) { b.classList.toggle("on", +b.getAttribute("data-rate") === r); });
    }
    renderProgress();
    renderTocState();
    renderHud();
    if (window.TRAINER_MAP) { window.TRAINER_MAP.update(); }
  }
  function toggleFlag(pid, sid, f) {
    var k = key(pid, sid || "_");
    var o = S.flags[k] = S.flags[k] || {};
    o[f] = !o[f];
    if (!o.review && !o.doubt && !o.star) { delete S.flags[k]; }
    save();
    $all(".step[data-s=\"" + sid + "\"] [data-flag=\"" + f + "\"], .info [data-iflag=\"" + f + "\"]").forEach(function (b) { b.classList.toggle("on", !!o[f]); });
    renderTocState();
    renderHud();
  }
  function celebrate() {
    var c = el("div", "confetti");
    for (var i = 0; i < 24; i += 1) {
      var b = el("i");
      b.style.left = (Math.random() * 100).toFixed(1) + "%";
      b.style.animationDelay = (Math.random() * 0.4).toFixed(2) + "s";
      b.style.setProperty("--h", String(Math.floor(Math.random() * 360)));
      c.appendChild(b);
    }
    document.body.appendChild(c);
    toast(UI("solvedToast"));
    setTimeout(function () { c.remove(); }, 2200);
  }

  /* ---------- step selection and the analysis pane (right) ---------- */
  var deepOpen = {};
  function selectStep(sid, opts) {
    opts = opts || {};
    cur.s = sid;
    if (opts.deep && sid) { deepOpen[key(cur.p, sid)] = true; }
    markActive();
    renderInfo();
    if (window.TRAINER_MAP) { window.TRAINER_MAP.focus(sid); }
    if (sid && opts.scroll) {
      var li = $(".step[data-s=\"" + sid + "\"]", left);
      if (li) { scrollInto(left, li, true); }
    }
    if (!opts.fromRoute) {
      S.last = { p: cur.p, s: cur.s };
      save();
      setHash(cur.p, cur.s, true);
    }
  }
  function kpCard(id, opts) {
    var k = REG.kps[id];
    if (!k) { return "<div class=\"kp missing\">" + esc(id) + "</div>"; }
    opts = opts || {};
    var uses = (KP_USE[id] || []).filter(function (u, i, a) {
      return u.p !== cur.p && a.findIndex(function (v) { return v.p === u.p; }) === i;
    });
    var useHtml = uses.length
      ? "<div class=\"kp-use\">" + esc(UI("alsoIn")) + " " + uses.slice(0, 8).map(function (u) {
        var q = REG.problems[u.p];
        return "<a href=\"#p=" + encodeURIComponent(u.p) + (u.s ? "&s=" + encodeURIComponent(u.s) : "") + "\">" + esc(q.source && q.source.short || u.p) + "</a>";
      }).join(" ") + "</div>"
      : "";
    /* every card keeps the tag slot (hidden when not must-remember), so the titles of a list
       start in one column and a wrapped title hangs under its own first line */
    var headHtml = "<span class=\"kp-tag" + (k.must ? "" : " off") + "\"" + (k.must ? "" : " aria-hidden=\"true\"") + ">" + esc(UI("mustRemember")) + "</span>" +
      "<span class=\"kp-t\"><b>" + T$(k.title) + "</b>" + (k.en ? " <span class=\"kp-en\">" + T$(k.en) + "</span>" : "") + "</span>";
    var bodyHtml = "<div class=\"kp-b\">" + T$(k.body) + "</div>" +
      (k.guide ? "<div class=\"kp-g\"><a href=\"" + esc(k.guide) + "\" target=\"_blank\" rel=\"noopener\">" + esc(UI("openGuide")) + "</a></div>" : "") +
      (opts.noUse ? "" : useHtml);
    /* compact: the title only, the card opens on click (problem overview lists every point) */
    if (opts.compact) {
      return "<details class=\"kp compact" + (k.must ? " must" : "") + "\" data-kp=\"" + esc(id) + "\"><summary class=\"kp-h\">" + headHtml + "</summary>" + bodyHtml + "</details>";
    }
    return "<div class=\"kp" + (k.must ? " must" : "") + "\" data-kp=\"" + esc(id) + "\"><div class=\"kp-h\">" + headHtml + "</div>" + bodyHtml + "</div>";
  }
  var animHandle = null;
  function stopAnim() { if (animHandle) { animHandle.destroy(); animHandle = null; } }
  function renderInfo() {
    stopAnim();
    var p = REG.problems[cur.p];
    right.innerHTML = "";
    right.scrollTop = 0;
    var box = el("div", "info");
    var st = cur.s ? p.steps.filter(function (x) { return x.id === cur.s; })[0] : null;
    if (!st) {
      var s = SLOT[p.slot] || {};
      box.innerHTML =
        "<div class=\"i-h\"><span class=\"i-k\">" + esc(UI("overview")) + "</span><h2>" + T$(p.titleZh || p.title) + "</h2></div>" +
        (p.idea ? "<section class=\"i-sec idea\"><h3>" + esc(UI("idea")) + "</h3>" + T$(p.idea) + "</section>" : "") +
        (p.route ? "<section class=\"i-sec\"><h3>" + esc(UI("route")) + "</h3><ol class=\"route\">" + p.route.map(function (x) { return "<li>" + T$(x) + "</li>"; }).join("") + "</ol></section>" : "") +
        (p.levelWhy ? "<section class=\"i-sec ev\"><h3>" + esc(UI("evidence")) + "</h3>" + T$(p.levelWhy) + (p.levelRef ? " <a href=\"" + esc(p.levelRef) + "\" target=\"_blank\" rel=\"noopener\">" + esc(UI("openFocus")) + "</a>" : "") + "</section>" : "") +
        (p.time ? "<section class=\"i-sec\"><h3>" + esc(UI("timeBudget")) + "</h3>" + T$(p.time) + "</section>" : "") +
        (p.notes && p.notes.length ? "<section class=\"i-sec warn\"><h3>" + esc(UI("sourceNotes")) + "</h3><ul>" + p.notes.map(function (x) { return "<li>" + T$(x) + "</li>"; }).join("") + "</ul></section>" : "") +
        ((p.kps || []).length ? "<section class=\"i-sec\"><h3>" + esc(UI("kpsAll")) + "</h3>" + p.kps.map(function (k) { return kpCard(k, { compact: true }); }).join("") + "</section>" : "") +
        (p.anim ? "<section class=\"i-sec anim\"><h3>" + esc(UI("animation")) + "</h3><div class=\"anim-host\"></div></section>" : "") +
        noteBox(p.id, "_") +
        "<p class=\"hint\">" + esc(UI("overviewHint")) + "</p>";
      right.appendChild(box);
      renderMath(box);
      bindNote(box, p.id, "_");
      if (p.anim) { mountAnim($(".anim-host", box), p.anim); }
      return;
    }
    var open = !!deepOpen[key(p.id, st.id)];
    box.innerHTML =
      "<div class=\"i-h\"><span class=\"i-k\">" + esc(UI("stepN").replace("{n}", st._i + 1)) + (st.part ? " " + esc(st.part) : "") + "</span>" +
      "<h2>" + T$(st.title) + "</h2>" +
      "<span class=\"i-flags\">" + ["review", "doubt", "star"].map(function (k) {
        return "<button type=\"button\" class=\"fb" + (flagsOf(p.id, st.id)[k] ? " on" : "") + "\" data-iflag=\"" + k + "\" title=\"" + esc(UI("flag_" + k)) + "\">" + esc(UI("flagIcon_" + k)) + " " + esc(UI("flagShort_" + k)) + "</button>";
      }).join("") + "</span></div>" +
      (st.must ? "<div class=\"must-line\">" + esc(UI("mustLine")) + (st.mustWhy ? " " + T$(st.mustWhy) : "") + "</div>" : "") +
      (st.out ? "<div class=\"out-line\">" + T$(st.out) + "</div>" : "") +
      "<section class=\"i-sec why\"><h3>" + esc(UI("why")) + "</h3>" + T$(st.why) + "</section>" +
      (st.anim ? "<section class=\"i-sec anim\"><h3>" + esc(UI("animation")) + (st.anim.title ? " <span>" + st.anim.title + "</span>" : "") + "</h3><div class=\"anim-host\"></div></section>" : "") +
      (st.trap ? "<section class=\"i-sec trap\"><h3>" + esc(UI("trap")) + "</h3>" + T$(st.trap) + "</section>" : "") +
      (st.check ? "<section class=\"i-sec check\"><h3>" + esc(UI("selfCheck")) + "</h3>" + T$(st.check) + "</section>" : "") +
      "<section class=\"i-sec lostbox\"><h3>" + esc(UI("lostHead")) + "</h3>" +
      (st.deep ? "<details class=\"lv2\"" + (open ? " open" : "") + "><summary>" + esc(UI("deepBtn")) + "</summary><div class=\"dv\">" + T$(st.deep) + "</div></details>" : "") +
      ((st.pre || []).length ? "<details class=\"lv3\"" + (open ? " open" : "") + "><summary>" + esc(UI("preBtn")) + "</summary><div class=\"dv\">" + st.pre.map(function (k) { return kpCard(k, { noUse: true }); }).join("") + "</div></details>" : "") +
      (!st.deep && !(st.pre || []).length ? "<p class=\"muted\">" + esc(UI("noDeep")) + "</p>" : "") +
      "</section>" +
      ((st.kps || []).length ? "<section class=\"i-sec\"><h3>" + esc(UI("kps")) + "</h3>" + st.kps.map(function (k) { return kpCard(k); }).join("") + "</section>" : "") +
      noteBox(p.id, st.id) +
      "<div class=\"i-rate\"><span>" + esc(UI("rateAsk")) + "</span>" + ratingBar(p.id, st.id) + "</div>" +
      "<div class=\"i-nav\">" +
      (st._i > 0 ? "<button type=\"button\" class=\"lb\" data-step=\"" + esc(p.steps[st._i - 1].id) + "\">" + esc(UI("prevStep")) + "</button>" : "<span></span>") +
      (st._i < p.steps.length - 1 ? "<button type=\"button\" class=\"lb pri\" data-step=\"" + esc(p.steps[st._i + 1].id) + "\">" + esc(UI("nextStep")) + "</button>" : "<span></span>") +
      "</div>";
    right.appendChild(box);
    renderMath(box);
    bindNote(box, p.id, st.id);
    if (st.anim) { mountAnim($(".anim-host", box), st.anim); }
  }
  function mountAnim(host, spec) {
    if (!host || !window.TRAINER_ANIM) { return; }
    animHandle = window.TRAINER_ANIM.mount(host, spec, { renderMath: renderMath, ui: UI });
  }
  function noteBox(pid, sid) {
    var v = S.notes[key(pid, sid)] || "";
    return "<section class=\"i-sec note\"><h3>" + esc(UI(sid === "_" ? "noteProblem" : "noteStep")) + "</h3>" +
      "<textarea rows=\"3\" placeholder=\"" + esc(UI("notePlaceholder")) + "\">" + esc(v) + "</textarea></section>";
  }
  function bindNote(box, pid, sid) {
    var ta = $("textarea", box);
    if (!ta) { return; }
    ta.addEventListener("input", function () {
      var k = key(pid, sid);
      if (ta.value.trim()) { S.notes[k] = ta.value; } else { delete S.notes[k]; }
      save();
    });
    ta.addEventListener("change", function () { if (sid !== "_") { renderSteps(); } });
  }
  function onRightClick(e) {
    var p = REG.problems[cur.p];
    var fb = e.target.closest("[data-iflag]");
    if (fb && cur.s) { toggleFlag(p.id, cur.s, fb.getAttribute("data-iflag")); return; }
    var rb = e.target.closest("[data-rate]");
    if (rb && cur.s) {
      var st = p.steps.filter(function (x) { return x.id === cur.s; })[0];
      rate(p, st, +rb.getAttribute("data-rate"));
      return;
    }
    var sb = e.target.closest("[data-step]");
    if (sb) { selectStep(sb.getAttribute("data-step"), { scroll: true }); return; }
  }

  /* ---------- overlays: search, review, menu ---------- */
  var overlay;
  function closeOverlay() { if (overlay) { overlay.remove(); overlay = null; } }
  function openOverlay(cls, title) {
    closeOverlay();
    overlay = el("div", "ov " + cls);
    overlay.innerHTML = "<div class=\"ov-box\" role=\"dialog\" aria-label=\"" + esc(title) + "\"><div class=\"ov-h\"><b>" + esc(title) + "</b><button type=\"button\" class=\"x\" aria-label=\"" + esc(UI("close")) + "\">" + esc(UI("closeIcon")) + "</button></div><div class=\"ov-b\"></div></div>";
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay || e.target.closest(".x")) { closeOverlay(); }
    });
    document.body.appendChild(overlay);
    return $(".ov-b", overlay);
  }
  var searchIndex = null;
  function buildIndex() {
    searchIndex = [];
    ORDER.forEach(function (pid) {
      var p = REG.problems[pid];
      searchIndex.push({ kind: "p", p: pid, s: null, label: (p.source && p.source.short || "") + "  " + plain(p.titleZh || p.title), text: (plain(p.title) + " " + plain(p.titleZh) + " " + plain(p.source && p.source.label) + " " + plain(p.statement)).toLowerCase() });
      p.steps.forEach(function (st) {
        searchIndex.push({ kind: "s", p: pid, s: st.id, label: (p.source && p.source.short || "") + "  " + plain(st.title), text: (plain(st.title) + " " + plain(st.why)).toLowerCase() });
      });
    });
    Object.keys(REG.kps).forEach(function (id) {
      var k = REG.kps[id];
      var u = (KP_USE[id] || [])[0];
      searchIndex.push({ kind: "k", kp: id, p: u ? u.p : null, s: u ? u.s : null, label: plain(k.title) + (k.en ? "  " + plain(k.en) : ""), text: (plain(k.title) + " " + plain(k.en) + " " + plain(k.body)).toLowerCase() });
    });
  }
  function openSearch() {
    if (!searchIndex) { buildIndex(); }
    var b = openOverlay("search", UI("searchTitle"));
    b.innerHTML = "<input type=\"search\" class=\"sq\" placeholder=\"" + esc(UI("searchPlaceholder")) + "\" aria-label=\"" + esc(UI("searchTitle")) + "\"><ul class=\"sr\"></ul>";
    var inp = $(".sq", b), ul = $(".sr", b);
    var hits = [], sel = 0;
    function draw() {
      var q = inp.value.trim().toLowerCase();
      var terms = q.split(/\s+/).filter(Boolean);
      hits = searchIndex.filter(function (x) { return terms.every(function (t) { return x.text.indexOf(t) >= 0 || x.label.toLowerCase().indexOf(t) >= 0; }); }).slice(0, CFG.searchLimit);
      sel = 0;
      ul.innerHTML = hits.map(function (h, i) {
        return "<li data-i=\"" + i + "\"" + (i === sel ? " class=\"on\"" : "") + "><span class=\"sk k-" + h.kind + "\">" + esc(UI("kind_" + h.kind)) + "</span>" + esc(h.label) + "</li>";
      }).join("") || "<li class=\"none\">" + esc(UI("noHits")) + "</li>";
    }
    function pick(i) {
      var h = hits[i];
      if (!h || !h.p) { return; }
      closeOverlay();
      go(h.p, h.s, { view: "prob" });
    }
    inp.addEventListener("input", draw);
    inp.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { sel = Math.min(hits.length - 1, sel + 1); e.preventDefault(); }
      else if (e.key === "ArrowUp") { sel = Math.max(0, sel - 1); e.preventDefault(); }
      else if (e.key === "Enter") { pick(sel); return; }
      else { return; }
      $all("li", ul).forEach(function (li) { li.classList.toggle("on", +li.getAttribute("data-i") === sel); });
    });
    ul.addEventListener("click", function (e) { var li = e.target.closest("li[data-i]"); if (li) { pick(+li.getAttribute("data-i")); } });
    draw();
    inp.focus();
  }
  function openReview() {
    var b = openOverlay("review", UI("reviewTitle"));
    var items = reviewItems();
    if (!items.length) { b.innerHTML = "<p class=\"muted\">" + esc(UI("reviewEmpty")) + "</p>"; return; }
    var html = "<p class=\"muted\">" + esc(UI("reviewHint")) + "</p><ul class=\"rv\">";
    items.forEach(function (it) {
      var fl = ["review", "doubt", "star"].filter(function (k) { return it.f[k]; }).map(function (k) { return UI("flagIcon_" + k); }).join("");
      html += "<li data-p=\"" + esc(it.p.id) + "\" data-s=\"" + esc(it.st.id) + "\"><span class=\"rr r" + it.r + "\">" + esc(it.r >= 0 ? UI("rate" + it.r) : UI("unrated")) + "</span>" +
        "<span class=\"rs\">" + esc(it.p.source && it.p.source.short || "") + "</span><span class=\"rt\">" + it.st.title + "</span><span class=\"rf\">" + fl + "</span>" +
        (S.notes[key(it.p.id, it.st.id)] ? "<div class=\"rn\">" + esc(S.notes[key(it.p.id, it.st.id)]) + "</div>" : "") + "</li>";
    });
    b.innerHTML = html + "</ul>";
    renderMath(b);
    b.addEventListener("click", function (e) {
      var li = e.target.closest("li[data-p]");
      if (li) { closeOverlay(); go(li.getAttribute("data-p"), li.getAttribute("data-s"), { view: "prob" }); }
    });
  }
  function openMenu() {
    var b = openOverlay("menu", UI("menuTitle"));
    b.innerHTML =
      "<div class=\"mstat\">" + esc(UI("statsLine").replace("{xp}", S.xp).replace("{solved}", Object.keys(S.done).length).replace("{total}", ORDER.length).replace("{streak}", streak())) + "</div>" +
      "<div class=\"mrow\"><button type=\"button\" class=\"lb\" data-m=\"export\">" + esc(UI("exportBtn")) + "</button>" +
      "<label class=\"lb\">" + esc(UI("importBtn")) + "<input type=\"file\" accept=\"application/json,.json\" hidden></label>" +
      "<button type=\"button\" class=\"lb warn\" data-m=\"reset\">" + esc(UI("resetBtn")) + "</button></div>" +
      "<p class=\"muted\">" + esc(UI("storageNote")) + "</p>" +
      "<p class=\"muted\">" + esc(UI("rightsNote")) + " <a href=\"" + CFG.noticeHref + "\" target=\"_blank\" rel=\"noopener\">NOTICE.md</a></p>" +
      "<h4>" + esc(UI("keysHead")) + "</h4><ul class=\"keys\">" + UI("keysList").map(function (k) { return "<li><kbd>" + esc(k[0]) + "</kbd> " + esc(k[1]) + "</li>"; }).join("") + "</ul>" +
      "<h4>" + esc(UI("levelsHead")) + "</h4><ul class=\"lvls\">" + LEVELS.map(function (l) { return "<li>" + lvlDot(l) + " <b>" + esc(UI("lvl_" + l)) + "</b> " + esc(UI("lvlDesc_" + l)) + "</li>"; }).join("") + "</ul>";
    b.addEventListener("click", function (e) {
      var m = e.target.closest("[data-m]");
      if (!m) { return; }
      var a = m.getAttribute("data-m");
      if (a === "export") {
        var blob = new Blob([JSON.stringify(S, null, 1)], { type: "application/json" });
        var u = URL.createObjectURL(blob);
        var link = el("a");
        link.href = u;
        link.download = "ee7204-trainer-progress-" + today() + ".json";
        document.body.appendChild(link);
        link.click();
        setTimeout(function () { URL.revokeObjectURL(u); link.remove(); }, 500);
      }
      if (a === "reset") {
        if (m.getAttribute("data-armed")) {
          var lay = S.layout;
          S = blankState();
          S.layout = lay;
          save();
          closeOverlay();
          refreshAll();
          toast(UI("resetDone"));
        } else {
          m.setAttribute("data-armed", "1");
          m.textContent = UI("resetConfirm");
        }
      }
    });
    $("input[type=file]", b).addEventListener("change", function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) { return; }
      var rd = new FileReader();
      rd.onload = function () {
        try {
          var o = JSON.parse(rd.result);
          if (!o || o.v !== 1) { throw new Error("bad file"); }
          S = o;
          loadMissing();
          save();
          closeOverlay();
          refreshAll();
          toast(UI("importDone"));
        } catch (err) { toast(UI("importFail")); }
      };
      rd.readAsText(f);
    });
  }
  function loadMissing() {
    var b = blankState();
    Object.keys(b).forEach(function (k) { if (S[k] == null) { S[k] = b[k]; } });
    Object.keys(b.layout).forEach(function (k) { if (S.layout[k] == null) { S.layout[k] = b.layout[k]; } });
  }
  function refreshAll() {
    applyLayout();
    renderHud();
    renderTocState();
    if (cur.p) { var s = cur.s; cur.p = null; go(S.last && S.last.p || ORDER[0], s, { replace: true }); }
  }

  /* ---------- keyboard ---------- */
  function onKey(e) {
    if (e.target.closest && e.target.closest("input, textarea, select, [contenteditable]")) {
      if (e.key === "Escape") { e.target.blur(); closeOverlay(); }
      return;
    }
    if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) { e.preventDefault(); openSearch(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) { return; }
    if (e.key === "Escape") { closeOverlay(); return; }
    if (overlay) { return; }
    var p = REG.problems[cur.p];
    if (!p) { return; }
    var i = cur.s ? p.steps.findIndex(function (x) { return x.id === cur.s; }) : -1;
    var k = e.key;
    if (k === "j" || k === "ArrowDown" && e.shiftKey) { selectStep(p.steps[Math.min(p.steps.length - 1, i + 1)].id, { scroll: true }); e.preventDefault(); }
    else if (k === "k") { if (i > 0) { selectStep(p.steps[i - 1].id, { scroll: true }); } else { selectStep(null, {}); } }
    else if (k === "n") { var nx = ORDER[ORDER.indexOf(cur.p) + 1]; if (nx) { go(nx, null, {}); } }
    else if (k === "p") { var pv = ORDER[ORDER.indexOf(cur.p) - 1]; if (pv) { go(pv, null, {}); } }
    else if (k === "1" || k === "2" || k === "3" || k === "4") { if (i >= 0) { rate(p, p.steps[i], +k - 1); } }
    else if (k === "r") { if (i >= 0) { revealed[p.steps[i].id] = true; renderSteps(); } else { p.steps.forEach(function (x) { revealed[x.id] = true; }); renderSteps(); } }
    else if (k === "f") { if (i >= 0) { toggleFlag(p.id, p.steps[i].id, "review"); } }
    else if (k === "t") { act("toc"); }
    else if (k === "m") { act("map"); }
    else if (k === "/") { e.preventDefault(); openSearch(); }
    else if (k === "?") { openMenu(); }
  }

  /* ---------- boot ---------- */
  function buildShell() {
    document.body.innerHTML = "";
    app = el("div", "app");
    app.id = "app";
    hud = el("header", "hud");
    toc = el("nav", "pane toc");
    toc.setAttribute("aria-label", UI("tocTitle"));
    sp1 = el("div", "split h");
    sp1.setAttribute("aria-hidden", "true");
    main = el("div", "mainrow");
    left = el("main", "pane left");
    spv = el("div", "split v");
    spv.setAttribute("aria-hidden", "true");
    right = el("aside", "pane right");
    right.setAttribute("aria-label", UI("infoAria"));
    sp2 = el("div", "split h");
    sp2.setAttribute("aria-hidden", "true");
    map = el("section", "pane map");
    map.setAttribute("aria-label", UI("mapTitle"));
    main.appendChild(left); main.appendChild(spv); main.appendChild(right);
    var tabs = el("nav", "tabs-narrow");
    [["toc", UI("viewToc")], ["prob", UI("viewProb")], ["info", UI("viewInfo")], ["map", UI("viewMap")]].forEach(function (t) {
      var b = el("button", "", esc(t[1]));
      b.type = "button";
      b.setAttribute("data-view", t[0]);
      b.addEventListener("click", function () { setView(t[0]); });
      tabs.appendChild(b);
    });
    [hud, toc, sp1, main, sp2, map, tabs].forEach(function (x) { app.appendChild(x); });
    document.body.appendChild(app);
    toastBox = el("div", "toasts");
    toastBox.setAttribute("aria-live", "polite");
    document.body.appendChild(toastBox);
    app.setAttribute("data-view", "prob");
  }
  /* Knowledge-point files first (data/kp/<name>.js), then the problems. For testing an
     unregistered problem, "?files=id1,id2" in the page URL replaces the problem list. */
  function loadProblems(done) {
    var q = /[?&]files=([^&#]+)/.exec(location.search);
    if (q) { REG.files = decodeURIComponent(q[1]).split(",").filter(Boolean); }
    var files = REG.kpFiles.map(function (f) { return CFG.kpDir + f + ".js"; })
      .concat(REG.files.map(function (f) { return CFG.problemDir + f + ".js"; }));
    if (!files.length) { done(); return; }
    var pending = files.length;
    files.forEach(function (f) {
      var s = document.createElement("script");
      s.src = f;
      s.async = false;
      s.onload = s.onerror = function (ev) {
        if (ev.type === "error") { REG.loadErrors.push("missing data file " + f); }
        pending -= 1;
        if (!pending) { done(); }
      };
      document.head.appendChild(s);
    });
  }
  function boot() {
    loadState();
    loadProblems(function () {
      prepare();
      buildShell();
      buildHud();
      buildToc();
      initSplitters();
      applyLayout();
      if (window.TRAINER_MAP) {
        window.TRAINER_MAP.init(map, {
          ui: UI, renderMath: renderMath, tex: T$,
          onPick: function (sid) { selectStep(sid, { scroll: true }); if (narrow()) { setView("prob"); } },
          onPickProblem: function (pid, sid) { go(pid, sid, { view: "prob" }); }
        });
      }
      left.addEventListener("click", onLeftClick);
      left.addEventListener("keydown", function (e) {
        if (e.key === "Enter" && (e.target.classList.contains("cover") || e.target.classList.contains("qbox"))) { e.target.click(); }
      });
      right.addEventListener("click", onRightClick);
      document.addEventListener("keydown", onKey);
      window.addEventListener("popstate", onHash);
      window.addEventListener("hashchange", onHash);
      /* A guide page in another tab restored or cleared the whole-site backup: take the
         stored state, or the next save here would write the old progress back. */
      window.addEventListener("storage", function (e) {
        if (e.key !== null && e.key !== CFG.storeKey) { return; }
        clearTimeout(saveTimer);
        var lay = S.layout;
        S = blankState();
        S.layout = lay;
        loadState();
        refreshAll();
      });
      var rz = 0;
      window.addEventListener("resize", function () {
        clearTimeout(rz);
        rz = setTimeout(function () { applyLayout(); refitSoon(); if (window.TRAINER_MAP) { window.TRAINER_MAP.resize(); } }, 120);
      });
      if (document.fonts) {
        document.fonts.addEventListener("loadingdone", refitSoon);
        document.fonts.ready.then(refitSoon);
        /* Load every KaTeX font up front (local files, as on the study guides): loaded on
           demand, the first formula that needs a new face (large delimiters, script letters)
           would stall that switch while the font loads and the page is fitted again. */
        if (document.fonts.forEach) {
          document.fonts.forEach(function (face) {
            if (face.status === "unloaded" && /^["']?KaTeX_/.test(face.family)) {
              face.load().catch(function () { /* a missing font only costs a later refit */ });
            }
          });
        }
      }
      if (REG.loadErrors.length && window.console) { console.warn("[trainer] " + REG.loadErrors.join("; ")); }
      var h = parseHash();
      var startP = h.p && REG.problems[h.p] ? h.p : (S.last && REG.problems[S.last.p] ? S.last.p : ORDER[0]);
      var startS = h.p ? h.s : (S.last ? S.last.s : null);
      if (startP) { go(startP, startS, { replace: true }); }
      renderHud();
      document.documentElement.classList.add("ready");
      window.TRAINER.ready = true;
      window.TRAINER.go = go;
      window.TRAINER.state = function () { return S; };
      window.TRAINER.texCache = TEX_CACHE;
    });
  }
  /* Deferred scripts run while readyState is "interactive"; DOMContentLoaded fires after the
     last of them (the data files), so boot waits for it unless the page is already complete. */
  if (document.readyState === "complete") { boot(); } else { document.addEventListener("DOMContentLoaded", boot); }
})();
