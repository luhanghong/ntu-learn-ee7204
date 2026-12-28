/* EE7204 Exam Trainer problem: Lecture 5 (stability), Example 5.8 (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../01-lecture-notes/04-stability/lecture-05-stability.md, page 34; answers as on
   chapter-04-stability.html#lyap (which corrects the slide's swapped subscripts), re-verified exactly. */
TRAINER.add({
  id: "l05-ex5-8",
  slot: "q3a",
  order: 60,
  part: "I",
  level: "med",
  levelWhy: String.raw`Lyapunov 方程在谢老师第 7 周的第一部分总结里（"LTI by $\lambda(A)$ or $A^TP+PA=-M$"，板书划了线），2024-2025 Q1 也问了 Lyapunov 意义下的稳定；但三份期末都没有要求真正解这个方程。`,
  levelRef: "exam-focus.html#h-w07",
  title: String.raw`Lyapunov equation $A^TP+PA=-I$ for a $2\times2$ system`,
  titleZh: String.raw`解 Lyapunov 方程判断渐近稳定`,
  source: {
    kind: "lecture", label: "Lecture 5, Example 5.8", short: "L5 Ex 5.8",
    ref: "../../01-lecture-notes/04-stability/lecture-05-stability.md"
  },
  statement: String.raw`<p>Consider the LTI system $\dot x=\bm{-1 & 1\\ 2 & -3}x$. Set $Q=I$. Solve the Lyapunov equation $A^TP+PA=-Q$ and determine whether the system is asymptotically stable.</p>`,
  idea: String.raw`<p><mark>Theorem 5.11：$\dot x=Ax$ 渐近稳定 $\iff$ 对 $Q=I$ 解出的 $P$ 正定。</mark>$P$ 对称，只有 3 个未知数；比较 $(1,1)$、$(1,2)$、$(2,2)$ 三个元素得到 3 个线性方程。最后用顺序主子式判正定。</p>`,
  route: [
    String.raw`写出 $A^TP+PA=-I$，注意左边是 $A^T$`,
    String.raw`比较三个元素：三个关于 $p_{11},p_{12},p_{22}$ 的线性方程`,
    String.raw`用 (1,1)、(2,2) 把 $p_{11}$、$p_{22}$ 表示成 $p_{12}$，代入 (1,2)`,
    String.raw`$P=\bm{7/4&5/8\\5/8&3/8}$，顺序主子式 $\frac74$、$\frac{17}{64}$ 都为正`,
    String.raw`$P>0$：渐近稳定；用迹和行列式自检`
  ],
  time: String.raw`约 10 分钟。解方程时先用只含两个未知数的方程消元。`,
  kps: ["q3a-lyap-eq", "q3a-sylvester", "q3a-quadV", "q3a-trace-det"],
  notes: [
    String.raw`讲义第 34 页的三个标量方程把 $p_{12}$ 和 $p_{22}$ 的下标写反了（印成 $-2p_{11}+4p_{22}=-1$ 等），文字里的 "$p_{12}=3/8$, $p_{22}=5/8$" 也写反了；最后印出的矩阵 $P=\bm{7/4&5/8\\5/8&3/8}$ 是对的。这里按 chapter-04 指南页的更正写。`
  ],
  steps: [
    {
      id: "s1", part: "solve", method: "a8", must: true,
      title: "Write the equation",
      short: "写出 $A^TP+PA=-I$",
      math: String.raw`$$\bm{-1 & 2\\ 1 & -3}\bm{p_{11} & p_{12}\\ p_{12} & p_{22}}+\bm{p_{11} & p_{12}\\ p_{12} & p_{22}}\bm{-1 & 1\\ 2 & -3}=\bm{-1 & 0\\ 0 & -1}$$`,
      why: String.raw`<p>第一项是 <mark>$A^T$：它的行是 $A$ 的列</mark>。$P$ 设成对称矩阵，未知数只有 $p_{11},p_{12},p_{22}$。</p>`,
      trap: String.raw`<p>写成 $AP+PA$ 会得到错误的 $P$；右边写成 $+I$ 会解出 $-P$，它负定，于是得出"不稳定"这个相反的结论。</p>`,
      kps: ["q3a-lyap-eq"]
    },
    {
      id: "s2", part: "solve", method: "a8", must: true,
      title: "Three scalar equations",
      short: "比较 (1,1)、(1,2)、(2,2)",
      math: String.raw`$$\begin{aligned}(1,1):&\quad -2p_{11}+4p_{12}=-1\\ (1,2):&\quad p_{11}-4p_{12}+2p_{22}=0\\ (2,2):&\quad 2p_{12}-6p_{22}=-1\end{aligned}$$`,
      why: String.raw`<p>两边都是对称矩阵，$(2,1)$ 元与 $(1,2)$ 元给出同一个方程，所以<mark>只比较三个元素</mark>。</p>`,
      deep: String.raw`<p>$A^TP=\bm{-p_{11}+2p_{12} & -p_{12}+2p_{22}\\ p_{11}-3p_{12} & p_{12}-3p_{22}}$，而 $PA=(A^TP)^T$。所以</p>
$$A^TP+PA=\bm{2(-p_{11}+2p_{12}) & p_{11}-4p_{12}+2p_{22}\\ p_{11}-4p_{12}+2p_{22} & 2(p_{12}-3p_{22})}$$
<p>令它等于 $-I$ 即得三个方程。讲义把 $p_{12}$、$p_{22}$ 的下标写反了，以这里为准。</p>`,
      check: String.raw`<p>小技巧：$PA=(A^TP)^T$，只算一个乘积就够了。</p>`,
      kps: ["q3a-lyap-eq"]
    },
    {
      id: "s3", part: "solve", method: "a8", result: true,
      title: "Solve",
      short: "$p_{12}=\\frac58$，$p_{11}=\\frac74$，$p_{22}=\\frac38$",
      math: String.raw`$$p_{11}=2p_{12}+\tfrac12,\qquad p_{22}=\frac{2p_{12}+1}{6}$$
$$2p_{12}+\tfrac12-4p_{12}+\frac{2p_{12}+1}{3}=0\ \Rightarrow\ p_{12}=\tfrac58,\quad p_{11}=\tfrac74,\quad p_{22}=\tfrac38$$`,
      why: String.raw`<p>(1,1) 和 (2,2) 各只含两个未知数，<mark>先把 $p_{11}$、$p_{22}$ 写成 $p_{12}$ 的函数</mark>，代入 (1,2) 就只剩一个未知数。</p>`,
      deep: String.raw`<p>代入后乘 6：$12p_{12}+3-24p_{12}+4p_{12}+2=0$，即 $-8p_{12}+5=0$，$p_{12}=\frac58$。</p>
<p>回代：$p_{11}=\frac54+\frac12=\frac74$；$p_{22}=\frac{\frac54+1}{6}=\frac{9}{24}=\frac38$。</p>`,
      check: String.raw`<p>代回 (1,2)：$\frac74-\frac52+\frac34=0$。✓</p>`,
      kps: ["q3a-lyap-eq"]
    },
    {
      id: "s4", part: "verdict", method: "a8", must: true,
      title: String.raw`Is $P$ positive definite?`,
      short: "顺序主子式 $\\frac74$、$\\frac{17}{64}$",
      math: String.raw`$$P=\bm{7/4 & 5/8\\ 5/8 & 3/8}:\qquad \Delta_1=\tfrac74>0,\qquad \Delta_2=\det P=\tfrac{21}{32}-\tfrac{25}{64}=\tfrac{17}{64}>0$$`,
      why: String.raw`<p>对称矩阵正定 $\iff$ <mark>所有顺序主子式为正</mark>（Sylvester 判据）。只看元素都是正的不够。</p>`,
      deep: String.raw`<p>$\det P=\frac74\cdot\frac38-\left(\frac58\right)^2=\frac{21}{32}-\frac{25}{64}=\frac{42-25}{64}=\frac{17}{64}$。</p>`,
      pre: ["q3a-sylvester"],
      kps: ["q3a-sylvester"]
    },
    {
      id: "s5", part: "verdict", method: "a8", must: true, result: true,
      title: "Asymptotically stable",
      short: "$P>0$：渐近稳定",
      math: String.raw`$$Q=I>0,\ \ P=P^T>0\ \Rightarrow\ \text{asymptotically stable (Theorem 5.11)}$$
$$V=x^TPx>0,\qquad \dot V=x^T(A^TP+PA)x=-\|x\|^2<0$$`,
      why: String.raw`<p>Theorem 5.11 是充要条件：<mark>给定 $Q>0$ 解出的 $P$ 正定，系统就渐近稳定</mark>。几何上 $V=x^TPx$ 是一个碗，$\dot V=-\|x\|^2$ 说明所有轨线都往下滑（动画）。</p>`,
      trap: String.raw`<p>方向不能反：先随便取 $P>0$ 再算 $Q=-(A^TP+PA)$，$Q$ 不正定什么也说明不了。只有"先给 $Q$，再解 $P$"才是充要判据。</p>`,
      kps: ["q3a-lyap-eq", "q3a-quadV"],
      anim: {
        type: "surface3d",
        title: String.raw`$V=x^TPx$ 的碗面与 $\dot x=Ax$ 的轨线`,
        params: {
          f: function (x, y) { return 1.75 * x * x + 1.25 * x * y + 0.375 * y * y; },
          field: function (x, y) { return [-x + y, 2 * x - 3 * y]; },
          box: [-2, 2, -2, 2], zscale: 0.12,
          axes: ["x_1", "x_2", "V"],
          trajs: {
            flows: { x0s: [[1.8, -1.9], [-1.9, 1.6], [1.5, 1.9], [-1.2, -1.9], [0.2, 1.9]], T: 12, color: "X" }
          },
          points: { o: { at: [0, 0], color: "K" } },
          frames: [
            { show: ["surface", "o"], note: String.raw`$V=\frac74x_1^2+\frac54x_1x_2+\frac38x_2^2$：$P>0$，所以是一个开口向上的斜椭圆碗。` },
            { show: ["surface", "o", "flows"], note: String.raw`沿轨线 $\dot V=-\|x\|^2<0$：每条轨线都一路下滑到原点。先沿快方向（$\lambda\approx-3.73$）落到慢方向，再沿慢方向（$\lambda\approx-0.27$）缓慢收敛。`, ms: 5200 }
          ]
        }
      }
    },
    {
      id: "s6", part: "verdict", method: "a8",
      title: "Cross-check with the eigenvalues",
      short: "自检：$\\lambda=-2\\pm\\sqrt3$",
      math: String.raw`$$\operatorname{tr}A=-4<0,\quad \det A=1>0;\qquad \lambda^2+4\lambda+1=0,\ \ \lambda=-2\pm\sqrt3\approx-0.27,\ -3.73$$`,
      why: String.raw`<p>二阶矩阵用<mark>迹为负、行列式为正</mark>十秒钟就能核对，结论一致。考试中两种方法任选，题目指定 Lyapunov 方程时才必须解 $P$。</p>`,
      kps: ["q3a-trace-det"]
    }
  ]
});
