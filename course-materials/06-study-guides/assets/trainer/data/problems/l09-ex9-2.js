/* EE7204 Exam Trainer problem: Lecture 9 (Chapter 9), Example 9.2 (Part II, Prof. Su Rong, School of EEE).
   Source: ../01-lecture-notes/09-state-feedback-and-state-estimation/lecture-09-state-feedback-and-state-estimation.md
   (slide 5); solution as on chapter-09-state-feedback-and-state-estimation.html (Example 9.2),
   re-verified with exact arithmetic (tmp/exam-trainer/verify/l09-ex9-2.js). */
TRAINER.add({
  id: "l09-ex9-2",
  slot: "q5",
  order: 50,
  part: "II",
  level: "med",
  levelWhy: String.raw`单纯的状态反馈配置极点从未单独作为期末大题出现，但 Week 13 苏老师把"用反馈增益配置极点（单输入或多输入）"列入范围；配置公式不必背（Week 10, 0:52:02），直接比较系数即可。`,
  levelRef: "exam-focus.html#p-q5",
  title: String.raw`Pole placement by state feedback: poles $-1\pm j2$`,
  titleZh: String.raw`状态反馈配置极点：$-1\pm j2$`,
  source: {
    kind: "lecture", label: "Lecture 9, Example 9.2", short: "Ex 9.2",
    ref: "../../01-lecture-notes/09-state-feedback-and-state-estimation/lecture-09-state-feedback-and-state-estimation.md"
  },
  badges: [{ kind: "class", text: "苏老师课上讲过：Week 10, 0:01 to 0:13" }],
  statement: String.raw`<p>Consider a plant described by</p>
$$\dot x=\bm{1 & 3\\ 3 & 1}x+\bm{1\\ 0}u$$
<p>Introduce the state feedback $u=r-[\,k_1\ \ k_2\,]x$. Choose $k_1$ and $k_2$ so that the closed-loop poles are at $-1\pm j2$.</p>`,
  idea: String.raw`<p><mark>二阶、单输入：直接写 $\det(sI-A+bk)$ 与期望多项式比较系数</mark>，两个方程两个未知量。先说明 $(A,b)$ 能控，保证极点可以任意配置。</p>`,
  route: [
    String.raw`$\Delta(s)=(s-4)(s+2)$：开环不稳定；$\det[\,b\ \ Ab\,]\neq0$`,
    String.raw`$A-bk=\bm{1-k_1 & 3-k_2\\ 3 & 1}$，$\Delta_f=s^2+(k_1-2)s+(3k_2-k_1-8)$`,
    String.raw`期望 $(s+1)^2+4=s^2+2s+5$`,
    String.raw`比较系数：$k_1=4$，$k_2=\frac{17}{3}$`
  ],
  time: String.raw`作为考题约 8 分，15 分钟以内。`,
  notes: [
    String.raw`讲义第 5 页的结果 $k_1=4$、$k_2=\frac{17}{3}$ 无误；章节页另用标准形法和 Ackermann 公式验算过。`
  ],
  kps: ["q5-state-fb", "q5-coef-match", "q5-sign"],
  steps: [
    {
      id: "s1", must: true,
      title: String.raw`Open loop and controllability`,
      short: "开环与能控性",
      math: String.raw`$$\Delta(s)=\det(sI-A)=(s-1)^2-9=(s-4)(s+2)$$
$$\det\bm{b & Ab}=\det\bm{1 & 1\\ 0 & 3}=3\neq0$$`,
      why: String.raw`<p>开环极点 $4$ 在右半平面，需要反馈。<mark>$(A,b)$ 能控</mark>（定理 9.3），所以任意一组共轭对称的极点都能配置。</p>`,
      deep: String.raw`<p>$Ab=\bm{1 & 3\\ 3 & 1}\bm{1\\ 0}=\bm{1\\ 3}$，能控矩阵 $\bm{1 & 1\\ 0 & 3}$ 的行列式为 $3$。</p>`,
      kps: ["q5-state-fb"]
    },
    {
      id: "s2", method: "d2", must: true,
      title: String.raw`Closed-loop characteristic polynomial`,
      short: "闭环特征多项式",
      math: String.raw`$$A-bk=\bm{1-k_1 & 3-k_2\\ 3 & 1}$$
$$\Delta_f(s)=(s-1+k_1)(s-1)-3(3-k_2)=s^2+(k_1-2)s+(3k_2-k_1-8)$$`,
      why: String.raw`<p>$u=r-kx$ 代入得 $\dot x=(A-bk)x+br$。<mark>$b=[1\ \ 0]^T$，所以 $k$ 只改变第一行</mark>。</p>`,
      deep: String.raw`<p>$sI-A+bk=\bm{s-1+k_1 & -3+k_2\\ -3 & s-1}$，行列式 $=(s-1+k_1)(s-1)-(-3+k_2)(-3)=(s-1+k_1)(s-1)-3(3-k_2)$。</p>
<p>展开：$s^2-s+k_1s-s+1-k_1-9+3k_2=s^2+(k_1-2)s+(3k_2-k_1-8)$。</p>`,
      trap: String.raw`<p>本例是 $u=r-kx$（减号），闭环 $A-bk$；第 9.2.1 节的积分设计是加号，别混用。</p>`,
      kps: ["q5-state-fb", "q5-sign"],
      anim: {
        type: "splane",
        title: String.raw`开环极点 $4,-2$ 移到 $-1\pm j2$`,
        params: {
          re: [-3, 5], im: [-2.6, 2.6],
          frames: [
            { poles: [[4, 0], [-2, 0]], note: String.raw`开环 $\Delta(s)=(s-4)(s+2)$：极点 $4$ 不稳定。` },
            { poles: [[2.606, 0], [-4.606, 0]], note: String.raw`只取 $k_1=4$、$k_2=0$：$\Delta_f=s^2+2s-12$，$s$ 系数已对，但常数项为负，极点 $-1\pm\sqrt{13}$，仍有一个在右半平面。` },
            { poles: [[-1, 2], [-1, -2]], marks: [[-1, 2, "-1+j2"]], note: String.raw`再取 $k_2=\frac{17}{3}$，常数项变为 $5$：两个极点变成共轭复数 $-1\pm j2$，衰减率 $e^{-t}$，振荡频率 $2$。` }
          ]
        }
      }
    },
    {
      id: "s3", method: "d3",
      title: String.raw`Desired polynomial`,
      short: "期望多项式",
      math: String.raw`$$(s+1+j2)(s+1-j2)=(s+1)^2+4=s^2+2s+5$$`,
      why: String.raw`<p>共轭复极点成对乘出实系数多项式：<mark>$(s-\sigma)^2+\omega^2$</mark>，这里 $\sigma=-1$、$\omega=2$。</p>`,
      kps: ["q5-coef-match"]
    },
    {
      id: "s4", method: "d4", must: true, result: true,
      title: String.raw`Match the coefficients`,
      short: "比较系数",
      math: String.raw`$$k_1-2=2,\qquad 3k_2-k_1-8=5\ \Rightarrow\ k_1=4,\quad k_2=\frac{17}{3}$$
$$k=\Big[\,4\ \ \ \frac{17}{3}\,\Big]$$`,
      why: String.raw`<p>$s^1$ 的系数只含 $k_1$，<mark>先解 $k_1$ 再代入常数项</mark>。增益不是整数完全正常。</p>`,
      deep: String.raw`<p>$3k_2=5+8+k_1=17$，所以 $k_2=\frac{17}{3}$。</p>`,
      kps: ["q5-coef-match"]
    },
    {
      id: "s5", method: "d5",
      title: String.raw`Check`,
      short: "验算",
      math: String.raw`$$A-bk=\bm{-3 & -\frac83\\ 3 & 1}:\qquad \operatorname{tr}=-2,\quad \det=-3+8=5$$`,
      why: String.raw`<p>二阶矩阵的特征多项式是 $s^2-(\operatorname{tr})s+\det$：<mark>迹和行列式各验一个系数</mark>，比重新展开快。</p>`,
      check: String.raw`<p>$s^2-(-2)s+5=s^2+2s+5$。✓</p>`,
      kps: ["q5-state-fb"]
    }
  ]
});
