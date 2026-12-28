/* EE7204 Exam Trainer problem: Lecture 9 (Chapter 9), Example 9.3, the worked tracking example
   of slides 30 to 32 (Part II, Prof. Su Rong, School of EEE).
   Source: ../01-lecture-notes/09-state-feedback-and-state-estimation/lecture-09-state-feedback-and-state-estimation.md;
   solution as on chapter-09-state-feedback-and-state-estimation.html#track (corrected), re-verified with
   exact arithmetic (tmp/exam-trainer/verify/l09-ex9-3.js). */
TRAINER.add({
  id: "l09-ex9-3",
  slot: "q5",
  order: 60,
  part: "II",
  level: "high",
  levelWhy: String.raw`带积分作用的跟踪设计，苏老师说"appears almost every time in a final exam"（Week 10, 2:00:52）；本例在课上用直接比较系数法讲过，并说考试时期望极点可以自选（Week 10, 2:20 to 2:24）。`,
  levelRef: "exam-focus.html#h-brute",
  title: String.raw`Tracking with integral action for $G(s)=\frac{s-1}{(s+3)(s+5)}$`,
  titleZh: String.raw`积分作用跟踪设计（例 9.3，讲义已改正）`,
  source: {
    kind: "lecture", label: "Lecture 9, Example 9.3", short: "Ex 9.3",
    ref: "../../01-lecture-notes/09-state-feedback-and-state-estimation/lecture-09-state-feedback-and-state-estimation.md"
  },
  badges: [{ kind: "class", text: "苏老师课上讲过：Week 10, 2:16 to 2:33" }],
  statement: String.raw`<p>Consider a system described by $\hat y(s)=G(s)\hat u(s)+\hat w(s)$, where $\hat u(s)$ is the control input and $\hat w(s)$ is the disturbance input,</p>
$$G(s)=\frac{s-1}{(s+3)(s+5)}$$
<ol class="parts">
<li>(a) Construct a minimal realization for $G(s)$.</li>
<li>(b) Suppose that the state variable in (a) can be measured. Design a feedback controller so that the closed-loop output $y(t)$ asymptotically tracks any step reference input $r(t)$ in the presence of unknown step disturbance $w(t)$, and closed-loop system has all its poles to the left of $s=-1$.</li>
</ol>`,
  idea: String.raw`<p><mark>"Track any step in the presence of unknown step disturbance"加上"state can be measured"：第 9 章的积分作用设计。</mark>先用能控标准形实现 $G$，再写增广系统，展开 3 阶闭环多项式，选三个在 $-1$ 左边的极点（讲义取 $(s+2)^3$），比较系数。</p>
<p>注意本例扰动加在<b>输出端</b>（$y=cx+w$），积分器的输入是 $r-y=-cx+r-w$。</p>`,
  route: [
    String.raw`(a) $G=\frac{s-1}{s^2+8s+15}$ 的能控标准形，阶数 2 即最小`,
    String.raw`(b) 检查：能控，$N(0)=-1\neq0$`,
    String.raw`$A_c=\bm{A+bK & bk_a\\ -c & 0}$，小心展开 $\det(sI-A_c)$`,
    String.raw`$(s+2)^3$ 比较系数：$k_1=-5$，$k_2=2$，$k_a=-8$`,
    String.raw`验证 $\hat g_{yr}(0)=1$，$T_{yw}(0)=0$`
  ],
  time: String.raw`作为考题约 20 分、35 分钟。行列式展开最容易出错（讲义本身就在这里出错），留 10 分钟。`,
  notes: [
    String.raw`讲义第 32 页展开 $|sI-A_c|$ 时漏了一个符号，写成 $(15-k_1-k_a)s$，并给出 $k_1=11$；正确的是 $(15-k_1+k_a)s$，$k_1=-5$（$k_2=2$、$k_a=-8$ 无误）。用 $k_1=11$ 得到 $s^3+6s^2-4s+8$，不稳定。课上苏老师也说"there's a typo here somewhere"（Week 10, 2:22）。`,
    String.raw`题目只要求极点在 $s=-1$ 左边；讲义和课上都取 $(s+2)^3$。苏老师补充：考试中可以自选，例如 $-2,-3,-4$。`,
    String.raw`本例的课堂讲解即 Week 10 README 中的"worked tracking example (p. 31 to 32)"，与例 9.3 是同一道题。`,
    String.raw`Week 10, 2:21 的"先检查"在字幕里是"open loop ... stable"；从下一句看，指的可能是增广系统的能控性。`
  ],
  kps: ["q5-ccf", "q5-integral", "q5-aug-ctrb", "q5-coef-match", "q5-fvt", "q5-sign", "q5-low-order-stab"],
  steps: [
    {
      id: "s1", part: "(a)", method: "d1", result: true,
      title: String.raw`Minimal realization`,
      short: "能控标准形",
      math: String.raw`$$G(s)=\frac{s-1}{s^2+8s+15}:\qquad \dot x=\bm{0 & 1\\ -15 & -8}x+\bm{0\\ 1}u,\qquad y=\bm{-1 & 1}x+w$$`,
      why: String.raw`<p>分子分母互质（零点 $1$，极点 $-3,-5$），<mark>2 阶的能控标准形就是最小实现</mark>。扰动直接加在输出上。</p>`,
      deep: String.raw`<p>$\frac{\beta_1s+\beta_2}{s^2+\alpha_1s+\alpha_2}$ 的能控标准形：$A=\bm{0&1\\-\alpha_2&-\alpha_1}$，$b=\bm{0\\1}$，$c=[\beta_2\ \ \beta_1]$。这里 $\alpha_1=8$、$\alpha_2=15$、$\beta_1=1$、$\beta_2=-1$。</p>
<p>它能控（标准形必能控）且能观（互质），所以是最小实现。</p>`,
      kps: ["q5-ccf"]
    },
    {
      id: "s2", part: "(b)", method: "d7", must: true,
      title: String.raw`Check and augment`,
      short: "检查并增广",
      math: String.raw`$$N(0)=-1\neq0,\ (A,b)\ \text{controllable}\ \Rightarrow\ \text{augmented pair controllable (Theorem 9.5)}$$
$$\dot x_a=r-y=-cx+r-w,\qquad u=Kx+k_ax_a,\quad K=\bm{k_1 & k_2}$$`,
      why: String.raw`<p><mark>先写定理 9.5 的检查</mark>：能控且对象在原点没有零点，三个闭环极点才能任意配置。课上苏老师说考试时要先做检查（Week 10, 2:21）。</p>`,
      deep: String.raw`<p>若对象在 $s=0$ 有零点，它会和积分器 $\frac1s$ 对消，增广系统失去能控性。本例零点是 $1$，没有问题。</p>
<p>控制律按 9.2.1 节是加号 $u=Kx+k_ax_a$，闭环左上块是 $A+bK$。</p>`,
      kps: ["q5-aug-ctrb", "q5-sign"]
    },
    {
      id: "s3", part: "(b)", method: "d7",
      title: String.raw`Closed-loop matrix`,
      short: "闭环矩阵 $A_c$",
      math: String.raw`$$\bm{\dot x\\ \dot x_a}=A_c\bm{x\\ x_a}+\bm{0\\ 1}r+\bm{0\\ -1}w,\qquad A_c=\bm{A+bK & bk_a\\ -c & 0}=\bm{0 & 1 & 0\\ -15+k_1 & -8+k_2 & k_a\\ 1 & -1 & 0}$$`,
      why: String.raw`<p>$b=[0\ \ 1]^T$，<mark>$K$ 和 $k_a$ 只出现在第 2 行</mark>；最后一行是 $-c=[1\ \ {-1}]$。扰动从输出进入积分器，所以 $w$ 的列是 $[0\ \ 0\ \ {-1}]^T$（写成分块形式 $\bm{0\\ -1}$）。</p>`,
      kps: ["q5-integral"],
      anim: {
        type: "splane",
        title: String.raw`对象极点、积分器、闭环三重极点`,
        params: {
          re: [-6, 2], im: [-1.5, 1.5],
          frames: [
            { poles: [[-3, 0], [-5, 0]], zeros: [[1, 0]], note: String.raw`对象极点 $-3,-5$，零点 $1$（右半平面零点不影响能控性，只要不在原点）。` },
            { poles: [[-3, 0], [-5, 0], [0, 0, "new"]], zeros: [[1, 0]], marks: [[0, 0, "1/s"]], note: String.raw`积分器给原点一个极点：增广系统 3 阶。` },
            { poles: [[-2, 0], [-2, 0], [-2, 0]], zeros: [[1, 0]], marks: [[-2, 0, "x3"], [-1, 0, "s=-1"]], note: String.raw`$K=[-5\ \ 2]$、$k_a=-8$：三个极点都到 $-2$，在 $s=-1$ 的左边，满足要求。` }
          ]
        }
      }
    },
    {
      id: "s4", part: "(b)", method: "d2", must: true,
      title: String.raw`Characteristic polynomial, carefully`,
      short: "小心展开 $\\det(sI-A_c)$",
      math: String.raw`$$sI-A_c=\bm{s & -1 & 0\\ 15-k_1 & s+8-k_2 & -k_a\\ -1 & 1 & s}$$
$$\begin{aligned}\Delta_f(s)&=s\big[s(s+8-k_2)+k_a\big]+\big[(15-k_1)s-k_a\big]\\ &=s^3+(8-k_2)s^2+(15-k_1+k_a)s-k_a\end{aligned}$$`,
      why: String.raw`<p>沿第 1 行展开。<mark>$(1,1)$ 余子式是 $s(s+8-k_2)-(-k_a)(1)=s(s+8-k_2)+k_a$</mark>：讲义正是在这里把 $+k_a$ 写成了 $-k_a$。</p>`,
      deep: String.raw`<p>$(1,1)$ 元 $s$ 乘余子式 $\begin{vmatrix}s+8-k_2 & -k_a\\ 1 & s\end{vmatrix}=s(s+8-k_2)+k_a$。</p>
<p>$(1,2)$ 元 $-1$ 乘代数余子式 $-\begin{vmatrix}15-k_1 & -k_a\\ -1 & s\end{vmatrix}=-\big[(15-k_1)s-k_a\big]$，两个负号相乘得 $+\big[(15-k_1)s-k_a\big]$。</p>
<p>交叉验算：$\bar D=\det(sI-A-bK)=s^2+(8-k_2)s+(15-k_1)$，$N=s-1$，$s\bar D+k_aN$ 给出同一个多项式。</p>`,
      trap: String.raw`<p>讲义的符号错误：$(15-k_1-k_a)s$。考试时用 $s\bar D+k_aN$ 交叉验算一次，就能发现这种错误。</p>`,
      pre: ["det-expand"],
      kps: ["q5-integral"],
      anim: {
        type: "derive",
        title: String.raw`行列式展开与讲义的符号错误`,
        params: {
          frames: [
            { tex: String.raw`$$\det\bm{\cA{s} & \cB{-1} & 0\\ 15-k_1 & s+8-k_2 & -k_a\\ -1 & 1 & s}$$`, note: String.raw`沿第 1 行展开：只有两个非零元 $s$ 和 $-1$。` },
            { tex: String.raw`$$\cA{s}\cdot\begin{vmatrix}s+8-k_2 & -k_a\\ 1 & s\end{vmatrix}=s\big[s(s+8-k_2)\ \cC{+\,k_a}\big]$$`, note: String.raw`$-(-k_a)(1)=+k_a$。讲义在这里写成了 $-k_a$。` },
            { tex: String.raw`$$-(\cB{-1})\cdot\begin{vmatrix}15-k_1 & -k_a\\ -1 & s\end{vmatrix}=(15-k_1)s-k_a$$`, note: String.raw`$(1,2)$ 位置的代数余子式带符号 $(-1)^{1+2}$，与元素 $-1$ 相乘得正号。` },
            { tex: String.raw`$$\Delta_f=s^3+(8-k_2)s^2+(15-k_1\cC{+k_a})s-k_a$$`, note: String.raw`合并。与 $s\bar D+k_a(s-1)$ 完全一致。` }
          ]
        }
      }
    },
    {
      id: "s5", part: "(b)", method: "d3",
      title: String.raw`Choose the poles`,
      short: "选极点",
      math: String.raw`$$\text{all poles left of } s=-1:\ \text{choose } -2,-2,-2,\qquad (s+2)^3=s^3+6s^2+12s+8$$`,
      why: String.raw`<p>题目只给了区域，<mark>极点自己选</mark>。讲义和课上都取三重极点 $-2$；苏老师补充考试中也可选 $-2,-3,-4$ 等。</p>`,
      kps: ["q5-coef-match"]
    },
    {
      id: "s6", part: "(b)", method: "d4", must: true, result: true,
      title: String.raw`Match the coefficients`,
      short: "比较系数",
      math: String.raw`$$\begin{aligned}s^0:&\ -k_a=8 &&\Rightarrow\ k_a=-8\\ s^2:&\ 8-k_2=6 &&\Rightarrow\ k_2=2\\ s^1:&\ 15-k_1-8=12 &&\Rightarrow\ k_1=-5\end{aligned}$$
$$u=-5x_1+2x_2-8x_a,\qquad \dot x_a=r-y$$`,
      why: String.raw`<p>常数项只含 $k_a$，<mark>先求 $k_a$，再代入 $s^1$ 行</mark>。注意 $k_a$ 是负数：因为 $N(0)=-1$，$k_a=\frac{\Delta_f(0)}{N(0)}$。</p>`,
      deep: String.raw`<p>讲义的 $k_1=11$ 来自错误的 $(15-k_1-k_a)s$：$15-k_1+8=12$。代回正确的多项式：$s^3+6s^2+(15-11-8)s+8=s^3+6s^2-4s+8$，有负系数，不稳定（根约为 $0.38\pm1.02j$ 和 $-6.77$）。</p>`,
      trap: String.raw`<p>不要照抄讲义的 $k_1=11$。增益算出后，用"所有系数为正"快速检查一下闭环多项式。</p>`,
      pre: ["q5-low-order-stab"],
      kps: ["q5-coef-match", "q5-low-order-stab"]
    },
    {
      id: "s7", part: "(b)", method: "d5", must: true,
      title: String.raw`Tracking and rejection`,
      short: "跟踪与抑制",
      math: String.raw`$$\bar D(s)=s^2+6s+20,\qquad \hat g_{yr}(s)=\frac{k_aN}{\Delta_f}=\frac{-8(s-1)}{(s+2)^3},\qquad \hat g_{yr}(0)=\frac{8}{8}=1$$
$$T_{yw}(s)=1-\hat g_{yr}(s)=\frac{s\,(s^2+6s+20)}{(s+2)^3},\qquad T_{yw}(0)=0$$`,
      why: String.raw`<p>输出端扰动：$y=w+\hat g_{yr}(r-w)$，所以 <mark>$T_{yw}=1-\hat g_{yr}=\frac{s\bar D}{\Delta_f}$</mark>，在原点为零：阶跃扰动被抑制，阶跃参考被跟踪。</p>`,
      deep: String.raw`<p>$\bar D=\det(sI-A-bK)$：$A+bK=\bm{0&1\\-20&-6}$，所以 $\bar D=s^2+6s+20$。</p>
<p>$(s+2)^3+8(s-1)=s^3+6s^2+20s=s(s^2+6s+20)$，所以 $1-\hat g_{yr}=\frac{s\bar D}{\Delta_f}$。</p>
<p>输入端扰动（式 (26)）时 $T_{yw}=\frac{sN}{\Delta_f}$；两种情况分子都有 $s$，这就是积分器作为内模的作用。</p>`,
      kps: ["q5-fvt", "q5-integral"],
      anim: {
        type: "plot",
        title: String.raw`阶跃参考 $r=1$，$t=5$ 加输出端阶跃扰动 $w=1$`,
        params: {
          t: [0, 12], y: [-0.4, 2.4], yticks: [0, 1, 2],
          curves: (function () {
            var h = 0.01, T = 12, kw = 500, tab = null;
            function build() {
              var x = [0, 0, 0], n = Math.round(T / h);
              function rhs(X, w) { var y = -X[0] + X[1] + w, u = -5 * X[0] + 2 * X[1] - 8 * X[2]; return [X[1], -15 * X[0] - 8 * X[1] + u, 1 - y]; }
              function add(a, b, c) { return a.map(function (v, i) { return v + c * b[i]; }); }
              tab = [0];
              for (var k = 0; k < n; k += 1) {
                var w = k >= kw ? 1 : 0;
                var k1 = rhs(x, w), k2 = rhs(add(x, k1, h / 2), w), k3 = rhs(add(x, k2, h / 2), w), k4 = rhs(add(x, k3, h), w);
                x = x.map(function (v, i) { return v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]); });
                tab.push(-x[0] + x[1]);
              }
            }
            function cx(t) { if (!tab) { build(); } var u = Math.max(0, Math.min(T, t)) / h, i = Math.min(tab.length - 2, Math.floor(u)); return tab[i] + (tab[i + 1] - tab[i]) * (u - i); }
            return [
              { f: function (t) { return cx(t) + (t >= 5 ? 1 : 0); }, tex: String.raw`$y(t)=cx+w$`, color: "X" },
              { f: function () { return 1; }, tex: String.raw`$r=1$`, color: "M", dash: true },
              { f: function (t) { return t >= 5 ? 1 : 0; }, tex: String.raw`$w$`, color: "A", dash: true }
            ];
          })(),
          frames: [
            { show: [0, 1], marker: 0, note: String.raw`右半平面零点 $1$ 让输出先往反方向走（约 $-0.32$），然后趋于 $r=1$。` },
            { show: [0, 1, 2], note: String.raw`$t=5$ 输出端加 $w=1$：$y$ 立刻跳到约 $2$（随后最高约 $2.32$），积分器把 $cx$ 拉低 1，$y$ 回到 $1$。` },
            { show: [0, 1], marker: 0, note: String.raw`稳态 $y=1$，与 $w$ 的大小无关：$T_{yw}(0)=0$，$\hat g_{yr}(0)=1$。` }
          ]
        }
      }
    }
  ]
});
