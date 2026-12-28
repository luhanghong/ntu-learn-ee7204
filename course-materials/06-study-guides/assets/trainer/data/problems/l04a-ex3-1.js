/* EE7204 Exam Trainer problem: Lecture 4a (Chapter 3 deck) Example 3.1 (Part I, Prof. Xie Lihua,
   School of EEE). Source: ../01-lecture-notes/03-solution-of-state-space-equations/lecture-04a-solution-of-state-space-equations.md
   (Page 5; the same example is Example 4.1 of lecture-04-state-space-solutions.md); answers as on
   chapter-03-solution-of-state-space-equations.html#m-lap, re-verified with exact arithmetic. */
TRAINER.add({
  id: "l04a-ex3-1",
  slot: "q1",
  order: 70,
  part: "I",
  level: "high",
  levelWhy: String.raw`拉氏变换法是题目不指定变换时的捷径（Prof. Xie，Week 7）；2024-2025 Q1(a) 的响应就用 $(sI-A)^{-1}$ 一次算完。期末 Q1 求变换的一问本身要求用特征向量，所以此法排在 Jordan 法之后。`,
  levelRef: "exam-focus.html#h-w07",
  title: String.raw`$e^{At}$ by the Laplace transform and the full solution $x(t)$`,
  titleZh: String.raw`拉氏变换求 $e^{At}$ 并写出解 $x(t)$`,
  source: {
    kind: "lecture", label: "Lecture 4a Example 3.1", short: "L4a Ex 3.1",
    ref: "../../01-lecture-notes/03-solution-of-state-space-equations/lecture-04a-solution-of-state-space-equations.md"
  },
  statement: String.raw`<p>Consider the state equation with $t_0=0$:</p>
$$\dot{\mathbf x}(t)=\bm{0 & -1\\ 1 & -2}\mathbf x(t)+\bm{0\\ 1}u(t)$$
<p>Compute $e^{At}=\mathcal L^{-1}(sI-A)^{-1}$ and hence write the solution $\mathbf x(t)$ for an initial state $\mathbf x(0)$ and an input $u(t)$.</p>`,
  idea: String.raw`<p><mark>$2\times2$ 矩阵用拉氏变换最快</mark>：逆矩阵一眼写出，每个元素做部分分式再查表。二重极点 $-1$ 会给出 $e^{-t}$ 和 $te^{-t}$。然后套完整响应公式，$e^{A(t-\tau)}B$ 就是 $e^{At}$ 的第 2 列。</p>`,
  route: [
    String.raw`$sI-A$，$\Delta(s)=(s+1)^2$`,
    String.raw`$(sI-A)^{-1}=\frac{1}{(s+1)^2}\bm{s+2&-1\\1&s}$`,
    String.raw`分子凑成 $(s+1)$ 的多项式，逐项查表`,
    String.raw`$x(t)=e^{At}x(0)+\int_0^te^{A(t-\tau)}Bu(\tau)d\tau$，$B=e_2$ 取第 2 列`
  ],
  time: String.raw`讲义例题没有分值；求 $e^{At}$ 约 8 分钟，写出 $x(t)$ 约 3 分钟。`,
  notes: [
    String.raw`同一个 $A$ 也是 2025-2026 Q1 中 $A$ 的左上角 $2\times2$ 块，以及 2023-2024 Q1（与 Assignment 1 Q2(b) 是同一系统）中 $A$ 的右下角 $2\times2$ 块：那两份期末 $e^{At}$ 里对应位置的 $(1+t)e^{-t}$、$-te^{-t}$、$te^{-t}$、$(1-t)e^{-t}$ 就来自这里。`,
    String.raw`讲义只写到卷积积分为止。第 3 章速查页把它补成 $x(0)=e_1$、$u=1$ 的具体数值，可作为额外练习（不属于本例题）。`
  ],
  kps: ["charpoly", "q1-laplace-eat", "partial-fraction", "eAt", "response"],
  steps: [
    {
      id: "s1", method: "m1", must: true,
      title: String.raw`$sI-A$ and its determinant`,
      short: "$\\Delta(s)=(s+1)^2$",
      math: String.raw`$$sI-A=\bm{s & 1\\ -1 & s+2},\qquad \Delta(s)=s(s+2)+1=(s+1)^2$$`,
      why: String.raw`<p>非对角元变号：$a_{12}=-1$ 变 $1$，$a_{21}=1$ 变 $-1$。<mark>二重根 $-1$</mark>：答案里一定有 $e^{-t}$ 和 $te^{-t}$。</p>`,
      deep: String.raw`<p>$\det\bm{s&1\\-1&s+2}=s(s+2)-(1)(-1)=s^2+2s+1=(s+1)^2$。</p>
<p>为什么一定有 $te^{-t}$：$A+I=\bm{1&-1\\1&-1}$ 秩为 1，$-1$ 只有一个特征向量，$A$ 是一个 $2\times2$ Jordan 块，不能对角化。</p>`,
      check: String.raw`<p>$\operatorname{tr}A=-2=(-1)+(-1)$，$\det A=0\cdot(-2)-(-1)(1)=1=(-1)(-1)$ ✓。</p>`,
      kps: ["charpoly"]
    },
    {
      id: "s2", method: "m7", must: true,
      title: String.raw`Invert the $2\times2$ matrix`,
      short: "$(sI-A)^{-1}$",
      math: String.raw`$$(sI-A)^{-1}=\frac{1}{(s+1)^2}\bm{s+2 & -1\\ 1 & s}=\bm{\frac{s+2}{(s+1)^2} & \frac{-1}{(s+1)^2}\\ \frac{1}{(s+1)^2} & \frac{s}{(s+1)^2}}$$`,
      why: String.raw`<p><mark>主对角互换，副对角变号</mark>，除以 $\Delta(s)$。$1$ 和 $-1$ 各自变号，变成 $-1$ 和 $1$。</p>`,
      deep: String.raw`<p>$\bm{a&b\\c&d}^{-1}=\frac{1}{ad-bc}\bm{d&-b\\-c&a}$。这里 $a=s$，$b=1$，$c=-1$，$d=s+2$，$ad-bc=(s+1)^2$，所以伴随矩阵是 $\bm{s+2&-1\\1&s}$。</p>
<p>自检：$\bm{s&1\\-1&s+2}\bm{s+2&-1\\1&s}=\bm{s^2+2s+1&0\\0&s^2+2s+1}=(s+1)^2I$。</p>`,
      trap: String.raw`<p>副对角元先在 $sI-A$ 里变一次号，求逆时再变一次：$a_{12}=-1$ 最后在 $(1,2)$ 位置出现为 $-1$，与 $A$ 同号。</p>`,
      kps: ["q1-laplace-eat"]
    },
    {
      id: "s3", method: "m8", must: true,
      title: "Partial fractions, entry by entry",
      short: "逐项部分分式",
      math: String.raw`$$\frac{s+2}{(s+1)^2}=\frac{(s+1)+1}{(s+1)^2}=\frac{1}{s+1}+\frac{1}{(s+1)^2}$$
$$\frac{s}{(s+1)^2}=\frac{(s+1)-1}{(s+1)^2}=\frac{1}{s+1}-\frac{1}{(s+1)^2}$$`,
      why: String.raw`<p>重极点的分式不能直接查表：<mark>先把分子写成 $(s+1)$ 的多项式</mark>，拆开后每一项都在表里。$\pm\frac{1}{(s+1)^2}$ 两项本来就是表中的形式。</p>`,
      deep: String.raw`<p>一般做法：$\frac{as+b}{(s+1)^2}=\frac{a}{s+1}+\frac{b-a}{(s+1)^2}$，因为 $as+b=a(s+1)+(b-a)$。代入 $a=1,b=2$ 和 $a=1,b=0$ 即得。</p>`,
      trap: String.raw`<p>把 $\frac{s+2}{(s+1)^2}$ 当成"$\frac{1}{s+1}$ 乘 $\frac{s+2}{s+1}$"去猜，或漏掉 $\frac{1}{(s+1)^2}$ 项，都会丢掉 $te^{-t}$。</p>`,
      kps: ["partial-fraction"],
      anim: {
        type: "derive",
        title: String.raw`拉氏变换法的流程`,
        params: {
          frames: [
            { tex: String.raw`$$(sI-A)^{-1}=\frac{1}{(s+1)^2}\bm{\cA{s+2} & -1\\ 1 & \cB{s}}$$`, note: String.raw`第一步：$2\times2$ 逆矩阵，主对角互换、副对角变号。` },
            { tex: String.raw`$$\cA{\frac{s+2}{(s+1)^2}=\frac{1}{s+1}+\frac{1}{(s+1)^2}},\qquad \cB{\frac{s}{(s+1)^2}=\frac{1}{s+1}-\frac{1}{(s+1)^2}}$$`, note: String.raw`第二步：分子写成 $(s+1)\pm1$，拆成两项。` },
            { tex: String.raw`$$\frac{1}{s+1}\ \to\ e^{-t},\qquad \frac{1}{(s+1)^2}\ \to\ te^{-t}$$`, note: String.raw`第三步：查表（考试附表 A 中有这两项）。` },
            { tex: String.raw`$$e^{At}=\bm{\cA{(1+t)e^{-t}} & -te^{-t}\\ te^{-t} & \cB{(1-t)e^{-t}}}$$`, note: String.raw`逐个元素反变换，得到 $e^{At}$。自检：$t=0$ 时为 $I$。` }
          ]
        }
      }
    },
    {
      id: "s4", method: "m6", result: true,
      title: String.raw`$e^{At}=\mathcal L^{-1}(sI-A)^{-1}$`,
      short: "$e^{At}$",
      math: String.raw`$$e^{At}=\mathcal L^{-1}(sI-A)^{-1}=\bm{(1+t)e^{-t} & -te^{-t}\\ te^{-t} & (1-t)e^{-t}}$$`,
      why: String.raw`<p>$\frac{1}{s+1}\to e^{-t}$，$\frac{1}{(s+1)^2}\to te^{-t}$，逐个元素反变换。<mark>十秒自检：$t=0$ 得 $I$，求导后令 $t=0$ 得 $A$</mark>。</p>`,
      deep: String.raw`<p>四个元素：$(1,1)$ $\frac{1}{s+1}+\frac{1}{(s+1)^2}\to e^{-t}+te^{-t}=(1+t)e^{-t}$；$(1,2)$ $\frac{-1}{(s+1)^2}\to-te^{-t}$；$(2,1)$ $\frac{1}{(s+1)^2}\to te^{-t}$；$(2,2)$ $\frac{1}{s+1}-\frac{1}{(s+1)^2}\to(1-t)e^{-t}$。</p>
<p>依据：$e^{At}$ 的拉氏变换是 $(sI-A)^{-1}$（由 $sX-x(0)=AX$ 得 $X=(sI-A)^{-1}x(0)$，而 $x(t)=e^{At}x(0)$）。</p>`,
      check: String.raw`$$\frac{d}{dt}e^{At}\Big|_{t=0}=\bm{-te^{-t} & (t-1)e^{-t}\\ (1-t)e^{-t} & (t-2)e^{-t}}\Big|_{t=0}=\bm{0 & -1\\ 1 & -2}=A\ \checkmark$$`,
      kps: ["eAt", "q1-laplace-eat"]
    },
    {
      id: "s5", method: "m7", must: true, result: true,
      title: String.raw`The solution $x(t)$`,
      short: "$x(t)$：零输入 + 卷积",
      math: String.raw`$$\mathbf x(t)=e^{At}\mathbf x(0)+\int_0^te^{A(t-\tau)}Bu(\tau)\,d\tau,\qquad e^{A\sigma}B=\bm{-\sigma e^{-\sigma}\\ (1-\sigma)e^{-\sigma}}$$
$$\mathbf x(t)=\bm{(1+t)e^{-t} & -te^{-t}\\ te^{-t} & (1-t)e^{-t}}\mathbf x(0)+\bm{-\int_0^t(t-\tau)e^{-(t-\tau)}u(\tau)\,d\tau\\ \int_0^t\big[1-(t-\tau)\big]e^{-(t-\tau)}u(\tau)\,d\tau}$$`,
      why: String.raw`<p>完整解 $=$ 零输入 $+$ 零状态。<mark>$B=e_2$，所以 $e^{A(t-\tau)}B$ 就是 $e^{A(t-\tau)}$ 的第 2 列</mark>，把 $t$ 换成 $t-\tau$。</p>`,
      deep: String.raw`<p>$e^{A\sigma}$ 的第 2 列是 $[-\sigma e^{-\sigma}\ \ (1-\sigma)e^{-\sigma}]^T$，令 $\sigma=t-\tau$ 并乘 $u(\tau)$，就是讲义中的两个积分。</p>
<p>给定具体的 $x(0)$ 和 $u$ 时：先写零输入部分（$e^{At}$ 乘 $x(0)$），再逐分量做积分；常值输入可换元成 $\int_0^te^{A\sigma}B\,d\sigma$。</p>`,
      trap: String.raw`<p>积分号内 $e^{A(t-\tau)}$ 配 $u(\tau)$；换元 $\sigma=t-\tau$ 后是 $e^{A\sigma}$ 配 $u(t-\sigma)$，两种写法相等。<mark>不要混搭</mark>成 $e^{A\tau}$ 配 $u(\tau)$。只有常值输入时 $u(t-\sigma)=u$，才能写成 $\int_0^te^{A\sigma}B\,d\sigma\cdot u$。</p>`,
      kps: ["response"],
      anim: {
        type: "plot",
        title: String.raw`卷积核 $e^{A\sigma}B$ 的两个分量`,
        params: {
          t: [0, 8], y: [-0.5, 1.1], yticks: [-0.5, 0, 0.5, 1],
          curves: [
            { f: function (s) { return -s * Math.exp(-s); }, tex: String.raw`$-\sigma e^{-\sigma}$`, color: "A" },
            { f: function (s) { return (1 - s) * Math.exp(-s); }, tex: String.raw`$(1-\sigma)e^{-\sigma}$`, color: "X" },
            { f: function (s) { return Math.exp(-s); }, tex: String.raw`$e^{-\sigma}$`, color: "M", dash: true }
          ],
          frames: [
            { show: [0, 1], note: String.raw`$e^{A\sigma}B$：单位冲激输入后两个状态的响应，就是卷积积分里的"权重"。` },
            { show: [0, 1, 2], note: String.raw`两个分量都是 $e^{-\sigma}$ 乘一次多项式：二重极点 $-1$ 的模态 $e^{-\sigma}$、$\sigma e^{-\sigma}$。` },
            { show: [1], marker: 1, note: String.raw`$(1-\sigma)e^{-\sigma}$ 在 $\sigma=1$ 处过零，之后为负并在 $\sigma=2$ 处取最小值 $-e^{-2}$，再衰减到 0。` }
          ]
        }
      }
    }
  ]
});
