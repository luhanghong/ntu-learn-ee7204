/* EE7204 Exam Trainer problem: Assignment 1 Q5(b) (Part I, Prof. Xie Lihua, School of EEE).
   Source: ../04-assignments/01-assignment-1/assignment-01.md (question text); self-written
   solution, every number checked with exact arithmetic.
   Chapter 6 extension of slot Q2 (pole placement). */
TRAINER.add({
  id: "a1-q5b",
  slot: "q2",
  order: 90,
  part: "I",
  level: "low",
  levelWhy: String.raw`第 6 章状态反馈极点配置：三份期末都没考；Prof. Xie（Week 7）讲到最后一条 "Feedback system design: Pole-placement" 时说 just take a look。第 1 步的能控性判断仍是 Q2 的核心方法。`,
  levelRef: "exam-focus.html#w-ch6",
  title: String.raw`Can state feedback place the poles anywhere? Design K for $-2,\ -1\pm j$`,
  titleZh: String.raw`状态反馈能否任意配置极点`,
  source: {
    kind: "assignment", label: "Assignment 1 Q5(b)", short: "A1 Q5(b)",
    ref: "../../04-assignments/01-assignment-1/assignment-01.md"
  },
  statement: String.raw`<p>Consider the linear system</p>
$$\dot x=\bm{-1 & 1 & 0\\ 0 & -1 & 1\\ 0 & 1 & -1}x+\bm{0\\ 1\\ 0}u,\qquad y=\bm{1 & 0 & 1}x$$
<p>where $x$ is the state, $u$ is the control input and $y$ is the output. Can one find a state feedback $u=-Kx+r$, where $r$ is the reference input, so that the closed-loop poles can be at any desired locations? Design, if possible, a feedback gain $K$ so that the closed-loop poles are located at -2, $-1\pm j1$.</p>`,
  idea: String.raw`<p><mark>先找一个反馈动不了的量</mark>：$x_1$ 和 $x_3$ 的方程都含 $+x_2$，相减后 $x_2$ 消掉，$\sigma=x_1-x_3$ 满足 $\dot\sigma=-\sigma$，与 $u$ 无关。所以 $-1$ 永远是闭环极点，答案是"不能任意配置"。</p>
<p>剩下 $(x_2,x_3)$ 是二阶能控系统，在它上面做一次普通的 $2\times2$ 极点配置，就得到能做到的最好结果。</p>`,
  route: [
    String.raw`$\sigma=x_1-x_3$：$\dot\sigma=-\sigma$，固定极点 $-1$`,
    String.raw`期望集合 $\{-2,-1\pm j\}$ 不含 $-1$：不可达`,
    String.raw`二阶能控子系统：迹和行列式两个条件配置 $-1\pm j$`,
    String.raw`换回原坐标：$K=[\kappa\ \ 0\ \ 2-\kappa]$，最简单取 $K=[0\ 0\ 2]$`
  ],
  time: String.raw`作业题，按考试分值估计约 10 分钟；在期末中属于低优先级。`,
  notes: [
    String.raw`作业题没有印分值。题目可能有印刷问题（期望极点含被固定的 $-1$ 才可达），这里按印刷的系统作答。`
  ],
  kps: ["q2-ctrb", "q2-pole-place", "q2-pbh", "q2-stab-detect"],
  steps: [
    {
      id: "s1", method: "n4", must: true, result: true,
      title: "A combination of states no input can touch",
      short: "$\\dot\\sigma=-\\sigma$",
      math: String.raw`$$\sigma=x_1-x_3:\qquad \dot\sigma=(-x_1+x_2)-(x_2-x_3)=-\sigma$$
<p>$s=-1$ is a closed-loop pole for every $K$: the poles cannot be placed at arbitrary locations.</p>`,
      why: String.raw`<p>输入只进 $\dot x_2$，而 $x_2$ 以同样的系数进入 $\dot x_1$ 和 $\dot x_3$，<mark>相减就把输入的影响完全消掉</mark>。$\sigma$ 是不能控的模态。</p>`,
      deep: String.raw`<p>这就是 PBH：左特征向量 $w=[1\ 0\ {-1}]$ 满足 $wA=-w$、$wB=0$，于是对任何 $K$ 都有 $w(A-BK)=-w$。</p>
<p>秩判据核对：$\mathcal C=\bm{0&1&-2\\1&-1&2\\0&1&-2}$ 的第 1、3 行相同，秩为 2。</p>`,
      kps: ["q2-pbh", "q2-ctrb"]
    },
    {
      id: "s2", method: "n11", must: true, result: true,
      title: "The requested set is not attainable",
      short: "$\\{-2,-1\\pm j\\}$ 不可达",
      math: String.raw`$$-1\in\lambda(A-BK)\ \ \forall K,\qquad -1\notin\{-2,\ -1+j,\ -1-j\}$$`,
      why: String.raw`<p><mark>任何闭环极点集合都必须含 $-1$</mark>，题目要求的三个极点里没有它，所以没有 $K$ 能做到。不需要展开三阶特征多项式。</p>`,
      trap: String.raw`<p>$-1\pm j$ 的实部是 $-1$，但它们不等于 $-1$，不要误以为固定极点已经包含在内。</p>`,
      kps: ["q2-pole-place"]
    },
    {
      id: "s3", method: "n7",
      title: "Reduced controllable subsystem",
      short: "二阶能控子系统",
      math: String.raw`$$z=\bm{\sigma\\ x_2\\ x_3}:\qquad \dot z=\left[\begin{array}{c|cc}-1 & 0 & 0\\ \hline 0 & -1 & 1\\ 0 & 1 & -1\end{array}\right]z+\bm{0\\ 1\\ 0}u$$`,
      why: String.raw`<p>用 $\sigma$ 代替 $x_1$，<mark>系统分成一维不能控部分和二维能控部分</mark>。能控部分的开环特征值是 $0$ 和 $-2$。</p>`,
      check: String.raw`<p>二维部分：$[b\ \ A_rb]=\bm{1&-1\\0&1}$，行列式 1，能控。✓</p>`,
      kps: ["q2-ctrb"]
    },
    {
      id: "s4", method: "n11", must: true,
      title: String.raw`Place $-1\pm j$ on the subsystem`,
      short: "迹与行列式",
      math: String.raw`$$u=-\kappa_2x_2-\kappa_3x_3:\qquad A_r-bk=\bm{-1-\kappa_2 & 1-\kappa_3\\ 1 & -1}$$
$$\operatorname{tr}=-2-\kappa_2=-2,\qquad \det=\kappa_2+\kappa_3=2\ \Rightarrow\ \kappa_2=0,\ \kappa_3=2$$`,
      why: String.raw`<p>二阶矩阵的极点由迹和行列式决定：<mark>$-1\pm j$ 的和是 $-2$，积是 $2$</mark>，两个方程两个未知数。</p>`,
      kps: ["q2-pole-place"]
    },
    {
      id: "s5", method: "n11", result: true,
      title: "Achievable design in the original coordinates",
      short: "$K=[0\\ 0\\ 2]$",
      math: String.raw`$$u=-2x_3-\kappa\,(x_1-x_3)+r\ \Rightarrow\ K=\bm{\kappa & 0 & 2-\kappa}$$
$$\kappa=0:\quad K=\bm{0 & 0 & 2},\qquad \text{closed-loop poles } -1,\ -1\pm j1$$
<p>The fixed pole $-1$ is stable, so the system is stabilizable.</p>`,
      why: String.raw`<p>加上任意倍数的 $\sigma$ 不改变极点，所以 <mark>$K$ 有一个自由参数</mark>。取 $\kappa=0$ 只需要测量 $x_3$ 一个状态。</p>`,
      check: String.raw`<p>$K=[0\ 0\ 2]$：$\det(sI-A+BK)=(s+1)(s^2+2s+2)$。✓</p>`,
      kps: ["q2-pole-place", "q2-stab-detect"],
      anim: {
        type: "splane",
        title: String.raw`两个极点可动，$-1$ 固定`,
        params: {
          re: [-3, 1], im: [-1.6, 1.6],
          frames: [
            { poles: [[0, 0], [-1, 0], [-2, 0]], note: String.raw`开环极点：$\det(sI-A)=s(s+1)(s+2)$，即 $0,\ -1,\ -2$。` },
            { poles: [[0, 0], [-1, 0, "new"], [-2, 0]], marks: [[-1, 0, "fixed"]], note: String.raw`$-1$ 是不能控的模态（蓝色）：闭环多项式里永远有因子 $s+1$。` },
            { poles: [[-1, 1], [-1, 0, "new"], [-1, -1]], marks: [[-1, 0, "fixed"]], note: String.raw`$K=[0\ 0\ 2]$：$0$ 和 $-2$ 移到 $-1\pm j$，$-1$ 不动。期望的第三个极点 $-2$ 无法得到。` }
          ]
        }
      }
    }
  ]
});
