/* EE7204 Exam Trainer problem: Final 2023-2024 Q4 (Part II, Prof. Su Rong, School of EEE).
   Source: ../05-past-exam-papers/ay2023-2024-sem1/exam-ay2023-2024-sem1.md (question text);
   solution as on past-exam-ay2023-2024-sem1.html#q4, re-verified with exact arithmetic
   (tmp/exam-trainer/verify/ay2324-q4.js). */
TRAINER.add({
  id: "ay2324-q4",
  slot: "q4",
  order: 30,
  part: "II",
  level: "core",
  levelWhy: String.raw`右分式加互质检验是 2023-2024 和 2024-2025 两年 Q4 的主体，2025-2026 Q3(b) 又考互质，三份期末都考到互质；McMillan 阶与最小实现维数在 2023-2024、2025-2026 两年出现，苏老师 Week 9 称其为 "one very important lemma"。`,
  levelRef: "exam-focus.html#s-q4",
  title: String.raw`Right fraction with a given $N(s)$, coprimeness, column reducedness, McMillan degree`,
  titleZh: String.raw`给定 $N(s)$ 求右分式、互质、列既约、McMillan 阶`,
  source: {
    kind: "final", label: "Final 2023-2024 Q4", short: "23/24 Q4", marks: "5 + 6 + 6 + 3",
    ref: "../../05-past-exam-papers/ay2023-2024-sem1/exam-ay2023-2024-sem1.md"
  },
  statement: String.raw`<p>Given a strictly proper transition $G(s)$ below, answer the following questions.</p>
$$G(s)=\bm{\dfrac{s(s+1)}{(s+2)^2(s^3+4s^2+5s+2)} & \dfrac{s}{(s+2)^2}\\[10pt] \dfrac{-s(s+1)-s^2(s+2)^2}{(s+2)^2(s^3+4s^2+5s+2)} & \dfrac{-s}{(s+2)^2}}$$
<ol class="parts">
<li>(a) Determine a Right Polynomial Fraction Description (RPFD) of $G(s)$, where $N(s)$ is specifically chosen as
$$N(s)=\bm{s & 0\\ -s & s^2}.$$ <span class="m">5 marks</span></li>
<li>(b) Determine whether the calculated RPFD in (a) is a coprime RPFD (CRFPD). If not, find a CRPFD of $G(s)$. <span class="m">6 marks</span></li>
<li>(c) Determine whether the CRPFD obtained in (b) is column reduced. If not, find a column reduced CRPFD of $G(s)$. <span class="m">6 marks</span></li>
<li>(d) Determine the McMillan degree of $G(s)$ and decide the minimum dimension of any realization of $G(s)$. <span class="m">3 marks</span></li>
</ol>`,
  idea: String.raw`<p><mark>给定的是 $N$，所以要解 $GD=N$ 求 $D$。</mark>先把三次式分解，$G$ 会简单很多；再观察到 $G$ 的第 2 列是 $\frac{s}{(s+2)^2}\bm{1\\-1}$，两行相加就能消掉它。</p>
<p>后三问是标准流程：$\det D$ 的根处验秩、比较 $\deg\det D$ 与列次数之和、McMillan 阶 $=\deg\det D$。</p>`,
  route: [
    String.raw`分解 $s^3+4s^2+5s+2=(s+1)^2(s+2)$，化简 $G$`,
    String.raw`(a) 第 1 列：$G\bm{0\\(s+2)^2}=\bm{s\\-s}$`,
    String.raw`(a) 第 2 列：两行相加消去 $G$ 的第 2 列，解出 $D$`,
    String.raw`(b) $\det D=(s+1)^2(s+2)^3$，在 $-1$、$-2$ 处验秩`,
    String.raw`(c) $k_1=2$，$k_2=3$，$\det D_{hc}\ne0$`,
    String.raw`(d) $\delta G=\deg\det D=5$`
  ],
  time: String.raw`(a) 5 分，约 9 分钟；(b) 6 分，约 11 分钟；(c) 6 分，约 11 分钟；(d) 3 分，约 5 分钟。(a) 解方程最费时，用"两行相加"的技巧能省一半。`,
  notes: [
    String.raw`试卷题干印作 "strictly proper transition $G(s)$"，应为 transfer function（transfer matrix）；题面照印。`,
    String.raw`缩写在 (b) 中同时印成 "CRFPD" 和 "CRPFD"，都指 coprime RPFD。`
  ],
  kps: ["q4-given-factor", "q4-coprime-test", "q4-coldeg", "q4-mcmillan", "q4-pole-poly"],
  steps: [
    {
      id: "s1", part: "(a)", method: "c1",
      title: "Factor first",
      short: "先分解三次式",
      math: String.raw`$$s^3+4s^2+5s+2=(s+1)^2(s+2)$$
$$G_{11}=\frac{s}{(s+1)(s+2)^3},\qquad G_{21}=\frac{-s\,(s^3+4s^2+5s+1)}{(s+1)^2(s+2)^3}$$
$$G_{12}=-G_{22}=\frac{s}{(s+2)^2}$$`,
      why: String.raw`<p>三次式先找有理根：$s=-1$ 代入得 $-1+4-5+2=0$。<mark>分解之后 $G_{11}$ 的 $(s+1)$ 可以约掉</mark>，后面的方程会简单很多。</p>`,
      deep: String.raw`<p>综合除法：$s^3+4s^2+5s+2=(s+1)(s^2+3s+2)=(s+1)(s+1)(s+2)$。</p>
<p>$G_{11}=\frac{s(s+1)}{(s+2)^2(s+1)^2(s+2)}=\frac{s}{(s+1)(s+2)^3}$。</p>
<p>$G_{21}$ 的分子 $-s(s+1)-s^2(s+2)^2=-s\big[(s+1)+s(s+2)^2\big]=-s(s^3+4s^2+5s+1)$，它在 $-1$、$-2$ 处都等于 $-1$（乘以 $-s$ 之前），不能再约。</p>`,
      check: String.raw`<p>第 2 列两元素只差一个负号：这是下一步的突破口。</p>`,
      kps: ["q4-given-factor"]
    },
    {
      id: "s2", part: "(a)", method: "c1",
      title: "Column 1 of $D$",
      short: "$D$ 的第 1 列",
      math: String.raw`$$G\bm{0\\ (s+2)^2}=(s+2)^2\bm{\frac{s}{(s+2)^2}\\[2pt] \frac{-s}{(s+2)^2}}=\bm{s\\ -s}=N_{:,1}$$`,
      why: String.raw`<p>$GD=N$ 可以逐列解：$G\,d_j=n_j$。$N$ 的第 1 列 $[s\ \ -s]^T$ 正好是 $G$ 第 2 列的 $(s+2)^2$ 倍，<mark>直接看出 $d_1=[0\ \ (s+2)^2]^T$</mark>。</p>`,
      deep: String.raw`<p>一般做法是 $D=G^{-1}N$，但 $G^{-1}$ 很繁。先观察：$G$ 第 2 列 $=\frac{s}{(s+2)^2}\bm{1\\-1}$，而 $n_1=s\bm{1\\-1}$，所以只要用第 2 列，乘以 $(s+2)^2$。</p>`,
      kps: ["q4-given-factor"]
    },
    {
      id: "s3", part: "(a)", method: "c1", must: true, result: true,
      title: "Column 2 of $D$, and the fraction",
      short: "第 2 列：两行相加",
      math: String.raw`$$G\bm{a\\ b}=\bm{0\\ s^2}\ \xrightarrow{\ \text{row 1}+\text{row 2}\ }\ (G_{11}+G_{21})\,a=s^2$$
$$G_{11}+G_{21}=\frac{-s^2}{(s+1)^2(s+2)}$$
$$a=-(s+1)^2(s+2),\qquad b=-\frac{G_{11}}{G_{12}}\,a=s+1$$
$$D(s)=\bm{0 & -(s+1)^2(s+2)\\ (s+2)^2 & s+1},\qquad N(s)=\bm{s & 0\\ -s & s^2}$$`,
      why: String.raw`<p>因为 $G_{12}+G_{22}=0$，<mark>两行相加就把 $b$ 消掉了</mark>，只剩一个关于 $a$ 的方程；再用第 1 行求 $b$。</p>`,
      deep: String.raw`<p>$G_{11}+G_{21}=\frac{s(s+1)-s(s+1)-s^2(s+2)^2}{(s+2)^3(s+1)^2}=\frac{-s^2}{(s+1)^2(s+2)}$。</p>
<p>所以 $a=\frac{s^2}{G_{11}+G_{21}}=-(s+1)^2(s+2)$。</p>
<p>第 1 行：$G_{11}a+G_{12}b=0$，即 $\frac{s}{(s+1)(s+2)^3}\cdot\big(-(s+1)^2(s+2)\big)+\frac{s}{(s+2)^2}b=0$，化简为 $-\frac{s(s+1)}{(s+2)^2}+\frac{s\,b}{(s+2)^2}=0$，得 $b=s+1$。</p>`,
      trap: String.raw`<p>做完一定代回 $GD=N$ 检查第 2 列的第 2 行：$\frac{s(s+1)+s^2(s+2)^2}{(s+2)^2}-\frac{s(s+1)}{(s+2)^2}=s^2$。✓</p><p>不要照抄讲义例 8.1：它用的是同一个 $N$，但它的 $D$ 的 $(2,2)$ 元是 $s+2$；本题的 $G$ 与例 8.1 不同，本题 $D$ 的 $(2,2)$ 元是 $s+1$。</p>`,
      check: String.raw`<p>$D$ 是多项式矩阵（没有分母），$N$ 的列次数 $(1,2)$ 小于 $D$ 的列次数 $(2,3)$。✓</p>`,
      kps: ["q4-given-factor"],
      anim: {
        type: "derive",
        title: String.raw`解 $GD=N$ 的第 2 列`,
        params: {
          frames: [
            { tex: String.raw`$$\bm{G_{11} & \cA{G_{12}}\\ G_{21} & \cA{G_{22}}}\bm{a\\ \cA{b}}=\bm{0\\ s^2},\qquad \cA{G_{12}+G_{22}=0}$$`, note: String.raw`第 2 列的两个元素只差一个负号：两行相加，$b$ 就消失了。` },
            { tex: String.raw`$$\text{row 1}+\text{row 2}:\quad (G_{11}+G_{21})\,a=s^2$$
$$\begin{aligned}G_{11}+G_{21}&=\frac{s(s+1)-s(s+1)-s^2(s+2)^2}{(s+1)^2(s+2)^3}\\ &=\frac{\cB{-s^2}}{(s+1)^2(s+2)}\end{aligned}$$`, note: String.raw`通分到 $(s+1)^2(s+2)^3$，分子前两项抵消，再约去 $(s+2)^2$。` },
            { tex: String.raw`$$a=\frac{s^2}{G_{11}+G_{21}}=\cB{-(s+1)^2(s+2)}$$`, note: String.raw`$a$ 是多项式：这说明 $N$ 的选取与 $G$ 相容。` },
            { tex: String.raw`$$\text{row 1}:\ \frac{s}{(s+1)(s+2)^3}\,\cB{a}+\frac{s}{(s+2)^2}\,\cC{b}=0\ \Rightarrow\ \cC{b=s+1}$$`, note: String.raw`回到第 1 行求 $b$：$-\frac{s(s+1)}{(s+2)^2}+\frac{s\,b}{(s+2)^2}=0$。` },
            { tex: String.raw`$$D(s)=\bm{0 & \cB{-(s+1)^2(s+2)}\\ (s+2)^2 & \cC{s+1}}$$`, note: String.raw`第 1 列来自上一步，第 2 列就是 $[a\ \ b]^T$。` }
          ]
        }
      }
    },
    {
      id: "s4", part: "(b)", method: "c2", must: true, result: true,
      title: "Coprimeness",
      short: "$-1$、$-2$ 处验秩：互质",
      math: String.raw`$$\det D(s)=(s+1)^2(s+2)^3$$
$$\bm{D(-1)\\ N(-1)}=\bm{0 & 0\\ 1 & 0\\ -1 & 0\\ 1 & 1},\qquad \bm{D(-2)\\ N(-2)}=\bm{0 & 0\\ 0 & -1\\ -2 & 0\\ 2 & 4}$$
$$\rank=2\ \text{at both roots}\ \Rightarrow\ \text{the RPFD in (a) is already coprime}$$`,
      why: String.raw`<p>只在 $\det D$ 的两个根处检验。<mark>各找一个非零 $2\times2$ 子式</mark>：$s_0=-1$ 取第 2、4 行得 1；$s_0=-2$ 取第 2、3 行得 $-2$。都满秩，所以已经互质。</p>`,
      deep: String.raw`<p>$\det D=0\cdot(s+1)-\big(-(s+1)^2(s+2)\big)(s+2)^2=(s+1)^2(s+2)^3$。</p>
<p>代值：$D(-1)=\bm{0&0\\1&0}$，$N(-1)=\bm{-1&0\\1&1}$；$D(-2)=\bm{0&0\\0&-1}$，$N(-2)=\bm{-2&0\\2&4}$。</p>`,
      trap: String.raw`<p>$D(s_0)$ 本身降秩不代表不互质，要看叠起来的 $4\times2$ 矩阵。</p>`,
      kps: ["q4-coprime-test"]
    },
    {
      id: "s5", part: "(c)", method: "c4", must: true, result: true,
      title: "Column reduced?",
      short: "$\\det D_{hc}=1$：列既约",
      math: String.raw`$$k_1=\deg(s+2)^2=2,\qquad k_2=\deg(s+1)^2(s+2)=3$$
$$D_{hc}=\bm{0 & -1\\ 1 & 0}$$
$$\det D_{hc}=1\ne0\quad(\deg\det D=5=k_1+k_2)\ \Rightarrow\ \text{column reduced}$$`,
      why: String.raw`<p>两个等价判据都写上更稳：<mark>$D_{hc}$ 可逆，或 $\deg\det D=\sum k_j$</mark>。这里都成立，(b) 的分式就是答案，不需要列变换。</p>`,
      deep: String.raw`<p>第 1 列 $[0\ \ (s+2)^2]^T$，次数 2，$s^2$ 的系数列为 $[0\ \ 1]^T$。第 2 列 $[-(s+1)^2(s+2)\ \ s+1]^T$，次数 3，$s^3$ 的系数列为 $[-1\ \ 0]^T$（$(2,2)$ 元只有 1 次，记 0）。</p>`,
      check: String.raw`<p>$c_j[N]=(1,2)\lt c_j[D]=(2,3)$，$D$ 列既约，所以 $ND^{-1}$ 严格真，与题设一致。✓</p>`,
      kps: ["q4-coldeg", "q4-strict-proper"]
    },
    {
      id: "s6", part: "(d)", method: "c6", must: true, result: true,
      title: "McMillan degree and minimal dimension",
      short: "$\\delta G=5$",
      math: String.raw`$$\delta\,G=\deg\det D=5\qquad\Rightarrow\qquad \text{minimal realization dimension}=5$$`,
      why: String.raw`<p>$ND^{-1}$ 互质，所以<mark>McMillan 阶就是 $\deg\det D$</mark>，也就是任何实现的最小维数（Week 9 的 "very important lemma"）。</p>`,
      deep: String.raw`<p>独立核对：$G$ 各元素的分母是 $(s+1)(s+2)^3$、$(s+2)^2$、$(s+1)^2(s+2)^3$，$\det G=\frac{s^3}{(s+1)^2(s+2)^3}$；所有子式分母的最小公倍式是 $(s+1)^2(s+2)^3$，次数 5。</p>`,
      trap: String.raw`<p>若 (b) 不互质，就必须用约去 GCRD 之后的 $\deg\det D$；直接用未约简分式的次数会高估。</p>`,
      kps: ["q4-mcmillan", "q4-pole-poly"],
      anim: {
        type: "splane",
        title: String.raw`$\det D$ 的根：5 个极点`,
        params: {
          re: [-3, 1], im: [-1.5, 1.5],
          frames: [
            { poles: [[-1, 0], [-1, 0], [-2, 0], [-2, 0], [-2, 0]], marks: [[-1, 0, "×2"], [-2, 0, "×3"]], note: String.raw`$\det D=(s+1)^2(s+2)^3$：$-1$ 二重、$-2$ 三重，共 5 个极点，McMillan 阶 5。` },
            { poles: [[-1, 0], [-1, 0], [-2, 0], [-2, 0], [-2, 0]], zeros: [[0, 0], [0, 0], [0, 0]], marks: [[-1, 0, "×2"], [-2, 0, "×3"], [0, 0, "×3"]], note: String.raw`附带：$\det N=s^3$，所以零点是 0（三重）；本题没问，但同一个分式马上就能给出。` }
          ]
        }
      }
    }
  ]
});
