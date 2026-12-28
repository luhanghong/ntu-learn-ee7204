/* EE7204 Exam Trainer problem: Lecture 7 Example 7.7 (Part II, Prof. Su Rong, School of EEE).
   Source: ../01-lecture-notes/07-polynomial-fraction-description/lecture-07-polynomial-fraction-description.md
   (slides 17 to 20); solution as on chapter-07-polynomial-fraction-description.html (Example 7.7, which
   corrects two slide-19 entries), re-verified with exact arithmetic (tmp/exam-trainer/verify/l07-ex7-7.js). */
TRAINER.add({
  id: "l07-ex7-7",
  slot: "q3b",
  order: 60,
  part: "II",
  level: "high",
  levelWhy: String.raw`苏老师（Week 8, 1:20:16）：用初等行变换求 GCRD "frequently appear in the final exam"；期末要求写出 $U(s)$ 的题见 2024-2025 Q3(b)。本例是余数不为零、需要反复换主元的完整版本。`,
  levelRef: "exam-focus.html#h-gcrd",
  title: String.raw`GCRD via Theorem 7.2 and the unimodular $U(s)$ (Example 7.7)`,
  titleZh: String.raw`按定理 7.2 求 GCRD 与幺模矩阵 $U(s)$（例 7.7）`,
  source: {
    kind: "lecture", label: "Lecture 7, Example 7.7", short: "Ex 7.7",
    ref: "../../01-lecture-notes/07-polynomial-fraction-description/lecture-07-polynomial-fraction-description.md"
  },
  badges: [{ kind: "class", text: "苏老师课上讲过：Week 8, 1:08 to 1:30（例 7.6、7.7）" }],
  statement: String.raw`<p>For</p>
$$D(s)=\bm{s^2+s+1 & s+1\\ s^2-3 & 2s-2},\qquad N(s)=\bm{s+2 & 1}$$
<p>calculate a GCRD via Theorem 7.2, and the corresponding unimodular matrix $U(s)$.</p>`,
  idea: String.raw`<p><mark>Theorem 7.2 的循环：换主元（次数最低的元素）$\to$ 多项式除法降次 $\to$ 余数更低就再换主元</mark>，直到这一列主元下方全为零。本例两列都要绕一圈才得到常数主元。</p>
<p>最后 $R=I$：$N$、$D$ 右互质。把每次的初等矩阵乘起来（或在 $[\,M\mid I\,]$ 上同步做行变换）得到 $U$，其上块给出 Bezout 恒等式。</p>`,
  route: [
    String.raw`第一列：主元 $s+2$，除法余数 $1$、$3$`,
    String.raw`换上常数主元 1，清第一列`,
    String.raw`第二列：主元 $s-\frac23$，除法余数 $-\frac79$`,
    String.raw`常数主元，清第二列：$\bm{I\\ 0}$，$R=I$，右互质`,
    String.raw`$U$：$\det U=\frac37$；$U_{11}D+U_{12}N=I$`
  ],
  time: String.raw`讲义例题；行变换约 12 分钟，乘出 $U$ 约 10 分钟。考试中通常只要求 $R$ 或结论，$U$ 只在题目明确要求时才算。`,
  notes: [
    String.raw`讲义第 19 页（$[\,M\mid I\,]$ 的做法）有两处印错：第五个矩阵第 2 行最后一个元素印作 $-\frac32s+\frac53$，应为 $-\frac23s+\frac53$；最后一个矩阵第 3 行最后一个元素印作 $\frac43s^2-\frac19s+\frac{13}9$，应为 $\frac13s^2-\frac19s+\frac{13}9$。第 18、20 页的 $U$ 是对的（chapter 7 指南已指出）。`,
    String.raw`题面按讲义第 17、18 页压缩："calculation of a GCRD via Theorem 7.2" 和 "the corresponding elementary row operations (i.e., the unimodular matrix)"。`
  ],
  kps: ["q3b-gcrd", "q3b-poly-div", "q3b-elementary", "q3b-unimodular", "q3b-hermite", "q3b-bezout-u"],
  steps: [
    {
      id: "s1", part: "Column 1", method: "b3", must: true,
      title: String.raw`Pivot $s+2$ and divide`,
      short: "主元 $s+2$，做除法",
      math: String.raw`$$M=\bm{s^2+s+1 & s+1\\ s^2-3 & 2s-2\\ s+2 & 1}\xrightarrow{r_1\leftrightarrow r_3}\bm{s+2 & 1\\ s^2-3 & 2s-2\\ s^2+s+1 & s+1}$$
$$s^2-3=(s-2)(s+2)+1,\qquad s^2+s+1=(s-1)(s+2)+3$$
$$\xrightarrow[r_3-(s-1)r_1]{r_2-(s-2)r_1}\bm{s+2 & 1\\ 1 & s\\ 3 & 2}$$`,
      why: String.raw`<p>第一列次数最低的是 $N$ 的 $s+2$，<mark>换到顶行做主元，再用多项式除法</mark>：减去商乘主元行后，只剩余数 1 和 3，次数降到 0。</p>`,
      deep: String.raw`<p>除法：$s^2-3\div(s+2)$ 商 $s-2$，$(s-2)(s+2)=s^2-4$，余数 $1$；$s^2+s+1\div(s+2)$ 商 $s-1$，$(s-1)(s+2)=s^2+s-2$，余数 $3$。</p>
<p>第二列跟着变：$2s-2-(s-2)\cdot1=s$；$s+1-(s-1)\cdot1=2$。</p>`,
      pre: ["q3b-poly-div"],
      kps: ["q3b-poly-div", "q3b-gcrd"],
      anim: {
        type: "derive",
        title: String.raw`第一列：换主元、除法、再换主元`,
        params: {
          frames: [
            { tex: String.raw`$$\xrightarrow{r_1\leftrightarrow r_3}\bm{\cA{s+2} & \cA{1}\\ s^2-3 & 2s-2\\ \cA{s^2+s+1} & \cA{s+1}}$$`, note: String.raw`$r_1\leftrightarrow r_3$：次数最低的 $s+2$ 做主元。` },
            { tex: String.raw`$$\xrightarrow{r_2-(s-2)r_1}\bm{s+2 & 1\\ \cA{1} & \cA{s}\\ s^2+s+1 & s+1}$$`, note: String.raw`$s^2-3=(s-2)(s+2)+1$：$r_2\leftarrow r_2-(s-2)r_1$ 只留余数 1。` },
            { tex: String.raw`$$\xrightarrow{r_3-(s-1)r_1}\bm{s+2 & 1\\ 1 & s\\ \cA{3} & \cA{2}}$$`, note: String.raw`$s^2+s+1=(s-1)(s+2)+3$：$r_3\leftarrow r_3-(s-1)r_1$ 只留余数 3。` },
            { tex: String.raw`$$\xrightarrow{r_1\leftrightarrow r_2}\bm{\cA{1} & \cA{s}\\ \cA{s+2} & \cA{1}\\ 3 & 2}$$`, note: String.raw`余数比主元次数低：回到第 1 步，把常数 1 换上来。` },
            { tex: String.raw`$$\xrightarrow{r_2-(s+2)r_1}\bm{1 & s\\ \cA{0} & \cA{-s^2-2s+1}\\ 3 & 2}$$`, note: String.raw`$r_2\leftarrow r_2-(s+2)r_1$：$1-s(s+2)=-s^2-2s+1$。` },
            { tex: String.raw`$$\xrightarrow{r_3-3r_1}\bm{1 & s\\ 0 & -s^2-2s+1\\ \cA{0} & \cA{-3s+2}}$$`, note: String.raw`$r_3\leftarrow r_3-3r_1$：$2-3s$。第一列清零完成。` }
          ]
        }
      }
    },
    {
      id: "s2", part: "Column 1", method: "b3", must: true,
      title: "New pivot 1, clear column 1",
      short: "常数主元 1",
      math: String.raw`$$\xrightarrow{r_1\leftrightarrow r_2}\bm{1 & s\\ s+2 & 1\\ 3 & 2}\xrightarrow[r_3-3r_1]{r_2-(s+2)r_1}\bm{1 & s\\ 0 & -s^2-2s+1\\ 0 & -3s+2}$$`,
      why: String.raw`<p>余数 1 的次数低于原主元 $s+2$，按 Theorem 7.2 第 3 步<mark>重复：换上新的最低次元素</mark>。常数主元一到，第一列一次清零。</p>`,
      deep: String.raw`$$\begin{aligned}r_2-(s+2)r_1&:\ \big[s+2-(s+2),\ 1-s(s+2)\big]=\big[0,\ -s^2-2s+1\big]\\ r_3-3r_1&:\ \big[3-3,\ 2-3s\big]=\big[0,\ -3s+2\big]\end{aligned}$$`,
      kps: ["q3b-elementary"]
    },
    {
      id: "s3", part: "Column 2", method: "b3", must: true,
      title: String.raw`Column 2: pivot $s-\frac23$, remainder $-\frac79$`,
      short: "第二列：余数 $-\\frac79$",
      math: String.raw`$$\xrightarrow{-\frac13r_3,\ r_2\leftrightarrow r_3}\bm{1 & s\\ 0 & s-\frac23\\ 0 & -s^2-2s+1}$$
$$-s^2-2s+1=-\big(s+\tfrac83\big)\big(s-\tfrac23\big)-\tfrac79\ \Rightarrow\ \xrightarrow{r_3+(s+\frac83)r_2}\bm{1 & s\\ 0 & s-\frac23\\ 0 & -\frac79}$$`,
      why: String.raw`<p>忽略第 1 行，第二列次数最低的是 $-3s+2$。<mark>乘 $-\frac13$ 化成首一的 $s-\frac23$</mark> 再换上来，用它去除二次式，余数是常数 $-\frac79$。</p>`,
      deep: String.raw`<p>长除法：$-s^2-2s+1$ 除以 $s-\frac23$。首项商 $-s$：$-s(s-\frac23)=-s^2+\frac23s$，剩 $-\frac83s+1$；再商 $-\frac83$：$-\frac83(s-\frac23)=-\frac83s+\frac{16}9$，剩 $1-\frac{16}9=-\frac79$。</p>
<p>所以商是 $-(s+\frac83)$，$r_3\leftarrow r_3+(s+\frac83)r_2$ 留下余数 $-\frac79$。</p>`,
      check: String.raw`<p>$(s+\frac83)(s-\frac23)=s^2+2s-\frac{16}9$，取负再减 $\frac79$：$-s^2-2s+\frac{16}9-\frac79=-s^2-2s+1$。✓</p>`,
      pre: ["q3b-poly-div"],
      kps: ["q3b-poly-div"]
    },
    {
      id: "s4", part: "Column 2", method: "b3", must: true, result: true,
      title: String.raw`Constant pivot: $R=I$`,
      short: "$R=I$：右互质",
      math: String.raw`$$\xrightarrow{-\frac97r_3,\ r_2\leftrightarrow r_3}\bm{1 & s\\ 0 & 1\\ 0 & s-\frac23}\xrightarrow[r_1-s\,r_2]{r_3-(s-\frac23)r_2}\bm{1 & 0\\ 0 & 1\\ 0 & 0}$$
<p>$R(s)=I$: $N(s)$ and $D(s)$ are right coprime.</p>`,
      why: String.raw`<p>常数 $-\frac79$ 化成 1、换到第 2 行，上下清零得 $\bm{I\\ 0}$。<mark>GCRD 是单位阵（幺模），所以右互质。</mark></p>`,
      deep: String.raw`<p>$I$ 本身就是行 Hermite 形（对角元 1 首一，上方为 0）。互质时 Hermite 形一定是 $\bm{I\\ 0}$（讲义第 15 页："If $N(s)$ and $D(s)$ are coprime, then $R(s)=I$"）。</p>`,
      trap: String.raw`<p>不要在第 2 列停在 $\bm{1 & s\\ 0 & 1}$：上方的 $s$ 次数不低于对角元 1 的次数 0，要用 $r_1-s\,r_2$ 消掉。</p>`,
      kps: ["q3b-hermite", "q3b-coprime"],
      anim: {
        type: "derive",
        title: String.raw`第二列：首一主元、除法、常数主元`,
        params: {
          frames: [
            { tex: String.raw`$$\xrightarrow{-\frac13r_3,\ r_2\leftrightarrow r_3}\bm{1 & s\\ \cA{0} & \cA{s-\frac23}\\ \cA{0} & \cA{-s^2-2s+1}}$$`, note: String.raw`$-3s+2$ 乘 $-\frac13$ 得 $s-\frac23$，再与第 2 行交换（讲义把这两步写成一个初等矩阵）。` },
            { tex: String.raw`$$\xrightarrow{r_3+(s+\frac83)r_2}\bm{1 & s\\ 0 & s-\frac23\\ \cA{0} & \cA{-\frac79}}$$`, note: String.raw`$-s^2-2s+1=-(s+\frac83)(s-\frac23)-\frac79$：余数是常数。` },
            { tex: String.raw`$$\xrightarrow{-\frac97r_3,\ r_2\leftrightarrow r_3}\bm{1 & s\\ \cA{0} & \cA{1}\\ \cA{0} & \cA{s-\frac23}}$$`, note: String.raw`$-\frac79$ 乘 $-\frac97$ 化成 1，换到第 2 行当主元。` },
            { tex: String.raw`$$\xrightarrow{r_3-(s-\frac23)r_2}\bm{1 & s\\ 0 & 1\\ \cA{0} & \cA{0}}$$`, note: String.raw`主元下方清零。` },
            { tex: String.raw`$$\xrightarrow{r_1-s\,r_2}\bm{\cA{1} & \cA{0}\\ 0 & 1\\ 0 & 0}$$`, note: String.raw`主元上方清零：$R=I$，$N$、$D$ 右互质。` }
          ]
        }
      }
    },
    {
      id: "s5", part: "U(s)", method: "b4", result: true,
      title: String.raw`The unimodular $U(s)$`,
      short: "$U(s)$，$\\det U=\\frac37$",
      math: String.raw`$$U=\bm{-\frac17s(3s+8) & 1+\frac67s & \frac17(3s^3-s^2+6s+14)\\[2pt] \frac17(3s+8) & -\frac67 & -\frac17(3s^2-s+13)\\[2pt] -\frac37(s^2+2s-1) & \frac37(2s+1) & \frac37(s^3-s^2+3s+1)},\qquad \det U=\frac37$$`,
      why: String.raw`<p>两种求法：把八个初等矩阵按顺序相乘（讲义第 18 页），或<mark>在 $[\,M\mid I\,]$ 上同步做同样的行变换</mark>，右半边最后就是 $U$（讲义第 19、20 页）。</p>`,
      deep: String.raw`<p>讲义第 18 页的乘积（最右边先做）：</p>
$$U=\underbrace{\bm{1 & -s & 0\\ 0 & 1 & 0\\ 0 & -(s-\frac23) & 1}}_{\text{clear col. 2}}\underbrace{\bm{1 & 0 & 0\\ 0 & 0 & -\frac97\\ 0 & 1 & 0}}_{-\frac97r_3,\ r_2\leftrightarrow r_3}\bm{1 & 0 & 0\\ 0 & 1 & 0\\ 0 & s+\frac83 & 1}\underbrace{\bm{1 & 0 & 0\\ 0 & 0 & -\frac13\\ 0 & 1 & 0}}_{-\frac13r_3,\ r_2\leftrightarrow r_3}\cdots$$
$$\cdots\bm{1 & 0 & 0\\ -(s+2) & 1 & 0\\ -3 & 0 & 1}\bm{0 & 1 & 0\\ 1 & 0 & 0\\ 0 & 0 & 1}\bm{1 & 0 & 0\\ -(s-2) & 1 & 0\\ -(s-1) & 0 & 1}\bm{0 & 0 & 1\\ 0 & 1 & 0\\ 1 & 0 & 0}$$
<p>行列式：两个纯交换各 $-1$，两个"乘常数再交换"的块分别是 $\frac97$ 和 $\frac13$，其余为 1，乘积 $\frac97\cdot\frac13=\frac37$。</p>`,
      check: String.raw`<p>$U$ 第 2 行乘 $M$ 的第 2 列：$\frac17(3s+8)(s+1)-\frac67(2s-2)-\frac17(3s^2-s+13)=\frac17\big[3s^2+11s+8-12s+12-3s^2+s-13\big]=\frac77=1$。✓</p>`,
      kps: ["q3b-unimodular"]
    },
    {
      id: "s6", part: "U(s)", method: "b6",
      title: "What the blocks of $U$ give",
      short: "Bezout 与左分式",
      math: String.raw`$$U=\bm{U_{11} & U_{12}\\ U_{21} & U_{22}}:\qquad U_{11}(s)D(s)+U_{12}(s)N(s)=I,\qquad U_{21}(s)D(s)+U_{22}(s)N(s)=0$$`,
      why: String.raw`<p>上块就是 <mark>Bezout 恒等式</mark>（$Y=U_{11}$，$X=U_{12}$），这是互质的证据；2025-2026 Q3(b) 问的正是它的存在性。</p>`,
      deep: String.raw`<p>$U_{11}$ 是左上 $2\times2$ 块，$U_{12}$ 是右上 $2\times1$ 列，$U_{21}$、$U_{22}$ 是第 3 行。下块给出 $ND^{-1}=-U_{22}^{-1}U_{21}$，一个互质的左分式（讲义第 20 页）；左分式不考（苏老师，Week 8, 2:39）。</p>`,
      kps: ["q3b-bezout-u", "q3b-coprime"]
    }
  ]
});
