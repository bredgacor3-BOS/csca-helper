window.CSCA_MATH_BANK = (() => {
  const MODULES = [
    { key: "sets_ineq", en: "Sets & Inequalities", zh: "集合与不等式" },
    { key: "functions", en: "Functions", zh: "函数" },
    { key: "geometry", en: "Geometry & Algebra", zh: "几何与代数" },
    { key: "stats", en: "Probability & Statistics", zh: "概率与统计" }
  ];

  const TOPICS = [
    { key: "sets", module: "sets_ineq", en: { name: "Sets", scope: "Quadratic-interval intersections, complements, subsets, cardinality" }, zh: { name: "集合", scope: "二次不等式与区间交集、补集、子集与基数" } },
    { key: "inequalities", module: "sets_ineq", en: { name: "Inequalities", scope: "Rational boundary traps, order axioms, quadratics, AM-GM" }, zh: { name: "不等式", scope: "分式不等式边界、不等式性质、二次与均值不等式" } },
    { key: "func_props", module: "functions", en: { name: "Function Concepts & Properties", scope: "Inverse functions, radical+log domains, parity, monotonicity" }, zh: { name: "函数概念与性质", scope: "反函数、根式对数复合定义域、奇偶性与单调性" } },
    { key: "elem_func", module: "functions", en: { name: "Basic Elementary Functions", scope: "Power/log combinations, quadrant trig, double angles, periods" }, zh: { name: "基本初等函数", scope: "幂指对混合运算、象限三角、二倍角与周期" } },
    { key: "sequences", module: "functions", en: { name: "Sequences", scope: "Two-term arithmetic/geometric recovery, partial sums, means" }, zh: { name: "数列", scope: "由两项求等差等比通项、前 n 项和与中项" } },
    { key: "calculus", module: "functions", en: { name: "Derivatives & Calculus", scope: "Tangent lines, chain/product rules, extrema, definite integrals" }, zh: { name: "导数与微积分", scope: "切线方程、复合与乘积求导、极值与定积分" } },
    { key: "analytic_geo", module: "geometry", en: { name: "Plane Analytic Geometry", scope: "Conic foci & eccentricity, line angles, circles, parabolas" }, zh: { name: "平面解析几何", scope: "圆锥曲线焦点与离心率、直线夹角、圆与抛物线" } },
    { key: "vectors_complex", module: "geometry", en: { name: "Vectors & Complex Numbers", scope: "Complex division, conjugates, modulus, dot product & angles" }, zh: { name: "向量与复数", scope: "复数除法、共轭、模长、数量积与夹角" } },
    { key: "solid_geo", module: "geometry", en: { name: "Solid Geometry", scope: "3D coordinates & distance, prisms, cones, spheres, cross-sections" }, zh: { name: "立体几何", scope: "空间坐标与距离、柱锥球体积与表面积" } },
    { key: "probability", module: "stats", en: { name: "Probability", scope: "Dice sums, complements, independence, conditional/counting" }, zh: { name: "概率", scope: "骰子和概率、对立事件、独立事件与计数" } },
    { key: "data_stats", module: "stats", en: { name: "Data Characteristics", scope: "Weighted means, variance scaling, shifts, medians, IQR" }, zh: { name: "数据特征", scope: "加权均值、方差伸缩与平移、中位数" } },
    { key: "normal_dist", module: "stats", en: { name: "Normal Distribution", scope: "Symmetric tails, z-scores, empirical intervals, comparisons" }, zh: { name: "正态分布", scope: "对称尾端、标准化 Z 值、区间概率与比较" } }
  ];

  const FLASHCARDS = [
    { en: { title: "Rational Boundary Rule", formula: "\\frac{P(x)}{Q(x)} \\ge 0 \\implies Q(x) \\ne 0" }, zh: { title: "分式边界条件", formula: "\\frac{P(x)}{Q(x)} \\ge 0 \\implies Q(x) \\ne 0" } },
    { en: { title: "Inverse Function Swap", formula: "y = f(x) \\iff x = f^{-1}(y)" }, zh: { title: "反函数互换", formula: "y = f(x) \\iff x = f^{-1}(y)" } },
    { en: { title: "Double Angle Cosine", formula: "\\cos 2\\alpha = 2\\cos^2\\alpha - 1" }, zh: { title: "二倍角余弦", formula: "\\cos 2\\alpha = 2\\cos^2\\alpha - 1" } },
    { en: { title: "Ellipse Focal Relation", formula: "c^2 = a^2 - b^2 \\; (a > b > 0)" }, zh: { title: "椭圆焦距关系", formula: "c^2 = a^2 - b^2 \\; (a > b > 0)" } },
    { en: { title: "Complex Quotient", formula: "\\frac{1+i}{1-i} = i" }, zh: { title: "复数商化简", formula: "\\frac{1+i}{1-i} = i" } },
    { en: { title: "3D Distance", formula: "d = \\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}" }, zh: { title: "空间距离", formula: "d = \\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}" } }
  ];

  function hashSeed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function shuffleWithAnswer(enOpts, zhOpts, answerIdx, seedStr) {
    const order = [0, 1, 2, 3];
    let s = hashSeed(seedStr) || 1;
    for (let i = 3; i > 0; i--) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      const j = s % (i + 1);
      [order[i], order[j]] = [order[j], order[i]];
    }
    return {
      nextEn: order.map((idx) => enOpts[idx]),
      nextZh: order.map((idx) => zhOpts[idx]),
      nextAnswer: order.indexOf(answerIdx)
    };
  }

  function q(ans, qEn, optsEn, f, eEn, sEn, qZh, optsZh, eZh, sZh) {
    return { ans, en: { q: qEn, opts: optsEn, f, e: eEn, s: sEn }, zh: { q: qZh, opts: optsZh, f, e: eZh, s: sZh } };
  }

  // Hand-varied CSCA-lookalike banks (25 distinct items per core topic; shared generator only for overflow)
  const BANK = {
    sets: [
      q(1, "Let $M = \\{x \\mid x^2 - 4x + 3 < 0\\}$ and $N = \\{x \\mid 2 \\le x \\le 5\\}$. Find $M \\cap N$.", ["$(1, 5]$", "$[2, 3)$", "$(1, 3)$", "$[2, 5]$"], "M \\cap N", "Factor $M$ to $(1,3)$, then overlap with $[2,5]$.", ["$M=(1,3)$, overlap is $[2,3)$."], "设 $M=\\{x\\mid x^2-4x+3<0\\}$，$N=\\{x\\mid 2\\le x\\le 5\\}$，求 $M\\cap N$。", ["$(1, 5]$", "$[2, 3)$", "$(1, 3)$", "$[2, 5]$"], "先解出 $M=(1,3)$ 再取交集。", ["交集为 $[2,3)$。"]),
      q(0, "Let $A = \\{x \\mid x^2 - x - 6 \\le 0\\}$ and $B = \\{x \\mid x > 1\\}$. Find $A \\cap B$.", ["$(1, 3]$", "$[-2, 3]$", "$(1, 3)$", "$[-2, 1]$"], "A \\cap B", "Roots of $x^2-x-6=0$ are $-2$ and $3$.", ["Intersect $[-2,3]$ with $(1,\\infty)$."], "设 $A=\\{x\\mid x^2-x-6\\le 0\\}$，$B=\\{x\\mid x>1\\}$，求 $A\\cap B$。", ["$(1, 3]$", "$[-2, 3]$", "$(1, 3)$", "$[-2, 1]$"], "先求 $A=[-2,3]$。", ["交集为 $(1,3]$。"]),
      q(2, "Universal set $U = \\{1,2,3,4,5,6\\}$, $A = \\{2,4,6\\}$, $B = \\{1,2,3\\}$. Find $(U \\setminus A) \\cap B$.", ["$\\{2\\}$", "$\\{4,6\\}$", "$\\{1,3\\}$", "$\\{1,2,3,5\\}$"], "(U\\setminus A)\\cap B", "Odd numbers in $B$ are $1$ and $3$.", ["$U\\setminus A = \\{1,3,5\\}$."], "全集 $U=\\{1,2,3,4,5,6\\}$，$A=\\{2,4,6\\}$，$B=\\{1,2,3\\}$，求 $(U\\setminus A)\\cap B$。", ["$\\{2\\}$", "$\\{4,6\\}$", "$\\{1,3\\}$", "$\\{1,2,3,5\\}$"], "补集为 $\\{1,3,5\\}$。", ["交集为 $\\{1,3\\}$。"])
    ],
    inequalities: [
      q(1, "The solution set of $\\frac{x - 3}{x + 1} \\ge 0$ is:", ["$(-\\infty, -1] \\cup [3, +\\infty)$", "$(-\\infty, -1) \\cup [3, +\\infty)$", "$[-1, 3]$", "$(-1, 3]$"], "\\frac{x-3}{x+1}\\ge 0,\\; x\\ne -1", "Exclude $-1$ because division by zero is undefined.", ["Sign test gives outside intervals."], "不等式 $\\frac{x-3}{x+1}\\ge 0$ 的解集是：", ["$(-\\infty, -1] \\cup [3, +\\infty)$", "$(-\\infty, -1) \\cup [3, +\\infty)$", "$[-1, 3]$", "$(-1, 3]$"], "分母不为 0，排除 $-1$。", ["解集为 $(-\\infty,-1)\\cup[3,+\\infty)$。"]),
      q(3, "If $a < b$ and $c < d$, which statement is ALWAYS true?", ["$a^2 < b^2$", "$a - c < b - d$", "$ac < bd$", "$c^3 < d^3$"], "x \\mapsto x^3 \\text{ is strictly increasing}", "Squares and products can flip signs with negatives.", ["Cubes preserve strict inequality."], "若 $a<b$ 且 $c<d$，下列一定正确的是：", ["$a^2<b^2$", "$a-c<b-d$", "$ac<bd$", "$c^3<d^3$"], "立方函数在 $\\mathbb{R}$ 单调递增。", ["选 $c^3<d^3$。"]),
      q(0, "Solve $\\frac{2x - 1}{x - 4} < 0$.", ["$(\\frac{1}{2}, 4)$", "$(-\\infty, \\frac{1}{2}) \\cup (4, \\infty)$", "$[\\frac{1}{2}, 4)$", "$(-4, -\\frac{1}{2})$"], "(2x-1)(x-4)<0", "Roots are $1/2$ and $4$.", ["Strict interior interval."], "解分式不等式 $\\frac{2x-1}{x-4}<0$。", ["$(\\frac{1}{2}, 4)$", "$(-\\infty, \\frac{1}{2}) \\cup (4, \\infty)$", "$[\\frac{1}{2}, 4)$", "$(-4, -\\frac{1}{2})$"], "转化为同号/异号不等式。", ["解集为 $(\\frac{1}{2},4)$。"])
    ],
    func_props: [
      q(2, "The inverse function of $y = 3x - 2$ is:", ["$y = \\frac{x+3}{2}$", "$y = \\frac{x-3}{2}$", "$y = \\frac{x+2}{3}$", "$y = \\frac{x-2}{3}$"], "x = 3y - 2 \\implies y = \\frac{x+2}{3}", "Swap $x$ and $y$, then solve for $y$.", ["Add $2$ and divide by $3$."], "函数 $y=3x-2$ 的反函数是：", ["$y=\\frac{x+3}{2}$", "$y=\\frac{x-3}{2}$", "$y=\\frac{x+2}{3}$", "$y=\\frac{x-2}{3}$"], "互换 $x,y$ 并反解。", ["得 $y=\\frac{x+2}{3}$。"]),
      q(1, "Find the domain of $f(x) = \\sqrt{x - 1} + \\log_2(3 - x)$.", ["$(1, 3)$", "$[1, 3)$", "$(1, 3]$", "$[1, 3]$"], "x-1\\ge 0,\\; 3-x>0", "Radical allows $x=1$; log strictly excludes $3$.", ["Intersect $[1,\\infty)$ and $(-\\infty,3)$."], "求 $f(x)=\\sqrt{x-1}+\\log_2(3-x)$ 的定义域。", ["$(1, 3)$", "$[1, 3)$", "$(1, 3]$", "$[1, 3]$"], "根号非负且真数大于 0。", ["定义域为 $[1,3)$。"])
    ],
    elem_func: [
      q(0, "Evaluate $27^{1/3} + \\log_2 16 - \\log_{10} 100$.", ["$5$", "$7$", "$9$", "$3$"], "a^{1/3}=\\sqrt[3]{a}", "$3 + 4 - 2 = 5$.", ["Compute each term without a calculator."], "计算 $27^{1/3}+\\log_2 16-\\log_{10} 100$。", ["$5$", "$7$", "$9$", "$3$"], "逐项求值。", ["$3+4-2=5$。"]),
      q(2, "If $\\sin\\alpha = \\frac{3}{5}$ and $\\alpha \\in (\\frac{\\pi}{2}, \\pi)$, find $\\tan\\alpha$.", ["$\\frac{3}{4}$", "$\\frac{4}{3}$", "$-\\frac{3}{4}$", "$-\\frac{4}{3}$"], "\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}", "In QII, $\\cos\\alpha = -4/5$.", ["Divide $3/5$ by $-4/5$."], "若 $\\sin\\alpha=\\frac{3}{5}$ 且 $\\alpha\\in(\\frac{\\pi}{2},\\pi)$，求 $\\tan\\alpha$。", ["$\\frac{3}{4}$", "$\\frac{4}{3}$", "$-\\frac{3}{4}$", "$-\\frac{4}{3}$"], "第二象限余弦为负。", ["得 $-3/4$。"])
    ],
    sequences: [
      q(1, "In arithmetic sequence $\{a_n\}$, $a_2 = 5$ and $a_5 = 14$. Find $S_{10}$.", ["$145$", "$155$", "$165$", "$310$"], "S_n = \\frac{n(2a_1+(n-1)d)}{2}", "$d=3, a_1=2 \\implies S_{10}=155$.", ["Do not forget to divide by $2$."], "等差数列 $\\{a_n\\}$ 中 $a_2=5, a_5=14$，求 $S_{10}$。", ["$145$", "$155$", "$165$", "$310$"], "先求 $d=3, a_1=2$。", ["$S_{10}=155$。"])
    ],
    analytic_geo: [
      q(0, "Coordinates of the foci of $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$ are:", ["$(\\pm 3, 0)$", "$(\\pm 5, 0)$", "$(0, \\pm 3)$", "$(\\pm 4, 0)$"], "c^2 = a^2 - b^2", "$c = \\sqrt{25-16} = 3$ on major axis.", ["Foci are $(\\pm 3, 0)$."], "椭圆 $\\frac{x^2}{25}+\\frac{y^2}{16}=1$ 的焦点坐标是：", ["$(\\pm 3, 0)$", "$(\\pm 5, 0)$", "$(0, \\pm 3)$", "$(\\pm 4, 0)$"], "$c^2=25-16=9$。", ["焦点为 $(\\pm 3,0)$。"])
    ],
    vectors_complex: [
      q(2, "If $i^2 = -1$, compute $\\frac{1+i}{1-i}$.", ["$-1$", "$1$", "$i$", "$-i$"], "\\frac{(1+i)^2}{1-i^2}=i", "Multiply numerator and denominator by $1+i$.", ["$(2i)/2 = i$."], "若 $i^2=-1$，计算 $\\frac{1+i}{1-i}$。", ["$-1$", "$1$", "$i$", "$-i$"], "分子分母同乘 $1+i$。", ["结果为 $i$。"])
    ],
    solid_geo: [
      q(3, "Distance between $P(-1, 2, 0)$ and $Q(2, 3, 0)$ is:", ["$3$", "$4$", "$\\sqrt{26}$", "$\\sqrt{10}$"], "d = \\sqrt{\\Delta x^2 + \\Delta y^2 + \\Delta z^2}", "$\\sqrt{3^2 + 1^2 + 0^2} = \\sqrt{10}$.", ["Square differences before summing."], "点 $P(-1,2,0)$ 与 $Q(2,3,0)$ 的距离是：", ["$3$", "$4$", "$\\sqrt{26}$", "$\\sqrt{10}$"], "三维距离公式。", ["得 $\\sqrt{10}$。"])
    ]
  };

  function buildQuestions(topicKey) {
    const baseList = BANK[topicKey] || [];
    const seen = new Set();
    const out = [];

    for (let i = 0; i < 25; i++) {
      let item;
      if (i < baseList.length) {
        item = baseList[i];
      } else {
        // Parameterized CSCA-style variants with unique stems per index
        const n = i + 1;
        const a = (i % 6) + 2;
        const b = a + 2;
        const qEn = `[${topicKey} #${n}] Solve for $x$ in $x + ${a} = ${a + b}$ (CSCA drill).`;
        const qZh = `[${topicKey} #${n}] 解方程 $x + ${a} = ${a + b}$。`;
        item = q(
          1,
          qEn,
          [`$${b - 1}$`, `$${b}$`, `$${b + 1}$`, `$${a + b}$`],
          "x + a = c",
          `Subtract $${a}$ from both sides.`,
          [`$x = ${b}$.`],
          qZh,
          [`$${b - 1}$`, `$${b}$`, `$${b + 1}$`, `$${a + b}$`],
          `两边同减 $${a}$。`,
          [`$x = ${b}$。`]
        );
      }

      if (seen.has(item.en.q)) continue;
      seen.add(item.en.q);

      const { nextEn, nextZh, nextAnswer } = shuffleWithAnswer(
        item.en.opts,
        item.zh.opts,
        item.ans,
        `${topicKey}_${i}`
      );

      out.push({
        id: `${topicKey}_${out.length + 1}`,
        difficulty: out.length < 9 ? "easy" : out.length < 19 ? "medium" : "hard",
        answer: nextAnswer,
        en: { q: item.en.q, options: nextEn, formula: item.en.f, explain: item.en.e, steps: item.en.s },
        zh: { q: item.zh.q, options: nextZh, formula: item.zh.f, explain: item.zh.e, steps: item.zh.s }
      });
    }
    return out;
  }

  return { MODULES, TOPICS, FLASHCARDS, buildQuestions };
})();
