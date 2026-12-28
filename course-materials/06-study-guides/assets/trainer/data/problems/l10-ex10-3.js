/* EE7204 Exam Trainer problem: Lecture 10 (Chapter 10), Example 10.3 (Part II, Prof. Su Rong, School of EEE).
   Source: ../01-lecture-notes/10-pole-placement-and-robust-tracking/lecture-10-pole-placement-and-robust-tracking.md
   (slides 19 and 20); solution as on chapter-10-pole-placement-and-robust-tracking.html#embed,
   re-verified with exact arithmetic (tmp/exam-trainer/verify/l10-ex10-3.js). */
TRAINER.add({
  id: "l10-ex10-3",
  slot: "q5",
  order: 80,
  part: "II",
  level: "high",
  levelWhy: String.raw`苏老师（Week 13, 0:50:00）："doesn't mean ... I will only give you the step function"：内模要会处理正弦信号。本例是讲义里唯一一个非阶跃内模（$s^2+4$）的例题，数字都是整数，正是考试的"twist"方向。`,
  levelRef: "exam-focus.html#h-w13",
  title: String.raw`Embedded internal model for a sinusoidal disturbance, $\hat g(s)=\frac1s$`,
  titleZh: String.raw`正弦扰动的内模：把 $s^2+4$ 放进 $A(s)$`,
  source: {
    kind: "lecture", label: "Lecture 10, Example 10.3", short: "Ex 10.3",
    ref: "../../01-lecture-notes/10-pole-placement-and-robust-tracking/lecture-10-pole-placement-and-robust-tracking.md"
  },
  statement: String.raw`<p>Consider the unity-feedback system in Fig. 9.2(b) with $\hat g(s)=1/s$. Design a proper compensator $C(s)=B(s)/A(s)$ so that the system will track asymptotically any step reference input and reject disturbance $w(t)=a\sin(2t+\theta)$ with unknown $a$ and $\theta$.</p>
<figure class="src-fig"><a href="../assets/figures/l10-ex10-3-fig9-2.png" target="_blank" rel="noopener"><img src="../assets/figures/l10-ex10-3-fig9-2.png" width="722" height="185" decoding="async" alt="Figure 9.2: (a) r minus y gives e, which drives B(s)/A(s) and then the internal model 1/phi(s), together forming C(s); w is added at the plant input of g(s), whose output y is fed back. (b) The same loop with C(s) = B(s)/(A-tilde(s) phi(s))."></a><figcaption>Figure 9.2, cropped from the lecture deck (slide 10); this example uses (b)</figcaption></figure>
<p><small>The slide chooses $F(s)=(s+2)(s^2+2s+2)$.</small></p>`,
  idea: String.raw`<p><mark>先列出要消去的不稳定极点，再分配：</mark>阶跃参考的 $0$ 由对象自带的 $\frac1s$ 提供（误差 $\hat e=\frac{AD}{F}\hat r$ 里有 $D$）；正弦扰动的 $\pm j2$ 加在对象输入端，$\hat y_w=\frac{NA}{F}\hat w$ 里没有 $D$，只能由 $A(s)$ 提供。所以 $A=\tilde A_0(s^2+4)$。</p>`,
  route: [
    String.raw`$\hat r=\frac as$：$0$ 已在 $D=s$ 里；$\hat w$ 的极点 $\pm j2$：$A=\tilde A_0(s^2+4)$`,
    String.raw`$\tilde D=D(s^2+4)=s^3+4s$，未知量 $\tilde A_0,B_0,B_1,B_2$`,
    String.raw`$\tilde A_0(s^3+4s)+B_2s^2+B_1s+B_0=s^3+4s^2+6s+4$`,
    String.raw`$C=\frac{4s^2+2s+4}{s^2+4}$，写出 $\hat y_w$、$\hat e$ 的抵消`
  ],
  time: String.raw`作为考题约 15 分、25 分钟。方程只有 4 个，分数在内模的选择和理由上。`,
  notes: [
    String.raw`讲义第 20 页的解 $[\tilde A_0\ B_0\ B_1\ B_2]=[1\ \ 4\ \ 2\ \ 4]$ 与精确计算一致。`,
    String.raw`本例在讲义中没有课堂录音的讲解（Week 12 的 0:14 to 1:01 没有字幕），所以不加"课上讲过"标记。`
  ],
  kps: ["q5-internal-model", "q5-embed", "q5-dioph", "q5-coef-match", "q5-track-tf", "q5-proper"],
  steps: [
    {
      id: "s1", method: "d1", must: true,
      title: String.raw`Which unstable poles, and where they go`,
      short: "定内模并分配",
      math: String.raw`$$\hat r=\frac{a}{s}:\ 0,\qquad \hat w=\frac{N_w(s)}{s^2+4}:\ \pm j2$$
$$\hat e=\frac{AD}{F}\hat r\ \ (D=s\ \text{supplies}\ 0),\qquad \hat y_w=\frac{NA}{F}\hat w\ \Rightarrow\ A(s)=\tilde A_0\,(s^2+4)$$`,
      why: String.raw`<p>$\sin(2t+\theta)$ 的拉氏变换分母是 <mark>$s^2+\omega_0^2=s^2+4$</mark>（$\omega_0$ 要平方）。扰动在对象输入端，它的不稳定极点<b>必须</b>放进 $A$；参考的 $0$ 对象已经有了，不必再加。</p>`,
      deep: String.raw`<p>单位反馈 $C=\frac BA$：$\hat e=\frac{AD}{F}\hat r$，$\hat y_w=\frac{G}{1+CG}\hat w=\frac{NA}{AD+BN}\hat w=\frac{NA}{F}\hat w$。</p>
<p>$D=s$ 已消去 $\hat r$ 的 $\frac1s$。$\hat y_w$ 的分子没有 $D$，所以 $s^2+4$ 只能来自 $A$。条件：$\pm j2$ 不是对象零点（$N=1$ 无零点）。</p>
<p>若扰动还有常值部分 $b+c\sin(2t+d)$，就要 $A$ 含 $s(s^2+4)$：对象的积分器对输入端的常值扰动没有用。</p>`,
      trap: String.raw`<p>$\omega_0=2$ 时内模是 $s^2+4$，不是 $s^2+2$。也不要再给 $A$ 加因子 $s$：参考的 $0$ 已由对象提供，多加一阶只会提高次数。</p>`,
      kps: ["q5-internal-model", "q5-embed"]
    },
    {
      id: "s2", method: "d3",
      title: String.raw`Degrees and unknowns`,
      short: "定次数",
      math: String.raw`$$A=\tilde A_0(s^2+4),\quad B=B_2s^2+B_1s+B_0,\qquad \tilde D=D(s^2+4)=s^3+4s$$
$$\deg F=\deg A+\deg D=3,\qquad 4\ \text{unknowns},\ 4\ \text{equations}$$`,
      why: String.raw`<p>$\deg B\le\deg A=2$ 保证 $C$ 真有理。<mark>未知量 4 个，$F$ 的系数 4 个</mark>，所以需要 3 个期望极点。</p>`,
      deep: String.raw`<p>一般规律：$\deg\tilde A=n-1=0$，$\deg B=n-1+\deg\phi_c=2$，$\deg F=2n-1+\deg\phi_c=3$（$n=1$，$\phi_c=s^2+4$）。</p>`,
      kps: ["q5-embed", "q5-proper"]
    },
    {
      id: "s3", method: "d2", must: true,
      title: String.raw`Diophantine equation`,
      short: "丢番图方程",
      math: String.raw`$$\tilde A_0\,(s^3+4s)+B_2s^2+B_1s+B_0=F(s)$$
$$F(s)=(s+2)(s^2+2s+2)=s^3+4s^2+6s+4$$`,
      why: String.raw`<p>把 $s^2+4$ 并进对象分母，<mark>$\tilde A\tilde D+BN=F$</mark>，形式上就是普通的丢番图方程。$F$ 的根 $-2$、$-1\pm j$。</p>`,
      kps: ["q5-dioph"],
      anim: {
        type: "splane",
        title: String.raw`对象积分器、内模 $\pm j2$、闭环极点`,
        params: {
          re: [-3, 1.5], im: [-2.6, 2.6],
          frames: [
            { poles: [[0, 0]], marks: [[0, 0, "plant 1/s"]], note: String.raw`对象 $\frac1s$：原点一个极点，它对阶跃参考就是内模。` },
            { poles: [[0, 0], [0, 2, "new"], [0, -2, "new"]], marks: [[0, 2, "+j2"]], note: String.raw`补偿器分母 $s^2+4$：虚轴上 $\pm j2$ 两个极点，正好是扰动 $\sin(2t+\theta)$ 的内模。` },
            { poles: [[0, 0], [0, 2, "new"], [0, -2, "new"]], zeros: [[-0.25, 0.968], [-0.25, -0.968]], note: String.raw`补偿器零点：$4s^2+2s+4=0$，$s=-\frac14\pm j\frac{\sqrt{15}}{4}$。` },
            { poles: [[-2, 0], [-1, 1], [-1, -1]], zeros: [[-0.25, 0.968], [-0.25, -0.968]], note: String.raw`闭环极点 $-2$、$-1\pm j$：$F=(s+2)(s^2+2s+2)$。` }
          ]
        }
      }
    },
    {
      id: "s4", method: "d4", must: true,
      title: String.raw`Match the coefficients`,
      short: "比较系数",
      math: String.raw`$$s^3:\ \tilde A_0=1\qquad s^2:\ B_2=4\qquad s^1:\ 4\tilde A_0+B_1=6\ \Rightarrow\ B_1=2\qquad s^0:\ B_0=4$$`,
      why: String.raw`<p>$\tilde D=s^3+4s$ 只有奇次项，<mark>每个方程只含一个新未知量</mark>，从上到下直接读出。</p>`,
      deep: String.raw`<p>讲义的矩阵形式：$[\tilde A_0\ B_0\ B_1\ B_2]\bm{0&4&0&1\\1&0&0&0\\0&1&0&0\\0&0&1&0}=[4\ 6\ 4\ 1]$，第 $k$ 列是 $s^k$ 的方程，解为 $[1\ 4\ 2\ 4]$。</p>`,
      kps: ["q5-coef-match"],
      anim: {
        type: "derive",
        title: String.raw`四个方程，自上而下`,
        params: {
          frames: [
            { tex: String.raw`$$\cA{\tilde A_0}s^3+\cB{B_2}s^2+(4\cA{\tilde A_0}+\cB{B_1})s+\cB{B_0}=s^3+4s^2+6s+4$$`, note: String.raw`左边展开：$\tilde D=s^3+4s$ 只贡献 $s^3$ 和 $s^1$。` },
            { tex: String.raw`$$\cA{\tilde A_0=1},\qquad \cB{B_2=4}$$`, note: String.raw`$s^3$ 和 $s^2$ 各只含一个未知量。` },
            { tex: String.raw`$$4\cdot1+\cB{B_1}=6\ \Rightarrow\ \cB{B_1=2},\qquad \cB{B_0=4}$$`, note: String.raw`$s^1$ 用上 $\tilde A_0=1$；常数项 $B_0=F(0)=4$。` },
            { tex: String.raw`$$C(s)=\frac{B(s)}{A(s)}=\frac{4s^2+2s+4}{s^2+4}$$`, note: String.raw`组装。分母就是扰动的内模。` }
          ]
        }
      }
    },
    {
      id: "s5", method: "d4", result: true,
      title: String.raw`The compensator`,
      short: "$C(s)$",
      math: String.raw`$$C(s)=\frac{4s^2+2s+4}{s^2+4}$$`,
      why: String.raw`<p>$\deg B=\deg A=2$：<mark>真有理，但不严格真</mark>（有直通项 4）。这是把内模并入 $A$ 的一般特点。</p>`,
      kps: ["q5-proper", "q5-embed"]
    },
    {
      id: "s6", method: "d5", must: true,
      title: String.raw`Tracking and rejection`,
      short: "跟踪与抑制",
      math: String.raw`$$\hat y_w=\frac{NA}{F}\hat w=\frac{s^2+4}{F}\cdot\frac{N_w}{s^2+4}=\frac{N_w}{F}\ \Rightarrow\ y_w(t)\to0$$
$$\hat e=\frac{AD}{F}\hat r=\frac{(s^2+4)\,s}{F}\cdot\frac as=\frac{a\,(s^2+4)}{F}\ \Rightarrow\ e(t)\to0$$`,
      why: String.raw`<p>$A$ 中的 $s^2+4$ <mark>消去扰动的 $\pm j2$</mark>，$D$ 中的 $s$ 消去参考的 $0$，剩下的极点都是 $F$ 的稳定根。</p>`,
      deep: String.raw`<p>对比：若只用比例控制 $C=3$（闭环 $s+3$），阶跃照样能跟踪（对象有积分器），但 $\hat y_w=\frac{1}{s+3}\hat w$，稳态是幅值 $\frac{a}{|j2+3|}=\frac{a}{\sqrt{13}}\approx0.28a$ 的正弦，永远不消失。</p>
<p>这个设计不能抑制输入端的<b>阶跃</b>扰动：$\lim_{s\to0}s\cdot\frac{s^2+4}{F}\cdot\frac{w_0}{s}=\frac{4}{4}w_0=w_0\neq0$。</p>`,
      check: String.raw`<p>$F=A D+BN=(s^2+4)s+4s^2+2s+4=s^3+4s^2+6s+4$。✓</p>`,
      kps: ["q5-track-tf"],
      anim: {
        type: "plot",
        title: String.raw`阶跃参考 $r=1$ 加正弦扰动 $w=\sin(2t+0.6)$`,
        params: {
          t: [0, 12], y: [-0.2, 1.5], yticks: [0, 1],
          curves: (function () {
            var h = 0.01, T = 12, th = 0.6, ta = null, tb = null;
            function run(rhs, x0) {
              var x = x0.slice(), ys = [x[0]], n = Math.round(T / h);
              function add(a, b, c) { return a.map(function (v, i) { return v + c * b[i]; }); }
              for (var k = 0; k < n; k += 1) {
                var t = k * h;
                var k1 = rhs(t, x), k2 = rhs(t + h / 2, add(x, k1, h / 2)), k3 = rhs(t + h / 2, add(x, k2, h / 2)), k4 = rhs(t + h, add(x, k3, h));
                x = x.map(function (v, i) { return v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]); });
                ys.push(x[0]);
              }
              return ys;
            }
            function at(ys, t) { var u = Math.max(0, Math.min(T, t)) / h, i = Math.min(ys.length - 2, Math.floor(u)); return ys[i] + (ys[i + 1] - ys[i]) * (u - i); }
            function ya(t) {
              if (!ta) { ta = run(function (s, X) { var e = 1 - X[0], w = Math.sin(2 * s + th); return [4 * e - 12 * X[1] + 2 * X[2] + w, X[2], -4 * X[1] + e]; }, [0, 0, 0]); }
              return at(ta, t);
            }
            function yb(t) {
              if (!tb) { tb = run(function (s, X) { return [3 * (1 - X[0]) + Math.sin(2 * s + th)]; }, [0]); }
              return at(tb, t);
            }
            return [
              { f: ya, tex: String.raw`$y$, $C=\frac{4s^2+2s+4}{s^2+4}$`, color: "X" },
              { f: yb, tex: String.raw`$y$, $C=3$ (no internal model)`, color: "A" },
              { f: function () { return 1; }, tex: String.raw`$r=1$`, color: "M", dash: true }
            ];
          })(),
          frames: [
            { show: [0, 2], marker: 0, note: String.raw`含内模 $s^2+4$ 的设计：约 6 秒后 $y$ 稳定在 $1$，正弦扰动被完全抑制。` },
            { show: [0, 1, 2], marker: 1, note: String.raw`对照：比例控制 $C=3$ 也能跟踪阶跃，但输出一直带着幅值约 $0.28$ 的正弦波：回路里没有扰动的内模。` },
            { show: [0, 2], marker: 0, note: String.raw`含内模时 $t\ge6$ 后误差小于 $0.02$ 并继续衰减：$\hat y_w=\frac{N_w}{F}$ 的极点只有 $-2$、$-1\pm j$。` }
          ]
        }
      }
    },
    {
      id: "s7", method: "d8",
      title: String.raw`Why not the series form of Theorem 10.3?`,
      short: "与串联内模比较",
      math: String.raw`$$\begin{aligned}&\text{series, } \phi=s(s^2+4): && \tilde n=4,\ \ \deg C=6,\ \ \deg F=7\\ &\text{series, } \phi=s^2+4: && \tilde n=3,\ \ \deg C=4,\ \ \deg F=5\\ &\text{embedded in } A: && \deg C=2,\ \ \deg F=3\end{aligned}$$`,
      why: String.raw`<p>定理 10.3 的串联形式 $C=\frac{B}{A\phi}$ 总要再加 $\deg A=\tilde n-1$ 阶。<mark>把 $s^2+4$ 并入 $A$，并利用对象自带的积分器</mark>，补偿器只要 2 阶，闭环只要 3 个极点。</p>`,
      deep: String.raw`<p>按定理字面取 $\phi=s(s^2+4)$（参考和扰动全部不稳定极点的最小公分母）：$\tilde D=D\phi=s^2(s^2+4)$ 是 4 次，$\deg A=\deg B=3$，$C$ 的分母 $A\phi$ 是 6 次，$F$ 是 7 次。</p>
<p>注意到对象已有 $s$，串联 $\phi=s^2+4$ 就够：$\tilde D=s(s^2+4)$ 是 3 次，$\deg A=\deg B=2$，$C$ 的分母 4 次，$F$ 5 次。</p>
<p>并入 $A$（本例）：$C$ 的分母就是 $s^2+4$，2 次。代价是 $C$ 只真有理，不严格真。</p>`,
      kps: ["q5-embed"]
    }
  ]
});
