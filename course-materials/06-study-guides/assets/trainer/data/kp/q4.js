/* EE7204 Exam Trainer: knowledge points, slot Q4, fractions, poles and zeros (Part II, Prof. Su Rong, School of EEE) (data file; Chinese text by the user's request).
   { id, title (zh), en, must (must remember), body (HTML with $...$), guide (chapter page link) }.
   Problems refer to them in step.kps (used in this step) and step.pre (prerequisites, the third
   "not understood" layer). Ids added after core.js and q1.js start with their slot id (q2-, q3a-, ...). */
TRAINER.kp([
  {
    id: "q4-rpfd", title: "右多项式分式（按列取分母）", en: "right polynomial fraction description", must: true,
    body: String.raw`$$G(s)=N(s)D^{-1}(s),\qquad D=\diag(d_1,\dots,d_m),\quad N=GD$$ $d_j$ 取第 $j$ 列所有元素分母的最小公倍式，$N=GD$ 一定是多项式矩阵。这样写出的分式不一定互质，下一步要检验。`,
    guide: "../chapters/chapter-07-polynomial-fraction-description.html#crpfd"
  },
  {
    id: "q4-given-factor", title: "已知一个因子求另一个", en: "fraction with one factor given",
    body: String.raw`给定 $D(s)$：$N=GD$，逐元相乘后约分。给定 $N(s)$（$G$ 为方阵且可逆）：$D=G^{-1}N$，或逐列解 $G\,d_j=n_j$。做完要代回验证 $GD=N$，并检查 $D$ 确实是多项式矩阵。`,
    guide: "../chapters/chapter-07-polynomial-fraction-description.html#crpfd"
  },
  {
    id: "q4-coprime-test", title: "右互质的秩检验", en: "coprimeness rank test", must: true,
    body: String.raw`$$N,D\ \text{right coprime}\iff \rank\bm{D(s_0)\\ N(s_0)}=m\quad\forall s_0\in\mathbb C$$ 只需在 $\det D(s)$ 的根处检验（别处 $D(s_0)$ 已满秩）。等价做法：所有 $m\times m$ 子式没有公共根（苏老师 Week 9 的 Method B，他建议先用这个）。`,
    guide: "../chapters/chapter-07-polynomial-fraction-description.html#coprime"
  },
  {
    id: "q4-gcrd", title: "初等行变换求 GCRD", en: "greatest common right divisor by row operations", must: true,
    body: String.raw`$$U(s)\bm{D\\ N}=\bm{R\\ 0}\ \Rightarrow\ R=\text{GCRD},\qquad \bar D=DR^{-1},\ \ \bar N=NR^{-1}$$ 不必化到行 Hermite 形，只要下面的块变成 0。$R$ 幺模 $\iff$ 互质。$\det R$ 的根正是秩检验中降秩的点。`,
    guide: "../chapters/chapter-07-polynomial-fraction-description.html#gcrd"
  },
  {
    id: "q4-unimodular", title: "幺模矩阵", en: "unimodular matrix",
    body: String.raw`$\det U(s)$ 是非零常数 $\iff$ $U^{-1}$ 也是多项式矩阵。初等行（列）变换对应左（右）乘幺模矩阵。$N\to NU$、$D\to DU$ 不改变 $G=ND^{-1}$，也不改变互质性。`,
    guide: "../chapters/chapter-07-polynomial-fraction-description.html#basics"
  },
  {
    id: "q4-coldeg", title: "列次数、$D_{hc}$ 与列既约", en: "column degrees and column reduced", must: true,
    body: String.raw`$$D(s)=D_{hc}\diag(s^{k_1},\dots,s^{k_m})+(\text{lower}),\qquad k_j=c_j[D]$$ $$D\ \text{column reduced}\iff\det D_{hc}\ne0\iff\deg\det D=\textstyle\sum_j k_j$$ $D_{hc}$ 的第 $j$ 列取第 $j$ 列中 $s^{k_j}$ 的系数（按整列的次数取，不是各元素自己的首项）。`,
    guide: "../chapters/chapter-07-polynomial-fraction-description.html#colred"
  },
  {
    id: "q4-colop", title: "幺模列变换降列次数", en: "column reduction by unimodular column operations",
    body: String.raw`取 $D_{hc}v=0$ 的非零向量 $v$，在 $v_j\ne0$ 的列中选次数 $k_j$ 最大的第 $j$ 列，把它换成 $\frac{1}{v_j}\sum_i v_i\,s^{k_j-k_i}\times(\text{第 } i \text{ 列})$，该列的 $s^{k_j}$ 项就抵消了（例：$v=[1\ 0\ {-1}]^T$、$k_1-k_3=1$ 给出 $c_1-s\,c_3$）。把所有列变换合成 $U(s)$，同时做 $D'=DU$、$N'=NU$。反复直到 $\det D_{hc}\ne0$。`,
    guide: "../chapters/chapter-07-polynomial-fraction-description.html#colred"
  },
  {
    id: "q4-strict-proper", title: "定理 7.11：列次数与严格真", en: "Theorem 7.11", must: true,
    body: String.raw`$ND^{-1}$ 严格真 $\Rightarrow c_j[N]\lt c_j[D]$（必要条件）。反过来只有 $D$ 列既约时才成立。苏老师（Week 8）："This is actually very, very important"。`,
    guide: "../chapters/chapter-07-polynomial-fraction-description.html#colred"
  },
  {
    id: "q4-pole-poly", title: "极点：所有子式分母的最小公倍式", en: "pole (characteristic) polynomial", must: true,
    body: String.raw`$$\Delta(s)=\lcm\{\text{denominators of all minors of }G\text{, of every order}\}$$ 子式先约分再取分母。极点是 $\Delta$ 的根（含重数）。只看 $1\times1$ 子式（元素）会漏掉重数。等价：互质分式中 $\det D$ 的根。`,
    guide: "../chapters/chapter-08-polynomial-fraction-applications.html#poles"
  },
  {
    id: "q4-mcmillan", title: "McMillan 阶与最小实现维数", en: "McMillan degree", must: true,
    body: String.raw`$$\delta G=\deg\Delta(s)=\deg\det D\ \ (ND^{-1}\text{ coprime})$$ $$\delta G=\dim(\text{minimal realization})$$ 苏老师（Week 9）："the McMillan degree is the minimum realization degree"。非互质分式的 $\deg\det D$ 只是上界。`,
    guide: "../chapters/chapter-07-polynomial-fraction-description.html#mcmillan"
  },
  {
    id: "q4-zeros-minors", title: "传输零点：最高阶子式", en: "transmission zeros from maximal minors", must: true,
    body: String.raw`把每个 $r\times r$ 子式（$r=\min(m,p)$）通分写成 $\dfrac{n_i(s)}{\Delta(s)}$，零点多项式 $z(s)=\gcd_i n_i(s)$。等价：互质分式中 $\rank N(s_0)\lt r$ 的点；方阵 $N$ 时就是 $\det N(s_0)=0$。某一个子式为零不够，必须全部同时为零。`,
    guide: "../chapters/chapter-08-polynomial-fraction-applications.html#zeros"
  },
  {
    id: "q4-normal-rank", title: "正常秩", en: "normal rank",
    body: String.raw`对几乎所有 $s$ 成立的 $\rank G(s)$。定义 8.3 假设正常秩 $=\min(m,p)$；若 $G$ 秩亏（例如各行成比例），一般改用"$\rank N(s_0)$ 低于正常秩"的读法。`,
    guide: "../chapters/chapter-08-polynomial-fraction-applications.html#zeros"
  },
  {
    id: "q4-pz-coincide", title: "多变量系统的极点与零点可以重合", en: "coincident poles and zeros",
    body: String.raw`极点看 $D$，零点看 $N$；在多变量系统中同一点可以既是极点又是零点而不对消（例 8.2）。这时 $\det G$ 会把零点"约掉"，所以要用互质分式的 $N$，不能用 $G(s_0)$。`,
    guide: "../chapters/chapter-08-polynomial-fraction-applications.html#zeros"
  },
  {
    id: "q4-realize", title: "积分器系数矩阵的最小实现", en: "realization by integrator coefficient matrices",
    body: String.raw`$D$ 互质且列既约，$D=D_{hc}\Delta(s)+D_l\Psi(s)$，$N=N_l\Psi(s)$：$$A=A_o-B_oD_{hc}^{-1}D_l,\quad B=B_oD_{hc}^{-1},\quad C=N_l$$ 维数 $\sum_jk_j=\deg\det D$。苏老师（Week 11, 0:28:31）：构造过程不会考，但要知道步骤；期末只问维数。`,
    guide: "../chapters/chapter-08-polynomial-fraction-applications.html#real"
  }
]);
