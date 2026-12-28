/* EE7204 Exam Trainer: knowledge points, shared basics used by several slots (data file; Chinese text by the user's request).
   { id, title (zh), en, must (must remember), body (HTML with $...$), guide (chapter page link) }.
   Problems refer to them in step.kps (used in this step) and step.pre (prerequisites, the third
   "not understood" layer). Ids added after core.js and q1.js start with their slot id (q2-, q3a-, ...). */
TRAINER.kp([
  {
    id: "det-expand", title: "行列式按稀疏行展开", en: "cofactor expansion",
    body: String.raw`选零最多的一行（列）展开：$\det M=\sum_j (-1)^{i+j}m_{ij}M_{ij}$，$M_{ij}$ 是删去第 $i$ 行第 $j$ 列的子式。三角块矩阵：$\det\bm{X&Y\\0&Z}=\det X\cdot\det Z$。`,
    guide: "../chapters/chapter-02-basics-of-linear-algebra.html#det"
  },
  {
    id: "charpoly", title: "特征多项式与特征值", en: "characteristic polynomial", must: true,
    body: String.raw`$$\Delta(s)=\det(sI-A),\qquad \lambda_i:\ \Delta(\lambda_i)=0$$ $sI-A$ 的对角元是 $s-a_{ii}$，非对角元是 $-a_{ij}$（要变号）。`,
    guide: "../chapters/chapter-02-basics-of-linear-algebra.html#eig"
  },
  {
    id: "rank", title: "矩阵的秩", en: "rank",
    body: String.raw`线性无关的行（列）的最大个数。行变换不改变秩；$\dim\ker M=n-\rank M$。`,
    guide: "../chapters/chapter-02-basics-of-linear-algebra.html#rank"
  },
  {
    id: "response", title: "完整响应公式", en: "zero-input plus zero-state response", must: true,
    body: String.raw`$$y(t)=Ce^{At}x(0)+\int_0^t Ce^{A(t-\tau)}Bu(\tau)\,d\tau+Du(t)$$ $$Y(s)=C(sI-A)^{-1}x(0)+G(s)U(s)$$`,
    guide: "../chapters/chapter-03-solution-of-state-space-equations.html#sol"
  },
  {
    id: "tf", title: "传递函数", en: "transfer function", must: true,
    body: String.raw`$$G(s)=C(sI-A)^{-1}B+D$$ 只要某一个元素时，用 $\big[(sI-A)^{-1}\big]_{ij}=\dfrac{C_{ji}}{\det(sI-A)}$（$C_{ji}$ 是 $(j,i)$ 位置的代数余子式，注意转置）。`,
    guide: "../chapters/chapter-01-introduction-to-dynamical-systems.html#ss2tf"
  },
  {
    id: "partial-fraction", title: "部分分式（含重极点）", en: "partial fractions", must: true,
    body: String.raw`$$\frac{1}{s(s+a)^2}=\frac{k_1}{s}+\frac{k_2}{s+a}+\frac{k_3}{(s+a)^2}$$ 覆盖法求 $k_1$、$k_3$，再比较最高次系数求 $k_2$。拉氏表随卷提供：$\frac{1}{(s+a)^2}\to te^{-at}$。`,
    guide: "../chapters/chapter-03-solution-of-state-space-equations.html#m-lap"
  },
  {
    id: "hidden-mode", title: "被约掉的模态", en: "cancelled (hidden) mode",
    body: String.raw`$\det(sI-A)$ 的某个根若在 $G(s)$ 中被零点约掉，它对应的模态不能控或不可观：零状态输出里看不到它，但它仍然存在于状态中（内部可能不稳定）。考卷上要写出原因。`,
    guide: "../chapters/chapter-04-stability.html#versus"
  }
]);
