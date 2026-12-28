/* EE7204 Exam Trainer problem: Lecture 6 Example 6.11 (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../01-lecture-notes/05-controllability-and-observability/lecture-06-controllability-and-observability.md
   (pages 46 to 47); answer as on chapter-05-controllability-and-observability.html#kalman, re-verified
   with exact arithmetic. */
TRAINER.add({
  id: "l06-ex6-11",
  slot: "q2",
  order: 80,
  part: "I",
  level: "core",
  levelWhy: String.raw`能观性分解是 2024-2025 Q2(b) 和 2025-2026 Q2(b) 的实际做法（系统能控时 Kalman 分解就是它）；Prof. Xie（Week 7）把两种分解列入考试要点。`,
  levelRef: "exam-focus.html#s-q2",
  title: String.raw`Observable decomposition and detectability`,
  titleZh: String.raw`能观性分解与可检测`,
  source: {
    kind: "lecture", label: "Lecture 6 Example 6.11", short: "L6 Ex 6.11",
    ref: "../../01-lecture-notes/05-controllability-and-observability/lecture-06-controllability-and-observability.md"
  },
  statement: String.raw`$$\dot x=\bm{-2 & 0 & 0\\ 1 & -2 & 0\\ 0 & 0 & -2}x+\bm{0 & 1\\ 1 & 0\\ 0 & 1}u,\qquad y=\bm{1 & 0 & 1}x$$
<p>Show that the system is not observable and find its observable decomposition with $T$ built from the independent rows of $\mathcal O$. Is the system detectable? What is its transfer function?</p>`,
  idea: String.raw`<p><mark>$CA=-2C$：$C$ 是 $A$ 的左特征向量</mark>，所以 $\mathcal O$ 的每一行都是 $C$ 的倍数，秩只有 1。输出只看得到 $x_1+x_3$ 这一个组合。</p>
<p>能观性分解是对偶的做法：$T$ 的第一行取 $C$，再补两行单位行向量；$\bar A=TAT^{-1}$ 的右上块为零、$\bar C=[\bar C_1\ 0]$。</p>`,
  route: [
    String.raw`$CA=-2C$，$CA^2=4C$：$\rank\mathcal O=1$`,
    String.raw`$T=[C;\ e_2^T;\ e_3^T]$，$T^{-1}$`,
    String.raw`$\bar A=TAT^{-1}$、$\bar B=TB$、$\bar C=CT^{-1}=[1\ 0\ 0]$`,
    String.raw`不能观块的特征值 $-2,-2$：可检测`,
    String.raw`$G(s)=\bar C_1(sI-\bar A_{11})^{-1}\bar B_1=[0\ \ \frac{2}{s+2}]$`
  ],
  time: String.raw`按考试分值约 8 分，约 15 分钟。$T$ 是上三角加一个 1，逆矩阵只需把 1 变号。`,
  notes: [
    String.raw`讲义只给出分解，没有问可检测和 $G(s)$；这两问按章节页补充。`
  ],
  kps: ["q2-obsv", "q2-obsv-decomp", "q2-kalman", "q2-stab-detect", "tf"],
  steps: [
    {
      id: "s1", method: "n3", must: true,
      title: "Observability matrix",
      short: "$\\rank\\mathcal O=1$",
      math: String.raw`$$CA=\bm{-2 & 0 & -2}=-2C,\qquad CA^2=(CA)A=4C$$
$$\mathcal O=\bm{1 & 0 & 1\\ -2 & 0 & -2\\ 4 & 0 & 4},\qquad \rank\mathcal O=1<3$$`,
      why: String.raw`<p><mark>每一行都是 $C$ 的倍数</mark>：$y$、$\dot y$、$\ddot y$ 都只含 $x_1+x_3$，其他两个方向看不见。</p>`,
      deep: String.raw`<p>$CA=\text{row}_1(A)+\text{row}_3(A)=[-2\ 0\ 0]+[0\ 0\ -2]=[-2\ 0\ -2]$。一旦 $CA=-2C$，就有 $CA^k=(-2)^kC$，不必再算。</p>`,
      kps: ["q2-obsv"]
    },
    {
      id: "s2", method: "n9", must: true,
      title: "Build T from the rows",
      short: "$T=[C;\\ e_2^T;\\ e_3^T]$",
      math: String.raw`$$T=\bm{1 & 0 & 1\\ 0 & 1 & 0\\ 0 & 0 & 1},\qquad T^{-1}=\bm{1 & 0 & -1\\ 0 & 1 & 0\\ 0 & 0 & 1},\qquad z=Tx$$`,
      why: String.raw`<p>能观性分解：<mark>$T$ 的前 $k_2=1$ 行取 $\mathcal O$ 的无关行（就是 $C$），其余行任意补全</mark>使 $T$ 可逆。</p>`,
      deep: String.raw`<p>新坐标 $z_1=x_1+x_3=y$，$z_2=x_2$，$z_3=x_3$。反解：$x_1=z_1-z_3$，$x_2=z_2$，$x_3=z_3$，系数按行排就是 $T^{-1}$。</p>`,
      trap: String.raw`<p>能观性分解是行进 $T$；能控性分解才是列进 $T^{-1}$。讲义 Example 6.8 写成 $T^{-1}AT$，只是因为那个交换矩阵满足 $T=T^{-1}$。</p>`,
      kps: ["q2-obsv-decomp"]
    },
    {
      id: "s3", method: "n9", must: true, result: true,
      title: "Decomposed system",
      short: "$\\bar A$、$\\bar B$、$\\bar C$",
      math: String.raw`$$\bar A=TAT^{-1}=\left[\begin{array}{c|cc}-2 & 0 & 0\\ \hline 1 & -2 & -1\\ 0 & 0 & -2\end{array}\right],\quad \bar B=TB=\left[\begin{array}{cc}0 & 2\\ \hline 1 & 0\\ 0 & 1\end{array}\right],\quad \bar C=CT^{-1}=\left[\begin{array}{c|cc}1 & 0 & 0\end{array}\right]$$`,
      why: String.raw`<p><mark>右上块为 0、$\bar C$ 只有第一个元素</mark>：$z_2$、$z_3$ 既不进入 $z_1$ 的方程，也不进入输出，它们就是不能观的部分。</p>`,
      deep: String.raw`<p>逐个坐标求导：</p>
$$\dot z_1=\dot x_1+\dot x_3=(-2x_1+u_2)+(-2x_3+u_2)=-2z_1+2u_2$$
$$\dot z_2=\dot x_2=x_1-2x_2+u_1=z_1-2z_2-z_3+u_1,\qquad \dot z_3=\dot x_3=-2z_3+u_2$$
<p>$y=z_1$。</p>`,
      check: String.raw`<p>$\det(sI-\bar A)=(s+2)\cdot(s+2)^2=(s+2)^3$，与 $A$ 相同。✓</p>`,
      kps: ["q2-obsv-decomp", "q2-kalman"],
      anim: {
        type: "phase3d",
        title: String.raw`不能观子空间：平面 $x_1+x_3=0$`,
        params: {
          A: [[-2, 0, 0], [1, -2, 0], [0, 0, -2]],
          range: 1.6, cam: [2.5, 2.2, 1.4],
          vecs: {
            e2: { v: [0, 1, 0], len: 1.1, tex: "e_2", color: "A" },
            v: { v: [1, 0, -1], len: 1.1, tex: "v", color: "D" },
            c: { v: [1, 0, 1], len: 1.1, tex: "C^T", color: "C", line: true }
          },
          planes: { ker: { span: ["e2", "v"], color: "A", tex: "Cx=0" } },
          trajs: {
            hidden: { x0s: [[0.9, 0.6, -0.9], [-0.7, -0.8, 0.7]], T: 3, color: "A" },
            seen: { x0s: [[0.8, -0.6, 0.8]], T: 3, color: "C" }
          },
          frames: [
            { show: ["e2", "v", "ker", "c"], note: String.raw`平面 $x_1+x_3=0$ 是 $\ker\mathcal O$：$A$ 把它映回自身（$Ae_2=-2e_2$，$Av=[-2\ 1\ 2]^T$ 仍在平面里）。绿色是法向 $C^T$。` },
            { show: ["e2", "v", "ker", "hidden"], note: String.raw`从平面内出发（$u=0$）：轨迹永远留在平面里，$y=x_1+x_3\equiv0$。输出完全看不见。`, ms: 4400 },
            { show: ["ker", "c", "seen"], note: String.raw`从平面外出发：$y(t)=y(0)e^{-2t}$，输出只看到沿 $C^T$ 方向的那一份。三个模态都是 $-2$，一切都衰减：可检测。`, ms: 4400 }
          ]
        }
      }
    },
    {
      id: "s4", method: "n8", must: true, result: true,
      title: "Detectable",
      short: "不能观模态 $-2,-2$：可检测",
      math: String.raw`$$\bar A_{22}=\bm{-2 & -1\\ 0 & -2},\qquad \lambda(\bar A_{22})=-2,\ -2<0\ \Rightarrow\ \text{detectable}$$`,
      why: String.raw`<p>可检测 $\iff$ <mark>不能观块稳定</mark>。两个不能观模态都在 $-2$，会自己衰减。</p>`,
      deep: String.raw`<p>$\bar A_{22}$ 是上三角，特征值就是对角元。事实上 $A$ 的三个特征值都是 $-2$，系统本身渐近稳定，自然可检测。</p>`,
      kps: ["q2-stab-detect"]
    },
    {
      id: "s5", method: "n10", result: true,
      title: "Transfer function from the observable part",
      short: "$G(s)=[0\\ \\ \\frac{2}{s+2}]$",
      math: String.raw`$$\dot z_1=-2z_1+\bm{0 & 2}u,\quad y=z_1\qquad\Rightarrow\qquad G(s)=\bm{0 & \dfrac{2}{s+2}}$$`,
      why: String.raw`<p><mark>传递函数只由能观部分决定</mark>：一阶就够了。$u_1$ 只推动看不见的 $z_2$，所以第一列为 0。</p>`,
      deep: String.raw`<p>用原方程验证：$y=x_1+x_3$，而 $\dot x_1=-2x_1+u_2$、$\dot x_3=-2x_3+u_2$，相加得 $\dot y=-2y+2u_2$，即 $\hat y=\frac{2}{s+2}\hat u_2$；$u_1$ 只进入 $\dot x_2$，而 $x_2$ 不进入 $y$。</p>`,
      check: String.raw`<p>在 $s=1$ 处直接算 $C(I-A)^{-1}B=[0\ \ \frac23]$。✓</p>`,
      kps: ["q2-kalman", "tf"]
    }
  ]
});
