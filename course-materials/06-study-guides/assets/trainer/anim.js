/* EE7204 Exam Trainer: animation player and the 2D templates. ASCII only.
   A step (or a problem) may carry anim: { type, title, params }. The player shows a
   stage, a caption per frame (params.frames[i].note, Chinese allowed, math as $...$)
   and controls (restart, back, play or pause, forward, frame dots).

   Templates register with TRAINER_ANIM.register(name, { three: bool, setup(stage, params, api) })
   and setup returns { frames: n, show(i), tick(dt)?, resize()?, destroy()? }.
   2D templates here:
     derive  derivation ladder: frames [{tex, note}], earlier lines stay dimmed
     plot    time responses: { t:[a,b], y:[lo,hi], curves:[{f, tex, color, dash}], frames:[{show:[i..], note, marker}] }
     splane  poles and zeros: { re:[a,b], im:[c,d], frames:[{poles:[[re,im]..], zeros:[..], note}] }
   3D templates live in anim3d.js; the three.js bundle is loaded on first use. */
(function () {
  "use strict";

  var CFG = {
    dwellMs: 3200,
    threeSrc: "../assets/third-party/three/three-bundle.min.js",
    plotPad: { l: 44, r: 14, t: 12, b: 28 },
    samples: 240,
    colors: { A: "#c8324b", B: "#c9711a", C: "#1f8a70", D: "#6b4fbb", X: "#1d5fd0", K: "#14213d", M: "#8a97ab" }
  };
  var NS = "http://www.w3.org/2000/svg";
  var TEMPLATES = {};
  var threeLoading = null;

  function col(c) { return CFG.colors[c] || c || CFG.colors.X; }
  function svgEl(tag, attrs) {
    var e = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    return e;
  }
  function loadThree() {
    if (window.THREE) { return Promise.resolve(window.THREE); }
    if (threeLoading) { return threeLoading; }
    threeLoading = new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = CFG.threeSrc;
      s.onload = function () { res(window.THREE); };
      s.onerror = function () { threeLoading = null; rej(new Error("three.js bundle not found")); };
      document.head.appendChild(s);
    });
    return threeLoading;
  }

  function mount(host, spec, env) {
    var def = TEMPLATES[spec.type];
    var ui = env.ui;
    host.innerHTML =
      "<div class=\"an\"><div class=\"an-stage\"></div><div class=\"an-cap\"></div>" +
      "<div class=\"an-ctl\">" +
      "<button type=\"button\" data-a=\"first\" title=\"" + ui("animFirst") + "\">" + ui("icoFirst") + "</button>" +
      "<button type=\"button\" data-a=\"prev\" title=\"" + ui("animPrev") + "\">" + ui("icoPrev") + "</button>" +
      "<button type=\"button\" data-a=\"play\" class=\"pl\" title=\"" + ui("animPlay") + "\">" + ui("icoPlay") + "</button>" +
      "<button type=\"button\" data-a=\"next\" title=\"" + ui("animNext") + "\">" + ui("icoNext") + "</button>" +
      "<span class=\"an-dots\"></span><span class=\"an-hint\"></span></div></div>";
    var stage = host.querySelector(".an-stage");
    var cap = host.querySelector(".an-cap");
    var dots = host.querySelector(".an-dots");
    var playBtn = host.querySelector("[data-a=play]");
    var frames = (spec.params && spec.params.frames) || [];
    var inst = null, i = 0, playing = false, timer = 0, raf = 0, last = 0, dead = false;
    if (!def) { stage.textContent = "unknown animation: " + spec.type; return { destroy: function () {} }; }

    function showFrame(k) {
      if (!inst) { return; }
      i = Math.max(0, Math.min(inst.frames - 1, k));
      inst.show(i);
      var f = frames[i] || {};
      cap.innerHTML = f.note || "";
      env.renderMath(cap);
      Array.prototype.forEach.call(dots.children, function (d, j) { d.classList.toggle("on", j === i); d.classList.toggle("past", j < i); });
    }
    function setPlay(on) {
      playing = on;
      playBtn.innerHTML = on ? ui("icoPause") : ui("icoPlay");
      playBtn.title = on ? ui("animPause") : ui("animPlay");
      clearTimeout(timer);
      if (on) { schedule(); }
    }
    function schedule() {
      clearTimeout(timer);
      var f = frames[i] || {};
      timer = setTimeout(function () {
        if (!playing || dead) { return; }
        if (i < inst.frames - 1) { showFrame(i + 1); schedule(); } else { setPlay(false); }
      }, f.ms || (spec.params && spec.params.dwell) || CFG.dwellMs);
    }
    function loop(t) {
      if (dead) { return; }
      var dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
      last = t;
      if (inst && inst.tick) { inst.tick(dt); }
      raf = requestAnimationFrame(loop);
    }
    function start() {
      if (dead) { return; }
      inst = def.setup(stage, spec.params || {}, { renderMath: env.renderMath, color: col, THREE: window.THREE, ui: ui });
      dots.innerHTML = "";
      for (var k = 0; k < inst.frames; k += 1) {
        var d = document.createElement("button");
        d.type = "button";
        d.className = "dot";
        d.setAttribute("data-f", String(k));
        d.setAttribute("aria-label", String(k + 1));
        dots.appendChild(d);
      }
      host.querySelector(".an-hint").textContent = def.three ? ui("animDragHint") : "";
      showFrame(0);
      if (inst.tick) { raf = requestAnimationFrame(loop); }
    }
    host.querySelector(".an-ctl").addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b || !inst) { return; }
      var a = b.getAttribute("data-a");
      if (b.hasAttribute("data-f")) { setPlay(false); showFrame(+b.getAttribute("data-f")); return; }
      if (a === "first") { setPlay(false); showFrame(0); }
      if (a === "prev") { setPlay(false); showFrame(i - 1); }
      if (a === "next") { setPlay(false); showFrame(i + 1); }
      if (a === "play") {
        if (!playing && i >= inst.frames - 1) { showFrame(0); }
        setPlay(!playing);
      }
    });
    var ro = null;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(function () { if (inst && inst.resize) { inst.resize(); } });
      ro.observe(stage);
    }
    if (def.three) {
      stage.innerHTML = "<div class=\"an-load\">" + ui("animLoading") + "</div>";
      loadThree().then(function () { stage.innerHTML = ""; start(); }, function () { stage.innerHTML = "<div class=\"an-load\">" + ui("animFail") + "</div>"; });
    } else {
      start();
    }
    return {
      destroy: function () {
        dead = true;
        clearTimeout(timer);
        cancelAnimationFrame(raf);
        if (ro) { ro.disconnect(); }
        if (inst && inst.destroy) { inst.destroy(); }
      }
    };
  }

  /* ---------- derive: derivation ladder ---------- */
  TEMPLATES.derive = {
    setup: function (stage, P, api) {
      var wrap = document.createElement("div");
      wrap.className = "dv-ladder";
      (P.frames || []).forEach(function (f, k) {
        var row = document.createElement("div");
        row.className = "dv-row";
        row.innerHTML = "<span class=\"dv-n\">" + (k + 1) + "</span><div class=\"dv-tex\">" + (f.tex || "") + "</div>";
        wrap.appendChild(row);
      });
      stage.appendChild(wrap);
      api.renderMath(wrap);
      var rows = Array.prototype.slice.call(wrap.children);
      return {
        frames: rows.length,
        show: function (i) {
          rows.forEach(function (r, k) {
            r.classList.toggle("vis", k <= i);
            r.classList.toggle("cur", k === i);
          });
          var c = rows[i];
          if (c) { wrap.scrollTop = Math.max(0, c.offsetTop - wrap.clientHeight + c.offsetHeight + 8); }
        }
      };
    }
  };

  /* ---------- plot: time responses ---------- */
  TEMPLATES.plot = {
    setup: function (stage, P, api) {
      var box = document.createElement("div");
      box.className = "pl-box";
      stage.appendChild(box);
      var leg = document.createElement("div");
      leg.className = "pl-leg";
      stage.appendChild(leg);
      var t0 = P.t[0], t1 = P.t[1], y0 = P.y[0], y1 = P.y[1];
      var svg, paths = [], marker = null, W = 0, H = 0, cur = 0, tm = 0;
      function sx(t) { return CFG.plotPad.l + (t - t0) / (t1 - t0) * (W - CFG.plotPad.l - CFG.plotPad.r); }
      function sy(y) { return CFG.plotPad.t + (y1 - y) / (y1 - y0) * (H - CFG.plotPad.t - CFG.plotPad.b); }
      function build() {
        box.innerHTML = "";
        W = box.clientWidth || 420; H = box.clientHeight || 240;
        svg = svgEl("svg", { width: W, height: H, "class": "pl-svg" });
        var g = svgEl("g", { "class": "pl-axes" });
        var ticks = P.ticks || 5;
        for (var k = 0; k <= ticks; k += 1) {
          var tv = t0 + (t1 - t0) * k / ticks;
          g.appendChild(svgEl("line", { x1: sx(tv), x2: sx(tv), y1: sy(y0), y2: sy(y1), "class": "pl-grid" }));
          var tl = svgEl("text", { x: sx(tv), y: H - 8, "class": "pl-tl", "text-anchor": "middle" });
          tl.textContent = String(+tv.toFixed(2));
          g.appendChild(tl);
        }
        var yt = P.yticks || [y0, 0, y1];
        yt.forEach(function (yv) {
          g.appendChild(svgEl("line", { x1: sx(t0), x2: sx(t1), y1: sy(yv), y2: sy(yv), "class": yv === 0 ? "pl-zero" : "pl-grid" }));
          var yl = svgEl("text", { x: CFG.plotPad.l - 6, y: sy(yv) + 4, "class": "pl-tl", "text-anchor": "end" });
          yl.textContent = String(+(+yv).toFixed(2));
          g.appendChild(yl);
        });
        var xl = svgEl("text", { x: W - CFG.plotPad.r, y: H - 8, "class": "pl-tl ax", "text-anchor": "end" });
        xl.textContent = P.xlabel || "t";
        g.appendChild(xl);
        svg.appendChild(g);
        paths = (P.curves || []).map(function (c) {
          var d = "";
          for (var s = 0; s <= CFG.samples; s += 1) {
            var t = t0 + (t1 - t0) * s / CFG.samples;
            var v = c.f(t);
            if (!isFinite(v)) { continue; }
            v = Math.max(y0 - (y1 - y0), Math.min(y1 + (y1 - y0), v));
            d += (d ? " L" : "M") + sx(t).toFixed(1) + " " + sy(v).toFixed(1);
          }
          var p = svgEl("path", { d: d, "class": "pl-curve", stroke: api.color(c.color), "stroke-dasharray": c.dash ? "6 5" : "" });
          svg.appendChild(p);
          return p;
        });
        var clip = svgEl("clipPath", { id: "plc" + Math.random().toString(36).slice(2) });
        clip.appendChild(svgEl("rect", { x: CFG.plotPad.l, y: 0, width: W - CFG.plotPad.l - CFG.plotPad.r, height: H }));
        svg.insertBefore(clip, svg.firstChild);
        paths.forEach(function (p) { p.setAttribute("clip-path", "url(#" + clip.id + ")"); });
        marker = svgEl("circle", { r: 5, "class": "pl-mk" });
        svg.appendChild(marker);
        box.appendChild(svg);
        leg.innerHTML = (P.curves || []).map(function (c, k) {
          return "<span class=\"pl-li\" data-k=\"" + k + "\"><i style=\"background:" + api.color(c.color) + "\"></i>" + (c.tex || "") + "</span>";
        }).join("");
        api.renderMath(leg);
      }
      function show(i) {
        cur = i;
        var f = (P.frames || [])[i] || {};
        var vis = f.show || [];
        paths.forEach(function (p, k) {
          var on = vis.indexOf(k) >= 0;
          var len = p.getTotalLength ? p.getTotalLength() : 1000;
          p.style.transition = "none";
          p.style.strokeDasharray = (P.curves[k].dash ? "6 5" : len + " " + len);
          if (!P.curves[k].dash) { p.style.strokeDashoffset = on ? String(len) : String(len); }
          p.style.opacity = on ? "1" : "0";
          if (on && !P.curves[k].dash) {
            p.getBoundingClientRect();
            p.style.transition = "stroke-dashoffset 1.4s ease";
            p.style.strokeDashoffset = "0";
          }
        });
        Array.prototype.forEach.call(leg.children, function (li) { li.classList.toggle("off", vis.indexOf(+li.getAttribute("data-k")) < 0); });
        tm = 0;
        marker.style.display = f.marker != null ? "" : "none";
      }
      build();
      return {
        frames: (P.frames || []).length || 1,
        show: show,
        tick: function (dt) {
          var f = (P.frames || [])[cur] || {};
          if (f.marker == null) { return; }
          tm = (tm + dt * (t1 - t0) / 4) % (t1 - t0);
          var c = P.curves[f.marker];
          var t = t0 + tm;
          var v = c.f(t);
          if (!isFinite(v)) { return; }
          v = Math.max(y0 - (y1 - y0), Math.min(y1 + (y1 - y0), v));
          marker.setAttribute("cx", sx(t));
          marker.setAttribute("cy", sy(v));
          marker.setAttribute("fill", api.color(c.color));
        },
        resize: function () { build(); show(cur); }
      };
    }
  };

  /* ---------- splane: poles and zeros ---------- */
  TEMPLATES.splane = {
    setup: function (stage, P, api) {
      var box = document.createElement("div");
      box.className = "sp-box";
      stage.appendChild(box);
      var r0 = P.re[0], r1 = P.re[1], i0 = P.im[0], i1 = P.im[1];
      var W = 0, H = 0, svg, layer, cur = 0, from = null, to = null, prog = 1;
      function sx(x) { return 30 + (x - r0) / (r1 - r0) * (W - 44); }
      function sy(y) { return 12 + (i1 - y) / (i1 - i0) * (H - 34); }
      function build() {
        box.innerHTML = "";
        W = box.clientWidth || 420; H = box.clientHeight || 240;
        svg = svgEl("svg", { width: W, height: H, "class": "sp-svg" });
        svg.appendChild(svgEl("rect", { x: sx(0), y: sy(i1), width: Math.max(0, sx(r1) - sx(0)), height: sy(i0) - sy(i1), "class": "sp-rhp" }));
        for (var x = Math.ceil(r0); x <= Math.floor(r1); x += 1) {
          svg.appendChild(svgEl("line", { x1: sx(x), x2: sx(x), y1: sy(i0), y2: sy(i1), "class": x === 0 ? "sp-axis" : "sp-grid" }));
          var t = svgEl("text", { x: sx(x), y: H - 6, "class": "pl-tl", "text-anchor": "middle" });
          t.textContent = String(x);
          svg.appendChild(t);
        }
        for (var y = Math.ceil(i0); y <= Math.floor(i1); y += 1) {
          svg.appendChild(svgEl("line", { x1: sx(r0), x2: sx(r1), y1: sy(y), y2: sy(y), "class": y === 0 ? "sp-axis" : "sp-grid" }));
        }
        var lab = svgEl("text", { x: W - 8, y: 14, "class": "pl-tl ax", "text-anchor": "end" });
        lab.textContent = P.label || "s-plane";
        svg.appendChild(lab);
        layer = svgEl("g");
        svg.appendChild(layer);
        box.appendChild(svg);
      }
      function pts(f, kind) { return (f && f[kind]) || []; }
      function draw() {
        layer.innerHTML = "";
        ["zeros", "poles"].forEach(function (kind) {
          var a = pts(from, kind), b = pts(to, kind);
          var n = Math.max(a.length, b.length);
          for (var k = 0; k < n; k += 1) {
            var p = b[k] || a[k], q = a[k] || b[k];
            var x = q[0] + (p[0] - q[0]) * prog, y = q[1] + (p[1] - q[1]) * prog;
            var op = b[k] ? 1 : 1 - prog;
            var cls = (p[2] || "") + (kind === "poles" && x > 1e-9 ? " bad" : "");
            if (kind === "poles") {
              var g = svgEl("g", { "class": "sp-pole " + cls, transform: "translate(" + sx(x) + "," + sy(y) + ")", opacity: op });
              g.appendChild(svgEl("line", { x1: -6, y1: -6, x2: 6, y2: 6 }));
              g.appendChild(svgEl("line", { x1: -6, y1: 6, x2: 6, y2: -6 }));
              layer.appendChild(g);
            } else {
              layer.appendChild(svgEl("circle", { cx: sx(x), cy: sy(y), r: 6, "class": "sp-zero " + cls, opacity: op }));
            }
          }
        });
        (to && to.marks || []).forEach(function (m) {
          var t = svgEl("text", { x: sx(m[0]) + 8, y: sy(m[1]) - 8, "class": "sp-mark" });
          t.textContent = m[2];
          layer.appendChild(t);
        });
      }
      build();
      return {
        frames: (P.frames || []).length || 1,
        show: function (i) {
          from = P.frames[cur] || P.frames[0];
          to = P.frames[i];
          prog = i === cur ? 1 : 0;
          cur = i;
          draw();
        },
        tick: function (dt) { if (prog < 1) { prog = Math.min(1, prog + dt * 1.6); draw(); } },
        resize: function () { build(); prog = 1; draw(); }
      };
    }
  };

  window.TRAINER_ANIM = {
    register: function (name, def) { TEMPLATES[name] = def; },
    mount: mount,
    loadThree: loadThree,
    color: col,
    has: function (name) { return !!TEMPLATES[name]; }
  };
})();
