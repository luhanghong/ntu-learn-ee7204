/* EE7204 Exam Trainer problem: Lecture 4a (Chapter 3 deck) Example 3.2 (Part I, Prof. Xie Lihua,
   School of EEE). Source: ../01-lecture-notes/03-solution-of-state-space-equations/lecture-04a-solution-of-state-space-equations.md
   (Pages 6 and 7; the same example is Example 4.2 of lecture-04-state-space-solutions.md); answers as on
   chapter-03-solution-of-state-space-equations.html#m-jor, re-verified with exact arithmetic. */
TRAINER.add({
  id: "l04a-ex3-2",
  slot: "q1",
  order: 60,
  part: "I",
  level: "core",
  levelWhy: String.raw`期末 Q1 求变换那一问的"diagonal"分支：三份期末都要求变换并计算 $e^{At}=Qe^{Jt}Q^{-1}$；Prof. Xie（Week 4）：求 $e^{At}$ 是第 3 章的考试重点。`,
  levelRef: "exam-focus.html#s-q1",
  title: String.raw`$e^{At}$ by diagonalization, three distinct eigenvalues`,
  titleZh: String.raw`三个不同特征值：对角化求 $e^{At}$`,
  source: {
    kind: "lecture", label: "Lecture 4a Example 3.2", short: "L4a Ex 3.2",
    ref: "../../01-lecture-notes/03-solution-of-state-space-equations/lecture-04a-solution-of-state-space-equations.md"
  },
  statement: String.raw`<p>Consider the LTI system</p>
$$\dot x=\bm{2 & -1 & -1\\ 0 & -1 & 0\\ 0 & 2 & 1}x+\bm{7\\ 2\\ 3}u.$$
<p>Find $e^{At}$ through the eigenvalues and eigenvectors of $A$, $A=P\Sigma P^{-1}$.</p>`,
  idea: String.raw`<p><mark>三个特征值互不相同，一定能对角化</mark>，不用数秩、不用广义特征向量：三个特征向量组成 $P$，$e^{At}=Pe^{\Sigma t}P^{-1}$。</p>`,
  route: [
    String.raw`沿第一列展开：$(\lambda-2)(\lambda+1)(\lambda-1)$`,
    String.raw`三个单根：各解一次 $(A-\lambda_iI)v_i=0$`,
    String.raw`$P=[v_1\ v_2\ v_3]$，求 $P^{-1}$`,
    String.raw`先算 $e^{\Sigma t}P^{-1}$（按行缩放），再左乘 $P$`
  ],
  time: String.raw`讲义例题没有分值；相当于期末 Q1 求变换和 $e^{At}$ 的一问，对角情形约 18 分钟。`,
  notes: [
    String.raw`讲义 4a 把特征向量矩阵记作 $P$（$A=P\Sigma P^{-1}$），Lecture 4 的同一例题（Example 4.2）记作 $T$；两者作用相同。等价变换一节的 $\bar x=Px$ 中 $P=T^{-1}$，不要混淆。`,
    String.raw`题中给出的 $B=[7\ 2\ 3]^T$ 在本例中没有用到，讲义只求 $e^{At}$。`
  ],
  kps: ["charpoly", "geo-mult", "similarity", "q1-inv3", "eJt", "eAt"],
  steps: [
    {
      id: "s1", method: "m1", must: true,
      title: "Eigenvalues",
      short: "特征值 $2,1,-1$",
      math: String.raw`$$|\lambda I-A|=\begin{vmatrix}\lambda-2 & 1 & 1\\ 0 & \lambda+1 & 0\\ 0 & -2 & \lambda-1\end{vmatrix}=(\lambda-2)(\lambda+1)(\lambda-1)$$
$$\lambda_1=2,\qquad \lambda_2=1,\qquad \lambda_3=-1$$`,
      why: String.raw`<p>第一列只有 $\lambda-2$ 非零，<mark>沿第一列展开</mark>，剩下的 $2\times2$ 子式又是下三角，直接乘对角元。</p>`,
      deep: String.raw`$$|\lambda I-A|=(\lambda-2)\begin{vmatrix}\lambda+1 & 0\\ -2 & \lambda-1\end{vmatrix}=(\lambda-2)\big[(\lambda+1)(\lambda-1)-0\big]$$`,
      check: String.raw`<p>$\operatorname{tr}A=2-1+1=2=2+1-1$ ✓。</p>`,
      pre: ["det-expand"],
      kps: ["charpoly"]
    },
    {
      id: "s2", method: "m2",
      title: "Distinct eigenvalues: diagonalizable",
      short: "互异特征值：可对角化",
      math: String.raw`$$\lambda_1,\ \lambda_2,\ \lambda_3\ \text{distinct}\ \Rightarrow\ \text{three independent eigenvectors},\qquad A=P\Sigma P^{-1}$$`,
      why: String.raw`<p>不同特征值的特征向量线性无关，所以 <mark>$n$ 个互异特征值保证可对角化</mark>，这一步不需要求秩。</p>`,
      deep: String.raw`<p>每个单根的几何重数都是 1（至少 1，又不超过代数重数 1），三个加起来是 3，正好张成 $\mathbb R^3$。只有出现重根时，才需要用 $3-\rank(A-\lambda I)$ 判断。</p>`,
      kps: ["geo-mult"]
    },
    {
      id: "s3", method: "m3", must: true,
      title: "Eigenvectors",
      short: "三个特征向量",
      math: String.raw`$$v_1=\bm{1\\ 0\\ 0}\ (\lambda_1=2),\qquad v_2=\bm{1\\ 0\\ 1}\ (\lambda_2=1),\qquad v_3=\bm{0\\ 1\\ -1}\ (\lambda_3=-1)$$`,
      why: String.raw`<p>每个特征值解一次 $(A-\lambda_iI)v=0$。<mark>每求出一个就用 $Av=\lambda v$ 验一下</mark>，比最后返工便宜。</p>`,
      deep: String.raw`<p>$\lambda=2$：$A-2I=\bm{0&-1&-1\\0&-3&0\\0&2&-1}$，第 2 行 $b=0$，第 3 行 $c=0$，$a$ 自由：$v_1=e_1$。</p>
<p>$\lambda=1$：$A-I=\bm{1&-1&-1\\0&-2&0\\0&2&0}$，$b=0$，$a=c$：$v_2=[1\ 0\ 1]^T$。</p>
<p>$\lambda=-1$：$A+I=\bm{3&-1&-1\\0&0&0\\0&2&2}$，第 3 行 $b=-c$，第 1 行 $3a=b+c=0$：$v_3=[0\ 1\ -1]^T$。</p>`,
      check: String.raw`<p>$Av_2=[2-1,\ 0,\ 1]^T=v_2$ ✓；$Av_3=[-1+1,\ -1,\ 2-1]^T=-v_3$ ✓。</p>`,
      kps: ["charpoly"],
      anim: {
        type: "phase3d",
        title: String.raw`三个特征方向，三个模态`,
        params: {
          A: [[2, -1, -1], [0, -1, 0], [0, 2, 1]],
          range: 2, cam: [2.4, -2.4, 1.6],
          vecs: {
            v1: { v: [1, 0, 0], len: 1.2, tex: "v_1", color: "A", line: true },
            v2: { v: [1, 0, 1], len: 1.3, tex: "v_2", color: "B", line: true },
            v3: { v: [0, 1, -1], len: 1.3, tex: "v_3", color: "C", line: true }
          },
          trajs: {
            on1: { x0s: [[0.15, 0, 0]], T: 1.4, color: "A" },
            on2: { x0s: [[0.3, 0, 0.3]], T: 1.7, color: "B" },
            on3: { x0s: [[0, 1.6, -1.6]], T: 5, color: "C" },
            mixed: { x0s: [[0.05, 1.2, -1.0]], T: 2.4, color: "D" }
          },
          frames: [
            { show: ["v1", "v2", "v3"], note: String.raw`三个特征向量方向：$v_1$ 对应 $2$，$v_2$ 对应 $1$，$v_3$ 对应 $-1$。` },
            { show: ["v1", "v2", "v3", "on1", "on2", "on3"], note: String.raw`沿特征向量出发，状态留在那条直线上：$v_1$ 方向按 $e^{2t}$、$v_2$ 方向按 $e^{t}$ 增长，$v_3$ 方向按 $e^{-t}$ 衰减。`, ms: 4600 },
            { show: ["v1", "v2", "v3", "mixed"], note: String.raw`一般初值是三者的组合：$v_3$ 分量消失，增长最快的 $e^{2t}$ 最终主导，轨迹转向 $v_1$ 方向。`, ms: 4600 }
          ]
        }
      }
    },
    {
      id: "s4", method: "m4", result: true,
      title: String.raw`$P$, $P^{-1}$ and $\Sigma$`,
      short: "$P$、$P^{-1}$、$\\Sigma$",
      math: String.raw`$$P=\bm{1 & 1 & 0\\ 0 & 0 & 1\\ 0 & 1 & -1},\qquad P^{-1}=\bm{1 & -1 & -1\\ 0 & 1 & 1\\ 0 & 1 & 0},\qquad \Sigma=\diag\{2,\,1,\,-1\}$$`,
      why: String.raw`<p>$P$ 的列按特征值的顺序排，$\Sigma$ 的对角元顺序必须一致。<mark>$P^{-1}$ 用解方程 $P\bar x=x$ 最快</mark>。</p>`,
      deep: String.raw`<p>解 $x=P\bar x$：第 2 行 $\bar x_3=x_2$；第 3 行 $\bar x_2-\bar x_3=x_3$，得 $\bar x_2=x_2+x_3$；第 1 行 $\bar x_1+\bar x_2=x_1$，得 $\bar x_1=x_1-x_2-x_3$。三行系数 $[1\ -1\ -1]$、$[0\ 1\ 1]$、$[0\ 1\ 0]$ 就是 $P^{-1}$。</p>`,
      check: String.raw`<p>$PP^{-1}$ 第 3 行乘第 2 列：$0\cdot(-1)+1\cdot1+(-1)\cdot1=0$ ✓；$\det P=-1$。</p>`,
      pre: ["det-expand"],
      kps: ["similarity", "q1-inv3"]
    },
    {
      id: "s5", method: "m5",
      title: String.raw`$e^{\Sigma t}$`,
      short: "$e^{\\Sigma t}$",
      math: String.raw`$$e^{\Sigma t}=\bm{e^{2t} & 0 & 0\\ 0 & e^{t} & 0\\ 0 & 0 & e^{-t}}$$`,
      why: String.raw`<p>对角矩阵：<mark>每个对角元分别取指数</mark>。</p>`,
      deep: String.raw`<p>$\Sigma^k=\diag(2^k,1,(-1)^k)$，代入级数 $e^{\Sigma t}=\sum_k\frac{(\Sigma t)^k}{k!}$，每个对角元各自求和：$\sum_k\frac{(2t)^k}{k!}=e^{2t}$，$\sum_k\frac{t^k}{k!}=e^{t}$，$\sum_k\frac{(-t)^k}{k!}=e^{-t}$。顺序与 $P$ 的列顺序一致。</p>`,
      kps: ["eJt"]
    },
    {
      id: "s6", method: "m6", must: true, result: true,
      title: String.raw`$e^{At}=Pe^{\Sigma t}P^{-1}$`,
      short: "$e^{At}=Pe^{\\Sigma t}P^{-1}$",
      math: String.raw`$$e^{\Sigma t}P^{-1}=\bm{e^{2t} & -e^{2t} & -e^{2t}\\ 0 & e^{t} & e^{t}\\ 0 & e^{-t} & 0}$$
$$e^{At}=P\big(e^{\Sigma t}P^{-1}\big)=\bm{e^{2t} & -e^{2t}+e^{t} & -e^{2t}+e^{t}\\ 0 & e^{-t} & 0\\ 0 & e^{t}-e^{-t} & e^{t}}$$`,
      why: String.raw`<p><mark>对角阵左乘等于按行缩放</mark>：$e^{\Sigma t}P^{-1}$ 把 $P^{-1}$ 的第 $i$ 行乘上 $e^{\lambda_it}$，几乎不用计算；再左乘 $P$。</p>`,
      deep: String.raw`<p>$P$ 的第 1 行 $[1\ 1\ 0]$：第 1、2 行相加，得 $[e^{2t},\ -e^{2t}+e^t,\ -e^{2t}+e^t]$。第 2 行 $[0\ 0\ 1]$：取第 3 行 $[0,\ e^{-t},\ 0]$。第 3 行 $[0\ 1\ -1]$：第 2 行减第 3 行，得 $[0,\ e^t-e^{-t},\ e^t]$。</p>`,
      check: String.raw`<p>$t=0$ 得 $I$ ✓；$\frac{d}{dt}$ 在 $t=0$：$(1,2)$ 元 $-2+1=-1=a_{12}$ ✓，$(3,2)$ 元 $1+1=2=a_{32}$ ✓。</p>`,
      kps: ["eAt"],
      anim: {
        type: "derive",
        title: String.raw`先按行缩放，再左乘 $P$`,
        params: {
          frames: [
            { tex: String.raw`$$e^{\Sigma t}P^{-1}=\bm{\cA{e^{2t}}\cdot[1\ -1\ -1]\\ \cB{e^{t}}\cdot[0\ \ 1\ \ 1]\\ \cC{e^{-t}}\cdot[0\ \ 1\ \ 0]}=\bm{\cA{e^{2t}} & \cA{-e^{2t}} & \cA{-e^{2t}}\\ 0 & \cB{e^{t}} & \cB{e^{t}}\\ 0 & \cC{e^{-t}} & 0}$$`, note: String.raw`对角阵左乘：$P^{-1}$ 的第 $i$ 行乘 $e^{\lambda_it}$。` },
            { tex: String.raw`$$\text{row 1 of } P=[1\ 1\ 0]:\quad \cA{\text{row 1}}+\cB{\text{row 2}}=\big[\ e^{2t},\ -e^{2t}+e^{t},\ -e^{2t}+e^{t}\ \big]$$`, note: String.raw`$P$ 的每一行告诉你把 $e^{\Sigma t}P^{-1}$ 的哪几行加起来。` },
            { tex: String.raw`$$\text{row 2}=[0\ 0\ 1]:\ \cC{\text{row 3}}=\big[\ 0,\ e^{-t},\ 0\ \big],\qquad \text{row 3}=[0\ 1\ -1]:\ \cB{\text{row 2}}-\cC{\text{row 3}}=\big[\ 0,\ e^{t}-e^{-t},\ e^{t}\ \big]$$`, note: String.raw`第二、三行同理。` },
            { tex: String.raw`$$e^{At}=\bm{e^{2t} & -e^{2t}+e^{t} & -e^{2t}+e^{t}\\ 0 & e^{-t} & 0\\ 0 & e^{t}-e^{-t} & e^{t}}$$`, note: String.raw`结果与讲义一致；令 $t=0$ 得 $I$。` }
          ]
        }
      }
    }
  ]
});
