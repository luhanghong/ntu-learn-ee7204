/* EE7204 Exam Trainer problem: Final 2024-2025 Q2 (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../05-past-exam-papers/ay2024-2025-sem1/exam-ay2024-2025-sem1.md (question text);
   solution as on past-exam-ay2024-2025-sem1.html#q2, re-verified with exact arithmetic. */
TRAINER.add({
  id: "ay2425-q2",
  slot: "q2",
  order: 20,
  part: "I",
  level: "core",
  levelWhy: String.raw`三份期末的 Q2 都考能控能观加结构分解（每次 20 分），2024-2025 还加了 4 分的传递函数。Prof. Xie（Week 7）把能控能观、可镇定可检测、两种分解以及由状态空间求传递函数列入考试要点。`,
  levelRef: "exam-focus.html#s-q2",
  title: String.raw`Controllability, observability, canonical decomposition and detectability`,
  titleZh: String.raw`能控能观、规范分解、可检测、传递函数`,
  source: {
    kind: "final", label: "Final 2024-2025 Q2", short: "24/25 Q2", marks: "8 + 8 + 4",
    ref: "../../05-past-exam-papers/ay2024-2025-sem1/exam-ay2024-2025-sem1.md"
  },
  statement: String.raw`<p>Consider the linear time-invariant system</p>
$$\dot x(t)=Ax(t)+Bu(t),\qquad y(t)=Cx(t),$$
<p>where $x$ is the state, $u$ is the input, $y$ is the output,</p>
$$A=\bm{0 & 0 & 1\\ 0 & -1 & 1\\ -1 & 0 & 1},\quad B=\bm{0\\ 1\\ 1},\quad C=\bm{1 & 0 & 0}$$
<ol class="parts">
<li>(a) Determine if the system is controllable and observable. <span class="m">8 marks</span></li>
<li>(b) Find the canonical decomposition of the system and determine if the system is detectable. <span class="m">8 marks</span></li>
<li>(c) Find the transfer function of the system. <span class="m">4 marks</span></li>
</ol>`,
  idea: String.raw`<p><mark>先把方程逐行写出来看结构</mark>：$\dot x_1=x_3$，$\dot x_3=-x_1+x_3$，$y=x_1$，这三个式子里都没有 $x_2$。所以 $x_2$ 传不到输出，系统不能观；而 $B$ 同时推动 $x_2$、$x_3$，能控性要算行列式确认。</p>
<p>(b) 能控、不能观：规范分解就是能观性分解，$P$ 取 $C$、$CA$ 两行再补 $e_2^T$，结果只是把状态重新排序 $\bar x=[x_1\ x_3\ x_2]^T$。(c) 传递函数只由能控能观块决定。</p>`,
  route: [
    String.raw`$\mathcal C=[B\ AB\ A^2B]$，$\det\mathcal C=2$：能控`,
    String.raw`$\mathcal O$ 第 2 列全零，秩 2：不能观；隐藏方向 $e_2$，模态 $-1$`,
    String.raw`(b) $P=\bm{C;\ CA;\ e_2^T}$，写出 $\bar A$、$\bar B$、$\bar C$`,
    String.raw`不能观块 $-1$ 稳定：可检测（尽管 $A$ 不稳定）`,
    String.raw`(c) $G(s)=\bar C_{co}(sI-\bar A_{co})^{-1}\bar B_{co}=\frac{1}{s^2-s+1}$`
  ],
  time: String.raw`(a) 8 分，约 14 分钟；(b) 8 分，约 14 分钟；(c) 4 分，约 7 分钟。(c) 用二阶的 $co$ 块算，比 $3\times3$ 的 $(sI-A)^{-1}$ 快。`,
  notes: [
    String.raw`"Canonical decomposition" 这里按 Kalman 分解理解：系统能控，只剩 $co$、$c\bar o$ 两块，也就是能观性分解。补全行可以任选，$e_2^T$ 让 $P$ 成为置换矩阵，$P^{-1}=P$。`
  ],
  kps: ["q2-ctrb", "q2-obsv", "q2-pbh", "q2-obsv-decomp", "q2-kalman", "q2-stab-detect", "tf"],
  steps: [
    {
      id: "s1", part: "(a)", method: "n2", must: true,
      title: "Controllability matrix",
      short: "$\\det\\mathcal C=2$：能控",
      math: String.raw`$$AB=\bm{1\\ 0\\ 1},\qquad A^2B=A(AB)=\bm{1\\ 1\\ 0}$$
$$\mathcal C=\bm{0 & 1 & 1\\ 1 & 0 & 1\\ 1 & 1 & 0},\qquad \det\mathcal C=2\ne0\ \Rightarrow\ \text{controllable}$$`,
      why: String.raw`<p>单输入，$\mathcal C$ 是方阵：<mark>一个行列式就定结论</mark>。逐列递推 $A^2B=A(AB)$，不单独算 $A^2$。</p>`,
      deep: String.raw`<p>$AB=A[0\ 1\ 1]^T$ 是 $A$ 第 2、3 列之和：$[0\ -1\ 0]^T+[1\ 1\ 1]^T=[1\ 0\ 1]^T$。</p>
<p>$A^2B=A[1\ 0\ 1]^T$ 是第 1、3 列之和：$[0\ 0\ -1]^T+[1\ 1\ 1]^T=[1\ 1\ 0]^T$。</p>
<p>$\det\mathcal C$ 按第 1 行展开：$0-1\cdot\begin{vmatrix}1&1\\1&0\end{vmatrix}+1\cdot\begin{vmatrix}1&0\\1&1\end{vmatrix}=-1\cdot(-1)+1\cdot1=2$。</p>`,
      trap: String.raw`<p>单输入时必须算满三列到 $A^2B$；只看 $[B\ AB]$ 两列永远不可能秩为 3。</p>`,
      kps: ["q2-ctrb"],
      pre: ["det-expand"]
    },
    {
      id: "s2", part: "(a)", method: "n3", must: true, result: true,
      title: "Observability matrix",
      short: "$\\mathcal O$ 第 2 列全零：不能观",
      math: String.raw`$$CA=\bm{0 & 0 & 1},\qquad CA^2=(CA)A=\bm{-1 & 0 & 1}$$
$$\mathcal O=\bm{1 & 0 & 0\\ 0 & 0 & 1\\ -1 & 0 & 1},\qquad \rank\mathcal O=2<3$$
$$\Rightarrow\ \text{controllable, not observable}$$`,
      why: String.raw`<p><mark>$\mathcal O$ 的第 2 列全为零</mark>：不论 $x_2$ 取什么值，$y,\dot y,\ddot y$ 都不含它，秩立刻小于 3。</p>`,
      deep: String.raw`<p>$C=e_1^T$，所以 $CA$ 就是 $A$ 的第 1 行 $[0\ 0\ 1]$；$CA^2=[0\ 0\ 1]A$ 就是 $A$ 的第 3 行 $[-1\ 0\ 1]$。</p>
<p>第 1、2 行线性无关（$e_1^T$ 与 $e_3^T$），而第 2 列全零，所以秩恰为 2。</p>`,
      check: String.raw`<p>从方程看：$y=x_1$，$\dot x_1=x_3$，$\dot x_3=-x_1+x_3+u$，没有 $x_2$。与 $\mathcal O$ 的零列一致。✓</p>`,
      kps: ["q2-obsv"],
      pre: ["rank"]
    },
    {
      id: "s3", part: "(b)", method: "n4",
      title: "The unobservable mode",
      short: "隐藏方向 $e_2$，模态 $-1$",
      math: String.raw`$$Ae_2=\bm{0\\ -1\\ 0}=-e_2,\qquad Ce_2=0$$
$$\rank\bm{A+I\\ C}=2<3\ \Rightarrow\ \lambda=-1\ \text{unobservable}$$
$$\det(sI-A)=(s+1)(s^2-s+1)$$`,
      why: String.raw`<p>$\mathcal O$ 的零列指向 $e_2$，而 <mark>$e_2$ 正是 $A$ 的特征向量（特征值 $-1$），且 $Ce_2=0$</mark>：这就是不能观的模态。分解之前先知道答案，后面就有了检验标准。</p>`,
      deep: String.raw`<p>$Ae_2$ 是 $A$ 的第 2 列 $[0\ -1\ 0]^T$。特征多项式按第 2 列展开（只有 $(2,2)$ 元 $s+1$ 非零）：</p>
$$\det(sI-A)=(s+1)\begin{vmatrix}s & -1\\ 1 & s-1\end{vmatrix}=(s+1)\big[s(s-1)+1\big]=(s+1)(s^2-s+1)$$
<p>$s^2-s+1$ 的根 $\frac12\pm j\frac{\sqrt3}{2}$ 在右半平面：$A$ 本身不稳定。</p>`,
      kps: ["q2-pbh", "hidden-mode"],
      pre: ["det-expand"],
      anim: {
        type: "phase3d",
        title: String.raw`$x_2$ 方向：输出看不见`,
        params: {
          A: [[0, 0, 1], [0, -1, 1], [-1, 0, 1]],
          range: 2, cam: [2.5, 2.0, 1.4],
          vecs: {
            e2: { v: [0, 1, 0], len: 1.4, tex: "e_2", color: "A", line: true },
            e3: { v: [0, 0, 1], len: 1.2, tex: "e_3", color: "X" }
          },
          planes: { kerC: { span: ["e2", "e3"], color: "X", tex: "x_1=0" } },
          trajs: {
            hidden: { x0s: [[0, 1.5, 0], [0, -1.5, 0]], T: 4, color: "A" },
            seen: { x0s: [[0.25, 0, 0]], T: 5, color: "C" }
          },
          frames: [
            { show: ["e2"], note: String.raw`$e_2$ 是特征值 $-1$ 的特征向量，$Ce_2=0$：沿这条线的运动输出看不见。` },
            { show: ["e2", "e3", "kerC"], note: String.raw`蓝色平面 $x_1=0$ 是 $Cx=0$。只有 $e_2$ 这条线是不变的：从线上出发永远留在线上。` },
            { show: ["e2", "kerC", "hidden"], note: String.raw`从 $x(0)=\pm1.5e_2$ 出发：$x(t)=e^{-t}x(0)$ 沿 $x_2$ 轴回到原点，$y\equiv0$。看不见，但会自己衰减。`, ms: 4600 },
            { show: ["e2", "kerC", "seen"], note: String.raw`从 $x_1(0)=0.25$ 出发：$(x_1,x_3)$ 子系统的模态 $\frac12\pm j\frac{\sqrt3}{2}$ 不稳定，螺旋向外，$y=x_1$ 看得见。`, ms: 5200 }
          ]
        }
      }
    },
    {
      id: "s4", part: "(b)", method: "n9", must: true,
      title: "Transformation from the rows of the observability matrix",
      short: "$P=[C;\\ CA;\\ e_2^T]$",
      math: String.raw`$$P=\bm{C\\ CA\\ e_2^T}=\bm{1 & 0 & 0\\ 0 & 0 & 1\\ 0 & 1 & 0},\qquad P^{-1}=P,\qquad \bar x=Px=\bm{x_1\\ x_3\\ x_2}$$`,
      why: String.raw`<p>能控，所以只有 $co$ 和 $c\bar o$ 两块：<mark>前两行取 $\mathcal O$ 的无关行 $C$、$CA$，再补 $e_2^T$</mark>。补 $e_2^T$ 使 $P$ 成为置换矩阵，不用求逆。</p>`,
      deep: String.raw`<p>$P$ 交换第 2、3 个坐标，交换两次回到原样，所以 $P^{-1}=P$。新坐标 $\bar x_1=x_1=y$，$\bar x_2=x_3=\dot y$（$u=0$ 时），$\bar x_3=x_2$ 是看不见的那个状态。</p>`,
      trap: String.raw`<p>能观性分解是 $\bar x=Px$，$\bar A=PAP^{-1}$，行放进 $P$；不要把 $\mathcal O$ 的行当成列放进 $Q$。</p>`,
      kps: ["q2-obsv-decomp", "q2-kalman"]
    },
    {
      id: "s5", part: "(b)", method: "n9", must: true, result: true,
      title: "Decomposed system",
      short: "$\\bar A$、$\\bar B$、$\\bar C$",
      math: String.raw`$$\bar A=PAP^{-1}=\left[\begin{array}{cc|c}0 & 1 & 0\\ -1 & 1 & 0\\ \hline 0 & 1 & -1\end{array}\right],\qquad \bar B=PB=\bm{0\\ 1\\ 1},\qquad \bar C=CP^{-1}=\left[\begin{array}{cc|c}1 & 0 & 0\end{array}\right]$$
$$\bar A_{co}=\bm{0 & 1\\ -1 & 1},\qquad \bar A_{c\bar o}=-1$$`,
      why: String.raw`<p>置换坐标后直接按新顺序重写方程：<mark>右上块为 0（$x_2$ 不影响 $x_1,x_3$），$\bar C$ 第三个元素为 0</mark>，正是能观性分解的形状。</p>`,
      deep: String.raw`<p>按 $\bar x=[x_1\ x_3\ x_2]^T$ 重写：</p>
$$\dot{\bar x}_1=\dot x_1=x_3=\bar x_2,\qquad \dot{\bar x}_2=\dot x_3=-x_1+x_3+u=-\bar x_1+\bar x_2+u$$
$$\dot{\bar x}_3=\dot x_2=-x_2+x_3+u=\bar x_2-\bar x_3+u$$
<p>$y=x_1=\bar x_1$。系数排成矩阵就是上式。</p>`,
      check: String.raw`<p>$\det(sI-\bar A)=(s^2-s+1)(s+1)$，与 $\det(sI-A)$ 相同。✓ $(\bar A_{co},\bar B_{co})$ 能控、$(\bar C_{co},\bar A_{co})$ 能观，确实是 $co$ 块。</p>`,
      kps: ["q2-obsv-decomp"]
    },
    {
      id: "s6", part: "(b)", method: "n8", must: true, result: true,
      title: "Detectable",
      short: "不能观块 $-1$ 稳定：可检测",
      math: String.raw`$$\lambda(\bar A_{c\bar o})=-1<0\ \Rightarrow\ \text{detectable}$$
$$\lambda(\bar A_{co})=\tfrac12\pm j\tfrac{\sqrt3}{2}\ \ (\text{unstable, but observable})$$`,
      why: String.raw`<p>可检测只要求<mark>不能观的模态稳定</mark>。唯一的不能观特征值是 $-1$，稳定。不稳定的 $\frac12\pm j\frac{\sqrt3}{2}$ 都能观，没有关系。</p>`,
      deep: String.raw`<p>判据（Theorem 6.10）：对所有 $\operatorname{Re}\lambda\ge0$ 的特征值，$\rank\bm{A-\lambda I\\ C}=3$。这里只需看 $\lambda=\frac12\pm j\frac{\sqrt3}{2}$，它们属于 $co$ 块，能观，所以秩为 3。</p>
<p>实际意义：存在 $L$ 使 $A+LC$ 稳定，观测器可以把不稳定部分的误差压下来；$x_2$ 方向的误差 $L$ 管不到，但它按 $e^{-t}$ 自己衰减。</p>`,
      trap: String.raw`<p>系统本身不稳定，不代表不可检测：可检测看的是"看不见的部分是否稳定"。</p>`,
      kps: ["q2-stab-detect"],
      anim: {
        type: "splane",
        title: String.raw`不稳定的模态都能观`,
        params: {
          re: [-2, 2], im: [-1.6, 1.6],
          frames: [
            { poles: [[-1, 0], [0.5, 0.866], [0.5, -0.866]], note: String.raw`$A$ 的特征值：$-1$ 与 $\frac12\pm j\frac{\sqrt3}{2}$。后两个在右半平面，系统不稳定。` },
            { poles: [[-1, 0, "new"], [0.5, 0.866], [0.5, -0.866]], marks: [[-1, 0, "unobservable"]], note: String.raw`不能观的模态是 $-1$（蓝色），它在左半平面。` },
            { poles: [[-1, 0, "new"], [0.5, 0.866], [0.5, -0.866]], marks: [[-1, 0, "stable"], [0.5, 0.866, "observable"]], note: String.raw`右半平面的两个模态都能观，看不见的只有稳定的 $-1$：可检测。$G(s)$ 只剩这两个不稳定极点，所以 BIBO 也不稳定。` }
          ]
        }
      }
    },
    {
      id: "s7", part: "(c)", method: "n10", must: true, result: true,
      title: "Transfer function",
      short: "$G(s)=\\frac{1}{s^2-s+1}$",
      math: String.raw`$$G(s)=\bar C_{co}(sI-\bar A_{co})^{-1}\bar B_{co}=\bm{1 & 0}\bm{s & -1\\ 1 & s-1}^{-1}\bm{0\\ 1}$$
$$=\frac{1}{s^2-s+1}$$`,
      why: String.raw`<p><mark>传递函数只由 $co$ 块决定</mark>：用 $2\times2$ 代替 $3\times3$，而且已经约好分。</p>`,
      deep: String.raw`$$\bm{s & -1\\ 1 & s-1}^{-1}=\frac{1}{s^2-s+1}\bm{s-1 & 1\\ -1 & s}$$
<p>取第 1 行第 2 列（$\bar C_{co}=e_1^T$，$\bar B_{co}=e_2$）：$\frac{1}{s^2-s+1}$。</p>
<p>直接算 $C(sI-A)^{-1}B$：$C\adj(sI-A)B=s+1$，$\det(sI-A)=(s+1)(s^2-s+1)$，约去 $s+1$，结果相同。</p>`,
      trap: String.raw`<p>约分后的 $G(s)$ 只有二阶，不能用它判断内部稳定性；被约掉的 $-1$ 仍是 $A$ 的特征值。</p>`,
      check: String.raw`<p>$G(0)=1$：直流增益。从方程看，稳态时 $x_3=0$，$-x_1+u=0$，所以 $y=x_1=u$。✓</p>`,
      kps: ["q2-kalman", "tf", "q2-cancel"]
    }
  ]
});
