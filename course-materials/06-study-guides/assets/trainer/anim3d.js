/* EE7204 Exam Trainer: three.js templates. ASCII only.
   The three.js bundle (assets/third-party/three/three-bundle.min.js, a classic script
   built from three and OrbitControls, see the 06-study-guides README) is loaded by
   anim.js on first use; one WebGL renderer is shared by every scene.

   phase3d  state space R^3 with x3 up:
     { A: 3x3 (free motion x' = Ax), range, vscale, cam: [x,y,z],
       vecs:   { name: { v:[..], tex, color } },               arrows from the origin
       planes: { name: { span:[vecName, vecName], color } },    translucent invariant planes
       maps:   { name: { from, to, tex, color } },              curved arrow "from -> to" (e.g. (A+I)v2 = v1)
       trajs:  { name: { x0s:[[..]], T, color, B, u } },        x' = Ax + B u (u constant, B optional)
       frames: [{ note, show:[names], spin }] }                  */
(function () {
  "use strict";
  if (!window.TRAINER_ANIM) { return; }

  var CFG = {
    fov: 38, steps: 420, drawSec: 1.6, particleSec: 3.2, autoRotate: 0.6,
    planeOpacity: 0.16, gridDiv: 8, maxPixelRatio: 2, blowUp: 2.2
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
  function mul(A, x) { return [0, 1, 2].map(function (i) { return A[i][0] * x[0] + A[i][1] * x[1] + A[i][2] * x[2]; }); }
  function add(a, b, k) { return [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]]; }
  function rk4(A, B, u, x0, T, n, lim) {
    var h = T / n, x = x0.slice(), out = [x.slice()];
    function f(z) { var d = mul(A, z); if (B) { d = add(d, B, u || 0); } return d; }
    for (var k = 0; k < n; k += 1) {
      var k1 = f(x), k2 = f(add(x, k1, h / 2)), k3 = f(add(x, k2, h / 2)), k4 = f(add(x, k3, h));
      x = [0, 1, 2].map(function (i) { return x[i] + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]); });
      if (Math.abs(x[0]) > lim || Math.abs(x[1]) > lim || Math.abs(x[2]) > lim) { break; }
      out.push(x.slice());
    }
    return out;
  }

  window.TRAINER_ANIM.register("phase3d", {
    three: true,
    setup: function (stage, P, api) {
      var THREE = window.THREE;
      var range = P.range || 2;
      var vs = P.vscale || 1;
      var ren = renderer(THREE);
      var wrap = document.createElement("div");
      wrap.className = "t3";
      stage.appendChild(wrap);
      wrap.appendChild(ren.domElement);
      var labels = document.createElement("div");
      labels.className = "t3-labels";
      wrap.appendChild(labels);

      var scene = new THREE.Scene();
      var cam = new THREE.PerspectiveCamera(CFG.fov, 1, 0.01, 100);
      cam.up.set(0, 0, 1);
      var c0 = P.cam || [2.6, 2.1, 1.8];
      cam.position.set(c0[0] * range, c0[1] * range, c0[2] * range);
      var ctl = new THREE.OrbitControls(cam, ren.domElement);
      ctl.enableDamping = true;
      ctl.autoRotate = true;
      ctl.autoRotateSpeed = CFG.autoRotate;
      ctl.addEventListener("start", function () { ctl.autoRotate = false; });
      scene.add(new THREE.AmbientLight(0xffffff, 0.9));

      var root = new THREE.Group();
      scene.add(root);
      var labelList = [];
      function label(pos, tex, cls) {
        var d = document.createElement("div");
        d.className = "t3-lab " + (cls || "");
        d.innerHTML = "$" + tex + "$";
        labels.appendChild(d);
        api.renderMath(d);
        var item = { p: new THREE.Vector3(pos[0], pos[1], pos[2]), el: d, obj: null };
        labelList.push(item);
        return item;
      }
      function line(pts, color, opts) {
        opts = opts || {};
        var g = new THREE.BufferGeometry().setFromPoints(pts.map(function (p) { return new THREE.Vector3(p[0], p[1], p[2]); }));
        var m = opts.dash
          ? new THREE.LineDashedMaterial({ color: color, dashSize: 0.08 * range, gapSize: 0.06 * range, transparent: true, opacity: opts.opacity || 1 })
          : new THREE.LineBasicMaterial({ color: color, transparent: true, opacity: opts.opacity || 1 });
        var l = new THREE.Line(g, m);
        if (opts.dash) { l.computeLineDistances(); }
        return l;
      }

      /* axes and a grid on the x1-x2 plane */
      var axes = new THREE.Group();
      [[range, 0, 0, "x_1"], [0, range, 0, "x_2"], [0, 0, range, "x_3"]].forEach(function (a) {
        axes.add(line([[-a[0], -a[1], -a[2]], [a[0], a[1], a[2]]], 0x8a97ab, { opacity: 0.8 }));
        label([a[0] * 1.08, a[1] * 1.08, a[2] * 1.08], a[3], "ax");
      });
      var grid = new THREE.GridHelper(2 * range, CFG.gridDiv, 0xc3ccd9, 0xe3e9f1);
      grid.rotation.x = Math.PI / 2;
      grid.material.transparent = true;
      grid.material.opacity = 0.6;
      axes.add(grid);
      root.add(axes);

      var parts = {};
      var tips = {};
      function hex(c) { return new THREE.Color(api.color(c)); }
      Object.keys(P.vecs || {}).forEach(function (k) {
        var v = P.vecs[k];
        var dir = new THREE.Vector3(v.v[0], v.v[1], v.v[2]);
        var len = v.len || dir.length() * vs;
        var unit = dir.clone().normalize();
        tips[k] = unit.clone().multiplyScalar(len);
        var g = new THREE.Group();
        var arr = new THREE.ArrowHelper(unit, new THREE.Vector3(0, 0, 0), len, hex(v.color), 0.12 * range, 0.06 * range);
        g.add(arr);
        if (v.line) {
          var e = unit.clone().multiplyScalar(range * 1.4);
          g.add(line([[-e.x, -e.y, -e.z], [e.x, e.y, e.z]], hex(v.color), { dash: true, opacity: 0.55 }));
        }
        root.add(g);
        var tip = unit.clone().multiplyScalar(len + 0.14 * range);
        parts[k] = { obj: g, lab: v.tex ? label([tip.x, tip.y, tip.z], v.tex, "vec") : null };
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
        var m = new THREE.MeshBasicMaterial({ color: hex(pl.color), transparent: true, opacity: CFG.planeOpacity, side: THREE.DoubleSide, depthWrite: false });
        var mesh = new THREE.Mesh(g, m);
        var grp = new THREE.Group();
        grp.add(mesh);
        grp.add(line([pts[0], pts[1], pts[2], pts[3], pts[0]].map(function (p) { return [p.x, p.y, p.z]; }), hex(pl.color), { opacity: 0.45 }));
        root.add(grp);
        parts[k] = { obj: grp, lab: pl.tex ? label([pts[0].x * 0.9, pts[0].y * 0.9, pts[0].z * 0.9], pl.tex, "pl") : null };
      });
      Object.keys(P.maps || {}).forEach(function (k) {
        var mp = P.maps[k];
        var a = tips[mp.from].clone();
        var b = tips[mp.to].clone();
        var mid = a.clone().add(b).multiplyScalar(0.5);
        var lift = mid.clone().normalize().multiplyScalar(0.35 * range).add(new THREE.Vector3(0, 0, 0.25 * range));
        var curve = new THREE.QuadraticBezierCurve3(a, mid.clone().add(lift), b);
        var pts = curve.getPoints(40).map(function (p) { return [p.x, p.y, p.z]; });
        var g = new THREE.Group();
        g.add(line(pts, hex(mp.color || "K"), { opacity: 0.9 }));
        var endDir = curve.getTangent(1);
        g.add(new THREE.ArrowHelper(endDir, b.clone().sub(endDir.clone().multiplyScalar(0.1 * range)), 0.1 * range, hex(mp.color || "K"), 0.09 * range, 0.05 * range));
        root.add(g);
        var lp = curve.getPoint(0.5);
        parts[k] = { obj: g, lab: mp.tex ? label([lp.x, lp.y, lp.z], mp.tex, "map") : null };
      });
      var anims = [];
      Object.keys(P.trajs || {}).forEach(function (k) {
        var tr = P.trajs[k];
        var g = new THREE.Group();
        var list = [];
        (tr.x0s || []).forEach(function (x0) {
          var pts = rk4(P.A, tr.B, tr.u, x0, tr.T || 4, CFG.steps, range * CFG.blowUp);
          var l = line(pts, hex(tr.color), { opacity: 0.95 });
          l.geometry.setDrawRange(0, 0);
          g.add(l);
          var dot = new THREE.Mesh(new THREE.SphereGeometry(0.035 * range, 16, 12), new THREE.MeshBasicMaterial({ color: hex(tr.color) }));
          dot.position.set(x0[0], x0[1], x0[2]);
          g.add(dot);
          var start = new THREE.Mesh(new THREE.SphereGeometry(0.022 * range, 12, 8), new THREE.MeshBasicMaterial({ color: 0x14213d }));
          start.position.set(x0[0], x0[1], x0[2]);
          g.add(start);
          list.push({ line: l, dot: dot, pts: pts });
        });
        root.add(g);
        parts[k] = { obj: g, lab: null, traj: list };
        anims.push(parts[k]);
      });
      var tAnim = 0;
      function show(i) {
        var f = (P.frames || [])[i] || {};
        var on = f.show || Object.keys(parts);
        Object.keys(parts).forEach(function (k) {
          var vis = on.indexOf(k) >= 0;
          parts[k].obj.visible = vis;
          if (parts[k].lab) { parts[k].lab.hidden = !vis; }
        });
        tAnim = 0;
        if (f.spin != null) { ctl.autoRotate = !!f.spin; }
      }
      function size() {
        var w = wrap.clientWidth || 400, h = wrap.clientHeight || 260;
        ren.setSize(w, h, false);
        ren.domElement.style.width = w + "px";
        ren.domElement.style.height = h + "px";
        cam.aspect = w / h;
        cam.updateProjectionMatrix();
      }
      size();
      var v = new THREE.Vector3();
      function placeLabels() {
        var w = wrap.clientWidth, h = wrap.clientHeight;
        labelList.forEach(function (L) {
          if (L.hidden) { L.el.style.display = "none"; return; }
          v.copy(L.p).project(cam);
          var vis = v.z < 1;
          L.el.style.display = vis ? "" : "none";
          L.el.style.transform = "translate(" + ((v.x + 1) / 2 * w).toFixed(1) + "px," + ((1 - v.y) / 2 * h).toFixed(1) + "px) translate(-50%,-50%)";
        });
      }
      return {
        frames: (P.frames || []).length || 1,
        show: show,
        tick: function (dt) {
          tAnim += dt;
          anims.forEach(function (a) {
            if (!a.obj.visible) { return; }
            a.traj.forEach(function (t) {
              var n = t.pts.length;
              var drawn = Math.min(n, Math.floor(n * tAnim / CFG.drawSec));
              t.line.geometry.setDrawRange(0, drawn);
              var ph = ((tAnim % CFG.particleSec) / CFG.particleSec);
              var idx = Math.min(n - 1, Math.floor(ph * (n - 1)));
              var p = t.pts[tAnim < CFG.drawSec ? Math.max(0, drawn - 1) : idx];
              t.dot.position.set(p[0], p[1], p[2]);
            });
          });
          ctl.update();
          ren.render(scene, cam);
          placeLabels();
        },
        resize: size,
        destroy: function () {
          ctl.dispose();
          disposeTree(scene);
          if (ren.domElement.parentNode === wrap) { wrap.removeChild(ren.domElement); }
        }
      };
    }
  });
})();
