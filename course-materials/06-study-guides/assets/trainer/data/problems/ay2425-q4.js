/* EE7204 Exam Trainer problem: Final 2024-2025 Q4 (Part II, Prof. Su Rong, School of EEE).
   Source: ../05-past-exam-papers/ay2024-2025-sem1/exam-ay2024-2025-sem1.md (question text);
   solution as on past-exam-ay2024-2025-sem1.html#q4, re-verified with exact arithmetic
   (tmp/exam-trainer/verify/ay2425-q4.js). Worked in class in Week 11, 0:28 to 1:16. */
TRAINER.add({
  id: "ay2425-q4",
  slot: "q4",
  order: 20,
  part: "II",
  level: "core",
  levelWhy: String.raw`右分式加互质检验是 2023-2024 和 2024-2025 两年 Q4 的主体，2025-2026 Q3(b) 又用 Bezout 考互质，三份期末都考到互质；苏老师 Week 8（1:20:16）说这类题 "frequently appear in the final exam"。列既约只"偶尔"考（Week 13）。`,
  levelRef: "exam-focus.html#s-q4",
  title: String.raw`Right fraction with a given $D(s)$, coprimeness, column reduction`,
  titleZh: String.raw`给定 $D(s)$ 求右分式、判断互质、列既约化`,
  source: {
    kind: "final", label: "Final 2024-2025 Q4", short: "24/25 Q4", marks: "5 + 10 + 5",
    ref: "../../05-past-exam-papers/ay2024-2025-sem1/exam-ay2024-2025-sem1.md"
  },
  badges: [{ kind: "class", text: "苏老师课上讲过：Week 11, 0:28" }],
  statement: String.raw`<p>Given a strictly proper rational transfer function $G(s)$, answer the following questions.</p>
$$G(s)=\bm{\dfrac{s}{(s+2)(s+5)} & \dfrac{1}{(s+1)(s+2)} & \dfrac{1}{s}\\[8pt] \dfrac{1}{s+2} & \dfrac{2}{(s+1)(s+2)} & \dfrac{1}{s+5}}$$
<ol class="parts">
<li>(a) Determine a Right Polynomial Fraction Description (RPFD) of $G(s)$, where $D(s)$ is specifically chosen as
$$D(s)=\bm{(s+2)(s+5) & 0 & 0\\ 0 & (s+1)(s+2) & 0\\ s^2(s+5) & 0 & s(s+5)}.$$ <span class="m">5 marks</span></li>
<li>(b) Determine whether the calculated RPFD in (a) is a coprime RPFD (CRFPD). If not, find a CRPFD of $G(s)$. <span class="m">10 marks</span></li>
<li>(c) Determine whether the CRPFD obtained in (b) is column reduced. If not, find a column reduced CRPFD of $G(s)$. <span class="m">5 marks</span></li>
</ol>`,
  idea: String.raw`<p><mark>给定 $D$ 就直接算 $N=GD$。</mark>互质用秩检验：只在 $\det D$ 的根处看 $\bm{D\\N}$ 是否满秩（找一个非零 $3\times3$ 子式即可）。列既约看 $\sum k_j$ 与 $\deg\det D$ 是否相等。</p>
<p>本题 $D$ 的第 1 列次数被第 3 行的 $s^2(s+5)$ 人为抬高，一次列变换就能消掉。</p>`,
  route: [
    String.raw`(a) $N=GD$，逐元相乘约分`,
    String.raw`(b) $\det D$ 的根 $0,-1,-2,-5$`,
    String.raw`(b) 每个根处找一个非零 $3\times3$ 子式：互质`,
    String.raw`(c) $k_j=3,2,2$，$D_{hc}$ 奇异，$6\lt7$：不是列既约`,
    String.raw`(c) $c_1-s\,c_3$：$D'=DU$、$N'=NU$，$D'_{hc}=I$`
  ],
  time: String.raw`(a) 5 分，约 9 分钟；(b) 10 分，约 18 分钟；(c) 5 分，约 9 分钟。(b) 四个根各算一个 $3\times3$ 行列式，选含零最多的三行。`,
  notes: [
    String.raw`试卷把缩写印成 "CRFPD"（(b) 第一次出现）和 "CRPFD" 两种，指的都是 coprime RPFD；题面照印。`,
    String.raw`Week 11 课上苏老师在 $s_0=-2$ 处算出 $12\cdot(-2-6)-6\cdot(-16-7)$，即 42，与本页相同；列变换他写成 $\hat D=D\,E_{31}(-s)$，就是这里的 $U$。`
  ],
  kps: ["q4-given-factor", "q4-coprime-test", "q4-coldeg", "q4-colop", "q4-unimodular", "q4-mcmillan"],
  steps: [
    {
      id: "s1", part: "(a)", method: "c1", must: true, result: true,
      title: String.raw`$N(s)=G(s)D(s)$`,
      short: "$N=GD$",
      math: String.raw`$$N(s)=G(s)D(s)=\bm{s(s+6) & 1 & s+5\\ s^2+s+5 & 2 & s}$$
$$N_{11}=\frac{s}{(s+2)(s+5)}(s+2)(s+5)+\frac1s\,s^2(s+5)=s(s+6)$$`,
      why: String.raw`<p>$G=ND^{-1}\iff N=GD$。<mark>$D$ 已经给定，(a) 就是一次矩阵乘法</mark>，结果必须是多项式矩阵，这本身就是检验。</p>`,
      deep: String.raw`<p>$D$ 的第 1 列是 $[(s+2)(s+5),\ 0,\ s^2(s+5)]^T$，所以 $N$ 的第 1 列 $=G$ 的第 1 列乘 $(s+2)(s+5)$ 加上 $G$ 的第 3 列乘 $s^2(s+5)$：</p>
$$N_{11}=s+s(s+5)=s^2+6s$$
$$N_{21}=\frac{(s+2)(s+5)}{s+2}+\frac{s^2(s+5)}{s+5}=s+5+s^2$$
<p>第 2 列只有 $D_{22}=(s+1)(s+2)$：$N_{12}=1$，$N_{22}=2$。第 3 列只有 $D_{33}=s(s+5)$：$N_{13}=\frac{s(s+5)}{s}=s+5$，$N_{23}=\frac{s(s+5)}{s+5}=s$。</p>`,
      trap: String.raw`<p>$D$ 不是对角阵：第 1 列要同时用到 $D_{11}$ 和 $D_{31}$，漏掉 $D_{31}$ 会把 $N_{11}$ 写成 $s$。</p>`,
      check: String.raw`<p>$N$ 的列次数 $(2,0,1)$ 都小于 $D$ 的列次数 $(3,2,2)$，与 $G$ 严格真一致（定理 7.11 的必要条件）。</p>`,
      kps: ["q4-given-factor"]
    },
    {
      id: "s2", part: "(b)", method: "c2", must: true,
      title: String.raw`Roots of $\det D(s)$`,
      short: "$\\det D$ 的根",
      math: String.raw`$$\begin{aligned}\det D&=(s+2)(s+5)\cdot(s+1)(s+2)\cdot s(s+5)\\ &=s(s+1)(s+2)^2(s+5)^2\end{aligned}$$
$$\text{roots: } 0,\ -1,\ -2,\ -5$$`,
      why: String.raw`<p>$D$ 是下三角形（只有 $(3,1)$ 元在对角线外），<mark>行列式就是对角元之积</mark>。秩检验只需在这四个根处做，其他点 $D(s_0)$ 已经可逆。</p>`,
      deep: String.raw`<p>按第 3 列展开：$\det D=s(s+5)\cdot\det\bm{(s+2)(s+5)&0\\0&(s+1)(s+2)}$。$(3,1)$ 元 $s^2(s+5)$ 不影响行列式。</p>
<p>次数 6：如果分式互质，McMillan 阶就是 6。</p>`,
      kps: ["q4-coprime-test"]
    },
    {
      id: "s3", part: "(b)", method: "c2", must: true,
      title: "Rank test at every root",
      short: "四个根处验秩",
      math: String.raw`$$s_0=-2:\ \det\bm{12 & 0 & -6\\ -8 & 1 & 3\\ 7 & 2 & -2}=42$$
$$s_0=-5:\ \det\bm{0 & 12 & 0\\ -5 & 1 & 0\\ 25 & 2 & -5}=-300$$
$$s_0=0:\ \det\bm{10 & 0 & 0\\ 0 & 2 & 0\\ 0 & 1 & 5}=100$$
$$s_0=-1:\ \det\bm{4 & 0 & 0\\ 4 & 0 & -4\\ -5 & 1 & 4}=16$$`,
      why: String.raw`<p>$\bm{D(s_0)\\N(s_0)}$ 是 $5\times3$，满秩意味着秩为 3。<mark>只要找到一个非零的 $3\times3$ 子式就够了</mark>，不必算出全部 10 个。</p>`,
      deep: String.raw`<p>先代值，再挑含零最多的三行：</p>
<p>$s_0=-2$：$D(-2)$ 前两行全零，只剩第 3 行 $[12\ 0\ -6]$，再取 $N(-2)$ 的两行 $[-8\ 1\ 3]$、$[7\ 2\ -2]$。按第 1 行展开：$12(1\cdot(-2)-3\cdot2)-6(-8\cdot2-1\cdot7)=-96+138=42$。</p>
<p>$s_0=-5$：$D(-5)$ 只剩 $[0\ 12\ 0]$，配 $N(-5)$ 的 $[-5\ 1\ 0]$、$[25\ 2\ -5]$：$-12\cdot\big((-5)(-5)-0\big)=-300$。</p>
<p>$s_0=0$：$D(0)$ 的前两行 $[10\ 0\ 0]$、$[0\ 2\ 0]$ 加上 $N(0)$ 第 1 行 $[0\ 1\ 5]$：下三角，$10\cdot2\cdot5=100$。</p>
<p>$s_0=-1$：$D(-1)$ 的第 1、3 行 $[4\ 0\ 0]$、$[4\ 0\ -4]$ 加 $N(-1)$ 第 1 行 $[-5\ 1\ 4]$：$4\big(0\cdot4-(-4)\cdot1\big)=16$。</p>`,
      trap: String.raw`<p>$s_0=-2$ 和 $-5$ 是 $\det D$ 的二重根，但秩检验每个点只做一次。不要在 $\det D$ 的根以外的点做检验，那里永远满秩，没有信息。</p>`,
      pre: ["det-expand", "rank"],
      kps: ["q4-coprime-test"],
      anim: {
        type: "derive",
        title: String.raw`逐个根代入，挑三行`,
        params: {
          frames: [
            { tex: String.raw`$$s_0=-2:\ \bm{D\\ N}=\bm{0 & 0 & 0\\ 0 & 0 & 0\\ \cA{12} & \cA{0} & \cA{-6}\\ \cA{-8} & \cA{1} & \cA{3}\\ \cA{7} & \cA{2} & \cA{-2}}\ \Rightarrow\ \det=\cA{42}\ne0$$`, note: String.raw`$s_0=-2$：$D$ 的前两行变成零行，剩下的三行正好组成一个非零子式。` },
            { tex: String.raw`$$s_0=-5:\ \bm{D\\ N}=\bm{0 & 0 & 0\\ \cB{0} & \cB{12} & \cB{0}\\ 0 & 0 & 0\\ \cB{-5} & \cB{1} & \cB{0}\\ \cB{25} & \cB{2} & \cB{-5}}\ \Rightarrow\ \det=\cB{-300}\ne0$$`, note: String.raw`$s_0=-5$：$s^2(s+5)$ 和 $s(s+5)$ 都为零，第 3 行整行消失。` },
            { tex: String.raw`$$s_0=0:\ \bm{D\\ N}=\bm{\cC{10} & \cC{0} & \cC{0}\\ \cC{0} & \cC{2} & \cC{0}\\ 0 & 0 & 0\\ \cC{0} & \cC{1} & \cC{5}\\ 5 & 2 & 0}\ \Rightarrow\ \det=\cC{100}\ne0$$`, note: String.raw`$s_0=0$：选的三行是下三角，行列式就是对角线之积 $10\cdot2\cdot5$。` },
            { tex: String.raw`$$s_0=-1:\ \bm{D\\ N}=\bm{\cD{4} & \cD{0} & \cD{0}\\ 0 & 0 & 0\\ \cD{4} & \cD{0} & \cD{-4}\\ \cD{-5} & \cD{1} & \cD{4}\\ 5 & 2 & -1}\ \Rightarrow\ \det=\cD{16}\ne0$$`, note: String.raw`$s_0=-1$：按第 1 行展开，$4\cdot\big(0\cdot4-(-4)\cdot1\big)=16$。` },
            { tex: String.raw`$$\rank\bm{D(s_0)\\ N(s_0)}=3\quad\forall s_0\ \Rightarrow\ \text{coprime}$$`, note: String.raw`四个根处都满秩，所以 (a) 的分式已经是 CRPFD，不需要再求 GCRD。` }
          ]
        }
      }
    },
    {
      id: "s4", part: "(b)", method: "c2", result: true,
      title: "Conclusion of (b)",
      short: "已经互质",
      math: String.raw`$$\rank\bm{D(s_0)\\ N(s_0)}=3\quad\text{at } s_0=0,\,-1,\,-2,\,-5$$
$$\Rightarrow\ N(s)D^{-1}(s)\ \text{of (a) is already a CRPFD}$$`,
      why: String.raw`<p>题目问"若不互质则求 CRPFD"，这里<mark>已经互质，直接下结论</mark>，(a) 的 $N$、$D$ 就是答案。苏老师 Week 9 说过：先用秩检验，互质就停，不必做行变换。</p>`,
      deep: String.raw`<p>理由的写法：互质 $\iff$ 对所有 $s_0\in\mathbb C$，$\bm{D(s_0)\\N(s_0)}$ 列满秩；$\det D(s_0)\ne0$ 时 $D(s_0)$ 本身已满秩，所以只需检查 $\det D$ 的根。</p>`,
      check: String.raw`<p>独立核对：$G$ 所有子式分母的最小公倍式是 $s(s+1)(s+2)^2(s+5)^2$，次数 6 $=\deg\det D$，符合互质分式的性质。</p>`,
      kps: ["q4-coprime-test", "q4-mcmillan"]
    },
    {
      id: "s5", part: "(c)", method: "c4", must: true,
      title: "Column degrees and $D_{hc}$",
      short: "$k_j$、$D_{hc}$：不列既约",
      math: String.raw`$$k_1=3,\quad k_2=2,\quad k_3=2,\qquad D_{hc}=\bm{0 & 0 & 0\\ 0 & 1 & 0\\ 1 & 0 & 1},\quad \det D_{hc}=0$$
$$\deg\det D=6\lt7=k_1+k_2+k_3\ \Rightarrow\ \text{not column reduced}$$`,
      why: String.raw`<p>列既约 $\iff\deg\det D=\sum k_j\iff\det D_{hc}\ne0$。<mark>第 1 列的 3 次只来自 $(3,1)$ 元 $s^2(s+5)$</mark>，行列式里它根本不出现，所以列次数被"虚抬"了。</p>`,
      deep: String.raw`<p>$D_{hc}$ 的第 $j$ 列取第 $j$ 列各元素中 $s^{k_j}$ 的系数：第 1 列 $k_1=3$，$(1,1)$ 元 $(s+2)(s+5)$ 只有 2 次，系数记 0；$(3,1)$ 元 $s^3+5s^2$ 的 $s^3$ 系数是 1。第 2 列 $k_2=2$：$(2,2)$ 元系数 1。第 3 列 $k_3=2$：$(3,3)$ 元 $s^2+5s$ 系数 1。</p>
<p>$D_{hc}$ 第 1 行全零，所以奇异。</p>`,
      trap: String.raw`<p>$D_{hc}$ 按整列的次数取系数，不是每个元素自己的首项系数：$(1,1)$ 元的首项系数是 1，但在 $D_{hc}$ 里要记 0。</p>`,
      kps: ["q4-coldeg", "q4-strict-proper"]
    },
    {
      id: "s6", part: "(c)", method: "c5", must: true,
      title: "Unimodular column operation",
      short: "$c_1-s\\,c_3$",
      math: String.raw`$$U=\bm{1 & 0 & 0\\ 0 & 1 & 0\\ -s & 0 & 1},\quad \det U=1$$
$$D'=DU=\bm{(s+2)(s+5) & 0 & 0\\ 0 & (s+1)(s+2) & 0\\ 0 & 0 & s(s+5)}$$
$$N'=NU=\bm{s & 1 & s+5\\ s+5 & 2 & s}$$`,
      why: String.raw`<p>$D_{hc}$ 的零空间向量 $v=[1\ 0\ -1]^T$ 告诉我们：第 1 列减去第 3 列的 $s^{k_1-k_3}=s$ 倍，就能消掉 3 次项。<mark>$s^2(s+5)=s\cdot s(s+5)$</mark>，一次列变换正好把 $(3,1)$ 元变成 0。</p>`,
      deep: String.raw`<p>右乘 $U$ 等于做列变换"第 1 列 $\leftarrow$ 第 1 列 $-\,s\times$ 第 3 列"，$N$ 和 $D$ 必须做同样的变换，$G=N'D'^{-1}=NU(DU)^{-1}=ND^{-1}$ 才不变。</p>
<p>$D$：$(3,1)$ 元 $s^2(s+5)-s\cdot s(s+5)=0$，其他元素不变。$N$：$N'_{11}=s(s+6)-s(s+5)=s$，$N'_{21}=s^2+s+5-s\cdot s=s+5$。</p>`,
      trap: String.raw`<p>只变 $D$ 不变 $N$ 是最常见的失分。另外是右乘（列变换），不是左乘（行变换会改变 $G$）。</p>`,
      pre: ["q4-unimodular"],
      kps: ["q4-colop"],
      anim: {
        type: "derive",
        title: String.raw`一次列变换消掉"虚高"的次数`,
        params: {
          frames: [
            { tex: String.raw`$$D=\bm{(s+2)(s+5) & 0 & 0\\ 0 & (s+1)(s+2) & 0\\ \cA{s^2(s+5)} & 0 & \cB{s(s+5)}}$$`, note: String.raw`第 1 列的 3 次项只在 $(3,1)$ 元，而它恰好是同一行 $(3,3)$ 元的 $s$ 倍。` },
            { tex: String.raw`$$c_1\leftarrow c_1-s\,c_3:\qquad \cA{s^2(s+5)}-s\cdot\cB{s(s+5)}=0$$`, note: String.raw`列变换：第 1 列减去 $s$ 乘第 3 列，对应右乘 $U$。` },
            { tex: String.raw`$$D'=DU=\bm{(s+2)(s+5) & 0 & 0\\ 0 & (s+1)(s+2) & 0\\ \cA{0} & 0 & s(s+5)}$$`, note: String.raw`$D'$ 变成对角阵，三列次数都是 2。` },
            { tex: String.raw`$$\cA{s(s+6)}-s\,(s+5)=\cA{s},\qquad \cA{s^2+s+5}-s\cdot s=\cA{s+5}$$
$$N'=\bm{\cA{s} & 1 & s+5\\ \cA{s+5} & 2 & s}$$`, note: String.raw`$N$ 做同样的列变换，第 2、3 列不变。` },
            { tex: String.raw`$$D'_{hc}=I,\qquad \deg\det D'=6=2+2+2$$`, note: String.raw`$D'_{hc}$ 可逆：列既约。幺模变换不改变互质性，所以 $N'D'^{-1}$ 是列既约的 CRPFD。` }
          ]
        }
      }
    },
    {
      id: "s7", part: "(c)", method: "c4", result: true,
      title: "Column reduced coprime fraction",
      short: "$D'_{hc}=I$：列既约",
      math: String.raw`$$D'_{hc}=I_3,\qquad \deg\det D'=6=2+2+2$$
$$G=N'D'^{-1}\ \text{is a column reduced CRPFD}$$`,
      why: String.raw`<p>三条一起写：<mark>$D'_{hc}$ 可逆，所以列既约；$U$ 幺模，所以仍然互质；$N'D'^{-1}=ND^{-1}=G$</mark>。苏老师 Week 11（1:15:12）：一旦 $\deg\det D=\sum c_j[D]$，就可以直接说列既约。</p>`,
      deep: String.raw`<p>为什么幺模变换保持互质：$\bm{D'\\N'}=\bm{D\\N}U$，$U(s_0)$ 对每个 $s_0$ 都可逆，秩不变。</p>
<p>逐元验证：$\frac{s}{(s+2)(s+5)}$、$\frac{s+5}{(s+2)(s+5)}=\frac1{s+2}$、$\frac{s+5}{s(s+5)}=\frac1s$、$\frac{s}{s(s+5)}=\frac1{s+5}$，与 $G$ 一致。</p>`,
      check: String.raw`<p>$c_j[N']=(1,0,1)\lt c_j[D']=(2,2,2)$，且 $D'$ 列既约，所以由定理 7.11 $N'D'^{-1}$ 严格真。✓</p>`,
      kps: ["q4-coldeg", "q4-unimodular", "q4-strict-proper"]
    }
  ]
});
