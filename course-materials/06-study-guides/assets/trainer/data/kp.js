/* EE7204 Exam Trainer: knowledge points (data file; Chinese text by the user's request).
   { id, title (zh), en, must (must remember), body (HTML with $...$), guide (chapter page link) }.
   Problems refer to them in step.kps (used in this step) and step.pre (prerequisites, third
   "not understood" layer). Part I: Prof. Xie Lihua; Part II: Prof. Su Rong (School of EEE). */
TRAINER.kp([
  /* ---------- Part I, Q1: Jordan form, e^{At}, responses ---------- */
  {
    id: "det-expand", title: "行列式按稀疏行展开", en: "cofactor expansion",
    body: String.raw`选零最多的一行（列）展开：$\det M=\sum_j (-1)^{i+j}m_{ij}M_{ij}$，$M_{ij}$ 是删去第 $i$ 行第 $j$ 列的子式。三角块矩阵：$\det\bm{X&Y\\0&Z}=\det X\cdot\det Z$。`,
    guide: "chapter-02-basics-of-linear-algebra.html#det"
  },
  {
    id: "charpoly", title: "特征多项式与特征值", en: "characteristic polynomial", must: true,
    body: String.raw`$$\Delta(s)=\det(sI-A),\qquad \lambda_i:\ \Delta(\lambda_i)=0$$ $sI-A$ 的对角元是 $s-a_{ii}$，非对角元是 $-a_{ij}$（要变号）。`,
    guide: "chapter-02-basics-of-linear-algebra.html#eig"
  },
  {
    id: "rank", title: "矩阵的秩", en: "rank",
    body: String.raw`线性无关的行（列）的最大个数。行变换不改变秩；$\dim\ker M=n-\rank M$。`,
    guide: "chapter-02-basics-of-linear-algebra.html#rank"
  },
  {
    id: "geo-mult", title: "几何重数决定 Jordan 块个数", en: "geometric multiplicity", must: true,
    body: String.raw`$$\#\{\text{Jordan blocks of }\lambda\}=\dim\ker(A-\lambda I)=n-\rank(A-\lambda I)$$ 几何重数 $<$ 代数重数 $\Rightarrow$ 不能对角化，要补广义特征向量。`,
    guide: "chapter-02-basics-of-linear-algebra.html#jordan"
  },
  {
    id: "jordan-chain", title: "Jordan 链（广义特征向量）", en: "Jordan chain", must: true,
    body: String.raw`$$(A-\lambda I)v_1=0,\qquad (A-\lambda I)v_2=v_1$$ $Q$ 的列按 $[v_1\ v_2\ \cdots]$ 排（先特征向量），$J$ 的块里 1 在对角线正上方。`,
    guide: "chapter-02-basics-of-linear-algebra.html#jordan"
  },
  {
    id: "similarity", title: "相似变换", en: "similarity transformation",
    body: String.raw`$$A=QJQ^{-1}\iff AQ=QJ$$ 自检用 $AQ=QJ$ 逐列核对，不必求 $Q^{-1}$：$Av_1=\lambda v_1$，$Av_2=\lambda v_2+v_1$。`,
    guide: "chapter-02-basics-of-linear-algebra.html#jordan"
  },
  {
    id: "eJt", title: "Jordan 块的矩阵指数", en: "exponential of a Jordan block", must: true,
    body: String.raw`$$e^{\bm{\lambda&1\\0&\lambda}t}=e^{\lambda t}\bm{1&t\\0&1},\qquad e^{\bm{\lambda&1&0\\0&\lambda&1\\0&0&\lambda}t}=e^{\lambda t}\bm{1&t&\frac{t^2}{2}\\0&1&t\\0&0&1}$$`,
    guide: "chapter-02-basics-of-linear-algebra.html#fa"
  },
  {
    id: "eAt", title: "由 Jordan 形求 $e^{At}$", en: "e^{At} from the Jordan form", must: true,
    body: String.raw`$$e^{At}=Qe^{Jt}Q^{-1}$$ 自检：$t=0$ 时为 $I$；$\frac{d}{dt}e^{At}\big|_{t=0}=A$。另两种方法：$\mathcal L^{-1}\{(sI-A)^{-1}\}$，或多项式法 $e^{At}=\alpha_0(t)I+\alpha_1(t)A+\alpha_2(t)A^2$。`,
    guide: "chapter-03-solution-of-state-space-equations.html#m-jor"
  },
  {
    id: "response", title: "完整响应公式", en: "zero-input plus zero-state response", must: true,
    body: String.raw`$$y(t)=Ce^{At}x(0)+\int_0^t Ce^{A(t-\tau)}Bu(\tau)\,d\tau+Du(t)$$ $$Y(s)=C(sI-A)^{-1}x(0)+G(s)U(s)$$`,
    guide: "chapter-03-solution-of-state-space-equations.html#sol"
  },
  {
    id: "tf", title: "传递函数", en: "transfer function", must: true,
    body: String.raw`$$G(s)=C(sI-A)^{-1}B+D$$ 只要某一个元素时，用 $\big[(sI-A)^{-1}\big]_{ij}=\dfrac{C_{ji}}{\det(sI-A)}$（$C_{ji}$ 是 $(j,i)$ 位置的代数余子式，注意转置）。`,
    guide: "chapter-01-introduction-to-dynamical-systems.html#ss2tf"
  },
  {
    id: "partial-fraction", title: "部分分式（含重极点）", en: "partial fractions", must: true,
    body: String.raw`$$\frac{1}{s(s+a)^2}=\frac{k_1}{s}+\frac{k_2}{s+a}+\frac{k_3}{(s+a)^2}$$ 覆盖法求 $k_1$、$k_3$，再比较最高次系数求 $k_2$。拉氏表随卷提供：$\frac{1}{(s+a)^2}\to te^{-at}$。`,
    guide: "chapter-03-solution-of-state-space-equations.html#m-lap"
  },
  {
    id: "hidden-mode", title: "被约掉的模态", en: "cancelled (hidden) mode",
    body: String.raw`$\det(sI-A)$ 的某个根若在 $G(s)$ 中被零点约掉，它对应的模态不能控或不可观：零状态输出里看不到它，但它仍然存在于状态中（内部可能不稳定）。考卷上要写出原因。`,
    guide: "chapter-04-stability.html#versus"
  }
]);
