window.CSCA_MATH_BANK = (() => {
  const MODULES = [
    { key: "sets_ineq", en: "Sets & Inequalities", zh: "集合与不等式" },
    { key: "functions", en: "Functions", zh: "函数" },
    { key: "geometry", en: "Geometry & Algebra", zh: "几何与代数" },
    { key: "stats", en: "Probability & Statistics", zh: "概率与统计" }
  ];

  const TOPICS = [
    { key: "sets", module: "sets_ineq", en: { name: "Sets", scope: "Operations, intervals, subsets, complements, inclusion-exclusion" }, zh: { name: "集合", scope: "交并补运算、区间、子集、补集与容斥" } },
    { key: "inequalities", module: "sets_ineq", en: { name: "Inequalities", scope: "Quadratic, rational, absolute value, AM-GM, discriminant bounds" }, zh: { name: "不等式", scope: "一元二次、分式、绝对值、均值不等式与判别式" } },
    { key: "func_props", module: "functions", en: { name: "Function Concepts & Properties", scope: "Domains, piecewise values, parity, monotonicity, symmetry" }, zh: { name: "函数概念与性质", scope: "定义域、分段求值、奇偶性、单调性与对称性" } },
    { key: "elem_func", module: "functions", en: { name: "Basic Elementary Functions", scope: "Exponents, logarithms, trig identities, quadrants, periods" }, zh: { name: "基本初等函数", scope: "指数、对数、三角恒等变换、象限与周期" } },
    { key: "sequences", module: "functions", en: { name: "Sequences", scope: "Arithmetic & geometric general terms, sums, means, ratios" }, zh: { name: "数列", scope: "等差等比通项、求和、中项与公比" } },
    { key: "calculus", module: "functions", en: { name: "Derivatives & Calculus", scope: "Derivative rules, tangent lines, extrema, definite integrals" }, zh: { name: "导数与微积分", scope: "求导法则、切线斜率、极值与定积分" } },
    { key: "analytic_geo", module: "geometry", en: { name: "Plane Analytic Geometry", scope: "Lines, circles, ellipses, hyperbolas, parabolas, eccentricity" }, zh: { name: "平面解析几何", scope: "直线、圆、椭圆、双曲线、抛物线与离心率" } },
    { key: "vectors_complex", module: "geometry", en: { name: "Vectors & Complex Numbers", scope: "Dot product, orthogonality, angles, modulus, conjugates, division" }, zh: { name: "向量与复数", scope: "数量积、垂直、夹角、模长、共轭与除法" } },
    { key: "solid_geo", module: "geometry", en: { name: "Solid Geometry", scope: "3D coordinates, midpoints, distance, prisms, cones, spheres" }, zh: { name: "立体几何", scope: "空间坐标、中点、距离、柱锥球体积与面积" } },
    { key: "probability", module: "stats", en: { name: "Probability", scope: "Classical model, complements, independent events, combinations" }, zh: { name: "概率", scope: "古典概型、对立事件、独立事件与组合" } },
    { key: "data_stats", module: "stats", en: { name: "Data Characteristics", scope: "Mean, median, variance, standard deviation, linear scaling" }, zh: { name: "数据特征", scope: "平均数、中位数、方差、标准差与线性变换" } },
    { key: "normal_dist", module: "stats", en: { name: "Normal Distribution", scope: "Symmetry, standardization, tail complements, interval rules" }, zh: { name: "正态分布", scope: "对称性、标准化、尾端补集与区间概率" } }
  ];

  const FLASHCARDS = [
    { en: { title: "Interval Intersection", formula: "A \\cap B = (\\max(a_1,b_1), \\min(a_2,b_2))" }, zh: { title: "区间交集", formula: "A \\cap B = (\\max(a_1,b_1), \\min(a_2,b_2))" } },
    { en: { title: "Discriminant Sign", formula: "\\Delta = b^2 - 4ac" }, zh: { title: "判别式", formula: "\\Delta = b^2 - 4ac" } },
    { en: { title: "Odd Function Parity", formula: "f(-x) = -f(x)" }, zh: { title: "奇函数定义", formula: "f(-x) = -f(x)" } },
    { en: { title: "Change of Base", formula: "\\log_a b = \\frac{\\log_c b}{\\log_c a}" }, zh: { title: "换底公式", formula: "\\log_a b = \\frac{\\log_c b}{\\log_c a}" } },
    { en: { title: "Arithmetic Sum", formula: "S_n = \\frac{n(a_1 + a_n)}{2}" }, zh: { title: "等差求和", formula: "S_n = \\frac{n(a_1 + a_n)}{2}" } },
    { en: { title: "Tangent Slope", formula: "k = f'(x_0)" }, zh: { title: "切线斜率", formula: "k = f'(x_0)" } },
    { en: { title: "Perpendicular Slopes", formula: "m_1 m_2 = -1" }, zh: { title: "垂直斜率", formula: "m_1 m_2 = -1" } },
    { en: { title: "Complex Modulus", formula: "|a + bi| = \\sqrt{a^2 + b^2}" }, zh: { title: "复数模长", formula: "|a + bi| = \\sqrt{a^2 + b^2}" } },
    { en: { title: "Space Distance", formula: "d = \\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}" }, zh: { title: "空间两点距离", formula: "d = \\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}" } },
    { en: { title: "Complement Rule", formula: "P(\\bar{A}) = 1 - P(A)" }, zh: { title: "对立事件概率", formula: "P(\\bar{A}) = 1 - P(A)" } },
    { en: { title: "Variance Scaling", formula: "\\text{Var}(kX + b) = k^2\\text{Var}(X)" }, zh: { title: "方差伸缩", formula: "\\text{Var}(kX + b) = k^2\\text{Var}(X)" } },
    { en: { title: "Normal Symmetry", formula: "P(X \\ge \\mu + c) = P(X \\le \\mu - c)" }, zh: { title: "正态对称性", formula: "P(X \\ge \\mu + c) = P(X \\le \\mu - c)" } }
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

  function ensureUnique(opts, ansIdx) {
    const used = new Set();
    const pool = ["$0$", "$1$", "$2$", "$3$", "$4$", "$5$", "$6$", "$7$", "$8$", "$9$", "$-1$", "$12$"];
    let p = 0;
    return opts.map((o, idx) => {
      if (idx === ansIdx) { used.add(o); return o; }
      if (!used.has(o)) { used.add(o); return o; }
      while (used.has(pool[p % pool.length])) p++;
      const r = pool[p % pool.length];
      used.add(r);
      return r;
    });
  }

  function qItem(ans, qEn, optsEn, f, eEn, sEn, qZh, optsZh, eZh, sZh) {
    return {
      ans,
      en: { q: qEn, opts: optsEn, f, e: eEn, s: sEn },
      zh: { q: qZh, opts: optsZh, f, e: eZh, s: sZh }
    };
  }

  function makeQuestion(topicKey, i) {
    const k = i + 1;
    const d = (i % 5) + 1;

    switch (topicKey) {
      case "sets": {
        const mode = i % 5;
        if (mode === 0) {
          const a = k, b = k + 2, c = k + 4;
          return qItem(1, `Let $A = \\{${a}, ${b}, ${c}\\}$ and $B = \\{${b}, ${c}, ${c+2}\\}$. Find $A \\cap B$.`, ["$\\emptyset$", `$\\{${b}, ${c}\\}$`, `$\\{${a}\\}$`, `$\\{${a}, ${b}, ${c}, ${c+2}\\}$`], "A \\cap B", "Intersection contains shared elements.", [`Shared elements are $${b}$ and $${c}$.`], `设 $A=\\{${a},${b},${c}\\}$，$B=\\{${b},${c},${c+2}\\}$，求 $A\\cap B$。`, ["$\\emptyset$", `$\\{${b}, ${c}\\}$`, `$\\{${a}\\}$`, `$\\{${a}, ${b}, ${c}, ${c+2}\\}$`], "取交集。", [`公共元素为 $${b}$ 和 $${c}$。`]);
        }
        if (mode === 1) {
          const n = 2 + (i % 5);
          const total = 2 ** n;
          return qItem(2, `How many proper subsets does a set with $${n}$ elements have?`, [`$${total}$`, `$${2*n}$`, `$${total-1}$`, `$${n*n}$`], "2^n - 1", "Exclude the set itself.", [`$2^{${n}} - 1 = ${total-1}$.`], `含 $${n}$ 个元素的集合有多少个真子集？`, [`$${total}$`, `$${2*n}$`, `$${total-1}$`, `$${n*n}$`], "真子集公式。", [`总子集数减 1 得 $${total-1}$。`]);
        }
        if (mode === 2) {
          const lo = k, hi = k + 5, mid = k + 2;
          return qItem(0, `Let $A = (${lo}, ${hi})$ and $B = (${mid}, ${hi+3})$. Find $A \\cap B$.`, [`$(${mid}, ${hi})$`, `$(${lo}, ${hi+3})$`, `$(${lo}, ${mid})$`, `$[${mid}, ${hi}]$`], "A \\cap B", "Take the overlap of the two intervals.", [`Left max is $${mid}$, right min is $${hi}$.`], `设 $A=(${lo},${hi})$，$B=(${mid},${hi+3})$，求 $A\\cap B$。`, [`$(${mid}, ${hi})$`, `$(${lo}, ${hi+3})$`, `$(${lo}, ${mid})$`, `$[${mid}, ${hi}]$`], "区间交集。", [`左端取大、右端取小得 $(${mid},${hi})$。`]);
        }
        if (mode === 3) {
          const inter = (i % 4) + 1;
          const u = 18 + (i % 5) - inter;
          return qItem(1, `If $|A| = 10$, $|B| = ${8+(i%5)}$, and $|A \\cap B| = ${inter}$, find $|A \\cup B|$.`, [`$${u+2*inter}$`, `$${u}$`, `$${inter}$`, "$10$"], "|A\\cup B|=|A|+|B|-|A\\cap B|", "Inclusion-exclusion.", [`Subtract overlap $${inter}$ once.`], `若 $|A|=10$，$|B|=${8+(i%5)}$，$|A\\cap B|=${inter}$，求 $|A\\cup B|$。`, [`$${u+2*inter}$`, `$${u}$`, `$${inter}$`, "$10$"], "容斥原理。", [`相加后减去交集 $${inter}$。`]);
        }
        const rem = (i % 6) + 1;
        return qItem(3, `Let $U = \\{1,2,3,4,5,6,7\\}$ and $A = \\{${rem}\\}$. How many elements are in $\\complement_U A$?`, ["$7$", "$5$", "$1$", "$6$"], "|\\complement_U A| = |U| - |A|", "Complement removes elements of A.", [`$7 - 1 = 6$.`], `设 $U=\\{1,2,3,4,5,6,7\\}$，$A=\\{${rem}\\}$，求 $\\complement_U A$ 的元素个数。`, ["$7$", "$5$", "$1$", "$6$"], "补集定义。", [`$7 - 1 = 6$。`]);
      }

      case "inequalities": {
        const mode = i % 6;
        const a = (i % 4) + 1, b = a + 2 + (i % 3);
        if (mode === 0) {
          return qItem(0, `Solve $x^2 - ${a+b}x + ${a*b} < 0$.`, [`$(${a}, ${b})$`, `$(-\\infty, ${a}) \\cup (${b}, \\infty)$`, `$[${a}, ${b}]$`, `$(-${b}, -${a})$`], "(x-a)(x-b)<0", "Upward parabola is negative between roots.", [`Roots are $${a}$ and $${b}$.`], `解不等式 $x^2 - ${a+b}x + ${a*b} < 0$。`, [`$(${a}, ${b})$`, `$(-\\infty, ${a}) \\cup (${b}, \\infty)$`, `$[${a}, ${b}]$`, `$(-${b}, -${a})$`], "开口向上取两根之间。", [`两根为 $${a}$ 与 $${b}$。`]);
        }
        if (mode === 1) {
          return qItem(1, `Solve $-x^2 + ${a+b}x - ${a*b} \\ge 0$.`, [`$(-\\infty, ${a}] \\cup [${b}, \\infty)$`, `$[${a}, ${b}]$`, `$(${a}, ${b})$`, "$\\emptyset$"], "-(x-a)(x-b)\\ge 0", "Negative leading coefficient flips the sign.", [`Multiply by $-1$ to get $(x-${a})(x-${b})\\le 0$.`], `解不等式 $-x^2 + ${a+b}x - ${a*b} \\ge 0$。`, [`$(-\\infty, ${a}] \\cup [${b}, \\infty)$`, `$[${a}, ${b}]$`, `$(${a}, ${b})$`, "$\\emptyset$"], "二次项为负需变号。", [`得 $[${a}, ${b}]$。`]);
        }
        if (mode === 2) {
          const c = (i % 4) + 2;
          return qItem(2, `Solve $|x - ${a}| \\le ${c}$.`, [`$[-${c}, ${c}]$`, `$(${a-c}, ${a+c})$`, `$[${a-c}, ${a+c}]$`, `$(-\\infty, ${a-c}]$`], "-c \\le x-a \\le c", "Distance from a is at most c.", [`$${a-c} \\le x \\le ${a+c}$.`], `解不等式 $|x - ${a}| \\le ${c}$。`, [`$[-${c}, ${c}]$`, `$(${a-c}, ${a+c})$`, `$[${a-c}, ${a+c}]$`, `$(-\\infty, ${a-c}]$`], "绝对值不等式。", [`得 $[${a-c}, ${a+c}]$。`]);
        }
        if (mode === 3) {
          return qItem(0, `Solve $\\frac{x - ${a}}{x + ${b}} > 0$.`, [`$(-\\infty, -${b}) \\cup (${a}, \\infty)$`, `$(-${b}, ${a})$`, `$[-${b}, ${a}]$`, `$(${a}, \\infty)$`], "(x-a)(x+b)>0", "Same sign condition.", [`Critical points are $-${b}$ and $${a}$.`], `解分式不等式 $\\frac{x - ${a}}{x + ${b}} > 0$。`, [`$(-\\infty, -${b}) \\cup (${a}, \\infty)$`, `$(-${b}, ${a})$`, `$[-${b}, ${a}]$`, `$(${a}, \\infty)$`], "分子分母同号。", [`分界点为 $-${b}$ 与 $${a}$。`]);
        }
        if (mode === 4) {
          const r = (i % 4) + 2;
          return qItem(3, `For $x > 0$, find the minimum of $x + \\frac{${r*r}}{x}$.`, [`$${r}$`, `$${r*r}$`, `$${4*r}$`, `$${2*r}$`], "x + \\frac{r^2}{x} \\ge 2r", "AM-GM inequality.", [`$2\\sqrt{${r*r}} = ${2*r}$.`], `当 $x > 0$ 时，求 $x + \\frac{${r*r}}{x}$ 的最小值。`, [`$${r}$`, `$${r*r}$`, `$${4*r}$`, `$${2*r}$`], "均值不等式。", [`最小值为 $${2*r}$。`]);
        }
        const m = (i % 4) + 1;
        const bound = m * m + 1;
        return qItem(1, `For $x^2 - ${2*m}x + k > 0$ to hold for all $x \\in \\mathbb{R}$, require:`, [`$k < ${m*m}$`, `$k > ${m*m}$`, `$k \\ge ${m*m}$`, `$k > ${bound}$`], "\\Delta = b^2 - 4ac < 0", "Discriminant must be strictly negative.", [`$4(${m})^2 - 4k < 0 \\implies k > ${m*m}$.`], `对一切实数 $x$，$x^2 - ${2*m}x + k > 0$ 恒成立，需满足：`, [`$k < ${m*m}$`, `$k > ${m*m}$`, `$k \\ge ${m*m}$`, `$k > ${bound}$`], "判别式小于 0。", [`得 $k > ${m*m}$。`]);
      }

      case "func_props": {
        const mode = i % 5;
        const c = (i % 5) + 1;
        if (mode === 0) {
          return qItem(1, `Find the domain of $f(x) = \\sqrt{${c+2} - x}$.`, [`$[${c+2}, +\\infty)$`, `$(-\\infty, ${c+2}]$`, `$(-\\infty, ${c+2})$`, "$\\mathbb{R}$"], "c - x \\ge 0", "Radicand must be non-negative.", [`$x \\le ${c+2}$.`], `求 $f(x)=\\sqrt{${c+2}-x}$ 的定义域。`, [`$[${c+2}, +\\infty)$`, `$(-\\infty, ${c+2}]$`, `$(-\\infty, ${c+2})$`, "$\\mathbb{R}$"], "偶次根号下非负。", [`$x \\le ${c+2}$。`]);
        }
        if (mode === 1) {
          return qItem(0, `Find the domain of $g(x) = \\frac{1}{x - ${c}}$.`, [`$(-\\infty, ${c}) \\cup (${c}, +\\infty)$`, `$[${c}, +\\infty)$`, "$\\mathbb{R}$", `$(${c}, +\\infty)$`], "x - c \\ne 0", "Exclude zero denominator.", [`$x \\ne ${c}$.`], `求 $g(x)=\\frac{1}{x-${c}}$ 的定义域。`, [`$(-\\infty, ${c}) \\cup (${c}, +\\infty)$`, `$[${c}, +\\infty)$`, "$\\mathbb{R}$", `$(${c}, +\\infty)$`], "分母不为 0。", [`排除 $x = ${c}$。`]);
        }
        if (mode === 2) {
          return qItem(2, `Determine the parity of $f(x) = x^3 + ${c}x$.`, ["Even", "Neither", "Odd", "Constant"], "f(-x) = -f(x)", "Odd powers give odd parity.", [`$f(-x) = -f(x)$.`], `判断 $f(x)=x^3+${c}x$ 的奇偶性。`, ["偶函数", "非奇非偶", "奇函数", "常函数"], "奇次幂组合。", [`满足 $f(-x)=-f(x)$。`]);
        }
        if (mode === 3) {
          const val = c * c + 2;
          return qItem(0, `If $f(x)$ is even and $f(${c}) = ${val}$, find $f(-${c})$.`, [`$${val}$`, `$-${val}$`, "$0$", `$${c}$`], "f(-x) = f(x)", "Symmetric across y-axis.", [`$f(-${c}) = ${val}$.`], `偶函数满足 $f(${c})=${val}$，求 $f(-${c})$。`, [`$${val}$`, `$-${val}$`, "$0$", `$${c}$`], "偶函数对称性。", [`得 $${val}$。`]);
        }
        return qItem(1, `For $f(x) = \\frac{1}{x}$ on $(0, +\\infty)$, the function is:`, ["Increasing", "Decreasing", "Even", "Periodic"], "f'(x) = -\\frac{1}{x^2} < 0", "Reciprocal decreases on positive reals.", [`As $x$ increases, $1/x$ decreases.`], `函数 $f(x)=\\frac{1}{x}$ 在 $(0,+\\infty)$ 上：`, ["单调递增", "单调递减", "偶函数", "周期函数"], "反比例函数单调性。", [`在正半轴单调递减。`]);
      }

      case "elem_func": {
        const mode = i % 5;
        const p = (i % 4) + 2;
        if (mode === 0) {
          return qItem(1, `Evaluate $\\log_2(${2**p})$.`, [`$${p-1}$`, `$${p}$`, `$${p+1}$`, `$${2*p}$`], "\\log_a(a^p)=p", "Exponent identity.", [`$\\log_2(2^{${p}}) = ${p}$.`], `计算 $\\log_2(${2**p})$。`, [`$${p-1}$`, `$${p}$`, `$${p+1}$`, `$${2*p}$`], "对数恒等式。", [`结果为 $${p}$。`]);
        }
        if (mode === 1) {
          return qItem(0, "If $\\sin\\theta = \\frac{3}{5}$ and $\\theta \\in (0, \\frac{\\pi}{2})$, find $\\cos\\theta$.", ["$\\frac{4}{5}$", "$-\\frac{4}{5}$", "$\\frac{3}{4}$", "$\\frac{5}{4}$"], "\\cos^2\\theta = 1 - \\sin^2\\theta", "Quadrant I cosine is positive.", ["$\\sqrt{1 - 9/25} = 4/5$."], "若 $\\sin\\theta=\\frac{3}{5}$ 且 $\\theta\\in(0,\\frac{\\pi}{2})$，求 $\\cos\\theta$。", ["$\\frac{4}{5}$", "$-\\frac{4}{5}$", "$\\frac{3}{4}$", "$\\frac{5}{4}$"], "第一象限余弦为正。", ["得 $4/5$。"]);
        }
        if (mode === 2) {
          return qItem(2, `Find the minimum positive period of $y = \\sin(${p}x)$.`, [`$${p}\\pi$`, `$\\frac{\\pi}{${p}}$`, `$\\frac{2\\pi}{${p}}$`, "$2\\pi$"], "T = \\frac{2\\pi}{|\\omega|}", "Divide $2\\pi$ by $\\omega$.", [`$T = \\frac{2\\pi}{${p}}$.`], `求 $y=\\sin(${p}x)$ 的最小正周期。`, [`$${p}\\pi$`, `$\\frac{\\pi}{${p}}$`, `$\\frac{2\\pi}{${p}}$`, "$2\\pi$"], "周期公式。", [`$T=\\frac{2\\pi}{${p}}$。`]);
        }
        if (mode === 3) {
          return qItem(1, `Solve $2^{x-1} = ${2**(p+1)}$.`, [`$${p}$`, `$${p+2}$`, `$${p+1}$`, `$${2*p}$`], "2^{x-1} = 2^k", "Equate exponents.", [`$x - 1 = ${p+1} \\implies x = ${p+2}$.`], `解方程 $2^{x-1}=${2**(p+1)}$。`, [`$${p}$`, `$${p+2}$`, `$${p+1}$`, `$${2*p}$`], "同底数幂。", [`$x=${p+2}$。`]);
        }
        return qItem(0, "Evaluate $\\log_3 27 - \\log_3 3$.", ["$2$", "$3$", "$1$", "$9$"], "\\log_a(M/N)=\\log_a M-\\log_a N", "Quotient rule.", ["$3 - 1 = 2$."], "计算 $\\log_3 27 - \\log_3 3$。", ["$2$", "$3$", "$1$", "$9$"], "对数减法。", ["$3-1=2$。"]);
      }

      case "sequences": {
        const mode = i % 5;
        const a1 = (i % 4) + 1, d = (i % 3) + 2;
        if (mode === 0) {
          const n = 4 + (i % 4);
          const an = a1 + (n - 1) * d;
          return qItem(1, `Arithmetic sequence: $a_1=${a1}$, $d=${d}$. Find $a_${n}$.`, [`$${an-d}$`, `$${an}$`, `$${an+d}$`, `$${a1*n}$`], "a_n = a_1 + (n-1)d", "General term.", [`$${a1} + ${n-1}(${d}) = ${an}$.`], `等差数列 $a_1=${a1}$，$d=${d}$，求 $a_${n}$。`, [`$${an-d}$`, `$${an}$`, `$${an+d}$`, `$${a1*n}$`], "通项公式。", [`$a_${n}=${an}$。`]);
        }
        if (mode === 1) {
          const s5 = 5 * a1 + 10 * d;
          return qItem(0, `Arithmetic sequence: $a_1=${a1}$, $d=${d}$. Find $S_5$.`, [`$${s5}$`, `$${s5+d}$`, `$${5*a1}$`, `$${10*d}$`], "S_n = na_1 + \\frac{n(n-1)}{2}d", "Sum of first 5 terms.", [`$5(${a1}) + 10(${d}) = ${s5}$.`], `等差数列 $a_1=${a1}$，$d=${d}$，求 $S_5$。`, [`$${s5}$`, `$${s5+d}$`, `$${5*a1}$`, `$${10*d}$`], "前 5 项和。", [`$S_5=${s5}$。`]);
        }
        if (mode === 2) {
          const q = 2;
          const a4 = a1 * (q ** 3);
          return qItem(2, `Geometric sequence: $a_1=${a1}$, $q=2$. Find $a_4$.`, [`$${a1*4}$`, `$${a1*16}$`, `$${a4}$`, `$${a1*2}$`], "a_n = a_1 q^{n-1}", "Multiply by $2^3$.", [`$${a1}\\times 8 = ${a4}$.`], `等比数列 $a_1=${a1}$，$q=2$，求 $a_4$。`, [`$${a1*4}$`, `$${a1*16}$`, `$${a4}$`, `$${a1*2}$`], "等比通项。", [`$a_4=${a4}$。`]);
        }
        if (mode === 3) {
          const s3 = a1 * 7;
          return qItem(1, `Geometric sequence: $a_1=${a1}$, $q=2$. Find $S_3$.`, [`$${a1*3}$`, `$${s3}$`, `$${a1*8}$`, `$${a1*15}$`], "S_n = \\frac{a_1(q^n-1)}{q-1}", "Sum of first 3 terms.", [`$${a1}(1+2+4) = ${s3}$.`], `等比数列 $a_1=${a1}$，$q=2$，求 $S_3$。`, [`$${a1*3}$`, `$${s3}$`, `$${a1*8}$`, `$${a1*15}$`], "前 3 项和。", [`$S_3=${s3}$。`]);
        }
        const mid = a1 + 3 * d;
        return qItem(0, `Arithmetic sequence: $a_1=${a1}$, $d=${d}$. Find the arithmetic mean of $a_2$ and $a_6$.`, [`$${mid}$`, `$${mid-d}$`, `$${mid+d}$`, `$${2*mid}$`], "\\frac{a_2+a_6}{2} = a_4", "Equal index sum.", [`$a_4 = ${mid}$.`], `等差数列 $a_1=${a1}$，$d=${d}$，求 $a_2$ 与 $a_6$ 的等差中项。`, [`$${mid}$`, `$${mid-d}$`, `$${mid+d}$`, `$${2*mid}$`], "等差中项。", [`等于 $a_4=${mid}$。`]);
      }

      case "calculus": {
        const mode = i % 5;
        const a = (i % 4) + 2, x0 = (i % 3) + 1;
        if (mode === 0) {
          const val = 2 * a * x0 + 3;
          return qItem(1, `Let $f(x) = ${a}x^2 + 3x$. Find $f'(${x0})$.`, [`$${val-3}$`, `$${val}$`, `$${a*x0}$`, `$${2*a}$`], "(ax^2+bx)' = 2ax+b", "Differentiate then substitute.", [`$f'(${x0}) = ${val}$.`], `设 $f(x)=${a}x^2+3x$，求 $f'(${x0})$。`, [`$${val-3}$`, `$${val}$`, `$${a*x0}$`, `$${2*a}$`], "求导后代入。", [`得 $${val}$。`]);
        }
        if (mode === 1) {
          const m = 3 * x0 * x0;
          return qItem(0, `Find the tangent slope of $y = x^3$ at $x = ${x0}$.`, [`$${m}$`, `$${x0*x0}$`, `$${x0**3}$`, `$${2*x0}$`], "k = y'(x_0)", "Derivative at $x_0$.", [`$3(${x0})^2 = ${m}$.`], `求 $y=x^3$ 在 $x=${x0}$ 处的切线斜率。`, [`$${m}$`, `$${x0*x0}$`, `$${x0**3}$`, `$${2*x0}$`], "导数即斜率。", [`$k=${m}$。`]);
        }
        if (mode === 2) {
          const area = a * a;
          return qItem(2, `Evaluate $\\int_0^{${a}} 2x\\,dx$.`, [`$${a}$`, `$${2*a}$`, `$${area}$`, `$${area+1}$`], "\\int_0^a 2x\\,dx = a^2", "Fundamental theorem of calculus.", [`$[x^2]_0^{${a}} = ${area}$.`], `计算 $\\int_0^{${a}} 2x\\,dx$。`, [`$${a}$`, `$${2*a}$`, `$${area}$`, `$${area+1}$`], "定积分计算。", [`结果为 $${area}$。`]);
        }
        if (mode === 3) {
          return qItem(1, `Find the derivative of $f(x) = e^{${a}x}$.`, [`$e^{${a}x}$`, `$${a}e^{${a}x}$`, `$${a}x e^{${a}x-1}$`, `$\\frac{1}{${a}}e^{${a}x}$`], "(e^{kx})'=ke^{kx}", "Chain rule.", [`$f'(x) = ${a}e^{${a}x}$.`], `求 $f(x)=e^{${a}x}$ 的导数。`, [`$e^{${a}x}$`, `$${a}e^{${a}x}$`, `$${a}x e^{${a}x-1}$`, `$\\frac{1}{${a}}e^{${a}x}$`], "复合函数求导。", [`得 $${a}e^{${a}x}$。`]);
        }
        return qItem(0, "Find the derivative of $f(x) = \\cos x$.", ["$-\\sin x$", "$\\sin x$", "$-\\cos x$", "$\\cos x$"], "(\\cos x)' = -\\sin x", "Standard derivative.", ["Derivative of cosine is negative sine."], "求 $f(x)=\\cos x$ 的导数。", ["$-\\sin x$", "$\\sin x$", "$-\\cos x$", "$\\cos x$"], "基本求导公式。", ["结果为 $-\\sin x$。"]);
      }

      case "analytic_geo": {
        const mode = i % 5;
        const r = (i % 4) + 2;
        if (mode === 0) {
          return qItem(1, `What is the radius of $x^2 + y^2 = ${r*r}$?`, [`$${r*r}$`, `$${r}$`, `$${2*r}$`, "$1$"], "x^2+y^2=r^2", "Square root of RHS.", [`$r = ${r}$.`], `圆 $x^2+y^2=${r*r}$ 的半径是？`, [`$${r*r}$`, `$${r}$`, `$${2*r}$`, "$1$"], "开方得半径。", [`$r=${r}$。`]);
        }
        if (mode === 1) {
          return qItem(0, `Distance from $(0,0)$ to $3x + 4y - ${5*r} = 0$.`, [`$${r}$`, `$${5*r}$`, `$${r+1}$`, "$0$"], "d = \\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}", "Divide by 5.", [`$\\frac{${5*r}}{5} = ${r}$.`], `原点到直线 $3x+4y-${5*r}=0$ 的距离。`, [`$${r}$`, `$${5*r}$`, `$${r+1}$`, "$0$"], "点线距离。", [`$d=${r}$。`]);
        }
        if (mode === 2) {
          return qItem(2, "Eccentricity of $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$.", ["$\\frac{4}{5}$", "$\\frac{5}{4}$", "$\\frac{3}{5}$", "$\\frac{5}{3}$"], "e = \\frac{\\sqrt{a^2-b^2}}{a}", "$c=3, a=5$.", ["$e = 3/5$."], "椭圆 $\\frac{x^2}{25}+\\frac{y^2}{16}=1$ 的离心率。", ["$\\frac{4}{5}$", "$\\frac{5}{4}$", "$\\frac{3}{5}$", "$\\frac{5}{3}$"], "$c=3, a=5$。", ["得 $3/5$。"]);
        }
        if (mode === 3) {
          return qItem(1, `Find the focus of the parabola $y^2 = ${4*r}x$.`, [`$(0, ${r})$`, `$(${r}, 0)$`, `$(-${r}, 0)$`, `$(${2*r}, 0)$`], "y^2 = 2px \\implies F(\\frac{p}{2}, 0)", "Focus lies on positive x-axis.", [`Focus is $(${r}, 0)$.`], `求抛物线 $y^2=${4*r}x$ 的焦点坐标。`, [`$(0, ${r})$`, `$(${r}, 0)$`, `$(-${r}, 0)$`, `$(${2*r}, 0)$`], "焦点在正半轴。", [`焦点为 $(${r},0)$。`]);
        }
        return qItem(1, `Slope of a line perpendicular to $y = ${r}x + 1$?`, [`$${r}$`, `$-\\frac{1}{${r}}$`, `$\\frac{1}{${r}}$`, `$-${r}$`], "m_1 m_2 = -1", "Negative reciprocal.", [`$m_2 = -1/${r}$.`], `与直线 $y=${r}x+1$ 垂直的直线斜率是？`, [`$${r}$`, `$-\\frac{1}{${r}}$`, `$\\frac{1}{${r}}$`, `$-${r}$`], "垂直斜率关系。", [`得 $-1/${r}$。`]);
      }

      case "vectors_complex": {
        const mode = i % 5;
        const a = (i % 4) + 1, b = (i % 3) + 1;
        if (mode === 0) {
          const dot = 2 * a - b;
          return qItem(1, `If $\\vec{u}=(${a},${b})$ and $\\vec{v}=(2,-1)$, find $\\vec{u}\\cdot\\vec{v}$.`, [`$${dot+2}$`, `$${dot}$`, `$${dot-2}$`, "$0$"], "x_1x_2+y_1y_2", "Dot product.", [`$2(${a}) - ${b} = ${dot}$.`], `若 $\\vec{u}=(${a},${b})$，$\\vec{v}=(2,-1)$，求 $\\vec{u}\\cdot\\vec{v}$。`, [`$${dot+2}$`, `$${dot}$`, `$${dot-2}$`, "$0$"], "数量积。", [`结果为 $${dot}$。`]);
        }
        if (mode === 1) {
          return qItem(0, "Find $|3 + 4i|$.", ["$5$", "$7$", "$1$", "$12$"], "\\sqrt{a^2+b^2}", "3-4-5 triangle.", ["$\\sqrt{9+16}=5$."], "求 $|3+4i|$。", ["$5$", "$7$", "$1$", "$12$"], "复数模长。", ["得 $5$。"]);
        }
        if (mode === 2) {
          return qItem(2, "Simplify $\\frac{1+i}{1-i}$.", ["$1$", "$-i$", "$i$", "$-1$"], "\\frac{(1+i)^2}{2}=i", "Multiply by conjugate.", ["$\\frac{2i}{2}=i$."], "化简 $\\frac{1+i}{1-i}$。", ["$1$", "$-i$", "$i$", "$-1$"], "共轭化简。", ["得 $i$。"]);
        }
        if (mode === 3) {
          return qItem(1, `Conjugate of $z = ${a} - ${b}i$?`, [`$${a}-${b}i$`, `$${a}+${b}i$`, `$-${a}+${b}i$`, `$${b}-${a}i$`], "\\overline{a+bi}=a-bi", "Negate imaginary part.", [`$\\bar{z} = ${a} + ${b}i$.`], `复数 $z=${a}-${b}i$ 的共轭复数是？`, [`$${a}-${b}i$`, `$${a}+${b}i$`, `$-${a}+${b}i$`, `$${b}-${a}i$`], "虚部取反。", [`得 $${a}+${b}i$。`]);
        }
        return qItem(0, "Evaluate $i^4$.", ["$1$", "$-1$", "$i$", "$-i$"], "i^2=-1 \\implies i^4=1", "Cycle of 4.", ["$(-1)^2 = 1$."], "计算 $i^4$。", ["$1$", "$-1$", "$i$", "$-i$"], "虚数单位周期。", ["结果为 $1$。"]);
      }

      case "solid_geo": {
        const mode = i % 5;
        const s = (i % 4) + 2;
        if (mode === 0) {
          return qItem(1, `Volume of a cube with edge $${s}$?`, [`$${6*s*s}$`, `$${s**3}$`, `$${s*s}$`, `$${4*s}$`], "V=s^3", "Cube edge length.", [`$${s}^3 = ${s**3}$.`], `棱长为 $${s}$ 的正方体体积是？`, [`$${6*s*s}$`, `$${s**3}$`, `$${s*s}$`, `$${4*s}$`], "体积公式。", [`$V=${s**3}$。`]);
        }
        if (mode === 1) {
          return qItem(0, "Distance from $(0,0,0)$ to $(1,2,2)$.", ["$3$", "$5$", "$9$", "$\\sqrt{5}$"], "\\sqrt{x^2+y^2+z^2}", "3D distance.", ["$\\sqrt{1+4+4}=3$."], "空间点 $(0,0,0)$ 到 $(1,2,2)$ 的距离。", ["$3$", "$5$", "$9$", "$\\sqrt{5}$"], "空间距离。", ["距离为 $3$。"]);
        }
        if (mode === 2) {
          return qItem(2, `Surface area of a sphere with radius $${s}$?`, [`$2\\pi ${s}$`, `$\\frac{4}{3}\\pi ${s**3}$`, `$${4*s*s}\\pi$`, `$${s*s}\\pi$`], "S=4\\pi r^2", "Sphere surface area.", [`$4\\pi(${s})^2 = ${4*s*s}\\pi$.`], `半径为 $${s}$ 的球表面积是？`, [`$2\\pi ${s}$`, `$\\frac{4}{3}\\pi ${s**3}$`, `$${4*s*s}\\pi$`, `$${s*s}\\pi$`], "球面积公式。", [`$S=${4*s*s}\\pi$。`]);
        }
        if (mode === 3) {
          return qItem(1, `Volume of a cone with base area $9\\pi$ and height $${s}$?`, [`$${9*s}\\pi$`, `$${3*s}\\pi$`, `$${18*s}\\pi$`, "$9\\pi$"], "V=\\frac{1}{3}Sh", "One-third of prism.", [`$\\frac{1}{3}(9\\pi)(${s}) = ${3*s}\\pi$.`], `底面积 $9\\pi$、高 $${s}$ 的圆锥体积是？`, [`$${9*s}\\pi$`, `$${3*s}\\pi$`, `$${18*s}\\pi$`, "$9\\pi$"], "锥体体积。", [`$V=${3*s}\\pi$。`]);
        }
        return qItem(0, "Midpoint of $(2, 4, 6)$ and $(4, 0, 2)$?", ["$(3, 2, 4)$", "$(6, 4, 8)$", "$(1, 2, 2)$", "$(2, 2, 4)$"], "(\\frac{x_1+x_2}{2},\\dots)", "Average coordinates.", ["$(3, 2, 4)$."], "$(2,4,6)$ 与 $(4,0,2)$ 的中点是？", ["$(3, 2, 4)$", "$(6, 4, 8)$", "$(1, 2, 2)$", "$(2, 2, 4)$"], "中点公式。", ["得 $(3,2,4)$。"]);
      }

      case "probability": {
        const mode = i % 5;
        if (mode === 0) {
          return qItem(1, "Probability of rolling an even number on a fair die.", ["$\\frac{1}{6}$", "$\\frac{1}{2}$", "$\\frac{1}{3}$", "$\\frac{5}{6}$"], "P = 3/6 = 1/2", "3 even faces out of 6.", ["$\\{2,4,6\\}/6 = 1/2$."], "掷骰子出现偶数的概率。", ["$\\frac{1}{6}$", "$\\frac{1}{2}$", "$\\frac{1}{3}$", "$\\frac{5}{6}$"], "古典概型。", ["$P=1/2$。"]);
        }
        if (mode === 1) {
          const p = ((i % 4) + 2) / 10;
          return qItem(0, `If $P(A) = ${p.toFixed(1)}$, find $P(\\bar{A})$.`, [`$${(1-p).toFixed(1)}$`, `$${p.toFixed(1)}$`, "$1.0$", "$0.0$"], "P(\\bar{A}) = 1 - P(A)", "Complement rule.", [`$1 - ${p.toFixed(1)} = ${(1-p).toFixed(1)}$.`], `若 $P(A)=${p.toFixed(1)}$，求 $P(\\bar{A})$。`, [`$${(1-p).toFixed(1)}$`, `$${p.toFixed(1)}$`, "$1.0$", "$0.0$"], "对立事件。", [`得 ${(1-p).toFixed(1)}$。`]);
        }
        if (mode === 2) {
          return qItem(2, "Independent events: $P(A)=0.3, P(B)=0.5$. Find $P(A\\cap B)$.", ["$0.8$", "$0.2$", "$0.15$", "$0.65$"], "P(A)P(B)", "Multiply probabilities.", ["$0.3 \\times 0.5 = 0.15$."], "独立事件 $P(A)=0.3, P(B)=0.5$，求 $P(A\\cap B)$。", ["$0.8$", "$0.2$", "$0.15$", "$0.65$"], "独立乘法。", ["得 $0.15$。"]);
        }
        if (mode === 3) {
          return qItem(1, "Probability of at least one head in 2 fair coin flips?", ["$\\frac{1}{4}$", "$\\frac{3}{4}$", "$\\frac{1}{2}$", "$1$"], "1 - P(TT)", "Complement of no heads.", ["$1 - 1/4 = 3/4$."], "抛硬币 2 次，至少一次正面的概率是？", ["$\\frac{1}{4}$", "$\\frac{3}{4}$", "$\\frac{1}{2}$", "$1$"], "对立事件。", ["$1-1/4=3/4$。"]);
        }
        return qItem(0, "Combinations of 2 items from 5 distinct items?", ["$10$", "$20$", "$25$", "$5$"], "C(5,2) = \\frac{5\\cdot 4}{2}", "Order does not matter.", ["$10$."], "从 5 个不同元素中任取 2 个的组合数是？", ["$10$", "$20$", "$25$", "$5$"], "组合数。", ["$C_5^2=10$。"]);
      }

      case "data_stats": {
        const mode = i % 5;
        if (mode === 0) {
          return qItem(1, "Mean of $\\{2, 4, 6, 8, 10\\}$?", ["$5$", "$6$", "$7$", "$8$"], "\\bar{x} = \\frac{\\sum x_i}{n}", "30 / 5 = 6.", ["$30/5 = 6$."], "$\\{2,4,6,8,10\\}$ 的平均数是？", ["$5$", "$6$", "$7$", "$8$"], "总和除以个数。", ["平均数为 $6$。"]);
        }
        if (mode === 1) {
          return qItem(0, "Variance of $\\{2, 4, 4, 4, 6\\}$?", ["$1.6$", "$2.0$", "$4.0$", "$0.8$"], "\\sigma^2 = \\frac{\\sum(x_i-\\mu)^2}{N}", "Mean is 4; sum of squares is 8.", ["$8/5 = 1.6$."], "$\\{2,4,4,4,6\\}$ 的方差是？", ["$1.6$", "$2.0$", "$4.0$", "$0.8$"], "均值为 4。", ["$8/5=1.6$。"]);
        }
        if (mode === 2) {
          return qItem(1, "If $\\text{Var}(X) = 3$, find $\\text{Var}(2X + 1)$.", ["$6$", "$12$", "$13$", "$7$"], "\\text{Var}(kX+b)=k^2\\text{Var}(X)", "Shift does not change variance.", ["$2^2 \\times 3 = 12$."], "若 $\\text{Var}(X)=3$，求 $\\text{Var}(2X+1)$。", ["$6$", "$12$", "$13$", "$7$"], "方差伸缩性质。", ["$4\\times 3=12$。"]);
        }
        if (mode === 3) {
          return qItem(1, "If variance is $9$, what is the standard deviation?", ["$81$", "$3$", "$4.5$", "$18$"], "\\sigma = \\sqrt{\\sigma^2}", "Square root of variance.", ["$\\sqrt{9}=3$."], "若方差为 $9$，标准差是？", ["$81$", "$3$", "$4.5$", "$18$"], "方差开平方。", ["得 $3$。"]);
        }
        return qItem(0, "Median of $\\{12, 4, 9, 20, 7\\}$?", ["$9$", "$4$", "$7$", "$12$"], "Sort first", "Middle of sorted 4, 7, 9, 12, 20.", ["$9$."], "$\\{12,4,9,20,7\\}$ 的中位数是？", ["$9$", "$4$", "$7$", "$12$"], "排序取中。", ["中位数为 $9$。"]);
      }

      case "normal_dist":
      default: {
        const mode = i % 5;
        if (mode === 0) {
          return qItem(1, "Approx. share of $N(\\mu,\\sigma^2)$ within $\\mu\\pm\\sigma$?", ["$50\\%$", "$68.3\\%$", "$95.4\\%$", "$99.7\\%$"], "P(|X-\\mu|\\le\\sigma)\\approx 0.683", "Empirical 1-sigma interval.", ["$1\\sigma \\approx 68.3\\%$."], "正态分布 $\\mu\\pm\\sigma$ 内占比约为：", ["$50\\%$", "$68.3\\%$", "$95.4\\%$", "$99.7\\%$"], "区间概率常识。", ["约 $68.3\\%$。"]);
        }
        if (mode === 1) {
          const step = (i % 3) + 1;
          const x = 10 + 2 * step;
          return qItem(0, `For $X \\sim N(10, 4)$, find $Z$ at $x = ${x}$.`, [`$${step}$`, "$1$", "$4$", `$-${step}$`], "Z=(X-\\mu)/\\sigma", "$\\sigma = 2$.", [`$(${x}-10)/2 = ${step}$.`], `设 $X\\sim N(10,4)$，求 $x=${x}$ 处的 $Z$ 值。`, [`$${step}$`, "$1$", "$4$", `$-${step}$`], "标准化公式。", [`得 $${step}$。`]);
        }
        if (mode === 2) {
          return qItem(2, "If $P(X \\le \\mu - 2) = 0.2$, find $P(X \\ge \\mu + 2)$.", ["$0.8$", "$0.4$", "$0.2$", "$0.6$"], "P(X\\le\\mu-c)=P(X\\ge\\mu+c)", "Symmetry about $\\mu$.", ["Equals $0.2$."], "若 $P(X\\le\\mu-2)=0.2$，求 $P(X\\ge\\mu+2)$。", ["$0.8$", "$0.4$", "$0.2$", "$0.6$"], "对称性。", ["为 $0.2$。"]);
        }
        if (mode === 3) {
          return qItem(1, "For $Z \\sim N(0, 1)$, $P(Z \\le 0)$ equals:", ["$0.25$", "$0.5$", "$0.75$", "$1$"], "P(Z\\le 0)=0.5", "Half the area lies below 0.", ["Symmetry splits area 1 in half."], "标准正态分布中 $P(Z\\le 0)$ 等于：", ["$0.25$", "$0.5$", "$0.75$", "$1$"], "对称中心。", ["结果为 $0.5$。"]);
        }
        return qItem(0, "Approx. share of $N(\\mu,\\sigma^2)$ within $\\mu\\pm 2\\sigma$?", ["$95.4\\%$", "$68.3\\%$", "$50\\%$", "$99.7\\%$"], "P(|X-\\mu|\\le 2\\sigma)\\approx 0.954", "Empirical 2-sigma interval.", ["$2\\sigma \\approx 95.4\\%$."], "正态分布 $\\mu\\pm 2\\sigma$ 内占比约为：", ["$95.4\\%$", "$68.3\\%$", "$50\\%$", "$99.7\\%$"], "2 倍标准差区间。", ["约 $95.4\\%$。"]);
      }
    }
  }

  function buildQuestions(topicKey) {
    const out = [];
    for (let i = 0; i < 25; i++) {
      const diff = i < 9 ? "easy" : i < 19 ? "medium" : "hard";
      const base = makeQuestion(topicKey, i);
      const enClean = ensureUnique(base.en.opts, base.ans);
      const zhClean = ensureUnique(base.zh.opts, base.ans);
      const { nextEn, nextZh, nextAnswer } = shuffleWithAnswer(enClean, zhClean, base.ans, `${topicKey}_${i}`);
      out.push({
        id: `${topicKey}_${i + 1}`,
        difficulty: diff,
        answer: nextAnswer,
        en: { q: base.en.q, options: nextEn, formula: base.en.f, explain: base.en.e, steps: base.en.s },
        zh: { q: base.zh.q, options: nextZh, formula: base.zh.f, explain: base.zh.e, steps: base.zh.s }
      });
    }
    return out;
  }

  return { MODULES, TOPICS, FLASHCARDS, buildQuestions };
})();
