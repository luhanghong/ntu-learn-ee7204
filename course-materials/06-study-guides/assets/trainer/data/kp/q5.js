/* EE7204 Exam Trainer: knowledge points, slot Q5, compensators, internal model, servo (Part II, Prof. Su Rong, School of EEE) (data file; Chinese text by the user's request).
   { id, title (zh), en, must (must remember), body (HTML with $...$), guide (chapter page link) }.
   Problems refer to them in step.kps (used in this step) and step.pre (prerequisites, the third
   "not understood" layer). Ids added after core.js and q1.js start with their slot id (q2-, q3a-, ...). */
TRAINER.kp([
  {
    id: "q5-internal-model", title: "内模原理：$\\phi(s)$ 怎么取", en: "internal model principle", must: true,
    body: String.raw`$\phi(s)$ 取参考 $\hat r$ 和扰动 $\hat w$ 的<b>不稳定极点</b>（含虚轴）的最小公分母，放进回路：$$\text{step}\to s,\qquad \text{ramp}\to s^2,\qquad \sin(\omega_0t+d)\to s^2+\omega_0^2,\qquad b+c\sin(\omega_0t+d)\to s(s^2+\omega_0^2)$$ 条件（定理 10.3）：$\phi$ 的根都不是对象零点，于是 $D\phi$ 与 $N$ 仍互质。苏老师（Week 13）：参考信号不一定是阶跃。`,
    guide: "../chapters/chapter-10-pole-placement-and-robust-tracking.html#imp"
  },
  {
    id: "q5-dioph", title: "丢番图方程与次数", en: "Diophantine equation, degrees", must: true,
    body: String.raw`单位反馈 $C=\frac{B}{A}$，$G=\frac{N}{D}$，$\deg D=n$：$$A(s)D(s)+B(s)N(s)=F(s)$$ $D$、$N$ 互质时对任意 $F$ 可解（定理 10.1）。取 $\deg A=\deg B=m$，$\deg F=n+m$；$m=n-1$ 时解唯一，$m\ge n$ 时有自由参数。加内模时把 $\tilde D=D\phi$ 当作新分母。`,
    guide: "../chapters/chapter-10-pole-placement-and-robust-tracking.html#dioph"
  },
  {
    id: "q5-coef-match", title: "比较系数（brute force）", en: "coefficient matching", must: true,
    body: String.raw`把左边展开成 $s$ 的多项式，与期望的 $F(s)$ 或 $\Delta_f(s)$ 逐项比较。<b>从最高次和常数项开始</b>：它们通常各只含一个未知量。苏老师（Week 10）：考试用直接法即可，公式不必背；期望极点可以自己选（题目没给时）。`,
    guide: "../chapters/chapter-10-pole-placement-and-robust-tracking.html#dioph"
  },
  {
    id: "q5-track-tf", title: "误差与扰动的传递函数", en: "error and disturbance transfer functions", must: true,
    body: String.raw`扰动加在对象输入端，$C=\frac{B}{A\phi}$，$F=AD\phi+BN$：$$\hat y_w=\frac{NA\phi}{F}\,\hat w,\qquad \hat e=\hat r-\hat y_r=\frac{AD\phi}{F}\,\hat r$$ 分子里的 $\phi$ 消去 $\hat r$、$\hat w$ 的不稳定极点，$F$ 稳定时 $e(t)\to0$、$y_w(t)\to0$，与对象参数的精确值无关（鲁棒）。`,
    guide: "../chapters/chapter-10-pole-placement-and-robust-tracking.html#imp"
  },
  {
    id: "q5-fvt", title: "终值定理", en: "final value theorem", must: true,
    body: String.raw`$$\lim_{t\to\infty}y(t)=\lim_{s\to0}s\hat y(s)$$ 前提：$s\hat y(s)$ 的极点全在开左半平面。所以先写"闭环稳定"，再用终值定理；阶跃输入时就是直流增益 $T(0)$ 乘幅值。`,
    guide: "../chapters/chapter-09-state-feedback-and-state-estimation.html#track"
  },
  {
    id: "q5-embed", title: "把内模并入 $A(s)$", en: "embedding the internal model",
    body: String.raw`令 $A=\tilde A\,\phi_c$，解 $\tilde A\,(D\phi_c)+BN=F$。对 $\phi_c=s$ 就是"$\deg A=n$ 且 $A_0=0$"（例 10.2）。补偿器阶数比 $B/(A\phi)$ 少一阶，但 $C$ 只是真有理，<b>不再严格真</b>（Week 13 苏老师指出的 catch）。输入端扰动的不稳定极点只能由 $A$ 提供；参考信号的可以由 $D$ 提供。`,
    guide: "../chapters/chapter-10-pole-placement-and-robust-tracking.html#embed"
  },
  {
    id: "q5-proper", title: "真有理与严格真", en: "proper and strictly proper compensators",
    body: String.raw`$C=\frac{B}{A}$ 真有理 $\iff\deg B\le\deg A$；严格真 $\iff\deg B<\deg A$。$C=\frac{B}{A\phi}$ 且 $\deg B=\deg A$ 时一定严格真。严格真的补偿器没有直通项，对高频噪声不敏感。`,
    guide: "../chapters/chapter-10-pole-placement-and-robust-tracking.html#config"
  },
  {
    id: "q5-low-order-stab", title: "二阶、三阶多项式的稳定条件", en: "stability of low-order polynomials",
    body: String.raw`$s^2+a_1s+a_0$ 稳定 $\iff a_1>0,\ a_0>0$；$s^3+a_2s^2+a_1s+a_0$ 稳定 $\iff$ 全部系数为正且 $a_2a_1>a_0$。有负系数或缺项一定不稳定（用来快速发现讲义的印刷错误）。`,
    guide: "../chapters/chapter-04-stability.html#bibo"
  },
  {
    id: "q5-mimo-constN", title: "多变量：常数 $N$ 的右分式", en: "MIMO design with a constant numerator",
    body: String.raw`若 $G$ 每列只有一个分母，$G=ND^{-1}$，$N$ 为可逆常数阵、$D$ 为对角阵。内环 $u=V-K_1y$ 把分母变为 $D+K_1N$；外环积分 $\frac{K_2}{s}$ 给出 $$\big[s(D+K_1N)+K_2N\big]\xi=K_2R+sW$$ 选 $K_1N$、$K_2N$ 为对角阵，逐个对角元配极点，再右乘 $N^{-1}$ 得 $K_1$、$K_2$。设计不唯一（Week 13）。`,
    guide: "../chapters/chapter-10-pole-placement-and-robust-tracking.html#imp"
  },
  {
    id: "q5-state-fb", title: "状态反馈配置极点（直接法）", en: "pole placement by state feedback", must: true,
    body: String.raw`$u=r-kx$：闭环矩阵 $A-bk$，$\Delta_f(s)=\det(sI-A+bk)$，与期望多项式比较系数。可任意配置 $\iff(A,b)$ 能控（定理 9.3）。共轭复极点成对给出，增益仍为实数。`,
    guide: "../chapters/chapter-09-state-feedback-and-state-estimation.html#place"
  },
  {
    id: "q5-integral", title: "带积分作用的状态反馈", en: "state feedback with integral action", must: true,
    body: String.raw`$\dot x_a=r-y$，$u=\mathbf{k}x+k_ax_a$（加号）：$$\bm{\dot x\\ \dot x_a}=\bm{A+b\mathbf{k} & bk_a\\ -c & 0}\bm{x\\ x_a}+\bm{0\\ 1}r+\bm{b\\ 0}w$$ $$\Delta_f(s)=s\bar D(s)+k_a\bar N(s),\quad T_{yw}=\frac{s\bar N}{\Delta_f},\quad \hat g_{yr}=\frac{k_a\bar N}{\Delta_f},\ \hat g_{yr}(0)=1$$ $\bar D=\det(sI-A-b\mathbf{k})$，$\bar N$ 就是对象分子 $N$。苏老师（Week 10）：这类题"几乎每次期末都出现"。`,
    guide: "../chapters/chapter-09-state-feedback-and-state-estimation.html#track"
  },
  {
    id: "q5-aug-ctrb", title: "增广系统能控的条件（定理 9.5）", en: "controllability of the augmented pair", must: true,
    body: String.raw`$\left(\bm{A & 0\\ -c & 0},\bm{b\\ 0}\right)$ 能控 $\iff(A,b)$ 能控且对象在 $s=0$ <b>没有零点</b>（$N(0)\ne0$）。原点零点会与积分器对消；原点极点没有问题。考卷上要先写出这一检查。`,
    guide: "../chapters/chapter-09-state-feedback-and-state-estimation.html#track"
  },
  {
    id: "q5-sign", title: "两种符号约定", en: "sign conventions",
    body: String.raw`9.1 节 $u=r-kx$（闭环 $A-bk$）；9.2.1 节 $u=\mathbf{k}x+k_ax_a$（闭环 $A+b\mathbf{k}$）。同一个设计，两种约定下增益符号相反。按题目的方框图确定符号，再写闭环矩阵。`,
    guide: "../chapters/chapter-09-state-feedback-and-state-estimation.html#track"
  },
  {
    id: "q5-ccf", title: "SISO 的能控标准形实现", en: "controllable canonical form",
    body: String.raw`$$G=\frac{\beta_1s+\beta_2}{s^2+\alpha_1s+\alpha_2}:\quad A=\bm{0 & 1\\ -\alpha_2 & -\alpha_1},\ b=\bm{0\\ 1},\ c=\bm{\beta_2 & \beta_1}$$ 分子分母互质时，这个 $n$ 阶实现就是最小实现。`,
    guide: "../chapters/chapter-01-introduction-to-dynamical-systems.html#ccf"
  },
  {
    id: "q5-realization", title: "积分器系数矩阵法求最小实现", en: "realization by integrator coefficient matrices",
    body: String.raw`由互质、列既约的 $G=ND^{-1}$：$D=D_{hc}\Delta+D_l\Psi$，$N=N_l\Psi$，然后 $A=A_o-B_oD_{hc}^{-1}D_l$，$B=B_oD_{hc}^{-1}$，$C=N_l$，维数 $=\sum c_j=\deg\det D$。苏老师（Week 11, 0:28:31）：构造最小实现不考，只需知道步骤；考的是维数（McMillan 阶）。`,
    guide: "../chapters/chapter-08-polynomial-fraction-applications.html#real"
  },
  {
    id: "q5-lyap-method", title: "Lyapunov 方法求反馈增益", en: "Lyapunov (Sylvester) method for the gain",
    body: String.raw`选 $F$（特征值为期望极点，与 $A$ 无公共特征值）和 $\bar K$（$(F,\bar K)$ 能观），解 $$AT-TF=B\bar K,\qquad K=\bar KT^{-1}\ \Rightarrow\ A-BK=TFT^{-1}$$ 多输入时 $T$ 可能奇异，要换 $\bar K$ 重解。苏老师（Week 13, 0:48:04）：用这个方程求 $K$ 不考。`,
    guide: "../chapters/chapter-09-state-feedback-and-state-estimation.html#lyap"
  }
]);
