/* EE7204 Exam Trainer problem: the Week 9 opening review example (Part II, Prof. Su Rong, School of EEE).
   Source: ../02-lecture-recordings/week-09/week-09-transcript.md, 0:06 to 0:26 (spoken only; the
   handwriting is not legible in the recording, see week-09/README.md). Row operations rebuilt from
   the speech and re-verified with exact arithmetic (tmp/exam-trainer/verify/w09-review.js). */
TRAINER.add({
  id: "w09-review",
  slot: "q4",
  order: 50,
  part: "II",
  level: "core",
  levelWhy: String.raw`这是 Q4 前三问的标准流程（分式、互质、列既约），2023-2024 和 2024-2025 两年 Q4 都这样考，互质在 2025-2026 Q3(b) 又出现；苏老师在 Week 9 开场专门复习，并说实际做题先用 Method B。`,
  levelRef: "exam-focus.html#s-q4",
  title: String.raw`Week 9 review: fraction, coprimeness two ways, column reducedness`,
  titleZh: String.raw`第 9 周复习例题：分式、两种互质检验、列既约`,
  source: {
    kind: "class", label: "Week 9 review example", short: "W9 复习",
    ref: "../../02-lecture-recordings/week-09/week-09-transcript.md"
  },
  badges: [{ kind: "class", text: "苏老师课上讲过：Week 9, 0:04" }],
  statement: String.raw`<p>For the strictly proper $1\times2$ transfer function</p>
$$G(s)=\bm{\dfrac{1}{s+2} & \dfrac{s}{(s+1)(s+3)}},$$
<ol class="parts">
<li>(a) find a right polynomial fraction description $G=ND^{-1}$, taking $D(s)$ from the column denominators;</li>
<li>(b) decide whether $N(s)$ and $D(s)$ are coprime, by row operations on $\bm{D\\ N}$ (method A) and by the $2\times2$ minors (method B);</li>
<li>(c) decide whether $D(s)$ is column reduced.</li>
</ol>`,
  idea: String.raw`<p><mark>一道题把 Q4 前三问的流程走一遍。</mark>互质有两条路：A 是行变换化成 $\bm{R\\0}$ 看 $R$ 是否幺模；B 是看 $\bm{D\\N}$ 的所有 $2\times2$ 子式有没有公共根。苏老师说实际做题先用 B，不互质时再用 A 求 GCRD。</p>`,
  route: [
    String.raw`(a) 列分母：$D=\diag\big(s+2,(s+1)(s+3)\big)$，$N=[1\ \ s]$`,
    String.raw`(b) 方法 B：三个子式的根取交集，空集：互质`,
    String.raw`(b) 方法 A：行变换得 $R=\bm{1&s\\0&\frac32}$，幺模`,
    String.raw`(c) $c=(1,2)$，$\deg\det D=3$，$D_{hc}=I$：列既约`
  ],
  time: String.raw`课堂例题，相当于期末 Q4 的前两问（约 10 分）：方法 B 约 5 分钟，列既约约 3 分钟；方法 A 的行变换明显更慢，所以考场上先用 B。`,
  notes: [
    String.raw`这道题只有口述记录：录像里黑板上的板书看不清（见 week-09 README）。$G(s)$ 由他口述的 $D$、$N$ 反推。`,
    String.raw`行变换按口述重建：录音中有几处符号听不清，例如他说"$R_2$ replaced by $R_2$ subtract $R_1$"却得到 $2s+3$，这一步实际是 $r_2+r_3$。本页的每一步都已精确验算，终点 $R=\bm{1&s\\0&\frac32}$ 与他说的结果相同。`
  ],
  kps: ["q4-rpfd", "q4-coprime-test", "q4-gcrd", "q4-coldeg"],
  steps: [
    {
      id: "s1", part: "(a)", method: "c1", must: true, result: true,
      title: "Fraction by column denominators",
      short: "按列取分母",
      math: String.raw`$$D(s)=\bm{s+2 & 0\\ 0 & (s+1)(s+3)},\qquad N(s)=G(s)D(s)=\bm{1 & s}$$`,
      why: String.raw`<p>$G$ 是 $1\times2$，所以 $D$ 是 $2\times2$。<mark>每列取分母的最小公倍式</mark>放在对角线上，$N=GD$ 就是把分母乘掉后剩下的分子。</p>`,
      deep: String.raw`<p>第 1 列只有一个元素 $\frac{1}{s+2}$，取 $s+2$；第 2 列取 $(s+1)(s+3)$。$N_{1}=\frac{1}{s+2}(s+2)=1$，$N_2=\frac{s}{(s+1)(s+3)}(s+1)(s+3)=s$。</p>`,
      kps: ["q4-rpfd"]
    },
    {
      id: "s2", part: "(b)", method: "c2", must: true, result: true,
      title: "Method B: the $2\\times2$ minors",
      short: "方法 B：子式无公共根",
      math: String.raw`$$\bm{D\\ N}=\bm{s+2 & 0\\ 0 & (s+1)(s+3)\\ 1 & s}$$
$$\text{rows }(1,2):\ (s+1)(s+2)(s+3),\qquad \text{rows }(1,3):\ s(s+2)$$
$$\text{rows }(2,3):\ -(s+1)(s+3)$$
$$\{-1,-2,-3\}\cap\{0,-2\}\cap\{-1,-3\}=\varnothing\ \Rightarrow\ \text{coprime}$$`,
      why: String.raw`<p>秩降到 2 以下，需要<mark>所有 $2\times2$ 子式同时为零</mark>。三个子式的根取交集是空集，所以对任何 $s_0$ 秩都是 2，$N$、$D$ 互质。</p>`,
      deep: String.raw`<p>$3\times2$ 矩阵有 $\binom32=3$ 个 $2\times2$ 子式（选两行）：</p>
<p>第 1、2 行：$(s+2)(s+1)(s+3)-0$；第 1、3 行：$(s+2)\cdot s-0\cdot1=s(s+2)$；第 2、3 行：$0\cdot s-(s+1)(s+3)\cdot1=-(s+1)(s+3)$。</p>
<p>$-2$ 是前两个的公共根，但第三个在 $-2$ 处等于 $-(-1)(1)=1\ne0$；$-1$、$-3$ 不是第二个的根。所以没有一点能让三者同时为零。</p>`,
      trap: String.raw`<p>两个子式有公共根不够，必须三个都为零。等价的快速做法：只在 $\det D$ 的根 $-2,-1,-3$ 处代值验秩。</p>`,
      kps: ["q4-coprime-test"],
      anim: {
        type: "splane",
        title: String.raw`三个子式的根：没有公共点`,
        params: {
          re: [-4, 1], im: [-1.2, 1.2], label: "roots of the minors",
          frames: [
            { zeros: [[-1, 0], [-2, 0], [-3, 0]], marks: [[-2, 0, "rows 1,2"]], note: String.raw`第 1、2 行的子式 $(s+1)(s+2)(s+3)$：根 $-1,-2,-3$。` },
            { zeros: [[0, 0], [-2, 0]], marks: [[-2, 0, "rows 1,3"]], note: String.raw`第 1、3 行的子式 $s(s+2)$：根 $0,-2$。$-2$ 与上一个共有。` },
            { zeros: [[-1, 0], [-3, 0]], marks: [[-1, 0, "rows 2,3"]], note: String.raw`第 2、3 行的子式 $-(s+1)(s+3)$：根 $-1,-3$，不含 $-2$。` },
            { zeros: [], marks: [[-2.6, 0.6, "no common root"]], note: String.raw`三个根集合的交集是空集：没有 $s_0$ 能让秩降到 2 以下，所以 $N$、$D$ 互质。` }
          ]
        }
      }
    },
    {
      id: "s3", part: "(b)", method: "c3",
      title: "Method A: row operations to $[R;\\,0]$",
      short: "方法 A：$R$ 幺模",
      math: String.raw`$$\bm{s+2 & 0\\ 0 & (s+1)(s+3)\\ 1 & s}\ \longrightarrow\ \bm{1 & s\\ 0 & \frac32\\ 0 & 0},\qquad R=\bm{1 & s\\ 0 & \frac32},\quad \det R=\frac32$$
<p>$\det R$ is a nonzero constant: $R$ is unimodular, so $N$ and $D$ are coprime.</p>`,
      why: String.raw`<p>不必化到行 Hermite 形，<mark>只要下面的块变成 0</mark>，上面的 $R$ 就是 GCRD。$\det R$ 是非零常数，说明公因子只是幺模矩阵，即互质。</p>`,
      deep: String.raw`<p>思路：先把常数 1 换到第一行当主元，消掉第 1 列；然后在第 2 列反复"用低次的去消高次的"，直到出现常数。动画逐步展示。</p>
<p>若要行 Hermite 形，再做 $r_1-\frac23s\,r_2$，得 $\bm{1&0\\0&\frac32}$；GCRD 不唯一，只差一个幺模因子。</p>`,
      trap: String.raw`<p>苏老师的提醒：方法 A 步骤多、容易算错，而且若结果是幺模就白算了。先用方法 B 判断，确认不互质时再用 A 去求 GCRD。</p>`,
      pre: ["q4-unimodular"],
      kps: ["q4-gcrd"],
      anim: {
        type: "derive",
        title: String.raw`行变换：用低次的行去消高次的行`,
        params: {
          frames: [
            { tex: String.raw`$$\bm{s+2 & 0\\ 0 & (s+1)(s+3)\\ 1 & s}\xrightarrow{\ r_1\leftrightarrow r_3\ }\bm{\cA{1} & \cA{s}\\ 0 & (s+1)(s+3)\\ \cA{s+2} & \cA{0}}$$`, note: String.raw`把含常数 1 的行换到最上面，当第 1 列的主元。` },
            { tex: String.raw`$$r_3-(s+2)r_1:\quad \bm{1 & s\\ 0 & s^2+4s+3\\ 0 & \cB{-s(s+2)}}$$`, note: String.raw`第 1 列消成 0，第 3 行第 2 列变成 $0-(s+2)s$。` },
            { tex: String.raw`$$r_2+r_3:\quad (s^2+4s+3)-(s^2+2s)=\cC{2s+3}$$`, note: String.raw`两个二次式相加，$s^2$ 抵消，降成一次。` },
            { tex: String.raw`$$\tfrac12r_2=\bm{0 & s+\tfrac32},\qquad r_3+s\,r_2=\bm{0 & -\tfrac12s}\xrightarrow{\ -2r_3\ }\bm{0 & \cC{s}}$$`, note: String.raw`再用一次的行消第 3 行：$-s^2-2s+s^2+\frac32s=-\frac12s$。` },
            { tex: String.raw`$$r_2-r_3=\bm{0 & \cD{\tfrac32}},\qquad r_3-\tfrac23s\,r_2=\bm{0 & 0}\ \Rightarrow\ \bm{1 & s\\ 0 & \cD{\tfrac32}\\ 0 & 0}$$`, note: String.raw`出现常数 $\frac32$，最后一行消成 0：$R=\bm{1&s\\0&\frac32}$，$\det R=\frac32$，幺模。` }
          ]
        }
      }
    },
    {
      id: "s4", part: "(c)", method: "c4", must: true, result: true,
      title: "Column reduced?",
      short: "$D_{hc}=I$：列既约",
      math: String.raw`$$c_1[D]=1,\quad c_2[D]=2$$
$$\deg\det D=\deg\,(s+2)(s+1)(s+3)=3=c_1+c_2$$
$$D_{hc}=\bm{1 & 0\\ 0 & 1}\ \text{invertible}\ \Rightarrow\ D(s)\ \text{is column reduced}$$`,
      why: String.raw`<p>两个判据任用一个：<mark>$\deg\det D=\sum c_j$，或 $D_{hc}$ 可逆</mark>。对角阵的 $D_{hc}$ 就是各对角元的首项系数，这里是 $I$。</p>`,
      deep: String.raw`<p>$D_{hc}$ 的每一列取该列最高次 $s^{c_j}$ 的系数：第 1 列 $s+2$ 的 $s^1$ 系数 1、下面 0；第 2 列 $(s+1)(s+3)=s^2+4s+3$ 的 $s^2$ 系数 1、上面 0。</p>
<p>他接着说明这一问的用处：列既约是下一节构造最小实现的前提，也保证 $c_j[N]\lt c_j[D]$ 时 $ND^{-1}$ 严格真（定理 7.11）。</p>`,
      check: String.raw`<p>$c_j[N]=(0,1)\lt c_j[D]=(1,2)$，与 $G$ 严格真一致。✓</p>`,
      kps: ["q4-coldeg", "q4-strict-proper"]
    }
  ]
});
