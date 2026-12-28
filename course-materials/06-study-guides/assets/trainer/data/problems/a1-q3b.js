/* EE7204 Exam Trainer problem: Assignment 1 Q3(b) (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../04-assignments/01-assignment-1/assignment-01.md (question text); self-written
   solution, every number checked with exact arithmetic. */
TRAINER.add({
  id: "a1-q3b",
  slot: "q3a",
  order: 40,
  part: "I",
  level: "high",
  levelWhy: String.raw`平衡点、线性化与指数稳定正是 2025-2026 Q3(a)(i) 的考法，谢老师第 6 周说用线性化判断稳定性"是要求的"；吸引域的估计在第 7 周的范围清单里，但期末还没单独考过。`,
  levelRef: "exam-focus.html#p-q3a",
  title: String.raw`Equilibria, exponential stability and the domain of attraction`,
  titleZh: String.raw`平衡点、指数稳定与吸引域估计`,
  source: {
    kind: "assignment", label: "Assignment 1 Q3(b)", short: "A1 Q3(b)",
    ref: "../../04-assignments/01-assignment-1/assignment-01.md"
  },
  statement: String.raw`<p>Consider the system</p>
$$\begin{aligned}\dot x_1&=-2x_1+x_1\big(x_1^2+x_2^2\big)\\ \dot x_2&=-x_2+x_2\big(x_1^2+x_2^2\big)\end{aligned}$$
<p>Find the equilibriums and show that the equilibrium at the origin is exponentially stable. Further, determine an estimate for the domain of attraction of the equilibrium at the origin.</p>`,
  idea: String.raw`<p><mark>这个系统可以显式解出来</mark>：两个方程共用同一个非线性因子 $r^2$，设 $x_i=\sigma(t)\,w_i(t)$，$w$ 走线性系统，$\sigma$ 吸收非线性，就得到一条关于 $\sigma^{-2}$ 的可积方程。于是吸引域不是估计，而是精确算出。</p>
<p>指数稳定用最简单的 $V=r^2$ 直接证明，顺便给出一个不用解方程的保守估计：单位圆内部。</p>`,
  route: [
    String.raw`平衡点：两式相减得 $x_1x_2=0$，再分两条坐标轴`,
    String.raw`$\frac{d}{dt}r^2\le-2r^2(1-r^2)$：原点指数稳定，单位圆内都收敛`,
    String.raw`$x_i=\sigma w_i$：$\frac{d}{dt}\sigma^{-2}=-2\|w\|^2$，可积`,
    String.raw`$\sigma^{-2}\to1-\frac12x_{10}^2-x_{20}^2$：正、零、负决定收敛、不收敛、有限时间发散`
  ],
  time: String.raw`没有给分值；按 10 分题算，约 18 分钟。考试时写出单位圆估计就已回答"an estimate"；精确解是加强版。`,
  kps: ["q3a-equilibrium", "q3a-jacobian", "q3a-thm514", "q3a-vdot", "q3a-doa"],
  notes: [
    String.raw`"equilibriums" 照原文保留。`,
    String.raw`吸引域的估计不唯一。题目只要一个估计，$r\lt1$ 已经够用；本页另外给出精确的边界。`
  ],
  steps: [
    {
      id: "s1", part: "equilibria", method: "a1", must: true, result: true,
      title: "All equilibria",
      short: "五个平衡点",
      math: String.raw`$$x_1(r^2-2)=0,\quad x_2(r^2-1)=0\ \Rightarrow\ x_1x_2\big[(r^2-1)-(r^2-2)\big]=x_1x_2=0$$
$$x_1=0:\ x_2(x_2^2-1)=0;\qquad x_2=0:\ x_1(x_1^2-2)=0$$
$$(0,0),\quad(0,\pm1),\quad(\pm\sqrt2,0)$$`,
      why: String.raw`<p>第一式乘 $x_2$、第二式乘 $x_1$ 再相减，<mark>$r^2$ 消掉，只剩 $x_1x_2=0$</mark>：平衡点全在坐标轴上，两条轴各解一个一元三次方程。</p>`,
      check: String.raw`<p>代入 $(\sqrt2,0)$：$r^2=2$，$\dot x_1=0$，$\dot x_2=0$。✓ 代入 $(0,1)$：$r^2=1$，两式都为 0。✓</p>`,
      kps: ["q3a-equilibrium"]
    },
    {
      id: "s2", part: "exponential stability", method: "a5", must: true, result: true,
      title: String.raw`Exponential stability with $V=r^2$`,
      short: "$V=r^2$：指数稳定",
      math: String.raw`$$\frac{d}{dt}r^2=2x_1^2(r^2-2)+2x_2^2(r^2-1)=-2(2x_1^2+x_2^2)+2r^4\le-2r^2(1-r^2)$$
$$r(0)\le\rho\lt1\ \Rightarrow\ r(t)\le e^{-(1-\rho^2)t}\,r(0)$$`,
      why: String.raw`<p>用 $2x_1^2+x_2^2\ge r^2$ 放缩。<mark>在 $r\le\rho\lt1$ 内 $r$ 单调减，衰减率至少 $1-\rho^2$</mark>，这就是指数稳定的定义，而且同时得到一个吸引域估计 $r\lt1$。</p>`,
      deep: String.raw`<p>$r$ 单调减保证轨线不离开 $r\le\rho$，所以不等式一直有效：$\frac{d}{dt}r^2\le-2(1-\rho^2)r^2$，积分即得。</p>`,
      kps: ["q3a-vdot", "q3a-doa"]
    },
    {
      id: "s3", part: "exponential stability", method: "a3", must: true,
      title: "Cross-check by linearization",
      short: "Jacobian $\\diag(-2,-1)$",
      math: String.raw`$$\dot x=\bm{-2 & 0\\ 0 & -1}x+r^2x,\qquad \|r^2x\|=\|x\|^3\ \Rightarrow\ \lambda=-2,\,-1$$`,
      why: String.raw`<p>期末更常用的写法：<mark>非线性项是三阶小量，线性部分就是 $\diag(-2,-1)$，特征值全负，由 Theorem 5.14 局部指数稳定</mark>。两种证法任选其一。</p>`,
      pre: ["q3a-equilibrium"],
      kps: ["q3a-jacobian", "q3a-thm514"]
    },
    {
      id: "s4", part: "domain of attraction", method: "a6",
      title: "Split off the common nonlinear factor",
      short: "$x=\\sigma w$",
      math: String.raw`$$x_i=\sigma w_i,\quad \dot w_1=-2w_1,\ \dot w_2=-w_2,\ w(0)=x(0),\qquad \dot\sigma=r^2\sigma,\ \sigma(0)=1$$
$$r^2=\sigma^2\|w\|^2\ \Rightarrow\ \frac{d}{dt}\sigma^{-2}=-2\sigma^{-3}\dot\sigma=-2\|w\|^2$$`,
      why: String.raw`<p>两个方程的非线性项都是"$r^2$ 乘自己"，所以<mark>可以用同一个标量 $\sigma$ 吸收</mark>，这是 Bernoulli 方程的套路。$\sigma^{-2}$ 的导数只含已知函数，直接积分。</p>`,
      deep: String.raw`<p>检验：$\dot x_1=\dot\sigma w_1+\sigma\dot w_1=r^2x_1-2x_1$，$\dot x_2=r^2x_2-x_2$，与原方程一致。</p>`,
      kps: ["q3a-doa"]
    },
    {
      id: "s5", part: "domain of attraction", method: "a6", must: true,
      title: "Closed-form solution",
      short: "显式解",
      math: String.raw`$$\sigma^{-2}(t)=1-\tfrac12x_{10}^2\big(1-e^{-4t}\big)-x_{20}^2\big(1-e^{-2t}\big)$$
$$x_1(t)=\sigma(t)\,x_{10}e^{-2t},\qquad x_2(t)=\sigma(t)\,x_{20}e^{-t}$$`,
      why: String.raw`<p>$\|w\|^2=x_{10}^2e^{-4t}+x_{20}^2e^{-2t}$，从 0 积到 $t$。<mark>$\sigma^{-2}$ 从 1 开始单调下降</mark>，所有问题归结为它会不会降到零。</p>`,
      kps: ["q3a-doa"]
    },
    {
      id: "s6", part: "domain of attraction", method: "a6", must: true, result: true,
      title: "The domain of attraction",
      short: "$\\frac12x_1^2+x_2^2<1$",
      math: String.raw`$$\sigma^{-2}(\infty)=1-\big(\tfrac12x_{10}^2+x_{20}^2\big)$$
$$\Omega=\big\{x:\ \tfrac12x_1^2+x_2^2\lt1\big\}\qquad(\text{contains the simple estimate } r\lt1)$$`,
      why: String.raw`<p>极限为正：$\sigma$ 有界，$x\to0$。极限为负：$\sigma^{-2}$ 在有限时间到零，$x$ 发散。<mark>分界正是椭圆 $\frac12x_1^2+x_2^2=1$</mark>，另外四个平衡点都在上面，所以这不只是估计，而是整个吸引域。</p>`,
      deep: String.raw`<p>恰在椭圆上：$\sigma^{-2}=\frac12x_{10}^2e^{-4t}+x_{20}^2e^{-2t}$，于是 $x_{20}\ne0$ 时 $x_2^2\to1$，$x_{20}=0$ 时 $x_1^2=2$ 不动。都不趋于原点。</p>`,
      trap: String.raw`<p>不要写"全局"稳定：椭圆外的轨线在有限时间内发散。</p>`,
      kps: ["q3a-doa"],
      anim: {
        type: "surface3d",
        title: String.raw`$E=\frac12x_1^2+x_2^2$ 与吸引域的边界 $E=1$`,
        params: {
          f: function (x, y) { return 0.5 * x * x + y * y; },
          field: function (x, y) { var r2 = x * x + y * y; return [x * (r2 - 2), y * (r2 - 1)]; },
          box: [-2, 2, -1.6, 1.6], zscale: 0.3,
          axes: ["x_1", "x_2", "E"],
          trajs: {
            inside: { x0s: [[1.2, 0.5], [-1.1, -0.55], [0.3, 0.9], [-0.5, 0.8], [1.25, -0.45]], T: 6, color: "X" },
            outside: { x0s: [[1.3, 0.6], [-0.4, 1.1], [-1.5, -0.3]], T: 1.2, color: "A" }
          },
          curves: {
            edge: { p: function (s) { return [Math.sqrt(2) * Math.cos(s), Math.sin(s)]; }, s: [0.785, 7.069], color: "D", tex: "E=1" }
          },
          points: {
            e1: { at: [1.4142, 0], color: "K" }, e2: { at: [-1.4142, 0], color: "K" },
            e3: { at: [0, 1], color: "K" }, e4: { at: [0, -1], color: "K" }, o: { at: [0, 0], color: "C" }
          },
          frames: [
            { show: ["surface", "o"], note: String.raw`$E=\frac12x_1^2+x_2^2$ 决定 $\sigma^{-2}(\infty)=1-E(x_0)$：沿 $x_1$ 方向更平的椭圆碗。` },
            { show: ["surface", "o", "edge", "e1", "e2", "e3", "e4"], note: String.raw`紫色椭圆是水平集 $E=1$，即 $\frac12x_1^2+x_2^2=1$；其余四个平衡点（黑点）正好在它上面。` },
            { show: ["surface", "o", "edge", "inside"], note: String.raw`椭圆内出发的轨线：$\sigma$ 保持有界，$x_i=\sigma w_i$ 随 $w_i$ 一起趋于零。`, ms: 4600 },
            { show: ["surface", "o", "edge", "inside", "outside"], note: String.raw`椭圆外出发的轨线（红色）：$\sigma^{-2}$ 在有限时间内降到零，状态发散。所以只能得到局部结论。`, ms: 5200 }
          ]
        }
      }
    }
  ]
});
