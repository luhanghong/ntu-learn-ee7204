/* EE7204 Exam Trainer: knowledge points, slot Q3(a), stability (Part I, Prof. Xie Lihua, School of EEE) (data file; Chinese text by the user's request).
   { id, title (zh), en, must (must remember), body (HTML with $...$), guide (chapter page link) }.
   Problems refer to them in step.kps (used in this step) and step.pre (prerequisites, the third
   "not understood" layer). Ids added after core.js and q1.js start with their slot id (q2-, q3a-, ...). */
TRAINER.kp([
  {
    id: "q3a-equilibrium", title: "平衡点", en: "equilibrium", must: true,
    body: String.raw`$$\dot x=f(x):\qquad x_e\ \text{is an equilibrium}\iff f(x_e)=0$$ 每个方程都令右端为零，再<b>分情况</b>讨论（因式 $x_2(1-x_1x_2)=0$ 拆成两种情况），每种情况都要解到底或说明无实数解。有输入时取常数输入 $\bar u$，解 $f(\bar x,\bar u)=0$。`,
    guide: "../chapters/chapter-04-stability.html#nl"
  },
  {
    id: "q3a-jacobian", title: "线性化：Jacobian 矩阵", en: "linearization (Jacobian)", must: true,
    body: String.raw`$$\delta\dot x=A\,\delta x+B\,\delta u,\qquad A=\frac{\partial f}{\partial x}\Big|_{(\bar x,\bar u)},\quad B=\frac{\partial f}{\partial u}\Big|_{(\bar x,\bar u)}$$ 第 $i$ 行第 $j$ 列是 $\partial f_i/\partial x_j$。<b>先求偏导，再代入平衡点</b>；$\delta x=x-\bar x$ 是偏离平衡点的小量。`,
    guide: "../chapters/chapter-01-introduction-to-dynamical-systems.html#lin"
  },
  {
    id: "q3a-thm514", title: "由线性化判稳定（Theorem 5.14）", en: "Lyapunov indirect method", must: true,
    body: String.raw`设 $A$ 是平衡点处的 Jacobian：<br>所有 $\operatorname{Re}\lambda<0$（Hurwitz）$\Rightarrow$ 平衡点<b>（局部）指数稳定</b>；<br>有 $\operatorname{Re}\lambda>0$ $\Rightarrow$ 不稳定；<br>有 $\operatorname{Re}\lambda=0$、其余为负 $\Rightarrow$ <b>无法判断</b>，由高阶项决定，改用 Lyapunov 函数。结论只在平衡点附近成立，不能写"全局"。`,
    guide: "../chapters/chapter-04-stability.html#nl"
  },
  {
    id: "q3a-trace-det", title: "二阶矩阵的迹与行列式判据", en: "2x2 trace and determinant test",
    body: String.raw`$$\det(\lambda I-A)=\lambda^2-(\operatorname{tr}A)\lambda+\det A$$ 二阶矩阵 Hurwitz $\iff\operatorname{tr}A<0$ 且 $\det A>0$。$\det A<0$ 说明一正一负；$\operatorname{tr}A=0$、$\det A>0$ 是一对纯虚根。`,
    guide: "../chapters/chapter-04-stability.html#internal"
  },
  {
    id: "q3a-posdef", title: "正定与径向无界", en: "positive definite, radially unbounded", must: true,
    body: String.raw`$V$ 正定：$V(0)=0$，$x\ne0$ 时 $V(x)>0$。径向无界：$\|x\|\to\infty$ 时 $V(x)\to\infty$。二次型 $ax_1^2+bx_2^2$（$a,b>0$）两条都满足，因为 $V\ge\min(a,b)\|x\|^2$。要"全局"结论，径向无界必须写出来。`,
    guide: "../chapters/chapter-04-stability.html#nl"
  },
  {
    id: "q3a-vdot", title: "沿轨线求导", en: "derivative along trajectories", must: true,
    body: String.raw`$$\dot V(x)=\frac{\partial V}{\partial x_1}\dot x_1+\frac{\partial V}{\partial x_2}\dot x_2=\nabla V(x)\cdot f(x)$$ 把状态方程代入 $\dot x_i$，展开后<b>先找交叉项是否抵消</b>，再把剩下的项提公因式，写成 $-x_2^2(\cdots)$ 这样一眼能看出符号的形式。`,
    guide: "../chapters/chapter-04-stability.html#nl"
  },
  {
    id: "q3a-semidef", title: "$\\dot V$ 只是半负定：条件 (ii)'", en: "semidefinite derivative, condition (ii)'", must: true,
    body: String.raw`讲义第 18 页：Corollary 5.1 的条件 (ii) 可换成 (ii)'：$\dot V\le0$，且<b>沿任何非零解 $\dot V$ 不恒为零</b>。做法：设某解上 $\dot V\equiv0$，例如推出 $x_2(t)\equiv0$，则 $\dot x_2\equiv0$，代入状态方程推出 $x_1\equiv0$，所以只有零解能停在 $\{\dot V=0\}$ 上。`,
    guide: "../chapters/chapter-04-stability.html#nl"
  },
  {
    id: "q3a-gas", title: "全局渐近稳定（Corollary 5.1）", en: "global asymptotic stability, direct method", must: true,
    body: String.raw`$$V>0,\quad \dot V<0\ (x\ne0)\ \text{or (ii)'},\quad V\to\infty\ (\|x\|\to\infty)\ \Rightarrow\ x=0\ \text{GAS}$$ 三个条件缺一不可。直接法只是充分条件：给定的 $V$ 不满足，不能推出不稳定。`,
    guide: "../chapters/chapter-04-stability.html#nl"
  },
  {
    id: "q3a-doa", title: "吸引域的估计", en: "estimate of the domain of attraction",
    body: String.raw`取正定的 $V$（通常 $V=x^TPx$）和有界的水平集 $\Omega_c=\{V\lt c\}$。若在 $\Omega_c$ 内（原点除外）$\dot V<0$，则 $V$ 沿轨线只减不增，从 $\Omega_c$ 内出发的轨线出不去，并且收敛到原点，所以 $\Omega_c$ 属于吸引域。估计取<b>满足这一条件的最大 $c$</b>（讲义第 40 页）；其他平衡点一定不在估计里面。`,
    guide: "../chapters/chapter-04-stability.html#nl"
  },
  {
    id: "q3a-quadV", title: "二次型 Lyapunov 函数", en: "quadratic Lyapunov function",
    body: String.raw`$$V=x^TPx,\qquad \dot V=x^T(A^TP+PA)x$$ 对线性系统 $\dot x=Ax$ 成立；对非线性系统 $\dot x=Ax+F(x)$ 还多出 $2x^TPF(x)$，它只在原点附近小于 $x^TQx$。`,
    guide: "../chapters/chapter-04-stability.html#lyap"
  },
  {
    id: "q3a-lyap-eq", title: "Lyapunov 方程（Theorem 5.11）", en: "Lyapunov equation",
    body: String.raw`$$A^TP+PA=-Q,\qquad Q=Q^T>0\ (\text{usually } Q=I)$$ $\dot x=Ax$ 渐近稳定 $\iff$ 解 $P$ 唯一且正定。设 $P=\bm{p_{11}&p_{12}\\p_{12}&p_{22}}$（对称，3 个未知数），比较 $(1,1)$、$(1,2)$、$(2,2)$ 三个元素。左边第一项是 $A^T$。`,
    guide: "../chapters/chapter-04-stability.html#lyap"
  },
  {
    id: "q3a-sylvester", title: "正定矩阵：顺序主子式", en: "Sylvester's criterion",
    body: String.raw`对称矩阵 $P>0\iff$ 所有顺序主子式为正：$p_{11}>0$，$\det P>0$（三阶再加 $\det$ 全矩阵）。只看元素正负不够：$\bm{1&2\\2&1}$ 元素全正，但 $\det=-3$。`,
    guide: "../chapters/chapter-02-basics-of-linear-algebra.html#pd"
  },
  {
    id: "q3a-internal", title: "内部稳定看 $\\lambda(A)$", en: "internal (asymptotic) stability", must: true,
    body: String.raw`$\dot x=Ax$ 渐近稳定 $\iff$ $A$ 的所有特征值 $\operatorname{Re}\lambda<0$。只用 $A$，<b>不能</b>用约分后的传递函数判断：对消会丢掉特征值。有一个 $\operatorname{Re}\lambda>0$ 就不稳定。`,
    guide: "../chapters/chapter-04-stability.html#internal"
  },
  {
    id: "q3a-bibo", title: "BIBO 稳定看约分后的极点", en: "BIBO stability", must: true,
    body: String.raw`$$\{\text{poles of }G\}\subseteq\{\lambda(A)\}$$ 真有理 $G(s)$ BIBO 稳定 $\iff$ <b>约去公因式后</b>所有极点在开左半平面。所以渐近稳定 $\Rightarrow$ BIBO 稳定，反之不成立（不稳定特征值被零点对消时）。BIBO 默认零初始状态。`,
    guide: "../chapters/chapter-04-stability.html#versus"
  },
  {
    id: "q3a-companion", title: "友矩阵读传递函数", en: "transfer function of a companion form",
    body: String.raw`$$A=\bm{0&1&0\\0&0&1\\-a_0&-a_1&-a_2},\ B=\bm{0\\0\\b}:\quad (sI-A)^{-1}B=\frac{b}{\det(sI-A)}\bm{1\\s\\s^2}$$ 所以 $G(s)=\dfrac{b\,(c_1+c_2s+c_3s^2)}{s^3+a_2s^2+a_1s+a_0}$：分母读最后一行，分子按升幂读 $C$。`,
    guide: "../chapters/chapter-01-introduction-to-dynamical-systems.html#ss2tf"
  },
  {
    id: "q3a-unobs-mode", title: "不可观模态：$Cv=0$", en: "unobservable mode (PBH)",
    body: String.raw`若 $Av=\lambda v$ 且 $Cv=0$，则从 $x(0)=v$ 出发 $y(t)=e^{\lambda t}Cv\equiv0$：这个模态从输出看不到，在 $G(s)$ 里被约掉。友矩阵形式的 $(A,B)$（$B=be_n$，$b\ne0$）一定能控，所以对消只能来自不可观。`,
    guide: "../chapters/chapter-05-controllability-and-observability.html#pbh"
  },
  {
    id: "q3a-ltv", title: "时变系统的一致指数稳定（不考）", en: "LTV uniform exponential stability",
    body: String.raw`Theorem 5.13：存在 $P(t)$，$\eta I\le P(t)\le\rho I$，$\dot P+A^T(t)P+PA(t)\le-\mu I$（常数 $\eta,\rho,\mu>0$）$\Rightarrow$ 一致指数稳定。谢老师第 3、4 周说线性时变系统不考，了解即可。`,
    guide: "../chapters/chapter-04-stability.html#formal"
  },
  {
    id: "q3a-state-eq", title: "由二阶方程写状态方程", en: "state equation from second-order equations",
    body: String.raw`每个二阶变量取两个状态：位置和速度，$x_1=\theta$，$x_2=\dot\theta$。于是 $\dot x_1=x_2$，$\dot x_2=\ddot\theta$，把 $\ddot\theta$ 的表达式里的 $\theta,\dot\theta,\dots$ 全部换成 $x_i$。`,
    guide: "../chapters/chapter-01-introduction-to-dynamical-systems.html#models"
  },
  {
    id: "q3a-inv2", title: "二阶矩阵求逆", en: "inverse of a 2x2 matrix",
    body: String.raw`$$\bm{a&b\\c&d}^{-1}=\frac{1}{ad-bc}\bm{d&-b\\-c&a}$$ 主对角线互换，副对角线变号，再除以行列式。`,
    guide: "../chapters/chapter-02-basics-of-linear-algebra.html#det"
  }
]);
