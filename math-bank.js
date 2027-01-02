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

  function normalizeOptKey(opt) {
    return String(opt).replace(/\s+/g, "").toLowerCase();
  }

  function ensureUnique(opts, ansIdx) {
    const used = new Set();
    const candidates = [
      "$0$", "$1$", "$2$", "$3$", "$4$", "$5$", "$6$", "$7$", "$8$", "$9$",
      "$10$", "$11$", "$12$", "$14$", "$15$", "$16$", "$18$", "$20$", "$24$", "$36$",
      "$-1$", "$-2$", "$-3$", "$\\emptyset$", "$\\mathbb{R}$"
    ];

    const out = opts.slice(0, 4);
    const ansVal = out[ansIdx];
    used.add(normalizeOptKey(ansVal));

    let p = 0;
    for (let idx = 0; idx < out.length; idx++) {
      if (idx === ansIdx) continue;
      const key = normalizeOptKey(out[idx]);
      if (!used.has(key)) {
        used.add(key);
        continue;
      }
      while (p < candidates.length && used.has(normalizeOptKey(candidates[p]))) {
        p++;
      }
      if (p < candidates.length) {
        out[idx] = candidates[p];
        used.add(normalizeOptKey(candidates[p]));
        p++;
      } else {
        const fallback = `$${idx + 17}$`;
        out[idx] = fallback;
        used.add(normalizeOptKey(fallback));
      }
    }
    return out;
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

  function svgDataUri(svg) {
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
  }

  function circleDiagram(cx, cy, r) {
    return svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="280" height="156" viewBox="0 0 280 156">
        <rect width="280" height="156" rx="10" fill="#0b1220"/>
        <line x1="20" y1="78" x2="260" y2="78" stroke="#334155" stroke-width="1.5"/>
        <line x1="140" y1="12" x2="140" y2="144" stroke="#334155" stroke-width="1.5"/>
        <circle cx="140" cy="78" r="44" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2.2"/>
        <line x1="140" y1="78" x2="184" y2="78" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="140" cy="78" r="3.2" fill="#f8fafc"/>
        <text x="148" y="66" fill="#e2e8f0" font-size="11" font-family="sans-serif">(${cx}, ${cy})</text>
        <text x="156" y="95" fill="#fbbf24" font-size="11" font-family="sans-serif">r = ${r}</text>
      </svg>
    `);
  }

  function tangentDiagram(label) {
    return svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="280" height="156" viewBox="0 0 280 156">
        <rect width="280" height="156" rx="10" fill="#0b1220"/>
        <line x1="20" y1="126" x2="260" y2="126" stroke="#334155" stroke-width="1.5"/>
        <line x1="56" y1="14" x2="56" y2="142" stroke="#334155" stroke-width="1.5"/>
        <path d="M 56 126 Q 130 112 228 24" fill="none" stroke="#38bdf8" stroke-width="2.3"/>
        <line x1="92" y1="114" x2="232" y2="44" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 3"/>
        <circle cx="162" cy="79" r="3.8" fill="#f8fafc"/>
        <text x="172" y="74" fill="#fde68a" font-size="11" font-family="sans-serif">${label}</text>
      </svg>
    `);
  }

  function solid3DDiagram(label) {
    return svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="280" height="156" viewBox="0 0 280 156">
        <rect width="280" height="156" rx="10" fill="#0b1220"/>
        <polygon points="88,42 152,24 202,42 138,60" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.8"/>
        <polygon points="88,42 138,60 138,124 88,106" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-width="1.8"/>
        <polygon points="138,60 202,42 202,106 138,124" fill="rgba(14,165,233,0.18)" stroke="#38bdf8" stroke-width="1.8"/>
        <text x="144" y="144" fill="#e2e8f0" font-size="11" font-family="sans-serif">${label}</text>
      </svg>
    `);
  }

  function vectorDiagram(uLabel, vLabel) {
    return svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="280" height="156" viewBox="0 0 280 156">
        <rect width="280" height="156" rx="10" fill="#0b1220"/>
        <line x1="56" y1="114" x2="210" y2="114" stroke="#38bdf8" stroke-width="2.4"/>
        <polygon points="210,114 200,109 200,119" fill="#38bdf8"/>
        <line x1="56" y1="114" x2="170" y2="38" stroke="#fbbf24" stroke-width="2.4"/>
        <polygon points="170,38 159,40 165,49" fill="#fbbf24"/>
        <text x="192" y="133" fill="#7dd3fc" font-size="11" font-family="sans-serif">${uLabel}</text>
        <text x="176" y="34" fill="#fde68a" font-size="11" font-family="sans-serif">${vLabel}</text>
      </svg>
    `);
  }

  function q(ans, qEn, optsEn, f, eEn, sEn, qZh, optsZh, eZh, sZh, meta = {}, diagram = null) {
    return {
      ans,
      meta,
      diagram,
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
        return q(1, `Let $A = \\{${a}, ${b}, ${c}\\}$ and $B = \\{${b}, ${c}, ${c + 2}\\}$. Find $A \\cap B$.`, ["$\\emptyset$", `$\\{${b}, ${c}\\}$`, `$\\{${a}\\}$`, `$\\{${a}, ${b}, ${c}, ${c + 2}\\}$`], "A \\cap B = \\{x \\mid x\\in A \\text{ and } x\\in B\\}", "Intersection keeps only elements present in both sets.", [`List $A = \\{${a},${b},${c}\\}$ and $B = \\{${b},${c},${c+2}\\}$.`, `Shared elements are $${b}$ and $${c}$.`, `Write $\\{${b},${c}\\}$.`], `设 $A=\\{${a},${b},${c}\\}$，$B=\\{${b},${c},${c+2}\\}$，求 $A\\cap B$。`, ["$\\emptyset$", `$\\{${b}, ${c}\\}$`, `$\\{${a}\\}$`, `$\\{${a}, ${b}, ${c}, ${c + 2}\\}$`], "交集只保留同时属于两个集合的元素。", [`写出 $A$ 与 $B$ 的元素。`, `共有元素为 $${b}$ 与 $${c}$。`, `得 $\\{${b},${c}\\}$。`], { trapEn: "Don't confuse $\\cap$ with $\\cup$.", trapZh: "不要把交集与并集混淆。" });
      }
      if (t === 1) {
        const r1 = base, r2 = base + 2, lo = base + 1, hi = base + 4;
        return q(0, `Let $M = \\{x \\mid x^2 - ${r1 + r2}x + ${r1 * r2} < 0\\}$ and $N = \\{x \\mid ${lo} \\le x \\le ${hi}\\}$. Find $M \\cap N$.`, [`$[${lo}, ${r2})$`, `$(${r1}, ${hi}]$`, `$(${r1}, ${r2})$`, `$[${lo}, ${hi}]$`], "(x-r_1)(x-r_2)<0 \\iff r_1<x<r_2", "Solve the inequality for $M$, then intersect with $N$.", [`$M=(${r1},${r2})$.`, `Intersect with $[${lo},${hi}]$.`, `Overlap is $[${lo},${r2})$.`], `设 $M=\\{x\\mid x^2-${r1+r2}x+${r1*r2}<0\\}$，$N=\\{x\\mid ${lo}\\le x\\le ${hi}\\}$，求 $M\\cap N$。`, [`$[${lo}, ${r2})$`, `$(${r1}, ${hi}]$`, `$(${r1}, ${r2})$`, `$[${lo}, ${hi}]$`], "先解出 $M$ 再与 $N$ 取交集。", [`$M=(${r1},${r2})$。`, `与 $[${lo},${hi}]$ 求交。`, `得 $[${lo},${r2})$。`], { trapEn: `Check brackets: $${lo}$ is included, $${r2}$ is excluded.`, trapZh: `注意端点开闭：$${lo}$ 闭、$${r2}$ 开。` });
      }
      if (t === 2) {
        const n = 3 + base, total = 2 ** n;
        return q(2, `How many proper subsets does a set with $${n}$ elements have?`, [`$${total}$`, `$${2 * n}$`, `$${total - 1}$`, `$${n * n}$`], "2^n - 1", "Subtract the set itself from $2^n$.", [`$2^{${n}}=${total}$.`, `Subtract $1$.`, `Result: ${total-1}.`], `含 $${n}$ 个元素的集合有多少个真子集？`, [`$${total}$`, `$${2 * n}$`, `$${total - 1}$`, `$${n * n}$`], "总子集数减 1。", [`$2^{${n}}=${total}$。`, `减去自身 1 个。`, `得 ${total-1}。`], { trapEn: "Don't forget to subtract 1 for proper subsets.", trapZh: "真子集需去掉集合本身。" });
      }
      if (t === 3) {
        const a = 8 + base, b = 6 + base, inter = 1 + (base % 3), u = a + b - inter;
        return q(3, `Given $|A|=${a}$, $|B|=${b}$, and $|A\\cap B|=${inter}$, find $|A\\cup B|$.`, [`$${a + b}$`, `$${inter}$`, `$${a - inter}$`, `$${u}$`], "|A\\cup B|=|A|+|B|-|A\\cap B|", "Inclusion-exclusion avoids double counting.", [`$${a}+${b}=${a+b}$.`, `Subtract $${inter}$.`, `Result: ${u}.`], `若 $|A|=${a}$，$|B|=${b}$，$|A\\cap B|=${inter}$，求 $|A\\cup B|$。`, [`$${a + b}$`, `$${inter}$`, `$${a - inter}$`, `$${u}$`], "容斥原理减去重复交集。", [`相加得 ${a+b}$。`, `减去 ${inter}。`, `得 ${u}$。`]);
      }
      const cut = base + 3;
      return q(1, `If $U = \\mathbb{R}$ and $A = (-\\infty, ${cut}]$, find $\\complement_U A$.`, [`$(-\\infty, ${cut})$`, `$(${cut}, +\\infty)$`, `$[${cut}, +\\infty)$`, "$\\emptyset$"], "\\complement_U A = U \\setminus A", "Complement flips both direction and bracket.", [`$A$ includes $${cut}$.`, `Exclude $${cut}$ in complement.`, `Result: (${cut},+\\infty).`], `全集 $U=\\mathbb{R}$，$A=(-\\infty,${cut}]$，求 $\\complement_U A$。`, [`$(-\\infty, ${cut})$`, `$(${cut}, +\\infty)$`, `$[${cut}, +\\infty)$`, "$\\emptyset$"], "补集反向且端点开闭反转。", [`$A$ 含 ${cut}$。`, `补集不含 ${cut}$。`, `得 (${cut},+\\infty)。`]);
    },

    inequalities: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1;
      if (t === 0) {
        const r1 = b, r2 = b + 3;
        return q(0, `Solve $x^2 - ${r1 + r2}x + ${r1 * r2} < 0$.`, [`$(${r1}, ${r2})$`, `$(-\\infty,${r1})\\cup(${r2},\\infty)$`, `$[${r1},${r2}]$`, `$(-${r2},-${r1})$`], "(x-r_1)(x-r_2)<0", "Upward parabola is below 0 between roots.", [`Roots: $${r1}, ${r2}$.`, `Strict $<$ gives open interval.`], `解不等式 $x^2-${r1+r2}x+${r1*r2}<0$。`, [`$(${r1}, ${r2})$`, `$(-\\infty,${r1})\\cup(${r2},\\infty)$`, `$[${r1},${r2}]$`, `$(-${r2},-${r1})$`], "开口向上取两根之间。", [`两根为 ${r1}, ${r2}$。`, `得开区间 (${r1},${r2})。`]);
      }
      if (t === 1) {
        const num = b + 2, den = b;
        return q(1, `Solve $\\frac{x - ${num}}{x + ${den}} \\ge 0$.`, [`$[-${den}, ${num}]$`, `$(-\\infty, -${den}) \\cup [${num}, +\\infty)$`, `$(-${den}, ${num}]$`, `$[-${den}, ${num})$`], "Q(x)\\ne 0", `Exclude denominator root $-${den}$.`, [`$(x-${num})(x+${den})\\ge 0$.`, `Remove $x=-${den}$.`], `解分式不等式 $\\frac{x-${num}}{x+${den}}\\ge 0$。`, [`$[-${den}, ${num}]$`, `$(-\\infty, -${den}) \\cup [${num}, +\\infty)$`, `$(-${den}, ${num}]$`, `$[-${den}, ${num})$`], `分母不为 0，排除 $-${den}$。`, [`等价整式不等式。`, `挖去 $-${den}$。`]);
      }
      if (t === 2) {
        const c = b + 1, rad = (b + 2) ** 2, minVal = 2 * c * (b + 2);
        return q(3, `For $x > 0$, find the minimum value of $${c}x + \\frac{${rad * c}}{x}$.`, [`$${rad * c}$`, `$${c}$`, `$${rad}$`, `$${minVal}$`], "2\\sqrt{ab}", "Product is constant, so AM-GM applies.", [`$2\\sqrt{${c*c*rad}}=${minVal}$.`], `当 $x>0$ 时，求 $${c}x+\\frac{${rad*c}}{x}$ 的最小值。`, [`$${rad * c}$`, `$${c}$`, `$${rad}$`, `$${minVal}$`], "均值不等式求最小值。", [`$2\\sqrt{${c*c*rad}}=${minVal}$。`]);
      }
      if (t === 3) {
        const center = b + 2, rad = b + 1;
        return q(2, `Solve $|x - ${center}| \\le ${rad}$.`, [`$[-${rad}, ${rad}]$`, `$(${center - rad}, ${center + rad})$`, `$[${center - rad}, ${center + rad}]$`, `$(-\\infty, ${center - rad}]$`], "-r\\le x-a\\le r", "Add center to both sides.", [`$${center-rad}\\le x\\le ${center+rad}$.`], `解不等式 $|x-${center}|\\le ${rad}$。`, [`$[-${rad}, ${rad}]$`, `$(${center - rad}, ${center + rad})$`, `$[${center - rad}, ${center + rad}]$`, `$(-\\infty, ${center - rad}]$`], "双向不等式加中心点。", [`得 [${center-rad},${center+rad}]。`]);
      }
      const m = b + 1;
      return q(0, `When does $x^2 - ${2 * m}x + k > 0$ hold for all $x \\in \\mathbb{R}$?`, [`$k > ${m * m}$`, `$k < ${m * m}$`, `$k \\ge ${m * m}$`, `$k = ${m * m}$`], "\\Delta = b^2 - 4ac < 0", "No real roots requires $\\Delta < 0$.", [`$4(${m})^2 - 4k < 0 \\implies k > ${m*m}$.`], `对一切 $x\\in\\mathbb{R}$，$x^2-${2*m}x+k>0$ 恒成立的条件是：`, [`$k > ${m * m}$`, `$k < ${m * m}$`, `$k \\ge ${m * m}$`, `$k = ${m * m}$`], "判别式严格小于 0。", [`得 $k > ${m*m}$。`]);
    },

    func_props: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1;
      if (t === 0) return q(1, `Find the domain of $f(x) = \\sqrt{x - ${b}} + \\log_2(${b + 4} - x)$.`, [`$(${b}, ${b + 4})$`, `$[${b}, ${b + 4})$`, `$[${b}, ${b + 4}]$`, `$(${b}, ${b + 4}]$`], "x-a\\ge 0,\\; c-x>0", "Intersect radical and log conditions.", [`$x\\ge ${b}$ and $x<${b+4}$.`], `求 $f(x)=\\sqrt{x-${b}}+\\log_2(${b+4}-x)$ 的定义域。`, [`$(${b}, ${b + 4})$`, `$[${b}, ${b + 4})$`, `$[${b}, ${b + 4}]$`, `$(${b}, ${b + 4}]$`], "根号非负且真数大于 0。", [`得 $[${b},${b+4})$。`]);
      if (t === 1) {
        const m = b + 1, c = b, x0 = 10 + b;
        return q(2, `If $f(x) = ${m}x - ${c}$, find $f^{-1}(${x0})$.`, [fracTex(x0 - c, m), fracTex(m * x0 + c, 1), fracTex(x0 + c, m), fracTex(x0, m)], "f(x)=y \\iff x=f^{-1}(y)", `Solve $${m}x-${c}=${x0}$.`, [`$x=${fracTex(x0+c,m).replace(/\$/g,"")}$.`], `若 $f(x)=${m}x-${c}$，求 $f^{-1}(${x0})$。`, [fracTex(x0 - c, m), fracTex(m * x0 + c, 1), fracTex(x0 + c, m), fracTex(x0, m)], "反解方程得反函数值。", [`得 ${fracTex(x0+c,m).replace(/\$/g,"")}。`]);
      }
      if (t === 2) {
        const x = -(b + 1);
        return q(1, `Evaluate $\\sqrt{x^2} + \\sqrt[3]{x^3}$ at $x = ${x}$.`, [`$${-2 * x}$`, "$0$", `$${2 * x}$`, `$${-x}$`], "\\sqrt{x^2}=|x|,\\; \\sqrt[3]{x^3}=x", "Even root gives $|x|$; odd root keeps sign.", [`$|-x|+x = ${-x}+(${x}) = 0$.`], `当 $x=${x}$ 时，求 $\\sqrt{x^2}+\\sqrt[3]{x^3}$。`, [`$${-2 * x}$`, "$0$", `$${2 * x}$`, `$${-x}$`], "偶次根号带绝对值，奇次保号。", [`相加得 $0$。`]);
      }
      if (t === 3) return q(2, `Determine the parity of $f(x) = x^3 - ${b}x$.`, ["Even", "Neither", "Odd", "Constant"], "f(-x)=-f(x)", "Odd powers satisfy $f(-x)=-f(x)$.", [`$f(-x)=-x^3+${b}x=-f(x)$.`], `判断 $f(x)=x^3-${b}x$ 的奇偶性。`, ["偶函数", "非奇非偶", "奇函数", "常函数"], "满足 $f(-x)=-f(x)$。", [`为奇函数。`]);
      const val = b * b + 3;
      return q(0, `Even function $f$ satisfies $f(${b}) = ${val}$. Find $f(-${b})$.`, [`$${val}$`, `$-${val}$`, "$0$", `$${b}$`], "f(-x)=f(x)", "Even symmetry preserves values.", [`$f(-${b})=f(${b})=${val}$.`], `偶函数满足 $f(${b})=${val}$，求 $f(-${b})$。`, [`$${val}$`, `$-${val}$`, "$0$", `$${b}$`], "偶函数对称性。", [`得 ${val}$。`]);
    },

    elem_func: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1;
      const triples = [[3, 5, 4], [5, 13, 12], [8, 17, 15], [7, 25, 24], [3, 5, 4]];
      const [opp, hyp, adj] = triples[t];
      if (t === 0) return q(2, `If $\\sin\\alpha = \\frac{${opp}}{${hyp}}$ and $\\alpha \\in (\\frac{\\pi}{2}, \\pi)$, find $\\tan\\alpha$.`, [fracTex(opp, adj), fracTex(adj, opp), fracTex(-opp, adj), fracTex(-adj, opp)], "\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}", "Quadrant II cosine is negative.", [`$\\cos\\alpha=-${adj}/${hyp}$.`, `$\\tan\\alpha=${fracTex(-opp,adj).replace(/\$/g,"")}$.`], `若 $\\sin\\alpha=\\frac{${opp}}{${hyp}}$ 且 $\\alpha\\in(\\frac{\\pi}{2},\\pi)$，求 $\\tan\\alpha$。`, [fracTex(opp, adj), fracTex(adj, opp), fracTex(-opp, adj), fracTex(-adj, opp)], "第二象限余弦为负。", [`得 ${fracTex(-opp,adj).replace(/\$/g,"")}。`]);
      if (t === 1) return q(0, `Evaluate $\\log_2(${2 ** (b + 2)}) - \\log_2(${2 ** b})$.`, ["$2$", "$1$", `$${b}$`, "$4$"], "\\log_2(M/N)", "Subtract exponents.", [`$\\log_2(4)=2$.`], `计算 $\\log_2(${2**(b+2)})-\\log_2(${2**b})$。`, ["$2$", "$1$", `$${b}$`, "$4$"], "同底对数相减。", [`得 $2$。`]);
      if (t === 2) return q(1, `Find the period of $y = \\cos(${b + 1}x - \\frac{\\pi}{3})$.`, [`$${b + 1}\\pi$`, `$\\frac{2\\pi}{${b + 1}}$`, `$\\frac{\\pi}{${b + 1}}$`, "$2\\pi$"], "T=\\frac{2\\pi}{|\\omega|}", "Shift does not change period.", [`$T=2\\pi/${b+1}$.`], `求 $y=\\cos(${b+1}x-\\frac{\\pi}{3})$ 的周期。`, [`$${b + 1}\\pi$`, `$\\frac{2\\pi}{${b + 1}}$`, `$\\frac{\\pi}{${b + 1}}$`, "$2\\pi$"], "平移不影响周期。", [`得 $2\\pi/${b+1}$。`]);
      if (t === 3) return q(3, `Solve $2^{x - ${b}} = ${2 ** (b + 2)}$.`, [`$${b}$`, `$${b + 1}$`, `$${2 * b}$`, `$${2 * b + 2}$`], "a^u=a^v \\implies u=v", "Equate exponents.", [`$x-${b}=${b+2}\\implies x=${2*b+2}$.`], `解方程 $2^{x-${b}}=${2**(b+2)}$。`, [`$${b}$`, `$${b + 1}$`, `$${2 * b}$`, `$${2 * b + 2}$`], "同底数幂比较指数。", [`得 $x=${2*b+2}$。`]);
      return q(1, `Evaluate $27^{1/3} + \\log_${b + 1}(1)$.`, [`$0$`, "$3$", "$4$", "$9$"], "\\log_a 1 = 0", "$3 + 0 = 3$.", [`$27^{1/3}=3$.`], `计算 $27^{1/3}+\\log_${b+1}(1)$。`, [`$0$`, "$3$", "$4$", "$9$"], "对数 1 为 0。", [`得 $3$。`]);
    },

    sequences: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1;
      const d = 1 + (b % 4), a1 = b, n = 4 + t, an = a1 + (n - 1) * d;
      if (t === 0) return q(1, `Arithmetic sequence: $a_1=${a1}, d=${d}$. Find $a_${n}$.`, [`$${an - d}$`, `$${an}$`, `$${an + d}$`, `$${a1 * n}$`], "a_n=a_1+(n-1)d", "General term formula.", [`$${a1}+${n-1}(${d})=${an}$.`], `等差数列 $a_1=${a1}, d=${d}$，求 $a_${n}$。`, [`$${an - d}$`, `$${an}$`, `$${an + d}$`, `$${a1 * n}$`], "等差通项公式。", [`得 ${an}$。`]);
      if (t === 1) {
        const s5 = 5 * a1 + 10 * d;
        return q(0, `Arithmetic sequence: $a_1=${a1}, d=${d}$. Find $S_5$.`, [`$${s5}$`, `$${s5 + d}$`, `$${5 * a1}$`, `$${10 * d}$`], "S_5=5a_1+10d", "Sum of first 5 terms.", [`$5(${a1})+10(${d})=${s5}$.`], `等差数列 $a_1=${a1}, d=${d}$，求 $S_5$。`, [`$${s5}$`, `$${s5 + d}$`, `$${5 * a1}$`, `$${10 * d}$`], "前 5 项和。", [`得 ${s5}$。`]);
      }
      if (t === 2) return q(2, `Geometric sequence: $a_1=${a1}, q=2$. Find $a_4$.`, [`$${a1 * 4}$`, `$${a1 * 16}$`, `$${a1 * 8}$`, `$${a1 * 2}$`], "a_n=a_1 q^{n-1}", "Multiply by $2^3$.", [`$${a1}\\times 8=${a1*8}$.`], `等比数列 $a_1=${a1}, q=2$，求 $a_4$。`, [`$${a1 * 4}$`, `$${a1 * 16}$`, `$${a1 * 8}$`, `$${a1 * 2}$`], "等比通项。", [`得 ${a1*8}$。`]);
      if (t === 3) return q(1, `Geometric sequence: $a_1=${a1}, q=2$. Find $S_3$.`, [`$${a1 * 3}$`, `$${a1 * 7}$`, `$${a1 * 8}$`, `$${a1 * 15}$`], "S_3=7a_1", "$1+2+4=7$.", [`$${a1}\\times 7=${a1*7}$.`], `等比数列 $a_1=${a1}, q=2$，求 $S_3$。`, [`$${a1 * 3}$`, `$${a1 * 7}$`, `$${a1 * 8}$`, `$${a1 * 15}$`], "前 3 项和。", [`得 ${a1*7}$。`]);
      return q(0, `Arithmetic mean of $a_2$ and $a_6$ for $a_1=${a1}, d=${d}$.`, [`$${a1 + 3 * d}$`, `$${a1 + 2 * d}$`, `$${a1 + 4 * d}$`, `$${2 * (a1 + 3 * d)}$`], "\\frac{a_2+a_6}{2}=a_4", "Equal index sum.", [`$a_4=${a1+3*d}$.`], `等差数列 $a_1=${a1}, d=${d}$，$a_2$ 与 $a_6$ 的等差中项是？`, [`$${a1 + 3 * d}$`, `$${a1 + 2 * d}$`, `$${a1 + 4 * d}$`, `$${2 * (a1 + 3 * d)}$`], "等差中项。", [`得 ${a1+3*d}$。`]);
    },

    calculus: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, x0 = 1 + (b % 3), a = b + 1;
      if (t === 0) return q(1, `For $f(x) = ${a}x^2 + 3x$, find $f'(${x0})$.`, [`$${2 * a * x0}$`, `$${2 * a * x0 + 3}$`, `$${a * x0}$`, `$${2 * a}$`], "f'(x)=2ax+3", "Differentiate then substitute.", [`$2(${a})(${x0})+3=${2*a*x0+3}$.`], `设 $f(x)=${a}x^2+3x$，求 $f'(${x0})$。`, [`$${2 * a * x0}$`, `$${2 * a * x0 + 3}$`, `$${a * x0}$`, `$${2 * a}$`], "求导后代入。", [`得 ${2*a*x0+3}$。`], {}, tangentDiagram(`x0=${x0}`));
      if (t === 1) return q(0, `Find the tangent slope of $y = x^3$ at $x = ${x0}$.`, [`$${3 * x0 * x0}$`, `$${x0 * x0}$`, `$${x0 ** 3}$`, `$${2 * x0}$`], "k=3x_0^2", "Derivative at $x_0$.", [`$3(${x0})^2=${3*x0*x0}$.`], `求 $y=x^3$ 在 $x=${x0}$ 处的切线斜率。`, [`$${3 * x0 * x0}$`, `$${x0 * x0}$`, `$${x0 ** 3}$`, `$${2 * x0}$`], "导数即斜率。", [`得 ${3*x0*x0}$。`], {}, tangentDiagram(`k=${3*x0*x0}`));
      if (t === 2) return q(2, `Evaluate $\\int_0^{${a}} 2x\\,dx$.`, [`$${a}$`, `$${2 * a}$`, `$${a * a}$`, `$${a * a + 1}$`], "\\int_0^a 2x\\,dx=a^2", "Fundamental theorem of calculus.", [`$[x^2]_0^{${a}}=${a*a}$.`], `计算 $\\int_0^{${a}} 2x\\,dx$。`, [`$${a}$`, `$${2 * a}$`, `$${a * a}$`, `$${a * a + 1}$`], "定积分计算。", [`得 ${a*a}$。`]);
      if (t === 3) return q(1, `For $f(x) = e^{${a}x}$, find $f'(1)$.`, [`$e^{${a}}$`, `$${a}e^{${a}}$`, `$${a}e^{${a}x}$`, `$\\frac{1}{${a}}e^{${a}}$`], "(e^{kx})'=ke^{kx}", "Apply chain rule, then set $x=1$.", [`$f'(x)=${a}e^{${a}x}$.`, `At $x=1$: $${a}e^{${a}}$.`], `设 $f(x)=e^{${a}x}$，求 $f'(1)$。`, [`$e^{${a}}$`, `$${a}e^{${a}}$`, `$${a}e^{${a}x}$`, `$\\frac{1}{${a}}e^{${a}}$`], "复合函数求导后代入 $x=1$。", [`得 ${a}e^{${a}}$。`]);
      return q(0, `Evaluate the derivative of $f(x) = \\cos(${b}x)$ at $x = 0$.`, ["$0$", `$${b}$`, `$-${b}$`, "$1$"], "f'(x)=-b\\sin(bx)", "Sine of 0 is 0.", [`$-${b}\\sin(0)=0$.`], `求 $f(x)=\\cos(${b}x)$ 在 $x=0$ 处的导数。`, ["$0$", `$${b}$`, `$-${b}$`, "$1$"], "求导代入 0。", [`得 $0$。`]);
    },

    analytic_geo: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, r = b + 1;
      if (t === 0) return q(1, `Find the radius of $(x - ${b})^2 + (y + ${b})^2 = ${r * r}$.`, [`$${r * r}$`, `$${r}$`, `$${2 * r}$`, "$1$"], "(x-h)^2+(y-k)^2=r^2", "Square root of RHS.", [`$r=\\sqrt{${r*r}}=${r}$.`], `求圆 $(x-${b})^2+(y+${b})^2=${r*r}$ 的半径。`, [`$${r * r}$`, `$${r}$`, `$${2 * r}$`, "$1$"], "右端开平方得半径。", [`得 $r=${r}$。`], {}, circleDiagram(b, -b, r));
      if (t === 1) return q(0, `Find the distance from $(0,0)$ to $3x + 4y - ${5 * r} = 0$.`, [`$${r}$`, `$${5 * r}$`, `$${r + 1}$`, "$0$"], "d=\\frac{|C|}{\\sqrt{3^2+4^2}}", "Divide by 5.", [`$${5*r}/5=${r}$.`], `求原点到直线 $3x+4y-${5*r}=0$ 的距离。`, [`$${r}$`, `$${5 * r}$`, `$${r + 1}$`, "$0$"], "点线距离公式。", [`得 $d=${r}$。`]);
      if (t === 2) return q(2, `For the ellipse $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$, find $c^2$.`, ["$41$", "$25$", "$9$", "$16$"], "c^2=a^2-b^2", "Subtract $b^2$ from $a^2$.", [`$25-16=9$.`], `椭圆 $\\frac{x^2}{25}+\\frac{y^2}{16}=1$ 中 $c^2$ 为：`, ["$41$", "$25$", "$9$", "$16$"], "焦距平方关系。", [`得 $9$。`]);
      if (t === 3) return q(1, `Find the focus of the parabola $y^2 = ${4 * r}x$.`, [`$(0, ${r})$`, `$(${r}, 0)$`, `$(-${r}, 0)$`, `$(${2 * r}, 0)$`], "y^2=2px \\implies F(\\frac{p}{2},0)", "Focus lies on positive x-axis.", [`$p/2=${r}$.`], `求抛物线 $y^2=${4*r}x$ 的焦点坐标。`, [`$(0, ${r})$`, `$(${r}, 0)$`, `$(-${r}, 0)$`, `$(${2 * r}, 0)$`], "焦点在正半轴。", [`得 (${r},0)。`]);
      return q(1, `Find the slope perpendicular to $y = ${r}x + 1$.`, [`$${r}$`, `$-\\frac{1}{${r}}$`, `$\\frac{1}{${r}}$`, `$-${r}$`], "m_1 m_2 = -1", "Negative reciprocal.", [`$m_2=-1/${r}$.`], `与直线 $y=${r}x+1$ 垂直的直线斜率是？`, [`$${r}$`, `$-\\frac{1}{${r}}$`, `$\\frac{1}{${r}}$`, `$-${r}$`], "垂直斜率乘积为 -1。", [`得 -1/${r}。`]);
    },

    vectors_complex: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, a = b;
      if (t === 0) return q(1, `Find the dot product of $\\vec{u}=(${a},${b})$ and $\\vec{v}=(2,-1)$.`, [`$${2 * a + b}$`, `$${2 * a - b}$`, `$${a - b}$`, "$0$"], "x_1x_2+y_1y_2", "Component product sum.", [`$2(${a})-${b}=${2*a-b}$.`], `求 $\\vec{u}=(${a},${b})$ 与 $\\vec{v}=(2,-1)$ 的数量积。`, [`$${2 * a + b}$`, `$${2 * a - b}$`, `$${a - b}$`, "$0$"], "数量积公式。", [`得 ${2*a-b}$。`], {}, vectorDiagram(`u=(${a},${b})`, "v=(2,-1)"));
      if (t === 1) return q(0, `Find the modulus of $${3 * b} + ${4 * b}i$.`, [`$${5 * b}$`, `$${7 * b}$`, `$${b}$`, `$${12 * b}$`], "\\sqrt{a^2+b^2}", "Scaled 3-4-5 triple.", [`$5\\cdot ${b}=${5*b}$.`], `求复数 $${3*b}+${4*b}i$ 的模。`, [`$${5 * b}$`, `$${7 * b}$`, `$${b}$`, `$${12 * b}$`], "复数模长。", [`得 ${5*b}$。`]);
      if (t === 2) return q(2, `Simplify $\\frac{1 + i}{1 - i}$.`, ["$-1$", "$-i$", "$i$", "$1$"], "\\frac{(1+i)^2}{2}=i", "Multiply numerator and denominator by $1+i$.", [`$(2i)/2=i$.`], `化简 $\\frac{1+i}{1-i}$。`, ["$-1$", "$-i$", "$i$", "$1$"], "分子分母同乘共轭。", [`得 $i$。`]);
      if (t === 3) return q(1, `Find the conjugate of $z = ${a} - ${b + 1}i$.`, [`$${a}-${b+1}i$`, `$${a}+${b+1}i$`, `$-${a}+${b+1}i$`, `$${b+1}-${a}i$`], "\\overline{a+bi}=a-bi", "Flip imaginary sign.", [`$\\bar{z}=${a}+${b+1}i$.`], `求复数 $z=${a}-${b+1}i$ 的共轭复数。`, [`$${a}-${b+1}i$`, `$${a}+${b+1}i$`, `$-${a}+${b+1}i$`, `$${b+1}-${a}i$`], "虚部取相反数。", [`得 ${a}+${b+1}i$。`]);
      return q(0, `Evaluate $i^{${4 * b}}$.`, ["$1$", "$-1$", "$i$", "$-i$"], "i^4=1", "Powers of $i$ cycle every 4.", [`$(i^4)^{${b}}=1$.`], `计算 $i^{${4*b}}$。`, ["$1$", "$-1$", "$i$", "$-i$"], "虚数单位周期为 4。", [`得 $1$。`]);
    },

    solid_geo: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, s = b + 1;
      if (t === 0) return q(1, `Find the volume of a cube with edge $${s}$.`, [`$${6 * s * s}$`, `$${s ** 3}$`, `$${s * s}$`, `$${4 * s}$`], "V=s^3", "Cube edge cubed.", [`$${s}^3=${s**3}$.`], `棱长为 $${s}$ 的正方体体积是？`, [`$${6 * s * s}$`, `$${s ** 3}$`, `$${s * s}$`, `$${4 * s}$`], "正方体体积。", [`得 ${s**3}$。`], {}, solid3DDiagram(`edge = ${s}`));
      if (t === 1) return q(0, `Find the distance from $(0,0,0)$ to $(${b},${2 * b},${2 * b})$.`, [`$${3 * b}$`, `$${5 * b}$`, `$${9 * b}$`, `$${b}$`], "\\sqrt{x^2+y^2+z^2}", "3D Euclidean distance.", [`$\\sqrt{9b^2}=3b$.`], `求原点到 $(${b},${2*b},${2*b})$ 的距离。`, [`$${3 * b}$`, `$${5 * b}$`, `$${9 * b}$`, `$${b}$`], "空间距离公式。", [`得 ${3*b}$。`], {}, solid3DDiagram(`d = ${3*b}`));
      if (t === 2) return q(2, `Find the surface area of a sphere with radius $${s}$.`, [`$2\\pi ${s}$`, `$\\frac{4}{3}\\pi ${s ** 3}$`, `$${4 * s * s}\\pi$`, `$${s * s}\\pi$`], "S=4\\pi r^2", "Sphere surface area.", [`$4\\pi(${s})^2=${4*s*s}\\pi$.`], `半径为 $${s}$ 的球表面积是？`, [`$2\\pi ${s}$`, `$\\frac{4}{3}\\pi ${s ** 3}$`, `$${4 * s * s}\\pi$`, `$${s * s}\\pi$`], "球表面积公式。", [`得 ${4*s*s}\\pi$。`]);
      if (t === 3) return q(1, `Find the volume of a cone with base area $9\\pi$ and height $${s}$.`, [`$${9 * s}\\pi$`, `$${3 * s}\\pi$`, `$${18 * s}\\pi$`, "$9\\pi$"], "V=\\frac{1}{3}Sh", "One-third of prism volume.", [`$\\frac{1}{3}(9\\pi)(${s})=${3*s}\\pi$.`], `底面积 $9\\pi$、高 $${s}$ 的圆锥体积是？`, [`$${9 * s}\\pi$`, `$${3 * s}\\pi$`, `$${18 * s}\\pi$`, "$9\\pi$"], "圆锥体积公式。", [`得 ${3*s}\\pi$。`]);
      return q(0, `Find the midpoint x-coordinate of $(${b},0,0)$ and $(${b + 4},2,2)$.`, [`$${b + 2}$`, `$${2 * b + 4}$`, `$${b}$`, `$${b + 4}$`], "\\frac{x_1+x_2}{2}", "Average x-coordinates.", [`$(${2*b+4})/2=${b+2}$.`], `求 $(${b},0,0)$ 与 $(${b+4},2,2)$ 中点的横坐标。`, [`$${b + 2}$`, `$${2 * b + 4}$`, `$${b}$`, `$${b + 4}$`], "中点坐标公式。", [`得 ${b+2}$。`]);
    },

    probability: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1;
      const target = 2 + ((i + b) % 11);
      const ways = target <= 7 ? target - 1 : 13 - target;
      if (t === 0) return q(0, `Two fair dice are rolled: how many outcomes sum to ${target}?`, [`$${ways}$`, "$6$", "$12$", "$36$"], "n(S)=36", "Count ordered pairs $(d_1,d_2)$.", [`${ways} pairs.`], `掷两枚骰子，点数和为 ${target} 的结果数？`, [`$${ways}$`, "$6$", "$12$", "$36$"], "枚举有序数对。", [`共 ${ways} 种。`]);
      if (t === 1) {
        const p = ((b % 4) + 2) / 10;
        return q(0, `If $P(A) = ${p.toFixed(1)}$, find $P(\\bar{A})$.`, [`$${(1 - p).toFixed(1)}$`, `$${p.toFixed(1)}$`, "$1.0$", "$0.0$"], "1-P(A)", "Complement rule.", [`$1-${p.toFixed(1)}=${(1-p).toFixed(1)}$.`], `若 $P(A)=${p.toFixed(1)}$，求 $P(\\bar{A})$。`, [`$${(1 - p).toFixed(1)}$`, `$${p.toFixed(1)}$`, "$1.0$", "$0.0$"], "对立事件。", [`得 ${(1-p).toFixed(1)}。`]);
      }
      if (t === 2) return q(2, `For independent events $P(A)=0.3, P(B)=0.5$, find $P(A\\cap B)$.`, ["$0.8$", "$0.2$", "$0.15$", "$0.65$"], "P(A)P(B)", "Multiply independent probabilities.", [`$0.3\\times 0.5=0.15$.`], `独立事件 $P(A)=0.3, P(B)=0.5$，求 $P(A\\cap B)$。`, ["$0.8$", "$0.2$", "$0.15$", "$0.65$"], "独立乘法。", [`得 $0.15$。`]);
      if (t === 3) return q(1, `Probability of at least one head in 2 fair coin flips?`, ["$0.25$", "$0.75$", "$0.5$", "$1$"], "1-P(TT)", "Complement of two tails.", [`$1-1/4=3/4$.`], `抛硬币 2 次，至少一次正面的概率是？`, ["$0.25$", "$0.75$", "$0.5$", "$1$"], "对立事件。", [`得 $0.75$。`]);
      return q(0, `Compute the combination $C(${4 + b}, 2)$.`, [`$${((4 + b) * (3 + b)) / 2}$`, `$${(4 + b) * (3 + b)}$`, `$${4 + b}$`, "$2$"], "\\frac{n(n-1)}{2}", "Order does not matter.", [`${((4+b)*(3+b))/2}.`], `计算组合数 $C(${4+b},2)$。`, [`$${((4 + b) * (3 + b)) / 2}$`, `$${(4 + b) * (3 + b)}$`, `$${4 + b}$`, "$2$"], "组合公式。", [`得 ${((4+b)*(3+b))/2}。`]);
    },

    data_stats: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1;
      if (t === 0) return q(1, `Find the mean of $\\{${b}, ${b + 2}, ${b + 4}, ${b + 6}, ${b + 8}\\}$.`, [`$${b + 3}$`, `$${b + 4}$`, `$${b + 5}$`, `$${b + 6}$`], "\\bar{x}", "Middle of symmetric 5-term set.", [`Mean is $${b+4}$.`], `求 $\\{${b},${b+2},${b+4},${b+6},${b+8}\\}$ 的平均数。`, [`$${b + 3}$`, `$${b + 4}$`, `$${b + 5}$`, `$${b + 6}$`], "对称数列均值。", [`得 ${b+4}$。`]);
      if (t === 1) return q(0, `Find the variance of $\\{2, 4, 4, 4, 6\\}$.`, ["$1.6$", "$2.0$", "$4.0$", "$0.8$"], "\\sigma^2", "Mean is 4; squared deviations sum to 8.", [`$8/5=1.6$.`], `求 $\\{2,4,4,4,6\\}$ 的方差。`, ["$1.6$", "$2.0$", "$4.0$", "$0.8$"], "方差定义。", [`得 $1.6$。`]);
      if (t === 2) return q(1, `If $\\text{Var}(X) = ${b + 1}$, find $\\text{Var}(2X + ${b})$.`, [`$${2 * (b + 1)}$`, `$${4 * (b + 1)}$`, `$${4 * (b + 1) + b}$`, `$${b + 1}$`], "k^2\\text{Var}(X)", "Shift does not affect variance.", [`$2^2\\cdot ${b+1}=${4*(b+1)}$.`], `若 $\\text{Var}(X)=${b+1}$，求 $\\text{Var}(2X+${b})$。`, [`$${2 * (b + 1)}$`, `$${4 * (b + 1)}$`, `$${4 * (b + 1) + b}$`, `$${b + 1}$`], "方差伸缩不变性。", [`得 ${4*(b+1)}$。`]);
      if (t === 3) return q(1, `If variance is $${(b + 1) ** 2}$, find the standard deviation.`, [`$${(b + 1) ** 4}$`, `$${b + 1}$`, `$${2 * (b + 1)}$`, "$1$"], "\\sigma=\\sqrt{\\sigma^2}", "Square root of variance.", [`$\\sigma=${b+1}$.`], `若方差为 $${(b+1)**2}$，标准差是？`, [`$${(b + 1) ** 4}$`, `$${b + 1}$`, `$${2 * (b + 1)}$`, "$1$"], "方差开平方。", [`得 ${b+1}$。`]);
      return q(0, `Find the median of $\\{${b}, ${b + 9}, ${b + 3}, ${b + 12}, ${b + 6}\\}$.`, [`$${b + 6}$`, `$${b + 3}$`, `$${b + 9}$`, `$${b + 12}$`], "Sort first", "Middle of 5 sorted values.", [`Median is $${b+6}$.`], `求 $\\{${b},${b+9},${b+3},${b+12},${b+6}\\}$ 的中位数。`, [`$${b + 6}$`, `$${b + 3}$`, `$${b + 9}$`, `$${b + 12}$`], "排序取中。", [`得 ${b+6}$。`]);
    },

    normal_dist: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, mu = 40 + b * 5, sd = 5;
      if (t === 0) return q(1, `Approx. share of $N(${mu}, ${sd}^2)$ within $\\mu \\pm \\sigma$?`, ["$50\\%$", "$68.3\\%$", "$95.4\\%$", "$99.7\\%$"], "1\\sigma", "Empirical 1-sigma interval.", ["About $68.3\\%$."], `正态分布 $N(${mu},${sd}^2)$ 在 $\\mu\\pm\\sigma$ 内占比约？`, ["$50\\%$", "$68.3\\%$", "$95.4\\%$", "$99.7\\%$"], "经验法则。", ["约 $68.3\\%$。"]);
      if (t === 1) return q(0, `For $N(${mu}, ${sd}^2)$, find $Z$ at $x = ${mu + 2 * sd}$.`, ["$2$", "$1$", "$4$", "$-2$"], "(x-\\mu)/\\sigma", "2 SD above mean.", [`$(${mu+2*sd}-${mu})/${sd}=2$.`], `正态分布 $N(${mu},${sd}^2)$ 在 $x=${mu+2*sd}$ 处的 $Z$ 值是？`, ["$2$", "$1$", "$4$", "$-2$"], "标准化公式。", [`得 $2$。`]);
      if (t === 2) return q(2, `If $P(X \\le ${mu - 10}) = 0.15$, find $P(X \\ge ${mu + 10})$.`, ["$0.85$", "$0.30$", "$0.15$", "$0.50$"], "Symmetry", "Equal symmetric tails.", ["Equals $0.15$."], `若 $P(X\\le ${mu-10})=0.15$，求 $P(X\\ge ${mu+10})$。`, ["$0.85$", "$0.30$", "$0.15$", "$0.50$"], "尾端对称性。", [`得 $0.15$。`]);
      if (t === 3) return q(1, `For $Z \\sim N(0, 1)$, what is $P(Z \\le 0)$?`, ["$0.25$", "$0.5$", "$0.75$", "$1$"], "0.5", "Half the total area.", ["Equals $0.5$."], `标准正态分布中 $P(Z\\le 0)$ 等于？`, ["$0.25$", "$0.5$", "$0.75$", "$1$"], "对称中心。", [`得 $0.5$。`]);
      return q(0, `Approx. share of $N(${mu}, ${sd}^2)$ within $\\mu \\pm 2\\sigma$?`, ["$95.4\\%$", "$68.3\\%$", "$50\\%$", "$99.7\\%$"], "2\\sigma", "Empirical 2-sigma interval.", ["About $95.4\\%$."], `正态分布 $N(${mu},${sd}^2)$ 在 $\\mu\\pm 2\\sigma$ 内占比约？`, ["$95.4\\%$", "$68.3\\%$", "$50\\%$", "$99.7\\%$"], "2 倍标准差区间。", [`约 $95.4\\%$。`]);
    }
  };

  function buildQuestions(topicKey) {
    const gen = GENERATORS[topicKey];
    if (!gen) {
      console.warn(`[CSCA_MATH_BANK] Unknown topicKey: ${topicKey}`);
      return [];
    }

    const seenQ = new Set();
    const out = [];
    let guard = 0;
    const maxAttempts = 120;

    while (out.length < 25 && guard < maxAttempts) {
      const slot = guard;
      guard++;

      const base = gen(slot);
      if (!base || !base.en || !base.zh) continue;

      const dedupeKey = base.en.q.trim();
      if (seenQ.has(dedupeKey)) continue;
      seenQ.add(dedupeKey);

      const ansIdx = Math.max(0, Math.min(3, Number(base.ans) || 0));
      const enClean = ensureUnique(base.en.opts, ansIdx);
      const zhClean = ensureUnique(base.zh.opts, ansIdx);
      const { nextEn, nextZh, nextAnswer } = shuffleWithAnswer(
        enClean,
        zhClean,
        ansIdx,
        `${topicKey}_${out.length}`
      );

      out.push({
        id: `${topicKey}_${out.length + 1}`,
        difficulty: out.length < 9 ? "easy" : out.length < 19 ? "medium" : "hard",
        answer: nextAnswer,
        diagram: base.diagram || null,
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
