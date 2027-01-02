window.CSCA_PHYSICS_BANK = (() => {
  const MODULES = [
    { key: "mechanics", en: "Mechanics", zh: "力学" },
    { key: "thermo", en: "Thermodynamics", zh: "热学" },
    { key: "electromagnetism", en: "Electromagnetism", zh: "电磁学" },
    { key: "optics_waves", en: "Waves & Optics", zh: "振动、波与光学" },
    { key: "modern", en: "Modern Physics", zh: "近代物理" }
  ];

  const TOPICS = [
    { key: "kinematics", module: "mechanics", en: { name: "Kinematics", scope: "SUVAT, free fall, projectile range, v-t slopes" }, zh: { name: "运动学", scope: "匀变速公式、自由落体、抛体与 v-t 图像" } },
    { key: "dynamics", module: "mechanics", en: { name: "Newton's Laws & Forces", scope: "F=ma, inclines, friction, tension, equilibrium" }, zh: { name: "牛顿定律与受力分析", scope: "牛顿第二定律、斜面、摩擦力、张力与平衡" } },
    { key: "energy_momentum", module: "mechanics", en: { name: "Work, Energy & Momentum", scope: "Kinetic/potential energy, impulse, collisions" }, zh: { name: "功、能与动量", scope: "动能势能、冲量、动量守恒与碰撞" } },
    { key: "circular_grav", module: "mechanics", en: { name: "Circular Motion & Gravitation", scope: "Centripetal force, orbital velocity, Kepler ratios" }, zh: { name: "圆周运动与万有引力", scope: "向心力、环绕速度与开普勒比例" } },
    { key: "thermo_laws", module: "thermo", en: { name: "Gas Laws & First Law", scope: "Ideal gas, isothermal/isobaric work, internal energy" }, zh: { name: "气体定律与热力学第一定律", scope: "理想气体、等温等压做功与内能" } },
    { key: "heat_transfer", module: "thermo", en: { name: "Calorimetry & Phase Changes", scope: "Specific heat, mixing equilibrium, latent heat" }, zh: { name: "量热学与物态变化", scope: "比热容、热平衡混合与相变吸放热" } },
    { key: "electrostatics", module: "electromagnetism", en: { name: "Electrostatics & Fields", scope: "Coulomb's law, E-field, potential, capacitors" }, zh: { name: "静电场与电容器", scope: "库仑定律、电场强度、电势与电容" } },
    { key: "circuits", module: "electromagnetism", en: { name: "DC Circuits & EMF", scope: "Ohm's law, series/parallel, terminal voltage, power" }, zh: { name: "直流电路与电动势", scope: "欧姆定律、串并联、路端电压与功率" } },
    { key: "magnetism", module: "electromagnetism", en: { name: "Magnetic Fields & Lorentz Force", scope: "Lorentz force, cyclotron radius, Ampere force" }, zh: { name: "磁场与洛伦兹力", scope: "洛伦兹力、回旋半径与安培力" } },
    { key: "induction", module: "electromagnetism", en: { name: "Electromagnetic Induction", scope: "Faraday's law, Lenz's law, induced current, AC RMS" }, zh: { name: "电磁感应与交流电", scope: "法拉第定律、楞次定律、感应电流与有效值" } },
    { key: "shm_waves", module: "optics_waves", en: { name: "SHM & Mechanical Waves", scope: "Pendulum period, v = f*lambda, Doppler shifts" }, zh: { name: "简谐运动与机械波", scope: "单摆周期、波速公式与多普勒效应" } },
    { key: "geo_optics", module: "optics_waves", en: { name: "Geometric Optics", scope: "Snell's law, total internal reflection, lens formula" }, zh: { name: "几何光学", scope: "折射定律、全反射与透镜成像" } },
    { key: "wave_optics", module: "optics_waves", en: { name: "Wave Optics", scope: "Double-slit fringe spacing, path difference" }, zh: { name: "波动光学", scope: "双缝干涉条纹间距与光程差" } },
    { key: "photoelectric", module: "modern", en: { name: "Photoelectric Effect", scope: "Photon energy, work function, stopping potential" }, zh: { name: "光电效应", scope: "光子能量、逸出功与遏止电压" } },
    { key: "atomic_models", module: "modern", en: { name: "Bohr Model & Spectra", scope: "Energy transitions, Rydberg/photon frequency" }, zh: { name: "玻尔模型与能级跃迁", scope: "能级差、辐射频率与跃迁规律" } },
    { key: "nuclear", module: "modern", en: { name: "Nuclear Physics & Decay", scope: "Half-life, mass defect, binding energy, fission" }, zh: { name: "原子核与衰变", scope: "半衰期、质能方程与结合能" } }
  ];

  const FLASHCARDS = [
    { en: { title: "Newton's Second Law", formula: "\\vec{F}_{\\text{net}} = m\\vec{a}" }, zh: { title: "牛顿第二定律", formula: "\\vec{F}_{\\text{net}} = m\\vec{a}" } },
    { en: { title: "Kinetic Energy", formula: "E_k = \\frac{1}{2}mv^2" }, zh: { title: "动能公式", formula: "E_k = \\frac{1}{2}mv^2" } },
    { en: { title: "First Law of Thermo", formula: "\\Delta U = Q + W" }, zh: { title: "热力学第一定律", formula: "\\Delta U = Q + W" } },
    { en: { title: "Cyclotron Radius", formula: "r = \\frac{mv}{qB}" }, zh: { title: "回旋半径", formula: "r = \\frac{mv}{qB}" } },
    { en: { title: "Faraday's Law", formula: "\\mathcal{E} = -N\\frac{\\Delta \\Phi_B}{\\Delta t}" }, zh: { title: "法拉第电磁感应", formula: "\\mathcal{E} = -N\\frac{\\Delta \\Phi_B}{\\Delta t}" } },
    { en: { title: "Photoelectric Effect", formula: "K_{\\max} = hf - \\phi_0" }, zh: { title: "光电效应方程", formula: "K_{\\max} = hf - \\phi_0" } }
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
      "$0$", "$1\\text{ m/s}$", "$2\\text{ m/s}$", "$3\\text{ N}$", "$4\\text{ N}$",
      "$5\\text{ J}$", "$6\\text{ J}$", "$8\\text{ m}$", "$9\\text{ m}$", "$10\\text{ V}$",
      "$12\\text{ A}$", "$14\\text{ W}$", "$15\\text{ s}$", "$16\\text{ J}$", "$18\\text{ K}$",
      "$20\\text{ N}$", "$24\\text{ W}$", "$36\\text{ J}$", "$-1$", "$-2$",
      "$-3$", "$\\frac{1}{2}$", "$\\frac{1}{4}$", "$\\frac{1}{8}$", "$\\emptyset$"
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

  function numClean(val) {
    return Number.isInteger(val) ? String(val) : String(Number(val.toFixed(2)));
  }

  function svgDataUri(svg) {
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
  }

  function inclineDiagram(angleDeg, label) {
    return svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="280" height="156" viewBox="0 0 280 156">
        <rect width="280" height="156" rx="10" fill="#0b1220"/>
        <polygon points="32,128 244,128 244,44" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2"/>
        <rect x="132" y="68" width="32" height="24" rx="3" transform="rotate(-19 148 80)" fill="#0284c7" stroke="#e2e8f0" stroke-width="1.5"/>
        <text x="68" y="121" fill="#fde68a" font-size="11" font-family="sans-serif">${angleDeg}°</text>
        <text x="150" y="36" fill="#e2e8f0" font-size="11" font-family="sans-serif">${label}</text>
      </svg>
    `);
  }

  function fieldDiagram(symbol, label) {
    return svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="280" height="156" viewBox="0 0 280 156">
        <rect width="280" height="156" rx="10" fill="#0b1220"/>
        <rect x="24" y="20" width="232" height="116" rx="8" fill="rgba(14,165,233,0.08)" stroke="#1e293b"/>
        <text x="54" y="54" fill="#38bdf8" font-size="14" font-family="monospace">${symbol}  ${symbol}  ${symbol}  ${symbol}</text>
        <text x="54" y="96" fill="#38bdf8" font-size="14" font-family="monospace">${symbol}  ${symbol}  ${symbol}  ${symbol}</text>
        <text x="110" y="130" fill="#fde68a" font-size="11" font-family="sans-serif">${label}</text>
      </svg>
    `);
  }

  function waveDiagram(label) {
    return svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="280" height="156" viewBox="0 0 280 156">
        <rect width="280" height="156" rx="10" fill="#0b1220"/>
        <line x1="20" y1="78" x2="260" y2="78" stroke="#334155" stroke-width="1.5"/>
        <path d="M 24 78 Q 54 22 84 78 T 144 78 T 204 78 T 256 78" fill="none" stroke="#38bdf8" stroke-width="2.3"/>
        <text x="172" y="34" fill="#fde68a" font-size="11" font-family="sans-serif">${label}</text>
      </svg>
    `);
  }

  function circuitDiagram(label) {
    return svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="280" height="156" viewBox="0 0 280 156">
        <rect width="280" height="156" rx="10" fill="#0b1220"/>
        <rect x="52" y="34" width="176" height="88" rx="6" fill="none" stroke="#38bdf8" stroke-width="2"/>
        <rect x="116" y="24" width="48" height="20" rx="3" fill="#0f172a" stroke="#fbbf24" stroke-width="1.8"/>
        <text x="108" y="140" fill="#e2e8f0" font-size="11" font-family="sans-serif">${label}</text>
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
        trap: m.trapZh || "审题时先统一国际单位制（SI），再判断方向符号与边界条件。",
        check: m.checkZh || `核对 ${correctValue} 的量纲与数量级是否符合物理规律。`
      };
    }

    return {
      correctLabel: letter,
      correctValue,
      summary: `Correct choice is ${letter} (${correctValue}). ${side.e}`,
      formula: side.f,
      steps: side.s,
      trap: m.trapEn || "Convert to SI units and verify direction signs before committing to the final answer.",
      check: m.checkEn || `Verify units and physical limits for ${correctValue}.`
    };
  }

  const GENERATORS = {
    kinematics: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, v0 = 2 * b, a = b + 1, sec = 2 + (i % 3);
      if (t === 0) return q(1, `A particle starts at $v_0=${v0}\\text{ m/s}$ with $a=${a}\\text{ m/s}^2$. Find $v$ at $t=${sec}\\text{ s}$.`, [`$${v0 + a * (sec - 1)}\\text{ m/s}$`, `$${v0 + a * sec}\\text{ m/s}$`, `$${a * sec}\\text{ m/s}$`, `$${v0 * sec}\\text{ m/s}$`], "v = v_0 + at", "Linear velocity increase under constant acceleration.", [`$v=${v0}+${a}\\times${sec}=${v0+a*sec}\\text{ m/s}$.`], `质点初速 $v_0=${v0}\\text{ m/s}$，加速度 $a=${a}\\text{ m/s}^2$，求 $t=${sec}\\text{ s}$ 时速度。`, [`$${v0 + a * (sec - 1)}\\text{ m/s}$`, `$${v0 + a * sec}\\text{ m/s}$`, `$${a * sec}\\text{ m/s}$`, `$${v0 * sec}\\text{ m/s}$`], "匀变速速度公式。", [`得 ${v0+a*sec}\\text{ m/s}。`]);
      if (t === 1) {
        const h = 5 * sec * sec;
        return q(0, `Free fall from rest ($g=10\\text{ m/s}^2$): distance fallen in $${sec}\\text{ s}$ is:`, [`$${h}\\text{ m}$`, `$${10 * sec}\\text{ m}$`, `$${h * 2}\\text{ m}$`, `$${5 * sec}\\text{ m}$`], "h = \\frac{1}{2}gt^2", "Half gravity times time squared.", [`$0.5\\times 10\\times ${sec}^2=${h}\\text{ m}$.`], `自由落体（$g=10\\text{ m/s}^2$），$${sec}\\text{ s}$ 内下落高度为：`, [`$${h}\\text{ m}$`, `$${10 * sec}\\text{ m}$`, `$${h * 2}\\text{ m}$`, `$${5 * sec}\\text{ m}$`], "自由落体位移公式。", [`得 ${h}\\text{ m}。`]);
      }
      if (t === 2) return q(2, `Displacement under $v_0=0, a=${2 * b}\\text{ m/s}^2, t=${sec}\\text{ s}$:`, [`$${b * sec}\\text{ m}$`, `$${2 * b * sec}\\text{ m}$`, `$${b * sec * sec}\\text{ m}$`, `$${4 * b * sec}\\text{ m}$`], "x = \\frac{1}{2}at^2", "Substitute $a$ and $t^2$.", [`$0.5(${2*b})(${sec}^2)=${b*sec*sec}\\text{ m}$.`], `初速为 0，$a=${2*b}\\text{ m/s}^2$，$t=${sec}\\text{ s}$ 的位移是：`, [`$${b * sec}\\text{ m}$`, `$${2 * b * sec}\\text{ m}$`, `$${b * sec * sec}\\text{ m}$`, `$${4 * b * sec}\\text{ m}$`], "位移公式。", [`得 ${b*sec*sec}\\text{ m}。`]);
      if (t === 3) return q(1, `Slope of a position-time graph represents:`, ["Acceleration", "Velocity", "Impulse", "Mass"], "v = \\frac{dx}{dt}", "Derivative of position with respect to time.", ["$dx/dt = v$."], `位移-时间（$x$-$t$）图像的斜率表示：`, ["加速度", "速度", "冲量", "质量"], "导数即瞬时速度。", ["斜率为速度。"]);
      const v = 4 * b;
      const stopDist = numClean((v * v) / (4 * b));
      return q(0, `Stopping distance from $v=${v}\\text{ m/s}$ with deceleration $a=-${2 * b}\\text{ m/s}^2$:`, [`$${stopDist}\\text{ m}$`, `$${numClean((v * v) / (2 * b))}\\text{ m}$`, `$${numClean(v / (2 * b))}\\text{ m}$`, `$${2 * v}\\text{ m}$`], "v^2 = v_0^2 + 2ax", "Set final velocity to 0.", [`$x = v^2/(2a) = ${stopDist}\\text{ m}$.`], `初速 $v=${v}\\text{ m/s}$、减速 $a=-${2*b}\\text{ m/s}^2$ 的刹车距离是：`, [`$${stopDist}\\text{ m}$`, `$${numClean((v * v) / (2 * b))}\\text{ m}$`, `$${numClean(v / (2 * b))}\\text{ m}$`, `$${2 * v}\\text{ m}$`], "末速为 0 的运动学公式。", [`得 ${stopDist}\\text{ m}。`]);
    },

    dynamics: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, m = b + 1, a = 2 + (i % 3);
      if (t === 0) return q(1, `Net force on a $${m}\\text{ kg}$ block with $a=${a}\\text{ m/s}^2$:`, [`$${m * a - 1}\\text{ N}$`, `$${m * a}\\text{ N}$`, `$${m + a}\\text{ N}$`, `$${m * a * 2}\\text{ N}$`], "F = ma", "Multiply mass by acceleration.", [`$${m}\\times${a}=${m*a}\\text{ N}$.`], `质量 $${m}\\text{ kg}$、加速度 $${a}\\text{ m/s}^2$ 的合力为：`, [`$${m * a - 1}\\text{ N}$`, `$${m * a}\\text{ N}$`, `$${m + a}\\text{ N}$`, `$${m * a * 2}\\text{ N}$`], "牛顿第二定律。", [`得 ${m*a}\\text{ N}。`], {}, inclineDiagram(30, `m=${m}kg`));
      if (t === 1) return q(0, `Normal force on a horizontal floor for mass $${m}\\text{ kg}$ ($g=10\\text{ m/s}^2$):`, [`$${10 * m}\\text{ N}$`, `$${m}\\text{ N}$`, `$${5 * m}\\text{ N}$`, "$0\\text{ N}$"], "N = mg", "Vertical equilibrium gives $N=mg$.", [`$10\\times${m}=${10*m}\\text{ N}$.`], `水平面上质量 $${m}\\text{ kg}$ 的支持力为（$g=10$）：`, [`$${10 * m}\\text{ N}$`, `$${m}\\text{ N}$`, `$${5 * m}\\text{ N}$`, "$0\\text{ N}$"], "竖直平衡。", [`得 ${10*m}\\text{ N}。`]);
      if (t === 2) return q(2, `Kinetic friction $f_k = \\mu_k N$ with $\\mu_k = 0.2$ and $N = ${50 * b}\\text{ N}$:`, [`$${5 * b}\\text{ N}$`, `$${20 * b}\\text{ N}$`, `$${10 * b}\\text{ N}$`, `$${50 * b}\\text{ N}$`], "f_k = \\mu_k N", "Multiply $\\mu_k$ by $N$.", [`$0.2\\times ${50*b}=${10*b}\\text{ N}$.`], `已知 $\\mu_k=0.2$，$N=${50*b}\\text{ N}$，滑动摩擦力为：`, [`$${5 * b}\\text{ N}$`, `$${20 * b}\\text{ N}$`, `$${10 * b}\\text{ N}$`, `$${50 * b}\\text{ N}$`], "滑动摩擦力公式。", [`得 ${10*b}\\text{ N}。`]);
      if (t === 3) return q(1, `Action-reaction pairs according to Newton's third law are:`, ["Equal and on the same body", "Equal, opposite, on different bodies", "Zero sum on one body", "Always gravitational"], "\\vec{F}_{AB} = -\\vec{F}_{BA}", "Act on two interacting objects.", ["Opposite directions, different bodies."], `牛顿第三定律的作用力与反作用力：`, ["大小相等、作用于同一物体", "大小相等、方向相反、作用于不同物体", "合力恒为零", "必为万有引力"], "异体等大反向。", ["作用于不同物体。"]);
      return q(0, `Tension in a vertical cable lifting mass $${m}\\text{ kg}$ at $a=${a}\\text{ m/s}^2$ ($g=10$):`, [`$${m * (10 + a)}\\text{ N}$`, `$${m * (10 - a)}\\text{ N}$`, `$${10 * m}\\text{ N}$`, `$${m * a}\\text{ N}$`], "T - mg = ma", "Upward acceleration adds $ma$.", [`$T=${m}(10+${a})=${m*(10+a)}\\text{ N}$.`], `竖直向上加速 $${a}\\text{ m/s}^2$ 提升 $${m}\\text{ kg}$ 的拉力（$g=10$）：`, [`$${m * (10 + a)}\\text{ N}$`, `$${m * (10 - a)}\\text{ N}$`, `$${10 * m}\\text{ N}$`, `$${m * a}\\text{ N}$`], "超重拉力公式。", [`得 ${m*(10+a)}\\text{ N}。`]);
    },

    energy_momentum: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, m = 2, v = 2 * b;
      if (t === 0) return q(1, `Kinetic energy of $m=${m}\\text{ kg}$ at $v=${v}\\text{ m/s}$:`, [`$${m * v}\\text{ J}$`, `$${0.5 * m * v * v}\\text{ J}$`, `$${m * v * v}\\text{ J}$`, `$${v * v}\\text{ J}$`], "E_k = \\frac{1}{2}mv^2", "Half $m$ times $v^2$.", [`$0.5(2)(${v}^2)=${v*v}\\text{ J}$.`], `质量 $m=${m}\\text{ kg}$、速度 $v=${v}\\text{ m/s}$ 的动能为：`, [`$${m * v}\\text{ J}$`, `$${0.5 * m * v * v}\\text{ J}$`, `$${m * v * v}\\text{ J}$`, `$${v * v}\\text{ J}$`], "动能公式。", [`得 ${v*v}\\text{ J}。`]);
      if (t === 1) return q(0, `Work done by force $F=${4 * b}\\text{ N}$ over displacement $d=3\\text{ m}$ along $F$:`, [`$${12 * b}\\text{ J}$`, `$${4 * b}\\text{ J}$`, `$${7 * b}\\text{ J}$`, `$${24 * b}\\text{ J}$`], "W = Fd\\cos\\theta", "Parallel force gives $W=Fd$.", [`$${4*b}\\times 3=${12*b}\\text{ J}$.`], `力 $F=${4*b}\\text{ N}$ 沿位移方向移动 $3\\text{ m}$ 的功为：`, [`$${12 * b}\\text{ J}$`, `$${4 * b}\\text{ J}$`, `$${7 * b}\\text{ J}$`, `$${24 * b}\\text{ J}$`], "功的定义。", [`得 ${12*b}\\text{ J}。`]);
      if (t === 2) return q(2, `Momentum of $m=${3 * b}\\text{ kg}$ at $v=4\\text{ m/s}$:`, [`$${3 * b}\\text{ N}\\cdot\\text{s}$`, `$${4 * b}\\text{ N}\\cdot\\text{s}$`, `$${12 * b}\\text{ N}\\cdot\\text{s}$`, `$${7 * b}\\text{ N}\\cdot\\text{s}$`], "p = mv", "Product of mass and velocity.", [`$3(${b})\\times 4=${12*b}\\text{ N}\\cdot\\text{s}$.`], `质量 $${3*b}\\text{ kg}$、速度 $4\\text{ m/s}$ 的动量为：`, [`$${3 * b}\\text{ N}\\cdot\\text{s}$`, `$${4 * b}\\text{ N}\\cdot\\text{s}$`, `$${12 * b}\\text{ N}\\cdot\\text{s}$`, `$${7 * b}\\text{ N}\\cdot\\text{s}$`], "动量公式。", [`得 ${12*b}\\text{ N}\\cdot\\text{s}。`]);
      if (t === 3) return q(1, `Gravitational potential energy change for $\\Delta h=${b}\\text{ m}$ and $m=10\\text{ kg}$ ($g=10$):`, [`$${50 * b}\\text{ J}$`, `$${100 * b}\\text{ J}$`, `$${10 * b}\\text{ J}$`, `$${200 * b}\\text{ J}$`], "\\Delta U = mg\\Delta h", "Multiply $m, g, \\Delta h$.", [`$10(10)(${b})=${100*b}\\text{ J}$.`], `质量 $10\\text{ kg}$ 上升 $${b}\\text{ m}$ 的重力势能变化（$g=10$）：`, [`$${50 * b}\\text{ J}$`, `$${100 * b}\\text{ J}$`, `$${10 * b}\\text{ J}$`, `$${200 * b}\\text{ J}$`], "重力势能变化。", [`得 ${100*b}\\text{ J}。`]);
      return q(0, `Net external impulse equals:`, ["Change in momentum", "Change in kinetic energy", "Angular velocity", "Power"], "\\vec{J} = \\Delta \\vec{p}", "Impulse-momentum theorem.", ["$\\vec{J} = \\Delta \\vec{p}$."], `合外力冲量等于：`, ["动量变化量", "动能变化量", "角速度", "功率"], "冲量定理。", ["冲量等于动量变化。"]);
    },

    circular_grav: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, r = b + 1, v = 2 * r;
      if (t === 0) return q(1, `Centripetal acceleration for $v=${v}\\text{ m/s}$ and $r=${r}\\text{ m}$:`, [`$${v}\\text{ m/s}^2$`, `$${(v * v) / r}\\text{ m/s}^2$`, `$${v * r}\\text{ m/s}^2$`, `$${r}\\text{ m/s}^2$`], "a_c = v^2 / r", "Divide $v^2$ by $r$.", [`$${v*v}/${r}=${(v*v)/r}\\text{ m/s}^2$.`], `线速度 $v=${v}\\text{ m/s}$、半径 $r=${r}\\text{ m}$ 的向心加速度：`, [`$${v}\\text{ m/s}^2$`, `$${(v * v) / r}\\text{ m/s}^2$`, `$${v * r}\\text{ m/s}^2$`, `$${r}\\text{ m/s}^2$`], "向心加速度公式。", [`得 ${(v*v)/r}\\text{ m/s}^2。`]);
      if (t === 1) return q(0, `Angular speed $\\omega = v/r$ for $v=${2 * r}\\text{ m/s}$ and $r=${r}\\text{ m}$:`, ["$2\\text{ rad/s}$", "$1\\text{ rad/s}$", "$4\\text{ rad/s}$", "$0.5\\text{ rad/s}$"], "\\omega = v/r", "Divide linear speed by radius.", [`$${2*r}/${r}=2\\text{ rad/s}$.`], `线速度 $${2*r}\\text{ m/s}$、半径 $${r}\\text{ m}$ 的角速度：`, ["$2\\text{ rad/s}$", "$1\\text{ rad/s}$", "$4\\text{ rad/s}$", "$0.5\\text{ rad/s}$"], "角速度公式。", [`得 $2\\text{ rad/s}$。`]);
      if (t === 2) return q(2, `If orbital radius doubles, gravitational force changes by:`, ["$2\\times$", "$\\frac{1}{2}\\times$", "$\\frac{1}{4}\\times$", "$4\\times$"], "F \\propto 1/r^2", "Inverse-square law.", ["$(1/2)^2 = 1/4$."], `轨道半径加倍时，万有引力变为原来的：`, ["$2$ 倍", "$1/2$ 倍", "$1/4$ 倍", "$4$ 倍"], "平方反比律。", [`变为 $1/4$。`]);
      if (t === 3) return q(1, `Period $T$ and frequency $f$ satisfy:`, ["$T = f^2$", "$Tf = 1$", "$T + f = 1$", "$T = 2\\pi f$"], "T = 1/f", "Reciprocal relationship.", ["$Tf = 1$."], `周期 $T$ 与频率 $f$ 的关系是：`, ["$T=f^2$", "$Tf=1$", "$T+f=1$", "$T=2\\pi f$"], "互为倒数。", [`$Tf=1$。`]);
      return q(0, `First cosmic (orbital) speed formula is:`, ["$\\sqrt{GM/R}$", "$\\sqrt{2GM/R}$", "$GM/R$", "$gR$"], "v_1 = \\sqrt{GM/R}", "Gravity equals centripetal force.", ["$GMm/R^2 = mv^2/R$."], `第一宇宙速度公式为：`, ["$\\sqrt{GM/R}$", "$\\sqrt{2GM/R}$", "$GM/R$", "$gR$"], "万有引力提供向心力。", [`$v_1=\\sqrt{GM/R}$。`]);
    },

    thermo_laws: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, qHeat = 20 * b, wWork = 8 * b;
      if (t === 0) return q(0, `First law: $Q=${qHeat}\\text{ J}$ absorbed and $W=${wWork}\\text{ J}$ done on gas. Find $\\Delta U$.`, [`$${qHeat + wWork}\\text{ J}$`, `$${qHeat - wWork}\\text{ J}$`, `$${wWork - qHeat}\\text{ J}$`, "$0\\text{ J}$"], "\\Delta U = Q + W", "Sum heat and work on system.", [`$${qHeat}+${wWork}=${qHeat+wWork}\\text{ J}$.`], `吸热 $Q=${qHeat}\\text{ J}$、外界对气体做功 $W=${wWork}\\text{ J}$，求 $\\Delta U$。`, [`$${qHeat + wWork}\\text{ J}$`, `$${qHeat - wWork}\\text{ J}$`, `$${wWork - qHeat}\\text{ J}$`, "$0\\text{ J}$"], "热力学第一定律。", [`得 ${qHeat+wWork}\\text{ J}。`]);
      if (t === 1) return q(1, `In an isothermal process of an ideal gas, internal energy change is:`, [`$${qHeat}\\text{ J}$`, "$0$", `$${wWork}\\text{ J}$`, `$-${qHeat}\\text{ J}$`], "\\Delta U = 0", "Temperature is constant.", ["$T = \\text{const} \\implies \\Delta U = 0$."], `理想气体等温过程中，内能变化量 $\\Delta U$ 为：`, [`$${qHeat}\\text{ J}$`, "$0$", `$${wWork}\\text{ J}$`, `$-${qHeat}\\text{ J}$`], "温度不变内能不变。", ["$\\Delta U = 0$。"]);
      if (t === 2) return q(2, `Isobaric expansion at $P=${2 * b}\\text{ Pa}$ with $\\Delta V=3\\text{ m}^3$ gives work magnitude:`, [`$${2 * b}\\text{ J}$`, "$3\\text{ J}$", `$${6 * b}\\text{ J}$`, `$${12 * b}\\text{ J}$`], "W = P\\Delta V", "Multiply pressure by volume change.", [`$${2*b}\\times 3=${6*b}\\text{ J}$.`], `等压膨胀 $P=${2*b}\\text{ Pa}$、$\\Delta V=3\\text{ m}^3$，做功大小为：`, [`$${2 * b}\\text{ J}$`, "$3\\text{ J}$", `$${6 * b}\\text{ J}$`, `$${12 * b}\\text{ J}$`], "等压做功公式。", [`得 ${6*b}\\text{ J}。`]);
      if (t === 3) {
        const cTemp = 27 + 10 * b;
        const kTemp = cTemp + 273;
        return q(1, `Convert T = ${cTemp} °C to Kelvin:`, [`$${cTemp}\\text{ K}$`, `$${kTemp}\\text{ K}$`, `$${273 - 10 * b}\\text{ K}$`, `$${kTemp + 100}\\text{ K}$`], "T(K) = t(^\\circ\\text{C}) + 273", "Add 273 to Celsius.", [`$${cTemp}+273=${kTemp}\\text{ K}$.`], `将 T = ${cTemp} °C 换算为热力学温度：`, [`$${cTemp}\\text{ K}$`, `$${kTemp}\\text{ K}$`, `$${273 - 10 * b}\\text{ K}$`, `$${kTemp + 100}\\text{ K}$`], "加 273 换算。", [`得 ${kTemp}\\text{ K}。`]);
      }
      return q(0, `If volume doubles at constant pressure, Kelvin temperature:`, ["Doubles", "Halves", "Stays constant", "Quadruples"], "\\frac{V_1}{T_1} = \\frac{V_2}{T_2}", "Charles's law.", ["$V \\propto T$ at constant $P$."], `压强不变、体积加倍时，热力学温度：`, ["加倍", "减半", "不变", "变为 4 倍"], "盖-吕萨克/查理定律。", ["温度加倍。"]);
    },

    heat_transfer: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, m = b + 1, dT = 10 * (1 + (i % 4));
      if (t === 0) return q(1, `Heat $Q = mc\\Delta T$ with $m=${m}\\text{ kg}$, $c=4\\text{ kJ/(kg}\\cdot\\text{K)}$, $\\Delta T=${dT}\\text{ K}$:`, [`$${2 * m * dT}\\text{ kJ}$`, `$${4 * m * dT}\\text{ kJ}$`, `$${m * dT}\\text{ kJ}$`, `$${8 * m * dT}\\text{ kJ}$`], "Q = mc\\Delta T", "Multiply mass, specific heat, and $\\Delta T$.", [`$4(${m})(${dT})=${4*m*dT}\\text{ kJ}$.`], `质量 $${m}\\text{ kg}$、比热 $4\\text{ kJ/(kg}\\cdot\\text{K)}$、温升 $${dT}\\text{ K}$ 的热量：`, [`$${2 * m * dT}\\text{ kJ}$`, `$${4 * m * dT}\\text{ kJ}$`, `$${m * dT}\\text{ kJ}$`, `$${8 * m * dT}\\text{ kJ}$`], "热量公式。", [`得 ${4*m*dT}\\text{ kJ}。`]);
      if (t === 1) return q(0, `Latent heat absorbed during melting at constant temperature is:`, ["$Q = mL_f$", "$Q = mc\\Delta T$", "$Q = 0$", "$Q = mgh$"], "Q = mL_f", "Phase change uses latent heat.", ["Temperature stays constant during melting."], `晶体熔化过程吸收的热量为：`, ["$Q = mL_f$", "$Q = mc\\Delta T$", "$Q = 0$", "$Q = mgh$"], "熔化潜热公式。", ["$Q = mL_f$。"]);
      if (t === 2) return q(2, `Heat capacity $C = Q/\\Delta T$ if $Q=${6 * b}\\text{ kJ}$ and $\\Delta T=2\\text{ K}$:`, [`$${6 * b}\\text{ kJ/K}$`, `$${2 * b}\\text{ kJ/K}$`, `$${3 * b}\\text{ kJ/K}$`, `$${12 * b}\\text{ kJ/K}$`], "C = \\frac{Q}{\\Delta T}", "Divide heat by temperature change.", [`$${6*b}/2=${3*b}\\text{ kJ/K}$.`], `吸热 $${6*b}\\text{ kJ}$、温升 $2\\text{ K}$ 的热容为：`, [`$${6 * b}\\text{ kJ/K}$`, `$${2 * b}\\text{ kJ/K}$`, `$${3 * b}\\text{ kJ/K}$`, `$${12 * b}\\text{ kJ/K}$`], "热容定义。", [`得 ${3*b}\\text{ kJ/K}。`]);
      if (t === 3) return q(1, `In thermal equilibrium of an isolated system, net heat transfer is:`, ["Equal to $mc\\Delta T$", "Zero", "Maximum possible", "Negative"], "\\sum Q = 0", "Conservation of heat.", ["Heat lost equals heat gained."], `孤立系统达到热平衡时，总热量变化为：`, ["等于 $mc\\Delta T$", "零", "最大值", "负值"], "热平衡方程。", ["$\\sum Q = 0$。"]);
      return q(0, `Which heat transfer mode requires no medium?`, ["Radiation", "Conduction", "Convection", "Diffusion"], "I \\propto T^4", "Electromagnetic waves travel in vacuum.", ["Thermal radiation."], `不需要介质即可传递热量的传热方式是：`, ["热辐射", "传导", "对流", "扩散"], "辐射可在真空传播。", ["热辐射。"]);
    },

    electrostatics: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, qVal = 2 * b, eField = 50 * (1 + (i % 3));
      if (t === 0) return q(2, `Electric force $F = qE$ for $q=${qVal}\\text{ C}$ and $E=${eField}\\text{ N/C}$:`, [`$${eField}\\text{ N}$`, `$${qVal}\\text{ N}$`, `$${qVal * eField}\\text{ N}$`, `$${eField + qVal}\\text{ N}$`], "F = qE", "Multiply charge by field.", [`$${qVal}\\times${eField}=${qVal*eField}\\text{ N}$.`], `电荷量 $q=${qVal}\\text{ C}$、电场 $E=${eField}\\text{ N/C}$ 的电场力：`, [`$${eField}\\text{ N}$`, `$${qVal}\\text{ N}$`, `$${qVal * eField}\\text{ N}$`, `$${eField + qVal}\\text{ N}$`], "电场力公式。", [`得 ${qVal*eField}\\text{ N}。`], {}, fieldDiagram("→", "E-field"));
      if (t === 1) return q(0, `If distance between two point charges doubles, Coulomb force becomes:`, ["$\\frac{1}{4}$ of original", "$\\frac{1}{2}$ of original", "$2\\times$", "$4\\times$"], "F = \\frac{k q_1 q_2}{r^2}", "Inverse-square dependence on $r$.", ["$(1/2)^2 = 1/4$."], `两点电荷间距加倍时，库仑力变为原来的：`, ["$1/4$", "$1/2$", "$2$ 倍", "$4$ 倍"], "库仑定律平方反比。", [`变为 $1/4$。`]);
      if (t === 2) return q(1, `Capacitor charge $Q = CV$ for $C=${3 * b}\\,\\mu\\text{F}$ and $V=4\\text{ V}$:`, [`$${6 * b}\\,\\mu\\text{C}$`, `$${12 * b}\\,\\mu\\text{C}$`, `$${3 * b}\\,\\mu\\text{C}$`, `$${4 * b}\\,\\mu\\text{C}$`], "Q = CV", "Multiply capacitance by voltage.", [`$${3*b}\\times 4=${12*b}\\,\\mu\\text{C}$.`], `电容 $C=${3*b}\\,\\mu\\text{F}$、电压 $4\\text{ V}$ 的电荷量为：`, [`$${6 * b}\\,\\mu\\text{C}$`, `$${12 * b}\\,\\mu\\text{C}$`, `$${3 * b}\\,\\mu\\text{C}$`, `$${4 * b}\\,\\mu\\text{C}$`], "电容定义式。", [`得 ${12*b}\\,\\mu\\text{C}。`]);
      if (t === 3) return q(2, `Work by electric field moving charge $q=${b}\\text{ C}$ across $\\Delta V=6\\text{ V}$:`, [`$${b}\\text{ J}$`, "6\\text{ J}", `$${6 * b}\\text{ J}$`, `$${6 + b}\\text{ J}$`], "W = q\\Delta V", "Multiply charge by potential drop.", [`$${b}\\times 6=${6*b}\\text{ J}$.`], `电荷 $q=${b}\\text{ C}$ 经电势差 $6\\text{ V}$ 时电场力做功：`, [`$${b}\\text{ J}$`, "$6\\text{ J}$", `$${6 * b}\\text{ J}$`, `$${6 + b}\\text{ J}$`], "电势差做功公式。", [`得 ${6*b}\\text{ J}。`]);
      return q(0, `Inside a conductor in electrostatic equilibrium, electric field is:`, ["Zero", "Infinite", "Equal to surface field", "Maximum at center"], "\\vec{E}_{\\text{in}} = 0", "Charges reside on the outer surface.", ["No net field inside."], `静电平衡导体内部的电场强度为：`, ["零", "无穷大", "等于表面场强", "中心最大"], "静电平衡性质。", ["内部场强为零。"]);
    },

    circuits: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, r = 2 * b, iAmp = 1 + (i % 4);
      if (t === 0) return q(0, `Ohm's law: voltage across $R=${r}\\,\\Omega$ carrying $I=${iAmp}\\text{ A}$ is:`, [`$${r * iAmp}\\text{ V}$`, `$${r + iAmp}\\text{ V}$`, `$${2 * r * iAmp}\\text{ V}$`, `$${iAmp}\\text{ V}$`], "U = IR", "Multiply current by resistance.", [`$${r}\\times${iAmp}=${r*iAmp}\\text{ V}$.`], `电阻 $R=${r}\\,\\Omega$、电流 $I=${iAmp}\\text{ A}$ 的电压为：`, [`$${r * iAmp}\\text{ V}$`, `$${r + iAmp}\\text{ V}$`, `$${2 * r * iAmp}\\text{ V}$`, `$${iAmp}\\text{ V}$`], "欧姆定律。", [`得 ${r*iAmp}\\text{ V}。`], {}, circuitDiagram(`R=${r}Ω`));
      if (t === 1) return q(1, `Equivalent resistance of two identical resistors $R=${2 * r}\\,\\Omega$ in parallel:`, [`$${2 * r}\\,\\Omega$`, `$${r}\\,\\Omega$`, `$${4 * r}\\,\\Omega$`, `$${3 * r}\\,\\Omega$`], "R_{\\text{eq}} = \\frac{R}{2}", "Parallel halves equal resistance.", [`$${2*r}/2=${r}\\,\\Omega$.`], `两个阻值均为 $${2*r}\\,\\Omega$ 的电阻并联总电阻为：`, [`$${2 * r}\\,\\Omega$`, `$${r}\\,\\Omega$`, `$${4 * r}\\,\\Omega$`, `$${3 * r}\\,\\Omega$`], "并联分流等效。", [`得 ${r}\\,\\Omega$。`]);
      if (t === 2) return q(2, `Electric power $P = I^2 R$ for $I=${b}\\text{ A}$ and $R=4\\,\\Omega$:`, [`$${b}\\text{ W}$`, `$${4 * b}\\text{ W}$`, `$${4 * b * b}\\text{ W}$`, `$${2 * b * b}\\text{ W}$`], "P = I^2 R", "Square current times resistance.", [`$4(${b}^2)=${4*b*b}\\text{ W}$.`], `电流 $I=${b}\\text{ A}$、电阻 $4\\,\\Omega$ 的电功率为：`, [`$${b}\\text{ W}$`, `$${4 * b}\\text{ W}$`, `$${4 * b * b}\\text{ W}$`, `$${2 * b * b}\\text{ W}$`], "焦耳功率公式。", [`得 ${4*b*b}\\text{ W}。`]);
      if (t === 3) return q(1, `Terminal voltage of source $\\mathcal{E}=12\\text{ V}$, $r=1\\,\\Omega$, $I=${b}\\text{ A}$:`, [`$${12 + b}\\text{ V}$`, `$${12 - b}\\text{ V}$`, "12\\text{ V}", `$${b}\\text{ V}$`], "U = \\mathcal{E} - Ir", "Subtract internal drop $Ir$.", [`$12-${b}=${12-b}\\text{ V}$.`], `电源电动势 $12\\text{ V}$、内阻 $1\\,\\Omega$、电流 $${b}\\text{ A}$ 的路端电压：`, [`$${12 + b}\\text{ V}$`, `$${12 - b}\\text{ V}$`, "12\\text{ V}", `$${b}\\text{ V}$`], "闭合电路欧姆定律。", [`得 ${12-b}\\text{ V}。`]);
      return q(0, `In a series circuit, which quantity is identical across all components?`, ["Current", "Voltage", "Power", "Resistance"], "I_1 = I_2 = \\cdots", "Single path for charge.", ["Series shares current."], `串联电路中各元件相同的物理量是：`, ["电流", "电压", "功率", "电阻"], "串联流过同一电流。", ["电流相同。"]);
    },

    magnetism: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, fMag = 6 * b, qVal = b, v = 2;
      if (t === 0) return q(1, `Magnetic field $B = F/(qv)$ for $F=${fMag}\\text{ N}$, $q=${qVal}\\text{ C}$, $v=${v}\\text{ m/s}$ ($\\perp$):`, [`$${fMag / qVal}\\text{ T}$`, `$${fMag / (qVal * v)}\\text{ T}$`, `$${fMag * v}\\text{ T}$`, "$0\\text{ T}$"], "F = qvB\\sin\\theta", "Divide force by $qv$.", [`$${fMag}/(${qVal}\\times${v})=${fMag/(qVal*v)}\\text{ T}$.`], `垂直磁场中 $F=${fMag}\\text{ N}, q=${qVal}\\text{ C}, v=${v}\\text{ m/s}$，求 $B$：`, [`$${fMag / qVal}\\text{ T}$`, `$${fMag / (qVal * v)}\\text{ T}$`, `$${fMag * v}\\text{ T}$`, "$0\\text{ T}$"], "洛伦兹力公式。", [`得 ${fMag/(qVal*v)}\\text{ T}。`], {}, fieldDiagram("×", "B into page"));
      if (t === 1) return q(0, `Ampere force on wire length $L=2\\text{ m}$, $I=${b}\\text{ A}$, $B=3\\text{ T}$ ($\\perp$):`, [`$${6 * b}\\text{ N}$`, `$${3 * b}\\text{ N}$`, `$${2 * b}\\text{ N}$`, "$0\\text{ N}$"], "F = BIL", "Multiply $B, I, L$.", [`$3(${b})(2)=${6*b}\\text{ N}$.`], `垂直磁场中导线长 $2\\text{ m}$、电流 $${b}\\text{ A}$、$B=3\\text{ T}$ 的安培力：`, [`$${6 * b}\\text{ N}$`, `$${3 * b}\\text{ N}$`, `$${2 * b}\\text{ N}$`, "$0\\text{ N}$"], "安培力公式。", [`得 ${6*b}\\text{ N}。`]);
      if (t === 2) return q(2, `Lorentz force does no work on a charged particle because it is always:`, ["Parallel to velocity", "Zero in vacuum", "Perpendicular to velocity", "Equal to gravity"], "\\vec{F}_B \\perp \\vec{v}", "Dot product $\\vec{F}_B\\cdot\\vec{v}=0$.", ["Power $P=\\vec{F}\\cdot\\vec{v}=0$."], `洛伦兹力对运动电荷不做功，是因为它始终：`, ["与速度同向", "在真空中为零", "与速度垂直", "等于重力"], "力与速度垂直。", ["不做功。"]);
      if (t === 3) return q(1, `If speed $v$ doubles in a uniform magnetic field, cyclotron radius $r = mv/(qB)$:`, ["Halves", "Doubles", "Quadruples", "Unchanged"], "r = \\frac{mv}{qB}", "Linear in $v$.", ["$r' = 2r$."], `匀强磁场中粒子速率加倍，回旋半径：`, ["减半", "加倍", "变为 4 倍", "不变"], "半径与速率成正比。", [`变为 $2r$。`]);
      return q(0, `A charge moving parallel to $\\vec{B}$ experiences magnetic force:`, ["Zero", "$qvB$", "$2qvB$", "$qv/B$"], "F = qvB\\sin 0^\\circ = 0", "$\\sin 0^\\circ = 0$.", ["No deflection."], `电荷平行于磁场方向运动时受到的磁场力为：`, ["零", "$qvB$", "$2qvB$", "$qv/B$"], "$\\sin 0^\\circ=0$。", ["磁场力为零。"]);
    },

    induction: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, dPhi = 4 * b, dt = 2;
      if (t === 0) return q(0, `Induced EMF magnitude for $\\Delta\\Phi=${dPhi}\\text{ Wb}$, $\\Delta t=${dt}\\text{ s}$, $N=1$:`, [`$${dPhi / dt}\\text{ V}$`, `$${dPhi * dt}\\text{ V}$`, `$${dPhi}\\text{ V}$`, "$0\\text{ V}$"], "\\mathcal{E} = N\\frac{\\Delta \\Phi}{\\Delta t}", "Divide flux change by time.", [`$${dPhi}/${dt}=${dPhi/dt}\\text{ V}$.`], `磁通量变化 $\\Delta\\Phi=${dPhi}\\text{ Wb}$、时间 $${dt}\\text{ s}$、匝数 $1$ 的感应电动势：`, [`$${dPhi / dt}\\text{ V}$`, `$${dPhi * dt}\\text{ V}$`, `$${dPhi}\\text{ V}$`, "$0\\text{ V}$"], "法拉第定律。", [`得 ${dPhi/dt}\\text{ V}。`], {}, fieldDiagram("•", "Φ out"));
      if (t === 1) return q(1, `Lenz's law expresses:`, ["Conservation of charge", "Opposition to the change in magnetic flux", "Ampere's circuital law", "Gauss's law"], "\\mathcal{E} = -N\\frac{\\Delta\\Phi}{\\Delta t}", "Minus sign shows opposition.", ["Opposes flux change."], `楞次定律体现的是：`, ["电荷守恒", "阻碍引起感应电流的磁通量变化", "安培环路定理", "高斯定理"], "负号表示阻碍变化。", ["阻碍磁通量变化。"]);
      if (t === 2) return q(2, `Motional EMF for $B=${b}\\text{ T}$, $L=2\\text{ m}$, $v=3\\text{ m/s}$ ($\\perp$):`, [`$${3 * b}\\text{ V}$`, `$${2 * b}\\text{ V}$`, `$${6 * b}\\text{ V}$`, `$${12 * b}\\text{ V}$`], "\\mathcal{E} = BLv", "Multiply $B, L, v$.", [`$${b}(2)(3)=${6*b}\\text{ V}$.`], `导体棒切割磁感线 $B=${b}\\text{ T}, L=2\\text{ m}, v=3\\text{ m/s}$，电动势为：`, [`$${3 * b}\\text{ V}$`, `$${2 * b}\\text{ V}$`, `$${6 * b}\\text{ V}$`, `$${12 * b}\\text{ V}$`], "动生电动势公式。", [`得 ${6*b}\\text{ V}。`]);
      if (t === 3) return q(1, `If peak AC voltage is $V_0 = ${20 * b}\\text{ V}$, RMS voltage is approximately:`, [`$${20 * b}\\text{ V}$`, `$\\frac{${20 * b}}{\\sqrt{2}}\\text{ V}$`, `$${40 * b}\\text{ V}$`, "$0\\text{ V}$"], "V_{\\text{rms}} = \\frac{V_0}{\\sqrt{2}}", "Divide peak by $\\sqrt{2}$.", [`$V_{\\text{rms}}=V_0/\\sqrt{2}$.`], `正弦交流电峰值 $V_0=${20*b}\\text{ V}$，有效值为：`, [`$${20 * b}\\text{ V}$`, `$\\frac{${20 * b}}{\\sqrt{2}}\\text{ V}$`, `$${40 * b}\\text{ V}$`, "$0\\text{ V}$"], "有效值等于峰值除以根号 2。", [`得 $V_0/\\sqrt{2}$。`]);
      return q(0, `Magnetic flux $\\Phi = BA$ for $B=${b}\\text{ T}$ and $A=4\\text{ m}^2$ ($\\perp$):`, [`$${4 * b}\\text{ Wb}$`, `$${b}\\text{ Wb}$`, "4\\text{ Wb}", `$${8 * b}\\text{ Wb}$`], "\\Phi = BA\\cos\\theta", "Multiply field by area.", [`$${b}\\times 4=${4*b}\\text{ Wb}$.`], `垂直穿过面积 $4\\text{ m}^2$、磁感应强度 $${b}\\text{ T}$ 的磁通量：`, [`$${4 * b}\\text{ Wb}$`, `$${b}\\text{ Wb}$`, "4\\text{ Wb}", `$${8 * b}\\text{ Wb}$`], "磁通量公式。", [`得 ${4*b}\\text{ Wb}。`]);
    },

    shm_waves: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, f = 2 * b, lam = 3;
      if (t === 0) return q(2, `Wave speed $v = f\\lambda$ for $f=${f}\\text{ Hz}$ and $\\lambda=${lam}\\text{ m}$:`, [`$${f}\\text{ m/s}$`, `$${lam}\\text{ m/s}$`, `$${f * lam}\\text{ m/s}$`, `$${lam + f}\\text{ m/s}$`], "v = f\\lambda", "Multiply frequency by wavelength.", [`$${f}\\times${lam}=${f*lam}\\text{ m/s}$.`], `频率 $f=${f}\\text{ Hz}$、波长 $\\lambda=${lam}\\text{ m}$ 的波速为：`, [`$${f}\\text{ m/s}$`, `$${lam}\\text{ m/s}$`, `$${f * lam}\\text{ m/s}$`, `$${lam + f}\\text{ m/s}$`], "波速公式。", [`得 ${f*lam}\\text{ m/s}。`], {}, waveDiagram(`λ=${lam}m`));
      if (t === 1) return q(0, `In SHM, restoring force is proportional to:`, ["Displacement from equilibrium", "Velocity squared", "Period", "Mass only"], "F = -kx", "Hooke's law restoring force.", ["$F \\propto -x$."], `简谐运动中回复力与下列哪项成正比：`, ["偏离平衡位置的位移", "速度平方", "周期", "仅质量"], "回复力特征。", ["$F=-kx$。"]);
      if (t === 2) return q(1, `If pendulum length quadruples, period $T = 2\\pi\\sqrt{L/g}$:`, ["Halves", "Doubles", "Quadruples", "Unchanged"], "T = 2\\pi\\sqrt{\\frac{L}{g}}", "Square root of 4 is 2.", ["$T' = 2T$."], `单摆摆长变为原来的 4 倍，周期变为原来的：`, ["$1/2$", "$2$ 倍", "$4$ 倍", "不变"], "周期与根号 L 成正比。", [`变为 $2T$。`]);
      if (t === 3) return q(2, `Frequency of a wave with period $T = 0.5\\text{ s}$:`, ["$0.5\\text{ Hz}$", "$1\\text{ Hz}$", "$2\\text{ Hz}$", "$4\\text{ Hz}$"], "f = \\frac{1}{T}", "Reciprocal of period.", ["$1 / 0.5 = 2\\text{ Hz}$."], `周期 $T=0.5\\text{ s}$ 的波的频率为：`, ["$0.5\\text{ Hz}$", "$1\\text{ Hz}$", "$2\\text{ Hz}$", "$4\\text{ Hz}$"], "频率公式。", [`得 $2\\text{ Hz}$。`]);
      return q(0, `Transverse wave oscillations are ____ to propagation direction.`, ["Perpendicular", "Parallel", "Opposite", "Zero"], "\\vec{v} \\perp \\vec{A}", "Transverse means perpendicular.", ["Perpendicular."], `横波的振动方向与传播方向：`, ["垂直", "平行", "相反", "无关"], "横波定义。", ["互相垂直。"]);
    },

    geo_optics: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1;
      if (t === 0) return q(1, `Critical angle condition for total internal reflection requires:`, ["Light entering denser medium", "Light traveling from denser to rarer medium at $\\theta_i \\ge \\theta_c$", "Normal incidence only", "Equal refractive indices"], "\\sin\\theta_c = \\frac{n_2}{n_1}", "Requires $n_1 > n_2$ and $\\theta_i \\ge \\theta_c$.", ["Denser-to-rarer medium with $\\theta_i \\ge \\theta_c$."], `发生全反射的条件是：`, ["光从光疏射入光密", "光从光密射入光疏且 $\\theta_i\\ge\\theta_c$", "必须垂直入射", "折射率相等"], "全反射判据。", ["光密到光疏且达临界角。"]);
      if (t === 1) return q(0, `Refractive index $n = c/v$. If $v = c/${b + 1}$, then $n =$`, [`$${b + 1}$`, `$\\frac{1}{${b + 1}}$`, "$1$", `$${2 * (b + 1)}$`], "n = \\frac{c}{v}", "Ratio of vacuum speed to medium speed.", [`$n=${b+1}$.`], `介质中光速 $v=c/${b+1}$，折射率 $n$ 为：`, [`$${b + 1}$`, `$\\frac{1}{${b + 1}}$`, "$1$", `$${2 * (b + 1)}$`], "折射率定义。", [`得 ${b+1}$。`]);
      if (t === 2) return q(2, `Thin lens formula relating object distance $u$, image distance $v$, focal length $f$:`, ["$u + v = f$", "$uv = f$", "$\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f}$", "$u - v = f$"], "\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f}", "Gaussian lens equation.", ["$1/u + 1/v = 1/f$."], `薄透镜成像公式为：`, ["$u+v=f$", "$uv=f$", "$\\frac{1}{u}+\\frac{1}{v}=\\frac{1}{f}$", "$u-v=f$"], "透镜公式。", ["$1/u+1/v=1/f$。"]);
      if (t === 3) return q(1, `Snell's law states:`, ["$n_1 \\cos\\theta_1 = n_2 \\cos\\theta_2$", "$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$", "$n_1 + n_2 = \\theta_1 + \\theta_2$", "$n_1 v_1 = n_2 v_2$"], "n_1\\sin\\theta_1 = n_2\\sin\\theta_2", "Conservation of tangential phase.", ["$n_1\\sin\\theta_1 = n_2\\sin\\theta_2$."], `折射定律的表达式是：`, ["$n_1\\cos\\theta_1=n_2\\cos\\theta_2$", "$n_1\\sin\\theta_1=n_2\\sin\\theta_2$", "$n_1+n_2=\\theta_1+\\theta_2$", "$n_1 v_1=n_2 v_2$"], "斯涅尔定律。", ["$n_1\\sin\\theta_1=n_2\\sin\\theta_2$。"]);
      return q(0, `Power of a lens with focal length $f = 0.5\\text{ m}$:`, ["$2\\text{ D}$", "$0.5\\text{ D}$", "$1\\text{ D}$", "$4\\text{ D}$"], "P = \\frac{1}{f}", "Reciprocal of focal length in meters.", ["$1 / 0.5 = 2\\text{ D}$."], `焦距 $f=0.5\\text{ m}$ 的透镜焦度为：`, ["$2\\text{ D}$", "$0.5\\text{ D}$", "$1\\text{ D}$", "$4\\text{ D}$"], "焦度公式。", [`得 $2\\text{ D}$。`]);
    },

    wave_optics: (i) => {
      const t = i % 5, m = 1 + (i % 3);
      if (t === 0) return q(0, `Constructive interference path difference for order $m=${m}$ is:`, [`$${m}\\lambda$`, `$${m + 0.5}\\lambda$`, "$\\frac{\\lambda}{2}$", "$0$"], "\\Delta x = m\\lambda", "Integer multiples of wavelength.", [`$\\Delta x=${m}\\lambda$.`], `第 $m=${m}$ 级明条纹的光程差为：`, [`$${m}\\lambda$`, `$${m + 0.5}\\lambda$`, "$\\frac{\\lambda}{2}$", "$0$"], "明条纹条件。", [`得 ${m}\\lambda$。`], {}, waveDiagram("Δx = mλ"));
      if (t === 1) return q(1, `Destructive interference path difference for order $k$ is:`, ["$k\\lambda$", "$(k + \\frac{1}{2})\\lambda$", "$2k\\lambda$", "$0$"], "\\Delta x = (k + \\frac{1}{2})\\lambda", "Half-integer wavelengths.", ["$\\Delta x = (k+1/2)\\lambda$."], `相消干涉（暗条纹）的光程差条件是：`, ["$k\\lambda$", "$(k+\\frac{1}{2})\\lambda$", "$2k\\lambda$", "$0$"], "暗条纹条件。", ["半波长的奇数倍。"]);
      if (t === 2) return q(2, `Double-slit fringe spacing $\\Delta y = \\frac{\\lambda L}{d}$ increases if:`, ["$d$ increases", "$\\lambda$ decreases", "$L$ increases", "Frequency increases"], "\\Delta y = \\frac{\\lambda L}{d}", "Direct in $L$ and $\\lambda$, inverse in $d$.", ["Larger $L$ widens fringes."], `双缝干涉条纹间距 $\\Delta y=\\lambda L/d$ 变大的条件是：`, ["$d$ 增大", "$\\lambda$ 减小", "$L$ 增大", "频率增大"], "与屏距 $L$ 成正比。", ["增大 $L$。"]);
      if (t === 3) return q(1, `Diffraction is most noticeable when aperture size is comparable to:`, ["$100\\lambda$", "$\\lambda$", "$0$", "Speed of light"], "a \\sim \\lambda", "Wavefront bends strongly near $\\lambda$.", ["Aperture $\\sim \\lambda$."], `衍射现象最显著的条件是障碍物或孔径尺寸：`, ["远大于波长", "与波长相当", "为零", "等于光速"], "衍射明显条件。", ["与波长相当。"]);
      return q(0, `Polarization proves that light waves are:`, ["Transverse", "Longitudinal", "Standing", "Sound waves"], "\\vec{E} \\perp \\vec{k}", "Only transverse waves can be polarized.", ["Transverse."], `偏振现象说明光是：`, ["横波", "纵波", "驻波", "机械声波"], "偏振是横波特征。", ["横波。"]);
    },

    photoelectric: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, hf = 4 + b, phi = 2;
      if (t === 0) return q(1, `Max photoelectron kinetic energy if $hf=${hf}\\text{ eV}$ and $\\phi_0=2\\text{ eV}$:`, [`$${hf + phi}\\text{ eV}$`, `$${hf - phi}\\text{ eV}$`, "2\\text{ eV}", `$${hf}\\text{ eV}$`], "K_{\\max} = hf - \\phi_0", "Subtract work function from photon energy.", [`$${hf}-${phi}=${hf-phi}\\text{ eV}$.`], `光子能量 $hf=${hf}\\text{ eV}$、逸出功 $2\\text{ eV}$，最大初动能为：`, [`$${hf + phi}\\text{ eV}$`, `$${hf - phi}\\text{ eV}$`, "2\\text{ eV}", `$${hf}\\text{ eV}$`], "光电效应方程。", [`得 ${hf-phi}\\text{ eV}。`]);
      if (t === 1) return q(0, `Threshold frequency $f_0$ satisfies:`, ["$hf_0 = \\phi_0$", "$hf_0 = K_{\\max}$", "$f_0 = c\\lambda$", "$hf_0 = 0$"], "\\phi_0 = hf_0", "Minimum photon energy to eject electrons.", ["$f_0 = \\phi_0/h$."], `极限频率 $f_0$ 满足：`, ["$hf_0=\\phi_0$", "$hf_0=K_{\\max}$", "$f_0=c\\lambda$", "$hf_0=0$"], "逸出功关系。", ["$hf_0=\\phi_0$。"]);
      if (t === 2) return q(2, `Stopping potential $V_s$ is related to $K_{\\max}$ by:`, ["$V_s = eK_{\\max}$", "$eV_s = \\phi_0$", "$eV_s = K_{\\max}$", "$V_s = hf$"], "eV_s = K_{\\max}", "Work of stopping field equals $K_{\\max}$.", ["$eV_s = K_{\\max}$."], `遏止电压 $V_s$ 与最大初动能的关系是：`, ["$V_s=eK_{\\max}$", "$eV_s=\\phi_0$", "$eV_s=K_{\\max}$", "$V_s=hf$"], "动能定理。", ["$eV_s=K_{\\max}$。"]);
      if (t === 3) return q(1, `Increasing light intensity at fixed frequency above $f_0$:`, ["Increases $K_{\\max}$", "Increases photocurrent", "Lowers $f_0$", "Stops emission"], "I_{\\text{photo}} \\propto N_{\\text{photons}}", "More photons per second.", ["Current increases."], `频率大于 $f_0$ 时增大光照强度会：`, ["增大最大初动能", "增大饱和光电流", "降低极限频率", "停止发射"], "光强影响光子数。", ["增大光电流。"]);
      return q(0, `Photon momentum formula (de Broglie / Compton):`, ["$p = \\frac{h}{\\lambda}$", "$p = h\\lambda$", "$p = hf$", "$p = \\frac{\\lambda}{h}$"], "p = \\frac{h}{\\lambda}", "Planck constant over wavelength.", ["$p = h/\\lambda$."], `光子动量公式为：`, ["$p=\\frac{h}{\\lambda}$", "$p=h\\lambda$", "$p=hf$", "$p=\\frac{\\lambda}{h}$"], "德布罗意/光子动量。", ["$p=h/\\lambda$。"]);
    },

    atomic_models: (i) => {
      const t = i % 5, b = Math.floor(i / 5) + 1, eHi = 10 + b, eLo = 3;
      if (t === 0) return q(2, `Emitted photon energy for transition $E_2=${eHi}\\text{ eV} \\to E_1=3\\text{ eV}$:`, [`$${eHi + eLo}\\text{ eV}$`, "3\\text{ eV}", `$${eHi - eLo}\\text{ eV}$`, `$${eHi}\\text{ eV}$`], "hf = E_2 - E_1", "Difference between energy levels.", [`$${eHi}-${eLo}=${eHi-eLo}\\text{ eV}$.`], `能级跃迁 $E_2=${eHi}\\text{ eV}\\to E_1=3\\text{ eV}$ 辐射的光子能量：`, [`$${eHi + eLo}\\text{ eV}$`, "3\\text{ eV}", `$${eHi - eLo}\\text{ eV}$`, `$${eHi}\\text{ eV}$`], "能级差公式。", [`得 ${eHi-eLo}\\text{ eV}。`]);
      if (t === 1) return q(0, `Bohr angular momentum quantization condition is:`, ["$L = n\\hbar$", "$L = \\frac{nh}{4\\pi}$", "$L = n^2 h$", "$L = 0$"], "mvr = \\frac{nh}{2\\pi}", "Integer multiple of $\\hbar$.", ["$L = n\\hbar$."], `玻尔角动量量子化条件是：`, ["$L=n\\hbar$", "$L=\\frac{nh}{4\\pi}$", "$L=n^2 h$", "$L=0$"], "角动量量子化。", ["$L=n\\hbar$。"]);
      if (t === 2) return q(1, `Hydrogen ground-state energy is $-13.6\\text{ eV}$. State $n=${b + 1}$ has energy:`, [`$-13.6\\text{ eV}$`, `$\\frac{-13.6}{${(b + 1) ** 2}}\\text{ eV}$`, `$${13.6 * (b + 1)}\\text{ eV}$`, "$0\\text{ eV}$"], "E_n = \\frac{-13.6}{n^2}\\text{ eV}", "Divide by $n^2$.", [`$E_${b+1}=-13.6/${(b+1)**2}\\text{ eV}$.`], `氢原子基态 $-13.6\\text{ eV}$，$n=${b+1}$ 能级为：`, [`$-13.6\\text{ eV}$`, `$\\frac{-13.6}{${(b + 1) ** 2}}\\text{ eV}$`, `$${13.6 * (b + 1)}\\text{ eV}$`, "$0\\text{ eV}$"], "氢原子能级公式。", [`得 -13.6/${(b+1)**2}\\text{ eV}。`]);
      if (t === 3) return q(2, `Absorption of a photon occurs when its energy equals:`, ["Ground state energy", "Ionization energy only", "Difference between two allowed levels", "Zero"], "hf = E_{\\text{hi}} - E_{\\text{lo}}", "Resonant transition condition.", ["Matches $\\Delta E$."], `原子吸收光子发生跃迁的条件是光子能量等于：`, ["基态能量", "仅电离能", "两能级差", "零"], "跃迁共振条件。", ["等于能级差。"]);
      return q(0, `Line spectra indicate that atomic energy levels are:`, ["Discrete (quantized)", "Continuous", "Independent of element", "Always negative infinity"], "\\Delta E_n", "Discrete spectral lines.", ["Quantized levels."], `线状光谱说明原子能级是：`, ["分立（量子化）的", "连续的", "与元素无关", "负无穷"], "量子化能级。", ["分立量子化。"]);
    },

    nuclear: (i) => {
      const t = i % 5, halves = 1 + (i % 4), denom = 2 ** halves;
      if (t === 0) return q(0, `Remaining fraction of a radioactive sample after $${halves}$ half-lives:`, [`$\\frac{1}{${denom}}$`, `$\\frac{1}{${halves}}$`, `$\\frac{${halves - 1}}{${denom}}$`, "$0$"], "N = N_0 (1/2)^n", "Divide by 2 each half-life.", [`$(1/2)^{${halves}} = 1/${denom}$.`], `经过 $${halves}$ 个半衰期后，剩余核素比例为：`, [`$\\frac{1}{${denom}}$`, `$\\frac{1}{${halves}}$`, `$\\frac{${halves - 1}}{${denom}}$`, "$0$"], "半衰期公式。", [`得 1/${denom}。`]);
      if (t === 1) return q(1, `Mass-energy equivalence relation is:`, ["$E = mc$", "$E = mc^2$", "$E = \\frac{1}{2}mc^2$", "$E = \\frac{m}{c^2}$"], "E = mc^2", "Einstein's mass-energy relation.", ["$E = mc^2$."], `质能方程是：`, ["$E=mc$", "$E=mc^2$", "$E=\\frac{1}{2}mc^2$", "$E=\\frac{m}{c^2}$"], "爱因斯坦质能方程。", ["$E=mc^2$。"]);
      if (t === 2) return q(2, `Alpha decay emits a helium-4 nucleus ($^4_2\\text{He}$), changing mass number $A$ by:`, ["$-2$", "$+4$", "$-4$", "$0$"], "^A_Z X \\to ^{A-4}_{Z-2} Y + ^4_2\\text{He}", "Mass number drops by 4.", ["$\\Delta A = -4$."], `$\\alpha$ 衰变放出 $^4_2\\text{He}$，质量数变化为：`, ["$-2$", "$+4$", "$-4$", "$0$"], "质量数减 4。", [`$\\Delta A=-4$。`]);
      if (t === 3) return q(1, `In $\\beta^-$ decay, a neutron converts into:`, ["An alpha particle", "A proton, electron, and antineutrino", "Two photons", "A positron only"], "n \\to p + e^- + \\bar{\\nu}_e", "Charge conservation holds.", ["Neutron to proton + electron."], `$\\beta^-$ 衰变中中子转化为：`, ["$\\alpha$ 粒子", "质子、电子与反中微子", "两个光子", "仅正电子"], "电荷守恒。", ["转化为质子与电子。"]);
      return q(0, `Nuclear fission splits a heavy nucleus into:`, ["Lighter nuclei plus neutrons", "Pure electrons", "Only gamma rays", "Heavier transuranics"], "\\Delta E = (\\Delta m)c^2", "Releases binding energy.", ["Fission fragments + neutrons."], `重核裂变通常生成：`, ["中等质量核与中子", "纯电子", "仅 $\\gamma$ 射线", "更重核"], "裂变反应。", ["中等核与中子。"]);
    }
  };

  function buildQuestions(topicKey) {
    const gen = GENERATORS[topicKey] || GENERATORS.kinematics;
    const diffs = ["easy", "easy", "easy", "easy", "easy", "medium", "medium", "medium", "medium", "hard"];
    const out = [];
    const seen = new Set();

    for (let i = 0; i < 25; i++) {
      const raw = gen(i);
      const diff = diffs[i % diffs.length];
      const seed = `${topicKey}:${i}:${raw.en.q}`;
      const uniqueEn = ensureUnique(raw.en.opts, raw.ans);
      const uniqueZh = ensureUnique(raw.zh.opts, raw.ans);
      const { nextEn, nextZh, nextAnswer } = shuffleWithAnswer(uniqueEn, uniqueZh, raw.ans, seed);
      const id = `${topicKey}_q${i + 1}`;
      if (seen.has(id)) continue;
      seen.add(id);

      out.push({
        id,
        topic: topicKey,
        difficulty: diff,
        answer: nextAnswer,
        diagram: raw.diagram || null,
        en: {
          q: raw.en.q,
          options: nextEn,
          formula: raw.en.f,
          explain: raw.en.e,
          steps: raw.en.s,
          answerKey: buildAnswerKeySide("en", raw, nextEn, nextAnswer)
        },
        zh: {
          q: raw.zh.q,
          options: nextZh,
          formula: raw.zh.f,
          explain: raw.zh.e,
          steps: raw.zh.s,
          answerKey: buildAnswerKeySide("zh", raw, nextZh, nextAnswer)
        }
      });
    }
    return out;
  }

  return { MODULES, TOPICS, FLASHCARDS, buildQuestions };
})();
