/* EE7204 Exam Trainer problem: Final 2025-2026 Q1 (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../05-past-exam-papers/ay2025-2026-sem1/exam-ay2025-2026-sem1.md (question text);
   solution as on past-exam-ay2025-2026-sem1.html#q1, re-verified with exact arithmetic. */
TRAINER.add({
  id: "ay2526-q1",
  slot: "q1",
  order: 10,
  part: "I",
  level: "core",
  levelWhy: String.raw`三份期末的 Q1 都考 Jordan 形与 $e^{At}$；Prof. Xie（Week 7）：题目要求变换时，用特征向量和广义特征向量。`,
  levelRef: "exam-focus.html#s-q1",
  title: String.raw`Jordan form, $e^{At}$ and a zero-state step response`,
  titleZh: String.raw`Jordan 形、$e^{At}$、阶跃响应`,
  source: {
    kind: "final", label: "Final 2025-2026 Q1", short: "25/26 Q1", marks: "14 + 6",
    ref: "../../05-past-exam-papers/ay2025-2026-sem1/exam-ay2025-2026-sem1.md"
  },
  statement: String.raw`<p>Consider the following linear time-invariant system</p>
$$\begin{aligned}\dot x(t)&=Ax(t)+Bu(t),\\ y(t)&=Cx(t),\end{aligned}$$
<p>where</p>
$$A=\bm{0 & -1 & 0\\ 1 & -2 & 1\\ 0 & 0 & 1},\quad B=\bm{1\\ 0\\ 0},\quad C=\bm{0 & 1 & 0},$$
<p>$x$ is the state, $y$ is the output, and $u$ is the control input.</p>
<ol class="parts">
<li>(a) Find a linear transformation that transforms the matrix $A$ into the diagonal or Jordan form and thus compute $e^{At}$. <span class="m">14 marks</span></li>
<li>(b) Assume $x(0)=0$. Find the output response $y(t)$ when the input is given by $u(t)=1$, $t\ge0$. <span class="m">6 marks</span></li>
</ol>`,
  idea: String.raw`<p><mark>看到"diagonal or Jordan form"就先求特征值，再数特征向量。</mark>本题 $-1$ 是二重根但只有一个特征向量，所以是一个 $2\times2$ Jordan 块，要补一个广义特征向量。</p>
<p>(b) 零初始状态加阶跃输入：用 $Y(s)=G(s)U(s)$ 最快，$G(s)$ 只需要 $(sI-A)^{-1}$ 的一个元素。</p>`,
  route: [
    String.raw`$\det(sI-A)$ 得特征值 $1,\,-1,\,-1$`,
    String.raw`$\rank(A+I)=2$：$-1$ 只有一个特征向量，一个 Jordan 块`,
    String.raw`Jordan 链 $v_1\to v_2$，再求 $v_3$`,
    String.raw`$Q$、$Q^{-1}$、$J$，然后 $e^{At}=Qe^{Jt}Q^{-1}$`,
    String.raw`(b) $G(s)=\frac{1}{(s+1)^2}$，部分分式，查表`
  ],
  time: String.raw`(a) 14 分，约 25 分钟；(b) 6 分，约 10 分钟。$e^{At}$ 的矩阵乘法最耗时，先算 $Qe^{Jt}$ 再乘 $Q^{-1}$。`,
  kps: ["charpoly", "geo-mult", "jordan-chain", "eJt", "eAt", "tf", "partial-fraction", "hidden-mode"],
  steps: [
    {
      id: "s1", part: "(a)", method: "m1", must: true,
      title: "Characteristic polynomial",
      short: "特征多项式",
      math: String.raw`$$\begin{aligned}\det(sI-A)&=\begin{vmatrix}s & 1 & 0\\ -1 & s+2 & -1\\ 0 & 0 & s-1\end{vmatrix}\\ &=(s-1)\big[s(s+2)+1\big]=(s-1)(s+1)^2\end{aligned}$$
$$\lambda_1=1,\qquad \lambda_2=\lambda_3=-1\ \ (\text{double})$$`,
      why: String.raw`<p>第三行只有一个非零元 $s-1$，<mark>沿最稀疏的一行展开</mark>，一步就把 $3\times3$ 行列式变成 $2\times2$。</p><p>得到二重根 $-1$：这是本题出现 Jordan 块的根源，下一步要判断它有几个特征向量。</p>`,
      deep: String.raw`<p>按第 3 行展开，只有 $(3,3)$ 元非零：</p>
$$\det(sI-A)=(s-1)\begin{vmatrix}s & 1\\ -1 & s+2\end{vmatrix}=(s-1)\big[s(s+2)-(1)(-1)\big]$$
<p>$s^2+2s+1=(s+1)^2$。写 $sI-A$ 时：对角线是 $s-a_{ii}$，非对角线是 $-a_{ij}$，所以 $a_{12}=-1$ 变成 $+1$，$a_{21}=1$ 变成 $-1$。</p>`,
      trap: String.raw`<p>$sI-A$ 的非对角元要变号；漏掉一个符号，特征值就全错，后面整题失分。</p>`,
      check: String.raw`<p>特征值之和 $=1-1-1=-1=\operatorname{tr}A=0-2+1$。✓</p>`,
      pre: ["det-expand"],
      kps: ["charpoly"]
    },
    {
      id: "s2", part: "(a)", method: "m2", must: true,
      title: String.raw`How many eigenvectors does $\lambda=-1$ have?`,
      short: "数特征向量：一个 Jordan 块",
      math: String.raw`$$A+I=\bm{1 & -1 & 0\\ 1 & -1 & 1\\ 0 & 0 & 2},\qquad \rank(A+I)=2$$
$$\dim\ker(A+I)=3-2=1<2$$
$$\Rightarrow\ \text{one } 2\times2 \text{ Jordan block for } \lambda=-1$$`,
      why: String.raw`<p>重特征值有几个线性无关的特征向量，就有几个 Jordan 块：<mark>个数 $=n-\rank(A-\lambda I)$</mark>。这里只有 1 个，少于重数 2，所以 $A$ <b>不能对角化</b>。</p>`,
      deep: String.raw`<p>求秩：第 2 行减第 1 行得 $[0\ 0\ 1]$，它与第 3 行 $[0\ 0\ 2]$ 成比例，所以只剩两行线性无关，$\rank(A+I)=2$。</p>
<p>结论的读法：$\lambda=-1$ 的代数重数是 2（二重根），几何重数是 1（一个特征向量）。缺一个向量，就用广义特征向量补上，两者组成一个 $2\times2$ 块 $\bm{-1&1\\0&-1}$。</p>`,
      trap: String.raw`<p>看到重根不要直接写成对角形 $\operatorname{diag}(-1,-1,1)$：必须先用秩判断。</p>`,
      pre: ["rank"],
      kps: ["geo-mult"]
    },
    {
      id: "s3", part: "(a)", method: "m3", must: true,
      title: String.raw`Jordan chain for $\lambda=-1$`,
      short: "Jordan 链 $v_1\\to v_2$",
      math: String.raw`$$(A+I)v_1=0:\quad v_1=\bm{1\\ 1\\ 0}$$
$$(A+I)v_2=v_1:\quad \bm{1 & -1 & 0\\ 1 & -1 & 1\\ 0 & 0 & 2}\bm{a\\ b\\ c}=\bm{1\\ 1\\ 0}$$
$$\Rightarrow\ c=0,\ \ a-b=1,\qquad v_2=\bm{1\\ 0\\ 0}$$`,
      why: String.raw`<p>广义特征向量不是"第二个特征向量"，而是满足 <mark>$(A+I)v_2=v_1$</mark> 的向量：$A+I$ 把 $v_2$ 送到 $v_1$，再把 $v_1$ 送到 $0$。这条链就是 Jordan 块里那个 1 的来源。</p>`,
      deep: String.raw`<p>为什么是这个方程：由 $(A+I)v_2=v_1$ 得 $Av_2=-v_2+v_1$，再加上 $Av_1=-v_1$，在基 $\{v_1,v_2\}$ 下 $A$ 的作用就是矩阵 $\bm{-1&1\\0&-1}$。</p>
<p>解方程：第 3 行 $2c=0$；第 1 行 $a-b=1$；第 2 行 $a-b+c=1$ 自动成立。取 $b=0$ 得 $v_2=[1\ 0\ 0]^T$。任何 $v_2+kv_1$ 都对，选最简单的一个。</p>`,
      trap: String.raw`<p>右边是 $v_1$，不是 $0$。$Q$ 的列顺序必须是 $[v_1\ v_2]$（特征向量在前），顺序反了，1 会跑到对角线下方。</p>`,
      check: String.raw`<p>$(A+I)v_2=[1\ 1\ 0]^T=v_1$，且 $(A+I)^2v_2=(A+I)v_1=0$。✓</p>`,
      pre: ["rank"],
      kps: ["jordan-chain"],
      anim: {
        type: "phase3d",
        title: String.raw`Jordan 链与不变平面`,
        params: {
          A: [[0, -1, 0], [1, -2, 1], [0, 0, 1]],
          range: 2, cam: [2.4, -2.2, 1.5],
          vecs: {
            v1: { v: [1, 1, 0], len: 1.3, tex: "v_1", color: "A", line: true },
            v2: { v: [1, 0, 0], len: 1.1, tex: "v_2", color: "B" },
            v3: { v: [-1, 1, 4], len: 1.7, tex: "v_3", color: "C", line: true }
          },
          planes: { p12: { span: ["v1", "v2"], color: "A", tex: String.raw`\lambda=-1` } },
          maps: { m21: { from: "v2", to: "v1", tex: "A+I", color: "K" } },
          trajs: {
            inplane: { x0s: [[1.6, -0.4, 0], [-1.2, 1.4, 0], [0.3, -1.6, 0]], T: 7, color: "X" },
            off: { x0s: [[0.5, 0.2, 0.06]], T: 3.2, color: "C" }
          },
          frames: [
            { show: ["v1"], note: String.raw`$v_1=[1\ 1\ 0]^T$：$\lambda=-1$ 唯一的特征向量方向（虚线是它张成的直线）。` },
            { show: ["v1", "v2", "m21"], note: String.raw`广义特征向量 $v_2$ 被 $A+I$ 送到 $v_1$：$(A+I)v_2=v_1$。这就是 Jordan 链。` },
            { show: ["v1", "v2", "p12"], note: String.raw`$v_1$、$v_2$ 张成的平面（这里正好是 $x_1x_2$ 平面）是 $\lambda=-1$ 的不变子空间：从平面内出发，永远留在平面内。` },
            { show: ["v1", "v2", "p12", "inplane"], note: String.raw`平面内的运动是 $(c_1+c_2t)e^{-t}$：$te^{-t}$ 让轨迹先"拐一下"，再衰减到原点，而不是沿直线回去。`, ms: 5200 },
            { show: ["v1", "v2", "v3", "p12", "off"], note: String.raw`$v_3$ 对应 $\lambda=1$：初值只要带一点 $v_3$ 分量，轨迹就沿 $v_3$ 方向以 $e^{t}$ 发散。`, ms: 5200 }
          ]
        }
      }
    },
    {
      id: "s4", part: "(a)", method: "m3",
      title: String.raw`Eigenvector for $\lambda=1$`,
      short: "$\\lambda=1$ 的特征向量",
      math: String.raw`$$A-I=\bm{-1 & -1 & 0\\ 1 & -3 & 1\\ 0 & 0 & 0},\qquad (A-I)v_3=0:\quad v_3=\bm{-1\\ 1\\ 4}$$`,
      why: String.raw`<p>单根直接解齐次方程 $(A-I)v=0$：两条有效方程、三个未知数，<mark>自由取一个分量</mark>。</p>`,
      deep: String.raw`<p>设 $v_3=[a\ b\ c]^T$。第 1 行：$-a-b=0$，即 $b=-a$；第 2 行：$a-3b+c=0$，即 $c=3b-a=-4a$。取 $a=-1$ 得 $v_3=[-1\ 1\ 4]^T$。</p>`,
      check: String.raw`<p>$Av_3=[-1,\ -1-2+4,\ 4]^T=[-1\ 1\ 4]^T=v_3$。✓</p>`,
      kps: ["charpoly"]
    },
    {
      id: "s5", part: "(a)", method: "m4", result: true,
      title: String.raw`$Q$, $Q^{-1}$ and $J$`,
      short: "$Q$、$Q^{-1}$、$J$",
      math: String.raw`$$Q=\big[v_1\ v_2\ v_3\big]=\bm{1 & 1 & -1\\ 1 & 0 & 1\\ 0 & 0 & 4},\qquad Q^{-1}=\bm{0 & 1 & -\tfrac14\\ 1 & -1 & \tfrac12\\ 0 & 0 & \tfrac14}$$
$$J=Q^{-1}AQ=\bm{-1 & 1 & 0\\ 0 & -1 & 0\\ 0 & 0 & 1}$$`,
      why: String.raw`<p>$J$ 不用真的去算 $Q^{-1}AQ$：按"Jordan 链在前、单根在后"的顺序直接写出。<mark>自检用 $AQ=QJ$，不需要求逆。</mark></p><p>$Q^{-1}$ 在下一步 $e^{At}$ 里要用，必须算准。</p>`,
      deep: String.raw`<p>$Q^{-1}$：第 3 行只有一个非零元，$\det Q=4\cdot\begin{vmatrix}1&1\\1&0\end{vmatrix}=-4$。也可以解 $Qx=e_i$：例如第 3 列 $x=[x_1\ x_2\ x_3]^T$ 满足 $4x_3=1$，$x_1+x_3=0$，$x_1+x_2-x_3=0$，得 $[-\frac14\ \frac12\ \frac14]^T$。</p>`,
      check: String.raw`<p>$QQ^{-1}=I$：例如 $Q$ 第 1 行乘 $Q^{-1}$ 第 3 列：$-\frac14+\frac12-\frac14=0$。✓ 再看 $AQ$ 的第 2 列 $=Av_2=[0\ 1\ 0]^T=v_1-v_2$，与 $QJ$ 第 2 列相同。✓</p>`,
      pre: ["det-expand"],
      kps: ["similarity", "jordan-chain"]
    },
    {
      id: "s6", part: "(a)", method: "m5", must: true,
      title: String.raw`$e^{Jt}$, block by block`,
      short: "$e^{Jt}$：块内 1 变 $t$",
      math: String.raw`$$e^{Jt}=\bm{e^{-t} & te^{-t} & 0\\ 0 & e^{-t} & 0\\ 0 & 0 & e^{t}}$$`,
      why: String.raw`<p>Jordan 块写成 $\lambda I+N$，$N^2=0$：<mark>$e^{(\lambda I+N)t}=e^{\lambda t}(I+Nt)$</mark>，也就是块里的 1 变成 $t$，对角线上是 $e^{\lambda t}$。</p>`,
      deep: String.raw`<p>$\lambda I$ 与 $N$ 可交换，所以 $e^{(\lambda I+N)t}=e^{\lambda t}e^{Nt}$。级数 $e^{Nt}=I+Nt+\frac{N^2t^2}{2}+\cdots$，而 $N=\bm{0&1\\0&0}$ 满足 $N^2=0$，只剩 $I+Nt=\bm{1&t\\0&1}$。$3\times3$ 块还会多一项 $\frac{t^2}{2}$。</p>`,
      kps: ["eJt"]
    },
    {
      id: "s7", part: "(a)", method: "m6", must: true, result: true,
      title: String.raw`$e^{At}=Qe^{Jt}Q^{-1}$`,
      short: "$e^{At}=Qe^{Jt}Q^{-1}$",
      math: String.raw`$$e^{At}=\bm{(1+t)e^{-t} & -te^{-t} & \tfrac14\big[(1+2t)e^{-t}-e^{t}\big]\\ te^{-t} & (1-t)e^{-t} & \tfrac14\big[e^{t}+(2t-1)e^{-t}\big]\\ 0 & 0 & e^{t}}$$`,
      why: String.raw`<p>先算 $Qe^{Jt}$：<mark>它的每一列就是"模态乘向量"</mark>（$e^{-t}v_1$、$e^{-t}(tv_1+v_2)$、$e^{t}v_3$），再右乘 $Q^{-1}$。这样比三个矩阵硬乘快得多，也不容易错。</p>`,
      deep: String.raw`<p>$Qe^{Jt}$ 的第 2 列：$Q$ 乘 $e^{Jt}$ 的第 2 列 $[te^{-t}\ e^{-t}\ 0]^T$，等于 $te^{-t}v_1+e^{-t}v_2$。</p><p>然后用 $Qe^{Jt}$ 的每一行去乘 $Q^{-1}$ 的每一列。动画逐行演示了这个过程。</p>`,
      trap: String.raw`<p>顺序是 $Qe^{Jt}Q^{-1}$（因为 $x=Q\bar x$），写成 $Q^{-1}e^{Jt}Q$ 结果完全不同，而且 $t=0$ 的自检照样得到 $I$，查不出来；要再验一下导数 $\frac{d}{dt}e^{At}\big|_{t=0}=A$。</p>`,
      check: String.raw`<p>$t=0$ 时得到 $I$。✓ 不稳定模态 $e^{t}$ 只出现在第三列，与 $v_3$ 的方向一致。再验 $\frac{d}{dt}(1,3)\text{ 元}\big|_{t=0}=\frac{2-1-1}{4}=0=a_{13}$。✓</p>`,
      kps: ["eAt"],
      anim: {
        type: "derive",
        title: String.raw`矩阵乘法的计算流程`,
        params: {
          frames: [
            { tex: String.raw`$$Qe^{Jt}=\Big[\ \cA{e^{-t}v_1}\ \Big|\ \cB{e^{-t}(tv_1+v_2)}\ \Big|\ \cC{e^{t}v_3}\ \Big]$$`, note: String.raw`第一步：$Qe^{Jt}$ 的三列分别是"模态 × 向量"，直接写出，不用逐元相乘。` },
            { tex: String.raw`$$Qe^{Jt}=\bm{\cA{e^{-t}} & \cB{(1+t)e^{-t}} & \cC{-e^{t}}\\ \cA{e^{-t}} & \cB{te^{-t}} & \cC{e^{t}}\\ 0 & 0 & \cC{4e^{t}}}$$`, note: String.raw`代入 $v_1=[1\ 1\ 0]^T$、$v_2=[1\ 0\ 0]^T$、$v_3=[-1\ 1\ 4]^T$。` },
            { tex: String.raw`$$\text{row 1}\times Q^{-1}:\ \Big[\ (1+t)e^{-t},\ \ e^{-t}-(1+t)e^{-t},\ \ -\tfrac14e^{-t}+\tfrac12(1+t)e^{-t}-\tfrac14e^{t}\ \Big]$$`, note: String.raw`第一行乘 $Q^{-1}=\bm{0&1&-\frac14\\1&-1&\frac12\\0&0&\frac14}$ 的三列。` },
            { tex: String.raw`$$\text{row 2}\times Q^{-1}:\ \Big[\ te^{-t},\ \ e^{-t}-te^{-t},\ \ -\tfrac14e^{-t}+\tfrac12te^{-t}+\tfrac14e^{t}\ \Big]$$`, note: String.raw`第二行同理；第三行 $[0\ 0\ 4e^{t}]$ 乘出来只剩 $[0\ 0\ e^{t}]$。` },
            { tex: String.raw`$$e^{At}=\bm{(1+t)e^{-t} & -te^{-t} & \tfrac14\big[(1+2t)e^{-t}-e^{t}\big]\\ te^{-t} & (1-t)e^{-t} & \tfrac14\big[e^{t}+(2t-1)e^{-t}\big]\\ 0 & 0 & e^{t}}$$`, note: String.raw`整理合并同类项。最后自检：令 $t=0$，得到单位阵 $I$。` }
          ]
        }
      }
    },
    {
      id: "s8", part: "(b)", method: "m7", must: true,
      title: String.raw`Transfer function (zero state)`,
      short: "$G(s)$：只要一个元素",
      math: String.raw`$$x(0)=0:\quad Y(s)=G(s)U(s)$$
$$G(s)=C(sI-A)^{-1}B=\big[(sI-A)^{-1}\big]_{21}=\frac{C_{12}(sI-A)}{\det(sI-A)}$$
$$G(s)=\frac{s-1}{(s-1)(s+1)^2}=\frac{1}{(s+1)^2}$$`,
      why: String.raw`<p>$B=e_1$、$C=e_2^T$，所以 $G(s)$ 就是 $(sI-A)^{-1}$ 的 $(2,1)$ 元，<mark>只需一个代数余子式</mark>，不必求整个逆矩阵。</p><p>$(s-1)$ 被约掉了：不稳定模态 $e^{t}$ 不会出现在输出里。</p>`,
      deep: String.raw`<p>$\big[(sI-A)^{-1}\big]_{21}=\frac{\operatorname{adj}(sI-A)_{21}}{\det(sI-A)}$，而伴随矩阵要转置：$\operatorname{adj}_{21}=C_{12}$，即 $(1,2)$ 位置的代数余子式。</p>
$$C_{12}=(-1)^{1+2}\begin{vmatrix}-1 & -1\\ 0 & s-1\end{vmatrix}=-\big[-(s-1)\big]=s-1$$
<p>另一条路：用 (a) 的结果，$Ce^{At}B=[e^{At}]_{21}=te^{-t}$，而 $\mathcal L\{te^{-t}\}=\frac{1}{(s+1)^2}$。两条路结果一致。</p>`,
      trap: String.raw`<p>$(2,1)$ 元对应的是 $(1,2)$ 位置的代数余子式（伴随矩阵要转置）。</p>`,
      pre: ["det-expand"],
      kps: ["tf", "response"]
    },
    {
      id: "s9", part: "(b)", method: "m8",
      title: "Partial fractions",
      short: "部分分式",
      math: String.raw`$$U(s)=\frac1s:\qquad Y(s)=\frac{1}{s(s+1)^2}=\frac{1}{s}-\frac{1}{s+1}-\frac{1}{(s+1)^2}$$`,
      why: String.raw`<p>重极点 $(s+1)^2$ 要同时放 $\frac{1}{s+1}$ 和 $\frac{1}{(s+1)^2}$ 两项。<mark>覆盖法</mark>求出 $s=0$ 和最高次项的系数，剩下一个用比较系数。</p>`,
      deep: String.raw`$$\frac{1}{s(s+1)^2}=\frac{k_1}{s}+\frac{k_2}{s+1}+\frac{k_3}{(s+1)^2}$$
<p>$k_1=\frac{1}{(s+1)^2}\big|_{s=0}=1$；$k_3=\frac1s\big|_{s=-1}=-1$；两边乘分母得 $1=k_1(s+1)^2+k_2s(s+1)+k_3s$，比较 $s^2$ 系数：$0=k_1+k_2$，所以 $k_2=-1$。</p>`,
      kps: ["partial-fraction"]
    },
    {
      id: "s10", part: "(b)", method: "m8", result: true,
      title: "Output response",
      short: "$y(t)$",
      math: String.raw`$$y(t)=1-e^{-t}-te^{-t}=1-(1+t)e^{-t},\qquad t\ge0$$`,
      why: String.raw`<p>查拉氏表：$\frac1s\to1$，$\frac{1}{s+1}\to e^{-t}$，<mark>$\frac{1}{(s+1)^2}\to te^{-t}$</mark>（二重极点给出 $t$ 乘指数）。</p>`,
      deep: String.raw`<p>逐项反变换：$Y(s)=\frac1s-\frac{1}{s+1}-\frac{1}{(s+1)^2}$，所以 $y(t)=1-e^{-t}-te^{-t}$，后两项合并成 $-(1+t)e^{-t}$。</p>
<p>时域核对：$Ce^{A\sigma}B=[e^{A\sigma}]_{21}=\sigma e^{-\sigma}$，</p>
$$y(t)=\int_0^t\sigma e^{-\sigma}d\sigma=\Big[-(1+\sigma)e^{-\sigma}\Big]_0^t=1-(1+t)e^{-t}$$`,
      check: String.raw`<p>$y(0)=0$（零初始状态）✓；$y(\infty)=G(0)\cdot1=1$ ✓；$\dot y(0)=0$（相对阶为 2）✓。</p>`,
      kps: ["partial-fraction"],
      anim: {
        type: "plot",
        title: String.raw`输出与被约掉的模态`,
        params: {
          t: [0, 8], y: [-1.1, 1.6], yticks: [-1, 0, 1],
          curves: [
            { f: function (t) { return 1 - (1 + t) * Math.exp(-t); }, tex: String.raw`$y(t)$`, color: "X" },
            { f: function () { return 1; }, tex: String.raw`$1$`, color: "M", dash: true },
            { f: function (t) { return -(1 + t) * Math.exp(-t); }, tex: String.raw`$-(1+t)e^{-t}$`, color: "B" },
            { f: function (t) { return 0.01 * Math.exp(t); }, tex: String.raw`$0.01e^{t}$`, color: "A", dash: true }
          ],
          frames: [
            { show: [0], marker: 0, note: String.raw`$y(t)=1-(1+t)e^{-t}$：从 0 出发，平滑地升到稳态值 1。` },
            { show: [0, 1, 2], note: String.raw`拆成稳态 $1$（来自 $\frac1s$）和暂态 $-(1+t)e^{-t}$（来自二重极点 $-1$）。` },
            { show: [0, 3], note: String.raw`红色虚线是被约掉的模态 $e^{t}$（缩小 100 倍）：如果 $x_3$ 被激发，它会发散；但输入永远激发不到 $x_3$，所以输出有界。` }
          ]
        }
      }
    },
    {
      id: "s11", part: "(b)", method: "m7",
      title: String.raw`Why is $y$ bounded although $A$ is unstable?`,
      short: "为什么输出有界",
      math: String.raw`$$\dot x_3=x_3,\ \ x_3(0)=0\ \Rightarrow\ x_3(t)\equiv0$$
<p>$B=e_1$ never drives $x_3$, so the mode $e^{t}$ ($\lambda=1$) is uncontrollable and cancels in $G(s)$.</p>`,
      why: String.raw`<p>卷面上写一句原因能拿分：$A$ 的第三行是 $[0\ 0\ 1]$，$\dot x_3=x_3$ 不含 $u$，零初始状态下 $x_3$ 永远是 0，所以 <mark>$e^{t}$ 不出现在零状态响应里</mark>。</p><p>这也是 Q2"能控性"的伏笔：$\lambda=1$ 是不能控的模态。</p>`,
      deep: String.raw`<p>$x_3$ 不受 $u$ 影响，$x_3\equiv0$；于是前两个状态满足</p>
$$\dot x_1=-x_2+u,\qquad \dot x_2=x_1-2x_2+x_3=x_1-2x_2$$
<p>这个 $2\times2$ 子系统的矩阵 $\bm{0&-1\\1&-2}$ 只有特征值 $-1,-1$，所以 $y=x_2$ 只含 $e^{-t}$、$te^{-t}$ 和常数。注意：$A$ 本身仍不稳定，只要 $x_3(0)\ne0$，$x_3=x_3(0)e^{t}$ 就会发散（内部不稳定，输出看不出来）。</p>`,
      kps: ["hidden-mode"]
    }
  ]
});
