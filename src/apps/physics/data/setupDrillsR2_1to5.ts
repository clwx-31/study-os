import type { SetupQuestion } from './setupTypes';

export const SETUP_DRILLS_R2_1_TO_5: SetupQuestion[] = [
  // =========================================================================
  // P1: BALLISTIC PENDULUM & VISCOUS DART (S101–S110)
  // =========================================================================
  {
    id: 'S101',
    round: 2,
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Moving-Target Impact',
    prompt:
      'A clay dart of mass $m = 0.080\\text{ kg}$ fired horizontally to the right at $v_d = 18\\text{ m s}^{-1}$ strikes and sticks to a lab cart of mass $M = 1.12\\text{ kg}$ already rolling to the right at $v_c = 2.0\\text{ m s}^{-1}$ along a frictionless horizontal track. After impact, both move together at speed $v_f$.',
    question: 'Fill in the two missing terms in the horizontal momentum conservation equation.',
    segments: ['m v_d + ', ' = ', '\\,v_f'],
    blanks: [
      {
        label: 'Initial cart momentum',
        choices: ['0', 'M v_c', 'M v_d', '\\frac{1}{2}M v_c^2'],
        correctIndex: 1,
      },
      {
        label: 'Combined moving mass',
        choices: ['M', '(m + M)', '(M - m)', 'm'],
        correctIndex: 1,
      },
    ],
    hint: 'Unlike a stationary block, the cart already carries rightward momentum $M v_c$ before the clay sticks to it.',
    formulaUsed: 'm v_d + M v_c = (m + M) v_f',
    explanation:
      'Total initial horizontal momentum is the sum of both moving bodies ($m v_d + M v_c$), which equals the post-impact momentum of the locked system $(m + M)v_f$.',
    trapNote:
      'Do not drop $M v_c$ out of habit from stationary-pendulum problems—always check whether the target is initially moving!',
  },
  {
    id: 'S102',
    round: 2,
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Head-On Sticky Collision',
    prompt:
      'A clay ball of mass $m = 0.10\\text{ kg}$ traveling to the right at $v_1 = 12\\text{ m s}^{-1}$ collides head-on with a cart of mass $M = 0.50\\text{ kg}$ rolling to the **left** at $v_2 = 3.0\\text{ m s}^{-1}$ on a frictionless track. They stick together with final velocity $v_f$. Take **right as positive**.',
    question: 'Toggle the exact sign of the oncoming cart and the post-impact mass factor.',
    segments: ['m v_1 ', ' M v_2 = ', '\\,v_f'],
    toggles: [
      { label: 'Sign of leftward cart', choices: ['+', '-'], correctIndex: 1 },
      { label: 'Combined mass factor', choices: ['(m + M)', '(M - m)', 'M'], correctIndex: 0 },
    ],
    hint: 'Opposite velocities carry opposite signs before impact, even though the two masses still add together after sticking.',
    formulaUsed: 'm v_1 - M v_2 = (m + M) v_f',
    explanation:
      'With right positive, the leftward cart has momentum $-M v_2$, so net momentum is $m v_1 - M v_2$ shared across total mass $(m + M)$ (yielding negative $v_f$, meaning both move left!).',
    trapNote:
      'Subtracting the masses $(M - m)$ on the right is a common slip when velocities are opposite—mass is always a positive scalar.',
  },
  {
    id: 'S103',
    round: 2,
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Loop-the-Loop Top Condition',
    prompt:
      'A bob of mass $m = 0.60\\text{ kg}$ swings in a vertical circle on a light string of length $R = 1.20\\text{ m}$. At the very top of the circle, the bob moves at the minimum speed $v_{\\text{top}}$ needed to stay on the circular path, so string tension just drops to $T = 0$.',
    question: 'Fill in the missing inward force and resulting minimum top speed.',
    segments: ['0 + ', ' = \\frac{m v_{\\text{top}}^2}{R} \\implies v_{\\text{top}} = ', ''],
    blanks: [
      {
        label: 'Remaining inward force',
        choices: ['m g', '-m g', '2 m g', 'm g\\cos\\theta'],
        correctIndex: 0,
      },
      {
        label: 'Minimum top speed',
        choices: ['\\sqrt{g R}', '\\sqrt{2 g R}', '\\sqrt{5 g R}', '0'],
        correctIndex: 0,
      },
    ],
    hint: 'At the top of a vertical circle, both tension and weight point straight DOWN toward the center of the circle.',
    formulaUsed: 'T + m g = \\frac{m v_{\\text{top}}^2}{R} \\xrightarrow{T = 0} v_{\\text{top}} = \\sqrt{g R}',
    explanation:
      'When $T = 0$, gravity alone supplies the required downward centripetal force: $m g = m v_{\\text{top}}^2/R$, giving $v_{\\text{top}} = \\sqrt{g R}$.',
    trapNote:
      'Setting $v_{\\text{top}} = 0$ at the top fails for a string—the string would go slack and the bob would fall inside the circle before reaching the top.',
  },
  {
    id: 'S104',
    round: 2,
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.3'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Balcony Launch Energy',
    prompt:
      'A $0.25\\text{ kg}$ dart is launched horizontally at speed $v_0 = 14\\text{ m s}^{-1}$ from a balcony of height $H = 5.0\\text{ m}$ above flat ground (air drag negligible). Take ground level as $h = 0$ to find the impact speed $v_f$ without tracking flight time.',
    question: 'Set the sign of initial potential energy and the final mechanical energy term at ground level.',
    segments: ['\\frac{1}{2} m v_0^2 ', ' m g H = ', ''],
    toggles: [
      { label: 'Sign of initial GPE', choices: ['+', '-'], correctIndex: 0 },
      { label: 'Ground-level energy', choices: ['\\frac{1}{2} m v_f^2', 'm v_f^2', '0'], correctIndex: 0 },
    ],
    hint: 'At the balcony the dart has BOTH kinetic and gravitational potential energy; at ground level ($h = 0$) all of it has become kinetic energy.',
    formulaUsed: '\\frac{1}{2}m v_0^2 + m g H = \\frac{1}{2}m v_f^2 \\implies v_f = \\sqrt{v_0^2 + 2 g H}',
    explanation:
      'Mechanical energy conservation jumps straight from launch to impact regardless of launch angle, giving $v_f = \\sqrt{v_0^2 + 2gH}$ with mass canceling out.',
    trapNote:
      'Writing $\\frac{1}{2}mv_0^2 - mgH$ treats the dart as climbing upward instead of falling down to $h = 0$.',
  },
  {
    id: 'S105',
    round: 2,
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.2', 'A.3'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Spring Ballistic Catcher',
    prompt:
      'A $0.040\\text{ kg}$ clay dart moving horizontally at speed $v_0$ embeds into a stationary $0.96\\text{ kg}$ wooden block resting on a frictionless table attached to a relaxed horizontal spring of stiffness $k = 160\\text{ N m}^{-1}$. Immediately after the sticky impact, the combined block moves at speed $v_f = \\frac{m}{m+M}v_0$ and compresses the spring to maximum compression $x_{\\max}$.',
    question: 'Assemble the post-impact mechanical energy equation linking common speed $v_f$ to maximum compression $x_{\\max}$.',
    tiles: [
      '\\frac{1}{2}(m + M)v_f^2',
      '=',
      '\\frac{1}{2}k x_{\\max}^2',
      '\\frac{1}{2}m v_0^2',
      '\\frac{1}{2}M v_f^2',
      'k x_{\\max}',
    ],
    slotCount: 3,
    validSequences: [
      [0, 1, 2],
      [2, 1, 0],
    ],
    hint: 'Mechanical energy is conserved ONLY AFTER the dart has finished embedding—so start with the combined mass $(m+M)$ moving at $v_f$.',
    formulaUsed: '\\frac{1}{2}(m + M)v_f^2 = \\frac{1}{2}k x_{\\max}^2',
    explanation:
      'Momentum conservation bridges the inelastic embedding ($m v_0 = (m+M)v_f$), and then energy conservation converts all post-impact kinetic energy into elastic potential energy $\\frac{1}{2}kx_{\\max}^2$.',
    trapNote:
      'Equating $\\frac{1}{2}m v_0^2 = \\frac{1}{2}k x_{\\max}^2$ ignores the huge thermal energy lost while the clay sticks to the block.',
  },
  {
    id: 'S106',
    round: 2,
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.2', 'A.3'],
    difficulty: 'Medium',
    kind: 'stage-order',
    skillTag: 'Loop-the-Loop Ballistic Chain',
    prompt:
      'A $0.50\\text{ kg}$ wooden bob hangs at rest from a light string of length $\\ell = 1.0\\text{ m}$. A $0.050\\text{ kg}$ dart is fired horizontally at minimum speed $v_0$ to embed in the bob so that the combined pendulum just barely completes a full vertical circle without the string going slack at the top.',
    question: 'Select and order the EXACT 3 steps needed to work backward from the top of the circle to the minimum dart speed $v_0$ (leave out the 2 trap cards!).',
    cards: [
      'Apply the slack-string limit ($T = 0$) at the top: $(m+M)g = \\frac{(m+M)v_{\\text{top}}^2}{\\ell} \\implies v_{\\text{top}}^2 = g\\ell$',
      'Conserve mechanical energy from bottom to top (rise $2\\ell$): $\\frac{1}{2}(m+M)v_{\\text{bot}}^2 = \\frac{1}{2}(m+M)v_{\\text{top}}^2 + (m+M)g(2\\ell) \\implies v_{\\text{bot}} = \\sqrt{5g\\ell}$',
      'Apply horizontal momentum conservation across the sticky impact: $m v_0 = (m + M)v_{\\text{bot}}$',
      'Set $v_{\\text{top}} = 0$ at the top of the circle so that $v_{\\text{bot}} = \\sqrt{4g\\ell}$',
      'Conserve kinetic energy straight across the impact: $\\frac{1}{2}m v_0^2 = (m+M)g(2\\ell)$',
    ],
    correctOrder: [0, 1, 2],
    hint: 'First enforce $T = 0$ at the top, next use energy conservation across the $2\\ell$ climb to find $v_{\\text{bot}}$, and finally cross the sticky impact with momentum.',
    formulaUsed: 'v_{\\text{top}}^2 = g\\ell \\;\\to\\; v_{\\text{bot}} = \\sqrt{5g\\ell} \\;\\to\\; v_0 = \\frac{m+M}{m}\\sqrt{5g\\ell}',
    explanation:
      'Combining $v_{\\text{top}}^2 = g\\ell$ with the $2\\ell$ vertical climb gives $v_{\\text{bot}} = \\sqrt{5g\\ell}$, and momentum conservation scales that up by $(m+M)/m$ to get $v_0$.',
    trapNote:
      'A string cannot push outward, so $v_{\\text{top}} = 0$ fails; and energy is never conserved during the sticky impact itself.',
  },
  {
    id: 'S107',
    round: 2,
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.2'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Oblique Impact Momentum',
    prompt:
      'A $0.030\\text{ kg}$ dart approaches a stationary $0.87\\text{ kg}$ wooden block hanging from a taut vertical cord at speed $v_0 = 40\\text{ m s}^{-1}$ aimed at angle $\\theta = 30^\\circ$ **below the horizontal**. The dart embeds inside the block, which immediately swings horizontally to the right at speed $v_f$.',
    question: 'Assemble the ONLY momentum conservation equation valid across this oblique impact (remember the taut vertical cord supplies an impulsive upward force!).',
    tiles: [
      'm v_0\\cos\\theta',
      '=',
      '(m + M)v_f',
      'm v_0\\sin\\theta',
      'm v_0',
      'M v_f',
    ],
    slotCount: 3,
    validSequences: [
      [0, 1, 2],
      [2, 1, 0],
    ],
    hint: 'An impulsive upward tension from the vertical cord destroys vertical momentum conservation, leaving ONLY the horizontal component conserved.',
    formulaUsed: 'p_{x,\\text{before}} = p_{x,\\text{after}} \\implies m v_0\\cos\\theta = (m + M)v_f',
    explanation:
      'Because the cord pulls purely vertically during the instant of impact, external horizontal impulse is zero, so $m v_0\\cos\\theta = (m + M)v_f$.',
    trapNote:
      'Using full $m v_0$ ignores the vertical impulse from the cord that cancels the dart’s downward momentum component $m v_0\\sin\\theta$.',
  },
  {
    id: 'S108',
    round: 2,
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.2', 'A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Light Rod vs String at 180°',
    prompt:
      'Two identical $1.0\\text{ kg}$ bobs of negligible size hang distance $\\ell = 1.2\\text{ m}$ below frictionless pivots: Bob A is mounted on a **massless rigid rod**, while Bob B hangs from a **massless flexible string**. Each receives a horizontal launch at the bottom just fast enough to reach the highest point ($180^\\circ$ above the bottom).',
    question: 'Which pair of minimum bottom-speed setups correctly distinguishes the rigid rod from the flexible string?',
    options: [
      'Rod A can support weight at $v_{\\text{top}} = 0$, giving $\\frac{1}{2}v_{\\text{bot},A}^2 = g(2\\ell) \\implies v_{\\text{bot},A} = \\sqrt{4g\\ell}$; String B needs $T \\ge 0$ ($v_{\\text{top}}^2 = g\\ell$), giving $\\frac{1}{2}v_{\\text{bot},B}^2 = \\frac{1}{2}g\\ell + g(2\\ell) \\implies v_{\\text{bot},B} = \\sqrt{5g\\ell}$.',
      'Both need $v_{\\text{top}}^2 = g\\ell$ to clear $180^\\circ$, so $v_{\\text{bot},A} = v_{\\text{bot},B} = \\sqrt{5g\\ell}$.',
      'Both reach $180^\\circ$ at rest ($v_{\\text{top}} = 0$), so $v_{\\text{bot},A} = v_{\\text{bot},B} = \\sqrt{4g\\ell}$.',
      'Rod A needs extra speed to overcome rod compression ($v_{\\text{bot},A} = \\sqrt{5g\\ell}$), while String B only needs $v_{\\text{bot},B} = \\sqrt{4g\\ell}$.',
    ],
    correctIndex: 0,
    hint: 'Ask which connector can push **outward** (compression) to hold the bob up at zero speed at the very top of the circle.',
    formulaUsed: 'v_{\\text{bot, rod}} = \\sqrt{4g\\ell}, \\qquad v_{\\text{bot, string}} = \\sqrt{5g\\ell}',
    explanation:
      'A rigid rod can exert an upward supporting force at the top so the bob may arrive with $v_{\\text{top}} = 0$ ($v_{\\text{bot}} = \\sqrt{4g\\ell}$), whereas a string can only pull inward ($T \\ge 0$), requiring $v_{\\text{top}} \\ge \\sqrt{g\\ell}$ and therefore $v_{\\text{bot}} \\ge \\sqrt{5g\\ell}$.',
    trapNote:
      'Memorizing $\\sqrt{5g\\ell}$ blindly without checking whether the constraint is a string/track or a rigid rod/beaded wire loses easy marks!',
  },
  {
    id: 'S109',
    round: 2,
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.2', 'A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Linear Drag vs Constant Friction Depth',
    prompt:
      'Two identical $0.050\\text{ kg}$ darts enter two horizontal test channels at the same initial speed $v_0 = 40\\text{ m s}^{-1}$ and come to rest: Channel A contains viscous gel exerting linear drag $F = -b v$ (with $b = 1.0\\text{ kg s}^{-1}$), while Channel B contains dry sand exerting constant opposing friction $f_k = 20\\text{ N}$. Compare their stopping depths $x_{\\max}$ (gel) and $x_{\\text{fric}}$ (sand) and what happens when launch speed $v_0$ is **doubled**.',
    question: 'Which pair of IB SL setups correctly gives both stopping depths and their scaling when $v_0$ doubles?',
    options: [
      'Both channels obey constant-force Work–Energy ($\\frac{1}{2}m v_0^2 = F x$), so doubling $v_0$ quadruples stopping depth in BOTH gel and sand.',
      'In gel, $F_{\\text{avg}} = -b v_{\\text{avg}} = -b\\frac{x_{\\max}}{\\Delta t}$ in Impulse–Momentum ($F_{\\text{avg}}\\Delta t = -m v_0$) gives $b x_{\\max} = m v_0 \\implies x_{\\max} = \\frac{m v_0}{b}$ (doubles when $v_0$ doubles); in sand, Work–Energy gives $f_k x_{\\text{fric}} = \\frac{1}{2}m v_0^2 \\implies x_{\\text{fric}} = \\frac{m v_0^2}{2 f_k}$ (quadruples when $v_0$ doubles).',
      'In gel, Work–Energy gives $b v_0 x_{\\max} = \\frac{1}{2}m v_0^2 \\implies x_{\\max} = \\frac{m v_0}{2b}$ (doubles), while in sand $f_k x_{\\text{fric}} = m v_0$ (also doubles).',
      'Because linear drag vanishes as $v \\to 0$, $x_{\\max}$ in gel is infinite, whereas sand stops the dart at $x_{\\text{fric}} = \\frac{m v_0^2}{2 f_k}$.',
    ],
    correctIndex: 1,
    hint: 'For linear drag $F = -bv$, link $F_{\\text{avg}} = -b v_{\\text{avg}} = -b(x_{\\max}/\\Delta t)$ to Impulse–Momentum $F_{\\text{avg}}\\Delta t = -m v_0$ so $\\Delta t$ cancels; for constant sand friction, use Work–Energy $f_k x_{\\text{fric}} = \\frac{1}{2}m v_0^2$!',
    formulaUsed: 'b x_{\\max} = m v_0 \\implies x_{\\max} = \\frac{m v_0}{b} \\;(\\propto v_0), \\qquad f_k x_{\\text{fric}} = \\frac{1}{2}m v_0^2 \\implies x_{\\text{fric}} = \\frac{m v_0^2}{2 f_k} \\;(\\propto v_0^2)',
    explanation:
      'In viscous gel, doubling $v_0$ also doubles the resistive force at every fraction of the path, so stopping depth scales linearly ($x_{\\max} = mv_0/b$, $2\\times$ deeper); in dry sand, friction stays fixed at $f_k$ while kinetic energy quadruples, so stopping depth quadruples ($x_{\\text{fric}} = mv_0^2/(2f_k)$, $4\\times$ deeper).',
    trapNote:
      'Do not plug peak drag $b v_0$ into constant-force Work–Energy $F x = \\frac{1}{2}mv_0^2$—that misses a factor of $2$ because linear drag shrinks to zero as the dart slows down!',
  },
  {
    id: 'S110',
    round: 2,
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.2', 'A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Double-Pendulum Sticky Impact',
    prompt:
      'Bob 1 (mass $m = 0.40\\text{ kg}$) hangs from a light cord of length $\\ell = 1.50\\text{ m}$ and is released from rest at angle $\\theta_0 = 60^\\circ$ from the vertical. At the bottom of its arc, it collides completely inelastically with stationary Bob 2 (mass $M = 1.20\\text{ kg}$) hanging from an identical cord, and the stuck pair swings upward to maximum angle $\\theta_f$.',
    question: 'Which combined setup directly links the final swing angle $\\theta_f$ to the initial release angle $\\theta_0$?',
    options: [
      '$1 - \\cos\\theta_f = \\frac{m}{m + M}(1 - \\cos\\theta_0)$',
      '$\\cos\\theta_f = \\left(\\frac{m}{m + M}\\right)^2\\cos\\theta_0$',
      '$v_1^2 = 2g\\ell(1 - \\cos\\theta_0),\\; v_f = \\frac{m}{m+M}v_1 \\implies 1 - \\cos\\theta_f = \\left(\\frac{m}{m + M}\\right)^2(1 - \\cos\\theta_0)$',
      '$m g\\ell(1 - \\cos\\theta_0) = (m + M)g\\ell(1 - \\cos\\theta_f) \\implies 1 - \\cos\\theta_f = \\frac{m}{m+M}(1 - \\cos\\theta_0)$',
    ],
    correctIndex: 2,
    hint: 'Apply energy conservation on swing 1, momentum conservation at the bottom (linear in $\\frac{m}{m+M}$), and energy conservation on swing 2 (which SQUARES $v_f$!).',
    formulaUsed: 'v_f = \\frac{m}{m+M}\\sqrt{2g\\ell(1-\\cos\\theta_0)} \\implies 1 - \\cos\\theta_f = \\left(\\frac{m}{m+M}\\right)^2(1 - \\cos\\theta_0)',
    explanation:
      'The pre-impact swing gives $v_1^2 = 2g\\ell(1 - \\cos\\theta_0)$; sticking scales speed by $\\frac{m}{m+M}$, so the post-impact rise height $h_f = v_f^2/(2g)$ scales by the **square** $\\left(\\frac{m}{m+M}\\right)^2$.',
    trapNote:
      'Equating initial GPE $m g h_0$ directly to final GPE $(m+M)g h_f$ illegally conserves mechanical energy across the sticky collision and misses a full factor of $\\frac{m}{m+M}$!',
  },

  // =========================================================================
  // P2: PLANET TUNNEL & UNIFORM SPHERE GRAVITY (S111–S120)
  // =========================================================================
  {
    id: 'S111',
    round: 2,
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['D.1'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Enclosed Mass Fraction',
    prompt:
      'A uniform solid spherical planet has radius $R = 6.0\\times 10^6\\text{ m}$ and total mass $M$. A deep geological probe descends to an interior radius $r$ where the enclosed spherical mass pulling it inward is exactly $M_{\\text{enc}} = \\frac{1}{8}M$.',
    question: 'Complete the cubic scaling ratio and solve for the interior radius $r$.',
    segments: ['\\frac{M_{\\text{enc}}}{M} = \\left(\\frac{r}{R}\\right)^{', '} = \\frac{1}{8} \\implies r = ', ''],
    blanks: [
      {
        label: 'Volume scaling exponent',
        choices: ['1', '2', '3', '-2'],
        correctIndex: 2,
      },
      {
        label: 'Interior radius r',
        choices: ['\\frac{R}{8}', '\\frac{R}{4}', '\\frac{R}{2}', '\\frac{R}{\\sqrt{8}}'],
        correctIndex: 2,
      },
    ],
    hint: 'For uniform density, mass scales with sphere volume $V = \\frac{4}{3}\\pi r^3$, so take the cube root of $\\frac{1}{8}$.',
    formulaUsed: '\\frac{M_{\\text{enc}}}{M} = \\left(\\frac{r}{R}\\right)^3 = \\frac{1}{8} \\implies r = \\frac{R}{2}',
    explanation:
      'Because sphere volume is proportional to $r^3$, halving the radius to $r = R/2$ reduces enclosed mass by $2^3 = 8$.',
    trapNote:
      'Do not confuse enclosed mass ($\\propto r^3$) with interior field strength ($g \\propto r$)—at $r = R/2$, enclosed mass is $M/8$ while gravity is $g_0/2$!',
  },
  {
    id: 'S112',
    round: 2,
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['D.1'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Density-Radius Surface Gravity',
    prompt:
      'Moon A is a uniform sphere of density $\\rho_A$ and radius $R_A$, while Moon B is a uniform sphere of density $\\rho_B = 2\\rho_A$ and radius $R_B = 3R_A$. We want the ratio of their surface gravitational field strengths $g_B / g_A$ by rewriting $g = GM/R^2$ in terms of $\\rho$ and $R$.',
    question: 'Fill in the missing exponents of $\\rho$ and $R$ in the uniform-sphere surface gravity formula.',
    segments: ['g = \\frac{G\\left(\\frac{4}{3}\\pi R^3\\rho\\right)}{R^2} = \\frac{4}{3}\\pi G\\,\\rho^{', '}\\,R^{', '}'],
    blanks: [
      {
        label: 'Exponent of density',
        choices: ['1', '2', '3', '-1'],
        correctIndex: 0,
      },
      {
        label: 'Exponent of radius',
        choices: ['-2', '1', '2', '3'],
        correctIndex: 1,
      },
    ],
    hint: 'Cancel $R^2$ in the denominator against $R^3$ from sphere volume $\\frac{4}{3}\\pi R^3$.',
    formulaUsed: 'g = \\frac{4}{3}\\pi G\\rho R \\implies \\frac{g_B}{g_A} = \\left(\\frac{\\rho_B}{\\rho_A}\\right)\\left(\\frac{R_B}{R_A}\\right) = 6',
    explanation:
      'Substituting $M = \\frac{4}{3}\\pi R^3\\rho$ into $g = GM/R^2$ leaves $g$ linearly proportional to BOTH $\\rho$ and $R$, so $g_B = (2)(3)g_A = 6g_A$.',
    trapNote:
      'Assuming $g \\propto 1/R^2$ only applies when comparing two planets of the SAME mass $M$, not fixed density $\\rho$!',
  },
  {
    id: 'S113',
    round: 2,
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['D.1'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Tunnel SHM Frequency',
    prompt:
      'A scientific probe of mass $m$ slides without friction inside a straight diametric tunnel through a uniform spherical planet of radius $R$ and surface gravity $g_0$. Take outward radial coordinate $r$ (measured from the planet’s center) as **positive**.',
    question: 'Set the restoring sign and radius ratio in the tunnel equation of motion that proves $\\omega = \\sqrt{g_0/R}$.',
    segments: ['m a = ', ' m g_0\\,', ''],
    toggles: [
      { label: 'Restoring force sign', choices: ['+', '-'], correctIndex: 1 },
      { label: 'Interior field scaling', choices: ['\\frac{r}{R}', '\\frac{R}{r}', '\\left(\\frac{r}{R}\\right)^2'], correctIndex: 0 },
    ],
    hint: 'Gravity pulls back toward the center ($r = 0$) whenever $r > 0$, and interior field strength increases linearly with $r$.',
    formulaUsed: 'm a = -m g_0\\frac{r}{R} \\implies a = -\\frac{g_0}{R}\\,r \\implies \\omega = \\sqrt{\\frac{g_0}{R}}',
    explanation:
      'Dividing by $m$ gives $a = -(g_0/R)r$; comparing with the IB SL SHM defining equation $a = -\\omega^2 r$ immediately identifies $\\omega = \\sqrt{g_0/R}$.',
    trapNote:
      'Forgetting the minus sign gives exponential runaway instead of simple harmonic oscillation!',
  },
  {
    id: 'S114',
    round: 2,
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['D.1'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Depth vs Altitude Gravity',
    prompt:
      'A $50\\text{ kg}$ probe is weighed at two locations near a uniform spherical planet of radius $R$ and surface gravity $g_0$: first inside a mine at depth $0.2R$ ($r_{\\text{in}} = 0.8R$), and second on a tower at altitude $0.2R$ ($r_{\\text{out}} = 1.2R$).',
    question: 'Set the exact scaling exponents for interior gravity $g_{\\text{in}}$ and exterior gravity $g_{\\text{out}}$ relative to $g_0$.',
    segments: ['g_{\\text{in}} = g_0(0.8)^{', '}, \\qquad g_{\\text{out}} = g_0(1.2)^{', '}'],
    toggles: [
      { label: 'Interior exponent', choices: ['1', '2', '-2'], correctIndex: 0 },
      { label: 'Exterior exponent', choices: ['-2', '-1', '2'], correctIndex: 0 },
    ],
    hint: 'Inside a uniform sphere $g \\propto r/R$; outside the sphere $g \\propto (R/r)^2 = (r/R)^{-2}$.',
    formulaUsed: '\\frac{g_{\\text{in}}}{g_{\\text{out}}} = \\frac{g_0(0.8)^1}{g_0(1.2)^{-2}} = 0.8\\times 1.44 = 1.152',
    explanation:
      'Gravity drops linearly inward ($0.80\\,g_0$) but drops faster as inverse-square outward ($g_0/1.44 \\approx 0.694\\,g_0$), so the probe is heavier at depth $0.2R$ than at altitude $0.2R$.',
    trapNote:
      'Never apply the inverse-square law $(r/R)^{-2}$ inside the planet—doing so would falsely predict weight increases underground!',
  },
  {
    id: 'S115',
    round: 2,
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['A.3', 'D.1'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Launched Probe Tunnel Energy',
    prompt:
      'A $2.0\\text{ kg}$ probe is fired straight downward into a diametric tunnel from the surface ($r = R$) of a uniform planet (radius $R$, surface gravity $g_0$) at initial speed $v_0$. Because the inward gravitational force increases linearly with radius ($F(r) = m g_0\\frac{r}{R}$, from $F = m g_0$ at $r = R$ to $F = \\frac{1}{2}m g_0$ at $r = R/2$), the trapezoid area under the linear $F$–$r$ graph gives positive work $W_{R \\to R/2} = \\frac{1}{2}\\left(m g_0 + \\frac{1}{2}m g_0\\right)\\left(\\frac{R}{2}\\right) = \\frac{3}{8}m g_0 R$, accelerating the probe to speed $v$ at $r = R/2$.',
    question: 'Assemble the Work–Energy equation to solve for the probe’s speed $v$ at $r = R/2$.',
    tiles: [
      '\\frac{1}{2}m v^2',
      '=',
      '\\frac{1}{2}m v_0^2',
      '+',
      '\\frac{3}{8}m g_0 R',
      '\\frac{1}{2}m g_0 R',
      '-',
    ],
    slotCount: 5,
    validSequences: [
      [0, 1, 2, 3, 4],
      [0, 1, 4, 3, 2],
      [2, 3, 4, 1, 0],
      [4, 3, 2, 1, 0],
      [0, 6, 2, 1, 4],
      [4, 1, 0, 6, 2],
    ],
    hint: 'The probe’s kinetic energy increases by the trapezoid area work $\\frac{3}{8}m g_0 R$ (three-quarters of the full surface-to-center triangle area $\\frac{1}{2}m g_0 R$!).',
    formulaUsed: '\\frac{1}{2}m v^2 - \\frac{1}{2}m v_0^2 = \\frac{1}{2}\\left(m g_0 + \\frac{1}{2}m g_0\\right)\\left(\\frac{R}{2}\\right) = \\frac{3}{8}m g_0 R',
    explanation:
      'Because gravity is strongest near the surface, falling the first half of the radius ($R \\to R/2$) already delivers $\\frac{3}{4}$ of the total interior work $\\frac{1}{2}m g_0 R$, boosting kinetic energy by $\\frac{3}{8}m g_0 R$.',
    trapNote:
      'Using $\\frac{1}{2}m g_0 R$ assumes either constant gravity $g_0$ over distance $R/2$ or falling all the way to $r = 0$—both overestimate the speed at $R/2$!',
  },
  {
    id: 'S116',
    round: 2,
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['A.3', 'D.1'],
    difficulty: 'Medium',
    kind: 'stage-order',
    skillTag: 'Two-Regime Free Fall',
    prompt:
      'A $10\\text{ kg}$ probe is released from rest at altitude $h = R$ above the surface ($r = 2R$) of a uniform planet of mass $M$ and radius $R$. It falls straight to the surface ($r = R$) and enters a frictionless diametric tunnel, continuing down to the planet’s center ($r = 0$).',
    question: 'Select and order the EXACT 3 physics steps needed to calculate the probe’s speed $v_c$ at the center (leave out the 2 invalid trap cards!).',
    cards: [
      'Exterior fall ($r = 2R \\to R$): apply inverse-square potential $-\\frac{GMm}{2R} = \\frac{1}{2}m v_s^2 - \\frac{GMm}{R}$ to get surface kinetic energy $\\frac{1}{2}m v_s^2 = \\frac{GMm}{2R}$',
      'Interior fall ($r = R \\to 0$): take the triangle area under the linear interior $F$–$r$ graph (height $\\frac{GMm}{R^2}$, base $R$) to get interior gravitational work $W_{\\text{in}} = \\frac{1}{2}\\left(\\frac{GMm}{R^2}\\right)R = \\frac{GMm}{2R}$',
      'Combine both stages via Work–Energy: $\\frac{1}{2}m v_c^2 = \\frac{GMm}{2R} + \\frac{GMm}{2R} = \\frac{GMm}{R} \\implies v_c = \\sqrt{\\frac{2GM}{R}}$',
      'Apply inverse-square potential $U(r) = -\\frac{GMm}{r}$ directly from $r = 2R$ all the way to $r = 0$',
      'Use constant surface gravity $m g_0(2R) = \\frac{1}{2}m v_c^2$ over the entire distance $2R$',
    ],
    correctOrder: [0, 1, 2],
    hint: 'Split the path at the surface $r = R$: gravity switches from inverse-square outside to linear inside!',
    formulaUsed: '\\frac{1}{2}m v_c^2 = GMm\\left(\\frac{1}{R} - \\frac{1}{2R}\\right) + \\frac{GMm}{2R} = \\frac{GMm}{R}',
    explanation:
      'Interestingly, falling from $2R$ to $R$ outside and falling from $R$ to $0$ inside each contribute the exact same work $\\frac{GMm}{2R}$, totaling $\\frac{GMm}{R}$ and yielding $v_c = \\sqrt{2GM/R}$.',
    trapNote:
      'Plugging $r = 0$ into $-GMm/r$ gives an unphysical infinity because the inverse-square law is invalid inside the planet!',
  },
  {
    id: 'S117',
    round: 2,
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['D.1'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Surface Orbit vs Tunnel Period',
    prompt:
      'A satellite orbits a uniform spherical planet (mass $M$, radius $R$) in a grazing circular orbit right at radius $R$ with period $T_{\\text{orbit}}$, while a probe oscillates inside a frictionless diametric tunnel with period $T_{\\text{tunnel}} = 2\\pi\\sqrt{R^3/(GM)}$.',
    question: 'Assemble the grazing circular orbit force equation that proves $T_{\\text{orbit}}$ equals $T_{\\text{tunnel}}$ identically.',
    tiles: [
      '\\frac{GMm}{R^2}',
      '=',
      'm\\left(\\frac{2\\pi}{T_{\\text{orbit}}}\\right)^2 R',
      '\\frac{GMm}{R}',
      'm\\left(\\frac{2\\pi}{T_{\\text{orbit}}}\\right)^2 R^2',
      '\\frac{1}{2}m v^2',
    ],
    slotCount: 3,
    validSequences: [
      [0, 1, 2],
      [2, 1, 0],
    ],
    hint: 'Equate the gravitational force at radius $R$ to the centripetal force $m\\omega^2 R$ using $\\omega = 2\\pi/T_{\\text{orbit}}$.',
    formulaUsed: '\\frac{GMm}{R^2} = m\\left(\\frac{2\\pi}{T_{\\text{orbit}}}\\right)^2 R \\implies T_{\\text{orbit}} = 2\\pi\\sqrt{\\frac{R^3}{GM}} = T_{\\text{tunnel}}',
    explanation:
      'Solving for $T_{\\text{orbit}}$ gives $2\\pi\\sqrt{R^3/(GM)} = 2\\pi\\sqrt{R/g_0}$, identical to the tunnel period—in fact, tunnel oscillation is the 1D projection of a grazing circular orbit!',
    trapNote:
      'Do not write $GMm/R$ (potential energy magnitude) in place of the gravitational force $GMm/R^2$.',
  },
  {
    id: 'S118',
    round: 2,
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['D.1'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Off-Center Chord Tunnel',
    prompt:
      'A straight, frictionless evacuated tunnel is bored along an **off-center chord** of a uniform spherical planet (radius $R$, surface gravity $g_0$), passing at closest perpendicular distance $d = 0.60R$ from the planet’s center. Let $s$ be the probe’s displacement along the tunnel measured from the chord’s midpoint (so $r = \\sqrt{s^2 + d^2}$).',
    question: 'Which setup correctly finds the tangential restoring force $F_s$ along the chord and the resulting oscillation period $T$?',
    options: [
      '$F_s = -m g_0\\frac{s}{\\sqrt{R^2 - d^2}} \\implies T = 2\\pi\\sqrt{\\frac{\\sqrt{R^2 - d^2}}{g_0}}$ (shorter period for a shorter chord).',
      '$F_s = -\\left(m g_0\\frac{r}{R}\\right)\\left(\\frac{s}{r}\\right) = -\\frac{m g_0}{R}\\,s \\implies T = 2\\pi\\sqrt{\\frac{R}{g_0}}$ (exact same period as a diametric tunnel!).',
      '$F_s = -\\left(m g_0\\frac{r}{R}\\right)\\left(\\frac{d}{r}\\right) = -\\frac{m g_0 d}{R}$ (constant force along the chord, not SHM).',
      '$F_s = -m g_0\\frac{s}{d} \\implies T = 2\\pi\\sqrt{\\frac{d}{g_0}}$ (depends only on closest approach $d$).',
    ],
    correctIndex: 1,
    hint: 'Project the radial inward pull $F_r = -m g_0(r/R)$ onto the tunnel axis by multiplying by $\\cos\\phi = s/r$—watch what cancels!',
    formulaUsed: 'F_s = F_r\\left(\\frac{s}{r}\\right) = -\\frac{m g_0}{R}\\,s \\implies T = 2\\pi\\sqrt{\\frac{R}{g_0}}',
    explanation:
      'The radial distance $r$ cancels out cleanly when projecting onto the tunnel ($\\frac{r}{R}\\cdot\\frac{s}{r} = \\frac{s}{R}$), giving the exact same SHM spring constant $m g_0/R$ and period $T$ for EVERY straight chord through the planet!',
    trapNote:
      'Intuition says a shorter chord should have a shorter trip time, yet the weaker tangential component slows the probe by the exact factor needed to keep $T$ invariant!',
  },
  {
    id: 'S119',
    round: 2,
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['D.1'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Two-Layer Core–Mantle Planet',
    prompt:
      'A spherical planet of outer radius $R$ consists of a dense uniform solid core of radius $R/2$ and density $4\\rho_0$, surrounded by a uniform spherical mantle ($R/2 < r \\le R$) of density $\\rho_0$.',
    question: 'Which exact enclosed-mass setup gives the surface gravitational field strength $g(R)$ at $r = R$?',
    options: [
      '$g(R) = \\frac{G}{R^2}\\left[4\\rho_0\\cdot\\frac{4}{3}\\pi\\left(\\frac{R}{2}\\right)^3 + \\rho_0\\cdot\\frac{4}{3}\\pi\\left(R^3 - \\left(\\frac{R}{2}\\right)^3\\right)\\right] = \\frac{11}{6}\\pi G\\rho_0 R$',
      '$g(R) = \\frac{G}{R^2}\\left[4\\rho_0\\cdot\\frac{4}{3}\\pi\\left(\\frac{R}{2}\\right)^3 + \\rho_0\\cdot\\frac{4}{3}\\pi R^3\\right] = 2\\pi G\\rho_0 R$',
      '$g(R) = \\frac{4}{3}\\pi G\\left(\\frac{4\\rho_0 + \\rho_0}{2}\\right)R = \\frac{10}{3}\\pi G\\rho_0 R$',
      '$g(R) = \\frac{G\\left(4\\rho_0\\cdot\\frac{4}{3}\\pi(R/2)^3\\right)}{(R/2)^2} + \\frac{G\\left(\\rho_0\\cdot\\frac{4}{3}\\pi[R^3 - (R/2)^3]\\right)}{R^2}$',
    ],
    correctIndex: 0,
    hint: 'At the outer surface $r = R$, BOTH the core and the mantle act as point masses located at the center distance $R$, and the mantle’s volume is a hollow shell!',
    formulaUsed: 'g(R) = \\frac{G(M_{\\text{core}} + M_{\\text{mantle}})}{R^2} = \\frac{4}{3}\\pi G\\rho_0 R\\left[4\\left(\\frac{1}{8}\\right) + \\left(1 - \\frac{1}{8}\\right)\\right] = \\frac{11}{6}\\pi G\\rho_0 R',
    explanation:
      'The core occupies $\\frac{1}{8}$ of the planet’s volume (contributing $4\\times\\frac{1}{8} = \\frac{1}{2}$ units) while the hollow mantle occupies the remaining $\\frac{7}{8}$ (contributing $\\frac{7}{8}$ units), for total mass $\\frac{11}{8}\\left(\\frac{4}{3}\\pi\\rho_0 R^3\\right)$ divided by $R^2$.',
    trapNote:
      'Never average densities linearly (the outer shell holds $7\\times$ more volume than the core!) and never forget to subtract $(R/2)^3$ from the mantle volume!',
  },
  {
    id: 'S120',
    round: 2,
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['A.3', 'D.1'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Center-to-Infinity Lifting Work',
    prompt:
      'A rock of mass $m$ rests at the exact center ($r = 0$) of a uniform spherical planet of mass $M$ and radius $R$. An external winch slowly lifts the rock up a radial shaft to the surface ($r = R$) and then carries it all the way out to infinity ($r = \\infty$).',
    question: 'Which two-stage setup (interior $F$–$r$ graph area + exterior gravitational potential energy) yields the exact minimum external work $W_{\\text{ext}}$ required?',
    options: [
      '$W_{\\text{ext}} = 0 - \\left(-\\frac{GMm}{R}\\right) = \\frac{GMm}{R}$ (ignoring the interior climb from $0$ to $R$).',
      '$W_{\\text{ext}} = \\left(\\frac{GMm}{R^2}\\right)R + \\left[0 - \\left(-\\frac{GMm}{R}\\right)\\right] = \\frac{2GMm}{R}$ (using constant surface gravity inside).',
      '$W_{\\text{ext}} = \\frac{1}{2}\\left(\\frac{GMm}{R^2}\\right)R = \\frac{GMm}{2R}$ (counting only the interior triangle area).',
      '$W_{\\text{ext}} = W_{\\text{in}} + W_{\\text{out}} = \\frac{1}{2}\\left(\\frac{GMm}{R^2}\\right)R + \\left[0 - \\left(-\\frac{GMm}{R}\\right)\\right] = \\frac{GMm}{2R} + \\frac{GMm}{R} = \\frac{3GMm}{2R}$.',
    ],
    correctIndex: 3,
    hint: 'Add Stage 1 (triangle area under the linear interior $F$–$r$ graph from $0$ to $R$) plus Stage 2 (exterior IB SL potential energy change $\\Delta E_p = 0 - (-GMm/R)$ from $R$ to $\\infty$).',
    formulaUsed: 'W_{\\text{ext}} = \\frac{1}{2}\\left(\\frac{GMm}{R^2}\\right)R + \\left[0 - \\left(-\\frac{GMm}{R}\\right)\\right] = \\frac{GMm}{2R} + \\frac{GMm}{R} = \\frac{3GMm}{2R}',
    explanation:
      'Lifting from center to surface against the linearly growing interior force gives triangle area $W_{\\text{in}} = \\frac{GMm}{2R}$, and escaping from surface to infinity raises $E_p$ by $W_{\\text{out}} = \\frac{GMm}{R}$, giving total work $\\frac{3GMm}{2R}$ (meaning $E_p(0) = -\\frac{3GMm}{2R}$!).',
    trapNote:
      'Using constant surface gravity inside ($GMm/R^2$) doubles the interior work to $GMm/R$ and falsely gives $2GMm/R$.',
  },

  // =========================================================================
  // P3: FALLING BALL WITH QUADRATIC AIR DRAG (S121–S130)
  // =========================================================================
  {
    id: 'S121',
    round: 2,
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Coffee Filter Stack Scaling',
    prompt:
      'A single paper coffee filter of mass $m$ falls through air and reaches terminal speed $v_{t,1}$ under quadratic air drag $F_d = b v^2$. Next, $N = 4$ identical filters are nested tightly together so their shape and drag constant $b$ stay identical while their total mass becomes $N m$.',
    question: 'Fill in the terminal force balance and resulting terminal-speed scaling factor for $N$ nested filters.',
    segments: ['', '\\,m g = b v_{t,N}^2 \\implies v_{t,N} = ', '\\,v_{t,1}'],
    blanks: [
      {
        label: 'Total stacked mass factor',
        choices: ['N', 'N^2', '\\sqrt{N}', '\\frac{1}{N}'],
        correctIndex: 0,
      },
      {
        label: 'Terminal speed multiplier',
        choices: ['N', '\\sqrt{N}', 'N^2', '1'],
        correctIndex: 1,
      },
    ],
    hint: 'Since $v_{t,N}^2$ is proportional to total weight $N m g$, take the square root to get $v_{t,N}$.',
    formulaUsed: 'N m g = b v_{t,N}^2 \\implies v_{t,N} = \\sqrt{\\frac{N m g}{b}} = \\sqrt{N}\\,v_{t,1}',
    explanation:
      'Because quadratic drag grows as $v^2$, quadrupling the mass ($N = 4$) only **doubles** the terminal speed ($v_{t,4} = \\sqrt{4}\\,v_{t,1} = 2v_{t,1}$).',
    trapNote:
      'Do not assume terminal speed scales linearly with mass—linear scaling ($v_t \\propto N$) only holds for laminar linear drag $F_d = bv$!',
  },
  {
    id: 'S122',
    round: 2,
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Drag Constant & SI Units',
    prompt:
      'A spherical steel ball of mass $m = 0.40\\text{ kg}$ falls through air under quadratic drag $F_d = b v^2$ and reaches terminal speed $v_t = 20\\text{ m s}^{-1}$.',
    question: 'Fill in the symbolic expression for the quadratic drag constant $b$ and its SI base units.',
    segments: ['b = ', ', \\qquad [b] = ', ''],
    blanks: [
      {
        label: 'Expression for b',
        choices: ['\\frac{m g}{v_t^2}', '\\frac{m g}{v_t}', '\\frac{v_t^2}{m g}', 'm g v_t^2'],
        correctIndex: 0,
      },
      {
        label: 'SI base units of b',
        choices: ['\\text{kg m}^{-1}', '\\text{kg s}^{-1}', '\\text{N s m}^{-1}', '\\text{kg m s}^{-2}'],
        correctIndex: 0,
      },
    ],
    hint: 'At terminal speed $b v_t^2 = mg$, and in SI base units $\\text{N} = \\text{kg m s}^{-2}$ divided by $(\\text{m s}^{-1})^2$ cancels $\\text{s}^{-2}$!',
    formulaUsed: 'b = \\frac{m g}{v_t^2}, \\qquad [b] = \\frac{\\text{kg m s}^{-2}}{\\text{m}^2\\text{ s}^{-2}} = \\text{kg m}^{-1}',
    explanation:
      'Solving $mg = b v_t^2$ gives $b = mg/v_t^2$; dividing $\\text{kg m s}^{-2}$ by $\\text{m}^2\\text{s}^{-2}$ leaves exact SI base units $\\text{kg m}^{-1}$ (matching $b = \\frac{1}{2}\\rho_{\\text{air}} C_d A$).',
    trapNote:
      'Do not confuse the units of quadratic drag $b$ ($\\text{kg m}^{-1}$) with linear drag $b_{\\text{lin}}$ ($\\text{kg s}^{-1}$)!',
  },
  {
    id: 'S123',
    round: 2,
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Buoyancy Plus Quadratic Drag',
    prompt:
      'A dense metal sphere of mass $m = 0.80\\text{ kg}$ sinks downward through deep water. Three vertical forces act on it: downward weight $mg$, upward buoyant force $F_B$, and upward quadratic water drag $b v^2$. Take **downward as positive**.',
    question: 'Set the exact signs of the buoyant and drag forces in Newton’s 2nd Law.',
    segments: ['m g ', ' F_B ', ' b v^2 = m a'],
    toggles: [
      { label: 'Sign of buoyant force', choices: ['+', '-'], correctIndex: 1 },
      { label: 'Sign of water drag', choices: ['+', '-'], correctIndex: 1 },
    ],
    hint: 'Both buoyancy (always upward) and drag (opposing downward velocity) push UPWARD against the positive downward axis.',
    formulaUsed: 'm g - F_B - b v^2 = m a \\implies v_t = \\sqrt{\\frac{m g - F_B}{b}}',
    explanation:
      'Because both $F_B$ and $b v^2$ oppose the downward motion, both enter with minus signs, lowering the terminal speed to $\\sqrt{(mg - F_B)/b}$.',
    trapNote:
      'Forgetting the buoyant force $F_B$ in liquids causes a large overestimate of terminal speed compared to air.',
  },
  {
    id: 'S124',
    round: 2,
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Parachute Opening Deceleration',
    prompt:
      'At the instant a $75\\text{ kg}$ skydiver opens her parachute while falling downward, the upward quadratic air drag surges to $F_d = 2.5\\,m g$. Take **upward as positive**.',
    question: 'Set the sign of weight and the resulting magnitude of upward acceleration $a$.',
    segments: ['2.5\\,m g ', ' m g = m a \\implies a = ', ''],
    toggles: [
      { label: 'Sign of weight', choices: ['-', '+'], correctIndex: 0 },
      { label: 'Upward acceleration', choices: ['1.5\\,g', '2.5\\,g', '3.5\\,g'], correctIndex: 0 },
    ],
    hint: 'Upward drag pulls $+2.5\\,mg$ while downward weight pulls $-mg$; divide the net upward force by $m$.',
    formulaUsed: 'F_{\\text{net, up}} = 2.5\\,m g - m g = 1.5\\,m g = m a \\implies a = 1.5\\,g\\text{ (upward)}',
    explanation:
      'Subtracting downward weight from upward drag leaves a net upward force of $1.5\\,mg$, giving an upward acceleration of $1.5\\,g$ that rapidly slows her downward fall.',
    trapNote:
      'Do not forget to subtract $mg$ from $2.5\\,mg$—and remember an upward acceleration does NOT mean the skydiver moves upward!',
  },
  {
    id: 'S125',
    round: 2,
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2', 'A.3'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Cubic Drag Power Law',
    prompt:
      'A cyclist and bicycle of combined mass $75\\text{ kg}$ cruise at constant horizontal speed $v = 10\\text{ m s}^{-1}$ along a flat road against quadratic air drag $F_d = b v^2$ (with $b = 0.30\\text{ kg m}^{-1}$ and negligible rolling resistance).',
    question: 'Assemble the steady-speed mechanical power equation showing why power scales with $v^3$.',
    tiles: ['P', '=', 'b v^2', '\\cdot', 'v', 'b v', 'm g'],
    slotCount: 5,
    validSequences: [
      [0, 1, 2, 3, 4],
      [0, 1, 4, 3, 2],
      [2, 3, 4, 1, 0],
      [4, 3, 2, 1, 0],
    ],
    hint: 'At constant speed, forward thrust equals drag ($F = b v^2$), and instantaneous mechanical power is $P = F\\cdot v$.',
    formulaUsed: 'P = F_d \\cdot v = (b v^2)\\cdot v = b v^3',
    explanation:
      'Matching drag force $b v^2$ and multiplying by speed $v$ gives $P = b v^3$—so doubling cruising speed demands $2^3 = 8\\times$ as much power!',
    trapNote:
      'Writing $P = b v^2$ confuses drag FORCE with mechanical POWER.',
  },
  {
    id: 'S126',
    round: 2,
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Quadratic Drag Acceleration Ratio',
    prompt:
      'A spherical steel ball of mass $m = 0.50\\text{ kg}$ falls vertically through air under quadratic drag $F_d = b v^2$ with terminal speed $v_t = \\sqrt{m g / b} = 30\\text{ m s}^{-1}$. At an instant during its descent, its downward speed is $v = 0.60\\,v_t$. Take **downward as positive**.',
    question: 'Assemble the dimensionless Newton’s 2nd Law equation giving the ball’s instantaneous downward acceleration $a$ in terms of $g$ and $v/v_t$.',
    tiles: [
      'a',
      '=',
      'g',
      '\\left(1 - \\frac{v^2}{v_t^2}\\right)',
      '\\left(1 - \\frac{v}{v_t}\\right)',
      '\\left(1 + \\frac{v^2}{v_t^2}\\right)',
    ],
    slotCount: 4,
    validSequences: [
      [0, 1, 2, 3],
      [0, 1, 3, 2],
      [2, 3, 1, 0],
      [3, 2, 1, 0],
    ],
    hint: 'Substitute $b = m g / v_t^2$ into $m a = m g - b v^2$ and divide every term by mass $m$.',
    formulaUsed: 'm a = m g - \\left(\\frac{m g}{v_t^2}\\right)v^2 \\implies a = g\\left(1 - \\frac{v^2}{v_t^2}\\right)',
    explanation:
      'Replacing $b$ with $mg/v_t^2$ cancels mass $m$ and leaves $a = g(1 - v^2/v_t^2)$—at $v = 0.60\\,v_t$, drag is $0.36\\,mg$ so the ball still accelerates downward at $a = 0.64\\,g$.',
    trapNote:
      'Using $\\left(1 - \\frac{v}{v_t}\\right)$ applies only to linear drag $F_d = bv$; quadratic drag requires squaring the speed ratio!',
  },
  {
    id: 'S127',
    round: 2,
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2'],
    difficulty: 'Medium',
    kind: 'stage-order',
    skillTag: 'Chute Deployment Force Sequence',
    prompt:
      'An $80\\text{ kg}$ skydiver jumps from rest with pre-chute terminal speed $v_{t1} = 55\\text{ m s}^{-1}$. When her downward speed reaches $v_1 = 40\\text{ m s}^{-1}$ (still below $v_{t1}$), she deploys a parachute whose new terminal speed is $v_{t2} = 6.0\\text{ m s}^{-1}$.',
    question: 'Select and order the EXACT 3 chronological stages describing her forces and acceleration from jump to steady descent (leave out the 2 trap cards!).',
    cards: [
      'Before deployment ($v < v_{t1}$): downward weight exceeds air drag ($mg > b_1 v^2$), so acceleration points downward and shrinks as speed climbs to $40\\text{ m s}^{-1}$',
      'At chute deployment ($v_1 > v_{t2}$): drag jumps to $b_2 v_1^2 \\gg mg$, reversing net force and acceleration **upward** so she rapidly slows while still falling downward',
      'Final approach ($v \\to v_{t2}$): as downward speed falls toward $6.0\\text{ m s}^{-1}$, drag $b_2 v^2$ decreases back to $mg$ and acceleration fades to zero',
      'At chute deployment, the huge upward net force immediately reverses her velocity so she shoots upward',
      'Because $40\\text{ m s}^{-1} < v_{t1}$ when the chute opens, she keeps speeding up until reaching $55\\text{ m s}^{-1}$',
    ],
    correctOrder: [0, 1, 2],
    hint: 'Compare instantaneous speed against whichever terminal speed applies at that moment: $v < v_t$ speeds up, while $v > v_t$ slows down!',
    formulaUsed: 'a = g\\left(1 - \\frac{v^2}{v_t^2}\\right): \\; v < v_{t1} \\;(a > 0) \\;\\to\\; v_1 > v_{t2} \\;(a < 0) \\;\\to\\; v \\to v_{t2} \\;(a \\to 0)',
    explanation:
      'Even though $v_1$ is below the OLD terminal speed $v_{t1}$, it is far above the NEW terminal speed $v_{t2}$, so drag exceeds weight and decelerates her downward motion smoothly to $v_{t2}$.',
    trapNote:
      'An upward acceleration on a downward-moving skydiver means **slowing down**, never flying upward!',
  },
  {
    id: 'S128',
    round: 2,
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Sub-Terminal vs Super-Terminal Throw',
    prompt:
      'Two identical stones of mass $m$ and terminal speed $v_t = \\sqrt{mg/b}$ are thrown straight downward from a tall bridge under quadratic air drag $F_d = b v^2$: Stone A is thrown at $v_{0A} = 0.5\\,v_t$, while Stone B is thrown at $v_{0B} = 3.0\\,v_t$. Take **downward as positive**.',
    question: 'Which setup gives the exact initial accelerations $a_A$ and $a_B$ immediately after release?',
    options: [
      '$a = g\\left(1 - \\frac{v_0}{v_t}\\right) \\implies a_A = +0.5\\,g\\text{ (down)}$ and $a_B = -2.0\\,g\\text{ (up)}$.',
      '$a = g\\left[1 + \\left(\\frac{v_0}{v_t}\\right)^2\\right] \\implies a_A = +1.25\\,g$ and $a_B = +10\\,g$.',
      '$a = g\\left[1 - \\left(\\frac{v_0}{v_t}\\right)^2\\right] \\implies a_A = +0.75\\,g\\text{ (down, speeding up)}$ and $a_B = -8.0\\,g\\text{ (up, slowing down)}$.',
      'Both stones have $a = +g$ at $t = 0$ because air drag takes time to build up after release.',
    ],
    correctIndex: 2,
    hint: 'Substitute $b = mg/v_t^2$ into $ma = mg - bv_0^2$ and simplify to $a = g[1 - (v_0/v_t)^2]$.',
    formulaUsed: 'a = g\\left[1 - \\left(\\frac{v_0}{v_t}\\right)^2\\right] \\implies a_A = +0.75\\,g, \\; a_B = -8.0\\,g',
    explanation:
      'Because drag scales with $v^2$, at $0.5\\,v_t$ drag is only $0.25\\,mg$ ($a_A = +0.75\\,g$), whereas at $3\\,v_t$ drag is $9\\,mg$ ($a_B = g - 9g = -8\\,g$ upward)!',
    trapNote:
      'Forgetting to SQUARE $v_0/v_t$ gives $-2g$ instead of $-8g$ for the super-terminal stone, and air drag acts instantaneously whenever $v_0 \\ne 0$.',
  },
  {
    id: 'S129',
    round: 2,
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Horizontal Launch Vector Drag',
    prompt:
      'A $0.20\\text{ kg}$ sphere is launched purely horizontally ($v_{0x} = v_0 = 25\\text{ m s}^{-1}$, $v_{0y} = 0$) from a cliff in air exerting quadratic drag $\\vec{F}_d = -b v \\vec{v}$ strictly opposite to the instantaneous velocity vector (take right $+x$ and upward $+y$).',
    question: 'Which Newton’s 2nd Law component setup gives the exact initial acceleration $(a_x, a_y)$ at the launch instant $t = 0$?',
    options: [
      '$a_x(0) = -\\frac{b v_0^2}{m}$ and $a_y(0) = -g + \\frac{b v_0^2}{m}$ because drag reduces vertical acceleration immediately.',
      'Since $\\vec{v}_0 = (v_0, 0)$ is purely horizontal, drag has zero vertical component at $t = 0$: $a_x(0) = -\\frac{b v_0^2}{m}$ and $a_y(0) = -g$.',
      '$a_x(0) = 0$ and $a_y(0) = -g$ because quadratic drag only acts vertically on falling objects.',
      '$a_x(0) = -\\frac{b v_0^2}{\\sqrt{2}\\,m}$ and $a_y(0) = -g + \\frac{b v_0^2}{\\sqrt{2}\\,m}$ by splitting drag equally along $x$ and $y$.',
    ],
    correctIndex: 1,
    hint: 'Drag always points strictly opposite $\\vec{v}$. At $t = 0$, what is the vertical component $v_{0y}$ of $\\vec{v}_0$?',
    formulaUsed: '\\vec{F}_d(0) = -b v_0(v_0\\hat{i} + 0\\hat{j}) \\implies a_x(0) = -\\frac{b v_0^2}{m}, \\quad a_y(0) = -g',
    explanation:
      'Because $v_{0y} = 0$ at launch, $\\vec{F}_d = (-b v_0^2, 0)$ is purely horizontal; gravity is the ONLY vertical force at $t = 0$, so $a_y(0) = -g$ cleanly.',
    trapNote:
      'Once $v_y$ becomes nonzero after $t = 0$, vertical drag $-b\\sqrt{v_x^2 + v_y^2}\\,v_y$ DOES couple to $v_x$—but at $t = 0$ when $v_y = 0$, vertical drag is strictly zero!',
  },
  {
    id: 'S130',
    round: 2,
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Heavy vs Light Drag Energy Loss',
    prompt:
      'Two spheres of identical radius and surface finish (same quadratic drag constant $b$)—a heavy lead sphere ($m_1 = 2.0\\text{ kg}$) and a light hollow sphere ($m_2 = 0.20\\text{ kg}$)—are dropped from rest from a tall $H = 500\\text{ m}$ tower so both reach their respective terminal speeds $v_t = \\sqrt{mg/b}$ before impact.',
    question: 'Which Work–Energy setup correctly gives the thermal energy $|W_{\\text{drag}}|$ dissipated by a sphere of mass $m$ and compares the **fraction** of GPE lost?',
    options: [
      '$|W_{\\text{drag}}| = m g H - \\frac{1}{2}m v_t^2 = m g H - \\frac{m^2 g}{2b}$, so the **fraction** lost is $1 - \\frac{m}{2 b H}$ (larger fraction lost by the **lighter** sphere!).',
      '$|W_{\\text{drag}}| = b v_t^2 H = m g H$ for both spheres, so both lose $100\\%$ of their gravitational potential energy.',
      '$|W_{\\text{drag}}| = \\frac{1}{2}m v_t^2 = \\frac{m^2 g}{2b}$, so the heavier sphere loses a larger fraction of its GPE.',
      'Since both spheres have identical $b$ and fall distance $H$, $|W_{\\text{drag}}|$ is identical in joules for both spheres.',
    ],
    correctIndex: 0,
    hint: 'Apply Work–Energy ($m g H - |W_{\\text{drag}}| = \\frac{1}{2}m v_t^2$), substitute $v_t^2 = mg/b$, and divide by $m g H$ to find the fraction lost.',
    formulaUsed: '|W_{\\text{drag}}| = m g H - \\frac{1}{2}m\\left(\\frac{mg}{b}\\right) = m g\\left(H - \\frac{m}{2b}\\right) \\implies \\frac{|W_{\\text{drag}}|}{m g H} = 1 - \\frac{m}{2 b H}',
    explanation:
      'The light sphere hits its tiny terminal speed almost immediately and dissipates nearly all its GPE into heat ($1 - \\frac{m}{2bH}$ closer to $1$), whereas the heavy sphere retains a larger fraction as kinetic energy $\\frac{m^2 g}{2b}$.',
    trapNote:
      'Multiplying constant terminal drag $b v_t^2 = mg$ by full height $H$ ignores the early acceleration zone where drag was smaller than $mg$!',
  },

  // =========================================================================
  // P4: CART COLLISION SENSOR GRAPHS (S131–S140)
  // =========================================================================
  {
    id: 'S131',
    round: 2,
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Sticky vs Elastic Wall Impulse',
    prompt:
      'A $0.20\\text{ kg}$ clay lump and a $0.20\\text{ kg}$ steel ball both strike a rigid vertical wall perpendicularly at speed $v = 8.0\\text{ m s}^{-1}$. The clay sticks to the wall ($v_f = 0$), while the steel ball bounces straight back elastically at speed $v$.',
    question: 'Fill in the exact magnitude of the wall’s impulse on the clay lump and on the steel ball.',
    segments: ['|J_{\\text{clay}}| = ', ', \\qquad |J_{\\text{steel}}| = ', ''],
    blanks: [
      {
        label: 'Impulse on sticky clay',
        choices: ['m v', '2 m v', '\\frac{1}{2}m v^2', '0'],
        correctIndex: 0,
      },
      {
        label: 'Impulse on rebounding steel',
        choices: ['0', 'm v', '2 m v', '\\frac{1}{2}m v'],
        correctIndex: 2,
      },
    ],
    hint: 'Stopping requires changing momentum from $+mv$ to $0$; reversing direction changes it from $+mv$ all the way to $-mv$!',
    formulaUsed: '|J_{\\text{clay}}| = |0 - mv| = m v, \\qquad |J_{\\text{steel}}| = |-mv - mv| = 2 m v',
    explanation:
      'Reversing momentum requires one impulse of $mv$ to stop the ball plus a second impulse of $mv$ to launch it backward, giving $2\\times$ the impulse of a sticky impact.',
    trapNote:
      'Never write $|J_{\\text{steel}}| = mv - mv = 0$—momentum is a vector, so opposite directions add in $|\\Delta p|$!',
  },
  {
    id: 'S132',
    round: 2,
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Cushioning Time vs Peak Force',
    prompt:
      'Two identical $0.060\\text{ kg}$ eggs hit the ground at speed $v = 4.0\\text{ m s}^{-1}$ and come to rest: Egg A stops on concrete in $\\Delta t_A = 0.002\\text{ s}$, while Egg B stops on thick foam in $\\Delta t_B = 0.040\\text{ s}$.',
    question: 'Fill in the shared impulse magnitude $|J|$ and the resulting average impact-force ratio $F_{\\text{avg},A} / F_{\\text{avg},B}$.',
    segments: ['|J| = ', ' \\implies \\frac{F_{\\text{avg},A}}{F_{\\text{avg},B}} = ', ''],
    blanks: [
      {
        label: 'Shared impulse magnitude',
        choices: ['m v', '\\frac{1}{2}m v^2', 'm v\\,\\Delta t', '0'],
        correctIndex: 0,
      },
      {
        label: 'Average force ratio',
        choices: ['\\frac{\\Delta t_B}{\\Delta t_A}', '\\frac{\\Delta t_A}{\\Delta t_B}', '\\left(\\frac{\\Delta t_B}{\\Delta t_A}\\right)^2', '1'],
        correctIndex: 0,
      },
    ],
    hint: 'Both eggs have identical $\\Delta p = m v$, and since $F_{\\text{avg}} = |J|/\\Delta t$, average force is inversely proportional to stopping time.',
    formulaUsed: 'F_{\\text{avg}} = \\frac{|\\Delta p|}{\\Delta t} = \\frac{m v}{\\Delta t} \\implies \\frac{F_{\\text{avg},A}}{F_{\\text{avg},B}} = \\frac{\\Delta t_B}{\\Delta t_A} = 20',
    explanation:
      'Foam does NOT reduce the impulse $mv$—it spreads the exact same impulse over $20\\times$ more time, cutting the average force by a factor of $20$.',
    trapNote:
      'A classic exam misconception is claiming the foam pad reduces the egg’s impulse—impulse depends ONLY on $m$ and $\\Delta v$!',
  },
  {
    id: 'S133',
    round: 2,
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Bat Hit Velocity Reversal',
    prompt:
      'A $0.145\\text{ kg}$ baseball approaches a bat moving **left** at speed $u = 38\\text{ m s}^{-1}$ and is struck straight back to the **right** at speed $v = 46\\text{ m s}^{-1}$. Take **right as positive**.',
    question: 'Toggle the exact velocity signs inside the impulse–momentum equation $J = m v_f - m v_i$.',
    segments: ['J = m(', ' v) - m(', ' u)'],
    toggles: [
      { label: 'Sign of final velocity', choices: ['+', '-'], correctIndex: 0 },
      { label: 'Sign of initial velocity', choices: ['+', '-'], correctIndex: 1 },
    ],
    hint: 'Rightward final speed is $+v$ and leftward incoming speed is $-u$; subtracting a negative turns into addition!',
    formulaUsed: 'J = m(+v) - m(-u) = m(v + u)',
    explanation:
      'Substituting $v_f = +v$ and $v_i = -u$ gives $J = m(v + u)$, reflecting the large rightward impulse needed to both stop and reverse the pitch.',
    trapNote:
      'Plugging $+u$ into $m(v - u)$ computes a tiny impulse as if the ball merely sped up from $38$ to $46\\text{ m s}^{-1}$ in the same direction!',
  },
  {
    id: 'S134',
    round: 2,
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Signed Bipolar F(t) Area',
    prompt:
      'A force sensor on a $2.0\\text{ kg}$ cart records a positive triangular push of area magnitude $A_1 = 6.0\\text{ N s}$ above the time axis from $t = 0$ to $0.20\\text{ s}$, immediately followed by a negative braking triangle of area magnitude $A_2 = 2.5\\text{ N s}$ **below** the time axis from $0.20\\text{ s}$ to $0.35\\text{ s}$.',
    question: 'Set the exact signs for the net signed impulse and momentum change across the full $0.35\\text{ s}$ interval.',
    segments: ['J_{\\text{net}} = A_1 ', ' A_2 = m(v_f ', ' v_i)'],
    toggles: [
      { label: 'Sign of below-axis area', choices: ['+', '-'], correctIndex: 1 },
      { label: 'Momentum change sign', choices: ['-', '+'], correctIndex: 0 },
    ],
    hint: 'Graph area below the horizontal $t$-axis represents negative impulse that subtracts from the positive area above the axis.',
    formulaUsed: 'J_{\\text{net}} = A_1 - A_2 = m(v_f - v_i)',
    explanation:
      'Impulse is the **signed** area under $F(t)$, so the negative braking area subtracts from the positive push: $J_{\\text{net}} = 6.0 - 2.5 = +3.5\\text{ N s} = m(v_f - v_i)$.',
    trapNote:
      'Adding geometric areas $A_1 + A_2$ ignores the force reversal and overestimates the cart’s final momentum.',
  },
  {
    id: 'S135',
    round: 2,
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Thruster Pulse Graph Area',
    prompt:
      'A $400\\text{ kg}$ deep-space probe (with negligible mass loss during a brief burn) fires an attitude thruster whose force–time graph rises linearly from $0$ to peak force $F_{\\max} = 240\\text{ N}$ and falls linearly back to $0$ over total burn duration $T = 5.0\\text{ s}$, forming a symmetric triangle.',
    question: 'Assemble the Impulse–Momentum equation using the triangular area under the $F$–$t$ graph to determine the probe’s speed change $\\Delta v$.',
    tiles: [
      'm',
      '\\Delta v',
      '=',
      '\\frac{1}{2} F_{\\max} T',
      'F_{\\max} T',
      '\\frac{1}{2} m',
    ],
    slotCount: 4,
    validSequences: [
      [0, 1, 2, 3],
      [1, 0, 2, 3],
      [3, 2, 0, 1],
      [3, 2, 1, 0],
    ],
    hint: 'Impulse equals the triangular area under the $F$–$t$ graph ($J = \\frac{1}{2}\\times\\text{base}\\times\\text{height} = \\frac{1}{2}F_{\\max}T$), which equals momentum change $m\\Delta v$!',
    formulaUsed: 'm\\Delta v = F_{\\text{avg}} T = \\frac{1}{2} F_{\\max} T \\implies \\Delta v = \\frac{F_{\\max} T}{2 m}',
    explanation:
      'The triangular area under the $F$–$t$ pulse of peak $F_{\\max}$ and base $T$ gives impulse $J = \\frac{1}{2}F_{\\max}T = 600\\text{ N s}$; dividing by probe mass $m = 400\\text{ kg}$ gives $\\Delta v = 1.5\\text{ m s}^{-1}$.',
    trapNote:
      'Using $F_{\\max} T$ calculates the full bounding rectangle instead of the triangle, doubling the true impulse and speed change!',
  },
  {
    id: 'S136',
    round: 2,
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Continuous Water Jet Force',
    prompt:
      'A fire hose directs a steady horizontal stream of water at speed $v = 18\\text{ m s}^{-1}$ and mass flow rate $\\frac{\\Delta m}{\\Delta t} = 4.0\\text{ kg s}^{-1}$ perpendicularly against a flat vertical wall. The water loses all horizontal velocity on impact and slides straight down the wall without rebounding.',
    question: 'Assemble the steady horizontal force magnitude $F$ exerted by the water jet on the wall.',
    tiles: [
      'F',
      '=',
      '\\frac{\\Delta m}{\\Delta t}',
      '\\cdot',
      'v',
      '2v',
      '\\frac{1}{2}v^2',
    ],
    slotCount: 5,
    validSequences: [
      [0, 1, 2, 3, 4],
      [0, 1, 4, 3, 2],
      [2, 3, 4, 1, 0],
      [4, 3, 2, 1, 0],
    ],
    hint: 'Each water slice $\\Delta m$ arriving in time $\\Delta t$ has its horizontal momentum cut from $\\Delta m\\,v$ to $0$, so $F = |\\Delta p / \\Delta t|$.',
    formulaUsed: 'F = \\frac{|\\Delta p|}{\\Delta t} = \\frac{\\Delta m}{\\Delta t}\\cdot v',
    explanation:
      'Since the water does not rebound ($v_f = 0$), momentum is destroyed at rate $(\\Delta m/\\Delta t)v$, producing a steady horizontal force of $4.0 \\times 18 = 72\\text{ N}$ on the wall.',
    trapNote:
      'Use $2v$ ONLY if the stream bounces straight back at full speed $v$ (like a curved Pelton turbine cup)—a flat wall stops the horizontal flow ($v_f = 0$).',
  },
  {
    id: 'S137',
    round: 2,
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    difficulty: 'Medium',
    kind: 'stage-order',
    skillTag: 'Pre-Collision Speed Recovery',
    prompt:
      'A $0.50\\text{ kg}$ cart rolls right at unknown speed $u$, strikes a force-sensor bumper on the right, and rebounds left at measured speed $v_f = 1.4\\text{ m s}^{-1}$. The sensor graph shows a purely negative trapezoidal pulse of peak $-40\\text{ N}$, base $0.080\\text{ s}$, and flat plateau $0.040\\text{ s}$. Take **right as positive**.',
    question: 'Select and order the EXACT 3 steps needed to work backward from the sensor graph to the incoming speed $u$ (leave out the 2 trap cards!).',
    cards: [
      'Compute signed impulse $J$ as the negative trapezoid area: $J = -\\frac{1}{2}(0.080 + 0.040)(40) = -2.4\\text{ N s}$',
      'Write vector Impulse–Momentum with leftward rebound negative: $J = m(-v_f) - m(+u)$',
      'Rearrange for the positive incoming speed: $u = \\frac{-J - m v_f}{m}$',
      'Equate the graph area to kinetic energy change: $J = \\frac{1}{2}m v_f^2 - \\frac{1}{2}m u^2$',
      'Use positive speeds for both directions: $J = m(v_f - u)$',
    ],
    correctOrder: [0, 1, 2],
    hint: 'Find the negative signed area $J$ first, plug $v_f$ as negative and $u$ as positive into $J = m v_f - m v_i$, and solve for $u$.',
    formulaUsed: 'J = -\\frac{1}{2}(t_{\\text{base}} + t_{\\text{top}})F_{\\max} = m(-v_f) - m u \\implies u = \\frac{|J|}{m} - v_f',
    explanation:
      'With $J = -2.4\\text{ N s}$ and $m = 0.50\\text{ kg}$, $|J|/m = 4.8\\text{ m s}^{-1} = u + v_f$, so subtracting the rebound speed $1.4\\text{ m s}^{-1}$ cleanly recovers $u = 3.4\\text{ m s}^{-1}$.',
    trapNote:
      'Writing $J = m(v_f - u)$ drops the rebound minus sign and yields a nonsensical negative incoming speed!',
  },
  {
    id: 'S138',
    round: 2,
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Asymmetric Force Triangle',
    prompt:
      'A $1.5\\text{ kg}$ cart initially at rest receives a rightward force pulse that ramps linearly from $0$ to peak $F_{\\max} = 30\\text{ N}$ during $t_1 = 0.10\\text{ s}$, then decays linearly back to $0$ over a longer tail $t_2 = 0.30\\text{ s}$ (total pulse width $T = t_1 + t_2 = 0.40\\text{ s}$).',
    question: 'Which setup gives the exact impulse $J$, final speed $v_f$, and time-averaged force $F_{\\text{avg}}$ over $[0, T]$?',
    options: [
      '$J = \\frac{1}{2}F_{\\max} t_1 + F_{\\max} t_2$, giving $F_{\\text{avg}} > \\frac{1}{2}F_{\\max}$ because the decay side is wider.',
      '$J = F_{\\max}(t_2 - t_1) = 6.0\\text{ N s}$, giving $v_f = \\frac{F_{\\max}(t_2 - t_1)}{m}$.',
      '$J = \\frac{1}{2}F_{\\max} t_1 = 1.5\\text{ N s}$ because only the rising ramp accelerates the cart while the falling ramp brakes it.',
      '$J = \\frac{1}{2}F_{\\max} t_1 + \\frac{1}{2}F_{\\max} t_2 = \\frac{1}{2}F_{\\max} T$, giving $v_f = \\frac{F_{\\max} T}{2m}$ and $F_{\\text{avg}} = \\frac{J}{T} = \\frac{1}{2}F_{\\max}$.',
    ],
    correctIndex: 3,
    hint: 'Add the areas of the two right triangles (both sit ABOVE the time axis!) and factor out $\\frac{1}{2}F_{\\max}$.',
    formulaUsed: 'J = \\frac{1}{2}F_{\\max}(t_1 + t_2) = \\frac{1}{2}F_{\\max}T \\implies v_f = \\frac{F_{\\max}T}{2m}, \\quad F_{\\text{avg}} = \\frac{1}{2}F_{\\max}',
    explanation:
      'Any triangle of height $F_{\\max}$ and total base $T$—symmetric or skewed—has area $\\frac{1}{2}F_{\\max}T$, so $F_{\\text{avg}} = \\frac{1}{2}F_{\\max}$ regardless of where the peak sits!',
    trapNote:
      'A decreasing **positive** force ($F > 0$, slope $< 0$) still pushes forward and adds positive impulse—it does NOT brake the cart!',
  },
  {
    id: 'S139',
    round: 2,
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Oblique Wall Bounce Impulse',
    prompt:
      'A $0.058\\text{ kg}$ tennis ball strikes a smooth vertical wall at speed $v = 25\\text{ m s}^{-1}$ along a line making angle $\\theta = 30^\\circ$ with the **normal** to the wall, and rebounds elastically at the same speed $v$ and same angle $\\theta$ on the other side of the normal.',
    question: 'Which component setup gives the exact magnitude of the impulse $|J|$ delivered by the smooth wall?',
    options: [
      '$|J| = 2 m v$ because the ball rebounds elastically at full speed $v$.',
      '$|J| = 2 m v\\sin\\theta$ because the wall pushes perpendicular to the incoming path.',
      'Parallel momentum $m v\\sin\\theta$ is unchanged while normal momentum reverses from $-m v\\cos\\theta$ to $+m v\\cos\\theta$, giving $|J| = |\\Delta p_\\perp| = 2 m v\\cos\\theta$.',
      '$|J| = m v\\cos\\theta$ because only the incoming perpendicular component hits the wall.',
    ],
    correctIndex: 2,
    hint: 'A smooth wall exerts force ONLY along the normal; draw the velocity vector components parallel ($v\\sin\\theta$) and perpendicular ($v\\cos\\theta$) to the wall.',
    formulaUsed: '\\Delta p_\\parallel = 0, \\quad |\\Delta p_\\perp| = m\\big(v\\cos\\theta - (-v\\cos\\theta)\\big) = 2 m v\\cos\\theta',
    explanation:
      'With angle $\\theta$ measured from the normal, the normal component $v\\cos\\theta$ reverses sign while the tangential component $v\\sin\\theta$ is untouched, giving $|J| = 2 m v\\cos\\theta$.',
    trapNote:
      'Always check whether $\\theta$ is measured from the **normal** ($\\cos\\theta$) or from the **wall surface** ($\\sin\\theta$) before picking your trig function!',
  },
  {
    id: 'S140',
    round: 2,
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Two-Pulse Forward & Braking Graph',
    prompt:
      'A $2.0\\text{ kg}$ test sled glides rightward along frictionless ice at initial velocity $v_i = +3.0\\text{ m s}^{-1}$. From $t = 0$ to $t = 4.0\\text{ s}$, a forward thruster produces a positive trapezoidal $F$–$t$ pulse: ramping linearly from $0$ to $+F_1 = +20\\text{ N}$ over $t_1 = 1.0\\text{ s}$, holding steady at $+F_1$ for $t_2 = 2.0\\text{ s}$, and dropping linearly to $0$ over $t_3 = 1.0\\text{ s}$. Immediately afterward (from $t = 4.0\\text{ s}$ to $6.0\\text{ s}$), a retro-thruster produces a negative triangular braking pulse of peak $-F_2 = -30\\text{ N}$ over duration $t_4 = 2.0\\text{ s}$.',
    question: 'Which signed graph-area setup gives the exact net impulse $J_{\\text{net}}$ and final velocity $v_f$ at $t = 6.0\\text{ s}$?',
    options: [
      '$J_{\\text{net}} = \\frac{1}{2}F_1(t_1 + t_3) + F_1 t_2 + \\frac{1}{2}F_2 t_4 = 90\\text{ N s} \\implies v_f = v_i + \\frac{90}{m} = +48\\text{ m s}^{-1}$.',
      '$J_{\\text{net}} = \\left[\\frac{1}{2}F_1(t_1 + t_3) + F_1 t_2\\right] - \\frac{1}{2}F_2 t_4 = 60 - 30 = +30\\text{ N s} \\implies v_f = v_i + \\frac{J_{\\text{net}}}{m} = +18\\text{ m s}^{-1}$.',
      '$J_{\\text{net}} = \\left[\\frac{1}{2}F_1(t_1 + t_3) + F_1 t_2\\right] - \\frac{1}{2}F_2 t_4 = +30\\text{ N s} \\implies v_f = \\frac{J_{\\text{net}}}{m} = +15\\text{ m s}^{-1}$.',
      '$J_{\\text{net}} = F_1(t_1 + t_2 + t_3) - F_2 t_4 = 80 - 60 = +20\\text{ N s} \\implies v_f = v_i + \\frac{20}{m} = +13\\text{ m s}^{-1}$.',
    ],
    correctIndex: 1,
    hint: 'Compute the positive trapezoid area (two triangles + central rectangle), SUBTRACT the negative braking triangle area, and add $J_{\\text{net}}/m$ to the initial velocity $v_i = +3.0\\text{ m s}^{-1}$!',
    formulaUsed: 'J_{\\text{net}} = \\left[\\frac{1}{2}F_1(t_1 + t_3) + F_1 t_2\\right] - \\frac{1}{2}F_2 t_4 = m(v_f - v_i) \\implies v_f = v_i + \\frac{J_{\\text{net}}}{m}',
    explanation:
      'The forward trapezoid delivers $\\frac{1}{2}(20)(2.0) + (20)(2.0) = +60\\text{ N s}$ while the negative braking triangle removes $\\frac{1}{2}(30)(2.0) = 30\\text{ N s}$, leaving $J_{\\text{net}} = +30\\text{ N s}$ and boosting velocity by $+15\\text{ m s}^{-1}$ from $+3.0$ to $+18\\text{ m s}^{-1}$.',
    trapNote:
      'Watch out for three classic errors: adding the negative braking area, treating triangles as full rectangles, or forgetting to add the nonzero initial velocity $v_i$!',
  },

  // =========================================================================
  // P5: ROLLING CART WITH 4 DISK TIRES & SPRING (S141–S150)
  // =========================================================================
  {
    id: 'S141',
    round: 2,
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Unwinding Yo-Yo Rolling Link',
    prompt:
      'A yo-yo of total mass $m = 0.12\\text{ kg}$, outer rim radius $R = 0.040\\text{ m}$, inner axle radius $r = 0.015\\text{ m}$, and rotational inertia $I$ unwinds without slipping from a string wrapped around its **inner axle**. After dropping a vertical distance $h = 0.60\\text{ m}$ from rest, its center of mass moves downward at speed $v$.',
    question: 'Fill in the exact angular-speed substitution inside the yo-yo’s energy conservation equation.',
    segments: ['m g h = \\frac{1}{2}m v^2 + \\frac{1}{2}I\\left(', '\\right)^2'],
    blanks: [
      {
        label: 'Yo-yo angular speed',
        choices: ['\\frac{v}{r}', '\\frac{v}{R}', 'v r', '\\frac{r}{v}'],
        correctIndex: 0,
      },
    ],
    hint: 'The string unwinds from the **inner axle** of radius $r$, so the no-slip constraint ties center-of-mass speed $v$ to axle radius $r$, not outer rim radius $R$!',
    formulaUsed: 'm g h = \\frac{1}{2}m v^2 + \\frac{1}{2}I\\left(\\frac{v}{r}\\right)^2 = \\frac{1}{2}\\left(m + \\frac{I}{r^2}\\right)v^2',
    explanation:
      'Because the string makes no-slip contact at the inner axle, $v = \\omega r \\implies \\omega = v/r$, making the rotational inertia term $I/r^2$ huge and keeping the yo-yo descending slowly.',
    trapNote:
      'Dividing by the outer rim radius $R$ instead of the string-wrapped axle radius $r$ breaks the no-slip rolling condition!',
  },
  {
    id: 'S142',
    round: 2,
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Sliding vs Rolling Sphere',
    prompt:
      'Two identical solid bowling balls (mass $m$, radius $r$, rotational inertia $I = \\frac{2}{5}m r^2$) start from rest at height $h = 2.0\\text{ m}$. Ball A slides down a frictionless ice ramp without spinning, while Ball B rolls without slipping down a rough ramp.',
    question: 'Fill in the exact kinetic energy coefficients at the bottom for sliding Ball A and rolling Ball B.',
    segments: ['m g h = ', '\\,m v_A^2, \\qquad m g h = ', '\\,m v_B^2'],
    blanks: [
      {
        label: 'Sliding sphere coefficient',
        choices: ['\\frac{1}{2}', '\\frac{7}{10}', '\\frac{3}{4}', '1'],
        correctIndex: 0,
      },
      {
        label: 'Rolling solid sphere coefficient',
        choices: ['\\frac{1}{2}', '\\frac{3}{4}', '\\frac{7}{10}', '\\frac{2}{5}'],
        correctIndex: 2,
      },
    ],
    hint: 'For Ball B, add translational $\\frac{1}{2}m v_B^2$ plus rotational $\\frac{1}{2}\\left(\\frac{2}{5}m r^2\\right)(v_B/r)^2 = \\frac{1}{5}m v_B^2$.',
    formulaUsed: 'E_{k,\\text{slide}} = \\frac{1}{2}m v_A^2, \\qquad E_{k,\\text{roll}} = \\left(\\frac{1}{2} + \\frac{1}{5}\\right)m v_B^2 = \\frac{7}{10}m v_B^2',
    explanation:
      'Because Ball B diverts $\\frac{2}{7}$ of its kinetic energy into spin, its bottom speed $v_B = \\sqrt{\\frac{10}{7}gh}$ is slower than the sliding ball’s $v_A = \\sqrt{2gh}$.',
    trapNote:
      'Do not use the solid-cylinder coefficient $\\frac{3}{4}$ for a solid sphere ($I = \\frac{2}{5}mr^2 \\implies \\frac{7}{10}$)!',
  },
  {
    id: 'S143',
    round: 2,
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Spring Launch Up Ramp',
    prompt:
      'A relaxed spring of stiffness $k = 400\\text{ N m}^{-1}$ mounted at the bottom of a frictionless ramp inclined at angle $\\theta = 30^\\circ$ above horizontal is compressed by distance $x = 0.25\\text{ m}$ against a $1.5\\text{ kg}$ block. When released, the block slides distance $d$ along the ramp before momentarily stopping.',
    question: 'Set the sign and trig factor in the mechanical energy conservation equation linking $x$ and ramp distance $d$.',
    segments: ['\\frac{1}{2}k x^2 ', ' m g d\\,', ' = 0'],
    toggles: [
      { label: 'Sign of GPE term', choices: ['-', '+'], correctIndex: 0 },
      { label: 'Vertical rise trig factor', choices: ['\\sin\\theta', '\\cos\\theta', '\\tan\\theta'], correctIndex: 0 },
    ],
    hint: 'All elastic energy $\\frac{1}{2}k x^2$ converts into gravitational potential energy $m g h$, where vertical rise is $h = d\\sin\\theta$.',
    formulaUsed: '\\frac{1}{2}k x^2 = m g d\\sin\\theta \\iff \\frac{1}{2}k x^2 - m g d\\sin\\theta = 0',
    explanation:
      'Moving distance $d$ up a ramp of angle $\\theta$ raises the block vertically by $h = d\\sin\\theta$, so equating initial spring energy to final GPE gives $\\frac{1}{2}kx^2 - mgd\\sin\\theta = 0$.',
    trapNote:
      'Using $\\cos\\theta$ calculates horizontal run instead of vertical rise, and never forget that $d$ includes the ramp climb while uncompressing!',
  },
  {
    id: 'S144',
    round: 2,
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Flywheel Braking Torque Work',
    prompt:
      'An industrial flywheel of rotational inertia $I = 4.0\\text{ kg m}^2$ spins at initial angular speed $\\omega_0 = 25\\text{ rad s}^{-1}$. A brake pad then applies a constant opposing friction torque of magnitude $\\tau = 10\\text{ N m}$, bringing the flywheel to a complete stop after angular displacement $\\Delta\\theta$.',
    question: 'Set the sign of the braking work and the final rotational kinetic energy in the rotational Work–Energy equation.',
    segments: ['\\frac{1}{2}I\\omega_0^2 ', ' \\tau\\Delta\\theta = ', ''],
    toggles: [
      { label: 'Sign of braking work', choices: ['-', '+'], correctIndex: 0 },
      { label: 'Final kinetic energy', choices: ['0', '\\frac{1}{2}I\\omega_0^2', 'I\\omega_0'], correctIndex: 0 },
    ],
    hint: 'An opposing torque removes energy ($W_{\\text{brake}} = -\\tau\\Delta\\theta$), draining rotational kinetic energy down to zero at rest.',
    formulaUsed: '\\frac{1}{2}I\\omega_0^2 - \\tau\\Delta\\theta = 0 \\implies \\Delta\\theta = \\frac{I\\omega_0^2}{2\\tau}',
    explanation:
      'Rotational Work–Energy ($E_{k,i} + W_{\\text{rot}} = E_{k,f}$) jumps straight to stopping angle $\\Delta\\theta = \\frac{I\\omega_0^2}{2\\tau} = 125\\text{ rad}$ without needing stopping time.',
    trapNote:
      'Make sure $\\Delta\\theta$ is in **radians** (not revolutions) whenever pairing it with torque in $\\text{N m}$!',
  },
  {
    id: 'S145',
    round: 2,
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: '4 Hollow-Ring Tires Cart',
    prompt:
      'A rolling cart of chassis mass $M_c = 1.2\\text{ kg}$ rides on 4 identical thin **hollow-ring** tires (each of mass $m_w = 0.20\\text{ kg}$, radius $r$, and $I_w = m_w r^2$). Rolling without slipping at speed $v$ on a flat track, the cart hits a relaxed horizontal spring of stiffness $k = 180\\text{ N m}^{-1}$ and stops at compression $x_{\\max}$.',
    question: 'Assemble the exact energy conservation equation combining total translational KE and the rotational KE of all 4 hollow-ring tires.',
    tiles: [
      '\\frac{1}{2}(M_c + 4m_w)v^2',
      '+',
      '2 m_w v^2',
      '=',
      '\\frac{1}{2}k x_{\\max}^2',
      'm_w v^2',
      '\\frac{1}{2}M_c v^2',
    ],
    slotCount: 5,
    validSequences: [
      [0, 1, 2, 3, 4],
      [2, 1, 0, 3, 4],
      [4, 3, 0, 1, 2],
      [4, 3, 2, 1, 0],
    ],
    hint: 'Compute rotational KE of 4 hollow rings: $4 \\times \\frac{1}{2}(m_w r^2)(v/r)^2 = 2 m_w v^2$ (twice the rotational KE of 4 solid disks!).',
    formulaUsed: '\\frac{1}{2}(M_c + 4m_w)v^2 + 4\\left[\\frac{1}{2}(m_w r^2)\\left(\\frac{v}{r}\\right)^2\\right] = \\frac{1}{2}(M_c + 8m_w)v^2 = \\frac{1}{2}k x_{\\max}^2',
    explanation:
      'Every hollow ring puts $100\\%$ of its mass at the rim ($I_w = m_w r^2$), so 4 rings carry $4\\times\\frac{1}{2}m_w v^2 = 2m_w v^2$ of rotational energy—double the $m_w v^2$ of 4 solid-disk tires!',
    trapNote:
      'Picking $m_w v^2$ accidentally reuses the solid-disk inertia $\\frac{1}{2}m_w r^2$ instead of the hollow-ring inertia $m_w r^2$.',
  },
  {
    id: 'S146',
    round: 2,
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Spring + Rough Floor Work–Energy',
    prompt:
      'A horizontal spring of stiffness $k = 240\\text{ N m}^{-1}$ compressed by $x_0 = 0.30\\text{ m}$ launches a rolling cart (effective translational+rotational mass $M_{\\text{eff}} = 2.4\\text{ kg}$) from rest onto a flat track where a constant dissipative retarding force $f_r = 6.0\\text{ N}$ opposes its motion. After traveling distance $d = 0.80\\text{ m}$ (past spring detachment), the cart’s speed is $v$.',
    question: 'Assemble the Work–Energy equation linking initial spring energy, dissipative work $f_r d$, and rolling kinetic energy at distance $d$.',
    tiles: [
      '\\frac{1}{2}k x_0^2',
      '-',
      'f_r d',
      '=',
      '\\frac{1}{2}M_{\\text{eff}} v^2',
      '+',
      'f_r',
    ],
    slotCount: 5,
    validSequences: [
      [0, 1, 2, 3, 4],
      [4, 3, 0, 1, 2],
      [0, 3, 4, 5, 2],
      [0, 3, 2, 5, 4],
      [4, 5, 2, 3, 0],
      [2, 5, 4, 3, 0],
    ],
    hint: 'Initial elastic energy $\\frac{1}{2}k x_0^2$ splits into remaining kinetic energy $\\frac{1}{2}M_{\\text{eff}}v^2$ plus thermal energy dissipated $f_r d$.',
    formulaUsed: '\\frac{1}{2}k x_0^2 - f_r d = \\frac{1}{2}M_{\\text{eff}} v^2',
    explanation:
      'Subtracting dissipative work $f_r d$ from the stored spring energy $\\frac{1}{2}k x_0^2$ leaves the exact rolling kinetic energy $\\frac{1}{2}M_{\\text{eff}}v^2$ at distance $d$.',
    trapNote:
      'Never add $+f_r d$ on the same side as $\\frac{1}{2}k x_0^2$—dissipative drag removes mechanical energy rather than supplying it!',
  },
  {
    id: 'S147',
    round: 2,
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    difficulty: 'Medium',
    kind: 'stage-order',
    skillTag: 'Rolling Cylinder Into Spring',
    prompt:
      'A uniform solid cylinder of mass $M = 3.0\\text{ kg}$ and radius $r = 0.10\\text{ m}$ ($I = \\frac{1}{2}M r^2$) starts from rest at height $h = 1.2\\text{ m}$ on a curved ramp, rolls without slipping onto a flat floor, and compresses a fixed horizontal spring ($k = 300\\text{ N m}^{-1}$) to full rest ($v = 0, \\omega = 0$) at compression $x_{\\max}$ while maintaining no-slip contact with the floor.',
    question: 'Select and order the EXACT 3 steps needed to find BOTH the bottom speed $v$ and the maximum spring compression $x_{\\max}$ (leave out the 2 trap cards!).',
    cards: [
      'Apply no-slip rolling ($\\omega = v/r$) to combine kinetic energy: $E_k = \\frac{1}{2}Mv^2 + \\frac{1}{2}(\\frac{1}{2}Mr^2)(v/r)^2 = \\frac{3}{4}M v^2$',
      'Conserve mechanical energy down the ramp to find bottom speed: $M g h = \\frac{3}{4}M v^2 \\implies v = \\sqrt{\\frac{4}{3}g h}$',
      'Conserve energy through no-slip spring compression to full stop ($v = 0, \\omega = 0$): $M g h = \\frac{1}{2}k x_{\\max}^2 \\implies x_{\\max} = \\sqrt{\\frac{2 M g h}{k}}$',
      'At full compression, only translational energy enters the spring: $\\frac{1}{2}M v^2 = \\frac{1}{2}k x_{\\max}^2$ while spin energy stays trapped',
      'Ignore rotation on the ramp ($M g h = \\frac{1}{2}M v^2$) because static friction does zero work',
    ],
    correctOrder: [0, 1, 2],
    hint: 'On the ramp, rotation slows $v$ via $\\frac{3}{4}Mv^2$; during no-slip compression to full rest, static friction does zero work and lets BOTH translational and rotational KE transfer into the spring!',
    formulaUsed: 'M g h = \\frac{3}{4}M v^2 = \\frac{1}{2}k x_{\\max}^2 \\implies v = \\sqrt{\\frac{4}{3}g h}, \\; x_{\\max} = \\sqrt{\\frac{2 M g h}{k}}',
    explanation:
      'Static friction at a rolling contact point acts on an instantaneously stationary point ($W_{f_s} = 0$), merely channeling energy between translation and spin—so $x_{\\max}$ captures the ENTIRE initial $M g h$!',
    trapNote:
      'Spin energy only stays trapped if the floor under the spring is **frictionless**; with no-slip rolling all the way to stop, $\\omega$ drops to $0$ alongside $v$.',
  },
  {
    id: 'S148',
    round: 2,
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.2', 'A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Rolling Sphere Loop-the-Loop',
    prompt:
      'A small uniform solid sphere of mass $M$ and radius $r \\ll R_{\\text{loop}}$ ($I = \\frac{2}{5}M r^2$) starts from rest at vertical height $h_{\\min}$ and rolls without slipping into a vertical circular loop of radius $R_{\\text{loop}}$. We want the minimum release height $h_{\\min}$ so the sphere just maintains contact ($N = 0$) at the top of the loop.',
    question: 'Which combined top-of-loop and rolling-energy setup gives the exact minimum release height $h_{\\min}$?',
    options: [
      'Set $N = 0$ at the top ($M g = \\frac{M v_{\\text{top}}^2}{R_{\\text{loop}}} \\implies v_{\\text{top}}^2 = g R_{\\text{loop}}$) and conserve rolling energy: $M g h_{\\min} = M g(2 R_{\\text{loop}}) + \\frac{7}{10}M v_{\\text{top}}^2 \\implies h_{\\min} = \\frac{27}{10}R_{\\text{loop}}$.',
      'Set $v_{\\text{top}}^2 = g R_{\\text{loop}}$ and equate $M g h_{\\min} = M g(2 R_{\\text{loop}}) + \\frac{1}{2}M v_{\\text{top}}^2 \\implies h_{\\min} = \\frac{5}{2}R_{\\text{loop}}$.',
      'At the top of the loop $v_{\\text{top}} = 0$, so $M g h_{\\min} = M g(2 R_{\\text{loop}}) \\implies h_{\\min} = 2 R_{\\text{loop}}$.',
      'Include rotational centripetal force $\\frac{7}{5}M g = \\frac{M v_{\\text{top}}^2}{R_{\\text{loop}}}$, giving $h_{\\min} = \\frac{34}{10}R_{\\text{loop}}$.',
    ],
    correctIndex: 0,
    hint: 'Centripetal force at the top depends ONLY on center-of-mass speed ($v_{\\text{top}}^2 = g R_{\\text{loop}}$), while energy conservation must include $\\frac{1}{2}M v_{\\text{top}}^2 + \\frac{1}{5}M v_{\\text{top}}^2 = \\frac{7}{10}M v_{\\text{top}}^2$!',
    formulaUsed: 'M g h_{\\min} = 2 M g R_{\\text{loop}} + \\frac{7}{10}M(g R_{\\text{loop}}) \\implies h_{\\min} = 2.7\\,R_{\\text{loop}}',
    explanation:
      'A sliding block needs $2.5\\,R_{\\text{loop}}$, whereas a rolling solid sphere needs an extra $0.2\\,R_{\\text{loop}}$ of drop height to supply the rotational kinetic energy $\\frac{1}{5}M v_{\\text{top}}^2$ at the top ($h_{\\min} = 2.7\\,R_{\\text{loop}}$).',
    trapNote:
      'Do not alter $v_{\\text{top}}^2 = g R_{\\text{loop}}$—spin does NOT add a centripetal force; it only adds rotational kinetic energy to the energy budget!',
  },
  {
    id: 'S149',
    round: 2,
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Series vs Parallel Springs',
    prompt:
      'Two ideal massless springs of stiffnesses $k_1 = 200\\text{ N m}^{-1}$ and $k_2 = 600\\text{ N m}^{-1}$ are used to stop a $2.0\\text{ kg}$ cart gliding at $v_0 = 4.0\\text{ m s}^{-1}$ on a frictionless track. In Setup P the springs are wired in **parallel** (both compress by the same $x_p$), while in Setup S they are wired end-to-end in **series** (both feel the same force $F$, total compression $x_s = x_1 + x_2$).',
    question: 'Which effective-stiffness and energy setup correctly compares $x_p$ and $x_s$?',
    options: [
      'Series adds stiffnesses ($k_s = k_1 + k_2$) while parallel uses reciprocals ($k_p^{-1} = k_1^{-1} + k_2^{-1}$), so $x_p > x_s$.',
      'Both combinations store the same energy with the same average stiffness $k_{\\text{avg}} = \\frac{1}{2}(k_1 + k_2)$, so $x_p = x_s$.',
      'In series the stiffer spring blocks compression, so $k_s = \\max(k_1, k_2) = 600\\text{ N m}^{-1}$ and $\\frac{1}{2}k_s x_s^2 = \\frac{1}{2}m v_0^2$.',
      'Parallel adds forces ($k_p = k_1 + k_2$) while series adds extensions ($\\frac{1}{k_s} = \\frac{1}{k_1} + \\frac{1}{k_2} \\implies k_s = \\frac{k_1 k_2}{k_1 + k_2}$), giving $\\frac{1}{2}k_p x_p^2 = \\frac{1}{2}k_s x_s^2 = \\frac{1}{2}m v_0^2$ so $x_s > x_p$.',
    ],
    correctIndex: 3,
    hint: 'Parallel springs share the same compression ($F = k_1 x + k_2 x$), whereas series springs share the same force ($x = F/k_1 + F/k_2$)—the opposite of resistors!',
    formulaUsed: 'k_p = k_1 + k_2, \\quad k_s = \\frac{k_1 k_2}{k_1 + k_2} < k_p \\implies \\frac{1}{2}k_p x_p^2 = \\frac{1}{2}k_s x_s^2 = \\frac{1}{2}m v_0^2',
    explanation:
      'Parallel springs combine to a stiffer $k_p = 800\\text{ N m}^{-1}$, while series springs soften to $k_s = 150\\text{ N m}^{-1}$; absorbing the same kinetic energy therefore compresses the series pair much farther ($x_s > x_p$).',
    trapNote:
      'Students often copy the resistor rules backwards—springs combine like **capacitors** (parallel adds directly, series adds reciprocally)!',
  },
  {
    id: 'S150',
    round: 2,
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Massive-Pulley Atwood Energy',
    prompt:
      'Two blocks of masses $m_1 = 5.0\\text{ kg}$ and $m_2 = 3.0\\text{ kg}$ hang from a light cord draped without slipping over a uniform solid-disk pulley of mass $M_p = 4.0\\text{ kg}$ and radius $R = 0.15\\text{ m}$ ($I = \\frac{1}{2}M_p R^2$, frictionless axle). Released from rest, $m_1$ descends vertical distance $h = 1.0\\text{ m}$ while $m_2$ rises by $h$.',
    question: 'Which mechanical energy conservation setup correctly determines the common block speed $v$?',
    options: [
      '$(m_1 + m_2)g h = \\frac{1}{2}\\left(m_1 + m_2 + \\frac{1}{2}M_p\\right)v^2$',
      '$(m_1 - m_2)g h = \\frac{1}{2}m_1 v^2 + \\frac{1}{2}m_2 v^2 + \\frac{1}{2}\\left(\\frac{1}{2}M_p R^2\\right)\\left(\\frac{v}{R}\\right)^2 = \\frac{1}{2}\\left(m_1 + m_2 + \\frac{1}{2}M_p\\right)v^2$',
      '$(m_1 - m_2)g h = \\frac{1}{2}(m_1 + m_2 + M_p)v^2$',
      '$(m_1 - m_2)g h = \\frac{1}{2}(m_1 - m_2)v^2 + \\frac{1}{4}M_p v^2$',
    ],
    correctIndex: 1,
    hint: 'Net GPE drops by $(m_1 - m_2)gh$ because $m_2$ RISES, while ALL three bodies gain kinetic energy—with the solid-disk pulley contributing $\\frac{1}{2}(\\frac{1}{2}M_p R^2)(v/R)^2 = \\frac{1}{4}M_p v^2$!',
    formulaUsed: '(m_1 - m_2)g h = \\frac{1}{2}\\left(m_1 + m_2 + \\frac{1}{2}M_p\\right)v^2',
    explanation:
      'Gravity does net positive work $(m_1 - m_2)gh$, accelerating both hanging masses AND spinning the pulley (whose effective inertial contribution is $\\frac{1}{2}M_p$), cleanly canceling $R$ out of the final speed.',
    trapNote:
      'Never subtract masses in kinetic energy ($m_1 - m_2$ only belongs in $\\Delta U_g$!) and remember a solid-disk pulley adds $\\frac{1}{2}M_p$, not full $M_p$, to effective inertia!',
  },
];
