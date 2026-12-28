/* EE7204 Exam Trainer problem: Lecture 6, Example 5.10 as printed (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../01-lecture-notes/05-controllability-and-observability/lecture-06-controllability-and-observability.md
   (pages 31 to 32); answer as on chapter-05-controllability-and-observability.html#pbh, re-verified
   with exact arithmetic. The id keeps the slide's own label 5.10. */
TRAINER.add({
  id: "l06-ex5-10",
  slot: "q2",
  order: 60,
  part: "I",
  level: "med",
  levelWhy: String.raw`PBH 判据三份期末都没有点名要求，但它是 Q2 里检验某个模态能否观测的工具；四阶、两路输出超出期末规模（期末 Q2 都是三阶单输出）。`,
  levelRef: "exam-focus.html#s-q2",
  title: String.raw`PBH observability test for a 4th-order, two-output system`,
  titleZh: String.raw`用 PBH 判据判断能观性（四阶）`,
  source: {
    kind: "lecture", label: "Lecture 6 Example 5.10", short: "L6 Ex 5.10",
    ref: "../../01-lecture-notes/05-controllability-and-observability/lecture-06-controllability-and-observability.md"
  },
  statement: String.raw`<p>Determine if the following system is observable using the PBH test.</p>
$$\dot x=\bm{0 & 1 & 0 & 0\\ 0 & 0 & -1 & 0\\ 0 & 0 & 0 & 1\\ 0 & 0 & 5 & 0}x,\qquad y=\bm{0 & 1 & 0 & -2\\ 1 & 0 & 1 & 0}x,\qquad n=4$$`,
  idea: String.raw`<p>PBH：<mark>对每个不同的特征值，检查 $\bm{\lambda I-A\\ C}$ 是否列满秩（秩 4）</mark>。$A$ 是分块上三角，特征值从两个对角块读出；在 $\pm\sqrt5$ 处不用做行化简，挑 4 行算一个 $4\times4$ 行列式即可。</p>`,
  route: [
    String.raw`分块上三角：$\lambda=0,\ 0,\ \pm\sqrt5$`,
    String.raw`$\lambda=0$：$6\times4$ 矩阵每列都有主元，秩 4`,
    String.raw`$\lambda=\pm\sqrt5$：$\lambda I-A$ 前 3 行加 $C$ 第 1 行，$\det=-11\lambda\ne0$`,
    String.raw`每个特征值处秩都是 4：能观`
  ],
  time: String.raw`按考试分值约 6 分，约 10 分钟。重特征值 $0$ 只需检验一次；$\pm\sqrt5$ 用同一个含 $\lambda$ 的行列式一次处理。`,
  notes: [
    String.raw`讲义把这个例子标为 "Example 5.10"（同一讲义里其余例子编号为 6.x）。讲义的第三个 PBH 矩阵标为 $\lambda_3$，但元素用的是 $\lambda_4=-\sqrt5$。`
  ],
  kps: ["q2-pbh", "q2-obsv"],
  steps: [
    {
      id: "s1", method: "n4",
      title: "Eigenvalues from the block structure",
      short: "$\\lambda=0,0,\\pm\\sqrt5$",
      math: String.raw`$$A=\left[\begin{array}{cc|cc}0 & 1 & 0 & 0\\ 0 & 0 & -1 & 0\\ \hline 0 & 0 & 0 & 1\\ 0 & 0 & 5 & 0\end{array}\right]:\quad \bm{0 & 1\\ 0 & 0}\to\lambda^2,\qquad \bm{0 & 1\\ 5 & 0}\to\lambda^2-5$$
$$\lambda_1=\lambda_2=0,\qquad \lambda_3=\sqrt5,\qquad \lambda_4=-\sqrt5$$`,
      why: String.raw`<p>左下块全为零：<mark>分块上三角矩阵的特征值就是两个对角块的特征值</mark>，不必展开 $4\times4$ 行列式。</p>`,
      deep: String.raw`<p>$\det(\lambda I-A)=\det(\lambda I-A_{11})\det(\lambda I-A_{22})$。$\begin{vmatrix}\lambda&-1\\0&\lambda\end{vmatrix}=\lambda^2$，$\begin{vmatrix}\lambda&-1\\-5&\lambda\end{vmatrix}=\lambda^2-5$。</p>`,
      kps: ["charpoly"],
      pre: ["det-expand"]
    },
    {
      id: "s2", method: "n4", must: true,
      title: String.raw`PBH at $\lambda=0$`,
      short: "$\\lambda=0$：秩 4",
      math: String.raw`$$\bm{0I-A\\ C}=\bm{0 & -1 & 0 & 0\\ 0 & 0 & 1 & 0\\ 0 & 0 & 0 & -1\\ 0 & 0 & -5 & 0\\ 0 & 1 & 0 & -2\\ 1 & 0 & 1 & 0},\qquad \rank=4$$`,
      why: String.raw`<p>第 1、2、3 行分别给出第 2、3、4 列的主元；<mark>第 1 列只有 $C$ 的第 2 行非零，由 $C$ 补上</mark>。四列各有主元，秩 4。</p>`,
      deep: String.raw`<p>$-A$ 本身的秩是 3（$\lambda=0$ 只有一个 Jordan 块，缺一个方向）：它的第 1 列全为零。能观的问题就是 $C$ 能否在第 1 列补出一个非零元：$C$ 的第 2 行 $[1\ 0\ 1\ 0]$ 可以。</p>
<p>重特征值 $0$ 只需检验一次：PBH 按不同的特征值检验。</p>`,
      kps: ["q2-pbh"],
      anim: {
        type: "derive",
        title: String.raw`在 $\lambda=0$ 处找主元`,
        params: {
          frames: [
            { tex: String.raw`$$\bm{0 & \cA{-1} & 0 & 0\\ 0 & 0 & \cA{1} & 0\\ 0 & 0 & 0 & \cA{-1}\\ 0 & 0 & -5 & 0}$$`, note: String.raw`$0I-A$：第 1、2、3 行给出第 2、3、4 列的主元，第 1 列全为零（秩 3）。` },
            { tex: String.raw`$$\bm{0 & \cA{-1} & 0 & 0\\ 0 & 0 & \cA{1} & 0\\ 0 & 0 & 0 & \cA{-1}\\ 0 & 0 & -5 & 0\\ \hdashline 0 & 1 & 0 & -2\\ \cC{1} & 0 & 1 & 0}$$`, note: String.raw`叠上 $C$：第 2 行 $[1\ 0\ 1\ 0]$ 在第 1 列给出主元（绿色）。` },
            { tex: String.raw`$$\rank\bm{0I-A\\ C}=4=n\quad\Rightarrow\quad \lambda=0\ \text{observable}$$`, note: String.raw`四列各有一个主元：模态 $0$ 能观。` }
          ]
        }
      }
    },
    {
      id: "s3", method: "n4", must: true,
      title: String.raw`PBH at $\lambda=\pm\sqrt5$`,
      short: "$\\pm\\sqrt5$：$\\det=-11\\lambda\\ne0$",
      math: String.raw`$$\det\bm{\lambda & -1 & 0 & 0\\ 0 & \lambda & 1 & 0\\ 0 & 0 & \lambda & -1\\ 0 & 1 & 0 & -2}=\lambda(-2\lambda^2-1)$$
$$\lambda^2=5:\quad \lambda(-11)=-11\lambda\ne0\ \Rightarrow\ \rank=4$$`,
      why: String.raw`<p>要证秩为 4，<mark>只需找到一个非零的 $4\times4$ 子式</mark>：取 $\lambda I-A$ 的前 3 行和 $C$ 的第 1 行。一个含 $\lambda$ 的行列式同时处理 $+\sqrt5$ 和 $-\sqrt5$。</p>`,
      deep: String.raw`<p>按第 1 列展开（只有 $\lambda$ 非零）：</p>
$$\lambda\begin{vmatrix}\lambda & 1 & 0\\ 0 & \lambda & -1\\ 1 & 0 & -2\end{vmatrix}=\lambda\Big[\lambda(-2\lambda-0)-1\cdot(0+1)+0\Big]=\lambda(-2\lambda^2-1)$$
<p>代入 $\lambda^2=5$：$-2\cdot5-1=-11$，所以子式为 $-11\lambda$，在 $\lambda=\pm\sqrt5$ 处不为零。</p>`,
      trap: String.raw`<p>$\lambda I-A$ 的第 4 行 $[0\ 0\ -5\ \lambda]$ 在 $\lambda^2=5$ 时与第 3 行成比例：别选它，否则得到零子式而误判。</p>`,
      kps: ["q2-pbh"],
      pre: ["det-expand"]
    },
    {
      id: "s4", method: "n4", result: true,
      title: "Conclusion",
      short: "能观",
      math: String.raw`$$\rank\bm{\lambda I-A\\ C}=4=n\ \ \text{at every eigenvalue}\ \Rightarrow\ \text{observable}$$`,
      why: String.raw`<p>PBH：<mark>所有特征值处都列满秩，系统能观</mark>。</p>`,
      check: String.raw`<p>秩判据交叉检验：$\mathcal O=[C;\ CA;\ CA^2;\ CA^3]$ 的秩也是 4。</p>`,
      kps: ["q2-pbh", "q2-obsv"]
    }
  ]
});
