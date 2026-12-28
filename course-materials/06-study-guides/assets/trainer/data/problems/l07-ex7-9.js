/* EE7204 Exam Trainer problem: Lecture 7, Example 7.9 (Part II, Prof. Su Rong, School of EEE).
   Source: ../01-lecture-notes/07-polynomial-fraction-description/lecture-07-polynomial-fraction-description.md
   (slides 26 to 28); solution as on chapter-07-polynomial-fraction-description.html (Example 7.9,
   which corrects the slide slip), re-verified with exact arithmetic (tmp/exam-trainer/verify/l07-ex7-9.js). */
TRAINER.add({
  id: "l07-ex7-9",
  slot: "q4",
  order: 60,
  part: "II",
  level: "high",
  levelWhy: String.raw`苏老师 Week 8（1:20:16）说用初等行变换求 GCRD "typically still frequently appear in the final exam"；不过 2023-2024 和 2024-2025 两年 Q4 给出的分式恰好都已互质，真正约 GCRD 的计算还没在期末出现过。`,
  levelRef: "exam-focus.html#h-gcrd",
  title: String.raw`Example 7.9: a coprime fraction by dividing out a GCRD`,
  titleZh: String.raw`例 7.9：用 GCRD 约出互质分式`,
  source: {
    kind: "lecture", label: "Lecture 7, Example 7.9", short: "例 7.9",
    ref: "../../01-lecture-notes/07-polynomial-fraction-description/lecture-07-polynomial-fraction-description.md"
  },
  badges: [{ kind: "class", text: "苏老师课上讲过：Week 8, 1:47" }],
  statement: String.raw`<p>Find a CRPFD of the transfer function matrix</p>
$$G(s)=\bm{\dfrac{1}{s} & \dfrac{s+1}{s^2} & 0\\[8pt] \dfrac{s+1}{s+2} & 0 & \dfrac{s}{s+2}}.$$`,
  idea: String.raw`<p><mark>标准三步：先写一个容易的分式，再验秩发现不互质，最后行变换求 GCRD 并约掉。</mark>按列取分母得到 5 次的 $D$，而 McMillan 阶只有 3，所以一定有 2 次的公因子要约。</p>`,
  route: [
    String.raw`按列取分母：$D=\diag\big(s(s+2),s^2,s+2\big)$，$N=GD$`,
    String.raw`$s_0=0$（和 $-2$）处 $\rank\bm{D\\N}=2\lt3$：不互质`,
    String.raw`行变换 $\bm{D\\N}\to\bm{R\\0}$`,
    String.raw`$\bar D=DR^{-1}$，$\bar N=NR^{-1}$`,
    String.raw`核对：$\deg\det\bar D=3=\delta G$`
  ],
  time: String.raw`讲义例题。若作为期末一问（约 10 分），行变换约 12 分钟，其余约 6 分钟；行变换每一步写出所用的初等变换。`,
  notes: [
    String.raw`讲义第 26 页中间那个矩阵把 $(1,2)$ 元印成 $\frac{s+2}{s^2}$，应为 $\frac{s+1}{s^2}$（第 7 章指南已更正）；后面的 $N$ 用的是正确值。`,
    String.raw`讲义只在 $s_0=0$ 处验秩；在 $s_0=-2$ 处秩同样只有 2（第 7 章指南补充），这两个点正是 $\det R=-2s(s+2)$ 的根。`,
    String.raw`讲义的每个箭头合并了几个初等行变换，动画把它们逐一写出，并已逐个矩阵精确验算。`
  ],
  kps: ["q4-rpfd", "q4-coprime-test", "q4-gcrd", "q4-mcmillan"],
  steps: [
    {
      id: "s1", part: "", method: "c1", must: true,
      title: "One lcm per column",
      short: "按列取分母",
      math: String.raw`$$D=\bm{s(s+2) & 0 & 0\\ 0 & s^2 & 0\\ 0 & 0 & s+2},\qquad N=GD=\bm{s+2 & s+1 & 0\\ s(s+1) & 0 & s}$$
$$\deg\det D=2+2+1=5$$`,
      why: String.raw`<p>各列分母的最小公倍式：$s(s+2)$、$s^2$、$s+2$。<mark>这样得到的分式一定成立，但不一定互质</mark>，次数 5 只是上界。</p>`,
      deep: String.raw`<p>第 1 列：$\frac1s\cdot s(s+2)=s+2$，$\frac{s+1}{s+2}\cdot s(s+2)=s(s+1)$。第 2 列：$\frac{s+1}{s^2}\cdot s^2=s+1$，下面是 0。第 3 列：上面 0，$\frac{s}{s+2}(s+2)=s$。</p>`,
      kps: ["q4-rpfd"]
    },
    {
      id: "s2", part: "", method: "c2", must: true,
      title: "Rank test: not coprime",
      short: "$s_0=0$ 处降秩",
      math: String.raw`$$\bm{D(0)\\ N(0)}=\bm{0 & 0 & 0\\ 0 & 0 & 0\\ 0 & 0 & 2\\ 2 & 1 & 0\\ 0 & 0 & 0},\qquad \rank=2\lt3$$
<p>Also at $s_0=-2$: rows $[0\ \ 4\ \ 0]$, $[0\ \ {-1}\ \ 0]$, $[2\ \ 0\ \ {-2}]$, rank 2.</p>`,
      why: String.raw`<p>$\det D=s^3(s+2)^2$，只需在 $0$ 和 $-2$ 处验。<mark>$s_0=0$ 时只有两行非零</mark>，秩为 2，不互质，要求 GCRD。</p>`,
      deep: String.raw`<p>$s_0=-2$：$D(-2)=\diag(0,4,0)$，$N(-2)=\bm{0&-1&0\\2&0&-2}$；非零行 $[0\ 4\ 0]$ 和 $[0\ -1\ 0]$ 成比例，所以秩也只有 2。</p>
<p>每个降秩点对应 GCRD 行列式的一个根，这里预示 $\det R$ 含有 $s$ 和 $s+2$。</p>`,
      kps: ["q4-coprime-test"]
    },
    {
      id: "s3", part: "", method: "c3", must: true,
      title: "Row reduction to $[R;\\,0]$",
      short: "行变换",
      math: String.raw`$$\bm{D\\ N}=\bm{s(s+2) & 0 & 0\\ 0 & s^2 & 0\\ 0 & 0 & s+2\\ s+2 & s+1 & 0\\ s(s+1) & 0 & s}\ \longrightarrow\ \bm{2 & 1 & -2\\ 0 & -s & 0\\ 0 & 0 & s+2\\ 0 & 0 & 0\\ 0 & 0 & 0}$$`,
      why: String.raw`<p>策略：<mark>先造出一个常数主元</mark>（这里是第 5 行变成 $[2\ \ {-s^2+1}\ \ s]$），用它消掉第 1 列；再用 $D$ 的 $s^2$ 行降低第 2 列的次数；最后用 $s+2$ 行清理第 3 列。</p>`,
      deep: String.raw`<p>关键的一步是 $r_5-s\,r_1$ 后再加 $r_1$：$s(s+1)-s(s+2)=-s$，再加 $s+2$ 得常数 2。有了常数，第 1 列就能全部消掉。</p>
<p>中间第 5 行出现 $s\big(\frac12s^2+s+\frac12\big)$，减去 $\big(\frac s2+1\big)$ 乘 $[0\ \ s^2\ \ 0]$ 就降成 $\frac12s$。</p>`,
      trap: String.raw`<p>行变换不唯一，GCRD 也不唯一（只差左乘幺模矩阵）；但 $\det R$ 的根（降秩点）一定相同，可以用来检查。</p>`,
      pre: ["q4-unimodular"],
      kps: ["q4-gcrd"],
      anim: {
        type: "derive",
        title: String.raw`讲义第 26 到 28 页的行变换，逐步写出`,
        params: {
          frames: [
            { tex: String.raw`$$\xrightarrow{r_1\leftrightarrow r_4}\bm{\cA{s+2} & \cA{s+1} & \cA{0}\\ 0 & s^2 & 0\\ 0 & 0 & s+2\\ s(s+2) & 0 & 0\\ s(s+1) & 0 & s}$$
$$\xrightarrow{\ r_4-s\,r_1,\ r_5-s\,r_1\ }\bm{s+2 & s+1 & 0\\ 0 & s^2 & 0\\ 0 & 0 & s+2\\ \cA{0} & \cA{-s(s+1)} & \cA{0}\\ \cA{-s} & \cA{-s(s+1)} & \cA{s}}$$`, note: String.raw`把 $N$ 的第 1 行换上来当主元，再用它消掉第 4、5 行第 1 列的高次部分。` },
            { tex: String.raw`$$\xrightarrow{\ r_5+r_1\ }\bm{s+2 & s+1 & 0\\ 0 & s^2 & 0\\ 0 & 0 & s+2\\ 0 & -s(s+1) & 0\\ \cB{2} & \cB{-s^2+1} & \cB{s}}$$
$$\xrightarrow{\ r_1\leftrightarrow r_5\ }\bm{\cB{2} & \cB{-s^2+1} & \cB{s}\\ 0 & s^2 & 0\\ 0 & 0 & s+2\\ 0 & -s(s+1) & 0\\ s+2 & s+1 & 0}$$`, note: String.raw`$-s+(s+2)=2$：出现常数主元，换到第 1 行。` },
            { tex: String.raw`$$\xrightarrow{\ r_5-\frac{s+2}{2}r_1\ }\ r_5=\bm{0 & \cC{s\big(\frac12s^2+s+\frac12\big)} & \cC{-\frac12s(s+2)}}$$`, note: String.raw`用常数 2 消掉第 5 行的 $s+2$；代价是第 2 列变成三次式。` },
            { tex: String.raw`$$\xrightarrow[\ r_5-(\frac s2+1)r_2\ ]{\ r_1+r_2,\ \ r_4+r_2\ }\bm{2 & \cD{1} & s\\ 0 & s^2 & 0\\ 0 & 0 & s+2\\ 0 & \cD{-s} & 0\\ 0 & \cD{\frac12s} & -\frac12s(s+2)}$$
$$\xrightarrow{\ r_2\leftrightarrow r_4\ }\bm{2 & 1 & s\\ 0 & \cD{-s} & 0\\ 0 & 0 & s+2\\ 0 & s^2 & 0\\ 0 & \frac12s & -\frac12s(s+2)}$$`, note: String.raw`用 $[0\ \ s^2\ \ 0]$ 把第 2 列各元素降次，再把一次的 $-s$ 换到第 2 行。` },
            { tex: String.raw`$$\xrightarrow[\ r_5+\frac12r_2+\frac s2r_3\ ]{\ r_1-r_3,\ \ r_4+s\,r_2\ }\bm{2 & 1 & \cA{-2}\\ 0 & -s & 0\\ 0 & 0 & s+2\\ \cA{0} & \cA{0} & \cA{0}\\ \cA{0} & \cA{0} & \cA{0}}=\bm{R\\ 0}$$`, note: String.raw`最后清理：第 4、5 行消成 0，第 1 行第 3 列 $s-(s+2)=-2$。上面的 $3\times3$ 块就是 GCRD。` }
          ]
        }
      }
    },
    {
      id: "s4", part: "", method: "c3",
      title: "The GCRD and its inverse",
      short: "$R$、$R^{-1}$",
      math: String.raw`$$R=\bm{2 & 1 & -2\\ 0 & -s & 0\\ 0 & 0 & s+2},\qquad R^{-1}=\bm{\frac12 & \frac{1}{2s} & \frac{1}{s+2}\\[3pt] 0 & -\frac1s & 0\\[3pt] 0 & 0 & \frac{1}{s+2}}$$
$$\det R=-2s(s+2)$$`,
      why: String.raw`<p>$R$ 是上三角，<mark>$\det R=-2s(s+2)$ 的根正是两个降秩点</mark>，次数 2：约掉它，分式的次数从 5 降到 3。</p>`,
      deep: String.raw`<p>上三角矩阵求逆：对角元取倒数 $\frac12,-\frac1s,\frac1{s+2}$，再逐列解。例如第 2 列 $x$：$-s\,x_2=1$ 得 $x_2=-\frac1s$；$2x_1+x_2=0$ 得 $x_1=\frac1{2s}$。第 3 列：$x_3=\frac1{s+2}$，$2x_1-2x_3=0$ 得 $x_1=\frac1{s+2}$。</p>`,
      check: String.raw`<p>$R$ 第 1 行乘 $R^{-1}$ 第 2 列：$2\cdot\frac1{2s}+1\cdot\big(-\frac1s\big)=0$。✓</p>`,
      kps: ["q4-gcrd"]
    },
    {
      id: "s5", part: "", method: "c3", must: true, result: true,
      title: "Divide it out",
      short: "$\\bar D=DR^{-1}$、$\\bar N=NR^{-1}$",
      math: String.raw`$$\bar D=DR^{-1}=\bm{\frac12s(s+2) & \frac12(s+2) & s\\ 0 & -s & 0\\ 0 & 0 & 1}$$
$$\bar N=NR^{-1}=\bm{\frac12(s+2) & -\frac12 & 1\\[2pt] \frac12s(s+1) & \frac12(s+1) & s}$$`,
      why: String.raw`<p>$D=\bar DR$、$N=\bar NR$，右乘 $R^{-1}$ 就把公因子去掉。<mark>结果必须仍是多项式矩阵</mark>，这是 $R$ 确实是右因子的检验。</p>`,
      deep: String.raw`<p>$\bar D$ 第 2 列：$D$ 的各行乘 $R^{-1}$ 第 2 列 $\big[\frac1{2s}\ \ -\frac1s\ \ 0\big]^T$：$s(s+2)\cdot\frac1{2s}=\frac12(s+2)$，$s^2\cdot(-\frac1s)=-s$。第 3 列：$s(s+2)\cdot\frac1{s+2}=s$，$(s+2)\cdot\frac1{s+2}=1$。</p>
<p>$\bar N$ 第 2 列：$(s+2)\frac1{2s}-(s+1)\frac1s=\frac{s+2-2s-2}{2s}=-\frac12$；$s(s+1)\cdot\frac1{2s}=\frac12(s+1)$。第 3 列：$\frac{s+2}{s+2}=1$，$\frac{s(s+1)+s}{s+2}=s$。</p>`,
      check: String.raw`<p>$\det\bar D=-\frac12s^2(s+2)$，次数 3；$\bar N\bar D^{-1}=G$ 已精确验证。</p>`,
      kps: ["q4-gcrd"],
      anim: {
        type: "splane",
        title: String.raw`约掉 $\det R$ 的两个根`,
        params: {
          re: [-3, 1], im: [-1.2, 1.2], label: "roots of det D",
          frames: [
            { poles: [[0, 0], [0, 0], [-2, 0], [0, 0], [-2, 0]], marks: [[0, 0, "×3"], [-2, 0, "×2"]], note: String.raw`按列取分母：$\det D=s^3(s+2)^2$，5 个根。` },
            { poles: [[0, 0], [0, 0], [-2, 0], [0, 0], [-2, 0]], zeros: [[0, 0], [-2, 0]], marks: [[0, 0, "det R = 0"], [-2, 0, "det R = 0"]], note: String.raw`$\det R=-2s(s+2)$ 的根正落在降秩点 $0$ 和 $-2$ 上（圆圈）。` },
            { poles: [[0, 0], [0, 0], [-2, 0]], marks: [[0, 0, "×2"]], note: String.raw`约掉后 $\det\bar D=-\frac12s^2(s+2)$：极点 $0,0,-2$，McMillan 阶 3。` }
          ]
        }
      }
    },
    {
      id: "s6", part: "", method: "c6", result: true,
      title: "Check: the new fraction is coprime and minimal",
      short: "$\\delta G=3$",
      math: String.raw`$$m_{12}=\frac{-(s+1)^2}{s^2(s+2)},\quad m_{13}=\frac{1}{s+2},\quad m_{23}=\frac{s+1}{s(s+2)}$$
$$\Delta_G=s^2(s+2)\ \Rightarrow\ \delta G=3=\deg\det\bar D$$`,
      why: String.raw`<p>独立核对：<mark>用子式算出 McMillan 阶 3，等于 $\deg\det\bar D$</mark>，说明新分式已经是最小的（互质）。也可以直接在 $0$、$-2$ 处验 $\bm{\bar D\\ \bar N}$ 满秩。</p>`,
      deep: String.raw`<p>$G$ 的元素分母的 lcm 是 $s^2(s+2)$；三个 $2\times2$ 子式：$m_{12}=0-\frac{s+1}{s^2}\cdot\frac{s+1}{s+2}$，$m_{13}=\frac1s\cdot\frac{s}{s+2}-0$，$m_{23}=\frac{s+1}{s^2}\cdot\frac{s}{s+2}-0$。所有分母的 lcm 仍是 $s^2(s+2)$。</p>`,
      trap: String.raw`<p>互质不等于列既约：$\bar D$ 的列次数 $(2,1,1)$ 之和为 4，大于 $\deg\det\bar D=3$。本题只要 CRPFD，可以停；若题目接着问列既约（像 2024-2025 Q4(c)），再做一次 $c_1-\frac s2c_3$，得 $\bm{s & \frac12(s+2) & s\\ 0 & -s & 0\\ -\frac s2 & 0 & 1}$，列次数 $(1,1,1)$，$\det D_{hc}=-\frac12\ne0$；$\bar N$ 的第 1 列同时变成 $[1\ \ \frac12s]^T$。</p>`,
      kps: ["q4-mcmillan", "q4-pole-poly"]
    }
  ]
});
