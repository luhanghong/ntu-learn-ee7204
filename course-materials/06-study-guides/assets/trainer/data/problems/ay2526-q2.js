/* EE7204 Exam Trainer problem: Final 2025-2026 Q2 (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../05-past-exam-papers/ay2025-2026-sem1/exam-ay2025-2026-sem1.md (question text);
   solution as on past-exam-ay2025-2026-sem1.html#q2, re-verified with exact arithmetic. */
TRAINER.add({
  id: "ay2526-q2",
  slot: "q2",
  order: 10,
  part: "I",
  level: "core",
  levelWhy: String.raw`三份期末的 Q2 都考能控能观加结构分解（每次 20 分）；2025-2026 从传递函数的能控标准形出发。Prof. Xie（Week 7）把能控能观、可镇定可检测和两种分解列入考试要点。`,
  levelRef: "exam-focus.html#s-q2",
  title: String.raw`CCF of a transfer function with a hidden factor, Kalman decomposition`,
  titleZh: String.raw`能控标准形、能控能观、Kalman 分解`,
  source: {
    kind: "final", label: "Final 2025-2026 Q2", short: "25/26 Q2", marks: "10 + 10",
    ref: "../../05-past-exam-papers/ay2025-2026-sem1/exam-ay2025-2026-sem1.md"
  },
  statement: String.raw`<p>Consider the linear time-invariant system $Y(s)=G(s)U(s)$, where $Y(s)$ and $U(s)$ are the Laplace transforms of the output $y(t)$ and the input $u(t)$, respectively, and $G(s)$ is the transfer function of the system given by</p>
$$G(s)=\frac{s^2-s-2}{s^3+2s^2+4s+3}.$$
<ol class="parts">
<li>(a) Derive the state-space representation in the Controllable Canonical Form (CCF) for the system. Further, determine its controllability and observability and explain the results in detail. <span class="m">10 marks</span></li>
<li>(b) Find the Kalman canonical decomposition of the state-space representation derived in Q2(a). Is the system stabilizable and detectable? Explain your answer in detail. <span class="m">10 marks</span></li>
</ol>`,
  idea: String.raw`<p><mark>拿到传递函数，第一步先把分子分母因式分解。</mark>这里两者都含 $s+1$：三阶的实现对应一个约分后只有二阶的 $G(s)$，所以不可能既能控又能观。能控标准形保证能控，于是丢掉的是能观性，丢掉的模态正是 $-1$。</p>
<p>(b) 系统能控，Kalman 分解只剩"能控能观"和"能控不能观"两块，做一次能观性分解即可：用 $\mathcal O$ 的两行 $C$、$CA$ 加一个补全行构造 $P$。</p>`,
  route: [
    String.raw`分解 $N(s)$、$D(s)$，找到公因式 $s+1$`,
    String.raw`按升幂抄系数写出能控标准形 $(A,B,C)$`,
    String.raw`$\det\mathcal C\ne0$：能控；$\rank\mathcal O=2$：不能观，模态 $-1$ 不能观`,
    String.raw`(b) $P=\bm{C;\ CA;\ e_1^T}$，$\bar x=Px$，写出 $\bar A$、$\bar B$、$\bar C$`,
    String.raw`读出 $co$ 块（约分后的 $G$）和 $c\bar o$ 块 $-1$，判断可镇定、可检测`
  ],
  time: String.raw`(a) 10 分，约 18 分钟；(b) 10 分，约 18 分钟。$\bar A$ 不必求 $P^{-1}$ 再三个矩阵相乘：用 $\dot{\bar x}_1=\bar x_2$ 逐行写出最快。`,
  notes: [
    String.raw`"Kalman canonical decomposition" 在这里只有两块：系统能控，$\bar co$ 与 $\bar c\bar o$ 两块为空。补全行可以任选（这里取 $e_1^T$），所以 $\bar A$ 的第三行不唯一，但零块位置、$\bar A_{co}$ 的特征多项式和 $-1$ 都不变。`
  ],
  kps: ["q2-ccf", "q2-ctrb", "q2-obsv", "q2-cancel", "q2-pbh", "q2-obsv-decomp", "q2-kalman", "q2-stab-detect"],
  steps: [
    {
      id: "s1", part: "(a)", method: "n1", must: true,
      title: "Factor numerator and denominator first",
      short: "先因式分解：公因式 $s+1$",
      math: String.raw`$$s^2-s-2=(s-2)(s+1),\qquad s^3+2s^2+4s+3=(s+1)(s^2+s+3)$$
$$G(s)=\frac{(s-2)(s+1)}{(s+1)(s^2+s+3)}=\frac{s-2}{s^2+s+3}$$`,
      why: String.raw`<p>分子分母有公因式，说明三阶实现里有一个模态在 $G(s)$ 中被约掉：<mark>约分后只剩二阶，三阶实现不可能既能控又能观</mark>。这一步决定了 (a) 的"explain in detail"该写什么。</p>`,
      deep: String.raw`<p>分母试根：$s=-1$ 时 $-1+2-4+3=0$，所以 $s+1$ 是因子。长除法 $s^3+2s^2+4s+3=(s+1)(s^2+s+3)$：$(s+1)(s^2+s+3)=s^3+s^2+3s+s^2+s+3$。✓</p>
<p>$s^2+s+3$ 的判别式 $1-12=-11<0$，根为 $-\frac12\pm j\frac{\sqrt{11}}{2}$，不能再分解。分子 $s^2-s-2$：两根之积 $-2$、之和 $1$，即 $2$ 和 $-1$。</p>`,
      trap: String.raw`<p>题目只说"derive the CCF"，很多人直接抄系数，然后算出 $\rank\mathcal O=2$ 却解释不了原因。先分解，解释就有了。</p>`,
      check: String.raw`<p>$G(s)$ 的分子分母在 $s=-1$ 同时为 0：$1+1-2=0$，$-1+2-4+3=0$。✓</p>`,
      kps: ["q2-cancel"]
    },
    {
      id: "s2", part: "(a)", method: "n1", must: true, result: true,
      title: "Controllable canonical form",
      short: "能控标准形",
      math: String.raw`$$a_0=3,\ a_1=4,\ a_2=2;\qquad b_0=-2,\ b_1=-1,\ b_2=1$$
$$\dot x=\bm{0 & 1 & 0\\ 0 & 0 & 1\\ -3 & -4 & -2}x+\bm{0\\ 0\\ 1}u,\qquad y=\bm{-2 & -1 & 1}x$$`,
      why: String.raw`<p>严格真、分母首一，直接抄：<mark>$A$ 最后一行是 $-a_0,-a_1,-a_2$（升幂，变号），$C$ 是 $b_0,b_1,b_2$（升幂，不变号）</mark>。用的是原来的三阶 $G(s)$，不能先约分：题目要的是这个三阶实现。</p>`,
      deep: String.raw`<p>来源（讲义 Lecture 1 式 (9)(10)）：令 $\hat{\bar y}=\frac{1}{D(s)}\hat u$，$x_1=\bar y$，$x_2=\dot{\bar y}$，$x_3=\ddot{\bar y}$。则 $\dot x_1=x_2$，$\dot x_2=x_3$，$\dot x_3=-3x_1-4x_2-2x_3+u$；输出 $y=N(s)\bar y=\ddot{\bar y}-\dot{\bar y}-2\bar y=-2x_1-x_2+x_3$。</p>`,
      trap: String.raw`<p>顺序：多项式按降幂写，矩阵按升幂填。把 $-2,-4,-3$ 填进最后一行是最常见的错误。</p>`,
      check: String.raw`<p>$\det(sI-A)=s^3+2s^2+4s+3$：友矩阵的特征多项式就是最后一行系数变号。✓</p>`,
      kps: ["q2-ccf"],
      pre: ["tf"]
    },
    {
      id: "s3", part: "(a)", method: "n2", must: true,
      title: "Controllability matrix",
      short: "$\\det\\mathcal C=-1$：能控",
      math: String.raw`$$AB=\bm{0\\ 1\\ -2},\qquad A^2B=A(AB)=\bm{1\\ -2\\ 0}$$
$$\mathcal C=\bm{B & AB & A^2B}=\bm{0 & 0 & 1\\ 0 & 1 & -2\\ 1 & -2 & 0},\qquad \det\mathcal C=-1\ne0$$
$$\Rightarrow\ \text{controllable}$$`,
      why: String.raw`<p>$\mathcal C$ 是反三角形，反对角线全是 1，<mark>行列式非零，一眼满秩</mark>。这不是巧合：能控标准形永远能控（讲义 Example 6.5）。</p>`,
      deep: String.raw`<p>$AB$ 就是 $A$ 的第 3 列 $[0\ 1\ -2]^T$（$B=e_3$ 取出第 3 列）。$A^2B=A[0\ 1\ -2]^T$：第 1 行 $0\cdot0+1\cdot1+0=1$；第 2 行 $0+0+1\cdot(-2)=-2$；第 3 行 $-3\cdot0-4\cdot1-2\cdot(-2)=0$。</p>
<p>行列式按第 1 行展开，只有 $(1,3)$ 元非零：$\det\mathcal C=1\cdot\begin{vmatrix}0&1\\1&-2\end{vmatrix}=1\cdot(0-1)=-1$。</p>`,
      check: String.raw`<p>友矩阵的 $\mathcal C$ 总是反三角、反对角线为 1，$\det=\pm1$。✓</p>`,
      kps: ["q2-ctrb"],
      pre: ["det-expand"]
    },
    {
      id: "s4", part: "(a)", method: "n3", must: true,
      title: "Observability matrix",
      short: "$\\rank\\mathcal O=2$：不能观",
      math: String.raw`$$CA=\bm{-3 & -6 & -3},\qquad CA^2=(CA)A=\bm{9 & 9 & 0}$$
$$\mathcal O=\bm{C\\ CA\\ CA^2}=\bm{-2 & -1 & 1\\ -3 & -6 & -3\\ 9 & 9 & 0},\qquad CA^2=-3C-CA$$
$$\rank\mathcal O=2<3\ \Rightarrow\ \text{not observable}$$`,
      why: String.raw`<p>行向量右乘 $A$：$C$ 的第 $j$ 个元素乘 $A$ 的第 $j$ 行再相加。<mark>第三行是前两行的组合</mark>，秩只有 2。</p>`,
      deep: String.raw`<p>$CA=-2\,\text{row}_1(A)-1\,\text{row}_2(A)+1\,\text{row}_3(A)=[0\ -2\ 0]+[0\ 0\ -1]+[-3\ -4\ -2]=[-3\ -6\ -3]$。</p>
<p>$CA^2=-3\,\text{row}_1-6\,\text{row}_2-3\,\text{row}_3=[0\ -3\ 0]+[0\ 0\ -6]+[9\ 12\ 6]=[9\ 9\ 0]$。</p>
<p>找组合：设 $CA^2=aC+b\,CA$，第 3 列 $0=a-3b$，第 1 列 $9=-2a-3b$，得 $b=-1$，$a=-3$；用第 2 列验证：$-3\cdot(-1)+(-1)\cdot(-6)=9$。✓ 前两行不成比例，所以秩恰为 2。</p>`,
      trap: String.raw`<p>$CA$ 是 $C$ 在左：$1\times3$ 乘 $3\times3$。写成 $AC$ 维数都对不上。</p>`,
      check: String.raw`<p>$\det\mathcal O$ 按第 3 列：$1\cdot\begin{vmatrix}-3&-6\\9&9\end{vmatrix}-(-3)\begin{vmatrix}-2&-1\\9&9\end{vmatrix}=27+3(-9)=0$。✓</p>`,
      kps: ["q2-obsv"],
      pre: ["rank"]
    },
    {
      id: "s5", part: "(a)", method: "n4", result: true,
      title: "Explain: the cancelled mode is unobservable",
      short: "解释：模态 $-1$ 不能观",
      math: String.raw`$$v=\bm{1\\ -1\\ 1}:\qquad Av=-v,\qquad Cv=-2+1+1=0,\qquad \mathcal Ov=0$$
<p>Common factor $s+1$: a 3rd-order realization of a $G(s)$ of reduced degree 2 cannot be both controllable and observable. The CCF is controllable, so it is unobservable, and the hidden mode is $\lambda=-1$.</p>`,
      why: String.raw`<p>"Explain in detail" 要写出两件事：<mark>为什么不能观（有公因式，能控标准形必能控），以及是哪个模态不能观（$-1$，因为 $Cv=0$）</mark>。</p>`,
      deep: String.raw`<p>友矩阵对特征值 $\lambda$ 的特征向量是 $[1\ \lambda\ \lambda^2]^T$：$\lambda=-1$ 给 $v=[1\ -1\ 1]^T$。验证 $Av$：$[-1,\ 1,\ -3+4-2]^T=[-1\ 1\ -1]^T=-v$。</p>
<p>$Cv=b_0+b_1\lambda+b_2\lambda^2=N(\lambda)$：对友矩阵，$Cv$ 就是分子在 $\lambda$ 处的值。$N(-1)=0$，所以这个模态输出看不见。从 $x(0)=v$ 出发，$x(t)=e^{-t}v$，$y(t)=Ce^{-t}v\equiv0$：两个不同初值 $0$ 和 $v$ 给出相同输出，不能观。</p>
<p>PBH 写法：$\rank\bm{A+I\\ C}=2<3$。</p>`,
      check: String.raw`<p>$\mathcal Ov=[-2+1+1,\ -3+6-3,\ 9-9+0]^T=0$。✓ 另外两个模态 $-\frac12\pm j\frac{\sqrt{11}}{2}$ 不是分子的根，它们能观。</p>`,
      kps: ["q2-cancel", "q2-pbh", "hidden-mode"],
      anim: {
        type: "phase3d",
        title: String.raw`不能观方向：输出看不见的运动`,
        params: {
          A: [[0, 1, 0], [0, 0, 1], [-3, -4, -2]],
          range: 1.8, cam: [2.3, -2.4, 1.4],
          vecs: {
            v: { v: [1, -1, 1], len: 1.5, tex: "v", color: "A", line: true },
            w: { v: [1, 0, 2], len: 1.4, tex: "w", color: "C" }
          },
          planes: { kerC: { span: ["v", "w"], color: "X", tex: "Cx=0" } },
          trajs: {
            along: { x0s: [[1.2, -1.2, 1.2]], T: 4, color: "A" },
            leave: { x0s: [[0.6, 0, 1.2]], T: 6, color: "C" }
          },
          frames: [
            { show: ["v"], note: String.raw`$v=[1\ -1\ 1]^T$ 是模态 $-1$ 的特征向量，$Cv=0$。` },
            { show: ["v", "w", "kerC"], note: String.raw`蓝色平面是 $Cx=0$：此刻输出为 0 的所有状态。$v$ 和 $w=[1\ 0\ 2]^T$ 都在平面里。` },
            { show: ["v", "kerC", "along"], note: String.raw`从 $x(0)=1.2v$ 出发：$x(t)=1.2e^{-t}v$，沿虚线直线回到原点，始终在平面里，$y(t)\equiv0$。输出完全看不见这个运动。`, ms: 4600 },
            { show: ["v", "w", "kerC", "leave"], note: String.raw`从 $w$ 方向出发，$y(0)=0$，但轨迹马上离开平面（螺旋，模态 $-\frac12\pm j\frac{\sqrt{11}}{2}$），输出不再为 0：这些模态能观。`, ms: 5200 }
          ]
        }
      }
    },
    {
      id: "s6", part: "(b)", method: "n9", must: true,
      title: "Which blocks exist; build the transformation",
      short: "只有 $co$、$c\\bar o$；构造 $P$",
      math: String.raw`$$\text{controllable}\Rightarrow\ \text{only } co\ \text{and}\ c\bar o\ \text{parts};\qquad \rank\mathcal O=2$$
$$P=\bm{C\\ CA\\ e_1^T}=\bm{-2 & -1 & 1\\ -3 & -6 & -3\\ 1 & 0 & 0},\qquad \det P=9,\qquad \bar x=Px$$`,
      why: String.raw`<p>能控的系统没有 $\bar c$ 块，Kalman 分解就是一次<mark>能观性分解：$P$ 的前两行取 $\mathcal O$ 的无关行 $C$、$CA$，再补一行使 $P$ 可逆</mark>。</p>`,
      deep: String.raw`<p>为什么取 $\mathcal O$ 的行：新坐标 $\bar x_1=Cx=y$，$\bar x_2=CAx=\dot y$（$u=0$ 时）。输出只依赖这两个坐标，第三个坐标就是"看不见"的部分。</p>
<p>补全行要和前两行线性无关，$e_1^T=[1\ 0\ 0]$ 最简单。$\det P$ 按第 3 行展开：$1\cdot\begin{vmatrix}-1&1\\-6&-3\end{vmatrix}=3+6=9\ne0$。✓</p>
<p>$P^{-1}=\bm{0&0&1\\-\frac13&-\frac19&-1\\\frac23&-\frac19&1}$（下一步只用到它的第 2 行）。</p>`,
      trap: String.raw`<p>能观性分解是"行放进 $P$"，$\bar x=Px$，$\bar A=PAP^{-1}$；能控性分解是"列放进 $Q$"，$x=Q\bar x$，$\bar A=Q^{-1}AQ$。两者混用，零块会出现在错误的位置。</p>`,
      kps: ["q2-kalman", "q2-obsv-decomp"],
      pre: ["det-expand"]
    },
    {
      id: "s7", part: "(b)", method: "n9", must: true, result: true,
      title: "Decomposed system",
      short: "$\\bar A$、$\\bar B$、$\\bar C$",
      math: String.raw`$$\bar A=PAP^{-1}=\left[\begin{array}{cc|c}0 & 1 & 0\\ -3 & -1 & 0\\ \hline -\tfrac13 & -\tfrac19 & -1\end{array}\right],\quad \bar B=PB=\bm{1\\ -3\\ 0},\quad \bar C=CP^{-1}=\left[\begin{array}{cc|c}1 & 0 & 0\end{array}\right]$$
$$\bar A_{co}=\bm{0 & 1\\ -3 & -1},\qquad \bar A_{c\bar o}=-1$$`,
      why: String.raw`<p>右上块为 0、$\bar C$ 后面为 0：<mark>第三个坐标既不影响前两个，也不进入输出</mark>，这正是不能观部分的结构。</p>`,
      deep: String.raw`<p>不必算 $PAP^{-1}$，逐行写导数：</p>
$$\dot{\bar x}_1=CAx=\bar x_2,\qquad \dot{\bar x}_2=CA^2x=(-3C-CA)x=-3\bar x_1-\bar x_2$$
<p>第三行：$\bar x_3=x_1$，$\dot{\bar x}_3=\dot x_1=x_2$，而 $x_2$ 用新坐标表示就是 $P^{-1}$ 的第 2 行：$x_2=-\frac13\bar x_1-\frac19\bar x_2-\bar x_3$。</p>
<p>$\bar B=PB=[CB\ \ CAB\ \ b_1]^T=[1\ \ -3\ \ 0]^T$（$CB=1$，$CAB=-3\cdot0-6\cdot0-3\cdot1=-3$，$B$ 的第一个元素为 0）。$\bar C=CP^{-1}=[1\ 0\ 0]$，因为 $y=\bar x_1$。</p>`,
      check: String.raw`<p>$\det(sI-\bar A)=(s^2+s+3)(s+1)$，与原分母相同。✓ $\bar B$ 第三个元素不必为 0：这一块能控但不能观。</p>`,
      kps: ["q2-obsv-decomp", "q2-coords"],
      anim: {
        type: "derive",
        title: String.raw`逐行写出 $\bar A$`,
        params: {
          frames: [
            { tex: String.raw`$$\bar x=\bm{\cA{\bar x_1}\\ \cB{\bar x_2}\\ \cC{\bar x_3}}=\bm{\cA{Cx}\\ \cB{CAx}\\ \cC{x_1}}=\bm{-2 & -1 & 1\\ -3 & -6 & -3\\ 1 & 0 & 0}x$$`, note: String.raw`新坐标：$\bar x_1=y$，$\bar x_2=CAx$，$\bar x_3=x_1$ 是补全的坐标。` },
            { tex: String.raw`$$\dot{\bar x}_1=CAx=\cB{\bar x_2}\qquad\Rightarrow\qquad \text{row 1}=\bm{0 & 1 & 0}$$`, note: String.raw`第一行：$\bar x_1$ 的导数就是第二个坐标（$u$ 的项放进 $\bar B$）。` },
            { tex: String.raw`$$\dot{\bar x}_2=CA^2x=(-3C-CA)x=-3\cA{\bar x_1}-\cB{\bar x_2}\qquad\Rightarrow\qquad \text{row 2}=\bm{-3 & -1 & 0}$$`, note: String.raw`第二行：用上一步找到的组合 $CA^2=-3C-CA$。右上的 0 就在这里出现。` },
            { tex: String.raw`$$\dot{\bar x}_3=\dot x_1=x_2=-\tfrac13\cA{\bar x_1}-\tfrac19\cB{\bar x_2}-\cC{\bar x_3}\qquad\Rightarrow\qquad \text{row 3}=\bm{-\tfrac13 & -\tfrac19 & -1}$$`, note: String.raw`第三行：$x_2$ 用新坐标表示，就是 $P^{-1}$ 的第 2 行。` },
            { tex: String.raw`$$\bar A=\left[\begin{array}{cc|c}0 & 1 & \cA{0}\\ -3 & -1 & \cA{0}\\ \hline -\tfrac13 & -\tfrac19 & -1\end{array}\right],\qquad \bar C=\left[\begin{array}{cc|c}1 & 0 & \cA{0}\end{array}\right]$$`, note: String.raw`零块齐了：$\bar x_3$ 不进入前两个方程，也不进入输出，它就是不能观的部分。` }
          ]
        }
      }
    },
    {
      id: "s8", part: "(b)", method: "n10",
      title: "The two parts",
      short: "$co$ 块给出约分后的 $G$",
      math: String.raw`$$co:\ \ \bar C_{co}(sI-\bar A_{co})^{-1}\bar B_{co}=\bm{1 & 0}\bm{s & -1\\ 3 & s+1}^{-1}\bm{1\\ -3}=\frac{s-2}{s^2+s+3}$$
$$c\bar o:\ \ \bar A_{c\bar o}=-1$$`,
      why: String.raw`<p><mark>$co$ 块的传递函数正好是约分后的 $G(s)$</mark>，$c\bar o$ 块就是被约掉的因子 $s+1$。这是检验分解是否正确的最好办法。</p>`,
      deep: String.raw`$$\bm{s & -1\\ 3 & s+1}^{-1}=\frac{1}{s^2+s+3}\bm{s+1 & 1\\ -3 & s}$$
<p>取第一行乘 $\bar B_{co}$：$\frac{(s+1)\cdot1+1\cdot(-3)}{s^2+s+3}=\frac{s-2}{s^2+s+3}$。</p>`,
      check: String.raw`<p>与第一步约分的结果相同。✓</p>`,
      kps: ["q2-kalman", "tf"]
    },
    {
      id: "s9", part: "(b)", method: "n8", must: true, result: true,
      title: "Stabilizable and detectable",
      short: "可镇定、可检测",
      math: String.raw`$$\text{controllable}\ \Rightarrow\ \text{stabilizable}$$
$$\lambda(\bar A_{c\bar o})=-1<0\ \Rightarrow\ \text{detectable}$$
<p>All eigenvalues $-1,\ -\tfrac12\pm j\tfrac{\sqrt{11}}{2}$ are stable, so the realization is also asymptotically stable.</p>`,
      why: String.raw`<p>可镇定只看不能控的模态（这里没有）；<mark>可检测只看不能观的模态：唯一的不能观特征值 $-1$ 稳定</mark>，所以可检测。</p>`,
      deep: String.raw`<p>可检测的含义：存在 $L$ 使 $A+LC$ 稳定。不能观的模态 $L$ 动不了，但它自己会衰减，所以观测误差仍然趋于 0。判据（Theorem 6.10）：$\rank\bm{A-\lambda I\\ C}=3$ 对所有 $\operatorname{Re}\lambda\ge0$ 成立；本题 $A$ 没有 $\operatorname{Re}\lambda\ge0$ 的特征值，自动成立。</p>`,
      trap: String.raw`<p>只写"detectable"不够，"explain in detail" 要写出隐藏模态的特征值 $-1$ 和它稳定这个理由。</p>`,
      kps: ["q2-stab-detect"],
      anim: {
        type: "splane",
        title: String.raw`被约掉的模态在左半平面`,
        params: {
          re: [-2.5, 2.5], im: [-2.2, 2.2],
          frames: [
            { poles: [[-1, 0], [-0.5, 1.658], [-0.5, -1.658]], zeros: [[-1, 0], [2, 0]], note: String.raw`$G(s)$ 的极点 $-1,\ -\frac12\pm j\frac{\sqrt{11}}{2}$ 和零点 $-1,\ 2$：$-1$ 处零极点重合。` },
            { poles: [[-1, 0, "new"], [-0.5, 1.658], [-0.5, -1.658]], zeros: [[2, 0]], marks: [[-1, 0, "unobservable"]], note: String.raw`约分后零点 $-1$ 消失，但 $A$ 的特征值 $-1$ 还在（蓝色）：它是不能观的模态，$G(s)$ 只剩二阶。` },
            { poles: [[-1, 0, "new"], [-0.5, 1.658], [-0.5, -1.658]], zeros: [[2, 0]], marks: [[-1, 0, "stable: detectable"]], note: String.raw`隐藏的模态在左半平面，会自己衰减：可检测。系统能控，自然可镇定。零点 $2$ 在右半平面不影响这两个结论。` }
          ]
        }
      }
    }
  ]
});
