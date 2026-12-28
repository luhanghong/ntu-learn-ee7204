/* EE7204 Exam Trainer problem: Lecture 7, Example 7.12 (Part II, Prof. Su Rong, School of EEE).
   Source: ../01-lecture-notes/07-polynomial-fraction-description/lecture-07-polynomial-fraction-description.md
   (slides 46 and 47); the column reduction follows chapter-07-polynomial-fraction-description.html
   (Example 7.12 block, with U' from Example 7.11), re-verified with exact arithmetic
   (tmp/exam-trainer/verify/l07-ex7-12.js). */
TRAINER.add({
  id: "l07-ex7-12",
  slot: "q4",
  order: 70,
  part: "II",
  level: "high",
  levelWhy: String.raw`"是否列既约，否则化为列既约"在 2023-2024 和 2024-2025 两年 Q4 都考过；苏老师 Week 8（2:36）称定理 7.11 "This is actually very, very important"，Week 13 又说列既约只是"偶尔"考。`,
  levelRef: "exam-focus.html#h-colred",
  title: String.raw`Example 7.12: column degrees, strict properness and column reduction`,
  titleZh: String.raw`例 7.12：列次数与严格真、列既约化`,
  source: {
    kind: "lecture", label: "Lecture 7, Example 7.12", short: "例 7.12",
    ref: "../../01-lecture-notes/07-polynomial-fraction-description/lecture-07-polynomial-fraction-description.md"
  },
  badges: [{ kind: "class", text: "苏老师课上讲过：Week 8, 2:33 到 2:38" }],
  statement: String.raw`<p>Let</p>
$$N(s)=\bm{s^2 & 1},\qquad D(s)=\bm{s^3+1 & s+1\\ s^2 & 1}.$$
<p>All column degrees of $N(s)$ are less than those of $D(s)$. Is $N(s)D^{-1}(s)$ strictly proper? Explain the result with $D_{hc}$, then make $D(s)$ column reduced by elementary column operations and apply Theorem 7.11 again.</p>`,
  idea: String.raw`<p><mark>定理 7.11 的反例。</mark>"各列 $c_j[N]\lt c_j[D]$"只是严格真的必要条件；只有 $D$ 列既约时它才充分。本题 $D_{hc}$ 奇异，列次数"虚高"，所以判断失灵。列既约化之后，同一个判据就给出正确结论。</p>`,
  route: [
    String.raw`比较列次数：$(2,0)\lt(3,1)$`,
    String.raw`直接算 $ND^{-1}=[0\ \ 1]$：不是严格真`,
    String.raw`原因：$D_{hc}=\bm{1&1\\0&0}$ 奇异，$\deg\det D=2\lt4$`,
    String.raw`列变换 $c_1-s^2c_2$，再 $c_1+s\,c_2$：$D'_{hc}$ 可逆`,
    String.raw`$N'=NU'=[s\ \ 1]$：$c_1[N']=c_1[D']$，定理 7.11 判断正确`
  ],
  time: String.raw`讲义例题。期末相当于"判断列既约并化简"（5 到 6 分），约 10 分钟：先求 $D_{hc}$ 的零空间向量，再决定列变换。`,
  notes: [
    String.raw`讲义只给出 $ND^{-1}=[0\ \ 1]$ 和奇异的 $D_{hc}$；列既约化的两步取自第 7 章指南（用例 7.11 的 $U'$）。讲义在例 7.11 中用一步 $c_1-(s^2-s+1)c_2$，得到 $D=\bm{0&s+1\\s-1&1}$、$N=[s-1\ \ 1]$，同样列既约，两种结果只差一个幺模因子。Week 8 录音 2:33 到 2:35 他正是对这个 $D$ 做这一步列变换，2:36 起讲定理 7.11。`,
    String.raw`这一对 $N$、$D$ 并不互质：在 $s_0=\pm1$ 处 $\bm{D\\N}$ 的秩为 1。讲义只用它说明列次数的陷阱。`
  ],
  kps: ["q4-strict-proper", "q4-coldeg", "q4-colop", "q4-unimodular"],
  steps: [
    {
      id: "s1", part: "", method: "c4",
      title: "Compare the column degrees",
      short: "$c[N]\\lt c[D]$",
      math: String.raw`$$c_1[N]=2,\quad c_2[N]=0,\qquad c_1[D]=3,\quad c_2[D]=1$$
$$c_j[N]\lt c_j[D]\quad(j=1,2)$$`,
      why: String.raw`<p>列次数是每列所有元素的最高次数。<mark>逐列比较都满足 $c_j[N]\lt c_j[D]$</mark>，看起来"像"严格真，但这只是必要条件。</p>`,
      deep: String.raw`<p>$N$ 第 1 列 $s^2$（2 次），第 2 列 $1$（0 次）；$D$ 第 1 列 $s^3+1$、$s^2$，最高 3 次；第 2 列 $s+1$、$1$，最高 1 次。</p>`,
      kps: ["q4-coldeg"]
    },
    {
      id: "s2", part: "", method: "c4", must: true, result: true,
      title: "Compute the fraction",
      short: "$ND^{-1}=[0\\ \\ 1]$",
      math: String.raw`$$\det D=(s^3+1)-s^2(s+1)=1-s^2,\qquad D^{-1}=\frac{1}{1-s^2}\bm{1 & -(s+1)\\ -s^2 & s^3+1}$$
$$ND^{-1}=\frac{1}{1-s^2}\bm{s^2-s^2 & -s^2(s+1)+s^3+1}=\bm{0 & 1}$$
<p>Not strictly proper.</p>`,
      why: String.raw`<p>第 2 个元素是常数 1，<mark>不是严格真</mark>（只是真）。所以仅凭列次数比较不能下结论。</p>`,
      deep: String.raw`<p>$2\times2$ 求逆：$\bm{a&b\\c&d}^{-1}=\frac1{ad-bc}\bm{d&-b\\-c&a}$。这里 $ad-bc=(s^3+1)\cdot1-(s+1)s^2=1-s^2$，$s^3$ 抵消，行列式只有 2 次。</p>
<p>第 2 个元素的分子：$s^2\cdot(-(s+1))+1\cdot(s^3+1)=-s^3-s^2+s^3+1=1-s^2$，正好等于分母。</p>
<p>快速看法：$N=[s^2\ \ 1]$ 就是 $D$ 的第 2 行，所以 $ND^{-1}=e_2^T=[0\ \ 1]$。</p>`,
      kps: ["q4-strict-proper"]
    },
    {
      id: "s3", part: "", method: "c4", must: true, result: true,
      title: "Why: $D$ is not column reduced",
      short: "$D_{hc}$ 奇异",
      math: String.raw`$$D_{hc}=\bm{1 & 1\\ 0 & 0},\qquad \det D_{hc}=0$$
$$\deg\det D=2\lt4=c_1[D]+c_2[D]$$`,
      why: String.raw`<p>定理 7.11 的后半句要求 <mark>$D$ 列既约</mark>。这里 $D_{hc}$ 第 2 行全零，列次数之和 4 远大于 $\deg\det D=2$，列次数"虚高"，用它们判断严格真就会出错。</p>`,
      deep: String.raw`<p>$D_{hc}$：第 1 列按 3 次取系数，$s^3+1\to1$，$s^2\to0$（它只有 2 次）；第 2 列按 1 次取，$s+1\to1$，$1\to0$。</p>
<p>直观理解：$\det D$ 的首项 $s^3\cdot1-s\cdot s^2$ 抵消了，正是因为 $D_{hc}$ 的两列线性相关（零空间向量 $v=[1\ \ -1]^T$）。</p>`,
      trap: String.raw`<p>$D_{hc}$ 按整列的次数取系数，$(2,1)$ 元 $s^2$ 的首项系数是 1，但它所在的列是 3 次，所以记 0。</p>`,
      kps: ["q4-coldeg", "q4-strict-proper"]
    },
    {
      id: "s4", part: "", method: "c5",
      title: "First column operation",
      short: "$c_1-s^2c_2$",
      math: String.raw`$$D_{hc}v=0,\ v=\bm{1\\ -1}:\qquad c_1\leftarrow c_1-s^{3-1}c_2$$
$$\bm{s^3+1 & s+1\\ s^2 & 1}\ \xrightarrow{c_1-s^2c_2}\ \bm{1-s^2 & s+1\\ 0 & 1},\qquad D_{hc}=\bm{-1 & 1\\ 0 & 0}$$`,
      why: String.raw`<p>零空间向量 $v=[1\ \ -1]^T$ 说明：<mark>第 1 列减去第 2 列的 $s^{c_1-c_2}=s^2$ 倍</mark>，第 1 列的最高次项就抵消了。列次数从 $(3,1)$ 降到 $(2,1)$，但 $D_{hc}$ 仍奇异，还要再做一次。</p>`,
      deep: String.raw`<p>$s^3+1-s^2(s+1)=1-s^2$，$s^2-s^2\cdot1=0$。新的 $D_{hc}$：第 1 列按 2 次取 $[-1\ \ 0]^T$，第 2 列按 1 次取 $[1\ \ 0]^T$，第 2 行仍为零。</p>`,
      pre: ["q4-unimodular"],
      kps: ["q4-colop"]
    },
    {
      id: "s5", part: "", method: "c5", must: true, result: true,
      title: "Second column operation: column reduced",
      short: "$c_1+s\\,c_2$：列既约",
      math: String.raw`$$\bm{1-s^2 & s+1\\ 0 & 1}\ \xrightarrow{c_1+s\,c_2}\ D'=\bm{s+1 & s+1\\ s & 1}$$
$$D'_{hc}=\bm{1 & 1\\ 1 & 0},\qquad \det D'_{hc}=-1$$
$$U'=\bm{1 & 0\\ -s^2+s & 1},\qquad D'=DU',\qquad \deg\det D'=2=1+1$$`,
      why: String.raw`<p>此时零空间向量是 $v=[1\ \ 1]^T$，所以<mark>第 1 列加上 $s$ 乘第 2 列</mark>。列次数变成 $(1,1)$，$D'_{hc}$ 可逆，列既约。两步合成 $U'=\bm{1&0\\-s^2&1}\bm{1&0\\s&1}$。</p>`,
      deep: String.raw`<p>$1-s^2+s(s+1)=1+s$，$0+s\cdot1=s$。$D'_{hc}$：第 1 列 $[1\ \ 1]^T$，第 2 列 $[1\ \ 0]^T$，行列式 $-1\ne0$。</p>
<p>$\det U'=1$，所以 $U'$ 幺模；$\det D'=(s+1)-s(s+1)=(s+1)(1-s)$，与 $\det D$ 相同，次数 2 等于列次数之和。</p>`,
      kps: ["q4-colop", "q4-coldeg"],
      anim: {
        type: "derive",
        title: String.raw`用 $D_{hc}$ 的零空间向量决定列变换`,
        params: {
          frames: [
            { tex: String.raw`$$D=\bm{\cA{s^3}+1 & \cA{s}+1\\ s^2 & 1},\qquad D_{hc}=\bm{\cA{1} & \cA{1}\\ 0 & 0},\qquad v=\bm{1\\ -1}$$`, note: String.raw`$D_{hc}$ 只有第 1 行非零，两列成比例：零空间向量 $v=[1\ \ -1]^T$。` },
            { tex: String.raw`$$c_1-s^2c_2:\quad \bm{\cB{1-s^2} & s+1\\ \cB{0} & 1},\qquad D_{hc}=\bm{\cB{-1} & 1\\ 0 & 0}$$`, note: String.raw`第 1 列减去 $s^{3-1}$ 乘第 2 列，3 次项消失。但 $D_{hc}$ 仍奇异，零空间向量变成 $[1\ \ 1]^T$。` },
            { tex: String.raw`$$c_1+s\,c_2:\quad D'=\bm{\cC{s+1} & s+1\\ \cC{s} & 1},\qquad D'_{hc}=\bm{\cC{1} & 1\\ \cC{1} & 0}$$`, note: String.raw`第 1 列加上 $s$ 乘第 2 列，列次数变成 $(1,1)$，$\det D'_{hc}=-1\ne0$。` },
            { tex: String.raw`$$U'=\bm{1 & 0\\ -s^2 & 1}\bm{1 & 0\\ s & 1}=\bm{1 & 0\\ \cD{-s^2+s} & 1}$$
$$N'=NU'=\bm{\cD{s} & 1}$$`, note: String.raw`两步列变换合成 $U'$，$N$ 也右乘 $U'$：$s^2+(-s^2+s)\cdot1=s$。` }
          ]
        }
      }
    },
    {
      id: "s6", part: "", method: "c4", result: true,
      title: "Theorem 7.11 now works",
      short: "$c_1[N']=c_1[D']$",
      math: String.raw`$$N'=NU'=\bm{s & 1},\qquad c_1[N']=1=c_1[D'],\quad c_2[N']=0\lt1=c_2[D']$$
$$N'D'^{-1}=ND^{-1}=\bm{0 & 1}\quad(\text{not strictly proper, as predicted})$$`,
      why: String.raw`<p>$D'$ 列既约，定理 7.11 成为充要条件：<mark>第 1 列 $c_1[N']=c_1[D']$，所以不是严格真</mark>，与直接计算的 $[0\ \ 1]$ 一致。</p>`,
      deep: String.raw`<p>定理 7.11：$D$ 列既约时，$ND^{-1}$ 严格真 $\iff$ 每列 $c_j[N]\lt c_j[D]$。这里第 1 列不满足，所以不严格真。</p>
<p>这就是 2023-2024 和 2024-2025 两年 Q4 都问"是否列既约"的原因：后面的最小实现需要用列次数读出严格真和状态维数。</p>`,
      check: String.raw`<p>$N'D'^{-1}=[s\ \ 1]\cdot\frac{1}{(s+1)(1-s)}\bm{1&-(s+1)\\-s&s+1}=\frac{[\,s-s,\ \ -s(s+1)+s+1\,]}{(s+1)(1-s)}=[0\ \ 1]$。✓</p>`,
      kps: ["q4-strict-proper"]
    }
  ]
});
