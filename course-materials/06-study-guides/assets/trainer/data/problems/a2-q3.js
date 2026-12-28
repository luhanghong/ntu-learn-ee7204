/* EE7204 Exam Trainer problem: Assignment 2 Q3 (Part II, Prof. Su Rong, School of EEE).
   Source: ../04-assignments/02-assignment-2/assignment-02.md (question text); self-written
   solution, every number checked with exact arithmetic.
   Not tested (exam-focus p-out). */
TRAINER.add({
  id: "a2-q3",
  slot: "q5",
  order: 95,
  part: "II",
  level: "out",
  levelWhy: String.raw`苏老师明确不考：构造最小实现"will never be tested"（Week 11, 0:28:31），用 Lyapunov 型方程求 $K$ 也不考（Week 13, 0:48:04）。只需知道步骤；会用 $\det(sI-A+BK)$ 验算即可。`,
  levelRef: "exam-focus.html#p-out",
  title: String.raw`Minimal realization and pole assignment by the Lyapunov method`,
  titleZh: String.raw`积分器系数矩阵求最小实现，Lyapunov 方法配置极点`,
  source: {
    kind: "assignment", label: "Assignment 2 Q3", short: "A2 Q3",
    ref: "../../04-assignments/02-assignment-2/assignment-02.md"
  },
  statement: String.raw`<p>Given a matrix transfer function $G(s)=\bm{\frac{2}{s+1} & \frac{2}{s+4}\\ \frac{s+2}{(s+1)^2} & \frac{s+2}{(s+4)(s+1)}}$, determine a minimal realization of G(s) by using integrator coefficient metrices. Design a state feedback law u=r-kx, that assigns all system poles to s=-3 by using the Lyapunov method.</p>`,
  idea: String.raw`<p>不考的题，<mark>只看思路</mark>：$G$ 仍是一列乘一行，用作业 Q2 的同一个技巧写出互质分式和 3 维实现；再选 $F$ 和 $\bar K$，解 $AT-TF=B\bar K$，$K=\bar KT^{-1}$。</p>
<p>有两个输入，所以 $F$ 可以取一个 $2\times2$ 块加一个 $1\times1$ 块，不必把三个极点串成一条链，解出来的闭环矩阵也更简单。</p>`,
  route: [
    String.raw`$G=hg^T$：$D=\bm{0&s+1\\(s+1)(s+4)&-(s+4)}$，$n=2+1=3$`,
    String.raw`积分器系数矩阵写出 $A$、$B$、$C$`,
    String.raw`$F=J_2(-3)\oplus(-3)$，$\bar K$ 的两行各观测一个块`,
    String.raw`逐列解 $T$，得 $K=\bm{6&2&2\\-1&-1&1}$，验算 $(s+3)^3$`
  ],
  time: String.raw`不考。作为作业约 30 分钟；复习时只需 5 分钟看懂流程。`,
  notes: [
    String.raw`原题笔误照印："metrices"即 matrices；"$u=r-kx$"用小写 $k$，但系统有两个输入，增益是 $2\times3$ 矩阵 $K$。`,
    String.raw`$F$ 最多只能分成两个块：块数不能超过输入个数，否则 $(F,\bar K)$ 不能观，所以 $F=-3I$ 不行。多输入时 $T$ 也可能奇异，要换 $\bar K$ 重解。`
  ],
  kps: ["q5-realization", "q5-lyap-method", "q5-state-fb"],
  steps: [
    {
      id: "s1", method: "d9",
      out: String.raw`构造最小实现不考（苏老师，Week 11, 0:28:31）。`,
      title: "Coprime, column reduced fraction",
      short: "互质列既约分式",
      math: String.raw`$$G=\frac{1}{s+1}\bm{2(s+1)\\ s+2}\bm{\frac{1}{s+1} & \frac{1}{s+4}}$$
$$D=\bm{0 & s+1\\ (s+1)(s+4) & -(s+4)},\qquad N=\bm{2(s+1) & 0\\ s+2 & 0}$$`,
      why: String.raw`<p>第二列仍取使 $G$ 输出为零的方向 $[\,s+1\ \ {-(s+4)}\,]^T$；第一列取 $[0\ \ s+4]^T$ 乘上左边的分母 $s+1$。<mark>$GD=N$ 一乘就看到</mark>。</p>`,
      deep: String.raw`<p>$\det D=-(s+1)^2(s+4)$，3 次；元素分母的最小公倍式也是 $(s+1)^2(s+4)$，而 $\det G=0$，所以 McMillan 阶为 3，次数相等，互质。</p>
<p>$D_{hc}=\bm{0&1\\1&-1}$ 可逆，列既约，$c_1=2$，$c_2=1$。</p>`,
      kps: ["q5-realization"]
    },
    {
      id: "s2", method: "d9", result: true,
      out: String.raw`构造最小实现不考（苏老师，Week 11, 0:28:31）。`,
      title: "Minimal realization",
      short: "最小实现",
      math: String.raw`$$D_l=\bm{0 & 0 & 1\\ 4 & 5 & -4},\qquad D_{hc}^{-1}D_l=\bm{1 & 1\\ 1 & 0}D_l=\bm{4 & 5 & -3\\ 0 & 0 & 1}$$
$$A=\bm{0 & 1 & 0\\ -4 & -5 & 3\\ 0 & 0 & -1},\qquad B=\bm{0 & 0\\ 1 & 1\\ 1 & 0},\qquad C=\bm{2 & 2 & 0\\ 2 & 1 & 0}$$`,
      why: String.raw`<p>按 $1,s\,|\,1$ 读出低次系数，<mark>第 2、3 行是两条链的末行</mark>，分别填 $-D_{hc}^{-1}D_l$ 和 $D_{hc}^{-1}$ 的两行。考试只问维数 3。</p>`,
      check: String.raw`<p>$\det(sI-A)=(s^2+5s+4)(s+1)=(s+1)^2(s+4)$。✓</p>`,
      kps: ["q5-realization"]
    },
    {
      id: "s3", method: "d9",
      out: String.raw`用 Lyapunov 型方程求 $K$ 不考（苏老师，Week 13, 0:48:04）。`,
      title: String.raw`Choose $F$ with two blocks`,
      short: "选 $F$、$\\bar K$",
      math: String.raw`$$F=\left[\begin{array}{cc|c}-3 & 1 & 0\\ 0 & -3 & 0\\ \hline 0 & 0 & -3\end{array}\right],\qquad \bar K=\bm{1 & 0 & 0\\ 0 & 0 & 1},\qquad \rank\bm{\bar K\\ \bar KF}=3$$`,
      why: String.raw`<p>$F$ 的特征值就是期望极点 $-3$，不与 $A$ 的 $-1,-1,-4$ 相同，方程有唯一解。<mark>$\bar K$ 的每一行负责看到一个块的首状态</mark>，所以 $(F,\bar K)$ 能观。</p>`,
      kps: ["q5-lyap-method"]
    },
    {
      id: "s4", method: "d9",
      out: String.raw`用 Lyapunov 型方程求 $K$ 不考（苏老师，Week 13, 0:48:04）。`,
      title: String.raw`Solve $AT-TF=B\bar K$ by columns`,
      short: "逐列解 $T$",
      math: String.raw`$$(A+3I)t_1=b_1,\qquad (A+3I)t_2=t_1,\qquad (A+3I)t_3=b_2$$
$$T=\bm{-\frac14 & -\frac14 & \frac12\\[2pt] \frac34 & \frac12 & -\frac32\\[2pt] \frac12 & \frac14 & 0},\qquad \det T=\tfrac1{16}$$`,
      why: String.raw`<p>两个块互不相干：<mark>前两列是一条长度 2 的链，第三列单独解</mark>。$A+3I$ 的第 3 行是 $[0\ 0\ 2]$，每次先读出第三个分量。</p>`,
      deep: String.raw`<p>$A+3I=\bm{3&1&0\\-4&-2&3\\0&0&2}$。例如 $t_1$：第三行 $2c=1$，$c=\frac12$；第一行 $b=-3a$；第二行 $-4a+6a+\frac32=1$，$a=-\frac14$，$b=\frac34$。</p>`,
      kps: ["q5-lyap-method"]
    },
    {
      id: "s5", method: "d9", result: true,
      out: String.raw`用 Lyapunov 型方程求 $K$ 不考（苏老师，Week 13, 0:48:04）。`,
      title: "The gain",
      short: "$K=\\bar KT^{-1}$",
      math: String.raw`$$u=r-Kx,\qquad K=\bar KT^{-1}=\bm{6 & 2 & 2\\ -1 & -1 & 1}$$`,
      why: String.raw`<p>$\bar K$ 取 $T^{-1}$ 的第 1、3 行，也可以直接解 $KT=\bar K$。<mark>多输入时增益不唯一</mark>，换一个 $\bar K$ 或另一组实现，$K$ 都会变。</p>`,
      kps: ["q5-lyap-method"]
    },
    {
      id: "s6", method: "d9", must: true,
      title: "Check the closed-loop poles",
      short: "验算 $(s+3)^3$",
      math: String.raw`$$A-BK=\left[\begin{array}{cc|c}0 & 1 & 0\\ -9 & -6 & 0\\ \hline -6 & -2 & -3\end{array}\right]$$
$$\det(sI-A+BK)=(s^2+6s+9)(s+3)=(s+3)^3$$`,
      why: String.raw`<p>不管增益怎么求的，<mark>用 $\det(sI-A+BK)$ 验算</mark>是考试一定要会的。这里闭环是块三角，一眼读出两个因子。</p>`,
      deep: String.raw`<p>$BK$ 的第 2 行是 $K$ 两行之和 $[5\ 1\ 3]$，第 3 行是 $K$ 的第 1 行 $[6\ 2\ 2]$。</p>`,
      kps: ["q5-state-fb"]
    }
  ]
});
