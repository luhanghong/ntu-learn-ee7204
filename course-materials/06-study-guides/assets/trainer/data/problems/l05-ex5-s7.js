/* EE7204 Exam Trainer problem: Lecture 5 (stability), slide 7 counter-example (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../01-lecture-notes/04-stability/lecture-05-stability.md, page 7 (the example is unnumbered,
   hence the id suffix s7); answers as on chapter-04-stability.html#versus, re-verified. */
TRAINER.add({
  id: "l05-ex5-s7",
  slot: "q3a",
  order: 50,
  part: "I",
  level: "high",
  levelWhy: String.raw`这是"BIBO 稳定推不出内部稳定"最小的反例；同一概念在 2023-2024 Q3(a) 以 $3\times3$ 系统的形式考过，谢老师第 7 周总结也点名了 BIBO 与内部稳定。`,
  levelRef: "exam-focus.html#p-q3a",
  title: String.raw`BIBO stable but not internally stable: the slide 7 counter-example`,
  titleZh: String.raw`BIBO 稳定但内部不稳定：讲义第 7 页反例`,
  source: {
    kind: "lecture", label: "Lecture 5, slide 7 (example)", short: "L5 p.7",
    ref: "../../01-lecture-notes/04-stability/lecture-05-stability.md"
  },
  statement: String.raw`<p>Every pole of $\hat G(s)=C(sI-A)^{-1}B+D$ is an eigenvalue of $A$, so if all eigenvalues of $A$ have negative real parts, the system is BIBO stable. Show that the converse is not true with the example</p>
$$\dot x=x+0\cdot u,\qquad y=0.5x+0.5u:$$
<p>is it BIBO stable, and is it internally (asymptotically) stable?</p>`,
  idea: String.raw`<p><mark>内部稳定看 $A$，BIBO 看传递函数。</mark>这里 $A=1$ 不稳定，但 $B=0$，输入根本碰不到这个状态，传递函数只剩直通项 $D=0.5$。</p>`,
  route: [
    String.raw`$A=1$：特征值 $1>0$，内部不稳定`,
    String.raw`$\hat g(s)=0.5\cdot\frac{1}{s-1}\cdot0+0.5=0.5$`,
    String.raw`没有极点：BIBO 稳定`,
    String.raw`原因：$B=0$，模态 $e^{t}$ 不能控；$x(0)\ne0$ 时输出照样发散`
  ],
  time: String.raw`概念题，约 5 分钟。`,
  kps: ["q3a-internal", "q3a-bibo", "tf", "hidden-mode"],
  notes: [
    String.raw`讲义里这个例子没有编号，所以 id 用页码 s7。讲义写的是"which is BIBO stable. But the system has eigenvalue 1"，这里把它拆成两问。`
  ],
  steps: [
    {
      id: "s1", part: "internal", method: "a7", must: true, result: true,
      title: "Internal stability",
      short: "$\\lambda=1$：内部不稳定",
      math: String.raw`$$A=1,\quad \lambda=1>0;\qquad u=0:\ x(t)=e^{t}x(0)$$
$$\Rightarrow\ \text{not internally (asymptotically) stable}$$`,
      why: String.raw`<p>标量系统的"矩阵" $A$ 就是 1，<mark>特征值 $+1$ 在右半平面</mark>，零输入响应按 $e^{t}$ 增长。</p>`,
      kps: ["q3a-internal"]
    },
    {
      id: "s2", part: "BIBO", method: "a7", must: true,
      title: "Transfer function",
      short: "$\\hat g(s)=0.5$",
      math: String.raw`$$\hat g(s)=C(sI-A)^{-1}B+D=0.5\cdot\frac{1}{s-1}\cdot0+0.5=0.5$$`,
      why: String.raw`<p>$B=0$ 让 $C(sI-A)^{-1}B$ 整项为零，<mark>$s=1$ 这个极点被乘以 0 消掉了</mark>，只剩直通项 $D=0.5$。</p>`,
      pre: ["tf"],
      kps: ["tf"]
    },
    {
      id: "s3", part: "BIBO", method: "a7", must: true, result: true,
      title: "BIBO stability",
      short: "没有极点：BIBO 稳定",
      math: String.raw`$$\hat g(s)=0.5\ \text{has no poles}\ \Rightarrow\ \text{BIBO stable};\qquad x(0)=0:\ y(t)=0.5\,u(t),\ |y|\le0.5\sup|u|$$`,
      why: String.raw`<p>常数传递函数没有极点，零状态下输出就是 $0.5u$，<mark>有界输入一定得到有界输出</mark>。两种稳定性给出相反的结论。</p>`,
      kps: ["q3a-bibo"]
    },
    {
      id: "s4", part: "BIBO", method: "a7",
      title: "Why the answers differ",
      short: "$B=0$：模态不能控",
      math: String.raw`$$B=0:\ \text{the mode } e^{t}\ \text{is uncontrollable};\qquad x(0)\ne0:\ y(t)=0.5e^{t}x(0)+0.5u(t)\to\infty$$`,
      why: String.raw`<p><mark>BIBO 稳定默认零初始状态</mark>。不稳定的模态被"藏"起来（这里是不能控），输入激发不到它；但只要初始状态有一点偏差，输出照样发散。</p>`,
      deep: String.raw`<p>完整响应：$x(t)=e^{t}x(0)$（$B=0$，输入不进来），$y(t)=0.5e^{t}x(0)+0.5u(t)$。动画对比了 $x(0)=0$ 和 $x(0)=0.01$ 两种情况，输入都是单位阶跃。</p>
<p>与 2023-2024 Q3(a) 对照：那里的不稳定模态是不可观（$Cv=0$），这里是不能控（$B=0$）。两种情况都会让它从传递函数里消失。</p>`,
      kps: ["hidden-mode"],
      anim: {
        type: "plot",
        title: String.raw`单位阶跃输入：零初始状态与微小初始状态`,
        params: {
          t: [0, 6], y: [-0.2, 2.2], yticks: [0, 0.5, 1, 1.5, 2],
          curves: [
            { f: function () { return 0.5; }, tex: String.raw`$y(t)$, $x(0)=0$`, color: "X" },
            { f: function (t) { return 0.5 + 0.005 * Math.exp(t); }, tex: String.raw`$y(t)$, $x(0)=0.01$`, color: "A" }
          ],
          frames: [
            { show: [0], note: String.raw`零初始状态：$y(t)=0.5$，有界。这就是 BIBO 稳定的含义。` },
            { show: [0, 1], note: String.raw`初始状态只差 $0.01$：$y(t)=0.5+0.005e^{t}$，很快发散。内部不稳定的模态一直都在。` }
          ]
        }
      }
    }
  ]
});
