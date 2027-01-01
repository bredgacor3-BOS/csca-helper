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
    return {
      ans,
      en: { q: qEn, opts: optsEn, f, e: eEn, s: sEn },
      zh: { q: qZh, opts: optsZh, f, e: eZh, s: sZh }
    };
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

  const GENERATORS = {
    sets: (i) => {
      const t = i % 5;
      const base = Math.floor(i / 5) + 1;
      if (t === 0) {
        const a = base, b = base + 2, c = base + 4;
        return q(1, `Let $A = \\{${a}, ${b}, ${c}\\}$ and $B = \\{${b}, ${c}, ${c + 2}\\}$. Find $A \\cap B$.`, ["$\\emptyset$", `$\\{${b}, ${c}\\}$`, `$\\{${a}\\}$`, `$\\{${a}, ${b}, ${c}, ${c + 2}\\}$`], "A \\cap B", "Shared elements.", [`Common elements: $${b}, ${c}$.`], `设 $A=\\{${a},${b},${c}\\}$，$B=\\{${b},${c},${c+2}\\}$，求 $A\\cap B$。`, ["$\\emptyset$", `$\\{${b}, ${c}\\}$`, `$\\{${a}\\}$`, `$\\{${a}, ${b}, ${c}, ${c + 2}\\}$`], "取交集。", [`公共元素为 $${b}, ${c}$。`]);
      }
      if (t === 1) {
        const r1 = base, r2 = base + 2, lo = base + 1, hi = base + 4;
        return q(0, `Let $M = \\{x \\mid x^2 - ${r1 + r2}x + ${r1 * r2} < 0\\}$ and $N = \\{x \\mid ${lo} \\le x \\le ${hi}\\}$. Find $M \\cap N$.`, [`$[${lo}, ${r2})$`, `$(${r1}, ${hi}]$`, `$(${r1}, ${r2})$`, `$[${lo}, ${hi}]$`], "M \\cap N", "Intersect quadratic solution with interval.", [`$M=(${r1},${r2})$, overlap is $[${lo},${r2})$`], `设 $M=\\{x\\mid x^2-${r1+r2}x+${r1*r2}<0\\}$，$N=\\{x\\mid ${lo}\\le x\\le ${hi}\\}$，求 $M\\cap N$。`, [`$[${lo}, ${r2})$`, `$(${r1}, ${hi}]$`, `$(${r1}, ${r2})$`, `$[${lo}, ${hi}]$`], "先解不等式再取交集。", [`交集为 $[${lo},${r2})$。`]);
      }
      if (t === 2) {
        const n = 3 + base;
        const total = 2 ** n;
        return q(2, `How many proper subsets does a set of cardinality $${n}$ have?`, [`$${total}$`, `$${2 * n}$`, `$${total - 1}$`, `$${n * n}$`], "2^n - 1", "Exclude the full set.", [`$2^{${n}}-1=${total-1}$.`], `基数为 $${n}$ 的集合有多少个真子集？`, [`$${total}$`, `$${2 * n}$`, `$${total - 1}$`, `$${n * n}$`], "真子集公式。", [`总子集数减 1 得 $${total-1}$。`]);
      }
      if (t === 3) {
        const a = 8 + base, b = 6 + base, inter = 1 + (base % 3), u = a + b - inter;
        return q(3, `Given $|A|=${a}$, $|B|=${b}$, and $|A\\cap B|=${inter}$, find $|A\\cup B|$.`, [`$${a + b}$`, `$${inter}$`, `$${a - inter}$`, `$${u}$`], "|A\\cup B|=|A|+|B|-|A\\cap B|", "Inclusion-exclusion.", [`$${a}+${b}-${inter}=${u}$.`], `若 $|A|=${a}$，$|B|=${b}$，$|A\\cap B|=${inter}$，求 $|A\\cup B|$。`, [`$${a + b}$`, `$${inter}$`, `$${a - inter}$`, `$${u}$`], "容斥原理。", [`得 $${u}$。`]);
      }
      const cut = base + 3;
      return q(1, `If $U = \\mathbb{R}$ and $A = (-\\infty, ${cut}]$, what is $\\complement_U A$?`, [`$(-\\infty, ${cut})$`, `$(${cut}, +\\infty)$`, `$[${cut}, +\\infty)$`, "$\\emptyset$"], "\\complement_U A = U \\setminus A", "Flip boundary bracket for complement.", [`Complement is $(${cut},+\\infty)$.`], `全集 $U=\\mathbb{R}$，$A=(-\\infty,${cut}]$，求 $\\complement_U A$。`, [`$(-\\infty, ${cut})$`, `$(${cut}, +\\infty)$`, `$[${cut}, +\\infty)$`, "$\\emptyset$"], "补集开闭反转。", [`得 $(${cut},+\\infty)$。`]);
    },

    inequalities: (i) => {
      const t = i % 5;
      const b = Math.floor(i / 5) + 1;
      if (t === 0) {
        const r1 = b, r2 = b + 3;
        return q(0, `Solve $x^2 - ${r1 + r2}x + ${r1 * r2} < 0$.`, [`$(${r1}, ${r2})$`, `$(-\\infty,${r1})\\cup(${r2},\\infty)$`, `$[${r1},${r2}]$`, `$(-${r2},-${r1})$`], "(x-r_1)(x-r_2)<0", "Interior between roots.", [`Roots: $${r1}, ${r2}$.`], `解不等式 $x^2-${r1+r2}x+${r1*r2}<0$。`, [`$(${r1}, ${r2})$`, `$(-\\infty,${r1})\\cup(${r2},\\infty)$`, `$[${r1},${r2}]$`, `$(-${r2},-${r1})$`], "两根之间。", [`解集为 $(${r1},${r2})$。`]);
      }
      if (t === 1) {
        const num = b + 2, den = b;
        return q(1, `Solve $\\frac{x - ${num}}{x + ${den}} \\ge 0$.`, [`$[-${den}, ${num}]$`, `$(-\\infty, -${den}) \\cup [${num}, +\\infty)$`, `$(-${den}, ${num}]$`, `$[-${den}, ${num})$`], "Q(x)\\ne 0", "Exclude denominator root.", [`$x \\ne -${den}$.`], `解分式不等式 $\\frac{x-${num}}{x+${den}}\\ge 0$。`, [`$[-${den}, ${num}]$`, `$(-\\infty, -${den}) \\cup [${num}, +\\infty)$`, `$(-${den}, ${num}]$`, `$[-${den}, ${num})$`], "分母不为 0。", [`排除 $-${den}$。`]);
      }
      if (t === 2) {
        const c = b + 1, rad = (b + 2) ** 2;
        return q(3, `For $x > 0$, find the minimum value of $${c}x + \\frac{${rad * c}}{x}$.`, [`$${rad * c}$`, `$${c}$`, `$${rad}$`, `$${2 * c * rad}$`], "2\\sqrt{ab}", "AM-GM minimum.", [`$2\\sqrt{${c*c*rad}}=${2*c*rad}$`], `当 $x>0$ 时，求 $${c}x+\\frac{${rad*c}}{x}$ 的最小值。`, [`$${rad * c}$`, `$${c}$`, `$${rad}$`, `$${2 * c * rad}$`], "均值不等式。", [`最小值为 $${2*c*rad}$。`]);
      }
      if (t === 3) {
        const center = b + 2, rad = b + 1;
        return q(2, `Solve $|x - ${center}| \\le ${rad}$.`, [`$[-${rad}, ${rad}]$`, `$(${center - rad}, ${center + rad})$`, `$[${center - rad}, ${center + rad}]$`, `$(-\\infty, ${center - rad}]$`], "-r \\le x-a \\le r", "Closed interval around center.", [`$[${center-rad},${center+rad}]$.`], `解不等式 $|x-${center}|\\le ${rad}$。`, [`$[-${rad}, ${rad}]$`, `$(${center - rad}, ${center + rad})$`, `$[${center - rad}, ${center + rad}]$`, `$(-\\infty, ${center - rad}]$`], "绝对值不等式。", [`得 $[${center-rad},${center+rad}]$。`]);
      }
      const m = b + 1;
      return q(0, `When does $x^2 - ${2 * m}x + k > 0$ hold for all $x \\in \\mathbb{R}$?`, [`$k > ${m * m}$`, `$k < ${m * m}$`, `$k \\ge ${m * m}$`, `$k = ${m * m}$`], "\\Delta < 0", "Discriminant strictly negative.", [`$k > ${m * m}$.`], `对一切 $x\\in\\mathbb{R}$，$x^2-${2*m}x+k>0$ 恒成立的条件是：`, [`$k > ${m * m}$`, `$k < ${m * m}$`, `$k \\ge ${m * m}$`, `$k = ${m * m}$`], "判别式小于 0。", [`得 $k>${m*m}$。`]);
    },

    func_props: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1;
      if (t === 0) return q(1, `Domain of $f(x) = \\sqrt{x - ${b}} + \\log_2(${b + 4} - x)$?`, [`$(${b}, ${b + 4})$`, `$[${b}, ${b + 4})$`, `$[${b}, ${b + 4}]$`, `$(${b}, ${b + 4}]$`], "x-a\\ge 0,\\; c-x>0", "Radical allows left endpoint; log excludes right.", [`$[${b},${b+4})$`], `求 $f(x)=\\sqrt{x-${b}}+\\log_2(${b+4}-x)$ 的定义域。`, [`$(${b}, ${b + 4})$`, `$[${b}, ${b + 4})$`, `$[${b}, ${b + 4}]$`, `$(${b}, ${b + 4}]$`], "根号非负且真数大于 0。", [`得 $[${b},${b+4})$。`]);
      if (t === 1) {
        const m = b + 1, c = b, x0 = 10 + b;
        return q(2, `If $f(x) = ${m}x - ${c}$, find $f^{-1}(${x0})$.`, [fracTex(x0 - c, m), fracTex(m * x0 + c, 1), fracTex(x0 + c, m), fracTex(x0, m)], "f^{-1}(y)=\\frac{y+c}{m}", "Invert linear function.", [`$f^{-1}(${x0})$`], `若 $f(x)=${m}x-${c}$，求 $f^{-1}(${x0})$。`, [fracTex(x0 - c, m), fracTex(m * x0 + c, 1), fracTex(x0 + c, m), fracTex(x0, m)], "反解自变量。", [`得反函数值。`]);
      }
      if (t === 2) {
        const x = -(b + 1);
        return q(0, `Evaluate $\\sqrt{x^2} + \\sqrt[3]{x^3}$ at $x = ${x}$.`, [`$${-2 * x}$`, "$0$", `$${2 * x}$`, `$${-x}$`], "\\sqrt{x^2}=|x|", "Even root gives $|x|$; odd root keeps sign.", [`$${-2*x}$`], `当 $x=${x}$ 时，求 $\\sqrt{x^2}+\\sqrt[3]{x^3}$。`, [`$${-2 * x}$`, "$0$", `$${2 * x}$`, `$${-x}$`], "根式等价性。", [`得 ${-2*x}$。`]);
      }
      if (t === 3) return q(2, `Determine the parity of $f(x) = x^3 - ${b}x$.`, ["Even", "Neither", "Odd", "Constant"], "f(-x)=-f(x)", "Odd powers.", ["Odd parity."], `判断 $f(x)=x^3-${b}x$ 的奇偶性。`, ["偶函数", "非奇非偶", "奇函数", "常函数"], "奇次幂。", ["为奇函数。"]);
      const val = b * b + 3;
      return q(0, `Even function $f$ satisfies $f(${b}) = ${val}$. Find $f(-${b})$.`, [`$${val}$`, `$-${val}$`, "$0$", `$${b}$`], "f(-x)=f(x)", "Symmetric about y-axis.", [`$${val}$`], `偶函数满足 $f(${b})=${val}$，求 $f(-${b})$。`, [`$${val}$`, `$-${val}$`, "$0$", `$${b}$`], "对称性。", [`得 $${val}$。`]);
    },

    elem_func: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1;
      const triples = [[3, 5, 4], [5, 13, 12], [8, 17, 15], [7, 25, 24], [3, 5, 4]];
      const [opp, hyp, adj] = triples[t];
      if (t === 0) return q(2, `If $\\sin\\alpha = \\frac{${opp}}{${hyp}}$ and $\\alpha \\in (\\frac{\\pi}{2}, \\pi)$, find $\\tan\\alpha$ (v${b}).`, [fracTex(opp, adj), fracTex(adj, opp), fracTex(-opp, adj), fracTex(-adj, opp)], "\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}", "QII cosine is negative.", ["Divide $\\sin$ by $\\cos$."], `若 $\\sin\\alpha=\\frac{${opp}}{${hyp}}$ 且 $\\alpha\\in(\\frac{\\pi}{2},\\pi)$，求 $\\tan\\alpha$（${b}）。`, [fracTex(opp, adj), fracTex(adj, opp), fracTex(-opp, adj), fracTex(-adj, opp)], "第二象限余弦为负。", [`得 ${fracTex(-opp, adj).replace(/\$/g,"")}。`]);
      if (t === 1) return q(0, `Evaluate $\\log_2(${2 ** (b + 2)}) - \\log_2(${2 ** b})$.`, ["$2$", "$1$", `$${b}$`, "$4$"], "\\log_2(M/N)", "Subtract exponents.", ["$2$."], `计算 $\\log_2(${2**(b+2)})-\\log_2(${2**b})$。`, ["$2$", "$1$", `$${b}$`, "$4$"], "对数减法。", ["得 $2$。"]);
      if (t === 2) return q(1, `Period of $y = \\cos(${b + 1}x - \\frac{\\pi}{3})$?`, [`$${b + 1}\\pi$`, `$\\frac{2\\pi}{${b + 1}}$`, `$\\frac{\\pi}{${b + 1}}$`, "$2\\pi$"], "T=\\frac{2\\pi}{|\\omega|}", "Shift does not change period.", [`$2\\pi/${b+1}$`], `求 $y=\\cos(${b+1}x-\\frac{\\pi}{3})$ 的周期。`, [`$${b + 1}\\pi$`, `$\\frac{2\\pi}{${b + 1}}$`, `$\\frac{\\pi}{${b + 1}}$`, "$2\\pi$"], "平移不改变周期。", [`得 $2\\pi/${b+1}$。`]);
      if (t === 3) return q(3, `Solve $2^{x - ${b}} = ${2 ** (b + 2)}$.`, [`$${b}$`, `$${b + 1}$`, `$${2 * b}$`, `$${2 * b + 2}$`], "2^{x-b}=2^k", "Match exponents.", [`$x=${2*b+2}$`], `解方程 $2^{x-${b}}=${2**(b+2)}$。`, [`$${b}$`, `$${b + 1}$`, `$${2 * b}$`, `$${2 * b + 2}$`], "同底数幂。", [`$x=${2*b+2}$。`]);
      return q(1, `Evaluate $27^{1/3} + \\log_${b + 1}(1)$?`, [`$0$`, "$3$", "$4$", "$9$"], "\\log_a 1 = 0", "$3 + 0 = 3$.", ["$3$."], `计算 $27^{1/3}+\\log_${b+1}(1)$。`, [`$0$`, "$3$", "$4$", "$9$"], "对数 1 为 0。", ["得 $3$。"]);
    },

    sequences: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1;
      const d = 1 + (b % 4), a1 = b, n = 4 + t, an = a1 + (n - 1) * d;
      if (t === 0) return q(1, `Arithmetic sequence: $a_1=${a1}, d=${d}$. Find $a_${n}$.`, [`$${an - d}$`, `$${an}$`, `$${an + d}$`, `$${a1 * n}$`], "a_n=a_1+(n-1)d", "General term.", [`$${an}$`], `等差数列 $a_1=${a1}, d=${d}$，求 $a_${n}$。`, [`$${an - d}$`, `$${an}$`, `$${an + d}$`, `$${a1 * n}$`], "通项公式。", [`$a_${n}=${an}$。`]);
      if (t === 1) {
        const s5 = 5 * a1 + 10 * d;
        return q(0, `Arithmetic sequence: $a_1=${a1}, d=${d}$. Find $S_5$.`, [`$${s5}$`, `$${s5 + d}$`, `$${5 * a1}$`, `$${10 * d}$`], "S_5=5a_1+10d", "Sum of first 5 terms.", [`$${s5}$`], `等差数列 $a_1=${a1}, d=${d}$，求 $S_5$。`, [`$${s5}$`, `$${s5 + d}$`, `$${5 * a1}$`, `$${10 * d}$`], "前 5 项和。", [`$S_5=${s5}$。`]);
      }
      if (t === 2) return q(2, `Geometric sequence: $a_1=${a1}, q=2$. Find $a_4$.`, [`$${a1 * 4}$`, `$${a1 * 16}$`, `$${a1 * 8}$`, `$${a1 * 2}$`], "a_n=a_1 q^{n-1}", "Multiply by 8.", [`$${a1*8}$`], `等比数列 $a_1=${a1}, q=2$，求 $a_4$。`, [`$${a1 * 4}$`, `$${a1 * 16}$`, `$${a1 * 8}$`, `$${a1 * 2}$`], "等比通项。", [`$a_4=${a1*8}$。`]);
      if (t === 3) return q(1, `Geometric sequence: $a_1=${a1}, q=2$. Find $S_3$.`, [`$${a1 * 3}$`, `$${a1 * 7}$`, `$${a1 * 8}$`, `$${a1 * 15}$`], "S_3=7a_1", "1+2+4=7.", [`$${a1*7}$`], `等比数列 $a_1=${a1}, q=2$，求 $S_3$。`, [`$${a1 * 3}$`, `$${a1 * 7}$`, `$${a1 * 8}$`, `$${a1 * 15}$`], "前 3 项和。", [`$S_3=${a1*7}$。`]);
      return q(0, `Arithmetic mean of $a_2$ and $a_6$ when $a_1=${a1}, d=${d}$?`, [`$${a1 + 3 * d}$`, `$${a1 + 2 * d}$`, `$${a1 + 4 * d}$`, `$${2 * (a1 + 3 * d)}$`], "\\frac{a_2+a_6}{2}=a_4", "Equal index sum.", [`$a_4$`], `等差数列 $a_1=${a1}, d=${d}$，$a_2$ 与 $a_6$ 的等差中项是？`, [`$${a1 + 3 * d}$`, `$${a1 + 2 * d}$`, `$${a1 + 4 * d}$`, `$${2 * (a1 + 3 * d)}$`], "等差中项。", [`得 $a_4$。`]);
    },

    calculus: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, x0 = 1 + (b % 3), a = b + 1;
      if (t === 0) return q(1, `For $f(x)=${a}x^2+3x$, find $f'(${x0})$.`, [`$${2 * a * x0}$`, `$${2 * a * x0 + 3}$`, `$${a * x0}$`, `$${2 * a}$`], "f'(x)=2ax+3", "Differentiate then substitute.", [`$${2*a*x0+3}$`], `设 $f(x)=${a}x^2+3x$，求 $f'(${x0})$。`, [`$${2 * a * x0}$`, `$${2 * a * x0 + 3}$`, `$${a * x0}$`, `$${2 * a}$`], "求导代入。", [`得 ${2*a*x0+3}$。`]);
      if (t === 1) return q(0, `Tangent slope of $y=x^3$ at $x=${x0}$?`, [`$${3 * x0 * x0}$`, `$${x0 * x0}$`, `$${x0 ** 3}$`, `$${2 * x0}$`], "k=3x_0^2", "Power rule.", [`$${3*x0*x0}$`], `求 $y=x^3$ 在 $x=${x0}$ 处的切线斜率。`, [`$${3 * x0 * x0}$`, `$${x0 * x0}$`, `$${x0 ** 3}$`, `$${2 * x0}$`], "导数即斜率。", [`$k=${3*x0*x0}$`]);
      if (t === 2) return q(2, `Evaluate $\\int_0^{${a}} 2x\\,dx$.`, [`$${a}$`, `$${2 * a}$`, `$${a * a}$`, `$${a * a + 1}$`], "\\int_0^a 2x\\,dx=a^2", "FTC.", [`$${a*a}$`], `计算 $\\int_0^{${a}} 2x\\,dx$。`, [`$${a}$`, `$${2 * a}$`, `$${a * a}$`, `$${a * a + 1}$`], "定积分。", [`得 ${a*a}$。`]);
      if (t === 3) return q(1, `Derivative of $f(x)=e^{${a}x}$?`, [`$e^{${a}x}$`, `$${a}e^{${a}x}$`, `$${a}x e^{${a}x-1}$`, `$\\frac{1}{${a}}e^{${a}x}$`], "(e^{kx})'=ke^{kx}", "Chain rule.", [`$${a}e^{${a}x}$`], `求 $f(x)=e^{${a}x}$ 的导数。`, [`$e^{${a}x}$`, `$${a}e^{${a}x}$`, `$${a}x e^{${a}x-1}$`, `$\\frac{1}{${a}}e^{${a}x}$`], "复合求导。", [`得 ${a}e^{${a}x}$。`]);
      return q(0, `Derivative of $f(x)=\\cos(${b}x)$ at $x=0$?`, ["$0$", `$${b}$`, `$-${b}$`, "$1$"], "(-b\\sin(bx))|_{x=0}=0", "Sine of 0 is 0.", ["$0$."], `求 $f(x)=\\cos(${b}x)$ 在 $x=0$ 处的导数。`, ["$0$", `$${b}$`, `$-${b}$`, "$1$"], "求导代入 0。", ["得 $0$。"]);
    },

    analytic_geo: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, r = b + 1;
      if (t === 0) return q(1, `Radius of $(x-${b})^2+(y+${b})^2=${r*r}$?`, [`$${r*r}$`, `$${r}$`, `$${2*r}$`, "$1$"], "r^2", "Take square root.", [`$${r}$`], `圆 $(x-${b})^2+(y+${b})^2=${r*r}$ 的半径是？`, [`$${r*r}$`, `$${r}$`, `$${2*r}$`, "$1$"], "开方。", [`$r=${r}$`]);
      if (t === 1) return q(0, `Distance from $(0,0)$ to $3x+4y-${5*r}=0$?`, [`$${r}$`, `$${5*r}$`, `$${r+1}$`, "$0$"], "d=\\frac{|C|}{5}", "Divide by 5.", [`$${r}$`], `原点到 $3x+4y-${5*r}=0$ 的距离？`, [`$${r}$`, `$${5*r}$`, `$${r+1}$`, "$0$"], "点线距离。", [`$d=${r}$`]);
      if (t === 2) return q(2, `For ellipse $\\frac{x^2}{25}+\\frac{y^2}{16}=1$, find $c^2$ (v${b}).`, ["$41$", "$25$", "$9$", "$16$"], "c^2=a^2-b^2", "25-16=9.", ["$9$."], `椭圆 $\\frac{x^2}{25}+\\frac{y^2}{16}=1$ 的 $c^2$（${b}）。`, ["$41$", "$25$", "$9$", "$16$"], "焦距平方。", ["得 $9$。"]);
      if (t === 3) return q(1, `Focus of parabola $y^2=${4*r}x$?`, [`$(0,${r})$`, `$(${r},0)$`, `$(-${r},0)$`, `$(${2*r},0)$`], "F(\\frac{p}{2},0)", "On positive x-axis.", [`$(${r},0)$`], `抛物线 $y^2=${4*r}x$ 的焦点？`, [`$(0,${r})$`, `$(${r},0)$`, `$(-${r},0)$`, `$(${2*r},0)$`], "焦点坐标。", [`$(${r},0)$`]);
      return q(1, `Slope perpendicular to $y=${r}x+1$?`, [`$${r}$`, `$-\\frac{1}{${r}}$`, `$\\frac{1}{${r}}$`, `$-${r}$`], "m_1m_2=-1", "Negative reciprocal.", [`$-1/${r}$`], `与 $y=${r}x+1$ 垂直的斜率？`, [`$${r}$`, `$-\\frac{1}{${r}}$`, `$\\frac{1}{${r}}$`, `$-${r}$`], "垂直斜率。", [`$-1/${r}$`]);
    },

    vectors_complex: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, a = b;
      if (t === 0) return q(1, `Dot product of $(${a},${b})$ and $(2,-1)$?`, [`$${2*a+b}$`, `$${2*a-b}$`, `$${a-b}$`, "$0$"], "x_1x_2+y_1y_2", "Component product sum.", [`$${2*a-b}$`], `求 $(${a},${b})$ 与 $(2,-1)$ 的数量积。`, [`$${2*a+b}$`, `$${2*a-b}$`, `$${a-b}$`, "$0$"], "数量积。", [`得 ${2*a-b}$`]);
      if (t === 1) return q(0, `Modulus of $${3*b} + ${4*b}i$?`, [`$${5*b}$`, `$${7*b}$`, `$${b}$`, `$${12*b}$`], "\\sqrt{a^2+b^2}", "Scaled 3-4-5.", [`$${5*b}$`], `求 $${3*b}+${4*b}i$ 的模。`, [`$${5*b}$`, `$${7*b}$`, `$${b}$`, `$${12*b}$`], "模长。", [`得 ${5*b}$`]);
      if (t === 2) return q(2, `Simplify $\\frac{1+i}{1-i}$ (item ${b}).`, ["$-1$", "$-i$", "$i$", "$1$"], "\\frac{(1+i)^2}{2}=i", "Multiply by conjugate.", ["$i$."], `化简 $\\frac{1+i}{1-i}$（${b}）。`, ["$-1$", "$-i$", "$i$", "$1$"], "共轭化简。", ["得 $i$。"]);
      if (t === 3) return q(1, `Conjugate of $z=${a}-${b+1}i$?`, [`$${a}-${b+1}i$`, `$${a}+${b+1}i$`, `$-${a}+${b+1}i$`, `$${b+1}-${a}i$`], "\\overline{a+bi}=a-bi", "Flip imaginary sign.", [`$${a}+${b+1}i$`], `复数 $z=${a}-${b+1}i$ 的共轭？`, [`$${a}-${b+1}i$`, `$${a}+${b+1}i$`, `$-${a}+${b+1}i$`, `$${b+1}-${a}i$`], "虚部取反。", [`得 ${a}+${b+1}i$`]);
      return q(0, `Evaluate $i^{${4*b}}$.`, ["$1$", "$-1$", "$i$", "$-i$"], "i^4=1", "Cycle of 4.", ["$1$."], `计算 $i^{${4*b}}$。`, ["$1$", "$-1$", "$i$", "$-i$"], "周期性。", ["得 $1$。"]);
    },

    solid_geo: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, s = b + 1;
      if (t === 0) return q(1, `Volume of cube with edge $${s}$?`, [`$${6*s*s}$`, `$${s**3}$`, `$${s*s}$`, `$${4*s}$`], "V=s^3", "Cube edge.", [`$${s**3}$`], `棱长 $${s}$ 的正方体体积？`, [`$${6*s*s}$`, `$${s**3}$`, `$${s*s}$`, `$${4*s}$`], "体积公式。", [`${s**3}`]);
      if (t === 1) return q(0, `Distance from $(0,0,0)$ to $(${b},${2*b},${2*b})$?`, [`$${3*b}$`, `$${5*b}$`, `$${9*b}$`, `$${b}$`], "\\sqrt{x^2+y^2+z^2}", "3D distance.", [`$${3*b}$`], `原点到 $(${b},${2*b},${2*b})$ 的距离？`, [`$${3*b}$`, `$${5*b}$`, `$${9*b}$`, `$${b}$`], "空间距离。", [`${3*b}`]);
      if (t === 2) return q(2, `Surface area of sphere with radius $${s}$?`, [`$2\\pi ${s}$`, `$\\frac{4}{3}\\pi ${s**3}$`, `$${4*s*s}\\pi$`, `$${s*s}\\pi$`], "S=4\\pi r^2", "Sphere area.", [`$${4*s*s}\\pi$`], `半径 $${s}$ 的球表面积？`, [`$2\\pi ${s}$`, `$\\frac{4}{3}\\pi ${s**3}$`, `$${4*s*s}\\pi$`, `$${s*s}\\pi$`], "球面积。", [`${4*s*s}\\pi`]);
      if (t === 3) return q(1, `Volume of cone with base $9\\pi$ and height $${s}$?`, [`$${9*s}\\pi$`, `$${3*s}\\pi$`, `$${18*s}\\pi$`, "$9\\pi$"], "V=\\frac{1}{3}Sh", "One-third of prism.", [`$${3*s}\\pi$`], `底面积 $9\\pi$、高 $${s}$ 的圆锥体积？`, [`$${9*s}\\pi$`, `$${3*s}\\pi$`, `$${18*s}\\pi$`, "$9\\pi$"], "锥体体积。", [`${3*s}\\pi`]);
      return q(0, `Midpoint x-coordinate of $(${b},0,0)$ and $(${b+4},2,2)$?`, [`$${b+2}$`, `$${2*b+4}$`, `$${b}$`, `$${b+4}$`], "\\frac{x_1+x_2}{2}", "Average x.", [`$${b+2}$`], `$(${b},0,0)$ 与 $(${b+4},2,2)$ 中点横坐标？`, [`$${b+2}$`, `$${2*b+4}$`, `$${b}$`, `$${b+4}$`], "中点公式。", [`${b+2}`]);
    },

    probability: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1;
      const target = 2 + ((i + b) % 11);
      const ways = target <= 7 ? target - 1 : 13 - target;
      if (t === 0) return q(0, `Two fair dice: outcomes summing to ${target} (set ${b})?`, [`$${ways}$`, "$6$", "$12$", "$36$"], "n(S)=36", "Count pairs.", [`${ways}`], `掷两骰子，和为 ${target} 的结果数（${b}）？`, [`$${ways}$`, "$6$", "$12$", "$36$"], "枚举数对。", [`${ways}`]);
      if (t === 1) {
        const p = ((b % 4) + 2) / 10;
        return q(0, `If $P(A)=${p.toFixed(1)}$, find $P(\\bar{A})$.`, [`$${(1-p).toFixed(1)}$`, `$${p.toFixed(1)}$`, "$1.0$", "$0.0$"], "1-P(A)", "Complement.", [`${(1-p).toFixed(1)}`], `若 $P(A)=${p.toFixed(1)}$，求 $P(\\bar{A})$。`, [`$${(1-p).toFixed(1)}$`, `$${p.toFixed(1)}$`, "$1.0$", "$0.0$"], "对立事件。", [`${(1-p).toFixed(1)}`]);
      }
      if (t === 2) return q(2, `Independent $P(A)=0.3, P(B)=0.5$: $P(A\\cap B)$?`, ["$0.8$", "$0.2$", "$0.15$", "$0.65$"], "P(A)P(B)", "Multiply.", ["$0.15$."], `独立事件 $P(A)=0.3, P(B)=0.5$，求交集概率。`, ["$0.8$", "$0.2$", "$0.15$", "$0.65$"], "独立乘法。", ["$0.15$。"]);
      if (t === 3) return q(1, `At least one head in 2 fair coin flips (v${b})?`, ["$0.25$", "$0.75$", "$0.5$", "$1$"], "1-P(TT)", "Complement.", ["$0.75$."], `抛硬币 2 次至少一次正面的概率（${b}）。`, ["$0.25$", "$0.75$", "$0.5$", "$1$"], "对立事件。", ["$0.75$。"]);
      return q(0, `Combinations $C(${4+b}, 2)$?`, [`$${((4+b)*(3+b))/2}$`, `$${(4+b)*(3+b)}$`, `$${4+b}$`, "$2$"], "\\frac{n(n-1)}{2}", "Combination.", [`${((4+b)*(3+b))/2}`], `组合数 $C(${4+b},2)$ 等于？`, [`$${((4+b)*(3+b))/2}$`, `$${(4+b)*(3+b)}$`, `$${4+b}$`, "$2$"], "组合公式。", [`${((4+b)*(3+b))/2}`]);
    },

    data_stats: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1;
      if (t === 0) return q(1, `Mean of $\\{${b}, ${b+2}, ${b+4}, ${b+6}, ${b+8}\\}$?`, [`$${b+3}$`, `$${b+4}$`, `$${b+5}$`, `$${b+6}$`], "\\bar{x}", "Middle of symmetric 5.", [`$${b+4}$`], `求 $\\{${b},${b+2},${b+4},${b+6},${b+8}\\}$ 的均值。`, [`$${b+3}$`, `$${b+4}$`, `$${b+5}$`, `$${b+6}$`], "对称均值。", [`${b+4}`]);
      if (t === 1) return q(0, `Variance of $\\{2, 4, 4, 4, 6\\}$ (check ${b})?`, ["$1.6$", "$2.0$", "$4.0$", "$0.8$"], "\\sigma^2", "Sum of squares 8 / 5.", ["$1.6$."], `求 $\\{2,4,4,4,6\\}$ 的方差（${b}）。`, ["$1.6$", "$2.0$", "$4.0$", "$0.8$"], "方差定义。", ["$1.6$。"]);
      if (t === 2) return q(1, `If $\\text{Var}(X)=${b+1}$, find $\\text{Var}(2X+${b})$.`, [`$${2*(b+1)}$`, `$${4*(b+1)}$`, `$${4*(b+1)+b}$`, `$${b+1}$`], "k^2\\text{Var}(X)", "Square multiplier 2.", [`$${4*(b+1)}$`], `若 $\\text{Var}(X)=${b+1}$，求 $\\text{Var}(2X+${b})$。`, [`$${2*(b+1)}$`, `$${4*(b+1)}$`, `$${4*(b+1)+b}$`, `$${b+1}$`], "方差伸缩。", [`${4*(b+1)}`]);
      if (t === 3) return q(1, `Standard deviation if variance is $${(b+1)**2}$?`, [`$${(b+1)**4}$`, `$${b+1}$`, `$${2*(b+1)}$`, "$1$"], "\\sigma=\\sqrt{\\sigma^2}", "Square root.", [`$${b+1}$`], `方差为 $${(b+1)**2}$ 时标准差是？`, [`$${(b+1)**4}$`, `$${b+1}$`, `$${2*(b+1)}$`, "$1$"], "开方。", [`${b+1}`]);
      return q(0, `Median of $\\{${b}, ${b+9}, ${b+3}, ${b+12}, ${b+6}\\}$?`, [`$${b+6}$`, `$${b+3}$`, `$${b+9}$`, `$${b+12}$`], "Sort first", "Third of 5 sorted.", [`$${b+6}$`], `求中位数（第 ${b} 组）。`, [`$${b+6}$`, `$${b+3}$`, `$${b+9}$`, `$${b+12}$`], "排序取中。", [`${b+6}`]);
    },

    normal_dist: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, mu = 40 + b * 5, sd = 5;
      if (t === 0) return q(1, `Share of $N(${mu},${sd}^2)$ within $\\mu\\pm\\sigma$?`, ["$50\\%$", "$68.3\\%$", "$95.4\\%$", "$99.7\\%$"], "1\\sigma", "Empirical 1-sigma.", ["$68.3\\%$."], `正态分布 $\\mu\\pm\\sigma$ 内占比约？`, ["$50\\%$", "$68.3\\%$", "$95.4\\%$", "$99.7\\%$"], "经验法则。", ["约 $68.3\\%$。"]);
      if (t === 1) return q(0, `For $N(${mu},${sd}^2)$, $Z$ at $x=${mu+2*sd}$?`, ["$2$", "$1$", "$4$", "$-2$"], "(x-\\mu)/\\sigma", "2 SD above mean.", ["$2$."], `正态分布 $x=${mu+2*sd}$ 的 $Z$ 值？`, ["$2$", "$1$", "$4$", "$-2$"], "标准化。", ["得 $2$。"]);
      if (t === 2) return q(2, `If $P(X\\le ${mu-10})=0.15$, find $P(X\\ge ${mu+10})$.`, ["$0.85$", "$0.30$", "$0.15$", "$0.50$"], "Symmetry", "Equal tails.", ["$0.15$."], `若 $P(X\\le ${mu-10})=0.15$，求 $P(X\\ge ${mu+10})$。`, ["$0.85$", "$0.30$", "$0.15$", "$0.50$"], "对称性。", ["得 $0.15$。"]);
      if (t === 3) return q(1, `For $Z\\sim N(0,1)$, $P(Z\\le 0)$ (v${b})?`, ["$0.25$", "$0.5$", "$0.75$", "$1$"], "0.5", "Half area.", ["$0.5$."], `标准正态 $P(Z\\le 0)$（${b}）。`, ["$0.25$", "$0.5$", "$0.75$", "$1$"], "对称中心。", ["$0.5$。"]);
      return q(0, `Share of $N(${mu},${sd}^2)$ within $\\mu\\pm 2\\sigma$?`, ["$95.4\\%$", "$68.3\\%$", "$50\\%$", "$99.7\\%$"], "2\\sigma", "Empirical 2-sigma.", ["$95.4\\%$."], `正态分布 $\\mu\\pm 2\\sigma$ 内占比约？`, ["$95.4\\%$", "$68.3\\%$", "$50\\%$", "$99.7\\%$"], "2 倍标准差。", ["约 $95.4\\%$。"]);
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
        en: { q: base.en.q, options: nextEn, formula: base.en.f, explain: base.en.e, steps: base.en.s },
        zh: { q: base.zh.q, options: nextZh, formula: base.zh.f, explain: base.zh.e, steps: base.zh.s }
      });
    }
    return out;
  }

  return { MODULES, TOPICS, FLASHCARDS, buildQuestions };
})();
