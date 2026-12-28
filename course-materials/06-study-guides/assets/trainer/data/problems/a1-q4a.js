/* EE7204 Exam Trainer problem: Assignment 1 Q4(a) (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../04-assignments/01-assignment-1/assignment-01.md (question text); self-written
   solution, every number checked with exact arithmetic. */
TRAINER.add({
  id: "a1-q4a",
  slot: "q2",
  order: 40,
  part: "I",
  level: "core",
  levelWhy: String.raw`含参数的秩判据正是 2023-2024 Q2(a) 的考法，三份期末的 Q2 都从秩判据开始；Prof. Xie（Week 7）把能控能观列入考试要点。`,
  levelRef: "exam-focus.html#s-q2",
  title: String.raw`Ranges of $a$ and $b$ for controllability and observability`,
  titleZh: String.raw`参数 $a$、$b$ 的能控能观范围`,
  source: {
    kind: "assignment", label: "Assignment 1 Q4(a)", short: "A1 Q4(a)",
    ref: "../../04-assignments/01-assignment-1/assignment-01.md"
  },
  statement: String.raw`<p>Find the ranges of $a$ and $b$ if exists such that the system</p>
$$\dot x=\bm{1 & 2 & -1\\ 0 & 1 & 0\\ 1 & -4 & 3}x+\bm{0\\ 0\\ a}u,\qquad y=\bm{1 & -1 & b}x$$
<p>is controllable and observable.</p>`,
  idea: String.raw`<p><mark>不列 $3\times3$ 秩矩阵，直接问每个模态</mark>：左特征向量与 $B$ 正交的模态不能控，右特征向量与 $C$ 正交的模态不能观。三个特征值只有两个特征向量，两次点乘就得到 $b$ 的条件。</p>
<p>$A$ 的第 2 行是 $[0\ 1\ 0]$，即 $\dot x_2=x_2$：输入碰不到它，$a$ 取什么都没用。"if exists" 是在提示答案可能是"不存在"。</p>`,
  route: [
    String.raw`按第 2 行展开：$\lambda=1,2,2$`,
    String.raw`$e_2^TA=e_2^T$、$e_2^TB=0$：任何 $a$ 都不能控`,
    String.raw`右特征向量 $v_1$、$v_2$：$Cv_1=2b-1$，$Cv_2=1-b$`,
    String.raw`能观 $\iff b\ne\frac12,\ 1$；同时能控能观的 $a$、$b$ 不存在`
  ],
  time: String.raw`作业题，按考试分值估计约 10 分钟。PBH 比展开含参数的 $\det\mathcal O$ 快，而且说得出丢的是哪个模态。`,
  notes: [
    String.raw`作业题没有印分值。用秩判据核对：$\mathcal C$ 的第 2 行全零，$\det\mathcal O=(b-1)^2(2b-1)$，结论相同。`
  ],
  kps: ["charpoly", "q2-pbh", "q2-param", "q2-obsv", "q2-stab-detect"],
  steps: [
    {
      id: "s1", part: "(a)", method: "n4", must: true,
      title: "Modes of the system",
      short: "$\\lambda=1,2,2$",
      math: String.raw`$$\det(sI-A)=(s-1)\begin{vmatrix}s-1 & 1\\ -1 & s-3\end{vmatrix}=(s-1)(s^2-4s+4)=(s-1)(s-2)^2$$`,
      why: String.raw`<p>第 2 行只有 $s-1$ 一个非零元，<mark>按第 2 行展开</mark>，剩下 $x_1,x_3$ 的 $2\times2$ 块。PBH 只需要在 $s=1$ 和 $s=2$ 处检查。</p>`,
      pre: ["det-expand"],
      kps: ["charpoly"]
    },
    {
      id: "s2", part: "(a)", method: "n4", must: true, result: true,
      title: "Not controllable for any a",
      short: "任何 $a$ 都不能控",
      math: String.raw`$$e_2^TA=\bm{0 & 1 & 0}=e_2^T,\qquad e_2^TB=0\quad\text{for every } a$$
$$\dot x_2=x_2\ \Rightarrow\ x_2(t)=e^{t}x_2(0)\ \text{whatever } u \text{ is}$$`,
      why: String.raw`<p><mark>左特征向量 $e_2^T$ 与 $B$ 正交，模态 1 不能控</mark>，与 $a$ 无关。它还不稳定，所以系统连可镇定都不是。</p>`,
      deep: String.raw`<p>另一个左特征向量是 $[1\ {-2}\ 1]$（$\lambda=2$），它与 $B$ 的乘积是 $a$，所以 $a\ne0$ 时模态 2 能控，$\rank\mathcal C=2$；$a=0$ 时输入完全断开。</p>`,
      trap: String.raw`<p>不要去解"$\det\mathcal C(a)\ne0$"：行列式恒为零，没有任何 $a$ 能让它非零。</p>`,
      kps: ["q2-pbh", "q2-stab-detect"],
      anim: {
        type: "phase3d",
        title: String.raw`输入永远推不动 $x_2$`,
        params: {
          A: [[1, 2, -1], [0, 1, 0], [1, -4, 3]],
          range: 1.6, cam: [2.6, 2.2, 1.3],
          vecs: {
            B: { v: [0, 0, 1], len: 1.0, tex: "B", color: "B" },
            AB: { v: [-1, 0, 3], len: 1.2, tex: "AB", color: "C" },
            e2: { v: [0, 1, 0], len: 1.2, tex: "e_2", color: "A", line: true }
          },
          planes: { ctrb: { span: ["B", "AB"], color: "B", tex: "x_2=0" } },
          trajs: {
            driven: { x0s: [[0, 0, 0]], T: 1.0, color: "X", B: [0, 0, 1], u: 1 },
            off: { x0s: [[0, 0.25, 0]], T: 1.6, color: "A" }
          },
          frames: [
            { show: ["B", "AB"], note: String.raw`取 $a=1$：$B=e_3$，$AB=[-1\ 0\ 3]^T$，两者都在平面 $x_2=0$ 里。` },
            { show: ["B", "AB", "ctrb"], note: String.raw`能控子空间就是平面 $x_2=0$：$A^2B$ 也落在里面，再怎么乘 $A$ 都出不去。` },
            { show: ["B", "AB", "ctrb", "driven"], note: String.raw`从原点加输入 $u=1$：轨迹始终在平面里，$x_2\equiv0$。`, ms: 4200 },
            { show: ["ctrb", "e2", "off"], note: String.raw`只要 $x_2(0)\ne0$，$x_2(t)=e^{t}x_2(0)$ 就离开平面并发散，输入管不到：模态 $1$ 不能控且不稳定。`, ms: 4800 }
          ]
        }
      }
    },
    {
      id: "s3", part: "(a)", method: "n4", must: true,
      title: "Right eigenvectors",
      short: "两个右特征向量",
      math: String.raw`$$(A-I)v_1=0:\ v_1=\bm{0\\ 1\\ 2},\qquad (A-2I)v_2=0:\ v_2=\bm{1\\ 0\\ -1}$$
$$\rank(A-2I)=2\ \Rightarrow\ \text{only one eigenvector for } \lambda=2$$`,
      why: String.raw`<p>能观性的 PBH 检验用右特征向量。<mark>二重根 $2$ 要先数特征向量</mark>：秩为 2，只有一个方向，检查 $v_2$ 一个就够。</p>`,
      deep: String.raw`<p>$A-I=\bm{0&2&-1\\0&0&0\\1&-4&2}$：第 1 行给 $v_3=2v_2$，第 3 行给 $v_1=4v_2-2v_3=0$。</p>
<p>$A-2I=\bm{-1&2&-1\\0&-1&0\\1&-4&1}$：第 2 行给 $v_2=0$，再由第 1 行 $v_1=-v_3$。</p>`,
      pre: ["geo-mult"],
      kps: ["q2-pbh"]
    },
    {
      id: "s4", part: "(a)", method: "n5", must: true, result: true,
      title: "Observability range",
      short: "能观 $\\iff b\\ne\\frac12,\\ 1$",
      math: String.raw`$$Cv_1=-1+2b,\qquad Cv_2=1-b$$
$$\text{observable}\iff Cv_1\ne0\ \text{and}\ Cv_2\ne0\iff b\ne\tfrac12\ \text{and}\ b\ne1$$`,
      why: String.raw`<p>$Cv=0$ 表示沿这个特征方向运动时输出恒为零。<mark>$b=\frac12$ 丢掉模态 1，$b=1$ 丢掉模态 2</mark>：每个坏值对应哪个模态一清二楚。</p>`,
      check: String.raw`<p>秩判据：$b=0$ 时 $\mathcal O=\bm{1&-1&0\\1&1&-1\\0&7&-4}$，$\det=-1\ne0$，能观。✓</p>`,
      kps: ["q2-pbh", "q2-param", "q2-obsv"]
    },
    {
      id: "s5", part: "(a)", method: "n8", must: true, result: true,
      title: "Answer",
      short: "不存在这样的 $a$、$b$",
      math: String.raw`$$\text{No pair } (a,b)\ \text{exists}$$
<p>Controllability fails for every $a$ (mode $\lambda=1$, unstable); observability alone needs $b\ne\tfrac12,\ 1$.</p>`,
      why: String.raw`<p>两个性质要同时成立，<mark>能控性对所有 $a$ 都失败，答案就是不存在</mark>。把能观的范围也写上，说明另一半已经算过。</p>`,
      trap: String.raw`<p>只写 "$b\ne1,\frac12$" 会被误读为答案；必须明确写出不存在。</p>`,
      kps: ["q2-stab-detect"]
    }
  ]
});
