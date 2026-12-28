/* EE7204 Exam Trainer problem: Final 2023-2024 Q3(b) (Part II, Prof. Su Rong, School of EEE).
   Source: ../05-past-exam-papers/ay2023-2024-sem1/exam-ay2023-2024-sem1.md (question text);
   solution as on past-exam-ay2023-2024-sem1.html#q3, re-verified with exact arithmetic
   (tmp/exam-trainer/verify/ay2324-q3b.js). */
TRAINER.add({
  id: "ay2324-q3b",
  slot: "q3b",
  order: 30,
  part: "II",
  level: "high",
  levelWhy: String.raw`三份期末的 Q3(b) 各考一个多项式矩阵性质，秩与降秩点是 2023-2024 的那一种；苏老师（Week 8, 1:35:42）：判断降秩先查子式，不行再用初等变换。`,
  levelRef: "exam-focus.html#p-q3b",
  title: String.raw`Rank of a $3\times2$ polynomial matrix and the values of $s$ that reduce it`,
  titleZh: String.raw`$3\times2$ 多项式矩阵的秩与降秩点`,
  source: {
    kind: "final", label: "Final 2023-2024 Q3(b)", short: "23/24 Q3(b)", marks: "10",
    ref: "../../05-past-exam-papers/ay2023-2024-sem1/exam-ay2023-2024-sem1.md"
  },
  statement: String.raw`<ol class="parts">
<li>(b) Given the following polynomial matrix
$$P(s)=\bm{s+1 & s+2\\ s^2+6s+9 & s^2+4s+3\\ s+3 & s^2+5s+6},$$
determine its rank and all possible value(s) of $s$ that could reduce its rank. <span class="m">10 marks</span></li>
</ol>`,
  idea: String.raw`<p><mark>"rank" 和 "values of $s$ that reduce its rank" 是两个问题</mark>：前者是 normal rank（对一般的 $s$），后者是让所有最高阶子式同时为零的 $s$，即子式的公共根。</p>
<p>$3\times2$ 矩阵的秩至多为 2；有三个 $2\times2$ 子式。先把元素分解：第 2、3 行都含 $s+3$，所以 $s=-3$ 是嫌疑点。</p>`,
  route: [
    String.raw`分解元素：第 2、3 行含因式 $s+3$`,
    String.raw`三个二阶子式，各自分解`,
    String.raw`有一个子式 $\not\equiv0$：$\rank P(s)=2$`,
    String.raw`公共根：只有 $s=-3$`,
    String.raw`$P(-3)$ 的秩为 1：答"秩 2，仅 $s=-3$ 降秩（降为 1）"`
  ],
  time: String.raw`10 分，约 18 分钟。三个子式的展开和分解约 10 分钟；分解得好，公共根一眼可见。`,
  notes: [
    String.raw`Q3 没有共享前言；(a) 是 Part I（Prof. Xie Lihua）的稳定性题，在 Q3(a) 槽位。`,
    String.raw`"rank" 指 normal rank（对几乎所有 $s$ 的秩）；降秩点要包括复数 $s$。本题 $m_{23}$ 的复根 $-2\pm j$ 不是公共根。`
  ],
  kps: ["q3b-factor", "q3b-rank"],
  steps: [
    {
      id: "s1", part: "(b)", method: "b1", must: true,
      title: "Factor every entry",
      short: "分解：$s+3$ 是嫌疑因子",
      math: String.raw`$$P(s)=\bm{s+1 & s+2\\ (s+3)^2 & (s+1)(s+3)\\ s+3 & (s+2)(s+3)}$$
<p>Rows 2 and 3 both contain the factor $s+3$.</p>`,
      why: String.raw`<p>第 2、3 行整行含 $s+3$：<mark>在 $s=-3$ 处这两行同时变成零行</mark>，秩最多剩 1。先分解，降秩点的候选就出来了；后面的子式计算也能提出公因式。</p>`,
      deep: String.raw`<p>$s^2+6s+9=(s+3)^2$（完全平方）；$s^2+4s+3=(s+1)(s+3)$；$s^2+5s+6=(s+2)(s+3)$。</p>
<p>第 1 行 $[s+1,\ s+2]$ 两个元素没有公共根，所以第 1 行永远不是零行。</p>`,
      kps: ["q3b-factor"]
    },
    {
      id: "s2", part: "(b)", method: "b5", must: true,
      title: String.raw`The three $2\times2$ minors`,
      short: "三个二阶子式",
      math: String.raw`$$\begin{aligned}m_{12}&=(s+1)^2(s+3)-(s+2)(s+3)^2=-(s+3)(3s+5)\\ m_{13}&=(s+1)(s+2)(s+3)-(s+2)(s+3)=s(s+2)(s+3)\\ m_{23}&=(s+3)^2(s+2)(s+3)-(s+1)(s+3)^2=(s+3)^2(s^2+4s+5)\end{aligned}$$`,
      why: String.raw`<p>$3\times2$ 矩阵的秩由三个 $2\times2$ 子式决定（下标表示取哪两行）。<mark>每个子式先提公因式再展开</mark>，结果直接是分解好的形式，根一眼读出。</p>`,
      deep: String.raw`<p>$m_{12}$：提出 $(s+3)$，</p>
$$(s+3)\big[(s+1)^2-(s+2)(s+3)\big]=(s+3)\big[s^2+2s+1-s^2-5s-6\big]=(s+3)(-3s-5)$$
<p>$m_{13}$：提出 $(s+2)(s+3)$，括号里是 $(s+1)-1=s$。</p>
<p>$m_{23}$：提出 $(s+3)^2$，括号里是 $(s+2)(s+3)-(s+1)=s^2+5s+6-s-1=s^2+4s+5=(s+2)^2+1$，根是 $-2\pm j$。</p>`,
      check: String.raw`<p>$s=0$：$P(0)=\bm{1&2\\9&3\\3&6}$，子式 $3-18=-15$、$6-6=0$、$54-9=45$；公式给出 $m_{12}(0)=-15$、$m_{13}(0)=0$、$m_{23}(0)=9\cdot5=45$。✓</p>`,
      pre: ["det-expand"],
      kps: ["q3b-rank"],
      anim: {
        type: "derive",
        title: String.raw`子式表：先提公因式`,
        params: {
          frames: [
            { tex: String.raw`$$m_{12}=\begin{vmatrix}s+1 & s+2\\ (s+3)^2 & (s+1)(s+3)\end{vmatrix}=\cA{(s+3)}\big[(s+1)^2-(s+2)(s+3)\big]$$`, note: String.raw`取第 1、2 行。两个乘积都含 $s+3$，先提出来。` },
            { tex: String.raw`$$m_{12}=(s+3)\big[s^2+2s+1-s^2-5s-6\big]=\cA{-(s+3)(3s+5)}$$`, note: String.raw`括号里 $s^2$ 抵消，剩 $-3s-5$。根：$-3$ 和 $-\frac53$。` },
            { tex: String.raw`$$m_{13}=\begin{vmatrix}s+1 & s+2\\ s+3 & (s+2)(s+3)\end{vmatrix}=(s+2)(s+3)\big[(s+1)-1\big]=\cA{s(s+2)(s+3)}$$`, note: String.raw`取第 1、3 行。根：$0$、$-2$、$-3$。` },
            { tex: String.raw`$$m_{23}=\begin{vmatrix}(s+3)^2 & (s+1)(s+3)\\ s+3 & (s+2)(s+3)\end{vmatrix}=(s+3)^2\big[(s+2)(s+3)-(s+1)\big]=\cA{(s+3)^2(s^2+4s+5)}$$`, note: String.raw`取第 2、3 行。$s^2+4s+5=(s+2)^2+1$，根：$-3$（二重）、$-2\pm j$。` },
            { tex: String.raw`$$\begin{array}{c|c} & \text{roots}\\ \hline m_{12} & \cA{-3},\ -\tfrac53\\ m_{13} & \cA{-3},\ 0,\ -2\\ m_{23} & \cA{-3},\ -3,\ -2\pm j\end{array}$$`, note: String.raw`列成表：只有 $-3$ 出现在每一行。这就是唯一的降秩点。` }
          ]
        }
      }
    },
    {
      id: "s3", part: "(b)", method: "b5", must: true, result: true,
      title: "Normal rank",
      short: "$\\rank P(s)=2$",
      math: String.raw`$$\rank P(s)\le\min(3,2)=2,\qquad m_{13}=s(s+2)(s+3)\not\equiv0\ \Rightarrow\ \rank P(s)=2$$`,
      why: String.raw`<p>多项式矩阵的秩 = <mark>不恒为零的子式的最高阶数</mark>。只要找到一个 $2\times2$ 子式不是零多项式，秩就是 2（列满秩）。</p>`,
      deep: String.raw`<p>"不恒为零"是对多项式而言：$m_{13}$ 在 $s=0$ 处取 0，但它不是零多项式，所以 normal rank 仍是 2。具体某一点 $s_0$ 的秩是另一回事，下一步处理。</p>`,
      kps: ["q3b-rank"]
    },
    {
      id: "s4", part: "(b)", method: "b5", must: true,
      title: "Common roots of the minors",
      short: "公共根：$s=-3$",
      math: String.raw`$$\{-3,-\tfrac53\}\cap\{0,-2,-3\}\cap\{-3,-2\pm j\}=\{-3\}$$`,
      why: String.raw`<p>在 $s_0$ 处秩小于 2，<mark>当且仅当三个子式在 $s_0$ 同时为零</mark>。所以取三组根的交集。</p>`,
      deep: String.raw`<p>省时的写法：从根最简单的 $m_{13}$ 出发，逐个代入 $m_{12}=-(s+3)(3s+5)$：</p>
$$m_{12}(0)=-3\cdot5=-15\ne0,\qquad m_{12}(-2)=-(1)(-1)=1\ne0,\qquad m_{12}(-3)=0$$
<p>只剩 $s=-3$，而 $m_{23}$ 含 $(s+3)^2$，在 $-3$ 处也为零。所以 $-3$ 是唯一的公共根。</p>`,
      trap: String.raw`<p>不能只看一个子式的根：$m_{13}$ 在 $0$、$-2$ 处为零，但那里 $m_{12}\ne0$，秩仍是 2。也不要漏掉复根：$m_{23}$ 的 $-2\pm j$ 要检查，它们不是公共根。</p>`,
      kps: ["q3b-rank"],
      anim: {
        type: "splane",
        title: String.raw`三个子式的根：只有 $-3$ 是公共的`,
        params: {
          re: [-4, 1], im: [-1.6, 1.6], label: "roots of the minors",
          frames: [
            { zeros: [[-3, 0], [-1.667, 0]], marks: [[-3, 1.2, "m12"], [-1.667, 0.4, "m12"]], note: String.raw`$m_{12}=-(s+3)(3s+5)$：根 $-3$、$-\frac53$。` },
            { zeros: [[-3, 0], [-1.667, 0], [0, 0], [-2, 0]], marks: [[-3, 1.2, "m12, m13"], [-1.667, 0.4, "m12"], [0, 0.4, "m13"], [-2, 0.4, "m13"]], note: String.raw`加上 $m_{13}=s(s+2)(s+3)$：根 $0$、$-2$、$-3$。与 $m_{12}$ 共有的只有 $-3$。` },
            { zeros: [[-3, 0], [-1.667, 0], [0, 0], [-2, 0], [-2, 1], [-2, -1]], marks: [[-3, 1.2, "m12, m13, m23"], [-1.667, 0.4, "m12"], [0, 0.4, "m13"], [-2, 0.4, "m13"], [-2, 1, "m23"], [-2, -1, "m23"]], note: String.raw`加上 $m_{23}=(s+3)^2(s^2+4s+5)$：根 $-3$（二重）和复根 $-2\pm j$。复根不与其他子式共有。` },
            { zeros: [[-3, 0]], marks: [[-3, 0.4, "s = -3"]], note: String.raw`三个子式唯一的公共根：$s=-3$。只有这一点使 $P(s)$ 降秩。` }
          ]
        }
      }
    },
    {
      id: "s5", part: "(b)", method: "b5",
      title: String.raw`The rank at $s=-3$`,
      short: "$\\rank P(-3)=1$",
      math: String.raw`$$P(-3)=\bm{-2 & -1\\ 0 & 0\\ 0 & 0},\qquad \rank P(-3)=1$$`,
      why: String.raw`<p>题目问"reduce its rank"，最好写出<mark>降到多少</mark>：代入后第 2、3 行是零行，第 1 行不为零，秩为 1。</p>`,
      deep: String.raw`<p>第 1 行：$(-3)+1=-2$，$(-3)+2=-1$。第 2、3 行每个元素都含 $s+3$，代入 $-3$ 全为零。所以秩从 2 降到 1，而不是 0。</p>`,
      kps: ["q3b-rank"]
    },
    {
      id: "s6", part: "(b)", method: "b5", must: true, result: true,
      title: "Answer",
      short: "答：秩 2，仅 $s=-3$",
      math: String.raw`$$\rank P(s)=2;\qquad \text{the rank drops only at } s=-3\ \ (\text{to } 1)$$`,
      why: String.raw`<p>两部分都要答：<mark>normal rank 是 2；唯一的降秩点是 $s=-3$</mark>（降为 1）。理由是三个子式的分解式和它们唯一的公共根。</p>`,
      deep: String.raw`<p>和 Q4 的互质检验是同一件事：如果把 $P$ 看成 $\bm{D\\ N}$，$s=-3$ 处降秩就说明 $N$、$D$ 不右互质，GCRD 的行列式含因子 $s+3$。</p>`,
      kps: ["q3b-rank", "q3b-coprime"]
    }
  ]
});
