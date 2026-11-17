/* EE7204 Exam Trainer: bottom pane mind map (logic chain of the current problem,
   and the method map of its exam slot). SVG, layered left to right; drag to pan,
   wheel to zoom, click a node to jump. ASCII only; labels come from the data and
   data/ui.js through the engine (trainer.js). */
(function () {
  "use strict";

  var CFG = {
    nodeW: 176, nodeH: 50, gapX: 40, gapY: 12, pad: 14, bandGap: 26,
    zoomMin: 0.35, zoomMax: 2.2, zoomStep: 1.12
  };
  var NS = "http://www.w3.org/2000/svg";
  var host, opt, view = "chain", prob = null, slot = null, ctx = null, lastWidth = 0;
  var svg, gRoot, nodes = [], tx = 0, ty = 0, sc = 1, focusId = null;

  function svgEl(tag, attrs) {
    var e = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    return e;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]; });
  }

  /* Longest-path layering; rows keep the data order inside each layer. Layers that do not
     fit the pane width wrap into further bands, alternating direction (snake), so a long
     chain stays readable at full size. */
  function layout(items, width) {
    var byId = {};
    items.forEach(function (n) { byId[n.id] = n; });
    var depth = {};
    function d(id, seen) {
      if (depth[id] != null) { return depth[id]; }
      if (seen[id]) { return 0; }
      seen[id] = true;
      var n = byId[id];
      var v = 0;
      (n && n.deps || []).forEach(function (p) { if (byId[p]) { v = Math.max(v, d(p, seen) + 1); } });
      depth[id] = v;
      return v;
    }
    items.forEach(function (n) { d(n.id, {}); });
    var cols = {};
    items.forEach(function (n) {
      var c = depth[n.id];
      (cols[c] = cols[c] || []).push(n);
    });
    var maxRows = 0;
    var nLayers = 0;
    Object.keys(cols).forEach(function (c) { maxRows = Math.max(maxRows, cols[c].length); nLayers = Math.max(nLayers, +c + 1); });
    var step = CFG.nodeW + CFG.gapX;
    var perBand = Math.max(2, Math.floor((width - 2 * CFG.pad + CFG.gapX) / step));
    if (perBand >= nLayers) { perBand = nLayers; }
    var bandH = maxRows * (CFG.nodeH + CFG.gapY) - CFG.gapY + CFG.bandGap;
    Object.keys(cols).forEach(function (c) {
      var list = cols[c];
      var band = Math.floor(+c / perBand);
      var k = +c % perBand;
      var colX = band % 2 ? perBand - 1 - k : k;
      var off = (maxRows - list.length) * (CFG.nodeH + CFG.gapY) / 2;
      list.forEach(function (n, r) {
        n.band = band;
        n.x = CFG.pad + colX * step;
        n.y = CFG.pad + band * bandH + off + r * (CFG.nodeH + CFG.gapY);
      });
    });
    return byId;
  }
  function edgePath(a, n) {
    var W = CFG.nodeW, H = CFG.nodeH;
    if (a.band === n.band && Math.abs(a.y - n.y) < H && a.x !== n.x) {
      var right = n.x > a.x;
      var x1 = right ? a.x + W : a.x, x2 = right ? n.x - 3 : n.x + W + 3;
      var y1 = a.y + H / 2, y2 = n.y + H / 2, mx = (x1 + x2) / 2;
      return "M" + x1 + " " + y1 + " C" + mx + " " + y1 + " " + mx + " " + y2 + " " + x2 + " " + y2;
    }
    if (a.band === n.band) {
      var sx = a.x + W, sy = a.y + H / 2, ex = n.x + W + 3, ey = n.y + H / 2, bx = Math.max(sx, ex) + CFG.gapX / 2;
      if (n.x > a.x) { sx = a.x + W; ex = n.x - 3; bx = (sx + ex) / 2; }
      return "M" + sx + " " + sy + " C" + bx + " " + sy + " " + bx + " " + ey + " " + ex + " " + ey;
    }
    var down = n.y > a.y;
    var X1 = a.x + W / 2, Y1 = down ? a.y + H : a.y, X2 = n.x + W / 2, Y2 = down ? n.y - 3 : n.y + H + 3, my = (Y1 + Y2) / 2;
    return "M" + X1 + " " + Y1 + " C" + X1 + " " + my + " " + X2 + " " + my + " " + X2 + " " + Y2;
  }

  function chainItems() {
    return prob.steps.map(function (st, i) {
      return {
        id: st.id, deps: st.deps || [], label: st.short || st.title, must: !!st.must,
        num: i + 1, part: st.part || "", r: ctx.rating(prob.id, st.id), out: !!st.out
      };
    });
  }
  function methodItems() {
    var m = (slot && slot.method) || [];
    return m.map(function (n) {
      var here = prob.steps.filter(function (st) { return st.method === n.id; })[0];
      return { id: n.id, deps: n.deps || [], label: n.label, must: !!n.must, num: "", part: "", r: here ? ctx.rating(prob.id, here.id) : -2, here: here ? here.id : null, out: !!n.out };
    });
  }

  function draw() {
    if (!host || !prob) { return; }
    var body = host.querySelector(".mm-body");
    body.innerHTML = "";
    var items = view === "chain" ? chainItems() : methodItems();
    if (!items.length) {
      body.innerHTML = "<p class=\"mm-empty\">" + esc(opt.ui("mapEmpty")) + "</p>";
      nodes = [];
      return;
    }
    var byId = layout(items, body.clientWidth || 900);
    nodes = items;
    lastWidth = body.clientWidth;
    svg = svgEl("svg", { "class": "mm-svg", role: "img", "aria-label": opt.ui("mapTitle") });
    var defs = svgEl("defs");
    var mk = svgEl("marker", { id: "mm-arrow", viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" });
    mk.appendChild(svgEl("path", { d: "M0 0 L10 5 L0 10 z", "class": "mm-ah" }));
    defs.appendChild(mk);
    svg.appendChild(defs);
    gRoot = svgEl("g", { "class": "mm-root" });
    svg.appendChild(gRoot);
    items.forEach(function (n) {
      (n.deps || []).forEach(function (pid) {
        var a = byId[pid];
        if (!a) { return; }
        gRoot.appendChild(svgEl("path", {
          d: edgePath(a, n),
          "class": "mm-edge" + (a.must && n.must ? " must" : ""), "marker-end": "url(#mm-arrow)"
        }));
      });
    });
    /* when any node is must-master, every node keeps the star slot (hidden when unused) so the labels start at one x */
    var anyMust = items.some(function (n) { return n.must; });
    items.forEach(function (n) {
      var g = svgEl("g", { "class": "mm-node" + (n.must ? " must" : "") + (n.out ? " out" : "") + (n.here === null && view === "method" ? " absent" : ""), "data-id": n.id, transform: "translate(" + n.x + "," + n.y + ")", tabindex: "0" });
      g.setAttribute("data-r", String(n.r));
      g.appendChild(svgEl("rect", { width: CFG.nodeW, height: CFG.nodeH, rx: 9, ry: 9, "class": "mm-box" }));
      var fo = svgEl("foreignObject", { x: 0, y: 0, width: CFG.nodeW, height: CFG.nodeH });
      var div = document.createElement("div");
      div.className = "mm-lab";
      div.innerHTML = (n.num ? "<span class=\"mm-n\">" + n.num + "</span>" : "") + (anyMust ? "<span class=\"mm-star" + (n.must ? "" : " off") + "\"" + (n.must ? "" : " aria-hidden=\"true\"") + ">" + esc(opt.ui("mustIcon")) + "</span>" : "") + "<span class=\"mm-t\">" + (opt.tex ? opt.tex(n.label) : n.label) + "</span>";
      fo.appendChild(div);
      g.appendChild(fo);
      gRoot.appendChild(g);
    });
    body.appendChild(svg);
    if (!opt.tex) { opt.renderMath(body); }
    fit();
    markFocus();
  }

  function apply() { if (gRoot) { gRoot.setAttribute("transform", "translate(" + tx + "," + ty + ") scale(" + sc + ")"); } }
  function fit() {
    if (!svg || !nodes.length) { return; }
    var body = host.querySelector(".mm-body");
    var w = body.clientWidth, h = body.clientHeight;
    var maxX = 0, maxY = 0;
    nodes.forEach(function (n) { maxX = Math.max(maxX, n.x + CFG.nodeW); maxY = Math.max(maxY, n.y + CFG.nodeH); });
    maxX += CFG.pad; maxY += CFG.pad;
    sc = Math.max(CFG.zoomMin, Math.min(1.15, w / maxX, h / maxY));
    tx = Math.max(0, (w - maxX * sc) / 2);
    ty = Math.max(0, (h - maxY * sc) / 2);
    apply();
  }
  function markFocus() {
    if (!svg) { return; }
    Array.prototype.forEach.call(svg.querySelectorAll(".mm-node"), function (g) {
      var id = g.getAttribute("data-id");
      var on = view === "chain" ? id === focusId : (focusId && prob.steps.some(function (st) { return st.id === focusId && st.method === id; }));
      g.classList.toggle("on", !!on);
    });
  }
  function bind() {
    var body = host.querySelector(".mm-body");
    var drag = null;
    body.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".mm-node")) { return; }
      drag = { x: e.clientX, y: e.clientY, tx: tx, ty: ty };
      body.setPointerCapture(e.pointerId);
      body.classList.add("grab");
    });
    body.addEventListener("pointermove", function (e) {
      if (!drag) { return; }
      tx = drag.tx + e.clientX - drag.x;
      ty = drag.ty + e.clientY - drag.y;
      apply();
    });
    function end() { drag = null; body.classList.remove("grab"); }
    body.addEventListener("pointerup", end);
    body.addEventListener("pointercancel", end);
    body.addEventListener("wheel", function (e) {
      if (!svg) { return; }
      e.preventDefault();
      var r = body.getBoundingClientRect();
      var mx = e.clientX - r.left, my = e.clientY - r.top;
      var k = e.deltaY < 0 ? CFG.zoomStep : 1 / CFG.zoomStep;
      var ns = Math.max(CFG.zoomMin, Math.min(CFG.zoomMax, sc * k));
      tx = mx - (mx - tx) * ns / sc;
      ty = my - (my - ty) * ns / sc;
      sc = ns;
      apply();
    }, { passive: false });
    body.addEventListener("click", function (e) {
      var g = e.target.closest(".mm-node");
      if (!g) { return; }
      pick(g.getAttribute("data-id"));
    });
    body.addEventListener("keydown", function (e) {
      if (e.key !== "Enter") { return; }
      var g = e.target.closest(".mm-node");
      if (g) { pick(g.getAttribute("data-id")); }
    });
    host.querySelector(".mm-tabs").addEventListener("click", function (e) {
      var b = e.target.closest("[data-mv]");
      if (b) {
        view = b.getAttribute("data-mv");
        Array.prototype.forEach.call(host.querySelectorAll("[data-mv]"), function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        draw();
      }
      if (e.target.closest("[data-mfit]")) { fit(); }
    });
  }
  function pick(id) {
    if (view === "chain") { opt.onPick(id); return; }
    var here = prob.steps.filter(function (st) { return st.method === id; })[0];
    if (here) { opt.onPick(here.id); }
    else { showMethodInfo(id); }
  }
  function showMethodInfo(id) {
    var n = (slot.method || []).filter(function (m) { return m.id === id; })[0];
    if (!n) { return; }
    var info = host.querySelector(".mm-info");
    var uses = [];
    Object.keys(ctx.problems).forEach(function (pid) {
      var p = ctx.problems[pid];
      if (p.slot !== slot.id) { return; }
      p.steps.forEach(function (st) { if (st.method === id) { uses.push([pid, st.id, p.source && p.source.short || pid]); } });
    });
    info.innerHTML = "<b>" + n.label + "</b> " + (n.note || "") + (uses.length ? "<div>" + esc(opt.ui("usedIn")) + " " + uses.map(function (u) { return "<a href=\"#p=" + encodeURIComponent(u[0]) + "&s=" + encodeURIComponent(u[1]) + "\">" + esc(u[2]) + "</a>"; }).join(" ") + "</div>" : "<div>" + esc(opt.ui("notInThis")) + "</div>");
    info.hidden = false;
    opt.renderMath(info);
  }

  window.TRAINER_MAP = {
    init: function (el, o) {
      host = el;
      opt = o;
      host.innerHTML =
        "<div class=\"mm-bar\"><span class=\"mm-tabs\">" +
        "<button type=\"button\" class=\"lb\" data-mv=\"chain\" aria-pressed=\"true\">" + esc(o.ui("mapChain")) + "</button>" +
        "<button type=\"button\" class=\"lb\" data-mv=\"method\" aria-pressed=\"false\">" + esc(o.ui("mapMethod")) + "</button>" +
        "<button type=\"button\" class=\"lb\" data-mfit=\"1\">" + esc(o.ui("mapFit")) + "</button></span>" +
        "<span class=\"mm-legend\">" + o.ui("mapLegend") + "</span></div>" +
        "<div class=\"mm-body\"></div><div class=\"mm-info\" hidden></div>";
      bind();
    },
    show: function (p, s, c) {
      prob = p; slot = s; ctx = c; focusId = null;
      var info = host && host.querySelector(".mm-info");
      if (info) { info.hidden = true; }
      draw();
    },
    update: function () {
      if (!svg) { return; }
      var items = view === "chain" ? chainItems() : methodItems();
      items.forEach(function (n) {
        var g = svg.querySelector(".mm-node[data-id=\"" + n.id + "\"]");
        if (g) { g.setAttribute("data-r", String(n.r)); }
      });
    },
    focus: function (sid) { focusId = sid; markFocus(); },
    resize: function () {
      var body = host && host.querySelector(".mm-body");
      if (body && Math.abs(body.clientWidth - lastWidth) > CFG.gapX) { draw(); } else { fit(); }
    }
  };
})();
