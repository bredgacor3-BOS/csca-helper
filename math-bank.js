window.CSCA_MATH_BANK = (() => {
  const MODULES = [
    { key: "sets_ineq", en: "Sets & Inequalities", zh: "集合与不等式" },
    { key: "functions", en: "Functions", zh: "函数" },
    { key: "geometry", en: "Geometry & Algebra", zh: "几何与代数" },
    { key: "stats", en: "Probability & Statistics", zh: "概率与统计" }
  ];

  const TOPICS = [
    { key: "sets", module: "sets_ineq", en: { name: "Sets", scope: "Definitions, operations, subsets, De Morgan's laws" }, zh: { name: "集合", scope: "集合定义、交并补运算、子集与德摩根律" } },
    { key: "inequalities", module: "sets_ineq", en: { name: "Inequalities", scope: "Quadratic, rational, absolute value, AM-GM" }, zh: { name: "不等式", scope: "一元二次、分式、绝对值与均值不等式" } },
    { key: "func_props", module: "functions", en: { name: "Function Concepts & Properties", scope: "Domain, range, monotonicity, parity, periodicity" }, zh: { name: "函数概念与性质", scope: "定义域、值域、单调性、奇偶性与周期性" } },
    { key: "elem_func", module: "functions", en: { name: "Basic Elementary Functions", scope: "Power, exponential, logarithmic, trigonometric" }, zh: { name: "基本初等函数", scope: "幂函数、指数函数、对数函数与三角函数" } },
    { key: "sequences", module: "functions", en: { name: "Sequences", scope: "Arithmetic & geometric general terms and sums" }, zh: { name: "数列", scope: "等差数列与等比数列的通项公式及求和" } },
    { key: "calculus", module: "functions", en: { name: "Derivatives & Calculus", scope: "Derivative rules, tangents, extrema, definite integrals" }, zh: { name: "导数与微积分", scope: "求导法则、切线、极值与定积分" } },
    { key: "analytic_geo", module: "geometry", en: { name: "Plane Analytic Geometry", scope: "Lines, circles, ellipses, hyperbolas, parabolas" }, zh: { name: "平面解析几何", scope: "直线、圆、椭圆、双曲线与抛物线方程" } },
    { key: "vectors_complex", module: "geometry", en: { name: "Vectors & Complex Numbers", scope: "Dot product, modulus, conjugates, arithmetic" }, zh: { name: "向量与复数", scope: "数量积、模长、共轭复数与四则运算" } },
    { key: "solid_geo", module: "geometry", en: { name: "Solid Geometry", scope: "Space coordinates, volumes, surface areas, angles" }, zh: { name: "立体几何", scope: "空间直角坐标系、体积、表面积与线面关系" } },
    { key: "probability", module: "stats", en: { name: "Probability", scope: "Classical model, complements, independent events" }, zh: { name: "概率", scope: "古典概型、对立事件与相互独立事件" } },
    { key: "data_stats", module: "stats", en: { name: "Data Characteristics", scope: "Mean, variance, standard deviation, percentiles" }, zh: { name: "数据特征", scope: "平均数、方差、标准差与分位数" } },
    { key: "normal_dist", module: "stats", en: { name: "Normal Distribution", scope: "Standardization, symmetry, 68-95-99.7 rule" }, zh: { name: "正态分布", scope: "标准化、对称性与原则区间概率" } }
  ];

  const FLASHCARDS = [
    { en: { title: "De Morgan's Law", formula: "(A \\cup B)' = A' \\cap B'" }, zh: { title: "德摩根律", formula: "(A \\cup B)' = A' \\cap B'" } },
    { en: { title: "AM-GM Inequality", formula: "\\frac{a+b}{2} \\ge \\sqrt{ab} \\quad (a,b>0)" }, zh: { title: "均值不等式", formula: "\\frac{a+b}{2} \\ge \\sqrt{ab} \\quad (a,b>0)" } },
    { en: { title: "Odd Function Parity", formula: "f(-x) = -f(x)" }, zh: { title: "奇函数定义", formula: "f(-x) = -f(x)" } },
    { en: { title: "Change of Base", formula: "\\log_a b = \\frac{\\ln b}{\\ln a}" }, zh: { title: "换底公式", formula: "\\log_a b = \\frac{\\ln b}{\\ln a}" } },
    { en: { title: "Arithmetic Sum", formula: "S_n = \\frac{n(a_1 + a_n)}{2}" }, zh: { title: "等差数列求和", formula: "S_n = \\frac{n(a_1 + a_n)}{2}" } },
    { en: { title: "Power Rule", formula: "\\frac{d}{dx}(x^n) = nx^{n-1}" }, zh: { title: "幂函数求导", formula: "\\frac{d}{dx}(x^n) = nx^{n-1}" } },
    { en: { title: "Point-Line Distance", formula: "d = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}" }, zh: { title: "点到直线距离", formula: "d = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}" } },
    { en: { title: "Complex Modulus", formula: "|a + bi| = \\sqrt{a^2 + b^2}" }, zh: { title: "复数模长", formula: "|a + bi| = \\sqrt{a^2 + b^2}" } },
    { en: { title: "Space Distance", formula: "d = \\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}" }, zh: { title: "空间两点距离", formula: "d = \\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}" } },
    { en: { title: "Complement Rule", formula: "P(A') = 1 - P(A)" }, zh: { title: "对立事件概率", formula: "P(A') = 1 - P(A)" } },
    { en: { title: "Population Variance", formula: "\\sigma^2 = \\frac{1}{N}\\sum_{i=1}^N (x_i - \\mu)^2" }, zh: { title: "总体方差", formula: "\\sigma^2 = \\frac{1}{N}\\sum_{i=1}^N (x_i - \\mu)^2" } },
    { en: { title: "Z-Score", formula: "Z = \\frac{X - \\mu}{\\sigma} \\sim N(0,1)" }, zh: { title: "标准正态变换", formula: "Z = \\frac{X - \\mu}{\\sigma} \\sim N(0,1)" } }
  ];

  const TEMPLATES = {
    sets: (i, diff) => {
      const a = 1 + (i % 4), b = a + 2, c = b + 2;
      if (diff === "easy") {
        if (i % 2 === 0) {
          return {
            answer: 1,
            en: { q: `Let $A = \\{${a}, ${b}, ${c}\\}$ and $B = \\{${b}, ${c}, ${c+2}\\}$. Find $A \\cap B$.`, options: ["$\\emptyset$", `$\\{${b}, ${c}\\}$`, `$\\{${a}, ${b}, ${c}, ${c+2}\\}$`, `$\\{${a}\\}$`], formula: "A \\cap B = \\{x \\mid x \\in A \\text{ and } x \\in B\\}", explain: "Intersection keeps only elements present in both sets.", steps: [`List elements of $A = \\{${a}, ${b}, ${c}\\}$ and $B = \\{${b}, ${c}, ${c+2}\\}$.`, `Find the common elements: $${b}$ and $${c}$.`, `Write $A \\cap B = \\{${b}, ${c}\\}$.`] },
            zh: { q: `设 $A = \\{${a}, ${b}, ${c}\\}$，$B = \\{${b}, ${c}, ${c+2}\\}$，求 $A \\cap B$。`, options: ["$\\emptyset$", `$\\{${b}, ${c}\\}$`, `$\\{${a}, ${b}, ${c}, ${c+2}\\}$`, `$\\{${a}\\}$`], formula: "A \\cap B = \\{x \\mid x \\in A \\text{ and } x \\in B\\}", explain: "交集只保留两个集合的公共元素。", steps: [`列出 $A = \\{${a}, ${b}, ${c}\\}$ 与 $B = \\{${b}, ${c}, ${c+2}\\}$。`, `找出公共元素：$${b}$ 和 $${c}$。`, `因此 $A \\cap B = \\{${b}, ${c}\\}$。`] }
          };
        }
        return {
          answer: 0,
          en: { q: `Let $U = \\{1,2,3,4,5,6\\}$ and $A = \\{${a}, ${b}\\}$. Find the complement $\\complement_U A$.`, options: [`$\\{${[1,2,3,4,5,6].filter(x => x !== a && x !== b).join(",")}\\}$`, `$\\{${a}, ${b}\\}$`, `$\\{1,2,3,4,5,6\\}$`, "$\\emptyset$"], formula: "\\complement_U A = \\{x \\in U \\mid x \\notin A\\}", explain: "Remove elements of A from the universal set U.", steps: [`Start with $U = \\{1,2,3,4,5,6\\}$.`, `Remove $${a}$ and $${b}$ (the elements of $A$).`, `What remains is $\\complement_U A$.`] },
          zh: { q: `设全集 $U = \\{1,2,3,4,5,6\\}$，$A = \\{${a}, ${b}\\}$，求 $\\complement_U A$。`, options: [`$\\{${[1,2,3,4,5,6].filter(x => x !== a && x !== b).join(",")}\\}$`, `$\\{${a}, ${b}\\}$`, `$\\{1,2,3,4,5,6\\}$`, "$\\emptyset$"], formula: "\\complement_U A = \\{x \\in U \\mid x \\notin A\\}", explain: "补集为全集 U 中不属于 A 的元素。", steps: [`写出全集 $U = \\{1,2,3,4,5,6\\}$。`, `去掉属于 $A$ 的元素 $${a}$ 和 $${b}$。`, `剩下的元素即为 $\\complement_U A$。`] }
        };
      }
      if (diff === "medium") {
        const n = 2 + (i % 4);
        const sub = 2 ** n;
        return {
          answer: 2,
          en: { q: `How many proper subsets does a set with $${n}$ elements have?`, options: [`$${sub}$`, `$${2*n}$`, `$${sub - 1}$`, `$${n*n}$`], formula: "\\text{Proper subsets} = 2^n - 1", explain: "Exclude the set itself from all 2^n subsets.", steps: [`Total subsets for $n = ${n}$ elements is $2^{${n}} = ${sub}$.`, "Proper subsets exclude the set itself.", `Subtract 1: $${sub} - 1 = ${sub - 1}$.`] },
          zh: { q: `含 $${n}$ 个元素的集合有多少个真子集？`, options: [`$${sub}$`, `$${2*n}$`, `$${sub - 1}$`, `$${n*n}$`], formula: "\\text{Proper subsets} = 2^n - 1", explain: "真子集不含集合本身。", steps: [`元素个数 $n = ${n}$，总子集数为 $2^{${n}} = ${sub}$。`, "真子集不包含集合本身。", `减去 1 得 $${sub - 1}$。`] }
        };
      }
      return {
        answer: 2,
        en: { q: `In a class of $50$ students, $30$ take Math, $25$ take Physics, and $10$ take both. How many take neither?`, options: ["$0$", "$10$", "$5$", "$15$"], formula: "|A \\cup B| = |A| + |B| - |A \\cap B|", explain: "Use inclusion-exclusion then subtract from 50.", steps: ["Students taking at least one: $|A \\cup B| = 30 + 25 - 10 = 45$.", "Students taking neither: $50 - 45 = 5$."] },
        zh: { q: `某班共 $50$ 人，选数学 $30$ 人，选物理 $25$ 人，两科都选 $10$ 人，两科都不选的有多少人？`, options: ["$0$", "$10$", "$5$", "$15$"], formula: "|A \\cup B| = |A| + |B| - |A \\cap B|", explain: "容斥原理先求至少选一科的人数。", steps: ["至少选一科的人数：$30 + 25 - 10 = 45$。", "两科都不选的人数：$50 - 45 = 5$。"] }
      };
    },

    inequalities: (i, diff) => {
      const a = 1 + (i % 4), b = a + 3;
      if (diff === "easy") {
        return {
          answer: 0,
          en: { q: `Solve $(x - ${a})(x - ${b}) < 0$.`, options: [`$(${a}, ${b})$`, `$(-\\infty, ${a}) \\cup (${b}, \\infty)$`, `$[${a}, ${b}]$`, "$\\emptyset$"], formula: "(x-a)(x-b) < 0 \\iff a < x < b", explain: "Upward parabola is negative between its roots.", steps: [`Roots are $x = ${a}$ and $x = ${b}$.`, "Since leading coefficient is positive, $< 0$ holds between roots.", `Solution: $(${a}, ${b})$.`] },
          zh: { q: `解不等式 $(x - ${a})(x - ${b}) < 0$。`, options: [`$(${a}, ${b})$`, `$(-\\infty, ${a}) \\cup (${b}, \\infty)$`, `$[${a}, ${b}]$`, "$\\emptyset$"], formula: "(x-a)(x-b) < 0 \\iff a < x < b", explain: "开口向上的抛物线在两根之间小于 0。", steps: [`求根：$x_1 = ${a}, x_2 = ${b}$。`, "二次项系数为正，小于 0 取两根之间。", `解集：$(${a}, ${b})$。`] }
        };
      }
      if (diff === "medium") {
        const k = 2 + (i % 4);
        return {
          answer: 1,
          en: { q: `For $x > 0$, find the minimum value of $x + \\frac{${k*k}}{x}$.`, options: [`$${k}$`, `$${2*k}$`, `$${k*k}$`, `$${4*k}$`], formula: "x + \\frac{k^2}{x} \\ge 2\\sqrt{x \\cdot \\frac{k^2}{x}} = 2k", explain: "Equality holds when x = k.", steps: [`Both $x$ and $${k*k}/x$ are positive.`, `Apply AM-GM: $x + \\frac{${k*k}}{x} \\ge 2\\sqrt{${k*k}} = ${2*k}$.`, `Equality at $x = ${k}$, so minimum is $${2*k}$.`] },
          zh: { q: `当 $x > 0$ 时，求 $x + \\frac{${k*k}}{x}$ 的最小值。`, options: [`$${k}$`, `$${2*k}$`, `$${k*k}$`, `$${4*k}$`], formula: "x + \\frac{k^2}{x} \\ge 2\\sqrt{x \\cdot \\frac{k^2}{x}} = 2k", explain: "当 x = k 时取等号。", steps: [`由 $x > 0$ 知两项均为正。`, `由均值不等式：$x + \\frac{${k*k}}{x} \\ge 2\\sqrt{${k*k}} = ${2*k}$。`, `当 $x = ${k}$ 时取等号，最小值为 $${2*k}$。`] }
        };
      }
      return {
        answer: 2,
        en: { q: `Solve the rational inequality $\\frac{x - ${a}}{x + ${a}} \\le 0$.`, options: [`$[-${a}, ${a}]$`, `$(-${a}, ${a})$`, `$(-${a}, ${a}]$`, `$(-\\infty, -${a}) \\cup [${a}, \\infty)$`], formula: "\\frac{x-a}{x+a} \\le 0 \\iff -a < x \\le a", explain: "Denominator cannot be zero.", steps: [`Exclude $x = -${a}$ (denominator zero).`, `Solve $(x - ${a})(x + ${a}) \\le 0$ giving $[-${a}, ${a}]$.`, `Combine to get $(-${a}, ${a}]$.`] },
        zh: { q: `解分式不等式 $\\frac{x - ${a}}{x + ${a}} \\le 0$。`, options: [`$[-${a}, ${a}]$`, `$(-${a}, ${a})$`, `$(-${a}, ${a}]$`, `$(-\\infty, -${a}) \\cup [${a}, \\infty)$`], formula: "\\frac{x-a}{x+a} \\le 0 \\iff -a < x \\le a", explain: "分母不能为 0。", steps: [`分母不为 0：$x \\ne -${a}$。`, `等价于 $(x - ${a})(x + ${a}) \\le 0$，得 $[-${a}, ${a}]$。`, `合并得 $(-${a}, ${a}]$。`] }
      };
    },

    func_props: (i, diff) => {
      const c = 1 + (i % 5);
      if (diff === "easy") {
        return {
          answer: 1,
          en: { q: `What is the domain of $f(x) = \\sqrt{x - ${c}}$?`, options: [`$(-\\infty, ${c}]$`, `$[${c}, +\\infty)$`, `$(${c}, +\\infty)$`, `$\\mathbb{R}$`], formula: "x - c \\ge 0 \\iff x \\ge c", explain: "The expression under an even root must be non-negative.", steps: [`Set the radicand $\\ge 0$: $x - ${c} \\ge 0$.`, `Solve for $x$: $x \\ge ${c}$.`, `Interval notation: $[${c}, +\\infty)$.`] },
          zh: { q: `求函数 $f(x) = \\sqrt{x - ${c}}$ 的定义域。`, options: [`$(-\\infty, ${c}]$`, `$[${c}, +\\infty)$`, `$(${c}, +\\infty)$`, `$\\mathbb{R}$`], formula: "x - c \\ge 0 \\iff x \\ge c", explain: "偶次根号下须非负。", steps: [`令被开方数 $\\ge 0$：$x - ${c} \\ge 0$。`, `解得 $x \\ge ${c}$。`, `定义域为 $[${c}, +\\infty)$。`] }
        };
      }
      if (diff === "medium") {
        return {
          answer: 0,
          en: { q: `Determine the parity of $f(x) = x^3 + ${c}x$.`, options: ["Odd function", "Even function", "Both odd and even", "Neither"], formula: "f(-x) = -f(x)", explain: "Every term has an odd power of x.", steps: [`Compute $f(-x) = (-x)^3 + ${c}(-x) = -x^3 - ${c}x$.`, `Factor out $-1$: $f(-x) = -(x^3 + ${c}x) = -f(x)$.`, "Thus $f(x)$ is odd."] },
          zh: { q: `判断函数 $f(x) = x^3 + ${c}x$ 的奇偶性。`, options: ["奇函数", "偶函数", "既奇又偶函数", "非奇非偶函数"], formula: "f(-x) = -f(x)", explain: "各项均为奇次幂。", steps: [`计算 $f(-x) = (-x)^3 + ${c}(-x) = -x^3 - ${c}x$。`, `整理得 $f(-x) = -f(x)$。`, "因此是奇函数。"] }
        };
      }
      return {
        answer: 2,
        en: { q: `If $f(x)$ is odd on $\\mathbb{R}$ and $f(x) = x^2 - ${c}x$ for $x > 0$, find $f(-${c})$.`, options: [`$-${c*c}$`, `$${c*c}$`, `$0$`, `$${2*c}$`], formula: "f(-x) = -f(x)", explain: "Evaluate f(c) then negate.", steps: [`Compute $f(${c}) = ${c}^2 - ${c}\\cdot${c} = 0$.`, `By oddness, $f(-${c}) = -f(${c}) = -0 = 0$.`] },
        zh: { q: `已知 $f(x)$ 是 $\\mathbb{R}$ 上的奇函数，且 $x > 0$ 时 $f(x) = x^2 - ${c}x$，求 $f(-${c})$。`, options: [`$-${c*c}$`, `$${c*c}$`, `$0$`, `$${2*c}$`], formula: "f(-x) = -f(x)", explain: "先求 f(c) 再取相反数。", steps: [`计算 $f(${c}) = ${c}^2 - ${c}\\cdot${c} = 0$。`, `由奇函数性质得 $f(-${c}) = -f(${c}) = 0$。`] }
      };
    },

    elem_func: (i, diff) => {
      const k = 2 + (i % 4);
      if (diff === "easy") {
        return {
          answer: 1,
          en: { q: `Evaluate $\\log_2(${2**k})$.`, options: [`$${k-1}$`, `$${k}$`, `$${k+1}$`, `$${2*k}$`], formula: "\\log_a(a^k) = k", explain: "The logarithm asks what power of 2 gives 2^k.", steps: [`Rewrite $${2**k}$ as $2^{${k}}$.`, `Apply $\\log_2(2^{${k}}) = ${k}$.`] },
          zh: { q: `计算 $\\log_2(${2**k})$ 的值。`, options: [`$${k-1}$`, `$${k}$`, `$${k+1}$`, `$${2*k}$`], formula: "\\log_a(a^k) = k", explain: "对数即求指数。", steps: [`将 $${2**k}$ 写作 $2^{${k}}$。`, `由 $\\log_2(2^{${k}}) = ${k}$ 得结果。`] }
        };
      }
      if (diff === "medium") {
        return {
          answer: 0,
          en: { q: `Given $\\cos\\theta = \\frac{3}{5}$ and $\\theta \\in (0, \\frac{\\pi}{2})$, find $\\sin\\theta$.`, options: [`$\\frac{4}{5}$`, `$-\\frac{4}{5}$`, `$\\frac{3}{4}$`, `$\\frac{1}{5}$`], formula: "\\sin^2\\theta + \\cos^2\\theta = 1", explain: "In quadrant I, sine is positive.", steps: [`Compute $\\sin^2\\theta = 1 - (3/5)^2 = 16/25$.`, "Since $\\theta \\in (0, \\pi/2)$, $\\sin\\theta > 0$.", `Take the positive root: $\\sin\\theta = \\frac{4}{5}$.`] },
          zh: { q: `已知 $\\cos\\theta = \\frac{3}{5}$，$\\theta \\in (0, \\frac{\\pi}{2})$，求 $\\sin\\theta$。`, options: [`$\\frac{4}{5}$`, `$-\\frac{4}{5}$`, `$\\frac{3}{4}$`, `$\\frac{1}{5}$`], formula: "\\sin^2\\theta + \\cos^2\\theta = 1", explain: "第一象限正弦为正。", steps: [`$\\sin^2\\theta = 1 - (3/5)^2 = 16/25$。`, "第一象限内 $\\sin\\theta > 0$。", `开方得 $\\sin\\theta = \\frac{4}{5}$。`] }
        };
      }
      return {
        answer: 2,
        en: { q: `Find the minimum positive period of $f(x) = \\sin(${k}x + \\frac{\\pi}{3})$.`, options: [`$${2*k}\\pi$`, `$\\frac{\\pi}{${k}}$`, `$\\frac{2\\pi}{${k}}$`, `$2\\pi$`], formula: "T = \\frac{2\\pi}{|\\omega|}", explain: "Divide 2π by the coefficient of x.", steps: [`Identify $\\omega = ${k}$.`, `Apply $T = \\frac{2\\pi}{|\\omega|} = \\frac{2\\pi}{${k}}$.`] },
        zh: { q: `求函数 $f(x) = \\sin(${k}x + \\frac{\\pi}{3})$ 的最小正周期。`, options: [`$${2*k}\\pi$`, `$\\frac{\\pi}{${k}}$`, `$\\frac{2\\pi}{${k}}$`, `$2\\pi$`], formula: "T = \\frac{2\\pi}{|\\omega|}", explain: "用 2π 除以 x 的系数。", steps: [`确定 $\\omega = ${k}$。`, `套用周期公式：$T = \\frac{2\\pi}{${k}}$。`] }
      };
    },

    sequences: (i, diff) => {
      const a1 = 2 + (i % 4), d = 2 + (i % 3);
      if (diff === "easy") {
        const a5 = a1 + 4 * d;
        return {
          answer: 1,
          en: { q: `In an arithmetic sequence with $a_1 = ${a1}$ and common difference $d = ${d}$, find $a_5$.`, options: [`$${a5 - d}$`, `$${a5}$`, `$${a5 + d}$`, `$${a1 * 5}$`], formula: "a_n = a_1 + (n-1)d", explain: "Substitute n = 5 into the general term.", steps: [`Apply $a_5 = a_1 + 4d$.`, `Compute $${a1} + 4(${d}) = ${a5}$.`] },
          zh: { q: `等差数列中 $a_1 = ${a1}$，公差 $d = ${d}$，求 $a_5$。`, options: [`$${a5 - d}$`, `$${a5}$`, `$${a5 + d}$`, `$${a1 * 5}$`], formula: "a_n = a_1 + (n-1)d", explain: "将 n = 5 代入通项公式。", steps: [`套用 $a_5 = a_1 + 4d$。`, `计算 $${a1} + 4(${d}) = ${a5}$。`] }
        };
      }
      if (diff === "medium") {
        const n = 10;
        const sum = (n * (2 * a1 + (n - 1) * d)) / 2;
        return {
          answer: 0,
          en: { q: `For an arithmetic sequence with $a_1 = ${a1}$ and $d = ${d}$, find $S_{10}$.`, options: [`$${sum}$`, `$${sum - d}$`, `$${sum + 10}$`, `$${a1 * 10}$`], formula: "S_n = na_1 + \\frac{n(n-1)}{2}d", explain: "Substitute n = 10.", steps: [`$S_{10} = 10(${a1}) + \\frac{10\\cdot 9}{2}(${d})$.`, `Compute $${10*a1} + ${45*d} = ${sum}$.`] },
          zh: { q: `等差数列中 $a_1 = ${a1}$，$d = ${d}$，求前 $10$ 项和 $S_{10}$。`, options: [`$${sum}$`, `$${sum - d}$`, `$${sum + 10}$`, `$${a1 * 10}$`], formula: "S_n = na_1 + \\frac{n(n-1)}{2}d", explain: "代入 n = 10 计算。", steps: [`$S_{10} = 10(${a1}) + \\frac{10\\cdot 9}{2}(${d})$。`, `计算得 $${sum}$。`] }
        };
      }
      const r = 2;
      const s4 = a1 * (1 - r ** 4) / (1 - r);
      return {
        answer: 2,
        en: { q: `In a geometric sequence with $a_1 = ${a1}$ and ratio $q = 2$, find $S_4$.`, options: [`$${a1*8}$`, `$${a1*16}$`, `$${s4}$`, `$${s4+a1}$`], formula: "S_n = \\frac{a_1(1-q^n)}{1-q}", explain: "Sum of first 4 terms.", steps: [`$S_4 = \\frac{${a1}(1-2^4)}{1-2} = ${a1}(15)$.`, `Result: $${s4}$.`] },
        zh: { q: `等比数列中 $a_1 = ${a1}$，公比 $q = 2$，求前 $4$ 项和 $S_4$。`, options: [`$${a1*8}$`, `$${a1*16}$`, `$${s4}$`, `$${s4+a1}$`], formula: "S_n = \\frac{a_1(1-q^n)}{1-q}", explain: "套用等比数列求和公式。", steps: [`$S_4 = \\frac{${a1}(1-2^4)}{1-2} = ${a1} \\times 15$。`, `得 $${s4}$。`] }
      };
    },

    calculus: (i, diff) => {
      const a = 2 + (i % 4), x0 = 1 + (i % 3);
      if (diff === "easy") {
        const slope = 2 * a * x0;
        return {
          answer: 1,
          en: { q: `Let $f(x) = ${a}x^2 + 3x - 1$. Find $f'(${x0})$.`, options: [`$${slope}$`, `$${slope + 3}$`, `$${a*x0 + 3}$`, `$${2*a}$`], formula: "\\frac{d}{dx}(ax^2+bx+c) = 2ax + b", explain: "Differentiate term by term, then plug in x0.", steps: [`$f'(x) = ${2*a}x + 3$.`, `Substitute $x = ${x0}$: $${2*a}(${x0}) + 3 = ${slope + 3}$.`] },
          zh: { q: `设 $f(x) = ${a}x^2 + 3x - 1$，求 $f'(${x0})$。`, options: [`$${slope}$`, `$${slope + 3}$`, `$${a*x0 + 3}$`, `$${2*a}$`], formula: "\\frac{d}{dx}(ax^2+bx+c) = 2ax + b", explain: "先求导再代入。", steps: [`求导得 $f'(x) = ${2*a}x + 3$。`, `代入 $x = ${x0}$ 得 $${slope + 3}$。`] }
        };
      }
      if (diff === "medium") {
        const slope = 3 * x0 * x0;
        return {
          answer: 0,
          en: { q: `What is the slope of the tangent line to $y = x^3$ at $x = ${x0}$?`, options: [`$${slope}$`, `$${x0*x0}$`, `$${x0*x0*x0}$`, `$${3*x0}$`], formula: "k = y'(x_0)", explain: "Derivative gives the tangent slope.", steps: [`$y' = 3x^2$.`, `Evaluate at $x = ${x0}$: $3(${x0})^2 = ${slope}$.`] },
          zh: { q: `曲线 $y = x^3$ 在 $x = ${x0}$ 处的切线斜率是多少？`, options: [`$${slope}$`, `$${x0*x0}$`, `$${x0*x0*x0}$`, `$${3*x0}$`], formula: "k = y'(x_0)", explain: "导数值即切线斜率。", steps: [`$y' = 3x^2$。`, `代入 $x = ${x0}$ 得 $${slope}$。`] }
        };
      }
      return {
        answer: 2,
        en: { q: `Evaluate the definite integral $\\int_0^${a} 2x\\,dx$.`, options: [`$${a}$`, `$${2*a}$`, `$${a*a}$`, `$${2*a*a}$`], formula: "\\int_0^a 2x\\,dx = [x^2]_0^a", explain: "Apply the Fundamental Theorem of Calculus.", steps: [`Antiderivative of $2x$ is $x^2$.`, `Evaluate $a^2 - 0^2 = ${a}^2 = ${a*a}$.`] },
        zh: { q: `计算定积分 $\\int_0^${a} 2x\\,dx$。`, options: [`$${a}$`, `$${2*a}$`, `$${a*a}$`, `$${2*a*a}$`], formula: "\\int_0^a 2x\\,dx = [x^2]_0^a", explain: "牛顿-莱布尼茨公式。", steps: [`$2x$ 的原函数为 $x^2$。`, `代入上下限得 $${a}^2 - 0 = ${a*a}$。`] }
      };
    },

    analytic_geo: (i, diff) => {
      const r = 2 + (i % 5);
      if (diff === "easy") {
        return {
          answer: 1,
          en: { q: `What is the radius of the circle $x^2 + y^2 = ${r*r}$?`, options: [`$${r*r}$`, `$${r}$`, `$${2*r}$`, `$\\sqrt{${r}}$`], formula: "x^2 + y^2 = r^2", explain: "Take the square root of the right-hand side.", steps: [`Compare with standard form $x^2 + y^2 = r^2$.`, `Since $r^2 = ${r*r}$ and $r > 0$, we get $r = ${r}$.`] },
          zh: { q: `圆 $x^2 + y^2 = ${r*r}$ 的半径是多少？`, options: [`$${r*r}$`, `$${r}$`, `$${2*r}$`, `$\\sqrt{${r}}$`], formula: "x^2 + y^2 = r^2", explain: "右侧常数开平方得半径。", steps: [`对比标准方程 $x^2 + y^2 = r^2$。`, `得 $r = \\sqrt{${r*r}} = ${r}$。`] }
        };
      }
      if (diff === "medium") {
        return {
          answer: 0,
          en: { q: `Find the distance from the origin $(0,0)$ to the line $3x + 4y - ${5*r} = 0$.`, options: [`$${r}$`, `$${5*r}$`, `$${r/5}$`, `$${2*r}$`], formula: "d = \\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}", explain: "Use the point-to-line distance formula.", steps: [`Numerator: $|3(0)+4(0)-${5*r}| = ${5*r}$.`, `Denominator: $\\sqrt{3^2+4^2} = 5$.`, `Divide: $d = \\frac{${5*r}}{5} = ${r}$.`] },
          zh: { q: `求原点 $(0,0)$ 到直线 $3x + 4y - ${5*r} = 0$ 的距离。`, options: [`$${r}$`, `$${5*r}$`, `$${r/5}$`, `$${2*r}$`], formula: "d = \\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}", explain: "点到直线距离公式。", steps: [`分子：$|-${5*r}| = ${5*r}$。`, `分母：$\\sqrt{3^2+4^2} = 5$。`, `得 $d = ${r}$。`] }
        };
      }
      return {
        answer: 2,
        en: { q: `For the ellipse $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$, find its eccentricity $e$.`, options: [`$\\frac{4}{5}$`, `$\\frac{9}{25}$`, `$\\frac{3}{5}$`, `$\\frac{5}{3}$`], formula: "e = \\frac{c}{a},\\; c^2 = a^2 - b^2", explain: "Compute c first, then divide by a.", steps: [`$a^2 = 25 \\Rightarrow a = 5$, $b^2 = 16$.`, `$c = \\sqrt{25 - 16} = 3$.`, `$e = \\frac{c}{a} = \\frac{3}{5}$.`] },
        zh: { q: `求椭圆 $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$ 的离心率 $e$。`, options: [`$\\frac{4}{5}$`, `$\\frac{9}{25}$`, `$\\frac{3}{5}$`, `$\\frac{5}{3}$`], formula: "e = \\frac{c}{a},\\; c^2 = a^2 - b^2", explain: "先求 c，再求 c/a。", steps: [`$a = 5$，$b = 4$。`, `$c = \\sqrt{25 - 16} = 3$。`, `$e = \\frac{3}{5}$。`] }
      };
    },

    vectors_complex: (i, diff) => {
      const a = 1 + (i % 4), b = 2 + (i % 3);
      if (diff === "easy") {
        return {
          answer: 1,
          en: { q: `Given $\\vec{u} = (${a}, ${b})$ and $\\vec{v} = (2, -1)$, find $\\vec{u} \\cdot \\vec{v}$.`, options: [`$${2*a + b}$`, `$${2*a - b}$`, `$${a - 2*b}$`, `$${a + b}$`], formula: "\\vec{u}\\cdot\\vec{v} = x_1x_2 + y_1y_2", explain: "Multiply corresponding components and add.", steps: [`$${a}(2) + (${b})(-1) = ${2*a} - ${b}$.`, `Result: $${2*a - b}$.`] },
          zh: { q: `已知向量 $\\vec{u} = (${a}, ${b})$，$\\vec{v} = (2, -1)$，求 $\\vec{u} \\cdot \\vec{v}$。`, options: [`$${2*a + b}$`, `$${2*a - b}$`, `$${a - 2*b}$`, `$${a + b}$`], formula: "\\vec{u}\\cdot\\vec{v} = x_1x_2 + y_1y_2", explain: "对应坐标相乘再相加。", steps: [`$${a}\\times 2 + ${b}\\times(-1) = ${2*a - b}$。`] }
        };
      }
      if (diff === "medium") {
        return {
          answer: 0,
          en: { q: `Find the modulus $|3 + 4i|$.`, options: ["$5$", "$7$", "$1$", "$25$"], formula: "|a + bi| = \\sqrt{a^2 + b^2}", explain: "Use the Pythagorean identity.", steps: ["$|3 + 4i| = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$."] },
          zh: { q: `求复数 $3 + 4i$ 的模长 $|3 + 4i|$。`, options: ["$5$", "$7$", "$1$", "$25$"], formula: "|a + bi| = \\sqrt{a^2 + b^2}", explain: "实部平方加虚部平方再开方。", steps: ["$|3 + 4i| = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$。"] }
        };
      }
      return {
        answer: 2,
        en: { q: `Simplify $\\frac{1 + i}{1 - i}$.`, options: ["$1$", "$-i$", "$i$", "$-1$"], formula: "\\frac{a+bi}{c+di} = \\frac{(a+bi)(c-di)}{c^2+d^2}", explain: "Multiply numerator and denominator by the conjugate.", steps: ["Multiply top and bottom by $(1+i)$.", "Numerator: $(1+i)^2 = 1 + 2i + i^2 = 2i$.", "Denominator: $1^2 + 1^2 = 2$, so $\\frac{2i}{2} = i$."] },
        zh: { q: `化简复数 $\\frac{1 + i}{1 - i}$。`, options: ["$1$", "$-i$", "$i$", "$-1$"], formula: "\\frac{a+bi}{c+di} = \\frac{(a+bi)(c-di)}{c^2+d^2}", explain: "分子分母同乘共轭复数。", steps: ["同乘 $(1+i)$。", "分子 $(1+i)^2 = 2i$。", "分母 $1^2 + 1^2 = 2$，得 $i$。"] }
      };
    },

    solid_geo: (i, diff) => {
      const s = 2 + (i % 4);
      if (diff === "easy") {
        return {
          answer: 1,
          en: { q: `Find the volume of a cube with edge length $${s}$.`, options: [`$${6*s*s}$`, `$${s*s*s}$`, `$${s*s}$`, `$${12*s}$`], formula: "V = s^3", explain: "Cube the edge length.", steps: [`$V = ${s}^3 = ${s*s*s}$.`] },
          zh: { q: `求棱长为 $${s}$ 的正方体体积。`, options: [`$${6*s*s}$`, `$${s*s*s}$`, `$${s*s}$`, `$${12*s}$`], formula: "V = s^3", explain: "体积等于棱长的立方。", steps: [`$V = ${s}^3 = ${s*s*s}$。`] }
        };
      }
      if (diff === "medium") {
        return {
          answer: 0,
          en: { q: `Find the distance between $A(0,0,0)$ and $B(1,2,2)$ in space.`, options: ["$3$", "$5$", "$9$", "$\\sqrt{5}$"], formula: "d = \\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}", explain: "Apply the 3D distance formula.", steps: ["$d = \\sqrt{1^2 + 2^2 + 2^2} = \\sqrt{9} = 3$."] },
          zh: { q: `求空间两点 $A(0,0,0)$ 与 $B(1,2,2)$ 的距离。`, options: ["$3$", "$5$", "$9$", "$\\sqrt{5}$"], formula: "d = \\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}", explain: "套用空间两点距离公式。", steps: ["$d = \\sqrt{1^2 + 2^2 + 2^2} = \\sqrt{9} = 3$。"] }
        };
      }
      return {
        answer: 2,
        en: { q: `Find the surface area of a sphere with radius $r = ${s}$.`, options: [`$\\frac{4}{3}\\pi ${s}^3$`, `$2\\pi ${s}^2$`, `$4\\pi (${s}^2) = ${4*s*s}\\pi$`, `$${s*s}\\pi$`], formula: "S = 4\\pi r^2", explain: "Use the sphere surface area formula.", steps: [`$S = 4\\pi (${s})^2 = ${4*s*s}\\pi$.`] },
        zh: { q: `求半径为 $r = ${s}$ 的球体表面积。`, options: [`$\\frac{4}{3}\\pi ${s}^3$`, `$2\\pi ${s}^2$`, `$${4*s*s}\\pi$`, `$${s*s}\\pi$`], formula: "S = 4\\pi r^2", explain: "球表面积公式。", steps: [`$S = 4\\pi (${s})^2 = ${4*s*s}\\pi$。`] }
      };
    },

    probability: (i, diff) => {
      if (diff === "easy") {
        return {
          answer: 1,
          en: { q: "A fair 6-sided die is rolled once. What is the probability of rolling an even number?", options: ["$\\frac{1}{6}$", "$\\frac{1}{2}$", "$\\frac{1}{3}$", "$\\frac{2}{3}$"], formula: "P(A) = \\frac{n(A)}{n(S)}", explain: "3 favorable outcomes out of 6.", steps: ["Sample space has 6 outcomes: $\\{1,2,3,4,5,6\\}$.", "Even outcomes: $\\{2,4,6\\}$ (3 total).", "$P = \\frac{3}{6} = \\frac{1}{2}$."] },
          zh: { q: "掷一枚质地均匀的骰子，出现偶数的概率是多少？", options: ["$\\frac{1}{6}$", "$\\frac{1}{2}$", "$\\frac{1}{3}$", "$\\frac{2}{3}$"], formula: "P(A) = \\frac{n(A)}{n(S)}", explain: "古典概型。", steps: ["样本空间共 6 种结果。", "偶数有 2, 4, 6 共 3 种。", "$P = \\frac{3}{6} = \\frac{1}{2}$。"] }
        };
      }
      if (diff === "medium") {
        return {
          answer: 0,
          en: { q: "If $P(A) = 0.35$, find the probability of its complement $P(A')$.", options: ["$0.65$", "$0.35$", "$0.70$", "$1.35$"], formula: "P(A') = 1 - P(A)", explain: "Complement rule.", steps: ["$P(A') = 1 - 0.35 = 0.65$."] },
          zh: { q: "若 $P(A) = 0.35$，求其对立事件概率 $P(A')$。", options: ["$0.65$", "$0.35$", "$0.70$", "$1.35$"], formula: "P(A') = 1 - P(A)", explain: "对立事件概率之和为 1。", steps: ["$P(A') = 1 - 0.35 = 0.65$。"] }
        };
      }
      return {
        answer: 2,
        en: { q: "Two independent events have $P(A) = 0.4$ and $P(B) = 0.5$. Find $P(A \\cap B)$.", options: ["$0.9$", "$0.1$", "$0.2$", "$0.7$"], formula: "P(A \\cap B) = P(A)P(B)", explain: "For independent events, multiply probabilities.", steps: ["$P(A \\cap B) = 0.4 \\times 0.5 = 0.2$."] },
        zh: { q: "设事件 $A, B$ 相互独立，且 $P(A) = 0.4, P(B) = 0.5$，求 $P(A \\cap B)$。", options: ["$0.9$", "$0.1$", "$0.2$", "$0.7$"], formula: "P(A \\cap B) = P(A)P(B)", explain: "独立事件同时发生的概率为乘积。", steps: ["$P(A \\cap B) = 0.4 \\times 0.5 = 0.2$。"] }
      };
    },

    data_stats: (i, diff) => {
      if (diff === "easy") {
        return {
          answer: 1,
          en: { q: "Find the mean of the dataset $\\{2, 4, 6, 8, 10\\}$.", options: ["$5$", "$6$", "$7$", "$30$"], formula: "\\bar{x} = \\frac{1}{n}\\sum x_i", explain: "Divide sum by count.", steps: ["Sum: $2+4+6+8+10 = 30$.", "Divide by $5$: $30 / 5 = 6$."] },
          zh: { q: "求数据 $\\{2, 4, 6, 8, 10\\}$ 的平均数。", options: ["$5$", "$6$", "$7$", "$30$"], formula: "\\bar{x} = \\frac{1}{n}\\sum x_i", explain: "总和除以个数。", steps: ["总和：$30$。", "除以 $5$ 得 $6$。"] }
        };
      }
      if (diff === "medium") {
        return {
          answer: 0,
          en: { q: "Find the population variance of $\\{2, 4, 4, 4, 6\\}$.", options: ["$1.6$", "$2.0$", "$4.0$", "$0.8$"], formula: "\\sigma^2 = \\frac{1}{N}\\sum (x_i - \\mu)^2", explain: "Compute mean = 4, then average squared deviations.", steps: ["Mean $\\mu = 4$.", "Squared deviations: $4, 0, 0, 0, 4$ (sum = $8$).", "Variance: $8 / 5 = 1.6$."] },
          zh: { q: "求总体数据 $\\{2, 4, 4, 4, 6\\}$ 的方差。", options: ["$1.6$", "$2.0$", "$4.0$", "$0.8$"], formula: "\\sigma^2 = \\frac{1}{N}\\sum (x_i - \\mu)^2", explain: "先求平均数 4，再算离差平方平均值。", steps: ["平均数 $\\mu = 4$。", "离差平方和：$4+0+0+0+4 = 8$。", "方差：$8 / 5 = 1.6$。"] }
        };
      }
      return {
        answer: 2,
        en: { q: "If every value in a dataset is increased by $5$, what happens to the variance?", options: ["Increases by $5$", "Increases by $25$", "Stays unchanged", "Doubles"], formula: "\\text{Var}(X + c) = \\text{Var}(X)", explain: "Adding a constant shifts data without changing spread.", steps: ["Variance measures spread around the mean.", "Adding $5$ shifts both $x_i$ and $\\bar{x}$ by $5$, leaving $x_i - \\bar{x}$ unchanged."] },
        zh: { q: "若将一组数据中的每个数都加上 $5$，方差会如何变化？", options: ["增加 $5$", "增加 $25$", "保持不变", "变为原来的两倍"], formula: "\\text{Var}(X + c) = \\text{Var}(X)", explain: "平移不改变离散程度。", steps: ["每个数和平均数同时加 $5$，离差 $x_i - \\bar{x}$ 不变。", "因此方差保持不变。"] }
      };
    },

    normal_dist: (i, diff) => {
      if (diff === "easy") {
        return {
          answer: 1,
          en: { q: "For $X \\sim N(\\mu, \\sigma^2)$, approximately what percentage of data lies within $\\mu \\pm \\sigma$?", options: ["$50\\%$", "$68.3\\%$", "$95.4\\%$", "$99.7\\%$"], formula: "P(\\mu - \\sigma \\le X \\le \\mu + \\sigma) \\approx 0.6827", explain: "By the 68-95-99.7 empirical rule.", steps: ["Recall the empirical rule for normal distributions:", "$1\\sigma \\approx 68.3\\%$, $2\\sigma \\approx 95.4\\%$, $3\\sigma \\approx 99.7\\%$."] },
          zh: { q: "正态分布 $X \\sim N(\\mu, \\sigma^2)$ 中，数据落在 $\\mu \\pm \\sigma$ 内的概率约为：", options: ["$50\\%$", "$68.3\\%$", "$95.4\\%$", "$99.7\\%$"], formula: "P(\\mu - \\sigma \\le X \\le \\mu + \\sigma) \\approx 0.6827", explain: "记忆正态分布 3σ 原则。", steps: ["$1\\sigma \\approx 68.3\\%$，$2\\sigma \\approx 95.4\\%$，$3\\sigma \\approx 99.7\\%$。"] }
        };
      }
      if (diff === "medium") {
        return {
          answer: 0,
          en: { q: "If $X \\sim N(10, 4)$ (so $\\sigma = 2$), find the z-score for $x = 14$.", options: ["$2$", "$1$", "$4$", "$0.5$"], formula: "Z = \\frac{X - \\mu}{\\sigma}", explain: "Standardize using mean 10 and SD 2.", steps: ["Note $\\sigma^2 = 4 \\Rightarrow \\sigma = 2$.", "$Z = \\frac{14 - 10}{2} = 2$."] },
          zh: { q: "设 $X \\sim N(10, 4)$（即 $\\sigma = 2$），求 $x = 14$ 对应的标准分 $Z$。", options: ["$2$", "$1$", "$4$", "$0.5$"], formula: "Z = \\frac{X - \\mu}{\\sigma}", explain: "代入均值和标准差。", steps: ["$\\sigma = \\sqrt{4} = 2$。", "$Z = \\frac{14 - 10}{2} = 2$。"] }
        };
      }
      return {
        answer: 2,
        en: { q: "For $X \\sim N(\\mu, \\sigma^2)$, if $P(X \\le \\mu - 2) = 0.2$, find $P(X \\ge \\mu + 2)$.", options: ["$0.8$", "$0.4$", "$0.2$", "$0.6$"], formula: "P(X \\le \\mu - c) = P(X \\ge \\mu + c)", explain: "Use symmetry around the mean μ.", steps: ["The normal curve is symmetric about $x = \\mu$.", "Therefore $P(X \\ge \\mu + 2) = P(X \\le \\mu - 2) = 0.2$."] },
        zh: { q: "设 $X \\sim N(\\mu, \\sigma^2)$，若 $P(X \\le \\mu - 2) = 0.2$，求 $P(X \\ge \\mu + 2)$。", options: ["$0.8$", "$0.4$", "$0.2$", "$0.6$"], formula: "P(X \\le \\mu - c) = P(X \\ge \\mu + c)", explain: "利用正态曲线关于均值 μ 的对称性。", steps: ["曲线关于 $x = \\mu$ 对称。", "故 $P(X \\ge \\mu + 2) = P(X \\le \\mu - 2) = 0.2$。"] }
      };
    }
  };

  function buildQuestions(topicKey) {
    const out = [];
    const fn = TEMPLATES[topicKey] || TEMPLATES.sets;
    for (let i = 0; i < 25; i++) {
      const diff = i < 9 ? "easy" : i < 19 ? "medium" : "hard";
      const base = fn(i, diff);
      out.push({ id: `${topicKey}_${i + 1}`, difficulty: diff, answer: base.answer, en: base.en, zh: base.zh });
    }
    return out;
  }

  return { MODULES, TOPICS, FLASHCARDS, buildQuestions };
})();
