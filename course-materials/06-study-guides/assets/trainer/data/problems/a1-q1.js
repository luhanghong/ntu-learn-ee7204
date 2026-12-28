/* EE7204 Exam Trainer problem: Assignment 1 Q1, the TORA system (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../04-assignments/01-assignment-1/assignment-01.md (question text); self-written
   solution, every number checked with exact arithmetic. */
TRAINER.add({
  id: "a1-q1",
  slot: "q3a",
  order: 48,
  part: "I",
  level: "med",
  levelWhy: String.raw`线性化与平衡点在谢老师第 7 周的第一部分范围清单里，2025-2026 Q3(a)(i) 也要求线性化；但从物理模型推导状态方程这种题，三份期末都没出过，所以只算"中等"。`,
  levelRef: "exam-focus.html#h-w07",
  title: String.raw`TORA system: state equation, equilibria and linearization`,
  titleZh: String.raw`TORA 系统：状态方程、平衡点与线性化`,
  source: {
    kind: "assignment", label: "Assignment 1 Q1", short: "A1 Q1",
    ref: "../../04-assignments/01-assignment-1/assignment-01.md"
  },
  statement: String.raw`<p>Figure 1 shows a schematic diagram of a Translational Oscillator with Rotating Actuator system. The system consists of a platform of mass $M$ connected to a fixed frame of reference by a linear spring, with spring constant $k$. The platform can only move in the horizontal plane, parallel to the spring axis. On the platform, a rotating proof mass is actuated by a DC motor. It has mass $m$ and moment of inertial $I$ around its center of mass, located at a distance $L$ from its rotational axis. The control torque applied to the proof mass is denoted by $u$. The rotating proof mass creates a force which can be controlled to dampen the translational motion of the platform. We will derive a model for the system, neglecting friction. Figure 1a shows that the proof mass is subject to forces $F_x$ and $F_y$ and a torque $u$. The governing equations are</p>
$$\begin{aligned}& m\frac{d^2}{dt^2}(x_c+L\sin\theta)=F_x,\qquad m\frac{d^2}{dt^2}(L\cos\theta)=F_y\\ & I\frac{d^2\theta}{dt^2}=u+F_yL\sin\theta-F_xL\cos\theta\end{aligned}$$
<p>where $\theta$ is the angular position of the proof mass (measured counter clockwise). The platform is subject to the forces $F_x$ and $F_y$, in the opposite directions, as well as the restoring force of the spring. Newton's law for the platform yields</p>
$$M\frac{d^2x_c}{dt^2}=-F_x-kx_c$$
<p>where $x_c$ is the translational position of the platform.</p>
<figure class="src-fig"><a href="../assets/figures/a1-q1-fig1.png" target="_blank" rel="noopener"><img src="../assets/figures/a1-q1-fig1.png" width="465" height="260" decoding="async" alt="Figure 1: platform M between rollers, tied to a wall by the spring k, with the rotating proof mass arm inside. Figure 1a: pivot on the x_c axis with F_x to the right, F_y down, the arm of length L to the mass m at angle theta from the downward vertical, and the torque u counter-clockwise."></a><figcaption>Figure 1 and Figure 1a, cropped from the assignment sheet (page 2)</figcaption></figure>
<ol class="parts">
<li>(a) Carrying out the indicated differentiation and eliminating $F_x$ and $F_y$, show that the equations of motion reduce to
$$\bm{I+mL^2 & mL\cos\theta\\ mL\cos\theta & M+m}\bm{\ddot\theta\\ \ddot x_c}=\bm{u\\ mL\dot\theta^2\sin\theta-kx_c}$$
and thus obtain
$$\bm{\ddot\theta\\ \ddot x_c}=\frac{1}{\Delta(\theta)}\bm{m+M & -mL\cos\theta\\ -mL\cos\theta & I+mL^2}\bm{u\\ mL\dot\theta^2\sin\theta-kx_c}$$
where
$$\Delta(\theta)=(I+mL^2)(m+M)-m^2L^2\cos^2\theta\ge(I+mL^2)M+mI>0$$</li>
<li>(b) Using $x_1=\theta$, $x_2=\dot\theta$, $x_3=x_c$, and $x_4=\dot x_c$ as the state variables and $u$ as the control input, write down the state equation.</li>
<li>(c) Fine all equilibrium points of the system and linearize the system at one of the equilibrium points.</li>
</ol>`,
  idea: String.raw`<p><mark>不展开四个二阶导数，改用随臂转动的单位向量 $e_r$、$e_t$ 写加速度</mark>：力矩方程里的组合正好是切向力乘 $-L$，一眼就能化简。</p>
<p>(c) 也不碰 $\Delta(\theta)$：直接在"质量矩阵乘加速度"的隐式方程上求平衡点、做小扰动，最后才乘逆矩阵，全程不需要商的求导公式。</p>`,
  route: [
    String.raw`(a) $\ddot p=\ddot x_ce_x+L\ddot\theta\,e_t-L\dot\theta^2e_r$，投影到切向和水平方向`,
    String.raw`(a) $\cos^2\theta\le1$ 给出 $\Delta$ 的下界，Cramer 法则解出加速度`,
    String.raw`(b) 写成 $\dot x=f(x)+g(x)u$`,
    String.raw`(c) 隐式方程里令速度、加速度为零：$u=0$，$x_c=0$，$\theta$ 任意`,
    String.raw`(c) 对隐式方程做小扰动，$\bar\theta$ 保留为一般值，最后代 $\bar\theta=0$`
  ],
  time: String.raw`没有给分值。考试若出类似题，(b) 约 5 分钟，(c) 约 12 分钟；(a) 的推导考试中一般不会这么长。`,
  kps: ["q3a-state-eq", "q3a-inv2", "q3a-equilibrium", "q3a-jacobian", "q3a-thm514"],
  notes: [
    String.raw`原文笔误照录："moment of inertial"（应为 inertia），"Fine all equilibrium points"（应为 Find）。`,
    String.raw`$\theta$ 从竖直向下方向逆时针量起；题目的 $F_y$ 方程以向下为正，所以本页的 $e_y$ 指向下方。`
  ],
  steps: [
    {
      id: "s1", method: "a9", part: "(a)",
      title: "Acceleration of the proof mass in rotating axes",
      short: "转动坐标轴下的加速度",
      math: String.raw`$$e_r=\bm{\sin\theta\\ \cos\theta},\quad e_t=\bm{\cos\theta\\ -\sin\theta},\qquad \dot e_r=\dot\theta e_t,\quad \dot e_t=-\dot\theta e_r$$
$$p=x_ce_x+Le_r\ \Rightarrow\ \ddot p=\ddot x_ce_x+L\ddot\theta\,e_t-L\dot\theta^2e_r,\qquad F=m\ddot p$$`,
      why: String.raw`<p>质量块的位置是"平台位移加上沿臂的长度 $L$"。<mark>让单位向量跟着臂转，切向项 $L\ddot\theta$ 和向心项 $L\dot\theta^2$ 自动分开</mark>，不用逐个分量求二阶导数。</p>`,
      deep: String.raw`<p>$\dot p=\dot x_ce_x+L\dot\theta e_t$，再求导：$\ddot p=\ddot x_ce_x+L\ddot\theta e_t+L\dot\theta\dot e_t$，最后一项是 $-L\dot\theta^2e_r$。</p>
<p>$F=[F_x\ \ F_y]^T$ 恰好是题目前两个方程的向量形式。</p>`,
      kps: ["q3a-state-eq"]
    },
    {
      id: "s2", method: "a9", part: "(a)", result: true,
      title: "Two projections give the two rows",
      short: "切向投影、水平投影",
      math: String.raw`$$F_yL\sin\theta-F_xL\cos\theta=-L\,e_t^TF=-mL\big(\ddot x_c\cos\theta+L\ddot\theta\big)$$
$$\begin{aligned}I\ddot\theta&=u-mL(\ddot x_c\cos\theta+L\ddot\theta)\\ M\ddot x_c&=-m\big(\ddot x_c+L\ddot\theta\cos\theta-L\dot\theta^2\sin\theta\big)-kx_c\end{aligned}$$`,
      why: String.raw`<p>力矩方程右边的组合就是 <mark>$-L$ 乘切向力</mark>；$e_r\perp e_t$，所以向心项根本不会出现，这解释了 $\dot\theta^2$ 为什么从力矩方程里消失。平台方程只需要水平分量 $F_x=e_x^TF$。</p>`,
      deep: String.raw`<p>内积：$e_t^Te_x=\cos\theta$，$e_t^Te_t=1$，$e_t^Te_r=0$；$e_x^Te_t=\cos\theta$，$e_x^Te_r=\sin\theta$。</p>
<p>把加速度移到左边：第一行 $(I+mL^2)\ddot\theta+mL\cos\theta\,\ddot x_c=u$，第二行 $mL\cos\theta\,\ddot\theta+(M+m)\ddot x_c=mL\dot\theta^2\sin\theta-kx_c$。</p>`,
      kps: ["q3a-state-eq"]
    },
    {
      id: "s3", method: "a9", part: "(a)", result: true,
      title: "Lower bound of the determinant, then Cramer's rule",
      short: "$\\Delta>0$，解出加速度",
      math: String.raw`$$\Delta(\theta)=(I+mL^2)(m+M)-m^2L^2\cos^2\theta\ \ge\ (I+mL^2)(m+M)-m^2L^2=(I+mL^2)M+mI>0$$
$$h:=mL\dot\theta^2\sin\theta-kx_c:\qquad \ddot\theta=\frac{(m+M)u-mL\cos\theta\,h}{\Delta(\theta)},\qquad \ddot x_c=\frac{(I+mL^2)h-mL\cos\theta\,u}{\Delta(\theta)}$$`,
      why: String.raw`<p><mark>$\cos^2\theta\le1$ 直接给出下界</mark>。行列式处处为正，二元线性方程组用 Cramer 法则解出两个加速度，就是题目要的矩阵形式的两行。</p>`,
      deep: String.raw`<p>$(I+mL^2)(m+M)-m^2L^2=(I+mL^2)M+mI+m^2L^2-m^2L^2$。</p>
<p>物理上，系数矩阵就是动能 $\frac12\bm{\dot\theta&\dot x_c}D(\theta)\bm{\dot\theta\\ \dot x_c}$ 里的惯性矩阵，动能为正，所以它必然正定。</p>`,
      kps: ["q3a-inv2"]
    },
    {
      id: "s4", method: "a9", part: "(b)", must: true, result: true,
      title: String.raw`State equation in the form $f(x)+g(x)u$`,
      short: "(b) $\\dot x=f(x)+g(x)u$",
      math: String.raw`$$\dot x=\underbrace{\bm{x_2\\ -\frac{mL\cos x_1}{\Delta(x_1)}h(x)\\ x_4\\ \frac{I+mL^2}{\Delta(x_1)}h(x)}}_{f(x)}+\underbrace{\bm{0\\ \frac{m+M}{\Delta(x_1)}\\ 0\\ -\frac{mL\cos x_1}{\Delta(x_1)}}}_{g(x)}u,\qquad h(x)=mLx_2^2\sin x_1-kx_3$$`,
      why: String.raw`<p>第 1、3 行是速度的定义，第 2、4 行是上一步的两个加速度。<mark>$u$ 只以一次方出现，所以可以把漂移项 $f$ 和输入项 $g$ 分开写</mark>，结构更清楚。</p>`,
      trap: String.raw`<p>$\Delta$ 依赖 $x_1$，要写成 $\Delta(x_1)$；不要把它当成常数。</p>`,
      kps: ["q3a-state-eq"]
    },
    {
      id: "s5", part: "(c)", method: "a1", must: true, result: true,
      title: "Equilibria from the implicit equations",
      short: "平衡点：$\\theta$ 任意，$u=0$",
      math: String.raw`$$\dot\theta=\dot x_c=0,\ \ddot\theta=\ddot x_c=0:\qquad \bm{0\\ 0}=\bm{\bar u\\ -k\bar x_c}$$
$$\bar u=0,\quad \bar x=(\bar\theta,\,0,\,0,\,0)^T,\quad \bar\theta\in\mathbb R\ \text{arbitrary}$$`,
      why: String.raw`<p>平衡就是一切静止：速度和加速度都为零。<mark>代入未求逆的方程，左边整个消失</mark>，右边立刻给出 $\bar u=0$、$\bar x_c=0$，没有方程限制 $\bar\theta$。</p>`,
      deep: String.raw`<p>物理含义：运动在水平面内，重力不起作用，质量块停在任何角度都平衡；弹簧处于原长。常值力矩 $\bar u\ne0$ 会让转子一直加速。</p>`,
      kps: ["q3a-equilibrium"]
    },
    {
      id: "s6", part: "(c)", method: "a2", must: true,
      title: "Perturb the implicit equations",
      short: "对隐式方程做小扰动",
      math: String.raw`$$\theta=\bar\theta+\delta\theta,\ x_c=\delta x_c,\ u=\delta u:\qquad \bm{I+mL^2 & mL\cos\bar\theta\\ mL\cos\bar\theta & M+m}\bm{\delta\ddot\theta\\ \delta\ddot x_c}=\bm{\delta u\\ -k\,\delta x_c}$$`,
      why: String.raw`<p>只保留一阶小量。<mark>系数矩阵的变化乘的是加速度，两者都是小量，乘积是二阶</mark>；$\dot\theta^2\sin\theta$ 也是二阶。所以系数矩阵直接冻结在 $\bar\theta$。</p>`,
      deep: String.raw`<p>记系数矩阵为 $D(\theta)$。$D(\bar\theta+\delta\theta)\,\ddot q=\big(D(\bar\theta)+O(\delta\theta)\big)\ddot q$，平衡点处 $\ddot q=0$，所以修正项是"小量乘小量"。</p>`,
      pre: ["q3a-jacobian"],
      kps: ["q3a-jacobian"]
    },
    {
      id: "s7", part: "(c)", method: "a2", must: true, result: true,
      title: "Linearized model",
      short: "线性化模型",
      math: String.raw`$$\delta\dot x=\bm{0 & 1 & 0 & 0\\ 0 & 0 & \frac{mLk\cos\bar\theta}{\bar\Delta} & 0\\ 0 & 0 & 0 & 1\\ 0 & 0 & -\frac{(I+mL^2)k}{\bar\Delta} & 0}\delta x+\bm{0\\ \frac{m+M}{\bar\Delta}\\ 0\\ -\frac{mL\cos\bar\theta}{\bar\Delta}}\delta u,\qquad \bar\Delta=\Delta(\bar\theta)$$
<p>At $\bar\theta=0$: $\cos\bar\theta=1$ and $\bar\Delta=(I+mL^2)M+mI$.</p>`,
      why: String.raw`<p>上一步是二元线性方程组，再用一次 Cramer 法则。<mark>一次得到所有平衡点处的模型</mark>，题目只要一个，代入 $\bar\theta=0$ 即可。</p>`,
      check: String.raw`<p>$\bar\theta=\frac\pi2$ 时耦合消失：$\delta\ddot\theta=\frac{\delta u}{I+mL^2}$，$\delta\ddot x_c=-\frac{k}{M+m}\delta x_c$，转子和平台互不影响，符合直觉。✓</p>`,
      kps: ["q3a-jacobian"]
    },
    {
      id: "s8", part: "(c)", method: "a3",
      title: "What the linearization says about stability",
      short: "$\\lambda=0,0,\\pm j\\omega$：无法判断",
      math: String.raw`$$\delta\ddot x_c=-\omega^2\delta x_c,\quad \omega^2=\frac{(I+mL^2)k}{\bar\Delta}\ \Rightarrow\ \lambda=0,\,0,\,\pm j\omega$$
<p>Theorem 5.14 is inconclusive.</p>`,
      why: String.raw`<p>题目没问，但这一步把本题接回 Q3(a)：<mark>特征值在虚轴上，线性化判断不了稳定性</mark>。双重零特征值对应"转角可以任意"，$\pm j\omega$ 是没有摩擦时平台的无阻尼振荡。</p>`,
      deep: String.raw`<p>$\delta u=0$ 时 $\delta x_c$ 的方程自成一个谐振子；$\delta\theta$ 只被它驱动，自身贡献两个零特征值。</p>
<p>附注：$\det[B\ AB\ A^2B\ A^3B]=\frac{m^2L^2k^2\cos^2\bar\theta}{\bar\Delta^4}$，所以线性化模型在 $\cos\bar\theta\ne0$ 时能控：转子可以给平台加阻尼。</p>`,
      kps: ["q3a-thm514"]
    }
  ]
});
