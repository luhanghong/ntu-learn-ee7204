/* EE7204 Exam Trainer problem: Final 2024-2025 Q1 (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../05-past-exam-papers/ay2024-2025-sem1/exam-ay2024-2025-sem1.md (question text);
   solution as on past-exam-ay2024-2025-sem1.html#q1, re-verified with exact arithmetic. */
TRAINER.add({
  id: "ay2425-q1",
  slot: "q1",
  order: 20,
  part: "I",
  level: "core",
  levelWhy: String.raw`三份期末的 Q1 都考 Jordan 形与 $e^{At}$；本卷 (a) 是带初值的响应，(b)(ii) 问 Lyapunov 稳定与渐近稳定，正是 exam-focus 预测里"响应或稳定性结论"的两种出法；Prof. Xie（Week 7）把 $e^{At}$ 和 Lyapunov 稳定性都列入第一部分考试范围。`,
  levelRef: "exam-focus.html#s-q1",
  title: String.raw`Response to $e^{-t}$; Jordan form, $e^{At}$ and Lyapunov versus asymptotic stability`,
  titleZh: String.raw`$e^{-t}$ 输入的响应；Jordan 形、$e^{At}$、Lyapunov 稳定与渐近稳定`,
  source: {
    kind: "final", label: "Final 2024-2025 Q1", short: "24/25 Q1", marks: "8 + 12",
    ref: "../../05-past-exam-papers/ay2024-2025-sem1/exam-ay2024-2025-sem1.md"
  },
  statement: String.raw`<ol class="parts">
<li>(a) Consider the linear time-invariant system
$$\begin{aligned}\dot x(t)&=\bm{-1 & 1\\ 0 & -2}x(t)+\bm{0\\ 1}u(t),\quad x(0)=\bm{1\\ 0},\\ y(t)&=\bm{1 & 1}x(t),\end{aligned}$$
where $x$ is the state, $y$ is the output and $u$ is the control input. Find the output response $y(t)$ when the input is given by $u(t)=e^{-t}$, $t\ge0$. <span class="m">8 marks</span></li>
<li>(b) Consider the linear time-invariant system
$$\dot x(t)=Ax(t),\quad x(0)=x_0$$
where $x$ is the state and
$$A=\bm{-1 & 0 & 1\\ 1 & 0 & -1\\ 1 & 1 & -1}.$$
(i) Find a linear transformation that transforms the matrix into the diagonal or Jordan form and thus compute $e^{At}$.<br>
(ii) Is the system stable in the sense of Lyapunov? Furthermore, is the system asymptotically stable? <span class="m">12 marks</span></li>
</ol>`,
  idea: String.raw`<p>(a) <mark>有初值的响应，用 $s$ 域一次算完</mark>：$Y(s)=C(sI-A)^{-1}\big[x(0)+BU(s)\big]$。$2\times2$ 的逆一眼写出，输入 $e^{-t}$ 正好落在系统极点 $-1$ 上，会出现 $te^{-t}$。</p>
<p>(b) 又是"diagonal or Jordan form"：特征多项式 $s(s+1)^2$，$-1$ 只有一个特征向量。(ii) 看模态：特征值 0 只有 $1\times1$ 块，$e^{At}$ 有界但不趋于 0。</p>`,
  route: [
    String.raw`(a) $(sI-A)^{-1}$，左乘 $C$ 得 $\big[\frac{1}{s+1}\ \ \frac{1}{s+1}\big]$`,
    String.raw`(a) $Y(s)=\frac{1}{s+1}+\frac{1}{(s+1)^2}$，查表得 $y=(1+t)e^{-t}$`,
    String.raw`(b) $\det(sI-A)=s(s+1)^2$；$Av_3=0$；$\rank(A+I)=2$`,
    String.raw`(b) Jordan 链 $(A+I)v_2=v_1$，$Q$、$Q^{-1}$、$J$，$e^{At}=Qe^{Jt}Q^{-1}$`,
    String.raw`(ii) $0$ 是 $1\times1$ 块，其余为 $-1$：有界，Lyapunov 稳定；$e^{At}\not\to0$，不渐近稳定`
  ],
  time: String.raw`(a) 8 分，约 14 分钟；(b) 12 分，约 22 分钟，其中 (ii) 只需两三行。$e^{At}$ 的矩阵乘法最耗时，先算 $Qe^{Jt}$。`,
  notes: [
    String.raw`(b)(i) 原卷印作"transforms the matrix into"，少了 $A$，照原样保留。`,
    String.raw`$Q$ 的列顺序按往年卷页面：$-1$ 的 Jordan 链在前，特征值 0 的特征向量放最后，所以 $J=\diag\big(\bm{-1&1\\0&-1},\ 0\big)$。`,
    String.raw`(ii) 不用 Lyapunov 方程：$A$ 有特征值 0，$A^TP+PA=-M$（$M>0$）无解（见第 13 步）。所以这里也不画 $V=x^TPx$ 的碗形曲面，改用三维相图看轨迹落到平衡点直线上。`
  ],
  kps: ["tf", "response", "q1-resonance", "hidden-mode", "charpoly", "geo-mult", "jordan-chain", "similarity", "q1-inv3", "eJt", "eAt", "q1-modes-stab", "q1-lyap-eq"],
  steps: [
    {
      id: "s1", part: "(a)", method: "m7", must: true,
      title: String.raw`Resolvent $(sI-A)^{-1}$`,
      short: "$(sI-A)^{-1}$",
      math: String.raw`$$sI-A=\bm{s+1 & -1\\ 0 & s+2},\qquad \det(sI-A)=(s+1)(s+2)$$
$$(sI-A)^{-1}=\frac{1}{(s+1)(s+2)}\bm{s+2 & 1\\ 0 & s+1}=\bm{\frac{1}{s+1} & \frac{1}{(s+1)(s+2)}\\ 0 & \frac{1}{s+2}}$$`,
      why: String.raw`<p>$2\times2$ 逆矩阵：<mark>主对角线互换、副对角线变号、除以行列式</mark>。三角矩阵的行列式就是对角元之积，特征值 $-1$、$-2$ 直接读出。</p>`,
      deep: String.raw`<p>$\bm{a&b\\c&d}^{-1}=\frac{1}{ad-bc}\bm{d&-b\\-c&a}$。这里 $a=s+1$，$b=-1$，$c=0$，$d=s+2$，所以副对角的 $-b=1$，$-c=0$。</p>
<p>约分后 $(1,1)$ 元是 $\frac{s+2}{(s+1)(s+2)}=\frac{1}{s+1}$，$(2,2)$ 元是 $\frac{1}{s+2}$。</p>`,
      trap: String.raw`<p>$sI-A$ 的 $(1,2)$ 元是 $-a_{12}=-1$；求逆时副对角再变一次号，变回 $+1$。两次变号漏掉一次，整题的符号都会错。</p>`,
      pre: ["det-expand"],
      kps: ["tf"]
    },
    {
      id: "s2", part: "(a)", method: "m7",
      title: String.raw`Left-multiply by $C$`,
      short: "$C(sI-A)^{-1}$：$-2$ 消失",
      math: String.raw`$$C(sI-A)^{-1}=\bm{1 & 1}\bm{\frac{1}{s+1} & \frac{1}{(s+1)(s+2)}\\ 0 & \frac{1}{s+2}}=\bm{\frac{1}{s+1} & \frac{1}{s+1}}$$
$$\frac{1}{(s+1)(s+2)}+\frac{1}{s+2}=\frac{1+(s+1)}{(s+1)(s+2)}=\frac{1}{s+1}$$`,
      why: String.raw`<p>先算行向量 $C(sI-A)^{-1}$，<mark>它同时服务于零输入项（乘 $x(0)$）和零状态项（乘 $B$）</mark>，只算一次。</p><p>极点 $-2$ 在输出里被约掉了：$C=[1\ 1]$ 看不到 $-2$ 的模态。</p>`,
      deep: String.raw`<p>第二个元素通分：$\frac{1}{(s+1)(s+2)}+\frac{s+1}{(s+1)(s+2)}=\frac{s+2}{(s+1)(s+2)}=\frac{1}{s+1}$。</p>
<p>原因：$-2$ 的特征向量 $v=[1\ -1]^T$（$(A+2I)v=0$）满足 $Cv=1-1=0$，所以这个模态不可观，$e^{-2t}$ 不会出现在 $y$ 中。</p>`,
      check: String.raw`<p>能观性矩阵 $\bm{C\\CA}=\bm{1&1\\-1&-1}$，秩 1：确实不完全能观。✓</p>`,
      kps: ["hidden-mode"]
    },
    {
      id: "s3", part: "(a)", method: "m7", must: true,
      title: "Zero-input plus zero-state in the s-domain",
      short: "$Y(s)$：两项相加",
      math: String.raw`$$Y(s)=C(sI-A)^{-1}x(0)+C(sI-A)^{-1}B\,U(s),\qquad U(s)=\frac{1}{s+1}$$
$$C(sI-A)^{-1}x(0)=\frac{1}{s+1},\qquad G(s)=C(sI-A)^{-1}B=\frac{1}{s+1}$$
$$Y(s)=\frac{1}{s+1}+\frac{1}{(s+1)^2}=\frac{s+2}{(s+1)^2}$$`,
      why: String.raw`<p>对 $\dot x=Ax+Bu$ 取拉氏变换：$sX-x(0)=AX+BU$，所以 <mark>$Y=C(sI-A)^{-1}x(0)+G(s)U(s)$</mark>。$x(0)=e_1$ 取第 1 个元素，$B=e_2$ 取第 2 个元素。</p>`,
      deep: String.raw`<p>$\big[\frac{1}{s+1}\ \ \frac{1}{s+1}\big]\bm{1\\0}=\frac{1}{s+1}$，$\big[\frac{1}{s+1}\ \ \frac{1}{s+1}\big]\bm{0\\1}=\frac{1}{s+1}$。</p>
<p>$\mathcal L\{e^{-t}\}=\frac{1}{s+1}$，乘上 $G(s)$ 得 $\frac{1}{(s+1)^2}$：输入的模态与系统极点重合，形成二重极点。</p>`,
      trap: String.raw`<p>只算 $G(s)U(s)$ 会丢掉零输入项 $\frac{1}{s+1}$。题目给了 $x(0)\ne0$，就一定有这一项。</p>`,
      kps: ["response", "tf", "q1-resonance"]
    },
    {
      id: "s4", part: "(a)", method: "m8", result: true,
      title: "Output response",
      short: "$y(t)=(1+t)e^{-t}$",
      math: String.raw`$$y(t)=e^{-t}+te^{-t}=(1+t)e^{-t},\qquad t\ge0$$`,
      why: String.raw`<p>查表：$\frac{1}{s+1}\to e^{-t}$，<mark>$\frac{1}{(s+1)^2}\to te^{-t}$</mark>。$Y(s)$ 已经是部分分式形式，不用再拆。</p>`,
      deep: String.raw`<p>时域核对：$e^{At}=\bm{e^{-t}&e^{-t}-e^{-2t}\\0&e^{-2t}}$，$Ce^{At}=\big[e^{-t}\ \ e^{-t}\big]$。</p>
$$Ce^{At}x(0)=e^{-t},\qquad \int_0^t Ce^{A(t-\tau)}B\,e^{-\tau}d\tau=\int_0^t e^{-(t-\tau)}e^{-\tau}d\tau=e^{-t}\int_0^t d\tau=te^{-t}$$
<p>被积函数里 $e^{\tau}$ 与 $e^{-\tau}$ 抵消，积分出一个 $t$：这就是"共振"项的来源。</p>`,
      check: String.raw`<p>$y(0)=1=Cx(0)=1+0$ ✓；$\dot y(0)=\big[(1+t)(-e^{-t})+e^{-t}\big]_{t=0}=0$，而 $\dot y(0)=C\dot x(0)=C\big(Ax(0)+Bu(0)\big)=[1\ 1]\big([-1\ 0]^T+[0\ 1]^T\big)=0$ ✓。</p>`,
      kps: ["partial-fraction", "q1-resonance"],
      anim: {
        type: "plot",
        title: String.raw`零输入、零状态与共振项`,
        params: {
          t: [0, 7], y: [-0.05, 1.15], yticks: [0, 0.5, 1],
          curves: [
            { f: function (t) { return (1 + t) * Math.exp(-t); }, tex: String.raw`$y(t)$`, color: "X" },
            { f: function (t) { return Math.exp(-t); }, tex: String.raw`$e^{-t}$`, color: "A", dash: true },
            { f: function (t) { return t * Math.exp(-t); }, tex: String.raw`$te^{-t}$`, color: "C", dash: true }
          ],
          frames: [
            { show: [1], note: String.raw`零输入响应 $Ce^{At}x(0)=e^{-t}$：从 $y(0)=1$ 开始衰减。` },
            { show: [1, 2], note: String.raw`零状态响应 $te^{-t}$：输入 $e^{-t}$ 正好落在极点 $-1$ 上，先升后降，在 $t=1$ 达到峰值 $e^{-1}$。` },
            { show: [0, 1, 2], marker: 0, note: String.raw`相加得 $y(t)=(1+t)e^{-t}$。$e^{-2t}$ 完全不出现：$-2$ 的模态对 $C=[1\ 1]$ 不可观。` }
          ]
        }
      }
    },
    {
      id: "s5", part: "(b)(i)", method: "m1", must: true,
      title: "Characteristic polynomial",
      short: "特征多项式 $s(s+1)^2$",
      math: String.raw`$$\begin{aligned}\det(sI-A)&=\begin{vmatrix}s+1 & 0 & -1\\ -1 & s & 1\\ -1 & -1 & s+1\end{vmatrix}\\ &=(s+1)\big[s(s+1)+1\big]-1\cdot\big[1+s\big]\\ &=(s+1)(s^2+s)=s(s+1)^2\end{aligned}$$
$$\lambda_1=\lambda_2=-1\ \ (\text{double}),\qquad \lambda_3=0$$`,
      why: String.raw`<p>第一行有一个 0，<mark>沿第一行展开</mark>只剩两个 $2\times2$ 子式；两项都含 $(s+1)$，提出来就分解好了。</p><p>特征值 0 预示着 (ii) 的答案：不可能渐近稳定。</p>`,
      deep: String.raw`<p>$(1,1)$ 子式：$\begin{vmatrix}s&1\\-1&s+1\end{vmatrix}=s(s+1)+1$。</p>
<p>$(1,3)$ 元是 $-1$，符号 $(-1)^{1+3}=+$：$(-1)\cdot\begin{vmatrix}-1&s\\-1&-1\end{vmatrix}=(-1)\big[(-1)(-1)-s(-1)\big]=-(1+s)$。</p>
<p>合并：$(s+1)(s^2+s+1)-(s+1)=(s+1)(s^2+s)=s(s+1)^2$。</p>`,
      trap: String.raw`<p>不要急着展开成 $s^3+2s^2+s$ 再去猜根：先提公因子 $(s+1)$，因式分解一步到位。</p>`,
      check: String.raw`<p>$\operatorname{tr}A=-1+0-1=-2=(-1)+(-1)+0$ ✓；$\det A=0$（第 1 行加第 2 行得零向量）✓。</p>`,
      pre: ["det-expand"],
      kps: ["charpoly"]
    },
    {
      id: "s6", part: "(b)(i)", method: "m3",
      title: String.raw`Eigenvector for $\lambda=0$`,
      short: "$Av_3=0$",
      math: String.raw`$$Av_3=0:\quad \bm{-1 & 0 & 1\\ 1 & 0 & -1\\ 1 & 1 & -1}\bm{a\\ b\\ c}=0\ \Rightarrow\ c=a,\ b=0,\qquad v_3=\bm{1\\ 0\\ 1}$$`,
      why: String.raw`<p>特征值 0 的特征向量就是 <mark>$A$ 的零空间</mark>：$Av_3=0$，它方向上的每个点都是平衡点。</p>`,
      deep: String.raw`<p>第 1 行 $-a+c=0$，所以 $c=a$；第 3 行 $a+b-c=0$，代入得 $b=0$；第 2 行是第 1 行的相反数。取 $a=1$。</p>`,
      check: String.raw`<p>$Av_3$：$-1+1=0$，$1-1=0$，$1+0-1=0$。✓</p>`,
      kps: ["charpoly"]
    },
    {
      id: "s7", part: "(b)(i)", method: "m2", must: true,
      title: String.raw`How many eigenvectors does $\lambda=-1$ have?`,
      short: "数特征向量：一个 Jordan 块",
      math: String.raw`$$A+I=\bm{0 & 0 & 1\\ 1 & 1 & -1\\ 1 & 1 & 0},\qquad \rank(A+I)=2$$
$$\dim\ker(A+I)=3-2=1<2\ \Rightarrow\ \text{one } 2\times2 \text{ Jordan block for } \lambda=-1$$`,
      why: String.raw`<p>第 3 行减第 2 行得 $[0\ 0\ 1]$，就是第 1 行，所以秩为 2：<mark>$-1$ 只有 $3-2=1$ 个特征向量</mark>，要补一个广义特征向量。</p>`,
      deep: String.raw`<p>第 1、2 行显然不成比例（第 1 行前两个元素是 0），秩至少 2；第 3 行 $=$ 第 1 行 $+$ 第 2 行，秩不是 3。</p>`,
      pre: ["rank"],
      kps: ["geo-mult"]
    },
    {
      id: "s8", part: "(b)(i)", method: "m3", must: true,
      title: String.raw`Jordan chain for $\lambda=-1$`,
      short: "Jordan 链 $v_1\\to v_2$",
      math: String.raw`$$(A+I)v_1=0:\quad v_1=\bm{1\\ -1\\ 0}$$
$$(A+I)v_2=v_1:\quad c=1,\ \ a+b-c=-1,\ \ a+b=0,\qquad v_2=\bm{0\\ 0\\ 1}$$`,
      why: String.raw`<p>特征向量 $v_1$ 来自 $\ker(A+I)$；广义特征向量满足 <mark>$(A+I)v_2=v_1$</mark>，右边是 $v_1$ 不是 0。</p>`,
      deep: String.raw`<p>$v_1$：第 1 行 $c=0$，第 3 行 $a+b=0$。取 $a=1$，$b=-1$。</p>
<p>$v_2=[a\ b\ c]^T$：三行分别给 $c=1$、$a+b-c=-1$、$a+b=0$。第 2 式代入 $c=1$ 也得 $a+b=0$，相容。取 $a=b=0$。</p>`,
      trap: String.raw`<p>若把 $v_2$ 取成 $[1\ -1\ 1]^T$（即 $v_2+v_1$）也对，但 $Q^{-1}$ 会变，后面的数字跟着变；选最简单的，减少计算量。</p>`,
      check: String.raw`<p>$(A+I)v_2$ 就是 $A+I$ 的第 3 列 $[1\ -1\ 0]^T=v_1$。✓</p>`,
      pre: ["rank"],
      kps: ["jordan-chain"]
    },
    {
      id: "s9", part: "(b)(i)", method: "m4", result: true,
      title: String.raw`The transformation: $Q$, $Q^{-1}$ and $J$`,
      short: "$Q$、$Q^{-1}$、$J$",
      math: String.raw`$$x=Q\bar x,\qquad Q=\big[v_1\ v_2\ v_3\big]=\bm{1 & 0 & 1\\ -1 & 0 & 0\\ 0 & 1 & 1},\qquad Q^{-1}=\bm{0 & -1 & 0\\ -1 & -1 & 1\\ 1 & 1 & 0}$$
$$J=Q^{-1}AQ=\bm{-1 & 1 & 0\\ 0 & -1 & 0\\ 0 & 0 & 0}$$`,
      why: String.raw`<p>按列顺序直接写 $J$：前两列是 $-1$ 的 Jordan 链，第 3 列是特征值 0。<mark>$Q^{-1}$ 的第 3 行 $w_3^T=[1\ 1\ 0]$</mark> 在 (ii) 里还会用到。</p>`,
      deep: String.raw`<p>$Q$ 第 2 行只有一个非零元：$\det Q$ 按第 2 行展开 $=-(-1)\begin{vmatrix}0&1\\1&1\end{vmatrix}=-1$。</p>
<p>也可以解 $Q\bar x=x$：第 2 行 $-\bar x_1=x_2$，所以 $\bar x_1=-x_2$；第 1 行 $\bar x_1+\bar x_3=x_1$，得 $\bar x_3=x_1+x_2$；第 3 行 $\bar x_2+\bar x_3=x_3$，得 $\bar x_2=-x_1-x_2+x_3$。这三行系数就是 $Q^{-1}$。</p>`,
      check: String.raw`<p>$AQ$ 第 2 列 $=Av_2=[1\ -1\ -1]^T=v_1-v_2$，与 $QJ$ 第 2 列相同。✓ $Q^{-1}Q$ 第 3 行乘第 1 列：$1-1+0=0$。✓</p>`,
      pre: ["det-expand"],
      kps: ["similarity", "q1-inv3"]
    },
    {
      id: "s10", part: "(b)(i)", method: "m5", must: true,
      title: String.raw`$e^{Jt}$, block by block`,
      short: "$e^{Jt}$：$e^{0t}=1$",
      math: String.raw`$$e^{Jt}=\bm{e^{-t} & te^{-t} & 0\\ 0 & e^{-t} & 0\\ 0 & 0 & 1}$$`,
      why: String.raw`<p>$2\times2$ 块：<mark>块里的 1 变成 $t$</mark>，乘 $e^{-t}$。特征值 0 的 $1\times1$ 块给 $e^{0\cdot t}=1$：一个不衰减、也不增长的常数模态。</p>`,
      deep: String.raw`<p>$\bm{-1&1\\0&-1}=-I+N$，$N^2=0$，所以 $e^{(-I+N)t}=e^{-t}(I+Nt)$。</p>`,
      kps: ["eJt"]
    },
    {
      id: "s11", part: "(b)(i)", method: "m6", must: true, result: true,
      title: String.raw`$e^{At}=Qe^{Jt}Q^{-1}$`,
      short: "$e^{At}=Qe^{Jt}Q^{-1}$",
      math: String.raw`$$e^{At}=\bm{1-te^{-t} & 1-(1+t)e^{-t} & te^{-t}\\ te^{-t} & (1+t)e^{-t} & -te^{-t}\\ 1-e^{-t} & 1-e^{-t} & e^{-t}}$$`,
      why: String.raw`<p><mark>先写 $Qe^{Jt}$，它的列是"模态乘向量"</mark>：$e^{-t}v_1$、$e^{-t}(tv_1+v_2)$、$1\cdot v_3$，再右乘 $Q^{-1}$。</p>`,
      deep: String.raw`$$Qe^{Jt}=\bm{e^{-t} & te^{-t} & 1\\ -e^{-t} & -te^{-t} & 0\\ 0 & e^{-t} & 1}$$
<p>例如 $(1,1)$ 元：第 1 行 $[e^{-t}\ te^{-t}\ 1]$ 乘 $Q^{-1}$ 第 1 列 $[0\ -1\ 1]^T$，得 $-te^{-t}+1$。动画逐行演示全部乘法。</p>`,
      trap: String.raw`<p>顺序是 $Qe^{Jt}Q^{-1}$（因为 $x=Q\bar x$）；写反成 $Q^{-1}e^{Jt}Q$，$t=0$ 时照样是 $I$，只有导数自检能发现。</p>`,
      check: String.raw`<p>$t=0$ 得 $I$ ✓。再验 $\frac{d}{dt}e^{At}\big|_{t=0}=A$：$(1,3)$ 元 $\frac{d}{dt}te^{-t}\big|_0=1=a_{13}$ ✓，$(3,2)$ 元 $\frac{d}{dt}(1-e^{-t})\big|_0=1=a_{32}$ ✓。</p>`,
      kps: ["eAt"],
      anim: {
        type: "derive",
        title: String.raw`$Qe^{Jt}Q^{-1}$ 的计算流程`,
        params: {
          frames: [
            { tex: String.raw`$$Qe^{Jt}=\Big[\ \cA{e^{-t}v_1}\ \Big|\ \cB{e^{-t}(tv_1+v_2)}\ \Big|\ \cC{1\cdot v_3}\ \Big]$$`, note: String.raw`$Qe^{Jt}$ 的三列是"模态乘向量"；特征值 0 的模态是常数 1。` },
            { tex: String.raw`$$Qe^{Jt}=\bm{\cA{e^{-t}} & \cB{te^{-t}} & \cC{1}\\ \cA{-e^{-t}} & \cB{-te^{-t}} & \cC{0}\\ 0 & \cB{e^{-t}} & \cC{1}}$$`, note: String.raw`代入 $v_1=[1\ -1\ 0]^T$、$v_2=[0\ 0\ 1]^T$、$v_3=[1\ 0\ 1]^T$。` },
            { tex: String.raw`$$\text{row 1}\times Q^{-1}:\ \Big[\ 1-te^{-t},\ \ 1-e^{-t}-te^{-t},\ \ te^{-t}\ \Big]$$`, note: String.raw`第一行乘 $Q^{-1}=\bm{0&-1&0\\-1&-1&1\\1&1&0}$ 的三列。` },
            { tex: String.raw`$$\text{row 2}:\ \Big[\ te^{-t},\ (1+t)e^{-t},\ -te^{-t}\ \Big],\qquad \text{row 3}:\ \Big[\ 1-e^{-t},\ 1-e^{-t},\ e^{-t}\ \Big]$$`, note: String.raw`第二、三行同理。常数 1 只出现在第 1、3 行：它们正是 $v_3=[1\ 0\ 1]^T$ 的非零分量。` },
            { tex: String.raw`$$e^{At}=\bm{1-te^{-t} & 1-(1+t)e^{-t} & te^{-t}\\ te^{-t} & (1+t)e^{-t} & -te^{-t}\\ 1-e^{-t} & 1-e^{-t} & e^{-t}}$$`, note: String.raw`整理完毕；令 $t=0$ 得到 $I$。` }
          ]
        }
      }
    },
    {
      id: "s12", part: "(b)(ii)", method: "m9", must: true, result: true,
      title: "Lyapunov stable, not asymptotically stable",
      short: "稳定但不渐近稳定",
      math: String.raw`$$\lambda=-1\ (2\times2\ \text{block}),\qquad \lambda=0\ (1\times1\ \text{block})$$
$$\|e^{At}\|\ \text{bounded on } t\ge0\ \ (te^{-t}\le e^{-1})\ \Rightarrow\ \text{stable in the sense of Lyapunov}$$
$$e^{At}\to v_3w_3^T=\bm{1 & 1 & 0\\ 0 & 0 & 0\\ 1 & 1 & 0}\ne0\ \Rightarrow\ \text{not asymptotically stable}$$`,
      why: String.raw`<p>模态只有 $e^{-t}$、$te^{-t}$ 和常数 $1$，都有界，所以 Lyapunov 稳定。<mark>特征值 0 不在左半开平面</mark>，常数模态不衰减，$x(t)\to(x_1(0)+x_2(0))\,v_3$，一般不是 0，所以不渐近稳定。</p>`,
      deep: String.raw`<p>判据：渐近稳定 $\iff$ 所有特征值实部 $<0$。Lyapunov 稳定 $\iff$ 实部都 $\le0$，且实部为 0 的特征值只有 $1\times1$ 块。这里 0 是单根，块的大小必然是 1。</p>
<p>极限：$e^{Jt}\to\diag(0,0,1)$，所以 $e^{At}=Qe^{Jt}Q^{-1}\to v_3w_3^T$，$w_3^T=[1\ 1\ 0]$ 是 $Q^{-1}$ 的第 3 行。于是 $x(t)\to v_3\,(w_3^Tx_0)=(x_{01}+x_{02})\,[1\ 0\ 1]^T$。</p>
<p>例如 $x_0=[1\ 0\ 0]^T$：$x(t)$ 是 $e^{At}$ 的第 1 列，趋于 $[1\ 0\ 1]^T$，不是 0。</p>`,
      trap: String.raw`<p>有零特征值不等于不稳定。若 0 有 $2\times2$ 块，$e^{At}$ 里会出现 $t$，那才是不稳定；单根 0 只给常数 1。</p>`,
      check: String.raw`<p>直接看 (i) 的结果：每个元素都是常数加衰减项，$t\to\infty$ 的极限正是 $\bm{1&1&0\\0&0&0\\1&1&0}$。✓</p>`,
      kps: ["q1-modes-stab"],
      anim: {
        type: "phase3d",
        title: String.raw`轨迹落到平衡点直线上`,
        params: {
          A: [[-1, 0, 1], [1, 0, -1], [1, 1, -1]],
          range: 2, cam: [2.3, -2.4, 1.5],
          vecs: {
            v1: { v: [1, -1, 0], len: 1.2, tex: "v_1", color: "A" },
            v2: { v: [0, 0, 1], len: 1.1, tex: "v_2", color: "B" },
            v3: { v: [1, 0, 1], len: 1.5, tex: "v_3", color: "C", line: true }
          },
          planes: { p12: { span: ["v1", "v2"], color: "A", tex: String.raw`\lambda=-1` } },
          maps: { m21: { from: "v2", to: "v1", tex: "A+I", color: "K" } },
          trajs: {
            inplane: { x0s: [[1.2, -1.2, 0.8], [-0.9, 0.9, -1.4]], T: 9, color: "X" },
            off: { x0s: [[1.2, 0.4, -1.2], [-1.0, 0.2, 1.0], [0.2, 0.6, 1.6]], T: 9, color: "D" }
          },
          frames: [
            { show: ["v3"], note: String.raw`$Av_3=0$：直线 $\operatorname{span}\{v_3\}$ 上每一点都是平衡点（$\dot x=0$）。` },
            { show: ["v1", "v2", "m21", "p12"], note: String.raw`$-1$ 的 Jordan 链 $v_2\to v_1$ 张成平面 $x_1+x_2=0$，这是衰减模态 $e^{-t}$、$te^{-t}$ 的不变平面。` },
            { show: ["v3", "p12", "inplane"], note: String.raw`从平面内出发（$x_1+x_2=0$），轨迹回到原点。`, ms: 5200 },
            { show: ["v3", "p12", "off"], note: String.raw`其他初值：轨迹停在直线上的 $(x_1(0)+x_2(0))\,v_3$，有界但不回到原点。`, ms: 5200 },
            { show: ["v3", "p12", "inplane", "off"], note: String.raw`结论：所有轨迹有界，Lyapunov 稳定；不是所有轨迹都趋于 0，不渐近稳定。`, ms: 5200 }
          ]
        }
      }
    },
    {
      id: "s13", part: "(b)(ii)", method: "m9",
      title: "Why the Lyapunov equation cannot be used here",
      short: "Lyapunov 方程为何无解",
      math: String.raw`$$Av_3=0\ \Rightarrow\ v_3^T\big(A^TP+PA\big)v_3=(Av_3)^TPv_3+v_3^TP(Av_3)=0$$
$$\text{but } v_3^T(-M)v_3<0 \text{ for } M>0:\quad A^TP+PA=-M\ \text{has no solution}$$`,
      why: String.raw`<p>Lyapunov 方程 $A^TP+PA=-M$ 有正定解 $\iff$ $A$ 的特征值全在左半开平面，<mark>它只能证明渐近稳定</mark>。本题有特征值 0，方程根本无解，所以 (ii) 要用模态（或 $e^{At}$ 有界）来答。</p>`,
      deep: String.raw`<p>对任意矩阵 $P$，用零空间向量 $v_3$ 夹住方程两边：左边是 $(Av_3)^TPv_3+v_3^TP(Av_3)=0$，右边是 $-v_3^TMv_3=-2$（取 $M=I$，$\|v_3\|^2=2$），矛盾。</p>
<p>如果考题问的是"用 Lyapunov 方程判断"，先看 $\det A$：$\det A=0$ 就说明有特征值 0，可以直接下结论"不渐近稳定"。</p>`,
      trap: String.raw`<p>不要把"Lyapunov 意义下稳定"和"Lyapunov 方程"混为一谈：前者是稳定性的定义（有界），后者是渐近稳定的一个判据。</p>`,
      kps: ["q1-lyap-eq"]
    }
  ]
});
