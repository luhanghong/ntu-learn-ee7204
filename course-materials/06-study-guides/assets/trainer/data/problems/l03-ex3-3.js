/* EE7204 Exam Trainer problem: Lecture 3 (Chapter 2 deck) Example 3.3 (Part I, Prof. Xie Lihua,
   School of EEE). Source: ../01-lecture-notes/02-basics-of-linear-algebra/lecture-03-basics-of-linear-algebra.md
   (Page 21); answers as on chapter-02-basics-of-linear-algebra.html#jordan, re-verified with exact arithmetic. */
TRAINER.add({
  id: "l03-ex3-3",
  slot: "q1",
  order: 50,
  part: "I",
  level: "core",
  levelWhy: String.raw`这正是三份期末 Q1 求变换那一问的前半段：$3\times3$、一个二重特征值只有一个特征向量，要找广义特征向量；Prof. Xie（Week 7）：题目要求变换时用特征向量和广义特征向量。`,
  levelRef: "exam-focus.html#s-q1",
  title: String.raw`Jordan form with a generalized eigenvector found from $(A-I)^2$`,
  titleZh: String.raw`由 $(A-I)^2$ 找广义特征向量的 Jordan 形`,
  source: {
    kind: "lecture", label: "Lecture 3 Example 3.3", short: "L3 Ex 3.3",
    ref: "../../01-lecture-notes/02-basics-of-linear-algebra/lecture-03-basics-of-linear-algebra.md"
  },
  statement: String.raw`<p>Consider</p>
$$A=\bm{1 & 1 & 2\\ 0 & 1 & 3\\ 0 & 0 & 2}.$$
<p>Its eigenvalues are $\lambda_1=1$, $\lambda_2=1$, $\lambda_3=2$. Find the generalized eigenvectors, form $T=[\mathbf v_1\ \mathbf v_2\ \mathbf v_3]$ and compute $\hat A=T^{-1}AT$.</p>`,
  idea: String.raw`<p><mark>二重特征值 1 只有一个特征向量</mark>（$\rank(A-I)=2$），所以要一条长度为 2 的 Jordan 链。讲义用"自上而下"的找法：先在 $\ker(A-I)^2$ 里找一个不在 $\ker(A-I)$ 里的向量 $v_2$，再令 $v_1=(A-I)v_2$。</p>`,
  route: [
    String.raw`上三角：特征值 $1,1,2$；先求单根 2 的特征向量 $v_3$`,
    String.raw`$\rank(A-I)=2$：$\lambda=1$ 只有一个特征向量，一个 $2\times2$ 块`,
    String.raw`$(A-I)^2$ 的前两列为 0：取 $v_2=e_2$`,
    String.raw`$v_1=(A-I)v_2=e_1$；$T=[v_1\ v_2\ v_3]$，写出 $\hat A$`
  ],
  time: String.raw`讲义例题没有分值；相当于期末 Q1 求变换的部分，约 12 分钟。`,
  notes: [
    String.raw`讲义写"$rank(A-I)^2=3-2$"（即秩为 1），并用 $'$ 表示转置，$\mathbf v_3=[5\ 3\ 1]'$；讲义只到 $\hat A$ 为止，没有给 $T^{-1}$，第 6 步补上了 $T^{-1}$ 供核对。`,
    String.raw`"自下而上"的找法（先求 $v_1$，再解 $(A-I)v_2=v_1$）得到同一条链，见 2025-2026 Q1 的第 3 步。`
  ],
  kps: ["charpoly", "geo-mult", "jordan-chain", "q1-topdown", "similarity"],
  steps: [
    {
      id: "s1", method: "m1", must: true,
      title: "Eigenvalues of a triangular matrix",
      short: "特征值 $1,1,2$",
      math: String.raw`$$\det(\lambda I-A)=(\lambda-1)(\lambda-1)(\lambda-2)\qquad \lambda_{1,2}=1,\ \ \lambda_3=2$$`,
      why: String.raw`<p>上三角矩阵：<mark>特征值就是对角元</mark>。二重根 1 要接着判断几何重数。</p>`,
      deep: String.raw`<p>$\lambda I-A=\bm{\lambda-1&-1&-2\\0&\lambda-1&-3\\0&0&\lambda-2}$ 仍是上三角，沿第一列逐次展开，每次只剩对角元，所以行列式是三个对角元之积；上方的 $-1$、$-2$、$-3$ 不影响结果。</p>`,
      check: String.raw`<p>$\operatorname{tr}A=1+1+2=4$ ✓。</p>`,
      kps: ["charpoly"]
    },
    {
      id: "s2", method: "m3",
      title: String.raw`Eigenvector for $\lambda_3=2$`,
      short: "$\\lambda=2$：$v_3$",
      math: String.raw`$$A-2I=\bm{-1 & 1 & 2\\ 0 & -1 & 3\\ 0 & 0 & 0},\qquad (A-2I)v_3=0:\quad v_3=\bm{5\\ 3\\ 1}$$`,
      why: String.raw`<p>单根先做：从最后一个分量往上<mark>回代</mark>，取 $c=1$ 最省事。</p>`,
      deep: String.raw`<p>设 $v_3=[a\ b\ c]^T$。第 2 行 $-b+3c=0$，所以 $b=3c$；第 1 行 $-a+b+2c=0$，所以 $a=b+2c=5c$。取 $c=1$。</p>`,
      check: String.raw`<p>$Av_3=[5+3+2,\ 3+3,\ 2]^T=[10\ 6\ 2]^T=2v_3$ ✓。</p>`,
      kps: ["charpoly"]
    },
    {
      id: "s3", method: "m2", must: true,
      title: String.raw`Count the eigenvectors of $\lambda=1$`,
      short: "数特征向量：一个 Jordan 块",
      math: String.raw`$$A-I=\bm{0 & 1 & 2\\ 0 & 0 & 3\\ 0 & 0 & 1},\qquad \rank(A-I)=2$$
$$3-2=1\ \text{eigenvector}\ \Rightarrow\ \text{one } 2\times2 \text{ block for } \lambda=1$$`,
      why: String.raw`<p>第 1 列全为 0，第 2、3 列线性无关，秩为 2：<mark>只有 $3-2=1$ 个特征向量</mark>，必须找广义特征向量。</p>`,
      deep: String.raw`<p>$\ker(A-I)$：第 3 行 $c=0$，第 1 行 $b+2c=0$ 得 $b=0$，$a$ 自由。所以唯一的特征向量方向是 $e_1$。</p>`,
      pre: ["rank"],
      kps: ["geo-mult"]
    },
    {
      id: "s4", method: "m3", must: true,
      title: String.raw`Generalized eigenvector from $(A-I)^2$`,
      short: "$(A-I)^2v=0$，$(A-I)v\\ne0$",
      math: String.raw`$$(A-I)^2=\bm{0 & 0 & 5\\ 0 & 0 & 3\\ 0 & 0 & 1},\qquad \rank(A-I)^2=1=3-2$$
$$v_2=\bm{0\\ 1\\ 0}:\quad (A-I)^2v_2=0,\qquad (A-I)v_2=\bm{1\\ 0\\ 0}\ne0$$`,
      why: String.raw`<p>广义特征向量（2 级）满足 <mark>$(A-I)^2v=0$ 但 $(A-I)v\ne0$</mark>。$(A-I)^2$ 的前两列为 0，$e_1$、$e_2$ 都在它的零空间里；$e_1$ 已是特征向量，所以取 $e_2$。</p>`,
      deep: String.raw`<p>$(A-I)^2$ 的第 3 列：$(A-I)\,[2\ 3\ 1]^T=[0\cdot2+1\cdot3+2\cdot1,\ 3,\ 1]^T=[5\ 3\ 1]^T$；前两列：$(A-I)e_1=0$，$(A-I)e_2=e_1$，再乘一次 $A-I$ 得 0。</p>
<p>$\ker(A-I)^2$ 是二维的（$x_1x_2$ 平面），比 $\ker(A-I)$（$x_1$ 轴）多出一维：多出来的方向就是广义特征向量。</p>`,
      trap: String.raw`<p>不要取 $v=e_1$：它满足 $(A-I)^2v=0$，但 $(A-I)v=0$，只是普通特征向量，得不到链。</p>`,
      pre: ["rank"],
      kps: ["q1-topdown", "jordan-chain"],
      anim: {
        type: "phase3d",
        title: String.raw`自上而下：$v_2\to v_1\to0$`,
        params: {
          A: [[1, 1, 2], [0, 1, 3], [0, 0, 2]],
          range: 2, cam: [2.2, -2.5, 1.7],
          vecs: {
            v1: { v: [1, 0, 0], len: 1.2, tex: "v_1", color: "A", line: true },
            v2: { v: [0, 1, 0], len: 1.1, tex: "v_2", color: "B" },
            v3: { v: [5, 3, 1], len: 1.6, tex: "v_3", color: "C", line: true }
          },
          planes: { p12: { span: ["v1", "v2"], color: "A", tex: String.raw`\ker(A-I)^2` } },
          maps: { m21: { from: "v2", to: "v1", tex: "A-I", color: "K" } },
          trajs: {
            inplane: { x0s: [[0.1, 0.15, 0], [-0.15, 0.12, 0], [0.05, -0.15, 0]], T: 1.6, color: "X" },
            along3: { x0s: [[0.25, 0.15, 0.05]], T: 1.6, color: "C" }
          },
          frames: [
            { show: ["v1", "p12"], note: String.raw`$\ker(A-I)$ 只是 $x_1$ 轴（虚线），而 $\ker(A-I)^2$ 是整个 $x_1x_2$ 平面。` },
            { show: ["v1", "v2", "p12", "m21"], note: String.raw`在平面里取一个不在 $x_1$ 轴上的向量 $v_2=e_2$，$A-I$ 把它送到 $v_1=e_1$，再送到 0。` },
            { show: ["v1", "v2", "p12", "inplane"], note: String.raw`平面内的运动是 $e^{t}(c_1+c_2t)$：Jordan 块带来的 $te^{t}$ 让轨迹向 $v_1$ 方向偏转。`, ms: 4200 },
            { show: ["v1", "v3", "p12", "along3"], note: String.raw`$v_3=[5\ 3\ 1]^T$ 属于 $\lambda=2$：沿它出发，按 $e^{2t}$ 增长，比平面内的模态更快。`, ms: 4200 }
          ]
        }
      }
    },
    {
      id: "s5", method: "m3",
      title: String.raw`The eigenvector at the bottom of the chain`,
      short: "$v_1=(A-I)v_2$",
      math: String.raw`$$v_1=(A-I)v_2=\bm{1\\ 0\\ 0},\qquad (A-I)v_1=(A-I)^2v_2=0$$`,
      why: String.raw`<p>自上而下的好处：<mark>$v_1$ 不用解方程，直接乘出来</mark>，而且它自动是特征向量，链 $(A-I)v_2=v_1$ 也自动成立。</p>`,
      deep: String.raw`<p>与自下而上的找法对照：先取特征向量 $v_1=e_1$，再解 $(A-I)v_2=e_1$，即 $b+2c=1$、$3c=0$、$c=0$，得 $v_2=[a\ 1\ 0]^T$，取 $a=0$。两条路得到同一条链。</p>`,
      kps: ["jordan-chain", "q1-topdown"]
    },
    {
      id: "s6", method: "m4", result: true,
      title: String.raw`$T$, $T^{-1}$ and $\hat A$`,
      short: "$T$、$\\hat A=T^{-1}AT$",
      math: String.raw`$$T=\big[v_1\ v_2\ v_3\big]=\bm{1 & 0 & 5\\ 0 & 1 & 3\\ 0 & 0 & 1},\qquad T^{-1}=\bm{1 & 0 & -5\\ 0 & 1 & -3\\ 0 & 0 & 1}$$
$$\hat A=T^{-1}AT=\left[\begin{array}{cc|c}1 & 1 & 0\\ 0 & 1 & 0\\ \hline 0 & 0 & 2\end{array}\right]$$`,
      why: String.raw`<p>链在前、单根在后，$\hat A$ 直接写出。<mark>逐列核对 $AT=T\hat A$</mark>：$Av_1=v_1$，$Av_2=v_1+v_2$，$Av_3=2v_3$。</p>`,
      deep: String.raw`<p>$T$ 是单位上三角矩阵，只有第 3 列不同于 $I$，所以 $T^{-1}$ 只需把第 3 列的 $5$、$3$ 变号。</p>
<p>$Av_2$ 是 $A$ 的第 2 列 $[1\ 1\ 0]^T=v_1+v_2$：这就是 $\hat A$ 第 2 列 $[1\ 1\ 0]^T$ 的来历。</p>`,
      check: String.raw`<p>$Av_3=[10\ 6\ 2]^T=2v_3$ ✓；$TT^{-1}$ 第 1 行乘第 3 列：$-5+0+5=0$ ✓。</p>`,
      kps: ["similarity"]
    }
  ]
});
