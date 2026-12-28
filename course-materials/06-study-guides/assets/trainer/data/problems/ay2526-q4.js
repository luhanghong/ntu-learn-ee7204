/* EE7204 Exam Trainer problem: Final 2025-2026 Q4 (Part II, Prof. Su Rong, School of EEE).
   Source: ../05-past-exam-papers/ay2025-2026-sem1/exam-ay2025-2026-sem1.md (question text);
   solution as on past-exam-ay2025-2026-sem1.html#q4, re-verified with exact arithmetic
   (tmp/exam-trainer/verify/ay2526-q4.js). Worked in class in Week 11, 1:16 to 1:40. */
TRAINER.add({
  id: "ay2526-q4",
  slot: "q4",
  order: 10,
  part: "II",
  level: "high",
  levelWhy: String.raw`极点与传输零点只在 2025-2026 一份期末出现过，但苏老师在 Week 13（0:44:38）称它是 "one very typical questions frequently appeared in the exam"；(b) 的最小实现维数在 2023-2024 和 2025-2026 两份期末都考过。`,
  levelRef: "exam-focus.html#h-w13",
  title: String.raw`Poles, transmission zeros and the minimal dimension of a $2\times3$ $G(s)$`,
  titleZh: String.raw`$2\times3$ 传递矩阵的极点、传输零点与最小实现维数`,
  source: {
    kind: "final", label: "Final 2025-2026 Q4", short: "25/26 Q4", marks: "14 + 6",
    ref: "../../05-past-exam-papers/ay2025-2026-sem1/exam-ay2025-2026-sem1.md"
  },
  badges: [{ kind: "class", text: "苏老师课上讲过：Week 11, 1:16" }],
  statement: String.raw`<p>Given a strictly proper rational transfer function</p>
$$G(s)=\bm{\dfrac{1}{s+1} & \dfrac{s}{(s+2)(s+3)} & \dfrac{1}{s+1}\\[8pt] \dfrac{s}{(s+1)(s+2)} & \dfrac{s}{(s+4)(s+3)} & \dfrac{1}{s+3}},$$
<p>answer the following questions.</p>
<ol class="parts">
<li>(a) Determine poles and transmission zeros of $G(s)$. <span class="m">14 marks</span></li>
<li>(b) Determine the dimension of the minimum realization of $G(s)$. <span class="m">6 marks</span></li>
</ol>`,
  idea: String.raw`<p><mark>看到"poles and transmission zeros"且 $G$ 不是方阵，就用子式法：</mark>极点多项式 $\Delta(s)$ 是所有子式分母的最小公倍式；零点是所有 $2\times2$ 子式通分到 $\Delta$ 后分子的最大公因式。</p>
<p>(b) 最小实现的维数就是 McMillan 阶 $\deg\Delta$，(a) 做完就直接得到。</p>`,
  route: [
    String.raw`$1\times1$ 子式：元素分母的 lcm（只是下界）`,
    String.raw`三个 $2\times2$ 子式 $m_{12},m_{13},m_{23}$，逐个约分`,
    String.raw`$\Delta(s)=\lcm$ 所有分母：极点（含重数）`,
    String.raw`各子式写成 $\frac{n_i}{\Delta}$，$\gcd(n_i)$：零点`,
    String.raw`(b) $\dim_{\min}=\deg\Delta$`
  ],
  time: String.raw`(a) 14 分，约 25 分钟；(b) 6 分，约 11 分钟。最耗时的是三个 $2\times2$ 子式的通分，括号里先合并成常数再写分母。`,
  notes: [
    String.raw`Week 11 的课堂题单在本题前加了三问（分式、互质、列既约），本页只按试卷的 (a)、(b) 作答；课上的分式作为第 5 步的交叉验证。`,
    String.raw`课上手写的极点只写了 $s=-1,-2,-3,-4$，没有标重数；按子式（以及课上 $\det D$ 的次数 7）应为 $-1,-2,-3$ 各二重、$-4$ 单重，与 past exam 页一致。`,
    String.raw`试卷 $(2,2)$ 元印作 $\frac{s}{(s+4)(s+3)}$，与 $\frac{s}{(s+3)(s+4)}$ 相同。`
  ],
  kps: ["q4-pole-poly", "q4-zeros-minors", "q4-mcmillan", "q4-rpfd", "q4-coprime-test"],
  steps: [
    {
      id: "s1", part: "(a)", method: "c7",
      title: "Minors of order 1: the entries",
      short: "元素分母的 lcm",
      math: String.raw`$$\begin{aligned}&\lcm\big\{s+1,\ (s+2)(s+3),\ (s+1)(s+2),\ (s+3)(s+4),\ s+3\big\}\\ &\quad=(s+1)(s+2)(s+3)(s+4)\end{aligned}$$
<p>degree 4: a lower bound only.</p>`,
      why: String.raw`<p>极点多项式要看<mark>所有阶的子式</mark>，元素就是 1 阶子式。先把它们的分母取最小公倍式，得到 4 次；这只是下界，2 阶子式还会把某些根的重数抬高。</p>`,
      deep: String.raw`<p>五个不同的分母（$(1,1)$ 和 $(1,3)$ 元相同）：$s+1$，$(s+2)(s+3)$，$(s+1)(s+2)$，$(s+3)(s+4)$，$s+3$。每个根在这些分母里最多出现一次，所以 lcm 是四个一次因子的乘积。</p>
<p>如果只到这里就停下，会得出"4 个极点、最小实现 4 维"，(a) 和 (b) 一起丢分。</p>`,
      trap: String.raw`<p>只看元素的分母是最常见的错误：McMillan 阶被低估，(b) 的答案跟着错。</p>`,
      kps: ["q4-pole-poly"]
    },
    {
      id: "s2", part: "(a)", method: "c7", must: true,
      title: "Minors of order 2",
      short: "三个 $2\\times2$ 子式",
      math: String.raw`$$\begin{aligned}m_{12}&=\frac{4s}{(s+1)(s+2)^2(s+3)(s+4)}\\ m_{13}&=\frac{2}{(s+1)^2(s+2)(s+3)}\\ m_{23}&=\frac{-2s}{(s+1)(s+2)(s+3)^2(s+4)}\end{aligned}$$`,
      why: String.raw`<p>$2\times3$ 矩阵有 $\binom32=3$ 个 $2\times2$ 子式，按列 $(1,2)$、$(1,3)$、$(2,3)$ 取。<mark>每个都要通分并约到最简</mark>，否则分母里会多出假的因子。</p>`,
      deep: String.raw`<p>记 $g_{ij}$ 为 $G$ 的元素。</p>
$$\begin{aligned}m_{12}&=g_{11}g_{22}-g_{12}g_{21}\\ &=\frac{s}{(s+1)(s+3)(s+4)}-\frac{s^2}{(s+1)(s+2)^2(s+3)}\\ &=\frac{s\big[(s+2)^2-s(s+4)\big]}{(s+1)(s+2)^2(s+3)(s+4)}\end{aligned}$$
<p>括号 $(s+2)^2-s(s+4)=4$。</p>
$$\begin{aligned}m_{13}&=g_{11}g_{23}-g_{13}g_{21}=\frac{1}{(s+1)(s+3)}-\frac{s}{(s+1)^2(s+2)}\\ &=\frac{(s+1)(s+2)-s(s+3)}{(s+1)^2(s+2)(s+3)}\end{aligned}$$
<p>分子 $s^2+3s+2-s^2-3s=2$。</p>
$$\begin{aligned}m_{23}&=g_{12}g_{23}-g_{13}g_{22}\\ &=\frac{s}{(s+2)(s+3)^2}-\frac{s}{(s+1)(s+3)(s+4)}\end{aligned}$$
<p>通分后分子 $s\big[(s+1)(s+4)-(s+2)(s+3)\big]=s(s^2+5s+4-s^2-5s-6)=-2s$。</p>`,
      trap: String.raw`<p>三个括号都恰好化成常数，这是出题人设计好的。算出来若不是常数，多半是交叉相乘时配错了分母。</p>`,
      check: String.raw`<p>代 $s=1$ 验 $m_{13}$：$g_{11}g_{23}-g_{13}g_{21}=\frac12\cdot\frac14-\frac12\cdot\frac16=\frac1{24}$，公式 $\frac{2}{4\cdot3\cdot4}=\frac1{24}$。✓</p>`,
      pre: ["det-expand"],
      kps: ["q4-pole-poly"],
      anim: {
        type: "derive",
        title: String.raw`子式表：逐个通分`,
        params: {
          frames: [
            { tex: String.raw`$$G=\bm{\cA{g_{11}} & \cB{g_{12}} & \cC{g_{13}}\\ \cA{g_{21}} & \cB{g_{22}} & \cC{g_{23}}},\qquad m_{ij}=\det\big[\text{col } i,\ \text{col } j\big]$$`, note: String.raw`$2\times3$ 的 $G$ 有三个 $2\times2$ 子式：取第 $(1,2)$、$(1,3)$、$(2,3)$ 列。` },
            { tex: String.raw`$$\begin{aligned}m_{12}&=\frac{s}{(s+1)(s+3)(s+4)}-\frac{s^2}{(s+1)(s+2)^2(s+3)}\\ &=\frac{s\,\big[\cA{(s+2)^2-s(s+4)}\big]}{(s+1)(s+2)^2(s+3)(s+4)}\\ &=\frac{\cA{4}s}{(s+1)(s+2)^2(s+3)(s+4)}\end{aligned}$$`, note: String.raw`第 1、2 列：通分后括号里 $s^2+4s+4-s^2-4s=4$。` },
            { tex: String.raw`$$\begin{aligned}m_{13}&=\frac{1}{(s+1)(s+3)}-\frac{s}{(s+1)^2(s+2)}\\ &=\frac{\cB{(s+1)(s+2)-s(s+3)}}{(s+1)^2(s+2)(s+3)}=\frac{\cB{2}}{(s+1)^2(s+2)(s+3)}\end{aligned}$$`, note: String.raw`第 1、3 列：分子化成常数 2，所以 $m_{13}$ 在任何有限点都不为零。` },
            { tex: String.raw`$$\begin{aligned}m_{23}&=\frac{s}{(s+2)(s+3)^2}-\frac{s}{(s+1)(s+3)(s+4)}\\ &=\frac{s\,\big[\cC{(s+1)(s+4)-(s+2)(s+3)}\big]}{(s+1)(s+2)(s+3)^2(s+4)}\\ &=\frac{\cC{-2}s}{(s+1)(s+2)(s+3)^2(s+4)}\end{aligned}$$`, note: String.raw`第 2、3 列：括号里 $(s^2+5s+4)-(s^2+5s+6)=-2$。` },
            { tex: String.raw`$$\Delta=\lcm\left\{\begin{aligned}&\cA{(s+1)(s+2)^2(s+3)(s+4)}\\ &\cB{(s+1)^2(s+2)(s+3)}\\ &\cC{(s+1)(s+2)(s+3)^2(s+4)}\end{aligned}\right\}$$
$$=(s+1)^2(s+2)^2(s+3)^2(s+4)$$`, note: String.raw`每个根取所有分母里的最高次幂：$-1$ 来自 $m_{13}$，$-2$ 来自 $m_{12}$，$-3$ 来自 $m_{23}$，各为二次。` }
          ]
        }
      }
    },
    {
      id: "s3", part: "(a)", method: "c7", must: true, result: true,
      title: "Pole polynomial and poles",
      short: "$\\Delta(s)$ 与极点",
      math: String.raw`$$\Delta(s)=\lcm\{\text{all minor denominators}\}=(s+1)^2(s+2)^2(s+3)^2(s+4)$$
$$\text{poles: } -1,\,-1,\ -2,\,-2,\ -3,\,-3,\ -4$$`,
      why: String.raw`<p>极点多项式（特征多项式）是<mark>所有阶子式分母的最小公倍式</mark>。1 阶子式只给出各根一次，2 阶子式把 $-1$、$-2$、$-3$ 的重数提到 2。</p>`,
      deep: String.raw`<p>取 lcm 的规则：对每个根，取它在所有分母中出现的最高次幂。</p>
<p>$s+1$：元素中 1 次，$m_{13}$ 中 2 次，取 2。$s+2$：$m_{12}$ 中 2 次，取 2。$s+3$：$m_{23}$ 中 2 次，取 2。$s+4$：处处 1 次，取 1。合计 $2+2+2+1=7$ 次。</p>
<p>为什么要用子式：$\Delta$ 必须等于最小实现中 $\det(sI-A)$，它是 $G$ 所有子式的公分母；元素只是其中的 1 阶部分。</p>`,
      trap: String.raw`<p>要写出重数。只写"poles are $-1,-2,-3,-4$"会被认为没有算 2 阶子式。</p>`,
      check: String.raw`<p>交叉验证：Week 11 课上按列取分母的分式 $D=\diag\big((s+1)(s+2),(s+2)(s+3)(s+4),(s+1)(s+3)\big)$，$\det D$ 正好就是这个 $\Delta$（第 5 步）。</p>`,
      kps: ["q4-pole-poly"],
      anim: {
        type: "splane",
        title: String.raw`极点：从元素到 2 阶子式`,
        params: {
          re: [-5, 1], im: [-1.5, 1.5],
          frames: [
            { poles: [[-1, 0], [-2, 0], [-3, 0], [-4, 0]], note: String.raw`只看元素（1 阶子式）：分母的 lcm 是 $(s+1)(s+2)(s+3)(s+4)$，只有 4 个极点。` },
            { poles: [[-1, 0], [-2, 0], [-3, 0], [-4, 0], [-1, 0], [-2, 0], [-3, 0]], marks: [[-1, 0, "×2"], [-2, 0, "×2"], [-3, 0, "×2"]], note: String.raw`加上三个 2 阶子式：$-1$（来自 $m_{13}$）、$-2$（$m_{12}$）、$-3$（$m_{23}$）变成二重，共 7 个极点。` },
            { poles: [[-1, 0], [-2, 0], [-3, 0], [-4, 0], [-1, 0], [-2, 0], [-3, 0]], zeros: [[0, 0]], marks: [[-1, 0, "×2"], [-2, 0, "×2"], [-3, 0, "×2"], [0, 0, "m12 = m23 = 0"]], note: String.raw`零点候选：$s=0$ 让 $m_{12}$ 和 $m_{23}$ 的分子为零。` },
            { poles: [[-1, 0], [-2, 0], [-3, 0], [-4, 0], [-1, 0], [-2, 0], [-3, 0]], marks: [[-1, 0, "×2"], [-2, 0, "×2"], [-3, 0, "×2"], [0, 0, "m13(0) = 1/3"]], note: String.raw`但 $m_{13}(0)=\frac13\ne0$，$G(0)$ 仍满秩，所以 0 不是传输零点：$G(s)$ 没有有限传输零点。` }
          ]
        }
      }
    },
    {
      id: "s4", part: "(a)", method: "c8", must: true, result: true,
      title: "Transmission zeros",
      short: "零点：分子的 gcd",
      math: String.raw`$$m_{12}=\frac{4s(s+1)(s+3)}{\Delta},\qquad m_{13}=\frac{2(s+2)(s+3)(s+4)}{\Delta}$$
$$m_{23}=\frac{-2s(s+1)(s+2)}{\Delta}$$
$$\begin{aligned}&\gcd\big(4s(s+1)(s+3),\ 2(s+2)(s+3)(s+4),\ -2s(s+1)(s+2)\big)\\ &\quad=2\end{aligned}$$
$$\Rightarrow\ \text{no finite transmission zeros}$$`,
      why: String.raw`<p>零点多项式是<mark>最高阶子式通分到同一个分母 $\Delta$ 后，分子的最大公因式</mark>。这里 gcd 是常数，所以没有有限传输零点。</p><p>$s=0$ 让两个子式为零，但第三个不为零：零点要求所有最高阶子式同时为零。</p>`,
      deep: String.raw`<p>通分：$\Delta$ 除以各子式的分母，得到要乘到分子上的因子。</p>
$$\begin{aligned}\frac{\Delta}{(s+1)(s+2)^2(s+3)(s+4)}&=(s+1)(s+3)\\ \frac{\Delta}{(s+1)^2(s+2)(s+3)}&=(s+2)(s+3)(s+4)\\ \frac{\Delta}{(s+1)(s+2)(s+3)^2(s+4)}&=(s+1)(s+2)\end{aligned}$$
<p>三个分子的根：$\{0,-1,-3\}$、$\{-2,-3,-4\}$、$\{0,-1,-2\}$，交集为空，gcd 只剩常数 2。</p>
<p>直接看秩也一样：$G(0)=\bm{1&0&1\\0&0&\frac13}$ 的秩为 2。</p>`,
      trap: String.raw`<p>陷阱：$s=0$ 使 $m_{12}$、$m_{23}$ 为零，不少人就写"零点 $s=0$"。还有一种错法是把各元素的零点（$s=0$ 出现在三个元素里）当成传输零点。</p>`,
      check: String.raw`<p>用第 5 步的分式 $N$：它的三个 $2\times2$ 子式是 $4s$、$2$、$-2s$，没有公共根，同样得出没有零点。✓</p>`,
      kps: ["q4-zeros-minors"],
      anim: {
        type: "surface3d",
        title: String.raw`三个子式合起来的"高度"：只有山峰，没有凹坑`,
        params: {
          f: function (x, y) {
            var r = function (a) { return Math.hypot(x + a, y); };
            var o = Math.hypot(x, y);
            var a = 4 * o / (r(1) * r(2) * r(2) * r(3) * r(4));
            var b = 2 / (r(1) * r(1) * r(2) * r(3));
            var c = 2 * o / (r(1) * r(2) * r(3) * r(3) * r(4));
            return 0.5 * Math.log10(a * a + b * b + c * c);
          },
          box: [-4.8, 1, -1.6, 1.6], zclip: [-2.2, 2.4], zscale: 0.75, cam: [0.12, -2.1, 1.25],
          axes: ["\\sigma", "j\\omega", "\\log_{10}\\|m\\|"],
          points: {
            p1: { at: [-1, 0], tex: "-1", color: "A" },
            p2: { at: [-2, 0], tex: "-2", color: "A" },
            p3: { at: [-3, 0], tex: "-3", color: "A" },
            p4: { at: [-4, 0], tex: "-4", color: "A" },
            o: { at: [0, 0], tex: "s=0", color: "C" }
          },
          frames: [
            { show: ["surface"], note: String.raw`高度是 $\log_{10}\sqrt{|m_{12}|^2+|m_{13}|^2+|m_{23}|^2}$：只有三个子式同时为零时，曲面才会掉成凹坑。` },
            { show: ["surface", "p1", "p2", "p3", "p4"], note: String.raw`山峰在 $-1,-2,-3,-4$：子式的分母在这里为零，就是极点。` },
            { show: ["surface", "p1", "p2", "p3", "p4", "o"], note: String.raw`$s=0$ 处 $m_{12}$、$m_{23}$ 为零，但 $m_{13}(0)=\frac13$，曲面在这里只是斜坡上的一点（高度 $\log_{10}\frac13$），没有凹坑。` },
            { show: ["surface", "p1", "p2", "p3", "p4", "o"], spin: true, note: String.raw`转一圈看：整个 s 平面上没有一处掉到 $-\infty$，所以 $G(s)$ 没有有限传输零点。` }
          ]
        }
      }
    },
    {
      id: "s5", part: "(a)", method: "c2",
      title: "Cross-check with a coprime fraction (the class route)",
      short: "课上路线：分式验证",
      math: String.raw`$$D=\diag\big((s+1)(s+2),\ (s+2)(s+3)(s+4),\ (s+1)(s+3)\big)$$
$$N=GD=\bm{s+2 & s(s+4) & s+3\\ s & s(s+2) & s+1}$$
$$\det D=\Delta(s),\qquad \deg\det D=2+3+2=7$$
$$2\times2\ \text{minors of } N:\ 4s,\ \ 2,\ \ -2s\quad(\text{no common root})$$`,
      why: String.raw`<p>苏老师在 Week 11 先写分式再判断：按列取分母得到 $D$，<mark>$\det D$ 的次数 7 等于 $\deg\Delta$</mark>，说明这个分式已经互质，$\det D$ 的根就是极点，$N$ 的子式给出零点。两条路线答案一致。</p>`,
      deep: String.raw`<p>第 1 列分母 $s+1$、$(s+1)(s+2)$，lcm 为 $(s+1)(s+2)$；第 2 列 $(s+2)(s+3)$、$(s+3)(s+4)$，lcm 为 $(s+2)(s+3)(s+4)$；第 3 列 $s+1$、$s+3$，lcm 为 $(s+1)(s+3)$。</p>
<p>$N=GD$ 逐元：例如 $N_{12}=\frac{s}{(s+2)(s+3)}\cdot(s+2)(s+3)(s+4)=s(s+4)$。</p>
<p>$N$ 的子式：$(s+2)\cdot s(s+2)-s(s+4)\cdot s=4s$；$(s+2)(s+1)-(s+3)s=2$；$s(s+4)(s+1)-(s+3)s(s+2)=-2s$。</p>
<p>课上他还用 $\bm{D\\N}$ 的 $3\times3$ 子式在 $-1,-2,-3,-4$ 处验秩，例如取第 1、4、5 行得 $-2s(s+1)(s+2)$。</p>`,
      check: String.raw`<p>$D_{hc}=I$，且 $\deg\det D=\sum c_j[D]=7$：这个 $D$ 也是列既约的（课堂题单的另一问）。</p>`,
      kps: ["q4-rpfd", "q4-coprime-test"]
    },
    {
      id: "s6", part: "(b)", method: "c9", must: true, result: true,
      title: "Dimension of a minimal realization",
      short: "$\\dim_{\\min}=\\deg\\Delta=7$",
      math: String.raw`$$\dim_{\min}=\delta\,G=\deg\Delta(s)=7$$`,
      why: String.raw`<p>苏老师的"very important lemma"（Week 9）：<mark>任何实现的维数都不小于 McMillan 阶，而且有一种构造恰好达到</mark>，所以最小实现的维数就是 $\deg\Delta$。</p>`,
      deep: String.raw`<p>McMillan 阶 $\delta G$ 定义为极点多项式 $\Delta(s)$ 的次数，也等于任一互质右分式的 $\deg\det D$。这里 $\Delta=(s+1)^2(s+2)^2(s+3)^2(s+4)$，次数 $2+2+2+1=7$。</p>
<p>卷面写法：先写结论所依据的定理（$\dim_{\min}=\delta G$），再写数字。只写"7"会丢方法分。</p>`,
      trap: String.raw`<p>常见错答是 4（只看元素的分母）。按列取分母的分式次数 $2+3+2=7$ 一般只是上界，这里它恰好互质，所以才与 $\deg\Delta$ 相等；不要不加检验就拿它当答案。</p>`,
      kps: ["q4-mcmillan"]
    }
  ]
});
