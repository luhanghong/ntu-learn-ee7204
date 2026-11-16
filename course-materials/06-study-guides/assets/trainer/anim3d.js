/* EE7204 Exam Trainer: three.js templates. ASCII only.
   The three.js bundle (assets/third-party/three/three-bundle.min.js, a classic script
   built from three and OrbitControls, see the 06-study-guides README) is loaded by
   anim.js on first use; one WebGL renderer is shared by every scene.

   phase3d  state space R^3 with x3 up:
     { A: 3x3 (free motion x' = Ax), range, vscale, cam: [x,y,z], axes: [tex, tex, tex],
       vecs:   { name: { v:[..], len, tex, color, line } },     arrows from the origin
       planes: { name: { span:[vecName, vecName], color, tex } }, translucent invariant planes
       maps:   { name: { from, to, tex, color } },              curved arrow "from -> to" (e.g. (A+I)v2 = v1)
       trajs:  { name: { x0s:[[..]], T, color, B, u } },        x' = Ax + B u (u constant, B optional)
       frames: [{ note, show:[names], spin }] }
   surface3d  a surface z = f(x, y) (Lyapunov function, log|G(s)| over the s-plane):
     { f(x, y), box: [x0, x1, y0, y1], zclip: [lo, hi], zscale, cam, axes: [tex, tex, tex],
       field(x, y) -> [dx, dy] with trajs: { name: { x0s:[[x, y]], T, color } }   flows drawn on the surface
       curves: { name: { p(s) -> [x, y], s: [a, b], color, tex } }               curves drawn on the surface
       points: { name: { at: [x, y], tex, color } }                               marked points
       frames: [{ note, show:[ "surface", names... ], spin }] } */
(function () {
  "use strict";
  if (!window.TRAINER_ANIM) { return; }

  var CFG = {
    fov: 38, steps: 420, drawSec: 1.6, particleSec: 3.2, autoRotate: 0.6,
    planeOpacity: 0.16, gridDiv: 8, maxPixelRatio: 2, blowUp: 2.2, surfSeg: 90, lift: 0.015
  };
  var R = null;

  function renderer(THREE) {
    if (!R) {
      R = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      R.setPixelRatio(Math.min(CFG.maxPixelRatio, window.devicePixelRatio || 1));
      R.setClearColor(0xffffff, 0);
    }
    return R;
  }
  function disposeTree(obj) {
    obj.traverse(function (o) {
      if (o.geometry) { o.geometry.dispose(); }
      if (o.material) { (Array.isArray(o.material) ? o.material : [o.material]).forEach(function (m) { m.dispose(); }); }
    });
  }
  function rkN(f, x0, T, n, lim) {
    var h = T / n, x = x0.slice(), out = [x.slice()];
    function add(a, b, k) { return a.map(function (v, i) { return v + k * b[i]; }); }
    for (var k = 0; k < n; k += 1) {
      var k1 = f(x), k2 = f(add(x, k1, h / 2)), k3 = f(add(x, k2, h / 2)), k4 = f(add(x, k3, h));
      x = x.map(function (v, i) { return v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]); });
      if (x.some(function (v) { return !isFinite(v) || Math.abs(v) > lim; })) { break; }
      out.push(x.slice());
    }
    return out;
  }

  /* Shared scene kit: renderer, camera with orbit controls, HTML labels, lines, the frame
     loop pieces (trajectory drawing, label placement) and clean-up. */
  function kit(stage, P, api, range) {
    var THREE = window.THREE;
    var ren = renderer(THREE);
    var wrap = document.createElement("div");
    wrap.className = "t3";
    stage.appendChild(wrap);
    wrap.appendChild(ren.domElement);
    var labels = document.createElement("div");
    labels.className = "t3-labels";
    wrap.appendChild(labels);
    var scene = new THREE.Scene();
    var cam = new THREE.PerspectiveCamera(CFG.fov, 1, 0.01, 200);
    cam.up.set(0, 0, 1);
    var c0 = P.cam || [2.6, 2.1, 1.8];
    cam.position.set(c0[0] * range, c0[1] * range, c0[2] * range);
    var ctl = new THREE.OrbitControls(cam, ren.domElement);
    ctl.enableDamping = true;
    ctl.autoRotate = true;
    ctl.autoRotateSpeed = CFG.autoRotate;
    ctl.addEventListener("start", function () { ctl.autoRotate = false; });
    if (P.target) { ctl.target.set(P.target[0], P.target[1], P.target[2]); }
    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    var sun = new THREE.DirectionalLight(0xffffff, 0.9);
    sun.position.set(2, -3, 5);
    scene.add(sun);
    var root = new THREE.Group();
    scene.add(root);
    var labelList = [];
    var K = {
      THREE: THREE, scene: scene, cam: cam, ctl: ctl, ren: ren, root: root, wrap: wrap,
      hex: function (c) { return new THREE.Color(api.color(c)); },
      label: function (pos, tex, cls) {
        var d = document.createElement("div");
        d.className = "t3-lab " + (cls || "");
        d.innerHTML = "$" + tex + "$";
        labels.appendChild(d);
        api.renderMath(d);
        var item = { p: new THREE.Vector3(pos[0], pos[1], pos[2]), el: d, hidden: false };
        labelList.push(item);
        return item;
      },
      line: function (pts, color, opts) {
        opts = opts || {};
        var g = new THREE.BufferGeometry().setFromPoints(pts.map(function (p) { return new THREE.Vector3(p[0], p[1], p[2]); }));
        var m = opts.dash
          ? new THREE.LineDashedMaterial({ color: color, dashSize: 0.08 * range, gapSize: 0.06 * range, transparent: true, opacity: opts.opacity || 1 })
          : new THREE.LineBasicMaterial({ color: color, transparent: true, opacity: opts.opacity || 1 });
        var l = new THREE.Line(g, m);
        if (opts.dash) { l.computeLineDistances(); }
        return l;
      },
      /* trajectory group: drawn progressively, with a moving dot */
      traj: function (list, color) {
        var g = new THREE.Group();
        var items = list.map(function (pts) {
          var l = K.line(pts, K.hex(color), { opacity: 0.95 });
          l.geometry.setDrawRange(0, 0);
          g.add(l);
          var dot = new THREE.Mesh(new THREE.SphereGeometry(0.035 * range, 16, 12), new THREE.MeshBasicMaterial({ color: K.hex(color) }));
          var p0 = pts[0];
          dot.position.set(p0[0], p0[1], p0[2]);
          g.add(dot);
          var start = new THREE.Mesh(new THREE.SphereGeometry(0.022 * range, 12, 8), new THREE.MeshBasicMaterial({ color: 0x14213d }));
          start.position.set(p0[0], p0[1], p0[2]);
          g.add(start);
          return { line: l, dot: dot, pts: pts };
        });
        return { obj: g, traj: items };
      },
      size: function () {
        var w = wrap.clientWidth || 400, h = wrap.clientHeight || 260;
        ren.setSize(w, h, false);
        ren.domElement.style.width = w + "px";
        ren.domElement.style.height = h + "px";
        cam.aspect = w / h;
        cam.updateProjectionMatrix();
      },
      frame: function (parts, tAnim) {
        Object.keys(parts).forEach(function (k) {
          var a = parts[k];
          if (!a.traj || !a.obj.visible) { return; }
          a.traj.forEach(function (t) {
            var n = t.pts.length;
            var drawn = Math.min(n, Math.floor(n * tAnim / CFG.drawSec));
            t.line.geometry.setDrawRange(0, drawn);
            var ph = (tAnim % CFG.particleSec) / CFG.particleSec;
            var idx = Math.min(n - 1, Math.floor(ph * (n - 1)));
            var p = t.pts[tAnim < CFG.drawSec ? Math.max(0, drawn - 1) : idx];
            t.dot.position.set(p[0], p[1], p[2]);
          });
        });
        ctl.update();
        ren.render(scene, cam);
        var w = wrap.clientWidth, h = wrap.clientHeight;
        var v = new THREE.Vector3();
        labelList.forEach(function (L) {
          if (L.hidden) { L.el.style.display = "none"; return; }
          v.copy(L.p).project(cam);
          L.el.style.display = v.z < 1 ? "" : "none";
          L.el.style.transform = "translate(" + ((v.x + 1) / 2 * w).toFixed(1) + "px," + ((1 - v.y) / 2 * h).toFixed(1) + "px) translate(-50%,-50%)";
        });
      },
      show: function (parts, f) {
        var on = f.show || Object.keys(parts);
        Object.keys(parts).forEach(function (k) {
          var vis = on.indexOf(k) >= 0;
          parts[k].obj.visible = vis;
          (parts[k].labs || (parts[k].lab ? [parts[k].lab] : [])).forEach(function (l) { l.hidden = !vis; });
        });
        if (f.spin != null) { ctl.autoRotate = !!f.spin; }
      },
      destroy: function () {
        ctl.dispose();
        disposeTree(scene);
        if (ren.domElement.parentNode === wrap) { wrap.removeChild(ren.domElement); }
      }
    };
    K.size();
    return K;
  }

  window.TRAINER_ANIM.register("phase3d", {
    three: true,
    setup: function (stage, P, api) {
      var range = P.range || 2;
      var vs = P.vscale || 1;
      var K = kit(stage, P, api, range);
      var THREE = K.THREE;
      var axNames = P.axes || ["x_1", "x_2", "x_3"];
      var axes = new THREE.Group();
      [[range, 0, 0], [0, range, 0], [0, 0, range]].forEach(function (a, i) {
        axes.add(K.line([[-a[0], -a[1], -a[2]], [a[0], a[1], a[2]]], 0x8a97ab, { opacity: 0.8 }));
        K.label([a[0] * 1.08, a[1] * 1.08, a[2] * 1.08], axNames[i], "ax");
      });
      var grid = new THREE.GridHelper(2 * range, CFG.gridDiv, 0xc3ccd9, 0xe3e9f1);
      grid.rotation.x = Math.PI / 2;
      grid.material.transparent = true;
      grid.material.opacity = 0.6;
      axes.add(grid);
      K.root.add(axes);

      var parts = {};
      var tips = {};
      Object.keys(P.vecs || {}).forEach(function (k) {
        var v = P.vecs[k];
        var dir = new THREE.Vector3(v.v[0], v.v[1], v.v[2]);
        var len = v.len || dir.length() * vs;
        var unit = dir.clone().normalize();
        tips[k] = unit.clone().multiplyScalar(len);
        var g = new THREE.Group();
        g.add(new THREE.ArrowHelper(unit, new THREE.Vector3(0, 0, 0), len, K.hex(v.color), 0.12 * range, 0.06 * range));
        if (v.line) {
          var e = unit.clone().multiplyScalar(range * 1.4);
          g.add(K.line([[-e.x, -e.y, -e.z], [e.x, e.y, e.z]], K.hex(v.color), { dash: true, opacity: 0.55 }));
        }
        K.root.add(g);
        var tip = unit.clone().multiplyScalar(len + 0.14 * range);
        parts[k] = { obj: g, lab: v.tex ? K.label([tip.x, tip.y, tip.z], v.tex, "vec") : null };
      });
      Object.keys(P.planes || {}).forEach(function (k) {
        var pl = P.planes[k];
        var a = new THREE.Vector3().fromArray(P.vecs[pl.span[0]].v).normalize();
        var b0 = new THREE.Vector3().fromArray(P.vecs[pl.span[1]].v);
        var b = b0.clone().sub(a.clone().multiplyScalar(b0.dot(a))).normalize();
        var s = range * 1.25;
        var pts = [a.clone().multiplyScalar(s).add(b.clone().multiplyScalar(s)),
          a.clone().multiplyScalar(-s).add(b.clone().multiplyScalar(s)),
          a.clone().multiplyScalar(-s).add(b.clone().multiplyScalar(-s)),
          a.clone().multiplyScalar(s).add(b.clone().multiplyScalar(-s))];
        var g = new THREE.BufferGeometry();
        g.setFromPoints([pts[0], pts[1], pts[2], pts[0], pts[2], pts[3]]);
        var mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: K.hex(pl.color), transparent: true, opacity: CFG.planeOpacity, side: THREE.DoubleSide, depthWrite: false }));
        var grp = new THREE.Group();
        grp.add(mesh);
        grp.add(K.line([pts[0], pts[1], pts[2], pts[3], pts[0]].map(function (p) { return [p.x, p.y, p.z]; }), K.hex(pl.color), { opacity: 0.45 }));
        K.root.add(grp);
        parts[k] = { obj: grp, lab: pl.tex ? K.label([pts[0].x * 0.9, pts[0].y * 0.9, pts[0].z * 0.9], pl.tex, "pl") : null };
      });
      Object.keys(P.maps || {}).forEach(function (k) {
        var mp = P.maps[k];
        var a = tips[mp.from].clone(), b = tips[mp.to].clone();
        var mid = a.clone().add(b).multiplyScalar(0.5);
        var lift = mid.clone().normalize().multiplyScalar(0.35 * range).add(new THREE.Vector3(0, 0, 0.25 * range));
        var curve = new THREE.QuadraticBezierCurve3(a, mid.clone().add(lift), b);
        var g = new THREE.Group();
        g.add(K.line(curve.getPoints(40).map(function (p) { return [p.x, p.y, p.z]; }), K.hex(mp.color || "K"), { opacity: 0.9 }));
        var endDir = curve.getTangent(1);
        g.add(new THREE.ArrowHelper(endDir, b.clone().sub(endDir.clone().multiplyScalar(0.1 * range)), 0.1 * range, K.hex(mp.color || "K"), 0.09 * range, 0.05 * range));
        K.root.add(g);
        var lp = curve.getPoint(0.5);
        parts[k] = { obj: g, lab: mp.tex ? K.label([lp.x, lp.y, lp.z], mp.tex, "map") : null };
      });
      Object.keys(P.trajs || {}).forEach(function (k) {
        var tr = P.trajs[k];
        var f = function (x) {
          var d = [0, 1, 2].map(function (i) { return P.A[i][0] * x[0] + P.A[i][1] * x[1] + P.A[i][2] * x[2]; });
          if (tr.B) { d = d.map(function (v, i) { return v + tr.B[i] * (tr.u || 0); }); }
          return d;
        };
        var t = K.traj((tr.x0s || []).map(function (x0) { return rkN(f, x0, tr.T || 4, CFG.steps, range * CFG.blowUp); }), tr.color);
        K.root.add(t.obj);
        parts[k] = t;
      });
      var tAnim = 0;
      return {
        frames: (P.frames || []).length || 1,
        show: function (i) { K.show(parts, (P.frames || [])[i] || {}); tAnim = 0; },
        tick: function (dt) { tAnim += dt; K.frame(parts, tAnim); },
        resize: K.size,
        destroy: K.destroy
      };
    }
  });

  window.TRAINER_ANIM.register("surface3d", {
    three: true,
    setup: function (stage, P, api) {
      var bx = P.box || [-2, 2, -2, 2];
      var range = Math.max(bx[1] - bx[0], bx[3] - bx[2]) / 2;
      var zs = P.zscale || 1;
      var zc = P.zclip || [-Infinity, Infinity];
      var cx = (bx[0] + bx[1]) / 2, cy = (bx[2] + bx[3]) / 2;
      var K = kit(stage, Object.assign({ target: [cx, cy, 0] }, P, { cam: P.cam || [0.35, -3.1, 2.1] }), api, range);
      var THREE = K.THREE;
      K.cam.position.add(new THREE.Vector3(cx, cy, 0));
      function z(x, y) { var v = P.f(x, y); if (!isFinite(v)) { v = zc[1]; } return Math.max(zc[0], Math.min(zc[1], v)) * zs; }
      var parts = {};
      /* surface with height colors */
      var n = CFG.surfSeg;
      var geo = new THREE.PlaneGeometry(bx[1] - bx[0], bx[3] - bx[2], n, n);
      var pos = geo.attributes.position;
      var lo = Infinity, hi = -Infinity, zv = [];
      for (var i = 0; i < pos.count; i += 1) {
        var X = pos.getX(i) + cx, Y = pos.getY(i) + cy, Z = z(X, Y);
        pos.setXYZ(i, X, Y, Z);
        zv.push(Z); lo = Math.min(lo, Z); hi = Math.max(hi, Z);
      }
      if (!P.target) {
        var midZ = (lo + hi) / 2;
        K.ctl.target.set(cx, cy, midZ);
        K.cam.position.z += midZ;
      }
      var colors = [];
      var cLo = new THREE.Color("#1d5fd0"), cMid = new THREE.Color("#8fcfbb"), cHi = new THREE.Color("#f3a64a");
      zv.forEach(function (Z) {
        var u = hi > lo ? (Z - lo) / (hi - lo) : 0;
        var c = u < 0.5 ? cLo.clone().lerp(cMid, u * 2) : cMid.clone().lerp(cHi, (u - 0.5) * 2);
        colors.push(c.r, c.g, c.b);
      });
      geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
      geo.computeVertexNormals();
      var surf = new THREE.Group();
      surf.add(new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.88 })));
      /* base grid and axes */
      var base = new THREE.Group();
      var ax = P.axes || ["x_1", "x_2", "V"];
      base.add(K.line([[bx[0], cy, 0], [bx[1], cy, 0]], 0x8a97ab));
      base.add(K.line([[cx, bx[2], 0], [cx, bx[3], 0]], 0x8a97ab));
      base.add(K.line([[cx, cy, Math.min(0, lo)], [cx, cy, Math.max(hi, 0.5 * range) * 1.05]], 0x8a97ab));
      K.label([bx[1] * 1.04 + 0.02, cy, 0], ax[0], "ax");
      K.label([cx, bx[3] * 1.04 + 0.02, 0], ax[1], "ax");
      K.label([cx, cy, Math.max(hi, 0.5 * range) * 1.1], ax[2], "ax");
      K.root.add(base);
      K.root.add(surf);
      parts.surface = { obj: surf };
      var lift = CFG.lift * range;
      Object.keys(P.trajs || {}).forEach(function (k) {
        var tr = P.trajs[k];
        var lists = (tr.x0s || []).map(function (x0) {
          return rkN(function (x) { return P.field(x[0], x[1]); }, x0, tr.T || 6, CFG.steps, range * 4)
            .filter(function (p) { return p[0] >= bx[0] && p[0] <= bx[1] && p[1] >= bx[2] && p[1] <= bx[3]; })
            .map(function (p) { return [p[0], p[1], z(p[0], p[1]) + lift]; });
        }).filter(function (l) { return l.length > 1; });
        var t = K.traj(lists, tr.color || "X");
        K.root.add(t.obj);
        parts[k] = t;
      });
      Object.keys(P.curves || {}).forEach(function (k) {
        var cv = P.curves[k];
        var pts = [];
        for (var j = 0; j <= 160; j += 1) {
          var s = cv.s[0] + (cv.s[1] - cv.s[0]) * j / 160;
          var q = cv.p(s);
          if (q[0] < bx[0] || q[0] > bx[1] || q[1] < bx[2] || q[1] > bx[3]) { continue; }
          pts.push([q[0], q[1], z(q[0], q[1]) + 2 * lift]);
        }
        var g = new THREE.Group();
        if (pts.length > 1) { g.add(K.line(pts, K.hex(cv.color || "A"), { opacity: 1 })); }
        K.root.add(g);
        var mid = pts[Math.floor(pts.length / 2)] || [cx, cy, 0];
        parts[k] = { obj: g, lab: cv.tex ? K.label([mid[0], mid[1], mid[2] + 4 * lift], cv.tex, "vec") : null };
      });
      Object.keys(P.points || {}).forEach(function (k) {
        var pt = P.points[k];
        var Z = z(pt.at[0], pt.at[1]);
        var g = new THREE.Group();
        var m = new THREE.Mesh(new THREE.SphereGeometry(0.05 * range, 16, 12), new THREE.MeshBasicMaterial({ color: K.hex(pt.color || "K") }));
        m.position.set(pt.at[0], pt.at[1], Z + lift);
        g.add(m);
        g.add(K.line([[pt.at[0], pt.at[1], 0], [pt.at[0], pt.at[1], Z]], K.hex(pt.color || "K"), { dash: true, opacity: 0.6 }));
        K.root.add(g);
        parts[k] = { obj: g, lab: pt.tex ? K.label([pt.at[0], pt.at[1], Z + 0.18 * range], pt.tex, "vec") : null };
      });
      var tAnim = 0;
      return {
        frames: (P.frames || []).length || 1,
        show: function (i) { K.show(parts, (P.frames || [])[i] || {}); tAnim = 0; },
        tick: function (dt) { tAnim += dt; K.frame(parts, tAnim); },
        resize: K.size,
        destroy: K.destroy
      };
    }
  });
})();
