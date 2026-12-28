/* EE7204 Exam Trainer problem: Final 2023-2024 Q3(a) (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../05-past-exam-papers/ay2023-2024-sem1/exam-ay2023-2024-sem1.md (question text);
   solution as on past-exam-ay2023-2024-sem1.html#q3, re-verified with exact arithmetic. */
TRAINER.add({
  id: "ay2324-q3a",
  slot: "q3a",
  order: 30,
  part: "I",
  level: "high",
  levelWhy: String.raw`BIBO 与内部稳定的对比考过一次（2023-2024 Q3(a)），而且是带不稳定零极点对消的版本；谢老师第 7 周的第一部分总结点名"BIBO 与内部稳定、不稳定零极点对消"。`,
  levelRef: "exam-focus.html#p-q3a",
  title: String.raw`Internal versus BIBO stability with an unstable cancellation`,
  titleZh: String.raw`内部稳定与 BIBO 稳定（不稳定零极点对消）`,
  source: {
    kind: "final", label: "Final 2023-2024 Q3(a)", short: "23/24 Q3(a)", marks: "10",
    ref: "../../05-past-exam-papers/ay2023-2024-sem1/exam-ay2023-2024-sem1.md"
  },
  statement: String.raw`<p>Consider the linear time-invariant system</p>
$$\dot x(t)=Ax(t)+Bu(t),\qquad y(t)=Cx(t)$$
<p>where $x$ is the state, $u$ is the input, $y$ is the output,</p>
$$A=\bm{0 & 1 & 0\\ 0 & 0 & 1\\ 1 & 0 & 0},\quad B=\bm{0\\ 0\\ 1},\quad C=\bm{-1 & 1 & 0}.$$
<ol class="parts">
<li>(a) Determine if the system is internally stable and bounded-input and bounded-output stable. <span class="m">10 marks</span></li>
</ol>`,
  idea: String.raw`<p><mark>两种稳定性分开判断：内部稳定只看 $\lambda(A)$，BIBO 稳定看约分后 $G(s)$ 的极点。</mark>$A$ 是友矩阵、$B=e_3$，传递函数可以直接读出来，不用求逆。</p>
<p>看到分母有右半平面的根，先别急着说"不 BIBO 稳定"：<b>先分解分子</b>，看它会不会把这个根约掉。</p>`,
  route: [
    String.raw`$\det(sI-A)=s^3-1=(s-1)(s^2+s+1)$`,
    String.raw`$\lambda=1>0$：不内部稳定`,
    String.raw`友矩阵读出 $G(s)=\frac{s-1}{s^3-1}$`,
    String.raw`约去 $s-1$：$G(s)=\frac{1}{s^2+s+1}$，极点在左半平面，BIBO 稳定`,
    String.raw`一句话解释：$\lambda=1$ 的模态不可观（$Cv=0$）`
  ],
  time: String.raw`10 分，约 18 分钟：特征多项式与内部稳定约 6 分钟，传递函数与 BIBO 约 8 分钟，解释约 4 分钟。`,
  kps: ["charpoly", "q3a-internal", "q3a-companion", "q3a-bibo", "q3a-unobs-mode", "hidden-mode"],
  steps: [
    {
      id: "s1", part: "(a)", method: "a7", must: true,
      title: "Characteristic polynomial",
      short: "$\\det(sI-A)=s^3-1$",
      math: String.raw`$$\det(sI-A)=\begin{vmatrix}s & -1 & 0\\ 0 & s & -1\\ -1 & 0 & s\end{vmatrix}=s^3-1=(s-1)\big(s^2+s+1\big)$$`,
      why: String.raw`<p>$A$ 是<mark>友矩阵</mark>：最后一行 $[1\ 0\ 0]$ 就是 $-[a_0\ a_1\ a_2]$，所以 $\det(sI-A)=s^3+a_2s^2+a_1s+a_0=s^3-1$。再用立方差公式分解。</p>`,
      deep: String.raw`<p>按第 1 列展开：$s\begin{vmatrix}s&-1\\0&s\end{vmatrix}+(-1)\cdot(-1)^{3+1}\begin{vmatrix}-1&0\\s&-1\end{vmatrix}=s\cdot s^2-1\cdot1=s^3-1$。</p>
<p>立方差：$s^3-1=(s-1)(s^2+s+1)$。$s^2+s+1$ 的判别式为 $1-4=-3<0$，根为 $-\frac12\pm j\frac{\sqrt3}{2}$。</p>`,
      check: String.raw`<p>$s=1$ 代入 $s^3-1$ 得 0。✓ 特征值之和 $1-\frac12-\frac12=0=\operatorname{tr}A$。✓</p>`,
      pre: ["det-expand"],
      kps: ["charpoly"]
    },
    {
      id: "s2", part: "(a)", method: "a7", must: true, result: true,
      title: "Internal stability",
      short: "$\\lambda=1$：不内部稳定",
      math: String.raw`$$\lambda(A)=1,\ -\tfrac12\pm j\tfrac{\sqrt3}{2}$$
$$\lambda=1>0\ \Rightarrow\ \text{the system is not internally (asymptotically) stable}$$`,
      why: String.raw`<p>内部稳定只看 $A$：<mark>有一个特征值在右半平面就不稳定</mark>。从 $x(0)=v$（$\lambda=1$ 的特征向量）出发，$x(t)=e^{t}v$ 无界。</p>`,
      deep: String.raw`<p>$\lambda=1$ 的特征向量：$(A-I)v=0$，即 $-v_1+v_2=0$、$-v_2+v_3=0$，取 $v=[1\ 1\ 1]^T$。从 $x(0)=\epsilon v$ 出发，$x(t)=\epsilon e^{t}v$，无论 $\epsilon$ 多小都会发散，所以原点连 Lyapunov 意义下的稳定都不满足。</p>`,
      trap: String.raw`<p>不能用约分后的传递函数回答内部稳定：约分之后 $\lambda=1$ 已经看不见了。</p>`,
      kps: ["q3a-internal"]
    },
    {
      id: "s3", part: "(a)", method: "a7", must: true,
      title: "Transfer function from the companion form",
      short: "友矩阵读 $G(s)$",
      math: String.raw`$$(sI-A)^{-1}B=\frac{1}{s^3-1}\bm{1\\ s\\ s^2}$$
$$G(s)=C(sI-A)^{-1}B=\frac{-1+s}{s^3-1}=\frac{s-1}{s^3-1}$$`,
      why: String.raw`<p>友矩阵配 $B=e_3$ 时，$(sI-A)w=B$ 的解是 <mark>$w=\frac{1}{\det(sI-A)}[1\ s\ s^2]^T$</mark>，所以分子就是 $C$ 的元素按升幂排：$c_1+c_2s+c_3s^2=-1+s$。</p>`,
      deep: String.raw`<p>设 $w=(sI-A)^{-1}B$，即 $(sI-A)w=B$：</p>
$$sw_1-w_2=0,\qquad sw_2-w_3=0,\qquad -w_1+sw_3=1$$
<p>前两式给出 $w_2=sw_1$、$w_3=s^2w_1$；代入第三式：$w_1(s^3-1)=1$。所以 $w=\frac{1}{s^3-1}[1\ s\ s^2]^T$，再乘 $C=[-1\ 1\ 0]$ 得 $\frac{-1+s}{s^3-1}$。</p>`,
      trap: String.raw`<p>分子是升幂：$C$ 的第 1 个元素对应 $s^0$。写成 $-s^2+s$ 就错了。</p>`,
      pre: ["tf"],
      kps: ["q3a-companion"]
    },
    {
      id: "s4", part: "(a)", method: "a7", must: true, result: true,
      title: "BIBO stability after the cancellation",
      short: "约去 $s-1$：BIBO 稳定",
      math: String.raw`$$G(s)=\frac{s-1}{(s-1)\big(s^2+s+1\big)}=\frac{1}{s^2+s+1},\qquad p=-\tfrac12\pm j\tfrac{\sqrt3}{2}$$
$$\operatorname{Re}p<0\ \Rightarrow\ \text{the system is BIBO stable}$$`,
      why: String.raw`<p>分子 $s-1$ 正好约掉分母里的不稳定因子，<mark>剩下的极点全在开左半平面</mark>，所以 BIBO 稳定。两种稳定性的结论不同，这正是本题要考的。</p>`,
      deep: String.raw`<p>BIBO 稳定的判据：真有理 $G(s)$ 的所有极点（约分之后）实部为负。等价地，脉冲响应绝对可积：$g(t)=\frac{2}{\sqrt3}e^{-t/2}\sin\frac{\sqrt3}{2}t$，$\int_0^\infty|g|\,dt\le\frac{2}{\sqrt3}\cdot2<\infty$。</p>
<p>动画：先画 $A$ 的三个特征值，再加上分子的零点 $s=1$：右半平面的极点与零点重合而对消，只剩左半平面的两个极点。</p>`,
      trap: String.raw`<p>最常见的错误：看到分母 $s^3-1$ 有根 $s=1$，不约分就写"not BIBO stable"。BIBO 稳定要看<b>约去公因式之后</b>的极点。</p>`,
      check: String.raw`<p>$G(0)=1$：从 $\frac{s-1}{s^3-1}$ 在 $s=0$ 处得 $\frac{-1}{-1}=1$，与约分后的 $\frac{1}{1}$ 一致。✓</p>`,
      kps: ["q3a-bibo"],
      anim: {
        type: "splane",
        title: String.raw`从 $\lambda(A)$ 到 $G(s)$ 的极点`,
        params: {
          re: [-2, 2], im: [-1.5, 1.5],
          frames: [
            { poles: [[-0.5, 0.866], [-0.5, -0.866], [1, 0]], marks: [[1, 0, "λ = 1"]], note: String.raw`$A$ 的三个特征值：$-\frac12\pm j\frac{\sqrt3}{2}$ 在左半平面，$\lambda=1$ 在右半平面（红色）。内部不稳定。` },
            { poles: [[-0.5, 0.866], [-0.5, -0.866], [1, 0]], zeros: [[1, 0]], note: String.raw`$G(s)$ 的分子 $s-1$ 在 $s=1$ 有一个零点，正好落在不稳定的极点上。` },
            { poles: [[-0.5, 0.866], [-0.5, -0.866]], note: String.raw`零极点对消后，$G(s)=\frac{1}{s^2+s+1}$ 只剩左半平面的两个极点：BIBO 稳定。` }
          ]
        }
      }
    },
    {
      id: "s5", part: "(a)", method: "a7",
      title: "Why the two answers differ",
      short: "$Cv=0$：不可观模态",
      math: String.raw`$$Av=v,\quad v=\bm{1\\ 1\\ 1},\qquad Cv=-1+1+0=0$$
<p>The mode $e^{t}$ is unobservable, so it cancels in $G(s)$.</p>`,
      why: String.raw`<p>卷面上写一句原因：<mark>$\lambda=1$ 的特征向量满足 $Cv=0$</mark>，这个模态从输出看不到（PBH 判据），所以在传递函数里被约掉。$(A,B)$ 是友矩阵形式，一定能控，因此对消只能来自不可观。</p>`,
      deep: String.raw`<p>能观矩阵也能确认：</p>
$$\mathcal O=\bm{C\\ CA\\ CA^2}=\bm{-1 & 1 & 0\\ 0 & -1 & 1\\ 1 & 0 & -1},\qquad \rank\mathcal O=2<3$$
<p>三行相加为零，所以秩为 2。物理含义（动画）：零初始状态加单位阶跃输入，状态 $x_1(t)$ 里含 $\frac13e^{t}$，会发散；输出 $y(t)$ 却平稳地趋于 1。</p>`,
      kps: ["q3a-unobs-mode", "hidden-mode"],
      anim: {
        type: "plot",
        title: String.raw`单位阶跃输入、零初始状态：状态发散，输出有界`,
        params: {
          t: [0, 6], y: [-0.5, 3], yticks: [0, 1, 2, 3],
          curves: [
            { f: function (t) { var w = Math.sqrt(3) / 2; return 1 - Math.exp(-t / 2) * (Math.cos(w * t) + Math.sin(w * t) / Math.sqrt(3)); }, tex: String.raw`$y(t)$`, color: "X" },
            { f: function (t) { return -1 + Math.exp(t) / 3 + 2 / 3 * Math.exp(-t / 2) * Math.cos(Math.sqrt(3) / 2 * t); }, tex: String.raw`$x_1(t)$`, color: "A" },
            { f: function () { return 1; }, tex: String.raw`$1$`, color: "M", dash: true }
          ],
          frames: [
            { show: [0, 2], marker: 0, note: String.raw`输出 $y(t)=1-e^{-t/2}\big(\cos\frac{\sqrt3}{2}t+\frac{1}{\sqrt3}\sin\frac{\sqrt3}{2}t\big)$，有界并趋于 $G(0)=1$。` },
            { show: [0, 1, 2], note: String.raw`同一次实验里的状态 $x_1(t)=-1+\frac13e^{t}+\frac23e^{-t/2}\cos\frac{\sqrt3}{2}t$ 按 $e^{t}$ 发散：BIBO 稳定并不保证内部稳定。` }
          ]
        }
      }
    }
  ]
});
