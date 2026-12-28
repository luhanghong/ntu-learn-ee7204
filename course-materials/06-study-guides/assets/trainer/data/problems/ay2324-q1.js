/* EE7204 Exam Trainer problem: Final 2023-2024 Q1 (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../05-past-exam-papers/ay2023-2024-sem1/exam-ay2023-2024-sem1.md (question text);
   solution as on past-exam-ay2023-2024-sem1.html#q1, re-verified with exact arithmetic. */
TRAINER.add({
  id: "ay2324-q1",
  slot: "q1",
  order: 30,
  part: "I",
  level: "core",
  levelWhy: String.raw`三份期末的 Q1 都考 Jordan 形与 $e^{At}$，再求一个响应；Prof. Xie（Week 4）：第 3 章考试重点就是求 $e^{At}$ 并由它写出状态方程的解。`,
  levelRef: "exam-focus.html#s-q1",
  title: String.raw`Jordan form, $e^{At}$ and the output for $x(0)$ and a unit step`,
  titleZh: String.raw`Jordan 形、$e^{At}$、初值加阶跃的输出`,
  source: {
    kind: "final", label: "Final 2023-2024 Q1", short: "23/24 Q1", marks: "15 + 5",
    ref: "../../05-past-exam-papers/ay2023-2024-sem1/exam-ay2023-2024-sem1.md"
  },
  statement: String.raw`<p>Consider the linear time-invariant system</p>
$$\dot x(t)=Ax(t)+Bu(t),\qquad y(t)=Cx(t)$$
<p>where $x$ is the state, $u$ is the input, $y$ is the output,</p>
$$A=\bm{-2 & 1 & 0\\ 0 & 0 & -1\\ 0 & 1 & -2},\quad B=\bm{1\\ 0\\ 0},\quad C=\bm{1 & 0 & 0}.$$
<ol class="parts">
<li>(a) Find a linear transformation that transforms the matrix $A$ into the diagonal or Jordan form and thus compute $e^{At}$. <span class="m">15 marks</span></li>
<li>(b) Given the initial state $x(0)=\bm{1\\ 0\\ 0}$ and the input $u(t)=1$, $t\ge0$, find the output of the system $y(t)$. <span class="m">5 marks</span></li>
</ol>`,
  idea: String.raw`<p><mark>"diagonal or Jordan form" 是 Q1 的固定开头：先求特征值，再用秩数特征向量。</mark>本题 $-1$ 是二重根、只有一个特征向量，所以是一个 $2\times2$ Jordan 块加上 $-2$ 的 $1\times1$ 块。</p>
<p>(b) 有初值又有输入：输出 $=$ 零输入响应 $+$ 零状态响应。$x(0)=B=e_1$、$C=e_1^T$，两部分都只用到 $e^{At}$ 的 $(1,1)$ 元。</p>`,
  route: [
    String.raw`$\det(sI-A)$ 沿第一列展开：$(s+2)(s+1)^2$`,
    String.raw`$-2$ 的特征向量；$\rank(A+I)=2$，$-1$ 只有一个特征向量`,
    String.raw`Jordan 链 $(A+I)v_3=v_2$，得 $Q$、$Q^{-1}$、$J$`,
    String.raw`$e^{Jt}$，再 $e^{At}=Qe^{Jt}Q^{-1}$（先算 $Qe^{Jt}$）`,
    String.raw`(b) $y=Ce^{At}x(0)+\int_0^tCe^{A(t-\tau)}B\,d\tau$，两项都只要 $[e^{At}]_{11}=e^{-2t}$`
  ],
  time: String.raw`(a) 15 分，约 27 分钟；(b) 5 分，约 9 分钟。(a) 里 $Q^{-1}$ 和矩阵乘法最耗时，(b) 只要一个积分。`,
  notes: [
    String.raw`同一个系统、同一个初值和输入也出现在 Assignment 1 Q2(b)（本训练器 a1-q2b）：那里利用特征方向降成一阶方程，这里按往年卷页面用时域卷积。两种方法对照着练。`,
    String.raw`$Q$ 的列顺序按往年卷页面：先放 $-2$ 的特征向量，再放 $-1$ 的 Jordan 链，所以 $J=\diag\big(-2,\ \bm{-1&1\\0&-1}\big)$。`
  ],
  kps: ["charpoly", "geo-mult", "jordan-chain", "similarity", "eJt", "eAt", "q1-inv3", "response", "hidden-mode"],
  steps: [
    {
      id: "s1", part: "(a)", method: "m1", must: true,
      title: "Characteristic polynomial",
      short: "特征多项式",
      math: String.raw`$$\begin{aligned}\det(sI-A)&=\begin{vmatrix}s+2 & -1 & 0\\ 0 & s & 1\\ 0 & -1 & s+2\end{vmatrix}=(s+2)\begin{vmatrix}s & 1\\ -1 & s+2\end{vmatrix}\\ &=(s+2)\big[s(s+2)+1\big]=(s+2)(s+1)^2\end{aligned}$$
$$\lambda_1=-2,\qquad \lambda_2=\lambda_3=-1\ \ (\text{double})$$`,
      why: String.raw`<p>第一列只有 $s+2$ 一个非零元，<mark>沿第一列展开</mark>，$3\times3$ 立刻变成 $2\times2$。</p><p>二重根 $-1$ 出现了：下一步必须判断它有几个特征向量，才能知道是对角形还是 Jordan 形。</p>`,
      deep: String.raw`<p>写 $sI-A$：对角线是 $s-a_{ii}$，即 $s+2,\ s,\ s+2$；非对角线取 $-a_{ij}$：$a_{12}=1$ 变成 $-1$，$a_{23}=-1$ 变成 $1$，$a_{32}=1$ 变成 $-1$。</p>
<p>按第 1 列展开只剩 $(1,1)$ 元：</p>
$$\begin{vmatrix}s & 1\\ -1 & s+2\end{vmatrix}=s(s+2)-(1)(-1)=s^2+2s+1=(s+1)^2$$`,
      trap: String.raw`<p>$a_{23}=-1$ 在 $sI-A$ 里变成 $+1$。子式里两个非对角元只要错一个符号，$2\times2$ 子式就会变成 $s^2+2s-1$，特征值全错。</p>`,
      check: String.raw`<p>特征值之和 $-2-1-1=-4=\operatorname{tr}A=-2+0-2$。✓ 乘积 $(-2)(-1)(-1)=-2=\det A$（按第一列展开：$\det A=-2\,[0\cdot(-2)-(-1)(1)]=-2$）。✓</p>`,
      pre: ["det-expand"],
      kps: ["charpoly"]
    },
    {
      id: "s2", part: "(a)", method: "m3",
      title: String.raw`Eigenvector for $\lambda=-2$`,
      short: "$\\lambda=-2$ 的特征向量",
      math: String.raw`$$A+2I=\bm{0 & 1 & 0\\ 0 & 2 & -1\\ 0 & 1 & 0},\qquad (A+2I)v_1=0:\quad v_1=\bm{1\\ 0\\ 0}$$`,
      why: String.raw`<p>$A+2I$ 的第一列全是 0，所以 <mark>$e_1$ 本身就是特征向量</mark>，不用解方程。</p><p>注意 $B=e_1$：输入只沿这个特征向量方向推动状态，(b) 会用到这个事实。</p>`,
      deep: String.raw`<p>设 $v=[a\ b\ c]^T$：第 1 行 $b=0$，第 2 行 $2b-c=0$ 得 $c=0$，$a$ 自由，取 $a=1$。</p>
<p>直接验证：$Ae_1$ 就是 $A$ 的第一列 $[-2\ 0\ 0]^T=-2e_1$。</p>`,
      check: String.raw`<p>$Av_1=[-2\ 0\ 0]^T=-2v_1$。✓</p>`,
      kps: ["charpoly"]
    },
    {
      id: "s3", part: "(a)", method: "m2", must: true,
      title: String.raw`How many eigenvectors does $\lambda=-1$ have?`,
      short: "数特征向量：一个 Jordan 块",
      math: String.raw`$$A+I=\bm{-1 & 1 & 0\\ 0 & 1 & -1\\ 0 & 1 & -1},\qquad \rank(A+I)=2$$
$$\dim\ker(A+I)=3-2=1<2$$
$$\Rightarrow\ \text{one } 2\times2 \text{ Jordan block for } \lambda=-1$$`,
      why: String.raw`<p>第 2、3 行相同，秩为 2，<mark>特征向量个数 $=3-\rank(A+I)=1$</mark>，少于重数 2：$A$ 不能对角化，必须补一个广义特征向量。</p>`,
      deep: String.raw`<p>第 1 行 $[-1\ 1\ 0]$ 与第 2 行 $[0\ 1\ -1]$ 不成比例，所以秩至少是 2；第 3 行与第 2 行完全相同，秩不可能是 3。</p>
<p>代数重数 2（二重根），几何重数 1（一个特征向量），所以 $-1$ 对应一个 $2\times2$ 块 $\bm{-1&1\\0&-1}$。</p>`,
      trap: String.raw`<p>重根不等于 Jordan 块。Assignment 1 Q2(a) 的二重根就有两个特征向量，可以对角化。一定先求秩再下结论。</p>`,
      pre: ["rank"],
      kps: ["geo-mult"]
    },
    {
      id: "s4", part: "(a)", method: "m3", must: true,
      title: String.raw`Jordan chain for $\lambda=-1$`,
      short: "Jordan 链 $v_2\\to v_3$",
      math: String.raw`$$(A+I)v_2=0:\quad v_2=\bm{1\\ 1\\ 1}$$
$$(A+I)v_3=v_2:\quad \bm{-1 & 1 & 0\\ 0 & 1 & -1\\ 0 & 1 & -1}\bm{a\\ b\\ c}=\bm{1\\ 1\\ 1}$$
$$\Rightarrow\ -a+b=1,\ \ b-c=1,\qquad v_3=\bm{0\\ 1\\ 0}$$`,
      why: String.raw`<p>先求唯一的特征向量 $v_2$，再解 <mark>$(A+I)v_3=v_2$</mark>（右边是 $v_2$，不是 0）。$A+I$ 把 $v_3$ 送到 $v_2$，再把 $v_2$ 送到 0：这就是 Jordan 块里那个 1。</p>`,
      deep: String.raw`<p>特征向量：第 1 行 $-a+b=0$，第 2 行 $b-c=0$，所以 $a=b=c$，取 $v_2=[1\ 1\ 1]^T$。</p>
<p>广义特征向量：第 1 行 $-a+b=1$，第 2 行 $b-c=1$，第 3 行与第 2 行相同。一个自由量：取 $b=1$，得 $a=0$、$c=0$，$v_3=[0\ 1\ 0]^T$。任何 $v_3+kv_2$ 也满足方程，选最简单的。</p>
<p>为什么是这个方程：$(A+I)v_3=v_2$ 即 $Av_3=v_2-v_3$；加上 $Av_2=-v_2$，在 $\{v_2,v_3\}$ 下 $A$ 就是 $\bm{-1&1\\0&-1}$。</p>`,
      trap: String.raw`<p>$Q$ 里 $v_2$（特征向量）必须排在 $v_3$（广义特征向量）前面，否则 1 会跑到对角线下方。</p>`,
      check: String.raw`<p>$(A+I)v_3$ 就是 $A+I$ 的第 2 列 $[1\ 1\ 1]^T=v_2$。✓</p>`,
      pre: ["rank"],
      kps: ["jordan-chain"],
      anim: {
        type: "phase3d",
        title: String.raw`特征向量、Jordan 链与输入方向`,
        params: {
          A: [[-2, 1, 0], [0, 0, -1], [0, 1, -2]],
          range: 2, cam: [2.5, -2.0, 1.6],
          vecs: {
            v1: { v: [1, 0, 0], len: 1.2, tex: "v_1=B", color: "C", line: true },
            v2: { v: [1, 1, 1], len: 1.4, tex: "v_2", color: "A", line: true },
            v3: { v: [0, 1, 0], len: 1.1, tex: "v_3", color: "B" }
          },
          planes: { p23: { span: ["v2", "v3"], color: "A", tex: String.raw`\lambda=-1` } },
          maps: { m32: { from: "v3", to: "v2", tex: "A+I", color: "K" } },
          trajs: {
            inplane: { x0s: [[1.2, -1.0, 1.2], [-1.0, 1.4, -1.0], [0.6, 1.6, 0.6]], T: 8, color: "X" },
            forced: { x0s: [[1, 0, 0]], T: 4, color: "C", B: [1, 0, 0], u: 1 }
          },
          frames: [
            { show: ["v1", "v2"], note: String.raw`$v_1=e_1$ 属于 $-2$，$v_2=[1\ 1\ 1]^T$ 是 $-1$ 唯一的特征向量（虚线是它们张成的直线）。` },
            { show: ["v1", "v2", "v3", "m32"], note: String.raw`广义特征向量 $v_3=e_2$ 被 $A+I$ 送到 $v_2$：$(A+I)v_3=v_2$，这就是 Jordan 链。` },
            { show: ["v2", "v3", "p23", "inplane"], note: String.raw`$v_2$、$v_3$ 张成平面 $x_1=x_3$，它是 $\lambda=-1$ 的不变子空间：轨迹按 $(c_1+c_2t)e^{-t}$ 先拐弯再回到原点。`, ms: 5200 },
            { show: ["v1", "p23", "forced"], note: String.raw`(b) 预告：$x(0)=B=e_1$ 都在 $v_1$ 方向上，$u=1$ 时状态一直留在 $x_1$ 轴上，趋于 $\frac12e_1$。`, ms: 4200 }
          ]
        }
      }
    },
    {
      id: "s5", part: "(a)", method: "m4", result: true,
      title: String.raw`The transformation: $Q$, $Q^{-1}$ and $J$`,
      short: "$Q$、$Q^{-1}$、$J$",
      math: String.raw`$$x=Q\bar x,\qquad Q=\big[v_1\ v_2\ v_3\big]=\bm{1 & 1 & 0\\ 0 & 1 & 1\\ 0 & 1 & 0},\qquad Q^{-1}=\bm{1 & 0 & -1\\ 0 & 0 & 1\\ 0 & 1 & -1}$$
$$J=Q^{-1}AQ=\bm{-2 & 0 & 0\\ 0 & -1 & 1\\ 0 & 0 & -1}$$`,
      why: String.raw`<p>题目问的"linear transformation"就是 $x=Q\bar x$，要写出 $Q$。<mark>$J$ 按列顺序直接写出</mark>：第 1 列是单根 $-2$，后面是 $-1$ 的 $2\times2$ 块。自检用 $AQ=QJ$。</p>`,
      deep: String.raw`<p>$Q^{-1}$：解 $Q\,[x_1\ x_2\ x_3]^T=e_i$。由第 3 行 $x_2=(\text{第 3 分量})$，第 2 行 $x_2+x_3=(\text{第 2 分量})$，第 1 行 $x_1+x_2=(\text{第 1 分量})$，逐列代入：</p>
$$e_1\to\bm{1\\0\\0},\qquad e_2\to\bm{0\\0\\1},\qquad e_3\to\bm{-1\\1\\-1}$$
<p>这三列就是 $Q^{-1}$。$\det Q=1\cdot(1\cdot0-1\cdot1)-1\cdot(0-0)=-1$。</p>`,
      check: String.raw`<p>$QQ^{-1}$ 第 1 行乘第 3 列：$1\cdot(-1)+1\cdot1+0=0$。✓ $AQ$ 第 3 列 $=Av_3=[1\ 0\ 1]^T=v_2-v_3$，与 $QJ$ 第 3 列相同。✓</p>`,
      pre: ["det-expand"],
      kps: ["similarity", "jordan-chain", "q1-inv3"]
    },
    {
      id: "s6", part: "(a)", method: "m5", must: true,
      title: String.raw`$e^{Jt}$, block by block`,
      short: "$e^{Jt}$：块内 1 变 $t$",
      math: String.raw`$$e^{Jt}=\bm{e^{-2t} & 0 & 0\\ 0 & e^{-t} & te^{-t}\\ 0 & 0 & e^{-t}}$$`,
      why: String.raw`<p>分块对角矩阵的指数就是各块分别取指数。$1\times1$ 块给 $e^{-2t}$；$2\times2$ 块 <mark>$e^{(\lambda I+N)t}=e^{\lambda t}(I+Nt)$</mark>，块里的 1 变成 $t$。</p>`,
      deep: String.raw`<p>$\bm{-1&1\\0&-1}=-I+N$，$N=\bm{0&1\\0&0}$，$N^2=0$。$-I$ 与 $N$ 可交换，所以 $e^{(-I+N)t}=e^{-t}(I+Nt)=e^{-t}\bm{1&t\\0&1}$。</p>`,
      kps: ["eJt"]
    },
    {
      id: "s7", part: "(a)", method: "m6", must: true, result: true,
      title: String.raw`$e^{At}=Qe^{Jt}Q^{-1}$`,
      short: "$e^{At}=Qe^{Jt}Q^{-1}$",
      math: String.raw`$$e^{At}=\bm{e^{-2t} & te^{-t} & (1-t)e^{-t}-e^{-2t}\\ 0 & (1+t)e^{-t} & -te^{-t}\\ 0 & te^{-t} & (1-t)e^{-t}}$$`,
      why: String.raw`<p><mark>先写 $Qe^{Jt}$：它的列就是"模态乘向量"</mark>：$e^{-2t}v_1$、$e^{-t}v_2$、$e^{-t}(tv_2+v_3)$。再右乘 $Q^{-1}$，每行只做三次乘加。</p>`,
      deep: String.raw`<p>$Qe^{Jt}$ 的第 3 列是 $Q$ 乘 $e^{Jt}$ 的第 3 列 $[0\ te^{-t}\ e^{-t}]^T$，即 $te^{-t}v_2+e^{-t}v_3$。</p>
$$Qe^{Jt}=\bm{e^{-2t} & e^{-t} & te^{-t}\\ 0 & e^{-t} & (1+t)e^{-t}\\ 0 & e^{-t} & te^{-t}}$$
<p>再用每一行乘 $Q^{-1}$ 的每一列。例如 $(1,3)$ 元：$e^{-2t}\cdot(-1)+e^{-t}\cdot1+te^{-t}\cdot(-1)=(1-t)e^{-t}-e^{-2t}$。</p>`,
      trap: String.raw`<p>顺序是 $Qe^{Jt}Q^{-1}$（因为 $x=Q\bar x$）；写反成 $Q^{-1}e^{Jt}Q$，$t=0$ 时照样是 $I$，要用导数 $\frac{d}{dt}e^{At}\big|_{t=0}=A$ 或下面的拉氏变换核对一个元素。</p>`,
      check: String.raw`<p>$t=0$ 得 $I$。✓ 右下 $2\times2$ 块只含 $-1$ 的模态，$(2,1)$、$(3,1)$ 元为 0（$A$ 的第一列只有 $a_{11}$）。✓ 拉氏变换核对：$[(sI-A)^{-1}]_{13}=\frac{-1}{(s+1)^2(s+2)}$，其反变换正是 $(1-t)e^{-t}-e^{-2t}$。✓</p>`,
      kps: ["eAt"],
      anim: {
        type: "derive",
        title: String.raw`$Qe^{Jt}Q^{-1}$ 的计算流程`,
        params: {
          frames: [
            { tex: String.raw`$$Qe^{Jt}=\Big[\ \cC{e^{-2t}v_1}\ \Big|\ \cA{e^{-t}v_2}\ \Big|\ \cB{e^{-t}(tv_2+v_3)}\ \Big]$$`, note: String.raw`第一步：$Qe^{Jt}$ 的三列分别是"模态乘向量"，直接写出。` },
            { tex: String.raw`$$Qe^{Jt}=\bm{\cC{e^{-2t}} & \cA{e^{-t}} & \cB{te^{-t}}\\ 0 & \cA{e^{-t}} & \cB{(1+t)e^{-t}}\\ 0 & \cA{e^{-t}} & \cB{te^{-t}}}$$`, note: String.raw`代入 $v_1=[1\ 0\ 0]^T$、$v_2=[1\ 1\ 1]^T$、$v_3=[0\ 1\ 0]^T$。` },
            { tex: String.raw`$$\text{row 1}\times Q^{-1}:\ \Big[\ e^{-2t},\ \ te^{-t},\ \ -e^{-2t}+e^{-t}-te^{-t}\ \Big]$$`, note: String.raw`第一行乘 $Q^{-1}=\bm{1&0&-1\\0&0&1\\0&1&-1}$ 的三列。` },
            { tex: String.raw`$$\text{rows 2, 3}\times Q^{-1}:\ \Big[\ 0,\ (1+t)e^{-t},\ -te^{-t}\ \Big],\quad \Big[\ 0,\ te^{-t},\ (1-t)e^{-t}\ \Big]$$`, note: String.raw`第二、三行同理；它们的第一个元素都是 0。` },
            { tex: String.raw`$$e^{At}=\bm{e^{-2t} & te^{-t} & (1-t)e^{-t}-e^{-2t}\\ 0 & (1+t)e^{-t} & -te^{-t}\\ 0 & te^{-t} & (1-t)e^{-t}}$$`, note: String.raw`整理得 $e^{At}$。自检：令 $t=0$，得到单位阵 $I$。` }
          ]
        }
      }
    },
    {
      id: "s8", part: "(b)", method: "m7", must: true,
      title: "Full response formula",
      short: "零输入 + 零状态",
      math: String.raw`$$y(t)=Ce^{At}x(0)+\int_0^t Ce^{A(t-\tau)}Bu(\tau)\,d\tau$$
$$x(0)=B=e_1,\ \ C=e_1^T:\qquad Ce^{At}x(0)=Ce^{At}B=\big[e^{At}\big]_{11}=e^{-2t}$$`,
      why: String.raw`<p>初值不为零时，<mark>输出 $=$ 零输入响应 $+$ 零状态响应</mark>，只用传递函数会漏掉第一项。本题 $C$、$x(0)$、$B$ 都是 $e_1$，两项都只要 $e^{At}$ 的 $(1,1)$ 元。</p>`,
      deep: String.raw`<p>$Ce^{At}$ 取 $e^{At}$ 的第 1 行，$e^{At}x(0)$ 取第 1 列，所以 $Ce^{At}x(0)=[e^{At}]_{11}=e^{-2t}$。同理 $Ce^{A(t-\tau)}B=e^{-2(t-\tau)}$。</p>
<p>$-1$ 的模态 $e^{-t}$、$te^{-t}$ 在 $(1,2)$、$(1,3)$ 元里，但它们乘的是 $x(0)$ 和 $B$ 的第 2、3 分量，都是 0。</p>`,
      trap: String.raw`<p>只写 $Y(s)=G(s)U(s)$ 是零状态响应，初值项 $e^{-2t}$ 就丢了。</p>`,
      kps: ["response", "hidden-mode"]
    },
    {
      id: "s9", part: "(b)", method: "m8", result: true,
      title: "Convolution with the unit step",
      short: "卷积积分，得 $y(t)$",
      math: String.raw`$$\int_0^t e^{-2(t-\tau)}\,d\tau=\frac{1}{2}\big(1-e^{-2t}\big)$$
$$y(t)=e^{-2t}+\frac12\big(1-e^{-2t}\big)=\frac12+\frac12e^{-2t},\qquad t\ge0$$`,
      why: String.raw`<p>常值输入时，令 $\sigma=t-\tau$，积分变成 $\int_0^te^{-2\sigma}d\sigma$，<mark>直接写原函数</mark>。</p>`,
      deep: String.raw`$$\int_0^t e^{-2\sigma}\,d\sigma=\Big[-\tfrac12e^{-2\sigma}\Big]_0^t=\tfrac12-\tfrac12e^{-2t}$$
<p>$s$ 域核对：$Y(s)=\frac{1}{s+2}\big(1+\frac1s\big)=\frac{s+1}{s(s+2)}=\frac{1/2}{s}+\frac{1/2}{s+2}$，反变换相同。</p>`,
      check: String.raw`<p>$y(0)=1=Cx(0)$ ✓；$y(\infty)=\frac12=G(0)\cdot1$，$G(s)=\frac{1}{s+2}$ ✓。</p>`,
      kps: ["response"],
      anim: {
        type: "plot",
        title: String.raw`零输入与零状态响应相加`,
        params: {
          t: [0, 4], y: [-0.1, 1.15], yticks: [0, 0.5, 1],
          curves: [
            { f: function (t) { return 0.5 + 0.5 * Math.exp(-2 * t); }, tex: String.raw`$y(t)$`, color: "X" },
            { f: function (t) { return Math.exp(-2 * t); }, tex: String.raw`$e^{-2t}$`, color: "A", dash: true },
            { f: function (t) { return 0.5 * (1 - Math.exp(-2 * t)); }, tex: String.raw`$\tfrac12(1-e^{-2t})$`, color: "C", dash: true },
            { f: function () { return 0.5; }, tex: String.raw`$\tfrac12$`, color: "M", dash: true }
          ],
          frames: [
            { show: [1], note: String.raw`零输入响应 $e^{-2t}$：从 $y(0)=1$ 衰减到 0。` },
            { show: [1, 2], note: String.raw`零状态响应 $\frac12(1-e^{-2t})$：从 0 升到 $G(0)=\frac12$。` },
            { show: [0, 1, 2, 3], marker: 0, note: String.raw`两者相加得 $y(t)=\frac12+\frac12e^{-2t}$：从 1 单调降到稳态值 $\frac12$，只有 $-2$ 一个模态。` }
          ]
        }
      }
    },
    {
      id: "s10", part: "(b)", method: "m7",
      title: String.raw`Why the double eigenvalue $-1$ is not seen`,
      short: "为什么看不到 $-1$",
      math: String.raw`$$C(sI-A)^{-1}B=\frac{(s+1)^2}{(s+2)(s+1)^2}=\frac{1}{s+2}$$
<p>$Ae_1=-2e_1$: the input direction $B$ and $x(0)$ lie on the eigenvector $v_1$, so the modes of $\lambda=-1$ are never excited.</p>`,
      why: String.raw`<p>卷面上补一句原因能显得完整：$\dot x_2=-x_3$、$\dot x_3=x_2-2x_3$ 不含 $x_1$ 和 $u$，初值又是 0，所以 $x_2\equiv x_3\equiv0$。<mark>$-1$ 的模态不能控</mark>，在 $G(s)$ 中被约掉。</p>`,
      deep: String.raw`<p>$[(sI-A)^{-1}]_{11}=\frac{C_{11}}{\det(sI-A)}$，$C_{11}=\begin{vmatrix}s&1\\-1&s+2\end{vmatrix}=(s+1)^2$，正好约掉 $(s+1)^2$。</p>
<p>于是 $x_1$ 满足 $\dot x_1=-2x_1+u$，$x_1(0)=1$，解出来就是 $y$。这也是 Q2 能控性分解的伏笔：能控子空间只有 $\operatorname{span}\{e_1\}$。</p>`,
      kps: ["hidden-mode", "tf"]
    }
  ]
});
