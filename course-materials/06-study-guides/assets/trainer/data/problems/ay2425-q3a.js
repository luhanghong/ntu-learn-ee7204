/* EE7204 Exam Trainer problem: Final 2024-2025 Q3(a) (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../05-past-exam-papers/ay2024-2025-sem1/exam-ay2024-2025-sem1.md (question text);
   solution as on past-exam-ay2024-2025-sem1.html#q3, re-verified with exact arithmetic. */
(function () {
  /* one RK4 run of the system from (1.5, 0); the plot reads V(t) and x2(t) from the table */
  var run = (function () {
    var h = 0.005, n = 4000, a = 1.5, b = 0, X1 = [a], X2 = [b];
    function f(x, y) { return [y - x * y * y, -2 * x - y * y * y]; }
    for (var k = 0; k < n; k += 1) {
      var k1 = f(a, b), k2 = f(a + h / 2 * k1[0], b + h / 2 * k1[1]);
      var k3 = f(a + h / 2 * k2[0], b + h / 2 * k2[1]), k4 = f(a + h * k3[0], b + h * k3[1]);
      a += h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
      b += h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
      X1.push(a); X2.push(b);
    }
    function i(t) { return Math.max(0, Math.min(n, Math.round(t / h))); }
    return {
      V: function (t) { var k = i(t); return X1[k] * X1[k] + 0.5 * X2[k] * X2[k]; },
      x2: function (t) { return X2[i(t)]; }
    };
  })();

  TRAINER.add({
    id: "ay2425-q3a",
    slot: "q3a",
    order: 20,
    part: "I",
    level: "high",
    levelWhy: String.raw`给定 $V$ 判断全局渐近稳定已连续两年考（2024-2025、2025-2026 Q3(a)），两次 $\dot V$ 都只是半负定；谢老师第 7 周的第一部分总结列出了 Lyapunov 稳定性与全局稳定。`,
    levelRef: "exam-focus.html#p-q3a",
    title: String.raw`Equilibrium and global asymptotic stability with a given $V$`,
    titleZh: String.raw`平衡点与给定 $V$ 的全局渐近稳定`,
    source: {
      kind: "final", label: "Final 2024-2025 Q3(a)", short: "24/25 Q3(a)", marks: "10",
      ref: "../../05-past-exam-papers/ay2024-2025-sem1/exam-ay2024-2025-sem1.md"
    },
    statement: String.raw`<p>Consider the nonlinear system</p>
$$\begin{aligned}\dot x_1&=x_2-x_1x_2^2,\\ \dot x_2&=-2x_1-x_2^3\end{aligned}$$
<ol class="parts">
<li>(a) Find the equilibrium state of the system. Furthermore, determine if the equilibrium state is globally asymptotically stable by choosing Lyapunov function candidate $V(x)=x_1^2+\frac{1}{2}x_2^2$. <span class="m">10 marks</span></li>
</ol>`,
    idea: String.raw`<p><mark>题目给了 $V$，就按直接法的三件事做：$V$ 正定且径向无界，算 $\dot V$，看符号。</mark>求平衡点时 $\dot x_1=0$ 能分解成 $x_2(1-x_1x_2)=0$，两种情况都要讨论。</p>
<p>本题 $\dot V=-x_2^2(2x_1^2+x_2^2)$ 只是半负定，要用条件 (ii)' 补一句。线性化在这里帮不上忙：Jacobian 的特征值是 $\pm j\sqrt2$。</p>`,
    route: [
      String.raw`$x_2(1-x_1x_2)=0$ 与 $-2x_1-x_2^3=0$：分两种情况`,
      String.raw`$x_1x_2=1$ 推出 $x_2^4=-2$，无实数解：原点是唯一平衡点`,
      String.raw`$V=x_1^2+\frac12x_2^2$ 正定、径向无界`,
      String.raw`$\dot V=-x_2^2(2x_1^2+x_2^2)\le0$`,
      String.raw`$\dot V\equiv0\Rightarrow x_2\equiv0\Rightarrow x_1\equiv0$：全局渐近稳定`
    ],
    time: String.raw`10 分，约 18 分钟：平衡点约 5 分钟，$\dot V$ 与结论约 13 分钟。展开 $\dot V$ 时交叉项 $2x_1x_2$ 正好抵消，算不出抵消就回头检查。`,
    kps: ["q3a-equilibrium", "q3a-posdef", "q3a-vdot", "q3a-semidef", "q3a-gas", "q3a-thm514"],
    notes: [
      String.raw`试卷 Q3 的 (a) 小题没有再分 (i)、(ii)；这里按"平衡点"和"全局渐近稳定"两部分分步。`
    ],
    steps: [
      {
        id: "s1", part: "(a) equilibrium", method: "a1", must: true,
        title: "Equilibrium equations",
        short: "$f(x)=0$，因式分解",
        math: String.raw`$$x_2-x_1x_2^2=x_2\big(1-x_1x_2\big)=0,\qquad -2x_1-x_2^3=0$$`,
        why: String.raw`<p>令两个 $\dot x_i$ 同时为零。第一个方程<mark>先提公因式 $x_2$</mark>，乘积为零就拆成"$x_2=0$ 或 $x_1x_2=1$"两种情况。</p>`,
        deep: String.raw`<p>$x_2-x_1x_2^2$ 两项都含 $x_2$：$x_2\cdot1-x_2\cdot x_1x_2=x_2(1-x_1x_2)$。乘积为零，至少一个因子为零，所以下一步分两种情况讨论，每种情况都要和第二个方程联立。</p>`,
        kps: ["q3a-equilibrium"]
      },
      {
        id: "s2", part: "(a) equilibrium", method: "a1", must: true, result: true,
        title: "Two cases: the origin only",
        short: "唯一平衡点：原点",
        math: String.raw`$$x_2=0:\quad -2x_1=0\ \Rightarrow\ x_1=0$$
$$x_1x_2=1:\quad x_1=-\tfrac12x_2^3\ \Rightarrow\ -\tfrac12x_2^4=1\ \Rightarrow\ x_2^4=-2\quad(\text{no real solution})$$
$$x_e=(0,0)\ \text{is the unique equilibrium}$$`,
        why: String.raw`<p>第二种情况把第二个方程解出的 $x_1=-\frac12x_2^3$ 代回 $x_1x_2=1$，得到 <mark>$x_2^4=-2$：四次方不可能是负数</mark>，所以没有实数平衡点。</p>`,
        deep: String.raw`<p>情况 1：$x_2=0$ 代入 $-2x_1-x_2^3=0$ 得 $x_1=0$。</p>
<p>情况 2：由 $-2x_1-x_2^3=0$ 得 $x_1=-\frac12x_2^3$；代入 $x_1x_2=1$：$-\frac12x_2^3\cdot x_2=-\frac12x_2^4=1$，即 $x_2^4=-2$。实数的四次方 $\ge0$，矛盾。</p>
<p>也可以写成 $x_1=\frac1{x_2}$ 代入：$-\frac2{x_2}-x_2^3=0$，两边乘 $x_2$ 得同样的 $x_2^4=-2$。</p>`,
        trap: String.raw`<p>只写"$x=0$ 显然是平衡点"会丢分：题目问的是 the equilibrium state，必须说明没有别的平衡点。</p>`,
        kps: ["q3a-equilibrium"]
      },
      {
        id: "s3", part: "(a) stability", method: "a3",
        title: "Why the linearization is silent here",
        short: "线性化：$\\pm j\\sqrt2$，无法判断",
        math: String.raw`$$\frac{\partial f}{\partial x}\Big|_{x=0}=\bm{-x_2^2 & 1-2x_1x_2\\ -2 & -3x_2^2}\Big|_{x=0}=\bm{0 & 1\\ -2 & 0},\qquad \lambda=\pm j\sqrt2$$`,
        why: String.raw`<p>这一步试卷不要求，但它说明了<mark>为什么题目必须给 $V$</mark>：Jacobian 的特征值在虚轴上，是 Theorem 5.14 的"无法判断"情形，稳定性由高阶项 $-x_1x_2^2$、$-x_2^3$ 决定。</p>`,
        deep: String.raw`<p>$\det(\lambda I-A)=\lambda^2+2$，所以 $\lambda=\pm j\sqrt2$。线性化系统是无阻尼振荡，原点只是 Lyapunov 意义下稳定；非线性系统里，三次项提供了阻尼。</p>
<p>后果：本题的原点<b>渐近稳定但不是指数稳定</b>，收敛很慢（s7 的动画能看到 $V(t)$ 衰减得很慢）。</p>`,
        pre: ["q3a-jacobian"],
        kps: ["q3a-thm514"]
      },
      {
        id: "s4", part: "(a) stability", method: "a4",
        title: String.raw`$V$ is positive definite and radially unbounded`,
        short: "$V$ 正定、径向无界",
        math: String.raw`$$V(x)=x_1^2+\tfrac12x_2^2\ \ge\ \tfrac12\|x\|^2:\qquad V(0)=0,\quad V(x)>0\ (x\ne0),\quad V\to\infty\ \text{as}\ \|x\|\to\infty$$`,
        why: String.raw`<p>两个平方项系数都为正：<mark>$V\ge\frac12(x_1^2+x_2^2)$</mark>，一个不等式同时说明正定和径向无界。</p>`,
        kps: ["q3a-posdef"]
      },
      {
        id: "s5", part: "(a) stability", method: "a5", must: true,
        title: String.raw`$\dot V$ along trajectories`,
        short: "$\\dot V=-x_2^2(2x_1^2+x_2^2)$",
        math: String.raw`$$\dot V=2x_1\dot x_1+x_2\dot x_2=2x_1\big(x_2-x_1x_2^2\big)+x_2\big(-2x_1-x_2^3\big)$$
$$\dot V=-2x_1^2x_2^2-x_2^4=-x_2^2\big(2x_1^2+x_2^2\big)\le0$$`,
        why: String.raw`<p>$\frac{\partial V}{\partial x_1}=2x_1$，$\frac{\partial V}{\partial x_2}=x_2$，再<mark>代入状态方程</mark>。$V$ 里 $x_1^2$ 的系数 1 和 $x_2^2$ 的系数 $\frac12$ 正是为了让交叉项 $2x_1x_2$ 和 $-2x_1x_2$ 抵消。</p>`,
        deep: String.raw`<p>展开：$2x_1x_2-2x_1^2x_2^2-2x_1x_2-x_2^4$。第一项与第三项抵消，剩下 $-2x_1^2x_2^2-x_2^4$，提出 $-x_2^2$：$-x_2^2(2x_1^2+x_2^2)$。括号里是平方和，非负，所以 $\dot V\le0$。</p>`,
        trap: String.raw`<p>$\frac{\partial V}{\partial x_2}=x_2$，不是 $2x_2$（$V$ 里是 $\frac12x_2^2$）。系数错了交叉项就不抵消。</p>`,
        check: String.raw`<p>代一个点：$x=(1,1)$ 时 $\dot x=(0,-3)$，$\dot V=2\cdot1\cdot0+1\cdot(-3)=-3$；公式 $-1\cdot(2+1)=-3$。✓</p>`,
        pre: ["q3a-posdef"],
        kps: ["q3a-vdot"]
      },
      {
        id: "s6", part: "(a) stability", method: "a6", must: true,
        title: String.raw`Only semidefinite: nothing but $0$ stays on $\dot V=0$`,
        short: "半负定：$x_2\\equiv0\\Rightarrow x_1\\equiv0$",
        math: String.raw`$$\dot V=0\iff x_2=0\quad(\text{the } x_1\text{ axis})$$
$$\dot V\equiv0\ \text{along a solution}\ \Rightarrow\ x_2\equiv0\ \Rightarrow\ \dot x_2=-2x_1\equiv0\ \Rightarrow\ x_1\equiv0$$`,
        why: String.raw`<p>$2x_1^2+x_2^2$ 只在原点为零，所以 $\dot V=0$ 恰好是 $x_2=0$ 这条直线。<mark>证明非零解不能一直停在这条线上</mark>，就满足了条件 (ii)'。</p>`,
        deep: String.raw`<p>$\dot V=-x_2^2(2x_1^2+x_2^2)=0$ 当且仅当 $x_2=0$ 或 $2x_1^2+x_2^2=0$；后者只有原点，所以集合就是 $x_1$ 轴。</p>
<p>若某解上 $\dot V\equiv0$，则 $x_2(t)\equiv0$，于是 $\dot x_2(t)\equiv0$；第二个方程在 $x_2=0$ 时为 $\dot x_2=-2x_1$，所以 $x_1(t)\equiv0$。只有零解满足。</p>
<p>动画：沿一条轨线画 $V(t)$ 和 $x_2(t)$。每当 $x_2$ 穿过 0，$V(t)$ 有一个水平切线（那一瞬间 $\dot V=0$），但马上又继续下降。</p>`,
        trap: String.raw`<p>不能因为 $\dot V$ 不是负定就答"不能确定"：讲义例 5.2、5.4 用的正是这种论证，这是本题主要的得分点。</p>`,
        pre: ["q3a-vdot"],
        kps: ["q3a-semidef"],
        anim: {
          type: "surface3d",
          title: String.raw`$V=x_1^2+\frac12x_2^2$ 的碗面与 $\dot V=0$ 的直线`,
          params: {
            f: function (x, y) { return x * x + 0.5 * y * y; },
            field: function (x, y) { return [y - x * y * y, -2 * x - y * y * y]; },
            box: [-2, 2, -2, 2], zscale: 0.22,
            axes: ["x_1", "x_2", "V"],
            trajs: {
              flows: { x0s: [[1.9, 1.2], [-1.8, -1.5], [0.5, 1.9]], T: 25, color: "X" }
            },
            curves: {
              axis: { p: function (s) { return [-2 + 4 * Math.pow(s, 0.4), 0]; }, s: [0, 1], color: "A", tex: String.raw`\dot V=0` }
            },
            points: { o: { at: [0, 0], color: "K" } },
            frames: [
              { show: ["surface", "o"], note: String.raw`$V=x_1^2+\frac12x_2^2$：椭圆形的碗，沿 $x_1$ 方向更陡。正定，径向无界。` },
              { show: ["surface", "o", "axis"], note: String.raw`红线 $x_2=0$ 上 $\dot V=0$：$V$ 在这里暂时不降，所以 $\dot V$ 只是半负定。` },
              { show: ["surface", "o", "axis", "flows"], note: String.raw`轨线绕着原点盘旋下降，每次穿过红线时 $\dot x_2=-2x_1\ne0$，不会停留。`, ms: 5600 }
            ]
          }
        }
      },
      {
        id: "s7", part: "(a) stability", method: "a6", must: true, result: true,
        title: "Global asymptotic stability",
        short: "结论：全局渐近稳定",
        math: String.raw`$$V>0,\quad V\to\infty,\quad \dot V\le0,\quad \dot V\not\equiv0\ \text{on nonzero solutions}$$
$$\Rightarrow\ \text{by Corollary 5.1 with (ii)', } x_e=0\ \text{is globally asymptotically stable}$$`,
        why: String.raw`<p>逐条列出 Corollary 5.1 的条件再下结论：<mark>正定、径向无界、(ii)'</mark>。三条都满足，原点全局渐近稳定。</p>`,
        deep: String.raw`<p>与 s3 对照：线性化判断不了，Lyapunov 函数却给出了全局结论，这就是直接法的价值。动画里的 $V(t)$ 下降得越来越慢：渐近稳定，但不是指数稳定。</p>`,
        kps: ["q3a-gas"],
        anim: {
          type: "plot",
          title: String.raw`沿轨线 $x(0)=(1.5,0)$ 的 $V(t)$ 与 $x_2(t)$`,
          params: {
            t: [0, 20], y: [-1.1, 2.4], yticks: [-1, 0, 1, 2],
            curves: [
              { f: run.V, tex: String.raw`$V(x(t))$`, color: "X" },
              { f: run.x2, tex: String.raw`$x_2(t)$`, color: "B" },
              { f: function (t) { return 10 * run.V(t); }, tex: String.raw`$10\,V(x(t))$`, color: "C", dash: true }
            ],
            frames: [
              { show: [0], marker: 0, note: String.raw`$V(t)$ 从 $2.25$ 一路下降，从不上升：$\dot V\le0$。` },
              { show: [0, 1], note: String.raw`$x_2(t)$ 每次穿过 0，$V(t)$ 就出现一段很平的地方（$\dot V=0$ 的瞬间），之后继续下降。` },
              { show: [0, 2], marker: 2, note: String.raw`把 $V$ 放大 10 倍（虚线）看尾部：从 $t=3$ 到 $t=20$，$V$ 只从约 $0.17$ 降到约 $0.025$。线性化是 $\pm j\sqrt2$，没有线性阻尼，所以只是渐近稳定，不是指数稳定。` }
            ]
          }
        }
      }
    ]
  });
})();
