/* EE7204 Exam Trainer problem: Final 2023-2024 Q5 (Part II, Prof. Su Rong, School of EEE).
   Source: ../05-past-exam-papers/ay2023-2024-sem1/exam-ay2023-2024-sem1.md (question text);
   solution as on past-exam-ay2023-2024-sem1.html#q5, re-verified with exact arithmetic
   (tmp/exam-trainer/verify/ay2324-q5.js). */
TRAINER.add({
  id: "ay2324-q5",
  slot: "q5",
  order: 30,
  part: "II",
  level: "core",
  levelWhy: String.raw`三份期末的 Q5 都是单位反馈补偿器或增益设计加内模；本题和 2024-2025 Q5 同型（丢番图方程配置极点，再要求鲁棒跟踪与扰动抑制）。`,
  levelRef: "exam-focus.html#s-q5",
  title: String.raw`Unity-feedback compensator for $G(s)=\frac{s-1}{s^2-2}$, five poles at $-1$`,
  titleZh: String.raw`单位反馈补偿器：五个极点在 $-1$，再加扰动抑制`,
  source: {
    kind: "final", label: "Final 2023-2024 Q5", short: "23/24 Q5", marks: "14 + 6",
    ref: "../05-past-exam-papers/ay2023-2024-sem1/exam-ay2023-2024-sem1.md"
  },
  statement: String.raw`<p>Given the following block diagram in Figure 1, where $G(s)=\frac{s-1}{s^2-2}$ is the transfer function of the plant, $w$ and $r$ are external disturbance and reference signal, respectively, answer the following questions:</p>
<p><small>Figure 1, a unity-feedback loop: the reference $r$ enters a summing junction with sign $+$ and the output $y$ is fed back to the same junction with sign $-$; the junction output $e$ drives the block $C(s)$; the output of $C(s)$ enters a second summing junction with sign $+$, where the disturbance $w$ enters with sign $+$; the second junction drives the block $G(s)$, whose output is $y$.</small></p>
$$r\ \to\ \bigoplus\ \xrightarrow{\ e\ }\ C(s)\ \to\ \bigoplus\!\overset{w}{\downarrow}\ \to\ G(s)\ \to\ y$$
<ol class="parts">
<li>(a) Assume that there is no disturbance, namely $w(t)=0$. Design a compensator $C(s)$ such that the transfer function of the closed-loop system has five stable poles at -1, -1, -1, -1, -1, and the system can track any step reference signal asymptotically. <span class="m">14 marks</span></li>
<li>(b) Assume that the disturbance signal $w(t)$ is an arbitrary step function. Design a compensator $C(s)$ such that the transfer function of the closed-loop system has five stable poles at -1, -1, -1, -1, -1, and the system can robustly track any step reference signal asymptotically and reject the impact of $w(t)$ asymptotically. <span class="m">6 marks</span></li>
</ol>`,
  idea: String.raw`<p><mark>先由极点个数定补偿器阶数：$\deg F=n+m=5$，$n=2$，所以 $m=3$。</mark>图中没有前置增益，阶跃跟踪要求闭环直流增益为 1，这等价于 $A(0)=0$：补偿器必须含积分器。</p>
<p>(b) 阶跃参考加阶跃扰动，内模 $\phi=s$，$\tilde D=s(s^2-2)$ 是 3 次，$\deg\bar A=\deg B=2$，解唯一；它正好是 (a) 一族解中 $B_3=0$ 的那一个。</p>`,
  route: [
    String.raw`$n=2$，五个极点 $\Rightarrow m=3$`,
    String.raw`无前置增益：$\hat g_{yr}(0)=1\iff A(0)=0$`,
    String.raw`$A(s^2-2)+B(s-1)=(s+1)^5$，比较 6 个系数，7 个未知量，取 $B_3=0$`,
    String.raw`(b) $\phi=s$，$\bar A\,s(s^2-2)+B(s-1)=(s+1)^5$，唯一解`,
    String.raw`写出 $\hat y_w$、$\hat e$ 都含因子 $\phi$`
  ],
  time: String.raw`(a) 14 分，约 25 分钟（展开和解方程约 15 分钟）；(b) 6 分，约 10 分钟：直接复用 (a) 的方程。`,
  notes: [
    String.raw`(a) 的解不唯一（$m=3>n-1$），这里取 $B_3=0$，与往年试卷页相同；它恰好也是 (b) 的唯一解。`,
    String.raw`补偿器分母 $s^2+5s-38$ 有一个正根 $\frac{-5+\sqrt{177}}{2}\approx4.15$：补偿器本身不稳定，但题目只要求闭环极点，这是允许的。`
  ],
  kps: ["q5-dioph", "q5-coef-match", "q5-internal-model", "q5-track-tf", "q5-fvt", "q5-proper"],
  steps: [
    {
      id: "s1", part: "(a)", method: "d3", must: true,
      title: String.raw`Degree of the compensator`,
      short: "定补偿器阶数",
      math: String.raw`$$G=\frac{N}{D},\quad N=s-1,\quad D=s^2-2,\quad n=\deg D=2$$
$$F=AD+BN,\qquad \deg F=n+m=5\ \Rightarrow\ m=\deg A=3\ \ (\ge n-1)$$
$$C(s)=\frac{B(s)}{A(s)},\quad A=A_3s^3+A_2s^2+A_1s+A_0,\quad B=B_3s^3+\dots+B_0$$`,
      why: String.raw`<p>闭环极点个数 $=\deg F=\deg A+\deg D$。题目给了 5 个极点，<mark>倒推出补偿器是 3 阶</mark>。$m\ge n-1=1$ 保证方程有解，$\deg B\le\deg A$ 保证 $C$ 真有理。</p>`,
      deep: String.raw`<p>$D=s^2-2$ 与 $N=s-1$ 互质（$N$ 的根 $1$ 不是 $D$ 的根 $\pm\sqrt2$），所以丢番图方程对任意 $F$ 可解（定理 10.1）。</p>
<p>未知量 $A_0,\dots,A_3,B_0,\dots,B_3$ 共 8 个，方程是 $F$ 的 6 个系数。比 $m=n-1$ 时多出两个自由度：一个用来满足跟踪条件（下一步），一个留作自由参数。</p>`,
      kps: ["q5-dioph", "q5-proper"]
    },
    {
      id: "s2", part: "(a)", method: "d5", must: true,
      title: String.raw`Tracking condition without a pre-gain`,
      short: "跟踪条件 $A(0)=0$",
      math: String.raw`$$\hat g_{yr}(s)=\frac{B(s)N(s)}{F(s)},\qquad \hat g_{yr}(0)=1\iff F(0)=B(0)N(0)$$
$$\iff A(0)D(0)=0\iff A(0)=0\qquad (D(0)=-2\neq0)$$`,
      why: String.raw`<p>跟踪阶跃就是闭环直流增益为 1。因为 $F=AD+BN$，<mark>条件化简为 $A(0)D(0)=0$</mark>；$D(0)=-2\neq0$，所以 $A_0=0$：补偿器自己带积分器。</p>`,
      deep: String.raw`<p>$e=r-y$，$\hat e=(1-\hat g_{yr})\hat r=\frac{F-BN}{F}\cdot\frac{r_0}{s}=\frac{AD}{F}\cdot\frac{r_0}{s}$。终值 $e(\infty)=\frac{A(0)D(0)}{F(0)}r_0$，要它为 0 就要 $A(0)D(0)=0$。</p>
<p>如果图中有前置增益 $p$，也可以用 $p=\frac{F(0)}{B(0)N(0)}$ 达到跟踪，但那种设计不鲁棒；本题的图没有 $p$。</p>`,
      trap: String.raw`<p>不要误写成 $B(0)=0$：那会让直流增益变成 0。条件是分母多项式 $A$ 在原点为零。</p>`,
      kps: ["q5-fvt", "q5-track-tf"]
    },
    {
      id: "s3", part: "(a)", method: "d2", must: true,
      title: String.raw`Diophantine equation with $A_0=0$`,
      short: "丢番图方程",
      math: String.raw`$$(A_3s^3+A_2s^2+A_1s)(s^2-2)+(B_3s^3+B_2s^2+B_1s+B_0)(s-1)=(s+1)^5$$
$$(s+1)^5=s^5+5s^4+10s^3+10s^2+5s+1$$`,
      why: String.raw`<p>把 $A_0=0$ 代入，剩 7 个未知量、6 个方程。<mark>$(s+1)^5$ 的系数是二项式系数 1, 5, 10, 10, 5, 1</mark>，直接写出。</p>`,
      deep: String.raw`<p>展开左边：</p>
$$A(s^2-2)=A_3s^5+A_2s^4+(A_1-2A_3)s^3-2A_2s^2-2A_1s$$
$$B(s-1)=B_3s^4+(B_2-B_3)s^3+(B_1-B_2)s^2+(B_0-B_1)s-B_0$$
<p>两式相加后按次数合并，就是下一步的六个方程。</p>`,
      kps: ["q5-dioph"]
    },
    {
      id: "s4", part: "(a)", method: "d4", must: true,
      title: String.raw`Match the coefficients`,
      short: "比较 6 个系数",
      math: String.raw`$$\begin{aligned}s^5&:\ A_3=1 & s^4&:\ A_2+B_3=5\\ s^3&:\ A_1-2+B_2-B_3=10 & s^2&:\ -2A_2+B_1-B_2=10\\ s^1&:\ -2A_1+B_0-B_1=5 & s^0&:\ -B_0=1\end{aligned}$$
$$A_2=5-B_3,\quad A_1=B_3-38,\quad B_2=50,\quad B_1=70-2B_3,\quad B_0=-1$$`,
      why: String.raw`<p>六个方程、七个未知量，<mark>解是一族，$B_3$ 自由</mark>。先由 $s^5$、$s^0$ 得 $A_3=1$、$B_0=-1$，再把其余未知量都用 $B_3$ 表示。</p>`,
      deep: String.raw`<p>取 $B_3=0$ 时逐行解：$A_2=5$；$s^3$：$A_1+B_2=12$；$s^2$：$B_1-B_2=20$；$s^1$：$-2A_1-1-B_1=5$。</p>
<p>由 $B_2=12-A_1$、$B_1=32-A_1$ 代入 $s^1$ 行：$-2A_1-1-32+A_1=5$，$A_1=-38$，于是 $B_2=50$、$B_1=70$。</p>
<p>一般的 $B_3$：把 $A_2=5-B_3$ 代入同样三行，$B_3$ 正好在 $B_2$ 中抵消，所以 $B_2=50$ 与 $B_3$ 无关。</p>`,
      check: String.raw`<p>$B_3=0$：$s(s^2+5s-38)(s^2-2)+(50s^2+70s-1)(s-1)=(s+1)^5$。✓</p>`,
      kps: ["q5-coef-match"],
      anim: {
        type: "derive",
        title: String.raw`五次多项式的比较系数（$B_3=0$）`,
        params: {
          frames: [
            { tex: String.raw`$$\cA{(s^3+A_2s^2+A_1s)}(s^2-2)+\cB{(B_2s^2+B_1s+B_0)}(s-1)=(s+1)^5$$`, note: String.raw`取 $A_3=1$、$A_0=0$、$B_3=0$，剩 5 个未知量、5 个方程。` },
            { tex: String.raw`$$s^5+\cA{A_2}s^4+(\cA{A_1}-2+\cB{B_2})s^3+(-2\cA{A_2}+\cB{B_1}-\cB{B_2})s^2+(-2\cA{A_1}+\cB{B_0}-\cB{B_1})s-\cB{B_0}$$`, note: String.raw`左边展开并按次数合并。` },
            { tex: String.raw`$$s^4:\ \cA{A_2=5}\qquad s^0:\ -B_0=1\ \Rightarrow\ \cB{B_0=-1}$$`, note: String.raw`最高次和常数项各只含一个未知量，先解。` },
            { tex: String.raw`$$s^3:\ A_1+B_2=12\qquad s^2:\ B_1-B_2=20\qquad s^1:\ -2A_1-B_1=6$$`, note: String.raw`代入已知值，剩三个方程三个未知量。` },
            { tex: String.raw`$$B_1=32-A_1\ \Rightarrow\ -A_1-32=6\ \Rightarrow\ \cA{A_1=-38},\quad \cB{B_2=50},\quad \cB{B_1=70}$$`, note: String.raw`消元：用 $s^3$、$s^2$ 两行把 $B_1$ 写成 $A_1$ 的函数，代入 $s^1$ 行。` },
            { tex: String.raw`$$C(s)=\frac{50s^2+70s-1}{s\,(s^2+5s-38)}$$`, note: String.raw`组装：分母含因子 $s$（跟踪条件），补偿器 3 阶、严格真。` }
          ]
        }
      }
    },
    {
      id: "s5", part: "(a)", method: "d4", result: true,
      title: String.raw`Compensator for (a)`,
      short: "(a) 的 $C(s)$",
      math: String.raw`$$B_3=0:\qquad C(s)=\frac{50s^2+70s-1}{s^3+5s^2-38s}=\frac{50s^2+70s-1}{s\,(s^2+5s-38)}$$`,
      why: String.raw`<p>选最简单的 $B_3=0$，<mark>$\deg B=2<\deg A=3$，补偿器严格真</mark>；$A(0)=0$，满足跟踪条件。</p>`,
      deep: String.raw`<p>补偿器的极点：$0$ 和 $s^2+5s-38=0$ 的根 $\frac{-5\pm\sqrt{177}}{2}\approx4.15,\ -9.15$。有一个在右半平面，补偿器本身不稳定，但闭环五个极点都在 $-1$，题目的要求满足。</p>
<p>其他 $B_3$ 也对，例如 $B_3=1$：$C=\frac{s^3+50s^2+68s-1}{s^3+4s^2-37s}$，真有理（不严格真）。</p>`,
      kps: ["q5-proper"],
      anim: {
        type: "splane",
        title: String.raw`对象、补偿器与闭环的极点零点`,
        params: {
          re: [-10, 5], im: [-1.5, 1.5],
          frames: [
            { poles: [[1.414, 0], [-1.414, 0]], zeros: [[1, 0]], marks: [[1, 0, "zero 1"]], note: String.raw`对象 $G=\frac{s-1}{s^2-2}$：极点 $\pm\sqrt2$（一个不稳定），零点 $1$ 在右半平面。` },
            { poles: [[1.414, 0], [-1.414, 0], [0, 0, "new"], [4.153, 0, "new"], [-9.153, 0, "new"]], zeros: [[1, 0], [0.0141, 0], [-1.4141, 0]], marks: [[4.153, 0, "4.15"], [-9.153, 0, "-9.15"], [-1.414, 0, "pole ~ zero"], [0, 0, "pole 0, zero 0.014"]], note: String.raw`补偿器加入极点 $0$（积分器）、$4.15$、$-9.15$ 和零点 $0.014$、$-1.414$。两个零点几乎压在极点 $0$ 和 $-\sqrt2$ 上（但不相等）。补偿器本身不稳定。` },
            { poles: [[-1, 0], [-1, 0], [-1, 0], [-1, 0], [-1, 0]], zeros: [[1, 0], [0.0141, 0], [-1.4141, 0]], marks: [[-1, 0, "x5"]], note: String.raw`闭环：五个极点全部移到 $-1$，即 $F=(s+1)^5$。闭环零点就是 $B N$ 的根。` }
          ]
        }
      }
    },
    {
      id: "s6", part: "(b)", method: "d1", must: true,
      title: String.raw`Internal model and degrees`,
      short: "内模 $\\phi=s$",
      math: String.raw`$$\hat r=\frac{r_0}{s},\ \hat w=\frac{w_0}{s}\ \Rightarrow\ \phi=s,\qquad N(0)=-1\neq0$$
$$\tilde D=D\phi=s(s^2-2),\ \ \tilde n=3:\quad \deg\bar A=\deg B=2,\quad \deg F=5$$`,
      why: String.raw`<p>参考和扰动共用不稳定极点 $0$，$\phi=s$。<mark>对象零点是 $1$，不是 $0$</mark>，定理 10.3 的条件成立。$\tilde n=3$，$m=\tilde n-1=2$ 时解唯一，闭环 5 个极点，与题目一致。</p>`,
      deep: String.raw`<p>补偿器 $C=\frac{B}{\bar A\phi}$。未知量 $\bar A_0,\bar A_1,\bar A_2,B_0,B_1,B_2$ 共 6 个，方程 6 个，Sylvester 矩阵非奇异（$\tilde D$ 与 $N$ 互质）。</p>`,
      kps: ["q5-internal-model", "q5-dioph"]
    },
    {
      id: "s7", part: "(b)", method: "d4",
      title: String.raw`Solve, reusing (a)`,
      short: "复用 (a) 的方程",
      math: String.raw`$$\bar A(s)\,s\,(s^2-2)+B(s)(s-1)=(s+1)^5$$
$$\bar A=s^2+5s-38,\qquad B=50s^2+70s-1\quad(\text{unique})$$`,
      why: String.raw`<p>$\bar A\phi$ 就是 (a) 里 $A_0=0$、$B_3=0$ 的 $A$：<mark>方程完全相同</mark>，不必重算，引用 (a) 的结果即可。</p>`,
      deep: String.raw`<p>(a) 的一族解里，$\deg B=2$ 恰好对应 $B_3=0$；而 (b) 的次数选择 $\deg B=\deg\bar A=2$ 正是这个约束。所以 (b) 的唯一解就是 (a) 中 $B_3=0$ 的那个。</p>`,
      kps: ["q5-coef-match"]
    },
    {
      id: "s8", part: "(b)", method: "d5", must: true, result: true,
      title: String.raw`Compensator for (b) and why it works`,
      short: "(b) 的 $C(s)$ 与理由",
      math: String.raw`$$C(s)=\frac{B(s)}{\bar A(s)\phi(s)}=\frac{50s^2+70s-1}{s\,(s^2+5s-38)}$$
$$\hat y_w=\frac{N\bar A\phi}{F}\cdot\frac{w_0}{s}=\frac{N\bar A\,w_0}{F},\qquad \hat e=\frac{\bar AD\phi}{F}\cdot\frac{r_0}{s}=\frac{\bar AD\,r_0}{F}$$
$$F=(s+1)^5\ \text{stable}\ \Rightarrow\ y_w(t)\to0,\ \ e(t)\to0$$`,
      why: String.raw`<p>分子的 $\phi=s$ 消去阶跃的 $\frac1s$，剩下的极点只有 $-1$。<mark>结论只依赖 $F$ 稳定</mark>，对象参数小范围变化时依然成立：这就是 robust。</p>`,
      deep: String.raw`<p>扰动到输出 $\hat g_{yw}=\frac{G}{1+CG}=\frac{N\bar A\phi}{\bar A\phi D+BN}$，在 $s=0$ 处为 0；参考到误差 $1-\hat g_{yr}=\frac{\bar A\phi D}{F}$，在 $s=0$ 处也为 0。</p>
<p>(a) 的整族解都有 $A(0)=0$，所以都能抑制阶跃扰动；(b) 多要求的"robust"和"reject"在本题没有改变答案。</p>`,
      trap: String.raw`<p>(b) 只有 6 分，但要写出 $\phi$、条件 $N(0)\neq0$、两个传递函数含 $\phi$ 的理由，不要只抄 (a) 的答案。</p>`,
      kps: ["q5-track-tf", "q5-fvt"],
      anim: {
        type: "plot",
        title: String.raw`阶跃参考与阶跃扰动的响应`,
        params: {
          t: [0, 20], y: [-17, 9], yticks: [-15, -10, -5, 0, 5],
          curves: (function () {
            var h = 0.01, T = 20, tr = null, tw = null;
            function run(r, w) {
              var x = [0, 0, 0, 0, 0], ys = [0], n = Math.round(T / h);
              function rhs(X) {
                var y = -X[0] + X[1], u = -X[2] + 70 * X[3] + 50 * X[4];
                return [X[1], 2 * X[0] + u + w, X[3], X[4], 38 * X[3] - 5 * X[4] + r - y];
              }
              function add(a, b, c) { return a.map(function (v, i) { return v + c * b[i]; }); }
              for (var k = 0; k < n; k += 1) {
                var k1 = rhs(x), k2 = rhs(add(x, k1, h / 2)), k3 = rhs(add(x, k2, h / 2)), k4 = rhs(add(x, k3, h));
                x = x.map(function (v, i) { return v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]); });
                ys.push(-x[0] + x[1]);
              }
              return ys;
            }
            function at(ys, t) { var u = Math.max(0, Math.min(T, t)) / h, i = Math.min(ys.length - 2, Math.floor(u)); return ys[i] + (ys[i + 1] - ys[i]) * (u - i); }
            return [
              { f: function (t) { if (!tr) { tr = run(1, 0); } return at(tr, t); }, tex: String.raw`$y$ for $r=1$, $w=0$`, color: "X" },
              { f: function (t) { if (!tw) { tw = run(0, 1); } return at(tw, t); }, tex: String.raw`$y$ for $r=0$, $w=1$`, color: "A" },
              { f: function () { return 1; }, tex: String.raw`$1$`, color: "M", dash: true }
            ];
          })(),
          frames: [
            { show: [0, 2], marker: 0, note: String.raw`单位阶跃参考：$y$ 先升到约 $3.8$，再下摆到约 $-16$，最终 $y\to1$。五重极点 $-1$ 衰减慢，增益又大，暂态很剧烈。` },
            { show: [1, 2], marker: 1, note: String.raw`单位阶跃扰动（$r=0$）：输出先被推到约 $8$，然后积分器把它拉回 $0$，扰动被完全抑制。` },
            { show: [0, 1, 2], note: String.raw`考试只要求极点位置和稳态性质；暂态好坏不在题目要求之内。` }
          ]
        }
      }
    }
  ]
});
