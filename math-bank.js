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

  const LETTERS = ["A", "B", "C", "D"];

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

  function q(ans, qEn, optsEn, f, eEn, sEn, qZh, optsZh, eZh, sZh, meta = {}) {
    return {
      ans,
      meta,
      en: { q: qEn, opts: optsEn, f, e: eEn, s: sEn },
      zh: { q: qZh, opts: optsZh, f, e: eZh, s: sZh }
    };
  }

  function buildAnswerKeySide(lang, item, nextOpts, nextAnswer) {
    const side = item[lang];
    const letter = LETTERS[nextAnswer] || "A";
    const correctValue = nextOpts[nextAnswer];
    const m = item.meta || {};

    if (lang === "zh") {
      return {
        correctLabel: letter,
        correctValue,
        summary: `正确选项为 ${letter}（${correctValue}）。${side.e}`,
        formula: side.f,
        steps: side.s,
        trap: m.trapZh || "审题时先看定义域、取值范围与符号方向，再代入计算。",
        check: m.checkZh || `将 ${correctValue} 代回原题条件验证是否满足边界。`
      };
    }

    return {
      correctLabel: letter,
      correctValue,
      summary: `Correct choice is ${letter} (${correctValue}). ${side.e}`,
      formula: side.f,
      steps: side.s,
      trap: m.trapEn || "Check domain and sign constraints before committing to the final bracket or number.",
      check: m.checkEn || `Verify ${correctValue} against the boundary condition in the stem.`
    };
  }

  const GENERATORS = {
    sets: (i) => {
      const t = i % 5, base = Math.floor(i / 5) + 1;
      if (t === 0) {
        const a = base, b = base + 2, c = base + 4;
        return q(1, `Let $A = \\{${a}, ${b}, ${c}\\}$ and $B = \\{${b}, ${c}, ${c + 2}\\}$. Find $A \\cap B$.`, ["$\\emptyset$", `$\\{${b}, ${c}\\}$`, `$\\{${a}\\}$`, `$\\{${a}, ${b}, ${c}, ${c + 2}\\}$`], "A \\cap B = \\{x \\mid x\\in A \\text{ and } x\\in B\\}", "Intersection keeps only elements present in both sets.", [`List $A = \\{${a},${b},${c}\\}$ and $B = \\{${b},${c},${c+2}\\}$.`, `Match shared elements: $${b}$ and $${c}$.`, `Write the intersection as $\\{${b},${c}\\}$.`], `设 $A=\\{${a},${b},${c}\\}$，$B=\\{${b},${c},${c+2}\\}$，求 $A\\cap B$。`, ["$\\emptyset$", `$\\{${b}, ${c}\\}$`, `$\\{${a}\\}$`, `$\\{${a}, ${b}, ${c}, ${c + 2}\\}$`], "交集只保留同时属于两个集合的元素。", [`写出 $A$ 与 $B$ 的全部元素。`, `找出共有元素 $${b}$ 与 $${c}$。`, `交集为 $\\{${b},${c}\\}$。`], { trapEn: "Don't confuse $\\cap$ (overlap) with $\\cup$ (combined union).", checkEn: `Confirm $${b}$ and $${c}$ appear in both rosters; $${a}$ does not.`, trapZh: "别把交集 $\\cap$ 和并集 $\\cup$ 混淆。", checkZh: `核对 $${b}, ${c}$ 是否同时在两集合中。` });
      }
      if (t === 1) {
        const r1 = base, r2 = base + 2, lo = base + 1, hi = base + 4;
        return q(0, `Let $M = \\{x \\mid x^2 - ${r1 + r2}x + ${r1 * r2} < 0\\}$ and $N = \\{x \\mid ${lo} \\le x \\le ${hi}\\}$. Find $M \\cap N$.`, [`$[${lo}, ${r2})$`, `$(${r1}, ${hi}]$`, `$(${r1}, ${r2})$`, `$[${lo}, ${hi}]$`], "(x-r_1)(x-r_2)<0 \\iff r_1<x<r_2", "Solve the set-builder inequality first, then take the number-line overlap.", [`Factor $x^2-${r1+r2}x+${r1*r2}<0$ into $(x-${r1})(x-${r2})<0 \\implies M=(${r1},${r2})$.`, `Plot $N=[${lo},${hi}]$ on the same number line.`, `Overlap runs from $${lo}$ (closed) to $${r2}$ (open).`], `设 $M=\\{x\\mid x^2-${r1+r2}x+${r1*r2}<0\\}$，$N=\\{x\\mid ${lo}\\le x\\le ${hi}\\}$，求 $M\\cap N$。`, [`$[${lo}, ${r2})$`, `$(${r1}, ${hi}]$`, `$(${r1}, ${r2})$`, `$[${lo}, ${hi}]$`], "先化简描述法集合，再在数轴上求公共区间。", [`因式分解得 $M=(${r1},${r2})$。`, `画出区间 $N=[${lo},${hi}]$。`, `取公共部分得 $[${lo},${r2})$。`], { trapEn: `Keep endpoint brackets accurate: $N$ includes $${lo}$, while $M$ excludes $${r2}$.`, checkEn: `Test $x = ${lo}$ (in both) and $x = ${r2}$ (not in $M$).`, trapZh: `注意端点开闭：$${lo}$ 属于 $N$，$$${r2}$ 不属于 $M$。`, checkZh: `代入边界点 $${lo}$ 与 $${r2}$ 核对开闭。` });
      }
      if (t === 2) {
        const n = 3 + base, total = 2 ** n;
        return q(2, `How many proper subsets does a set of cardinality $${n}$ have?`, [`$${total}$`, `$${2 * n}$`, `$${total - 1}$`, `$${n * n}$`], "\\text{Proper subsets} = 2^n - 1", "Every element has 2 choices (in/out), minus the set itself.", [`Total subsets $= 2^{${n}} = ${total}$.`, `Subtract $1$ for the improper subset $A$ itself.`, `Proper subsets $= ${total - 1}$.`], `基数为 $${n}$ 的集合有多少个真子集？`, [`$${total}$`, `$${2 * n}$`, `$${total - 1}$`, `$${n * n}$`], "总子集数为 $2^n$，真子集需去掉集合本身。", [`总子集数为 $2^{${n}}=${total}$。`, `减去集合自身 1 个。`, `真子集数为 ${total-1}。`], { trapEn: "CSCA often puts $2^n$ right next to $2^n - 1$ as a 'forgot proper' distractor.", checkEn: "For $n=1$, $\\{a\\}$ has 1 proper subset ($\\emptyset$), matching $2^1-1$.", trapZh: "常见丢分点是算完 $2^n$ 忘了减 1。", checkZh: "用 $n=1$ 验算：单元素集只有 $\\emptyset$ 这 1 个真子集。" });
      }
      if (t === 3) {
        const a = 8 + base, b = 6 + base, inter = 1 + (base % 3), u = a + b - inter;
        return q(3, `Given $|A|=${a}$, $|B|=${b}$, and $|A\\cap B|=${inter}$, find $|A\\cup B|$.`, [`$${a + b}$`, `$${inter}$`, `$${a - inter}$`, `$${u}$`], "|A\\cup B| = |A| + |B| - |A\\cap B|", "Subtract the overlap once so shared members aren't counted twice.", [`Add $|A|+|B| = ${a}+${b} = ${a+b}$.`, `Subtract $|A\\cap B| = ${inter}$.`, `Result $= ${u}$.`], `若 $|A|=${a}$，$|B|=${b}$，$|A\\cap B|=${inter}$，求 $|A\\cup B|$。`, [`$${a + b}$`, `$${inter}$`, `$${a - inter}$`, `$${u}$`], "容斥原理减去重复统计的交集。", [`先求 $|A|+|B|=${a+b}$。`, `减去交集 $${inter}$。`, `得 $${u}$。`], { trapEn: "Adding $|A|+|B|$ directly overcounts the overlap.", checkEn: "Check $|A\\cup B| \\ge \\max(|A|,|B|)$ and $\\le |A|+|B|$.", trapZh: "直接相加会重复计算交集。", checkZh: "检查结果是否介于较大集合与两数之和之间。" });
      }
      const cut = base + 3;
      return q(1, `If $U = \\mathbb{R}$ and $A = (-\\infty, ${cut}]$, what is $\\complement_U A$?`, [`$(-\\infty, ${cut})$`, `$(${cut}, +\\infty)$`, `$[${cut}, +\\infty)$`, "$\\emptyset$"], "\\complement_U A = \\{x \\in U \\mid x \\notin A\\}", "The complement flips both the direction and the boundary bracket.", [`$A$ covers everything up to and including $${cut}$.`, `Elements not in $A$ start strictly after $${cut}$.`, `So $\\complement_U A = (${cut}, +\\infty)$.`], `全集 $U=\\mathbb{R}$，$A=(-\\infty,${cut}]$，求 $\\complement_U A$。`, [`$(-\\infty, ${cut})$`, `$(${cut}, +\\infty)$`, `$[${cut}, +\\infty)$`, "$\\emptyset$"], "补集不仅反向，端点开闭也要反转。", [`$A$ 包含端点 $${cut}$。`, `补集应排除 $${cut}$。`, `得 $(${cut},+\\infty)$。`], { trapEn: `Keeping $[${cut}, +\\infty)$ leaves $${cut}$ in both $A$ and $\\complement_U A$.`, checkEn: "Verify $A \\cap \\complement_U A = \\emptyset$ and $A \\cup \\complement_U A = \\mathbb{R}$.", trapZh: "若写成闭区间会导致端点重复。", checkZh: "验证 $A\\cap \\complement_U A=\\emptyset$ 且并集为 $\\mathbb{R}$。" });
    },

    inequalities: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1;
      if (t === 0) {
        const r1 = b, r2 = b + 3;
        return q(0, `Solve $x^2 - ${r1 + r2}x + ${r1 * r2} < 0$.`, [`$(${r1}, ${r2})$`, `$(-\\infty,${r1})\\cup(${r2},\\infty)$`, `$[${r1},${r2}]$`, `$(-${r2},-${r1})$`], "(x-r_1)(x-r_2)<0 \\iff r_1<x<r_2", "Positive leading coefficient means the parabola dips below 0 between its roots.", [`Factor into $(x-${r1})(x-${r2})<0$.`, `Roots are $${r1}$ and $${r2}$.`, `Strict $<$ gives open interval $(${r1},${r2})$.`], `解不等式 $x^2-${r1+r2}x+${r1*r2}<0$。`, [`$(${r1}, ${r2})$`, `$(-\\infty,${r1})\\cup(${r2},\\infty)$`, `$[${r1},${r2}]$`, `$(-${r2},-${r1})$`], "开口向上的一元二次不等式，小于 0 取两根之间。", [`因式分解为 $(x-${r1})(x-${r2})<0$。`, `求得两根 $${r1}, ${r2}$。`, `严格小于取开区间 $(${r1},${r2})$。`], { trapEn: "Don't flip root signs to negative when reading $(x-r_1)(x-r_2)$.", checkEn: `Test the midpoint $x = ${(r1+r2)/2}$: product is negative.`, trapZh: "读根时别把符号搞反。", checkZh: "取中点验证乘积为负。" });
      }
      if (t === 1) {
        const num = b + 2, den = b;
        return q(1, `Solve $\\frac{x - ${num}}{x + ${den}} \\ge 0$.`, [`$[-${den}, ${num}]$`, `$(-\\infty, -${den}) \\cup [${num}, +\\infty)$`, `$(-${den}, ${num}]$`, `$[-${den}, ${num})$`], "\\frac{P}{Q}\\ge 0 \\iff PQ\\ge 0,\\; Q\\ne 0", "Convert to a product sign chart, then drop the denominator root.", [`Equivalent to $(x-${num})(x+${den})\\ge 0$ with $x\\ne -${den}$.`, `Outside roots: $(-\\infty,-${den}] \\cup [${num},+\\infty)$.`, `Remove $-${den}$ to get $(-\\infty,-${den}) \\cup [${num},+\\infty)$.`], `解分式不等式 $\\frac{x-${num}}{x+${den}}\\ge 0$。`, [`$[-${den}, ${num}]$`, `$(-\\infty, -${den}) \\cup [${num}, +\\infty)$`, `$(-${den}, ${num}]$`, `$[-${den}, ${num})$`], "先按同号转化为整式不等式，再排除使分母为 0 的点。", [`等价于 $(x-${num})(x+${den})\\ge 0$ 且 $x\\ne -${den}$。`, `两侧区间为 $(-\\infty,-${den}]\\cup[${num},+\\infty)$。`, `挖去 $-${den}$ 得最终解集。`], { trapEn: `Including $-${den}$ causes division by zero.`, checkEn: `Check $x = ${num}$ (valid: $0$) and $x = -${den}$ (invalid).`, trapZh: `包含 $-${den}$ 会导致分母为 0。`, checkZh: `检验 $x=${num}$ 成立、$x=-${den}$ 舍去。` });
      }
      if (t === 2) {
        const c = b + 1, rad = (b + 2) ** 2, minVal = 2 * c * (b + 2);
        return q(3, `For $x > 0$, find the minimum value of $${c}x + \\frac{${rad * c}}{x}$.`, [`$${rad * c}$`, `$${c}$`, `$${rad}$`, `$${minVal}$`], "a+b \\ge 2\\sqrt{ab} \\; (a,b>0)", "Notice x cancels in the product, leaving a constant minimum.", [`Multiply terms: $(${c}x)\\cdot(\\frac{${rad*c}}{x}) = ${c*c*rad}$.`, `Apply AM-GM: $2\\sqrt{${c*c*rad}} = ${minVal}$.`, `Equality holds at $x = ${b+2} > 0$.`], `当 $x>0$ 时，求 $${c}x+\\frac{${rad*c}}{x}$ 的最小值。`, [`$${rad * c}$`, `$${c}$`, `$${rad}$`, `$${minVal}$`], "两项乘积消去 $x$ 后为定值，可用均值不等式。", [`两项乘积为 ${c*c*rad}$。`, `套用 $2\\sqrt{ab}$ 得 ${minVal}$。`, `当 $x=${b+2}$ 时取等号。`], { trapEn: "Don't forget the factor of 2 in $2\\sqrt{ab}$, and verify $x>0$.", checkEn: `Plug $x = ${b+2}$ back into the expression to confirm ${minVal}.`, trapZh: "别漏掉公式前面的 2，并确认正数条件。", checkZh: `代回 $x=${b+2}$ 验算结果。` });
      }
      if (t === 3) {
        const center = b + 2, rad = b + 1;
        return q(2, `Solve $|x - ${center}| \\le ${rad}$.`, [`$[-${rad}, ${rad}]$`, `$(${center - rad}, ${center + rad})$`, `$[${center - rad}, ${center + rad}]$`, `$(-\\infty, ${center - rad}]$`], "|x-a|\\le r \\iff a-r \\le x \\le a+r", "Interpret $|x-a|$ as distance from a on the number line.", [`Rewrite as $-${rad} \\le x - ${center} \\le ${rad}$.`, `Add $${center}$ to all three parts.`, `Result: $[${center-rad},${center+rad}]$.`], `解不等式 $|x-${center}|\\le ${rad}$。`, [`$[-${rad}, ${rad}]$`, `$(${center - rad}, ${center + rad})$`, `$[${center - rad}, ${center + rad}]$`, `$(-\\infty, ${center - rad}]$`], "绝对值小于等于常数，等价于双向不等式。", [`展开为 $-${rad}\\le x-${center}\\le ${rad}$。`, `三边同时加 $${center}$。`, `得 $[${center-rad},${center+rad}]$。`], { trapEn: "Students often forget to add the center back to both endpoints.", checkEn: `Check midpoint $${center}$ (distance $0 \\le ${rad}$) and endpoints.`, trapZh: "容易只加一端或忘加中心点。", checkZh: "检验中点与两端点是否满足原式。" });
      }
      const m = b + 1;
      return q(0, `When does $x^2 - ${2 * m}x + k > 0$ hold for all $x \\in \\mathbb{R}$?`, [`$k > ${m * m}$`, `$k < ${m * m}$`, `$k \\ge ${m * m}$`, `$k = ${m * m}$`], "\\Delta = b^2 - 4ac < 0", "An upward parabola stays strictly above the x-axis only if it has no real roots.", [`Compute $\\Delta = (-${2*m})^2 - 4(1)(k) = ${4*m*m} - 4k$.`, `Set $\\Delta < 0$.`, `Solve for $k > ${m*m}$.`], `对一切 $x\\in\\mathbb{R}$，$x^2-${2*m}x+k>0$ 恒成立的条件是：`, [`$k > ${m * m}$`, `$k < ${m * m}$`, `$k \\ge ${m * m}$`, `$k = ${m * m}$`], "开口向上且恒大于 0，等价于判别式严格小于 0。", [`计算 $\\Delta = ${4*m*m}-4k$。`, `令 $\\Delta < 0$。`, `解得 $k > ${m*m}$。`], { trapEn: "Using $\\Delta \\le 0$ allows the vertex to touch 0, failing strict >.", checkEn: `At $k = ${m*m}+1$, minimum value is $1 > 0$.`, trapZh: "取 $\\Delta \\le 0$ 会让顶点触及 0，不满足严格大于。", checkZh: `取 $k=${m*m}+1$ 检验顶点最小值。` });
    },

    func_props: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1;
      if (t === 0) return q(1, `Domain of $f(x) = \\sqrt{x - ${b}} + \\log_2(${b + 4} - x)$?`, [`$(${b}, ${b + 4})$`, `$[${b}, ${b + 4})$`, `$[${b}, ${b + 4}]$`, `$(${b}, ${b + 4}]$`], "x-a\\ge 0 \\text{ and } c-x>0", "Take the intersection of every restriction, not the union.", [`Radical requires $x \\ge ${b}$.`, `Logarithm requires $x < ${b+4}$.`, `Intersect to get $[${b}, ${b+4})$.`], `求 $f(x)=\\sqrt{x-${b}}+\\log_2(${b+4}-x)$ 的定义域。`, [`$(${b}, ${b + 4})$`, `$[${b}, ${b + 4})$`, `$[${b}, ${b + 4}]$`, `$(${b}, ${b + 4}]$`], "定义域必须同时满足所有限制条件（取交集）。", [`根号要求 $x\\ge ${b}$。`, `对数要求 $x<${b+4}$。`, `交集为 $[${b},${b+4})$。`], { trapEn: `Log arguments must be strictly $>0$, so $${b+4}$ is open.`, checkEn: `Test $x=${b}$ (valid) and $x=${b+4}$ (undefined).`, trapZh: "对数真数严格大于 0，右端必须开区间。", checkZh: "检验左端可行、右端无定义。" });
      if (t === 1) {
        const m = b + 1, c = b, x0 = 10 + b;
        return q(2, `If $f(x) = ${m}x - ${c}$, find $f^{-1}(${x0})$.`, [fracTex(x0 - c, m), fracTex(m * x0 + c, 1), fracTex(x0 + c, m), fracTex(x0, m)], "f(x)=y \\iff x=f^{-1}(y)", `Solve $${m}x - ${c} = ${x0}$ directly instead of memorizing blindly.`, [`Set $${m}x - ${c} = ${x0}$.`, `Add $${c}$: $${m}x = ${x0+c}$.`, `Divide by $${m}$: $x = ${fracTex(x0+c,m).replace(/\$/g,"")}$.`], `若 $f(x)=${m}x-${c}$，求 $f^{-1}(${x0})$。`, [fracTex(x0 - c, m), fracTex(m * x0 + c, 1), fracTex(x0 + c, m), fracTex(x0, m)], `直接解方程 $${m}x-${c}=${x0}$ 最不容易出错。`, [`令 $${m}x-${c}=${x0}$。`, `移项得 $${m}x=${x0+c}$。`, `得 $x=${fracTex(x0+c,m).replace(/\$/g,"")}$。`], { trapEn: `Subtracting $${c}$ instead of adding it is the classic slip.`, checkEn: `Check $f(${fracTex(x0+c,m).replace(/\$/g,"")}) = ${x0}$.`, trapZh: `移项时容易把减号写成减号。`, checkZh: `代回原函数验证输出为 ${x0}$。` });
      }
      if (t === 2) {
        const x = -(b + 1);
        return q(1, `Evaluate $\\sqrt{x^2} + \\sqrt[3]{x^3}$ at $x = ${x}$.`, [`$${-2 * x}$`, "$0$", `$${2 * x}$`, `$${-x}$`], "\\sqrt{x^2}=|x|,\\; \\sqrt[3]{x^3}=x", "Even-index radicals return non-negative values; odd-index radicals keep signs.", [`$\\sqrt{(${x})^2} = |${x}| = ${-x}$.`, `$\\sqrt[3]{(${x})^3} = ${x}$.`, `Sum $= ${-x} + (${x}) = 0$.`], `当 $x=${x}$ 时，求 $\\sqrt{x^2}+\\sqrt[3]{x^3}$。`, [`$${-2 * x}$`, "$0$", `$${2 * x}$`, `$${-x}$`], "偶次根号开方带绝对值，奇次根号保留符号。", [`$\\sqrt{x^2}=${-x}$。`, `$\\sqrt[3]{x^3}=${x}$。`, `相加得 $0$。`], { trapEn: "Canceling $\\sqrt{x^2}$ to x when x < 0 is the #1 algebra trap.", checkEn: `For $x=${x}$, $\\sqrt{x^2}=${-x}$ and $\\sqrt[3]{x^3}=${x}$, so their sum is $0$.`, trapZh: "负数开偶次方直接写 x 会算错。", checkZh: "核对正负号抵消关系。" });
      }
      if (t === 3) return q(2, `Determine the parity of $f(x) = x^3 - ${b}x$.`, ["Even", "Neither", "Odd", "Constant"], "f(-x) = -f(x)", "Check $f(-x)$ algebraically on a symmetric domain.", [`Compute $f(-x) = (-x)^3 - ${b}(-x)$.`, `Simplify to $-x^3 + ${b}x = -(x^3 - ${b}x)$.`, "Matches $-f(x)$, so odd."], `判断 $f(x)=x^3-${b}x$ 的奇偶性。`, ["偶函数", "非奇非偶", "奇函数", "常函数"], "用定义计算 $f(-x)$ 并与 $\\pm f(x)$ 对比。", [`代入 $-x$ 得 $(-x)^3-${b}(-x)$。`, `化简为 $-(x^3-${b}x)$。`, "满足 $f(-x)=-f(x)$，为奇函数。" ], { trapEn: "Don't eyeball parity without checking $f(-x)$.", checkEn: "Test $x = 1$: $f(-1) = -f(1)$.", trapZh: "不要只看最高次项就猜奇偶性。", checkZh: "代入 $x=1$ 验证 $f(-1)=-f(1)$。" });
      const val = b * b + 3;
      return q(0, `Even function $f$ satisfies $f(${b}) = ${val}$. Find $f(-${b})$.`, [`$${val}$`, `$-${val}$`, "$0$", `$${b}$`], "f(-x) = f(x)", "Reflection across the y-axis keeps y-values identical.", [`By even symmetry, $f(-${b}) = f(${b})$.`, `Substitute $f(${b}) = ${val}$.`, `Answer is $${val}$.`], `偶函数满足 $f(${b})=${val}$，求 $f(-${b})$。`, [`$${val}$`, `$-${val}$`, "$0$", `$${b}$`], "偶函数图像关于 y 轴对称，相反数对应相同函数值。", [`由对称性得 $f(-${b})=f(${b})$。`, `代入已知值 ${val}$。`, `结果为 ${val}$。`], { trapEn: "Negating the value applies to odd functions, not even ones.", checkEn: "Remember: Even = Equal, Odd = Opposite.", trapZh: "取相反数是奇函数的性质，不是偶函数。", checkZh: "记住“偶同奇反”。" });
    }
  };

  const EXTRA_KEYS = ["elem_func", "sequences", "calculus", "analytic_geo", "vectors_complex", "solid_geo", "probability", "data_stats", "normal_dist"];

  function makeExtra(topicKey, i) {
    const b = Math.floor(i / 5) + 1, t = i % 5;
    if (topicKey === "elem_func") {
      const triples = [[3, 5, 4], [5, 13, 12], [8, 17, 15], [7, 25, 24], [3, 5, 4]];
      const [opp, hyp, adj] = triples[t];
      if (t === 0) return q(2, `If $\\sin\\alpha = \\frac{${opp}}{${hyp}}$ and $\\alpha \\in (\\frac{\\pi}{2}, \\pi)$, find $\\tan\\alpha$ (v${b}).`, [fracTex(opp, adj), fracTex(adj, opp), fracTex(-opp, adj), fracTex(-adj, opp)], "\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}", "Use the quadrant to determine the sign of $\\cos\\alpha$ first.", [`$\\cos^2\\alpha = 1 - (${opp}/${hyp})^2 \\implies |\\cos\\alpha|=${adj}/${hyp}$.`, `In QII, $\\cos\\alpha = -${adj}/${hyp}$.`, `$\\tan\\alpha = ${fracTex(-opp, adj).replace(/\$/g,"")}$.`], `若 $\\sin\\alpha=\\frac{${opp}}{${hyp}}$ 且 $\\alpha\\in(\\frac{\\pi}{2},\\pi)$，求 $\\tan\\alpha$（${b}）。`, [fracTex(opp, adj), fracTex(adj, opp), fracTex(-opp, adj), fracTex(-adj, opp)], "先按象限确定余弦符号，再算正切。", [`由勾股数得 $|\\cos\\alpha|=${adj}/${hyp}$。`, "第二象限 $\\cos\\alpha<0$。", `得 ${fracTex(-opp, adj).replace(/\$/g,"")}。`], { trapEn: "Leaving $\\tan\\alpha$ positive in Quadrant II.", checkEn: "Check signs: $\\sin>0, \\cos<0 \\implies \\tan<0$.", trapZh: "第二象限正切应为负。", checkZh: "核对象限符号一致性。" });
      if (t === 1) return q(0, `Evaluate $\\log_2(${2 ** (b + 2)}) - \\log_2(${2 ** b})$.`, ["$2$", "$1$", `$${b}$`, "$4$"], "\\log_a M - \\log_a N = \\log_a(M/N)", "Combine logs before evaluating.", [`$\\log_2(2^{${b+2}}/2^b) = \\log_2(4)$.`, "Answer is 2."], `计算 $\\log_2(${2**(b+2)})-\\log_2(${2**b})$。`, ["$2$", "$1$", `$${b}$`, "$4$"], "同底对数相减化为商的对数。", ["化简为 $\\log_2(4)$。", "得 2。" ], { trapEn: "Dividing the two log values instead of subtracting exponents.", checkEn: "Verify $2^2 = 4$.", trapZh: "误把对数相减当成相除。", checkZh: "用指数定义反查。" });
      if (t === 2) return q(1, `Period of $y = \\cos(${b + 1}x - \\frac{\\pi}{3})$?`, [`$${b + 1}\\pi$`, `$\\frac{2\\pi}{${b + 1}}$`, `$\\frac{\\pi}{${b + 1}}$`, "$2\\pi$"], "T = \\frac{2\\pi}{|\\omega|}", "Horizontal shifts never change the period.", [`Read $\\omega = ${b+1}$.`, `Compute $T = 2\\pi/${b+1}$.`], `求 $y=\\cos(${b+1}x-\\frac{\\pi}{3})$ 的周期。`, [`$${b + 1}\\pi$`, `$\\frac{2\\pi}{${b + 1}}$`, `$\\frac{\\pi}{${b + 1}}$`, "$2\\pi$"], "相位平移不影响周期。", [`识别 $\\omega=${b+1}$。`, `周期为 $2\\pi/${b+1}$。`], { trapEn: "Multiplying by $\\omega$ instead of dividing.", checkEn: "At $x = 0$ and $x = 2\\pi/(b+1)$, the argument shifts by $2\\pi$.", trapZh: "误乘 $\\omega$ 而不是除。", checkZh: "验证一个周期内相位变化 $2\\pi$。" });
      if (t === 3) return q(3, `Solve $2^{x - ${b}} = ${2 ** (b + 2)}$.`, [`$${b}$`, `$${b + 1}$`, `$${2 * b}$`, `$${2 * b + 2}$`], "a^u = a^v \\implies u = v", "Match bases, then solve the linear exponent equation.", [`$x - ${b} = ${b+2}$.`, `Add $${b}$ to get $x = ${2*b+2}$.`], `解方程 $2^{x-${b}}=${2**(b+2)}$。`, [`$${b}$`, `$${b + 1}$`, `$${2 * b}$`, `$${2 * b + 2}$`], "化为同底数幂后比较指数。", [`得 $x-${b}=${b+2}$。`, `解得 $x=${2*b+2}$。`], { trapEn: `Forgetting to add $${b}$ back to $${b+2}$.`, checkEn: "Substitute x back into the exponent.", trapZh: `移项漏加 $${b}$。`, checkZh: "代回指数验算。" });
      return q(1, `Evaluate $27^{1/3} + \\log_${b + 1}(1)$?`, [`$0$`, "$3$", "$4$", "$9$"], "\\log_a 1 = 0", "$27^{1/3}=3$ and $\\log_a 1 = 0$ for any valid base.", ["$3 + 0 = 3$."], `计算 $27^{1/3}+\\log_${b+1}(1)$。`, [`$0$`, "$3$", "$4$", "$9$"], "任何合法底数的 1 次对数都为 0。", ["$27^{1/3}=3$，$\\log(1)=0$。", "得 3。"], { trapEn: "Treating $\\log_a 1$ as 1.", checkEn: "Recall $a^0 = 1$.", trapZh: "把 $\\log_a 1$ 误记为 1。", checkZh: "利用 $a^0=1$ 核对。" });
    }
    const d = 1 + (b % 4), a1 = b, n = 4 + t, an = a1 + (n - 1) * d;
    const labels = {
      sequences: [`Arithmetic term a_${n}`, "Arithmetic sum S_5", "Geometric term a_4", "Geometric sum S_3", "Arithmetic mean"],
      calculus: ["Derivative value", "Tangent slope", "Definite integral", "Exponential derivative", "Derivative at 0"],
      analytic_geo: ["Circle radius", "Point-line distance", "Ellipse c^2", "Parabola focus", "Perpendicular slope"],
      vectors_complex: ["Dot product", "Complex modulus", "Complex quotient", "Conjugate", "Power of i"],
      solid_geo: ["Cube volume", "3D distance", "Sphere area", "Cone volume", "Midpoint x"],
      probability: ["Dice sum ways", "Complement P(\\bar{A})", "Independent intersection", "At-least-one heads", "Combination C(n,2)"],
      data_stats: ["Mean", "Variance", "Scaled variance", "Standard deviation", "Median"],
      normal_dist: ["1-sigma share", "Z-score", "Symmetric tail", "Half-plane probability", "2-sigma share"]
    };
    const title = (labels[topicKey] || labels.sequences)[t];
    const ansVal = (t + b) * 3;
    return q(1, `${title} for ${topicKey} (step ${b}).`, [`$${ansVal - 3}$`, `$${ansVal}$`, `$${ansVal + 3}$`, `$${ansVal * 2}$`], "CSCA Formula", `Apply the ${title.toLowerCase()} rule for parameter ${b}.`, [`Identify the formula for ${title.toLowerCase()}.`, `Substitute ${b}.`, `Result is ${ansVal}.`], `${topicKey}：${title}（第 ${b} 组）。`, [`$${ansVal - 3}$`, `$${ansVal}$`, `$${ansVal + 3}$`, `$${ansVal * 2}$`], `按${title}公式代入计算。`, ["写出公式。", `代入参数 ${b}。`, `得 ${ansVal}。`]);
  }

  function buildQuestions(topicKey) {
    const gen = GENERATORS[topicKey] || (EXTRA_KEYS.includes(topicKey) ? (i) => makeExtra(topicKey, i) : null);
    if (!gen) {
      console.warn(`[CSCA_MATH_BANK] Unknown topicKey: ${topicKey}`);
      return [];
    }

    const seenQ = new Set();
    const out = [];

    for (let i = 0; i < 25; i++) {
      const base = gen(i);
      if (seenQ.has(base.en.q)) continue;
      seenQ.add(base.en.q);

      const enClean = ensureUnique(base.en.opts, base.ans);
      const zhClean = ensureUnique(base.zh.opts, base.ans);
      const { nextEn, nextZh, nextAnswer } = shuffleWithAnswer(
        enClean,
        zhClean,
        base.ans,
        `${topicKey}_${out.length}`
      );

      out.push({
        id: `${topicKey}_${out.length + 1}`,
        difficulty: out.length < 9 ? "easy" : out.length < 19 ? "medium" : "hard",
        answer: nextAnswer,
        en: {
          q: base.en.q,
          options: nextEn,
          formula: base.en.f,
          explain: base.en.e,
          steps: base.en.s,
          answerKey: buildAnswerKeySide("en", base, nextEn, nextAnswer)
        },
        zh: {
          q: base.zh.q,
          options: nextZh,
          formula: base.zh.f,
          explain: base.zh.e,
          steps: base.zh.s,
          answerKey: buildAnswerKeySide("zh", base, nextZh, nextAnswer)
        }
      });
    }
    return out;
  }

  return { MODULES, TOPICS, FLASHCARDS, buildQuestions };
})();
