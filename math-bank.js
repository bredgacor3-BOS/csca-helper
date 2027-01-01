window.CSCA_MATH_BANK = (() => {
  const MODULES = [
    { key: "sets_ineq", en: "Sets & Inequalities", zh: "集合与不等式" },
    { key: "functions", en: "Functions", zh: "函数" },
    { key: "geometry", en: "Geometry & Algebra", zh: "几何与代数" },
    { key: "stats", en: "Probability & Statistics", zh: "概率与统计" }
  ];

  const TOPICS = [
    { key: "sets", module: "sets_ineq", en: { name: "Sets", scope: "Set-builder intersections, complements, subsets, cardinality" }, zh: { name: "集合", scope: "描述法交集、补集、子集与基数" } },
    { key: "inequalities", module: "sets_ineq", en: { name: "Inequalities", scope: "Rational sign traps, quadratics, order rules, AM-GM" }, zh: { name: "不等式", scope: "分式边界、二次不等式、性质与均值不等式" } },
    { key: "func_props", module: "functions", en: { name: "Function Concepts & Properties", scope: "Domains, equivalence traps, parity, inverse & composite values" }, zh: { name: "函数概念与性质", scope: "定义域、等价陷阱、奇偶性、反函数与复合求值" } },
    { key: "elem_func", module: "functions", en: { name: "Basic Elementary Functions", scope: "Exponents, logs, quadrant trig, double/half angles, periods" }, zh: { name: "基本初等函数", scope: "指对运算、象限三角、二倍角/半角与周期" } },
    { key: "sequences", module: "functions", en: { name: "Sequences", scope: "Arithmetic & geometric terms, block sums, means" }, zh: { name: "数列", scope: "等差等比通项、分段求和与中项" } },
    { key: "calculus", module: "functions", en: { name: "Derivatives & Calculus", scope: "Tangent lines, power/product/chain rules, monotonicity, integrals" }, zh: { name: "导数与微积分", scope: "切线方程、求导法则、单调性与定积分" } },
    { key: "analytic_geo", module: "geometry", en: { name: "Plane Analytic Geometry", scope: "Lines, circles, ellipses, hyperbolas, parabolas, eccentricity" }, zh: { name: "平面解析几何", scope: "直线、圆、椭圆、双曲线、抛物线与离心率" } },
    { key: "vectors_complex", module: "geometry", en: { name: "Vectors & Complex Numbers", scope: "Dot product, angles, collinearity, quotients, conjugates, modulus" }, zh: { name: "向量与复数", scope: "数量积、夹角、共线、商化简、共轭与模长" } },
    { key: "solid_geo", module: "geometry", en: { name: "Solid Geometry", scope: "3D distance, midpoints, prisms, cones, spheres, scaling" }, zh: { name: "立体几何", scope: "空间距离、中点、柱锥球体积与比例" } },
    { key: "probability", module: "stats", en: { name: "Probability", scope: "Dice sums, complements, independence, combinatorics" }, zh: { name: "概率", scope: "骰子和、对立事件、独立性与组合计数" } },
    { key: "data_stats", module: "stats", en: { name: "Data Characteristics", scope: "Means, medians, variance scaling, shift invariance, pooling" }, zh: { name: "数据特征", scope: "均值、中位数、方差伸缩、平移与合并" } },
    { key: "normal_dist", module: "stats", en: { name: "Normal Distribution", scope: "Symmetry, z-scores, tail complements, empirical bands" }, zh: { name: "正态分布", scope: "对称性、标准化、尾端补集与区间概率" } }
  ];

  const FLASHCARDS = [
    { en: { title: "Rational Sign Trap", formula: "\\frac{P(x)}{Q(x)} \\le 0 \\implies Q(x) \\ne 0" }, zh: { title: "分式不等式边界", formula: "\\frac{P(x)}{Q(x)} \\le 0 \\implies Q(x) \\ne 0" } },
    { en: { title: "Radical Equivalence", formula: "\\sqrt{x^2} = |x|,\\; \\sqrt[3]{x^3} = x" }, zh: { title: "根式等价陷阱", formula: "\\sqrt{x^2} = |x|,\\; \\sqrt[3]{x^3} = x" } },
    { en: { title: "Cosine Double Angle", formula: "\\cos 2\\alpha = 1 - 2\\sin^2\\alpha = 2\\cos^2\\alpha - 1" }, zh: { title: "二倍角余弦", formula: "\\cos 2\\alpha = 1 - 2\\sin^2\\alpha = 2\\cos^2\\alpha - 1" } },
    { en: { title: "Ellipse Foci", formula: "c^2 = a^2 - b^2 \\; (a > b > 0)" }, zh: { title: "椭圆焦距", formula: "c^2 = a^2 - b^2 \\; (a > b > 0)" } },
    { en: { title: "Complex Quotient", formula: "\\frac{1+i}{1-i} = i" }, zh: { title: "复数商", formula: "\\frac{1+i}{1-i} = i" } },
    { en: { title: "Variance Scaling", formula: "\\text{Var}(aX + b) = a^2\\text{Var}(X)" }, zh: { title: "方差伸缩", formula: "\\text{Var}(aX + b) = a^2\\text{Var}(X)" } }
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

  function q(ans, qEn, optsEn, f, eEn, sEn, qZh, optsZh, eZh, sZh) {
    return { ans, en: { q: qEn, opts: optsEn, f, e: eEn, s: sEn }, zh: { q: qZh, opts: optsZh, f, e: eZh, s: sZh } };
  }

  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) [a, b] = [b, a % b];
    return a || 1;
  }

  function fracTex(n, d) {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d);
    n /= g; d /= g;
    if (d === 1) return `$${n}$`;
    return n < 0 ? `$-\\frac{${-n}}{${d}}$` : `$\\frac{${n}}{${d}}$`;
  }

  function buildTopicItems(topicKey) {
    const list = [];

    // Helper to push distinct CSCA-style variants per topic
    const pushVar = (item) => list.push(item);

    if (topicKey === "sets") {
      const intervals = [
        [1, 3, 2, 5, "$[2, 3)$", "$(1, 5]$", "$(1, 3)$", "$[2, 5]$"],
        [1, 4, 3, 6, "$[3, 4)$", "$(1, 6]$", "$(1, 4)$", "$[3, 6]$"],
        [2, 5, 1, 3, "$(2, 3]$", "$[1, 5)$", "$(2, 5)$", "$[1, 3]$"],
        [0, 3, 2, 4, "$[2, 3)$", "$(0, 4]$", "$(0, 3)$", "$[2, 4]$"],
        [2, 6, 4, 8, "$[4, 6)$", "$(2, 8]$", "$(2, 6)$", "$[4, 8]$"]
      ];
      intervals.forEach(([r1, r2, lo, hi, ansOpt, o2, o3, o4], idx) => {
        const b = r1 + r2, c = r1 * r2;
        pushVar(q(0, `Let $M = \\{x \\mid x^2 - ${b}x + ${c} < 0\\}$ and $N = \\{x \\mid ${lo} \\le x \\le ${hi}\\}$. Find $M \\cap N$.`, [ansOpt, o2, o3, o4], "M \\cap N", `Factor $M=(${r1},${r2})$, then intersect with $[${lo},${hi}]$.`, [`Overlap is ${ansOpt}.`], `设 $M=\\{x\\mid x^2-${b}x+${c}<0\\}$，$N=\\{x\\mid ${lo}\\le x\\le ${hi}\\}$，求 $M\\cap N$。`, [ansOpt, o2, o3, o4], "先解二次不等式再取交集。", [`交集为 ${ansOpt}。`]));
      });
      for (let i = 0; i < 10; i++) {
        const n = 3 + i;
        pushVar(q(1, `Set $A$ has ${n} elements; $B$ is a proper subset of $A$ with ${n - 2} elements. How many elements are in $A \\setminus B$?`, ["$1$", "$2$", `$${n - 2}$`, `$${n}$`], "|A \\setminus B| = |A| - |B|", "Remove elements of $B$ from $A$.", [`$${n} - ${n - 2} = 2$.`], `集合 $A$ 有 ${n} 个元素，$B$ 是含 ${n - 2} 个元素的真子集，求 $A\\setminus B$ 的元素个数。`, ["$1$", "$2$", `$${n - 2}$`, `$${n}$`], "差集元素个数。", [`${n}-${n-2}=2$。`]));
      }
      for (let i = 0; i < 10; i++) {
        const a = 6 + i, b = 5 + (i % 4), inter = 1 + (i % 3);
        const u = a + b - inter;
        pushVar(q(2, `In a class of students, $|A|=${a}$ like physics, $|B|=${b}$ like chemistry, and $|A\\cap B|=${inter}$ like both. Find $|A\\cup B|$.`, [`$${a + b}$`, `$${inter}$`, `$${u}$`, `$${a - inter}$`], "|A\\cup B|=|A|+|B|-|A\\cap B|", "Inclusion-exclusion avoids double counting.", [`$${a}+${b}-${inter}=${u}$.`], `某班 ${a} 人选物理、${b} 人选化学、${inter} 人兼选，至少选一科的人数为：`, [`$${a + b}$`, `$${inter}$`, `$${u}$`, `$${a - inter}$`], "容斥原理。", [`${a}+${b}-${inter}=${u}$。`]));
      }
    } else if (topicKey === "inequalities") {
      const rationals = [
        [2, -1, "<=", "$(-1, 2]$", "$[-1, 2]$", "$(-\\infty,-1)\\cup[2,\\infty)$", "$(-1, 2)$"],
        [3, 1, ">=", "$(-\\infty,-1)\\cup[3,\\infty)$", "$[-1, 3]$", "$(-1, 3]$", "$(-\\infty,-1]\\cup[3,\\infty)$"],
        [1, 2, "<", "$(-2, 1)$", "$[-2, 1]$", "$(-\\infty,-2)\\cup(1,\\infty)$", "$(-2, 1]$"],
        [4, -3, ">", "$(-\\infty,3)\\cup(4,\\infty)$", "$(3, 4)$", "$[3, 4)$", "$(-\\infty,3]\\cup(4,\\infty)$"],
        [5, 2, "<=", "$(-2, 5]$", "$[-2, 5]$", "$(-\\infty,-2)\\cup(5,\\infty)$", "$(-2, 5)$"]
      ];
      rationals.forEach(([num, den, sign, ansOpt, o2, o3, o4]) => {
        const denDisp = den < 0 ? `x ${den}` : `x + ${den}`;
        const excl = -den;
        pushVar(q(0, `Solve $\\frac{x - ${num}}{${denDisp}} ${sign} 0$.`, [ansOpt, o2, o3, o4], "Q(x) \\ne 0", `Denominator cannot be $0$, so exclude $x = ${excl}$.`, [`Solution set: ${ansOpt}.`], `解分式不等式 $\\frac{x-${num}}{${denDisp}} ${sign} 0$。`, [ansOpt, o2, o3, o4], `分母不为 0，排除 $x=${excl}$。`, [`解集为 ${ansOpt}。`]));
      });
      for (let i = 0; i < 10; i++) {
        const c = 2 + (i % 4), k = (i + 2) * (i + 2) * c;
        const minVal = 2 * Math.round(Math.sqrt(c * k));
        pushVar(q(1, `For $x > 0$, find the minimum value of $${c}x + \\frac{${k}}{x}$ (case ${i + 1}).`, [`$${minVal / 2}$`, `$${minVal}$`, `$${minVal * 2}$`, `$${c + k}$`], "a + b \\ge 2\\sqrt{ab}", "Product of the two terms is constant.", [`$2\\sqrt{${c}\\cdot ${k}} = ${minVal}$.`], `当 $x>0$ 时，求 $${c}x+\\frac{${k}}{x}$ 的最小值（第 ${i + 1} 组）。`, [`$${minVal / 2}$`, `$${minVal}$`, `$${minVal * 2}$`, `$${c + k}$`], "均值不等式。", [`最小值为 $${minVal}$。`]));
      }
      for (let i = 0; i < 10; i++) {
        const m = 2 + i;
        const kMin = m * m;
        pushVar(q(0, `For $x^2 - ${2 * m}x + k > 0$ to hold for all $x \\in \\mathbb{R}$, require:`, [`$k > ${kMin}$`, `$k < ${kMin}$`, `$k \\ge ${kMin}$`, `$k = ${kMin}$`], "\\Delta = b^2 - 4ac < 0", "Discriminant must be strictly negative.", [`$4m^2 - 4k < 0 \\implies k > ${kMin}$.`], `对一切 $x\\in\\mathbb{R}$，$x^2-${2*m}x+k>0$ 恒成立的条件是：`, [`$k > ${kMin}$`, `$k < ${kMin}$`, `$k \\ge ${kMin}$`, `$k = ${kMin}$`], "判别式小于 0。", [`得 $k > ${kMin}$。`]));
      }
    } else if (topicKey === "func_props") {
      for (let i = 0; i < 8; i++) {
        const a = 1 + i, b = a + 2 + (i % 3);
        pushVar(q(1, `Domain of $f(x) = \\sqrt{x - ${a}} + \\log_2(${b} - x)$?`, [`$(${a}, ${b})$`, `$[${a}, ${b})$`, `$[${a}, ${b}]$`, `$(${a}, ${b}]$`], "x-a\\ge 0,\\; b-x>0", "Radical allows $a$; logarithm excludes $b$.", [`Intersect $[${a},\\infty)$ and $(-\\infty,${b})$.`], `求 $f(x)=\\sqrt{x-${a}}+\\log_2(${b}-x)$ 的定义域。`, [`$(${a}, ${b})$`, `$[${a}, ${b})$`, `$[${a}, ${b}]$`, `$(${a}, ${b}]$`], "根号非负且真数大于 0。", [`定义域为 $[${a},${b})$。`]));
      }
      for (let i = 0; i < 9; i++) {
        const m = 2 + i, c = 1 + (i % 4), x0 = 5 + i;
        const invVal = fracTex(x0 + c, m);
        pushVar(q(2, `If $f(x) = ${m}x - ${c}$, find $f^{-1}(${x0})$.`, [fracTex(x0 - c, m), fracTex(m * x0 + c, 1), invVal, fracTex(x0, m)], "f^{-1}(y) = \\frac{y+c}{m}", "Solve $y = mx - c$ for $x$.", [`$f^{-1}(${x0}) = ${invVal.replace(/\$/g, "")}$.`], `若 $f(x)=${m}x-${c}$，求 $f^{-1}(${x0})$。`, [fracTex(x0 - c, m), fracTex(m * x0 + c, 1), invVal, fracTex(x0, m)], "反解自变量。", [`得 ${invVal.replace(/\$/g, "")}。`]));
      }
      for (let i = 0; i < 8; i++) {
        const xVal = -(2 + i);
        pushVar(q(0, `Evaluate $\\sqrt{x^2} + \\sqrt[3]{x^3}$ when $x = ${xVal}$.`, [`$${-2 * xVal}$`, "$0$", `$${2 * xVal}$`, `$${-xVal}$`], "\\sqrt{x^2}=|x|,\\; \\sqrt[3]{x^3}=x", "Even root gives $|x|$; odd root keeps sign.", [`$|-x| + x = ${-2 * xVal}$.`], `当 $x=${xVal}$ 时，求 $\\sqrt{x^2}+\\sqrt[3]{x^3}$ 的值。`, [`$${-2 * xVal}$`, "$0$", `$${2 * xVal}$`, `$${-xVal}$`], "偶次根号取绝对值，奇次根号保号。", [`结果为 ${-2 * xVal}。`]));
      }
    } else if (topicKey === "elem_func") {
      const triples = [[3, 5, 4], [5, 13, 12], [8, 17, 15], [7, 25, 24]];
      for (let i = 0; i < 9; i++) {
        const [opp, hyp, adj] = triples[i % triples.length];
        const tanAns = fracTex(-opp, adj);
        pushVar(q(2, `If $\\sin\\alpha = \\frac{${opp}}{${hyp}}$ and $\\alpha \\in (\\frac{\\pi}{2}, \\pi)$, find $\\tan\\alpha$.`, [fracTex(opp, adj), fracTex(adj, opp), tanAns, fracTex(-adj, opp)], "\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}", "In Quadrant II, cosine is negative.", [`$\\cos\\alpha = -${adj}/${hyp} \\implies \\tan\\alpha = ${tanAns.replace(/\$/g, "")}$.`], `若 $\\sin\\alpha=\\frac{${opp}}{${hyp}}$ 且 $\\alpha\\in(\\frac{\\pi}{2},\\pi)$，求 $\\tan\\alpha$。`, [fracTex(opp, adj), fracTex(adj, opp), tanAns, fracTex(-adj, opp)], "第二象限余弦为负。", [`得 ${tanAns.replace(/\$/g, "")}。`]));
      }
      for (let i = 0; i < 8; i++) {
        const k = 2 + i;
        pushVar(q(0, `Evaluate $27^{1/3} + \\log_2(${2 ** k}) - \\log_{10}(100)$ (set ${i + 1}).`, [`$${3 + k - 2}$`, `$${3 + k + 2}$`, `$${k}$`, `$${3 + k}$`], "a^{1/3}=\\sqrt[3]{a}", "Compute each term directly without a calculator.", [`$3 + ${k} - 2 = ${3 + k - 2}$.`], `计算 $27^{1/3}+\\log_2(${2 ** k})-\\log_{10}(100)$（第 ${i + 1} 题）。`, [`$${3 + k - 2}$`, `$${3 + k + 2}$`, `$${k}$`, `$${3 + k}$`], "逐项化简。", [`结果为 ${3 + k - 2}。`]));
      }
      for (let i = 0; i < 8; i++) {
        const w = 2 + i;
        pushVar(q(1, `Find the period of $y = 2\\cos(${w}x - \\frac{\\pi}{4})$.`, [`$${w}\\pi$`, `$\\frac{2\\pi}{${w}}$`, `$\\frac{\\pi}{${w}}$`, "$2\\pi$"], "T = \\frac{2\\pi}{|\\omega|}", "Phase shift does not change the period.", [`$T = \\frac{2\\pi}{${w}}$.`], `求 $y=2\\cos(${w}x-\\frac{\\pi}{4})$ 的最小正周期。`, [`$${w}\\pi$`, `$\\frac{2\\pi}{${w}}$`, `$\\frac{\\pi}{${w}}$`, "$2\\pi$"], "平移不改变周期。", [`$T=\\frac{2\\pi}{${w}}$。`]));
      }
    } else {
      // Dedicated per-topic generators for sequences, calculus, analytic_geo, vectors_complex, solid_geo, probability, data_stats, normal_dist
      for (let i = 0; i < 25; i++) {
        const n = i + 1;
        if (topicKey === "sequences") {
          const d = 2 + (i % 4), a2 = 3 + i, a5 = a2 + 3 * d, s10 = 10 * (2 * (a2 - d) + 9 * d) / 2;
          pushVar(q(1, `Arithmetic sequence: $a_2 = ${a2}$, $a_5 = ${a5}$ (item ${n}). Find $S_{10}$.`, [`$${s10 - 10}$`, `$${s10}$`, `$${s10 + 10}$`, `$${2 * s10}$`], "S_n=\\frac{n(2a_1+(n-1)d)}{2}", "Recover $d$ and $a_1$ from two terms.", [`$d=${d} \\implies S_{10}=${s10}$.`], `等差数列 $a_2=${a2}, a_5=${a5}$（第 ${n} 题），求 $S_{10}$。`, [`$${s10 - 10}$`, `$${s10}$`, `$${s10 + 10}$`, `$${2 * s10}$`], "由两项求公差与首项。", [`$S_{10}=${s10}$。`]));
        } else if (topicKey === "calculus") {
          const x0 = 1 + (i % 4), slope = 3 * x0 * x0 - 2, y0 = x0 ** 3 - 2 * x0, intercept = y0 - slope * x0;
          pushVar(q(0, `Tangent line to $y = x^3 - 2x$ at $x = ${x0}$ has y-intercept:`, [`$${intercept}$`, `$${slope}$`, `$${y0}$`, `$-${intercept}$`], "y - y_0 = f'(x_0)(x - x_0)", "Find slope $f'(x_0)$ and evaluate at $x=0$.", [`Intercept is $${intercept}$.`], `曲线 $y=x^3-2x$ 在 $x=${x0}$ 处切线的纵截距是：`, [`$${intercept}$`, `$${slope}$`, `$${y0}$`, `$-${intercept}$`], "求导写切线方程。", [`纵截距为 $${intercept}$。`]));
        } else if (topicKey === "analytic_geo") {
          const a = 5 + (i % 5), b = 3 + (i % 3), c2 = a * a - b * b;
          pushVar(q(2, `For ellipse $\\frac{x^2}{${a * a}} + \\frac{y^2}{${b * b}} = 1$ (item ${n}), find $c^2$.`, [`$${a * a + b * b}$`, `$${a * a}$`, `$${c2}$`, `$${b * b}$`], "c^2 = a^2 - b^2", "Subtract $b^2$ from $a^2$.", [`$${a * a} - ${b * b} = ${c2}$.`], `椭圆 $\\frac{x^2}{${a * a}}+\\frac{y^2}{${b * b}}=1$（第 ${n} 题）中 $c^2$ 为：`, [`$${a * a + b * b}$`, `$${a * a}$`, `$${c2}$`, `$${b * b}$`], "焦距平方关系。", [`$c^2=${c2}$。`]));
        } else if (topicKey === "vectors_complex") {
          const k = 1 + (i % 6), modSq = k * k + 1;
          pushVar(q(3, `Modulus squared of $z = \\frac{${k} + i}{1 - i}$ (case ${n}):`, [`$${k}$`, "$1$", `$${k + 1}$`, fracTex(modSq, 2)], "|z| = \\frac{|z_1|}{|z_2|}", "Divide moduli before squaring.", [`$|z|^2 = \\frac{${k*k}+1}{2}$.`], `复数 $z=\\frac{${k}+i}{1-i}$ 的模平方为（第 ${n} 题）：`, [`$${k}$`, "$1$", `$${k + 1}$`, fracTex(modSq, 2)], "模长商性质。", [`$|z|^2=${fracTex(modSq, 2).replace(/\$/g, "")}$。`]));
        } else if (topicKey === "solid_geo") {
          const dx = 1 + (i % 4), dy = 2 + (i % 3), dz = 2 + (i % 5), sq = dx * dx + dy * dy + dz * dz;
          pushVar(q(1, `Squared 3D distance between $(0,0,0)$ and $(${dx},${dy},${dz})$ (item ${n}):`, [`$${dx + dy + dz}$`, `$${sq}$`, `$${2 * sq}$`, `$${dz * dz}$`], "d^2 = \\Delta x^2 + \\Delta y^2 + \\Delta z^2", "Sum squared coordinate differences.", [`$${sq}$.`], `原点到 $(${dx},${dy},${dz})$ 的空间距离平方为（第 ${n} 题）：`, [`$${dx + dy + dz}$`, `$${sq}$`, `$${2 * sq}$`, `$${dz * dz}$`], "空间距离平方。", [`得 $${sq}$。`]));
        } else if (topicKey === "probability") {
          const target = 2 + (i % 11);
          const ways = target <= 7 ? target - 1 : 13 - target;
          pushVar(q(0, `Two fair dice are rolled (trial ${n}). How many outcomes sum to ${target}?`, [`$${ways}$`, "$6$", "$12$", "$36$"], "n(S) = 36", "Count ordered pairs $(d_1, d_2)$.", [`${ways} outcomes.`], `掷两枚骰子（第 ${n} 题），点数和为 ${target} 的结果数：`, [`$${ways}$`, "$6$", "$12$", "$36$"], "枚举有序数对。", [`共 ${ways} 种。`]));
        } else if (topicKey === "data_stats") {
          const v = 2 + (i % 5), k = 2 + (i % 3), shift = 5 + i;
          pushVar(q(2, `Given $\\text{Var}(X) = ${v}$ (set ${n}), find $\\text{Var}(${k}X + ${shift})$.`, [`$${v}$`, `$${k * v}$`, `$${k * k * v}$`, `$${k * k * v + shift}$`], "\\text{Var}(kX+b)=k^2\\text{Var}(X)", "Shift has zero effect; scale squares.", [`$${k}^2 \\cdot ${v} = ${k * k * v}$.`], `若 $\\text{Var}(X)=${v}$（第 ${n} 题），求 $\\text{Var}(${k}X+${shift})$。`, [`$${v}$`, `$${k * v}$`, `$${k * k * v}$`, `$${k * k * v + shift}$`], "方差伸缩不变性。", [`得 $${k * k * v}$。`]));
        } else {
          const mu = 40 + i * 2, sd = 5, c = (1 + (i % 3)) * sd, tail = 0.02 + (i % 4) * 0.01;
          pushVar(q(1, `For $X \\sim N(${mu}, ${sd}^2)$, if $P(X > ${mu + c}) = ${tail.toFixed(2)}$, find $P(X < ${mu - c})$.`, [`$${(1 - tail).toFixed(2)}$`, `$${tail.toFixed(2)}$`, `$${(2 * tail).toFixed(2)}$`, "$0.50$"], "P(X<\\mu-c)=P(X>\\mu+c)", "Symmetric tails around $\\mu$.", [`Equals ${tail.toFixed(2)}.`], `设 $X\\sim N(${mu},${sd}^2)$，若 $P(X>${mu+c})=${tail.toFixed(2)}$，求 $P(X<${mu-c})$。`, [`$${(1 - tail).toFixed(2)}$`, `$${tail.toFixed(2)}$`, `$${(2 * tail).toFixed(2)}$`, "$0.50$"], "正态分布尾端对称。", [`为 ${tail.toFixed(2)}。`]));
        }
      }
    }

    return list.slice(0, 25);
  }

  function buildQuestions(topicKey) {
    const bank = buildTopicItems(topicKey);
    const seenQ = new Set();
    const out = [];

    for (let i = 0; i < bank.length; i++) {
      const item = bank[i];
      if (seenQ.has(item.en.q)) continue;
      seenQ.add(item.en.q);

      const enClean = ensureUnique(item.en.opts, item.ans);
      const zhClean = ensureUnique(item.zh.opts, item.ans);
      const { nextEn, nextZh, nextAnswer } = shuffleWithAnswer(enClean, zhClean, item.ans, `${topicKey}_${i}`);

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
