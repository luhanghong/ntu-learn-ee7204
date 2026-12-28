/* EE7204 Exam Trainer problem: Lecture 6 Example 6.2 (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../01-lecture-notes/05-controllability-and-observability/lecture-06-controllability-and-observability.md
   (page 12); answer as on chapter-05-controllability-and-observability.html#pbh, re-verified with
   exact arithmetic. */
TRAINER.add({
  id: "l06-ex6-2",
  slot: "q2",
  order: 55,
  part: "I",
  level: "med",
  levelWhy: String.raw`PBH 判据三份期末都没有点名要求，但它是 Q2 里"指出是哪个模态不能控"的最快方法（2023-2024 Q2(b) 的不能控特征值、2025-2026 Q2(a) 的解释）。`,
  levelRef: "exam-focus.html#s-q2",
  title: String.raw`Rank test and PBH test on a Jordan-form system`,
  titleZh: String.raw`秩判据与 PBH：找出不能控的模态`,
  source: {
    kind: "lecture", label: "Lecture 6 Example 6.2", short: "L6 Ex 6.2",
    ref: "../../01-lecture-notes/05-controllability-and-observability/lecture-06-controllability-and-observability.md"
  },
  statement: String.raw`$$A=\bm{\lambda_1 & 0 & 0\\ 0 & \lambda_2 & 1\\ 0 & 0 & \lambda_2},\qquad B=\bm{0\\ 0\\ 1}$$
<p>Is the system controllable? Check it with the controllability matrix, then with the PBH test $\rank[A-\lambda I,\ B]$, and name the uncontrollable mode.</p>`,
  idea: String.raw`<p><mark>秩判据回答"是否能控"，PBH 回答"哪个模态不能控"</mark>。$A$ 是 Jordan 形，特征值直接读出：$\lambda_1$ 和二重的 $\lambda_2$。$B$ 的第一个元素是 0，而 $x_1$ 的方程不和其他状态耦合，可以预见 $\lambda_1$ 推不动。</p>`,
  route: [
    String.raw`$\mathcal C=[B\ AB\ A^2B]$：第 1 行全零，秩 2`,
    String.raw`PBH 在 $\lambda_1$：$[A-\lambda_1I\ \ B]$ 第 1 行全零，秩 2`,
    String.raw`PBH 在 $\lambda_2$：秩 3（$\lambda_1\ne\lambda_2$）`,
    String.raw`结论：模态 $\lambda_1$ 不能控；$\lambda_1<0$ 时仍可镇定`
  ],
  time: String.raw`按考试分值约 6 分，约 10 分钟。Jordan 形的 PBH 矩阵几乎全是零，秩一眼可见。`,
  notes: [
    String.raw`讲义把 $A^2B$ 的第 2 个元素印成 $\lambda_2+\lambda_2$，即 $2\lambda_2$。讲义没有写出 $\lambda_1\ne\lambda_2$；若 $\lambda_1=\lambda_2$，在这个特征值处 PBH 矩阵的秩仍为 2，系统同样不能控。动画取 $\lambda_1=-1$、$\lambda_2=-2$ 作演示。`
  ],
  kps: ["q2-ctrb", "q2-pbh", "q2-invariant", "q2-stab-detect"],
  steps: [
    {
      id: "s1", method: "n2", must: true,
      title: "Rank test",
      short: "$\\mathcal C$ 第 1 行全零：秩 2",
      math: String.raw`$$AB=\bm{0\\ 1\\ \lambda_2},\qquad A^2B=A(AB)=\bm{0\\ 2\lambda_2\\ \lambda_2^2}$$
$$\mathcal C=\bm{0 & 0 & 0\\ 0 & 1 & 2\lambda_2\\ 1 & \lambda_2 & \lambda_2^2},\qquad \rank\mathcal C=2<3$$`,
      why: String.raw`<p><mark>第 1 行全为零</mark>：$x_1$ 方向永远得不到任何输入分量，秩立刻小于 3，系统不能控。但秩判据没告诉我们是哪个模态。</p>`,
      deep: String.raw`<p>$AB$ 是 $A$ 的第 3 列 $[0\ 1\ \lambda_2]^T$。$A^2B=A[0\ 1\ \lambda_2]^T$：第 2 行 $\lambda_2\cdot1+1\cdot\lambda_2=2\lambda_2$，第 3 行 $\lambda_2\cdot\lambda_2=\lambda_2^2$。</p>
<p>第 2、3 行 $[0\ 1\ 2\lambda_2]$ 与 $[1\ \lambda_2\ \lambda_2^2]$ 第一个元素不同（0 和 1），不可能成比例，所以秩恰为 2。</p>`,
      kps: ["q2-ctrb"]
    },
    {
      id: "s2", method: "n4", must: true,
      title: String.raw`PBH at $\lambda_1$`,
      short: "PBH 在 $\\lambda_1$：秩 2",
      math: String.raw`$$\bm{A-\lambda_1I & B}=\bm{0 & 0 & 0 & 0\\ 0 & \lambda_2-\lambda_1 & 1 & 0\\ 0 & 0 & \lambda_2-\lambda_1 & 1}$$
$$\rank=2<3\ \Rightarrow\ \lambda_1\ \text{uncontrollable}$$`,
      why: String.raw`<p>PBH 只在特征值处检验。<mark>在 $\lambda_1$ 处出现全零行</mark>：$B$ 补不上 $A-\lambda_1I$ 缺的那个方向，模态 $\lambda_1$ 不能控。</p>`,
      deep: String.raw`<p>等价的特征向量说法：左特征向量 $w=e_1^T$ 满足 $e_1^TA=\lambda_1e_1^T$（$A$ 的第 1 行是 $[\lambda_1\ 0\ 0]$），且 $e_1^TB=0$。于是 $\frac{d}{dt}x_1=\lambda_1x_1$，与 $u$ 无关。</p>
<p>即使 $\lambda_1=\lambda_2$，第 1 行仍是零，秩仍为 2。</p>`,
      kps: ["q2-pbh"]
    },
    {
      id: "s3", method: "n4",
      title: String.raw`PBH at $\lambda_2$`,
      short: "PBH 在 $\\lambda_2$：秩 3",
      math: String.raw`$$\bm{A-\lambda_2I & B}=\bm{\lambda_1-\lambda_2 & 0 & 0 & 0\\ 0 & 0 & 1 & 0\\ 0 & 0 & 0 & 1}$$
$$\lambda_1\ne\lambda_2:\ \rank=3\ \Rightarrow\ \lambda_2\ \text{controllable}$$`,
      why: String.raw`<p>第 1、3、4 列各有一个主元，秩 3。<mark>$\lambda_2$ 的 Jordan 块由 $B$ 推动它的最后一个状态 $x_3$，再经块内的 1 传到 $x_2$</mark>，整块都能控。</p>`,
      deep: String.raw`<p>$A-\lambda_2I$ 本身的秩是 2（$\lambda_2$ 只有一个 Jordan 块，缺一个方向）；$B=e_3$ 正好提供第 3 行的主元，补上了缺的方向。</p>
<p>规律：单输入、且不同 Jordan 块的特征值互不相同时，一个 Jordan 块能控 $\iff$ $B$ 在该块最后一行的元素非零。若同一个特征值有两个 Jordan 块，单输入系统一定不能控。</p>`,
      kps: ["q2-pbh"],
      pre: ["geo-mult"]
    },
    {
      id: "s4", method: "n8", result: true,
      title: "Conclusion",
      short: "模态 $\\lambda_1$ 不能控",
      math: String.raw`$$\text{not controllable};\qquad \text{uncontrollable mode } \lambda_1\ \ (\dot x_1=\lambda_1x_1)$$
<p>Stabilizable if and only if $\lambda_1<0$.</p>`,
      why: String.raw`<p>读物理意义：<mark>$x_1$ 的方程既没有输入，也不和其他状态耦合</mark>，输入碰不到它。它会不会自己衰减只取决于 $\lambda_1$ 的符号，所以 $\lambda_1<0$ 时仍可镇定。</p>`,
      kps: ["q2-stab-detect", "q2-invariant"],
      anim: {
        type: "phase3d",
        title: String.raw`能控子空间 $x_1=0$（取 $\lambda_1=-1$，$\lambda_2=-2$）`,
        params: {
          A: [[-1, 0, 0], [0, -2, 1], [0, 0, -2]],
          range: 1.6, cam: [2.6, 1.9, 1.4],
          vecs: {
            B: { v: [0, 0, 1], len: 1.0, tex: "B", color: "B" },
            AB: { v: [0, 1, -2], len: 1.1, tex: "AB", color: "C" },
            e1: { v: [1, 0, 0], len: 1.2, tex: "e_1", color: "A", line: true }
          },
          planes: { ctrb: { span: ["B", "AB"], color: "B", tex: "x_1=0" } },
          trajs: {
            driven: { x0s: [[0, 0, 0]], T: 4, color: "X", B: [0, 0, 1], u: 1 },
            free: { x0s: [[1.3, 0.6, 0.8]], T: 4, color: "A" }
          },
          frames: [
            { show: ["B", "AB", "ctrb"], note: String.raw`$B$ 与 $AB$ 张成平面 $x_1=0$：这就是能控子空间。` },
            { show: ["B", "AB", "ctrb", "driven"], note: String.raw`从原点加输入 $u=1$：轨迹在平面内走到平衡点 $[0\ \frac14\ \frac12]^T$，$x_1$ 始终为 0。`, ms: 4600 },
            { show: ["ctrb", "e1", "free"], note: String.raw`$x_1$ 的分量按 $e^{\lambda_1t}$ 自己演化，输入管不到。这里 $\lambda_1=-1<0$，它会衰减：可镇定。`, ms: 4600 }
          ]
        }
      }
    }
  ]
});
