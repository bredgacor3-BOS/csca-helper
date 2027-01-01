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

  function makeSteps(formula, enExplain, zhExplain) {
    return {
      en: [
        "Extract the given conditions and target expression from the prompt.",
        `Write the governing formula: $${formula}$.`,
        `Substitute and simplify: ${enExplain}`
      ],
      zh: [
        "审题并列出已知条件与待求目标。",
        `写出核心公式：$$${formula}$$。`,
        `代入计算并化简：${zhExplain}`
      ]
    };
  }

  const TEMPLATES = {
    sets: (k) => {
      const n = 3 + (k % 5);
      const subsets = 2 ** n;
      const proper = subsets - 1;
      const diff = k % 3 === 0 ? "easy" : k % 3 === 1 ? "medium" : "hard";
      if (diff === "easy") {
        const formula = "A \\cap B = \\{x \\mid x \\in A \\text{ and } x \\in B\\}";
        return {
          answer: 1,
          en: {
            q: `Let $A = \\{1,2,${n}\\}$ and $B = \\{${n},6,8\\}$. Find $A \\cap B$.`,
            options: ["$\\emptyset$", `$\\{${n}\\}$`, "$\\{1,2,6,8\\}$", "$\\{6,8\\}$"],
            formula,
            explain: "Only the common element belongs to the intersection.",
            steps: [
              `List elements of $A = \\{1,2,${n}\\}$ and $B = \\{${n},6,8\\}$.`,
              `Match elements present in both sets: only $${n}$ appears in both.`,
              `Therefore $A \\cap B = \\{${n}\\}$.`
            ]
          },
          zh: {
            q: `设 $A = \\{1,2,${n}\\}$，$B = \\{${n},6,8\\}$，求 $A \\cap B$。`,
            options: ["$\\emptyset$", `$\\{${n}\\}$`, "$\\{1,2,6,8\\}$", "$\\{6,8\\}$"],
            formula,
            explain: "交集为两集合的公共元素。",
            steps: [
              `写出集合 $A = \\{1,2,${n}\\}$ 与 $B = \\{${n},6,8\\}$ 的元素。`,
              `筛选同时属于两者的元素，公共元素为 $${n}$。`,
              `得到 $A \\cap B = \\{${n}\\}$。`
            ]
          }
        };
      }
      if (diff === "medium") {
        const formula = "|\\mathcal{P}(A)| = 2^n";
        return {
          answer: 0,
          en: {
            q: `How many subsets does a set with $${n}$ elements have?`,
            options: [`$${subsets}$`, `$${proper}$`, `$${2 * n}$`, `$${n * n}$`],
            formula,
            explain: "Each element is either included or excluded.",
            steps: [
              `Identify cardinality $|A| = ${n}$.`,
              "Each element has 2 choices (in or out), so total subsets are $2^n$.",
              `Compute $2^{${n}} = ${subsets}$ (proper subsets would be ${proper}).`
            ]
          },
          zh: {
            q: `含 $${n}$ 个元素的集合共有多少个子集？`,
            options: [`$${subsets}$`, `$${proper}$`, `$${2 * n}$`, `$${n * n}$`],
            formula,
            explain: "每个元素有选或不选 2 种状态。",
            steps: [
              `确定元素个数 $n = ${n}$。`,
              "由子集个数公式，总子集数为 $2^n$。",
              `计算 $2^{${n}} = ${subsets}$（真子集为 ${proper}）。`
            ]
          }
        };
      }
      const formula = "(A \\cup B)' = A' \\cap B'";
      return {
        answer: 2,
        en: {
          q: `By De Morgan's law, $(A \\cup B)'$ equals:`,
          options: ["$A' \\cup B'$", "$A \\cap B$", "$A' \\cap B'$", "$(A \\cap B)'$"],
          formula,
          explain: "Complement of a union is the intersection of complements.",
          steps: [
            "Recall De Morgan's laws for set complements.",
            "Distribute the complement over $(A \\cup B)$ and invert $\\cup$ to $\\cap$.",
            "Result: $A' \\cap B'$."
          ]
        },
        zh: {
          q: `由德摩根律，$(A \\cup B)'$ 等于：`,
          options: ["$A' \\cup B'$", "$A \\cap B$", "$A' \\cap B'$", "$(A \\cap B)'$"],
          formula,
          explain: "并集的补集等于补集的交集。",
          steps: [
            "回忆集合运算中的德摩根律。",
            "对并集取补时，将 $\\cup$ 变为 $\\cap$，并分别对 $A, B$ 取补。",
            "得到 $A' \\cap B'$。"
          ]
        }
      };
    },
    inequalities: (k) => {
      const a = 2 + (k % 4);
      const b = a + 3;
      const diff = k % 3 === 0 ? "easy" : k % 3 === 1 ? "medium" : "hard";
      if (diff === "easy") {
        const formula = "(x-a)(x-b) < 0 \\iff a < x < b";
        return {
          answer: 0,
          en: {
            q: `Solve $(x-${a})(x-${b}) < 0$.`,
            options: [`$(${a}, ${b})$`, `$(-\\infty, ${a}) \\cup (${b}, \\infty)$`, `[${a}, ${b}]`, "$\\emptyset$"],
            formula,
            explain: "Upward parabola is negative between its roots.",
            steps: [
              `Find roots of $(x-${a})(x-${b}) = 0$: $x = ${a}, ${b}$.`,
              "Leading coefficient is $+1 > 0$, so the parabola opens upward.",
              `Strict $< 0$ gives the open interval $(${a}, ${b})$.`
            ]
          },
          zh: {
            q: `解不等式 $(x-${a})(x-${b}) < 0$。`,
            options: [`$(${a}, ${b})$`, `$(-\\infty, ${a}) \\cup (${b}, \\infty)$`, `[${a}, ${b}]`, "$\\emptyset$"],
            formula,
            explain: "开口向上的抛物线在两根之间小于 0。",
            steps: [
              `求对应方程的根：$x_1 = ${a}, x_2 = ${b}$。`,
              "二次项系数为正，抛物线开口向上。",
              `严格小于 0 取两根之间：$(${a}, ${b})$。`
            ]
          }
        };
      }
      if (diff === "medium") {
        const formula = "x + \\frac{a^2}{x} \\ge 2\\sqrt{x \\cdot \\frac{a^2}{x}} = 2a";
        return {
          answer: 1,
          en: {
            q: `For $x > 0$, find the minimum of $x + \\frac{${a*a}}{x}$.`,
            options: [`$${a}$`, `$${2*a}$`, `$${a*a}$`, `$${4*a}$`],
            formula,
            explain: "Equality holds when x = a.",
            steps: [
              `Verify both terms are positive since $x > 0$ and ${a*a}/x > 0$.`,
              `Apply AM-GM: $x + \\frac{${a*a}}{x} \\ge 2\\sqrt{${a*a}} = ${2*a}$.`,
              `Equality holds at $x = ${a}$, so minimum is $${2*a}$.`
            ]
          },
          zh: {
            q: `当 $x > 0$ 时，$x + \\frac{${a*a}}{x}$ 的最小值是：`,
            options: [`$${a}$`, `$${2*a}$`, `$${a*a}$`, `$${4*a}$`],
            formula,
            explain: "由均值不等式，当 x = a 时取等号。",
            steps: [
              "确认两项均为正数，满足均值不等式条件。",
              `套用公式：$x + \\frac{${a*a}}{x} \\ge 2\\sqrt{${a*a}} = ${2*a}$。`,
              `当 $x = ${a}$ 时取等号，最小值为 $${2*a}$。`
            ]
          }
        };
      }
      const formula = "\\frac{x-a}{x+a} \\le 0 \\iff -a < x \\le a";
      return {
        answer: 2,
        en: {
          q: `Solve $\\frac{x-${a}}{x+${a}} \\le 0$.`,
          options: [`$[-${a}, ${a}]$`, `$(-${a}, ${a})$`, `$(-${a}, ${a}]$`, `$(-\\infty, -${a}) \\cup [${a}, \\infty)$`],
          formula,
          explain: "Denominator cannot be zero; numerator can equal zero.",
          steps: [
            `Exclude denominator zero: $x \\ne -${a}$.`,
            `Convert to product form $(x-${a})(x+${a}) \\le 0$ with $x \\ne -${a}$.`,
            `Combine roots to get $(-${a}, ${a}]$.`
          ]
        },
        zh: {
          q: `解分式不等式 $\\frac{x-${a}}{x+${a}} \\le 0$。`,
          options: [`$[-${a}, ${a}]$`, `$(-${a}, ${a})$`, `$(-${a}, ${a}]$`, `$(-\\infty, -${a}) \\cup [${a}, \\infty)$`],
          formula,
          explain: "分母不能为 0，分子可取 0。",
          steps: [
            `先保证分母不为 0：$x \\ne -${a}$。`,
            `等价转化为 $(x-${a})(x+${a}) \\le 0$（且 $x \\ne -${a}$）。`,
            `合并端点得 $(-${a}, ${a}]$。`
          ]
        }
      };
    }
  };

  function buildQuestions(topicKey) {
    const out = [];
    for (let i = 0; i < 25; i++) {
      const diff = i < 9 ? "easy" : i < 19 ? "medium" : "hard";
      const custom = TEMPLATES[topicKey];
      if (custom) {
        const base = custom(i);
        out.push({ id: `${topicKey}_${i+1}`, difficulty: diff, answer: base.answer, en: base.en, zh: base.zh });
      } else {
        const n = 2 + (i % 7);
        const tMeta = TOPICS.find(t => t.key === topicKey) || TOPICS[2];
        const f = FLASHCARDS.find((_, idx) => TOPICS[idx]?.key === topicKey) || FLASHCARDS[2];
        const ansIdx = i % 4;
        const distractors = [`$${n}$`, `$${2 * n}$`, `$${n * n}$`, `$\\frac{1}{${n}}$`];
        distractors[ansIdx] = `$${f.en.formula.split("=")[0].trim()}$`;
        const steps = makeSteps(f.en.formula, `Apply ${f.en.title}.`, `应用${f.zh.title}。`);
        out.push({
          id: `${topicKey}_${i+1}`,
          difficulty: diff,
          answer: ansIdx,
          en: {
            q: `[${tMeta.en.name} #${i+1}] Identify the core relation for parameter $k = ${n}$.`,
            options: distractors,
            formula: f.en.formula,
            explain: `Apply ${f.en.title} from ${tMeta.en.name}.`,
            steps: steps.en
          },
          zh: {
            q: `[${tMeta.zh.name} #${i+1}] 结合参数 $k = ${n}$，选出对应的核心公式表达：`,
            options: distractors,
            formula: f.zh.formula,
            explain: `依据${tMeta.zh.name}中的${f.zh.title}求解。`,
            steps: steps.zh
          }
        });
      }
    }
    return out;
  }

  return { MODULES, TOPICS, FLASHCARDS, buildQuestions };
})();
