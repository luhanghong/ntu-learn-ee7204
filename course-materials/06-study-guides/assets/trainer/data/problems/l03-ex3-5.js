/* EE7204 Exam Trainer problem: Lecture 3 (Chapter 2 deck) Example 3.5 (Part I, Prof. Xie Lihua,
   School of EEE). Source: ../01-lecture-notes/02-basics-of-linear-algebra/lecture-03-basics-of-linear-algebra.md
   (Page 27); answers as on chapter-02-basics-of-linear-algebra.html#fa, re-verified with exact arithmetic. */
TRAINER.add({
  id: "l03-ex3-5",
  slot: "q1",
  order: 80,
  part: "I",
  level: "med",
  levelWhy: String.raw`多项式法是求 $e^{At}$ 的合法方法，但三份期末 Q1 都指定"transformation"，必须走 Jordan 路线；Prof. Xie（Week 7）：只有题目不指定方法时才可任选。适合作为核对手段。`,
  levelRef: "exam-focus.html#h-w07",
  title: String.raw`$e^{At}$ by the polynomial method with a repeated eigenvalue`,
  titleZh: String.raw`多项式法求 $e^{At}$（含重特征值）`,
  source: {
    kind: "lecture", label: "Lecture 3 Example 3.5", short: "L3 Ex 3.5",
    ref: "../../01-lecture-notes/02-basics-of-linear-algebra/lecture-03-basics-of-linear-algebra.md"
  },
  statement: String.raw`<p>Compute $e^{At}$ where</p>
$$A=\bm{0 & 0 & -2\\ 0 & 1 & 0\\ 1 & 0 & 3}.$$
<p>Use $f(\lambda)=e^{\lambda t}$ and $h(\lambda)=\beta_0+\beta_1\lambda+\beta_2\lambda^2$, matched on the spectrum of $A$.</p>`,
  idea: String.raw`<p><mark>Cayley-Hamilton：$e^{At}$ 一定能写成 $\beta_0I+\beta_1A+\beta_2A^2$</mark>。在每个特征值上令 $e^{\lambda t}=h(\lambda)$；二重特征值再加一条导数方程（对 $\lambda$ 求导）。解出三个 $\beta$，代回即可，不需要特征向量。</p>`,
  route: [
    String.raw`沿第 2 行展开：$\Delta(\lambda)=(\lambda-1)^2(\lambda-2)$`,
    String.raw`三个方程：$f(1)=h(1)$，$f'(1)=h'(1)$，$f(2)=h(2)$`,
    String.raw`消元解 $\beta_2$，再回代 $\beta_1$、$\beta_0$`,
    String.raw`算一次 $A^2$，代入 $\beta_0I+\beta_1A+\beta_2A^2$`,
    String.raw`自检：$\rank(A-I)=1$，其实可对角化，没有 $te^{t}$ 项`
  ],
  time: String.raw`讲义例题没有分值；完整做一遍约 15 分钟，用最小多项式的捷径约 6 分钟。`,
  notes: [
    String.raw`讲义按特征多项式设二次的 $h(\lambda)$；第 6 步的最小多项式捷径来自第 2 章速查页，结果相同。`
  ],
  kps: ["charpoly", "q1-poly-eat", "q1-minpoly", "eAt", "geo-mult"],
  steps: [
    {
      id: "s1", method: "m1", must: true,
      title: "Characteristic polynomial",
      short: "$\\Delta(\\lambda)$",
      math: String.raw`$$\Delta(\lambda)=|\lambda I-A|=\begin{vmatrix}\lambda & 0 & 2\\ 0 & \lambda-1 & 0\\ -1 & 0 & \lambda-3\end{vmatrix}=(\lambda-1)\big[\lambda(\lambda-3)+2\big]=(\lambda-1)^2(\lambda-2)$$`,
      why: String.raw`<p>第 2 行只有中间一个非零元，<mark>沿第 2 行展开</mark>：$(\lambda-1)$ 乘一个 $2\times2$ 子式。</p>`,
      deep: String.raw`<p>$(2,2)$ 元的符号 $(-1)^{2+2}=+$；子式 $\begin{vmatrix}\lambda&2\\-1&\lambda-3\end{vmatrix}=\lambda^2-3\lambda+2=(\lambda-1)(\lambda-2)$。</p>`,
      check: String.raw`<p>$\operatorname{tr}A=0+1+3=4=1+1+2$ ✓；$\det A=1\cdot(0\cdot3-(-2)\cdot1)=2=1\cdot1\cdot2$ ✓。</p>`,
      pre: ["det-expand"],
      kps: ["charpoly"]
    },
    {
      id: "s2", method: "m6", must: true,
      title: "Three equations on the spectrum",
      short: "三个方程（含导数）",
      math: String.raw`$$f(\lambda)=e^{\lambda t},\qquad h(\lambda)=\beta_0+\beta_1\lambda+\beta_2\lambda^2$$
$$\begin{aligned}f(1)=h(1):&\quad e^{t}=\beta_0+\beta_1+\beta_2\\ f'(1)=h'(1):&\quad te^{t}=\beta_1+2\beta_2\\ f(2)=h(2):&\quad e^{2t}=\beta_0+2\beta_1+4\beta_2\end{aligned}$$`,
      why: String.raw`<p>二重特征值贡献两个方程：函数值相等，<mark>对 $\lambda$ 的导数也相等</mark>：$\frac{d}{d\lambda}e^{\lambda t}=te^{\lambda t}$，$h'(\lambda)=\beta_1+2\beta_2\lambda$。</p>`,
      deep: String.raw`<p>原理：$f(\lambda)=g(\lambda)\Delta(\lambda)+h(\lambda)$，所以 $f(A)=h(A)$。$\lambda=1$ 是 $\Delta$ 的二重根，$\Delta(1)=\Delta'(1)=0$，对上式求导再代入 $\lambda=1$ 得 $f'(1)=h'(1)$。</p>`,
      trap: String.raw`<p>把导数写成对 $t$ 求导（$\lambda e^{\lambda t}$）是经典错误；$t$ 在这里只是参数。</p>`,
      kps: ["q1-poly-eat"]
    },
    {
      id: "s3", method: "m6",
      title: String.raw`Solve for $\beta_0$, $\beta_1$, $\beta_2$`,
      short: "解出 $\\beta_i$",
      math: String.raw`$$\begin{aligned}\beta_2&=e^{2t}-e^{t}-te^{t}\\ \beta_1&=3te^{t}+2e^{t}-2e^{2t}\\ \beta_0&=-2te^{t}+e^{2t}\end{aligned}$$`,
      why: String.raw`<p>第三式减第一式得 $e^{2t}-e^t=\beta_1+3\beta_2$，<mark>再减导数方程就单独剩下 $\beta_2$</mark>，然后逐个回代。</p>`,
      deep: String.raw`<p>$(e^{2t}-e^t)-te^t=(\beta_1+3\beta_2)-(\beta_1+2\beta_2)=\beta_2$。</p>
<p>$\beta_1=te^t-2\beta_2=te^t-2e^{2t}+2e^t+2te^t=3te^t+2e^t-2e^{2t}$。</p>
<p>$\beta_0=e^t-\beta_1-\beta_2=e^t-3te^t-2e^t+2e^{2t}-e^{2t}+e^t+te^t=-2te^t+e^{2t}$。</p>`,
      check: String.raw`<p>$t=0$：$\beta_2=1-1-0=0$，$\beta_1=0+2-2=0$，$\beta_0=1$，所以 $h(A)=I$ ✓。</p>`,
      kps: ["q1-poly-eat"],
      anim: {
        type: "derive",
        title: String.raw`消元求 $\beta_2$、$\beta_1$、$\beta_0$`,
        params: {
          frames: [
            { tex: String.raw`$$\cA{(3)-(1)}:\quad e^{2t}-e^{t}=\beta_1+3\beta_2$$`, note: String.raw`第三式减第一式，消去 $\beta_0$。` },
            { tex: String.raw`$$\big[e^{2t}-e^{t}\big]-\cB{te^{t}}=(\beta_1+3\beta_2)-\cB{(\beta_1+2\beta_2)}\ \Rightarrow\ \cX{\beta_2=e^{2t}-e^{t}-te^{t}}$$`, note: String.raw`再减去导数方程 $te^t=\beta_1+2\beta_2$，只剩 $\beta_2$。` },
            { tex: String.raw`$$\beta_1=te^{t}-2\beta_2=\cX{3te^{t}+2e^{t}-2e^{2t}}$$`, note: String.raw`代回导数方程求 $\beta_1$。` },
            { tex: String.raw`$$\beta_0=e^{t}-\beta_1-\beta_2=\cX{-2te^{t}+e^{2t}}$$`, note: String.raw`代回第一式求 $\beta_0$。自检：$t=0$ 时 $(\beta_0,\beta_1,\beta_2)=(1,0,0)$。` }
          ]
        }
      }
    },
    {
      id: "s4", method: "m6",
      title: String.raw`Compute $A^2$`,
      short: "$A^2$",
      math: String.raw`$$A^2=\bm{0 & 0 & -2\\ 0 & 1 & 0\\ 1 & 0 & 3}\bm{0 & 0 & -2\\ 0 & 1 & 0\\ 1 & 0 & 3}=\bm{-2 & 0 & -6\\ 0 & 1 & 0\\ 3 & 0 & 7}$$`,
      why: String.raw`<p>只需要 $A^2$ 一次。<mark>中间的行和列只有 $(2,2)$ 元</mark>，实际只算四个角上的元素。</p>`,
      deep: String.raw`<p>$(1,1)$：$0\cdot0+0\cdot0+(-2)\cdot1=-2$；$(1,3)$：$0\cdot(-2)+0+(-2)\cdot3=-6$；$(3,1)$：$1\cdot0+0+3\cdot1=3$；$(3,3)$：$1\cdot(-2)+0+3\cdot3=7$。</p>`,
      check: String.raw`<p>Cayley-Hamilton：$\Delta(\lambda)=\lambda^3-4\lambda^2+5\lambda-2$，所以 $A^3=4A^2-5A+2I$；只要这个关系成立，$A^2$ 就没有算错（可选做）。</p>`
    },
    {
      id: "s5", method: "m6", result: true,
      title: String.raw`$e^{At}=\beta_0I+\beta_1A+\beta_2A^2$`,
      short: "$e^{At}$",
      math: String.raw`$$e^{At}=\beta_0I+\beta_1A+\beta_2A^2=\bm{2e^{t}-e^{2t} & 0 & 2e^{t}-2e^{2t}\\ 0 & e^{t} & 0\\ e^{2t}-e^{t} & 0 & 2e^{2t}-e^{t}}$$`,
      why: String.raw`<p>逐个元素合并：<mark>$(i,j)$ 元 $=\beta_0\delta_{ij}+\beta_1a_{ij}+\beta_2(A^2)_{ij}$</mark>，$te^t$ 项全部抵消。</p>`,
      deep: String.raw`<p>$(1,1)$：$\beta_0-2\beta_2=-2te^t+e^{2t}-2e^{2t}+2e^t+2te^t=2e^t-e^{2t}$。</p>
<p>$(1,3)$：$-2\beta_1-6\beta_2=-6te^t-4e^t+4e^{2t}-6e^{2t}+6e^t+6te^t=2e^t-2e^{2t}$。</p>
<p>$(3,1)$：$\beta_1+3\beta_2=e^{2t}-e^t$；$(3,3)$：$\beta_0+3\beta_1+7\beta_2=2e^{2t}-e^t$；$(2,2)$：$\beta_0+\beta_1+\beta_2=e^t$。</p>`,
      check: String.raw`<p>$t=0$ 得 $I$ ✓；$\frac{d}{dt}$ 的 $(1,3)$ 元在 $t=0$：$2-4=-2=a_{13}$ ✓。</p>`,
      kps: ["eAt"]
    },
    {
      id: "s6", method: "m2",
      title: "Check and a shortcut: the minimal polynomial",
      short: "捷径：最小多项式",
      math: String.raw`$$A-I=\bm{-1 & 0 & -2\\ 0 & 0 & 0\\ 1 & 0 & 2},\qquad \rank(A-I)=1\ \Rightarrow\ \psi(\lambda)=(\lambda-1)(\lambda-2)$$
$$e^{t}=\beta_0+\beta_1,\ \ e^{2t}=\beta_0+2\beta_1\ \Rightarrow\ e^{At}=(2e^{t}-e^{2t})I+(e^{2t}-e^{t})A$$`,
      why: String.raw`<p>结果里<mark>没有 $te^t$</mark>，这是一个信号：$\lambda=1$ 有 $3-1=2$ 个特征向量，$A$ 可对角化，最小多项式只有一次的 $(\lambda-1)$ 因子。设一次多项式、列两个方程就得到同一个矩阵。</p>`,
      deep: String.raw`<p>$A-I$ 的第 1、3 行成比例，第 2 行为 0，所以秩为 1。几何重数 2 等于代数重数 2，两个 $1\times1$ 块，$\bar n_1=1$，$\psi(\lambda)=(\lambda-1)(\lambda-2)$，$\psi(A)=0$。</p>
<p>两个方程相减得 $\beta_1=e^{2t}-e^t$，$\beta_0=2e^t-e^{2t}$。例如 $(1,3)$ 元：$(e^{2t}-e^t)\cdot(-2)=2e^t-2e^{2t}$，与第 5 步相同。</p>`,
      trap: String.raw`<p>用完整特征多项式也不会错（讲义的做法），只是多算一个 $\beta$。但不要反过来：若 $\lambda$ 有 $2\times2$ 块却只用一次因子，结果就错了。</p>`,
      pre: ["rank"],
      kps: ["q1-minpoly", "geo-mult"]
    }
  ]
});
