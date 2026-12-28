/* EE7204 Exam Trainer: knowledge points, slot Q3(b), polynomial matrices (Part II, Prof. Su Rong, School of EEE) (data file; Chinese text by the user's request).
   { id, title (zh), en, must (must remember), body (HTML with $...$), guide (chapter page link) }.
   Problems refer to them in step.kps (used in this step) and step.pre (prerequisites, the third
   "not understood" layer). Ids added after core.js and q1.js start with their slot id (q2-, q3a-, ...). */
TRAINER.kp([
  {
    id: "q3b-factor", title: "先把每个元素因式分解", en: "factor every entry first", must: true,
    body: String.raw`多项式矩阵题的第一步：把每个元素尽量分解（分到一次因式，或实数范围内不能再分的二次因式），例如 $s^2+5s+6=(s+2)(s+3)$、$s^2-4=(s+2)(s-2)$、$s^3+8=(s+2)(s^2-2s+4)$。公因式会直接告诉你：哪一行可以先提出因子、哪个 $s_0$ 可能使秩下降、最大公右因子里可能有什么。`,
    guide: "../chapters/chapter-07-polynomial-fraction-description.html#basics"
  },
  {
    id: "q3b-elementary", title: "三种初等行变换与初等矩阵", en: "elementary row operations", must: true,
    body: String.raw`<p>左乘初等矩阵 = 做一次行变换：</p>
$$\begin{aligned}&E_{ij}:\ r_i\leftrightarrow r_j, && \det=-1,\ E_{ij}^{-1}=E_{ij}\\ &E_i(c):\ c\,r_i,\ c\ne0\ \text{常数}, && \det=c,\ E_i(c)^{-1}=E_i(\tfrac1c)\\ &E_{ij}(a(s)):\ r_i+a(s)\,r_j, && \det=1,\ E_{ij}(a)^{-1}=E_{ij}(-a)\end{aligned}$$
<p>只能用<b>非零常数</b>乘一行；用 $s+1$ 之类的多项式去乘或除一行都不是初等变换。</p>`,
    guide: "../chapters/chapter-07-polynomial-fraction-description.html#gcrd"
  },
  {
    id: "q3b-unimodular", title: "幺模矩阵", en: "unimodular matrix", must: true,
    body: String.raw`方阵 $U(s)$ 幺模 $\iff$ $\det U(s)$ 是<b>非零常数</b> $\iff$ $U^{-1}(s)$ 也是多项式矩阵 $\iff$ $U$ 是若干初等矩阵的乘积。所以"一串初等行变换"和"左乘一个幺模矩阵"是同一件事，$U=E_k\cdots E_2E_1$（后做的变换写在左边）。`,
    guide: "../chapters/chapter-07-polynomial-fraction-description.html#basics"
  },
  {
    id: "q3b-rank", title: "多项式矩阵的秩与降秩点", en: "normal rank and rank-reducing points", must: true,
    body: String.raw`<p>$\rank P(s)$（normal rank）= 不恒为零的子式的最高阶数。对具体的 $s_0$，$\rank P(s_0)$ 只会小于等于它。</p>
<p>$p\times r$ 矩阵（$p\ge r$）列满秩时：$\rank P(s_0)\lt r$ $\iff$ <b>所有</b> $r\times r$ 子式在 $s_0$ 同时为零，所以降秩点就是这些子式的<b>公共根</b>（复根也要算）。</p>`,
    guide: "../chapters/chapter-07-polynomial-fraction-description.html#basics"
  },
  {
    id: "q3b-poly-div", title: "多项式除法降次", en: "polynomial division",
    body: String.raw`Theorem 7.2 的核心一步：用主元 $b(s)$ 去除同列元素 $a(s)$，$a=q\,b+r$，$\deg r\lt\deg b$；做 $r_i-q(s)\,r_{\text{pivot}}$ 后该元素变成余数 $r(s)$。余数为非零常数时，它就是最理想的主元。`,
    guide: "../chapters/chapter-07-polynomial-fraction-description.html#gcrd"
  },
  {
    id: "q3b-hermite", title: "行 Hermite 形", en: "row Hermite form", must: true,
    body: String.raw`上三角，<b>对角元首一</b>（monic），对角线上方每个元素的次数<b>低于</b>同列的对角元，下面全是零行。它唯一，所以苏老师要求求 $R(s)$ 或 $U(s)$ 时化到行 Hermite 形（Week 8, 1:14）："Easy for me to mark"。`,
    guide: "../chapters/chapter-07-polynomial-fraction-description.html#gcrd"
  },
  {
    id: "q3b-gcrd", title: "用行变换求最大公右因子", en: "GCRD by row reduction", must: true,
    body: String.raw`$$U(s)\bm{D(s)\\ N(s)}=\bm{R(s)\\ 0}\quad\Longrightarrow\quad R(s)\ \text{是}\ N,D\ \text{的 GCRD}$$ $U$ 幺模，$R$ 取上面 $r$ 行。$\det R$ 的次数就是分式 $ND^{-1}$ 能降低的阶数；$R$ 幺模（如 $I$）$\iff$ 右互质。苏老师（Week 8, 1:20）：这类题"frequently appear in the final exam"。`,
    guide: "../chapters/chapter-07-polynomial-fraction-description.html#gcrd"
  },
  {
    id: "q3b-coprime", title: "右互质的三个等价条件（Theorem 7.3）", en: "right coprimeness, Theorem 7.3", must: true,
    body: String.raw`$N$ 为 $p\times r$，$D$ 为 $r\times r$ 非奇异：
$$\begin{aligned}&\text{(i)}\ N,D\ \text{右互质}\ (\text{GCRD 幺模})\\ \iff&\text{(ii)}\ \exists\,X,Y:\ X(s)N(s)+Y(s)D(s)=I_r\ \ (\text{Bezout})\\ \iff&\text{(iii)}\ \rank\bm{D(s_0)\\ N(s_0)}=r\ \ \forall s_0\in\mathbb C\end{aligned}$$
问"是否存在 $X$、$Y$"就是问 (ii)，用 (iii) 或 (i) 回答。`,
    guide: "../chapters/chapter-07-polynomial-fraction-description.html#coprime"
  },
  {
    id: "q3b-root-test", title: "只在 $\\det D$ 的根处查秩", en: "rank test at the roots of det D", must: true,
    body: String.raw`$D(s_0)$ 非奇异时 $\bm{D(s_0)\\ N(s_0)}$ 自然满秩，所以只需检查 $\det D(s)$ 的根。苏老师（Week 8, 1:35 与 1:51）：先查子式或根处的秩，不行再用初等变换。`,
    guide: "../chapters/chapter-07-polynomial-fraction-description.html#coprime"
  },
  {
    id: "q3b-bezout-u", title: "从 $U$ 读出 Bezout 解", en: "Bezout pair from U",
    body: String.raw`$$U=\bm{U_{11} & U_{12}\\ U_{21} & U_{22}},\quad U\bm{D\\ N}=\bm{I\\ 0}\ \Rightarrow\ U_{11}D+U_{12}N=I,\quad U_{21}D+U_{22}N=0$$ 按 Theorem 7.3 的写法 $XN+YD=I$，$Y=U_{11}$、$X=U_{12}$ 就是一组 Bezout 解；解不唯一。2025-2026 Q3(b) 写成 $XP+YQ=I$，$P$ 相当于 $D$，所以那里字母对调：$X=U_{11}$、$Y=U_{12}$。苏老师（Week 11, 0:24）：求出具体 $X$、$Y$ 很费时间，考试一般不要求。`,
    guide: "../chapters/chapter-07-polynomial-fraction-description.html#coprime"
  },
  {
    id: "q3b-colred", title: "列次数与列既约", en: "column degrees, column reduced",
    body: String.raw`$c_j=$ 第 $j$ 列元素的最高次数；$D_{hc}$ 的第 $j$ 列 = 第 $j$ 列中 $s^{c_j}$ 的系数。$D$ 列既约 $\iff\det D_{hc}\ne0\iff\deg\det D=\sum_j c_j$。`,
    guide: "../chapters/chapter-07-polynomial-fraction-description.html#colred"
  }
]);
