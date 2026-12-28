/* EE7204 Exam Trainer problem: Final 2024-2025 Q3(b) (Part II, Prof. Su Rong, School of EEE).
   Source: ../05-past-exam-papers/ay2024-2025-sem1/exam-ay2024-2025-sem1.md (question text);
   solution as on past-exam-ay2024-2025-sem1.html#q3 and in Prof. Su's Week 11 handwriting (0:14 to 0:16),
   re-verified with exact arithmetic (tmp/exam-trainer/verify/ay2425-q3b.js). */
TRAINER.add({
  id: "ay2425-q3b",
  slot: "q3b",
  order: 20,
  part: "II",
  level: "high",
  levelWhy: String.raw`三份期末的 Q3(b) 各考一个多项式矩阵性质，幺模化简是 2024-2025 的那一种；苏老师在 Week 11（0:14）把它当复习题讲，Week 13（0:32）又展示了一次。`,
  levelRef: "exam-focus.html#p-q3b",
  title: String.raw`A unimodular $U(s)$ with $U(s)P(s)$ diagonal`,
  titleZh: String.raw`幺模 $U(s)$ 使 $U(s)P(s)$ 为对角阵`,
  source: {
    kind: "final", label: "Final 2024-2025 Q3(b)", short: "24/25 Q3(b)", marks: "10",
    ref: "../../05-past-exam-papers/ay2024-2025-sem1/exam-ay2024-2025-sem1.md"
  },
  badges: [{ kind: "class", text: "苏老师课上讲过：Week 11, 0:14 to 0:16（Week 13, 0:32 再次展示）" }],
  statement: String.raw`<ol class="parts">
<li>(b) Given a polynomial matrix
$$P(s)=\bm{s+2 & s+2\\ s^2+5s+6 & s^2-4}$$
determine whether there exists a unimodular matrix $U(s)$ such that $U(s)P(s)$ is a diagonal polynomial matrix. <span class="m">10 marks</span></li>
</ol>`,
  idea: String.raw`<p><mark>"unimodular $U(s)$ such that $U(s)P(s)$ ..." 就是"能否只用初等行变换把 $P$ 化成某种形状"。</mark>左乘幺模矩阵 = 一串初等行变换，所以直接动手做行变换，再把用过的初等矩阵乘起来得到 $U$。</p>
<p>先分解第二行：两个元素都含 $s+2$。消去 $(2,1)$ 元后，$(1,2)$ 元恰好是 $(2,2)$ 元的倍数，所以还能消掉，得到对角阵。</p>`,
  route: [
    String.raw`分解：第二行 $=(s+2)\big[s+3,\ s-2\big]$`,
    String.raw`$r_2-(s+3)r_1$：消去 $(2,1)$ 元，得 $-5(s+2)$`,
    String.raw`$r_1+\frac15r_2$：消去 $(1,2)$ 元`,
    String.raw`$U=E_2E_1$，$\det U=1$：幺模`,
    String.raw`结论：存在，$UP=\diag\big(s+2,\ -5(s+2)\big)$`
  ],
  time: String.raw`10 分，约 18 分钟。行变换只有两步，多花一两分钟写出 $U$、$\det U$ 和 $\det(UP)=\det P$ 的验算。`,
  notes: [
    String.raw`Q3 没有共享前言；(a) 是 Part I（Prof. Xie Lihua）的 Lyapunov 题，在 Q3(a) 槽位。`,
    String.raw`苏老师 Week 11 的手写解答与本页相同：$U(s)=E_{21}(\frac15)E_{12}(-(s+3))$（下标按录屏读出，看不太清），结果 $\bm{\frac{2-s}{5} & \frac15\\ -s-3 & 1}$。`
  ],
  kps: ["q3b-factor", "q3b-elementary", "q3b-unimodular", "q3b-poly-div", "q3b-hermite"],
  steps: [
    {
      id: "s1", part: "(b)", method: "b1", must: true,
      title: "Factor every entry",
      short: "先分解：公因式 $s+2$",
      math: String.raw`$$P(s)=\bm{s+2 & s+2\\ (s+2)(s+3) & (s+2)(s-2)}$$
$$\det P=(s+2)^2(s-2)-(s+2)^2(s+3)=-5(s+2)^2$$`,
      why: String.raw`<p><mark>先分解，再动手</mark>：第二行是 $(s+2)\big[s+3,\ s-2\big]$，而第一行就是 $(s+2)[1\ \ 1]$。这样一眼看出要用第一行的 $(s+3)$ 倍去消第二行。</p>`,
      deep: String.raw`<p>$s^2+5s+6$：找两数和为 5、积为 6，即 2 和 3；$s^2-4$ 是平方差。</p>
<p>$\det P$ 留着做最后的验算：幺模 $U$ 的行列式是常数，所以 $\det(UP)$ 和 $\det P$ 只差一个常数因子。</p>`,
      pre: ["det-expand"],
      kps: ["q3b-factor"]
    },
    {
      id: "s2", part: "(b)", method: "b2", must: true,
      title: "Unimodular means a product of elementary row operations",
      short: "幺模 = 初等行变换",
      math: String.raw`$$U(s)\ \text{unimodular}\iff\det U(s)=c\ne0\iff U=E_k\cdots E_2E_1$$
$$E_{ij}:\ r_i\leftrightarrow r_j,\qquad E_i(c):\ c\,r_i\ (c\ne0),\qquad E_{ij}(a(s)):\ r_i+a(s)\,r_j$$`,
      why: String.raw`<p>题目里的 $U(s)$ 不用猜：<mark>每做一次初等行变换就是左乘一个初等矩阵</mark>，最后 $U$ 就是它们的乘积（后做的写在左边）。</p>`,
      deep: String.raw`<p>三种初等矩阵的行列式分别是 $-1$、$c$、$1$，都是非零常数，所以乘积的行列式也是非零常数：任何一串初等行变换都给出幺模矩阵。反过来，每个幺模矩阵都能写成初等矩阵的乘积（化成 $I$ 再求逆）。</p>
<p>注意第二种只能乘<b>非零常数</b>：乘 $s+2$ 会让行列式多出因子 $s+2$，不再幺模。</p>`,
      trap: String.raw`<p>不能把一行除以 $s+2$ 来"化简"：那不是初等变换。</p>`,
      kps: ["q3b-elementary", "q3b-unimodular"]
    },
    {
      id: "s3", part: "(b)", method: "b3", must: true,
      title: String.raw`Clear the $(2,1)$ entry`,
      short: "$r_2-(s+3)r_1$",
      math: String.raw`$$E_1=\bm{1 & 0\\ -(s+3) & 1}:\qquad E_1P=\bm{s+2 & s+2\\ 0 & -5(s+2)}$$`,
      why: String.raw`<p>$(2,1)$ 元 $(s+2)(s+3)$ 正好是主元 $s+2$ 的 $(s+3)$ 倍，<mark>一次 $r_2-(s+3)r_1$ 就清零</mark>，不需要多项式除法。</p>`,
      deep: String.raw`<p>第二行第二列：</p>
$$(s+2)(s-2)-(s+3)(s+2)=(s+2)\big[(s-2)-(s+3)\big]=-5(s+2)$$
<p>不分解直接算也可以：$s^2-4-(s^2+5s+6)=-5s-10$。</p>`,
      check: String.raw`<p>$\det(E_1P)=(s+2)\cdot(-5)(s+2)=-5(s+2)^2=\det P$，因为 $\det E_1=1$。✓</p>`,
      trap: String.raw`<p>只能用<b>行</b>变换：$U$ 在左边，$U(s)P(s)$ 只改行。用列变换（例如第 2 列减第 1 列）得到的是 $P(s)V(s)$，不是题目要的 $U(s)P(s)$。</p>`,
      kps: ["q3b-elementary"]
    },
    {
      id: "s4", part: "(b)", method: "b3", must: true,
      title: String.raw`Clear the $(1,2)$ entry`,
      short: "$r_1+\\frac15r_2$",
      math: String.raw`$$E_2=\bm{1 & \tfrac15\\ 0 & 1}:\qquad E_2E_1P=\bm{s+2 & 0\\ 0 & -5(s+2)}$$`,
      why: String.raw`<p>对角化能成功的关键：$(1,2)$ 元 $s+2$ <mark>是 $(2,2)$ 元 $-5(s+2)$ 的常数倍</mark>（$-\frac15$ 倍），所以 $r_1+\frac15r_2$ 能把它消成 0，而第一列不受影响（第二行第一列已经是 0）。</p>`,
      deep: String.raw`<p>第一行第二列：$(s+2)+\frac15\cdot\big(-5(s+2)\big)=0$；第一行第一列：$(s+2)+\frac15\cdot0=s+2$。</p>
<p>一般规律：三角化后得到 $\bm{a & b\\ 0 & d}$，只用行变换还能化成对角阵，当且仅当 $b$ 能被 $d$ 整除（除法余数为 0）。本题 $b=s+2$，$d=-5(s+2)$，余数为 0。</p>`,
      trap: String.raw`<p>只用行变换<b>并不总能</b>对角化。例如 $\bm{s & 1\\ 0 & s}$ 已是行 Hermite 形（唯一），但不是对角阵，所以不存在这样的 $U$。答"存在"之前要真的做出来。</p>`,
      pre: ["q3b-poly-div"],
      kps: ["q3b-elementary", "q3b-hermite"],
      anim: {
        type: "derive",
        title: String.raw`两步行变换化成对角阵`,
        params: {
          frames: [
            { tex: String.raw`$$P=\bm{s+2 & s+2\\ (s+2)(s+3) & (s+2)(s-2)}$$`, note: String.raw`先分解：第二行两个元素都含 $s+2$，并且 $(2,1)$ 元是主元 $s+2$ 的 $(s+3)$ 倍。` },
            { tex: String.raw`$$\xrightarrow{r_2-(s+3)r_1}\bm{s+2 & s+2\\ \cA{0} & \cA{-5(s+2)}}$$`, note: String.raw`$r_2\leftarrow r_2-(s+3)r_1$（$E_1$）：$(s+2)(s-2)-(s+3)(s+2)=-5(s+2)$。现在是上三角。` },
            { tex: String.raw`$$\xrightarrow{r_1+\frac15r_2}\bm{\cA{s+2} & \cA{0}\\ 0 & -5(s+2)}$$`, note: String.raw`$r_1\leftarrow r_1+\frac15r_2$（$E_2$）：$(s+2)+\frac15\cdot(-5)(s+2)=0$。得到对角阵。` },
            { tex: String.raw`$$U=E_2E_1=\bm{1 & \frac15\\ 0 & 1}\bm{1 & 0\\ -(s+3) & 1}=\bm{\cA{\frac{2-s}{5}} & \frac15\\ -(s+3) & 1}$$`, note: String.raw`后做的 $E_2$ 写在左边。左上元 $1-\frac{s+3}{5}=\frac{2-s}{5}$。` },
            { tex: String.raw`$$\det U=\frac{2-s}{5}+\frac{s+3}{5}=1\qquad\det(UP)=-5(s+2)^2=\det P$$`, note: String.raw`$\det U=1$：幺模。两个行列式一致，验算通过。` }
          ]
        }
      }
    },
    {
      id: "s5", part: "(b)", method: "b4",
      title: String.raw`$U(s)$ and its determinant`,
      short: "$U=E_2E_1$，$\\det U=1$",
      math: String.raw`$$U(s)=E_2E_1=\bm{\frac{2-s}{5} & \frac15\\ -(s+3) & 1},\qquad \det U=\frac{2-s}{5}+\frac{s+3}{5}=1$$`,
      why: String.raw`<p>把用过的初等矩阵按顺序乘起来，<mark>后做的在左</mark>：$U=E_2E_1$。$\det U=1$ 是非零常数，所以 $U$ 幺模，这正是题目要的证据。</p>`,
      deep: String.raw`$$\bm{1 & \frac15\\ 0 & 1}\bm{1 & 0\\ -(s+3) & 1}=\bm{1-\frac{s+3}{5} & \frac15\\ -(s+3) & 1}$$
<p>$1-\frac{s+3}{5}=\frac{5-s-3}{5}=\frac{2-s}{5}$。行列式：$\frac{2-s}{5}\cdot1-\frac15\cdot\big(-(s+3)\big)=\frac{2-s+s+3}{5}=1$。</p>`,
      check: String.raw`<p>直接验 $UP$ 的 $(1,1)$ 元：$\frac{2-s}{5}(s+2)+\frac15(s+2)(s+3)=\frac{(s+2)(2-s+s+3)}{5}=s+2$。✓</p>`,
      kps: ["q3b-unimodular"]
    },
    {
      id: "s6", part: "(b)", method: "b4", must: true, result: true,
      title: "Conclusion",
      short: "结论：存在",
      math: String.raw`$$U(s)P(s)=\bm{s+2 & 0\\ 0 & -5(s+2)}$$
<p>Yes, such a unimodular $U(s)$ exists ($\det U=1$). Check: $\det(UP)=-5(s+2)^2=\det P$.</p>`,
      why: String.raw`<p>答案三要素：<mark>写出 $U$、说明 $\det U$ 是非零常数、写出对角阵 $UP$</mark>。</p>`,
      deep: String.raw`<p>对角阵不唯一：再做 $E_3$：第二行乘 $-\frac15$，得到首一的 $(s+2)I_2$，对应</p>
$$U'=\bm{\frac{2-s}{5} & \frac15\\ \frac{s+3}{5} & -\frac15},\qquad \det U'=-\tfrac15,\qquad U'P=(s+2)I_2.$$
<p>两者都对。题目只问"是否存在"，写出一个即可。</p>`,
      check: String.raw`<p>$\det(UP)=(s+2)\cdot\big(-5(s+2)\big)=-5(s+2)^2$，与第 1 步的 $\det P$ 相同（因为 $\det U=1$）。✓</p>`,
      kps: ["q3b-unimodular", "q3b-hermite"]
    }
  ]
});
