/* EE7204 Exam Trainer problem: Assignment 1 Q2(b) (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../04-assignments/01-assignment-1/assignment-01.md (question text); self-written
   solution, every number checked with exact arithmetic.
   The same system is Final 2023-2024 Q1 (problem ay2324-q1). */
TRAINER.add({
  id: "a1-q2b",
  slot: "q1",
  order: 45,
  part: "I",
  level: "core",
  levelWhy: String.raw`同一个系统、同一个初值和阶跃输入后来原样出现在 Final 2023-2024 Q1(b)；三份期末的 Q1 都要求一个响应；Prof. Xie（Week 4）：由 $e^{At}$ 写出状态方程的解是第 3 章的考试重点。`,
  levelRef: "exam-focus.html#s-q1",
  title: String.raw`Output for $x(0)$ and a unit step, along one eigenvector`,
  titleZh: String.raw`初值加单位阶跃的输出（特征方向法）`,
  source: {
    kind: "assignment", label: "Assignment 1 Q2(b)", short: "A1 Q2(b)",
    ref: "../../04-assignments/01-assignment-1/assignment-01.md"
  },
  statement: String.raw`<p>(b) Consider the linear time-invariant system</p>
$$\begin{aligned}\dot x&=\bm{-2 & 1 & 0\\ 0 & 0 & -1\\ 0 & 1 & -2}x+\bm{1\\ 0\\ 0}u,\\ y&=\bm{1 & 0 & 0}x\end{aligned}$$
<p>Given the initial condition $x(0)=\bm{1 & 0 & 0}^T$, find the output of the system due to the unit-step input.</p>`,
  idea: String.raw`<p><mark>先看结构：$Ae_1=-2e_1$，而 $B$ 和 $x(0)$ 都等于 $e_1$</mark>。初值和输入都只作用在同一条特征方向上，状态永远留在这条直线上，三阶问题变成一阶问题。</p>
<p>一阶系统的响应不用积分：稳态加上按 $e^{-2t}$ 衰减的偏差。</p>`,
  route: [
    String.raw`$A$ 的第一列是 $-2e_1$：$e_1$ 是特征向量`,
    String.raw`$x(0)=B=e_1$：$x(t)=\xi(t)e_1$，$\dot\xi=-2\xi+1$`,
    String.raw`稳态 $\xi_\infty=\frac12$，偏差 $\frac12e^{-2t}$`,
    String.raw`用卷积公式核对`
  ],
  time: String.raw`作业题没有分值。期末同一问 (2023-2024 Q1(b)) 是 5 分；看出结构后 3 分钟以内。`,
  notes: [
    String.raw`同一个系统、初值和输入是 Final 2023-2024 Q1(b)（本训练器 ay2324-q1）：那里先求完整的 $e^{At}$ 再做卷积，这里利用特征方向降成一阶。两种方法结果相同。`
  ],
  kps: ["response", "charpoly", "hidden-mode"],
  steps: [
    {
      id: "s1", part: "(b)", method: "m1", must: true,
      title: String.raw`$e_1$ is an eigenvector`,
      short: "$Ae_1=-2e_1$",
      math: String.raw`$$Ae_1=\bm{-2\\ 0\\ 0}=-2e_1,\qquad B=e_1,\qquad x(0)=e_1,\qquad C=e_1^T$$`,
      why: String.raw`<p>矩阵乘 $e_1$ 就是取第一列。<mark>第一列只有对角元非零，所以 $e_1$ 是特征向量</mark>，特征值 $-2$。题目里四个量都和 $e_1$ 有关，不是巧合。</p>`,
      kps: ["charpoly"]
    },
    {
      id: "s2", part: "(b)", method: "m7", must: true,
      title: "The state never leaves the line",
      short: "降成一阶方程",
      math: String.raw`$$x(t)=\xi(t)\,e_1:\qquad \dot\xi\,e_1=-2\xi\,e_1+e_1\cdot1\ \Rightarrow\ \dot\xi=-2\xi+1,\quad \xi(0)=1$$
$$y=Cx=\xi$$`,
      why: String.raw`<p>把 $x=\xi e_1$ 代入状态方程，两边都是 $e_1$ 的倍数，<mark>初值也满足，由解的唯一性这就是真正的解</mark>。$x_2$、$x_3$ 恒为零。</p>`,
      deep: String.raw`<p>$A$ 的另外两个特征值是 $-1,-1$（右下角 $2\times2$ 块）。这两个模态既没有被初值激发，也收不到输入，所以 $y$ 里没有 $e^{-t}$ 和 $te^{-t}$。</p>`,
      trap: String.raw`<p>这个捷径要求 $x(0)$ 和 $B$ 都在同一个特征方向上。换一个初值就必须回到 $e^{At}$。</p>`,
      kps: ["response", "hidden-mode"]
    },
    {
      id: "s3", part: "(b)", method: "m7", must: true, result: true,
      title: "Steady state plus decaying deviation",
      short: "$y(t)$",
      math: String.raw`$$0=-2\xi_\infty+1\ \Rightarrow\ \xi_\infty=\tfrac12,\qquad \frac{d}{dt}(\xi-\xi_\infty)=-2(\xi-\xi_\infty)$$
$$y(t)=\tfrac12+\big(1-\tfrac12\big)e^{-2t}=\tfrac12+\tfrac12e^{-2t},\qquad t\ge0$$`,
      why: String.raw`<p>常值输入的一阶系统：<mark>响应 $=$ 稳态 $+$（初值 $-$ 稳态）$\times e^{\lambda t}$</mark>，不需要积分，也不需要部分分式。</p>`,
      check: String.raw`<p>$y(0)=1$ ✓；$y(\infty)=\frac12=-CA^{-1}B$ ✓。</p>`,
      kps: ["response"],
      anim: {
        type: "plot",
        title: String.raw`从初值 1 到稳态 $\tfrac12$`,
        params: {
          t: [0, 4], y: [-0.1, 1.15], yticks: [0, 0.5, 1],
          curves: [
            { f: function (t) { return 0.5 + 0.5 * Math.exp(-2 * t); }, tex: String.raw`$y(t)$`, color: "X" },
            { f: function () { return 0.5; }, tex: String.raw`$\xi_\infty=\tfrac12$`, color: "M", dash: true },
            { f: function (t) { return 0.5 * Math.exp(-2 * t); }, tex: String.raw`$\tfrac12e^{-2t}$`, color: "A", dash: true }
          ],
          frames: [
            { show: [0], marker: 0, note: String.raw`$y(t)=\frac12+\frac12e^{-2t}$：从 $y(0)=1$ 开始，单调下降。` },
            { show: [0, 1, 2], note: String.raw`稳态 $\xi_\infty=\frac12$ 是平衡值，初始偏差 $\frac12$ 按 $e^{-2t}$ 衰减，时间常数 $\frac12$。` }
          ]
        }
      }
    },
    {
      id: "s4", part: "(b)", method: "m7",
      title: "Cross-check with the convolution formula",
      short: "卷积核对",
      math: String.raw`$$e^{At}e_1=e^{-2t}e_1:\qquad y(t)=e^{-2t}+\int_0^te^{-2(t-\tau)}d\tau=e^{-2t}+\tfrac12\big(1-e^{-2t}\big)$$`,
      why: String.raw`<p>完整响应公式里只出现 $e^{At}e_1$，而<mark>特征向量上 $e^{At}$ 就是乘 $e^{-2t}$</mark>。零输入部分 $e^{-2t}$ 与零状态部分 $\frac12(1-e^{-2t})$ 相加，结果一致。</p>`,
      kps: ["response"]
    }
  ]
});
