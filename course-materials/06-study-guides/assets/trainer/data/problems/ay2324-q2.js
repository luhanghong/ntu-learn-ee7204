/* EE7204 Exam Trainer problem: Final 2023-2024 Q2 (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../05-past-exam-papers/ay2023-2024-sem1/exam-ay2023-2024-sem1.md (question text);
   solution as on past-exam-ay2023-2024-sem1.html#q2, re-verified with exact arithmetic. */
TRAINER.add({
  id: "ay2324-q2",
  slot: "q2",
  order: 30,
  part: "I",
  level: "core",
  levelWhy: String.raw`三份期末的 Q2 都考能控性与结构分解（每次 20 分）；2023-2024 的能控性含参数 $\alpha$，分解要对每个坏值各做一次。Prof. Xie（Week 7）把能控性、可镇定和能控性分解列入考试要点。`,
  levelRef: "exam-focus.html#s-q2",
  title: String.raw`Controllability as a function of $\alpha$, controllable decomposition, stabilizability`,
  titleZh: String.raw`含参数的能控性、能控性分解、可镇定`,
  source: {
    kind: "final", label: "Final 2023-2024 Q2", short: "23/24 Q2", marks: "8 + 12",
    ref: "../../05-past-exam-papers/ay2023-2024-sem1/exam-ay2023-2024-sem1.md"
  },
  statement: String.raw`<p>Consider the linear time-invariant system</p>
$$\dot x(t)=Ax(t)+Bu(t),$$
<p>where $x$ is the state, $u$ is the input,</p>
$$A=\bm{1 & 2 & 0\\ 0 & 1 & 1\\ 0 & -1 & 1},\quad B=\bm{1\\ 0\\ \alpha}$$
<p>with $\alpha$ being a constant.</p>
<ol class="parts">
<li>(a) Determine the controllability of the system with respect to the parameter $\alpha$. <span class="m">8 marks</span></li>
<li>(b) For the values of $\alpha$ found in Q2(a), if any, such that the system is uncontrollable, find their corresponding controllable canonical decomposition of the system and determine if the system is stabilizable. <span class="m">12 marks</span></li>
</ol>`,
  idea: String.raw`<p><mark>参数在 $B$ 里、单输入：$\mathcal C(\alpha)$ 是方阵，令 $\det\mathcal C(\alpha)=0$</mark>，因式分解得到两个坏值 $\alpha=0$、$\alpha=-\frac12$。</p>
<p>(b) 对每个坏值分别求秩（1 和 2），用 $\mathcal C$ 的无关列加补全向量构造 $Q$，写出块上三角的 $\bar A$。$A$ 的三个特征值 $1,\ 1\pm j$ 全在右半平面，所以只要有不能控的模态就不可镇定；但卷面上仍要写出分解和不能控块的特征值。</p>`,
  route: [
    String.raw`递推 $AB$、$A^2B$，写出 $\mathcal C(\alpha)$`,
    String.raw`$\det\mathcal C=-\alpha^2(2\alpha+1)$：坏值 $0$、$-\frac12$`,
    String.raw`$\lambda(A)=1,\ 1\pm j$，全部不稳定`,
    String.raw`$\alpha=0$：秩 1，$Q=I$，不能控块 $1\pm j$`,
    String.raw`$\alpha=-\frac12$：秩 2，$Q=[B\ AB\ e_3]$，不能控块 $1$；两种情况都不可镇定`
  ],
  time: String.raw`(a) 8 分，约 14 分钟；(b) 12 分，约 22 分钟。$\bar A$ 用"$Aq_j$ 的坐标"按列写，比 $Q^{-1}AQ$ 硬乘快。`,
  notes: [
    String.raw`"Controllable canonical decomposition" 指能控性分解（讲义 slide 39 的定理），不是能控标准形。补全向量可以任选，$\bar A_{12}$、$\bar A_{22}$ 的具体元素随之改变，但零块位置和 $\lambda(\bar A_{22})$ 不变。`
  ],
  kps: ["q2-ctrb", "q2-param", "q2-ctrb-decomp", "q2-coords", "q2-invariant", "q2-stab-detect", "q2-pbh"],
  steps: [
    {
      id: "s1", part: "(a)", method: "n2", must: true,
      title: String.raw`Controllability matrix with $\alpha$`,
      short: "$\\mathcal C(\\alpha)$",
      math: String.raw`$$AB=\bm{1\\ \alpha\\ \alpha},\qquad A^2B=A(AB)=\bm{1+2\alpha\\ 2\alpha\\ 0}$$
$$\mathcal C=\bm{1 & 1 & 1+2\alpha\\ 0 & \alpha & 2\alpha\\ \alpha & \alpha & 0}$$`,
      why: String.raw`<p><mark>保留 $\alpha$ 的符号，逐列递推</mark>：$AB=A\cdot B$，$A^2B=A\cdot(AB)$。$A$ 里没有参数，每一步都是普通的矩阵乘向量。</p>`,
      deep: String.raw`<p>$AB=A[1\ 0\ \alpha]^T$：第 1 行 $1\cdot1+2\cdot0+0=1$；第 2 行 $0+0+1\cdot\alpha=\alpha$；第 3 行 $0+0+1\cdot\alpha=\alpha$。</p>
<p>$A^2B=A[1\ \alpha\ \alpha]^T$：第 1 行 $1+2\alpha$；第 2 行 $\alpha+\alpha=2\alpha$；第 3 行 $-\alpha+\alpha=0$。</p>`,
      kps: ["q2-ctrb"]
    },
    {
      id: "s2", part: "(a)", method: "n5", must: true,
      title: "Determinant",
      short: "$\\det\\mathcal C=-\\alpha^2(2\\alpha+1)$",
      math: String.raw`$$\det\mathcal C=\alpha\begin{vmatrix}1 & 1+2\alpha\\ \alpha & 2\alpha\end{vmatrix}-\alpha\begin{vmatrix}1 & 1+2\alpha\\ 0 & 2\alpha\end{vmatrix}$$
$$=\alpha(\alpha-2\alpha^2)-2\alpha^2=-\alpha^2(2\alpha+1)$$`,
      why: String.raw`<p>第 3 行 $[\alpha\ \alpha\ 0]$ 有一个零，<mark>沿第 3 行展开</mark>只要两个 $2\times2$ 子式。最后一定要因式分解，根才看得出来。</p>`,
      deep: String.raw`<p>第 3 行展开：$\det\mathcal C=\alpha\,C_{31}+\alpha\,C_{32}+0$。</p>
<p>$C_{31}=(+1)\begin{vmatrix}1&1+2\alpha\\ \alpha&2\alpha\end{vmatrix}=2\alpha-\alpha(1+2\alpha)=\alpha-2\alpha^2$。</p>
<p>$C_{32}=(-1)\begin{vmatrix}1&1+2\alpha\\ 0&2\alpha\end{vmatrix}=-2\alpha$。</p>
<p>合起来：$\alpha^2-2\alpha^3-2\alpha^2=-2\alpha^3-\alpha^2=-\alpha^2(2\alpha+1)$。</p>`,
      trap: String.raw`<p>符号表 $(-1)^{i+j}$：$(3,2)$ 位置是负号。漏掉它会得到 $-2\alpha^3+3\alpha^2$，坏值全错。</p>`,
      check: String.raw`<p>取 $\alpha=1$：$\mathcal C=\bm{1&1&3\\0&1&2\\1&1&0}$，直接算 $\det=1(0-2)-1(0-2)+3(0-1)=-3$；公式 $-1\cdot3=-3$。✓</p>`,
      kps: ["q2-param"],
      pre: ["det-expand"]
    },
    {
      id: "s3", part: "(a)", method: "n5", must: true, result: true,
      title: "Controllability in terms of the parameter",
      short: "能控 $\\iff\\alpha\\ne0,\\ -\\frac12$",
      math: String.raw`$$\text{controllable}\iff\alpha\ne0\ \text{and}\ \alpha\ne-\tfrac12$$
$$\alpha=0:\ \rank\mathcal C=1,\qquad \alpha=-\tfrac12:\ \rank\mathcal C=2$$`,
      why: String.raw`<p>行列式的根就是坏值。<mark>(b) 要对每个坏值分别做分解，所以这里顺便求出秩</mark>：秩决定能控块的大小。</p>`,
      deep: String.raw`<p>$\alpha=0$：$B=[1\ 0\ 0]^T$，$\mathcal C=\bm{1&1&1\\0&0&0\\0&0&0}$，三列相同，秩 1。</p>
<p>$\alpha=-\frac12$：$\mathcal C=\bm{1&1&0\\0&-\frac12&-1\\-\frac12&-\frac12&0}$，第 3 列 $=2\cdot$第 2 列 $-2\cdot$第 1 列：$[2-2,\ -1-0,\ -1+1]^T=[0\ -1\ 0]^T$。✓ 前两列不成比例，秩 2。</p>`,
      kps: ["q2-param", "rank"]
    },
    {
      id: "s4", part: "(b)", method: "n8",
      title: "Eigenvalues of A",
      short: "$\\lambda(A)=1,\\ 1\\pm j$",
      math: String.raw`$$\det(sI-A)=(s-1)\begin{vmatrix}s-1 & -1\\ 1 & s-1\end{vmatrix}=(s-1)(s^2-2s+2)$$
$$\lambda=1,\ \ 1\pm j\qquad(\text{all in the right half plane})$$`,
      why: String.raw`<p>可镇定要看不能控模态是否稳定。<mark>$A$ 的特征值全部不稳定，所以任何不能控的模态都会破坏可镇定</mark>。先算出来，后面两种情况都能直接下结论。</p>`,
      deep: String.raw`<p>$sI-A=\bm{s-1&-2&0\\0&s-1&-1\\0&1&s-1}$，第 1 列只有 $s-1$ 非零，按第 1 列展开。$(s-1)^2+1=s^2-2s+2$，根 $1\pm j$。</p>`,
      kps: ["charpoly", "q2-stab-detect"],
      anim: {
        type: "splane",
        title: String.raw`三个特征值都在右半平面`,
        params: {
          re: [-1.5, 2.5], im: [-1.6, 1.6],
          frames: [
            { poles: [[1, 0], [1, 1], [1, -1]], note: String.raw`$A$ 的特征值 $1,\ 1\pm j$，全在右半平面（红色区域）。` },
            { poles: [[1, 0], [1, 1, "new"], [1, -1, "new"]], marks: [[1, 1, "uncontrollable"]], note: String.raw`$\alpha=0$：不能控的是 $1\pm j$（蓝色），不稳定，不可镇定。` },
            { poles: [[1, 0, "new"], [1, 1], [1, -1]], marks: [[1, 0, "uncontrollable"]], note: String.raw`$\alpha=-\frac12$：不能控的是 $1$（蓝色），不稳定，不可镇定。状态反馈动不了蓝色的极点。` }
          ]
        }
      }
    },
    {
      id: "s5", part: "(b)", method: "n7", result: true,
      title: String.raw`$\alpha=0$: decomposition`,
      short: "$\\alpha=0$：$Q=I$，不能控块 $1\\pm j$",
      math: String.raw`$$B=e_1,\quad Ae_1=e_1:\ \ \operatorname{span}\mathcal C=\operatorname{span}\{e_1\},\qquad Q=I$$
$$\bar A=\left[\begin{array}{c|cc}1 & 2 & 0\\ \hline 0 & 1 & 1\\ 0 & -1 & 1\end{array}\right],\qquad \bar B=\bm{1\\ 0\\ 0}$$
$$\bar A_{22}=\bm{1 & 1\\ -1 & 1},\ \ \lambda(\bar A_{22})=1\pm j\ \Rightarrow\ \text{not stabilizable}$$`,
      why: String.raw`<p>秩 1，能控子空间只有 $e_1$ 方向，<mark>$A$ 本身已经是分解形式</mark>（左下两个 0），取 $Q=[e_1\ e_2\ e_3]=I$ 即可。</p>`,
      deep: String.raw`<p>构造规则：$Q$ 的第 1 列取 $\mathcal C$ 的无关列 $B=e_1$，再补 $e_2$、$e_3$。于是 $\bar A=A$，$\bar B=B$。</p>
<p>左下块 $[0\ 0]^T$ 说明 $x_2$、$x_3$ 的方程里没有 $x_1$，也没有 $u$：$\dot x_2=x_2+x_3$，$\dot x_3=-x_2+x_3$，这一块自己演化，特征值 $1\pm j$。</p>`,
      kps: ["q2-ctrb-decomp", "q2-stab-detect"]
    },
    {
      id: "s6", part: "(b)", method: "n6", must: true,
      title: String.raw`$\alpha=-\frac12$: build Q`,
      short: "$\\alpha=-\\frac12$：$Q=[B\\ AB\\ e_3]$",
      math: String.raw`$$q_1=B=\bm{1\\ 0\\ -\tfrac12},\quad q_2=AB=\bm{1\\ -\tfrac12\\ -\tfrac12},\quad q_3=e_3$$
$$Q=\bm{1 & 1 & 0\\ 0 & -\tfrac12 & 0\\ -\tfrac12 & -\tfrac12 & 1},\qquad Q^{-1}=\bm{1 & 2 & 0\\ 0 & -2 & 0\\ \tfrac12 & 0 & 1},\qquad x=Q\bar x$$`,
      why: String.raw`<p>秩 2：<mark>前两列取 $\mathcal C$ 的无关列 $B$、$AB$，第三列补一个使 $Q$ 可逆的向量</mark>。$e_3$ 让第 3 列只有一个 1，$\det Q=-\frac12\ne0$。</p>`,
      deep: String.raw`<p>$\det Q$ 按第 3 列展开：$1\cdot\begin{vmatrix}1&1\\0&-\frac12\end{vmatrix}=-\frac12$。</p>
<p>$Q^{-1}$：解 $x=Q\bar x$。第 2 行 $x_2=-\frac12\bar x_2$，得 $\bar x_2=-2x_2$；第 1 行 $x_1=\bar x_1+\bar x_2$，得 $\bar x_1=x_1+2x_2$；第 3 行 $x_3=-\frac12\bar x_1-\frac12\bar x_2+\bar x_3$，得 $\bar x_3=x_3+\frac12(x_1+2x_2)-x_2=\frac12x_1+x_3$。</p>`,
      trap: String.raw`<p>列放进 $Q$，$\bar A=Q^{-1}AQ$。如果写成 $QAQ^{-1}$，零块会消失。</p>`,
      check: String.raw`<p>$Q^{-1}B=[1+0,\ 0,\ \frac12-\frac12]^T=[1\ 0\ 0]^T$：$B$ 就是第一个基向量。✓</p>`,
      kps: ["q2-ctrb-decomp"],
      pre: ["det-expand"]
    },
    {
      id: "s7", part: "(b)", method: "n7", must: true, result: true,
      title: String.raw`$\alpha=-\frac12$: decomposed system`,
      short: "$\\bar A=Q^{-1}AQ$ 块上三角",
      math: String.raw`$$\bar A=Q^{-1}AQ=\left[\begin{array}{cc|c}0 & -2 & 2\\ 1 & 2 & -2\\ \hline 0 & 0 & 1\end{array}\right],\qquad \bar B=Q^{-1}B=\bm{1\\ 0\\ 0}$$`,
      why: String.raw`<p><mark>$\bar A$ 的第 $j$ 列就是 $Aq_j$ 在基 $q_1,q_2,q_3$ 下的坐标</mark>（因为 $AQ=Q\bar A$）。前两列的第三个坐标为 0：能控子空间被 $A$ 映回自身。</p>`,
      deep: String.raw`<p>$Aq_1=AB=q_2$：坐标 $[0\ 1\ 0]^T$。</p>
<p>$Aq_2=A^2B=[0\ -1\ 0]^T$。设 $c_1q_1+c_2q_2+c_3q_3=[c_1+c_2,\ -\frac12c_2,\ -\frac12c_1-\frac12c_2+c_3]^T$，令它等于 $[0\ -1\ 0]^T$：$c_2=2$，$c_1=-2$，$c_3=0$。</p>
<p>$Aq_3=Ae_3=[0\ 1\ 1]^T$：$c_2=-2$，$c_1=2$，$c_3=1+\frac12(c_1+c_2)=1$。</p>
<p>也可以用上一步的 $Q^{-1}$ 去乘：$Q^{-1}[0\ 1\ 1]^T=[2\ -2\ 1]^T$，相同。</p>`,
      check: String.raw`<p>$\det(sI-\bar A)=(s^2-2s+2)(s-1)$，与 $\det(sI-A)$ 相同。✓</p>`,
      kps: ["q2-coords", "q2-ctrb-decomp"],
      anim: {
        type: "derive",
        title: String.raw`按列写出 $\bar A$`,
        params: {
          frames: [
            { tex: String.raw`$$AQ=Q\bar A\quad\Rightarrow\quad A\cA{q_j}=\bar a_{1j}q_1+\bar a_{2j}q_2+\bar a_{3j}q_3$$`, note: String.raw`第 $j$ 列：把 $Aq_j$ 写成三个基向量的组合，系数竖着排。` },
            { tex: String.raw`$$Aq_1=AB=\cB{q_2}\quad\Rightarrow\quad \text{col 1}=\bm{0\\ 1\\ \cA{0}}$$`, note: String.raw`$q_2$ 就是 $AB$，不用算。` },
            { tex: String.raw`$$Aq_2=A^2B=\bm{0\\ -1\\ 0}=-2q_1+2q_2+\cA{0}\,q_3\quad\Rightarrow\quad \text{col 2}=\bm{-2\\ 2\\ \cA{0}}$$`, note: String.raw`第三个坐标为 0：$A^2B$ 仍在 $\operatorname{span}\{B,AB\}$ 里（秩为 2 的原因）。` },
            { tex: String.raw`$$Aq_3=\bm{0\\ 1\\ 1}=2q_1-2q_2+\cC{1}\,q_3\quad\Rightarrow\quad \text{col 3}=\bm{2\\ -2\\ \cC{1}}$$`, note: String.raw`补全向量 $e_3$ 的像有 $q_3$ 分量，系数 1 就是不能控块 $\bar A_{22}$。` },
            { tex: String.raw`$$\bar A=\left[\begin{array}{cc|c}0 & -2 & 2\\ 1 & 2 & -2\\ \hline \cA{0} & \cA{0} & \cC{1}\end{array}\right],\qquad \bar B=\bm{1\\ 0\\ \cA{0}}$$`, note: String.raw`左下块和 $\bar B$ 的最后一个元素都是 0：$\bar x_3$ 既不受 $u$ 也不受 $\bar x_1,\bar x_2$ 影响。` }
          ]
        }
      }
    },
    {
      id: "s8", part: "(b)", method: "n8", must: true, result: true,
      title: String.raw`$\alpha=-\frac12$: stabilizable?`,
      short: "不能控块 $1$：不可镇定",
      math: String.raw`$$\bar A_{11}=\bm{0 & -2\\ 1 & 2}:\ s^2-2s+2=0\Rightarrow 1\pm j\ \ (\text{controllable})$$
$$\bar A_{22}=1>0\ \Rightarrow\ \text{not stabilizable}$$
$$\rank\bm{A-I & B}=2<3$$`,
      why: String.raw`<p>可镇定 $\iff$ 不能控块稳定。<mark>这里 $\bar A_{22}=1$ 在右半平面</mark>，状态反馈动不了它，所以不可镇定。两个坏值都不可镇定。</p>`,
      deep: String.raw`<p>为什么反馈动不了：$\dot{\bar x}_3=\bar x_3$，方程里没有 $u$；任何 $u=-K\bar x$ 都只改变 $\bar A$ 的前两行。闭环 $\bar A-\bar BK$ 仍是块上三角，右下角仍是 1。</p>
<p>PBH 交叉检验：$\bm{A-I & B}=\bm{0&2&0&1\\0&0&1&0\\0&-1&0&-\frac12}$，第 3 行 $[0\ -1\ 0\ -\frac12]$ 正好是第 1 行 $[0\ 2\ 0\ 1]$ 的 $-\frac12$ 倍，所以秩为 2。</p>`,
      trap: String.raw`<p>只写"uncontrollable, so not stabilizable"会扣分：要写出不能控块和它的特征值。另外，能控与否与可镇定是两回事：若不能控的特征值稳定，系统仍可镇定。</p>`,
      kps: ["q2-stab-detect", "q2-invariant", "q2-pbh"],
      anim: {
        type: "phase3d",
        title: String.raw`能控子空间是一个平面`,
        params: {
          A: [[1, 2, 0], [0, 1, 1], [0, -1, 1]],
          range: 1.6, cam: [2.4, -2.0, 1.6],
          vecs: {
            B: { v: [1, 0, -0.5], len: 1.1, tex: "B", color: "B" },
            AB: { v: [1, -0.5, -0.5], len: 1.2, tex: "AB", color: "C" },
            w: { v: [1, 0, 2], len: 1.2, tex: "w", color: "A", line: true }
          },
          planes: { ctrb: { span: ["B", "AB"], color: "B", tex: String.raw`\operatorname{span}\{B,AB\}` } },
          trajs: {
            driven: { x0s: [[0, 0, 0]], T: 2.2, color: "X", B: [1, 0, -0.5], u: 1 },
            off: { x0s: [[0.1, 0, 0.2]], T: 1.4, color: "A" }
          },
          frames: [
            { show: ["B", "AB"], note: String.raw`$\alpha=-\frac12$：$B$ 与 $AB$ 线性无关，$A^2B$ 落回它们张成的平面。` },
            { show: ["B", "AB", "ctrb"], note: String.raw`这个平面就是能控子空间：它包含 $B$，且 $A$ 把它映回自身。` },
            { show: ["B", "AB", "ctrb", "driven"], note: String.raw`从原点出发、加输入 $u=1$：轨迹始终贴在平面上（这里螺旋发散，因为能控块的特征值 $1\pm j$ 也不稳定，但可以用反馈移走）。`, ms: 4800 },
            { show: ["ctrb", "w", "off"], note: String.raw`红色的 $w=[1\ 0\ 2]^T$ 垂直于平面：$w^TA=w^T$，$w^TB=0$，所以 $w^Tx$ 按 $e^{t}$ 增长，与 $u$ 无关。这就是不能控的模态 $1$。`, ms: 4800 }
          ]
        }
      }
    }
  ]
});
