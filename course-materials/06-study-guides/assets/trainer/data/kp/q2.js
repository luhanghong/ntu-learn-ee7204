/* EE7204 Exam Trainer: knowledge points, slot Q2, controllability, observability, decompositions (Part I, Prof. Xie Lihua, School of EEE) (data file; Chinese text by the user's request).
   { id, title (zh), en, must (must remember), body (HTML with $...$), guide (chapter page link) }.
   Problems refer to them in step.kps (used in this step) and step.pre (prerequisites, the third
   "not understood" layer). Ids added after core.js and q1.js start with their slot id (q2-, q3a-, ...). */
TRAINER.kp([
  {
    id: "q2-ctrb", title: "能控性矩阵与秩判据", en: "controllability matrix, rank test", must: true,
    body: String.raw`$$\mathcal C=\bm{B & AB & \cdots & A^{n-1}B},\qquad (A,B)\ \text{controllable}\iff\rank\mathcal C=n$$ 单输入时 $\mathcal C$ 是方阵，算 $\det\mathcal C\ne0$。逐列递推 $A^kB=A(A^{k-1}B)$，不要单独算 $A^2$。$\mathcal C$ 出现全零行，立刻不满秩。`,
    guide: "../chapters/chapter-05-controllability-and-observability.html#rank"
  },
  {
    id: "q2-obsv", title: "能观性矩阵与秩判据", en: "observability matrix, rank test", must: true,
    body: String.raw`$$\mathcal O=\bm{C\\ CA\\ \vdots\\ CA^{n-1}},\qquad (A,C)\ \text{observable}\iff\rank\mathcal O=n$$ 逐行递推 $CA^k=(CA^{k-1})A$：行向量右乘 $A$，就是 $A$ 各行的线性组合。$\mathcal O$ 出现全零列，对应的状态看不见。`,
    guide: "../chapters/chapter-05-controllability-and-observability.html#rank"
  },
  {
    id: "q2-pbh", title: "PBH 判据：找出是哪个模态", en: "PBH test", must: false,
    body: String.raw`$$\lambda_i\ \text{controllable}\iff\rank\bm{A-\lambda_iI & B}=n,\qquad \lambda_i\ \text{observable}\iff\rank\bm{A-\lambda_iI\\ C}=n$$ 只在 $A$ 的特征值处检验。特征向量形式：左特征向量 $w^TA=\lambda w^T$ 且 $w^TB=0$，该模态不能控；右特征向量 $Av=\lambda v$ 且 $Cv=0$，该模态不能观。`,
    guide: "../chapters/chapter-05-controllability-and-observability.html#pbh"
  },
  {
    id: "q2-ccf", title: "能控标准形（友矩阵形式）", en: "controllable canonical form", must: true,
    body: String.raw`$$G(s)=\frac{b_2s^2+b_1s+b_0}{s^3+a_2s^2+a_1s+a_0}:\quad A=\bm{0 & 1 & 0\\ 0 & 0 & 1\\ -a_0 & -a_1 & -a_2},\ B=\bm{0\\ 0\\ 1},\ C=\bm{b_0 & b_1 & b_2}$$ 最后一行和 $C$ 都按升幂填写，只有 $A$ 里变号。分子分母同次时先提出 $D=b_3$，新分子系数为 $b_i-b_3a_i$。`,
    guide: "../chapters/chapter-01-introduction-to-dynamical-systems.html#ccf"
  },
  {
    id: "q2-cancel", title: "公因式、零极点对消与最小实现", en: "pole-zero cancellation", must: true,
    body: String.raw`单输入单输出：$G(s)=\dfrac{C\adj(sI-A)B}{\det(sI-A)}$ 的分子分母没有公因式 $\iff$ $(A,B)$ 能控且 $(A,C)$ 能观（最小实现）。有公因式 $(s-\lambda)$ 时，模态 $\lambda$ 不能控或不能观。能控标准形一定能控，所以被约掉的模态一定不能观；能观标准形则相反。`,
    guide: "../chapters/chapter-05-controllability-and-observability.html#kalman"
  },
  {
    id: "q2-invariant", title: "能控子空间：含 $B$ 的 $A$ 不变子空间", en: "controllable subspace",
    body: String.raw`$\operatorname{range}\mathcal C=\operatorname{span}\{B,AB,\dots\}$ 包含 $B$，并且被 $A$ 映回自身（Cayley-Hamilton）。从原点出发，任何输入都只能让状态在这个子空间里运动；与它正交的左特征向量 $w$ 满足 $w^TB=0$，$\frac{d}{dt}(w^Tx)=\lambda\,w^Tx$，输入完全管不到。`,
    guide: "../chapters/chapter-05-controllability-and-observability.html#kalman"
  },
  {
    id: "q2-ctrb-decomp", title: "能控性分解（构造 $Q=T^{-1}$）", en: "controllable decomposition", must: true,
    body: String.raw`$\rank\mathcal C=k\lt n$：$Q=\bm{q_1 & \cdots & q_k & q_{k+1} & \cdots & q_n}$，前 $k$ 列取 $\mathcal C$ 的无关列，其余列任意补全使 $Q$ 可逆，$x=Q\bar x$：
$$\bar A=Q^{-1}AQ=\bm{\bar A_{11} & \bar A_{12}\\ 0 & \bar A_{22}},\qquad \bar B=Q^{-1}B=\bm{\bar B_1\\ 0}$$ 不能控模态 $=\lambda(\bar A_{22})$。补全向量不唯一，但零块位置和 $\lambda(\bar A_{22})$ 不变。`,
    guide: "../chapters/chapter-05-controllability-and-observability.html#kalman"
  },
  {
    id: "q2-coords", title: "不求逆写出 $\\bar A$：按列取坐标", en: "columns of Q^{-1}AQ",
    body: String.raw`$AQ=Q\bar A$，所以 $\bar A$ 的第 $j$ 列就是 $Aq_j$ 在基 $q_1,\dots,q_n$ 下的坐标；$\bar B$ 的列是 $B$ 的各列的坐标。$Q$ 很稀疏时，解 $x=Q\bar x$ 比用伴随矩阵求逆快得多。`,
    guide: "../chapters/chapter-05-controllability-and-observability.html#kalman"
  },
  {
    id: "q2-obsv-decomp", title: "能观性分解（构造 $T$ 的行）", en: "observable decomposition", must: true,
    body: String.raw`$\rank\mathcal O=k\lt n$：$T$ 的前 $k$ 行取 $\mathcal O$ 的无关行，其余行任意补全使 $T$ 可逆，$\bar x=Tx$：
$$\bar A=TAT^{-1}=\bm{\bar A_{11} & 0\\ \bar A_{21} & \bar A_{22}},\qquad \bar C=CT^{-1}=\bm{\bar C_1 & 0}$$ 不能观模态 $=\lambda(\bar A_{22})$。若取 $\bar x_1=Cx$、$\bar x_2=CAx$，前几行可以直接由 $\dot{\bar x}_1=\bar x_2$ 写出。`,
    guide: "../chapters/chapter-05-controllability-and-observability.html#kalman"
  },
  {
    id: "q2-kalman", title: "Kalman 规范分解", en: "Kalman canonical decomposition", must: true,
    body: String.raw`状态分成四块：$co$（能控能观）、$c\bar o$、$\bar co$、$\bar c\bar o$。$$G(s)=C(sI-A)^{-1}B+D=\bar C_{co}(sI-\bar A_{co})^{-1}\bar B_{co}+D$$ 传递函数只含 $co$ 块；内部稳定性要看全部四块。系统能控时只剩 $co$ 与 $c\bar o$，就是能观性分解；能观时就是能控性分解。`,
    guide: "../chapters/chapter-05-controllability-and-observability.html#kalman"
  },
  {
    id: "q2-stab-detect", title: "可镇定与可检测", en: "stabilizable, detectable", must: true,
    body: String.raw`可镇定 $\iff$ 所有不能控模态都稳定（$\bar A_{22}$ Hurwitz）$\iff\rank\bm{A-\lambda I & B}=n$ 对所有 $\operatorname{Re}\lambda\ge0$。可检测：不能观模态都稳定。$\operatorname{Re}\lambda=0$ 算不稳定。答题要写出隐藏块的特征值，不能只答"是"。`,
    guide: "../chapters/chapter-05-controllability-and-observability.html#stab"
  },
  {
    id: "q2-param", title: "含参数：令行列式为零", en: "parameter-dependent controllability",
    body: String.raw`单输入（单输出）时 $\mathcal C(\alpha)$（$\mathcal O(\alpha)$）是方阵：$\det\mathcal C(\alpha)$ 因式分解，它的根就是失去能控性的参数值，结论写成"当且仅当 $\alpha\ne\dots$ 时能控"。再把每个坏值代回，求秩（决定分解的块大小）。`,
    guide: "../chapters/chapter-05-controllability-and-observability.html#param"
  },
  {
    id: "q2-pole-place", title: "状态反馈配置极点", en: "pole placement by state feedback",
    body: String.raw`$u=-Kx+r$，闭环矩阵 $A-BK$。$\lambda(A-BK)$ 可任意配置 $\iff(A,B)$ 能控。不能控模态是闭环的固定极点：$w^T(A-BK)=w^TA=\lambda w^T$（$w^TB=0$）。直接法：写出 $\det(sI-A+BK)$，与期望多项式逐项比较系数。`,
    guide: "../chapters/chapter-06-time-domain-synthesis.html#stab"
  }
]);
