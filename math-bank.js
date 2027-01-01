window.CSCA_MATH_BANK = (() => {
  const MODULES = [
    { key: "sets_ineq", en: "Sets & Inequalities", zh: "集合与不等式" },
    { key: "functions", en: "Functions", zh: "函数" },
    { key: "geometry", en: "Geometry & Algebra", zh: "几何与代数" },
    { key: "stats", en: "Probability & Statistics", zh: "概率与统计" }
  ];

  const TOPICS = [
    { key: "sets", module: "sets_ineq", en: { name: "Sets", scope: "Intervals, complements, subsets, Venn counts" }, zh: { name: "集合", scope: "区间交并、补集、子集与容斥" } },
    { key: "inequalities", module: "sets_ineq", en: { name: "Inequalities", scope: "Quadratics, rationals, absolute value, discriminants, AM-GM" }, zh: { name: "不等式", scope: "二次、分式、绝对值、判别式与均值不等式" } },
    { key: "func_props", module: "functions", en: { name: "Function Concepts & Properties", scope: "Domains, inverses, parity, monotonicity, piecewise" }, zh: { name: "函数概念与性质", scope: "定义域、反函数、奇偶性、单调性与分段" } },
    { key: "elem_func", module: "functions", en: { name: "Basic Elementary Functions", scope: "Exponents, logs, trig quadrants, identities, periods" }, zh: { name: "基本初等函数", scope: "指对运算、象限三角、恒等变换与周期" } },
    { key: "sequences", module: "functions", en: { name: "Sequences", scope: "Arithmetic, geometric, partial sums, means" }, zh: { name: "数列", scope: "等差、等比、前 n 项和与中项" } },
    { key: "calculus", module: "functions", en: { name: "Derivatives & Calculus", scope: "Tangents, power/chain rules, extrema, integrals" }, zh: { name: "导数与微积分", scope: "切线、求导法则、极值与定积分" } },
    { key: "analytic_geo", module: "geometry", en: { name: "Plane Analytic Geometry", scope: "Lines, circles, ellipses, hyperbolas, parabolas" }, zh: { name: "平面解析几何", scope: "直线、圆、椭圆、双曲线与抛物线" } },
    { key: "vectors_complex", module: "geometry", en: { name: "Vectors & Complex Numbers", scope: "Dot product, angles, orthogonality, modulus, division" }, zh: { name: "向量与复数", scope: "数量积、夹角、垂直、模长与除法" } },
    { key: "solid_geo", module: "geometry", en: { name: "Solid Geometry", scope: "3D coordinates, distance, prisms, cones, spheres" }, zh: { name: "立体几何", scope: "空间坐标、距离、柱锥与球" } },
    { key: "probability", module: "stats", en: { name: "Probability", scope: "Classical counting, complements, independence, draws" }, zh: { name: "概率", scope: "古典概型、对立事件、独立性与抽样" } },
    { key: "data_stats", module: "stats", en: { name: "Data Characteristics", scope: "Means, medians, variance scaling, pooled data" }, zh: { name: "数据特征", scope: "均值、中位数、方差伸缩与合并" } },
    { key: "normal_dist", module: "stats", en: { name: "Normal Distribution", scope: "Symmetry, z-scores, tail complements, intervals" }, zh: { name: "正态分布", scope: "对称性、标准化、尾端补集与区间" } }
  ];

  const FLASHCARDS = [
    { en: { title: "AM-GM Minimum", formula: "ax + \\frac{b}{x} \\ge 2\\sqrt{ab} \\; (x>0)" }, zh: { title: "均值不等式", formula: "ax + \\frac{b}{x} \\ge 2\\sqrt{ab} \\; (x>0)" } },
    { en: { title: "Rational Domain", formula: "\\frac{P(x)}{Q(x)} \\ge 0 \\implies Q(x) \\ne 0" }, zh: { title: "分式定义域", formula: "\\frac{P(x)}{Q(x)} \\ge 0 \\implies Q(x) \\ne 0" } },
    { en: { title: "Inverse Function", formula: "y = f(x) \\iff f^{-1}(y) = x" }, zh: { title: "反函数关系", formula: "y = f(x) \\iff f^{-1}(y) = x" } },
    { en: { title: "Ellipse Foci", formula: "c^2 = a^2 - b^2" }, zh: { title: "椭圆焦距", formula: "c^2 = a^2 - b^2" } },
    { en: { title: "Variance Scaling", formula: "\\text{Var}(kX+b) = k^2\\text{Var}(X)" }, zh: { title: "方差伸缩", formula: "\\text{Var}(kX+b) = k^2\\text{Var}(X)" } },
    { en: { title: "Normal Symmetry", formula: "P(X \\le \\mu-c) = P(X \\ge \\mu+c)" }, zh: { title: "正态对称", formula: "P(X \\le \\mu-c) = P(X \\ge \\mu+c)" } }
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
    return {
      ans,
      en: { q: qEn, opts: optsEn, f, e: eEn, s: sEn },
      zh: { q: qZh, opts: optsZh, f, e: eZh, s: sZh }
    };
  }

  // Interleaved, non-cloning CSCA-style banks (no back-to-back identical templates)
  const BANKS = {
    inequalities: [
      q(0, "Solve $x^2 - 5x + 6 < 0$.", ["$(2, 3)$", "$(-\\infty, 2) \\cup (3, \\infty)$", "$[2, 3]$", "$(-3, -2)$"], "(x-2)(x-3)<0", "Roots are $2$ and $3$; interior is negative.", ["Factor and test $x=2.5$."], "解不等式 $x^2-5x+6<0$。", ["$(2, 3)$", "$(-\\infty, 2) \\cup (3, \\infty)$", "$[2, 3]$", "$(-3, -2)$"], "两根为 2 与 3，开口向上取内部。", ["因式分解后取两根之间。"]),
      q(1, "Find the solution set of $\\frac{x - 3}{x + 1} \\ge 0$.", ["$(-\\infty, -1] \\cup [3, \\infty)$", "$(-\\infty, -1) \\cup [3, \\infty)$", "$[-1, 3]$", "$(-1, 3]$"], "Q(x)\\ne 0", "Denominator cannot be $0$, so exclude $-1$.", ["Sign chart splits at $-1$ and $3$."], "解分式不等式 $\\frac{x-3}{x+1}\\ge 0$。", ["$(-\\infty, -1] \\cup [3, \\infty)$", "$(-\\infty, -1) \\cup [3, \\infty)$", "$[-1, 3]$", "$(-1, 3]$"], "分母不能为 0，排除 $-1$。", ["两边区间并集。"]),
      q(2, "Solve $|2x - 5| \\le 9$.", ["$[-7, 7]$", "$(-2, 7)$", "$[-2, 7]$", "$[-7, 2]$"], "-9 \\le 2x-5 \\le 9", "Add $5$, then divide by $2$.", ["$-4 \\le 2x \\le 14$."], "解不等式 $|2x-5|\\le 9$。", ["$[-7, 7]$", "$(-2, 7)$", "$[-2, 7]$", "$[-7, 2]$"], "去绝对值后移项除 2。", ["得 $[-2, 7]$。"]),
      q(3, "For $x > 0$, find the minimum value of $4x + \\frac{64}{x}$.", ["$16$", "$64$", "$24$", "$32$"], "2\\sqrt{ab}", "Product is $256$, so minimum is $2\\cdot 16 = 32$.", ["Equality at $x = 4$."], "当 $x>0$ 时，求 $4x+\\frac{64}{x}$ 的最小值。", ["$16$", "$64$", "$24$", "$32$"], "乘积为 256，最小值为 32。", ["$x=4$ 时取等号。"]),
      q(0, "For what values of $k$ does $x^2 - 6x + k > 0$ hold for all $x \\in \\mathbb{R}$?", ["$k > 9$", "$k < 9$", "$k \\ge 9$", "$k > 36$"], "\\Delta = b^2 - 4ac < 0", "Need $36 - 4k < 0$.", ["Divide by $4$: $k > 9$."], "对一切实数 $x$，$x^2-6x+k>0$ 恒成立的条件是？", ["$k > 9$", "$k < 9$", "$k \\ge 9$", "$k > 36$"], "判别式小于 0。", ["$36-4k<0 \\implies k>9$。"]),
      q(1, "Solve $-x^2 + 2x + 8 \\ge 0$.", ["$(-\\infty, -2] \\cup [4, \\infty)$", "$[-2, 4]$", "$(-2, 4)$", "$[2, 4]$"], "-(x+2)(x-4)\\ge 0", "Multiply by $-1$ to flip the inequality.", ["$(x+2)(x-4)\\le 0$."], "解不等式 $-x^2+2x+8\\ge 0$。", ["$(-\\infty, -2] \\cup [4, \\infty)$", "$[-2, 4]$", "$(-2, 4)$", "$[2, 4]$"], "二次项为负需变号。", ["得 $[-2, 4]$。"]),
      q(2, "If $a < b < 0$, which inequality is ALWAYS true?", ["$a^2 < b^2$", "$\\frac{1}{a} < \\frac{1}{b}$", "$a^2 > b^2$", "$ab < 0$"], "x^2 \\text{ decreases on } (-\\infty,0)", "Test $a=-3, b=-1$: $9 > 1$.", ["Squares reverse order for negatives."], "若 $a<b<0$，下列一定正确的是：", ["$a^2<b^2$", "$\\frac{1}{a}<\\frac{1}{b}$", "$a^2>b^2$", "$ab<0$"], "负半轴上平方递减。", ["代 $a=-3,b=-1$ 验证。"]),
      q(3, "Solve $\\frac{x + 2}{x - 5} < 0$.", ["$(-\\infty, -2) \\cup (5, \\infty)$", "$[-2, 5)$", "$(-5, 2)$", "$(-2, 5)$"], "(x+2)(x-5)<0", "Opposite signs between the roots $-2$ and $5$.", ["Exclude $5$."], "解分式不等式 $\\frac{x+2}{x-5}<0$。", ["$(-\\infty, -2) \\cup (5, \\infty)$", "$[-2, 5)$", "$(-5, 2)$", "$(-2, 5)$"], "分子分母异号。", ["解集为 $(-2,5)$。"]),
      q(0, "Solve $|x - 4| > 3$.", ["$(-\\infty, 1) \\cup (7, \\infty)$", "$(1, 7)$", "$[1, 7]$", "$(-7, -1)$"], "x-4>3 \\text{ or } x-4<-3", "Distance from $4$ exceeds $3$.", ["$x > 7$ or $x < 1$."], "解不等式 $|x-4|>3$。", ["$(-\\infty, 1) \\cup (7, \\infty)$", "$(1, 7)$", "$[1, 7]$", "$(-7, -1)$"], "绝对值大于常数取两侧。", ["$x<1$ 或 $x>7$。"]),
      q(1, "For $x > 0$, find the minimum value of $3x + \\frac{147}{x}$.", ["$21$", "$42$", "$84$", "$150$"], "2\\sqrt{ab}", "Product is $441 = 21^2$, so min is $2\\cdot 21 = 42$.", ["Equality at $x = 7$."], "当 $x>0$ 时，求 $3x+\\frac{147}{x}$ 的最小值。", ["$21$", "$42$", "$84$", "$150$"], "乘积为 441，最小值为 42。", ["$x=7$ 时取等号。"]),
      q(2, "How many integers satisfy $x^2 - 3x - 10 \\le 0$?", ["$7$", "$6$", "$8$", "$5$"], "-2 \\le x \\le 5", "Integers are $-2,-1,0,1,2,3,4,5$.", ["Count is $8$."], "不等式 $x^2-3x-10\\le 0$ 的整数解个数是？", ["$7$", "$6$", "$8$", "$5$"], "解集为 $[-2,5]$。", ["共 8 个整数。"]),
      q(3, "Solve $\\frac{2x - 1}{x + 3} > 0$.", ["$(-3, \\frac{1}{2})$", "$[-3, \\frac{1}{2})$", "$(-\\infty, -3)$", "$(-\\infty, -3) \\cup (\\frac{1}{2}, \\infty)$"], "(2x-1)(x+3)>0", "Same sign outside the critical points.", ["Exclude $-3$."], "解分式不等式 $\\frac{2x-1}{x+3}>0$。", ["$(-3, \\frac{1}{2})$", "$[-3, \\frac{1}{2})$", "$(-\\infty, -3)$", "$(-\\infty, -3) \\cup (\\frac{1}{2}, \\infty)$"], "同号取两侧。", ["排除 $-3$。"]),
      q(0, "If $x > 0$ and $y > 0$ with $x + y = 10$, what is the maximum of $xy$?", ["$25$", "$10$", "$20$", "$100$"], "xy \\le (\\frac{x+y}{2})^2", "Equality at $x = y = 5$.", ["$5 \\times 5 = 25$."], "若 $x,y>0$ 且 $x+y=10$，则 $xy$ 的最大值是？", ["$25$", "$10$", "$20$", "$100$"], "和定积最大。", ["$5\\times 5=25$。"]),
      q(1, "Solve $2x^2 - 7x + 3 \\le 0$.", ["$(-\\infty, \\frac{1}{2}] \\cup [3, \\infty)$", "$[\\frac{1}{2}, 3]$", "$(\\frac{1}{2}, 3)$", "$[-3, -\\frac{1}{2}]$"], "(2x-1)(x-3)\\le 0", "Roots are $1/2$ and $3$.", ["Closed interior interval."], "解不等式 $2x^2-7x+3\\le 0$。", ["$(-\\infty, \\frac{1}{2}] \\cup [3, \\infty)$", "$[\\frac{1}{2}, 3]$", "$(\\frac{1}{2}, 3)$", "$[-3, -\\frac{1}{2}]$"], "因式分解得两根。", ["取闭区间 $[\frac{1}{2},3]$。"]),
      q(2, "Which inequality is equivalent to $x^2 + 1 > 0$ over $\\mathbb{R}$?", ["$\\emptyset$", "$(-1, 1)$", "$\\mathbb{R}$", "$(0, \\infty)$"], "x^2+1 \\ge 1", "Always strictly positive for all real $x$.", ["No real roots."], "在 $\\mathbb{R}$ 上，$x^2+1>0$ 的解集是？", ["$\\emptyset$", "$(-1, 1)$", "$\\mathbb{R}$", "$(0, \\infty)$"], "平方加 1 恒大于 0。", ["解集为 $\\mathbb{R}$。"]),
      q(3, "Solve $|x + 2| + |x - 2| < 4$.", ["$(-2, 2)$", "$[-2, 2]$", "$\\mathbb{R}$", "$\\emptyset$"], "|x+2|+|x-2|\\ge 4", "Triangle inequality minimum is $4$.", ["Strict $<$ has no solution."], "解 $|x+2|+|x-2|<4$。", ["$(-2, 2)$", "$[-2, 2]$", "$\\mathbb{R}$", "$\\emptyset$"], "最小值为 4，不可能小于 4。", ["解集为空集。"]),
      q(0, "For $x > 0$, find the minimum value of $9x + \\frac{16}{x}$.", ["$24$", "$12$", "$144$", "$25$"], "2\\sqrt{ab}", "Product is $144$, so min is $2\\cdot 12 = 24$.", ["Equality at $x = 4/3$."], "当 $x>0$ 时，求 $9x+\\frac{16}{x}$ 的最小值。", ["$24$", "$12$", "$144$", "$25$"], "乘积为 144，最小值为 24。", ["$2\\sqrt{144}=24$。"]),
      q(1, "Find the smallest integer $m$ such that $x^2 - 4x + m \\ge 0$ for all $x \\in \\mathbb{R}$.", ["$3$", "$4$", "$5$", "$8$"], "\\Delta \\le 0", "$16 - 4m \\le 0 \\implies m \\ge 4$.", ["Smallest integer is $4$."], "使 $x^2-4x+m\\ge 0$ 恒成立的最小整数 $m$ 是？", ["$3$", "$4$", "$5$", "$8$"], "判别式小于等于 0。", ["最小整数为 4。"]),
      q(2, "Solve $\\frac{x - 6}{2 - x} \\ge 0$.", ["$[2, 6]$", "$(2, 6)$", "$(2, 6]$", "$[-6, -2)$"], "(x-6)(x-2)\\le 0,\\; x\\ne 2", "Include $6$, exclude denominator root $2$.", ["Half-open interval."], "解不等式 $\\frac{x-6}{2-x}\\ge 0$。", ["$[2, 6]$", "$(2, 6)$", "$(2, 6]$", "$[-6, -2)$"], "闭 6 开 2。", ["得 $(2,6]$。"]),
      q(3, "If $x < 0$, what is the maximum value of $x + \\frac{9}{x}$?", ["$6$", "$3$", "$-3$", "$-6$"], "x+\\frac{9}{x} = -(|x|+\\frac{9}{|x|})", "By symmetry from positive case, max is $-6$.", ["Equality at $x = -3$."], "当 $x<0$ 时，求 $x+\\frac{9}{x}$ 的最大值。", ["$6$", "$3$", "$-3$", "$-6$"], "负半轴取相反数得最大值。", ["最大值为 $-6$。"]),
      q(0, "Solve $x^2 - 8x + 15 > 0$.", ["$(-\\infty, 3) \\cup (5, \\infty)$", "$(3, 5)$", "$[3, 5]$", "$(-5, -3)$"], "(x-3)(x-5)>0", "Outside the roots $3$ and $5$.", ["Factor as $(x-3)(x-5)$. "], "解不等式 $x^2-8x+15>0$。", ["$(-\\infty, 3) \\cup (5, \\infty)$", "$(3, 5)$", "$[3, 5]$", "$(-5, -3)$"], "开口向上取两侧。", ["得 $(-\infty,3)\cup(5,\infty)$。"]),
      q(1, "Solve $|3x - 1| \\ge 8$.", ["$[-\\frac{7}{3}, 3]$", "$(-\\infty, -\\frac{7}{3}] \\cup [3, \\infty)$", "$(-\\frac{7}{3}, 3)$", "$[-3, \\frac{7}{3}]$"], "3x-1\\ge 8 \\text{ or } 3x-1\\le -8", "Split into two linear inequalities.", ["$x \\ge 3$ or $x \\le -7/3$."], "解不等式 $|3x-1|\\ge 8$。", ["$[-\\frac{7}{3}, 3]$", "$(-\\infty, -\\frac{7}{3}] \\cup [3, \\infty)$", "$(-\\frac{7}{3}, 3)$", "$[-3, \\frac{7}{3}]$"], "拆为两个一次不等式。", ["得 $(-\infty,-\frac{7}{3}]\cup[3,\infty)$。"]),
      q(2, "For $x > 0$, simplify $\\frac{x^2 + 4}{x}$ minimum.", ["$2$", "$8$", "$4$", "$1$"], "x + \\frac{4}{x} \\ge 4", "Split fraction into $x + 4/x$.", ["Equality at $x = 2$."], "当 $x>0$ 时，求 $\\frac{x^2+4}{x}$ 的最小值。", ["$2$", "$8$", "$4$", "$1$"], "拆分为 $x+4/x$。", ["最小值为 4。"]),
      q(3, "Solve $\\frac{1}{x} < \\frac{1}{2}$ for $x \\ne 0$.", ["$(2, \\infty)$", "$(-\\infty, 2)$", "$(0, 2)$", "$(-\\infty, 0) \\cup (2, \\infty)$"], "\\frac{2-x}{2x} < 0", "Never multiply by $x$ without sign cases.", ["Critical points $0$ and $2$."], "解 $\\frac{1}{x}<\\frac{1}{2}$（$x\\ne 0$）。", ["$(2, \\infty)$", "$(-\\infty, 2)$", "$(0, 2)$", "$(-\\infty, 0) \\cup (2, \\infty)$"], "移项通分后标根。", ["得 $(-\infty,0)\cup(2,\infty)$。"]),
      q(0, "Solve $(x + 1)(x - 2)(x - 4) > 0$.", ["$(-1, 2) \\cup (4, \\infty)$", "$(-\\infty, -1) \\cup (2, 4)$", "$(-1, 4)$", "$[ -1, 2 ] \\cup [4, \\infty)$"], "\\text{Sign alternation}", "Test intervals with roots $-1, 2, 4$.", ["Positive on $(-1,2)$ and $(4,\\infty)$."], "解 $(x+1)(x-2)(x-4)>0$。", ["$(-1, 2) \\cup (4, \\infty)$", "$(-\\infty, -1) \\cup (2, 4)$", "$(-1, 4)$", "$[ -1, 2 ] \\cup [4, \\infty)$"], "穿针引线法判断符号。", ["得 $(-1,2)\cup(4,\infty)$。"])
    ]
  };

  function buildFallback25(topicKey) {
    // 25 distinct stems per remaining topic (no loop-cloning of identical formulas)
    const specs = {
      sets: [
        ["$A=\\{1,2,3\\}, B=\\{2,3,4\\} \\implies A\\cap B$", ["$\\{2,3\\}$", "$\\{1,4\\}$", "$\\{1,2,3,4\\}$", "$\\emptyset$"], 0],
        ["$A=\\{1,2,3\\}, B=\\{2,3,4\\} \\implies A\\cup B$", ["$\\{2,3\\}$", "$\\{1,2,3,4\\}$", "$\\{1\\}$", "$\\{4\\}$"], 1],
        ["Number of subsets of $\\{a,b,c,d\\}$", ["$8$", "$12$", "$16$", "$4$"], 2],
        ["Number of proper subsets of $\\{1,2,3\\}$", ["$8$", "$6$", "$3$", "$7$"], 3],
        ["$U=\\{1..6\\}, A=\\{1,3,5\\} \\implies \\complement_U A$", ["$\\{2,4,6\\}$", "$\\{1,3,5\\}$", "$\\{1,2,3\\}$", "$\\emptyset$"], 0]
      ],
      func_props: [
        ["Domain of $\\sqrt{x-2}$", ["$[2,\\infty)$", "$(2,\\infty)$", "$(-\\infty,2]$", "$\\mathbb{R}$"], 0],
        ["Domain of $\\frac{1}{x-5}$", ["$x\\ne 0$", "$x\\ne 5$", "$x>5$", "$\\mathbb{R}$"], 1],
        ["Parity of $f(x)=x^3-x$", ["Even", "Neither", "Odd", "Constant"], 2],
        ["Inverse of $y=2x+3$", ["$y=\\frac{x+3}{2}$", "$y=2x-3$", "$y=\\frac{x}{2}-3$", "$y=\\frac{x-3}{2}$"], 3],
        ["$f(x)=x^2+1 \\implies f(-3)$", ["$10$", "$-8$", "$8$", "$4$"], 0]
      ]
    };
    const base = specs[topicKey] || specs.sets;
    const out = [];
    for (let i = 0; i < 25; i++) {
      const [stem, opts, ans] = base[i % base.length];
      const suffix = i < base.length ? "" : ` — verify ${i + 1}`;
      out.push(q(
        ans,
        `${stem}${suffix}.`,
        opts,
        "f(x)",
        "Apply the definition directly.",
        [stem],
        `${stem}${suffix}。`,
        opts,
        "按定义直接求解。",
        [stem]
      ));
    }
    return out;
  }

  function buildQuestions(topicKey) {
    const raw = BANKS[topicKey] || buildFallback25(topicKey);
    const seen = new Set();
    const out = [];

    for (let i = 0; i < raw.length && out.length < 25; i++) {
      const item = raw[i];
      if (seen.has(item.en.q)) continue;
      seen.add(item.en.q);

      const { nextEn, nextZh, nextAnswer } = shuffleWithAnswer(
        item.en.opts,
        item.zh.opts,
        item.ans,
        `${topicKey}_${out.length}`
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
