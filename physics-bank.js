window.CSCA_PHYSICS_BANK = (() => {
  const MODULES = [
    { key: "mechanics", en: "Mechanics", zh: "力学" },
    { key: "electromagnetism", en: "Electromagnetism", zh: "电磁学" },
    { key: "thermodynamics", en: "Thermodynamics", zh: "热学" },
    { key: "optics", en: "Optics", zh: "光学" },
    { key: "modern_physics", en: "Modern Physics", zh: "近代物理" }
  ];

  const TOPICS = [
    { key: "kinematics", module: "mechanics", en: { name: "Kinematics", scope: "Displacement, velocity, acceleration, uniform acceleration, free fall" }, zh: { name: "运动学", scope: "位移、速度、加速度、匀变速与自由落体" } },
    { key: "newtons_laws", module: "mechanics", en: { name: "Newton's Laws of Motion", scope: "Three laws of motion and applications" }, zh: { name: "牛顿运动定律", scope: "牛顿三大定律及其应用" } },
    { key: "momentum_impulse", module: "mechanics", en: { name: "Momentum & Impulse", scope: "Momentum, impulse, conservation, work, energy, mechanical energy" }, zh: { name: "动量与冲量", scope: "动量、冲量、守恒与功和机械能" } },
    { key: "circular_gravity", module: "mechanics", en: { name: "Circular Motion & Universal Gravitation", scope: "Uniform circular motion, centripetal force, gravitation law" }, zh: { name: "圆周运动与万有引力", scope: "匀速圆周运动、向心力与万有引力定律" } },
    { key: "oscillations_waves", module: "mechanics", en: { name: "Oscillations & Waves", scope: "Simple harmonic motion and mechanical waves" }, zh: { name: "振动与波动", scope: "简谐运动与机械波" } },
    { key: "electrostatics", module: "electromagnetism", en: { name: "Electrostatics", scope: "Coulomb's law, electric field strength, electric potential" }, zh: { name: "静电场", scope: "库仑定律、电场强度与电势" } },
    { key: "dc_circuits", module: "electromagnetism", en: { name: "Direct Current Circuits", scope: "Ohm's law, series and parallel circuits" }, zh: { name: "恒定电流", scope: "欧姆定律、串并联电路" } },
    { key: "magnetic_fields", module: "electromagnetism", en: { name: "Magnetic Fields", scope: "Magnetic induction, Ampere force, Lorentz force" }, zh: { name: "磁场", scope: "磁感应强度、安培力与洛伦兹力" } },
    { key: "em_induction", module: "electromagnetism", en: { name: "Electromagnetic Induction", scope: "Faraday's law and Lenz's law" }, zh: { name: "电磁感应", scope: "法拉第电磁感应定律与楞次定律" } },
    { key: "kinetic_theory", module: "thermodynamics", en: { name: "Kinetic Theory of Matter", scope: "Molecular motion and temperature" }, zh: { name: "分子动理论", scope: "分子热运动与温度" } },
    { key: "ideal_gas", module: "thermodynamics", en: { name: "Ideal Gas Law", scope: "Application of pV = nRT" }, zh: { name: "理想气体状态方程", scope: "pV = nRT 的应用" } },
    { key: "first_law_thermo", module: "thermodynamics", en: { name: "First Law of Thermodynamics", scope: "Internal energy, work, and heat" }, zh: { name: "热力学第一定律", scope: "内能、做功与热量关系" } },
    { key: "geo_optics", module: "optics", en: { name: "Geometrical Optics", scope: "Laws of reflection and refraction" }, zh: { name: "几何光学", scope: "反射定律与折射定律" } },
    { key: "physical_optics", module: "optics", en: { name: "Physical Optics", scope: "Interference and diffraction phenomena" }, zh: { name: "物理光学", scope: "干涉与衍射现象" } },
    { key: "photoelectric", module: "modern_physics", en: { name: "Photoelectric Effect", scope: "Photon theory and energy relationship" }, zh: { name: "光电效应", scope: "光子说与能量关系" } },
    { key: "atomic_nuclear", module: "modern_physics", en: { name: "Atomic & Nuclear Physics", scope: "Atomic models and basics of nuclear reactions" }, zh: { name: "原子与核物理", scope: "原子模型与核反应基础" } }
  ];

  const FLASHCARDS = [
    { en: { title: "Kinematics", formula: "x = v_0 t + \\frac{1}{2}at^2" }, zh: { title: "匀变速位移", formula: "x = v_0 t + \\frac{1}{2}at^2" } },
    { en: { title: "Conservation of Momentum", formula: "m_1 v_1 + m_2 v_2 = m_1 v_1' + m_2 v_2'" }, zh: { title: "动量守恒", formula: "m_1 v_1 + m_2 v_2 = m_1 v_1' + m_2 v_2'" } },
    { en: { title: "Circular Gravitation", formula: "G\\frac{Mm}{r^2} = m\\frac{v^2}{r}" }, zh: { title: "万有引力向心力", formula: "G\\frac{Mm}{r^2} = m\\frac{v^2}{r}" } },
    { en: { title: "Closed Circuit Ohm", formula: "I = \\frac{E}{R + r}" }, zh: { title: "闭合电路欧姆定律", formula: "I = \\frac{E}{R + r}" } },
    { en: { title: "Ideal Gas Law", formula: "pV = nRT" }, zh: { title: "理想气体方程", formula: "pV = nRT" } },
    { en: { title: "Photoelectric Effect", formula: "K_{\\max} = hf - W_0" }, zh: { title: "光电效应方程", formula: "K_{\\max} = hf - W_0" } }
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
      "$0$", "$1$", "$2$", "$3$", "$4$", "$5$", "$6$", "$8$", "$10$", "$12$",
      "$15$", "$16$", "$18$", "$20$", "$24$", "$30$", "$36$", "$40$", "$50$",
      "$-1$", "$-2$", "$0.5$", "$0.25$", "$2.0$"
    ];
    const out = opts.slice(0, 4);
    const safeAnsIdx = Math.max(0, Math.min(out.length - 1, ansIdx));
    used.add(normalizeOptKey(out[safeAnsIdx]));

    let p = 0;
    for (let idx = 0; idx < out.length; idx++) {
      if (idx === safeAnsIdx) continue;
      const key = normalizeOptKey(out[idx]);
      if (!used.has(key)) {
        used.add(key);
        continue;
      }
      while (p < candidates.length && used.has(normalizeOptKey(candidates[p]))) p++;
      const pick = p < candidates.length ? candidates[p++] : `$${idx + 25}$`;
      out[idx] = pick;
      used.add(normalizeOptKey(pick));
    }
    return out;
  }

  function svgDataUri(svg) {
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
  }

  function orbitDiagram(label) {
    return svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="280" height="156" viewBox="0 0 280 156">
        <rect width="280" height="156" rx="10" fill="#0b1220"/>
        <circle cx="140" cy="78" r="46" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 3"/>
        <circle cx="140" cy="78" r="10" fill="#fbbf24"/>
        <circle cx="186" cy="78" r="5" fill="#34d399"/>
        <text x="148" y="138" fill="#e2e8f0" font-size="11" font-family="sans-serif">${label}</text>
      </svg>
    `);
  }

  function circuitDiagram(emf, rInt, rExt) {
    return svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="280" height="156" viewBox="0 0 280 156">
        <rect width="280" height="156" rx="10" fill="#0b1220"/>
        <rect x="52" y="34" width="176" height="88" rx="6" fill="none" stroke="#38bdf8" stroke-width="2"/>
        <line x1="52" y1="68" x2="52" y2="88" stroke="#fbbf24" stroke-width="4"/>
        <rect x="122" y="25" width="36" height="18" fill="#0b1220" stroke="#34d399" stroke-width="2"/>
        <text x="18" y="82" fill="#fde68a" font-size="11" font-family="sans-serif">E=${emf}V</text>
        <text x="116" y="19" fill="#6ee7b7" font-size="11" font-family="sans-serif">R=${rExt}Ω, r=${rInt}Ω</text>
      </svg>
    `);
  }

  function refractionDiagram(n1, n2) {
    return svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="280" height="156" viewBox="0 0 280 156">
        <rect width="280" height="156" rx="10" fill="#0b1220"/>
        <rect x="16" y="78" width="248" height="62" fill="rgba(56,189,248,0.14)"/>
        <line x1="16" y1="78" x2="264" y2="78" stroke="#38bdf8" stroke-width="2"/>
        <line x1="140" y1="14" x2="140" y2="142" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
        <polyline points="54,22 140,78 214,132" fill="none" stroke="#fbbf24" stroke-width="2.2"/>
        <text x="26" y="42" fill="#e2e8f0" font-size="11" font-family="sans-serif">n1=${n1}</text>
        <text x="192" y="102" fill="#7dd3fc" font-size="11" font-family="sans-serif">n2=${n2}</text>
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
        trap: m.trapZh || "先统一单位与正负方向，再代入公式计算。",
        check: m.checkZh || `用数量级与量纲核对 ${correctValue} 是否合理。`
      };
    }
    return {
      correctLabel: letter,
      correctValue,
      summary: `Correct choice is ${letter} (${correctValue}). ${side.e}`,
      formula: side.f,
      steps: side.s,
      trap: m.trapEn || "Align units and sign conventions before substituting numbers.",
      check: m.checkEn || `Sanity-check ${correctValue} using dimensions and limiting cases.`
    };
  }

  function fmtNum(n) {
    return Number.isInteger(n) ? String(n) : String(Number(n.toFixed(4)));
  }

  function tagVariant(item, slot) {
    const cycle = Math.floor(slot / 5);
    if (cycle === 0 || !item || !item.en || !item.zh) return item;
    const v = cycle + 1;
    item.en.q = `${item.en.q} (Case ${v})`;
    item.zh.q = `${item.zh.q}（题型变式 ${v}）`;
    return item;
  }

  const GENERATORS = {
    kinematics: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, v0 = b * 2, a = 2 + (b % 3), sec = 2 + t;
      if (t === 0) {
        const v = v0 + a * sec;
        return q(1, `A particle starts at $v_0 = ${v0}\\text{ m/s}$ with $a = ${a}\\text{ m/s}^2$. Find $v$ at $t = ${sec}\\text{ s}$.`, [`$${v - a}$`, `$${v}$`, `$${v + a}$`, `$${v0 * sec}$`], "v = v_0 + at", "Linear velocity grows by $at$.", [`$v = ${v0} + ${a}(${sec}) = ${v}\\text{ m/s}$.`], `质点初速 $v_0=${v0}\\text{ m/s}$，加速度 $a=${a}\\text{ m/s}^2$，求 $t=${sec}\\text{ s}$ 时的速度。`, [`$${v - a}$`, `$${v}$`, `$${v + a}$`, `$${v0 * sec}$`], "匀加速速度公式。", [`得 ${v}\\text{ m/s}$。`]);
      }
      if (t === 1) {
        const dist = 0.5 * 10 * sec * sec;
        return q(0, `Free fall from rest ($g = 10\\text{ m/s}^2$): distance fallen in $${sec}\\text{ s}$?`, [`$${dist}$`, `$${10 * sec}$`, `$${dist * 2}$`, `$${sec * sec}$`], "h = \\frac{1}{2}gt^2", "Square time before multiplying by $5$.", [`$h = 5(${sec})^2 = ${dist}\\text{ m}$.`], `自由落体（$g=10\\text{ m/s}^2$），$${sec}\\text{ s}$ 内下落高度？`, [`$${dist}$`, `$${10 * sec}$`, `$${dist * 2}$`, `$${sec * sec}$`], "自由落体位移。", [`得 ${dist}\\text{ m}$。`]);
      }
      if (t === 2) {
        const x = v0 * sec + 0.5 * a * sec * sec;
        return q(2, `Displacement with $v_0 = ${v0}\\text{ m/s}$, $a = ${a}\\text{ m/s}^2$, $t = ${sec}\\text{ s}$?`, [`$${v0 * sec}$`, `$${0.5 * a * sec * sec}$`, `$${x}$`, `$${(v0 + a) * sec}$`], "x = v_0 t + \\frac{1}{2}at^2", "Sum drift and acceleration terms.", [`$x = ${x}\\text{ m}$.`], `初速 $v_0=${v0}$、加速度 $a=${a}$、时间 $t=${sec}$ 的位移？`, [`$${v0 * sec}$`, `$${0.5 * a * sec * sec}$`, `$${x}$`, `$${(v0 + a) * sec}$`], "匀变速位移。", [`得 ${x}\\text{ m}$。`]);
      }
      if (t === 3) {
        const vMax = 10 * b;
        const h = (vMax * vMax) / 20;
        return q(1, `Ball thrown straight up at $${vMax}\\text{ m/s}$ ($g=10\\text{ m/s}^2$): max height?`, [`$${vMax}$`, `$${h}$`, `$${vMax * vMax / 10}$`, `$${vMax / 2}$`], "H = \\frac{v_0^2}{2g}", "Zero velocity at peak.", [`$H = ${h}\\text{ m}$.`], `竖直上抛初速 $${vMax}\\text{ m/s}$（$g=10$），最大高度？`, [`$${vMax}$`, `$${h}$`, `$${vMax * vMax / 10}$`, `$${vMax / 2}$`], "最高点速度为 0。", [`得 ${h}\\text{ m}$。`]);
      }
      const v1 = 2 * b, v2 = 6 * b, vAvg = (v1 + v2) / 2;
      return q(0, `Uniformly accelerated body goes from $${v1}\\text{ m/s}$ to $${v2}\\text{ m/s}$. Average speed?`, [`$${vAvg}$`, `$${v2 - v1}$`, `$${v1 + v2}$`, `$${v1}$`], "\\bar{v} = \\frac{v_1 + v_2}{2}", "Mean of endpoints.", [`$\\bar{v} = ${vAvg}\\text{ m/s}$`], `匀变速直线运动速度从 $${v1}$ 到 $${v2}$，平均速度？`, [`$${vAvg}$`, `$${v2 - v1}$`, `$${v1 + v2}$`, `$${v1}$`], "匀变速平均速度。", [`得 ${vAvg}\\text{ m/s}$。`]);
    },

    newtons_laws: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, m = b + 1, a = 2 + (b % 4);
      if (t === 0) return q(1, `Net force on a $${m}\\text{ kg}$ block accelerating at $${a}\\text{ m/s}^2$?`, [`$${m + a}$`, `$${m * a}$`, `$${fmtNum(a / m)}$`, `$${2 * m * a}$`], "F = ma", "Newton's second law.", [`$F = ${m * a}\\text{ N}$.`], `质量 $${m}\\text{ kg}$、加速度 $${a}\\text{ m/s}^2$ 的合外力？`, [`$${m + a}$`, `$${m * a}$`, `$${fmtNum(a / m)}$`, `$${2 * m * a}$`], "牛顿第二定律。", [`得 ${m * a}\\text{ N}$。`]);
      if (t === 1) {
        const mu = 0.2, n = 10 * m, fk = mu * n;
        return q(0, `Sliding friction on a $${m}\\text{ kg}$ horizontal block ($\\mu = 0.2, g = 10$)?`, [`$${fmtNum(fk)}$`, `$${n}$`, `$${fmtNum(fk * 2)}$`, "$0$"], "f = \\mu N", "Level normal force equals $mg$.", [`$f = ${fmtNum(fk)}\\text{ N}$.`], `水平面上 $${m}\\text{ kg}$ 物体（$\\mu=0.2, g=10$）滑动摩擦力？`, [`$${fmtNum(fk)}$`, `$${n}$`, `$${fmtNum(fk * 2)}$`, "$0$"], "摩擦力公式。", [`得 ${fmtNum(fk)}\\text{ N}$。`]);
      }
      if (t === 2) return q(2, `Action and reaction forces in Newton's third law act on?`, ["The same object", "Cancel on one body", "Two different objects", "Only in vacuum"], "\\vec{F}_{AB} = -\\vec{F}_{BA}", "Equal magnitude, opposite direction, different bodies.", ["Never cancel each other on a single FBD."], `牛顿第三定律中的作用力与反作用力作用在？`, ["同一物体", "抵消于同一物体", "两个不同物体", "仅真空中"], "施力与受力物体互换。", ["作用在两个物体上。"]);
      if (t === 3) return q(1, `Lift a $${m}\\text{ kg}$ mass upward with $a = 2\\text{ m/s}^2$ ($g=10$). Tension?`, [`$${10 * m}$`, `$${12 * m}$`, `$${8 * m}$`, `$${2 * m}$`], "T - mg = ma", "Apparent weight increases.", [`$T = ${12 * m}\\text{ N}$.`], `以 $2\\text{ m/s}^2$ 加速提升 $${m}\\text{ kg}$ 物体（$g=10$），拉力？`, [`$${10 * m}$`, `$${12 * m}$`, `$${8 * m}$`, `$${2 * m}$`], "超重拉力。", [`得 ${12 * m}\\text{ N}$。`]);
      return q(0, `Inertial mass measures an object's resistance to?`, ["Acceleration", "Gravity", "Volume", "Density"], "F = ma", "Larger $m$ resists velocity change more.", ["Independent of $g$."], `惯性质量衡量物体抵抗什么变化的难易？`, ["运动状态变化", "重力", "体积", "密度"], "惯性大小仅与质量有关。", ["抵抗加速度变化。"]);
    },

    momentum_impulse: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, m = 2 * b, v = 3 + (b % 3);
      if (t === 0) return q(1, `Momentum of a $${m}\\text{ kg}$ cart at $${v}\\text{ m/s}$?`, [`$${fmtNum(v / m)}$`, `$${m * v}$`, `$${0.5 * m * v}$`, `$${m * v * v}$`], "p = mv", "Mass times velocity.", [`$p = ${m * v}$.`], `质量 $${m}\\text{ kg}$、速度 $${v}\\text{ m/s}$ 的动量？`, [`$${fmtNum(v / m)}$`, `$${m * v}$`, `$${0.5 * m * v}$`, `$${m * v * v}$`], "动量定义。", [`得 ${m * v}`]);
      if (t === 1) {
        const f = 10 * b, dt = 2;
        return q(0, `Impulse of a $${f}\\text{ N}$ force acting for $${dt}\\text{ s}$?`, [`$${f * dt}$`, `$${fmtNum(f / dt)}$`, `$${f}$`, "$0$"], "I = F\\Delta t", "Force times duration.", [`$I = ${f * dt}\\text{ N}\\cdot\\text{s}$.`], `$${f}\\text{ N}$ 恒力作用 $${dt}\\text{ s}$ 的冲量？`, [`$${f * dt}$`, `$${fmtNum(f / dt)}$`, `$${f}$`, "$0$"], "冲量公式。", [`得 ${f * dt}`]);
      }
      if (t === 2) {
        const ke = 0.5 * m * v * v;
        return q(2, `Kinetic energy of a $${m}\\text{ kg}$ mass at $${v}\\text{ m/s}$?`, [`$${m * v}$`, `$${v * v}$`, `$${ke}$`, `$${ke * 2}$`], "K = \\frac{1}{2}mv^2", "Half mass times speed squared.", [`$K = ${ke}\\text{ J}$.`], `质量 $${m}\\text{ kg}$、速度 $${v}\\text{ m/s}$ 的动能？`, [`$${m * v}$`, `$${v * v}$`, `$${ke}$`, `$${ke * 2}$`], "动能公式。", [`得 ${ke}\\text{ J}$。`]);
      }
      if (t === 3) return q(1, `Isolated collision with zero net external force conserves?`, ["Kinetic energy only", "Total momentum", "Speed of each body", "Temperature"], "\\sum \\vec{p}_i = \\sum \\vec{p}_f", "Momentum is conserved in all collisions.", ["Kinetic energy only in elastic ones."], `合外力为零的碰撞过程一定守恒的是？`, ["仅动能", "总动量", "各自速率", "温度"], "动量守恒普适。", ["总动量守恒。"]);
      return q(0, `Work done by a $${12 * b}\\text{ N}$ force along a $${5}\\text{ m}$ displacement?`, [`$${60 * b}$`, `$${12 * b}$`, `$${30 * b}$`, "$0$"], "W = Fd", "Parallel force and displacement.", [`$W = ${60 * b}\\text{ J}$.`], `$${12 * b}\\text{ N}$ 恒力沿位移移动 $5\\text{ m}$ 做功？`, [`$${60 * b}$`, `$${12 * b}$`, `$${30 * b}$`, "$0$"], "功的定义。", [`得 ${60 * b}\\text{ J}$。`]);
    },

    circular_gravity: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, v = 4 + b, r = 2, ac = (v * v) / r;
      if (t === 0) return q(1, `Centripetal acceleration for $v=${v}\\text{ m/s}$ and $r=${r}\\text{ m}$?`, [`$${v * r}$`, `$${ac}$`, `$${fmtNum(v / r)}$`, `$${2 * ac}$`], "a_c = \\frac{v^2}{r}", "Square speed and divide by radius.", [`$a_c = ${ac}\\text{ m/s}^2$.`], `线速度 $${v}\\text{ m/s}$、半径 $${r}\\text{ m}$ 的向心加速度？`, [`$${v * r}$`, `$${ac}$`, `$${fmtNum(v / r)}$`, `$${2 * ac}$`], "向心加速度。", [`得 ${ac}\\text{ m/s}^2$。`], {}, orbitDiagram(`v=${v}, r=${r}`));
      if (t === 1) return q(0, `If orbital radius doubles in Newton's law of gravitation, force becomes?`, ["$F/4$", "$F/2$", "$2F$", "$4F$"], "F \\propto \\frac{1}{r^2}", "Inverse-square distance law.", ["$(1/2)^2 = 1/4$."], `轨道半径加倍时，万有引力变为原来的？`, ["$1/4$", "$1/2$", "$2$倍", "$4$倍"], "平方反比。", ["变为 $1/4$。"]);
      if (t === 2) return q(2, `In uniform circular motion, centripetal force is always?`, ["Tangent to path", "Opposite to velocity", "Perpendicular to velocity", "Zero"], "\\vec{F}_c \\perp \\vec{v}", "Changes direction, not speed.", ["Zero work done per turn."], `匀速圆周运动中向心力方向总是？`, ["沿切线", "与速度反向", "与速度垂直", "为零"], "只改变方向不改变速率。", ["与速度垂直。"]);
      if (t === 3) return q(1, `Period $T$ of uniform circular motion with radius $r$ and speed $v$?`, [`$2\\pi v/r$`, `$2\\pi r/v$`, `$r/v$`, `$\\pi r v$`], "T = \\frac{2\\pi r}{v}", "Circumference divided by speed.", ["Check units: seconds."], `半径 $r$、速率 $v$ 的匀速圆周运动周期？`, [`$2\\pi v/r$`, `$2\\pi r/v$`, `$r/v$`, `$\\pi r v$`], "路程除速率。", [`得 $2\\pi r/v$。`]);
      return q(0, `Surface gravity $g = GM/R^2$ if planet radius doubles at fixed mass?`, ["$g/4$", "$g/2$", "$2g$", "$4g$"], "g \\propto R^{-2}", "Inverse square of radius.", ["$1/4$ of original."], `质量不变、半径加倍时，表面重力加速度变为？`, ["$1/4$", "$1/2$", "$2$倍", "$4$倍"], "平方反比。", ["变为 $1/4$。"]);
    },

    oscillations_waves: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, f = 2 + b, lam = 3, v = f * lam;
      if (t === 0) return q(1, `Wave speed for $f=${f}\\text{ Hz}$ and $\\lambda=${lam}\\text{ m}$?`, [`$${fmtNum(lam / f)}$`, `$${v}\\text{ m/s}$`, `$${f + lam}$`, "$0$"], "v = f\\lambda", "Frequency times wavelength.", [`$v = ${v}\\text{ m/s}$`], `频率 $f=${f}\\text{ Hz}$、波长 $\\lambda=${lam}\\text{ m}$ 的波速？`, [`$${fmtNum(lam / f)}$`, `$${v}\\text{ m/s}$`, `$${f + lam}$`, "$0$"], "波速公式。", [`得 ${v}\\text{ m/s}$。`]);
      if (t === 1) return q(0, `If pendulum length quadruples, period $T = 2\\pi\\sqrt{L/g}$?`, ["Doubles", "Halves", "Quadruples", "Unchanged"], "T \\propto \\sqrt{L}", "Square root of 4 is 2.", ["$T' = 2T$."], `单摆摆长变为 4 倍，周期变为？`, ["加倍", "减半", "四倍", "不变"], "与摆长平方根成正比。", ["变为 $2T$。`]);
      if (t === 2) return q(2, `At equilibrium of SHM, restoring force is?`, ["Maximum", "Equal to $kA$", "Zero", "Infinite"], "F = -kx", "Displacement $x = 0$.", ["Zero force at center."], `简谐运动在平衡位置时回复力？`, ["最大", "等于 $kA$", "为零", "无穷大"], "平衡处位移为 0。", ["回复力为 0。"]);
      if (t === 3) return q(1, `Phase difference for path difference $\\lambda$?`, ["$\\pi/2$", "$2\\pi$", "$\\pi$", "$0$"], "\\Delta\\phi = 2\\pi\\Delta x/\\lambda", "One full cycle.", ["Constructive peak alignment."], `波程差为一个波长时相位差？`, ["$\\pi/2$", "$2\\pi$", "$\\pi$", "$0$"], "一周期对应 $2\\pi$。", ["得 $2\\pi$。"]);
      return q(0, `Period $T$ and frequency $f$ satisfy?`, ["$T = 1/f$", "$T = 2\\pi f$", "$T = f^2$", "$T = f$"], "T = 1/f", "Reciprocal relation.", ["Units match."], `周期与频率的关系是？`, ["$T=1/f$", "$T=2\\pi f$", "$T=f^2$", "$T=f$"], "互为倒数。", ["得 $T=1/f$。"]);
    },

    electrostatics: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, qv = 2 * b, u = 12 + b * 2;
      if (t === 0) return q(1, `Work by field for $q=${qv}\\text{ C}$ across $\\Delta V=${u}\\text{ V}$?`, [`$${fmtNum(u / qv)}$`, `$${qv * u}$`, `$${u - qv}$`, "$0$"], "W = qU", "Charge times voltage.", [`$W = ${qv * u}\\text{ J}$`], `电荷量 $${qv}\\text{ C}$ 经过电势差 $${u}\\text{ V}$ 做功？`, [`$${fmtNum(u / qv)}$`, `$${qv * u}$`, `$${u - qv}$`, "$0$"], "电场力做功。", [`得 ${qv * u}\\text{ J}$。`]);
      if (t === 1) return q(0, `Field inside a conductor in electrostatic equilibrium?`, ["$0$", "$kQ/r^2$", "$\\sigma/\\varepsilon_0$", "Infinite"], "E_{\\text{in}} = 0", "Interior cancels to zero.", ["Charges sit on surface."], `静电平衡导体内部场强？`, ["$0$", "$kQ/r^2$", "$\\sigma/\\varepsilon_0$", "无穷大"], "内部场强为 0。", ["等于 0。"]);
      if (t === 2) return q(2, `Uniform field across $2\\text{ m}$ with potential drop $${u}\\text{ V}$?`, [`$${u * 2}$`, `$${fmtNum(2 / u)}$`, `$${fmtNum(u / 2)}\\text{ V/m}$`, "$0$"], "E = U/d", "Divide by distance.", [`$E = ${fmtNum(u / 2)}\\text{ V/m}$`], `间距 $2\\text{ m}$、电势差 $${u}\\text{ V}$ 的场强？`, [`$${u * 2}$`, `$${fmtNum(2 / u)}$`, `$${fmtNum(u / 2)}\\text{ V/m}$`, "$0$"], "场强公式。", [`得 ${fmtNum(u / 2)}\\text{ V/m}$。`]);
      if (t === 3) return q(1, `Doubling separation between point charges changes Coulomb force to?`, ["$4F$", "$F/4$", "$F/2$", "$2F$"], "F \\propto 1/r^2", "Inverse square law.", ["Quarter strength."], `点电荷距离加倍，库仑力变为？`, ["$4F$", "$F/4$", "$F/2$", "$2F$"], "平方反比。", ["变为 $F/4$。"]);
      return q(0, `Equipotential surfaces are always ____ to electric field lines?`, ["Perpendicular", "Parallel", "Tangent", "Collinear"], "\\vec{E} \\perp \\text{equipotential}", "No work along equipotential.", ["Orthogonal everywhere."], `等势面与电场线总是？`, ["垂直", "平行", "相切", "重合"], "沿等势面做功为 0。", ["处处垂直。"]);
    },

    dc_circuits: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, emf = 12 + b * 2, rInt = 1, rExt = 5 + b, cur = emf / (rInt + rExt);
      if (t === 0) return q(1, `Closed circuit: $E=${emf}\\text{ V}, r=${rInt}\\text{ }\Omega, R=${rExt}\\text{ }\Omega$. Current $I$?`, [`$${fmtNum(cur * 2)}$`, `$${fmtNum(cur)}\\text{ A}$`, `$${fmtNum(emf / rExt)}\\text{ A}$`, "$0$"], "I = \\frac{E}{R+r}", "Include internal resistance.", [`$I = ${fmtNum(cur)}\\text{ A}$`], `电源 $E=${emf}\\text{ V}, r=${rInt}\\text{ }\Omega$，外阻 $R=${rExt}\\text{ }\Omega$，电流？`, [`$${fmtNum(cur * 2)}$`, `$${fmtNum(cur)}\\text{ A}$`, `$${fmtNum(emf / rExt)}\\text{ A}$`, "$0$"], "闭合电路欧姆定律。", [`得 ${fmtNum(cur)}\\text{ A}$。`], {}, circuitDiagram(emf, rInt, rExt));
      if (t === 1) return q(0, `Terminal voltage for $E=${emf}\\text{ V}, r=${rInt}\\text{ }\Omega, R=${rExt}\\text{ }\Omega$?`, [`$${fmtNum(cur * rExt)}\\text{ V}$`, `$${emf}\\text{ V}$`, `$${fmtNum(cur * rInt)}\\text{ V}$`, "$0$"], "U = IR", "External voltage drop.", [`$U = ${fmtNum(cur * rExt)}\\text{ V}$`], `路端电压是多少？`, [`$${fmtNum(cur * rExt)}\\text{ V}$`, `$${emf}\\text{ V}$`, `$${fmtNum(cur * rInt)}\\text{ V}$`, "$0$"], "路端电压。", [`得 ${fmtNum(cur * rExt)}\\text{ V}$。`]);
      if (t === 2) return q(2, `Two $${rExt}\\text{ }\Omega$ resistors in parallel have equivalent resistance?`, [`$${2 * rExt}$`, `$${rExt}$`, `$${fmtNum(rExt / 2)}\\text{ }\Omega$`, "$0$"], "R_{\\text{eq}} = R/2", "Equal branches halve $R$.", [`$R_{\\text{eq}} = ${fmtNum(rExt / 2)}\\text{ }\Omega$`], `两个 $${rExt}\\text{ }\Omega$ 电阻并联总电阻？`, [`$${2 * rExt}$`, `$${rExt}$`, `$${fmtNum(rExt / 2)}\\text{ }\Omega$`, "$0$"], "并联等效。", [`得 ${fmtNum(rExt / 2)}\\text{ }\Omega$`]);
      if (t === 3) return q(1, `Two $${rExt}\\text{ }\Omega$ resistors in series have equivalent resistance?`, [`$${fmtNum(rExt / 2)}$`, `$${2 * rExt}\\text{ }\Omega$`, `$${rExt}$`, "$0$"], "R_{\\text{eq}} = R_1+R_2", "Add series branches.", [`$R_{\\text{eq}} = ${2 * rExt}\\text{ }\Omega$`], `两个 $${rExt}\\text{ }\Omega$ 电阻串联总电阻？`, [`$${fmtNum(rExt / 2)}$`, `$${2 * rExt}\\text{ }\Omega$`, `$${rExt}$`, "$0$"], "串联相加。", [`得 ${2 * rExt}\\text{ }\Omega$`]);
      return q(0, `Joule heating power for $I=${2 * b}\\text{ A}$ in $R=3\\text{ }\Omega$?`, [`$${12 * b * b}$`, `$${6 * b}$`, `$${36 * b * b}$`, "$0$"], "P = I^2 R", "Square current first.", [`$P = ${12 * b * b}\\text{ W}$`], `电流 $${2 * b}\\text{ A}$ 通过 $3\\text{ }\Omega$ 热功率？`, [`$${12 * b * b}$`, `$${6 * b}$`, `$${36 * b * b}$`, "$0$"], "焦耳功率。", [`得 ${12 * b * b}\\text{ W}$`]);
    },

    magnetic_fields: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, qv = b, v = 3 + t, bField = 2;
      if (t === 0) return q(1, `Lorentz force on $q=${qv}\\text{ C}$ at $v=${v}\\text{ m/s}$ perpendicular to $B=${bField}\\text{ T}$?`, [`$${fmtNum(v / bField)}$`, `$${qv * v * bField}\\text{ N}$`, "$0$", `$${qv * bField}$`], "F = qvB", "Perpendicular angle gives $\\sin 90^\\circ=1$.", [`$F = ${qv * v * bField}\\text{ N}$`], `垂直磁场中洛伦兹力？`, [`$${fmtNum(v / bField)}$`, `$${qv * v * bField}\\text{ N}$`, "$0$", `$${qv * bField}$`], "洛伦兹力公式。", [`得 ${qv * v * bField}\\text{ N}$`]);
      if (t === 1) return q(0, `Force on charge moving parallel to $\\vec{B}$?`, ["$0$", "$qvB$", "$qvB/2$", "$qE$"], "F = qvB\\sin 0^\\circ = 0", "Zero cross product.", ["No deflection."], `平行磁场运动电荷受力？`, ["$0$", "$qvB$", "$qvB/2$", "$qE$"], "夹角为 0。", ["受力为 0。"]);
      if (t === 2) return q(2, `Ampere force on wire of length $L$ carrying $I$ perpendicular to $B$?`, ["$BIL$", "$B/IL$", "$IL/B$", "$0$"], "F = BIL", "Product of $B, I, L$.", ["Max when $\\perp$."], `垂直磁场通电导线安培力？`, ["$BIL$", "$B/IL$", "$IL/B$", "$0$"], "安培力公式。", [`得 $BIL$`]);
      if (t === 3) return q(1, `Cyclotron radius $r = mv/(qB)$ doubles when speed $v$?`, ["Halves", "Doubles", "Quadruples", "Unchanged"], "r \\propto v", "Linear in speed.", ["$r'=2r$."], `速度加倍时回旋半径？`, ["减半", "加倍", "四倍", "不变"], "与速度成正比。", ["加倍。"]);
      return q(0, `SI unit of magnetic induction $B$ is?`, ["Tesla (T)", "Weber (Wb)", "Henry (H)", "Gauss-m"], "1\\text{ T} = 1\\text{ N}/(\\text{A}\\cdot\\text{m})", "Tesla is flux density.", ["Weber is total flux."], `磁感应强度的国际单位是？`, ["特斯拉", "韦伯", "亨利", "安培"], "磁通密度单位。", ["特斯拉 (T)。"]);
    },

    em_induction: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, dPhi = 4 * b, dt = 2;
      if (t === 0) return q(1, `Induced EMF for $\\Delta\\Phi = ${dPhi}\\text{ Wb}$ in $\\Delta t = ${dt}\\text{ s}$ (1 turn)?`, [`$${dPhi}$`, `$${fmtNum(dPhi / dt)}\\text{ V}$`, `$${dt}$`, "$0$"], "\\mathcal{E} = N\\frac{\\Delta\\Phi}{\\Delta t}", "Rate of flux change.", [`$\\mathcal{E} = ${fmtNum(dPhi / dt)}\\text{ V}$`], `1 匝线圈磁通量变化 $${dPhi}\\text{ Wb}$ 用时 $${dt}\\text{ s}$，电动势？`, [`$${dPhi}$`, `$${fmtNum(dPhi / dt)}\\text{ V}$`, `$${dt}$`, "$0$"], "法拉第定律。", [`得 ${fmtNum(dPhi / dt)}\\text{ V}$`]);
      if (t === 1) return q(0, `Lenz's law states induced current opposes?`, ["Change in flux", "Flux magnitude", "Wire resistance", "Battery EMF"], "\\mathcal{E} = -N\\frac{d\\Phi}{dt}", "Opposes *change* in flux.", ["Energy conservation."], `楞次定律阻碍的是？`, ["磁通量的变化", "原磁通大小", "导线电阻", "电源电动势"], "阻碍变化。", ["磁通量变化。"]);
      if (t === 2) return q(2, `Flux $\\Phi = BA\\cos\\theta$ is zero when plane of loop is?`, ["Perpendicular to $B$", "At $45^\\circ$", "Parallel to $B$", "Rotating"], "\\cos 90^\\circ = 0", "Normal is $\\perp$ to $B$.", ["Zero field lines pierce loop."], `线圈平面与磁场方向怎样时磁通量为 0？`, ["垂直", "$45^\\circ$", "平行", "旋转"], "法线与磁场垂直。", ["平行时为 0。"]);
      if (t === 3) return q(1, `Doubling turns $N$ at fixed $\\Delta\\Phi/\\Delta t$ changes induced EMF to?`, ["$0.5\\mathcal{E}$", "$2\\mathcal{E}$", "$\\mathcal{E}^2$", "Unchanged"], "\\mathcal{E} \\propto N", "Direct proportionality.", ["Twice the turns."], `匝数加倍时感应电动势变为？`, ["$0.5\\mathcal{E}$", "$2\\mathcal{E}$", "$\\mathcal{E}^2$", "不变"], "与匝数成正比。", ["变为 $2\\mathcal{E}$。"]);
      return q(0, `Self-induced EMF opposes change in?`, ["Current", "Voltage", "Charge", "Mass"], "\\mathcal{E}_L = -L\\frac{dI}{dt}", "Inductance resists current change.", ["Back EMF."], `自感电动势阻碍的是？`, ["电流变化", "电压", "电荷", "质量"], "阻碍电流变化。", ["电流变化。"]);
    },

    kinetic_theory: (i) => {
      const t = i % 5;
      if (t === 0) return q(1, `Average translational kinetic energy of gas molecules depends mainly on?`, ["Volume", "Temperature", "Mass only", "Density"], "\\bar{K} = \\frac{3}{2}k_B T", "Proportional to Kelvin $T$.", ["Higher $T$ means higher $\\bar{K}$."], `气体分子平均平动动能主要取决于？`, ["体积", "温度", "质量", "密度"], "与热力学温度成正比。", ["取决于温度。"]);
      if (t === 1) return q(0, `Convert $27^\\circ\\text{C}$ to Kelvin?`, ["$300\\text{ K}$", "$246\\text{ K}$", "$273\\text{ K}$", "$327\\text{ K}$"], "T = t_c + 273", "Add 273.", ["$27 + 273 = 300\\text{ K}$."], `$27^\\circ\\text{C}$ 对应热力学温度？`, ["$300\\text{ K}$", "$246\\text{ K}$", "$273\\text{ K}$", "$327\\text{ K}$"], "加 273。", ["得 $300\\text{ K}$。"]);
      if (t === 2) return q(2, `Diffusion in gases is faster than in liquids mainly because?`, ["Zero gravity", "Higher charge", "Larger mean free path & speed", "No collisions"], "v_{\\text{rms}} \\propto \\sqrt{T/M}", "Rapid molecular motion.", ["Faster mixing."], `气体扩散通常比液体快是因为？`, ["无重力", "带电更多", "分子速率大且间距大", "无碰撞"], "分子运动更快。", ["速率大且间距大。"]);
      if (t === 3) return q(1, `Molecular force is attractive when intermolecular distance $r$ is?`, ["Zero", "Slightly greater than $r_0$", "Much less than $r_0$", "Infinite"], "r > r_0 \\implies F < 0", "Repulsive at short range, attractive near $r_0$.", ["Zero at $r = r_0$."], `分子间距略大于 $r_0$ 时分子力表现为？`, ["零", "引力", "斥力", "无穷大"], "平衡距离外侧为引力。", ["表现为引力。"]);
      return q(0, `One mole of any ideal gas contains Avogadro's number $N_A$ of?`, ["Particles", "Kilograms", "Joules", "Pascals"], "N = n N_A", "Count per mole.", ["Same count for all gases."], `1 mol 任何理想气体含有的分子数是？`, ["$N_A$ 个", "质量相同", "动能相同", "体积相同"], "阿伏伽德罗常数。", ["$N_A$ 个。"]);
    },

    ideal_gas: (i) => {
      const t = i % 5;
      if (t === 0) return q(1, `At fixed $n$ and $T$, doubling volume $V$ changes pressure $P$ to?`, ["$2P$", "$0.5P$", "$4P$", "$P$"], "pV = \\text{const}", "Boyle's law.", ["Inverse relation."], `温度、物质的量不变，体积加倍时压强变为？`, ["$2P$", "$0.5P$", "$4P$", "$P$"], "玻意耳定律。", ["变为 $0.5P$。"]);
      if (t === 1) return q(0, `At fixed $n$ and $V$, doubling Kelvin $T$ changes pressure $P$ to?`, ["$2P$", "$0.5P$", "$P$", "$0$"], "p/T = \\text{const}", "Gay-Lussac's law.", ["Direct relation."], `体积、物质的量不变，热力学温度加倍时压强变为？`, ["$2P$", "$0.5P$", "$P$", "$0$"], "查理定律。", ["变为 $2P$。"]);
      if (t === 2) return q(2, `Ideal gas law equation is?`, ["$p/V = nRT$", "$pV = T$", "$pV = nRT$", "$p + V = nRT$"], "pV = nRT", "State equation of ideal gas.", ["Use Kelvin $T$."], `理想气体状态方程是？`, ["$p/V=nRT$", "$pV=T$", "$pV=nRT$", "$p+V=nRT$"], "状态方程。", ["得 $pV=nRT$。"]);
      if (t === 3) return q(1, `At fixed $n$ and $p$, halving Kelvin $T$ changes volume $V$ to?`, ["$2V$", "$0.5V$", "$V$", "$0.25V$"], "V/T = \\text{const}", "Charles's law.", ["Direct with $T$."], `压强不变、温度减半时体积变为？`, ["$2V$", "$0.5V$", "$V$", "$0.25V$"], "盖-吕萨克定律。", ["变为 $0.5V$。"]);
      return q(0, `In $pV = nRT$, $T$ must be expressed in?`, ["Kelvin (K)", "Celsius (°C)", "Fahrenheit (°F)", "Rankine"], "T(K) = t(°C) + 273.15", "Absolute temperature scale.", ["Avoids negative/zero errors."], `理想气体方程中温度 $T$ 必须使用？`, ["热力学温标 (K)", "摄氏温标", "华氏温标", "任意单位"], "必须用绝对温标。", ["热力学温标 (K)。"]);
    },

    first_law_thermo: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, qIn = 30 * b, wOn = 10 * b;
      if (t === 0) return q(1, `First law: $Q=${qIn}\\text{ J}$ added, $W=${wOn}\\text{ J}$ done on gas. $\\Delta U$?`, [`$${qIn - wOn}$`, `$${qIn + wOn}$`, `$${wOn}$`, "$0$"], "\\Delta U = Q + W", "Sum heat and work on system.", [`$\\Delta U = ${qIn + wOn}\\text{ J}$`], `吸热 $${qIn}\\text{ J}$、外界对气体做功 $${wOn}\\text{ J}$，内能变化？`, [`$${qIn - wOn}$`, `$${qIn + wOn}$`, `$${wOn}$`, "$0$"], "热力学第一定律。", [`得 ${qIn + wOn}\\text{ J}$`]);
      if (t === 1) return q(0, `Work done by gas during isochoric heating is?`, ["$0$", "$p\\Delta V$", "$Q$", "$nR\\Delta T$"], "W = 0", "No volume change.", ["All heat changes $\\Delta U$."], `等容加热过程气体对外做功？`, ["$0$", "$p\\Delta V$", "$Q$", "$nR\\Delta T$"], "体积不变。", ["做功为 0。"]);
      if (t === 2) return q(2, `In an adiabatic process ($Q = 0$), $\\Delta U$ equals?`, ["$0$", "$-W$", "$W$", "$pV$"], "\\Delta U = W", "Zero heat exchange.", ["Internal energy from work."], `绝热过程中内能变化等于？`, ["$0$", "$-W$", "$W$", "$pV$"], "$Q=0$。", ["等于外界做功。"]);
      if (t === 3) return q(1, `For an isothermal ideal-gas process, $\\Delta U$ is?`, ["$Q$", "$0$", "$-W$", "$nR\\Delta T$"], "\\Delta U = 0", "Temperature is constant.", ["$Q = -W$."], `理想气体等温过程内能变化为？`, ["$Q$", "$0$", "$-W$", "$nR\\Delta T$"], "温度不变。", ["内能变化为 0。"]);
      return q(0, `Second law of thermodynamics forbids?`, ["100% heat-to-work engine", "Heat flow hot to cold", "Entropy increase", "Work into heat"], "\\eta_c = 1 - T_c/T_h < 1", "Cannot convert all heat cyclically.", ["Requires cold reservoir."], `热力学第二定律禁止的是？`, ["单一热源吸热全做功", "热量从高温传低温", "孤立系统熵增", "机械能转内能"], "效率小于 1。", ["单一热源全做功。"]);
    },

    geo_optics: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, n = 1.5;
      const fLen = fmtNum(1 / b);
      if (t === 0) return q(1, `Light speed in medium with $n=1.5$ ($c=3\\times 10^8\\text{ m/s}$)?`, [`$3\\times 10^8$`, `$2\\times 10^8$`, `$4.5\\times 10^8$`, "$0$"], "v = c/n", "Divide $c$ by $n$.", [`$v = 2\\times 10^8\\text{ m/s}$`], `折射率 $n=1.5$ 介质中的光速？`, [`$3\\times 10^8$`, `$2\\times 10^8$`, `$4.5\\times 10^8$`, "$0$"], "折射率公式。", [`得 $2\\times 10^8\\text{ m/s}$`], {}, refractionDiagram(1.0, n));
      if (t === 1) return q(0, `Total internal reflection requires light going from?`, ["Higher $n$ to lower $n$", "Lower $n$ to higher $n$", "Air to glass", "Vacuum to water"], "n_1 > n_2,\\; \\theta_i \\ge \\theta_c", "Optically denser to rarer.", ["Past critical angle."], `全反射要求光从？`, ["光密到光疏介质", "光疏到光密介质", "空气到玻璃", "真空到水"], "光密到光疏。", ["光密到光疏。"]);
      if (t === 2) return q(2, `Critical angle $\\sin\\theta_c$ for $(n_1, n_2)$ with $n_1 > n_2$?`, ["$n_1/n_2$", "$n_1 n_2$", "$n_2/n_1$", "$1$"], "\\sin\\theta_c = n_2/n_1", "Refracted angle is $90^\\circ$.", ["Always $\\le 1$."], `临界角正弦 $\\sin\\theta_c$ 等于？`, ["$n_1/n_2$", "$n_1 n_2$", "$n_2/n_1$", "$1$"], "折射角 $90^\\circ$。", [`得 $n_2/n_1$`]);
      if (t === 3) return q(1, `Focal length of a thin lens with power $+${b}\\text{ D}$?`, [`$${b}\\text{ m}$`, `$${fLen}\\text{ m}$`, "$-1\\text{ m}$", "$0$"], "f = 1/P", "Reciprocal of power.", [`$f = ${fLen}\\text{ m}$`], `光焦度 $+${b}\\text{ D}$ 透镜焦距？`, [`$${b}\\text{ m}$`, `$${fLen}\\text{ m}$`, "$-1\\text{ m}$", "$0$"], "焦距与光焦度互为倒数。", [`得 ${fLen}\\text{ m}$`]);
      return q(0, `Angles in Snell's law are measured relative to?`, ["The normal", "The boundary", "The lens axis", "The ray"], "n_1\\sin\\theta_1 = n_2\\sin\\theta_2", "Always measure from normal.", ["Avoids grazing errors."], `折射定律中的角度相对什么测量？`, ["法线", "界面", "光轴", "光线"], "相对法线。", ["相对法线。"]);
    },

    physical_optics: (i) => {
      const t = i % 5;
      if (t === 0) return q(1, `Halving slit spacing $d$ in double slit changes fringe spacing $\\Delta y = \\lambda L/d$?`, ["Halves", "Doubles", "Unchanged", "Zero"], "\\Delta y = \\lambda L/d", "Inverse with $d$.", ["$\\Delta y'=2\\Delta y$."], `双缝间距减半，条纹间距变为？`, ["减半", "加倍", "不变", "为零"], "与缝距成反比。", ["加倍。"]);
      if (t === 1) return q(0, `Bright fringe path difference condition?`, ["$k\\lambda$", "$(k+0.5)\\lambda$", "$\\lambda/4$", "$0$"], "\\Delta r = k\\lambda", "Integer wavelengths.", ["$k = 0,1,2,\\dots$"], `明条纹光程差条件？`, ["$k\\lambda$", "$(k+0.5)\\lambda$", "$\\lambda/4$", "$0$"], "波长整数倍。", ["得 $k\\lambda$。"]);
      if (t === 2) return q(2, `Dark fringe path difference condition?`, ["$k\\lambda$", "$2k\\lambda$", "$(k+\\frac{1}{2})\\lambda$", "$\\lambda$"], "\\Delta r = (k+\\frac{1}{2})\\lambda", "Half-integer shift.", ["Destructive interference."], `暗条纹光程差条件？`, ["$k\\lambda$", "$2k\\lambda$", "$(k+\\frac{1}{2})\\lambda$", "$\\lambda$"], "半波长奇数倍。", ["得 $(k+1/2)\\lambda$。"]);
      if (t === 3) return q(1, `Replacing red with violet light makes double-slit fringes?`, ["Wider", "Closer together", "Disappear", "Unchanged"], "\\Delta y \\propto \\lambda", "Shorter wavelength.", ["Smaller spacing."], `红光换紫光，条纹会？`, ["变宽", "变密", "消失", "不变"], "紫光波长更短。", ["变密。"]);
      return q(0, `Anti-reflection coatings rely primarily on?`, ["Destructive interference", "Total absorption", "Refraction only", "Polarization"], "2nd = (m+\\frac{1}{2})\\lambda", "Reflected rays cancel.", ["Higher transmission."], `增透膜主要利用了？`, ["干涉相消", "完全吸收", "仅折射", "偏振"], "反射光相消。", ["干涉相消。"]);
    },

    photoelectric: (i) => {
      const t = i % 5;
      if (t === 0) return q(1, `At fixed $f > f_0$, increasing intensity increases?`, ["Max kinetic energy", "Photoelectron rate", "Work function", "Threshold frequency"], "I \\propto N_{\\text{photons}}", "More photons per second.", ["Stopping potential unchanged."], `频率大于极限频率时，增大光强会增大？`, ["最大初动能", "单位时间光电子数", "逸出功", "极限频率"], "光强对应光子数率。", ["光电子数率。"]);
      if (t === 1) return q(0, `Einstein's photoelectric equation?`, ["$K_{\\max} = hf - W_0$", "$E = mc^2$", "$p = h/\\lambda$", "$K = mv^2$"], "hf = W_0 + K_{\\max}", "Photon energy balance.", ["Threshold at $hf=W_0$."], `光电效应方程是？`, ["$K_{\\max}=hf-W_0$", "$E=mc^2$", "$p=h/\\lambda$", "$K=mv^2$"], "能量守恒。", ["得 $K_{\\max}=hf-W_0$。"]);
      if (t === 2) return q(2, `de Broglie wavelength for momentum $p$?`, ["$hp$", "$p/h$", "$h/p$", "$h/p^2$"], "\\lambda = h/p", "Wave-particle duality.", ["Inverse with $p$."], `德布罗意波长公式？`, ["$hp$", "$p/h$", "$h/p$", "$h/p^2$"], "物质波。", ["得 $\\lambda=h/p$。"]);
      if (t === 3) return q(1, `Photon energy emitted during $E_n \\to E_m$ ($E_n > E_m$)?`, ["$E_n+E_m$", "$E_n-E_m$", "$E_m-E_n$", "$0$"], "hf = E_n - E_m", "Positive energy gap.", ["Bohr frequency rule."], `跃迁 $E_n\\to E_m$ 辐射光子能量？`, ["$E_n+E_m$", "$E_n-E_m$", "$E_m-E_n$", "$0$"], "能级差。", ["得 $E_n-E_m$。"]);
      return q(0, `Stopping potential $V_s$ satisfies?`, ["$eV_s = K_{\\max}$", "$eV_s = W_0$", "$eV_s = hf$", "$eV_s = c$"], "eV_s = K_{\\max}", "Stops fastest electrons.", ["Independent of $R$."], `遏止电压满足？`, ["$eV_s=K_{\\max}$", "$eV_s=W_0$", "$eV_s=hf$", "$eV_s=c$"], "阻挡最快电子。", ["得 $eV_s=K_{\\max}$。"]);
    },

    atomic_nuclear: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, nHalf = 1 + (i % 4), n0 = 80 * b, rem = n0 / (2 ** nHalf);
      if (t === 0) return q(1, `After $${nHalf}$ half-lives from $${n0}$ nuclei, remaining count?`, [`$${n0}$`, `$${fmtNum(rem)}$`, `$${fmtNum(n0 / nHalf)}$`, "$0$"], "N = N_0 (1/2)^n", "Halve each half-life.", [`$N = ${fmtNum(rem)}$`], `初始 $${n0}$ 个核经 $${nHalf}$ 个半衰期剩余？`, [`$${n0}$`, `$${fmtNum(rem)}$`, `$${fmtNum(n0 / nHalf)}$`, "$0$"], "指数衰减。", [`得 ${fmtNum(rem)}`]);
      if (t === 1) return q(0, `Mass-energy equivalence equation?`, ["$E = \\Delta m c^2$", "$E = \\Delta m c$", "$E = \\frac{1}{2}\\Delta m c^2$", "$E = \\Delta m/c^2$"], "E = \\Delta m c^2", "Mass defect times $c^2$.", ["Huge energy release."], `质能方程是？`, ["$E=\\Delta m c^2$", "$E=\\Delta m c$", "$E=\\frac{1}{2}\\Delta m c^2$", "$E=\\Delta m/c^2$"], "质能关系。", ["得 $E=\\Delta m c^2$。"]);
      if (t === 2) return q(2, `Balanced nuclear reactions conserve mass number and?`, ["Neutron count", "Half-life", "Charge (atomic number)", "Decay constant"], "\\sum A = \\text{const},\\; \\sum Z = \\text{const}", "Nucleons and charge.", ["Check superscripts/subscripts."], `核反应配平需守恒质量数与？`, ["中子数", "半衰期", "电荷数", "衰变常量"], "质量数与电荷数守恒。", ["电荷数守恒。"]);
      if (t === 3) return q(1, `Radioactive half-life depends mainly on?`, ["Temperature", "Nuclear structure", "Pressure", "Sample mass"], "T_{1/2} = \\ln 2 / \\lambda", "Intrinsic nuclear property.", ["Unaffected by chemistry."], `半衰期主要取决于？`, ["温度", "原子核内部结构", "压强", "质量"], "不受外界条件影响。", ["由核结构决定。"]);
      return q(0, `Nuclear fission splits a heavy nucleus into?`, ["Lighter nuclei + neutrons", "Electrons + photons", "Alpha rays only", "Protons only"], "A_{\\text{heavy}} \\to A_1 + A_2 + k n", "Releases binding energy.", ["Reactor basis."], `重核裂变生成？`, ["中等质量核与中子", "电子与光子", "仅 $\\alpha$ 射线", "仅质子"], "释放核能。", ["中等核与中子。"]);
    }
  };

  function buildQuestions(topicKey) {
    const gen = GENERATORS[topicKey];
    if (!gen) {
      console.warn(`[CSCA_PHYSICS_BANK] Unknown topicKey: ${topicKey}`);
      return [];
    }

    const seenQ = new Set();
    const out = [];
    let guard = 0;
    const maxAttempts = 120;

    while (out.length < 25 && guard < maxAttempts) {
      const slot = guard;
      guard++;

      const base = tagVariant(gen(slot), slot);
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
