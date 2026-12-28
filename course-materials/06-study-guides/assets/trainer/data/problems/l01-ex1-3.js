/* EE7204 Exam Trainer problem: Lecture 1 Example 1.3 (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../01-lecture-notes/01-introduction-to-dynamical-systems/lecture-01-02-introduction-to-dynamical-systems.md
   (pages 20 to 21); answer as on chapter-01-introduction-to-dynamical-systems.html#ccf, re-verified
   with exact arithmetic. The first step of Final 2025-2026 Q2 in the biproper case. */
TRAINER.add({
  id: "l01-ex1-3",
  slot: "q2",
  order: 50,
  part: "I",
  level: "high",
  levelWhy: String.raw`2025-2026 Q2(a) 第一步就是把传递函数写成能控标准形；Prof. Xie（Week 7）把"微分方程或传递函数化为状态空间"列入考试要点。本例是分子分母同次的情形，期末尚未考过。`,
  levelRef: "exam-focus.html#s-q2",
  title: String.raw`Controllable canonical form of a biproper transfer function`,
  titleZh: String.raw`双真传递函数的能控标准形`,
  source: {
    kind: "lecture", label: "Lecture 1 Example 1.3", short: "L1 Ex 1.3",
    ref: "../../01-lecture-notes/01-introduction-to-dynamical-systems/lecture-01-02-introduction-to-dynamical-systems.md"
  },
  statement: String.raw`<p>Consider the SISO system described by the transfer function</p>
$$\hat g(s)=\frac{4s^3+160s+720}{s^3+16s^2+194s+640}.$$
<p>Obtain a state-space description in the controllable canonical form.</p>`,
  idea: String.raw`<p><mark>分子分母同为 3 次（双真），先提出 $D=b_3=4$</mark>，剩下严格真部分的分子系数 $b_i-b_3a_i$ 才填进 $C$。$A$、$B$ 与严格真的情形完全一样，只看分母。</p>`,
  route: [
    String.raw`同次：$D=b_3=\hat g(\infty)=4$`,
    String.raw`按升幂列出 $a_0,a_1,a_2$ 和 $b_0,b_1,b_2,b_3$（缺项 $b_2=0$）`,
    String.raw`新分子系数 $b_i-b_3a_i$：$-1840,\ -616,\ -64$`,
    String.raw`填 $A$（最后一行变号）、$B=e_3$、$C$、$D$；长除法自检`
  ],
  time: String.raw`按考试分值约 4 到 5 分，约 8 分钟。全部是抄写和三个乘法，主要时间花在检查顺序和符号。`,
  notes: [
    String.raw`讲义用 Lecture 1 式 (11)：$y=[b_0-b_na_0,\ \cdots,\ b_{n-1}-b_na_{n-1}]x+b_nu$。2025-2026 Q2 是严格真的情形，$D=0$，直接抄分子系数。`
  ],
  kps: ["q2-ccf", "tf"],
  steps: [
    {
      id: "s1", method: "n1", must: true,
      title: "Spot the biproper case",
      short: "同次：先提出 $D=4$",
      math: String.raw`$$\deg N=\deg D=3\ \Rightarrow\ D=b_3=\hat g(\infty)=4$$
$$a_0=640,\ a_1=194,\ a_2=16;\qquad b_0=720,\ b_1=160,\ b_2=0,\ b_3=4$$`,
      why: String.raw`<p>能控标准形的公式要求严格真。<mark>分子分母同次时 $D\ne0$，必须先把常数 $b_3$ 分出来</mark>。系数按升幂列出，缺项的 $b_2=0$ 不能跳过。</p>`,
      deep: String.raw`<p>分母已经首一（$s^3$ 的系数是 1），不用再除。若分母首项系数不是 1，要先把分子分母同除以它。</p>`,
      trap: String.raw`<p>$4s^3+160s+720$ 没有 $s^2$ 项：$b_2=0$。漏掉这个 0，后面三个系数全部错位。</p>`,
      kps: ["q2-ccf"]
    },
    {
      id: "s2", method: "n1", must: true,
      title: "Numerator of the strictly proper part",
      short: "$b_i-b_3a_i$",
      math: String.raw`$$\begin{aligned}b_0-b_3a_0&=720-4\times640=-1840\\ b_1-b_3a_1&=160-4\times194=-616\\ b_2-b_3a_2&=0-4\times16=-64\end{aligned}$$`,
      why: String.raw`<p>$\hat g(s)=b_3+\dfrac{N(s)-b_3D(s)}{D(s)}$：<mark>减掉 $b_3$ 倍分母，剩下的余式就是严格真部分的分子</mark>，它的系数是 $b_i-b_3a_i$。</p>`,
      deep: String.raw`<p>这就是长除法的第一步：$4s^3+160s+720$ 除以 $s^3+16s^2+194s+640$，商 4，余式 $4s^3+160s+720-4(s^3+16s^2+194s+640)=-64s^2-616s-1840$。</p>`,
      kps: ["q2-ccf"]
    },
    {
      id: "s3", method: "n1", must: true, result: true,
      title: "State-space description",
      short: "填 $A$、$B$、$C$、$D$",
      math: String.raw`$$\dot x=\bm{0 & 1 & 0\\ 0 & 0 & 1\\ -640 & -194 & -16}x+\bm{0\\ 0\\ 1}u$$
$$y=\bm{-1840 & -616 & -64}x+4u$$`,
      why: String.raw`<p><mark>$A$ 的最后一行是分母系数按升幂变号，$C$ 是余式系数按升幂</mark>，$D=4$ 是直通项。</p>`,
      deep: String.raw`<p>来源：$\hat{\bar y}=\frac{1}{D(s)}\hat u$，取 $x_1=\bar y$，$x_2=\dot{\bar y}$，$x_3=\ddot{\bar y}$，则 $\dot x_3=-640x_1-194x_2-16x_3+u$；严格真部分的输出 $-64\ddot{\bar y}-616\dot{\bar y}-1840\bar y=-1840x_1-616x_2-64x_3$，再加上 $4u$。</p>`,
      trap: String.raw`<p>$C$ 里不要填原分子系数 $720,\ 160,\ 0$：那是忘了提出 $D$。</p>`,
      kps: ["q2-ccf"],
      anim: {
        type: "derive",
        title: String.raw`每个系数落在哪里`,
        params: {
          frames: [
            { tex: String.raw`$$\hat g(s)=\frac{\cD{4}s^3+\cC{0}s^2+\cC{160}s+\cC{720}}{s^3+\cA{16}s^2+\cA{194}s+\cA{640}}$$`, note: String.raw`紫色是 $b_3$，绿色是分子其余系数（注意 $b_2=0$），红色是分母系数。` },
            { tex: String.raw`$$\hat g(s)=\cD{4}+\frac{\cC{-64}s^2\cC{-616}s\cC{-1840}}{s^3+\cA{16}s^2+\cA{194}s+\cA{640}}$$`, note: String.raw`提出 $D=4$，分子变成 $b_i-4a_i$。` },
            { tex: String.raw`$$A=\bm{0 & 1 & 0\\ 0 & 0 & 1\\ \cA{-640} & \cA{-194} & \cA{-16}},\qquad B=\bm{0\\ 0\\ 1}$$`, note: String.raw`分母系数按升幂、变号，填进最后一行。` },
            { tex: String.raw`$$C=\bm{\cC{-1840} & \cC{-616} & \cC{-64}},\qquad D=\cD{4}$$`, note: String.raw`余式系数按升幂填进 $C$，符号不变。` }
          ]
        }
      }
    },
    {
      id: "s4", method: "n1",
      title: "Self-check",
      short: "自检：$4D(s)+$余式 $=N(s)$",
      math: String.raw`$$4(s^3+16s^2+194s+640)+(-64s^2-616s-1840)=4s^3+160s+720$$`,
      why: String.raw`<p><mark>把商乘回去加上余式，应还原分子</mark>：30 秒的检查，能抓住乘法和顺序错误。</p>`,
      deep: String.raw`<p>$4\times(s^3+16s^2+194s+640)=4s^3+64s^2+776s+2560$；加上余式：$s^2$ 项 $64-64=0$，$s$ 项 $776-616=160$，常数项 $2560-1840=720$。✓</p>`,
      check: String.raw`<p>另一个检查：$\hat g(0)=\frac{720}{640}=\frac98$，而 $D-\frac{1840}{640}=4-\frac{23}{8}=\frac98$。✓</p>`,
      kps: ["q2-ccf"]
    }
  ]
});
