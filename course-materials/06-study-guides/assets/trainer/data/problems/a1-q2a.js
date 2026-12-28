/* EE7204 Exam Trainer problem: Assignment 1 Q2(a) (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../04-assignments/01-assignment-1/assignment-01.md (question text); self-written
   solution, every number checked with exact arithmetic. */
TRAINER.add({
  id: "a1-q2a",
  slot: "q1",
  order: 40,
  part: "I",
  level: "core",
  levelWhy: String.raw`题目与三份期末 Q1 中求变换的一问几乎同句（"transforms ... into the diagonal or Jordan form ... compute $e^{At}$"）；本题是可对角化的情形，期末三次都是 Jordan 情形，两种都要会判断。Prof. Xie（Week 7）：题目要求变换时用特征向量（和广义特征向量）。`,
  levelRef: "exam-focus.html#s-q1",
  title: String.raw`Diagonal form and $e^{At}$ with a repeated eigenvalue`,
  titleZh: String.raw`重特征值但可对角化：对角形与 $e^{At}$`,
  source: {
    kind: "assignment", label: "Assignment 1 Q2(a)", short: "A1 Q2(a)",
    ref: "../../04-assignments/01-assignment-1/assignment-01.md"
  },
  statement: String.raw`<p>(a) Find a linear transformation that transforms the matrices</p>
$$A=\bm{1 & 0 & 2\\ 0 & 1 & 0\\ 0 & 0 & -1},$$
<p>into the diagonal or Jordan form, respectively, and thus compute $e^{At}$.</p>`,
  idea: String.raw`<p><mark>先算 $A^2$：这里 $A^2=I$</mark>。满足 $(A-I)(A+I)=0$ 的矩阵一定可对角化，特征值只能是 $\pm1$，指数级数也立刻分成 $\cosh$ 和 $\sinh$ 两部分。</p>
<p>变换矩阵的列从两个投影 $P_\pm=\frac12(I\pm A)$ 里直接读出，不用解齐次方程，也不用求逆就能写出 $e^{At}$。</p>`,
  route: [
    String.raw`$A^2=I$：最小多项式 $(\lambda-1)(\lambda+1)$ 无重根，可对角化`,
    String.raw`投影 $P_+=\frac12(I+A)$、$P_-=\frac12(I-A)$，秩为 2 和 1`,
    String.raw`$P_\pm$ 的列给出特征向量，组成 $Q$`,
    String.raw`$e^{At}=e^{t}P_++e^{-t}P_-=\cosh t\,I+\sinh t\,A$`
  ],
  time: String.raw`作业题没有分值。发现 $A^2=I$ 后约 8 分钟；按常规的特征向量流程约 15 分钟。`,
  notes: [
    String.raw`题目印作"the matrices ... respectively"，但只给了一个矩阵 $A$，照原样保留。`,
    String.raw`投影法只适用于可对角化的情形。期末三次都是 Jordan 情形，仍要用特征向量和广义特征向量。`
  ],
  kps: ["charpoly", "geo-mult", "q1-minpoly", "similarity", "q1-poly-eat", "eAt"],
  steps: [
    {
      id: "s1", part: "(a)", method: "m1", must: true,
      title: String.raw`$A^2=I$ settles the eigenvalues`,
      short: "$A^2=I$",
      math: String.raw`$$A^2=\bm{1 & 0 & 2-2\\ 0 & 1 & 0\\ 0 & 0 & 1}=I\ \Rightarrow\ (A-I)(A+I)=0\ \Rightarrow\ \lambda\in\{1,-1\}$$
$$\operatorname{tr}A=1\ \Rightarrow\ \lambda=1,\,1,\,-1$$`,
      why: String.raw`<p><mark>矩阵满足的多项式方程，特征值也满足</mark>：$\lambda^2=1$。三个 $\pm1$ 之和等于迹 1，只能是两个 $1$、一个 $-1$。</p>`,
      check: String.raw`<p>$A$ 是上三角，对角线 $1,1,-1$，一致。✓</p>`,
      kps: ["charpoly"]
    },
    {
      id: "s2", part: "(a)", method: "m2", must: true,
      title: "Diagonal, not Jordan",
      short: "最小多项式无重根",
      math: String.raw`$$m(\lambda)=(\lambda-1)(\lambda+1)\ \text{has simple roots}\ \Rightarrow\ A\ \text{is diagonalizable}$$`,
      why: String.raw`<p>Jordan 块大于 1 时，最小多项式里对应因子要出现平方。<mark>这里每个因子都只有一次，所以没有大于 1 的块</mark>，$e^{At}$ 里不会有 $te^{t}$。</p>`,
      deep: String.raw`<p>等价的秩检验：$A-I$ 只有第 3 列非零，$\rank(A-I)=1$，$\lambda=1$ 的几何重数 $3-1=2$，等于代数重数。</p>`,
      trap: String.raw`<p>看到重根就去找广义特征向量是常见错误：先判断有没有 Jordan 块。</p>`,
      pre: ["rank"],
      kps: ["geo-mult", "q1-minpoly"]
    },
    {
      id: "s3", part: "(a)", method: "m3", must: true,
      title: "Spectral projections",
      short: "投影 $P_+$、$P_-$",
      math: String.raw`$$P_+=\tfrac12(I+A)=\bm{1 & 0 & 1\\ 0 & 1 & 0\\ 0 & 0 & 0},\qquad P_-=\tfrac12(I-A)=\bm{0 & 0 & -1\\ 0 & 0 & 0\\ 0 & 0 & 1}$$
$$P_++P_-=I,\qquad AP_+=P_+,\qquad AP_-=-P_-$$`,
      why: String.raw`<p>$AP_\pm=\pm P_\pm$ 说明<mark>投影的每一个非零列都是特征向量</mark>：$P_+$ 的列属于 $1$，$P_-$ 的列属于 $-1$。</p>`,
      deep: String.raw`<p>验证：$AP_+=\frac12(A+A^2)=\frac12(A+I)=P_+$，$AP_-=\frac12(A-A^2)=-P_-$，$P_+P_-=\frac14(I-A^2)=0$。</p>`,
      kps: ["geo-mult"],
      anim: {
        type: "phase3d",
        title: String.raw`一整个平面都是特征向量`,
        params: {
          A: [[1, 0, 2], [0, 1, 0], [0, 0, -1]],
          range: 2, cam: [2.4, -2.3, 1.6],
          vecs: {
            u1: { v: [1, 0, 0], len: 1.1, tex: "q_1", color: "A" },
            u2: { v: [0, 1, 0], len: 1.1, tex: "q_2", color: "B" },
            u3: { v: [-1, 0, 1], len: 1.4, tex: "q_3", color: "C", line: true }
          },
          planes: { p12: { span: ["u1", "u2"], color: "A", tex: String.raw`\lambda=1` } },
          trajs: {
            radial: { x0s: [[0.3, 0.1, 0], [-0.2, 0.25, 0], [0.1, -0.3, 0], [-0.25, -0.15, 0]], T: 1.9, color: "X" },
            decay: { x0s: [[1.6, 0, -1.6], [-1.3, 0, 1.3]], T: 5, color: "C" },
            mixed: { x0s: [[-0.4, 0.2, 1.2]], T: 2.2, color: "D" }
          },
          frames: [
            { show: ["u1", "u2", "p12"], note: String.raw`$P_+$ 的值域是整个 $x_1x_2$ 平面：平面里每个非零向量都是 $\lambda=1$ 的特征向量。` },
            { show: ["u1", "u2", "p12", "radial"], note: String.raw`从平面内出发，$x(t)=e^{t}x_0$：轨迹沿直线向外，不拐弯。没有 Jordan 块，就没有 $te^{t}$ 带来的"拐弯"。`, ms: 4200 },
            { show: ["u3", "decay"], note: String.raw`$P_-$ 的列 $q_3=[-1\ 0\ 1]^T$ 属于 $-1$：沿这条直线出发，按 $e^{-t}$ 回到原点。` },
            { show: ["u1", "u2", "u3", "p12", "mixed"], note: String.raw`一般初值：$q_3$ 分量衰减，平面分量按 $e^{t}$ 放大，轨迹最后贴着 $x_1x_2$ 平面向外。`, ms: 4200 }
          ]
        }
      }
    },
    {
      id: "s4", part: "(a)", method: "m4", result: true,
      title: String.raw`Transformation from the columns of $P_\pm$`,
      short: "$Q$ 与 $\\hat A$",
      math: String.raw`$$Q=\bm{1 & 0 & -1\\ 0 & 1 & 0\\ 0 & 0 & 1},\qquad Q^{-1}=\bm{1 & 0 & 1\\ 0 & 1 & 0\\ 0 & 0 & 1}$$
$$x=Q\hat x,\qquad \hat A=Q^{-1}AQ=\diag(1,\,1,\,-1)$$`,
      why: String.raw`<p>取 $P_+$ 的前两列和 $P_-$ 的第三列。<mark>$Q$ 是单位阵只改一个元素，逆矩阵把这个元素变号</mark>。</p>`,
      check: String.raw`<p>第三列：$A[-1\ \ 0\ \ 1]^T=[1\ \ 0\ \ {-1}]^T$，正好变号。✓</p>`,
      kps: ["similarity"]
    },
    {
      id: "s5", part: "(a)", method: "m6", must: true, result: true,
      title: String.raw`$e^{At}$ without a matrix product`,
      short: "$e^{At}=\\cosh t\\,I+\\sinh t\\,A$",
      math: String.raw`$$e^{At}=e^{t}P_++e^{-t}P_-=\cosh t\;I+\sinh t\;A$$
$$e^{At}=\bm{e^{t} & 0 & e^{t}-e^{-t}\\ 0 & e^{t} & 0\\ 0 & 0 & e^{-t}}$$`,
      why: String.raw`<p>在每个特征方向上 $e^{At}$ 只是乘 $e^{\pm t}$，<mark>两个投影各乘自己的指数再相加</mark>。与 $Qe^{\hat At}Q^{-1}$ 相同，但省掉两次矩阵乘法。</p>`,
      deep: String.raw`<p>从级数看：$A^{2k}=I$、$A^{2k+1}=A$，偶数项合成 $\cosh t\,I$，奇数项合成 $\sinh t\,A$。$(1,3)$ 元 $=2\sinh t=e^t-e^{-t}$。</p>`,
      check: String.raw`<p>$t=0$ 得 $I$ ✓；对 $t$ 求导再令 $t=0$ 得 $\sinh0\,I+\cosh0\,A=A$ ✓。</p>`,
      kps: ["eAt", "q1-poly-eat"]
    }
  ]
});
