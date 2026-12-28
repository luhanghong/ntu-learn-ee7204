/* EE7204 Exam Trainer problem: Assignment 2 Q1 (Part II, Prof. Su Rong, School of EEE).
   Source: ../04-assignments/02-assignment-2/assignment-02.md (question text); self-written
   solution, every number checked with exact arithmetic. */
TRAINER.add({
  id: "a2-q1",
  slot: "q3b",
  order: 40,
  part: "II",
  level: "high",
  levelWhy: String.raw`苏老师（Week 8, 1:20:16）：用初等行变换求 GCRD "frequently appear in the final exam"，并要求化到行 Hermite 形（Week 8, 1:14）；2023-2024 与 2024-2025 的 Q4 都要求判互质并给出互质分式（不互质时约去 GCRD）。`,
  levelRef: "exam-focus.html#h-gcrd",
  title: String.raw`Coprimeness, row Hermite form and GCRD, then column reducedness`,
  titleZh: String.raw`互质、行 Hermite 形与 GCRD、列既约`,
  source: {
    kind: "assignment", label: "Assignment 2 Q1", short: "A2 Q1",
    ref: "../../04-assignments/02-assignment-2/assignment-02.md"
  },
  statement: String.raw`<p>Given two polynomial matrices</p>
$$N(s)=\bm{s+2 & (s+2)^2\\ (s+2)(s+3) & (s+4)(s^2-4)}\ \text{and}\ D(s)=\bm{(s+2)^2 & s+2\\ s+2 & s^3+8}$$
<ol class="parts">
<li>(1) Determine whether $N(s)$ and $D(s)$ are coprime.</li>
<li>(2) Calculate a unimodular matrix $U(s)$ that can reduce the matrix $\bm{D(s)\\ N(s)}$ to a row Hermite form, and determine the greatest common right divisor of $N(s)$ and $D(s)$.</li>
<li>(3) Let $\hat N(s)$ and $\hat D(s)$ be coprime matrices derived from (2). Determine whether $\hat D(s)$ is column reduced. If not, find a unimodular matrix $U(s)$ to make it column reduced.</li>
</ol>`,
  idea: String.raw`<p><mark>$s^2-4$ 和 $s^3+8$ 都含 $s+2$，所以两个矩阵的每个元素都含 $s+2$</mark>：$(s+2)I_2$ 就是一个非幺模的公因子，按定义立刻不互质。</p>
<p>(2) 不按步骤机械消元，而是先找<b>几行的组合</b>使第一列为零、第二列次数最低：两个一次式 $4s-13$ 和 $-(7s+1)$ 就能凑出常数，$U$ 的各行也随之写出。</p>`,
  route: [
    String.raw`(1) $(s+2)I_2$ 是公因子，行列式不是常数：不互质`,
    String.raw`(2) 组合 $\alpha=r_4-r_1-r_2$、$\beta=r_1+r_2-(s+3)r_3$，第一列都为零`,
    String.raw`(2) $7\alpha+4\beta=[0\ \ {-95}]$，得到行 $[0\ 1]$，再得 $[1\ 0]$`,
    String.raw`(2) 两个零行补全 $U$，$\det U=-1$；$R=(s+2)I_2$`,
    String.raw`(3) 各列除以自己的最高次幂，$s\to\infty$ 的极限是 $I$：列既约`
  ],
  time: String.raw`作业题，没有分值。按期末 Q4 同类小问计：(1) 约 3 分钟，(2) 约 15 分钟，(3) 约 4 分钟。`,
  notes: [
    String.raw`题面只说 "coprime"，没说左右；$(s+2)I_2$ 与任何矩阵可交换，所以既是右公因子也是左公因子，两种意义下都不互质。`,
    String.raw`(3) 的 $U(s)$ 与 (2) 的 $U(s)$ 同名，是题面原样。`,
    String.raw`行 Hermite 形唯一，$U$ 不唯一：后两行可以互相加多项式倍数。核对时看 $U\bm{D\\ N}$ 和 $\det U$，不要逐元比较 $U$。`
  ],
  kps: ["q3b-factor", "q3b-coprime", "q3b-elementary", "q3b-gcrd", "q3b-hermite", "q3b-unimodular", "q3b-bezout-u", "q3b-colred"],
  steps: [
    {
      id: "s1", part: "(1)", method: "b1", must: true, result: true,
      title: "A common divisor that is not unimodular",
      short: "公因子 $(s+2)I_2$",
      math: String.raw`$$D=\hat D\,(s+2)I_2,\qquad N=\hat N\,(s+2)I_2$$
$$\hat D=\bm{s+2 & 1\\ 1 & s^2-2s+4},\qquad \hat N=\bm{1 & s+2\\ s+3 & (s+4)(s-2)}$$
<p>$\det\big[(s+2)I_2\big]=(s+2)^2$ is not a constant, so $N$ and $D$ are not coprime.</p>`,
      why: String.raw`<p>互质的定义：<mark>所有公因子都必须是幺模的</mark>。这里找到一个行列式含 $s$ 的公因子，一句话就能判定，不需要代入数值查秩。</p>`,
      deep: String.raw`<p>$s^3+8=(s+2)(s^2-2s+4)$，$(s+4)(s^2-4)=(s+2)(s+4)(s-2)$，其余元素的因子 $s+2$ 直接可见。</p>`,
      kps: ["q3b-factor", "q3b-coprime"]
    },
    {
      id: "s2", part: "(2)", method: "b2", must: true,
      title: "Two row combinations of degree one",
      short: "$\\alpha$、$\\beta$：第一列为零",
      math: String.raw`$$\bm{\hat D\\ \hat N}\ \text{has rows}\ r_1,\dots,r_4:\qquad \begin{aligned}\alpha&=r_4-r_1-r_2=\bm{0 & 4s-13}\\ \beta&=r_1+r_2-(s+3)r_3=\bm{0 & -7s-1}\end{aligned}$$`,
      why: String.raw`<p>第一列是 $s+2,\ 1,\ 1,\ s+3$。<mark>前两行之和正好等于第四行的第一个元素 $s+3$</mark>，相减既清零第一列，又让第二列的 $s^2$ 抵消，直接降到一次。</p>`,
      deep: String.raw`<p>第二列：$r_4-r_1-r_2$ 给 $s^2+2s-8-1-(s^2-2s+4)=4s-13$；$r_1+r_2-(s+3)r_3$ 给 $1+s^2-2s+4-(s+3)(s+2)=-7s-1$。</p>
<p>行的公因子 $s+2$ 先放在一边：同一个 $U$ 也化简 $\bm{D\\ N}$。</p>`,
      pre: ["q3b-elementary"],
      kps: ["q3b-elementary"]
    },
    {
      id: "s3", part: "(2)", method: "b3", must: true,
      title: "Reach the two unit rows",
      short: "得到 $[0\\ 1]$ 和 $[1\\ 0]$",
      math: String.raw`$$7\alpha+4\beta=\bm{0 & -95}\ \Rightarrow\ g_2:=-\tfrac{1}{95}(7\alpha+4\beta)=\bm{0 & 1}$$
$$g_1:=r_3-(s+2)g_2=\bm{1 & 0}$$`,
      why: String.raw`<p>两个一次式的 $s$ 系数是 $4$ 和 $-7$，<mark>交叉相乘再相加就消掉 $s$，剩常数</mark>。有了 $[0\ 1]$，用它清掉 $r_3=[1\ \ s+2]$ 的第二个元素。</p>`,
      deep: String.raw`<p>展开成原始行：$7\alpha+4\beta=-3r_1-3r_2-4(s+3)r_3+7r_4$，所以 $g_2=\frac{1}{95}\big[3r_1+3r_2+(4s+12)r_3-7r_4\big]$。</p>`,
      trap: String.raw`<p>一行只能乘非零<b>常数</b>；多项式倍数只能加到别的行上。这里的 $7$、$4$、$-\frac1{95}$ 都是常数。</p>`,
      kps: ["q3b-gcrd", "q3b-bezout-u"]
    },
    {
      id: "s4", part: "(2)", method: "b4",
      title: String.raw`Two zero rows complete $U(s)$`,
      short: "零行补全 $U$",
      math: String.raw`$$g_3:=(7s+1)\alpha+(4s-13)\beta=\bm{0 & 0}$$
$$g_4:=r_1-(s+2)r_3+(s^2+4s+3)g_2+\tfrac{s}{95}g_3=\bm{0 & 0}$$`,
      why: String.raw`<p>$\alpha$、$\beta$ 各乘对方的第二个元素再合并，得到零行；$r_1$ 也要用掉，否则 $U$ 不可逆。<mark>最后加 $\frac{s}{95}g_3$ 只是为了消掉三次项</mark>，让 $U$ 的次数更低。</p>`,
      deep: String.raw`<p>$r_1-(s+2)r_3=[0\ \ 1-(s+2)^2]=[0\ \ {-(s^2+4s+3)}]$，加上 $(s^2+4s+3)g_2$ 得零。</p>
<p>可逆性：$r_3,\alpha,\beta,r_1$ 可以还原出全部四行；$(\alpha,\beta)\to(g_2,g_3)$ 的系数矩阵 $\bm{-\frac{7}{95}&-\frac{4}{95}\\ 7s+1&4s-13}$ 行列式为 1。</p>`,
      kps: ["q3b-unimodular"]
    },
    {
      id: "s5", part: "(2)", method: "b4", must: true, result: true,
      title: String.raw`$U(s)$`,
      short: "$U$，$\\det U=-1$",
      math: String.raw`$$U(s)=\bm{-\frac{3(s+2)}{95} & -\frac{3(s+2)}{95} & 1-\frac{4(s+2)(s+3)}{95} & \frac{7(s+2)}{95}\\[4pt] \frac{3}{95} & \frac{3}{95} & \frac{4(s+3)}{95} & -\frac{7}{95}\\[4pt] -(3s+14) & -(3s+14) & -4s^2+s+39 & 7s+1\\[4pt] \frac{104-2s}{95} & \frac{9-2s}{95} & \frac{29s^2+4s-154}{95} & -\frac{27s+21}{95}}$$
$$\det U=-1\ \Rightarrow\ \text{unimodular}$$`,
      why: String.raw`<p>四行依次是 $g_1,g_2,g_3,g_4$ 用 $r_1,\dots,r_4$ 表示时的系数。<mark>行列式是非零常数</mark>，所以 $U$ 幺模。</p>`,
      check: String.raw`<p>第 4 行乘第一列：$(104-2s)(s+2)+(9-2s)+(29s^2+4s-154)-(27s+21)(s+3)=0$。✓</p>`,
      kps: ["q3b-unimodular"]
    },
    {
      id: "s6", part: "(2)", method: "b3", must: true, result: true,
      title: "Row Hermite form and the GCRD",
      short: "GCRD $R=(s+2)I_2$",
      math: String.raw`$$U\bm{\hat D\\ \hat N}=\bm{I_2\\ 0}\ \Rightarrow\ U\bm{D\\ N}=\bm{s+2 & 0\\ 0 & s+2\\ 0 & 0\\ 0 & 0},\qquad R(s)=(s+2)I_2$$`,
      why: String.raw`<p>乘回公因子 $s+2$。<mark>对角元首一、上方为零</mark>，是行 Hermite 形，上面的 $2\times2$ 块就是 GCRD。</p>`,
      deep: String.raw`<p>$U$ 的前两行还给出 Bezout 恒等式：左边两列记为 $X$，右边两列记为 $Y$，则 $X\hat D+Y\hat N=I_2$。</p>`,
      kps: ["q3b-gcrd", "q3b-hermite", "q3b-bezout-u"]
    },
    {
      id: "s7", part: "(3)", method: "b7", must: true, result: true,
      title: String.raw`$\hat D$ is column reduced`,
      short: "列既约：是",
      math: String.raw`$$\hat D(s)\bm{s^{-1} & 0\\ 0 & s^{-2}}=\bm{1+\frac2s & \frac1{s^2}\\[3pt] \frac1s & 1-\frac2s+\frac4{s^2}}\ \xrightarrow{\ s\to\infty\ }\ I_2$$
$$\det I_2\ne0\ \Rightarrow\ \hat D\ \text{is column reduced; no further } U(s)\ \text{is needed}$$`,
      why: String.raw`<p>每列除以自己的最高次幂，极限就是 $\hat D_{hc}$。<mark>极限矩阵可逆，等价于列既约</mark>。</p>`,
      check: String.raw`<p>$\det\hat D=(s^3+8)-1=s^3+7$，次数 $3=1+2$。✓</p>`,
      trap: String.raw`<p>每一<b>列</b>用自己的最高次数，不是全矩阵的最高次数。</p>`,
      kps: ["q3b-colred"]
    }
  ]
});
