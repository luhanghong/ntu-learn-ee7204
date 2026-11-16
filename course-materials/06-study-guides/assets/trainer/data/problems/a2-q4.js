/* EE7204 Exam Trainer problem: Assignment 2 Q4 (Part II, Prof. Su Rong, School of EEE).
   Source: ../04-assignments/02-assignment-2/assignment-02.md (question text); self-written
   solution, every number checked with exact arithmetic. */
TRAINER.add({
  id: "a2-q4",
  slot: "q5",
  order: 40,
  part: "II",
  level: "high",
  levelWhy: String.raw`苏老师（Week 10, 2:00:52）：鲁棒跟踪"very important. It appears almost every time in a final exam"；exam-focus 把第 9 章带积分作用的状态空间设计列为 Q5 必须掌握的另一种形式（Week 10, 2:55:04）。往年三份期末都用传递函数形式出题，所以定为高频而不是核心。`,
  levelRef: "exam-focus.html#h-robust",
  title: String.raw`State feedback with integral action: $\mathbf{k}$ and $k_a$`,
  titleZh: String.raw`带积分作用的状态反馈：求 $\mathbf{k}$、$k_a$`,
  source: {
    kind: "assignment", label: "Assignment 2 Q4", short: "A2 Q4",
    ref: "../04-assignments/02-assignment-2/assignment-02.md"
  },
  statement: String.raw`<p>Given an SISO system shown below, where $A=\bm{-2 & 3\\ 2 & 4}$, $B=\bm{1\\ 1}$ and $c=\bm{1 & 1}$, design feedback $k=\bm{k & k_a}$ to reject a constant disturbance w and asymptotically track a step reference r.</p>
<p><small>Figure (block diagram): $r$ enters a summing junction (sign $+$ on $r$, sign $-$ on the feedback $y$ from below); its output $\dot x_a$ goes to block $\frac1s$, whose output $x_a$ goes to block $k_a$, whose output is $v$. $v$ enters a second summing junction, whose other input is the output of block $\mathbf{k}$; its output $u$ enters a third summing junction together with $w$; its output $\bar u$ goes to block $\mathbf{b}$, then to the integrator with output $\mathbf{x}$; $\mathbf{x}$ goes to block $\mathbf{c}$ with output $y$, and branches down to block $\mathbf{A}$ and to block $\mathbf{k}$.</small></p>`,
  idea: String.raw`<p><mark>把积分器状态 $x_a$ 并进来，就是一个普通的 3 阶单输入极点配置问题</mark>：$u=[\,\mathbf k\ \ k_a\,]\bar x$。写出增广对 $(\bar A,\bar b)$，用 Ackermann 公式一次求出三个增益。</p>
<p>跟踪和抗扰不用传递函数：闭环稳定时，常值 $r$、$w$ 下状态趋于平衡点，而平衡点处 $\dot x_a=r-y=0$，所以 $y=r$，与 $w$ 无关。</p>`,
  route: [
    String.raw`增广对 $\bar A=\bm{A&0\\-c&0}$，$\bar b=\bm{b\\0}$`,
    String.raw`$\det\bar{\mathcal C}=-15\ne0$：三个极点可以任意配置`,
    String.raw`自选极点 $-3,\ -1\pm j$，$\phi(s)=s^3+5s^2+8s+6$`,
    String.raw`Ackermann：$[\,\mathbf k\ \ k_a\,]=-q\,\phi(\bar A)=[-2\ \ {-5}\ \ 2]$`,
    String.raw`平衡点论证：$\dot x_a=0\Rightarrow y=r$`
  ],
  time: String.raw`作为期末大题约 20 分、30 分钟：增广和能控性 8 分钟，Ackermann 12 分钟，跟踪论证 5 分钟。`,
  notes: [
    String.raw`题目没有给闭环极点，这里自选 $-3,\ -1\pm j$，得到较小的整数增益。换一组极点增益随之改变，卷面上要写明是自选的。`,
    String.raw`原题笔误照印："$k=[k\ \ k_a]$"用 $k$ 同时表示整个增益和状态部分，这里状态部分写成 $\mathbf{k}$；正文叫输入矩阵 $B$，方框图标为 $\mathbf{b}$。`,
    String.raw`方框图读作 $\dot x_a=r-y$，$u=\mathbf{k}x+k_ax_a$，$\bar u=u+w$，$\dot x=Ax+b\bar u$，$y=cx$（题面没有印这些方程）。符号约定是加号，所以 Ackermann 公式前要加负号。`,
    String.raw`Week 10, 2:21 的"先检查"在字幕里是"open loop ... stable"；从下一句（"then I can certainly design state feedback control to move my poles to any location"）看，指的可能是增广系统的能控性。`
  ],
  kps: ["q5-integral", "q5-aug-ctrb", "q5-sign", "q5-state-fb"],
  steps: [
    {
      id: "s1", method: "d7", must: true,
      title: "Augmented pair",
      short: "增广对 $(\\bar A,\\bar b)$",
      math: String.raw`$$\bar x=\bm{x\\ x_a}:\qquad \dot{\bar x}=\underbrace{\bm{-2 & 3 & 0\\ 2 & 4 & 0\\ -1 & -1 & 0}}_{\bar A}\bar x+\underbrace{\bm{1\\ 1\\ 0}}_{\bar b}(u+w)+\bm{0\\ 0\\ 1}r$$
$$u=\bar k\bar x,\qquad \bar k=\bm{\mathbf k & k_a}$$`,
      why: String.raw`<p>$\dot x_a=r-y=r-cx$ 是第三个状态方程。<mark>三个增益合成一个行向量 $\bar k$</mark>，问题变成单输入状态反馈，闭环矩阵 $\bar A+\bar b\bar k$。</p>`,
      trap: String.raw`<p>方框图里是加号 $u=\mathbf kx+k_ax_a$，不是 9.1 节的 $u=r-kx$。符号写反，增益全部变号。</p>`,
      kps: ["q5-integral", "q5-sign"]
    },
    {
      id: "s2", method: "d7", must: true,
      title: "Controllability of the augmented pair",
      short: "$\\det\\bar{\\mathcal C}=-15$",
      math: String.raw`$$\bar{\mathcal C}=\bm{\bar b & \bar A\bar b & \bar A^2\bar b}=\bm{1 & 1 & 16\\ 1 & 6 & 26\\ 0 & -2 & -7},\qquad \det\bar{\mathcal C}=-15\ne0$$`,
      why: String.raw`<p><mark>增广对能控，三个闭环极点就可以任意配置</mark>。苏老师（Week 10, 2:21）说考试时要先做检查，所以这一步写在设计之前。</p>`,
      deep: String.raw`<p>与定理 9.5 一致：$\det[b\ \ Ab]=5\ne0$，且 $\hat g(s)=\frac{2s+3}{s^2-2s-14}$ 在 $s=0$ 没有零点。两者之积 $5\cdot3=15$ 正是上面行列式的绝对值。</p>`,
      trap: String.raw`<p>只检查 $(A,b)$ 能控不够：若对象在原点有零点，积分器被对消，增广对不能控。</p>`,
      pre: ["tf"],
      kps: ["q5-aug-ctrb"]
    },
    {
      id: "s3", method: "d3",
      title: "Choose the closed-loop poles",
      short: "自选极点",
      math: String.raw`$$\text{poles (chosen)}:\ -3,\ -1\pm j,\qquad \phi(s)=(s+3)(s^2+2s+2)=s^3+5s^2+8s+6$$`,
      why: String.raw`<p>题目没给极点，<mark>任选一组稳定极点并写明"chosen"</mark>。苏老师（Week 10, 2:24）说考试中期望极点可以自己选。这一组给出的增益小，而且是整数。</p>`,
      kps: ["q5-state-fb"]
    },
    {
      id: "s4", method: "d4", must: true,
      title: String.raw`Last row of $\bar{\mathcal C}^{-1}$`,
      short: "$q\\bar{\\mathcal C}=[0\\ 0\\ 1]$",
      math: String.raw`$$q\bar b=0,\quad q\bar A\bar b=0,\quad q\bar A^2\bar b=1\ \Rightarrow\ q=\bm{\tfrac{2}{15} & -\tfrac{2}{15} & -\tfrac13}$$
$$q\bar A=\bm{-\tfrac15 & \tfrac15 & 0},\qquad q\bar A^2=\bm{\tfrac45 & \tfrac15 & 0},\qquad q\bar A^3=\bm{-\tfrac65 & \tfrac{16}5 & 0}$$`,
      why: String.raw`<p>Ackermann 公式只需要 $\bar{\mathcal C}^{-1}$ 的最后一行。<mark>解三个方程得到 $q$，再逐次右乘 $\bar A$</mark>，全程只算行向量，不求整个逆矩阵。</p>`,
      deep: String.raw`<p>第一个方程给 $q=[p\ \ {-p}\ \ \rho]$；第二个 $p-6p-2\rho=0$，$\rho=-\frac52p$；第三个 $16p-26p-7\rho=\frac{15}{2}p=1$，$p=\frac{2}{15}$。</p>`,
      kps: ["q5-state-fb"]
    },
    {
      id: "s5", method: "d4", must: true, result: true,
      title: "The gains",
      short: "$\\mathbf{k}$、$k_a$",
      math: String.raw`$$\bar k=-q\,\phi(\bar A)=-\big(q\bar A^3+5q\bar A^2+8q\bar A+6q\big)=-\bm{2 & 5 & -2}$$
$$\mathbf k=\bm{-2 & -5},\qquad k_a=2:\qquad u=-2x_1-5x_2+2x_a,\quad \dot x_a=r-y$$`,
      why: String.raw`<p>加号约定下 $\bar A+\bar b\bar k$ 的特征多项式要等于 $\phi$，所以<mark>比标准 Ackermann 公式多一个负号</mark>。三个增益一次得到。</p>`,
      check: String.raw`<p>$\bar A+\bar b\bar k=\bm{-4&-2&2\\0&-1&2\\-1&-1&0}$：迹 $-5$；$\det(sI-\bar A-\bar b\bar k)=s^3+5s^2+8s+6$。✓</p>`,
      kps: ["q5-integral", "q5-state-fb"]
    },
    {
      id: "s6", method: "d5", must: true, result: true,
      title: "Tracking and rejection at the equilibrium",
      short: "$\\dot x_a=0\\Rightarrow y=r$",
      math: String.raw`$$r,\,w\ \text{constant, closed loop stable}\ \Rightarrow\ \bar x(t)\to\bar x_\infty,\qquad 0=\dot x_a=r-y_\infty\ \Rightarrow\ y_\infty=r$$
$$\bar x_\infty=\bm{-\frac r3\\[2pt] \frac{4r}3\\[2pt] \frac{2r}3-\frac w2}$$`,
      why: String.raw`<p>稳定的线性系统在常值输入下趋于平衡点。<mark>积分器只有在输入 $r-y$ 为零时才能停下来</mark>，所以误差必为零。扰动 $w$ 只改变 $x_a$ 的终值，不改变 $x_1$、$x_2$。</p>`,
      deep: String.raw`<p>论证只用到"闭环稳定"，没有用到参数的精确值：$A$、$b$、$c$ 有小误差时结论不变，这就是"鲁棒"。</p>
<p>传递函数核对：$T_{yr}(s)=\frac{2(2s+3)}{(s+3)(s^2+2s+2)}$，$T_{yr}(0)=1$；$T_{yw}(s)=\frac{s(2s+3)}{(s+3)(s^2+2s+2)}$，$T_{yw}(0)=0$。</p>`,
      check: String.raw`<p>$y_\infty=-\frac r3+\frac{4r}3=r$。✓ 稳态控制量 $u_\infty=-\frac{14}3r-w$，其中 $-w$ 恰好抵消扰动。</p>`,
      kps: ["q5-integral", "q5-fvt"],
      anim: {
        type: "plot",
        title: String.raw`阶跃参考 $r=1$，$t=6$ 加常值扰动 $w=1$`,
        params: {
          t: [0, 12], y: [-0.1, 1.6], yticks: [0, 1],
          curves: (function () {
            var h = 0.01, T = 12, kw = 600, tab = null;
            function build() {
              var x = [0, 0, 0], n = Math.round(T / h);
              function rhs(X, w) { return [-4 * X[0] - 2 * X[1] + 2 * X[2] + w, -X[1] + 2 * X[2] + w, 1 - X[0] - X[1]]; }
              function add(a, b, c) { return a.map(function (v, i) { return v + c * b[i]; }); }
              tab = [0];
              for (var k = 0; k < n; k += 1) {
                var w = k >= kw ? 1 : 0;
                var k1 = rhs(x, w), k2 = rhs(add(x, k1, h / 2), w), k3 = rhs(add(x, k2, h / 2), w), k4 = rhs(add(x, k3, h), w);
                x = x.map(function (v, i) { return v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]); });
                tab.push(x[0] + x[1]);
              }
            }
            return [
              { f: function (t) { if (!tab) { build(); } var u = Math.max(0, Math.min(T, t)) / h, i = Math.min(tab.length - 2, Math.floor(u)); return tab[i] + (tab[i + 1] - tab[i]) * (u - i); }, tex: String.raw`$y(t)$`, color: "X" },
              { f: function () { return 1; }, tex: String.raw`$r=1$`, color: "M", dash: true },
              { f: function (t) { return t >= 6 ? 1 : 0; }, tex: String.raw`$w$`, color: "A", dash: true }
            ];
          })(),
          frames: [
            { show: [0, 1], marker: 0, note: String.raw`闭环极点 $-3,\ -1\pm j$：$y$ 约 3 秒进入稳态 $r=1$，超调约 $8\%$。` },
            { show: [0, 1, 2], note: String.raw`$t=6$ 加入常值扰动 $w=1$：输出先被推高（约 $1.42$），积分器 $x_a$ 累积误差，把 $y$ 拉回 $1$。` },
            { show: [0, 1], marker: 0, note: String.raw`稳态 $\dot x_a=0$ 迫使 $y(\infty)=r=1$：扰动的大小不影响终值。` }
          ]
        }
      }
    }
  ]
});
