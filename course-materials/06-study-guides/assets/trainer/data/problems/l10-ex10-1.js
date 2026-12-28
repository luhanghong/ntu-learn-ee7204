/* EE7204 Exam Trainer problem: Lecture 10 (Chapter 10), Example 10.1 (Part II, Prof. Su Rong, School of EEE).
   Source: ../01-lecture-notes/10-pole-placement-and-robust-tracking/lecture-10-pole-placement-and-robust-tracking.md
   (slides 15 and 16); solution as on chapter-10-pole-placement-and-robust-tracking.html#imp (corrected),
   re-verified with exact arithmetic (tmp/exam-trainer/verify/l10-ex10-1.js). */
TRAINER.add({
  id: "l10-ex10-1",
  slot: "q5",
  order: 70,
  part: "II",
  level: "high",
  levelWhy: String.raw`定理 10.3 的串联内模设计正是 2023-2024 和 2024-2025 Q5 的方法；但本例要解 $6\times6$ 方程组、结果是分数，比考题重（苏老师 Week 13, 0:11:29：不会让你解大型 Sylvester 方程组），所以按"高频"练方法，不按原规模背。`,
  levelRef: "exam-focus.html#p-q5",
  title: String.raw`Robust step tracking for $\hat g(s)=\frac{s-2}{s^2-1}$`,
  titleZh: String.raw`串联内模的鲁棒跟踪设计（例 10.1，讲义已改正）`,
  source: {
    kind: "lecture", label: "Lecture 10, Example 10.1", short: "Ex 10.1",
    ref: "../../01-lecture-notes/10-pole-placement-and-robust-tracking/lecture-10-pole-placement-and-robust-tracking.md"
  },
  statement: String.raw`<p>Consider the plant $\hat g(s)=\frac{s-2}{s^2-1}$. Design a unity-feedback system with a set of desired poles to track robustly any step reference input.</p>
<p>The slide selects the five desired poles at $-2$, $-2\pm j1$ and $-1\pm j2$.</p>`,
  idea: String.raw`<p><mark>"track robustly any step"：内模 $\phi=s$ 串联在补偿器后面（定理 10.3，图 9.2(a)）。</mark>$\tilde D=D\phi$ 是 3 次，$A$、$B$ 取 2 次，闭环 5 个极点；解 $A\tilde D+BN=F$。</p>
<p>方程组 6 个未知量，按列（按 $s$ 的次数）逐个解，比解讲义的 $6\times6$ 矩阵方程省事。</p>`,
  route: [
    String.raw`$\phi=s$；零点 $2$ 不在原点，$D$、$N$ 互质`,
    String.raw`$\tilde D=s^3-s$，$\deg A=\deg B=2$，$\deg F=5$`,
    String.raw`$F=(s+2)(s^2+4s+5)(s^2+2s+5)$`,
    String.raw`比较系数：$A_2=1$，$A_1=8$，$B_0=-25$，再解三元方程`,
    String.raw`$C=\frac{B}{A\phi}$，写出 $\hat e$ 含因子 $\phi$`
  ],
  time: String.raw`作为考题约 20 分、35 分钟；本例分数较多，实际考题的规模会更小。`,
  notes: [
    String.raw`讲义第 16 页印 $[A_0\ B_0\ A_1\ B_1\ A_2\ B_2]=[127.3\ \ {-25}\ \ 0\ \ {-118.7}\ \ 1\ \ {-96.3}]$，分母印成 $(s^2+127.3)s$；方程组本身给出 $A_1=8$，正确的分母是 $(s^2+8s+127.3)s$，其余数值无误（见第 10 章页面）。`,
    String.raw`精确值：$A_0=\frac{382}{3}$，$B_2=-\frac{289}{3}$，$B_1=-\frac{356}{3}$。`
  ],
  kps: ["q5-internal-model", "q5-dioph", "q5-coef-match", "q5-track-tf", "q5-proper"],
  steps: [
    {
      id: "s1", method: "d1", must: true,
      title: String.raw`Internal model and condition`,
      short: "内模 $\\phi=s$",
      math: String.raw`$$\hat r=\frac{a}{s}\ \Rightarrow\ \phi(s)=s;\qquad N=s-2,\ \ D=s^2-1=(s-1)(s+1)$$
$$N(0)=-2\neq0,\qquad D,\ N\ \text{coprime}$$`,
      why: String.raw`<p>阶跃参考的不稳定极点是 $0$，内模 $\phi=s$。<mark>条件：$0$ 不是对象零点</mark>（零点是 $2$），所以 $D\phi$ 与 $N$ 互质，定理 10.3 适用。</p>`,
      kps: ["q5-internal-model"]
    },
    {
      id: "s2", method: "d3", must: true,
      title: String.raw`Degrees`,
      short: "定次数",
      math: String.raw`$$\tilde D=D\phi=(s^2-1)s=s^3-s,\qquad \tilde n=3$$
$$\deg A=\deg B=\tilde n-1=2,\qquad \deg F=2\tilde n-1=5$$`,
      why: String.raw`<p>把 $\phi$ 并入对象后按普通的丢番图方程处理：<mark>$m=\tilde n-1$ 时解唯一</mark>，需要 5 个期望极点。</p>`,
      deep: String.raw`<p>补偿器 $C=\frac{B}{A\phi}$ 的阶数是 $\deg A+1=3$：二阶对象配三阶补偿器，比不加内模（一阶补偿器）高两阶。这是串联内模的代价；例 10.2 把内模并入 $A$，能省一阶。</p>`,
      kps: ["q5-dioph"]
    },
    {
      id: "s3", method: "d2",
      title: String.raw`Desired polynomial`,
      short: "期望多项式",
      math: String.raw`$$F(s)=(s+2)(s^2+4s+5)(s^2+2s+5)=s^5+8s^4+30s^3+66s^2+85s+50$$`,
      why: String.raw`<p>$-2\pm j1$ 对应 $(s+2)^2+1=s^2+4s+5$，$-1\pm j2$ 对应 $(s+1)^2+4=s^2+2s+5$。<mark>先乘一次因式和一个二次因式</mark>，再乘另一个。</p>`,
      deep: String.raw`<p>$(s+2)(s^2+4s+5)=s^3+6s^2+13s+10$。再乘 $s^2+2s+5$：</p>
$$s^5+(2+6)s^4+(5+12+13)s^3+(30+26+10)s^2+(65+20)s+50$$`,
      check: String.raw`<p>$F(0)=2\cdot5\cdot5=50$ ✓；$F(1)=3\cdot10\cdot8=240=1+8+30+66+85+50$ ✓。</p>`,
      kps: ["q5-dioph"]
    },
    {
      id: "s4", method: "d4", must: true,
      title: String.raw`Match the coefficients`,
      short: "比较 6 个系数",
      math: String.raw`$$(A_2s^2+A_1s+A_0)(s^3-s)+(B_2s^2+B_1s+B_0)(s-2)=F(s)$$
$$\begin{aligned}s^5&:\ A_2=1 & s^4&:\ A_1=8 & s^0&:\ -2B_0=50\\ s^3&:\ A_0-A_2+B_2=30 & s^2&:\ -A_1+B_1-2B_2=66 & s^1&:\ -A_0+B_0-2B_1=85\end{aligned}$$`,
      why: String.raw`<p><mark>$s^5$、$s^4$、$s^0$ 三列各只含一个未知量</mark>，先解出 $A_2=1$、$A_1=8$、$B_0=-25$；剩下三个方程三个未知量。讲义的 $A_1=0$ 正是在 $s^4$ 这一列出错。</p>`,
      deep: String.raw`<p>展开：$A(s^3-s)=A_2s^5+A_1s^4+(A_0-A_2)s^3-A_1s^2-A_0s$；$B(s-2)=B_2s^3+(B_1-2B_2)s^2+(B_0-2B_1)s-2B_0$。</p>
<p>代入 $A_2=1$、$A_1=8$、$B_0=-25$：</p>
$$A_0+B_2=31,\qquad B_1-2B_2=74,\qquad A_0+2B_1=-110$$
<p>由前两式 $B_2=31-A_0$、$B_1=74+2B_2=136-2A_0$，代入第三式：$A_0+272-4A_0=-110$，$A_0=\frac{382}{3}$。于是 $B_2=-\frac{289}{3}$，$B_1=-\frac{356}{3}$。</p>
<p>讲义把这六个方程写成 $[A_0\ B_0\ A_1\ B_1\ A_2\ B_2]\,S_2=[50\ 85\ 66\ 30\ 8\ 1]$，$S_2$ 的第 $k$ 列就是 $s^k$ 的方程。</p>`,
      kps: ["q5-coef-match"],
      anim: {
        type: "derive",
        title: String.raw`逐列求解（讲义 $S_2$ 的六列）`,
        params: {
          frames: [
            { tex: String.raw`$$\begin{aligned}&\cA{A_2}s^5+\cA{A_1}s^4+(\cA{A_0}-\cA{A_2}+\cB{B_2})s^3\\ &+(-\cA{A_1}+\cB{B_1}-2\cB{B_2})s^2+(-\cA{A_0}+\cB{B_0}-2\cB{B_1})s-2\cB{B_0}\end{aligned}$$`, note: String.raw`左边展开后按次数整理：每个系数就是 $S_2$ 的一列。` },
            { tex: String.raw`$$s^5:\ \cA{A_2=1}\qquad s^4:\ \cA{A_1=8}\qquad s^0:\ -2B_0=50\ \Rightarrow\ \cB{B_0=-25}$$`, note: String.raw`三列各只含一个未知量。$A_1=8$：讲义印成了 $0$。` },
            { tex: String.raw`$$A_0+B_2=31,\qquad B_1-2B_2=74,\qquad A_0+2B_1=-110$$`, note: String.raw`代入后剩 $s^3$、$s^2$、$s^1$ 三个方程。` },
            { tex: String.raw`$$B_1=136-2A_0\ \Rightarrow\ -3A_0=-382\ \Rightarrow\ \cA{A_0=\tfrac{382}{3}}\approx127.3$$`, note: String.raw`用前两式消去 $B_2$、$B_1$。` },
            { tex: String.raw`$$\cB{B_2=-\tfrac{289}{3}}\approx-96.3,\qquad \cB{B_1=-\tfrac{356}{3}}\approx-118.7$$`, note: String.raw`回代。与讲义的小数一致（除了 $A_1$）。` }
          ]
        }
      }
    },
    {
      id: "s5", method: "d4", result: true,
      title: String.raw`The compensator`,
      short: "$C(s)$",
      math: String.raw`$$C(s)=\frac{B(s)}{A(s)\phi(s)}=\frac{-\frac{289}{3}s^2-\frac{356}{3}s-25}{s\,\big(s^2+8s+\frac{382}{3}\big)}\approx\frac{-96.3s^2-118.7s-25}{s\,(s^2+8s+127.3)}$$`,
      why: String.raw`<p>$\deg B=2<\deg(A\phi)=3$：<mark>串联内模的补偿器总是严格真</mark>。分母里的 $s$ 就是内模。</p>`,
      trap: String.raw`<p>讲义的分母 $(s^2+127.3)s$ 缺了 $8s$：用讲义的值回乘，得到 $s^5+0\,s^4+30s^3+73.9s^2+85.1s+50\neq F$，缺 $s^4$ 项的多项式不可能稳定。</p>`,
      kps: ["q5-proper"],
      anim: {
        type: "splane",
        title: String.raw`对象极点、内模、五个闭环极点`,
        params: {
          re: [-3, 3], im: [-2.6, 2.6],
          frames: [
            { poles: [[1, 0], [-1, 0]], zeros: [[2, 0]], note: String.raw`对象 $\frac{s-2}{(s-1)(s+1)}$：极点 $\pm1$，零点 $2$。` },
            { poles: [[1, 0], [-1, 0], [0, 0, "new"]], zeros: [[2, 0]], marks: [[0, 0, "phi"]], note: String.raw`内模 $\frac1s$：原点加一个极点，$\tilde D=s^3-s$。` },
            { poles: [[-2, 0], [-2, 1], [-2, -1], [-1, 2], [-1, -2]], zeros: [[2, 0]], note: String.raw`闭环五个极点 $-2$、$-2\pm j1$、$-1\pm j2$。零点 $2$ 不动：单位反馈不改变对象零点，它也是闭环零点。` }
          ]
        }
      }
    },
    {
      id: "s6", method: "d5", must: true,
      title: String.raw`Why the tracking is robust`,
      short: "鲁棒跟踪的理由",
      math: String.raw`$$\hat e(s)=\frac{A(s)D(s)\phi(s)}{F(s)}\cdot\frac{a}{s}=\frac{a\,A(s)(s^2-1)}{F(s)}\ \Rightarrow\ e(t)\to0$$`,
      why: String.raw`<p>$\phi=s$ 消去 $\frac as$，$\hat e$ 的极点只剩 $F$ 的稳定根。<mark>只要闭环保持稳定，对象参数变化也不影响 $e\to0$</mark>，这就是"robustly"。</p>`,
      deep: String.raw`<p>对比非鲁棒设计：不加内模、用前置增益 $p=\frac{F(0)}{B(0)N(0)}$ 让直流增益为 1。那种设计依赖 $N(0)$、$B(0)$ 的精确值，参数一变就有稳态误差。</p>`,
      kps: ["q5-track-tf"]
    }
  ]
});
