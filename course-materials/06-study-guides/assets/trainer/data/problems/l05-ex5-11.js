/* EE7204 Exam Trainer problem: Lecture 5 (stability), Example 5.11 (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../01-lecture-notes/04-stability/lecture-05-stability.md, page 41; answers as on
   chapter-04-stability.html#nl, re-verified exactly. */
TRAINER.add({
  id: "l05-ex5-11",
  slot: "q3a",
  order: 70,
  part: "I",
  level: "high",
  levelWhy: String.raw`线性化判指数稳定是 2025-2026 Q3(a)(i) 的考法，谢老师第 6 周说"是要求的"；吸引域在第 7 周范围清单里，讲到这一条时他让大家看讲义的例子（第 7 周 1:01:40，字幕部分不清）。期末还没单独考过吸引域。`,
  levelRef: "exam-focus.html#p-q3a",
  title: String.raw`Linearize, then estimate the domain of attraction`,
  titleZh: String.raw`线性化判指数稳定，再估计吸引域`,
  source: {
    kind: "lecture", label: "Lecture 5, Example 5.11", short: "L5 Ex 5.11",
    ref: "../../01-lecture-notes/04-stability/lecture-05-stability.md"
  },
  statement: String.raw`<p>Consider</p>
$$\dot x_1=-x_1+x_1\big(x_1^2+x_2^2\big),\qquad \dot x_2=-x_2+x_2\big(x_1^2+x_2^2\big).$$
<p>Show that the equilibrium $x=0$ is exponentially stable. Taking $Q=I$, solve $A^TP+PA+Q=0$ and use $V(x)=x^TPx$ to estimate the domain of attraction.</p>`,
  idea: String.raw`<p><mark>Theorem 5.14 的标准流程：线性化判局部指数稳定，再用线性化的 Lyapunov 方程造 $V$，看非线性系统的 $\dot V$ 在哪里为负。</mark>系统写成 $\dot x=(r^2-1)x$，一切都只与 $r=\|x\|$ 有关。</p>`,
  route: [
    String.raw`平衡点：$x(r^2-1)=0$`,
    String.raw`$A=-I$，$F(x)=r^2x$；特征值 $-1,-1$：指数稳定`,
    String.raw`$A^TP+PA+I=0$：$P=\frac12I$，$V=\frac12r^2$`,
    String.raw`$\dot V=-r^2(1-r^2)$：$0\lt r\lt 1$ 时为负`,
    String.raw`估计：$\{\|x\|<1\}$`
  ],
  time: String.raw`约 12 分钟。`,
  kps: ["q3a-equilibrium", "q3a-jacobian", "q3a-thm514", "q3a-lyap-eq", "q3a-vdot", "q3a-doa"],
  notes: [
    String.raw`讲义写"Clearly, $x=0$ is the equilibrium"：它是这里要研究的平衡点，但不是唯一的，整个单位圆 $\|x\|=1$ 上的点都是平衡点（见 s1）。`,
    String.raw`讲义写"$\dot V(x)<0$ when $x\ne0$ and $\|x\|_2\le1$"：在 $\|x\|=1$ 上 $\dot V=0$，应为 $\|x\|<1$；讲义的最终结论"$\|x\|_2<1$ is a subset of the domain of attraction"是对的。`
  ],
  steps: [
    {
      id: "s1", part: "stability", method: "a1",
      title: "Equilibria",
      short: "原点和整个单位圆",
      math: String.raw`$$\dot x=\big(r^2-1\big)x,\quad r^2=x_1^2+x_2^2:\qquad \dot x=0\iff x=0\ \text{or}\ r=1$$`,
      why: String.raw`<p>两个方程有公共因子 $r^2-1$：<mark>$\dot x=(r^2-1)x$</mark>。所以除了原点，单位圆上的每一点也是平衡点。题目只问原点。</p>`,
      deep: String.raw`<p>$\dot x_1=x_1(r^2-1)$，$\dot x_2=x_2(r^2-1)$。两者同时为零：要么 $x_1=x_2=0$，要么 $r^2=1$。这一圈平衡点会成为吸引域的边界（s6）。</p>`,
      kps: ["q3a-equilibrium"]
    },
    {
      id: "s2", part: "stability", method: "a2", must: true,
      title: "Linear part and higher-order term",
      short: "$A=-I$，$F(x)=r^2x$",
      math: String.raw`$$\dot x=Ax+F(x),\qquad A=\frac{\partial f}{\partial x}(0)=\bm{-1 & 0\\ 0 & -1},\qquad F(x)=\bm{x_1(x_1^2+x_2^2)\\ x_2(x_1^2+x_2^2)}$$`,
      why: String.raw`<p>$F(x)$ 是三次项，$\|F(x)\|=\|x\|^3$，<mark>在原点的偏导全为零</mark>，所以 Jacobian 只来自线性项 $-x$。</p>`,
      kps: ["q3a-jacobian"]
    },
    {
      id: "s3", part: "stability", method: "a3", must: true, result: true,
      title: "Exponential stability",
      short: "$-1,-1$：指数稳定",
      math: String.raw`$$\lambda(A)=-1,\ -1<0\ \Rightarrow\ x=0\ \text{is (locally) exponentially stable}$$`,
      why: String.raw`<p>$A$ Hurwitz，<mark>由 Theorem 5.14 直接得指数稳定</mark>。但这只是局部的：单位圆上还有别的平衡点，不可能全局收敛到原点。</p>`,
      kps: ["q3a-thm514"]
    },
    {
      id: "s4", part: "domain of attraction", method: "a8",
      title: String.raw`Lyapunov equation with $Q=I$`,
      short: "$P=\\frac12I$",
      math: String.raw`$$A^TP+PA+I=-2P+I=0\ \Rightarrow\ P=\tfrac12I,\qquad V(x)=x^TPx=\tfrac12\big(x_1^2+x_2^2\big)$$`,
      why: String.raw`<p>$A=-I$ 与任何 $P$ 可交换，$A^TP+PA=-2P$，<mark>方程一步解出 $P=\frac12I$</mark>。</p>`,
      kps: ["q3a-lyap-eq"]
    },
    {
      id: "s5", part: "domain of attraction", method: "a5", must: true,
      title: String.raw`$\dot V$ of the nonlinear system`,
      short: "$\\dot V=-r^2(1-r^2)$",
      math: String.raw`$$\dot V=x_1\dot x_1+x_2\dot x_2=\big(r^2-1\big)\big(x_1^2+x_2^2\big)=-\big(x_1^2+x_2^2\big)+\big(x_1^2+x_2^2\big)^2$$
$$\dot V=-r^2\big(1-r^2\big)$$`,
      why: String.raw`<p>按讲义第 40 页的思路，$\dot V=-x^TQx+2x^TPF(x)$：<mark>第一项来自线性部分，恒为负；第二项来自高阶项 $F$</mark>，只有 $r$ 小时才压不过第一项。</p>`,
      deep: String.raw`<p>$-x^TQx=-r^2$；$2x^TPF(x)=x^TF(x)=r^2\cdot r^2=r^4$。合起来 $-r^2+r^4=-r^2(1-r^2)$。</p>`,
      kps: ["q3a-vdot", "q3a-quadV"]
    },
    {
      id: "s6", part: "domain of attraction", method: "a6", must: true, result: true,
      title: "Estimate of the domain of attraction",
      short: "估计：$\\|x\\|<1$",
      math: String.raw`$$0\lt r\lt 1\ \Rightarrow\ \dot V<0;\qquad \{x:\ V(x)<\tfrac12\}=\{x:\ \|x\|<1\}\ \subseteq\ \text{domain of attraction}$$`,
      why: String.raw`<p>$V=\frac12r^2$ 的水平集是圆，<mark>$\dot V<0$ 成立的最大水平集就是单位开圆盘</mark>。圆上 $\dot V=0$（那里都是平衡点），圆外 $\dot V>0$，所以结论只是局部的。</p>`,
      deep: String.raw`<p>其实这个估计就是整个吸引域：$\frac{d}{dt}r^2=2x^T\dot x=2r^2(r^2-1)$，$r<1$ 时 $r$ 单调减到 0，$r=1$ 时不动，$r>1$ 时增大并在有限时间内发散。轨线都是沿半径方向的直线（动画）。</p>`,
      trap: String.raw`<p>写成 $\|x\|\le1$ 是错的：圆上的点是平衡点，不会收敛到原点。</p>`,
      kps: ["q3a-doa"],
      anim: {
        type: "surface3d",
        title: String.raw`$V=\frac12\|x\|^2$ 与单位圆上的平衡点`,
        params: {
          f: function (x, y) { return 0.5 * (x * x + y * y); },
          field: function (x, y) { var r2 = x * x + y * y; return [x * (r2 - 1), y * (r2 - 1)]; },
          box: [-1.6, 1.6, -1.6, 1.6], zscale: 0.9,
          axes: ["x_1", "x_2", "V"],
          trajs: {
            inside: { x0s: [[0.9, 0.3], [-0.5, 0.8], [-0.6, -0.7], [0.4, -0.85], [0.05, 0.97]], T: 8, color: "X" },
            outside: { x0s: [[1.02, 0.3], [-0.75, 0.75], [0.2, -1.1]], T: 2.2, color: "A" }
          },
          curves: {
            ring: { p: function (s) { return [Math.cos(s), Math.sin(s)]; }, s: [0.785, 7.069], color: "D", tex: String.raw`\|x\|=1` }
          },
          points: { o: { at: [0, 0], color: "C" } },
          frames: [
            { show: ["surface", "o", "ring"], note: String.raw`碗面 $V=\frac12\|x\|^2$；紫色圆 $\|x\|=1$ 上每一点都是平衡点，也是 $\dot V=0$ 的地方。` },
            { show: ["surface", "o", "ring", "inside"], note: String.raw`圆内出发：$\dot V=-r^2(1-r^2)<0$，轨线沿半径直线滑到原点。`, ms: 4400 },
            { show: ["surface", "o", "ring", "inside", "outside"], note: String.raw`圆外出发（红色）：$\dot V>0$，轨线沿半径向外发散。所以吸引域的估计是 $\|x\|<1$，而且正好就是整个吸引域。`, ms: 5200 }
          ]
        }
      }
    }
  ]
});
