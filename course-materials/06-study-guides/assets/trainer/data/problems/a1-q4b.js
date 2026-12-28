/* EE7204 Exam Trainer problem: Assignment 1 Q4(b) (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../04-assignments/01-assignment-1/assignment-01.md (question text); self-written
   solution, every number checked with exact arithmetic. */
TRAINER.add({
  id: "a1-q4b",
  slot: "q2",
  order: 45,
  part: "I",
  level: "high",
  levelWhy: String.raw`方法与三份期末的 Q2 相同（能控性分解，2023-2024 Q2(b) 的做法），但 $4\times4$ 超出期末规模：Prof. Xie（Week 1）说考试的矩阵求逆最多到 $3\times3$。`,
  levelRef: "exam-focus.html#h-inverse",
  title: String.raw`Controllability of a 4th-order system and its Kalman canonical decomposition`,
  titleZh: String.raw`四阶系统的能控性与 Kalman 分解`,
  source: {
    kind: "assignment", label: "Assignment 1 Q4(b)", short: "A1 Q4(b)",
    ref: "../../04-assignments/01-assignment-1/assignment-01.md"
  },
  statement: String.raw`<p>Verify the controllability of the system:</p>
$$\dot x=\bm{5 & 1 & 1 & 1\\ 1 & 2 & 1 & 1\\ -2 & 0 & 2 & -2\\ -1 & -1 & -1 & 3}x+\bm{0\\ 1\\ -1\\ 1}u$$
<p>and find the Kalman canonical decomposition of the system.</p>`,
  idea: String.raw`<p><mark>从"输入碰不到什么"入手</mark>：找出与 $B$、$AB$ 都正交的行向量，它们张成的空间被 $A$ 映回自身，这就是不能控的部分。维数是 2，所以不用算 $A^2B$、$A^3B$ 就能下结论。</p>
<p>在这个空间里取左特征向量作新坐标，不能控块直接是对角阵；另外两个坐标取最简单的 $x_1$、$x_4$。</p>`,
  route: [
    String.raw`解 $wB=0$、$wAB=0$：二维空间，基 $p$、$q$`,
    String.raw`$pA=5p+q$、$qA=-3p+q$：对 $A$ 不变，$\rank\mathcal C=2$`,
    String.raw`空间内的左特征向量：$w_4=3p+q$、$w_2=p+q$`,
    String.raw`坐标 $z=(x_1,\,x_4,\,w_4x,\,w_2x)$，直接写出 $\dot z$`,
    String.raw`$\lambda(\bar A_{11})=\{2,4\}$，$\lambda(\bar A_{22})=\{4,2\}$：不可镇定`
  ],
  time: String.raw`作业题，按考试分值估计约 20 分钟。按坐标写方程，不需要求四阶逆矩阵。`,
  notes: [
    String.raw`作业题没有印分值。Kalman 分解不唯一：换一组坐标，$\bar A_{11}$、$\bar A_{12}$、$\bar A_{22}$ 的元素会变，零块和两块的特征值不变。`
  ],
  kps: ["q2-ctrb", "q2-invariant", "q2-pbh", "q2-coords", "q2-kalman", "q2-stab-detect"],
  steps: [
    {
      id: "s1", method: "n2", must: true,
      title: String.raw`Row vectors that annihilate $B$ and $AB$`,
      short: "$wB=0$、$wAB=0$",
      math: String.raw`$$AB=\bm{1\\ 2\\ -4\\ 3}:\qquad \begin{aligned}w_2-w_3+w_4&=0\\ w_1+2w_2-4w_3+3w_4&=0\end{aligned}$$
$$p=\bm{2 & 1 & 1 & 0},\qquad q=\bm{-1 & -1 & 0 & 1}$$`,
      why: String.raw`<p>两个方程、四个未知数，解空间二维。<mark>取 $(w_3,w_4)=(1,0)$ 和 $(0,1)$ 得到基 $p$、$q$</mark>。</p>`,
      deep: String.raw`<p>第一式 $w_2=w_3-w_4$，代入第二式 $w_1=-2w_2+4w_3-3w_4=2w_3-w_4$。</p>`,
      kps: ["q2-ctrb"]
    },
    {
      id: "s2", method: "n2", must: true, result: true,
      title: "The space is invariant, so the rank is 2",
      short: "$\\rank\\mathcal C=2$：不能控",
      math: String.raw`$$pA=\bm{9 & 4 & 5 & 1}=5p+q,\qquad qA=\bm{-7 & -4 & -3 & 1}=-3p+q$$
$$\Rightarrow\ pA^kB=qA^kB=0\ \ \forall k\ \Rightarrow\ \rank\mathcal C=4-2=2\lt4$$`,
      why: String.raw`<p>$pA$、$qA$ 还是 $p$、$q$ 的组合，<mark>所以不论再乘多少次 $A$，它们都与 $B$ 正交</mark>。$B$、$AB$ 线性无关，秩恰好是 2，不能控。</p>`,
      deep: String.raw`<p>$pA$：$2[5\ 1\ 1\ 1]+[1\ 2\ 1\ 1]+[-2\ 0\ 2\ {-2}]=[9\ 4\ 5\ 1]$，而 $5p+q=[10-1,\ 5-1,\ 5,\ 1]$。✓</p>
<p>$qA$：$-[5\ 1\ 1\ 1]-[1\ 2\ 1\ 1]+[-1\ {-1}\ {-1}\ 3]=[-7\ {-4}\ {-3}\ 1]$，而 $-3p+q=[-6-1,\ -3-1,\ -3,\ 1]$。✓</p>`,
      kps: ["q2-invariant", "q2-ctrb"]
    },
    {
      id: "s3", method: "n4", must: true,
      title: "Left eigenvectors inside that space",
      short: "$w_4$、$w_2$",
      math: String.raw`$$(c_1p+c_2q)A=(5c_1-3c_2)p+(c_1+c_2)q,\qquad \begin{vmatrix}s-5 & 3\\ -1 & s-1\end{vmatrix}=(s-2)(s-4)$$
$$w_4=3p+q=\bm{5 & 2 & 3 & 1},\qquad w_2=p+q=\bm{1 & 0 & 1 & 1}$$`,
      why: String.raw`<p>在二维空间里解 $2\times2$ 特征值问题。<mark>$w_4A=4w_4$、$w_2A=2w_2$，且都与 $B$ 正交</mark>：不能控的模态是 $4$ 和 $2$。</p>`,
      check: String.raw`<p>$w_2B=0-1+1=0$，$w_4B=2-3+1=0$。✓</p>`,
      kps: ["q2-pbh"]
    },
    {
      id: "s4", method: "n6", must: true,
      title: "New coordinates",
      short: "$z=Tx$",
      math: String.raw`$$z=\bm{x_1\\ x_4\\ w_4x\\ w_2x}=\bm{1 & 0 & 0 & 0\\ 0 & 0 & 0 & 1\\ 5 & 2 & 3 & 1\\ 1 & 0 & 1 & 1}x,\qquad \det T=2$$
$$x_3=-z_1-z_2+z_4,\qquad x_2=-z_1+z_2+\tfrac12z_3-\tfrac32z_4$$`,
      why: String.raw`<p>后两个坐标取 $w_4x$、$w_2x$，<mark>它们的方程自动解耦</mark>；前两个坐标任选，只要整体可逆，取现成的 $x_1$、$x_4$ 最省事。</p>`,
      deep: String.raw`<p>由 $z_4=x_1+x_3+x_4$ 得 $x_3$；再由 $z_3=5x_1+2x_2+3x_3+x_4$ 得 $2x_2=z_3-5z_1-3x_3-z_2=z_3-2z_1+2z_2-3z_4$。</p>`,
      kps: ["q2-coords"]
    },
    {
      id: "s5", method: "n7", must: true, result: true,
      title: "Kalman canonical decomposition",
      short: "分解结果",
      math: String.raw`$$\dot z=\left[\begin{array}{cc|cc}3 & 1 & \frac12 & -\frac12\\ 1 & 3 & -\frac12 & \frac12\\ \hline 0 & 0 & 4 & 0\\ 0 & 0 & 0 & 2\end{array}\right]z+\left[\begin{array}{c}0\\ 1\\ \hline 0\\ 0\end{array}\right]u$$`,
      why: String.raw`<p>前两行：把 $\dot x_1$、$\dot x_4$ 里的 $x_2,x_3$ 换成 $z$。后两行：$\dot z_3=w_4Ax=4z_3$，$\dot z_4=2z_4$。<mark>左下块为零，输入只进上半部分</mark>。</p>`,
      deep: String.raw`<p>$\dot z_1=5x_1+x_2+x_3+x_4=5z_1+\big(-z_1+z_2+\frac12z_3-\frac32z_4\big)+(-z_1-z_2+z_4)+z_2=3z_1+z_2+\frac12z_3-\frac12z_4$。</p>
<p>$\dot z_2=-x_1-x_2-x_3+3x_4+u=z_1+3z_2-\frac12z_3+\frac12z_4+u$。</p>`,
      check: String.raw`<p>上半块能控：$[\bar B_1\ \ \bar A_{11}\bar B_1]=\bm{0&1\\1&3}$，行列式 $-1$。✓</p>`,
      kps: ["q2-kalman", "q2-coords"]
    },
    {
      id: "s6", method: "n8", must: true, result: true,
      title: "Eigenvalues of the two blocks",
      short: "两块都是 $\\{2,4\\}$：不可镇定",
      math: String.raw`$$\bar A_{11}=\bm{3 & 1\\ 1 & 3}:\ \lambda=2,\,4,\qquad \bar A_{22}=\bm{4 & 0\\ 0 & 2}:\ \lambda=4,\,2$$
<p>The uncontrollable modes are unstable, so the system is not stabilizable.</p>`,
      why: String.raw`<p>$\bar A_{11}$ 对称，特征值 $3\pm1$。<mark>不能控块的 $4$ 和 $2$ 都不稳定</mark>，反馈动不了它们。</p>`,
      check: String.raw`<p>$\operatorname{tr}A=5+2+2+3=12=2+4+4+2$。✓</p>`,
      kps: ["q2-stab-detect", "q2-kalman"],
      anim: {
        type: "splane",
        title: String.raw`反馈只能移动能控的那一份`,
        params: {
          re: [-3, 5], im: [-1.5, 1.5],
          frames: [
            { poles: [[2, 0], [2, 0], [4, 0], [4, 0]], marks: [[2, 0, "x2"], [4, 0, "x2"]], note: String.raw`$A$ 的特征值：$2$ 和 $4$ 各两重，全在右半平面。` },
            { poles: [[2, 0], [2, 0, "new"], [4, 0], [4, 0, "new"]], marks: [[2, 0, "c + uc"], [4, 0, "c + uc"]], note: String.raw`每个特征值一份属于能控块 $\bar A_{11}$，一份属于不能控块 $\bar A_{22}$（蓝色）；两份重叠在同一点，下一帧反馈把能控的一份移开。` },
            { poles: [[-1, 0], [2, 0, "new"], [-2, 0], [4, 0, "new"]], marks: [[2, 0, "fixed"], [4, 0, "fixed"]], note: String.raw`状态反馈可以把能控的一份移到任意位置（例如 $-1$、$-2$），蓝色的 $2$、$4$ 纹丝不动：不可镇定。` }
          ]
        }
      }
    }
  ]
});
