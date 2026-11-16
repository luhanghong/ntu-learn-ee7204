/* EE7204 Exam Trainer problem: Final 2025-2026 Q5 (Part II, Prof. Su Rong, School of EEE).
   Source: ../05-past-exam-papers/ay2025-2026-sem1/exam-ay2025-2026-sem1.md (question text);
   solution as on past-exam-ay2025-2026-sem1.html#q5, re-verified with exact arithmetic
   (tmp/exam-trainer/verify/ay2526-q5.js). */
TRAINER.add({
  id: "ay2526-q5",
  slot: "q5",
  order: 10,
  part: "II",
  level: "core",
  levelWhy: String.raw`三份期末的 Q5 都是带内模的跟踪与扰动抑制设计（本年为多变量增益形式）；本题就是 Week 11 和 Week 13 的课堂练习 4，苏老师说"in the exam, there's several way I can twist things"（Week 13）。`,
  levelRef: "exam-focus.html#s-q5",
  title: String.raw`MIMO servo with gains $K_1$ and $K_2/s$, poles $-2,-2,-3,-3$`,
  titleZh: String.raw`多变量伺服：内环 $K_1$、积分外环 $K_2/s$`,
  source: {
    kind: "final", label: "Final 2025-2026 Q5", short: "25/26 Q5", marks: "20",
    ref: "../05-past-exam-papers/ay2025-2026-sem1/exam-ay2025-2026-sem1.md"
  },
  badges: [
    { kind: "class", text: "苏老师课上讲过：Week 11, 1:40 to 2:10" },
    { kind: "class", text: "苏老师课上讲过：Week 13, 0:21 to 0:42" }
  ],
  statement: String.raw`<p>Given a MIMO system, whose block diagram is shown in Figure 1, where</p>
$$G(s)=\bm{\dfrac{1}{s-3} & \dfrac{2}{s-2}\\ \dfrac{1}{s-3} & \dfrac{1}{s-2}}$$
<p>is the transfer function of the plant, and $W(s)$ and $R(s)$ are the Laplace transforms of the vectors of step functions, representing noise and reference signals, respectively.</p>
<p><small>Figure 1: $R(s)$ enters a first summing junction with sign $+$ and $Y(s)$ is fed back to it with sign $-$; the junction drives the block $\frac{K_2}{s}$; its output enters a second summing junction, where $W(s)$ enters with sign $+$, and the junction output is labelled $V(s)$; $V(s)$ enters a third summing junction with sign $+$, and the output of the block $K_1$ enters it with sign $-$; the third junction drives the block $G(s)$, whose output is $Y(s)$. $Y(s)$ is fed to the input of $K_1$ (inner loop) and back to the first junction (outer loop).</small></p>
<ol class="parts">
<li>Design feedback gain matrices $K_1$ and $K_2$ such that the transfer function of the closed-loop system has four stable poles at -2, -2, -3, -3 and the system can track any step reference signal and reject the impact of $w(t)$ asymptotically. <span class="m">20 marks</span></li>
</ol>`,
  idea: String.raw`<p><mark>$G$ 的每一列只有一个分母，所以 $G=ND^{-1}$，$N$ 是可逆常数阵。</mark>代入方框图后闭环分母是矩阵多项式 $s(D+K_1N)+K_2N$，不必展开 4 阶行列式。</p>
<p>把它和 $\diag\big((s+2)^2,(s+3)^2\big)$ 按 $s^1$、$s^0$ 的矩阵系数比较，直接得到 $K_1N$、$K_2N$，再右乘 $N^{-1}$。积分器 $\frac{K_2}{s}$ 就是阶跃的内模。</p>`,
  route: [
    String.raw`$G=ND^{-1}$，$N=\bm{1&2\\1&1}$，$D=\diag(s-3,s-2)$，求 $N^{-1}$`,
    String.raw`由方框图推出 $\big[s(D+K_1N)+K_2N\big]\xi=K_2R+sW$`,
    String.raw`目标 $\diag\big((s+2)^2,(s+3)^2\big)=s^2I+s\diag(4,6)+\diag(4,9)$`,
    String.raw`比较矩阵系数：$K_1N=\diag(7,8)$，$K_2N=\diag(4,9)$`,
    String.raw`$K_i=(\cdot)N^{-1}$；终值定理验证 $y(\infty)=r_0$，扰动项含因子 $s$`
  ],
  time: String.raw`20 分，约 35 分钟。推导闭环方程（约 10 分钟）和终值定理的论证（约 8 分钟）最容易丢分，矩阵系数比较本身很快。`,
  notes: [
    String.raw`题目没有规定设计方法，$K_1$、$K_2$ 不唯一（苏老师，Week 13, 0:36）；这里取闭环矩阵为对角阵，是课上和往年答案页的取法。`,
    String.raw`Week 13 的讲解时间：Week 13 README 记为 0:21 to 0:42，往年试卷页写 0:21 to 0:38；这里按 README。`,
    String.raw`方框图读作 $V=\frac{K_2}{s}(R-Y)+W$，$Y=G(V-K_1Y)$（题面没有印这些方程）：内环负反馈 $K_1$，外环 $R-Y$，扰动 $W$ 加在积分器之后。`
  ],
  kps: ["q5-mimo-constN", "q5-internal-model", "q5-coef-match", "q5-fvt", "q5-track-tf"],
  steps: [
    {
      id: "s1", method: "d6", must: true,
      title: String.raw`A right fraction with constant $N$`,
      short: "$G=ND^{-1}$，$N$ 常数",
      math: String.raw`$$G(s)=\bm{1 & 2\\ 1 & 1}\bm{s-3 & 0\\ 0 & s-2}^{-1}=N\,D(s)^{-1}$$
$$\det N=-1,\qquad N^{-1}=\bm{-1 & 2\\ 1 & -1}$$`,
      why: String.raw`<p>第 1 列的分母都是 $s-3$，第 2 列都是 $s-2$：<mark>按列提出分母</mark>，分子就成了常数阵 $N$。$N$ 可逆，所以 $\bm{D\\N}$ 对所有 $s$ 列满秩，这个分式互质，$\deg\det D=2$。</p>`,
      deep: String.raw`<p>右乘 $D^{-1}=\diag\big(\frac1{s-3},\frac1{s-2}\big)$ 就是把 $N$ 的第 1 列除以 $s-3$、第 2 列除以 $s-2$，正好得到 $G$。</p>
<p>$N^{-1}=\frac{1}{\det N}\bm{1 & -2\\ -1 & 1}=-\bm{1 & -2\\ -1 & 1}=\bm{-1 & 2\\ 1 & -1}$。</p>
<p>对象极点是 $3$ 和 $2$，都在右半平面：开环不稳定，必须靠反馈把四个闭环极点放到左半平面。</p>`,
      check: String.raw`<p>$NN^{-1}=\bm{-1+2 & 2-2\\ -1+1 & 2-1}=I$。✓</p>`,
      kps: ["q5-mimo-constN"]
    },
    {
      id: "s2", method: "d1", must: true,
      title: String.raw`Internal model`,
      short: "内模：积分器 $K_2/s$",
      math: String.raw`$$R(s)=\frac{r_0}{s},\quad W(s)=\frac{w_0}{s}\ \Rightarrow\ \phi(s)=s$$
$$\frac{K_2}{s}=\frac{1}{\phi(s)}K_2\ \ \text{in the loop};\qquad N \text{ constant, invertible: no zero at } s=0$$`,
      why: String.raw`<p>参考和扰动都是阶跃，内模是 $\phi=s$。方框图里的 $\frac{K_2}{s}$ <mark>就是这个内模</mark>，题目已经替你放好了，你只需选增益。</p><p>条件"$\phi$ 的根不是对象零点"成立：$N$ 是可逆常数阵，$G$ 没有传输零点。</p>`,
      deep: String.raw`<p>单变量时内模条件是 $N(0)\neq0$。这里 $\rank N(0)=2$，同样成立。若 $N(0)$ 奇异，积分器会被零点对消，跟踪不可能实现。</p>
<p>如果参考是斜坡，$\phi=s^2$，需要两个积分器；正弦 $\sin(\omega_0t+d)$ 需要 $\frac{1}{s^2+\omega_0^2}$。苏老师（Week 13）提醒不一定只考阶跃。</p>`,
      kps: ["q5-internal-model"]
    },
    {
      id: "s3", method: "d2", must: true,
      title: String.raw`Closed-loop equation from Figure 1`,
      short: "闭环方程",
      math: String.raw`$$Y=N\xi,\qquad D\xi=u=V-K_1N\xi,\qquad V=\frac{K_2}{s}\big(R-N\xi\big)+W$$
$$\Rightarrow\ \big[s(D+K_1N)+K_2N\big]\,\xi=K_2R+sW$$
$$Y=N\big[s(D+K_1N)+K_2N\big]^{-1}\big(K_2R+sW\big)$$`,
      why: String.raw`<p>引入"部分状态" $\xi=D^{-1}u$，于是 $Y=N\xi$。<mark>把每个方框写成一个方程，乘 $s$ 去掉 $\frac1s$</mark>，闭环分母就成了 2 次矩阵多项式，闭环极点是它的行列式的根（4 次）。</p>`,
      deep: String.raw`<p>由 $Y=GU=ND^{-1}U$，令 $\xi=D^{-1}U$，则 $D\xi=U$、$Y=N\xi$。</p>
<p>内环：$U=V-K_1Y=V-K_1N\xi$，所以 $(D+K_1N)\xi=V$。</p>
<p>外环：$V=\frac{K_2}{s}(R-N\xi)+W$。两边乘 $s$：$s(D+K_1N)\xi=K_2R-K_2N\xi+sW$，移项即得。</p>
<p>课上（Week 11）苏老师写成 $Y=(sG^{-1}+sK_1+K_2)^{-1}(K_2R+sW)$，与这里等价：$sG^{-1}=sDN^{-1}$。</p>`,
      trap: String.raw`<p>矩阵不能交换：$K_1N$ 不等于 $NK_1$。$K_1$ 在左、$N$ 在右，最后求 $K_1$ 要<b>右乘</b> $N^{-1}$。</p>`,
      kps: ["q5-mimo-constN"],
      anim: {
        type: "splane",
        title: String.raw`对象极点、内环、积分外环`,
        params: {
          re: [-7, 4], im: [-1.5, 1.5],
          frames: [
            { poles: [[3, 0], [2, 0]], note: String.raw`对象极点 $3$、$2$（$D=\diag(s-3,s-2)$），都在右半平面。` },
            { poles: [[3, 0], [2, 0], [0, 0, "new"], [0, 0, "new"]], marks: [[0, 0, "x2"]], note: String.raw`外环的 $\frac{K_2}{s}$ 给每个通道一个积分器：原点处两个内模极点。` },
            { poles: [[-4, 0], [-6, 0], [0, 0, "new"], [0, 0, "new"]], marks: [[0, 0, "x2"]], note: String.raw`内环 $K_1N=\diag(7,8)$：$D+K_1N=\diag(s+4,s+6)$，对象极点被移到 $-4$、$-6$。` },
            { poles: [[-2, 0], [-3, 0], [-2, 0], [-3, 0]], marks: [[-2, 0, "x2"], [-3, 0, "x2"]], note: String.raw`闭合外环 $K_2N=\diag(4,9)$：$s(s+4)+4=(s+2)^2$，$s(s+6)+9=(s+3)^2$，四个极点到位。` }
          ]
        }
      }
    },
    {
      id: "s4", method: "d3",
      title: String.raw`Target matrix polynomial`,
      short: "目标矩阵多项式",
      math: String.raw`$$s(D+K_1N)+K_2N=s^2I+s\Big(K_1N-\bm{3 & 0\\ 0 & 2}\Big)+K_2N$$
$$\text{target:}\ \ \bm{(s+2)^2 & 0\\ 0 & (s+3)^2}=s^2I+s\bm{4 & 0\\ 0 & 6}+\bm{4 & 0\\ 0 & 9}$$
$$\det=(s+2)^2(s+3)^2$$`,
      why: String.raw`<p>闭环极点是矩阵多项式行列式的根。<mark>选一个对角目标</mark>，它的行列式就是 $(s+2)^2(s+3)^2$，四个极点一次到位，不用展开 4 次多项式。</p>`,
      deep: String.raw`<p>$D=sI-\diag(3,2)$，所以 $sD=s^2I-s\diag(3,2)$，再加 $sK_1N$ 和 $K_2N$，按 $s$ 的次数整理成矩阵系数。</p>
<p>目标也可以别的取法，例如 $\diag\big((s+2)(s+3),(s+2)(s+3)\big)$，行列式同样是 $(s+2)^2(s+3)^2$，得到另一组增益 $K_1N=\diag(8,7)$、$K_2N=\diag(6,6)$。设计不唯一。</p>`,
      kps: ["q5-mimo-constN"]
    },
    {
      id: "s5", method: "d4", must: true,
      title: String.raw`Match the matrix coefficients`,
      short: "比较矩阵系数",
      math: String.raw`$$s^1:\ \ K_1N-\bm{3 & 0\\ 0 & 2}=\bm{4 & 0\\ 0 & 6}\ \Rightarrow\ K_1N=\bm{7 & 0\\ 0 & 8}$$
$$s^0:\ \ K_2N=\bm{4 & 0\\ 0 & 9}$$`,
      why: String.raw`<p>两边都是 $s^2I+s(\cdot)+(\cdot)$，<mark>同次的矩阵系数逐个相等</mark>：这就是苏老师课上的做法，比展开 $\det$ 再比较 5 个系数简单得多。</p>`,
      deep: String.raw`<p>逐个对角元：第 1 通道 $s(s-3+7)+4=s^2+4s+4=(s+2)^2$；第 2 通道 $s(s-2+8)+9=s^2+6s+9=(s+3)^2$。</p>
<p>非对角元：两边都是 0，所以 $K_1N$、$K_2N$ 都取对角阵。</p>`,
      check: String.raw`<p>$\det\big[s(D+K_1N)+K_2N\big]=(s^2+4s+4)(s^2+6s+9)$，展开为 $s^4+10s^3+37s^2+60s+36=(s+2)^2(s+3)^2$。✓</p>`,
      kps: ["q5-coef-match", "q5-mimo-constN"],
      anim: {
        type: "derive",
        title: String.raw`矩阵系数的比较`,
        params: {
          frames: [
            { tex: String.raw`$$s(D+K_1N)+K_2N=s^2I+s\big(\cA{K_1N}-\diag(3,2)\big)+\cB{K_2N}$$`, note: String.raw`代入 $D=sI-\diag(3,2)$，按 $s$ 的次数把矩阵多项式整理好。` },
            { tex: String.raw`$$\diag\big((s+2)^2,(s+3)^2\big)=s^2I+s\,\diag(4,6)+\diag(4,9)$$`, note: String.raw`目标取对角阵：行列式正好是 $(s+2)^2(s+3)^2$。` },
            { tex: String.raw`$$s^1:\ \cA{K_1N}=\diag(3,2)+\diag(4,6)=\cA{\diag(7,8)}$$`, note: String.raw`$s^1$ 的系数矩阵相等。` },
            { tex: String.raw`$$s^0:\ \cB{K_2N}=\cB{\diag(4,9)}$$`, note: String.raw`$s^0$ 的系数矩阵相等。$s^2$ 两边都是 $I$，自动成立。` },
            { tex: String.raw`$$K_1=\diag(7,8)N^{-1}=\bm{-7 & 14\\ 8 & -8},\qquad K_2=\diag(4,9)N^{-1}=\bm{-4 & 8\\ 9 & -9}$$`, note: String.raw`右乘 $N^{-1}$（第 1 行 $[-1\ \ 2]$，第 2 行 $[1\ \ {-1}]$）：第 1 行乘 7（或 4），第 2 行乘 8（或 9）。` }
          ]
        }
      }
    },
    {
      id: "s6", method: "d4", result: true,
      title: String.raw`The gains`,
      short: "$K_1$、$K_2$",
      math: String.raw`$$K_1=\bm{7 & 0\\ 0 & 8}N^{-1}=\bm{-7 & 14\\ 8 & -8},\qquad K_2=\bm{4 & 0\\ 0 & 9}N^{-1}=\bm{-4 & 8\\ 9 & -9}$$`,
      why: String.raw`<p>$K_1N=\Lambda$ 两边<mark>右乘 $N^{-1}$</mark>：$K_1=\Lambda N^{-1}$。对角阵左乘就是把 $N^{-1}$ 的各行分别放大。</p>`,
      check: String.raw`<p>$K_1N=\bm{-7+14 & -14+14\\ 8-8 & 16-8}=\bm{7&0\\0&8}$。✓ $K_2N=\bm{-4+8 & -8+8\\ 9-9 & 18-9}=\bm{4&0\\0&9}$。✓</p>`,
      kps: ["q5-mimo-constN"]
    },
    {
      id: "s7", method: "d5", must: true, result: true,
      title: String.raw`Tracking and disturbance rejection`,
      short: "终值定理",
      math: String.raw`$$Y=N\big[s(D+K_1N)+K_2N\big]^{-1}\big(K_2R+sW\big),\qquad R=\frac{r_0}{s},\ W=\frac{w_0}{s}$$
$$y(\infty)=\lim_{s\to0}sY=N\,(K_2N)^{-1}K_2\,r_0+N\,(K_2N)^{-1}\cdot0\cdot w_0=r_0$$`,
      why: String.raw`<p>闭环稳定后才能用终值定理。<mark>扰动项带着积分器给的因子 $s$</mark>，$s\to0$ 时为 0；参考项在 $s=0$ 处是 $N(K_2N)^{-1}K_2=I$。</p><p>只要 $K_2$ 可逆、闭环稳定，这个结论与增益的具体数值无关：跟踪是鲁棒的。</p>`,
      deep: String.raw`<p>$sY=N\,M(s)^{-1}\big(K_2r_0+sw_0\big)$，$M(s)=s(D+K_1N)+K_2N$。$M$ 的行列式根是 $-2,-2,-3,-3$，所以 $sY$ 在闭右半平面解析，可用终值定理。</p>
<p>$M(0)=K_2N$，于是 $\lim_{s\to0}sY=N(K_2N)^{-1}K_2r_0=NN^{-1}K_2^{-1}K_2r_0=r_0$。</p>
<p>扰动部分：$sY_w=N\,M(s)^{-1}\,s\,w_0\to N(K_2N)^{-1}\cdot0=0$。</p>`,
      trap: String.raw`<p>不要只写"闭环稳定所以跟踪"：要写出 $M(0)=K_2N$ 和扰动项的因子 $s$，这两句是得分点。</p>`,
      check: String.raw`<p>$T_{yr}(0)=N(K_2N)^{-1}K_2=I$，$T_{yw}(0)=0$。✓</p>`,
      kps: ["q5-fvt", "q5-track-tf"],
      anim: {
        type: "plot",
        title: String.raw`两个输出的阶跃跟踪与扰动抑制`,
        params: {
          t: [0, 10], y: [-0.8, 1.6], yticks: [-0.5, 0, 1],
          curves: (function () {
            var h = 0.01, T = 10, kw = 400, tab = null;
            function rhs(X, w) {
              var y1 = X[0] + 2 * X[1], y2 = X[0] + X[1];
              return [-4 * X[0] - 4 * X[2] + 8 * X[3] + w, -6 * X[1] + 9 * X[2] - 9 * X[3] + w, 1 - y1, -0.5 - y2];
            }
            function build() {
              var x = [0, 0, 0, 0], n = Math.round(T / h);
              function add(a, b, c) { return a.map(function (v, i) { return v + c * b[i]; }); }
              tab = [[0, 0]];
              for (var k = 0; k < n; k += 1) {
                var w = k >= kw ? 1 : 0;
                var k1 = rhs(x, w), k2 = rhs(add(x, k1, h / 2), w), k3 = rhs(add(x, k2, h / 2), w), k4 = rhs(add(x, k3, h), w);
                x = x.map(function (v, i) { return v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]); });
                tab.push([x[0] + 2 * x[1], x[0] + x[1]]);
              }
            }
            function at(j, t) {
              if (!tab) { build(); }
              var u = Math.max(0, Math.min(T, t)) / h, i = Math.min(tab.length - 2, Math.floor(u));
              return tab[i][j] + (tab[i + 1][j] - tab[i][j]) * (u - i);
            }
            return [
              { f: function (t) { return at(0, t); }, tex: String.raw`$y_1(t)$`, color: "X" },
              { f: function (t) { return at(1, t); }, tex: String.raw`$y_2(t)$`, color: "C" },
              { f: function () { return 1; }, tex: String.raw`$r_1=1$`, color: "X", dash: true },
              { f: function () { return -0.5; }, tex: String.raw`$r_2=-0.5$`, color: "C", dash: true },
              { f: function (t) { return t >= 4 ? 0.5 : 0; }, tex: String.raw`$w$ switched on at $t=4$`, color: "A", dash: true }
            ];
          })(),
          frames: [
            { show: [0, 1, 2, 3], marker: 0, note: String.raw`参考 $r_0=[1\ \ {-0.5}]^T$：两个输出分别趋于 $1$ 和 $-0.5$。通道之间有耦合（$N$ 不是对角阵），$y_2$ 先往上走再回来。` },
            { show: [0, 1, 2, 3, 4], note: String.raw`$t=4$ 加入阶跃扰动 $w_0=[1\ \ 1]^T$（红色虚线只表示加入的时刻）：两个输出都被推开，积分器把它们拉回原值。` },
            { show: [0, 1, 2, 3], marker: 1, note: String.raw`稳态 $y(\infty)=r_0$，与扰动大小无关：扰动项带因子 $s$，参考项的直流增益是 $I$。` }
          ]
        }
      }
    },
    {
      id: "s8", method: "d5",
      title: String.raw`The design is not unique`,
      short: "设计不唯一",
      math: String.raw`$$K_1N=\diag(8,7),\ \ K_2N=\diag(6,6):\quad s(D+K_1N)+K_2N=(s+2)(s+3)\,I$$
$$\text{any } K_1,K_2:\ \ \det\big[s(D+K_1N)+K_2N\big]=(s+2)^2(s+3)^2,\ \ K_2 \text{ invertible}$$`,
      why: String.raw`<p>题目只规定了闭环行列式的根，没有规定矩阵多项式本身，所以<mark>增益有很多组</mark>。苏老师（Week 13, 0:36）："the actual design of the K1 K2 is not unique"。写出一组并验证即可。</p>`,
      deep: String.raw`<p>第 1 通道：$s(s-3+8)+6=s^2+5s+6=(s+2)(s+3)$；第 2 通道：$s(s-2+7)+6=s^2+5s+6$。行列式 $(s+2)^2(s+3)^2$，四个极点同样满足。</p>
<p>$K_2$ 必须可逆：若 $K_2$ 奇异，$M(0)=K_2N$ 奇异，闭环在 $s=0$ 有极点，跟踪失败。</p>`,
      kps: ["q5-mimo-constN"]
    }
  ]
});
