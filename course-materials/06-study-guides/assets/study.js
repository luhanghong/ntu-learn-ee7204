/* Shared behavior for the EE7204 study guides.
   Page contract:
     <body data-page="ch01">        storage namespace; must match an id in assets/pages.js
     <aside class="side"></aside>   filled here: guide switcher and table of contents
     <main> with <h2 id="..."> sections, .worked, .quiz, .fill and ul.recall blocks
   Builds the page shell (sidebar, section guide rail, phone top bar, previous/next links)
   from window.STUDY_SITE (assets/pages.js). Expects KaTeX and its auto-render extension
   to be loaded first. Non-ASCII labels are built from char codes so this file stays ASCII. */
(function () {
  "use strict";

  var STORE_PREFIX = "ee7204-study:";
  var NUM_TOLERANCE = 1e-3;
  /* Width at which the section guide rail is docked; keep in sync with study.css. */
  var RAIL_DOCKED = "(min-width: 1340px)";
  /* Width at which the navigation sidebar is docked; keep in sync with study.css. */
  var SIDE_DOCKED = "(min-width: 900px)";
  /* A section or block counts as current once its top passes this line (px from the top). */
  var ACTIVE_LINE = 140;
  /* Show the back-to-top button after this much scrolling (px). */
  var BACK_TOP_AFTER = 900;
  /* Smallest scale a too-wide display formula is shrunk to before it scrolls instead. */
  var MIN_FIT = 0.7;
  /* A formula still this much too wide at MIN_FIT (fraction of its column) is shrunk further. */
  var FIT_SLACK = 0.03;
  /* Safety margin taken off each estimated scale, so rounding never leaves a 1px overflow. */
  var FIT_EPS = 0.004;
  /* Correction passes after the first estimate (each costs one layout for the whole batch). */
  var FIT_PASSES = 3;
  /* Formula containers that are fitted to their column. */
  var FIT_SEL = ".katex-display, .hero-eq";

  // Matrix color code shared by every page (keep in sync with study.css).
  var MACROS = {
    "\\cA": "\\textcolor{##c8324b}{#1}",
    "\\cB": "\\textcolor{##c9711a}{#1}",
    "\\cC": "\\textcolor{##1f8a70}{#1}",
    "\\cD": "\\textcolor{##6b4fbb}{#1}",
    "\\cX": "\\textcolor{##1d5fd0}{#1}",
    "\\bm": "\\begin{bmatrix}#1\\end{bmatrix}"
  };

  var NOTICE_URL = "https://github.com/luhanghong/ntu-learn-ee7204/blob/main/NOTICE.md";
  var SITE = window.STUDY_SITE || { course: "", pages: [] };
  /* Path from this page to the folder of index.html, read from this script's own src
     ("../assets/study.js" gives "../"); the manifest paths are relative to that folder. */
  var ROOT = document.currentScript.getAttribute("src").replace(/assets\/study\.js.*$/, "");
  /* Whole-site progress backup settings, or null to leave the backup buttons out. */
  var BACKUP = SITE.backup && SITE.backup.prefixes && SITE.backup.prefixes.length ? SITE.backup : null;
  /* Group headings of the guide switcher, keyed by "group" in assets/pages.js. */
  var GROUPS = {
    p1: { en: "Part I", zh: zh(0x7B2C, 0x4E00, 0x90E8, 0x5206) },
    p2: { en: "Part II", zh: zh(0x7B2C, 0x4E8C, 0x90E8, 0x5206) },
    final: { en: "Final exam", zh: zh(0x671F, 0x672B) }
  };
  var page = document.body.getAttribute("data-page") || location.pathname;

  function zh() { return String.fromCharCode.apply(null, arguments); }
  function icon(cp) { return String.fromCodePoint(cp); }
  function siteUrl(path) { return ROOT + path; }

  var ZH = {
    section: zh(0x672C, 0x8282),
    remember: zh(0x5FC5, 0x8BB0),
    progress: zh(0x8FDB, 0x5EA6),
    missed: zh(0x9519, 0x9898),
    tools: zh(0x5DE5, 0x5177),
    onPage: zh(0x672C, 0x9875, 0x76EE, 0x5F55),
    guides: zh(0x7AE0, 0x8282),
    prev: zh(0x4E0A, 0x4E00, 0x7BC7),
    next: zh(0x4E0B, 0x4E00, 0x7BC7),
    allProgress: zh(0x5168, 0x7AD9, 0x8FDB, 0x5EA6)
  };

  function load(key, fallback) {
    try {
      var raw = localStorage.getItem(STORE_PREFIX + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function save(key, value) {
    try {
      localStorage.setItem(STORE_PREFIX + key, JSON.stringify(value));
    } catch (e) { /* storage is a convenience only */ }
  }

  function has(obj, key) { return Object.prototype.hasOwnProperty.call(obj, key); }

  function make(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) { e.className = cls; }
    if (text !== undefined) { e.textContent = text; }
    return e;
  }

  /* An English label followed by its inline Chinese gloss. */
  function glossed(tag, cls, en, zhText) {
    var e = make(tag, cls, en);
    if (zhText) { e.appendChild(make("span", "zh", zhText)); }
    return e;
  }

  /* Write "done/total" as numerator, slash and denominator in fixed-width cells (study.css),
     so the slashes of stacked counts line up. */
  function setFraction(el, done, total) {
    el.textContent = "";
    if (!total) { return el; }
    el.appendChild(make("span", "fn", String(done)));
    el.appendChild(make("span", "fs", "/"));
    el.appendChild(make("span", "fd", String(total)));
    return el;
  }

  /* Plain text of an element without glosses, tags or step numbers. Math stays as $...$
     source because this runs before KaTeX renders the page. */
  function cleanText(el) {
    if (!el) { return ""; }
    var c = el.cloneNode(true);
    c.querySelectorAll(".zh, .zh-line, .tag, .n, .xb, .xm, .xd, .x-open").forEach(function (x) { x.remove(); });
    return c.textContent.replace(/\s+/g, " ").trim();
  }

  /* Split a label into its leading emoji (keycaps such as 1 + U+FE0F + U+20E3 included) and
     the text after it. The outline draws its own icon; the table of contents puts the emoji
     in its icon column. */
  var LEAD_ICON = /^(?:[0-9#*]\uFE0F?\u20E3|[^A-Za-z0-9$(\[])+/;
  function splitIcon(text) {
    var m = text.match(LEAD_ICON);
    return m ? [m[0].trim(), text.slice(m[0].length)] : ["", text];
  }
  function stripIcon(text) { return splitIcon(text)[1]; }

  /* decodeURIComponent that never throws on a malformed hash such as "#100%". */
  function safeDecode(text) {
    try { return decodeURIComponent(text); } catch (e) { return text; }
  }

  /* ---------- math ---------- */

  function renderMath(root) {
    if (!window.renderMathInElement) { return; }
    unfit(root);
    window.renderMathInElement(root, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false }
      ],
      macros: MACROS,
      throwOnError: false
    });
    fitMath(root);
  }

  function renderTex(tex, el, display) {
    if (!window.katex) { el.textContent = tex; return; }
    unfit(el);
    window.katex.render(tex, el, { displayMode: !!display, macros: MACROS, throwOnError: false });
    fitMath(el);
  }

  /* A display formula wider than its column is scaled down to fit, down to MIN_FIT (a little
     further within FIT_SLACK); one that is still too wide scrolls sideways.
     Formulas are fitted in batches: each step reads or writes all boxes at once, so a page
     with a thousand formulas costs a few layouts instead of one per formula. A newly
     rendered formula is fitted at once (a widget redraw never flashes at full size). A
     ResizeObserver fits hidden formulas when they are revealed and refits on resize, one
     frame later, because changing a size inside its callback reports a "loop completed"
     error. Without ResizeObserver, a window resize refits everything. */
  var fitWidth = window.WeakMap ? new WeakMap() : null;
  var fitQueue = [];
  var fitObserver = window.ResizeObserver ? new ResizeObserver(function (entries) {
    if (!fitQueue.length) { window.requestAnimationFrame(flushFit); }
    entries.forEach(function (en) { fitQueue.push(en.target); });
  }) : null;

  function flushFit() {
    var boxes = fitQueue;
    fitQueue = [];
    fitBoxes(boxes, false);
  }

  /* force: refit even when the width is unchanged (the fonts changed) */
  function fitBoxes(boxes, force) {
    /* 1. read: boxes that are shown and, unless forced, got a new width */
    var live = [];
    boxes.forEach(function (box) {
      var w = box.clientWidth;
      if (!w || (!force && fitWidth && fitWidth.get(box) === w)) { return; }
      live.push({ box: box, w: w });
    });
    /* glyph widths are wrong until the KaTeX fonts arrive; the font events refit then */
    if (!live.length || (document.fonts && document.fonts.status === "loading")) { return; }
    /* 2. write: drop earlier fits */
    live.forEach(function (f) {
      if (f.box.style.fontSize) {
        f.box.style.fontSize = "";
        f.box.removeAttribute("data-fit");
      }
    });
    /* 3. read: natural widths, and a first estimate of the scale */
    var wide = [];
    live.forEach(function (f) {
      if (fitWidth) { fitWidth.set(f.box, f.w); }
      var need = f.w / f.box.scrollWidth;
      if (need >= 1) { return; }
      f.base = parseFloat(window.getComputedStyle(f.box).fontSize);
      /* a few pixels short at MIN_FIT: go below it rather than show a scrollbar */
      f.floor = need >= MIN_FIT / (1 + FIT_SLACK) ? 0 : MIN_FIT;
      f.scale = Math.max(f.floor, need - FIT_EPS);
      wide.push(f);
    });
    /* 4. write the scales, read the result, correct: width is only nearly proportional to
          the font size, so a few boxes need another, smaller step */
    for (var pass = 0; wide.length; pass += 1) {
      wide.forEach(function (f) {
        f.box.style.fontSize = (f.base * f.scale).toFixed(2) + "px";
        f.box.setAttribute("data-fit", f.scale.toFixed(2));
      });
      if (pass === FIT_PASSES) { break; }
      wide = wide.filter(function (f) {
        var sw = f.box.scrollWidth;
        if (sw <= f.w || f.scale <= f.floor) { return false; }
        f.scale = Math.max(f.floor, f.scale * f.w / sw - FIT_EPS);
        return true;
      });
    }
  }

  function fitMath(root) {
    var boxes = [];
    if (root.matches && root.matches(FIT_SEL)) { boxes.push(root); }
    root.querySelectorAll(FIT_SEL).forEach(function (b) { boxes.push(b); });
    if (fitObserver) { boxes.forEach(function (box) { fitObserver.observe(box); }); }
    fitBoxes(boxes, false);
  }

  function refitAll() {
    fitBoxes(Array.prototype.slice.call(document.querySelectorAll(FIT_SEL)), true);
  }

  /* KaTeX fonts load after the first fit and make formulas wider: fit everything again.
     They are local files, so all of them are loaded up front in one batch. Loaded on demand,
     a step revealed later that needs a new font (large brackets, script letters) would
     trigger another refit of the whole page, which stalls a phone. */
  if (document.fonts && document.fonts.forEach) {
    document.fonts.forEach(function (face) {
      if (face.status === "unloaded" && /^["']?KaTeX_/.test(face.family)) {
        face.load().catch(function () { /* a missing font only costs a later refit */ });
      }
    });
  }
  if (document.fonts && document.fonts.addEventListener) {
    document.fonts.addEventListener("loadingdone", refitAll);
    document.fonts.addEventListener("loadingerror", refitAll);
  }
  window.addEventListener("load", function () {
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(refitAll); } else { refitAll(); }
  });
  if (!fitObserver) {
    var resizeQueued = false;
    window.addEventListener("resize", function () {
      if (resizeQueued) { return; }
      resizeQueued = true;
      window.requestAnimationFrame(function () { resizeQueued = false; refitAll(); });
    });
  }

  function unfit(root) {
    if (!fitObserver) { return; }
    root.querySelectorAll(FIT_SEL).forEach(function (b) { fitObserver.unobserve(b); });
  }

  /* ---------- sections and blocks ---------- */

  var BLOCKS = [
    { sel: ".formula", kind: "formula", icon: 0x1F4D0, label: function (b) { return cleanText(b.querySelector(".name")) || "Formula"; } },
    { sel: "ol.recipe", kind: "recipe", icon: 0x1F9ED, label: function (b) { return "Recipe, " + b.children.length + " steps"; } },
    { sel: ".worked", kind: "worked", icon: 0x270D, label: function (b) { return stripIcon(cleanText(b.querySelector("header"))); },
      sub: function (b) { var t = b.querySelector("header .tag"); return t ? t.textContent.replace(/\s+/g, " ").trim() : ""; } },
    { sel: ".quiz, .fill", kind: "check", icon: 0x2753, label: function (b) { return cleanText(b.querySelector(".q-head")) || "Quick check"; } },
    { sel: ".call.key", kind: "key", icon: 0x1F511, label: function (b) { return stripIcon(cleanText(b.querySelector("h4"))) || "Key"; } },
    { sel: ".call.trap", kind: "trap", icon: 0x26A0, label: function (b) { return stripIcon(cleanText(b.querySelector("h4"))) || "Trap"; } },
    { sel: ".call.tip", kind: "tip", icon: 0x1F3AF, label: function (b) { return stripIcon(cleanText(b.querySelector("h4"))) || "Tip"; } },
    { sel: ".widget", kind: "widget", icon: 0x1F39B, label: function (b) { return stripIcon(cleanText(b.querySelector("header"))) || "Interactive demo"; } },
    { sel: ".qbox", kind: "paper", icon: 0x1F4DD, label: function (b) { return stripIcon(cleanText(b.querySelector("h3"))) || "Question"; } },
    { sel: ".sheet", kind: "sheet", icon: 0x1F4CC, label: function () { return "Cheat sheet"; } }
  ];
  var BLOCK_SEL = BLOCKS.map(function (b) { return b.sel; }).join(", ");

  function blockType(node) {
    for (var i = 0; i < BLOCKS.length; i += 1) {
      if (node.matches(BLOCKS[i].sel)) { return BLOCKS[i]; }
    }
    return null;
  }

  function tocLabel(h) { return h.getAttribute("data-toc") || cleanText(h); }

  /* Split main into sections at each h2[id] and list the top-level blocks of each. */
  function collectSections(main) {
    var sections = [];
    var cur = null;
    var serial = 0;
    main.querySelectorAll("h2[id], h3, ul.recall, " + BLOCK_SEL).forEach(function (node) {
      if (node.matches("h2[id]")) {
        cur = { id: node.id, head: node, label: tocLabel(node), blocks: [], recall: [] };
        sections.push(cur);
        return;
      }
      if (!cur) { return; }
      var outer = node.parentElement && node.parentElement.closest(BLOCK_SEL + ", ul.recall, details");
      if (outer && main.contains(outer)) { return; } /* nested, or inside a collapsed note */
      if (node.matches("ul.recall")) { cur.recall.push(node); return; }
      var type = node.matches("h3") ? null : blockType(node);
      if (!node.id) {
        var qid = node.getAttribute("data-qid");
        serial += 1;
        node.id = qid ? "q-" + qid : "blk-" + serial;
      }
      if (!type) {
        cur.blocks.push({ node: node, kind: "sub", label: cleanText(node), sub: "" });
        return;
      }
      cur.blocks.push({
        node: node, kind: type.kind, icon: type.icon,
        label: type.label(node), sub: type.sub ? type.sub(node) : ""
      });
    });
    return sections;
  }

  /* ---------- page shell: sidebar, rail, top bar, previous/next ---------- */

  var shell = { tocLinks: {}, tocCounts: {}, railSecs: [], recallSecs: [], blockLinks: {} };

  function pageIndex() {
    for (var i = 0; i < SITE.pages.length; i += 1) {
      if (SITE.pages[i].id === page) { return i; }
    }
    return -1;
  }

  /* Chapter pages (numeric num) read "Ch.N Title"; letter pages (M, F, H, T, P) use the title alone. */
  function pageName(p) { return /^[0-9]+$/.test(p.num || "") ? "Ch." + p.num + " " + p.title : p.title; }

  /* Answered count of another guide, from what that page saved on its last visit. */
  function guideProgress(id) {
    var total = load(id + ":total", 0);
    if (!total) { return null; }
    var done = Object.keys(load(id + ":results", {})).length;
    return { done: Math.min(done, total), total: total };
  }

  function buildSide(sections) {
    var side = document.querySelector("aside.side");
    if (!side) {
      side = make("aside", "side");
      document.body.insertBefore(side, document.body.firstChild);
    }
    side.innerHTML = "";
    side.id = "side";
    side.setAttribute("aria-label", "Navigation");

    var head = make("div", "side-head");
    var course = make("a", "course", SITE.course);
    course.href = SITE.pages.length ? siteUrl(SITE.pages[0].file) : "#";
    head.appendChild(course);

    var guides = make("nav", "guides");
    guides.setAttribute("aria-label", "Guides");
    var list = make("ol");
    var group = null;
    SITE.pages.forEach(function (p) {
      if (p.group && p.group !== group && GROUPS[p.group]) {
        group = p.group;
        var gh = glossed("li", "g-head", GROUPS[group].en, GROUPS[group].zh);
        gh.setAttribute("role", "presentation");
        list.appendChild(gh);
      }
      var li = make("li");
      var a = make("a");
      a.href = siteUrl(p.file);
      a.title = pageName(p);
      var num = make("span", "num");
      /* inner box: trimmed to the glyph in CSS; an emoji is not trimmed, two digits are set smaller */
      num.appendChild(make("span", p.num ? (p.num.length > 1 ? "two" : "") : "emo", p.num || icon(0x1F3E0)));
      a.appendChild(num);
      a.appendChild(make("span", "t", p.title));
      if (p.id === page) {
        a.classList.add("on");
        a.setAttribute("aria-current", "page");
        a.appendChild(make("span", "pct"));
        shell.ownPct = a.lastChild;
      } else {
        var prog = guideProgress(p.id);
        if (prog) { a.appendChild(setFraction(make("span", "pct"), prog.done, prog.total)); }
      }
      li.appendChild(a);
      list.appendChild(li);
    });
    guides.appendChild(list);
    head.appendChild(guides);
    side.appendChild(head);
    // The guide list scrolls once it is taller than its cap (study.css); start with the current page centered in it.
    var onLink = list.querySelector("a.on");
    if (onLink && list.scrollHeight > list.clientHeight) {
      var lr = list.getBoundingClientRect(), ar = onLink.getBoundingClientRect();
      list.scrollTop += (ar.top - lr.top) - (lr.height - ar.height) / 2;
    }

    if (sections.length) {
      var tocBox = make("div", "side-toc");
      tocBox.appendChild(glossed("div", "side-label", "On this page", ZH.onPage));
      var nav = make("nav");
      nav.id = "toc";
      nav.setAttribute("aria-label", "Sections");
      var ol = make("ol");
      sections.forEach(function (s) {
        var li = make("li");
        var a = make("a");
        a.href = "#" + s.id;
        /* the leading emoji goes to a fixed icon column, where a level dot may replace it */
        var parts = splitIcon(s.label);
        a.appendChild(make("span", "ic", parts[0]));
        a.appendChild(make("span", "t", parts[1]));
        var checks = s.blocks.filter(function (b) { return b.kind === "check"; }).length;
        if (checks) {
          var cnt = make("span", "cnt");
          a.appendChild(cnt);
          shell.tocCounts[s.id] = { el: cnt, section: s };
        }
        li.appendChild(a);
        ol.appendChild(li);
        shell.tocLinks[s.id] = a;
      });
      nav.appendChild(ol);
      tocBox.appendChild(nav);
      side.appendChild(tocBox);
      shell.tocBox = tocBox;
    }
    return side;
  }

  function card(cls, emoji, en, zhText) {
    var c = make("section", "r-card " + cls);
    c.appendChild(glossed("h4", "", icon(emoji) + " " + en, zhText));
    return c;
  }

  function buildRail(sections) {
    var rail = make("aside", "rail");
    rail.id = "rail";
    rail.setAttribute("aria-label", "Section guide");

    var top = make("div", "rail-top");
    top.appendChild(make("span", "", "Section guide"));
    var close = make("button", "rail-close", icon(0x2715));
    close.type = "button";
    close.setAttribute("aria-label", "Close the section guide");
    close.addEventListener("click", closeDrawers);
    top.appendChild(close);
    rail.appendChild(top);

    /* In this section: the block outline of every section, one shown at a time */
    var withBlocks = sections.filter(function (s) { return s.blocks.length; });
    if (withBlocks.length) {
      var here = card("r-here", 0x1F4CD, "In this section", ZH.section);
      sections.forEach(function (s) {
        var box = make("div", "r-sec");
        box.hidden = true;
        var title = make("a", "r-title", s.label);
        title.href = "#" + s.id;
        box.appendChild(title);
        if (s.blocks.length) {
          var ol = make("ol", "r-blocks");
          s.blocks.forEach(function (b) {
            var li = make("li");
            var a = make("a", "k-" + b.kind);
            a.href = "#" + b.node.id;
            a.appendChild(make("span", "ic", b.kind === "sub" ? "" : icon(b.icon)));
            var tx = make("span", "tx", b.label);
            if (b.sub) { tx.appendChild(make("small", "", b.sub)); }
            a.appendChild(tx);
            if (b.kind === "check") { a.appendChild(make("span", "st")); }
            li.appendChild(a);
            ol.appendChild(li);
            shell.blockLinks[b.node.id] = { a: a, node: b.node };
          });
          box.appendChild(ol);
        }
        here.appendChild(box);
        shell.railSecs.push({ id: s.id, el: box, empty: !s.blocks.length });
      });
      rail.appendChild(here);
      shell.hereCard = here;
    }

    /* Remember: the section's ul.recall items, copied */
    if (sections.some(function (s) { return s.recall.length; })) {
      var rec = card("r-recall", 0x2B50, "Remember", ZH.remember);
      sections.forEach(function (s) {
        if (!s.recall.length) { return; }
        var ul = make("ul", "r-sec");
        ul.hidden = true;
        s.recall.forEach(function (r) {
          Array.prototype.forEach.call(r.children, function (li) { ul.appendChild(li.cloneNode(true)); });
        });
        rec.appendChild(ul);
        shell.recallSecs.push({ id: s.id, el: ul });
      });
      rail.appendChild(rec);
      shell.recallCard = rec;
    }

    /* Progress and the questions missed on the first try */
    if (document.querySelector("main .quiz[data-qid], main .fill[data-qid]")) {
      var prog = card("r-progress", 0x1F4CA, "Progress", ZH.progress);
      var score = make("div");
      score.id = "score";
      prog.appendChild(score);
      var bar = make("div", "bar");
      var fill = make("i");
      fill.id = "score-bar";
      bar.appendChild(fill);
      prog.appendChild(bar);
      prog.appendChild(glossed("div", "r-sub", "Missed on the first try", ZH.missed));
      var wrong = make("ol", "r-wrong");
      wrong.id = "wrong-list";
      prog.appendChild(wrong);
      rail.appendChild(prog);
    }

    /* Tools */
    var tools = card("r-tools", 0x2699, "Tools", ZH.tools);
    var zhBtn = make("button", "btn");
    zhBtn.id = "zh-toggle";
    zhBtn.type = "button";
    tools.appendChild(zhBtn);
    if (document.querySelector("main .worked")) {
      var stepsBtn = make("button", "btn", "Show all steps");
      stepsBtn.id = "steps-toggle";
      stepsBtn.type = "button";
      tools.appendChild(stepsBtn);
    }
    if (document.querySelector("main .quiz[data-qid], main .fill[data-qid]")) {
      var resetBtn = make("button", "btn", "Reset my answers");
      resetBtn.id = "reset-score";
      resetBtn.type = "button";
      tools.appendChild(resetBtn);
    }
    if (BACKUP) { buildBackupTools(tools); }
    rail.appendChild(tools);

    document.body.appendChild(rail);
    return rail;
  }

  function buildBars() {
    var idx = pageIndex();
    var me = idx >= 0 ? SITE.pages[idx] : null;

    var bar = make("header", "topbar");
    var menu = make("button", "tb-btn", icon(0x2630));
    menu.type = "button";
    menu.setAttribute("aria-label", "Open the guide menu");
    menu.addEventListener("click", function () { openDrawer("nav"); });
    var title = make("a", "tb-title", me ? pageName(me) : document.title);
    title.href = "#";
    title.addEventListener("click", function (ev) { ev.preventDefault(); window.scrollTo(0, 0); });
    var guide = make("button", "tb-btn", icon(0x1F4CD));
    guide.type = "button";
    guide.setAttribute("aria-label", "Open the section guide");
    guide.addEventListener("click", function () { openDrawer("rail"); });
    bar.appendChild(menu);
    bar.appendChild(title);
    bar.appendChild(guide);
    document.body.insertBefore(bar, document.body.firstChild);

    var read = make("div", "readbar");
    read.appendChild(make("i"));
    document.body.appendChild(read);
    shell.readbar = read.firstChild;

    var fabs = make("div", "fabs");
    var railFab = make("button", "fab fab-rail", icon(0x1F4CD));
    railFab.type = "button";
    railFab.title = "Section guide";
    railFab.setAttribute("aria-label", "Open the section guide");
    railFab.addEventListener("click", function () { openDrawer("rail"); });
    var topFab = make("button", "fab fab-top", icon(0x2191));
    topFab.type = "button";
    topFab.title = "Back to top";
    topFab.setAttribute("aria-label", "Back to top");
    topFab.addEventListener("click", function () { window.scrollTo(0, 0); });
    fabs.appendChild(topFab);
    fabs.appendChild(railFab);
    document.body.appendChild(fabs);
    shell.topFab = topFab;

    var scrim = make("div", "scrim");
    scrim.addEventListener("click", closeDrawers);
    document.body.appendChild(scrim);
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") { closeDrawers(); } });

    /* previous and next guide at the end of the page */
    var main = document.querySelector("main");
    if (main && idx >= 0) {
      var prev = SITE.pages[idx - 1];
      var next = SITE.pages[idx + 1];
      if (prev || next) {
        var nav = make("nav", "pager-end");
        nav.setAttribute("aria-label", "Previous and next guide");
        [[prev, "prev", "Previous", ZH.prev], [next, "next", "Next", ZH.next]].forEach(function (d) {
          if (!d[0]) { nav.appendChild(make("span")); return; }
          var a = make("a", d[1]);
          a.href = siteUrl(d[0].file);
          a.appendChild(glossed("small", "", (d[1] === "prev" ? icon(0x2190) + " " : "") + d[2] + (d[1] === "next" ? " " + icon(0x2192) : ""), d[3]));
          a.appendChild(make("span", "", pageName(d[0])));
          nav.appendChild(a);
        });
        main.appendChild(nav);
      }
    }

    /* rights note, on every page because the pages are also a public website */
    if (main) {
      var note = make("footer", "site-note");
      note.innerHTML = "<p>Unofficial study archive, not affiliated with or endorsed by NTU. " +
        "The course materials are included with permission; NTU and the respective authors keep all rights in them. " +
        "Original text is CC BY 4.0, code is MIT: <a href=\"" + NOTICE_URL + "\">rights and licenses</a>.</p>" +
        "<p class=\"zh-line\">" +
        "&#x975E;&#x5B98;&#x65B9;&#x5B66;&#x4E60;&#x5F52;&#x6863;&#xFF0C;&#x4E0E; NTU &#x65E0;" +
        "&#x96B6;&#x5C5E;&#x5173;&#x7CFB;&#xFF0C;&#x4E5F;&#x672A;&#x83B7;&#x5176;&#x80CC;&#x4E66;" +
        "&#x3002;&#x8BFE;&#x7A0B;&#x8D44;&#x6599;&#x7ECF;&#x8BB8;&#x53EF;&#x6536;&#x5F55;&#xFF0C;" +
        "NTU &#x53CA;&#x5404;&#x4F5C;&#x8005;&#x4FDD;&#x7559;&#x5168;&#x90E8;&#x6743;&#x5229;" +
        "&#xFF1B;&#x539F;&#x521B;&#x6587;&#x5B57;&#x91C7;&#x7528; CC BY 4.0&#xFF0C;&#x4EE3;" +
        "&#x7801;&#x91C7;&#x7528; MIT&#x3002;" + "</p>";
      main.appendChild(note);
    }
  }

  function openDrawer(which) {
    document.body.classList.remove("open-nav", "open-rail");
    document.body.classList.add("open-" + which);
    var panel = document.getElementById(which === "nav" ? "side" : "rail");
    var first = panel && panel.querySelector("a, button");
    if (first) { first.focus({ preventScroll: true }); }
  }

  function closeDrawers() {
    document.body.classList.remove("open-nav", "open-rail");
  }

  /* ---------- current section and block ---------- */

  var activeId = null;
  var activeBlock = null;

  function setActiveSection(id) {
    if (id === activeId) { return; }
    activeId = id;
    Object.keys(shell.tocLinks).forEach(function (k) { shell.tocLinks[k].classList.toggle("on", k === id); });
    var link = shell.tocLinks[id];
    if (link && shell.tocBox) {
      /* keep the current entry visible inside the sidebar without moving the page */
      var box = shell.tocBox;
      var top = link.offsetTop - box.offsetTop;
      if (top < box.scrollTop + 40 || top > box.scrollTop + box.clientHeight - 60) {
        box.scrollTop = Math.max(0, top - box.clientHeight / 3);
      }
    }
    var anyBlocks = false;
    shell.railSecs.forEach(function (s) { s.el.hidden = s.id !== id; if (s.id === id && !s.empty) { anyBlocks = true; } });
    if (shell.hereCard) { shell.hereCard.hidden = !anyBlocks; }
    var anyRecall = false;
    shell.recallSecs.forEach(function (s) { s.el.hidden = s.id !== id; if (s.id === id) { anyRecall = true; } });
    if (shell.recallCard) { shell.recallCard.hidden = !anyRecall; }
  }

  function trackScroll(sections) {
    var ticking = false;
    function update() {
      ticking = false;
      var cur = sections.length ? sections[0] : null;
      for (var i = 0; i < sections.length; i += 1) {
        if (sections[i].head.getBoundingClientRect().top <= ACTIVE_LINE) { cur = sections[i]; } else { break; }
      }
      if (cur) {
        setActiveSection(cur.id);
        var line = window.innerHeight * 0.4;
        var blk = null;
        /* a block folded away by the exam-only view has no box (offsetParent null) and is skipped */
        cur.blocks.forEach(function (b) { if (b.node.offsetParent !== null && b.node.getBoundingClientRect().top <= line) { blk = b.node.id; } });
        if (blk !== activeBlock) {
          if (activeBlock && shell.blockLinks[activeBlock]) { shell.blockLinks[activeBlock].a.classList.remove("on"); }
          if (blk && shell.blockLinks[blk]) { shell.blockLinks[blk].a.classList.add("on"); }
          activeBlock = blk;
        }
      }
      var doc = document.documentElement;
      var span = doc.scrollHeight - window.innerHeight;
      if (shell.readbar) { shell.readbar.style.width = (span > 0 ? Math.min(100, 100 * window.scrollY / span) : 0) + "%"; }
      if (shell.topFab) { shell.topFab.classList.toggle("show", window.scrollY > BACK_TOP_AFTER); }
    }
    function request() {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    /* a link chosen in a drawer closes the drawer */
    document.addEventListener("click", function (ev) {
      var a = ev.target.closest && ev.target.closest(".side a[href^='#'], .rail a[href^='#']");
      if (a) { closeDrawers(); }
    });
    /* a drawer left open is closed when its panel docks */
    [RAIL_DOCKED, SIDE_DOCKED].forEach(function (q) {
      var mq = window.matchMedia ? window.matchMedia(q) : null;
      if (mq && mq.addEventListener) { mq.addEventListener("change", closeDrawers); }
    });
    update();
  }

  /* ---------- animated diagrams: run only while visible ---------- */

  function initFlowDiagrams() {
    var svgs = [];
    document.querySelectorAll("svg .flow, svg [data-flow]").forEach(function (p) {
      var svg = p.closest("svg");
      if (svg && svgs.indexOf(svg) < 0) { svgs.push(svg); }
    });
    if (!svgs.length) { return; }
    if (!("IntersectionObserver" in window)) {
      svgs.forEach(function (svg) { svg.classList.add("on-screen"); });
      return;
    }
    var watch = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.target.classList.toggle("on-screen", en.isIntersecting); });
    }, { rootMargin: "80px 0px" });
    svgs.forEach(function (svg) { watch.observe(svg); });
  }

  /* ---------- final exam levels ----------
     Markup contract (see README, "Final exam marks"):
       <h2 id data-exam="core|high|med|low|out|none" data-exam-ev="3/3 finals" data-exam-ref="../exam-prep/exam-focus.html#row">
       <span class="xb" data-lvl="core"></span>   a static badge, filled here
       class="x-must" data-exam-ev="..."           a must-know block or list item
       .exam-card .xc-level                        filled with this page's level from assets/pages.js
     Sections rated low or out fold away in the exam-only view (CSS only, scores unchanged). */

  var LEVELS = {
    core: { en: "Core", zh: zh(0x5FC5, 0x8003) },
    high: { en: "High", zh: zh(0x5E38, 0x8003) },
    med: { en: "Medium", zh: zh(0x53EF, 0x80FD, 0x8003) },
    low: { en: "Low", zh: zh(0x4F4E, 0x4F18, 0x5148) },
    out: { en: "Not tested", zh: zh(0x4E0D, 0x8003) }
  };
  var FOLD_LEVELS = ["low", "out"];
  var ZH_EXAM = {
    must: zh(0x5FC5, 0x4F1A),
    view: zh(0x53EA, 0x770B, 0x8003, 0x70B9),
    folded: zh(0x5DF2, 0x6298, 0x53E0),
    open: zh(0x5C55, 0x5F00)
  };

  /* A level badge: the label with its gloss, then the evidence; a link when ref is given. */
  function levelBadge(level, ev, ref) {
    var L = LEVELS[level];
    if (!L) { return null; }
    var b = make(ref ? "a" : "span", "xb xb-" + level);
    if (ref) { b.href = ref; }
    b.appendChild(glossed("span", "xl", L.en, L.zh));
    if (ev) { b.appendChild(make("span", "xe", ev)); }
    b.title = "Final exam: " + L.en + (ev ? ". Evidence: " + ev : "") + (ref ? ". Click for the evidence." : "");
    return b;
  }

  function pageExam(p) { return p && p.exam && LEVELS[p.exam.level] ? p.exam : null; }

  function examSectionOf(sections, el) {
    for (var i = sections.length - 1; i >= 0; i -= 1) {
      var h = sections[i].head;
      if (h === el || (h.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)) { return sections[i]; }
    }
    return null;
  }

  function initExam(sections, main) {
    /* static badges anywhere on the page (exam-focus tables, index legend) */
    document.querySelectorAll("span.xb[data-lvl]").forEach(function (s) {
      var b = levelBadge(s.getAttribute("data-lvl"), s.getAttribute("data-exam-ev") || "", "");
      if (b) { s.replaceWith(b); }
    });

    /* guide switcher dots and index cards, from the manifest */
    SITE.pages.forEach(function (p) {
      var ex = pageExam(p);
      if (!ex) { return; }
      document.querySelectorAll(".guides a[href='" + siteUrl(p.file) + "']").forEach(function (a) {
        a.classList.add("x-" + ex.level);
        a.title += " (final exam: " + LEVELS[ex.level].en + ")";
      });
      if (main) {
        main.querySelectorAll(".map a[href='" + siteUrl(p.file) + "']").forEach(function (a) {
          a.insertBefore(levelBadge(ex.level, ex.ev, ""), a.firstChild);
        });
      }
    });

    /* this chapter's exam card */
    var me = pageExam(SITE.pages[pageIndex()]);
    document.querySelectorAll(".exam-card .xc-level").forEach(function (slot) {
      if (me) { slot.appendChild(levelBadge(me.level, me.ev, me.ref ? siteUrl(me.ref) : "")); }
    });

    if (!main) { return; }
    var rated = sections.filter(function (s) { return LEVELS[s.head.getAttribute("data-exam")]; });

    /* one legend at the foot of the sidebar for the dots of both lists, naming only the levels
       that appear on this page */
    var used = {};
    SITE.pages.forEach(function (p) {
      var ex = pageExam(p);
      if (ex && (ex.level === "core" || ex.level === "high")) { used[ex.level] = true; }
    });
    rated.forEach(function (s) { used[s.head.getAttribute("data-exam")] = true; });
    var side = document.getElementById("side");
    var levels = Object.keys(LEVELS).filter(function (k) { return used[k]; });
    if (side && levels.length) {
      var key = make("div", "side-key");
      key.setAttribute("aria-label", "Final-exam level dots");
      levels.forEach(function (k) {
        var sp = make("span");
        sp.appendChild(make("span", "xd xd-" + k));
        sp.appendChild(document.createTextNode(LEVELS[k].en));
        key.appendChild(sp);
      });
      side.appendChild(key);
    }
    if (!rated.length) { return; }

    /* section badges: heading, table of contents, rail title, exam map entry */
    var foldable = [];
    rated.forEach(function (s) {
      var h = s.head;
      var level = h.getAttribute("data-exam");
      var ev = h.getAttribute("data-exam-ev") || "";
      var ref = h.getAttribute("data-exam-ref") || "";
      s.exam = level;
      h.classList.add("x-head");
      h.appendChild(levelBadge(level, ev, ref));
      var link = shell.tocLinks[s.id];
      if (link) {
        var ic = link.querySelector(".ic");
        var d = make("span", "xd xd-" + level);
        d.title = "Final exam: " + LEVELS[level].en;
        ic.textContent = "";
        ic.appendChild(d);
        link.classList.add("x-" + level);
      }
      shell.railSecs.forEach(function (r) {
        if (r.id !== s.id) { return; }
        var t = r.el.querySelector(".r-title");
        if (t) { t.insertAdjacentElement("afterend", levelBadge(level, ev, "")); }
      });
      main.querySelectorAll(".map a[href='#" + s.id + "']").forEach(function (a) {
        a.insertBefore(levelBadge(level, ev, ""), a.firstChild);
      });
      if (FOLD_LEVELS.indexOf(level) >= 0 && h.parentElement === main) { foldable.push(s); }
    });

    /* must-know marks: a line above a block, or a pill inside a list item or table row */
    main.querySelectorAll(".x-must").forEach(function (el) {
      var ev = el.getAttribute("data-exam-ev") || "";
      var pill = glossed("span", "xm", icon(0x2605) + " Must know", ZH_EXAM.must);
      if (ev) { pill.appendChild(make("small", "", ev)); pill.title = "Evidence: " + ev; }
      if (/^(LI|TR|TD|P|H3|H4|DT|DD)$/.test(el.tagName)) {
        var host = el.tagName === "TR" ? el.firstElementChild : el;
        if (host) { host.insertBefore(pill, host.firstChild); }
      } else {
        var line = make("div", "xm-line");
        line.appendChild(pill);
        el.parentNode.insertBefore(line, el);
      }
    });

    if (!foldable.length) { return; }

    /* exam-only view: low and not-tested sections fold to their heading */
    foldable.forEach(function (s) {
      var n = s.head.nextElementSibling;
      while (n && !(n.matches("h2[id]") || n.matches("nav.pager-end"))) {
        n.classList.add("x-fold");
        n.setAttribute("data-xsec", s.id);
        n = n.nextElementSibling;
      }
      var btn = make("button", "x-open");
      btn.type = "button";
      btn.appendChild(glossed("span", "", "Folded in the exam-only view: show", ZH_EXAM.folded));
      btn.addEventListener("click", function () { openSection(s, !s.head.classList.contains("x-opened")); });
      s.head.appendChild(btn); /* inside the heading, so "h2 + .lede" still matches */
      s.foldBtn = btn;
    });

    function openSection(s, on) {
      s.head.classList.toggle("x-opened", on);
      main.querySelectorAll(".x-fold[data-xsec='" + s.id + "']").forEach(function (n) { n.classList.toggle("x-opened", on); });
      s.foldBtn.firstChild.firstChild.textContent = on ? "Opened in the exam-only view: fold again" : "Folded in the exam-only view: show";
      s.foldBtn.firstChild.lastChild.textContent = on ? ZH_EXAM.open : ZH_EXAM.folded;
      /* the ResizeObserver fits formulas as they appear; without it, refit by hand */
      if (on && !window.ResizeObserver) { refitAll(); }
    }

    /* a link into a folded section opens it first */
    function reveal(id) {
      var el = id && document.getElementById(id);
      if (!el || !document.body.classList.contains("exam-only")) { return; }
      var s = examSectionOf(foldable, el);
      if (s && examSectionOf(sections, el) === s && !s.head.classList.contains("x-opened")) { openSection(s, true); }
    }
    document.addEventListener("click", function (ev) {
      var a = ev.target.closest && ev.target.closest("a[href^='#']");
      if (a) { reveal(safeDecode(a.getAttribute("href").slice(1))); }
    }, true);
    window.addEventListener("hashchange", function () { reveal(safeDecode(location.hash.slice(1))); });

    var tools = document.querySelector(".rail .r-tools");
    var viewBtn = make("button", "btn");
    viewBtn.id = "exam-only-toggle";
    viewBtn.type = "button";
    function apply(on) {
      document.body.classList.toggle("exam-only", on);
      viewBtn.textContent = on ? "Show every section" : "Exam-only view";
      viewBtn.appendChild(make("span", "zh", ZH_EXAM.view));
      viewBtn.setAttribute("aria-pressed", on ? "true" : "false");
      /* turning the view on folds every low and not-tested section again */
      if (on) { foldable.forEach(function (s) { if (s.head.classList.contains("x-opened")) { openSection(s, false); } }); }
      if (!on && !window.ResizeObserver) { refitAll(); }
    }
    viewBtn.addEventListener("click", function () {
      var on = !document.body.classList.contains("exam-only");
      save("exam-only", on);
      apply(on);
    });
    if (tools) { tools.insertBefore(viewBtn, tools.querySelector("h4").nextSibling); }
    apply(load("exam-only", false));
    reveal(safeDecode(location.hash.slice(1)));
  }

  /* ---------- Chinese gloss toggle ---------- */

  function initZhToggle() {
    var btn = document.getElementById("zh-toggle");
    if (!btn) { return; }
    function apply(hidden) {
      document.body.classList.toggle("no-zh", hidden);
      btn.textContent = hidden ? "Show Chinese notes" : "Hide Chinese notes";
    }
    apply(load("no-zh", false));
    btn.addEventListener("click", function () {
      var hidden = !document.body.classList.contains("no-zh");
      save("no-zh", hidden);
      apply(hidden);
    });
  }

  /* ---------- worked examples: reveal one step at a time ---------- */

  var workedAll = [];

  function initWorked(box) {
    var steps = Array.prototype.slice.call(box.querySelectorAll(":scope > .step"));
    if (!steps.length) { return; }
    steps.forEach(function (s, i) {
      var h = s.querySelector("h5");
      if (h) {
        var n = document.createElement("span");
        n.className = "n";
        n.textContent = String(i + 1);
        h.insertBefore(n, h.firstChild);
      }
    });

    var ctrl = document.createElement("div");
    ctrl.className = "ctrl";
    var next = document.createElement("button");
    next.className = "btn pri";
    var all = document.createElement("button");
    all.className = "btn";
    all.textContent = "Show all";
    var reset = document.createElement("button");
    reset.className = "btn";
    reset.textContent = "Hide";
    var prog = document.createElement("span");
    prog.className = "prog";
    ctrl.appendChild(next);
    ctrl.appendChild(all);
    ctrl.appendChild(reset);
    ctrl.appendChild(prog);
    box.appendChild(ctrl);

    var shown = 0;
    function update() {
      steps.forEach(function (s, i) { s.classList.toggle("shown", i < shown); });
      next.textContent = shown === 0 ? "Try first, then show step 1" : "Next step";
      next.disabled = shown >= steps.length;
      all.disabled = shown >= steps.length;
      reset.disabled = shown === 0;
      prog.textContent = shown + " / " + steps.length + " steps";
    }
    next.addEventListener("click", function () { shown = Math.min(shown + 1, steps.length); update(); });
    all.addEventListener("click", function () { shown = steps.length; update(); });
    reset.addEventListener("click", function () { shown = 0; update(); });
    update();
    workedAll.push({
      open: function () { return shown >= steps.length; },
      set: function (on) { shown = on ? steps.length : 0; update(); }
    });
  }

  function initStepsToggle() {
    var btn = document.getElementById("steps-toggle");
    if (!btn) { return; }
    function label() {
      var allOpen = workedAll.every(function (w) { return w.open(); });
      btn.textContent = allOpen ? "Hide all steps" : "Show all steps";
      return allOpen;
    }
    btn.addEventListener("click", function () {
      var allOpen = label();
      workedAll.forEach(function (w) { w.set(!allOpen); });
      label();
    });
    document.addEventListener("click", function (ev) {
      if (ev.target.closest && ev.target.closest(".worked .ctrl")) { label(); }
    });
    label();
  }

  /* ---------- scoring ---------- */

  var results = load(page + ":results", {});
  var picks = load(page + ":picks", {});

  function record(qid, correct) {
    if (!qid || has(results, qid)) { return; }
    results[qid] = !!correct;
    save(page + ":results", results);
    updateScore();
  }

  function updateScore() {
    var boxes = document.querySelectorAll(".quiz[data-qid], .fill[data-qid]");
    var total = boxes.length;
    /* count only ids that still exist on the page, so an edited page never shows a stale score */
    var known = Array.prototype.map.call(boxes, function (b) { return b.getAttribute("data-qid"); });
    var answered = Object.keys(results).filter(function (k) { return known.indexOf(k) >= 0; });
    var done = answered.length;
    var right = answered.filter(function (k) { return results[k]; }).length;
    var el = document.getElementById("score");
    if (el) {
      el.innerHTML = "<b>" + right + "</b> correct on first try, " + done + " of " + total + " answered";
    }
    var bar = document.getElementById("score-bar");
    if (bar) { bar.style.width = (total ? (100 * done / total) : 0) + "%"; }
    if (shell.ownPct) { setFraction(shell.ownPct, done, total); }
    if (total) { save(page + ":total", total); }
    updateStatus();
  }

  /* Check marks in the outline and the table of contents, and the missed-question list. */
  function updateStatus() {
    Object.keys(shell.blockLinks).forEach(function (id) {
      var link = shell.blockLinks[id];
      var qid = link.node.getAttribute("data-qid");
      if (!qid) { return; }
      link.a.classList.toggle("st-right", has(results, qid) && results[qid]);
      link.a.classList.toggle("st-wrong", has(results, qid) && !results[qid]);
    });
    Object.keys(shell.tocCounts).forEach(function (id) {
      var c = shell.tocCounts[id];
      var qs = c.section.blocks.filter(function (b) { return b.kind === "check"; });
      var done = qs.filter(function (b) { return has(results, b.node.getAttribute("data-qid")); }).length;
      setFraction(c.el, done, qs.length);
      c.el.classList.toggle("full", done === qs.length);
    });
    var list = document.getElementById("wrong-list");
    if (!list) { return; }
    list.innerHTML = "";
    document.querySelectorAll("main .quiz[data-qid], main .fill[data-qid]").forEach(function (box) {
      var qid = box.getAttribute("data-qid");
      if (!has(results, qid) || results[qid]) { return; }
      var li = make("li");
      var a = make("a", "", cleanLive(box.querySelector(".q-head")) || qid);
      a.href = "#" + box.id;
      var h2 = sectionOf(box);
      if (h2) { a.appendChild(make("small", "", h2)); }
      li.appendChild(a);
      list.appendChild(li);
    });
    if (!list.children.length) { list.appendChild(make("li", "none", "None so far.")); }
    renderMath(list);
  }

  /* Text of an element after KaTeX ran, with each formula turned back into $...$ source
     so it can be rendered again where the text is shown. */
  function cleanLive(el) {
    if (!el) { return ""; }
    var c = el.cloneNode(true);
    c.querySelectorAll(".zh, .zh-line, .tag").forEach(function (x) { x.remove(); });
    c.querySelectorAll(".katex").forEach(function (k) {
      var ann = k.querySelector("annotation");
      k.replaceWith(document.createTextNode(ann ? "$" + ann.textContent + "$" : k.textContent));
    });
    return c.textContent.replace(/\s+/g, " ").trim();
  }

  var sectionNames = [];
  function sectionOf(node) {
    var name = "";
    sectionNames.forEach(function (s) {
      if (s.head.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING) { name = s.short; }
    });
    return name;
  }

  function initReset() {
    var btn = document.getElementById("reset-score");
    if (!btn) { return; }
    btn.addEventListener("click", function () {
      if (!window.confirm("Clear every saved answer on this page?")) { return; }
      clearPage();
      location.reload();
    });
  }

  /* Remove every saved key of this page (answers, typed values, picks, timers). */
  function clearPage() {
    try {
      var prefix = STORE_PREFIX + page + ":", doomed = [], i;
      for (i = 0; i < localStorage.length; i += 1) {
        if (localStorage.key(i).indexOf(prefix) === 0) { doomed.push(localStorage.key(i)); }
      }
      doomed.forEach(function (k) { localStorage.removeItem(k); });
    } catch (e) { /* storage is a convenience only */ }
  }

  /* ---------- whole-site progress backup ---------- */

  /* Every guide page and the Exam Trainer keep their progress in one browser store; the Tools
     card saves all of it to one JSON file, restores such a file, or clears it. The key
     prefixes, file name and format tag come from STUDY_SITE.backup (assets/pages.js). */
  function isBackupKey(k) {
    return typeof k === "string" && BACKUP.prefixes.some(function (p) { return k.indexOf(p) === 0; });
  }

  function backupKeys() {
    var out = [], i;
    try {
      for (i = 0; i < localStorage.length; i += 1) {
        if (isBackupKey(localStorage.key(i))) { out.push(localStorage.key(i)); }
      }
    } catch (e) { /* storage blocked: nothing to back up */ }
    return out;
  }

  function localDate() {
    var d = new Date();
    function two(n) { return (n < 10 ? "0" : "") + n; }
    return d.getFullYear() + "-" + two(d.getMonth() + 1) + "-" + two(d.getDate());
  }

  function exportAll() {
    var items = {};
    backupKeys().forEach(function (k) { items[k] = localStorage.getItem(k); });
    var data = { app: BACKUP.app, v: BACKUP.version, saved: new Date().toISOString(), items: items };
    var url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: "application/json" }));
    var a = make("a");
    a.href = url;
    a.download = BACKUP.file + "-" + localDate() + ".json";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 500);
  }

  function clearAll() {
    try { backupKeys().forEach(function (k) { localStorage.removeItem(k); }); } catch (e) { /* ignore */ }
  }

  function restoreAll(file) {
    var rd = new FileReader();
    rd.onload = function () {
      var data = null;
      try { data = JSON.parse(rd.result); } catch (e) { data = null; }
      if (!data || data.app !== BACKUP.app || data.v !== BACKUP.version || !data.items || typeof data.items !== "object") {
        window.alert("This file is not an EE7204 progress backup.");
        return;
      }
      var keys = Object.keys(data.items).filter(function (k) { return isBackupKey(k) && typeof data.items[k] === "string"; });
      if (!window.confirm("Replace all saved progress (every guide page and the Exam Trainer) with the backup from " +
        String(data.saved || "an unknown date").slice(0, 10) + " (" + keys.length + " entries)?")) { return; }
      clearAll();
      try { keys.forEach(function (k) { localStorage.setItem(k, data.items[k]); }); } catch (e) { /* ignore */ }
      location.reload();
    };
    rd.readAsText(file);
  }

  function buildBackupTools(tools) {
    tools.appendChild(glossed("div", "r-sub", "All progress, every page and the trainer", ZH.allProgress));
    var exp = make("button", "btn", "Back up");
    exp.type = "button";
    exp.title = "Save the progress of every guide page and the Exam Trainer to one JSON file";
    exp.addEventListener("click", exportAll);
    tools.appendChild(exp);
    var imp = make("label", "btn", "Restore");
    imp.title = "Replace all saved progress with a backup file";
    var input = make("input");
    input.type = "file";
    input.accept = "application/json,.json";
    input.hidden = true;
    input.addEventListener("change", function () {
      if (input.files && input.files[0]) { restoreAll(input.files[0]); }
      input.value = "";
    });
    imp.appendChild(input);
    tools.appendChild(imp);
    var clr = make("button", "btn", "Clear all");
    clr.type = "button";
    clr.title = "Delete the saved progress of every guide page and the Exam Trainer";
    clr.addEventListener("click", function () {
      if (!window.confirm("Delete the saved progress of every guide page and the Exam Trainer? Back it up first if you may need it.")) { return; }
      clearAll();
      location.reload();
    });
    tools.appendChild(clr);
  }

  /* ---------- multiple choice ---------- */

  function initQuiz(box) {
    var qid = box.getAttribute("data-qid");
    var opts = Array.prototype.slice.call(box.querySelectorAll(".opts li"));

    function finish(picked) {
      box.classList.add("done");
      opts.forEach(function (li) {
        li.removeAttribute("tabindex");
        if (li.hasAttribute("data-ok")) { li.classList.add("is-ok"); }
      });
      if (picked && !picked.hasAttribute("data-ok")) { picked.classList.add("is-bad"); }
    }

    opts.forEach(function (li) {
      li.setAttribute("tabindex", "0");
      li.setAttribute("role", "button");
      function choose() {
        if (box.classList.contains("done")) { return; }
        var correct = li.hasAttribute("data-ok");
        box.classList.add(correct ? "right" : "wrong");
        finish(li);
        if (qid) {
          picks[qid] = { i: opts.indexOf(li), t: fingerprint(li) };
          save(page + ":picks", picks);
        }
        record(qid, correct);
      }
      li.addEventListener("click", choose);
      li.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); choose(); }
      });
    });

    /* The option picked last time, found by its text so a reordered or edited
       question never highlights the wrong option; null when it cannot be found. */
    function savedPick() {
      if (!has(picks, qid)) { return null; }
      var p = picks[qid];
      if (typeof p === "number") { return opts[p] || null; } /* older saves held the index only */
      if (!p || typeof p.t !== "string") { return null; }
      return opts.filter(function (li) { return fingerprint(li) === p.t; })[0] || null;
    }

    if (has(results, qid)) {
      box.classList.add(results[qid] ? "right" : "wrong");
      /* restore the option that was picked, so a wrong choice stays visible after a reload */
      finish(savedPick());
    }
  }

  function fingerprint(li) {
    return li.textContent.replace(/\s+/g, " ").trim().slice(0, 160);
  }

  /* ---------- fill in the blank (numeric) ---------- */

  /* Minus signs and slashes that phones and Chinese input methods produce:
     U+2212 minus sign, U+2013 en dash, U+FF0D full-width hyphen-minus, U+FF0F full-width solidus.
     Built from char codes so this file stays ASCII. */
  var MINUS_LIKE = new RegExp("[" + String.fromCharCode(0x2212, 0x2013, 0xFF0D) + "]", "g");
  var SLASH_LIKE = new RegExp(String.fromCharCode(0xFF0F), "g");
  var DECIMAL = "[+-]?(?:\\d+\\.?\\d*|\\.\\d+)";
  var FRACTION = new RegExp("^(" + DECIMAL + ")\\s*\\/\\s*(" + DECIMAL + ")$");

  function parseNumber(text) {
    var t = String(text).trim().replace(MINUS_LIKE, "-").replace(SLASH_LIKE, "/");
    t = t.replace(/^([+-])\s+/, "$1");
    if (t === "") { return NaN; }
    var frac = t.match(FRACTION);
    if (frac) { return Number(frac[1]) / Number(frac[2]); }
    return Number(t);
  }

  /* Typed values and the checked/revealed state of every fill block, so a reload restores them. */
  var fills = load(page + ":fills", {});

  function initFill(box) {
    var qid = box.getAttribute("data-qid");
    var inputs = Array.prototype.slice.call(box.querySelectorAll("input[data-ans]"));

    /* state: "checked", "revealed", or null when the boxes were edited after grading */
    function remember(state) {
      if (!qid) { return; }
      fills[qid] = { values: inputs.map(function (inp) { return inp.value; }), state: state };
      save(page + ":fills", fills);
    }

    var ctrl = document.createElement("div");
    ctrl.className = "ctrl";
    var check = document.createElement("button");
    check.className = "btn pri";
    check.textContent = "Check";
    var reveal = document.createElement("button");
    reveal.className = "btn";
    reveal.textContent = "Show answer";
    var msg = document.createElement("span");
    msg.className = "msg";
    ctrl.appendChild(check);
    ctrl.appendChild(reveal);
    ctrl.appendChild(msg);
    var why = box.querySelector(".why");
    box.insertBefore(ctrl, why);

    function grade() {
      var wrong = 0;
      inputs.forEach(function (inp) {
        var ok = Math.abs(parseNumber(inp.value) - parseNumber(inp.getAttribute("data-ans"))) <= NUM_TOLERANCE;
        inp.classList.toggle("ok", ok);
        inp.classList.toggle("bad", !ok);
        if (!ok) { wrong += 1; }
      });
      return wrong;
    }

    function showResult(wrong, restored) {
      box.classList.remove("right", "wrong");
      box.classList.add(wrong === 0 ? "right" : "wrong");
      if (wrong === 0) {
        msg.textContent = restored ? "All correct (restored from your last visit)." : "All correct.";
        box.classList.add("revealed");
      } else {
        msg.textContent = wrong + " entr" + (wrong === 1 ? "y" : "ies") + " to fix. Try again or show the answer.";
      }
    }

    function showAnswer() {
      inputs.forEach(function (inp) {
        inp.value = inp.getAttribute("data-ans");
        inp.classList.remove("bad");
        inp.classList.add("ok");
      });
      box.classList.add("revealed");
      msg.textContent = "";
    }

    check.addEventListener("click", function () {
      /* a half-filled block is not an attempt: no grading, no first-try record */
      var empty = inputs.filter(function (inp) { return inp.value.trim() === ""; });
      if (empty.length) {
        box.classList.remove("right", "wrong");
        msg.textContent = "Fill in every box first.";
        empty[0].focus();
        return;
      }
      var wrong = grade();
      record(qid, wrong === 0);
      remember("checked");
      showResult(wrong, false);
    });

    reveal.addEventListener("click", function () {
      record(qid, false);
      showAnswer();
      remember("revealed");
    });

    inputs.forEach(function (inp) {
      inp.setAttribute("inputmode", "text");
      inp.setAttribute("autocomplete", "off");
      inp.addEventListener("input", function () {
        inp.classList.remove("ok", "bad");
        remember(null);
      });
      /* Enter moves to the next box of this block; on the last box it checks */
      inp.addEventListener("keydown", function (ev) {
        if (ev.key !== "Enter") { return; }
        ev.preventDefault();
        var i = inputs.indexOf(inp);
        if (i < inputs.length - 1) { inputs[i + 1].focus(); } else { check.click(); }
      });
    });

    /* restore what was typed last time, and the grading state that went with it */
    var saved = qid && fills[qid];
    if (saved && saved.values) {
      inputs.forEach(function (inp, i) { if (saved.values[i] !== undefined) { inp.value = saved.values[i]; } });
      if (saved.state === "revealed") { showAnswer(); }
      else if (saved.state === "checked") { showResult(grade(), true); }
    }
  }

  /* ---------- boot ---------- */

  document.addEventListener("DOMContentLoaded", function () {
    var main = document.querySelector("main");
    var sections = main ? collectSections(main) : [];
    /* the shell is built from the TeX source, then rendered together with the page */
    buildSide(sections);
    buildRail(sections);
    buildBars();
    initExam(sections, main);
    renderMath(document.body);
    sectionNames = sections.map(function (s) {
      var t = shell.tocLinks[s.id] && shell.tocLinks[s.id].querySelector(".t");
      return { head: s.head, short: t ? cleanLive(t) : "" };
    });
    initFlowDiagrams();
    initZhToggle();
    initReset();
    document.querySelectorAll(".worked").forEach(initWorked);
    initStepsToggle();
    document.querySelectorAll(".quiz").forEach(initQuiz);
    document.querySelectorAll(".fill").forEach(initFill);
    updateScore();
    trackScroll(sections);
  });

  /* Page scripts may keep their own state under this page's namespace. */
  window.Study = {
    renderTex: renderTex,
    renderMath: renderMath,
    refit: refitAll,
    load: function (key, fallback) { return load(page + ":" + key, fallback); },
    save: function (key, value) { save(page + ":" + key, value); },
    forget: function (key) { try { localStorage.removeItem(STORE_PREFIX + page + ":" + key); } catch (e) { /* ignore */ } }
  };
}());
