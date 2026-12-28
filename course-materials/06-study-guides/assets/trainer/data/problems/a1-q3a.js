/* EE7204 Exam Trainer problem: Assignment 1 Q3(a), an LTV system (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../04-assignments/01-assignment-1/assignment-01.md (question text); self-written
   solution, every number checked with exact arithmetic.
   Level out: linear time-varying systems are not examined (exam-focus h-ltv, Weeks 3 and 4). */
TRAINER.add({
  id: "a1-q3a",
  slot: "q3a",
  order: 95,
  part: "I",
  level: "out",
  levelWhy: String.raw`谢老师第 3 周（0:38:35）和第 4 周（0:15:50、2:13:49）明确说线性时变系统"考试和小测都不要求"。只需了解方法，三份期末都没出过。`,
  levelRef: "exam-focus.html#h-ltv",
  title: String.raw`Uniform asymptotic stability of an LTV system`,
  titleZh: String.raw`线性时变系统的一致渐近稳定（不考）`,
  source: {
    kind: "assignment", label: "Assignment 1 Q3(a)", short: "A1 Q3(a)",
    ref: "../../04-assignments/01-assignment-1/assignment-01.md"
  },
  statement: String.raw`<p>Consider the linear time-varying system</p>
$$\begin{aligned}\dot x_1&=-\alpha x_1+x_2\cos(\omega t)\\ \dot x_2&=x_1\sin(\omega t)-\beta x_2\end{aligned}$$
<p>where $\alpha,\beta,\omega>0$ are constants. Show that the system is uniformly asymptotically stable if $2\alpha\beta>\sqrt{\alpha^2+\beta^2}$. (Hint: You may apply the Lyapunov function candidate $V(x_1,x_2)=\alpha x_1^2+\beta x_2^2$)</p>`,
  idea: String.raw`<p><mark>时变系统不考，了解思路即可</mark>：换成 $z_1=\alpha x_1$、$z_2=\beta x_2$ 后，$\dot V$ 的平方项系数相同，只需比较交叉项的最大幅值与 2，题目条件就是"幅值小于 2"。</p>
<p>再把 $\dot V$ 用 $V$ 自己来估计，得到 $\dot V\le-cV$，积分后直接写出与 $t_0$ 无关的指数界，不必引用一致稳定定理。</p>`,
  route: [
    String.raw`$z_1=\alpha x_1$、$z_2=\beta x_2$：$\dot V=-2(z_1^2+z_2^2)+2\psi(t)z_1z_2$`,
    String.raw`$|\psi|\le\kappa=\frac{\sqrt{\alpha^2+\beta^2}}{\alpha\beta}$，条件 $\iff\kappa\lt2$`,
    String.raw`$2|z_1z_2|\le z_1^2+z_2^2$：$\dot V\le-(2-\kappa)\|z\|^2\le-cV$`,
    String.raw`积分得一致的指数界`
  ],
  time: String.raw`不考，不计时。读一遍思路约 5 分钟。`,
  kps: ["q3a-ltv", "q3a-vdot"],
  steps: [
    {
      id: "s1", part: "(a)", method: "a5",
      out: String.raw`线性时变系统不考（谢老师第 3、4 周）。`,
      title: String.raw`$\dot V$ in scaled coordinates`,
      short: "缩放坐标下的 $\\dot V$",
      math: String.raw`$$z_1=\alpha x_1,\ z_2=\beta x_2:\qquad \dot V=2z_1\dot x_1+2z_2\dot x_2=-2(z_1^2+z_2^2)+2\psi(t)z_1z_2$$
$$\psi(t)=\frac{\alpha\cos\omega t+\beta\sin\omega t}{\alpha\beta}$$`,
      why: String.raw`<p>$V=\alpha x_1^2+\beta x_2^2$ 的梯度正好是 $2z_1$、$2z_2$。<mark>缩放后两个平方项的系数都是 $-2$，时变部分全部集中在一个系数 $\psi(t)$ 里</mark>。</p>`,
      deep: String.raw`<p>$2z_1(-z_1+x_2\cos\omega t)+2z_2(x_1\sin\omega t-z_2)$，代入 $x_2=\frac{z_2}{\beta}$、$x_1=\frac{z_1}{\alpha}$，交叉项为 $2z_1z_2\big(\frac{\cos\omega t}{\beta}+\frac{\sin\omega t}{\alpha}\big)$，通分即得。</p>`,
      kps: ["q3a-ltv", "q3a-vdot"]
    },
    {
      id: "s2", part: "(a)", method: "a6",
      out: String.raw`线性时变系统不考（谢老师第 3、4 周）。`,
      title: "Amplitude of the cross term",
      short: "幅值 $\\kappa<2$",
      math: String.raw`$$\alpha\cos\omega t+\beta\sin\omega t=\sqrt{\alpha^2+\beta^2}\,\cos(\omega t-\varphi)\ \Rightarrow\ |\psi(t)|\le\kappa:=\frac{\sqrt{\alpha^2+\beta^2}}{\alpha\beta}$$
$$2\alpha\beta\gt\sqrt{\alpha^2+\beta^2}\iff\kappa\lt2$$`,
      why: String.raw`<p>同频正弦余弦合成一个正弦，幅值是 $\sqrt{\alpha^2+\beta^2}$。<mark>题目给的条件就是 $\kappa\lt2$</mark>，与 $\omega$ 无关。</p>`,
      kps: ["q3a-ltv"]
    },
    {
      id: "s3", part: "(a)", method: "a6",
      out: String.raw`线性时变系统不考（谢老师第 3、4 周）。`,
      title: String.raw`$\dot V\le-cV$ with a constant $c$`,
      short: "$\\dot V\\le-cV$",
      math: String.raw`$$2\psi z_1z_2\le\kappa(z_1^2+z_2^2)\ \Rightarrow\ \dot V\le-(2-\kappa)(z_1^2+z_2^2)$$
$$V=\frac{z_1^2}{\alpha}+\frac{z_2^2}{\beta}\le\frac{z_1^2+z_2^2}{\eta},\quad \eta=\min(\alpha,\beta)\ \Rightarrow\ \dot V\le-cV,\quad c=(2-\kappa)\eta\gt0$$`,
      why: String.raw`<p>先用 $2|z_1z_2|\le z_1^2+z_2^2$ 去掉交叉项，再把 $z_1^2+z_2^2$ 换回 $V$。<mark>$c$ 不依赖 $t$ 也不依赖 $t_0$</mark>，"一致"就来自这里。</p>`,
      trap: String.raw`<p>只说"每个时刻 $\dot V\lt0$"不够：时变系统需要一个对所有 $t$ 都成立的衰减率。</p>`,
      kps: ["q3a-ltv"]
    },
    {
      id: "s4", part: "(a)", method: "a6", result: true,
      out: String.raw`线性时变系统不考（谢老师第 3、4 周）。`,
      title: "Uniform exponential bound",
      short: "一致渐近稳定",
      math: String.raw`$$V(t)\le e^{-c(t-t_0)}V(t_0),\qquad \eta\|x\|^2\le V\le\rho\|x\|^2,\quad \rho=\max(\alpha,\beta)$$
$$\|x(t)\|\le\sqrt{\rho/\eta}\;e^{-\frac c2(t-t_0)}\|x(t_0)\|$$
<p>Hence uniformly asymptotically stable.</p>`,
      why: String.raw`<p>$\frac{d}{dt}(e^{ct}V)\le0$，积分得第一式；用 $V$ 的上下界换回 $\|x\|$。<mark>右边只依赖 $t-t_0$，所以稳定和收敛都对 $t_0$ 一致</mark>。</p>`,
      deep: String.raw`<p>给定 $\epsilon$，取 $\delta=\epsilon\sqrt{\eta/\rho}$，对所有 $t_0$ 都有效；收敛到 $\epsilon$ 以内所需的时间也只由 $c$ 和初值大小决定。</p>
<p>例：$\alpha=\beta=1$ 时 $\kappa=\sqrt2$，$c=2-\sqrt2$。</p>`,
      kps: ["q3a-ltv"]
    }
  ]
});
