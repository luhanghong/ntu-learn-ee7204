/* EE7204 Exam Trainer problem: Lecture 7 Example 7.8 (Part II, Prof. Su Rong, School of EEE).
   Source: ../01-lecture-notes/07-polynomial-fraction-description/lecture-07-polynomial-fraction-description.md
   (slide 23); solution as on chapter-07-polynomial-fraction-description.html (Example 7.8, two ways),
   re-verified with exact arithmetic (tmp/exam-trainer/verify/l07-ex7-8.js). */
TRAINER.add({
  id: "l07-ex7-8",
  slot: "q3b",
  order: 70,
  part: "II",
  level: "high",
  levelWhy: String.raw`2025-2026 与 2023-2024 的 Q3(b) 用的正是"子式没有公共根"的检验；苏老师（Week 8, 1:35:42 与 1:51:15）：判断互质先查子式或根处的秩，不行再用初等变换。`,
  levelRef: "exam-focus.html#h-order",
  title: String.raw`Right coprimeness by minors and by the roots of $\det D$ (Example 7.8)`,
  titleZh: String.raw`用子式和 $\det D$ 的根判断右互质（例 7.8）`,
  source: {
    kind: "lecture", label: "Lecture 7, Example 7.8", short: "Ex 7.8",
    ref: "../../01-lecture-notes/07-polynomial-fraction-description/lecture-07-polynomial-fraction-description.md"
  },
  badges: [{ kind: "class", text: "苏老师课上讲过：Week 8, 1:30 to 1:50（互质的两种检验、例 7.8）" }],
  statement: String.raw`<p>Determine if the matrix polynomials</p>
$$D(s)=\bm{s+1 & 0\\ s^2+s-2 & s-1},\qquad N(s)=\bm{s+2 & s+1}$$
<p>are right coprime.</p>`,
  idea: String.raw`<p><mark>判断右互质不必做行变换：用 Theorem 7.3 (iii)，$\bm{D\\ N}$ 对每个 $s_0$ 都列满秩。</mark>讲义的做法是三个 $2\times2$ 子式没有公共根；更快的做法是只在 $\det D$ 的根处查秩。</p>`,
  route: [
    String.raw`右互质 $\iff\rank\bm{D(s_0)\\ N(s_0)}=2\ \forall s_0$`,
    String.raw`三个二阶子式，分解求根`,
    String.raw`没有公共根：右互质`,
    String.raw`快法：只代 $\det D$ 的根 $\pm1$，各找一个非零子式`
  ],
  time: String.raw`讲义例题；按期末同类小问约 8 分钟，快法约 4 分钟。`,
  notes: [
    String.raw`$ND^{-1}$ 在本例中不是 proper（$G_{11}=-\frac{s(s+2)}{s+1}$），而 Definition 7.3 要求 strictly proper；互质的判断与 properness 无关（chapter 7 指南已指出）。`
  ],
  kps: ["q3b-coprime", "q3b-rank", "q3b-root-test", "q3b-factor"],
  steps: [
    {
      id: "s1", method: "b6", must: true,
      title: "What to test",
      short: "右互质 = 处处列满秩",
      math: String.raw`$$M(s)=\bm{D\\ N}=\bm{s+1 & 0\\ s^2+s-2 & s-1\\ s+2 & s+1}$$
$$N,D\ \text{right coprime}\iff\rank M(s_0)=2\ \ \forall s_0\in\mathbb C\quad(\text{Theorem 7.3 (iii)})$$`,
      why: String.raw`<p>$M$ 是 $3\times2$，要求的秩是<mark>列数 2</mark>。降秩只能发生在三个 $2\times2$ 子式的公共根处。</p>`,
      deep: String.raw`<p>先分解：$s^2+s-2=(s+2)(s-1)$。$D$ 是下三角，$\det D=(s+1)(s-1)$。</p>`,
      pre: ["q3b-rank"],
      kps: ["q3b-coprime"]
    },
    {
      id: "s2", method: "b5", must: true,
      title: String.raw`The three $2\times2$ minors`,
      short: "三个二阶子式",
      math: String.raw`$$\begin{aligned}m_{12}&=(s+1)(s-1)\\ m_{23}&=(s^2+s-2)(s+1)-(s-1)(s+2)=s(s-1)(s+2)\\ m_{13}&=(s+1)^2\end{aligned}$$
$$\text{roots: }\ m_{12}:\ \pm1;\qquad m_{23}:\ 0,\ 1,\ -2;\qquad m_{13}:\ -1\ (\text{double})$$
<p>($m_{ij}$: the minor of rows $i$ and $j$.)</p>`,
      why: String.raw`<p>每个子式都<mark>先提公因式再分解</mark>：第 2、3 行的子式里 $(s^2+s-2)=(s+2)(s-1)$，与 $(s-1)(s+2)$ 有公因式。</p>`,
      deep: String.raw`<p>第 2、3 行：</p>
$$(s+2)(s-1)(s+1)-(s-1)(s+2)=(s+2)(s-1)\big[(s+1)-1\big]=s(s-1)(s+2)$$
<p>第 1、2 行：$D$ 下三角，行列式是对角线乘积。第 1、3 行：$(s+1)(s+1)-0\cdot(s+2)=(s+1)^2$。</p>`,
      pre: ["det-expand"],
      kps: ["q3b-rank", "q3b-factor"],
      anim: {
        type: "splane",
        title: String.raw`三个子式的根：两两有交，三者无交`,
        params: {
          re: [-3, 2], im: [-1, 1.5], label: "roots of the minors",
          frames: [
            { zeros: [[-1, 0], [1, 0]], marks: [[-1, 1.1, "rows 1,2"], [1, 1.1, "rows 1,2"]], note: String.raw`第 1、2 行子式 $(s+1)(s-1)$：根 $-1$、$1$。` },
            { zeros: [[-1, 0], [1, 0], [0, 0], [-2, 0]], marks: [[-1, 1.1, "rows 1,2"], [1, 1.1, "rows 1,2 / 2,3"], [0, 0.6, "rows 2,3"], [-2, 0.6, "rows 2,3"]], note: String.raw`加上第 2、3 行子式 $s(s-1)(s+2)$：根 $0$、$1$、$-2$。$s=1$ 是前两个子式的共同根。` },
            { zeros: [[-1, 0], [1, 0], [0, 0], [-2, 0]], marks: [[-1, 1.1, "rows 1,2 / 1,3"], [1, 1.1, "rows 1,2 / 2,3"], [0, 0.6, "rows 2,3"], [-2, 0.6, "rows 2,3"]], note: String.raw`再加上第 1、3 行子式 $(s+1)^2$：根 $-1$（二重），与第 1、2 行子式共有。` },
            { zeros: [[-1, 0], [1, 0]], marks: [[-1, 0.6, "rows 2,3 = 2"], [1, 0.6, "rows 1,3 = 4"]], note: String.raw`$-1$ 和 $1$ 各被两个子式共有，但第三个子式在那里不为零：没有<b>三者</b>的公共根，所以处处秩为 2。` }
          ]
        }
      }
    },
    {
      id: "s3", method: "b6", must: true, result: true,
      title: "No common root: right coprime",
      short: "结论：右互质",
      math: String.raw`$$\{-1,1\}\cap\{0,1,-2\}\cap\{-1\}=\varnothing\ \Rightarrow\ \rank M(s)=2\ \ \forall s$$
<p>By Theorem 7.3 (iii), $D(s)$ and $N(s)$ are right coprime.</p>`,
      why: String.raw`<p>三组根的交集为空，<mark>没有一个 $s_0$ 能让三个子式同时为零</mark>，所以 $M(s_0)$ 处处列满秩。</p>`,
      deep: String.raw`<p>写法和 2025-2026 Q3(b) 完全一样：列出三个子式、它们的根、"no common root"、引用 Theorem 7.3。</p>`,
      trap: String.raw`<p>两两有公共根（$1$ 是前两个的，$-1$ 是第一和第三个的）不代表降秩：要<b>所有</b>子式在<b>同一点</b>为零。</p>`,
      kps: ["q3b-coprime", "q3b-rank"]
    },
    {
      id: "s4", method: "b6",
      title: String.raw`Faster: test only the roots of $\det D$`,
      short: "快法：只代 $\\pm1$",
      math: String.raw`$$\det D=(s+1)(s-1):\ \text{test } s_0=-1,\ 1\ \text{only}$$
$$M(-1)=\bm{0 & 0\\ -2 & -2\\ 1 & 0},\ \ \begin{vmatrix}-2 & -2\\ 1 & 0\end{vmatrix}=2\ne0$$
$$M(1)=\bm{2 & 0\\ 0 & 0\\ 3 & 2},\ \ \begin{vmatrix}2 & 0\\ 3 & 2\end{vmatrix}=4\ne0$$`,
      why: String.raw`<p>$\det D(s_0)\ne0$ 时 $D(s_0)$ 自己就有秩 2，<mark>只有 $\det D$ 的根可能出问题</mark>。代入两个数，各找一个非零子式就完成了。</p>`,
      deep: String.raw`<p>$s_0=-1$：$D(-1)=\bm{0&0\\-2&-2}$，$N(-1)=\bm{1&0}$。取第 2、3 行：$(-2)(0)-(-2)(1)=2$。</p>
<p>$s_0=1$：$D(1)=\bm{2&0\\0&0}$，$N(1)=\bm{3&2}$。取第 1、3 行：$2\cdot2-0\cdot3=4$。</p>
<p>这就是苏老师说的顺序（Week 8, 1:35）：先查根处的秩；子式的根不好求时，再考虑行变换。</p>`,
      check: String.raw`<p>与子式表一致：$s=-1$ 处第 2、3 行子式 $(-1)(-2)(1)=2$；$s=1$ 处第 1、3 行子式 $(1+1)^2=4$。✓</p>`,
      kps: ["q3b-root-test"],
      anim: {
        type: "derive",
        title: String.raw`根处查秩：两个常数矩阵`,
        params: {
          frames: [
            { tex: String.raw`$$\det D=(s+1)(s-1)\ \Rightarrow\ s_0\in\{-1,\ 1\}$$`, note: String.raw`其他 $s_0$ 处 $D(s_0)$ 非奇异，秩自然为 2。` },
            { tex: String.raw`$$M(-1)=\bm{0 & 0\\ \cA{-2} & \cA{-2}\\ \cA{1} & \cA{0}},\quad\begin{vmatrix}-2 & -2\\ 1 & 0\end{vmatrix}=2\ne0$$`, note: String.raw`$s_0=-1$：第 1 行为零，但第 2、3 行的子式为 2，秩 2。` },
            { tex: String.raw`$$M(1)=\bm{\cA{2} & \cA{0}\\ 0 & 0\\ \cA{3} & \cA{2}},\quad\begin{vmatrix}2 & 0\\ 3 & 2\end{vmatrix}=4\ne0$$`, note: String.raw`$s_0=1$：第 2 行为零，第 1、3 行的子式为 4，秩 2。` },
            { tex: String.raw`$$\rank M(s_0)=2\ \ \forall s_0\ \Rightarrow\ N,D\ \text{right coprime}$$`, note: String.raw`两点都通过，结论与子式法相同。` }
          ]
        }
      }
    }
  ]
});
