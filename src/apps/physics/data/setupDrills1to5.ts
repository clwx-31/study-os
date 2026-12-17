import type { SetupQuestion } from './setupTypes';

export const SETUP_DRILLS_1_TO_5: SetupQuestion[] = [
  // =========================================================================
  // P1: BALLISTIC PENDULUM & VISCOUS DART (S001–S010)
  // =========================================================================
  {
    id: 'S001',
    round: 1,
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Inelastic Impact',
    prompt:
      'A dart of mass $m = 0.025\\text{ kg}$ is fired horizontally at unknown speed $v_0$ into a stationary wooden block of mass $M_0 = 0.975\\text{ kg}$ hanging from a light vertical cord of length $\\ell = 1.50\\text{ m}$. The dart embeds completely in the block, and both immediately begin moving together horizontally at speed $v_f$.',
    question: 'Fill in the missing mass factor in the horizontal momentum conservation equation across the impact.',
    segments: ['m v_0 = ', '\\,v_f'],
    blanks: [
      {
        label: 'Post-impact moving mass',
        choices: ['M_0', '(m + M_0)', '(M_0 - m)', '\\frac{1}{2}(m + M_0)'],
        correctIndex: 1,
      },
    ],
    hint: 'After the dart embeds inside the wooden block, both masses travel together as a single combined body.',
    formulaUsed: '\\sum p_{\\text{before}} = \\sum p_{\\text{after}} \\implies m v_0 + M_0(0) = (m + M_0) v_f',
    explanation:
      'During the brief horizontal impact, no net horizontal external force acts, so linear momentum is conserved with combined post-impact mass $(m + M_0)$.',
    trapNote:
      'Never use $M_0 v_f$ alone (forgetting the embedded dart’s mass) and never apply kinetic energy conservation across a sticky impact.',
  },
  {
    id: 'S002',
    round: 1,
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.3'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Pendulum Swing Geometry',
    prompt:
      'A $0.030\\text{ kg}$ dart has just embedded in a $0.87\\text{ kg}$ hanging block suspended from a massless cord of length $\\ell = 1.80\\text{ m}$. Immediately after impact, the combined mass $(m + M_0)$ has horizontal speed $v_f$ at the bottom and swings smoothly upward to a maximum angle $\\theta_{\\max}$ from the vertical.',
    question: 'Complete the vertical height rise expression inside the swing energy conservation equation.',
    segments: ['\\frac{1}{2}(m + M_0) v_f^2 = (m + M_0) g\\,', ''],
    blanks: [
      {
        label: 'Vertical height rise h',
        choices: [
          '\\ell\\cos\\theta_{\\max}',
          '\\ell(1 - \\cos\\theta_{\\max})',
          '\\ell\\sin\\theta_{\\max}',
          '\\ell(1 - \\sin\\theta_{\\max})',
        ],
        correctIndex: 1,
      },
    ],
    hint: 'At angle $\\theta_{\\max}$, the block sits distance $\\ell\\cos\\theta_{\\max}$ below the pivot. Subtract that from the full cord length $\\ell$.',
    formulaUsed: 'E_{k,\\text{bottom}} = \\Delta E_{p,\\text{top}} \\implies \\frac{1}{2}(m + M_0)v_f^2 = (m + M_0)g\\ell(1 - \\cos\\theta_{\\max})',
    explanation:
      'Cord tension is always perpendicular to the circular path ($W_T = 0$), so all post-impact kinetic energy converts into gravitational potential energy over vertical rise $h = \\ell - \\ell\\cos\\theta_{\\max}$.',
    trapNote:
      'Writing $\\ell\\cos\\theta_{\\max}$ measures distance BELOW the ceiling instead of height GAINED above the bottom!',
  },
  {
    id: 'S003',
    round: 1,
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.2'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Pass-Through Momentum',
    prompt:
      'A $0.015\\text{ kg}$ projectile traveling horizontally at $u_b = 420\\text{ m s}^{-1}$ passes completely THROUGH a stationary $1.50\\text{ kg}$ wooden block hanging from a $1.60\\text{ m}$ cord and emerges horizontally in the same forward direction at $v_b = 120\\text{ m s}^{-1}$.',
    question: 'Assemble the horizontal momentum conservation equation to find the block’s launch speed $v_{\\text{block}}$.',
    tiles: [
      'm u_b',
      '=',
      'm v_b',
      '+',
      'M v_{\\text{block}}',
      '(m + M)v_{\\text{block}}',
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
    hint: 'Before impact only the projectile moves ($m u_b$). After exit, BOTH the projectile ($m v_b$) and the block ($M v_{\\text{block}}$) carry rightward momentum.',
    formulaUsed: 'm u_b + M(0) = m v_b + M v_{\\text{block}}',
    explanation:
      'Because the projectile exits instead of sticking, the two masses move separately after impact—keep $m v_b$ on the post-impact side and use only mass $M$ for the swinging block.',
    trapNote:
      'Do not lump $(m + M)$ together when the projectile exits the block!',
  },
  {
    id: 'S004',
    round: 1,
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Rebound Sign Flip',
    prompt:
      'A hard rubber dart of mass $m = 0.050\\text{ kg}$ traveling to the right at speed $v_0 = 20\\text{ m s}^{-1}$ strikes a stationary $0.45\\text{ kg}$ hanging block and rebounds straight BACKWARD (to the left) at speed $v_r = 12\\text{ m s}^{-1}$. Take **right as positive**.',
    question: 'Toggle the exact signs in the horizontal momentum conservation equation to solve for the block’s forward speed $v_{\\text{block}}$.',
    segments: ['m v_0 = ', ' m v_r ', ' M v_{\\text{block}}'],
    toggles: [
      { label: 'Sign of rebounding dart', choices: ['+', '-'], correctIndex: 1 },
      { label: 'Sign of forward block', choices: ['+', '-'], correctIndex: 0 },
    ],
    hint: 'Momentum is a vector: bouncing back to the left means the dart’s final velocity is negative ($-v_r$).',
    formulaUsed: '+m v_0 = -m v_r + M v_{\\text{block}} \\implies M v_{\\text{block}} = m(v_0 + v_r)',
    explanation:
      'Assigning $-m v_r$ to the leftward-rebounding dart gives $M v_{\\text{block}} = m(v_0 + v_r)$, delivering a larger forward kick to the block than an inelastic stick!',
    trapNote:
      'Using $+m v_r$ treats the dart as passing forward instead of bouncing backward.',
  },
  {
    id: 'S005',
    round: 1,
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Bottom-of-Arc Tension',
    prompt:
      'A wooden pendulum block with an embedded dart has total mass $M_{\\text{tot}} = 1.20\\text{ kg}$ and hangs from a $1.50\\text{ m}$ cord. As it swings through the **lowest point** of its circular arc at speed $v_f = 3.0\\text{ m s}^{-1}$, cord tension $T$ pulls upward and weight $M_{\\text{tot}}g$ pulls downward.',
    question: 'Set the sign and radius term to lock in Newton’s 2nd Law along the vertical radial line (upward/inward positive).',
    segments: ['T ', ' M_{\\text{tot}} g = \\frac{M_{\\text{tot}} v_f^2}{', '}'],
    toggles: [
      { label: 'Sign of weight', choices: ['+', '-'], correctIndex: 1 },
      { label: 'Circular arc radius', choices: ['\\ell', '2\\ell', 'g'], correctIndex: 0 },
    ],
    hint: 'At the bottom of the arc, the center of the circle is directly ABOVE the bob, so inward net force is upward tension minus downward weight.',
    formulaUsed: 'F_{\\text{net, inward}} = F_c \\implies T - M_{\\text{tot}} g = \\frac{M_{\\text{tot}} v_f^2}{\\ell}',
    explanation:
      'Tension must BOTH support the full weight $M_{\\text{tot}}g$ AND supply the upward centripetal force $M_{\\text{tot}}v_f^2/\\ell$, making $T > M_{\\text{tot}}g$.',
    trapNote:
      'Writing $T + M_{\\text{tot}}g = M_{\\text{tot}}v_f^2/\\ell$ reverses the direction of gravity and gives tension SMALLER than weight.',
  },
  {
    id: 'S006',
    round: 1,
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.2', 'A.3'],
    difficulty: 'Medium',
    kind: 'stage-order',
    skillTag: 'Two-Stage Strategy',
    prompt:
      'A dart of mass $m$ is fired horizontally at unknown speed $v_0$ into a stationary hanging wooden block of mass $M_0$ on a cord of length $\\ell$. The dart embeds in the block, and the pendulum swings to a measured maximum angle $\\theta_{\\max}$ from the vertical.',
    question: 'Select and order the EXACT 3 physics steps needed to work backward from $\\theta_{\\max}$ to the dart’s launch speed $v_0$ (leave out any invalid trap cards!).',
    cards: [
      'Use pendulum geometry to express vertical height gain: $h = \\ell(1 - \\cos\\theta_{\\max})$',
      'Apply conservation of mechanical energy to the swing: $\\frac{1}{2}(m+M_0)v_f^2 = (m+M_0)gh$ to find $v_f$',
      'Apply conservation of horizontal momentum across the impact: $m v_0 = (m + M_0)v_f$ to recover $v_0$',
      'Apply energy conservation directly across the impact: $\\frac{1}{2}m v_0^2 = (m + M_0)g\\ell(1 - \\cos\\theta_{\\max})$',
      'Apply bottom-of-arc tension $T = (m+M_0)g$ to find $v_f$',
    ],
    correctOrder: [0, 1, 2],
    hint: 'Work from the measured angle $\\theta_{\\max}$ back to the swing speed $v_f$, and ONLY THEN cross the inelastic impact using momentum!',
    formulaUsed: 'h = \\ell(1 - \\cos\\theta_{\\max}) \\;\\to\\; v_f = \\sqrt{2gh} \\;\\to\\; v_0 = \\frac{m+M_0}{m}v_f',
    explanation:
      'Energy conservation holds during the smooth swing (steps 1–2), whereas momentum conservation bridges the inelastic collision (step 3).',
    trapNote:
      'Skipping momentum and equating $\\frac{1}{2}mv_0^2$ directly to final potential energy ignores all thermal energy lost as the dart embeds.',
  },
  {
    id: 'S007',
    round: 1,
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.2'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'General-Angle Tension',
    prompt:
      'A pendulum bob of total mass $M_{\\text{tot}} = 0.80\\text{ kg}$ on a massless cord of length $\\ell = 1.40\\text{ m}$ swings along a vertical circle. At the instant the cord makes angle $\\theta = 35^\\circ$ with the downward vertical, the bob’s instantaneous speed is $v = 2.5\\text{ m s}^{-1}$.',
    question: 'Which radial Newton’s 2nd Law equation correctly determines the cord tension $T$ at angle $\\theta$?',
    options: [
      '$T - M_{\\text{tot}} g \\cos\\theta = \\frac{M_{\\text{tot}} v^2}{\\ell}$',
      '$T - M_{\\text{tot}} g \\sin\\theta = \\frac{M_{\\text{tot}} v^2}{\\ell}$',
      '$T \\cos\\theta - M_{\\text{tot}} g = \\frac{M_{\\text{tot}} v^2}{\\ell}$',
      '$T - M_{\\text{tot}} g = \\frac{M_{\\text{tot}} v^2}{\\ell}$',
    ],
    correctIndex: 0,
    hint: 'Resolve weight $M_{\\text{tot}}g$ along the cord (radial axis, adjacent to $\\theta$) and perpendicular to the cord (tangential axis).',
    formulaUsed: '\\sum F_{\\text{radial}} = F_c \\implies T - M_{\\text{tot}} g\\cos\\theta = \\frac{M_{\\text{tot}} v^2}{\\ell}',
    explanation:
      'Along the radial line pointing toward the pivot, tension $T$ pulls inward and the radial component of weight $M_{\\text{tot}}g\\cos\\theta$ pulls outward; check $\\theta = 0^\\circ$ gives $T - M_{\\text{tot}}g = M_{\\text{tot}}v^2/\\ell$.',
    trapNote:
      '$M_{\\text{tot}}g\\sin\\theta$ acts tangentially (slowing the bob), NOT radially along the cord!',
  },
  {
    id: 'S008',
    round: 1,
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.1', 'A.2'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Linear Drag Setup',
    prompt:
      'A $0.050\\text{ kg}$ dart enters a fixed wooden target block horizontally at speed $v_0 = 60\\text{ m s}^{-1}$ and comes to rest ($v_f = 0$) after penetrating distance $x_{\\max}$. Inside the block, the dart experiences a linear resistive force $F = -bv$ with $b = 2.5\\text{ kg s}^{-1}$, so its average force is $F_{\\text{avg}} = -b\\,v_{\\text{avg}}$ and its displacement is $x_{\\max} = v_{\\text{avg}}\\,\\Delta t$.',
    question: 'Assemble the Impulse–Momentum equation ($F_{\\text{avg}}\\,\\Delta t = m\\,\\Delta v$, after substituting $v_{\\text{avg}}\\,\\Delta t = x_{\\max}$) that directly links stopping distance $x_{\\max}$ to initial speed $v_0$.',
    tiles: ['-b\\,x_{\\max}', '=', 'm(0 - v_0)', '-b v_0\\,x_{\\max}', '+m v_0', '\\frac{1}{2}m v_0^2'],
    slotCount: 3,
    validSequences: [
      [0, 1, 2],
      [2, 1, 0],
    ],
    hint: 'Start from $J = F_{\\text{avg}}\\,\\Delta t = (-b\\,v_{\\text{avg}})\\Delta t$, replace $v_{\\text{avg}}\\,\\Delta t$ with $x_{\\max}$, and set it equal to $\\Delta p = m(0 - v_0)$!',
    formulaUsed: 'J = F_{\\text{avg}}\\,\\Delta t = -b(v_{\\text{avg}}\\,\\Delta t) = -b\\,x_{\\max} = m(0 - v_0) \\implies x_{\\max} = \\frac{m v_0}{b}',
    explanation:
      'Substituting $x_{\\max} = v_{\\text{avg}}\\,\\Delta t$ into $F_{\\text{avg}}\\,\\Delta t = -b\\,v_{\\text{avg}}\\,\\Delta t = m(0 - v_0)$ eliminates time $\\Delta t$ cleanly and yields $x_{\\max} = m v_0 / b$ in one line.',
    trapNote:
      'Writing $-b v_0\\,x_{\\max}$ treats drag as constant at its initial peak value instead of using $v_{\\text{avg}}\\,\\Delta t = x_{\\max}$!',
  },
  {
    id: 'S009',
    round: 1,
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.1', 'A.2'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Partial Viscous Braking',
    prompt:
      'A $0.015\\text{ kg}$ dart enters a long viscous braking trough at initial speed $v_1 = 120\\text{ m s}^{-1}$ and slows to a lower nonzero speed $v_2 = 40\\text{ m s}^{-1}$ over time interval $\\Delta t$ under a linear drag force $F = -bv$ (with $b = 0.60\\text{ kg s}^{-1}$).',
    question: 'Using $F_{\\text{avg}} = -b\\,v_{\\text{avg}}$ and $\\Delta x = v_{\\text{avg}}\\,\\Delta t$, which Impulse–Momentum setup correctly gives the travel distance $\\Delta x$ between $v_1$ and $v_2$?',
    options: [
      '$-b\\,\\Delta x = m(v_1 - v_2) \\implies \\Delta x = \\frac{m(v_2 - v_1)}{b}$',
      '$F_{\\text{avg}}\\,\\Delta t = -b(v_{\\text{avg}}\\,\\Delta t) = -b\\,\\Delta x = m(v_2 - v_1) \\implies \\Delta x = \\frac{m(v_1 - v_2)}{b}$',
      '$(-b v_1)\\,\\Delta x = \\frac{1}{2}m(v_2^2 - v_1^2) \\implies \\Delta x = \\frac{m(v_1^2 - v_2^2)}{2 b v_1}$',
      '$-b\\,\\Delta x = \\frac{1}{2}m(v_2^2 - v_1^2) \\implies \\Delta x = \\frac{m(v_1^2 - v_2^2)}{2b}$',
    ],
    correctIndex: 1,
    hint: 'Compute signed impulse $J = (-b\\,v_{\\text{avg}})\\Delta t = -b\\,\\Delta x$ and equate it to signed momentum change $\\Delta p = m(v_{\\text{final}} - v_{\\text{initial}}) = m(v_2 - v_1)$.',
    formulaUsed: 'J = F_{\\text{avg}}\\,\\Delta t = -b(v_{\\text{avg}}\\,\\Delta t) = -b\\,\\Delta x = m(v_2 - v_1) \\implies \\Delta x = \\frac{m(v_1 - v_2)}{b}',
    explanation:
      'With final minus initial velocity on the right, $-b\\,\\Delta x = m(v_2 - v_1)$; dividing both sides by $-b$ flips the numerator to positive $m(v_1 - v_2)/b$.',
    trapNote:
      'Treating drag as constant $-b v_1$ ignores that drag weakens continuously as the dart slows, and writing $m(v_1 - v_2)$ for $\\Delta p$ gives a negative distance.',
  },
  {
    id: 'S010',
    round: 1,
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.1', 'A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Inelastic Energy Loss Ratio',
    prompt:
      'A dart of mass $m$ fired horizontally at speed $v_0$ embeds into a stationary hanging block of mass $M_0$, producing a common post-impact speed $v_f = \\frac{m}{m + M_0}v_0$ before the swing begins.',
    question: 'Which exact setup calculates the **fraction** of the dart’s initial kinetic energy **dissipated** as heat and deformation during impact?',
    options: [
      '$\\text{Fraction lost} = \\frac{E_{k,f}}{E_{k,i}} = \\frac{m}{m + M_0}$',
      '$\\text{Fraction lost} = 1 - \\left(\\frac{m}{m + M_0}\\right)^2$',
      '$\\text{Fraction lost} = 1 - \\frac{\\frac{1}{2}(m+M_0)v_f^2}{\\frac{1}{2}m v_0^2} = 1 - \\frac{m}{m + M_0} = \\frac{M_0}{m + M_0}$',
      '$\\text{Fraction lost} = \\frac{1}{2}\\left(\\frac{M_0}{m + M_0}\\right)$',
    ],
    correctIndex: 2,
    hint: 'Plug $v_f = \\frac{m}{m+M_0}v_0$ into $E_{k,f} = \\frac{1}{2}(m+M_0)v_f^2$ and cancel ONE factor of $(m+M_0)$!',
    formulaUsed: '\\frac{E_{k,f}}{E_{k,i}} = \\frac{\\frac{1}{2}(m+M_0)\\left(\\frac{m}{m+M_0}v_0\\right)^2}{\\frac{1}{2}mv_0^2} = \\frac{m}{m+M_0} \\implies \\text{Loss} = \\frac{M_0}{m+M_0}',
    explanation:
      'Only $\\frac{m}{m+M_0}$ of the kinetic energy survives into the swing, so $\\frac{M_0}{m+M_0}$ is dissipated as thermal energy and wood deformation.',
    trapNote:
      'Forgetting the $(m + M_0)$ mass factor in $E_{k,f}$ falsely leaves the ratio squared.',
  },

  // =========================================================================
  // P2: PLANET TUNNEL & UNIFORM SPHERE GRAVITY (S011–S020)
  // =========================================================================
  {
    id: 'S011',
    round: 1,
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['D.1'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Enclosed Mass Shell',
    prompt:
      'A spherical, nonrotating planet of radius $R$ and total mass $M$ has uniform mass density $\\rho$. A small scientific probe sits inside a straight diametric tunnel at distance $r < R$ from the planet’s center.',
    question: 'Fill in the missing exponent giving the enclosed mass $M_{\\text{enc}}$ that exerts a net gravitational pull on the probe.',
    segments: ['M_{\\text{enc}} = \\rho\\left(\\frac{4}{3}\\pi r^3\\right) = M\\left(\\frac{r}{R}\\right)^{', '}'],
    blanks: [
      {
        label: 'Exponent of r/R',
        choices: ['1', '2', '3', '-2'],
        correctIndex: 2,
      },
    ],
    hint: 'Volume of a sphere is proportional to the CUBE of its radius ($V = \\frac{4}{3}\\pi r^3$).',
    formulaUsed: 'M_{\\text{enc}} = \\frac{\\frac{4}{3}\\pi\\rho r^3}{\\frac{4}{3}\\pi\\rho R^3}\\,M = M\\left(\\frac{r}{R}\\right)^3',
    explanation:
      'By spherical symmetry, all outer shells beyond radius $r$ cancel identically; only the inner sphere of radius $r$ pulls inward, and its mass scales with $(r/R)^3$.',
    trapNote:
      'Do not confuse enclosed MASS scaling ($\\propto r^3$) with interior gravitational FORCE scaling ($\\propto r^3 / r^2 = r$).',
  },
  {
    id: 'S012',
    round: 1,
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['D.1'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Interior Force Derivation',
    prompt:
      'A ball of mass $m$ rests inside a narrow diametric tunnel at radial distance $r < R$ from the center of a uniform spherical planet of density $\\rho$. Only the enclosed inner sphere of mass $M_{\\text{enc}} = \\frac{4}{3}\\pi\\rho r^3$ pulls the ball radially inward.',
    question: 'Assemble the Newton’s Universal Gravitation setup (with negative sign for inward pull) before canceling $r^2$.',
    tiles: [
      'F(r)',
      '=',
      '-\\frac{G\\left(\\frac{4}{3}\\pi\\rho r^3\\right)m}{r^2}',
      '-\\frac{G\\left(\\frac{4}{3}\\pi\\rho R^3\\right)m}{r^2}',
      '-\\frac{G\\left(\\frac{4}{3}\\pi\\rho r^3\\right)m}{R^2}',
      '+\\frac{G M m}{r^2}',
    ],
    slotCount: 3,
    validSequences: [
      [0, 1, 2],
      [2, 1, 0],
    ],
    hint: 'Use the inner radius $r$ in BOTH the enclosed mass $\\frac{4}{3}\\pi\\rho r^3$ AND the distance squared $r^2$ in the denominator.',
    formulaUsed: 'F(r) = -\\frac{G M_{\\text{enc}} m}{r^2} = -\\frac{G\\left(\\frac{4}{3}\\pi\\rho r^3\\right)m}{r^2} = -\\frac{4}{3}\\pi G\\rho m r',
    explanation:
      'The inner sphere behaves like a point mass $M_{\\text{enc}}(r)$ at the center, distance $r$ away—so $r^3/r^2$ reduces cleanly to a linear Hooke-like restoring force $F(r) \\propto -r$.',
    trapNote:
      'Putting full radius $R^3$ in the numerator wrongly predicts infinite gravity at the planet’s center!',
  },
  {
    id: 'S013',
    round: 1,
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['D.1'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Depth-vs-Radius Trap',
    prompt:
      'A uniform spherical asteroid of radius $R = 500\\text{ km}$ has surface gravitational field strength $g_0 = 2.4\\text{ m s}^{-2}$. An exploration rover descends a vertical mine shaft to a **depth $d$ below the surface**.',
    question: 'Toggle the correct sign and exponent to calculate gravitational field strength $g$ at depth $d$ below the surface.',
    segments: ['g = g_0\\left(\\frac{R ', ' d}{R}\\right)^{', '}'],
    toggles: [
      { label: 'Radius from center', choices: ['+', '-'], correctIndex: 1 },
      { label: 'Interior scaling power', choices: ['1', '2', '3'], correctIndex: 0 },
    ],
    hint: 'Depth $d$ goes INWARD from the surface ($r = R - d$), and gravity inside a uniform sphere varies linearly with $r$!',
    formulaUsed: 'r = R - d \\implies g_{\\text{inside}}(r) = g_0\\left(\\frac{r}{R}\\right) = g_0\\left(\\frac{R - d}{R}\\right)',
    explanation:
      'Always convert surface depth $d$ to center distance $r = R - d$ first; check $d = 0 \\implies g = g_0$ and $d = R \\implies g = 0$ at the center.',
    trapNote:
      'Plugging depth $d$ directly into $g_0(d/R)$ gives zero gravity at the surface and full gravity at the center—completely backward!',
  },
  {
    id: 'S014',
    round: 1,
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['D.1'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Altitude-vs-Radius Trap',
    prompt:
      'A weather drone hovers at an **altitude $h$ above the surface** of a uniform spherical planet of radius $R$ and surface gravitational field strength $g_0$.',
    question: 'Toggle the exact radius expression and exterior exponent to calculate $g$ at altitude $h$.',
    segments: ['g = g_0\\left(\\frac{R}{', '}\\right)^{', '}'],
    toggles: [
      { label: 'Center-to-drone distance r', choices: ['h', 'R + h', 'R - h'], correctIndex: 1 },
      { label: 'Exterior scaling power', choices: ['1', '2', '3'], correctIndex: 1 },
    ],
    hint: 'Outside a sphere, measure distance $r = R + h$ from the CENTER and apply the inverse-square law!',
    formulaUsed: 'r = R + h \\implies g_{\\text{outside}}(r) = g_0\\left(\\frac{R}{r}\\right)^2 = g_0\\left(\\frac{R}{R + h}\\right)^2',
    explanation:
      'All of the planet’s mass $M$ lies inside radius $r = R + h$, so standard inverse-square gravitation applies.',
    trapNote:
      'Forgetting to add the planet’s radius $R$ to surface altitude $h$ is the #1 mistake on gravitation problems.',
  },
  {
    id: 'S015',
    round: 1,
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['D.1'],
    difficulty: 'Medium',
    kind: 'fill-blank',
    skillTag: 'Twin-Location Gravity',
    prompt:
      'A uniform spherical planet of radius $R$ has surface gravity $g_0 = 8.0\\text{ m s}^{-2}$. There are TWO distinct distances from the center ($r_1 < R$ inside the planet and $r_2 > R$ outside) where $g = 2.0\\text{ m s}^{-2} = \\frac{1}{4}g_0$.',
    question: 'Fill in both exact radii (in multiples of $R$) where $g = \\frac{1}{4}g_0$.',
    segments: ['\\text{Inside: } r_1 = ', ', \\qquad \\text{Outside: } r_2 = ', ''],
    blanks: [
      {
        label: 'Interior radius r₁',
        choices: ['0.25R', '0.50R', '0.75R', '0.125R'],
        correctIndex: 0,
      },
      {
        label: 'Exterior radius r₂',
        choices: ['1.5R', '2.0R', '4.0R', '16R'],
        correctIndex: 1,
      },
    ],
    hint: 'Inside: $r_1 / R = 1/4$. Outside: $(R / r_2)^2 = 1/4 \\implies R/r_2 = 1/2$!',
    formulaUsed: '\\frac{r_1}{R} = \\frac{1}{4} \\implies r_1 = 0.25R; \\qquad \\left(\\frac{R}{r_2}\\right)^2 = \\frac{1}{4} \\implies r_2 = 2.0R',
    explanation:
      'Because $g(r)$ climbs linearly inside ($0 \\to g_0$) and decays as $1/r^2$ outside ($g_0 \\to 0$), every value below $g_0$ occurs at two radii: $0.25R$ and $2.0R$.',
    trapNote:
      'Taking $r_2 = 4R$ forgets the square in the inverse-square law $(R/r_2)^2 = 1/4$.',
  },
  {
    id: 'S016',
    round: 1,
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['A.3', 'D.1'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Tunnel Gravity Work',
    prompt:
      'A $50\\text{ kg}$ probe is released from rest at the surface ($r = R$) of a uniform planet of surface gravity $g_0$ and falls freely down an evacuated diametric tunnel to the center ($r = 0$). Inside the planet, the inward gravitational pull is $|F(r)| = m g_0(r/R)$.',
    question: 'Assemble the Work–Energy equation (using the triangle area under the linear $|F(r)|$ vs. $r$ graph) to find the probe’s speed $v_{\\max}$ at the center.',
    tiles: [
      '\\frac{1}{2}m g_0 R',
      '=',
      '\\frac{1}{2}m v_{\\max}^2',
      'm g_0 R',
      '\\frac{G M m}{R}',
      'm v_{\\max}',
    ],
    slotCount: 3,
    validSequences: [
      [0, 1, 2],
      [2, 1, 0],
    ],
    hint: 'Force drops linearly from $mg_0$ at $r = R$ to $0$ at $r = 0$, so the area under the $F$–$r$ graph is a triangle: $\\frac{1}{2}(R)(mg_0)$.',
    formulaUsed: 'W = \\text{Area}_{\\triangle} = \\frac{1}{2}(R)(m g_0) = \\frac{1}{2}m g_0 R = \\frac{1}{2}m v_{\\max}^2 \\implies v_{\\max} = \\sqrt{g_0 R}',
    explanation:
      'Equating the triangular gravitational work $\\frac{1}{2}mg_0 R$ to $\\frac{1}{2}mv_{\\max}^2$ cancels $\\frac{1}{2}m$ cleanly, giving $v_{\\max} = \\sqrt{g_0 R}$.',
    trapNote:
      'Using $m g_0 R$ treats gravity as constant all the way to the center—overestimating work by a factor of $2$!',
  },
  {
    id: 'S017',
    round: 1,
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['A.3', 'D.1'],
    difficulty: 'Medium',
    kind: 'stage-order',
    skillTag: 'Tunnel Drop Plan',
    prompt:
      'A $50\\text{ kg}$ probe is dropped from rest at the surface of a uniform spherical planet of known radius $R = 4.0 \\times 10^6\\text{ m}$ and surface gravity $g_0 = 6.4\\text{ m s}^{-2}$ down an evacuated diametric tunnel. You must find its speed as it rockets past the center.',
    question: 'Select and order the 3 valid first-principles steps (omitting any invalid constant-$g$ traps!).',
    cards: [
      'Express the linear interior pull: $|F(r)| = m g_0 (r/R)$ from $r = R$ down to $r = 0$',
      'Find total work from the triangle area under the linear $|F(r)|$ vs. $r$ graph: $W = \\frac{1}{2}(R)(m g_0) = \\frac{1}{2}m g_0 R$',
      'Apply the Work–Energy Theorem: $\\frac{1}{2}m v_{\\max}^2 = W \\implies v_{\\max} = \\sqrt{g_0 R}$',
      'Assume constant surface gravity $g_0$ throughout: $m g_0 R = \\frac{1}{2}m v_{\\max}^2 \\implies v_{\\max} = \\sqrt{2 g_0 R}$',
      'Set gravitational force equal to centripetal force $\\frac{GMm}{R^2} = \\frac{mv^2}{R}$',
    ],
    correctOrder: [0, 1, 2],
    hint: 'Gravity varies linearly from $m g_0$ to $0$ inside the tunnel, so you need the triangle area under the $F$–$r$ graph followed by Work–Energy.',
    formulaUsed: '|F(r)| = mg_0\\frac{r}{R} \\;\\to\\; W = \\text{Area}_{\\triangle} = \\frac{1}{2}mg_0 R \\;\\to\\; v_{\\max} = \\sqrt{g_0 R}',
    explanation:
      'The probe moves straight along a diameter (not in a circle) under a linearly varying force, so computing the triangle area under $|F(r)|$ and applying Work–Energy is the exact derivation.',
    trapNote:
      'Notice $v_{\\max} = \\sqrt{g_0 R}$ happens to match surface orbital speed numerically, but circular-orbit $F_g = F_c$ is NOT the physics happening in a straight tunnel!',
  },
  {
    id: 'S018',
    round: 1,
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['D.1'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Constant-Density Scaling',
    prompt:
      'Exoplanet X is composed of the **exact same rock** (same uniform density $\\rho$) as Planet Y, but has **twice the radius** ($R_X = 2 R_Y$).',
    question: 'Which setup correctly determines the surface gravity ratio $g_X / g_Y$?',
    options: [
      '$g = \\frac{G M}{R^2} \\implies \\frac{g_X}{g_Y} = \\left(\\frac{R_Y}{R_X}\\right)^2 = \\frac{1}{4}$',
      '$g = \\frac{G\\left(\\frac{4}{3}\\pi\\rho R^3\\right)}{R^2} = \\frac{4}{3}\\pi G\\rho R \\implies \\frac{g_X}{g_Y} = \\frac{R_X}{R_Y} = 2$',
      '$M \\propto R^3 \\implies \\frac{g_X}{g_Y} = \\left(\\frac{R_X}{R_Y}\\right)^3 = 8$',
      '$g$ depends only on density $\\rho$, so $\\frac{g_X}{g_Y} = 1$',
    ],
    correctIndex: 1,
    hint: 'Holding density $\\rho$ fixed means mass $M = \\frac{4}{3}\\pi\\rho R^3$ ALSO grows by $2^3 = 8$!',
    formulaUsed: 'g_{\\text{surface}} = \\frac{G(\\frac{4}{3}\\pi\\rho R^3)}{R^2} = \\frac{4}{3}\\pi G\\rho R \\propto \\rho R',
    explanation:
      'Mass increases $8\\times$ while $1/R^2$ divides by $4$, leaving surface gravity $8/4 = 2\\times$ stronger on Exoplanet X.',
    trapNote:
      'Using $g \\propto 1/R^2$ only applies when planet MASS $M$ is held fixed, NOT when density $\\rho$ is held fixed!',
  },
  {
    id: 'S019',
    round: 1,
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['D.1'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Hollow Cavity Shell Result',
    prompt:
      'A uniform spherical shell of total mass $M$ has inner radius $R_1$ and outer radius $R_2$, enclosing a completely empty spherical cavity ($r < R_1$). A $2.0\\text{ kg}$ test sphere is placed **off-center** inside the empty cavity at $r = 0.60 R_1$.',
    question: 'What is the exact gravitational force setup acting on the test sphere inside the hollow cavity?',
    options: [
      '$F = -\\frac{G M m}{(0.60 R_1)^2}$ (pulls toward the center)',
      '$F = +\\frac{G M m}{(R_1 - 0.60 R_1)^2}$ (pulls toward the nearer inner wall)',
      '$M_{\\text{enc}}(r < R_1) = 0 \\implies F = 0$ everywhere inside the empty cavity',
      '$F = -\\frac{G M m}{R_2^2}\\left(\\frac{0.60 R_1}{R_2}\\right)$',
    ],
    correctIndex: 2,
    hint: 'Draw a Gaussian sphere of radius $r = 0.60 R_1$ centered on the shell: how much mass is INSIDE that sphere?',
    formulaUsed: 'M_{\\text{enc}}(r < R_1) = 0 \\implies F_g = 0',
    explanation:
      'Although the test sphere is closer to one side of the shell (stronger pull per kg), there is proportionally more shell mass on the opposite side—the pulls cancel identically to zero everywhere inside the cavity.',
    trapNote:
      'Intuition falsely whispers that the nearer wall should win; Newton’s Shell Theorem proves exact cancellation at ALL points inside a uniform hollow sphere.',
  },
  {
    id: 'S020',
    round: 1,
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['A.3', 'D.1'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Partial Tunnel Drop Area',
    prompt:
      'A probe of mass $m$ is released from rest at the surface ($r = R$) of a uniform spherical planet (surface gravity $g_0$) and falls halfway to the center ($r = R/2$) down a frictionless diametric tunnel. Inside the planet, inward gravitational pull varies linearly as $|F(r)| = m g_0(r/R)$ from $0$ at $r = 0$ to $m g_0$ at $r = R$.',
    question: 'Which $F$–$r$ graph area setup gives the probe’s kinetic energy $\\frac{1}{2}mv^2$ as it passes $r = R/2$?',
    options: [
      '$\\frac{1}{2}m v^2 = \\text{Inner triangle on } [0, R/2] = \\frac{1}{2}\\left(\\frac{R}{2}\\right)\\left(\\frac{m g_0}{2}\\right) = \\frac{1}{8} m g_0 R$',
      '$\\frac{1}{2}m v^2 = \\text{Trapezoid on } [R/2, R] = \\frac{1}{2}\\left(\\frac{m g_0}{2} + m g_0\\right)\\left(\\frac{R}{2}\\right) = \\frac{3}{8} m g_0 R$',
      '$\\frac{1}{2}m v^2 = m g_0\\left(\\frac{R}{2}\\right) = \\frac{1}{2} m g_0 R$',
      '$\\frac{1}{2}m v^2 = \\frac{1}{2} m g_0\\left(\\frac{R}{2}\\right) = \\frac{1}{4} m g_0 R$',
    ],
    correctIndex: 1,
    hint: 'Which half of the radial interval $[0, R]$ did the probe actually travel through—the weak inner triangle $[0, R/2]$ or the strong outer trapezoid $[R/2, R]$?',
    formulaUsed: 'E_k = \\text{Area}_{\\text{trapezoid}} = \\frac{1}{2}\\left(\\frac{m g_0}{2} + m g_0\\right)\\left(\\frac{R}{2}\\right) = \\frac{1}{2}m g_0 R - \\frac{1}{8}m g_0 R = \\frac{3}{8}m g_0 R',
    explanation:
      'Because gravity is strongest near the surface, falling through the outer half $[R/2, R]$ covers a trapezoid (full triangle $\\frac{1}{2}mg_0 R$ minus inner triangle $\\frac{1}{8}mg_0 R$), delivering $75\\%$ ($\\frac{3}{8}mg_0 R$ out of $\\frac{4}{8}mg_0 R$) of the total energy!',
    trapNote:
      'Taking the triangle area on $[0, R/2]$ calculates the work of the INNER half, where the probe has not traveled yet.',
  },

  // =========================================================================
  // P3: QUADRATIC AIR DRAG (S021–S030)
  // =========================================================================
  {
    id: 'S021',
    round: 1,
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Falling Drag Equation',
    prompt:
      'A rubber ball of mass $m = 0.20\\text{ kg}$ is dropped from rest off a tall cliff and falls downward through air exerting an upward quadratic drag force $F_d = bv^2$. Take **downward as positive**.',
    question: 'Toggle the correct signs in Newton’s 2nd Law for the ball’s instantaneous downward acceleration $a$ at speed $v$.',
    segments: ['m a = ', ' mg ', ' bv^2'],
    toggles: [
      { label: 'Sign of weight', choices: ['+', '-'], correctIndex: 0 },
      { label: 'Sign of air drag', choices: ['+', '-'], correctIndex: 1 },
    ],
    hint: 'With downward positive, gravity pulls in the positive direction while air drag pushes upward against the fall.',
    formulaUsed: 'F_{\\text{net}} = m a \\implies m a = +mg - bv^2',
    explanation:
      'Downward weight accelerates the ball ($+mg$) and upward quadratic drag opposes it ($-bv^2$), causing acceleration $a$ to shrink from $g$ toward $0$.',
    trapNote:
      'Always check your chosen positive direction before assigning signs to $mg$ and $bv^2$.',
  },
  {
    id: 'S022',
    round: 1,
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Terminal Speed Formula',
    prompt:
      'A hailstone of mass $m = 0.025\\text{ kg}$ drops from a storm cloud and reaches its steady terminal speed $v_t$ under upward quadratic air drag $F_d = bv^2$.',
    question: 'Fill in the two blanks showing the terminal-speed condition and resulting symbolic formula for $v_t$.',
    segments: ['\\text{At } v = v_t:\\; a = ', ' \\implies v_t = \\sqrt{', '}'],
    blanks: [
      { label: 'Acceleration at terminal speed', choices: ['0', 'g', '-g', 'b/m'], correctIndex: 0 },
      { label: 'Expression inside square root', choices: ['\\frac{mg}{b}', '\\frac{b}{mg}', '\\frac{2mg}{b}', '\\frac{m}{bg}'], correctIndex: 0 },
    ],
    hint: 'Terminal speed means constant velocity ($a = 0$), so $mg - bv_t^2 = 0$.',
    formulaUsed: 'F_{\\text{net}} = 0 \\implies mg - b v_t^2 = 0 \\implies v_t = \\sqrt{\\frac{mg}{b}}',
    explanation:
      'When upward drag $bv_t^2$ matches downward weight $mg$, acceleration becomes zero and speed stays constant at $\\sqrt{mg/b}$.',
    trapNote:
      'There is NO factor of $2$ inside $v_t = \\sqrt{mg/b}$—that comes from force balance ($mg = bv_t^2$), not kinetic energy!',
  },
  {
    id: 'S023',
    round: 1,
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Upward Throw With Drag',
    prompt:
      'A rubber ball of mass $m = 0.15\\text{ kg}$ is thrown straight **UPWARD** into air that exerts quadratic air resistance of magnitude $bv^2$. Take **upward as positive** while the ball is rising.',
    question: 'Toggle BOTH force signs in Newton’s 2nd Law while the ball is moving upward.',
    segments: ['m a = ', ' mg ', ' bv^2'],
    toggles: [
      { label: 'Weight direction', choices: ['+', '-'], correctIndex: 1 },
      { label: 'Drag direction while rising', choices: ['+', '-'], correctIndex: 1 },
    ],
    hint: 'While moving UPWARD, gravity pulls DOWN and air drag ALSO pushes DOWN against the upward velocity!',
    formulaUsed: 'm a = -mg - bv^2 \\quad (\\text{while rising, upward positive})',
    explanation:
      'Both forces act downward while the ball rises, so their magnitudes ADD together, producing downward deceleration greater than $g$.',
    trapNote:
      'Never blindly copy $mg - bv^2$—drag ALWAYS flips direction to oppose velocity!',
  },
  {
    id: 'S024',
    round: 1,
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2'],
    difficulty: 'Medium',
    kind: 'fill-blank',
    skillTag: 'Half-Terminal Acceleration',
    prompt:
      'A falling steel sphere experiencing quadratic air drag ($F_d = bv^2$) has terminal speed $v_t = 30\\text{ m s}^{-1}$. At a certain moment during its fall, its downward speed is $v = 15\\text{ m s}^{-1}$ (half of $v_t$).',
    question: 'Fill in the missing power and resulting acceleration fraction at $v = \\frac{1}{2}v_t$.',
    segments: ['a = g\\left(1 - \\left(\\frac{v}{v_t}\\right)^{', '}\\right) = ', '\\,g'],
    blanks: [
      { label: 'Power of speed ratio', choices: ['1', '2', '3'], correctIndex: 1 },
      { label: 'Fraction of g at v = ½v_t', choices: ['\\frac{1}{4}', '\\frac{1}{2}', '\\frac{3}{4}', '1'], correctIndex: 2 },
    ],
    hint: 'Quadratic drag depends on $v^2$: squaring $\\frac{1}{2}$ makes drag only $\\frac{1}{4}$ of weight!',
    formulaUsed: 'a = g - \\frac{b}{m}v^2 = g\\left(1 - \\frac{v^2}{v_t^2}\\right) = g\\left(1 - \\frac{1}{4}\\right) = \\frac{3}{4}g',
    explanation:
      'Since $bv_t^2 = mg$, dividing $ma = mg - bv^2$ by $m$ gives $a = g(1 - v^2/v_t^2)$, so at half terminal speed $a = 0.75g$.',
    trapNote:
      'Guessing $a = \\frac{1}{2}g$ treats quadratic drag as linear drag.',
  },
  {
    id: 'S025',
    round: 1,
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.3'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Drag Energy Dissipation',
    prompt:
      'A $0.040\\text{ kg}$ hailstone drops from rest from a cloud at height $h = 500\\text{ m}$ and reaches its constant terminal speed $v_t = 24\\text{ m s}^{-1}$ well before striking the ground.',
    question: 'Assemble the Conservation of Energy setup that finds the thermal energy $E_{\\text{diss}}$ dissipated into the air WITHOUT tracking the changing drag force step-by-step.',
    tiles: [
      'E_{\\text{diss}}',
      '=',
      'mgh',
      '-',
      '\\frac{1}{2}m v_t^2',
      '+',
      'b v_t^2 h',
    ],
    slotCount: 5,
    validSequences: [
      [0, 1, 2, 3, 4],
      [2, 3, 4, 1, 0],
      [2, 1, 0, 5, 4],
      [2, 1, 4, 5, 0],
      [0, 5, 4, 1, 2],
      [4, 5, 0, 1, 2],
    ],
    hint: 'Initial gravitational potential energy $mgh$ splits into final kinetic energy $\\frac{1}{2}mv_t^2$ plus dissipated heat $E_{\\text{diss}}$.',
    formulaUsed: 'E_{p,\\text{top}} = E_{k,\\text{bottom}} + E_{\\text{diss}} \\implies E_{\\text{diss}} = mgh - \\frac{1}{2}m v_t^2',
    explanation:
      'Endpoint energy conservation skips tracking the changing drag force step-by-step—any missing mechanical energy became heat in the air.',
    trapNote:
      'Using $b v_t^2 h = mgh$ assumes the hailstone fell at terminal speed from the very first millisecond (giving $E_k = 0$!).',
  },
  {
    id: 'S026',
    round: 1,
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Super-Terminal Deceleration',
    prompt:
      'An $80\\text{ kg}$ skydiver falls steadily at terminal speed $v_{t1} = 45\\text{ m s}^{-1}$ ($b_1 v_{t1}^2 = mg$). She deploys her parachute, abruptly multiplying her drag coefficient by $9$ ($b_2 = 9 b_1$) while her speed is still $45\\text{ m s}^{-1}$. Take **upward as positive**.',
    question: 'Assemble Newton’s 2nd Law at the exact instant the parachute opens to find her upward acceleration $a_{\\text{up}}$.',
    tiles: ['m a_{\\text{up}}', '=', '9mg', '-', 'mg', '+', '3mg'],
    slotCount: 5,
    validSequences: [
      [0, 1, 2, 3, 4],
      [2, 3, 4, 1, 0],
      [0, 5, 4, 1, 2],
      [4, 5, 0, 1, 2],
    ],
    hint: 'Since $b_1 v_{t1}^2 = mg$, instantly multiplying $b$ by $9$ makes upward drag $F_d = 9(b_1 v_{t1}^2) = 9mg$!',
    formulaUsed: 'F_{\\text{net, up}} = F_d - mg = 9mg - mg = 8mg \\implies a_{\\text{up}} = 8g',
    explanation:
      'Upward drag jumps immediately to $9mg$ while downward weight stays $mg$, giving a huge $8g$ upward acceleration that rapidly slows her down toward $v_{t2} = 15\\text{ m s}^{-1}$.',
    trapNote:
      'Don’t confuse the factor of $3$ in new terminal speed ($v_{t2} = v_{t1}/\\sqrt{9}$) with the factor of $9$ in instantaneous drag force ($F_d = 9 b_1 v_{t1}^2$).',
  },
  {
    id: 'S027',
    round: 1,
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.3'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Signed Work of Drag',
    prompt:
      'A $0.50\\text{ kg}$ ball drops from rest through vertical height $h = 20\\text{ m}$ and hits the ground at speed $v = 16\\text{ m s}^{-1}$ (slower than vacuum free fall due to air drag).',
    question: 'Toggle the exact signs in the Work–Energy setup for the **signed work $W_{\\text{drag}}$** done BY air resistance (remember: drag opposes motion!).',
    segments: ['W_{\\text{drag}} = ', ' \\frac{1}{2}m v^2 ', ' mgh'],
    toggles: [
      { label: 'Sign of final E_k', choices: ['+', '-'], correctIndex: 0 },
      { label: 'Sign of initial E_p', choices: ['+', '-'], correctIndex: 1 },
    ],
    hint: 'Since $W_{\\text{drag}} = E_{\\text{final}} - E_{\\text{initial}}$ and $\\frac{1}{2}mv^2 < mgh$, which sign combination yields a NEGATIVE number?',
    formulaUsed: 'W_{\\text{drag}} = \\Delta E_{\\text{mech}} = +\\frac{1}{2}mv^2 - mgh < 0',
    explanation:
      'Air drag acts upward while displacement is downward ($\\cos 180^\\circ = -1$), so $W_{\\text{drag}} = \\frac{1}{2}mv^2 - mgh$ is negative ($-E_{\\text{diss}}$).',
    trapNote:
      'Energy dissipated ($mgh - \\frac{1}{2}mv^2$) is positive, whereas work DONE BY drag ($\\frac{1}{2}mv^2 - mgh$) is negative!',
  },
  {
    id: 'S028',
    round: 1,
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Radius Scaling of v_t',
    prompt:
      'Two solid hailstones made of identical ice (same uniform density $\\rho$) have radii $R$ and $2R$. Their quadratic air-drag coefficient $b$ is directly proportional to cross-sectional area ($b \\propto \\pi R^2$).',
    question: 'Which proportionality setup correctly determines the ratio of their terminal speeds $v_{t,2R} / v_{t,R}$?',
    options: [
      '$b \\propto R^2 \\implies v_t \\propto \\frac{1}{R} \\implies \\frac{v_{t,2R}}{v_{t,R}} = \\frac{1}{2}$',
      '$m \\propto R^3,\\; b \\propto R^2 \\implies v_t = \\sqrt{\\frac{mg}{b}} \\propto \\sqrt{\\frac{R^3}{R^2}} = \\sqrt{R} \\implies \\frac{v_{t,2R}}{v_{t,R}} = \\sqrt{2}$',
      '$m \\propto R^3,\\; b \\propto R^2 \\implies v_t \\propto \\frac{R^3}{R^2} = R \\implies \\frac{v_{t,2R}}{v_{t,R}} = 2$',
      'Both mass and area grow with size, so $v_{t,2R} = v_{t,R}$',
    ],
    correctIndex: 1,
    hint: 'Substitute BOTH $m \\propto R^3$ AND $b \\propto R^2$ inside the square root $v_t = \\sqrt{mg/b}$!',
    formulaUsed: 'v_t = \\sqrt{\\frac{mg}{b}} \\propto \\sqrt{\\frac{\\rho R^3}{R^2}} = \\sqrt{R}',
    explanation:
      'Doubling radius increases mass by $8\\times$ and drag area by $4\\times$, so $m/b$ doubles—taking the square root makes the larger hailstone fall $\\sqrt{2}\\times$ faster!',
    trapNote:
      'Forgetting the square root gives $2\\times$ instead of $\\sqrt{2}\\times$, while forgetting $m \\propto R^3$ makes the bigger stone fall slower!',
  },
  {
    id: 'S029',
    round: 1,
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Downward Launch Above v_t',
    prompt:
      'A $1.5\\text{ kg}$ probe is fired straight **downward** from a high-altitude drone at initial speed $v_0 = 2 v_t$ (twice its terminal speed $v_t = \\sqrt{mg/b}$). Take **upward as positive**.',
    question: 'Which Newton’s 2nd Law setup gives the probe’s acceleration the instant it is fired?',
    options: [
      '$m a_{\\text{up}} = mg - b(2 v_t)^2 = -3mg$',
      '$m a_{\\text{up}} = b(2 v_t)^2 - mg = 4mg - mg = +3mg \\implies a_{\\text{up}} = +3g$',
      '$m a_{\\text{up}} = b(2 v_t)^2 + mg = +5mg \\implies a_{\\text{up}} = +5g$',
      '$a_{\\text{up}} = 0$ because any speed at or above $v_t$ stays constant',
    ],
    correctIndex: 1,
    hint: 'Since velocity is downward, drag points UPWARD ($+b v_0^2 = +4 b v_t^2 = +4mg$) while weight points DOWNWARD ($-mg$).',
    formulaUsed: 'F_{\\text{net, up}} = +b(2v_t)^2 - mg = 4mg - mg = +3mg \\implies a_{\\text{up}} = 3g',
    explanation:
      'At $2v_t$, upward drag is $4\\times$ weight, so the net force is $3mg$ upward—slowing the probe down asymptotically toward $v_t$.',
    trapNote:
      'Terminal speed is a stable attractor from BOTH below ($v < v_t$) AND above ($v > v_t$)—exceeding $v_t$ produces strong upward braking!',
  },
  {
    id: 'S030',
    round: 1,
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Terminal Thermal Power',
    prompt:
      'A $0.10\\text{ kg}$ stone has reached its steady terminal speed $v_t = 35\\text{ m s}^{-1}$ while falling straight down through air under quadratic drag $F_d = bv^2$.',
    question: 'Which setup correctly gives the instantaneous **power** $P$ (rate of thermal energy dissipation in watts) at terminal speed?',
    options: [
      '$P = 0\\text{ W}$ because speed and kinetic energy are constant',
      '$P = \\frac{1}{2} m v_t^2$',
      '$P = F_d v_t = mg v_t = b v_t^3$',
      '$P = m g / v_t$',
    ],
    correctIndex: 2,
    hint: 'Power equals force times velocity ($P = Fv$), and at terminal speed $F_d = mg = bv_t^2$.',
    formulaUsed: 'P = F_d v_t = (mg) v_t = b v_t^3',
    explanation:
      'Height drops at rate $v_t$, releasing gravitational potential energy at rate $mg v_t$, which air drag converts directly into heat at rate $P = F_d v_t = mg v_t$.',
    trapNote:
      'Constant kinetic energy ($\\Delta E_k = 0$) does NOT mean zero power dissipation—potential energy is continuously turning into heat!',
  },

  // =========================================================================
  // P4: CART COLLISION SENSOR GRAPHS & IMPULSE (S031–S040)
  // =========================================================================
  {
    id: 'S031',
    round: 1,
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.1', 'A.2'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Rebound Avg Acceleration',
    prompt:
      'A motion sensor tracks a cart approaching a bumper at $u = +0.22\\text{ m s}^{-1}$ at $t_1 = 0.33\\text{ s}$ and rebounding away in the opposite direction at $v = -0.18\\text{ m s}^{-1}$ at $t_2 = 0.37\\text{ s}$.',
    question: 'Toggle the exact signs in the numerator of average acceleration $a_{\\text{avg}} = \\frac{v - u}{t_2 - t_1}$.',
    segments: ['a_{\\text{avg}} = \\frac{', ' 0.18 ', ' 0.22}{0.37 - 0.33}'],
    toggles: [
      { label: 'Sign of rebound velocity v', choices: ['+', '-'], correctIndex: 1 },
      { label: 'Operation with +0.22', choices: ['+', '-'], correctIndex: 1 },
    ],
    hint: 'Substitute signed $v = -0.18$ and subtract initial $u = +0.22$: $(-0.18) - (+0.22) = -0.40\\text{ m s}^{-1}$!',
    formulaUsed: 'a_{\\text{avg}} = \\frac{v - u}{t_2 - t_1} = \\frac{-0.18 - 0.22}{0.37 - 0.33} = -10\\text{ m s}^{-2}',
    explanation:
      'Because velocity reversed direction, the total velocity change has magnitude $0.40\\text{ m s}^{-1}$ (not $0.04\\text{ m s}^{-1}$) in the negative direction.',
    trapNote:
      'Writing $0.22 - 0.18 = 0.04$ ignores the rebound direction flip and makes acceleration 10× too small!',
  },
  {
    id: 'S032',
    round: 1,
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Triangular Impulse Area',
    prompt:
      'A force sensor records a symmetric triangular contact force pulse during a cart collision lasting $\\Delta t = 0.040\\text{ s}$ with peak contact force $F_{\\max} = 40\\text{ N}$.',
    question: 'Fill in the missing geometric factor in the impulse–momentum setup.',
    segments: ['|\\Delta p| = |J| = \\text{Area under } F\\text{–}t = ', '\\,F_{\\max}\\,\\Delta t'],
    blanks: [
      {
        label: 'Triangle area factor',
        choices: ['\\frac{1}{2}', '1', '2', '\\frac{1}{3}'],
        correctIndex: 0,
      },
    ],
    hint: 'Impulse equals the AREA under the force–time graph, and this pulse is a triangle!',
    formulaUsed: '|\\Delta p| = |J| = \\text{Area}_{\\triangle} = \\frac{1}{2}\\,F_{\\max}\\,\\Delta t',
    explanation:
      'A triangle of base $\\Delta t$ and peak height $F_{\\max}$ has area $\\frac{1}{2} F_{\\max}\\Delta t$.',
    trapNote:
      'Multiplying $F_{\\max}\\Delta t$ computes a rectangle—double the actual impulse!',
  },
  {
    id: 'S033',
    round: 1,
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Trapezoidal Impulse Area',
    prompt:
      'A $1.5\\text{ kg}$ cart hits a spring-damped bumper whose force–time pulse is a trapezoid: total base duration is $b_1 = 0.080\\text{ s}$, flat plateau duration at $F_{\\max} = 30\\text{ N}$ is $b_2 = 0.040\\text{ s}$.',
    question: 'Complete the trapezoid area setup for impulse magnitude $|J|$.',
    segments: ['|J| = \\frac{1}{2}\\bigl(', '\\bigr)\\,F_{\\max}'],
    blanks: [
      {
        label: 'Trapezoid base combination',
        choices: ['b_1 + b_2', 'b_1 - b_2', 'b_1 \\cdot b_2', 'b_1'],
        correctIndex: 0,
      },
    ],
    hint: 'The area of a trapezoid is the AVERAGE of its two parallel bases times its height: $\\frac{1}{2}(b_1 + b_2)h$.',
    formulaUsed: '|J| = \\text{Area}_{\\text{trapezoid}} = \\frac{1}{2}(b_1 + b_2)F_{\\max}',
    explanation:
      'Averaging bottom base $0.080\\text{ s}$ and top plateau $0.040\\text{ s}$ gives $0.060\\text{ s} \\times 30\\text{ N} = 1.80\\text{ N s}$.',
    trapNote:
      'Using $\\frac{1}{2}b_1 F_{\\max}$ treats the trapezoid like a triangle and drops the flat plateau area.',
  },
  {
    id: 'S034',
    round: 1,
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Forward Rebound Prediction',
    prompt:
      'A $1.5\\text{ kg}$ cart rolls right at $u = +0.80\\text{ m s}^{-1}$ into a bumper that delivers a leftward impulse of magnitude $|J| = 1.80\\text{ N s}$ (so signed impulse is $-|J|$).',
    question: 'Assemble the signed Impulse–Momentum equation to solve for the cart’s rebound velocity $v$.',
    tiles: ['-|J|', '=', 'm', '(v - u)', '+|J|', '(u - v)', 'v^2 - u^2'],
    slotCount: 4,
    validSequences: [
      [0, 1, 2, 3],
      [2, 3, 1, 0],
      [4, 1, 2, 5],
      [2, 5, 1, 4],
    ],
    hint: 'Keep right as positive: the bumper pushes LEFT ($-|J|$) and $\\Delta p = m(v - u)$.',
    formulaUsed: 'J = m(v - u) \\implies -|J| = m(v - u) \\implies v = u - \\frac{|J|}{m}',
    explanation:
      'Setting $-|J| = m(v - u)$ automatically yields negative $v = -0.40\\text{ m s}^{-1}$ when $|J|/m > u$.',
    trapNote:
      'Using $+|J| = m(v - u)$ makes the stationary bumper accelerate the cart forward!',
  },
  {
    id: 'S035',
    round: 1,
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.3'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Collision Energy Loss',
    prompt:
      'A $2.0\\text{ kg}$ cart approaches a force sensor at $+0.22\\text{ m s}^{-1}$ ($u$) and rebounds at $-0.18\\text{ m s}^{-1}$ ($-v$).',
    question: 'Assemble the equation for the kinetic energy $E_{\\text{lost}}$ dissipated as heat and sound during the impact.',
    tiles: [
      'E_{\\text{lost}}',
      '=',
      '\\frac{1}{2}m u^2',
      '-',
      '\\frac{1}{2}m v^2',
      '+',
      '\\frac{1}{2}m(u - v)^2',
    ],
    slotCount: 5,
    validSequences: [
      [0, 1, 2, 3, 4],
      [2, 3, 4, 1, 0],
      [2, 1, 0, 5, 4],
      [2, 1, 4, 5, 0],
      [0, 5, 4, 1, 2],
      [4, 5, 0, 1, 2],
    ],
    hint: 'Kinetic energy is a scalar: square each speed separately and subtract final $E_k$ from initial $E_k$!',
    formulaUsed: 'E_{\\text{lost}} = E_{k,i} - E_{k,f} = \\frac{1}{2}m u^2 - \\frac{1}{2}m v^2',
    explanation:
      'Because $(-v)^2 = +v^2$, final kinetic energy is $+\\frac{1}{2}mv^2$, so energy lost is $\\frac{1}{2}mu^2 - \\frac{1}{2}mv^2$.',
    trapNote:
      'Never compute $\\frac{1}{2}m(u - v)^2$ or $\\frac{1}{2}m(\\Delta v)^2$—energy loss is $\\Delta(\\frac{1}{2}mv^2)$, not $\\frac{1}{2}m(\\Delta v)^2$!',
  },
  {
    id: 'S036',
    round: 1,
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    difficulty: 'Medium',
    kind: 'fill-blank',
    skillTag: 'Peak vs Average Force',
    prompt:
      'A golf club strikes a stationary $0.046\\text{ kg}$ golf ball, launching it at speed $v = 65\\text{ m s}^{-1}$ after a contact duration of $\\Delta t = 0.50\\text{ ms}$. The force–time graph is a symmetric triangle.',
    question: 'Fill in both blanks relating average force $F_{\\text{avg}}$ and **peak** force $F_{\\max}$ to $m$, $v$, and $\\Delta t$.',
    segments: ['F_{\\text{avg}} = \\frac{mv}{\\Delta t}, \\qquad F_{\\max} = ', '\\,F_{\\text{avg}} = \\frac{', '\\,mv}{\\Delta t}'],
    blanks: [
      { label: 'Peak-to-average ratio', choices: ['\\frac{1}{2}', '1', '2', '4'], correctIndex: 2 },
      { label: 'Numerator coefficient', choices: ['\\frac{1}{2}', '1', '2', '4'], correctIndex: 2 },
    ],
    hint: 'A triangle of area $J = \\frac{1}{2}F_{\\max}\\Delta t$ has the same area as a rectangle of height $F_{\\text{avg}} = J/\\Delta t$.',
    formulaUsed: 'J = F_{\\text{avg}}\\Delta t = \\frac{1}{2}F_{\\max}\\Delta t = mv \\implies F_{\\max} = 2 F_{\\text{avg}} = \\frac{2mv}{\\Delta t}',
    explanation:
      'For any triangular force pulse, peak force is exactly TWICE the average force (and remember to convert $0.50\\text{ ms} = 5.0\\times 10^{-4}\\text{ s}$!).',
    trapNote:
      'Reporting $mv/\\Delta t$ gives average force, missing the factor of $2$ for peak force.',
  },
  {
    id: 'S037',
    round: 1,
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    difficulty: 'Medium',
    kind: 'stage-order',
    skillTag: 'Sensor-to-Mass Pipeline',
    prompt:
      'A dynamics cart collides with a force sensor on a horizontal track. You are given BOTH the $v(t)$ graph (showing approach $+u$ and rebound $-v$) and the triangular $F(t)$ graph (showing base $\\Delta t$ and peak $F_{\\max}$). You must determine the cart’s unknown mass $m$ and kinetic energy lost.',
    question: 'Order the 3 required steps (omit the invalid trap cards!).',
    cards: [
      'Compute impulse magnitude from the $F(t)$ triangle area: $|J| = \\frac{1}{2}F_{\\max}\\Delta t$',
      'Compute signed velocity change $|\\Delta v| = |-v - (+u)| = u + v$ and isolate $m = |J| / |\\Delta v|$',
      'Compute dissipated energy: $E_{\\text{lost}} = \\frac{1}{2}m u^2 - \\frac{1}{2}m v^2$',
      'Use $F_{\\max} = m a_{\\text{avg}}$ to solve directly for mass $m$',
      'Set $|\\Delta v| = u - v$ because both speeds are positive',
    ],
    correctOrder: [0, 1, 2],
    hint: 'Area under $F(t)$ gives $|J|$, signed rebound gives $|\\Delta v| = u + v$, dividing gives $m$, then energy difference gives $E_{\\text{lost}}$.',
    formulaUsed: '|J| = \\frac{1}{2}F_{\\max}\\Delta t \\;\\to\\; m = \\frac{|J|}{u + v} \\;\\to\\; E_{\\text{lost}} = \\frac{1}{2}m(u^2 - v^2)',
    explanation:
      'Each stage cleanly feeds the next without assuming constant force.',
    trapNote:
      '$F_{\\max} \\neq m a_{\\text{avg}}$ because peak force is twice the average force!',
  },
  {
    id: 'S038',
    round: 1,
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2', 'A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Bouncing Ball Impulse',
    prompt:
      'A rubber ball of mass $m = 0.25\\text{ kg}$ is dropped from rest at height $h_1 = 2.0\\text{ m}$ onto a concrete floor and rebounds straight upward to a lower maximum height $h_2 = 1.25\\text{ m}$.',
    question: 'Which combined Energy + Impulse setup gives the magnitude of the upward impulse $J$ delivered by the floor?',
    options: [
      '$J = m\\left(\\sqrt{2g h_2} - \\sqrt{2g h_1}\\right)$',
      '$J = m\\left(\\sqrt{2g h_2} + \\sqrt{2g h_1}\\right)$',
      '$J = m g(h_1 - h_2)$',
      '$J = m\\sqrt{2g(h_1 + h_2)}$',
    ],
    correctIndex: 1,
    hint: 'Take upward as positive: impact velocity is $v_{\\text{in}} = -\\sqrt{2gh_1}$ and rebound velocity is $v_{\\text{out}} = +\\sqrt{2gh_2}$. Now evaluate $m(v_{\\text{out}} - v_{\\text{in}})$!',
    formulaUsed: 'J = m(v_{\\text{out}} - v_{\\text{in}}) = m\\bigl(+\\sqrt{2gh_2} - (-\\sqrt{2gh_1})\\bigr) = m\\left(\\sqrt{2gh_2} + \\sqrt{2gh_1}\\right)',
    explanation:
      'Energy conservation gives the speeds right before and after impact; reversing direction makes the two speed magnitudes ADD inside $\\Delta p$.',
    trapNote:
      'Subtracting the two square roots ignores that velocity reversed from downward to upward!',
  },
  {
    id: 'S039',
    round: 1,
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Two-Pulse Signed F–t Area',
    prompt:
      'A $2.0\\text{ kg}$ cart initially moving right at $u = +1.0\\text{ m s}^{-1}$ experiences a two-stage net horizontal force recorded on an $F$–$t$ graph (right positive): first a positive trapezoidal push lasting $0.20\\text{ s}$ with a flat plateau of $0.10\\text{ s}$ at $+40\\text{ N}$, immediately followed by a negative triangular braking pulse lasting $0.25\\text{ s}$ with peak $-80\\text{ N}$.',
    question: 'Which signed $F$–$t$ area and Impulse–Momentum setup correctly predicts the cart’s final velocity $v$?',
    options: [
      '$J_{\\text{net}} = \\frac{1}{2}(0.20 + 0.10)(40) + \\frac{1}{2}(0.25)(80) = +16.0\\text{ N s} \\implies v = +9.0\\text{ m s}^{-1}$',
      '$J_{\\text{net}} = \\frac{1}{2}(0.20 + 0.10)(40) - \\frac{1}{2}(0.25)(80) = -4.0\\text{ N s} \\implies v = 1.0 + \\frac{-4.0}{2.0} = -1.0\\text{ m s}^{-1}$',
      '$J_{\\text{net}} = \\frac{1}{2}(0.20)(40) - \\frac{1}{2}(0.25)(80) = -6.0\\text{ N s} \\implies v = 1.0 + \\frac{-6.0}{2.0} = -2.0\\text{ m s}^{-1}$',
      '$J_{\\text{net}} = (0.20)(40) - (0.25)(80) = -12.0\\text{ N s} \\implies v = 1.0 + \\frac{-12.0}{2.0} = -5.0\\text{ m s}^{-1}$',
    ],
    correctIndex: 1,
    hint: 'Add the positive trapezoid area $\\frac{1}{2}(b_1 + b_2)F_1$ above the time axis and SUBTRACT the negative triangle area $\\frac{1}{2}\\Delta t_2 |F_2|$ below the axis, then apply $J_{\\text{net}} = m(v - u)$!',
    formulaUsed: 'J_{\\text{net}} = \\frac{1}{2}(0.20 + 0.10)(40) - \\frac{1}{2}(0.25)(80) = +6.0 - 10.0 = -4.0\\text{ N s} \\implies v = u + \\frac{J_{\\text{net}}}{m} = -1.0\\text{ m s}^{-1}',
    explanation:
      'The positive trapezoid delivers $+6.0\\text{ N s}$ and the negative triangle delivers $-10.0\\text{ N s}$, giving net impulse $-4.0\\text{ N s}$—enough to stop the cart and reverse its velocity to $-1.0\\text{ m s}^{-1}$.',
    trapNote:
      'Area below the time axis is NEGATIVE impulse, and treating the trapezoid as a triangle ($\\frac{1}{2}b_1 F_1$) drops the flat plateau area!',
  },
  {
    id: 'S040',
    round: 1,
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Crumple Zone Physics',
    prompt:
      'Two identical $1200\\text{ kg}$ test cars crash head-on into a rigid barrier at $20\\text{ m s}^{-1}$ and come to a complete stop. Car B’s crumple zone stretches the stopping duration to $5\\times$ that of Car A ($\\Delta t_B = 5\\,\\Delta t_A$).',
    question: 'Which physics comparison accurately compares total impulse $J$ and average stopping force $F_{\\text{avg}}$?',
    options: [
      '$J_B = \\frac{1}{5} J_A \\quad\\text{and}\\quad F_{\\text{avg},B} = \\frac{1}{5} F_{\\text{avg},A}$',
      '$J_B = J_A = -mv_0 \\quad\\text{and}\\quad F_{\\text{avg},B} = \\frac{1}{5} F_{\\text{avg},A}$',
      '$J_B = 5 J_A \\quad\\text{and}\\quad F_{\\text{avg},B} = F_{\\text{avg},A}$',
      '$J_B = J_A \\quad\\text{and}\\quad F_{\\text{avg},B} = 5 F_{\\text{avg},A}$',
    ],
    correctIndex: 1,
    hint: 'Impulse depends ONLY on mass and velocity change ($\\Delta p = 0 - mv_0$), NOT on how soft the bumper is!',
    formulaUsed: 'J = \\Delta p = -mv_0 \\;(\\text{identical}), \\qquad F_{\\text{avg}} = \\frac{\\Delta p}{\\Delta t} \\implies F_{\\text{avg},B} = \\frac{1}{5}F_{\\text{avg},A}',
    explanation:
      'Crumple zones and airbags keep impulse $J = \\Delta p$ identical while multiplying $\\Delta t$ by $5$, cutting average force on the passengers to $1/5$.',
    trapNote:
      'Never claim an airbag reduces impulse—it reduces FORCE by increasing impact time for the exact same impulse.',
  },

  // =========================================================================
  // P5: ROLLING CART, ROTATIONAL ENERGY & SPRINGS (S041–S050)
  // =========================================================================
  {
    id: 'S041',
    round: 1,
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Total Mass & Tire Inertia',
    prompt:
      'A lab cart is built from a rectangular body of mass $m$ mounted on **four** solid-disk rubber tires ($I_{\\text{disk}} = \\frac{1}{2}M_{\\text{tire}}r^2$), each of mass $m/4$ and radius $r$.',
    question: 'Fill in BOTH the total cart mass $M_{\\text{tot}}$ and the combined rotational inertia $I_{\\text{tot}}$ of all four tires.',
    segments: ['M_{\\text{tot}} = ', ', \\qquad I_{\\text{tot}} = 4\\left[\\frac{1}{2}\\left(\\frac{m}{4}\\right)r^2\\right] = ', ''],
    blanks: [
      { label: 'Total cart mass', choices: ['m', '\\frac{5}{4}m', '2m', '4m'], correctIndex: 2 },
      { label: 'Total 4-tire inertia', choices: ['\\frac{1}{8}mr^2', '\\frac{1}{4}mr^2', '\\frac{1}{2}mr^2', '2mr^2'], correctIndex: 2 },
    ],
    hint: 'Add the body mass $m$ plus 4 tires of $m/4$ each, and multiply one tire’s $\\frac{1}{8}mr^2$ by $4$.',
    formulaUsed: 'M_{\\text{tot}} = m + 4\\left(\\frac{m}{4}\\right) = 2m, \\qquad I_{\\text{tot}} = 4\\left(\\frac{1}{8}mr^2\\right) = \\frac{1}{2}mr^2',
    explanation:
      'Total mass is $2m$ (body + 4 tires), and summing 4 identical solid disks gives $I_{\\text{tot}} = \\frac{1}{2}mr^2$.',
    trapNote:
      'Forgetting to add the 4 tires to the cart body mass ($2m$, not $m$) throws off every energy equation that follows!',
  },
  {
    id: 'S042',
    round: 1,
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Rolling Cart Energy Split',
    prompt:
      'A lab cart (body mass $m$ plus four solid-disk tires each of mass $m/4$ and radius $r$, so $M_{\\text{tot}} = 2m$ and $I_{\\text{tot}} = \\frac{1}{2}mr^2$) is released from rest at the top of a ramp of vertical height $h$ and rolls without slipping ($\\omega = v/r$) to the bottom.',
    question: 'Assemble the Conservation of Mechanical Energy equation linking height $h$ to bottom speed $v$.',
    tiles: [
      '(2m)gh',
      '=',
      '\\frac{1}{2}(2m)v^2',
      '+',
      '\\frac{1}{2}I_{\\text{tot}}\\left(\\frac{v}{r}\\right)^2',
      'mgh',
      '-',
    ],
    slotCount: 5,
    validSequences: [
      [0, 1, 2, 3, 4],
      [0, 1, 4, 3, 2],
      [2, 3, 4, 1, 0],
      [4, 3, 2, 1, 0],
    ],
    hint: 'Start with total gravitational energy $(2m)gh$ at the top, and split it into translational $E_k$ of the $2m$ cart PLUS rotational $E_k$ of the 4 spinning tires.',
    formulaUsed: '(2m)gh = \\frac{1}{2}(2m)v^2 + \\frac{1}{2}\\left(\\frac{1}{2}mr^2\\right)\\left(\\frac{v}{r}\\right)^2 = \\frac{5}{4}mv^2',
    explanation:
      'Substituting $I_{\\text{tot}} = \\frac{1}{2}mr^2$ cancels $r^2$ cleanly, leaving $2mgh = mv^2 + \\frac{1}{4}mv^2 = \\frac{5}{4}mv^2 \\implies v = \\sqrt{\\frac{8}{5}gh}$.',
    trapNote:
      'Omitting $\\frac{1}{2}I_{\\text{tot}}(v/r)^2$ ignores the kinetic energy tied up in spinning the four tires.',
  },
  {
    id: 'S043',
    round: 1,
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    difficulty: 'Easy',
    kind: 'equation-builder',
    skillTag: 'Top-to-Spring Energy Shortcut',
    prompt:
      'A rolling cart of total mass $2m$ (body $m$ plus four disk tires of mass $m/4$ each) rolls without slipping from rest down an incline of height $h$, crosses a horizontal track, and compresses a massless ideal spring ($k$) until the entire cart comes completely to rest ($v = 0, \\omega = 0$).',
    question: 'Assemble the single-step Conservation of Energy equation that directly determines maximum spring compression $x_m$.',
    tiles: ['2mgh', '=', '\\frac{1}{2}k x_m^2', 'mgh', 'k x_m', '\\frac{1}{2}I\\omega^2'],
    slotCount: 3,
    validSequences: [
      [0, 1, 2],
      [2, 1, 0],
    ],
    hint: 'At full stop against the spring, BOTH $v = 0$ and $\\omega = 0$—all initial gravitational energy has gone into the spring!',
    formulaUsed: 'E_{p,\\text{top}} = E_{H,\\text{spring}} \\implies 2mgh = \\frac{1}{2}k x_m^2 \\implies x_m = 2\\sqrt{\\frac{mgh}{k}}',
    explanation:
      'You do not even need $I_{\\text{tot}}$ here—both translational and rotational energy empty completely into $\\frac{1}{2}k x_m^2$ when the cart stops.',
    trapNote:
      'Using only translational kinetic energy at the bottom throws away the $20\\%$ of energy stored in the spinning tires!',
  },
  {
    id: 'S044',
    round: 1,
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Quadratic Spring Loss',
    prompt:
      'A rolling cart hits a massive bumper attached to an ideal spring ($k$). Due to inelastic heat loss during the impact with the massive bumper, the spring only compresses to $0.90\\,x_m$ instead of the ideal $x_m$.',
    question: 'Fill in the exponent and resulting percentage of mechanical energy lost.',
    segments: ['\\text{Fraction retained} = (0.90)^{', '} = 0.81 \\implies \\text{Energy lost} = ', ''],
    blanks: [
      { label: 'Exponent of x', choices: ['1', '2', '3'], correctIndex: 1 },
      { label: 'Percentage lost', choices: ['10\\%', '19\\%', '81\\%', '9\\%'], correctIndex: 1 },
    ],
    hint: 'Elastic potential energy is $E_H = \\frac{1}{2}kx^2$, so energy scales with the SQUARE of compression!',
    formulaUsed: '\\frac{E_{H,\\text{new}}}{E_{H,\\text{old}}} = \\left(\\frac{0.90\\,x_m}{x_m}\\right)^2 = 0.81 \\implies 1 - 0.81 = 19\\%\\text{ lost}',
    explanation:
      'Keeping $90\\%$ of the compression stores $(0.90)^2 = 81\\%$ of the energy, meaning $19\\%$ was lost to heat and sound.',
    trapNote:
      'Answering $10\\%$ forgets that spring energy is quadratic in $x$.',
  },
  {
    id: 'S045',
    round: 1,
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    difficulty: 'Medium',
    kind: 'fill-blank',
    skillTag: 'Spring-Launched Sphere',
    prompt:
      'A horizontal spring of constant $k = 320\\text{ N m}^{-1}$ is compressed by $x = 0.25\\text{ m}$ and launches a $1.2\\text{ kg}$ solid sphere ($I = \\frac{2}{5}MR^2$) that rolls without slipping ($\\omega = v/R$) across a flat floor.',
    question: 'Complete the combined kinetic energy fraction on the flat floor.',
    segments: ['\\frac{1}{2}k x^2 = \\frac{1}{2}Mv^2 + \\frac{1}{2}\\left(\\frac{2}{5}MR^2\\right)\\left(\\frac{v}{R}\\right)^2 = ', '\\,Mv^2'],
    blanks: [
      {
        label: 'Combined coefficient of Mv²',
        choices: ['\\frac{7}{10}', '\\frac{9}{10}', '\\frac{3}{4}', '\\frac{5}{4}'],
        correctIndex: 0,
      },
    ],
    hint: 'Multiply $\\frac{1}{2} \\times \\frac{2}{5} = \\frac{1}{5}$, then add $\\frac{1}{2} + \\frac{1}{5}$ using common denominator $10$!',
    formulaUsed: '\\frac{1}{2}kx^2 = \\left(\\frac{1}{2} + \\frac{1}{5}\\right)Mv^2 = \\frac{7}{10}Mv^2',
    explanation:
      'Translational $E_k$ is $\\frac{5}{10}Mv^2$ and rotational $E_k$ is $\\frac{2}{10}Mv^2$, summing to $\\frac{7}{10}Mv^2$.',
    trapNote:
      'Forgetting the $\\frac{1}{2}$ in front of $I\\omega^2$ yields $\\frac{1}{2} + \\frac{2}{5} = \\frac{9}{10}$—wrong!',
  },
  {
    id: 'S046',
    round: 1,
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    difficulty: 'Medium',
    kind: 'sign-toggle',
    skillTag: 'Vertical Spring Drop Trap',
    prompt:
      'A $2.0\\text{ kg}$ metal block is dropped from rest at height $h = 1.50\\text{ m}$ **above the top** of an uncompressed vertical spring ($k = 600\\text{ N m}^{-1}$). The block compresses the spring a maximum distance $x$ before momentarily stopping.',
    question: 'Toggle the exact height-drop expression and spring term in Conservation of Energy.',
    segments: ['mg(', ') = ', ''],
    toggles: [
      { label: 'Total vertical drop', choices: ['h', 'h + x', 'h - x'], correctIndex: 1 },
      { label: 'Stored spring energy', choices: ['\\frac{1}{2}kx^2', 'kx', 'kx^2'], correctIndex: 0 },
    ],
    hint: 'Does the block keep moving downward while compressing the spring by distance $x$?',
    formulaUsed: '\\Delta E_p = E_H \\implies mg(h + x) = \\frac{1}{2}k x^2',
    explanation:
      'From release to maximum compression, the block falls a total vertical distance $(h + x)$, converting ALL $mg(h + x)$ into $\\frac{1}{2}kx^2$.',
    trapNote:
      'Writing $mgh = \\frac{1}{2}kx^2$ forgets the extra gravitational energy released during the compression $x$!',
  },
  {
    id: 'S047',
    round: 1,
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.2', 'A.3'],
    difficulty: 'Medium',
    kind: 'stage-order',
    skillTag: 'Massive Bumper Two-Stage',
    prompt:
      'A frictionless sliding cart of mass $M = 2.0\\text{ kg}$ moves horizontally at speed $v = 4.0\\text{ m s}^{-1}$ and collides inelastically (sticks) with a stationary $1.0\\text{ kg}$ bumper plate ($M_b$) attached to an ideal horizontal spring ($k = 300\\text{ N m}^{-1}$).',
    question: 'Select and order the 2 required stages to find maximum spring compression $x_m$ (leave out the invalid traps!).',
    cards: [
      'Conserve horizontal momentum across the sticky impact: $Mv = (M + M_b)V$',
      'Conserve mechanical energy during spring compression: $\\frac{1}{2}(M + M_b)V^2 = \\frac{1}{2}k x_m^2$',
      'Conserve mechanical energy directly from before impact to max compression: $\\frac{1}{2}Mv^2 = \\frac{1}{2}k x_m^2$',
      'Set initial momentum equal to spring force: $Mv = k x_m$',
    ],
    correctOrder: [0, 1],
    hint: 'Any sticky impact with a massive object dissipates heat—use Momentum FIRST, then Energy SECOND!',
    formulaUsed: 'Mv = (M + M_b)V \\;\\to\\; \\frac{1}{2}(M + M_b)V^2 = \\frac{1}{2}k x_m^2',
    explanation:
      'Just like the ballistic pendulum, you must cross the inelastic impact via momentum to find common speed $V$, then convert post-impact kinetic energy into spring energy.',
    trapNote:
      'Jumping straight from $\\frac{1}{2}Mv^2$ to $\\frac{1}{2}kx_m^2$ ignores the heat lost hitting the massive plate.',
  },
  {
    id: 'S048',
    round: 1,
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Rolling vs Sliding Uphill',
    prompt:
      'A solid cylinder ($I = \\frac{1}{2}MR^2$) rolling without slipping and a frictionless sliding block of the **exact same mass $M$** enter identical inclined ramps at the **same horizontal translational speed $v_0 = 5.0\\text{ m s}^{-1}$**.',
    question: 'Which energy comparison correctly predicts which object reaches a greater vertical height $h$?',
    options: [
      'Both reach $h = \\frac{v_0^2}{2g}$ because both start with speed $v_0$.',
      'The sliding block climbs higher because rotation steals energy from the cylinder.',
      'The cylinder climbs HIGHER: $Mgh_{\\text{cyl}} = \\frac{1}{2}Mv_0^2 + \\frac{1}{4}Mv_0^2 = \\frac{3}{4}Mv_0^2 \\implies h_{\\text{cyl}} = \\frac{3v_0^2}{4g} > \\frac{v_0^2}{2g}$.',
      'The cylinder climbs twice as high: $h_{\\text{cyl}} = \\frac{v_0^2}{g}$.',
    ],
    correctIndex: 2,
    hint: 'They start with the same $v_0$, NOT the same total energy! The rolling cylinder ALSO carries rotational kinetic energy $\\frac{1}{2}I\\omega^2 = \\frac{1}{4}Mv_0^2$.',
    formulaUsed: 'Mgh_{\\text{cyl}} = \\frac{1}{2}Mv_0^2 + \\frac{1}{2}\\left(\\frac{1}{2}MR^2\\right)\\left(\\frac{v_0}{R}\\right)^2 = \\frac{3}{4}Mv_0^2',
    explanation:
      'At the same launch speed $v_0$, the spinning cylinder brings $50\\%$ MORE total kinetic energy into the ramp, so it climbs $1.5\\times$ higher than the block!',
    trapNote:
      'Downhill from the same height, the block wins; UPHILL from the same speed, the rolling object climbs higher!',
  },
  {
    id: 'S049',
    round: 1,
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Rotational Energy Fraction',
    prompt:
      'A uniform solid disk ($I = \\frac{1}{2}MR^2$) of mass $M = 3.0\\text{ kg}$ rolls without slipping along a level floor at translational speed $v = 4.0\\text{ m s}^{-1}$.',
    question: 'Which ratio gives the exact fraction of the disk’s **total** kinetic energy that is rotational?',
    options: [
      '$\\frac{E_{k,\\text{rot}}}{E_{k,\\text{trans}}} = \\frac{\\frac{1}{4}Mv^2}{\\frac{1}{2}Mv^2} = \\frac{1}{2}$',
      '$\\frac{E_{k,\\text{rot}}}{E_{k,\\text{tot}}} = \\frac{\\frac{1}{4}Mv^2}{\\frac{1}{2}Mv^2 + \\frac{1}{4}Mv^2} = \\frac{1}{3}$',
      '$\\frac{E_{k,\\text{rot}}}{E_{k,\\text{tot}}} = \\frac{1}{4}$',
      '$\\frac{E_{k,\\text{rot}}}{E_{k,\\text{tot}}} = \\frac{2}{3}$',
    ],
    correctIndex: 1,
    hint: 'Put TOTAL kinetic energy ($E_{k,\\text{trans}} + E_{k,\\text{rot}} = \\frac{3}{4}Mv^2$) in the denominator!',
    formulaUsed: '\\frac{E_{k,\\text{rot}}}{E_{k,\\text{tot}}} = \\frac{\\frac{1}{4}Mv^2}{\\frac{3}{4}Mv^2} = \\frac{1}{3}',
    explanation:
      'Translational energy is $2/3$ of the total ($\\frac{2}{4}Mv^2$) and rotational energy is $1/3$ of the total ($\\frac{1}{4}Mv^2$).',
    trapNote:
      'Dividing $\\frac{1}{4}$ by $\\frac{1}{2}$ gives $1/2$, which compares rotation to translation rather than to TOTAL kinetic energy.',
  },
  {
    id: 'S050',
    round: 1,
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Parallel Springs Bumper',
    prompt:
      'A rolling cart of total mass $2m$ starts from rest at vertical height $h$, rolls down a ramp, and compresses **two identical side-by-side (parallel) springs**, each of spring constant $k$, by the same maximum distance $x_m$.',
    question: 'Which energy conservation equation correctly finds the maximum compression $x_m$?',
    options: [
      '$2mgh = \\frac{1}{2}k x_m^2 \\implies x_m = 2\\sqrt{\\frac{mgh}{k}}$',
      '$2mgh = \\frac{1}{2}\\left(\\frac{k}{2}\\right)x_m^2 \\implies x_m = 2\\sqrt{\\frac{2mgh}{k}}$',
      '$2mgh = 2\\left(\\frac{1}{2}k x_m^2\\right) = k x_m^2 \\implies x_m = \\sqrt{\\frac{2mgh}{k}}$',
      '$2mgh = 2 k x_m \\implies x_m = \\frac{mgh}{k}$',
    ],
    correctIndex: 2,
    hint: 'Two parallel springs compressed together by $x_m$ EACH store $\\frac{1}{2}kx_m^2$ of elastic energy ($k_{\\text{eff}} = 2k$).',
    formulaUsed: '2mgh = \\frac{1}{2}k x_m^2 + \\frac{1}{2}k x_m^2 = k x_m^2 \\implies x_m = \\sqrt{\\frac{2mgh}{k}}',
    explanation:
      'Two parallel springs double the restoring stiffness, cutting the compression distance by $1/\\sqrt{2}$ compared to a single spring.',
    trapNote:
      'Using $k/2$ confuses parallel springs ($k_{\\text{eff}} = 2k$) with springs connected end-to-end in series!',
  },
];
