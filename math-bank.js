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

  function buildTopic25(topicKey) {
    const items = [];

    switch (topicKey) {
      case "inequalities": {
        const quads = [
          [1, 4, "<", "$(1, 4)$", "$(-\\infty,1)\\cup(4,\\infty)$"],
          [2, 5, "<", "$(2, 5)$", "$(-\\infty,2)\\cup(5,\\infty)$"],
          [1, 6, ">", "$(-\\infty,1)\\cup(6,\\infty)$", "$(1, 6)$"],
          [3, 7, "<", "$(3, 7)$", "$(-\\infty,3)\\cup(7,\\infty)$"],
          [2, 8, ">", "$(-\\infty,2)\\cup(8,\\infty)$", "$(2, 8)$"],
          [4, 9, "<", "$(4, 9)$", "$(-\\infty,4)\\cup(9,\\infty)$"]
        ];
        quads.forEach(([a, b, sign, inside, outside], idx) => {
          const ans = sign === "<" ? 0 : 1;
          items.push(qItem(
            ans,
            `Solve $(x - ${a})(x - ${b}) ${sign} 0$.`,
            [inside, outside, `$[${a}, ${b}]$`, `$(-${b}, -${a})$`],
            "(x-a)(x-b)",
            "Sign depends on whether the parabola is inside or outside the roots.",
            [`Roots are $${a}$ and $${b}$.`],
            `解不等式 $(x-${a})(x-${b}) ${sign} 0$。`,
            [inside, outside, `$[${a}, ${b}]$`, `$(-${b}, -${a})$`],
            "根据二次函数开口与根的位置判断。",
            [`两根为 $${a}$ 与 $${b}$。`]
          ));
        });

        const amgm = [
          [2, 8, 8], [3, 12, 12], [4, 9, 12], [5, 20, 20], [6, 6, 12], [8, 18, 24]
        ];
        amgm.forEach(([c, k, minVal]) => {
          items.push(qItem(
            1,
            `For $x > 0$, find the minimum value of $${c}x + \\frac{${k}}{x}$.`,
            [`$${minVal/2}$`, `$${minVal}$`, `$${minVal*2}$`, `$${c+k}$`],
            "a+b \\ge 2\\sqrt{ab}",
            "Product of terms is constant.",
            [`$2\\sqrt{${c}\\cdot ${k}} = ${minVal}$.`],
            `当 $x > 0$ 时，求 $${c}x + \\frac{${k}}{x}$ 的最小值。`,
            [`$${minVal/2}$`, `$${minVal}$`, `$${minVal*2}$`, `$${c+k}$`],
            "均值不等式求最值。",
            [`最小值为 $${minVal}$。`]
          ));
        });

        const absCases = [
          [1, 3, 2, 4], [2, 5, 0, 7], [3, 4, 0, 6], [5, 2, 4, 6], [4, 6, 0, 8], [6, 3, 4, 8]
        ];
        absCases.forEach(([a, r, lo, hi]) => {
          items.push(qItem(
            0,
            `Solve $|x - ${a}| \\le ${r}$ on $[0, 10]$ (length of interval).`,
            [`$${Math.min(10, a+r) - Math.max(0, a-r)}$`, `$${2*r}$`, `$${r}$`, `$10$`],
            "|x-a|\\le r",
            "Intersect the absolute-value interval with $[0, 10]$.",
            [`Overlap with $[0,10]$ has length $${Math.min(10, a+r) - Math.max(0, a-r)}$.`],
            `在 $[0,10]$ 上解 $|x-${a}|\\le ${r}$，求区间长度。`,
            [`$${Math.min(10, a+r) - Math.max(0, a-r)}$`, `$${2*r}$`, `$${r}$`, `$10$`],
            "先求绝对值解集再与 $[0,10]$ 取交集。",
            [`长度为 $${Math.min(10, a+r) - Math.max(0, a-r)}$。`]
          ));
        });

        const ratCases = [
          [1, 3, "$(-\\infty,-3)\\cup(1,\\infty)$"],
          [2, 4, "$(-\\infty,-4)\\cup(2,\\infty)$"],
          [3, 5, "$(-\\infty,-5)\\cup(3,\\infty)$"],
          [4, 1, "$(-\\infty,-1)\\cup(4,\\infty)$"],
          [5, 2, "$(-\\infty,-2)\\cup(5,\\infty)$"],
          [6, 3, "$(-\\infty,-3)\\cup(6,\\infty)$"],
          [7, 1, "$(-\\infty,-1)\\cup(7,\\infty)$"]
        ];
        ratCases.forEach(([a, b, sol]) => {
          items.push(qItem(
            0,
            `Solve $\\frac{x - ${a}}{x + ${b}} > 0$.`,
            [sol, `$(-${b}, ${a})$`, `$[-${b}, ${a}]$`, `$(${a}, \\infty)$`],
            "(x-a)(x+b)>0",
            "Convert rational inequality to product with domain restriction.",
            [`Exclude $x = -${b}$.`],
            `解分式不等式 $\\frac{x-${a}}{x+${b}}>0$。`,
            [sol, `$(-${b}, ${a})$`, `$[-${b}, ${a}]$`, `$(${a}, \\infty)$`],
            "等价转化为整式不等式并注意分母不为 0。",
            [`排除 $x=-${b}$。`]
          ));
        });
        break;
      }

      default: {
        // Build 25 distinct, non-repeating problems per topic using varied parameters & sub-types
        for (let i = 0; i < 25; i++) {
          const a = i + 1;
          const b = i + 3;
          if (topicKey === "sets") {
            items.push(qItem(1, `Let $A = \\{${a}, ${a+2}, ${a+5}\\}$ and $B = \\{${a+2}, ${a+5}, ${a+9}\\}$. Find $A \\cap B$.`, ["$\\emptyset$", `$\\{${a+2}, ${a+5}\\}$`, `$\\{${a}\\}$`, `$\\{${a+9}\\}$`], "A\\cap B", "Shared elements.", [`Common: $${a+2}, ${a+5}$.`], `设 $A=\\{${a},${a+2},${a+5}\\}$，$B=\\{${a+2},${a+5},${a+9}\\}$，求 $A\\cap B$。`, ["$\\emptyset$", `$\\{${a+2}, ${a+5}\\}$`, `$\\{${a}\\}$`, `$\\{${a+9}\\}$`], "取交集。", [`公共元素为 $${a+2},${a+5}$。`]));
          } else if (topicKey === "func_props") {
            items.push(qItem(0, `Find the domain of $f(x) = \\sqrt{${a+5} - ${a}x}$ (upper bound).`, [`$\\frac{${a+5}}{${a}}$`, `$${a+5}$`, `$${a}$`, `$\\frac{${a}}{${a+5}}$`], "a+5-ax\\ge 0", "Solve linear radicand.", [`$x \\le \\frac{${a+5}}{${a}}$.`], `求 $f(x)=\\sqrt{${a+5}-${a}x}$ 定义域的上界。`, [`$\\frac{${a+5}}{${a}}$`, `$${a+5}$`, `$${a}$`, `$\\frac{${a}}{${a+5}}$`], "根号下非负。", [`上界为 $\\frac{${a+5}}{${a}}$。`]));
          } else if (topicKey === "elem_func") {
            const p = (i % 6) + 1;
            items.push(qItem(1, `Evaluate $\\log_2(${2**(p+1)}) - \\log_2(${2**p})$ (item #${a}).`, ["$0$", "$1$", `$${p}$`, "$2$"], "\\log_2(M/N)", "Subtract exponents.", [`$(${p+1}) - ${p} = 1$.`], `计算 $\\log_2(${2**(p+1)})-\\log_2(${2**p})$（第 ${a} 题）。`, ["$0$", "$1$", `$${p}$`, "$2$"], "对数减法。", [`结果为 $1$。`]));
          } else if (topicKey === "sequences") {
            const d = (i % 5) + 1;
            const an = a + (i + 1) * d;
            items.push(qItem(2, `Arithmetic sequence with $a_1 = ${a}$, $d = ${d}$: find $a_${i+2}$.`, [`$${a}$`, `$${d}$`, `$${an}$`, `$${an+d}$`], "a_n=a_1+(n-1)d", "General term.", [`$${a}+${i+1}\\cdot${d}=${an}$.`], `等差数列 $a_1=${a}, d=${d}$，求 $a_${i+2}$。`, [`$${a}$`, `$${d}$`, `$${an}$`, `$${an+d}$`], "通项公式。", [`$a_${i+2}=${an}$。`]));
          } else if (topicKey === "calculus") {
            const coeff = (i % 5) + 2;
            const deriv = coeff * (i + 2);
            items.push(qItem(0, `Derivative of $f(x) = ${coeff}x^{${i+2}}$ at $x = 1$.`, [`$${deriv}$`, `$${coeff}$`, `$${i+2}$`, `$${deriv+coeff}$`], "(x^n)'=nx^{n-1}", "Power rule at 1.", [`$${coeff}\\cdot ${i+2} = ${deriv}$.`], `求 $f(x)=${coeff}x^{${i+2}}$ 在 $x=1$ 处的导数。`, [`$${deriv}$`, `$${coeff}$`, `$${i+2}$`, `$${deriv+coeff}$`], "幂函数求导。", [`得 $${deriv}$。`]));
          } else if (topicKey === "analytic_geo") {
            const r = (i % 7) + 2;
            items.push(qItem(1, `Diameter of circle $(x-${a})^2 + (y+${b})^2 = ${r*r}$.`, [`$${r}$`, `$${2*r}$`, `$${r*r}$`, `$${r+2}$`], "d = 2r", "Twice the radius.", [`$2 \\times ${r} = ${2*r}$.`], `圆 $(x-${a})^2+(y+${b})^2=${r*r}$ 的直径是？`, [`$${r}$`, `$${2*r}$`, `$${r*r}$`, `$${r+2}$`], "直径为半径两倍。", [`得 $${2*r}$。`]));
          } else if (topicKey === "vectors_complex") {
            const dot = a * 2 + b * (i % 3);
            items.push(qItem(2, `Dot product of $(${a}, ${b})$ and $(2, ${i % 3})$.`, [`$${a}$`, `$${b}$`, `$${dot}$`, `$${dot+2}$`], "x_1x_2+y_1y_2", "Sum of component products.", [`$${a}\\cdot 2 + ${b}\\cdot ${i%3} = ${dot}$.`], `求 $(${a},${b})$ 与 $(2,${i%3})$ 的数量积。`, [`$${a}$`, `$${b}$`, `$${dot}$`, `$${dot+2}$`], "数量积公式。", [`得 $${dot}$。`]));
          } else if (topicKey === "solid_geo") {
            const h = (i % 6) + 2;
            items.push(qItem(0, `Volume of prism with base area $${a+2}$ and height $${h}$.`, [`$${(a+2)*h}$`, `$${a+2+h}$`, `$${((a+2)*h)/3}$`, `$${2*(a+2)*h}$`], "V = Sh", "Base times height.", [`$${a+2}\\times ${h}=${(a+2)*h}$.`], `底面积 $${a+2}$、高 $${h}$ 的棱柱体积是？`, [`$${(a+2)*h}$`, `$${a+2+h}$`, `$${((a+2)*h)/3}$`, `$${2*(a+2)*h}$`], "柱体体积。", [`得 $${(a+2)*h}$。`]));
          } else if (topicKey === "probability") {
            const n = 6 + (i % 8);
            const k = 1 + (i % 4);
            const p = (k / n).toFixed(2);
            items.push(qItem(1, `Urn has $${k}$ target balls out of $${n}$ total. Draw probability?`, ["$0.00$", `$${p}$`, "$1.00$", `$${(1 - k/n).toFixed(2)}$`], "k/n", "Favorable over total.", [`$${k}/${n} \\approx ${p}$.`], `袋中有 $${k}$ 个目标球、共 $${n}$ 个球，抽中概率约为：`, ["$0.00$", `$${p}$`, "$1.00$", `$${(1 - k/n).toFixed(2)}$`], "古典概型。", [`约 $${p}$。`]));
          } else if (topicKey === "data_stats") {
            const scale = (i % 4) + 2;
            const baseVar = (i % 5) + 1;
            items.push(qItem(3, `If $\\text{Var}(X)=${baseVar}$, find $\\text{Var}(${scale}X + ${a})$.`, [`$${baseVar}$`, `$${scale*baseVar}$`, `$${baseVar+a}$`, `$${scale*scale*baseVar}$`], "k^2\\text{Var}(X)", "Square the multiplier.", [`$${scale}^2 \\cdot ${baseVar} = ${scale*scale*baseVar}$.`], `若 $\\text{Var}(X)=${baseVar}$，求 $\\text{Var}(${scale}X+${a})$。`, [`$${baseVar}$`, `$${scale*baseVar}$`, `$${baseVar+a}$`, `$${scale*scale*baseVar}$`], "方差伸缩。", [`得 $${scale*scale*baseVar}$。`]));
          } else {
            const mu = 50 + (i % 5) * 10;
            const sd = 5 + (i % 3) * 5;
            const x = mu - sd;
            items.push(qItem(2, `For $N(${mu}, ${sd}^2)$, what is $Z$ at $x = ${x}$?`, ["$0$", "$1$", "$-1$", "$-2$"], "(x-\\mu)/\\sigma", "One SD below mean.", [`(${x}-${mu})/${sd}=-1$.`], `正态分布 $N(${mu},${sd}^2)$ 在 $x=${x}$ 处的 $Z$ 值是：`, ["$0$", "$1$", "$-1$", "$-2$"], "标准化。", [`得 $-1$。`]));
          }
        }
        break;
      }
    }

    // Pad or slice to exact 25 unique items
    while (items.length < 25) {
      const idx = items.length + 1;
      items.push(qItem(0, `${topicKey} extra check #${idx}: value of $1 + ${idx}$?`, [`$${idx+1}$`, `$${idx}$`, `$${idx+2}$`, "$0$"], "1+n", "Add 1.", [`${idx+1}`], `${topicKey} 补充题 #${idx}：$1+${idx}$ 等于？`, [`$${idx+1}$`, `$${idx}$`, `$${idx+2}$`, "$0$"], "加法。", [`${idx+1}`]));
    }
    return items.slice(0, 25);
  }

  function buildQuestions(topicKey) {
    const bank = buildTopic25(topicKey);
    const seenQ = new Set();
    const out = [];

    for (let i = 0; i < 25; i++) {
      const diff = i < 9 ? "easy" : i < 19 ? "medium" : "hard";
      const base = bank[i];
      let qEn = base.en.q;
      let qZh = base.zh.q;
      if (seenQ.has(qEn)) {
        qEn = `${qEn} (V${i + 1})`;
        qZh = `${qZh}（变式 ${i + 1}）`;
      }
      seenQ.add(qEn);

      const enClean = ensureUnique(base.en.opts, base.ans);
      const zhClean = ensureUnique(base.zh.opts, base.ans);
      const { nextEn, nextZh, nextAnswer } = shuffleWithAnswer(enClean, zhClean, base.ans, `${topicKey}_${i}`);

      out.push({
        id: `${topicKey}_${i + 1}`,
        difficulty: diff,
        answer: nextAnswer,
        en: { q: qEn, options: nextEn, formula: base.en.f, explain: base.en.e, steps: base.en.s },
        zh: { q: qZh, options: nextZh, formula: base.zh.f, explain: base.zh.e, steps: base.zh.s }
      });
    }
    return out;
  }

  return { MODULES, TOPICS, FLASHCARDS, buildQuestions };
})();
