/* EE7204 Exam Trainer problem: Final 2024-2025 Q5 (Part II, Prof. Su Rong, School of EEE).
   Source: ../05-past-exam-papers/ay2024-2025-sem1/exam-ay2024-2025-sem1.md (question text);
   solution as on past-exam-ay2024-2025-sem1.html#q5, re-verified with exact arithmetic
   (tmp/exam-trainer/verify/ay2425-q5.js). */
TRAINER.add({
  id: "ay2425-q5",
  slot: "q5",
  order: 20,
  part: "II",
  level: "core",
  levelWhy: String.raw`三份期末的 Q5 都是"内模加极点配置"的补偿器设计；本题与 Week 13 最后一课的课堂练习 3 完全相同，苏老师提醒考试会在此基础上"twist"（例如只给部分极点）。`,
  levelRef: "exam-focus.html#s-q5",
  title: String.raw`Internal-model compensator for $G(s)=\frac{1}{s-1}$; can $\deg A$ be lower?`,
  titleZh: String.raw`内模补偿器设计，能否降低 $\deg A$`,
  source: {
    kind: "final", label: "Final 2024-2025 Q5", short: "24/25 Q5", marks: "12 + 8",
    ref: "../05-past-exam-papers/ay2024-2025-sem1/exam-ay2024-2025-sem1.md"
  },
  badges: [{ kind: "class", text: "苏老师课上讲过：Week 13, 0:02 to 0:20" }],
  statement: String.raw`<p>Given the following block diagram in Figure 1, where $G(s)=\frac{1}{s-1}$ is the transfer function of the plant, $w$ and $r$ are step functions, representing external disturbance and reference signal, respectively, answer the following questions:</p>
<p><small>Figure 1, a unity-feedback loop: the reference $r$ enters a summing junction with sign $+$ and the output $y$ is fed back to it with sign $-$; the junction output $e$ drives the block $C(s)$; the output of $C(s)$ enters a second summing junction, where the disturbance $w$ enters with sign $+$; the junction drives the block $G(s)$, whose output is $y$.</small></p>
$$r\ \to\ \bigoplus\ \xrightarrow{\ e\ }\ C(s)\ \to\ \bigoplus\!\overset{w}{\downarrow}\ \to\ G(s)\ \to\ y$$
<ol class="parts">
<li>(a) Design a compensator $C(s)=\frac{B(s)}{A(s)}$ such that the transfer function of the closed-loop system has three stable poles at -1, -1, -2, and the system can track any step reference signal asymptotically and reject the impact of $w(t)$ asymptotically. <span class="m">12 marks</span></li>
<li>(b) Is it possible to lower the degree of $A(s)$ even further, when designing a compensator $C(s)=\frac{B(s)}{A(s)}$, such that the closed-loop system is stable and can robustly track any step reference signal asymptotically and reject the impact of $w(t)$ asymptotically? If yes, provide one design. If not, give a reason. <span class="m">8 marks</span></li>
</ol>`,
  idea: String.raw`<p><mark>看到"track step"和"reject step disturbance"同时出现，就先写内模 $\phi(s)=s$。</mark>把 $\phi$ 并进对象分母 $\tilde D=D\phi$，按丢番图方程 $\bar A\tilde D+BN=F$ 比较系数，三个极点正好对应 $\deg\bar A=1$。</p>
<p>(b) 内模 $s$ 必须留在 $A(s)$ 里，问题变成"$A(s)=s$ 行不行"：可以，代价是 $C(s)$ 不再严格真。</p>`,
  route: [
    String.raw`$\phi(s)=s$，检查 $N(0)=1\ne0$`,
    String.raw`$\tilde D=s(s-1)$，$\deg\bar A=\deg B=1$，$\deg F=3$`,
    String.raw`$\bar A\,s(s-1)+B=(s+1)^2(s+2)$，比较系数`,
    String.raw`$C=\frac{10s+2}{s(s+5)}$，写出 $\hat y_w$、$\hat e$ 都含因子 $\phi$`,
    String.raw`(b) $A(s)=s$：$s(s-1)+b_1s+b_0$ 稳定即可，$C=\frac{3s+1}{s}$`
  ],
  time: String.raw`(a) 12 分，约 20 分钟；(b) 8 分，约 15 分钟。计算量很小，分数主要在"为什么"：内模、次数、跟踪和抑制的理由都要写出来。`,
  notes: [
    String.raw`Week 13 课堂练习 3 与本题相同；苏老师 (b) 的做法是把 $\phi$ 放进 $A(s)$，$\hat A(s)=a_0s$，得到同一个 $C(s)=\frac{3s+1}{s}$，并指出"the catch"是 $C(s)$ 不再严格真。`,
    String.raw`(b) 只要求闭环稳定，没有要求保持 (a) 的三个极点；$(s+1)^2$ 是一种取法，任意 $b_1>1$、$b_0>0$ 都可以。`
  ],
  kps: ["q5-internal-model", "q5-dioph", "q5-coef-match", "q5-track-tf", "q5-fvt", "q5-embed", "q5-proper", "q5-low-order-stab"],
  steps: [
    {
      id: "s1", part: "(a)", method: "d1", must: true,
      title: String.raw`Plant fraction and internal model`,
      short: "内模 $\\phi=s$",
      math: String.raw`$$G(s)=\frac{N(s)}{D(s)},\qquad N=1,\quad D=s-1$$
$$\hat r=\frac{r_0}{s},\ \ \hat w=\frac{w_0}{s}\ \Rightarrow\ \phi(s)=s,\qquad N(0)=1\neq0$$`,
      why: String.raw`<p>阶跃信号的拉氏变换只有一个不稳定极点 $s=0$，参考和扰动共用它，所以 <mark>$\phi$ 取最小公分母 $s$，不是 $s^2$</mark>。</p><p>定理 10.3 的条件：$\phi$ 的根不能是对象零点。$N=1$ 没有零点，条件成立，这一句要写在卷面上。</p>`,
      deep: String.raw`<p>内模原理：把 $\hat r$、$\hat w$ 的不稳定极点 $1/\phi$ 放进回路，误差和扰动响应的分子就会出现 $\phi$，正好消去 $\frac1s$。</p>
<p>如果 $\phi$ 的根是对象零点（例如 $N(s)=s$），$D\phi$ 与 $N$ 就有公因子 $s$，丢番图方程对稳定的 $F$ 无解，也就无法跟踪。</p>
<p>参考信号不一定是阶跃：斜坡用 $s^2$，$\sin(\omega_0t+d)$ 用 $s^2+\omega_0^2$。</p>`,
      trap: String.raw`<p>两个阶跃不要写成 $\phi=s^2$：那是乘积，不是最小公分母，会多出一阶，极点个数就对不上题目的三个了。</p>`,
      kps: ["q5-internal-model"]
    },
    {
      id: "s2", part: "(a)", method: "d3", must: true,
      title: String.raw`Degrees`,
      short: "定次数",
      math: String.raw`$$C(s)=\frac{B(s)}{A(s)}=\frac{B(s)}{\bar A(s)\,\phi(s)},\qquad \tilde D=D\phi=s(s-1)=s^2-s$$
$$\tilde n=\deg\tilde D=2:\quad \deg\bar A=\deg B=\tilde n-1=1,\qquad \deg F=2\tilde n-1=3$$`,
      why: String.raw`<p>把 $\phi$ 并进对象，新分母 $\tilde D$ 是 2 次。<mark>$\deg\bar A=\tilde n-1$ 时解唯一</mark>，闭环多项式是 $2+1=3$ 次，正好对应题目给的三个极点。</p>`,
      deep: String.raw`<p>闭环多项式 $F=\bar A\tilde D+BN$ 的次数是 $\deg\bar A+\deg\tilde D=1+2=3$。</p>
<p>未知量：$\bar A=\bar a_1s+\bar a_0$、$B=b_1s+b_0$，共 4 个；方程：$F$ 的 $s^3,s^2,s^1,s^0$ 四个系数，共 4 个。方程数等于未知量数，Sylvester 矩阵非奇异（$\tilde D$ 与 $N$ 互质），解唯一。</p>
<p>$\deg B\le\deg\bar A$ 保证 $\frac{B}{\bar A}$ 真有理，再乘 $\frac1\phi$ 后 $C$ 严格真。</p>`,
      pre: ["q5-dioph"],
      kps: ["q5-dioph", "q5-proper"]
    },
    {
      id: "s3", part: "(a)", method: "d2", must: true,
      title: String.raw`Closed-loop polynomial`,
      short: "闭环特征式",
      math: String.raw`$$\bar A(s)\,s\,(s-1)+B(s)\cdot1=F(s)$$
$$F(s)=(s+1)^2(s+2)=s^3+4s^2+5s+2$$`,
      why: String.raw`<p>单位反馈的闭环极点是 $1+CG=0$ 的根，通分后就是 <mark>$\bar A\phi D+BN=0$</mark>。题目给的三个极点直接乘出 $F(s)$。</p>`,
      deep: String.raw`<p>$1+\frac{B}{\bar A\phi}\cdot\frac{N}{D}=\frac{\bar A\phi D+BN}{\bar A\phi D}$，分子就是闭环特征多项式。</p>
<p>展开：$(s+1)^2=s^2+2s+1$，乘 $(s+2)$：$s^3+2s^2+s+2s^2+4s+2=s^3+4s^2+5s+2$。</p>`,
      check: String.raw`<p>$F(0)=1\cdot2=2$，$F(-1)=0$，$F(-2)=0$。✓</p>`,
      kps: ["q5-dioph"],
      anim: {
        type: "splane",
        title: String.raw`开环极点、内模极点、闭环极点`,
        params: {
          re: [-6, 2], im: [-1.5, 1.5],
          frames: [
            { poles: [[1, 0]], marks: [[1, 0, "plant"]], note: String.raw`对象 $G=\frac{1}{s-1}$ 只有一个极点 $s=1$，在右半平面：开环不稳定。` },
            { poles: [[1, 0], [0, 0, "new"]], marks: [[0, 0, "phi = s"]], note: String.raw`内模 $\frac1\phi=\frac1s$ 在原点加一个极点，它"吃掉"阶跃信号的 $\frac1s$。$\tilde D=s(s-1)$。` },
            { poles: [[1, 0], [0, 0, "new"], [-5, 0, "new"]], zeros: [[-0.2, 0]], marks: [[-5, 0, "s+5"]], note: String.raw`补偿器 $C=\frac{10s+2}{s(s+5)}$ 再加极点 $-5$ 和零点 $-0.2$（下一步算出）。开环共三个极点。` },
            { poles: [[-1, 0], [-1, 0], [-2, 0]], zeros: [[-0.2, 0]], marks: [[-1, 0, "x2"]], note: String.raw`闭环：三个极点移到 $-1,-1,-2$，正是 $F=(s+1)^2(s+2)$ 的根。` }
          ]
        }
      }
    },
    {
      id: "s4", part: "(a)", method: "d4", must: true,
      title: String.raw`Match the coefficients`,
      short: "比较系数",
      math: String.raw`$$(\bar a_1s+\bar a_0)(s^2-s)+b_1s+b_0=\bar a_1s^3+(\bar a_0-\bar a_1)s^2+(b_1-\bar a_0)s+b_0$$
$$\bar a_1=1,\quad \bar a_0-1=4,\quad b_1-\bar a_0=5,\quad b_0=2$$
$$\Rightarrow\ \bar A=s+5,\qquad B=10s+2$$`,
      why: String.raw`<p><mark>从最高次往下解</mark>：$s^3$ 给出 $\bar a_1$，然后每一行只剩一个新未知量。常数项 $b_0=F(0)=2$ 可以直接写出。</p>`,
      deep: String.raw`<p>展开 $(\bar a_1s+\bar a_0)(s^2-s)$：$\bar a_1s^3-\bar a_1s^2+\bar a_0s^2-\bar a_0s$。再加 $b_1s+b_0$，按次数合并即得第一行。</p>
<p>逐行：$s^3$：$\bar a_1=1$；$s^2$：$\bar a_0-1=4$，$\bar a_0=5$；$s^1$：$b_1-5=5$，$b_1=10$；$s^0$：$b_0=2$。</p>`,
      check: String.raw`<p>代回：$(s+5)(s^2-s)+10s+2=s^3+4s^2-5s+10s+2=s^3+4s^2+5s+2$。✓</p>`,
      kps: ["q5-coef-match"],
      anim: {
        type: "derive",
        title: String.raw`丢番图方程的比较系数`,
        params: {
          frames: [
            { tex: String.raw`$$\cA{(\bar a_1s+\bar a_0)}\cdot\cB{(s^2-s)}+\cC{(b_1s+b_0)}\cdot1=s^3+4s^2+5s+2$$`, note: String.raw`未知的 $\bar A$、$B$ 都设成 1 次：一共 4 个未知量，对应 $F$ 的 4 个系数。` },
            { tex: String.raw`$$\cA{\bar a_1}s^3+(\cA{\bar a_0}-\cA{\bar a_1})s^2+(\cC{b_1}-\cA{\bar a_0})s+\cC{b_0}$$`, note: String.raw`展开后按 $s$ 的次数整理。$\tilde D=s^2-s$ 没有常数项，所以常数项只来自 $B$。` },
            { tex: String.raw`$$s^3:\ \bar a_1=1\qquad s^2:\ \bar a_0-1=4\ \Rightarrow\ \cA{\bar a_0=5}$$`, note: String.raw`从最高次开始，每行只有一个新未知量。` },
            { tex: String.raw`$$s^1:\ b_1-5=5\ \Rightarrow\ \cC{b_1=10}\qquad s^0:\ \cC{b_0=2}$$`, note: String.raw`常数项 $b_0=F(0)=2$，一眼可得。` },
            { tex: String.raw`$$C(s)=\frac{B(s)}{\bar A(s)\,\phi(s)}=\frac{10s+2}{s\,(s+5)}$$`, note: String.raw`组装补偿器：$\phi=s$ 放在分母，补偿器严格真。` }
          ]
        }
      }
    },
    {
      id: "s5", part: "(a)", method: "d4", result: true,
      title: String.raw`The compensator`,
      short: "$C(s)$",
      math: String.raw`$$C(s)=\frac{B(s)}{A(s)}=\frac{10s+2}{s\,(s+5)},\qquad A(s)=s^2+5s\ \ (\deg A=2)$$`,
      why: String.raw`<p>答案写成题目要求的 $\frac{B(s)}{A(s)}$ 形式，并<mark>标出 $A(s)$ 里的内模因子 $s$</mark>：(b) 问的正是 $\deg A$。</p>`,
      check: String.raw`<p>$\deg B=1<\deg A=2$：严格真。✓ $A(0)=0$：补偿器含积分器。✓</p>`,
      kps: ["q5-proper"]
    },
    {
      id: "s6", part: "(a)", method: "d5", must: true,
      title: String.raw`Tracking and rejection`,
      short: "跟踪与抑制",
      math: String.raw`$$\hat y_w=\frac{N\bar A\phi}{F}\,\hat w=\frac{s\,(s+5)}{F(s)}\cdot\frac{w_0}{s}=\frac{(s+5)\,w_0}{F(s)}$$
$$\hat e=\frac{\bar AD\phi}{F}\,\hat r=\frac{s\,(s+5)(s-1)}{F(s)}\cdot\frac{r_0}{s}=\frac{(s+5)(s-1)\,r_0}{F(s)}$$
$$F\ \text{stable}:\quad \lim_{t\to\infty}y_w(t)=\lim_{s\to0}s\hat y_w=0,\qquad \lim_{t\to\infty}e(t)=0$$`,
      why: String.raw`<p>两个传递函数的分子里都有 $\phi=s$，<mark>正好消去阶跃的 $\frac1s$</mark>，剩下的极点全是 $F$ 的稳定根，所以 $y_w\to0$、$e\to0$。</p><p>这个结论只用到"$F$ 稳定"，不依赖对象参数的精确值：这就是"robust"。</p>`,
      deep: String.raw`<p>扰动到输出：$\hat g_{yw}=\frac{G}{1+CG}=\frac{N/D}{1+\frac{BN}{\bar A\phi D}}=\frac{N\bar A\phi}{\bar A\phi D+BN}=\frac{N\bar A\phi}{F}$。</p>
<p>参考到误差：$1-\hat g_{yr}=1-\frac{BN}{F}=\frac{\bar A\phi D}{F}$。</p>
<p>终值定理要求 $s\hat y_w$、$s\hat e$ 的极点在开左半平面：它们的极点就是 $F$ 的根 $-1,-1,-2$，满足。</p>`,
      trap: String.raw`<p>只写"闭环稳定所以跟踪"不够：要写出 $\hat e$、$\hat y_w$ 的分子含 $\phi$，这是得分点。</p>`,
      check: String.raw`<p>直流增益：$\hat g_{yr}(0)=\frac{B(0)N(0)}{F(0)}=\frac{2}{2}=1$。✓</p>`,
      kps: ["q5-track-tf", "q5-fvt"],
      anim: {
        type: "plot",
        title: String.raw`阶跃参考加阶跃扰动：(a) 与 (b) 两种设计`,
        params: {
          t: [0, 16], y: [-0.2, 2.2], yticks: [0, 1, 2],
          curves: (function () {
            var h = 0.01, T = 16, kw = 700, ta = null, tb = null;
            function run(rhs, x0) {
              var x = x0.slice(), ys = [x[0]], n = Math.round(T / h);
              function add(a, b, c) { return a.map(function (v, i) { return v + c * b[i]; }); }
              for (var k = 0; k < n; k += 1) {
                var w = k >= kw ? 1 : 0;
                var k1 = rhs(x, w), k2 = rhs(add(x, k1, h / 2), w), k3 = rhs(add(x, k2, h / 2), w), k4 = rhs(add(x, k3, h), w);
                x = x.map(function (v, i) { return v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]); });
                ys.push(x[0]);
              }
              return ys;
            }
            function at(ys, t) { var u = Math.max(0, Math.min(T, t)) / h, i = Math.min(ys.length - 2, Math.floor(u)); return ys[i] + (ys[i + 1] - ys[i]) * (u - i); }
            function ya(t) { if (!ta) { ta = run(function (X, w) { return [X[0] + 2 * X[1] + 10 * X[2] + w, X[2], -5 * X[2] + 1 - X[0]]; }, [0, 0, 0]); } return at(ta, t); }
            function yb(t) { if (!tb) { tb = run(function (X, w) { return [-2 * X[0] + X[1] + 3 + w, 1 - X[0]]; }, [0, 0]); } return at(tb, t); }
            return [
              { f: ya, tex: String.raw`$y(t)$, (a) $C=\frac{10s+2}{s(s+5)}$`, color: "X" },
              { f: function () { return 1; }, tex: String.raw`$r=1$`, color: "M", dash: true },
              { f: function (t) { return t >= 7 ? 1 : 0; }, tex: String.raw`$w$ (step at $t=7$)`, color: "A", dash: true },
              { f: yb, tex: String.raw`$y(t)$, (b) $C=\frac{3s+1}{s}$`, color: "C" }
            ];
          })(),
          frames: [
            { show: [0, 1], marker: 0, note: String.raw`(a) 的设计：单位阶跃参考 $r=1$。零点 $-0.2$ 离原点很近，所以超调很大（峰值约 $1.98$），但 $y\to1$，误差趋于 0。$t=7$ 处的第二个峰来自扰动，见下一帧。` },
            { show: [0, 1, 2], note: String.raw`$t=7$ 加入阶跃扰动 $w=1$：输出被推高（约 $1.84$），随后积分器把它拉回 $1$，扰动被完全抑制。` },
            { show: [0, 1, 2, 3], note: String.raw`(b) 的 PI 设计 $C=\frac{3s+1}{s}$，闭环 $(s+1)^2$：同样跟踪、同样抑制扰动，只是闭环只有两个极点。` }
          ]
        }
      }
    },
    {
      id: "s7", part: "(b)", method: "d8", must: true,
      title: String.raw`How low can $\deg A$ go?`,
      short: "$\\deg A$ 的下限",
      math: String.raw`$$\text{(a)}:\ A(s)=s\,(s+5),\ \ \deg A=2$$
$$\phi=s \text{ must stay in } A(s):\quad A(s)=s\,\hat A(s),\ \ \deg A\ge1$$
$$\text{try } A(s)=s:\qquad C(s)=\frac{b_1s+b_0}{s}$$`,
      why: String.raw`<p>扰动加在对象输入端，$\hat y_w=\frac{NA}{F}\hat w$ 里没有 $D$，<mark>能消去扰动 $\frac1s$ 的只有 $A(s)$ 自己的因子 $s$</mark>。所以 $\deg A\ge1$，下一个要试的就是 $A(s)=s$。</p>`,
      deep: String.raw`<p>写成一般形式 $C=\frac{B}{A}$，闭环多项式 $F=AD+BN$，扰动响应 $\hat y_w=\frac{NA}{F}\cdot\frac{w_0}{s}$。若 $A(0)\neq0$，$s\hat y_w\big|_{s=0}=\frac{N(0)A(0)}{F(0)}w_0\neq0$：扰动不能被抑制。所以 $A(0)=0$，即 $s\mid A(s)$。</p>
<p>取 $A=s$（$\hat A=1$），$B$ 最多 1 次才能保持 $C$ 真有理：$B=b_1s+b_0$。这就是 PI 控制器 $C=b_1+\frac{b_0}{s}$。</p>`,
      trap: String.raw`<p>不要回答"不能降低"：题目只要求稳定、鲁棒跟踪、抑制扰动，没有要求保留三个极点。</p>`,
      kps: ["q5-embed", "q5-internal-model"]
    },
    {
      id: "s8", part: "(b)", method: "d4",
      title: String.raw`Stability of the PI loop`,
      short: "PI 闭环稳定",
      math: String.raw`$$F(s)=s\,(s-1)+(b_1s+b_0)\cdot1=s^2+(b_1-1)s+b_0$$
$$\text{stable}\iff b_1>1,\ b_0>0;\qquad F=(s+1)^2:\ \ b_1=3,\ b_0=1$$`,
      why: String.raw`<p>二阶多项式稳定的充要条件是<mark>两个系数都为正</mark>。选一个具体的稳定 $F$（例如 $(s+1)^2$）比较系数，就给出一个设计。</p>`,
      deep: String.raw`<p>$(s+1)^2=s^2+2s+1$：$s^1$ 系数 $b_1-1=2$，$b_1=3$；常数项 $b_0=1$。</p>
<p>此时 $\hat y_w=\frac{N A}{F}\hat w=\frac{s}{(s+1)^2}\cdot\frac{w_0}{s}\to0$，$\hat e=\frac{AD}{F}\hat r=\frac{s(s-1)}{(s+1)^2}\cdot\frac{r_0}{s}\to0$：跟踪和抑制都成立。</p>`,
      check: String.raw`<p>$s(s-1)+3s+1=s^2+2s+1=(s+1)^2$。✓</p>`,
      pre: ["q5-low-order-stab"],
      kps: ["q5-coef-match", "q5-low-order-stab"]
    },
    {
      id: "s9", part: "(b)", method: "d8", result: true,
      title: String.raw`Answer to (b)`,
      short: "(b) 结论",
      math: String.raw`$$\text{Yes: }\ C(s)=\frac{3s+1}{s},\qquad F(s)=(s+1)^2,\qquad \deg A=1$$
$$\deg A=0:\ A(0)\neq0\ \Rightarrow\ \text{step } w \text{ not rejected}$$
$$\text{catch: } C \text{ proper, not strictly proper}$$`,
      why: String.raw`<p>回答"Yes"并给出设计，再补一句为什么不能到 0 次。苏老师（Week 13）指出的<mark>代价：$\deg B=\deg A$，$C$ 不再严格真</mark>，有直通项 $3$。</p>`,
      deep: String.raw`<p>(a) 是定理 10.3 的串联形式 $C=\frac{B}{\bar A\phi}$，一定严格真；(b) 是"把内模并入 $A(s)$"（例 10.2、10.3 的做法），阶数更低，但只真有理。</p>
<p>闭环极点个数也变了：(a) 三个，(b) 两个，所以 (b) 不能同时满足 (a) 的极点要求。</p>`,
      kps: ["q5-embed", "q5-proper"]
    }
  ]
});
