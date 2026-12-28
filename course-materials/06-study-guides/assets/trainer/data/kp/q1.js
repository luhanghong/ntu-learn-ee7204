/* EE7204 Exam Trainer: knowledge points, slot Q1, Jordan form and responses (Part I, Prof. Xie Lihua, School of EEE) (data file; Chinese text by the user's request).
   { id, title (zh), en, must (must remember), body (HTML with $...$), guide (chapter page link) }.
   Problems refer to them in step.kps (used in this step) and step.pre (prerequisites, the third
   "not understood" layer). Ids added after core.js and q1.js start with their slot id (q2-, q3a-, ...). */
TRAINER.kp([
  {
    id: "geo-mult", title: "几何重数决定 Jordan 块个数", en: "geometric multiplicity", must: true,
    body: String.raw`$$\#\{\text{Jordan blocks of }\lambda\}=\dim\ker(A-\lambda I)=n-\rank(A-\lambda I)$$ 几何重数 $<$ 代数重数 $\Rightarrow$ 不能对角化，要补广义特征向量。`,
    guide: "../chapters/chapter-02-basics-of-linear-algebra.html#jordan"
  },
  {
    id: "jordan-chain", title: "Jordan 链（广义特征向量）", en: "Jordan chain", must: true,
    body: String.raw`$$(A-\lambda I)v_1=0,\qquad (A-\lambda I)v_2=v_1$$ $Q$ 的列按 $[v_1\ v_2\ \cdots]$ 排（先特征向量），$J$ 的块里 1 在对角线正上方。`,
    guide: "../chapters/chapter-02-basics-of-linear-algebra.html#jordan"
  },
  {
    id: "similarity", title: "相似变换", en: "similarity transformation",
    body: String.raw`$$A=QJQ^{-1}\iff AQ=QJ$$ 自检用 $AQ=QJ$ 逐列核对，不必求 $Q^{-1}$：$Av_1=\lambda v_1$，$Av_2=\lambda v_2+v_1$。`,
    guide: "../chapters/chapter-02-basics-of-linear-algebra.html#jordan"
  },
  {
    id: "eJt", title: "Jordan 块的矩阵指数", en: "exponential of a Jordan block", must: true,
    body: String.raw`$$e^{\bm{\lambda&1\\0&\lambda}t}=e^{\lambda t}\bm{1&t\\0&1},\qquad e^{\bm{\lambda&1&0\\0&\lambda&1\\0&0&\lambda}t}=e^{\lambda t}\bm{1&t&\frac{t^2}{2}\\0&1&t\\0&0&1}$$`,
    guide: "../chapters/chapter-02-basics-of-linear-algebra.html#fa"
  },
  {
    id: "eAt", title: "由 Jordan 形求 $e^{At}$", en: "e^{At} from the Jordan form", must: true,
    body: String.raw`$$e^{At}=Qe^{Jt}Q^{-1}$$ 自检：$t=0$ 时为 $I$；$\frac{d}{dt}e^{At}\big|_{t=0}=A$。另两种方法：$\mathcal L^{-1}\{(sI-A)^{-1}\}$，或多项式法 $e^{At}=\alpha_0(t)I+\alpha_1(t)A+\alpha_2(t)A^2$。`,
    guide: "../chapters/chapter-03-solution-of-state-space-equations.html#m-jor"
  },
  {
    id: "q1-inv3", title: "手算 $3\\times3$ 逆矩阵", en: "3x3 inverse by hand", must: true,
    body: String.raw`$$Q^{-1}=\frac{1}{\det Q}\adj Q,\qquad (\adj Q)_{ij}=C_{ji}\ \ (\text{transposed cofactors})$$ $Q$ 很稀疏时，逐列解 $Qx=e_i$ 更快。Prof. Xie（Week 1）：考试要手算最多 $3\times3$ 的逆，而且通常有很多 0。自检：$QQ^{-1}$ 抽查一两个元素。`,
    guide: "../chapters/chapter-02-basics-of-linear-algebra.html#det"
  },
  {
    id: "q1-laplace-eat", title: "拉氏变换法求 $e^{At}$", en: "e^{At} by the Laplace transform", must: true,
    body: String.raw`$$e^{At}=\mathcal L^{-1}\big\{(sI-A)^{-1}\big\}$$ 逐个元素做部分分式再查表。重极点先把分子凑成 $(s+a)$ 的多项式：$\frac{s+2}{(s+1)^2}=\frac{1}{s+1}+\frac{1}{(s+1)^2}$。Prof. Xie（Week 7）：题目没指定变换时，这条路有时更简单；指定了变换就必须用特征向量。`,
    guide: "../chapters/chapter-03-solution-of-state-space-equations.html#m-lap"
  },
  {
    id: "q1-poly-eat", title: "多项式法（Cayley-Hamilton）求 $e^{At}$", en: "e^{At} by the polynomial method",
    body: String.raw`$$e^{At}=h(A)=\beta_0(t)I+\beta_1(t)A+\cdots+\beta_{n-1}(t)A^{n-1}$$ 在每个特征值上令 $e^{\lambda t}=h(\lambda)$；$m$ 重特征值再加 $\frac{d^l}{d\lambda^l}e^{\lambda t}=h^{(l)}(\lambda)$，$l=0,1,\dots,m-1$。注意是对 $\lambda$ 求导：$\frac{d}{d\lambda}e^{\lambda t}=te^{\lambda t}$。`,
    guide: "../chapters/chapter-03-solution-of-state-space-equations.html#m-poly"
  },
  {
    id: "q1-minpoly", title: "最小多项式：重根不一定产生 $te^{\\lambda t}$", en: "minimal polynomial",
    body: String.raw`$\psi(\lambda)=\prod_i(\lambda-\lambda_i)^{\bar n_i}$，$\bar n_i$ 是 $\lambda_i$ 最大 Jordan 块的阶数。$e^{At}$ 中出现 $t^ke^{\lambda_it}$ 当且仅当 $k\le\bar n_i-1$。若 $\rank(A-\lambda_iI)=n-n_i$（可对角化），就没有 $te^{\lambda_it}$ 项，多项式法也可以只用 $\psi$ 的次数。`,
    guide: "../chapters/chapter-02-basics-of-linear-algebra.html#fa"
  },
  {
    id: "q1-topdown", title: "自上而下找 Jordan 链", en: "chain from the top",
    body: String.raw`先找 $v$ 使 $(A-\lambda I)^2v=0$ 但 $(A-\lambda I)v\ne0$，令 $v_2=v$、$v_1=(A-\lambda I)v_2$，$v_1$ 自动是特征向量。与"先求 $v_1$ 再解 $(A-\lambda I)v_2=v_1$"等价，结果只差 $v_1$ 的倍数。`,
    guide: "../chapters/chapter-02-basics-of-linear-algebra.html#jordan"
  },
  {
    id: "q1-modes-stab", title: "由模态判断 Lyapunov 稳定与渐近稳定", en: "stability from the modes", must: true,
    body: String.raw`$\dot x=Ax$：渐近稳定 $\iff$ 所有 $\operatorname{Re}\lambda_i<0$（$e^{At}\to0$）。Lyapunov 意义下稳定 $\iff$ 所有 $\operatorname{Re}\lambda_i\le0$，且 $\operatorname{Re}\lambda_i=0$ 的特征值只有 $1\times1$ Jordan 块（$e^{At}$ 有界）。例如特征值 0 的 $1\times1$ 块给常数模态 $1$：稳定但不渐近稳定；$2\times2$ 块给 $t$：不稳定。`,
    guide: "../chapters/chapter-04-stability.html#internal"
  },
  {
    id: "q1-lyap-eq", title: "Lyapunov 方程 $A^TP+PA=-M$", en: "Lyapunov equation",
    body: String.raw`取 $M>0$（常取 $I$）：$A$ 的特征值全在左半开平面 $\iff$ 方程有唯一解且 $P>0$，此时 $V=x^TPx$，$\dot V=-x^TMx<0$。若 $A$ 有特征值 0（$Av=0$），左乘 $v^T$、右乘 $v$ 得 $v^T(A^TP+PA)v=0\ne-v^TMv$，方程无解：它只能证明渐近稳定。`,
    guide: "../chapters/chapter-04-stability.html#lyap"
  },
  {
    id: "q1-resonance", title: "输入模态碰上系统极点", en: "input at a system pole",
    body: String.raw`$U(s)=\frac{1}{s+a}$ 而 $G(s)$ 也有极点 $-a$ 时，$Y(s)$ 出现 $\frac{1}{(s+a)^2}$，时域多出 $te^{-at}$。部分分式时必须同时放 $\frac{1}{s+a}$ 和 $\frac{1}{(s+a)^2}$ 两项。`,
    guide: "../chapters/chapter-03-solution-of-state-space-equations.html#sol"
  }
]);
