/* EE7204 Exam Trainer problem: Final 2025-2026 Q3(a) (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../05-past-exam-papers/ay2025-2026-sem1/exam-ay2025-2026-sem1.md (question text);
   solution as on past-exam-ay2025-2026-sem1.html#q3, re-verified with exact arithmetic. */
(function () {
  /* x1(t) of the nonlinear system from (a, 0), RK4 table, for the plot animation */
  function nonlin(a) {
    var h = 0.005, n = 2400, p = a, v = 0, xs = [a];
    function f(x, y) { return [y, -x - y - x * x * y]; }
    for (var k = 0; k < n; k += 1) {
      var k1 = f(p, v), k2 = f(p + h / 2 * k1[0], v + h / 2 * k1[1]);
      var k3 = f(p + h / 2 * k2[0], v + h / 2 * k2[1]), k4 = f(p + h * k3[0], v + h * k3[1]);
      p += h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
      v += h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
      xs.push(p);
    }
    return function (t) { return xs[Math.max(0, Math.min(n, Math.round(t / h)))]; };
  }
  function lin(a) {
    var w = Math.sqrt(3) / 2;
    return function (t) { return a * Math.exp(-t / 2) * (Math.cos(w * t) + Math.sin(w * t) / Math.sqrt(3)); };
  }

  TRAINER.add({
    id: "ay2526-q3a",
    slot: "q3a",
    order: 10,
    part: "I",
    level: "high",
    levelWhy: String.raw`非线性系统加给定 $V$ 已连续两年考（2024-2025、2025-2026 Q3(a)），而且两次 $\dot V$ 都只是半负定；谢老师第 6 周说"用线性化判断非线性系统的稳定性是要求的"。`,
    levelRef: "exam-focus.html#p-q3a",
    title: String.raw`Linearization, exponential stability and a Lyapunov function`,
    titleZh: String.raw`线性化、指数稳定与全局渐近稳定`,
    source: {
      kind: "final", label: "Final 2025-2026 Q3(a)", short: "25/26 Q3(a)", marks: "10",
      ref: "../../05-past-exam-papers/ay2025-2026-sem1/exam-ay2025-2026-sem1.md"
    },
    statement: String.raw`<p>Consider a nonlinear system described by</p>
$$\begin{aligned}\dot x_1&=x_2,\\ \dot x_2&=-x_1-x_2-x_1^2x_2,\end{aligned}$$
<p>and answer the following questions.</p>
<ol class="parts">
<li>(i) Find the equilibrium of the system and the linearized system associated with the equilibrium. Determine if the equilibrium is exponentially stable.</li>
<li>(ii) Determine if the equilibrium is globally asymptotically stable by choosing Lyapunov function candidate $V(x)=\frac{1}{2}x_1^2+\frac{1}{2}x_2^2$. <span class="m">10 marks</span></li>
</ol>`,
    idea: String.raw`<p><mark>看到"exponentially stable"就线性化，看到"globally"和给定的 $V$ 就用直接法。</mark>(i) 是局部问题：Jacobian 的特征值全在左半平面即可。(ii) 是全局问题：$V$ 正定、径向无界，再看 $\dot V$ 的符号。</p>
<p>本题的关键：$\dot V=-x_2^2(1+x_1^2)$ 只是<b>半负定</b>（在 $x_1$ 轴上为零），必须再说明没有非零解能一直停在 $x_1$ 轴上。</p>`,
    route: [
      String.raw`$f(x)=0$：$x_2=0$，再得 $x_1=0$，唯一平衡点是原点`,
      String.raw`Jacobian 在原点：$A=\bm{0&1\\-1&-1}$`,
      String.raw`$\lambda^2+\lambda+1=0$，实部 $-\frac12<0$：局部指数稳定`,
      String.raw`(ii) $V$ 正定、径向无界；$\dot V=-x_2^2(1+x_1^2)\le0$`,
      String.raw`$\dot V\equiv0\Rightarrow x_2\equiv0\Rightarrow x_1\equiv0$：条件 (ii)' 成立，全局渐近稳定`
    ],
    time: String.raw`共 10 分，约 18 分钟：(i) 约 7 分钟，(ii) 约 11 分钟。最容易丢分的是 (ii) 最后一句：写出 $\dot V\le0$ 之后还要论证 (ii)'。`,
    kps: ["q3a-equilibrium", "q3a-jacobian", "q3a-thm514", "q3a-posdef", "q3a-vdot", "q3a-semidef", "q3a-gas"],
    notes: [
      String.raw`(i) 和 (ii) 合计 10 分，试卷没有分开给分。`
    ],
    steps: [
      {
        id: "s1", part: "(i)", method: "a1", must: true,
        title: "Equilibrium",
        short: "平衡点：$f(x)=0$",
        math: String.raw`$$x_2=0,\qquad -x_1-x_2-x_1^2x_2=0\ \Rightarrow\ -x_1=0$$
$$x_e=(0,0)\ \text{is the unique equilibrium}$$`,
        why: String.raw`<p>平衡点就是让<mark>所有 $\dot x_i$ 同时为零</mark>的状态。第一个方程直接给出 $x_2=0$，代入第二个方程只剩 $-x_1=0$。</p>`,
        deep: String.raw`<p>把 $x_2=0$ 代入 $-x_1-x_2-x_1^2x_2$：后两项都含因子 $x_2$，都变成 0，只剩 $-x_1=0$，所以 $x_1=0$。没有别的分支，原点是<b>唯一</b>平衡点。写"unique"能拿分：(ii) 问的"全局"正是相对于这个唯一平衡点。</p>`,
        kps: ["q3a-equilibrium"]
      },
      {
        id: "s2", part: "(i)", method: "a2", must: true,
        title: "Linearized system",
        short: "Jacobian 在原点",
        math: String.raw`$$\frac{\partial f}{\partial x}=\bm{0 & 1\\ -1-2x_1x_2 & -1-x_1^2}$$
$$\delta\dot x=A\,\delta x,\qquad A=\frac{\partial f}{\partial x}\Big|_{x=0}=\bm{0 & 1\\ -1 & -1}$$`,
        why: String.raw`<p>线性化就是在平衡点处取一阶 Taylor 展开：<mark>先对每个 $f_i$ 求偏导，再代入 $x=0$</mark>。非线性项 $x_1^2x_2$ 是三次项，它的偏导在原点都是 0，所以线性化只剩 $-x_1-x_2$。</p>`,
        deep: String.raw`<p>$f_1=x_2$：$\frac{\partial f_1}{\partial x_1}=0$，$\frac{\partial f_1}{\partial x_2}=1$。</p>
<p>$f_2=-x_1-x_2-x_1^2x_2$：$\frac{\partial f_2}{\partial x_1}=-1-2x_1x_2$，$\frac{\partial f_2}{\partial x_2}=-1-x_1^2$。</p>
<p>代入 $x_1=x_2=0$ 得 $A$。因为平衡点就是原点，$\delta x=x-x_e=x$，所以线性化系统也可以直接写成 $\dot x=Ax$。</p>`,
        trap: String.raw`<p>先代入再求导会出错：例如先令 $x_1=0$ 再对 $x_1$ 求导，会把 $-1$ 也丢掉。顺序是先求导，后代入。</p>`,
        pre: ["q3a-equilibrium"],
        kps: ["q3a-jacobian"]
      },
      {
        id: "s3", part: "(i)", method: "a3", must: true, result: true,
        title: "Exponential stability",
        short: "特征值实部 $<0$：指数稳定",
        math: String.raw`$$\det(\lambda I-A)=\lambda^2+\lambda+1=0,\qquad \lambda=-\tfrac12\pm j\tfrac{\sqrt3}{2}$$
$$\operatorname{Re}\lambda=-\tfrac12<0\ \Rightarrow\ A\ \text{Hurwitz}\ \Rightarrow\ x_e=0\ \text{is (locally) exponentially stable}$$`,
        why: String.raw`<p>Theorem 5.14：<mark>Jacobian 的特征值全在开左半平面，非线性系统的平衡点就是（局部）指数稳定</mark>。这是线性化能给出的最强结论，但只在原点附近成立。</p>`,
        deep: String.raw`<p>$\lambda I-A=\bm{\lambda & -1\\ 1 & \lambda+1}$，行列式 $\lambda(\lambda+1)+1=\lambda^2+\lambda+1$。判别式 $1-4=-3<0$，所以是一对共轭复根 $\frac{-1\pm j\sqrt3}{2}$。</p>
<p>更快的判据：二阶矩阵 $\operatorname{tr}A=-1<0$、$\det A=1>0$，直接说明两个特征值实部都为负。</p>
<p>动画对比了非线性系统与线性化系统的 $x_1(t)$：初值小的时候两条曲线几乎重合；初值大时差别明显，这就是"局部"的含义。</p>`,
        trap: String.raw`<p>不要写成"globally exponentially stable"：线性化只给局部结论。全局结论要靠 (ii) 的 Lyapunov 函数。</p>`,
        check: String.raw`<p>$\lambda_1+\lambda_2=-1=\operatorname{tr}A$，$\lambda_1\lambda_2=\frac14+\frac34=1=\det A$。✓</p>`,
        pre: ["q3a-trace-det"],
        kps: ["q3a-thm514"],
        anim: {
          type: "plot",
          title: String.raw`非线性系统与线性化系统的 $x_1(t)$`,
          params: {
            t: [0, 12], y: [-0.8, 2.1], yticks: [-0.5, 0, 0.5, 1, 1.5, 2],
            curves: [
              { f: nonlin(0.4), tex: String.raw`$x_1$, nonlinear, $x(0)=(0.4,0)$`, color: "X" },
              { f: lin(0.4), tex: String.raw`$x_1$, linearized`, color: "B", dash: true },
              { f: nonlin(2), tex: String.raw`$x_1$, nonlinear, $x(0)=(2,0)$`, color: "C" },
              { f: lin(2), tex: String.raw`$x_1$, linearized`, color: "A", dash: true }
            ],
            frames: [
              { show: [0, 1], marker: 0, note: String.raw`初值小（$x(0)=(0.4,0)$）：非线性解与线性化解几乎重合，都按 $e^{-t/2}$ 振荡衰减。` },
              { show: [0, 1, 2, 3], note: String.raw`初值大（$x(0)=(2,0)$）：$-x_1^2x_2$ 这一项加大了阻尼，两条曲线明显分开。线性化只在原点附近可信。` },
              { show: [2, 3], marker: 2, note: String.raw`本例的非线性解仍然收敛，但这一点线性化证明不了，要靠 (ii) 的 Lyapunov 函数。` }
            ]
          }
        }
      },
      {
        id: "s4", part: "(ii)", method: "a4",
        title: String.raw`$V$ is positive definite and radially unbounded`,
        short: "$V$ 正定、径向无界",
        math: String.raw`$$V(x)=\tfrac12\big(x_1^2+x_2^2\big)=\tfrac12\|x\|^2:\qquad V(0)=0,\quad V(x)>0\ (x\ne0),\quad V\to\infty\ \text{as}\ \|x\|\to\infty$$`,
        why: String.raw`<p>直接法的前提：$V$ 必须<mark>正定</mark>，要得到"全局"还必须<mark>径向无界</mark>。$V$ 正好是范数平方的一半，两条都立刻成立，写一行即可。</p>`,
        kps: ["q3a-posdef"]
      },
      {
        id: "s5", part: "(ii)", method: "a5", must: true,
        title: String.raw`$\dot V$ along trajectories`,
        short: "$\\dot V=-x_2^2(1+x_1^2)$",
        math: String.raw`$$\dot V=x_1\dot x_1+x_2\dot x_2=x_1x_2+x_2\big(-x_1-x_2-x_1^2x_2\big)$$
$$\dot V=-x_2^2-x_1^2x_2^2=-x_2^2\big(1+x_1^2\big)\le0$$`,
        why: String.raw`<p>链式法则 $\dot V=\frac{\partial V}{\partial x_1}\dot x_1+\frac{\partial V}{\partial x_2}\dot x_2$，再<mark>把状态方程代进去</mark>。交叉项 $x_1x_2$ 与 $-x_1x_2$ 抵消，这正是这个 $V$ 好用的原因。</p>`,
        deep: String.raw`<p>$\frac{\partial V}{\partial x_1}=x_1$，$\frac{\partial V}{\partial x_2}=x_2$。代入 $\dot x_1=x_2$、$\dot x_2=-x_1-x_2-x_1^2x_2$：</p>
$$x_1x_2-x_1x_2-x_2^2-x_1^2x_2^2$$
<p>前两项抵消，剩下两项都有因子 $-x_2^2$，提出来得 $-x_2^2(1+x_1^2)$。因为 $x_2^2\ge0$ 且 $1+x_1^2\ge1>0$，所以 $\dot V\le0$。</p>`,
        trap: String.raw`<p>写成 $\dot V<0$ 是错的：$x_2=0$、$x_1\ne0$ 时 $\dot V=0$。这里只能写 $\le0$。</p>`,
        pre: ["q3a-posdef"],
        kps: ["q3a-vdot"]
      },
      {
        id: "s6", part: "(ii)", method: "a6", must: true,
        title: String.raw`Only semidefinite: who can stay on $\dot V=0$?`,
        short: "半负定：$\\dot V\\equiv0\\Rightarrow x\\equiv0$",
        math: String.raw`$$\dot V=0\iff x_2=0\quad(\text{the whole } x_1\text{ axis})$$
$$\dot V\equiv0\ \text{along a solution}\ \Rightarrow\ x_2\equiv0\ \Rightarrow\ \dot x_2=-x_1\equiv0\ \Rightarrow\ x_1\equiv0$$`,
        why: String.raw`<p>$\dot V$ 在整条 $x_1$ 轴上为零，所以 Corollary 5.1 的条件 (ii)（负定）不成立。改用讲义第 18 页的<mark>条件 (ii)'：$\dot V\le0$，且沿任何非零解 $\dot V$ 不恒为零</mark>。</p>`,
        deep: String.raw`<p>设某个解在一段时间内一直满足 $\dot V=0$，则这段时间里 $x_2(t)\equiv0$。恒为零的函数导数也为零：$\dot x_2\equiv0$。代入第二个状态方程，$x_2=0$ 时 $\dot x_2=-x_1-0-0=-x_1$，所以 $x_1\equiv0$。</p>
<p>结论：只有零解能一直停在 $\{\dot V=0\}$ 上。几何上看（动画）：轨线可以碰到 $x_1$ 轴，但碰到时 $\dot x_2=-x_1\ne0$，马上就离开，$V$ 继续下降。</p>`,
        trap: String.raw`<p>两种常见错误：一是看到 $\dot V\le0$ 就写"只是稳定"或"无法判断"，丢掉后面的分；二是只说"$\dot V=0$ 当 $x_2=0$"而不代回状态方程，论证不完整。</p>`,
        pre: ["q3a-vdot"],
        kps: ["q3a-semidef"],
        anim: {
          type: "surface3d",
          title: String.raw`$V$ 的碗面、轨线与 $\dot V=0$ 的集合`,
          params: {
            f: function (x, y) { return 0.5 * (x * x + y * y); },
            field: function (x, y) { return [y, -x - y - x * x * y]; },
            box: [-2, 2, -2, 2], zscale: 0.3,
            axes: ["x_1", "x_2", "V"],
            trajs: {
              flows: { x0s: [[1.9, 0.8], [-1.8, -1], [0.2, 1.9], [-0.6, -1.9]], T: 12, color: "X" }
            },
            curves: {
              axis: { p: function (s) { return [-2 + 4 * Math.pow(s, 0.4), 0]; }, s: [0, 1], color: "A", tex: String.raw`\dot V=0` }
            },
            points: { o: { at: [0, 0], tex: "x_e", color: "K" } },
            frames: [
              { show: ["surface", "o"], note: String.raw`$V=\frac12\|x\|^2$ 是一个碗：原点最低（正定），往外无限升高（径向无界）。` },
              { show: ["surface", "o", "axis"], note: String.raw`红线是 $\dot V=0$ 的集合，也就是整条 $x_1$ 轴：在这里 $V$ 暂时不下降，所以 $\dot V$ 只是半负定。` },
              { show: ["surface", "o", "flows"], note: String.raw`系统的轨线画在碗面上：从四个远处的初值出发，$V$ 一路下降，最后都滑到原点。` },
              { show: ["surface", "o", "axis", "flows"], note: String.raw`轨线会穿过红线，但不会停在上面：在 $x_1$ 轴上 $\dot x_2=-x_1\ne0$，状态马上离开。这就是条件 (ii)'。`, ms: 5200 }
            ]
          }
        }
      },
      {
        id: "s7", part: "(ii)", method: "a6", must: true, result: true,
        title: "Global asymptotic stability",
        short: "结论：全局渐近稳定",
        math: String.raw`$$V>0,\quad V\to\infty,\quad \dot V\le0,\quad \dot V\not\equiv0\ \text{on nonzero solutions}$$
$$\Rightarrow\ \text{by Corollary 5.1 with (ii)', } x_e=0\ \text{is globally asymptotically stable}$$`,
        why: String.raw`<p>把三个条件<mark>逐条写出来再下结论</mark>：正定（s4）、径向无界（s4）、(ii)'（s5、s6）。缺了径向无界，只能得到局部渐近稳定。</p>`,
        deep: String.raw`<p>对比 (i)：线性化只说明原点附近是指数稳定；(ii) 的 Lyapunov 函数把结论推广到整个平面。两问合在一起：原点<b>局部指数稳定</b>，并且<b>全局渐近稳定</b>。</p>`,
        check: String.raw`<p>与 (i) 一致吗？全局渐近稳定蕴含局部渐近稳定，与 Jacobian 特征值实部为负的结论没有矛盾。✓</p>`,
        kps: ["q3a-gas"]
      }
    ]
  });
})();
