/* EE7204 Exam Trainer problem: Assignment 1 Q5(a) (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../04-assignments/01-assignment-1/assignment-01.md (question text); self-written
   solution, every number checked with exact arithmetic. */
TRAINER.add({
  id: "a1-q5a",
  slot: "q3a",
  order: 45,
  part: "I",
  level: "high",
  levelWhy: String.raw`与 2023-2024 Q3(a) 同一题型（友矩阵、不稳定特征值被零点对消）；同一系统也是稳定性讲义 Lecture 5 第 44 页的练习 5；谢老师第 7 周总结点名"BIBO 与内部稳定、不稳定零极点对消"。`,
  levelRef: "exam-focus.html#p-q3a",
  title: String.raw`Internal and BIBO stability of a companion-form system`,
  titleZh: String.raw`友矩阵系统的内部稳定与 BIBO 稳定`,
  source: {
    kind: "assignment", label: "Assignment 1 Q5(a)", short: "A1 Q5(a)",
    ref: "../../04-assignments/01-assignment-1/assignment-01.md"
  },
  statement: String.raw`<p>Consider the LTI system</p>
$$\begin{aligned}\dot x&=\bm{0 & 1 & 0\\ 0 & 0 & 1\\ 250 & 0 & -5}x+\bm{0\\ 0\\ 10}u\\ y&=\bm{-25 & 5 & 0}x\end{aligned}$$
<p>Determine if the system is internally stale and BIBO stable.</p>`,
  idea: String.raw`<p><mark>把输出当成新坐标</mark>：$y=5(x_2-5x_1)$，令 $\xi=x_2-5x_1$，系统立刻分成两段：$\xi$ 的二阶稳定方程（受 $u$ 驱动，决定 $y$），和 $\dot x_1=5x_1+\xi$（不稳定，但 $y$ 看不到）。</p>
<p>这样不用试根、不用求 $(sI-A)^{-1}$，两个结论和它们不同的原因同时出来。</p>`,
  route: [
    String.raw`特征多项式常数项为负：立即不是 Hurwitz`,
    String.raw`$\xi=x_2-5x_1$：$\ddot\xi+10\dot\xi+50\xi=10u$，$y=5\xi$`,
    String.raw`$\dot x_1=5x_1+\xi$：特征值 $5$，不内部稳定`,
    String.raw`$g(t)=10e^{-5t}\sin5t$ 绝对可积：BIBO 稳定`
  ],
  time: String.raw`没有给分值；按 10 分题算，约 12 分钟。`,
  kps: ["charpoly", "q3a-internal", "q3a-companion", "q3a-bibo", "q3a-unobs-mode"],
  notes: [
    String.raw`"internally stale" 是原文笔误，应为 "internally stable"。`,
    String.raw`同一系统也是稳定性讲义 Lecture 5 第 44 页的练习 5，那里问 (a) asymptotically stable、(b) BIBO stable。`
  ],
  steps: [
    {
      id: "s1", part: "internal", method: "a7", must: true,
      title: "A quick necessary condition",
      short: "常数项为负",
      math: String.raw`$$\det(sI-A)=s^3+5s^2+0\cdot s-250$$
<p>A Hurwitz polynomial has only positive coefficients; here one is zero and one is negative.</p>`,
      why: String.raw`<p>友矩阵的最后一行直接给出系数。<mark>系数不全为正，就一定有根不在左半平面</mark>，内部稳定已经不可能。下面找出是哪个根。</p>`,
      deep: String.raw`<p>常数项 $-250=-\lambda_1\lambda_2\lambda_3$，三根之积为 $+250$。若全在开左半平面，积必为负，矛盾。</p>`,
      kps: ["charpoly", "q3a-internal"]
    },
    {
      id: "s2", part: "internal", method: "a7", must: true,
      title: "Use the output as a coordinate",
      short: "$\\xi=x_2-5x_1$",
      math: String.raw`$$\xi:=x_2-5x_1,\qquad y=5\xi,\qquad \dot\xi=x_3-5x_2$$
$$\ddot\xi=250x_1-10x_3+10u\ \Rightarrow\ \ddot\xi+10\dot\xi+50\xi=10u$$
$$\dot x_1=x_2=5x_1+\xi$$`,
      why: String.raw`<p>对输出连续求导，直到出现 $u$。<mark>$\xi$ 满足一个封闭的二阶方程，不含 $x_1$</mark>；剩下的 $x_1$ 被 $\xi$ 驱动，自身系数是 $5$。</p>`,
      deep: String.raw`<p>$\ddot\xi=\dot x_3-5\dot x_2=(250x_1-5x_3+10u)-5x_3$。</p>
<p>代回：$10\dot\xi+50\xi=10x_3-50x_2+50x_2-250x_1=10x_3-250x_1$，与上式相加只剩 $10u$。</p>`,
      kps: ["q3a-unobs-mode"]
    },
    {
      id: "s3", part: "internal", method: "a7", must: true, result: true,
      title: "Internal stability",
      short: "特征值 $5$：不内部稳定",
      math: String.raw`$$\frac{d}{dt}\bm{x_1\\ \xi\\ \dot\xi}=\left[\begin{array}{c|cc}5 & 1 & 0\\ \hline 0 & 0 & 1\\ 0 & -50 & -10\end{array}\right]\bm{x_1\\ \xi\\ \dot\xi}+\bm{0\\ 0\\ 10}u$$
$$\lambda=5,\quad -5\pm j5\ \Rightarrow\ \text{not internally stable}$$`,
      why: String.raw`<p>块三角矩阵的特征值就是对角块的特征值。<mark>$\lambda=5\gt0$：$\xi=0$、$x_1(0)\ne0$ 时 $x_1=e^{5t}x_1(0)$ 发散</mark>，初值再小也一样。</p>`,
      check: String.raw`<p>$(s-5)(s^2+10s+50)=s^3+5s^2-250$，与第一步一致。✓</p>`,
      kps: ["q3a-internal"]
    },
    {
      id: "s4", part: "BIBO", method: "a7", must: true, result: true,
      title: "BIBO stability",
      short: "$g(t)$ 绝对可积：BIBO 稳定",
      math: String.raw`$$\ddot y+10\dot y+50y=50u\ \Rightarrow\ G(s)=\frac{50}{(s+5)^2+25},\qquad g(t)=10e^{-5t}\sin5t$$
$$\int_0^\infty|g(t)|\,dt\le\int_0^\infty10e^{-5t}dt=2\lt\infty\ \Rightarrow\ \text{BIBO stable}$$`,
      why: String.raw`<p>输出满足自己的二阶方程，$x_1$ 不在里面，<mark>不稳定因子从一开始就没有进入 $G(s)$</mark>。脉冲响应绝对可积就是 BIBO 稳定的定义判据。</p>`,
      deep: String.raw`<p>等价说法：$G(s)$ 的极点 $-5\pm j5$ 都在开左半平面。若先写未约分的 $G(s)=\frac{50(s-5)}{(s-5)(s^2+10s+50)}$，约去 $s-5$ 得到同一结果。</p>`,
      trap: String.raw`<p>不能用 $\det(sI-A)$ 当 $G(s)$ 的分母判断 BIBO：那里还含有 $s-5$。</p>`,
      kps: ["q3a-bibo", "q3a-companion"],
      anim: {
        type: "splane",
        title: String.raw`特征值、零点与对消`,
        params: {
          re: [-7, 7], im: [-6, 6],
          frames: [
            { poles: [[-5, 5], [-5, -5], [5, 0]], note: String.raw`$A$ 的特征值：$-5\pm j5$ 在左半平面，$5$ 在右半平面（红色）：内部不稳定。` },
            { poles: [[-5, 5], [-5, -5], [5, 0]], zeros: [[5, 0]], note: String.raw`$G(s)$ 的分子 $50(s-5)$：零点 $s=5$ 落在不稳定极点上。` },
            { poles: [[-5, 5], [-5, -5]], note: String.raw`对消后 $G(s)=\frac{50}{s^2+10s+50}$：极点全在左半平面，BIBO 稳定。` }
          ]
        }
      }
    },
    {
      id: "s5", part: "BIBO", method: "a7",
      title: "Why the answers differ",
      short: "$x_1$ 不可观",
      math: String.raw`$$\text{in the new coordinates}\quad C=\bm{0 & 5 & 0}$$
<p>The unstable coordinate $x_1$ drives neither $\xi$ nor $y$: the mode $s=5$ is unobservable.</p>`,
      why: String.raw`<p>坐标变换后的结构就是能观性分解：<mark>$x_1$ 是不可观部分，恰好不稳定</mark>。外面看一切正常，内部状态却在发散。</p>`,
      kps: ["q3a-unobs-mode", "hidden-mode"]
    }
  ]
});
