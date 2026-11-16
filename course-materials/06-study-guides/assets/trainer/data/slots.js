/* EE7204 Exam Trainer: exam slots (Q1 to Q5, Q3 split into its Part I and Part II halves),
   the method map of each slot (bottom pane, "method" view), the knowledge-point files
   (data/kp/<name>.js) and the problem files (data/problems/<id>.js) in load order. A problem step links a method node through step.method. Part and lecturer:
   Q1, Q2, Q3(a) Part I (Prof. Xie Lihua, School of EEE); Q3(b), Q4, Q5 Part II
   (Prof. Su Rong, School of EEE). Evidence: exam-focus.html (slot map and prediction). */
TRAINER.slots({
  slots: [
    {
      id: "q1", label: "Q1", marks: 20, part: "I",
      title: "Jordan form, $e^{At}$, responses",
      zh: "Jordan 形、$e^{At}$、系统响应",
      method: [
        { id: "m1", label: "特征多项式 $\\det(sI-A)$", must: true },
        { id: "m2", label: "数特征向量：$3-\\rank(A-\\lambda I)$ 定块结构", must: true, deps: ["m1"] },
        { id: "m3", label: "特征向量与广义特征向量链 $(A-\\lambda I)v_2=v_1$", must: true, deps: ["m2"] },
        { id: "m4", label: "$Q=[v_1\\ v_2\\ v_3]$、$Q^{-1}$、$J$；自检 $AQ=QJ$", deps: ["m3"] },
        { id: "m5", label: "$e^{Jt}$：块内的 1 变成 $t$", must: true, deps: ["m2"] },
        { id: "m6", label: "$e^{At}=Qe^{Jt}Q^{-1}$", must: true, deps: ["m4", "m5"] },
        { id: "m7", label: "响应：$e^{At}x_0$ 与 $G(s)U(s)$", must: true, deps: ["m1"] },
        { id: "m8", label: "部分分式、查拉氏表", deps: ["m7"] },
        { id: "m9", label: "稳定性：$\\lambda(A)$ 或 Lyapunov 方程", deps: ["m1"] }
      ]
    },
    {
      id: "q2", label: "Q2", marks: 20, part: "I",
      title: "Controllability, observability, decompositions",
      zh: "能控能观、结构分解",
      method: [
        { id: "n1", label: "写出状态空间（能控标准形等）" },
        { id: "n2", label: "能控矩阵 $\\rank[B\\ AB\\ A^2B]$", must: true, deps: ["n1"] },
        { id: "n3", label: "能观矩阵 $\\rank[C;\\ CA;\\ CA^2]$", must: true, deps: ["n1"] },
        { id: "n4", label: "PBH：在每个特征值处查秩", deps: ["n1"] },
        { id: "n5", label: "参数使秩下降：令行列式为 0", deps: ["n2"] },
        { id: "n6", label: "构造 $Q$：能控子空间基加补全向量", must: true, deps: ["n2"] },
        { id: "n7", label: "$\\bar A=Q^{-1}AQ$ 块三角，读出不能控块", must: true, deps: ["n6"] },
        { id: "n8", label: "可镇定、可检测：看隐藏块的特征值", must: true, deps: ["n7", "n4"] },
        { id: "n9", label: "Kalman 四块分解", deps: ["n7", "n3"] },
        { id: "n10", label: "传递函数只含能控能观部分", deps: ["n9"] },
        { id: "n11", label: "延伸：状态反馈配置极点（第 6 章）", deps: ["n2"], out: false }
      ]
    },
    {
      id: "q3a", label: "Q3(a)", marks: 10, part: "I",
      title: "Stability",
      zh: "稳定性（含非线性系统）",
      method: [
        { id: "a9", label: "建模：由运动方程写状态方程" },
        { id: "a1", label: "平衡点：解 $f(x)=0$", must: true, deps: ["a9"] },
        { id: "a2", label: "线性化：Jacobian 矩阵", must: true, deps: ["a1"] },
        { id: "a3", label: "$\\lambda$(Jacobian) 定局部（指数）稳定", must: true, deps: ["a2"] },
        { id: "a4", label: "检查 $V$ 正定、径向无界", deps: ["a1"] },
        { id: "a5", label: "$\\dot V=\\nabla V\\cdot f(x)$", must: true, deps: ["a4"] },
        { id: "a6", label: "$\\dot V$ 负定或半负定：$\\dot V\\equiv0$ 只在原点", must: true, deps: ["a5"] },
        { id: "a7", label: "BIBO（$G(s)$ 极点）与内部稳定（$\\lambda(A)$）" },
        { id: "a8", label: "Lyapunov 方程 $A^TP+PA=-M$" }
      ]
    },
    {
      id: "q3b", label: "Q3(b)", marks: 10, part: "II",
      title: "Polynomial matrices",
      zh: "多项式矩阵",
      method: [
        { id: "b1", label: "先把所有元素因式分解", must: true },
        { id: "b2", label: "三种初等行变换与初等矩阵", must: true, deps: ["b1"] },
        { id: "b3", label: "化为 $\\bm{R\\\\ 0}$ 或行 Hermite 形", must: true, deps: ["b2"] },
        { id: "b4", label: "$U=E_k\\cdots E_1$，$\\det U$ 为非零常数", deps: ["b3"] },
        { id: "b5", label: "秩与降秩点：子式的公共根", must: true, deps: ["b1"] },
        { id: "b6", label: "互质与 Bezout：对所有 $s$ 列满秩", must: true, deps: ["b5", "b3"] },
        { id: "b7", label: "列次数与 $D_{hc}$：列既约判定", deps: ["b3"] }
      ]
    },
    {
      id: "q4", label: "Q4", marks: 20, part: "II",
      title: "Fractions, coprimeness, column reduction, poles and zeros",
      zh: "多项式分式、互质、列既约、极点零点",
      method: [
        { id: "c1", label: "按列分母写 $D(s)$，$N=GD$", must: true },
        { id: "c2", label: "互质检验：$\\det D$ 的根处 $\\rank\\bm{D\\\\ N}$", must: true, deps: ["c1"] },
        { id: "c3", label: "行变换求 GCRD，约去公因子", must: true, deps: ["c2"] },
        { id: "c4", label: "列次数、$D_{hc}$、列既约判定", must: true, deps: ["c3"] },
        { id: "c5", label: "幺模列变换降列次数", deps: ["c4"] },
        { id: "c6", label: "McMillan 阶 $=\\deg\\det D$", must: true, deps: ["c3"] },
        { id: "c7", label: "极点：所有子式分母的最小公倍式", must: true },
        { id: "c8", label: "零点：最高阶子式通分后分子的最大公因式", must: true, deps: ["c7"] },
        { id: "c9", label: "最小实现维数", deps: ["c6"] }
      ]
    },
    {
      id: "q5", label: "Q5", marks: 20, part: "II",
      title: "Compensator design, internal model, servo",
      zh: "补偿器设计、内模、伺服",
      method: [
        { id: "d1", label: "写 $G=N/D$，定内模 $\\phi(s)$", must: true },
        { id: "d2", label: "闭环特征式 $A\\phi D+BN$", must: true, deps: ["d1"] },
        { id: "d3", label: "选 $\\deg A$、$\\deg B$（正则性）", deps: ["d2"] },
        { id: "d4", label: "比较系数，解线性方程", must: true, deps: ["d3"] },
        { id: "d5", label: "检验跟踪与扰动抑制", must: true, deps: ["d4"] },
        { id: "d6", label: "多变量：常数 $N$，矩阵多项式匹配", deps: ["d1"] },
        { id: "d7", label: "状态空间积分作用：增广系统能控，求 $k$、$k_a$", deps: ["d1"] },
        { id: "d8", label: "降阶追问：$\\phi$ 放进 $A(s)$ 的代价", deps: ["d4"] },
        { id: "d9", label: "最小实现与 Lyapunov 法求 $K$（不考）", out: true }
      ]
    }
  ],
  kpFiles: ["core", "q1", "q2", "q3a", "q3b", "q4", "q5"],
  files: [
    "ay2526-q1",
    "ay2425-q1",
    "ay2324-q1",
    "a1-q2a",
    "a1-q2b",
    "l03-ex3-3",
    "l04a-ex3-2",
    "l04a-ex3-1",
    "l03-ex3-5",
    "ay2526-q2",
    "ay2425-q2",
    "ay2324-q2",
    "a1-q4a",
    "a1-q4b",
    "l01-ex1-3",
    "l06-ex6-2",
    "l06-ex5-10",
    "l06-ex6-10",
    "l06-ex6-11",
    "a1-q5b",
    "ay2526-q3a",
    "ay2425-q3a",
    "ay2324-q3a",
    "a1-q3b",
    "a1-q5a",
    "a1-q1",
    "l05-ex5-s7",
    "l05-ex5-8",
    "l05-ex5-11",
    "a1-q3a",
    "ay2526-q3b",
    "ay2425-q3b",
    "ay2324-q3b",
    "a2-q1",
    "l07-ex7-6",
    "l07-ex7-7",
    "l07-ex7-8",
    "ay2526-q4",
    "ay2425-q4",
    "ay2324-q4",
    "a2-q2",
    "w09-review",
    "l07-ex7-9",
    "l07-ex7-12",
    "l08-ex8-2",
    "ay2526-q5",
    "ay2425-q5",
    "ay2324-q5",
    "a2-q4",
    "l09-ex9-2",
    "l09-ex9-3",
    "l10-ex10-1",
    "l10-ex10-3",
    "a2-q3"
  ]
});
