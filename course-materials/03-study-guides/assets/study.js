/* Shared behavior for the EE7204 study guides.
   Page contract:
     <body data-page="ch01">        storage namespace for this page
     <aside class="side"> ... <nav id="toc"></nav> ... </aside>
     <main> with <h2 id="..."> sections, .worked, .quiz and .fill blocks
   Expects KaTeX and its auto-render extension to be loaded first. */
(function () {
  "use strict";

  var STORE_PREFIX = "ee7204-study:";
  var NUM_TOLERANCE = 1e-3;

  // Matrix color code shared by every page (keep in sync with study.css).
  var MACROS = {
    "\\cA": "\\textcolor{##c8324b}{#1}",
    "\\cB": "\\textcolor{##c9711a}{#1}",
    "\\cC": "\\textcolor{##1f8a70}{#1}",
    "\\cD": "\\textcolor{##6b4fbb}{#1}",
    "\\cX": "\\textcolor{##1d5fd0}{#1}",
    "\\bm": "\\begin{bmatrix}#1\\end{bmatrix}"
  };

  var page = document.body.getAttribute("data-page") || location.pathname;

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

  /* ---------- math ---------- */

  function renderMath(root) {
    if (!window.renderMathInElement) { return; }
    window.renderMathInElement(root, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false }
      ],
      macros: MACROS,
      throwOnError: false
    });
  }

  function renderTex(tex, el, display) {
    if (!window.katex) { el.textContent = tex; return; }
    window.katex.render(tex, el, { displayMode: !!display, macros: MACROS, throwOnError: false });
  }

  /* ---------- sidebar: table of contents and scroll spy ---------- */

  function buildToc() {
    var nav = document.getElementById("toc");
    if (!nav) { return; }
    var list = document.createElement("ol");
    var links = {};
    document.querySelectorAll("main h2[id]").forEach(function (h) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = h.getAttribute("data-toc") || h.textContent;
      li.appendChild(a);
      list.appendChild(li);
      links[h.id] = a;
    });
    nav.appendChild(list);

    if (!("IntersectionObserver" in window)) { return; }
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) { return; }
        Object.keys(links).forEach(function (id) { links[id].classList.remove("on"); });
        links[en.target.id].classList.add("on");
      });
    }, { rootMargin: "0px 0px -75% 0px" });
    document.querySelectorAll("main h2[id]").forEach(function (h) { spy.observe(h); });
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
  }

  /* ---------- scoring ---------- */

  var results = load(page + ":results", {});
  var picks = load(page + ":picks", {});

  function record(qid, correct) {
    if (!qid || Object.prototype.hasOwnProperty.call(results, qid)) { return; }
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
  }

  function initReset() {
    var btn = document.getElementById("reset-score");
    if (!btn) { return; }
    btn.addEventListener("click", function () {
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
      if (!Object.prototype.hasOwnProperty.call(picks, qid)) { return null; }
      var p = picks[qid];
      if (typeof p === "number") { return opts[p] || null; } /* older saves held the index only */
      if (!p || typeof p.t !== "string") { return null; }
      return opts.filter(function (li) { return fingerprint(li) === p.t; })[0] || null;
    }

    if (Object.prototype.hasOwnProperty.call(results, qid)) {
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
    renderMath(document.body);
    buildToc();
    initFlowDiagrams();
    initZhToggle();
    initReset();
    document.querySelectorAll(".worked").forEach(initWorked);
    document.querySelectorAll(".quiz").forEach(initQuiz);
    document.querySelectorAll(".fill").forEach(initFill);
    updateScore();
  });

  /* Page scripts may keep their own state under this page's namespace. */
  window.Study = {
    renderTex: renderTex,
    renderMath: renderMath,
    load: function (key, fallback) { return load(page + ":" + key, fallback); },
    save: function (key, value) { save(page + ":" + key, value); },
    forget: function (key) { try { localStorage.removeItem(STORE_PREFIX + page + ":" + key); } catch (e) { /* ignore */ } }
  };
}());
