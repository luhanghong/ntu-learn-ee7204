/* EE7204 Exam Trainer problem: Assignment 2 Q2 (Part II, Prof. Su Rong, School of EEE).
   Source: ../04-assignments/02-assignment-2/assignment-02.md (question text); self-written
   solution, every number checked with exact arithmetic. */
TRAINER.add({
  id: "a2-q2",
  slot: "q4",
  order: 40,
  part: "II",
  level: "high",
  levelWhy: String.raw`(1) 到 (3) 是 Q4 的标准内容：互质分式在 2023-2024、2024-2025 两年 Q4 出现，极点零点在 2025-2026 Q4 出现且苏老师 Week 13 称其 "very typical"。(4) 的构造过程苏老师 Week 11（0:28:31）说不会考，只标那几步为不考，整题按 (1) 到 (3) 定级。`,
  levelRef: "exam-focus.html#p-q4",
  title: String.raw`Coprime fraction, poles and zeros, column reducedness and a minimal realization of a $3\times2$ $G(s)$`,
  titleZh: String.raw`$3\times2$ 传递矩阵：互质分式、极点零点、列既约、最小实现`,
  source: {
    kind: "assignment", label: "Assignment 2 Q2", short: "A2 Q2",
    ref: "../../04-assignments/02-assignment-2/assignment-02.md"
  },
  statement: String.raw`<p>Given a matrix transfer function</p>
$$G(s)=\bm{\frac{2}{s+1} & \frac{2}{s+4}\\[4pt] \frac{s+2}{(s+1)^2} & \frac{s+2}{(s+4)(s+1)}\\[4pt] \frac{s+2}{(s+1)(s+4)} & \frac{s+2}{(s+4)^2}}$$
<p>of a MIMO system,</p>
<ol class="parts">
<li>(1) Find one coprime right polynomial fraction description $G(s)=N(s)D(s)^{-1}$.</li>
<li>(2) Determine all poles and transmission zeros of $G(s)$.</li>
<li>(3) Determine whether $D(s)$ is column reduced. If not, make it column reduced.</li>
<li>(4) Determine a minimal realization of $G(s)$ by using integrator coefficient matrices.</li>
</ol>`,
  idea: String.raw`<p><mark>先看出 $G$ 是一列乘一行</mark>：$G=h(s)\,g(s)^T$，秩只有 1。所以存在一个方向，输入沿它走时输出恒为零；让这个方向成为 $D$ 的一列，$N$ 的对应列就是零，互质分式几乎不用算。</p>
<p>极点和零点不依赖分式：直接从 $G$ 的子式读出极点多项式，次数为 4，再与 $\deg\det D$ 比较就证明了互质。(4) 的构造不考，但维数 4 要会。</p>`,
  route: [
    String.raw`$G=hg^T$，$G\,[\,s+1\ \ {-(s+4)}\,]^T=0$`,
    String.raw`(1) 选另一列使 $g^T$ 变成 $[1\ 0]$，再吸收 $h$ 的分母，得到 $N$、$D$`,
    String.raw`(2) 子式：极点多项式 $(s+1)^2(s+4)^2$，分子无公根，没有零点`,
    String.raw`(1) $\deg\det D=4$ 等于 McMillan 阶：互质`,
    String.raw`(3) $D_{hc}$ 可逆：列既约`,
    String.raw`(4) 读系数写出 $A$、$B$、$C$`
  ],
  time: String.raw`作业题没有分值。按期末节奏：(1) 约 10 分钟，(2) 约 8 分钟，(3) 约 3 分钟；(4) 的构造约 10 分钟，期末只需写出维数。`,
  notes: [
    String.raw`$G$ 的正常秩为 1，小于 $\min(m,p)=2$，所以定义 8.3 "$\rank N(s_0)\lt2$" 的前提不成立（照字面读，每个复数都是零点）。本页按一般读法"秩低于正常秩"，结论是没有传输零点。若题目本意是满秩的 $G$，则某个元素可能印错；这里按印刷的题目作答。`,
    String.raw`(4) 的构造：苏老师 Week 11（0:28:31）说构造最小实现 "will never be tested"，exam-focus 的不考清单也列了它；Week 9（1:12）说小测可能问 $A_0$、$B_0$。本页保留这几步，标为不考。`,
    String.raw`互质分式不唯一：右乘任何幺模矩阵都得到另一个正确答案。核对时看 $ND^{-1}=G$ 和 $\deg\det D=4$。`
  ],
  kps: ["q4-rpfd", "q4-coprime-test", "q4-pole-poly", "q4-zeros-minors", "q4-normal-rank", "q4-coldeg", "q4-mcmillan", "q4-realize"],
  steps: [
    {
      id: "s1", part: "(1)", method: "c1", must: true,
      title: "Outer product and the blocked direction",
      short: "$G=hg^T$，秩 1",
      math: String.raw`$$G=\underbrace{\bm{2\\[2pt] \frac{s+2}{s+1}\\[4pt] \frac{s+2}{s+4}}}_{h(s)}\underbrace{\bm{\frac{1}{s+1} & \frac{1}{s+4}}}_{g(s)^T},\qquad G\bm{s+1\\ -(s+4)}=h\,(1-1)=0$$`,
      why: String.raw`<p>三行都是 $g^T$ 的倍数。<mark>沿 $[\,s+1\ \ {-(s+4)}\,]^T$ 方向的输入完全不出现在输出里</mark>，这一列放进 $D$，$N$ 的对应列就是零。</p>`,
      kps: ["q4-normal-rank"]
    },
    {
      id: "s2", part: "(1)", method: "c1", must: true, result: true,
      title: "Build D column by column",
      short: "$N$、$D$",
      math: String.raw`$$g^T\bm{0 & s+1\\ s+4 & -(s+4)}=\bm{1 & 0},\qquad h=\frac{n(s)}{(s+1)(s+4)},\quad n=\bm{2(s+1)(s+4)\\ (s+2)(s+4)\\ (s+1)(s+2)}$$
$$D(s)=\bm{0 & s+1\\ (s+1)(s+4)^2 & -(s+4)},\qquad N(s)=\bm{2(s+1)(s+4) & 0\\ (s+2)(s+4) & 0\\ (s+1)(s+2) & 0}$$`,
      why: String.raw`<p>第一列只要让 $g^T$ 乘出 1，取 $[0\ \ s+4]^T$ 最简单；<mark>再把它乘上 $h$ 的公分母 $(s+1)(s+4)$，$N$ 就成了多项式</mark>。</p>`,
      deep: String.raw`<p>$GD$ 的第一列：$h\cdot\frac{1}{s+4}\cdot(s+1)(s+4)^2=h(s+1)(s+4)=n$；第二列为零。所以 $GD=N$，即 $G=ND^{-1}$。</p>`,
      check: String.raw`<p>$\det D=-(s+1)^2(s+4)^2$，不恒为零，$D^{-1}$ 存在。✓</p>`,
      kps: ["q4-rpfd"]
    },
    {
      id: "s3", part: "(2)", method: "c7", must: true, result: true,
      title: "Poles from the minors of G",
      short: "极点 $-1,-1,-4,-4$",
      math: String.raw`$$1\times1:\ \text{denominators } s+1,\ s+4,\ (s+1)^2,\ (s+1)(s+4),\ (s+4)^2;\qquad 2\times2:\ \text{all zero}$$
$$p(s)=\lcm=(s+1)^2(s+4)^2\ \Rightarrow\ \text{poles } -1,\,-1,\,-4,\,-4,\qquad \delta G=4$$`,
      why: String.raw`<p>子式法不需要先有互质分式。<mark>秩为 1，所有二阶子式恒为零</mark>，极点多项式只由元素的分母决定。</p>`,
      trap: String.raw`<p>按列取分母得到的 $\diag\big((s+1)^2(s+4),\ (s+1)(s+4)^2\big)$ 行列式是 6 次，直接读极点会多出两个假极点。</p>`,
      kps: ["q4-pole-poly", "q4-mcmillan"],
      anim: {
        type: "splane",
        title: String.raw`为什么必须先互质`,
        params: {
          re: [-5, 1], im: [-1.5, 1.5],
          frames: [
            { poles: [[-1, 0], [-1, 0], [-4, 0], [-4, 0], [-1, 0], [-4, 0]], marks: [[-1, 0, "×3"], [-4, 0, "×3"]], note: String.raw`按列取分母的对角阵行列式是 $(s+1)^3(s+4)^3$：6 个根，其中两个是公因子 $(s+1)(s+4)$ 带来的假极点。` },
            { poles: [[-1, 0], [-1, 0], [-4, 0], [-4, 0]], marks: [[-1, 0, "×2"], [-4, 0, "×2"]], note: String.raw`子式法给出 $p(s)=(s+1)^2(s+4)^2$：真正的极点 $-1,-1,-4,-4$，McMillan 阶 4。` }
          ]
        }
      }
    },
    {
      id: "s4", part: "(1)", method: "c6", must: true, result: true,
      title: "Coprimeness by counting degrees",
      short: "$\\deg\\det D=4$：互质",
      math: String.raw`$$\deg\det D=4=\delta G\ \Rightarrow\ N,\ D\ \text{right coprime}$$
$$\text{check:}\quad \bm{D(-1)\\ N(-1)}:\ \begin{vmatrix}0 & -3\\ 3 & 0\end{vmatrix}=9,\qquad \bm{D(-4)\\ N(-4)}:\ \begin{vmatrix}0 & -3\\ 6 & 0\end{vmatrix}=18$$`,
      why: String.raw`<p>若还有非幺模的公因子，约掉后 $\deg\det D$ 会低于 4，但它不可能低于 McMillan 阶。<mark>次数已经到底，所以互质</mark>。</p>`,
      deep: String.raw`<p>秩检验核对：$s=-1$ 时 $D=\bm{0&0\\0&-3}$，$n(-1)=[0\ 3\ 0]^T$，取 $D$ 第 2 行和 $N$ 第 2 行；$s=-4$ 时 $D=\bm{0&-3\\0&0}$，$n(-4)=[0\ 0\ 6]^T$，取 $D$ 第 1 行和 $N$ 第 3 行。两处秩都是 2。</p>`,
      kps: ["q4-coprime-test", "q4-mcmillan"]
    },
    {
      id: "s5", part: "(2)", method: "c8", must: true, result: true,
      title: "Transmission zeros of a rank-one G",
      short: "无传输零点",
      math: String.raw`$$G=\frac{1}{p(s)}\big[\text{numerators}\big]:\quad 2(s+1)(s+4)^2,\ \ 2(s+1)^2(s+4),\ \ (s+2)(s+4)^2,\ \ (s+2)(s+1)^2,\ \dots$$
$$\gcd=1\ \Rightarrow\ \text{no transmission zeros}$$`,
      why: String.raw`<p>零点看最高阶<b>非零</b>子式，这里是一阶。<mark>全部通分到 $p(s)$ 后，分子的公因式就是零点多项式</mark>，这里没有公共根。</p>`,
      deep: String.raw`<p>可能的公共根只有 $-1,-2,-4$。$s=-1$：$(s+2)(s+4)^2=9$；$s=-4$：$(s+2)(s+1)^2=-18$；$s=-2$：$2(s+1)(s+4)^2=-8$。每处都有一个分子不为零。</p>
<p>与分式一致：$N(s_0)=n(s_0)[1\ 0]$ 的秩恒为 1，从不低于正常秩。</p>`,
      trap: String.raw`<p>元素里的 $s+2$ 不是传输零点：第一行没有这个因子。卷面上写明 normal rank 为 1，定义 8.3 的满秩前提不成立。</p>`,
      pre: ["q4-zeros-minors"],
      kps: ["q4-normal-rank", "q4-zeros-minors"],
      anim: {
        type: "surface3d",
        title: String.raw`$\|n(s)\|$ 没有凹坑：秩从不低于 1`,
        params: {
          f: function (x, y) {
            var r = function (a) { return Math.hypot(x + a, y); };
            var a = 2 * r(1) * r(4), b = r(2) * r(4), c = r(2) * r(1);
            return 0.5 * Math.log10(a * a + b * b + c * c);
          },
          box: [-5, 1, -1.8, 1.8], zclip: [-1, 3], zscale: 0.8, cam: [0.15, -2.2, 1.3],
          axes: ["\\sigma", "j\\omega", "\\log_{10}\\|n\\|"],
          points: {
            z1: { at: [-1, 0], tex: "-1", color: "C" },
            z2: { at: [-2, 0], tex: "-2", color: "C" },
            z4: { at: [-4, 0], tex: "-4", color: "C" }
          },
          frames: [
            { show: ["surface"], note: String.raw`高度是 $\log_{10}\sqrt{|n_1|^2+|n_2|^2+|n_3|^2}$：只有三个元素同时为零，$N(s_0)=n(s_0)[1\ \ 0]$ 的秩才会降到 0。` },
            { show: ["surface", "z1", "z2", "z4"], note: String.raw`$-1$、$-2$、$-4$ 处各有两个元素为零，但第三个不为零：高度分别是 $\log_{10}3$、$\log_{10}4$、$\log_{10}6$，没有凹坑。` },
            { show: ["surface", "z1", "z2", "z4"], spin: true, note: String.raw`整个平面都没有掉到 $-\infty$ 的点：$N(s_0)$ 的秩永远是正常秩 1，所以没有传输零点。` }
          ]
        }
      }
    },
    {
      id: "s6", part: "(3)", method: "c4", must: true, result: true,
      title: "Column reduced?",
      short: "$\\det D_{hc}=-1$：列既约",
      math: String.raw`$$c_1=3,\ \ c_2=1,\qquad D_{hc}=\bm{0 & 1\\ 1 & -1},\qquad \det D_{hc}=-1\ne0$$`,
      why: String.raw`<p>第 1 列最高次 3，只在第 2 行出现；第 2 列最高次 1，两行都有。<mark>$D_{hc}$ 可逆，不需要列变换</mark>。</p>`,
      check: String.raw`<p>$c_1+c_2=4=\deg\det D$。✓</p>`,
      kps: ["q4-coldeg"]
    },
    {
      id: "s7", part: "(4)", method: "c9", must: true, result: true,
      title: "Dimension of the minimal realization",
      short: "维数 4",
      math: String.raw`$$n=c_1+c_2=\delta G=4,\qquad c_1[N]=2\lt3,\quad \text{second column of } N \text{ is zero}$$`,
      why: String.raw`<p>互质且列既约时，<mark>积分器个数等于列次数之和，也等于 McMillan 阶</mark>，所以最小。期末只问到这一步。</p>`,
      kps: ["q4-mcmillan"]
    },
    {
      id: "s8", part: "(4)", method: "c9",
      out: String.raw`不考：苏老师 Week 11（0:28:31）说构造最小实现 "will never be tested"，期末只问维数；了解步骤即可。`,
      title: "Integrator coefficient matrices",
      short: "$D_l$、$N_l$",
      math: String.raw`$$\Psi^T=\bm{1 & s & s^2 & 0\\ 0 & 0 & 0 & 1},\qquad (s+1)(s+4)^2=s^3+9s^2+24s+16$$
$$D_l=\bm{0 & 0 & 0 & 1\\ 16 & 24 & 9 & -4},\qquad N_l=\bm{8 & 10 & 2 & 0\\ 8 & 6 & 1 & 0\\ 2 & 3 & 1 & 0}$$`,
      why: String.raw`<p>$D=D_{hc}\diag(s^3,s)+D_l\Psi$，$N=N_l\Psi$：<mark>去掉每列最高次项，剩下的系数按 $1,s,s^2\,|\,1$ 排开</mark>。</p>`,
      kps: ["q4-realize"]
    },
    {
      id: "s9", part: "(4)", method: "c9", result: true,
      out: String.raw`不考：构造过程苏老师 Week 11（0:28:31）说不会考；Week 9（1:12）提到小测可能问 $A_0$、$B_0$。`,
      title: "Minimal realization",
      short: "$A$、$B$、$C$",
      math: String.raw`$$D_{hc}^{-1}=\bm{1 & 1\\ 1 & 0},\qquad D_{hc}^{-1}D_l=\bm{16 & 24 & 9 & -3\\ 0 & 0 & 0 & 1}$$
$$A=\bm{0 & 1 & 0 & 0\\ 0 & 0 & 1 & 0\\ -16 & -24 & -9 & 3\\ 0 & 0 & 0 & -1},\qquad B=\bm{0 & 0\\ 0 & 0\\ 1 & 1\\ 1 & 0},\qquad C=N_l$$`,
      why: String.raw`<p>每条积分器链的末行接收反馈：<mark>$A$ 的第 3、4 行是 $-D_{hc}^{-1}D_l$ 的两行，$B$ 的这两行是 $D_{hc}^{-1}$</mark>。第 1、2 行是移位。</p>`,
      check: String.raw`<p>$\det(sI-A)=(s^3+9s^2+24s+16)(s+1)=(s+1)^2(s+4)^2$ ✓；$C(sI-A)^{-1}B=G$ 已逐元精确验证，能控和能观矩阵的秩都是 4。✓</p>`,
      kps: ["q4-realize"]
    }
  ]
});
