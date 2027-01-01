window.CSCA_MATH_BANK = (() => {
  const MODULES = [
    { key: "sets_ineq", en: "Sets & Inequalities", zh: "集合与不等式" },
    { key: "functions", en: "Functions", zh: "函数" },
    { key: "geometry", en: "Geometry & Algebra", zh: "几何与代数" },
    { key: "stats", en: "Probability & Statistics", zh: "概率与统计" }
  ];

  const TOPICS = [
    { key: "sets", module: "sets_ineq", en: { name: "Sets", scope: "Definitions, operations, subsets, and interval intersections" }, zh: { name: "集合", scope: "集合定义、交并补运算、子集与区间交集" } },
    { key: "inequalities", module: "sets_ineq", en: { name: "Inequalities", scope: "Inequality properties, quadratic, and rational inequalities" }, zh: { name: "不等式", scope: "不等式性质、一元二次不等式与分式不等式" } },
    { key: "func_props", module: "functions", en: { name: "Function Concepts & Properties", scope: "Domain, range, monotonicity, parity, and symmetry" }, zh: { name: "函数概念与性质", scope: "定义域、值域、单调性、奇偶性与对称性" } },
    { key: "elem_func", module: "functions", en: { name: "Basic Elementary Functions", scope: "Power, exponential, logarithmic, and trigonometric functions" }, zh: { name: "基本初等函数", scope: "幂函数、指数函数、对数函数与三角函数" } },
    { key: "sequences", module: "functions", en: { name: "Sequences", scope: "Arithmetic & geometric general terms and partial sums" }, zh: { name: "数列", scope: "等差数列与等比数列的通项公式及前 n 项和" } },
    { key: "calculus", module: "functions", en: { name: "Derivatives & Calculus", scope: "Derivative rules, tangent lines, extrema, and definite integrals" }, zh: { name: "导数与微积分", scope: "求导法则、切线斜率、极值与定积分" } },
    { key: "analytic_geo", module: "geometry", en: { name: "Plane Analytic Geometry", scope: "Lines, circles, ellipses, hyperbolas, and parabolas" }, zh: { name: "平面解析几何", scope: "直线、圆、椭圆、双曲线与抛物线方程" } },
    { key: "vectors_complex", module: "geometry", en: { name: "Vectors & Complex Numbers", scope: "Dot product, orthogonality, modulus, and complex arithmetic" }, zh: { name: "向量与复数", scope: "数量积、垂直条件、模长与复数运算" } },
    { key: "solid_geo", module: "geometry", en: { name: "Solid Geometry", scope: "3D coordinates, distance, volumes, and surface areas" }, zh: { name: "立体几何", scope: "空间直角坐标系、距离、体积与表面积" } },
    { key: "probability", module: "stats", en: { name: "Probability", scope: "Classical probability, complements, and independent events" }, zh: { name: "概率", scope: "古典概型、对立事件与相互独立事件" } },
    { key: "data_stats", module: "stats", en: { name: "Data Characteristics", scope: "Mean, variance, standard deviation, and shift invariance" }, zh: { name: "数据特征", scope: "平均数、方差、标准差与平移性质" } },
    { key: "normal_dist", module: "stats", en: { name: "Normal Distribution", scope: "Symmetry about the mean, z-scores, and empirical intervals" }, zh: { name: "正态分布", scope: "对称性、标准化 Z 值与区间概率" } }
  ];

  const FLASHCARDS = [
    { en: { title: "Set Intersection", formula: "A \\cap B = \\{x \\mid x \\in A \\text{ and } x \\in B\\}" }, zh: { title: "集合交集", formula: "A \\cap B = \\{x \\mid x \\in A \\text{ and } x \\in B\\}" } },
    { en: { title: "Quadratic Sign Rule", formula: "(x-r_1)(x-r_2) < 0 \\iff r_1 < x < r_2 \\; (r_1 < r_2)" }, zh: { title: "一元二次不等式", formula: "(x-r_1)(x-r_2) < 0 \\iff r_1 < x < r_2 \\; (r_1 < r_2)" } },
    { en: { title: "Odd Function Parity", formula: "f(-x) = -f(x)" }, zh: { title: "奇函数定义", formula: "f(-x) = -f(x)" } },
    { en: { title: "Logarithm Product Law", formula: "\\log_a(MN) = \\log_a M + \\log_a N" }, zh: { title: "对数乘法法则", formula: "\\log_a(MN) = \\log_a M + \\log_a N" } },
    { en: { title: "Arithmetic Sum", formula: "S_n = \\frac{n(a_1 + a_n)}{2}" }, zh: { title: "等差数列求和", formula: "S_n = \\frac{n(a_1 + a_n)}{2}" } },
    { en: { title: "Tangent Slope", formula: "k = f'(x_0)" }, zh: { title: "切线斜率", formula: "k = f'(x_0)" } },
    { en: { title: "Point-Line Distance", formula: "d = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}" }, zh: { title: "点到直线距离", formula: "d = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}" } },
    { en: { title: "Complex Modulus", formula: "|a + bi| = \\sqrt{a^2 + b^2}" }, zh: { title: "复数模长", formula: "|a + bi| = \\sqrt{a^2 + b^2}" } },
    { en: { title: "Space Distance", formula: "d = \\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}" }, zh: { title: "空间两点距离", formula: "d = \\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}" } },
    { en: { title: "Complement Rule", formula: "P(\\bar{A}) = 1 - P(A)" }, zh: { title: "对立事件概率", formula: "P(\\bar{A}) = 1 - P(A)" } },
    { en: { title: "Population Variance", formula: "\\sigma^2 = \\frac{1}{N}\\sum_{i=1}^N (x_i - \\mu)^2" }, zh: { title: "总体方差", formula: "\\sigma^2 = \\frac{1}{N}\\sum_{i=1}^N (x_i - \\mu)^2" } },
    { en: { title: "Normal Symmetry", formula: "P(X > \\mu) = 0.5" }, zh: { title: "正态分布对称性", formula: "P(X > \\mu) = 0.5" } }
  ];

  function finalizeOptions(options, answerIdx) {
    const seen = new Set();
    const fallbacks = ["$0$", "$1$", "$2$", "$3$", "$4$", "$5$", "$6$", "$7$", "$8$", "$9$"];
    let fIdx = 0;
    return options.map((opt, idx) => {
      if (idx === answerIdx) {
        seen.add(opt);
        return opt;
      }
      if (!seen.has(opt)) {
        seen.add(opt);
        return opt;
      }
      while (seen.has(fallbacks[fIdx % fallbacks.length])) fIdx++;
      const replacement = fallbacks[fIdx % fallbacks.length];
      seen.add(replacement);
      return replacement;
    });
  }

  function makeQuestion(topicKey, i) {
    const v = i % 5;
    const step = Math.floor(i / 5) + 1;

    switch (topicKey) {
      case "sets": {
        if (v === 0) {
          const a = step, b = step + 2, c = step + 5;
          return { answer: 1, en: { q: `Let $A = \\{${a}, ${b}, ${c}\\}$ and $B = \\{${b}, ${c}, ${c+2}\\}$. Find $A \\cap B$.`, options: ["$\\emptyset$", `$\\{${b}, ${c}\\}$`, `$\\{${a}\\}$`, `$\\{${a}, ${b}, ${c}, ${c+2}\\}$`], formula: "A \\cap B = \\{x \\mid x \\in A \\text{ and } x \\in B\\}", explain: "Keep only elements in both sets.", steps: [`Compare $A$ and $B$.`, `Common elements are $${b}$ and $${c}$.`, `Result: $\\{${b}, ${c}\\}$.`] }, zh: { q: `设 $A = \\{${a}, ${b}, ${c}\\}$，$B = \\{${b}, ${c}, ${c+2}\\}$，求 $A \\cap B$。`, options: ["$\\emptyset$", `$\\{${b}, ${c}\\}$`, `$\\{${a}\\}$`, `$\\{${a}, ${b}, ${c}, ${c+2}\\}$`], formula: "A \\cap B = \\{x \\mid x \\in A \\text{ and } x \\in B\\}", explain: "交集取公共元素。", steps: [`对比 $A$ 与 $B$。`, `公共元素为 $${b}$ 和 $${c}$。`, `得 $\\{${b}, ${c}\\}$。`] } };
        }
        if (v === 1) {
          const n = 2 + step;
          const total = 2 ** n;
          return { answer: 2, en: { q: `How many proper subsets does a set with $${n}$ elements have?`, options: [`$${total}$`, `$${2*n}$`, `$${total-1}$`, `$${n*n}$`], formula: "2^n - 1", explain: "Subtract 1 for the set itself.", steps: [`Total subsets: $2^{${n}} = ${total}$.`, `Proper subsets: $${total} - 1 = ${total-1}$.`] }, zh: { q: `含 $${n}$ 个元素的集合有多少个真子集？`, options: [`$${total}$`, `$${2*n}$`, `$${total-1}$`, `$${n*n}$`], formula: "2^n - 1", explain: "去掉集合本身。", steps: [`总子集数：$2^{${n}} = ${total}$。`, `真子集数：$${total-1}$。`] } };
        }
        if (v === 2) {
          const lo = step, hi = step + 4, cut = step + 2;
          return { answer: 0, en: { q: `Let $A = (${lo}, ${hi})$ and $B = (${cut}, ${hi+3})$. Find $A \\cap B$.`, options: [`$(${cut}, ${hi})$`, `$(${lo}, ${hi+3})$`, `$(${lo}, ${cut})$`, `$[${cut}, ${hi}]$`], formula: "A \\cap B = (\\max(a_1,b_1), \\min(a_2,b_2))", explain: "Overlap runs from the larger left endpoint to the smaller right endpoint.", steps: [`Left max: $\\max(${lo}, ${cut}) = ${cut}$.`, `Right min: $\\min(${hi}, ${hi+3}) = ${hi}$.`, `Intersection: $(${cut}, ${hi})$.`] }, zh: { q: `设 $A = (${lo}, ${hi})$，$B = (${cut}, ${hi+3})$，求 $A \\cap B$。`, options: [`$(${cut}, ${hi})$`, `$(${lo}, ${hi+3})$`, `$(${lo}, ${cut})$`, `$[${cut}, ${hi}]$`], formula: "A \\cap B = (\\max(a_1,b_1), \\min(a_2,b_2))", explain: "区间交集取左端较大、右端较小。", steps: [`左端取大得 $${cut}$。`, `右端取小得 $${hi}$。`, `交集为 $(${cut}, ${hi})$。`] } };
        }
        if (v === 3) {
          const inter = step + 1;
          const unionVal = 14 + step - inter;
          return { answer: 1, en: { q: `If $|A| = 8$, $|B| = ${6+step}$, and $|A \\cap B| = ${inter}$, find $|A \\cup B|$.`, options: [`$${14+step+inter}$`, `$${unionVal}$`, `$${inter}$`, `$${8}$`], formula: "|A \\cup B| = |A| + |B| - |A \\cap B|", explain: "Subtract the overlap once.", steps: [`$8 + ${6+step} - ${inter} = ${unionVal}$.`] }, zh: { q: `若 $|A|=8$，$|B|=${6+step}$，$|A\\cap B|=${inter}$，求 $|A\\cup B|$。`, options: [`$${14+step+inter}$`, `$${unionVal}$`, `$${inter}$`, `$${8}$`], formula: "|A \\cup B| = |A| + |B| - |A \\cap B|", explain: "容斥原理。", steps: [`$8 + ${6+step} - ${inter} = ${unionVal}$。`] } };
        }
        const rem = 7 - (step % 4);
        return { answer: 2, en: { q: `Let $U = \\{1,2,3,4,5,6,7\\}$ and $A = \\{${rem}\\}$. How many elements are in $\\complement_U A$?`, options: ["$7$", "$5$", "$6$", "$1$"], formula: "|\\complement_U A| = |U| - |A|", explain: "Remove 1 element from 7.", steps: [`$7 - 1 = 6$.`] }, zh: { q: `全集 $U=\\{1,2,3,4,5,6,7\\}$，$A=\\{${rem}\\}$，则 $\\complement_U A$ 的元素个数是：`, options: ["$7$", "$5$", "$6$", "$1$"], formula: "|\\complement_U A| = |U| - |A|", explain: "总数减 1。", steps: [`$7 - 1 = 6$。`] } };
      }

      case "inequalities": {
        const a = step, b = step + 3;
        if (v === 0) {
          return { answer: 0, en: { q: `Solve $(x - ${a})(x - ${b}) < 0$.`, options: [`$(${a}, ${b})$`, `$(-\\infty, ${a}) \\cup (${b}, \\infty)$`, `$[${a}, ${b}]$`, `$(${a}, \\infty)$`], formula: "(x-a)(x-b)<0 \\iff a<x<b", explain: "Between the roots for an upward parabola.", steps: [`Roots: $${a}, ${b}$.`, `Solution: $(${a}, ${b})$.`] }, zh: { q: `解不等式 $(x - ${a})(x - ${b}) < 0$。`, options: [`$(${a}, ${b})$`, `$(-\\infty, ${a}) \\cup (${b}, \\infty)$`, `$[${a}, ${b}]$`, `$(${a}, \\infty)$`], formula: "(x-a)(x-b)<0 \\iff a<x<b", explain: "开口向上取两根之间。", steps: [`两根为 $${a}, ${b}$。`, `解集为 $(${a}, ${b})$。`] } };
        }
        if (v === 1) {
          return { answer: 1, en: { q: `Solve $x^2 - ${a+b}x + ${a*b} \\ge 0$.`, options: [`$[${a}, ${b}]$`, `$(-\\infty, ${a}] \\cup [${b}, +\\infty)$`, `$(${a}, ${b})$`, `$(-\\infty, ${b}]$`], formula: "(x-a)(x-b)\\ge 0 \\iff x\\le a \\text{ or } x\\ge b", explain: "Outside the roots including endpoints.", steps: [`Factor as $(x-${a})(x-${b})\\ge 0$.`, `Outside interval: $(-\\infty, ${a}] \\cup [${b}, +\\infty)$.`] }, zh: { q: `解不等式 $x^2 - ${a+b}x + ${a*b} \\ge 0$。`, options: [`$[${a}, ${b}]$`, `$(-\\infty, ${a}] \\cup [${b}, +\\infty)$`, `$(${a}, ${b})$`, `$(-\\infty, ${b}]$`], formula: "(x-a)(x-b)\\ge 0 \\iff x\\le a \\text{ or } x\\ge b", explain: "取两边含端点。", steps: [`因式分解为 $(x-${a})(x-${b})\\ge 0$。`, `解集为 $(-\\infty, ${a}] \\cup [${b}, +\\infty)$。`] } };
        }
        if (v === 2) {
          const k = step + 1;
          return { answer: 2, en: { q: `For $x > 0$, find the minimum value of $x + \\frac{${k*k}}{x}$.`, options: [`$${k}$`, `$${k*k}$`, `$${2*k}$`, `$${4*k}$`], formula: "x + \\frac{k^2}{x} \\ge 2k", explain: "AM-GM at $x = k$.", steps: [`$2\\sqrt{${k*k}} = ${2*k}$.`] }, zh: { q: `当 $x > 0$ 时，求 $x + \\frac{${k*k}}{x}$ 的最小值。`, options: [`$${k}$`, `$${k*k}$`, `$${2*k}$`, `$${4*k}$`], formula: "x + \\frac{k^2}{x} \\ge 2k", explain: "均值不等式。", steps: [`$2\\sqrt{${k*k}} = ${2*k}$。`] } };
        }
        if (v === 3) {
          return { answer: 0, en: { q: `Solve $\\frac{x - ${a}}{x + ${a}} \\le 0$.`, options: [`$(-${a}, ${a}]$`, `$[-${a}, ${a}]$`, `$(-${a}, ${a})$`, `$(-\\infty, -${a}) \\cup [${a}, \\infty)$`], formula: "x + a \\ne 0", explain: "Exclude the denominator root $-a$; keep $a$.", steps: [`Denominator $\\ne 0 \\implies x \\ne -${a}$.`, `Result: $(-${a}, ${a}]$.`] }, zh: { q: `解分式不等式 $\\frac{x - ${a}}{x + ${a}} \\le 0$。`, options: [`$(-${a}, ${a}]$`, `$[-${a}, ${a}]$`, `$(-${a}, ${a})$`, `$(-\\infty, -${a}) \\cup [${a}, \\infty)$`], formula: "x + a \\ne 0", explain: "分母不能为 0。", steps: [`排除 $x=-${a}$，得 $(-${a}, ${a}]$。`] } };
        }
        const m = step + 2;
        return { answer: 1, en: { q: `If $a > b$ and $c < 0$, which inequality is always true?`, options: [`$ac > bc$`, `$ac < bc$`, `$a + c < b + c$`, `$a - c < b - c$`], formula: "a > b,\\; c < 0 \\implies ac < bc", explain: "Multiplying by a negative number reverses the inequality.", steps: [`Test $a=3, b=2, c=-${m}$: $-${3*m} < -${2*m}$.`] }, zh: { q: `若 $a > b$ 且 $c < 0$，下列哪式一定成立？`, options: [`$ac > bc$`, `$ac < bc$`, `$a + c < b + c$`, `$a - c < b - c$`], formula: "a > b,\\; c < 0 \\implies ac < bc", explain: "乘负数改变不等号方向。", steps: [`代入 $a=3, b=2, c=-${m}$ 验证得 $ac < bc$。`] } };
      }

      case "func_props": {
        const c = step;
        if (v === 0) {
          return { answer: 1, en: { q: `Find the domain of $f(x) = \\sqrt{x - ${c}}$.`, options: [`$(-\\infty, ${c}]$`, `$[${c}, +\\infty)$`, `$(${c}, +\\infty)$`, "$\\mathbb{R}$"], formula: "x - c \\ge 0", explain: "Radicand must be non-negative.", steps: [`$x \\ge ${c}$.`] }, zh: { q: `求 $f(x) = \\sqrt{x - ${c}}$ 的定义域。`, options: [`$(-\\infty, ${c}]$`, `$[${c}, +\\infty)$`, `$(${c}, +\\infty)$`, "$\\mathbb{R}$"], formula: "x - c \\ge 0", explain: "偶次根号下非负。", steps: [`$x \\ge ${c}$。`] } };
        }
        if (v === 1) {
          return { answer: 0, en: { q: `Find the domain of $g(x) = \\frac{1}{x - ${c+1}}$.`, options: [`$(-\\infty, ${c+1}) \\cup (${c+1}, +\\infty)$`, `$[${c+1}, +\\infty)$`, "$\\mathbb{R}$", `$(${c+1}, +\\infty)$`], formula: "x - (c+1) \\ne 0", explain: "Denominator cannot be zero.", steps: [`Exclude $x = ${c+1}$.`] }, zh: { q: `求 $g(x) = \\frac{1}{x - ${c+1}}$ 的定义域。`, options: [`$(-\\infty, ${c+1}) \\cup (${c+1}, +\\infty)$`, `$[${c+1}, +\\infty)$`, "$\\mathbb{R}$", `$(${c+1}, +\\infty)$`], formula: "x - (c+1) \\ne 0", explain: "分母不为 0。", steps: [`排除 $x = ${c+1}$。`] } };
        }
        if (v === 2) {
          return { answer: 2, en: { q: `Determine the parity of $f(x) = x^3 + ${c}x$.`, options: ["Even", "Neither", "Odd", "Constant"], formula: "f(-x) = -f(x)", explain: "Odd powers give odd parity.", steps: [`$f(-x) = -x^3 - ${c}x = -f(x)$.`] }, zh: { q: `判断 $f(x) = x^3 + ${c}x$ 的奇偶性。`, options: ["偶函数", "非奇非偶", "奇函数", "常函数"], formula: "f(-x) = -f(x)", explain: "奇次幂组合。", steps: [`满足 $f(-x) = -f(x)$。`] } };
        }
        if (v === 3) {
          const val = c * c + 1;
          return { answer: 0, en: { q: `If $f(x)$ is even and $f(${c}) = ${val}$, find $f(-${c})$.`, options: [`$${val}$`, `$-${val}$`, "$0$", `$${c}$`], formula: "f(-x) = f(x)", explain: "Even functions are symmetric across the y-axis.", steps: [`$f(-${c}) = f(${c}) = ${val}$.`] }, zh: { q: `偶函数满足 $f(${c}) = ${val}$，求 $f(-${c})$。`, options: [`$${val}$`, `$-${val}$`, "$0$", `$${c}$`], formula: "f(-x) = f(x)", explain: "偶函数对称性。", steps: [`$f(-${c}) = ${val}$。`] } };
        }
        return { answer: 1, en: { q: `On $[1, +\\infty)$, is $f(x) = (x - ${c})^2 + 3$ increasing or decreasing?`, options: ["Decreasing", "Increasing", "Constant", "Periodic"], formula: "f'(x) = 2(x-c) > 0 \\text{ for } x > c", explain: "Right of the vertex, the parabola rises.", steps: [`Vertex is at $x = ${c}$; for $x \\ge 1$ with $c \\le 1$, it rises.`] }, zh: { q: `在 $[1, +\\infty)$ 上，$f(x) = (x - ${c})^2 + 3$ 的单调性为：`, options: ["单调递减", "单调递增", "常函数", "周期函数"], formula: "f'(x) = 2(x-c)", explain: "对称轴右侧递增。", steps: [`对称轴右侧函数值随 $x$ 增大而增大。`] } };
      }

      case "elem_func": {
        const p = 1 + (v % 4);
        if (v === 0) {
          return { answer: 1, en: { q: `Evaluate $\\log_2(${2**(p+1)})$.`, options: [`$${p}$`, `$${p+1}$`, `$${p+2}$`, `$${2*(p+1)}$`], formula: "\\log_a(a^k) = k", explain: "Rewrite as a power of 2.", steps: [`$\\log_2(2^{${p+1}}) = ${p+1}$.`] }, zh: { q: `计算 $\\log_2(${2**(p+1)})$。`, options: [`$${p}$`, `$${p+1}$`, `$${p+2}$`, `$${2*(p+1)}$`], formula: "\\log_a(a^k) = k", explain: "对数恒等式。", steps: [`结果为 $${p+1}$。`] } };
        }
        if (v === 1) {
          return { answer: 0, en: { q: `If $\\sin\\theta = \\frac{3}{5}$ and $\\theta \\in (0, \\frac{\\pi}{2})$, find $\\cos\\theta$.`, options: ["$\\frac{4}{5}$", "$-\\frac{4}{5}$", "$\\frac{3}{4}$", "$\\frac{5}{4}$"], formula: "\\cos^2\\theta = 1 - \\sin^2\\theta", explain: "Quadrant I cosine is positive.", steps: [`$\\cos\\theta = \\sqrt{1 - 9/25} = 4/5$.`] }, zh: { q: `若 $\\sin\\theta = \\frac{3}{5}$ 且 $\\theta \\in (0, \\frac{\\pi}{2})$，求 $\\cos\\theta$。`, options: ["$\\frac{4}{5}$", "$-\\frac{4}{5}$", "$\\frac{3}{4}$", "$\\frac{5}{4}$"], formula: "\\cos^2\\theta = 1 - \\sin^2\\theta", explain: "第一象限余弦为正。", steps: [`$\\cos\\theta = 4/5$。`] } };
        }
        if (v === 2) {
          const w = step + 1;
          return { answer: 2, en: { q: `Find the minimum positive period of $y = \\sin(${w}x)$.`, options: [`$${w}\\pi$`, `$\\frac{\\pi}{${w}}$`, `$\\frac{2\\pi}{${w}}$`, "$2\\pi$"], formula: "T = \\frac{2\\pi}{|\\omega|}", explain: "Divide $2\\pi$ by $\\omega$.", steps: [`$T = \\frac{2\\pi}{${w}}$.`] }, zh: { q: `求 $y = \\sin(${w}x)$ 的最小正周期。`, options: [`$${w}\\pi$`, `$\\frac{\\pi}{${w}}$`, `$\\frac{2\\pi}{${w}}$`, "$2\\pi$"], formula: "T = \\frac{2\\pi}{|\\omega|}", explain: "周期公式。", steps: [`$T = \\frac{2\\pi}{${w}}$。`] } };
        }
        if (v === 3) {
          return { answer: 1, en: { q: `Evaluate $2^{-${p}} \\cdot 2^{${p+3}}$.`, options: ["$2$", "$8$", "$4$", "$16$"], formula: "a^m a^n = a^{m+n}", explain: "Add the exponents.", steps: [`$2^{-${p}+${p+3}} = 2^3 = 8$.`] }, zh: { q: `计算 $2^{-${p}} \\cdot 2^{${p+3}}$。`, options: ["$2$", "$8$", "$4$", "$16$"], formula: "a^m a^n = a^{m+n}", explain: "同底数幂相乘指数相加。", steps: [`$2^3 = 8$。`] } };
        }
        return { answer: 0, en: { q: `Evaluate $\\tan(\\frac{\\pi}{4})$.`, options: ["$1$", "$0$", "$\\sqrt{3}$", "$\\frac{\\sqrt{2}}{2}$"], formula: "\\tan(\\frac{\\pi}{4}) = 1", explain: "Sine and cosine are equal at $\\pi/4$.", steps: [`$\\frac{\\sin(\\pi/4)}{\\cos(\\pi/4)} = 1$.`] }, zh: { q: `计算 $\\tan(\\frac{\\pi}{4})$。`, options: ["$1$", "$0$", "$\\sqrt{3}$", "$\\frac{\\sqrt{2}}{2}$"], formula: "\\tan(\\frac{\\pi}{4}) = 1", explain: "特殊角三角函数值。", steps: [`结果为 $1$。`] } };
      }

      case "sequences": {
        const a1 = step, d = 2;
        if (v === 0) {
          const a6 = a1 + 5 * d;
          return { answer: 1, en: { q: `Arithmetic sequence: $a_1 = ${a1}$, $d = ${d}$. Find $a_6$.`, options: [`$${a6-2}$`, `$${a6}$`, `$${a6+2}$`, `$${a1*6}$`], formula: "a_n = a_1 + (n-1)d", explain: "Plug in $n = 6$.", steps: [`$${a1} + 5(2) = ${a6}$.`] }, zh: { q: `等差数列 $a_1 = ${a1}$，$d = ${d}$，求 $a_6$。`, options: [`$${a6-2}$`, `$${a6}$`, `$${a6+2}$`, `$${a1*6}$`], formula: "a_n = a_1 + (n-1)d", explain: "通项公式。", steps: [`$a_6 = ${a6}$。`] } };
        }
        if (v === 1) {
          const s5 = 5 * a1 + 10 * d;
          return { answer: 0, en: { q: `Arithmetic sequence: $a_1 = ${a1}$, $d = ${d}$. Find $S_5$.`, options: [`$${s5}$`, `$${s5+2}$`, `$${5*a1}$`, `$${10*d}$`], formula: "S_n = na_1 + \\frac{n(n-1)}{2}d", explain: "Sum of first 5 terms.", steps: [`$5(${a1}) + 10(2) = ${s5}$.`] }, zh: { q: `等差数列 $a_1 = ${a1}$，$d = ${d}$，求 $S_5$。`, options: [`$${s5}$`, `$${s5+2}$`, `$${5*a1}$`, `$${10*d}$`], formula: "S_n = na_1 + \\frac{n(n-1)}{2}d", explain: "前 5 项和。", steps: [`$S_5 = ${s5}$。`] } };
        }
        if (v === 2) {
          const a4 = a1 * 8;
          return { answer: 2, en: { q: `Geometric sequence: $a_1 = ${a1}$, $q = 2$. Find $a_4$.`, options: [`$${a1*4}$`, `$${a1*16}$`, `$${a4}$`, `$${a1*2}$`], formula: "a_n = a_1 q^{n-1}", explain: "Multiply by $2^3 = 8$.", steps: [`$${a1} \\times 8 = ${a4}$.`] }, zh: { q: `等比数列 $a_1 = ${a1}$，$q = 2$，求 $a_4$。`, options: [`$${a1*4}$`, `$${a1*16}$`, `$${a4}$`, `$${a1*2}$`], formula: "a_n = a_1 q^{n-1}", explain: "等比通项。", steps: [`$a_4 = ${a4}$。`] } };
        }
        if (v === 3) {
          const s3 = a1 * 7;
          return { answer: 1, en: { q: `Geometric sequence: $a_1 = ${a1}$, $q = 2$. Find $S_3$.`, options: [`$${a1*3}$`, `$${s3}$`, `$${a1*8}$`, `$${a1*15}$`], formula: "S_n = \\frac{a_1(q^n - 1)}{q - 1}", explain: "Sum of first 3 terms.", steps: [`$${a1}(1 + 2 + 4) = ${s3}$.`] }, zh: { q: `等比数列 $a_1 = ${a1}$，$q = 2$，求 $S_3$。`, options: [`$${a1*3}$`, `$${s3}$`, `$${a1*8}$`, `$${a1*15}$`], formula: "S_n = \\frac{a_1(q^n - 1)}{q - 1}", explain: "前 3 项和。", steps: [`$S_3 = ${s3}$。`] } };
        }
        const mid = a1 + 3 * d;
        return { answer: 0, en: { q: `Arithmetic sequence: $a_1 = ${a1}$, $d = ${d}$. What is the arithmetic mean of $a_2$ and $a_6$?`, options: [`$${mid}$`, `$${mid-2}$`, `$${mid+2}$`, `$${2*mid}$`], formula: "a_2 + a_6 = 2a_4", explain: "Indices 2 and 6 average to 4.", steps: [`$\\frac{a_2 + a_6}{2} = a_4 = ${mid}$.`] }, zh: { q: `等差数列 $a_1 = ${a1}$，$d = ${d}$，求 $a_2$ 与 $a_6$ 的等差中项。`, options: [`$${mid}$`, `$${mid-2}$`, `$${mid+2}$`, `$${2*mid}$`], formula: "a_2 + a_6 = 2a_4", explain: "下标和相等。", steps: [`等于 $a_4 = ${mid}$。`] } };
      }

      case "calculus": {
        const a = step + 1, x0 = 1 + (v % 3);
        if (v === 0) {
          const val = 2 * a * x0 + 3;
          return { answer: 1, en: { q: `Let $f(x) = ${a}x^2 + 3x$. Find $f'(${x0})$.`, options: [`$${val-3}$`, `$${val}$`, `$${a*x0}$`, `$${2*a}$`], formula: "(ax^2+bx)' = 2ax+b", explain: "Differentiate then substitute.", steps: [`$f'(x) = ${2*a}x + 3$, so $f'(${x0}) = ${val}$.`] }, zh: { q: `设 $f(x) = ${a}x^2 + 3x$，求 $f'(${x0})$。`, options: [`$${val-3}$`, `$${val}$`, `$${a*x0}$`, `$${2*a}$`], formula: "(ax^2+bx)' = 2ax+b", explain: "求导后代入。", steps: [`$f'(${x0}) = ${val}$。`] } };
        }
        if (v === 1) {
          const m = 3 * x0 * x0;
          return { answer: 0, en: { q: `Find the tangent slope of $y = x^3$ at $x = ${x0}$.`, options: [`$${m}$`, `$${x0*x0}$`, `$${x0**3}$`, `$${2*x0}$`], formula: "k = y'(x_0)", explain: "Derivative at $x_0$.", steps: [`$3(${x0})^2 = ${m}$.`] }, zh: { q: `求 $y = x^3$ 在 $x = ${x0}$ 处的切线斜率。`, options: [`$${m}$`, `$${x0*x0}$`, `$${x0**3}$`, `$${2*x0}$`], formula: "k = y'(x_0)", explain: "导数即斜率。", steps: [`$k = ${m}$。`] } };
        }
        if (v === 2) {
          const area = a * a;
          return { answer: 2, en: { q: `Evaluate $\\int_0^{${a}} 2x\\,dx$.`, options: [`$${a}$`, `$${2*a}$`, `$${area}$`, `$${area+1}$`], formula: "\\int_0^a 2x\\,dx = a^2", explain: "Fundamental theorem of calculus.", steps: [`$[x^2]_0^{${a}} = ${area}$.`] }, zh: { q: `计算 $\\int_0^{${a}} 2x\\,dx$。`, options: [`$${a}$`, `$${2*a}$`, `$${area}$`, `$${area+1}$`], formula: "\\int_0^a 2x\\,dx = a^2", explain: "定积分计算。", steps: [`结果为 $${area}$。`] } };
        }
        if (v === 3) {
          return { answer: 1, en: { q: `Find the derivative of $f(x) = e^{2x}$.`, options: ["$e^{2x}$", "$2e^{2x}$", "$2x e^{2x-1}$", "$\\frac{1}{2}e^{2x}$"], formula: "(e^{kx})' = k e^{kx}", explain: "Chain rule multiplies by 2.", steps: [`$f'(x) = 2e^{2x}$.`] }, zh: { q: `求 $f(x) = e^{2x}$ 的导数。`, options: ["$e^{2x}$", "$2e^{2x}$", "$2x e^{2x-1}$", "$\\frac{1}{2}e^{2x}$"], formula: "(e^{kx})' = k e^{kx}", explain: "复合函数求导。", steps: [`$f'(x) = 2e^{2x}$。`] } };
        }
        return { answer: 0, en: { q: `Find the derivative of $f(x) = \\sin x$.`, options: ["$\\cos x$", "$-\\cos x$", "$\\sin x$", "$-\\sin x$"], formula: "(\\sin x)' = \\cos x", explain: "Standard derivative table.", steps: [`$(\\sin x)' = \\cos x$.`] }, zh: { q: `求 $f(x) = \\sin x$ 的导数。`, options: ["$\\cos x$", "$-\\cos x$", "$\\sin x$", "$-\\sin x$"], formula: "(\\sin x)' = \\cos x", explain: "基本求导公式。", steps: [`结果为 $\\cos x$。`] } };
      }

      case "analytic_geo": {
        const r = step + 1;
        if (v === 0) {
          return { answer: 1, en: { q: `What is the radius of $x^2 + y^2 = ${r*r}$?`, options: [`$${r*r}$`, `$${r}$`, `$${2*r}$`, "$1$"], formula: "x^2+y^2=r^2", explain: "Square root of RHS.", steps: [`$r = ${r}$.`] }, zh: { q: `圆 $x^2 + y^2 = ${r*r}$ 的半径是？`, options: [`$${r*r}$`, `$${r}$`, `$${2*r}$`, "$1$"], formula: "x^2+y^2=r^2", explain: "开方得半径。", steps: [`$r = ${r}$。`] } };
        }
        if (v === 1) {
          return { answer: 0, en: { q: `Distance from $(0,0)$ to $3x + 4y - ${5*r} = 0$.`, options: [`$${r}$`, `$${5*r}$`, `$${r+1}$`, "$0$"], formula: "d = \\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}", explain: "Divide by 5.", steps: [`$\\frac{${5*r}}{5} = ${r}$.`] }, zh: { q: `原点到直线 $3x + 4y - ${5*r} = 0$ 的距离。`, options: [`$${r}$`, `$${5*r}$`, `$${r+1}$`, "$0$"], formula: "d = \\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}", explain: "点线距离。", steps: [`$d = ${r}$。`] } };
        }
        if (v === 2) {
          return { answer: 2, en: { q: `Eccentricity of $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$.`, options: ["$\\frac{4}{5}$", "$\\frac{5}{4}$", "$\\frac{3}{5}$", "$\\frac{5}{3}$"], formula: "e = \\frac{\\sqrt{a^2-b^2}}{a}", explain: "$c = 3, a = 5$.", steps: [`$e = 3/5$.`] }, zh: { q: `椭圆 $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$ 的离心率。`, options: ["$\\frac{4}{5}$", "$\\frac{5}{4}$", "$\\frac{3}{5}$", "$\\frac{5}{3}$"], formula: "e = \\frac{\\sqrt{a^2-b^2}}{a}", explain: "$c=3, a=5$。", steps: [`$e = 3/5$。`] } };
        }
        if (v === 3) {
          const p = step + 1;
          return { answer: 1, en: { q: `Find the focus of the parabola $y^2 = ${4*p}x$.`, options: [`$(0, ${p})$`, `$(${p}, 0)$`, `$(-${p}, 0)$`, `$(${2*p}, 0)$`], formula: "y^2 = 2px \\implies F(\\frac{p}{2}, 0)", explain: "Here $2p = 4\\cdot ${p}$, so $p/2 = ${p}$.", steps: [`Focus is $(${p}, 0)$.`] }, zh: { q: `求抛物线 $y^2 = ${4*p}x$ 的焦点坐标。`, options: [`$(0, ${p})$`, `$(${p}, 0)$`, `$(-${p}, 0)$`, `$(${2*p}, 0)$`], formula: "y^2 = 2px \\implies F(\\frac{p}{2}, 0)", explain: "开口向右焦点在 x 轴正半轴。", steps: [`焦点为 $(${p}, 0)$。`] } };
        }
        return { answer: 0, en: { q: `Slope of the line $2x - y + ${r} = 0$?`, options: ["$2$", "$-2$", "$\\frac{1}{2}$", "$-\\frac{1}{2}$"], formula: "y = kx + b", explain: "Rewrite as $y = 2x + ${r}$.", steps: [`Slope is $2$.`] }, zh: { q: `直线 $2x - y + ${r} = 0$ 的斜率是？`, options: ["$2$", "$-2$", "$\\frac{1}{2}$", "$-\\frac{1}{2}$"], formula: "y = kx + b", explain: "化为斜截式。", steps: [`斜率为 $2$。`] } };
      }

      case "vectors_complex": {
        const a = step, b = 1 + (v % 3);
        if (v === 0) {
          const dot = 2 * a - b;
          return { answer: 1, en: { q: `If $\\vec{u}=(${a},${b})$ and $\\vec{v}=(2,-1)$, find $\\vec{u}\\cdot\\vec{v}$.`, options: [`$${dot+2}$`, `$${dot}$`, `$${dot-2}$`, "$0$"], formula: "x_1x_2+y_1y_2", explain: "Dot product.", steps: [`$2(${a}) - ${b} = ${dot}$.`] }, zh: { q: `若 $\\vec{u}=(${a},${b})$，$\\vec{v}=(2,-1)$，求 $\\vec{u}\\cdot\\vec{v}$。`, options: [`$${dot+2}$`, `$${dot}$`, `$${dot-2}$`, "$0$"], formula: "x_1x_2+y_1y_2", explain: "数量积。", steps: [`结果为 $${dot}$。`] } };
        }
        if (v === 1) {
          return { answer: 0, en: { q: `Find $|3 + 4i|$.`, options: ["$5$", "$7$", "$1$", "$12$"], formula: "\\sqrt{a^2+b^2}", explain: "3-4-5 modulus.", steps: [`$\\sqrt{9+16} = 5$.`] }, zh: { q: `求 $|3 + 4i|$。`, options: ["$5$", "$7$", "$1$", "$12$"], formula: "\\sqrt{a^2+b^2}", explain: "复数模长。", steps: [`$|3+4i| = 5$。`] } };
        }
        if (v === 2) {
          return { answer: 2, en: { q: `Simplify $\\frac{1+i}{1-i}$.`, options: ["$1$", "$-i$", "$i$", "$-1$"], formula: "\\frac{(1+i)^2}{2} = i", explain: "Multiply by conjugate.", steps: [`$\\frac{2i}{2} = i$.`] }, zh: { q: `化简 $\\frac{1+i}{1-i}$。`, options: ["$1$", "$-i$", "$i$", "$-1$"], formula: "\\frac{(1+i)^2}{2} = i", explain: "共轭化简。", steps: [`得 $i$。`] } };
        }
        if (v === 3) {
          return { answer: 1, en: { q: `What is the conjugate of $z = ${a} - 2i$?`, options: [`$${a} - 2i$`, `$${a} + 2i$`, `$-${a} + 2i$`, `$2 - ${a}i$`], formula: "\\bar{a+bi} = a-bi", explain: "Flip the sign of the imaginary part.", steps: [`$\\bar{z} = ${a} + 2i$.`] }, zh: { q: `复数 $z = ${a} - 2i$ 的共轭复数是？`, options: [`$${a} - 2i$`, `$${a} + 2i$`, `$-${a} + 2i$`, `$2 - ${a}i$`], formula: "\\bar{a+bi} = a-bi", explain: "虚部取相反数。", steps: [`$\\bar{z} = ${a} + 2i$。`] } };
        }
        return { answer: 0, en: { q: `Evaluate $i^4$.`, options: ["$1$", "$-1$", "$i$", "$-i$"], formula: "i^2 = -1 \\implies i^4 = 1", explain: "Powers of $i$ cycle every 4.", steps: [`$(i^2)^2 = (-1)^2 = 1$.`] }, zh: { q: `计算 $i^4$。`, options: ["$1$", "$-1$", "$i$", "$-i$"], formula: "i^2 = -1 \\implies i^4 = 1", explain: "虚数单位周期性。", steps: [`结果为 $1$。`] } };
      }

      case "solid_geo": {
        const s = step + 1;
        if (v === 0) {
          return { answer: 1, en: { q: `Volume of a cube with edge $${s}$?`, options: [`$${6*s*s}$`, `$${s**3}$`, `$${s*s}$`, `$${4*s}$`], formula: "V = s^3", explain: "Cube the edge.", steps: [`$${s}^3 = ${s**3}$.`] }, zh: { q: `棱长为 $${s}$ 的正方体体积是？`, options: [`$${6*s*s}$`, `$${s**3}$`, `$${s*s}$`, `$${4*s}$`], formula: "V = s^3", explain: "体积公式。", steps: [`$V = ${s**3}$。`] } };
        }
        if (v === 1) {
          return { answer: 0, en: { q: `Distance from $(0,0,0)$ to $(1,2,2)$.`, options: ["$3$", "$5$", "$9$", "$\\sqrt{5}$"], formula: "\\sqrt{x^2+y^2+z^2}", explain: "3D distance.", steps: [`$\\sqrt{1+4+4} = 3$.`] }, zh: { q: `空间点 $(0,0,0)$ 到 $(1,2,2)$ 的距离。`, options: ["$3$", "$5$", "$9$", "$\\sqrt{5}$"], formula: "\\sqrt{x^2+y^2+z^2}", explain: "空间距离。", steps: [`距离为 $3$。`] } };
        }
        if (v === 2) {
          return { answer: 2, en: { q: `Surface area of a sphere with radius $${s}$?`, options: [`$2\\pi ${s}$`, `$\\frac{4}{3}\\pi ${s**3}$`, `$${4*s*s}\\pi$`, `$${s*s}\\pi$`], formula: "S = 4\\pi r^2", explain: "Sphere area.", steps: [`$4\\pi(${s})^2 = ${4*s*s}\\pi$.`] }, zh: { q: `半径为 $${s}$ 的球表面积是？`, options: [`$2\\pi ${s}$`, `$\\frac{4}{3}\\pi ${s**3}$`, `$${4*s*s}\\pi$`, `$${s*s}\\pi$`], formula: "S = 4\\pi r^2", explain: "球面积公式。", steps: [`$S = ${4*s*s}\\pi$。`] } };
        }
        if (v === 3) {
          return { answer: 1, en: { q: `Total surface area of a cube with edge $${s}$?`, options: [`$${s**3}$`, `$${6*s*s}$`, `$${4*s*s}$`, `$${12*s}$`], formula: "S = 6s^2", explain: "Six congruent square faces.", steps: [`$6(${s})^2 = ${6*s*s}$.`] }, zh: { q: `棱长为 $${s}$ 的正方体表面积是？`, options: [`$${s**3}$`, `$${6*s*s}$`, `$${4*s*s}$`, `$${12*s}$`], formula: "S = 6s^2", explain: "6 个面。", steps: [`$S = ${6*s*s}$。`] } };
        }
        return { answer: 0, en: { q: `Volume of a cylinder with base area $\\pi$ and height $${s}$?`, options: [`$${s}\\pi$`, `$\\frac{1}{3}${s}\\pi$`, `$2${s}\\pi$`, "$\\pi$"], formula: "V = Sh", explain: "Base area times height.", steps: [`$V = \\pi \\cdot ${s} = ${s}\\pi$.`] }, zh: { q: `底面积为 $\\pi$、高为 $${s}$ 的圆柱体积是？`, options: [`$${s}\\pi$`, `$\\frac{1}{3}${s}\\pi$`, `$2${s}\\pi$`, "$\\pi$"], formula: "V = Sh", explain: "底面积乘高。", steps: [`$V = ${s}\\pi$。`] } };
      }

      case "probability": {
        if (v === 0) {
          return { answer: 1, en: { q: "Probability of rolling an even number on a fair die.", options: ["$\\frac{1}{6}$", "$\\frac{1}{2}$", "$\\frac{1}{3}$", "$\\frac{5}{6}$"], formula: "P = 3/6 = 1/2", explain: "3 even faces out of 6.", steps: ["$\\{2,4,6\\}/6 = 1/2$."] }, zh: { q: "掷骰子出现偶数的概率。", options: ["$\\frac{1}{6}$", "$\\frac{1}{2}$", "$\\frac{1}{3}$", "$\\frac{5}{6}$"], formula: "P = 3/6 = 1/2", explain: "古典概型。", steps: ["$P = 1/2$。"] } };
        }
        if (v === 1) {
          const p = (step % 4 + 2) / 10;
          return { answer: 0, en: { q: `If $P(A) = ${p.toFixed(1)}$, find $P(\\bar{A})$.`, options: [`$${(1-p).toFixed(1)}$`, `$${p.toFixed(1)}$`, "$1.0$", "$0.0$"], formula: "P(\\bar{A}) = 1 - P(A)", explain: "Complement rule.", steps: [`$1 - ${p.toFixed(1)} = ${(1-p).toFixed(1)}$.`] }, zh: { q: `若 $P(A)=${p.toFixed(1)}$，求 $P(\\bar{A})$。`, options: [`$${(1-p).toFixed(1)}$`, `$${p.toFixed(1)}$`, "$1.0$", "$0.0$"], formula: "P(\\bar{A}) = 1 - P(A)", explain: "对立事件。", steps: [`$1 - ${p.toFixed(1)} = ${(1-p).toFixed(1)}$。`] } };
        }
        if (v === 2) {
          return { answer: 2, en: { q: "Independent events: $P(A)=0.3, P(B)=0.5$. Find $P(A\\cap B)$.", options: ["$0.8$", "$0.2$", "$0.15$", "$0.65$"], formula: "P(A)P(B)", explain: "Multiply probabilities.", steps: ["$0.3 \\times 0.5 = 0.15$."] }, zh: { q: "独立事件 $P(A)=0.3, P(B)=0.5$，求 $P(A\\cap B)$。", options: ["$0.8$", "$0.2$", "$0.15$", "$0.65$"], formula: "P(A)P(B)", explain: "相乘得交集概率。", steps: ["$0.15$。"] } };
        }
        if (v === 3) {
          return { answer: 1, en: { q: "Two fair dice are rolled. How many outcomes sum to 7?", options: ["$5$", "$6$", "$7$", "$12$"], formula: "n(S) = 36", explain: "(1,6),(2,5),(3,4),(4,3),(5,2),(6,1).", steps: ["There are 6 pairs."] }, zh: { q: "掷两枚骰子，点数和为 7 的结果有多少种？", options: ["$5$", "$6$", "$7$", "$12$"], formula: "n(S) = 36", explain: "共 6 对。", steps: ["答案为 6。"] } };
        }
        return { answer: 0, en: { q: "A bag has 3 red and 7 blue balls. Probability of drawing a red ball?", options: ["$0.3$", "$0.7$", "$0.1$", "$0.5$"], formula: "P = \\frac{3}{10}", explain: "3 out of 10.", steps: ["$3/10 = 0.3$."] }, zh: { q: "袋中有 3 红 7 蓝球，摸到红球的概率是？", options: ["$0.3$", "$0.7$", "$0.1$", "$0.5$"], formula: "P = \\frac{3}{10}", explain: "古典概型。", steps: ["$3/10 = 0.3$。"] } };
      }

      case "data_stats": {
        if (v === 0) {
          return { answer: 1, en: { q: "Mean of $\\{2, 4, 6, 8, 10\\}$?", options: ["$5$", "$6$", "$7$", "$8$"], formula: "\\bar{x} = \\frac{\\sum x_i}{n}", explain: "30 / 5 = 6.", steps: ["$30 / 5 = 6$."] }, zh: { q: "$\\{2, 4, 6, 8, 10\\}$ 的平均数是？", options: ["$5$", "$6$", "$7$", "$8$"], formula: "\\bar{x} = \\frac{\\sum x_i}{n}", explain: "总和除以个数。", steps: ["平均数为 $6$。"] } };
        }
        if (v === 1) {
          return { answer: 0, en: { q: "Variance of $\\{2, 4, 4, 4, 6\\}$?", options: ["$1.6$", "$2.0$", "$4.0$", "$0.8$"], formula: "\\sigma^2 = \\frac{\\sum(x_i-\\mu)^2}{N}", explain: "Mean is 4; sum of squares is 8.", steps: ["$8 / 5 = 1.6$."] }, zh: { q: "$\\{2, 4, 4, 4, 6\\}$ 的方差是？", options: ["$1.6$", "$2.0$", "$4.0$", "$0.8$"], formula: "\\sigma^2 = \\frac{\\sum(x_i-\\mu)^2}{N}", explain: "均值为 4。", steps: ["$8/5 = 1.6$。"] } };
        }
        if (v === 2) {
          const c = step + 2;
          return { answer: 2, en: { q: `Adding $${c}$ to every data value changes variance by:`, options: [`$+${c}$`, `$+${c*c}$`, "$0$ (unchanged)", `$\\times ${c}$`], formula: "\\text{Var}(X+c) = \\text{Var}(X)", explain: "Shift invariance.", steps: ["Spread is unchanged."] }, zh: { q: `每个数据加 $${c}$，方差变化为：`, options: [`$+${c}$`, `$+${c*c}$`, "$0$（不变）", `$\\times ${c}$`], formula: "\\text{Var}(X+c) = \\text{Var}(X)", explain: "平移不变性。", steps: ["方差不变。"] } };
        }
        if (v === 3) {
          return { answer: 1, en: { q: "If variance is $9$, what is the standard deviation?", options: ["$81$", "$3$", "$4.5$", "$18$"], formula: "\\sigma = \\sqrt{\\sigma^2}", explain: "Square root of variance.", steps: ["$\\sqrt{9} = 3$."] }, zh: { q: "若方差为 $9$，标准差是？", options: ["$81$", "$3$", "$4.5$", "$18$"], formula: "\\sigma = \\sqrt{\\sigma^2}", explain: "方差开平方。", steps: ["$\\sqrt{9} = 3$。"] } };
        }
        return { answer: 0, en: { q: "Median of $\\{1, 3, 7, 9, 12\\}$?", options: ["$7$", "$3$", "$9$", "$6.8$"], formula: "\\text{Middle ordered value}", explain: "Third of five sorted numbers.", steps: ["Middle entry is $7$."] }, zh: { q: "$\\{1, 3, 7, 9, 12\\}$ 的中位数是？", options: ["$7$", "$3$", "$9$", "$6.8$"], formula: "\\text{Middle ordered value}", explain: "排序后居中的数。", steps: ["中位数为 $7$。"] } };
      }

      case "normal_dist":
      default: {
        if (v === 0) {
          return { answer: 1, en: { q: "Approx. share of $N(\\mu,\\sigma^2)$ within $\\mu\\pm\\sigma$?", options: ["$50\\%$", "$68.3\\%$", "$95.4\\%$", "$99.7\\%$"], formula: "P(|X-\\mu|\\le\\sigma)\\approx 0.683", explain: "Empirical 1-sigma interval.", steps: ["$1\\sigma \\approx 68.3\\%$."] }, zh: { q: "正态分布 $\\mu\\pm\\sigma$ 内占比约为：", options: ["$50\\%$", "$68.3\\%$", "$95.4\\%$", "$99.7\\%$"], formula: "P(|X-\\mu|\\le\\sigma)\\approx 0.683", explain: "区间概率常识。", steps: ["约 $68.3\\%$。"] } };
        }
        if (v === 1) {
          const x = 10 + 2 * step;
          return { answer: 0, en: { q: `For $X \\sim N(10, 4)$, find $Z$ at $x = ${x}$.`, options: [`$${step}$`, "$1$", "$4$", `$-${step}$`], formula: "Z = (X-\\mu)/\\sigma", explain: "$\\sigma = 2$.", steps: [`$(${x}-10)/2 = ${step}$.`] }, zh: { q: `设 $X \\sim N(10, 4)$，求 $x = ${x}$ 处的 $Z$ 值。`, options: [`$${step}$`, "$1$", "$4$", `$-${step}$`], formula: "Z = (X-\\mu)/\\sigma", explain: "$\\sigma = 2$。", steps: [`$Z = ${step}$。`] } };
        }
        if (v === 2) {
          return { answer: 2, en: { q: "If $P(X \\le \\mu - 2) = 0.2$, find $P(X \\ge \\mu + 2)$.", options: ["$0.8$", "$0.4$", "$0.2$", "$0.6$"], formula: "P(X\\le\\mu-c)=P(X\\ge\\mu+c)", explain: "Symmetry about $\\mu$.", steps: ["Equals $0.2$."] }, zh: { q: "若 $P(X \\le \\mu - 2) = 0.2$，求 $P(X \\ge \\mu + 2)$。", options: ["$0.8$", "$0.4$", "$0.2$", "$0.6$"], formula: "P(X\\le\\mu-c)=P(X\\ge\\mu+c)", explain: "对称性。", steps: ["为 $0.2$。"] } };
        }
        if (v === 3) {
          return { answer: 1, en: { q: "For $X \\sim N(\\mu, \\sigma^2)$, what is $P(X > \\mu)$?", options: ["$0.25$", "$0.5$", "$0.75$", "$1$"], formula: "P(X > \\mu) = 0.5", explain: "Half the area lies above the mean.", steps: ["Symmetry splits total area $1$ in half."] }, zh: { q: "正态分布中 $P(X > \\mu)$ 等于：", options: ["$0.25$", "$0.5$", "$0.75$", "$1$"], formula: "P(X > \\mu) = 0.5", explain: "均值两侧面积各占一半。", steps: ["结果为 $0.5$。"] } };
        }
        return { answer: 0, en: { q: "Approx. share of $N(\\mu,\\sigma^2)$ within $\\mu\\pm 2\\sigma$?", options: ["$95.4\\%$", "$68.3\\%$", "$50\\%$", "$99.7\\%$"], formula: "P(|X-\\mu|\\le 2\\sigma)\\approx 0.954", explain: "Empirical 2-sigma interval.", steps: ["$2\\sigma \\approx 95.4\\%$."] }, zh: { q: "正态分布 $\\mu\\pm 2\\sigma$ 内占比约为：", options: ["$95.4\\%$", "$68.3\\%$", "$50\\%$", "$99.7\\%$"], formula: "P(|X-\\mu|\\le 2\\sigma)\\approx 0.954", explain: "2 倍标准差区间。", steps: ["约 $95.4\\%$。"] } };
      }
    }
  }

  function buildQuestions(topicKey) {
    const out = [];
    for (let i = 0; i < 25; i++) {
      const diff = i < 9 ? "easy" : i < 19 ? "medium" : "hard";
      const base = makeQuestion(topicKey, i);
      const enOpts = finalizeOptions(base.en.options, base.answer);
      const zhOpts = finalizeOptions(base.zh.options, base.answer);
      out.push({
        id: `${topicKey}_${i + 1}`,
        difficulty: diff,
        answer: base.answer,
        en: { ...base.en, options: enOpts },
        zh: { ...base.zh, options: zhOpts }
      });
    }
    return out;
  }

  return { MODULES, TOPICS, FLASHCARDS, buildQuestions };
})();
