/* EE7204 Exam Trainer problem: Lecture 6 Example 6.10 (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../01-lecture-notes/05-controllability-and-observability/lecture-06-controllability-and-observability.md
   (pages 43 to 44); answer as on chapter-05-controllability-and-observability.html#kalman, re-verified
   with exact arithmetic. */
TRAINER.add({
  id: "l06-ex6-10",
  slot: "q2",
  order: 70,
  part: "I",
  level: "core",
  levelWhy: String.raw`能控性分解在三份期末的 Q2 都要写出（2023-2024 直接考能控性分解）；Prof. Xie（Week 7）把两种分解列入考试要点。本例是两输入，比期末的单输入稍复杂。`,
  levelRef: "exam-focus.html#s-q2",
  title: String.raw`Controllable decomposition of a two-input system`,
  titleZh: String.raw`两输入系统的能控性分解`,
  source: {
    kind: "lecture", label: "Lecture 6 Example 6.10", short: "L6 Ex 6.10",
    ref: "../../01-lecture-notes/05-controllability-and-observability/lecture-06-controllability-and-observability.md"
  },
  statement: String.raw`$$\dot x=\bm{1 & 1 & 0\\ 0 & 1 & 0\\ 0 & 1 & 1}x+\bm{0 & 1\\ 1 & 0\\ 0 & 1}u,\qquad y=\bm{1 & 1 & 1}x$$
<p>Show that the system is uncontrollable, find the controllable decomposition with $T^{-1}$ built from the first independent columns of $[B\ \ AB]$, and the reduced controllable subsystem with its transfer function.</p>`,
  idea: String.raw`<p>两个输入，$\rank B=2$：<mark>按推论 6.1 只需算到 $AB$</mark>。$[B\ AB]$ 的第 1、3 行相同，秩 2，不能控。</p>
<p>$T^{-1}=Q$ 的前两列取 $[B\ AB]$ 中从左到右的无关列（就是 $B$ 的两列），第三列任意补全；用"$Aq_j$ 的坐标"按列写出 $\bar A$。</p>`,
  route: [
    String.raw`$\rank B=2$，算 $[B\ AB]$：第 1、3 行相同，秩 2`,
    String.raw`$Q=T^{-1}=[b_1\ b_2\ e_1]$`,
    String.raw`$\bar A$ 的列 $=Aq_j$ 的坐标；$\bar B$、$\bar C=CQ$`,
    String.raw`$\bar A_{22}=1$：不能控模态 1，不可镇定`,
    String.raw`降阶模型与 $G(s)$`
  ],
  time: String.raw`按考试分值约 10 分，约 18 分钟。$Q$ 是排列加一列，逆矩阵直接解 $x=Q\bar x$。`,
  notes: [
    String.raw`讲义没有算 $G(s)$，这里按章节页补充，并顺带说明降阶模型也能观，所以它是最小实现。补全列讲义取 $e_1=[1\ 0\ 0]^T$。`
  ],
  kps: ["q2-ctrb", "q2-ctrb-decomp", "q2-coords", "q2-invariant", "q2-stab-detect", "q2-kalman"],
  steps: [
    {
      id: "s1", method: "n2", must: true,
      title: "Rank test with the multi-input shortcut",
      short: "$[B\\ AB]$ 秩 2：不能控",
      math: String.raw`$$\rank B=2\ \Rightarrow\ \bm{B & AB}\ \text{suffices (Corollary 6.1)}$$
$$\bm{B & AB}=\left[\begin{array}{cc|cc}0 & 1 & 1 & 1\\ 1 & 0 & 1 & 0\\ 0 & 1 & 1 & 1\end{array}\right],\qquad \text{rows 1 and 3 equal}\ \Rightarrow\ \rank=2<3$$`,
      why: String.raw`<p>$B$ 的秩为 $r=2$，最多需要 $n-r+1=2$ 个块。<mark>第 1 行与第 3 行完全相同</mark>：秩至多为 2，且前两列无关，所以秩恰为 2。</p>`,
      deep: String.raw`<p>$AB=A\bm{0&1\\1&0\\0&1}$：第 1 列 $Ae_2=[1\ 1\ 1]^T$（$A$ 的第 2 列）；第 2 列 $A(e_1+e_3)=[1\ 0\ 0]^T+[0\ 0\ 1]^T=[1\ 0\ 1]^T$。</p>
<p>为什么第 1、3 行永远相同：$\dot x_1=x_1+x_2+u_2$，$\dot x_3=x_2+x_3+u_2$，相减得 $\dot x_1-\dot x_3=x_1-x_3$，输入从不改变 $x_1-x_3$。</p>`,
      kps: ["q2-ctrb"]
    },
    {
      id: "s2", method: "n6", must: true,
      title: "Build the transformation",
      short: "$Q=T^{-1}=[b_1\\ b_2\\ e_1]$",
      math: String.raw`$$Q=T^{-1}=\bm{0 & 1 & 1\\ 1 & 0 & 0\\ 0 & 1 & 0},\qquad T=\bm{0 & 1 & 0\\ 0 & 0 & 1\\ 1 & 0 & -1},\qquad z=Tx$$`,
      why: String.raw`<p><mark>前两列取 $[B\ AB]$ 中从左到右的头两个无关列（就是 $B$ 本身），第三列任意补一个使 $Q$ 可逆的向量</mark>，讲义补 $e_1$。</p>`,
      deep: String.raw`<p>解 $x=Qz$：$x_1=z_2+z_3$，$x_2=z_1$，$x_3=z_2$。所以 $z_1=x_2$，$z_2=x_3$，$z_3=x_1-x_3$，系数按行排就是 $T$。</p>
<p>注意 $z_3=x_1-x_3$：正是上一步发现的"输入改变不了的组合"。</p>`,
      kps: ["q2-ctrb-decomp"]
    },
    {
      id: "s3", method: "n7", must: true, result: true,
      title: "Decomposed system",
      short: "$\\bar A$、$\\bar B$、$\\bar C$",
      math: String.raw`$$Aq_1=\bm{1\\ 1\\ 1}=q_1+q_2,\qquad Aq_2=\bm{1\\ 0\\ 1}=q_2,\qquad Aq_3=\bm{1\\ 0\\ 0}=q_3$$
$$\bar A=TAT^{-1}=\left[\begin{array}{cc|c}1 & 0 & 0\\ 1 & 1 & 0\\ \hline 0 & 0 & 1\end{array}\right],\quad \bar B=TB=\left[\begin{array}{cc}1 & 0\\ 0 & 1\\ \hline 0 & 0\end{array}\right],\quad \bar C=CT^{-1}=\left[\begin{array}{cc|c}1 & 2 & 1\end{array}\right]$$`,
      why: String.raw`<p><mark>$\bar A$ 的第 $j$ 列就是 $Aq_j$ 在基 $q_1,q_2,q_3$ 下的坐标</mark>；$B$ 的两列就是 $q_1$、$q_2$，所以 $\bar B$ 的上半部分是单位阵。左下块为 0 是能控子空间不变性的体现。</p>`,
      deep: String.raw`<p>$\bar C=CQ$：$C=[1\ 1\ 1]$ 乘 $Q$ 的三列：$Cq_1=1$，$Cq_2=1+0+1=2$，$Cq_3=1$。</p>
<p>$\bar A_{12}=[0\ 0]^T$ 在这个例子里恰好为零（讲义特别指出），一般并不为零。</p>`,
      check: String.raw`<p>用 $T$ 验证第 1 列：$T[1\ 1\ 1]^T=[1,\ 1,\ 1-1]^T=[1\ 1\ 0]^T$。✓</p>`,
      kps: ["q2-coords", "q2-ctrb-decomp"],
      anim: {
        type: "phase3d",
        title: String.raw`能控子空间：平面 $x_1=x_3$`,
        params: {
          A: [[1, 1, 0], [0, 1, 0], [0, 1, 1]],
          range: 1.6, cam: [2.4, -2.3, 1.5],
          vecs: {
            q1: { v: [0, 1, 0], len: 1.0, tex: "q_1=b_1", color: "B" },
            q2: { v: [1, 0, 1], len: 1.1, tex: "q_2=b_2", color: "C" },
            w: { v: [1, 0, -1], len: 1.1, tex: "w", color: "A", line: true }
          },
          planes: { ctrb: { span: ["q1", "q2"], color: "B", tex: "x_1=x_3" } },
          trajs: {
            driven: { x0s: [[0, 0, 0]], T: 1.2, color: "X", B: [1, 1, 1], u: 1 },
            off: { x0s: [[0.25, 0, -0.25]], T: 1.6, color: "A" }
          },
          frames: [
            { show: ["q1", "q2", "ctrb"], note: String.raw`$B$ 的两列 $q_1$、$q_2$ 张成平面 $x_1=x_3$；$AB$ 的两列也在这个平面里。` },
            { show: ["q1", "q2", "ctrb", "driven"], note: String.raw`从原点加输入 $u=[1\ 1]^T$：轨迹贴着平面走（$A$ 的特征值都是 1，所以向外发散）。`, ms: 4200 },
            { show: ["ctrb", "w", "off"], note: String.raw`红色方向 $[1\ 0\ -1]^T$ 垂直于平面，$z_3=x_1-x_3$ 满足 $\dot z_3=z_3$，输入改变不了它：不能控模态 1。`, ms: 4600 }
          ]
        }
      }
    },
    {
      id: "s4", method: "n8", must: true, result: true,
      title: "Uncontrollable mode",
      short: "$\\bar A_{22}=1$：不可镇定",
      math: String.raw`$$\bar A_{22}=1:\ \text{uncontrollable mode } \lambda=1>0\ \Rightarrow\ \text{not stabilizable}$$
$$\rank\bm{A-I & B}=2<3$$`,
      why: String.raw`<p>不能控模态 $=\lambda(\bar A_{22})$。<mark>它等于 1，在右半平面</mark>，任何状态反馈都动不了，所以不可镇定。</p>`,
      deep: String.raw`<p>$sI-A$ 的第 2 行只有 $s-1$ 非零，按第 2 行展开：$\det(sI-A)=(s-1)\begin{vmatrix}s-1&0\\0&s-1\end{vmatrix}=(s-1)^3$，特征值是三重的 1。三个 1 中有两个在能控块 $\bar A_{11}$，一个在不能控块 $\bar A_{22}$。</p>
<p>左特征向量 $w=[1\ 0\ -1]$：$wA=[1,\ 1-1,\ -1]=w$，$wB=[0-0,\ 1-1]=[0\ 0]$。</p>`,
      kps: ["q2-stab-detect", "q2-pbh"]
    },
    {
      id: "s5", method: "n10", result: true,
      title: "Reduced model and transfer function",
      short: "降阶模型与 $G(s)$",
      math: String.raw`$$\dot z_1=\bm{1 & 0\\ 1 & 1}z_1+\bm{1 & 0\\ 0 & 1}u,\qquad y=\bm{1 & 2}z_1$$
$$G(s)=\bar C_1(sI-\bar A_{11})^{-1}\bar B_1=\bm{\dfrac{s+1}{(s-1)^2} & \dfrac{2}{s-1}}$$`,
      why: String.raw`<p><mark>传递函数只由能控部分决定</mark>，所以 $2\times2$ 的模型就够了。$A$ 在 1 处有三重特征值，但 $G(s)$ 每个元素最多两个极点：一份被消掉了。</p>`,
      deep: String.raw`$$(sI-\bar A_{11})^{-1}=\bm{s-1 & 0\\ -1 & s-1}^{-1}=\frac{1}{(s-1)^2}\bm{s-1 & 0\\ 1 & s-1}$$
<p>$\bar C_1=[1\ 2]$ 乘上式：第 1 列 $\frac{(s-1)+2}{(s-1)^2}=\frac{s+1}{(s-1)^2}$；第 2 列 $\frac{2(s-1)}{(s-1)^2}=\frac{2}{s-1}$。</p>
<p>降阶模型能观：$\det\bm{\bar C_1\\ \bar C_1\bar A_{11}}=\det\bm{1&2\\3&2}=-4\ne0$，所以它是最小实现。</p>`,
      check: String.raw`<p>在 $s=3$ 处直接算 $C(3I-A)^{-1}B=[1\ \ 1]$，公式给出 $[\frac{4}{4}\ \ \frac{2}{2}]$。✓</p>`,
      kps: ["q2-kalman", "q2-cancel"]
    }
  ]
});
