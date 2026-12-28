/* EE7204 Exam Trainer problem: Final 2025-2026 Q3(b) (Part II, Prof. Su Rong, School of EEE).
   Source: ../05-past-exam-papers/ay2025-2026-sem1/exam-ay2025-2026-sem1.md (question text);
   solution as on past-exam-ay2025-2026-sem1.html#q3, with both methods Prof. Su showed in Week 11
   (0:17 to 0:27), re-verified with exact arithmetic (tmp/exam-trainer/verify/ay2526-q3b.js). */
TRAINER.add({
  id: "ay2526-q3b",
  slot: "q3b",
  order: 10,
  part: "II",
  level: "high",
  levelWhy: String.raw`三份期末的 Q3(b) 各考一个多项式矩阵性质，Bezout 存在性是 2025-2026 的那一种；苏老师（Week 11, 0:23:58 与 0:25:55）：这种题必须写出理由，即互质的秩检验。`,
  levelRef: "exam-focus.html#p-q3b",
  title: String.raw`Bezout identity $X(s)P(s)+Y(s)Q(s)=I$: do $X$, $Y$ exist?`,
  titleZh: String.raw`Bezout 恒等式：$X$、$Y$ 是否存在`,
  source: {
    kind: "final", label: "Final 2025-2026 Q3(b)", short: "25/26 Q3(b)", marks: "10",
    ref: "../../05-past-exam-papers/ay2025-2026-sem1/exam-ay2025-2026-sem1.md"
  },
  badges: [{ kind: "class", text: "苏老师课上讲过：Week 11, 0:17 to 0:27（两种方法）" }],
  statement: String.raw`<ol class="parts">
<li>(b) Given two polynomial matrices
$$P(s)=\bm{s+1 & s+4\\ 2 & s+3}\quad\text{and}\quad Q(s)=\bm{s & 2},$$
determine whether there exist an $2\times2$ polynomial matrix $X(s)$ and an $2\times1$ polynomial matrix $Y(s)$ such that $X(s)P(s)+Y(s)Q(s)=I$. <span class="m">10 marks</span></li>
</ol>`,
  idea: String.raw`<p><mark>看到 $XP+YQ=I$ 就想到 Bezout 恒等式，也就是右互质（Theorem 7.3）。</mark>题目问"是否存在"，不是让你求 $X$、$Y$：把 $P$、$Q$ 竖着叠成 $3\times2$ 矩阵，证明它对每个 $s$ 都列满秩即可。</p>
<p>两条路（苏老师 Week 11 都讲了）：A. 三个 $2\times2$ 子式没有公共根；B. 行变换化成 $\bm{R\\ 0}$，$R$ 幺模。A 最快，B 是备用和验证。</p>`,
  route: [
    String.raw`$XP+YQ=I\iff P,Q$ 右互质 $\iff\rank\bm{P\\ Q}(s_0)=2\ \forall s_0$`,
    String.raw`叠成 $M=\bm{P\\ Q}$，$\det P=s^2+2s-5\not\equiv0$`,
    String.raw`A：三个二阶子式 $m_{12},m_{13},m_{23}$，找公共根`,
    String.raw`$m_{23}=-(s-1)(s+4)$ 的两个根处 $m_{12}\ne0$：没有公共根`,
    String.raw`结论：存在。（B：行变换得 $R=I_2$，同一结论）`
  ],
  time: String.raw`10 分，约 18 分钟。路线 A 约 8 分钟就能写完；路线 B 只在子式的根不好求时用，或用来验算。`,
  notes: [
    String.raw`原卷印作 "an $2\times2$ polynomial matrix" 和 "an $2\times1$ polynomial matrix"（应为 a），题面照印。`,
    String.raw`Q3 没有共享前言；(a) 是 Part I（Prof. Xie Lihua）的非线性系统题，在 Q3(a) 槽位。`,
    String.raw`路线 B 的行变换是本页自己的选择（苏老师只写了 $\bm{P\\ Q}\to\bm{R\\ 0}$ 的框架）；行变换的顺序不唯一，但 $R$ 一定是幺模的。`
  ],
  kps: ["q3b-coprime", "q3b-rank", "q3b-elementary", "q3b-unimodular", "q3b-gcrd", "q3b-root-test", "q3b-bezout-u"],
  steps: [
    {
      id: "s1", part: "(b)", method: "b6", must: true,
      title: "Bezout identity means right coprime",
      short: "Bezout $\\iff$ 右互质",
      math: String.raw`$$X(s)P(s)+Y(s)Q(s)=\bm{X & Y}\bm{P\\ Q}=I_2$$
$$\exists\,X,Y\iff P,Q\ \text{right coprime}\iff\rank\bm{P(s_0)\\ Q(s_0)}=2\ \ \forall s_0\in\mathbb C$$
<p>(Theorem 7.3, with $P$ in the role of $D$ and $Q$ in the role of $N$.)</p>`,
      why: String.raw`<p>Theorem 7.3 把三件事连在一起：<mark>Bezout 恒等式有解 $\iff$ 右互质 $\iff$ 叠起来的矩阵处处列满秩</mark>。所以"是否存在 $X$、$Y$"变成一个秩检验，不用解方程。</p>`,
      deep: String.raw`<p>为什么秩检验是必要的：若某个 $s_0$ 使 $\rank\bm{P(s_0)\\ Q(s_0)}\lt 2$，代入 $s_0$ 得到常数矩阵等式 $\bm{X(s_0) & Y(s_0)}\bm{P(s_0)\\ Q(s_0)}=I_2$，右边秩为 2，左边秩至多为 1，矛盾。</p>
<p>反过来（充分性）由 Theorem 7.3 的 (iii) $\Rightarrow$ (i) $\Rightarrow$ (ii) 给出：处处满秩时 GCRD 幺模，行变换得到的 $U$ 的上块就是一组 $X$、$Y$（见最后一步）。</p>
<p>尺寸对照：$P$ 是 $2\times2$（相当于 $D$），$Q$ 是 $1\times2$（相当于 $N$），所以叠起来是 $3\times2$，要求秩等于列数 2。</p>`,
      trap: String.raw`<p>要求的秩是<b>列数</b> 2，不是行数 3。$3\times2$ 矩阵的秩最大就是 2。</p>`,
      pre: ["q3b-rank"],
      kps: ["q3b-coprime"]
    },
    {
      id: "s2", part: "(b)", method: "b1",
      title: "Stack the matrices",
      short: "叠成 $3\\times2$",
      math: String.raw`$$M(s)=\bm{P(s)\\ Q(s)}=\bm{s+1 & s+4\\ 2 & s+3\\ s & 2}$$
$$\det P=(s+1)(s+3)-2(s+4)=s^2+2s-5\not\equiv0$$`,
      why: String.raw`<p>$\det P\not\equiv0$：$P$ 非奇异，Theorem 7.3 的前提成立。元素都是一次式或常数，没有公因式可提，<mark>也看不出哪个 $s_0$ 会让整行变零</mark>，所以要算子式。</p>`,
      deep: String.raw`<p>$\det P$ 的根是 $s=-1\pm\sqrt6$，是无理数。"只在 $\det P$ 的根处查秩"也能做，但要代无理数；下一步的子式法更直接。</p>
<p>$(s+1)(s+3)=s^2+4s+3$，减去 $2(s+4)=2s+8$，得 $s^2+2s-5$。</p>`,
      pre: ["q3b-factor"],
      kps: ["q3b-root-test"]
    },
    {
      id: "s3", part: "(b) Route A: minors", method: "b5", must: true,
      title: String.raw`The three $2\times2$ minors`,
      short: "三个二阶子式",
      math: String.raw`$$\begin{aligned}m_{12}&=\begin{vmatrix}s+1 & s+4\\ 2 & s+3\end{vmatrix}=s^2+2s-5\\ m_{13}&=\begin{vmatrix}s+1 & s+4\\ s & 2\end{vmatrix}=-s^2-2s+2\\ m_{23}&=\begin{vmatrix}2 & s+3\\ s & 2\end{vmatrix}=-s^2-3s+4=-(s-1)(s+4)\end{aligned}$$`,
      why: String.raw`<p>$3\times2$ 矩阵在 $s_0$ 处秩小于 2，<mark>当且仅当三个 $2\times2$ 子式在 $s_0$ 同时为零</mark>。所以只要找它们的公共根。下标表示取哪两行。</p>`,
      deep: String.raw`<p>逐个展开（主对角乘积减副对角乘积）：</p>
$$\begin{aligned}m_{13}&=2(s+1)-s(s+4)=2s+2-s^2-4s=-s^2-2s+2\\ m_{23}&=2\cdot2-s(s+3)=4-s^2-3s\end{aligned}$$
<p>$m_{23}$ 能分解：$s^2+3s-4=(s-1)(s+4)$，根是 $1$ 和 $-4$。另外两个的根是 $-1\pm\sqrt6$ 和 $-1\pm\sqrt3$，都是无理数，所以<b>从能分解的那个子式入手</b>。</p>`,
      check: String.raw`<p>$s=0$：$M(0)=\bm{1&4\\2&3\\0&2}$，三个子式 $3-8=-5$、$2-0=2$、$4-0=4$，与公式 $m_{12}(0)=-5$、$m_{13}(0)=2$、$m_{23}(0)=4$ 一致。✓</p>`,
      pre: ["det-expand"],
      kps: ["q3b-rank"],
      anim: {
        type: "splane",
        title: String.raw`三个子式的根：没有公共点`,
        params: {
          re: [-4.6, 2], im: [-1, 1.4], label: "roots of the minors",
          frames: [
            { zeros: [[1.449, 0], [-3.449, 0]], marks: [[1.449, 0.9, "m12"], [-3.449, 0.9, "m12"]], note: String.raw`$m_{12}=s^2+2s-5$ 的根：$s=-1\pm\sqrt6\approx1.45,\ -3.45$。` },
            { zeros: [[1.449, 0], [-3.449, 0], [0.732, 0], [-2.732, 0]], marks: [[1.449, 0.9, "m12"], [-3.449, 0.9, "m12"], [0.732, 0.5, "m13"], [-2.732, 0.5, "m13"]], note: String.raw`加上 $m_{13}=-s^2-2s+2$ 的根：$s=-1\pm\sqrt3\approx0.73,\ -2.73$。和 $m_{12}$ 的根不重合。` },
            { zeros: [[1.449, 0], [-3.449, 0], [0.732, 0], [-2.732, 0], [1, 0], [-4, 0]], marks: [[1.449, 0.9, "m12"], [-3.449, 0.9, "m12"], [0.732, 0.5, "m13"], [-2.732, 0.5, "m13"], [1, 0.1, "m23"], [-4, 0.1, "m23"]], note: String.raw`再加上 $m_{23}=-(s-1)(s+4)$ 的根 $1$、$-4$：六个点各不相同。` },
            { zeros: [[1.449, 0], [-3.449, 0], [0.732, 0], [-2.732, 0], [1, 0], [-4, 0]], marks: [[1, 0.5, "m12 = -2"], [-4, 0.5, "m12 = 3"]], note: String.raw`只需看 $m_{23}$ 的两个根：那里 $m_{12}(1)=-2$、$m_{12}(-4)=3$ 都不为零。没有公共根，$M(s)$ 处处秩为 2。` }
          ]
        }
      }
    },
    {
      id: "s4", part: "(b) Route A: minors", method: "b5", must: true,
      title: "No common root",
      short: "没有公共根",
      math: String.raw`$$m_{23}=0\iff s\in\{1,\,-4\}:\qquad m_{12}(1)=-2\ne0,\qquad m_{12}(-4)=3\ne0$$
$$\Rightarrow\ \text{no common root}\ \Rightarrow\ \rank M(s_0)=2\ \ \forall s_0\in\mathbb C$$`,
      why: String.raw`<p>公共根必须是 $m_{23}$ 的根，所以<mark>只要把 $m_{23}$ 的两个根代入另一个子式</mark>：只要有一个不为零，那一点就不降秩。</p>`,
      deep: String.raw`<p>$m_{12}(1)=1+2-5=-2$，$m_{12}(-4)=16-8-5=3$。</p>
<p>另一种写法（只在 $\det P$ 的根处查）：在 $s^2+2s-5=0$ 的根上 $s^2+2s=5$，于是 $m_{23}=-(s^2+3s-4)=-(5+s-4)=-(s+1)=\mp\sqrt6\ne0$。结论相同。</p>
<p>答卷上写清这三点就够：三个子式，$m_{23}$ 的根，在根处另一个子式不为零。</p>`,
      trap: String.raw`<p>"每个子式都有根"不等于降秩：要<b>同一个</b> $s_0$ 让<b>所有</b>子式同时为零。</p>`,
      kps: ["q3b-rank", "q3b-root-test"]
    },
    {
      id: "s5", part: "(b) Route A: minors", method: "b6", must: true, result: true,
      title: "Conclusion",
      short: "结论：存在",
      math: String.raw`$$\rank\bm{P(s_0)\\ Q(s_0)}=2\ \ \forall s_0\ \Rightarrow\ P,Q\ \text{right coprime}$$
<p>Yes: by Theorem 7.3 there exist polynomial matrices $X(s)$ ($2\times2$) and $Y(s)$ ($2\times1$) with $X(s)P(s)+Y(s)Q(s)=I$.</p>`,
      why: String.raw`<p>结论要和理由写在一起：<mark>"no common root, so right coprime, so $X$, $Y$ exist (Theorem 7.3)"</mark>。苏老师（Week 11, 0:23:58）："I need to see why you make this conclusion"。</p>`,
      deep: String.raw`<p>本题 10 分的大部分在这条推理链上：Bezout $\Leftarrow$ 右互质 $\Leftarrow$ 处处满秩 $\Leftarrow$ 子式无公共根。只写"存在"而没有秩检验，基本拿不到分。</p>`,
      kps: ["q3b-coprime"]
    },
    {
      id: "s6", part: "(b) Route B: row reduction", method: "b3", must: true,
      title: "Row reduction, column 1",
      short: "行变换：第一列",
      math: String.raw`$$M\xrightarrow{r_1-r_3}\bm{1 & s+2\\ 2 & s+3\\ s & 2}\xrightarrow[r_3-s\,r_1]{r_2-2r_1}\bm{1 & s+2\\ 0 & -(s+1)\\ 0 & -s^2-2s+2}$$`,
      why: String.raw`<p>路线 B 就是求 GCRD：$U\bm{P\\ Q}=\bm{R\\ 0}$，$R$ 幺模就互质。第一步<mark>先造一个常数主元</mark>：$r_1-r_3$ 的第一列是 $(s+1)-s=1$。</p>`,
      deep: String.raw`<p>逐元计算：</p>
$$\begin{aligned}r_1-r_3&:\ \big[(s+1)-s,\ (s+4)-2\big]=\big[1,\ s+2\big]\\ r_2-2r_1&:\ \big[2-2,\ (s+3)-2(s+2)\big]=\big[0,\ -(s+1)\big]\\ r_3-s\,r_1&:\ \big[s-s,\ 2-s(s+2)\big]=\big[0,\ -s^2-2s+2\big]\end{aligned}$$
<p>也可以按 Theorem 7.2 的字面做法：把常数 2 那一行换到顶上，再除以 2，结果一样，只是多了分数。</p>`,
      pre: ["q3b-poly-div"],
      kps: ["q3b-elementary", "q3b-gcrd"],
      anim: {
        type: "derive",
        title: String.raw`第一列：造常数主元，再清零`,
        params: {
          frames: [
            { tex: String.raw`$$M=\bm{s+1 & s+4\\ 2 & s+3\\ s & 2}$$`, note: String.raw`第一列是 $s+1,\ 2,\ s$。注意 $(s+1)-s=1$：第 1 行减第 3 行就能得到常数 1。` },
            { tex: String.raw`$$\xrightarrow{r_1-r_3}\bm{\cA{1} & \cA{s+2}\\ 2 & s+3\\ s & 2}$$`, note: String.raw`$r_1\leftarrow r_1-r_3$（$E_{13}(-1)$）：第 1 行变成 $[1\ \ s+2]$，常数主元次数为 0，最理想。` },
            { tex: String.raw`$$\xrightarrow{r_2-2r_1}\bm{1 & s+2\\ \cA{0} & \cA{-(s+1)}\\ s & 2}$$`, note: String.raw`$r_2\leftarrow r_2-2r_1$：$(s+3)-2(s+2)=-(s+1)$。` },
            { tex: String.raw`$$\xrightarrow{r_3-s\,r_1}\bm{1 & s+2\\ 0 & -(s+1)\\ \cA{0} & \cA{-s^2-2s+2}}$$`, note: String.raw`$r_3\leftarrow r_3-s\,r_1$：$2-s(s+2)=-s^2-2s+2$。第一列清零完成，接下来只看第 2、3 行的第二列。` }
          ]
        }
      }
    },
    {
      id: "s7", part: "(b) Route B: row reduction", method: "b3", must: true,
      title: "Row reduction, column 2",
      short: "行变换：第二列",
      math: String.raw`$$-s^2-2s+2=(s+1)\cdot\big[-(s+1)\big]+3\quad\Rightarrow\quad r_3-(s+1)r_2=\bm{0 & 3}$$
$$\xrightarrow{\frac13r_3,\ r_2\leftrightarrow r_3}\bm{1 & s+2\\ 0 & 1\\ 0 & -(s+1)}\xrightarrow[r_1-(s+2)r_2]{r_3+(s+1)r_2}\bm{1 & 0\\ 0 & 1\\ 0 & 0}$$`,
      why: String.raw`<p>第二列的主元取次数最低的 $-(s+1)$，用它做多项式除法，<mark>余数是常数 3</mark>：常数一出现就可以化成 1，再把这一列其他元素消掉。</p>`,
      deep: String.raw`<p>除法：$(s+1)\cdot\big[-(s+1)\big]=-s^2-2s-1$，而 $-s^2-2s+2-(-s^2-2s-1)=3$。所以 $r_3-(s+1)r_2$ 的第二列是 3。</p>
<p>然后：$\frac13r_3$ 得 $[0\ \ 1]$；交换第 2、3 行；$r_3+(s+1)r_2$ 消掉 $-(s+1)$；$r_1-(s+2)r_2$ 消掉第 1 行的 $s+2$。最后得到 $\bm{I_2\\ 0}$，这已经是行 Hermite 形。</p>`,
      pre: ["q3b-poly-div"],
      kps: ["q3b-elementary", "q3b-hermite"],
      anim: {
        type: "derive",
        title: String.raw`第二列：除法得到常数，再化成 $[I_2;\,0]$`,
        params: {
          frames: [
            { tex: String.raw`$$\bm{1 & s+2\\ 0 & -(s+1)\\ 0 & -s^2-2s+2}$$`, note: String.raw`忽略第 1 行。第二列次数最低的是 $-(s+1)$，做除法：$-s^2-2s+2=(s+1)\cdot[-(s+1)]+3$。` },
            { tex: String.raw`$$\xrightarrow{r_3-(s+1)r_2}\bm{1 & s+2\\ 0 & -(s+1)\\ \cA{0} & \cA{3}}$$`, note: String.raw`$r_3\leftarrow r_3-(s+1)r_2$（$E_{32}(-(s+1))$）：余数是常数 3。` },
            { tex: String.raw`$$\xrightarrow{\frac13 r_3}\bm{1 & s+2\\ 0 & -(s+1)\\ \cA{0} & \cA{1}}$$`, note: String.raw`$r_3\leftarrow\frac13r_3$（$E_3(\frac13)$）：只能用非零常数乘一行。` },
            { tex: String.raw`$$\xrightarrow{r_2\leftrightarrow r_3}\bm{1 & s+2\\ \cA{0} & \cA{1}\\ \cA{0} & \cA{-(s+1)}}$$`, note: String.raw`$r_2\leftrightarrow r_3$（$E_{23}$）：把常数主元放到第 2 行。` },
            { tex: String.raw`$$\xrightarrow{r_3+(s+1)r_2}\bm{1 & s+2\\ 0 & 1\\ \cA{0} & \cA{0}}$$`, note: String.raw`$r_3\leftarrow r_3+(s+1)r_2$：主元下方清零，出现零行。` },
            { tex: String.raw`$$\xrightarrow{r_1-(s+2)r_2}\bm{\cA{1} & \cA{0}\\ 0 & 1\\ 0 & 0}=\bm{I_2\\ 0}$$`, note: String.raw`$r_1\leftarrow r_1-(s+2)r_2$：主元上方也清零。$R(s)=I_2$，幺模，所以 $P$、$Q$ 右互质。` }
          ]
        }
      }
    },
    {
      id: "s8", part: "(b) Route B: row reduction", method: "b4", result: true,
      title: String.raw`$R=I_2$ is unimodular: the same conclusion`,
      short: "$R=I_2$：互质",
      math: String.raw`$$U(s)\bm{P\\ Q}=\bm{R\\ 0}=\bm{I_2\\ 0},\qquad U=E_8\cdots E_1,\quad \det U=-\tfrac13$$
<p>$R=I_2$ is unimodular $\Rightarrow$ $P$, $Q$ right coprime $\Rightarrow$ $X$, $Y$ exist.</p>`,
      why: String.raw`<p>这是苏老师的 Method 1："if $R(s)$ is unimodular, then $P(s)$, $Q(s)$ are coprime"。<mark>GCRD 幺模就是互质的定义</mark>，和路线 A 的结论一致。</p>`,
      deep: String.raw`<p>八个初等矩阵：$E_{13}(-1)$、$E_{21}(-2)$、$E_{31}(-s)$、$E_{32}(-(s+1))$、$E_3(\frac13)$、$E_{23}$、$E_{32}(s+1)$、$E_{12}(-(s+2))$。行列式分别是 $1,1,1,1,\frac13,-1,1,1$，乘积 $-\frac13$，是非零常数，所以 $U$ 幺模。</p>
<p>考试中只要写出变换过程和 $R=I_2$，不必乘出 $U$。</p>`,
      check: String.raw`<p>$\det U=\prod\det E_k$：只有 $E_3(\frac13)$ 和交换 $E_{23}$ 不是 1，乘积 $\frac13\cdot(-1)=-\frac13$。✓</p>`,
      kps: ["q3b-unimodular", "q3b-gcrd"]
    },
    {
      id: "s9", part: "(b) Route B: row reduction", method: "b6",
      out: String.raw`苏老师（Week 11, 0:23:58 与 0:25:55）：求出具体的 $X$、$Y$ 很费时间，考试一般不要求；写出秩检验和结论即可。`,
      title: String.raw`A Bezout pair (not asked)`,
      short: "具体的 $X$、$Y$",
      math: String.raw`$$X(s)=\frac13\bm{-(s+5) & s+4\\ s+2 & -(s+1)},\qquad Y(s)=\frac13\bm{s+4\\ -(s+1)}$$
$$X(s)P(s)+Y(s)Q(s)=I_2$$`,
      why: String.raw`<p>如果题目要证据：$U$ 的上两行 $\bm{U_{11} & U_{12}}$ 满足 $U_{11}P+U_{12}Q=I$，<mark>$X=U_{11}$、$Y=U_{12}$</mark>。上面是次数不超过 1 的那一组（唯一）。</p>`,
      deep: String.raw`<p>路线 B 的 $U$ 第 2 行直接给出上面的第 2 行。它的第 1 行是</p>
$$\tfrac13\bm{-s^2-4s-1 & s^2+3s+2 & s^2+3s-1},$$
<p>次数是 2。第 3 行 $\tfrac13\bm{s^2+3s-4 & -s^2-2s+2 & -s^2-2s+5}$ 满足 $(\text{row }3)\,M=0$，所以把第 3 行加到第 1 行，$UM$ 不变，次数降到 1，就得到上面的 $X$、$Y$ 第 1 行。这说明 Bezout 解不唯一。</p>
<p>验证第 1 行第 1 列：$\frac13\big[-(s+5)(s+1)+2(s+4)+s(s+4)\big]=\frac13\big[-s^2-6s-5+2s+8+s^2+4s\big]=1$。</p>`,
      kps: ["q3b-bezout-u"]
    }
  ]
});
