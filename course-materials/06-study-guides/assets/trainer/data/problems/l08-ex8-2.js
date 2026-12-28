/* EE7204 Exam Trainer problem: Lecture 8, Examples 8.2 and 8.3 (Part II, Prof. Su Rong, School of EEE).
   Source: ../01-lecture-notes/08-polynomial-fraction-applications/lecture-08-polynomial-fraction-applications.md
   (slides 14 and 15); worked as on chapter-08-polynomial-fraction-applications.html#zeros (which
   corrects the Example 8.3 misprint), re-verified with exact arithmetic (tmp/exam-trainer/verify/l08-ex8-2.js). */
TRAINER.add({
  id: "l08-ex8-2",
  slot: "q4",
  order: 80,
  part: "II",
  level: "high",
  levelWhy: String.raw`苏老师 Week 9（1:18）说极点和零点 "The second one is very important"，Week 13 称其 "very typical"；2025-2026 Q4 考的就是传输零点，而且答案正是"没有传输零点"，正是例 8.3 的教训。`,
  levelRef: "exam-focus.html#h-zeros",
  title: String.raw`Examples 8.2 and 8.3: poles and transmission zeros, and why entries mislead`,
  titleZh: String.raw`例 8.2 与 8.3：极点、传输零点，以及元素零点的误导`,
  source: {
    kind: "lecture", label: "Lecture 8, Examples 8.2 and 8.3", short: "例 8.2/8.3",
    ref: "../../01-lecture-notes/08-polynomial-fraction-applications/lecture-08-polynomial-fraction-applications.md"
  },
  badges: [{ kind: "class", text: "苏老师课上讲过：Week 9, 1:34" }],
  statement: String.raw`<p>Find the poles and transmission zeros of</p>
$$G_a(s)=\bm{\dfrac{s+2}{(s+1)^2} & 0\\[6pt] 0 & \dfrac{s+1}{(s+2)^2}}=\bm{s+2 & 0\\ 0 & s+1}\bm{(s+1)^2 & 0\\ 0 & (s+2)^2}^{-1}$$
<p>(Example 8.2, a CRPFD) and of</p>
$$G_b(s)=\bm{\dfrac{s+1}{(s+3)^2} & 0\\[6pt] 0 & \dfrac{s+2}{(s+4)^2}\\[6pt] \dfrac{s+2}{(s+5)^2} & \dfrac{s+1}{(s+5)^2}}$$
<p>(Example 8.3, $G_b=D_L^{-1}N_L$ with $D_L=\diag\big((s+3)^2,(s+4)^2,(s+5)^2\big)$, $N_L=\bm{s+1 & 0\\ 0 & s+2\\ s+2 & s+1}$).</p>`,
  idea: String.raw`<p><mark>两个反例，一正一反：</mark>例 8.2 中极点和零点重合在 $-1$、$-2$，而且不对消，$\det G$ 却把零点"约掉"了；例 8.3 中各元素都有零点 $-1$ 或 $-2$，但 $G$ 没有任何传输零点。结论：零点只能由互质分式的 $N$（或最高阶子式通分到 $\Delta$ 后的分子）判断。</p>`,
  route: [
    String.raw`例 8.2：分式已互质，$\det D$ 给极点，$\det N$ 给零点`,
    String.raw`例 8.2：$\det G=\frac{1}{(s+1)(s+2)}$ 看不出零点，要通分到 $\Delta$`,
    String.raw`例 8.3：三个 $2\times2$ 子式，$\Delta_b$ 为 6 次`,
    String.raw`例 8.3：分子的 gcd 为 1：没有传输零点`
  ],
  time: String.raw`讲义例题。期末的"poles and transmission zeros"占 14 分（2025-2026 Q4），约 25 分钟；这两个小例子各约 6 分钟。`,
  notes: [
    String.raw`讲义例 8.3 的 $(1,1)$ 元印成 $\frac{s+1}{(s+3)^3}$，而 $D_L$ 中是 $(s+3)^2$；按 $(s+3)^2$ 分解才等于 $G_b$（第 8 章指南已指出；Week 9 约 1:36 他念到 "to the power three" 后似乎改口，但字幕不清，不能确认）。无论哪种，零点结论不变；但按印刷的 $(s+3)^3$，$-3$ 会变成三重极点、$\Delta_b$ 为 7 次。本页题面用 $(s+3)^2$。`,
    String.raw`"元素的零点不是传输零点"在讲义中是例 8.3（第 15 页，exam-focus 的 h-zeros 行同样记在例 8.3 名下）；例 8.2 讲的是极点与零点重合。本题两例都做。`,
    String.raw`例 8.3 讲义用的是左分式 $D_L^{-1}N_L$（左分式不考，Week 8）；本页的主线用 $G_b$ 的子式，$N_L$ 只作核对。`
  ],
  kps: ["q4-pole-poly", "q4-zeros-minors", "q4-pz-coincide", "q4-coprime-test"],
  steps: [
    {
      id: "s1", part: "Ex 8.2", method: "c2",
      title: "The fraction is coprime",
      short: "例 8.2：已互质",
      math: String.raw`$$\bm{D(-1)\\ N(-1)}=\bm{0 & 0\\ 0 & 1\\ 1 & 0\\ 0 & 0},\qquad \bm{D(-2)\\ N(-2)}=\bm{1 & 0\\ 0 & 0\\ 0 & 0\\ 0 & -1}$$
<p>rank 2 at both roots of $\det D$: coprime.</p>`,
      why: String.raw`<p>读极点零点之前必须确认<mark>分式互质</mark>。对角阵的每个对角元都是互质的单变量分式（$s+2$ 与 $(s+1)^2$ 无公因子），秩检验也确认了。</p>`,
      deep: String.raw`<p>$\det D=(s+1)^2(s+2)^2$，根 $-1$、$-2$。$s_0=-1$：$D(-1)=\diag(0,1)$，$N(-1)=\diag(1,0)$，叠起来的四行里有 $[0\ 1]$ 和 $[1\ 0]$，秩 2。$s_0=-2$ 同理。</p>`,
      kps: ["q4-coprime-test"]
    },
    {
      id: "s2", part: "Ex 8.2", method: "c7", must: true, result: true,
      title: "Poles of $G_a$",
      short: "极点 $-1,-1,-2,-2$",
      math: String.raw`$$\det D=(s+1)^2(s+2)^2\ \Rightarrow\ \text{poles } -1,\,-1,\ -2,\,-2\qquad(\delta G_a=4)$$`,
      why: String.raw`<p>互质分式中<mark>极点就是 $\det D$ 的根</mark>：两个二重极点。子式法核对：元素分母 $(s+1)^2$、$(s+2)^2$，$\det G_a$ 的分母 $(s+1)(s+2)$，lcm 仍是 $(s+1)^2(s+2)^2$。</p>`,
      kps: ["q4-pole-poly"]
    },
    {
      id: "s3", part: "Ex 8.2", method: "c8", must: true, result: true,
      title: "Transmission zeros of $G_a$",
      short: "零点 $-1,-2$",
      math: String.raw`$$\det N=(s+2)(s+1)\ \Rightarrow\ \text{transmission zeros } -1,\ -2$$
$$\text{but}\quad \det G_a=\frac{(s+2)(s+1)}{(s+1)^2(s+2)^2}=\frac{1}{(s+1)(s+2)}$$`,
      why: String.raw`<p>方阵时零点是 $\det N$ 的根。<mark>$\det G_a$ 约分后看不到零点</mark>：零点和极点在同一位置，约分把它们"抵消"了。所以要用 $N$，或者把 $\det G$ 写在 $\Delta$ 上不约分：$\det G_a=\frac{(s+1)(s+2)}{\Delta}$，分子给出零点。</p>`,
      deep: String.raw`<p>子式法的正确写法：最高阶子式只有 $\det G_a$，先求 $\Delta=(s+1)^2(s+2)^2$，再把 $\det G_a$ 改写成 $\frac{n(s)}{\Delta(s)}$：$n(s)=\Delta\cdot\det G_a=(s+1)(s+2)$。</p>
<p>这就是为什么 2025-2026 Q4 的解法要"通分到 $\Delta$"再取 gcd，而不是看约分后的子式。</p>`,
      trap: String.raw`<p>单变量系统里零极点重合就会对消；多变量系统里不一定。看到 $\det G$ 没有分子零点，不要直接写"没有零点"。</p>`,
      kps: ["q4-zeros-minors", "q4-pz-coincide"],
      anim: {
        type: "splane",
        title: String.raw`极点与零点重合，却不对消`,
        params: {
          re: [-3, 1], im: [-1.2, 1.2],
          frames: [
            { poles: [[-1, 0], [-1, 0], [-2, 0], [-2, 0]], marks: [[-1, 0, "×2"], [-2, 0, "×2"]], note: String.raw`$\det D=(s+1)^2(s+2)^2$：$-1$、$-2$ 各是二重极点。` },
            { poles: [[-1, 0], [-1, 0], [-2, 0], [-2, 0]], zeros: [[-1, 0], [-2, 0]], marks: [[-1, 0, "pole ×2 + zero"], [-2, 0, "pole ×2 + zero"]], note: String.raw`$\det N=(s+1)(s+2)$：零点也在 $-1$、$-2$。通道 1 的极点 $-1$ 配零点 $-2$，通道 2 正好相反，方向不同，所以不对消。` }
          ]
        }
      }
    },
    {
      id: "s4", part: "Ex 8.2", method: "c8",
      title: "Why nothing cancels: directions",
      short: "方向不同，不对消",
      math: String.raw`$$s_0=-1:\quad D(-1)=\bm{0 & 0\\ 0 & 1}\ (\ker=e_1),\qquad N(-1)=\bm{1 & 0\\ 0 & 0}\ (\ker=e_2)$$`,
      why: String.raw`<p>在 $s_0=-1$，$D$ 在 $e_1$ 方向降秩（极点属于通道 1），$N$ 在 $e_2$ 方向降秩（零点属于通道 2）。<mark>同一点，不同方向</mark>，所以 McMillan 阶仍是 4。</p>`,
      deep: String.raw`<p>对角系统可以拆成两个单变量系统：$\frac{s+2}{(s+1)^2}$ 和 $\frac{s+1}{(s+2)^2}$。每个通道内部都没有零极点对消；只是第一个的零点 $-2$ 恰好是第二个的极点。</p>
<p>$s_0=-2$ 时情况相反：$D(-2)=\diag(1,0)$，$N(-2)=\diag(0,-1)$。</p>`,
      kps: ["q4-pz-coincide"]
    },
    {
      id: "s5", part: "Ex 8.3", method: "c7", must: true,
      title: "Minors of the tall $G_b$",
      short: "例 8.3：三个子式",
      math: String.raw`$$m_{12}=\frac{(s+1)(s+2)}{(s+3)^2(s+4)^2},\qquad m_{13}=\frac{(s+1)^2}{(s+3)^2(s+5)^2}$$
$$m_{23}=\frac{-(s+2)^2}{(s+4)^2(s+5)^2},\qquad \Delta_b=(s+3)^2(s+4)^2(s+5)^2$$`,
      why: String.raw`<p>$3\times2$ 的 $G_b$ 有三个 $2\times2$ 子式（选两行）。<mark>极点多项式 $\Delta_b$ 是所有子式分母的 lcm</mark>，6 次，等于 $\det D_L$。</p>`,
      deep: String.raw`<p>第 1、2 行：$\frac{s+1}{(s+3)^2}\cdot\frac{s+2}{(s+4)^2}-0$。第 1、3 行：$\frac{s+1}{(s+3)^2}\cdot\frac{s+1}{(s+5)^2}-0$。第 2、3 行：$0-\frac{s+2}{(s+4)^2}\cdot\frac{s+2}{(s+5)^2}$。</p>
<p>极点：$-3,-3,-4,-4,-5,-5$。</p>`,
      kps: ["q4-pole-poly"]
    },
    {
      id: "s6", part: "Ex 8.3", method: "c8", must: true, result: true,
      title: "No transmission zeros, although the entries have zeros",
      short: "元素有零点，$G$ 没有",
      math: String.raw`$$m_{12}=\frac{(s+1)(s+2)(s+5)^2}{\Delta_b},\qquad m_{13}=\frac{(s+1)^2(s+4)^2}{\Delta_b}$$
$$m_{23}=\frac{-(s+2)^2(s+3)^2}{\Delta_b}$$
$$\gcd=1\ \Rightarrow\ \text{no transmission zeros}$$`,
      why: String.raw`<p>三个分子没有公共根：$-1$ 不是 $m_{23}$ 分子的根，$-2$ 不是 $m_{13}$ 分子的根。<mark>各元素的零点 $-1$、$-2$ 都不是 $G_b$ 的传输零点</mark>。这正是 2025-2026 Q4 的陷阱。</p>`,
      deep: String.raw`<p>用 $N_L$ 核对（$\rank G=\rank N_L$）：$N_L$ 的三个子式 $(s+1)(s+2)$、$(s+1)^2$、$-(s+2)^2$ 同样没有公共根；$N_L(-1)=\bm{0&0\\0&1\\1&0}$、$N_L(-2)=\bm{-1&0\\0&0\\0&-1}$ 都是秩 2。</p>
<p>物理含义：在 $s_0=-1$，第 1 个输出看不到 $u_1$，但第 3 个输出看得到；没有一个输入方向能让所有输出同时为零。</p>`,
      trap: String.raw`<p>把元素的分子零点列出来当答案是最常见的错误。必须看所有最高阶子式是否同时为零。</p>`,
      kps: ["q4-zeros-minors"],
      anim: {
        type: "surface3d",
        title: String.raw`$G_b$ 的子式"高度"：元素零点处没有凹坑`,
        params: {
          f: function (x, y) {
            var r = function (a) { return Math.hypot(x + a, y); };
            var a = r(1) * r(2) / (r(3) * r(3) * r(4) * r(4));
            var b = r(1) * r(1) / (r(3) * r(3) * r(5) * r(5));
            var c = r(2) * r(2) / (r(4) * r(4) * r(5) * r(5));
            return 0.5 * Math.log10(a * a + b * b + c * c);
          },
          box: [-5.8, 0.4, -1.6, 1.6], zclip: [-3, 1.5], zscale: 0.75, cam: [0.15, -2.1, 1.25],
          axes: ["\\sigma", "j\\omega", "\\log_{10}\\|m\\|"],
          points: {
            e1: { at: [-1, 0], tex: "-1", color: "C" },
            e2: { at: [-2, 0], tex: "-2", color: "C" },
            p3: { at: [-3, 0], tex: "-3", color: "A" },
            p4: { at: [-4, 0], tex: "-4", color: "A" },
            p5: { at: [-5, 0], tex: "-5", color: "A" }
          },
          frames: [
            { show: ["surface", "p3", "p4", "p5"], note: String.raw`高度是 $\log_{10}\sqrt{|m_{12}|^2+|m_{13}|^2+|m_{23}|^2}$。山峰在 $-3,-4,-5$：$\Delta_b$ 的根，也就是极点。` },
            { show: ["surface", "p3", "p4", "p5", "e1", "e2"], note: String.raw`绿点是元素的零点 $-1$、$-2$：这里只有一两个子式为零，第三个不为零，曲面只是低一些，没有掉到 $-\infty$。` },
            { show: ["surface", "p3", "p4", "p5", "e1", "e2"], spin: true, note: String.raw`整个 s 平面没有一个真正的凹坑：$G_b$ 没有传输零点。` }
          ]
        }
      }
    }
  ]
});
