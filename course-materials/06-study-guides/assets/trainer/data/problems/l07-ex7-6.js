/* EE7204 Exam Trainer problem: Lecture 7 Example 7.6 (Part II, Prof. Su Rong, School of EEE).
   Source: ../01-lecture-notes/07-polynomial-fraction-description/lecture-07-polynomial-fraction-description.md
   (slide 16); solution as on chapter-07-polynomial-fraction-description.html (Example 7.6, which adds the
   row Hermite form), re-verified with exact arithmetic (tmp/exam-trainer/verify/l07-ex7-6.js). */
TRAINER.add({
  id: "l07-ex7-6",
  slot: "q3b",
  order: 50,
  part: "II",
  level: "high",
  levelWhy: String.raw`苏老师（Week 8, 1:20:16）：用初等行变换求 GCRD "frequently appear in the final exam"；要求求解时化到行 Hermite 形（Week 8, 1:14）。本例是这个方法最短的完整示范。`,
  levelRef: "exam-focus.html#h-gcrd",
  title: String.raw`A GCRD by elementary row operations (Example 7.6)`,
  titleZh: String.raw`用初等行变换求 GCRD（例 7.6）`,
  source: {
    kind: "lecture", label: "Lecture 7, Example 7.6", short: "Ex 7.6",
    ref: "../../01-lecture-notes/07-polynomial-fraction-description/lecture-07-polynomial-fraction-description.md"
  },
  badges: [{ kind: "class", text: "苏老师课上讲过：Week 8, 1:08 to 1:30（例 7.6、7.7）" }],
  statement: String.raw`<p>Find a GCRD of the polynomial matrices:</p>
$$D(s)=\bm{s & 3s+1\\ -1 & s^2+s-2},\qquad N(s)=\bm{-1 & s^2+2s-1}$$`,
  idea: String.raw`<p><mark>求 GCRD：把 $D$、$N$ 竖着叠成 $M=\bm{D\\ N}$，用初等行变换化成 $\bm{R\\ 0}$，$R$ 就是 GCRD。</mark>按 Theorem 7.2：每一列先把次数最低的元素换到主元位置，再用多项式除法降低下面元素的次数。</p>
<p>本例第一列有常数 $-1$，最省事；第二列的主元 $s+1$ 正好整除另一个元素。最后把 $R$ 化到行 Hermite 形。</p>`,
  route: [
    String.raw`叠成 $M=\bm{D\\ N}$，第一列常数 $-1$ 换到顶行`,
    String.raw`第一行乘 $-1$，清第一列`,
    String.raw`第二列：$s^3+s^2+s+1=(s^2+1)(s+1)$，消成零行`,
    String.raw`读出 $R$，再 $r_1+s\,r_2$ 化成行 Hermite 形`,
    String.raw`$\det R=s+1$：$N$、$D$ 不互质，约去后阶数从 3 降到 2`
  ],
  time: String.raw`讲义例题；按期末同类小问约 10 分钟。`,
  notes: [
    String.raw`讲义第 16 页给出的 $R(s)=\bm{1 & -s^2-s+2\\ 0 & s+1}$ 是一个 GCRD，但还不是行 Hermite 形（$(1,2)$ 元次数 $2\ge\deg(s+1)$）；chapter 7 指南补了一步 $r_1+s\,r_2$，得 $\bm{1 & 2\\ 0 & s+1}$。两者都是 GCRD，考试按苏老师的要求写 Hermite 形。`,
    String.raw`讲义把第一列清零的几步合成一个箭头；本页逐步写出。`
  ],
  kps: ["q3b-gcrd", "q3b-elementary", "q3b-poly-div", "q3b-hermite", "q3b-coprime"],
  steps: [
    {
      id: "s1", method: "b3", must: true,
      title: "Stack and bring the lowest-degree entry up",
      short: "叠起来，换主元",
      math: String.raw`$$M=\bm{D\\ N}=\bm{s & 3s+1\\ -1 & s^2+s-2\\ -1 & s^2+2s-1}\xrightarrow{r_1\leftrightarrow r_2}\bm{-1 & s^2+s-2\\ s & 3s+1\\ -1 & s^2+2s-1}$$`,
      why: String.raw`<p>Theorem 7.2 第 1 步：<mark>第一列次数最低的元素换到第一行</mark>。这里有常数 $-1$（次数 0），是最好的主元：常数可以整除一切。</p>`,
      deep: String.raw`<p>$-1$ 出现在第 2、3 行，任选一个。选第 2 行（来自 $D$）和选第 3 行（来自 $N$）都可以，最后的 Hermite 形相同。</p>`,
      pre: ["q3b-elementary"],
      kps: ["q3b-gcrd"]
    },
    {
      id: "s2", method: "b3", must: true,
      title: "Clear column 1",
      short: "清第一列",
      math: String.raw`$$\xrightarrow{-r_1}\ \xrightarrow[r_3+r_1]{r_2-s\,r_1}\ \bm{1 & -s^2-s+2\\ 0 & s^3+s^2+s+1\\ 0 & s+1}$$`,
      why: String.raw`<p>先把主元化成 1（乘常数 $-1$），再用<mark>主元行的多项式倍数</mark>消掉同列的其他元素。</p>`,
      deep: String.raw`$$\begin{aligned}r_2-s\,r_1&:\ \ 3s+1-s(-s^2-s+2)=s^3+s^2+s+1\\ r_3+r_1&:\ \ s^2+2s-1+(-s^2-s+2)=s+1\end{aligned}$$
<p>注意 $r_3+r_1$ 用的是已经乘过 $-1$ 的第 1 行 $[1,\ -s^2-s+2]$，所以第一列 $-1+1=0$。</p>`,
      kps: ["q3b-elementary"],
      anim: {
        type: "derive",
        title: String.raw`第一列：主元 $-1$`,
        params: {
          frames: [
            { tex: String.raw`$$\bm{-1 & s^2+s-2\\ s & 3s+1\\ -1 & s^2+2s-1}$$`, note: String.raw`交换后，常数 $-1$ 在主元位置。` },
            { tex: String.raw`$$\xrightarrow{-r_1}\bm{\cA{1} & \cA{-s^2-s+2}\\ s & 3s+1\\ -1 & s^2+2s-1}$$`, note: String.raw`$r_1\leftarrow-r_1$（$E_1(-1)$）：主元化成 1。` },
            { tex: String.raw`$$\xrightarrow{r_2-s\,r_1}\bm{1 & -s^2-s+2\\ \cA{0} & \cA{s^3+s^2+s+1}\\ -1 & s^2+2s-1}$$`, note: String.raw`$r_2\leftarrow r_2-s\,r_1$：$3s+1+s(s^2+s-2)=s^3+s^2+s+1$。` },
            { tex: String.raw`$$\xrightarrow{r_3+r_1}\bm{1 & -s^2-s+2\\ 0 & s^3+s^2+s+1\\ \cA{0} & \cA{s+1}}$$`, note: String.raw`$r_3\leftarrow r_3+r_1$：$s^2+2s-1-s^2-s+2=s+1$。第一列清零完成。` }
          ]
        }
      }
    },
    {
      id: "s3", method: "b3", must: true,
      title: String.raw`Column 2: pivot $s+1$`,
      short: "第二列：主元 $s+1$",
      math: String.raw`$$s^3+s^2+s+1=(s^2+1)(s+1)\ \Rightarrow\ r_2-(s^2+1)\,r_3=\bm{0 & 0}$$
$$\xrightarrow{r_2\leftrightarrow r_3}\bm{1 & -s^2-s+2\\ 0 & s+1\\ 0 & 0}$$`,
      why: String.raw`<p>忽略第 1 行，第二列次数最低的是 $s+1$。<mark>除法余数为 0</mark>：$s+1$ 整除 $s^3+s^2+s+1$，一次就消成零行。</p>`,
      deep: String.raw`<p>分组分解：$s^3+s^2+s+1=s^2(s+1)+(s+1)=(s^2+1)(s+1)$。所以 $r_2-(s^2+1)r_3$ 把第 2 行变成 $[0\ \ 0]$，再交换第 2、3 行，让零行在最下面。</p>
<p>如果余数不是 0，就要像例 7.7 那样继续"换主元、再除"，直到下面全为零。</p>`,
      pre: ["q3b-poly-div"],
      kps: ["q3b-poly-div"]
    },
    {
      id: "s4", method: "b3", must: true, result: true,
      title: "Read off the GCRD, in row Hermite form",
      short: "GCRD 与 Hermite 形",
      math: String.raw`$$R(s)=\bm{1 & -s^2-s+2\\ 0 & s+1}\xrightarrow{r_1+s\,r_2}\bm{1 & 2\\ 0 & s+1}$$
<p>GCRD (row Hermite form): $R(s)=\bm{1 & 2\\ 0 & s+1}$.</p>`,
      why: String.raw`<p>上面两行就是一个 GCRD。行 Hermite 形还要求<mark>对角线上方元素的次数低于对角元</mark>：$-s^2-s+2$ 的次数 2 不低于 $s+1$ 的次数 1，所以再做一次除法。</p>`,
      deep: String.raw`<p>用对角元 $s+1$ 去除 $-s^2-s+2$：$-s^2-s+2=-s(s+1)+2$，商 $-s$，余数 2。所以 $r_1+s\,r_2$ 把 $(1,2)$ 元变成 2（次数 0 $\lt$ 1）。</p>
<p>讲义停在上三角的那一步；它也是 GCRD（差一个幺模因子），但 Hermite 形唯一，苏老师批改时要的是它。</p>`,
      check: String.raw`<p>$\det R=1\cdot(s+1)=s+1$，两种形式相同（行变换 $E_{12}(s)$ 的行列式是 1）。✓</p>`,
      kps: ["q3b-hermite", "q3b-gcrd"],
      anim: {
        type: "derive",
        title: String.raw`第二列与 Hermite 形`,
        params: {
          frames: [
            { tex: String.raw`$$\bm{1 & -s^2-s+2\\ 0 & s^3+s^2+s+1\\ 0 & s+1}$$`, note: String.raw`第二列（忽略第 1 行）：主元取次数最低的 $s+1$。` },
            { tex: String.raw`$$\xrightarrow{r_2-(s^2+1)r_3}\bm{1 & -s^2-s+2\\ \cA{0} & \cA{0}\\ 0 & s+1}$$`, note: String.raw`$s^3+s^2+s+1=(s^2+1)(s+1)$：余数 0，第 2 行成为零行。` },
            { tex: String.raw`$$\xrightarrow{r_2\leftrightarrow r_3}\bm{1 & -s^2-s+2\\ \cA{0} & \cA{s+1}\\ \cA{0} & \cA{0}}$$`, note: String.raw`交换第 2、3 行：零行放到最下面。讲义的 $R$ 在这里读出。` },
            { tex: String.raw`$$\xrightarrow{r_1+s\,r_2}\bm{\cA{1} & \cA{2}\\ 0 & s+1\\ 0 & 0}$$`, note: String.raw`$r_1\leftarrow r_1+s\,r_2$：$-s^2-s+2+s(s+1)=2$，次数低于对角元 $s+1$。这就是行 Hermite 形。` }
          ]
        }
      }
    },
    {
      id: "s5", method: "b6",
      title: "What the GCRD removes",
      short: "约去后的分式",
      math: String.raw`$$\det D=s^3+s^2+s+1=(s+1)(s^2+1),\qquad \det R=s+1$$
$$\tilde D=DR^{-1}=\bm{s & 1\\ -1 & s},\qquad \tilde N=NR^{-1}=\bm{-1 & s+1},\qquad \det\tilde D=s^2+1$$`,
      why: String.raw`<p>$\det R=s+1$ 不是常数：<mark>$N$、$D$ 不右互质</mark>，分式 $ND^{-1}$ 的阶可以从 $\deg\det D=3$ 降到 2。</p>`,
      deep: String.raw`<p>验证 $\tilde DR=D$：</p>
$$\bm{s & 1\\ -1 & s}\bm{1 & 2\\ 0 & s+1}=\bm{s & 2s+s+1\\ -1 & -2+s(s+1)}=\bm{s & 3s+1\\ -1 & s^2+s-2}$$
<p>以及 $\tilde NR=\big[-1,\ -2+(s+1)^2\big]=\big[-1,\ s^2+2s-1\big]=N$。行列式次数相加：$3=2+1$。</p>`,
      check: String.raw`<p>用秩检验对照：$\det D$ 的根是 $-1$ 和 $\pm j$。$s=-1$：$M(-1)=\bm{-1&-2\\-1&-2\\-1&-2}$，秩 1，不互质；$s=\pm j$ 处秩为 2。降秩点正好是 $\det R$ 的根。✓</p>`,
      kps: ["q3b-coprime", "q3b-root-test"]
    }
  ]
});
