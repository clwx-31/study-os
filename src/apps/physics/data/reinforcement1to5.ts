import { IBTopicId } from '../types';
import type { StepVisualKind } from '../components/StepVisuals';

export interface ReinforcementStep {
  title: string;
  explanation: string;
  formula?: string;
  equation?: string;
  equations?: string[];
  visual?: StepVisualKind;
}

export interface ReinforcementProblem {
  id: string; // e.g. '1A', '1B'
  parentId: number; // 1..10
  parentTitle: string;
  variantLabel: 'Variant A' | 'Variant B';
  title: string;
  ibTopics: IBTopicId[];
  whatsDifferent: string;
  statement: string;
  given: string[];
  questions: string[];
  hint: string;
  steps: ReinforcementStep[];
  finalAnswers: string[];
}

export const REINFORCEMENT_1_TO_5: ReinforcementProblem[] = [
  // =========================================================================
  // PARENT 1: BALLISTIC PENDULUM & VISCOUS DART
  // =========================================================================
  {
    id: '1A',
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    variantLabel: 'Variant A',
    title: 'Clay Wad $90^\\circ$ Pendulum Swing & Fixed-Gel Stopping Depth',
    ibTopics: ['A.1', 'A.2', 'A.3'],
    whatsDifferent:
      'Instead of finding $v_0$ from a measured angle, you work backward from $\\theta_{\\max} = 90^\\circ$, compute the exact percentage of energy lost in impact, find bottom tension numerically, and fire the same wad into a fixed viscous gel block ($F = -bv$).',
    statement:
      'A $0.040\\text{ kg}$ lump of soft clay is fired horizontally at a stationary $0.36\\text{ kg}$ metal sphere hanging from a $1.20\\text{ m}$ light string. The clay sticks to the sphere on impact. In part (d), the same clay wad is fired at that speed $v_0$ into a fixed block of ballistic gel that exerts a linear drag force $F = -bv$ with $b = 4.0\\text{ kg s}^{-1}$.',
    given: [
      'Clay mass $m = 0.040\\text{ kg}$; hanging sphere mass $M = 0.36\\text{ kg}$ ($m+M = 0.40\\text{ kg}$)',
      'String length $\\ell = 1.20\\text{ m}$; target swing angle $\\theta_{\\max} = 90^\\circ$',
      'Part (d) fixed gel drag coefficient $b = 4.0\\text{ kg s}^{-1}$; $g = 9.8\\text{ m s}^{-2}$',
    ],
    questions: [
      '(a) Calculate the minimum initial clay speed $v_0$ so that the string swings all the way to horizontal ($\\theta_{\\max} = 90^\\circ$).',
      '(b) Determine the percentage of the clay’s initial kinetic energy dissipated as heat during the impact.',
      '(c) Calculate the tension $T$ in the string at the lowest point just after impact.',
      '(d) Calculate the maximum penetration distance $x_{\\max}$ if the clay enters the fixed gel block ($F = -bv$) at speed $v_0$.',
    ],
    hint: 'Work backward from the horizontal position ($h = \\ell$): use energy conservation for $v_f$, momentum conservation for $v_0$, circular motion for $T$, and Impulse–Momentum with $F_{\\text{avg}} = -b\\,v_{\\text{avg}}$ ($-b\\,\\Delta x = m\\,\\Delta v$) for part (d).',
    steps: [
      {
        title: '(a) Stage 2 First (Working Backward): Find Required Post-Impact Speed $v_f$',
        explanation:
          'To swing up to horizontal ($\\theta_{\\max} = 90^\\circ$), first find the vertical height gain $h = \\ell(1 - \\cos\\theta_{\\max}) = 1.20(1 - 0) = 1.20\\text{ m}$. During the smooth swing, mechanical energy is conserved ($E_{k,\\text{bottom}} = \\Delta E_{p,\\text{top}}$). Notice the combined mass $(m+M)$ cancels out before substituting:',
        formula:
          'h = \\ell(1 - \\cos\\theta_{\\max}), \\qquad \\frac{1}{2}(m+M)v_f^2 = (m+M)gh \\implies v_f = \\sqrt{2gh}',
        visual: 'p1-swing-geometry',
        equations: [
          'h = 1.20(1 - \\cos 90^\\circ) = 1.20\\text{ m}',
          'v_f = \\sqrt{2(9.8)(1.20)} = \\sqrt{23.52} = 4.850\\text{ m s}^{-1}',
        ],
      },
      {
        title: '(a) Stage 1: Recover Launch Speed $v_0$ via Conservation of Momentum',
        explanation:
          'Across the sticky (completely inelastic) impact, horizontal momentum is conserved while mechanical energy is NOT. Identify $m = 0.040\\text{ kg}$, $M = 0.36\\text{ kg}$ ($m+M = 0.40\\text{ kg}$), $u_2 = 0$, and $v_f = 4.850\\text{ m s}^{-1}$, then solve for $v_0$:',
        formula: 'm u_1 + M u_2 = (m + M) v_f \\implies v_0 = \\frac{m + M}{m}\\,v_f',
        visual: 'p1-collision',
        equations: [
          'v_0 = \\frac{0.040 + 0.36}{0.040}\\,(4.850) = \\frac{0.40}{0.040}\\,(4.850)',
          'v_0 = (10)(4.850) = 48.5\\text{ m s}^{-1}',
        ],
      },
      {
        title: '(b) Calculate Initial vs. Post-Impact Kinetic Energy & Percentage Lost',
        explanation:
          'Compute kinetic energy just before impact ($E_{k,i}$) and immediately after sticking ($E_{k,f}$), then express the energy drop as a percentage of $E_{k,i}$:',
        formula:
          'E_k = \\frac{1}{2} m v^2, \\qquad \\%\\text{ lost} = \\frac{E_{k,i} - E_{k,f}}{E_{k,i}} \\times 100\\%',
        equations: [
          'E_{k,i} = \\frac{1}{2}(0.040)(48.50)^2 = (0.020)(2352) = 47.04\\text{ J}',
          'E_{k,f} = \\frac{1}{2}(0.40)(4.850)^2 = (0.20)(23.52) = 4.704\\text{ J}',
          '\\%\\text{ lost} = \\frac{47.04 - 4.704}{47.04} \\times 100\\% = \\frac{42.34}{47.04} \\times 100\\% = 90\\%',
        ],
      },
      {
        title: '(c) Bottom-of-Swing Tension via Circular Motion',
        explanation:
          'At the lowest point, upward tension $T$ must both support the combined weight $(m+M)g$ AND supply the upward centripetal force $\\frac{(m+M)v_f^2}{\\ell}$:',
        formula:
          'T - (m + M)g = \\frac{(m + M)v_f^2}{\\ell} \\implies T = (m + M)g + \\frac{(m + M)v_f^2}{\\ell}',
        visual: 'p1-bottom-fbd',
        equations: [
          'T = (0.40)(9.8) + \\frac{(0.40)(23.52)}{1.20}',
          'T = 3.92\\text{ N} + 7.84\\text{ N} = 11.76\\text{ N} \\approx 11.8\\text{ N}',
        ],
      },
      {
        title: '(d) Fixed-Gel Penetration Depth via Impulse–Momentum & Average Speed',
        explanation:
          'Because linear drag $F = -bv$ is directly proportional to velocity at every instant, the average drag force is $F_{\\text{avg}} = -b\\,v_{\\text{avg}}$. Apply Impulse–Momentum $F_{\\text{avg}}\\,\\Delta t = m(v_f - v_i)$ and substitute $v_{\\text{avg}}\\,\\Delta t = x_{\\max}$ with $v_i = v_0$ and $v_f = 0$:',
        formula: '(-b\\,v_{\\text{avg}})\\Delta t = m(0 - v_0) \\implies -b\\,x_{\\max} = -m v_0 \\implies x_{\\max} = \\frac{m v_0}{b}',
        visual: 'p2-linear-drag',
        equations: [
          'x_{\\max} = \\frac{(0.040\\text{ kg})(48.5\\text{ m s}^{-1})}{4.0\\text{ kg s}^{-1}} = \\frac{1.94}{4.0} = 0.485\\text{ m}',
        ],
      },
    ],
    finalAnswers: [
      '(a)\\; v_0 = 48.5\\text{ m s}^{-1}',
      '(b)\\; 90\\%\\text{ of initial } E_k \\text{ dissipated}',
      '(c)\\; T = 11.8\\text{ N}',
      '(d)\\; x_{\\max} = 0.485\\text{ m}',
    ],
  },
  {
    id: '1B',
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    variantLabel: 'Variant B',
    title: 'Pass-Through Projectile & Partial Linear-Drag Braking',
    ibTopics: ['A.1', 'A.2', 'A.3'],
    whatsDifferent:
      'The projectile passes completely THROUGH the wooden block (keeping its exit momentum in $p_{\\text{after}}$), and then in part (d) slows between TWO nonzero speeds in a viscous trough ($F = -bv$)!',
    statement:
      'A $0.015\\text{ kg}$ projectile moving horizontally at $420\\text{ m s}^{-1}$ passes completely through a stationary $1.50\\text{ kg}$ wooden block hanging from a $1.60\\text{ m}$ cord and emerges horizontally at $120\\text{ m s}^{-1}$. After exiting, the projectile enters a long viscous braking trough exerting $F = -bv$ ($b = 0.60\\text{ kg s}^{-1}$).',
    given: [
      'Projectile mass $m = 0.015\\text{ kg}$, entry speed $u_b = 420\\text{ m s}^{-1}$, exit speed $v_b = 120\\text{ m s}^{-1}$',
      'Hanging block mass $M = 1.50\\text{ kg}$, cord length $\\ell = 1.60\\text{ m}$',
      'Part (d) viscous trough drag coefficient $b = 0.60\\text{ kg s}^{-1}$',
    ],
    questions: [
      '(a) Find the speed $v_{\\text{block}}$ of the wooden block immediately after the projectile exits.',
      '(b) Determine the maximum angle $\\theta_{\\max}$ reached by the cord.',
      '(c) Calculate the cord tension $T$ immediately after the projectile exits.',
      '(d) Calculate the distance $\\Delta x$ the exiting projectile travels inside the viscous trough while slowing from $120\\text{ m s}^{-1}$ down to $40\\text{ m s}^{-1}$.',
    ],
    hint: 'Write full two-body momentum conservation $m u_b = m v_b + M v_{\\text{block}}$ (only mass $M$ swings!). For part (d), apply Impulse–Momentum with $F_{\\text{avg}} = -b\\,v_{\\text{avg}}$ to get $-b\\,\\Delta x = m(v_2 - v_1)$.',
    steps: [
      {
        title: '(a) Two-Body Conservation of Horizontal Momentum (Pass-Through)',
        explanation:
          'Because the projectile exits instead of sticking, BOTH bodies keep separate velocities after impact! Keep the exiting projectile term $m v_b$ on the right-hand side, rearrange for $v_{\\text{block}}$, and substitute $m = 0.015\\text{ kg}$, $u_b = 420\\text{ m s}^{-1}$, $v_b = 120\\text{ m s}^{-1}$, $M = 1.50\\text{ kg}$:',
        formula:
          'm u_b + M(0) = m v_b + M v_{\\text{block}} \\implies v_{\\text{block}} = \\frac{m(u_b - v_b)}{M}',
        visual: 'p1-passthrough',
        equations: [
          'v_{\\text{block}} = \\frac{(0.015)(420 - 120)}{1.50} = \\frac{(0.015)(300)}{1.50}',
          'v_{\\text{block}} = \\frac{4.50}{1.50} = 3.00\\text{ m s}^{-1}',
        ],
      },
      {
        title: '(b) Find Maximum Vertical Rise $h$ Using Energy Conservation on the Block',
        explanation:
          'After the projectile exits, ONLY the block of mass $M$ swings upward. Set its kinetic energy equal to its gravitational potential energy gain, cancel $M$, and solve for $h$:',
        formula: '\\frac{1}{2} M v_{\\text{block}}^2 = M g h \\implies h = \\frac{v_{\\text{block}}^2}{2g}',
        equations: [
          'h = \\frac{(3.00)^2}{2(9.8)} = \\frac{9.00}{19.6} = 0.4592\\text{ m}',
        ],
      },
      {
        title: '(b) Convert Vertical Rise $h$ into Swing Angle $\\theta_{\\max}$',
        explanation:
          'Use the pendulum triangle relation $h = \\ell(1 - \\cos\\theta_{\\max})$, isolate $\\cos\\theta_{\\max}$, and take $\\arccos$:',
        formula: 'h = \\ell(1 - \\cos\\theta_{\\max}) \\implies \\cos\\theta_{\\max} = 1 - \\frac{h}{\\ell}',
        visual: 'p1-swing-geometry',
        equations: [
          '\\cos\\theta_{\\max} = 1 - \\frac{0.4592}{1.60} = 1 - 0.2870 = 0.7130',
          '\\theta_{\\max} = \\arccos(0.7130) = 44.5^\\circ',
        ],
      },
      {
        title: '(c) Cord Tension at the Bottom Immediately After Exit',
        explanation:
          'Apply circular motion at the lowest point using ONLY the swinging block’s mass $M = 1.50\\text{ kg}$ (do not add $m$!):',
        formula: 'T - M g = \\frac{M v_{\\text{block}}^2}{\\ell} \\implies T = M\\left(g + \\frac{v_{\\text{block}}^2}{\\ell}\\right)',
        visual: 'p1-bottom-fbd',
        equations: [
          'T = 1.50\\left(9.8 + \\frac{3.00^2}{1.60}\\right) = 1.50(9.8 + 5.625)',
          'T = 1.50(15.425) = 23.14\\text{ N} \\approx 23.1\\text{ N}',
        ],
      },
      {
        title: '(d) Partial Slowing Distance in Viscous Trough ($v_1 = 120 \\to v_2 = 40\\text{ m s}^{-1}$)',
        explanation:
          'With linear drag $F = -bv$, the average drag force is $F_{\\text{avg}} = -b\\,v_{\\text{avg}}$. Apply Impulse–Momentum $F_{\\text{avg}}\\,\\Delta t = m(v_2 - v_1)$ and substitute $v_{\\text{avg}}\\,\\Delta t = \\Delta x$ between $v_1 = 120\\text{ m s}^{-1}$ and $v_2 = 40\\text{ m s}^{-1}$:',
        formula: '(-b\\,v_{\\text{avg}})\\Delta t = m(v_2 - v_1) \\implies -b\\,\\Delta x = m(v_2 - v_1) \\implies \\Delta x = \\frac{m(v_1 - v_2)}{b}',
        visual: 'p2-linear-drag',
        equations: [
          '\\Delta x = \\frac{(0.015)(120 - 40)}{0.60} = \\frac{(0.015)(80)}{0.60}',
          '\\Delta x = \\frac{1.20}{0.60} = 2.00\\text{ m}',
        ],
      },
    ],
    finalAnswers: [
      '(a)\\; v_{\\text{block}} = 3.00\\text{ m s}^{-1}',
      '(b)\\; \\theta_{\\max} = 44.5^\\circ',
      '(c)\\; T = 23.1\\text{ N}',
      '(d)\\; \\Delta x = 2.00\\text{ m}',
    ],
  },

  // =========================================================================
  // PARENT 2: PLANET TUNNEL & UNIFORM SPHERE GRAVITY
  // =========================================================================
  {
    id: '2A',
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    variantLabel: 'Variant A',
    title: 'Planet Tunnel Drop: Enclosed Mass, Work & Speed at the Center',
    ibTopics: ['A.3', 'D.1'],
    whatsDifferent:
      'Applies Problem 2’s linear interior force law $F(r) = -F_R(r/R)$ to a real probe dropped from the surface down a diametric tunnel—using the triangle area under $F(r)$ to compute its exact speed through the center!',
    statement:
      'A spherical, nonrotating planet of uniform mass density has radius $R = 4.0 \\times 10^6\\text{ m}$ and surface gravitational field strength $g_0 = 6.4\\text{ m s}^{-2}$. A $50\\text{ kg}$ probe is released from rest at the surface ($r = R$) and falls freely down a narrow, evacuated diametric tunnel through the planet’s center.',
    given: [
      'Uniform planet radius $R = 4.0 \\times 10^6\\text{ m}$, surface gravity $g_0 = 6.4\\text{ m s}^{-2}$',
      'Probe mass $m = 50\\text{ kg}$, released from rest ($u = 0$) at $r = R$',
      'Inside the uniform sphere ($0 \\le r \\le R$): $|F(r)| = F_R\\left(\\frac{r}{R}\\right)$ with $F_R = m g_0$',
    ],
    questions: [
      '(a) Find the percentage of the planet’s total mass enclosed inside $r = 0.50R$, and calculate the gravitational force on the probe at $r = 0.50R$.',
      '(b) Using the area under the linear $|F(r)|$ graph from $r = R$ to $r = 0$, calculate the total work $W$ done by gravity on the probe as it falls to the center.',
      '(c) Calculate the probe’s maximum speed $v_{\\max}$ as it passes through the center of the planet.',
    ],
    hint: 'Enclosed mass scales as $(r/R)^3$, while interior force scales linearly as $r/R$. Because $|F(r)|$ is a straight line from $0$ to $F_R$, the work done from $0$ to $R$ is simply the area of a triangle: $\\frac{1}{2} F_R R$!',
    steps: [
      {
        title: '(a) Enclosed Mass Fraction $(r/R)^3$ and Interior Force at $r = 0.50R$',
        explanation:
          'Volume of a sphere scales as $r^3$, so enclosed mass at half-radius is only $(0.50)^3 = 12.5\\%$. Meanwhile, gravitational force inside a uniform sphere scales linearly with $r$ because $r^3 / r^2 = r$:',
        formula: '\\frac{M_{\\text{enc}}}{M} = \\left(\\frac{r}{R}\\right)^3, \\qquad |F(r)| = m g_0\\left(\\frac{r}{R}\\right)',
        visual: 'p2-shell-sphere',
        equations: [
          '\\frac{M_{\\text{enc}}}{M} = (0.50)^3 = 0.125 = 12.5\\%',
          'F_R = m g_0 = (50\\text{ kg})(6.4\\text{ m s}^{-2}) = 320\\text{ N}',
          '|F(0.50R)| = (320\\text{ N})(0.50) = 160\\text{ N}\\text{ toward center}',
        ],
      },
      {
        title: '(b) Work Done by Gravity from Surface to Center (Triangle Area Under $F$–$r$)',
        explanation:
          'Because the inward force varies linearly from $F_R = 320\\text{ N}$ at $r = R$ down to $0$ at $r = 0$, the work done is the geometric triangle area under the $|F(r)|$ graph:',
        formula: 'W = \\text{Area}_{\\triangle} = \\frac{1}{2}\\times\\text{base}\\times\\text{height} = \\frac{1}{2} F_R R',
        visual: 'p2-twin-gravity',
        equations: [
          'W = \\frac{1}{2}(320\\text{ N})(4.0 \\times 10^6\\text{ m})',
          'W = (160)(4.0 \\times 10^6) = 6.40 \\times 10^8\\text{ J}',
        ],
      },
      {
        title: '(c) Maximum Speed at the Center via the Work–Energy Theorem',
        explanation:
          'All $6.40 \\times 10^8\\text{ J}$ of gravitational work converts into kinetic energy at the center (notice symbolically $v_{\\max} = \\sqrt{g_0 R}$, independent of probe mass $m$!):',
        formula: 'W = \\Delta E_k = \\frac{1}{2}m v_{\\max}^2 \\implies v_{\\max} = \\sqrt{\\frac{2W}{m}} = \\sqrt{g_0 R}',
        equations: [
          'v_{\\max} = \\sqrt{\\frac{2(6.40 \\times 10^8\\text{ J})}{50\\text{ kg}}} = \\sqrt{2.56 \\times 10^7\\text{ m}^2\\text{ s}^{-2}}',
          'v_{\\max} = 5.06 \\times 10^3\\text{ m s}^{-1}',
        ],
      },
    ],
    finalAnswers: [
      '(a)\\; M_{\\text{enc}} = 12.5\\%\\,M, \\quad |F(0.50R)| = 160\\text{ N}',
      '(b)\\; W = 6.40 \\times 10^8\\text{ J}',
      '(c)\\; v_{\\max} = 5.06 \\times 10^3\\text{ m s}^{-1}',
    ],
  },
  {
    id: '2B',
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    variantLabel: 'Variant B',
    title: 'Asteroid Mine Shaft & Twin-Location Gravity Puzzle',
    ibTopics: ['D.1'],
    whatsDifferent:
      'Tests the depth-vs-radius trap ($r = R - d$) and challenges you to find TWO different radii (one inside the asteroid, one outside) that share the exact same gravitational field strength!',
    statement:
      'A spherical asteroid of uniform density $\\rho$ and radius $R$ has a surface gravitational field strength $g_0 = 2.4\\text{ m s}^{-2}$ at $r = R$.',
    given: [
      'Uniform spherical asteroid of radius $R$ with surface gravity $g(R) = g_0 = 2.4\\text{ m s}^{-2}$',
      'Inside ($r < R$): $g(r) = g_0\\left(\\frac{r}{R}\\right)$; Outside ($r \\ge R$): $g(r) = g_0\\left(\\frac{R}{r}\\right)^2$',
    ],
    questions: [
      '(a) Find the gravitational field strength inside a vertical mine shaft at a **depth** of $0.25R$ below the surface.',
      '(b) Find the gravitational field strength at an **altitude** of $R$ above the surface.',
      '(c) Find the **two** distances from the asteroid’s center where $g = 0.60\\text{ m s}^{-2}$.',
    ],
    hint: 'Depth $0.25R$ below the surface is $r = 0.75R$ from the center; altitude $R$ above the surface is $r = 2R$ from the center!',
    steps: [
      {
        title: '(a) Convert Depth Below Surface to Center Radius $r$, Then Apply Linear Interior Law',
        explanation:
          'Watch the depth trap! Radius $r$ is always measured from the **center** of the asteroid. A depth $d = 0.25R$ below the surface sits at $r = R - 0.25R = 0.75R$. Inside a uniform sphere, only the enclosed inner sphere pulls on you, so $g(r)$ scales linearly with $r$:',
        formula: 'r = R - d \\qquad \\text{and} \\qquad g_{\\text{inside}}(r) = g_0\\left(\\frac{r}{R}\\right)',
        visual: 'p2-shell-sphere',
        equations: [
          'r = R - 0.25R = 0.75R',
          'g(0.75R) = (2.4\\text{ m s}^{-2})\\left(\\frac{0.75R}{R}\\right) = (2.4)(0.75) = 1.8\\text{ m s}^{-2}',
        ],
      },
      {
        title: '(b) Convert Altitude Above Surface to Center Radius $r$, Then Apply Inverse-Square Law',
        explanation:
          'An altitude $h = R$ above the surface puts you at $r = R + R = 2R$ from the center. Outside the asteroid, apply IB SL inverse-square gravitation:',
        formula: 'r = R + h \\qquad \\text{and} \\qquad g_{\\text{outside}}(r) = g_0\\left(\\frac{R}{r}\\right)^2',
        equations: [
          'r = R + R = 2R',
          'g(2R) = (2.4\\text{ m s}^{-2})\\left(\\frac{R}{2R}\\right)^2 = (2.4)\\left(\\frac{1}{4}\\right) = 0.60\\text{ m s}^{-2}',
        ],
      },
      {
        title: '(c) Solve Both Branches of $g(r)$ to Find the Twin Locations Where $g = 0.60\\text{ m s}^{-2}$',
        explanation:
          'Notice $0.60\\text{ m s}^{-2} = \\frac{0.60}{2.4}g_0 = \\frac{1}{4}g_0$. Draw a horizontal line at $\\frac{1}{4}g_0$ across the $g(r)$ curve: it hits once on the rising straight line inside ($r_1 < R$) and once on the falling $1/r^2$ curve outside ($r_2 > R$):',
        formula: '\\frac{r_1}{R} = \\frac{g}{g_0} \\quad (r_1 < R) \\qquad \\text{and} \\qquad \\left(\\frac{R}{r_2}\\right)^2 = \\frac{g}{g_0} \\quad (r_2 > R)',
        visual: 'p2-twin-gravity',
        equations: [
          '\\text{Inside: } \\frac{r_1}{R} = \\frac{0.60}{2.4} = \\frac{1}{4} \\implies r_1 = 0.25R',
          '\\text{Outside: } \\left(\\frac{R}{r_2}\\right)^2 = \\frac{1}{4} \\implies \\frac{R}{r_2} = \\frac{1}{2} \\implies r_2 = 2.0R',
        ],
      },
    ],
    finalAnswers: [
      '(a)\\; g = 1.8\\text{ m s}^{-2}',
      '(b)\\; g = 0.60\\text{ m s}^{-2}',
      '(c)\\; r_1 = 0.25R \\text{ (inside) and } r_2 = 2.0R \\text{ (outside)}',
    ],
  },

  // =========================================================================
  // PARENT 3: QUADRATIC AIR DRAG
  // =========================================================================
  {
    id: '3A',
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    variantLabel: 'Variant A',
    title: 'Skydiver Opening a Parachute (Instant Upward Acceleration)',
    ibTopics: ['A.2'],
    whatsDifferent:
      'Instead of starting from rest ($v < v_t$), the skydiver suddenly enters a regime where $v > v_{t2}$—causing upward drag to exceed weight so net acceleration points UPWARD!',
    statement:
      'An $80\\text{ kg}$ skydiver falls steadily at a terminal speed of $v_{t1} = 45\\text{ m s}^{-1}$ in a spread-eagle posture ($F_d = b_1 v^2$). She then deploys her parachute, which increases her quadratic drag coefficient by a factor of $9$ ($b_2 = 9 b_1$).',
    given: [
      'Skydiver mass $m = 80\\text{ kg}$; initial terminal speed $v_{t1} = 45\\text{ m s}^{-1}$',
      'After chute deploys: $b_2 = 9 b_1$',
    ],
    questions: [
      '(a) Calculate her new terminal speed $v_{t2}$ once the parachute is open.',
      '(b) Determine the magnitude and direction of her acceleration the instant the parachute fully opens (while her speed is still $45\\text{ m s}^{-1}$).',
    ],
    hint: 'Use $b_1 v_{t1}^2 = mg$. The instant $b$ jumps to $9 b_1$, drag jumps to $9 mg$ upward while weight is still $mg$ downward!',
    steps: [
      {
        title: '(a) Compare Old and New Terminal Speeds Using $v_t = \\sqrt{mg/b}$',
        explanation:
          'At terminal speed, quadratic drag balances weight ($bv_t^2 = mg$). Write the ratio of new terminal speed $v_{t2}$ to old terminal speed $v_{t1}$ and substitute $b_2 = 9 b_1$:',
        formula: 'b v_t^2 = m g \\implies v_t = \\sqrt{\\frac{mg}{b}} \\implies \\frac{v_{t2}}{v_{t1}} = \\sqrt{\\frac{b_1}{b_2}}',
        equations: [
          '\\frac{v_{t2}}{v_{t1}} = \\sqrt{\\frac{b_1}{9 b_1}} = \\sqrt{\\frac{1}{9}} = \\frac{1}{3}',
          'v_{t2} = \\frac{1}{3}(45\\text{ m s}^{-1}) = 15\\text{ m s}^{-1}',
        ],
      },
      {
        title: '(b) Find Instantaneous Upward Drag Force and Acceleration at Chute Opening',
        explanation:
          'Just before opening, she was at terminal speed $v_{t1}$, so $b_1 v_{t1}^2 = mg$. The instant the chute opens, her speed is still $v_{t1} = 45\\text{ m s}^{-1}$ while $b$ jumps to $9b_1$—making upward drag $F_d = 9(b_1 v_{t1}^2) = 9mg$! Take **upward as positive** and apply Newton’s Second Law:',
        formula: 'F_{\\text{net, up}} = F_d - m g = m a \\qquad \\text{with } F_d = b_2 v_{t1}^2',
        visual: 'p3-parachute-shock',
        equations: [
          'F_d = (9 b_1) v_{t1}^2 = 9(b_1 v_{t1}^2) = 9mg',
          'm a = 9mg - mg = 8mg \\implies a = 8g',
          'a = 8(9.8\\text{ m s}^{-2}) = 78.4\\text{ m s}^{-2}\\text{ upward}',
        ],
      },
    ],
    finalAnswers: [
      '(a)\\; v_{t2} = 15\\text{ m s}^{-1}',
      '(b)\\; a = 78.4\\text{ m s}^{-2}\\text{ upward } (8g)',
    ],
  },
  {
    id: '3B',
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    variantLabel: 'Variant B',
    title: 'Hailstone Drag Coefficient & Thermal Energy Loss',
    ibTopics: ['A.2', 'A.3'],
    whatsDifferent:
      'Gives numeric mass, height, and terminal speed so you solve backward for $b$ (with proper SI units), compute acceleration at half terminal speed, and quantify joules lost to air.',
    statement:
      'A spherical hailstone of mass $0.025\\text{ kg}$ drops from rest from a storm cloud at height $h = 400\\text{ m}$ and reaches its terminal speed $v_t = 22\\text{ m s}^{-1}$ well before striking the ground.',
    given: [
      'Mass $m = 0.025\\text{ kg}$, drop height $h = 400\\text{ m}$, terminal speed $v_t = 22\\text{ m s}^{-1}$',
      'Quadratic drag law $F_d = bv^2$, $g = 9.8\\text{ m s}^{-2}$',
    ],
    questions: [
      '(a) Calculate the drag coefficient $b$ including its SI units.',
      '(b) Determine the hailstone’s downward acceleration when its speed is $11\\text{ m s}^{-1}$.',
      '(c) Calculate the total thermal energy dissipated to the air during the $400\\text{ m}$ fall.',
    ],
    hint: 'At terminal speed $bv_t^2 = mg$. For part (c), compare initial potential energy $mgh$ with final kinetic energy $\\frac{1}{2}mv_t^2$.',
    steps: [
      {
        title: '(a) Solve for Drag Coefficient $b$ (and Deduce SI Units) at Terminal Speed',
        explanation:
          'At terminal speed $v_t = 22\\text{ m s}^{-1}$, net force is zero, so upward quadratic drag equals downward weight. Rearrange for $b$ before substituting $m = 0.025\\text{ kg}$ and $g = 9.8\\text{ m s}^{-2}$:',
        formula: 'F_{\\text{net}} = 0 \\implies b v_t^2 = m g \\implies b = \\frac{m g}{v_t^2}',
        visual: 'p3-fbd-falling',
        equations: [
          'b = \\frac{(0.025\\text{ kg})(9.8\\text{ m s}^{-2})}{(22\\text{ m s}^{-1})^2} = \\frac{0.245\\text{ N}}{484\\text{ m}^2\\text{ s}^{-2}}',
          'b = 5.06 \\times 10^{-4}\\text{ kg m}^{-1} \\quad \\left(\\text{since } \\frac{\\text{kg m s}^{-2}}{\\text{m}^2\\text{ s}^{-2}} = \\text{kg m}^{-1}\\right)',
        ],
      },
      {
        title: '(b) Downward Acceleration at $v = 11\\text{ m s}^{-1} = \\frac{1}{2}v_t$',
        explanation:
          'Apply Newton’s Second Law downward ($ma = mg - bv^2$), divide by $m$, and substitute $b/m = g/v_t^2$ to see how cleanly the speed ratio works:',
        formula: 'm a = m g - b v^2 \\implies a = g\\left(1 - \\frac{v^2}{v_t^2}\\right)',
        equations: [
          'a = 9.8\\left(1 - \\left(\\frac{11}{22}\\right)^2\\right) = 9.8\\left(1 - \\frac{1}{4}\\right)',
          'a = 9.8(0.75) = 7.35\\text{ m s}^{-2}\\text{ downward}',
        ],
      },
      {
        title: '(c) Total Thermal Energy Dissipated via Conservation of Energy',
        explanation:
          'Compare initial gravitational potential energy at $h = 400\\text{ m}$ with final kinetic energy at $v_t = 22\\text{ m s}^{-1}$—the difference went into heating the air:',
        formula: 'E_{p,\\text{top}} = E_{k,\\text{bottom}} + E_{\\text{diss}} \\implies E_{\\text{diss}} = mgh - \\frac{1}{2}m v_t^2',
        visual: 'p3-energy-bar',
        equations: [
          'E_{p,\\text{top}} = (0.025)(9.8)(400) = 98.0\\text{ J}',
          'E_{k,\\text{bottom}} = \\frac{1}{2}(0.025)(22)^2 = (0.0125)(484) = 6.05\\text{ J}',
          'E_{\\text{diss}} = 98.0 - 6.05 = 91.95\\text{ J} \\approx 92.0\\text{ J}',
        ],
      },
    ],
    finalAnswers: [
      '(a)\\; b = 5.06 \\times 10^{-4}\\text{ kg m}^{-1}',
      '(b)\\; a = 7.35\\text{ m s}^{-2}',
      '(c)\\; E_{\\text{diss}} = 92.0\\text{ J}',
    ],
  },

  // =========================================================================
  // PARENT 4: CART COLLISION SENSOR GRAPHS
  // =========================================================================
  {
    id: '4A',
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    variantLabel: 'Variant A',
    title: 'Trapezoidal Bumper Impulse & Rebound Prediction',
    ibTopics: ['A.2', 'A.3'],
    whatsDifferent:
      'Uses a TRAPEZOIDAL force–time graph instead of a triangle, and gives mass $m$ so you predict the signed rebound velocity and energy loss forward!',
    statement:
      'A $1.5\\text{ kg}$ dynamics cart moves toward a bumper at $u = +0.80\\text{ m s}^{-1}$. A force sensor records a trapezoidal contact force pulse opposing the motion: force rises linearly from $0$ to $30\\text{ N}$ in $0.02\\text{ s}$, stays constant at $30\\text{ N}$ for $0.04\\text{ s}$, and drops linearly back to $0$ in $0.02\\text{ s}$.',
    given: [
      'Cart mass $m = 1.5\\text{ kg}$, initial velocity $u = +0.80\\text{ m s}^{-1}$',
      'Trapezoidal opposing force pulse: total base $0.08\\text{ s}$, flat top $0.04\\text{ s}$, height $30\\text{ N}$',
    ],
    questions: [
      '(a) Calculate the magnitude of the impulse delivered by the bumper.',
      '(b) Determine the cart’s velocity $v$ (including direction/sign) after leaving the bumper.',
      '(c) Calculate the kinetic energy lost during the impact.',
    ],
    hint: 'Compute trapezoid area $J = \\frac{1}{2}(b_1 + b_2)h$, assign a NEGATIVE sign because the bumper pushes opposite to $+u$, then use $J = m(v - u)$.',
    steps: [
      {
        title: '(a) Compute Impulse Magnitude as the Trapezoid Area Under $F(t)$',
        explanation:
          'Impulse equals the area under the force–time graph. Here the pulse is a trapezoid with bottom base $b_1 = 0.02 + 0.04 + 0.02 = 0.08\\text{ s}$, flat top $b_2 = 0.04\\text{ s}$, and height $F_{\\max} = 30\\text{ N}$:',
        formula: '|J| = \\text{Area}_{\\text{trapezoid}} = \\frac{1}{2}(b_1 + b_2)\\,F_{\\max}',
        visual: 'p4-trapezoid-impulse',
        equations: [
          '|J| = \\frac{1}{2}(0.08\\text{ s} + 0.04\\text{ s})(30\\text{ N})',
          '|J| = \\frac{1}{2}(0.12)(30) = (0.06)(30) = 1.80\\text{ N s}',
        ],
      },
      {
        title: '(b) Predict Signed Rebound Velocity Using the Impulse–Momentum Theorem',
        explanation:
          'Because the bumper pushes **opposite** to the cart’s positive incoming velocity $u = +0.80\\text{ m s}^{-1}$, the signed impulse is **negative**: $J = -1.80\\text{ N s}$. Substitute into $J = m(v - u)$ and solve for $v$:',
        formula: 'J = \\Delta p = m(v - u) \\implies v = u + \\frac{J}{m}',
        visual: 'p4-rebound-vectors',
        equations: [
          '-1.80 = 1.5(v - 0.80) \\implies v - 0.80 = \\frac{-1.80}{1.5} = -1.20',
          'v = +0.80 - 1.20 = -0.40\\text{ m s}^{-1}\\text{ (rebounds backward)}',
        ],
      },
      {
        title: '(c) Calculate Kinetic Energy Lost in the Impact',
        explanation: 'Compute $E_{k,i}$ and $E_{k,f}$ separately using $m = 1.5\\text{ kg}$, then subtract:',
        formula: 'E_k = \\frac{1}{2}m v^2, \\qquad E_{\\text{lost}} = E_{k,i} - E_{k,f}',
        equations: [
          'E_{k,i} = \\frac{1}{2}(1.5)(0.80)^2 = (0.75)(0.64) = 0.48\\text{ J}',
          'E_{k,f} = \\frac{1}{2}(1.5)(-0.40)^2 = (0.75)(0.16) = 0.12\\text{ J}',
          'E_{\\text{lost}} = 0.48 - 0.12 = 0.36\\text{ J}',
        ],
      },
    ],
    finalAnswers: [
      '(a)\\; |J| = 1.80\\text{ N s}',
      '(b)\\; v = -0.40\\text{ m s}^{-1}',
      '(c)\\; E_{\\text{lost}} = 0.36\\text{ J}',
    ],
  },
  {
    id: '4B',
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    variantLabel: 'Variant B',
    title: 'Golf Ball Tee Impact: Average vs. Peak Force',
    ibTopics: ['A.2'],
    whatsDifferent:
      'Focuses on a classic IB Paper 2 distinction: finding average force from $\\Delta p / \\Delta t$, then doubling it to find peak force $F_{\\max}$ for a triangular impact pulse!',
    statement:
      'A $0.046\\text{ kg}$ golf ball starts at rest on a tee and leaves the clubface at $65\\text{ m s}^{-1}$ after a contact time of $0.50\\text{ ms}$. Assume the contact force–time graph is a symmetric triangle.',
    given: [
      'Golf ball mass $m = 0.046\\text{ kg}$, $u = 0$, $v = 65\\text{ m s}^{-1}$',
      'Contact duration $\\Delta t = 0.50\\text{ ms} = 5.0 \\times 10^{-4}\\text{ s}$',
    ],
    questions: [
      '(a) Calculate the impulse delivered to the golf ball.',
      '(b) Determine the average force $F_{\\text{avg}}$ exerted by the clubface.',
      '(c) Determine the peak force $F_{\\max}$ at the top of the triangular force–time pulse.',
    ],
    hint: 'Watch the millisecond conversion! Remember that a triangle of area $J = \\frac{1}{2}F_{\\max}\\Delta t$ has peak height equal to TWICE its average height.',
    steps: [
      {
        title: '(a) Impulse Equals Change in Momentum ($J = \\Delta p$)',
        explanation:
          'Substitute $m = 0.046\\text{ kg}$, initial speed $u = 0$, and launch speed $v = 65\\text{ m s}^{-1}$ into the impulse–momentum theorem:',
        formula: 'J = \\Delta p = m(v - u)',
        equations: [
          'J = (0.046\\text{ kg})(65\\text{ m s}^{-1} - 0) = 2.99\\text{ N s}',
        ],
      },
      {
        title: '(b) Average Force $F_{\\text{avg}}$ (Convert Milliseconds to Seconds First!)',
        explanation:
          'First convert $\\Delta t = 0.50\\text{ ms} = 0.50 \\times 10^{-3}\\text{ s} = 5.0 \\times 10^{-4}\\text{ s}$, then divide impulse by contact time:',
        formula: 'J = F_{\\text{avg}}\\,\\Delta t \\implies F_{\\text{avg}} = \\frac{J}{\\Delta t}',
        equations: [
          'F_{\\text{avg}} = \\frac{2.99\\text{ N s}}{5.0 \\times 10^{-4}\\text{ s}} = 5.98 \\times 10^3\\text{ N} \\approx 6.0 \\times 10^3\\text{ N}',
        ],
      },
      {
        title: '(c) Peak Force $F_{\\max}$ of the Triangular Pulse',
        explanation:
          'A triangle of base $\\Delta t$ and height $F_{\\max}$ has area $\\frac{1}{2}F_{\\max}\\Delta t$. Setting this equal to $J = F_{\\text{avg}}\\Delta t$ shows that peak force is exactly **twice** the average force:',
        formula: 'J = \\frac{1}{2} F_{\\max}\\,\\Delta t \\implies F_{\\max} = \\frac{2J}{\\Delta t} = 2 F_{\\text{avg}}',
        visual: 'p4-triangle-impulse',
        equations: [
          'F_{\\max} = 2(5.98 \\times 10^3\\text{ N}) = 1.196 \\times 10^4\\text{ N} \\approx 1.2 \\times 10^4\\text{ N}',
        ],
      },
    ],
    finalAnswers: [
      '(a)\\; J = 2.99\\text{ N s}',
      '(b)\\; F_{\\text{avg}} = 6.0 \\times 10^3\\text{ N}',
      '(c)\\; F_{\\max} = 1.2 \\times 10^4\\text{ N}',
    ],
  },

  // =========================================================================
  // PARENT 5: ROLLING CART WITH 4 DISK TIRES & SPRING
  // =========================================================================
  {
    id: '5A',
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    variantLabel: 'Variant A',
    title: 'Solid Cylinder vs. Hollow Hoop Race into Springs',
    ibTopics: ['A.3'],
    whatsDifferent:
      'Compares two rolling shapes side-by-side to hammer home the key insight from P5: rotational inertia changes bottom speed, yet does NOT change maximum spring compression!',
    statement:
      'A solid cylinder ($I = \\frac{1}{2}MR^2$) and a hollow hoop ($I = MR^2$) of identical mass $M = 2.0\\text{ kg}$ are released from rest from the top of identical ramps of height $h = 1.50\\text{ m}$. Each rolls without slipping into an identical horizontal spring ($k = 400\\text{ N m}^{-1}$).',
    given: [
      'Equal masses $M = 2.0\\text{ kg}$, ramp height $h = 1.50\\text{ m}$, spring constant $k = 400\\text{ N m}^{-1}$',
      'Cylinder $I = \\frac{1}{2}MR^2$; Hoop $I = MR^2$; rolling condition $\\omega = v/R$',
    ],
    questions: [
      '(a) Calculate the translational speed of each object at the bottom of the ramp.',
      '(b) Calculate the maximum spring compression $x_{\\max}$ produced by each object and explain why they compare as they do.',
    ],
    hint: 'Write $Mgh = \\frac{1}{2}Mv^2 + \\frac{1}{2}I(v/R)^2$ for part (a), then compare total energy at the top with $\\frac{1}{2}kx_{\\max}^2$ at full stop for part (b).',
    steps: [
      {
        title: '(a) Solid Cylinder Speed at Bottom ($I = \\frac{1}{2}MR^2$)',
        explanation:
          'Write full rolling energy conservation first, substitute $I = \\frac{1}{2}MR^2$ and $\\omega = v/R$, cancel $M$ and $R^2$, then plug in $g = 9.8\\text{ m s}^{-2}$ and $h = 1.50\\text{ m}$:',
        formula: 'M g h = \\frac{1}{2}M v^2 + \\frac{1}{2} I \\omega^2 \\qquad \\text{with } \\omega = \\frac{v}{R}',
        visual: 'p5-rolling-energy',
        equations: [
          'M g h = \\frac{1}{2}M v^2 + \\frac{1}{2}\\left(\\frac{1}{2}M R^2\\right)\\left(\\frac{v}{R}\\right)^2 = \\frac{1}{2}M v^2 + \\frac{1}{4}M v^2 = \\frac{3}{4}M v^2',
          'v_{\\text{cyl}} = \\sqrt{\\frac{4}{3}g h} = \\sqrt{\\frac{4}{3}(9.8)(1.50)} = \\sqrt{19.6} = 4.43\\text{ m s}^{-1}',
        ],
      },
      {
        title: '(a) Hollow Hoop Speed at Bottom ($I = MR^2$)',
        explanation:
          'Repeat with $I = MR^2$. Because all of a hoop’s mass is on the rim, rotational energy equals translational energy ($50/50$ split), leaving it slower than the cylinder:',
        formula: 'M g h = \\frac{1}{2}M v^2 + \\frac{1}{2}(M R^2)\\left(\\frac{v}{R}\\right)^2 = M v^2',
        equations: [
          'g h = v_{\\text{hoop}}^2 \\implies v_{\\text{hoop}} = \\sqrt{g h}',
          'v_{\\text{hoop}} = \\sqrt{(9.8)(1.50)} = \\sqrt{14.7} = 3.83\\text{ m s}^{-1}',
        ],
      },
      {
        title: '(b) Maximum Spring Compression — Why Both Give the EXACT Same $x_{\\max}$!',
        explanation:
          'At maximum compression, BOTH objects come completely to rest ($v = 0$ AND $\\omega = 0$). All initial gravitational energy $Mgh = (2.0)(9.8)(1.50) = 29.4\\text{ J}$—translational AND rotational combined—empties into the spring:',
        formula: 'E_{p,\\text{top}} = E_{H,\\text{spring}} \\implies M g h = \\frac{1}{2}k x_{\\max}^2 \\implies x_{\\max} = \\sqrt{\\frac{2Mgh}{k}}',
        equations: [
          'x_{\\max} = \\sqrt{\\frac{2(2.0)(9.8)(1.50)}{400}} = \\sqrt{\\frac{58.8}{400}} = \\sqrt{0.147} = 0.383\\text{ m}',
        ],
      },
    ],
    finalAnswers: [
      '(a)\\; v_{\\text{cyl}} = 4.43\\text{ m s}^{-1}, \\quad v_{\\text{hoop}} = 3.83\\text{ m s}^{-1}',
      '(b)\\; \\text{Both compress the spring by } x_{\\max} = 0.383\\text{ m}',
    ],
  },
  {
    id: '5B',
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    variantLabel: 'Variant B',
    title: 'Spring-Launched Solid Sphere Rolling Up a Ramp',
    ibTopics: ['A.3'],
    whatsDifferent:
      'Reverses the entire energy flow of Problem 5: starts in a compressed spring, launches a rolling solid sphere ($I = \\frac{2}{5}MR^2$), and climbs a ramp!',
    statement:
      'A horizontal spring of constant $k = 320\\text{ N m}^{-1}$ is compressed by $0.25\\text{ m}$ and launches a $1.2\\text{ kg}$ solid sphere ($I = \\frac{2}{5}MR^2$) that rolls without slipping across a flat floor and then up an inclined ramp.',
    given: [
      'Spring constant $k = 320\\text{ N m}^{-1}$, compression $x = 0.25\\text{ m}$',
      'Solid sphere mass $M = 1.2\\text{ kg}$, $I = \\frac{2}{5}MR^2$, rolling without slipping ($\\omega = v/R$)',
    ],
    questions: [
      '(a) Calculate the sphere’s translational speed $v$ on the flat floor after leaving the spring.',
      '(b) Determine the maximum vertical height $h_{\\max}$ the sphere reaches on the ramp.',
    ],
    hint: 'Compute stored elastic energy $E_H = \\frac{1}{2}kx^2 = 10.0\\text{ J}$ first. On the flat floor, total kinetic energy is $\\frac{7}{10}Mv^2$; at the peak of the ramp, all $10.0\\text{ J}$ becomes $Mgh_{\\max}$.',
    steps: [
      {
        title: 'Step 1: Compute Initial Elastic Potential Energy Stored in the Spring',
        explanation:
          'Start with the IB SL elastic potential energy formula and plug in $k = 320\\text{ N m}^{-1}$ and $x = 0.25\\text{ m}$:',
        formula: 'E_H = \\frac{1}{2} k x^2',
        equations: [
          'E_H = \\frac{1}{2}(320)(0.25)^2 = (160)(0.0625) = 10.0\\text{ J}',
        ],
      },
      {
        title: '(a) Combine Translational and Rotational Kinetic Energy on the Flat Floor',
        explanation:
          'As the spring uncoils, all $10.0\\text{ J}$ splits into translational AND rotational kinetic energy of the solid sphere ($I = \\frac{2}{5}MR^2$, $\\omega = v/R$). Simplify the fraction before substituting $M = 1.2\\text{ kg}$:',
        formula: 'E_H = \\frac{1}{2}M v^2 + \\frac{1}{2} I \\omega^2 \\qquad \\text{with } I = \\frac{2}{5}MR^2,\\; \\omega = \\frac{v}{R}',
        visual: 'p5-rolling-energy',
        equations: [
          'E_H = \\frac{1}{2}M v^2 + \\frac{1}{2}\\left(\\frac{2}{5}M R^2\\right)\\left(\\frac{v}{R}\\right)^2 = \\frac{1}{2}M v^2 + \\frac{1}{5}M v^2 = \\frac{7}{10}M v^2',
          'v = \\sqrt{\\frac{10 E_H}{7 M}} = \\sqrt{\\frac{10(10.0)}{7(1.2)}} = \\sqrt{\\frac{100}{8.4}} = \\sqrt{11.90} = 3.45\\text{ m s}^{-1}',
        ],
      },
      {
        title: '(b) Find Maximum Vertical Height $h_{\\max}$ on the Ramp',
        explanation:
          'At the highest point on the ramp, BOTH translation and rotation stop ($v = 0, \\omega = 0$). So all $10.0\\text{ J}$ of original spring energy has converted cleanly into gravitational potential energy $M g h_{\\max}$:',
        formula: 'E_H = M g h_{\\max} \\implies h_{\\max} = \\frac{E_H}{M g}',
        equations: [
          'h_{\\max} = \\frac{10.0\\text{ J}}{(1.2\\text{ kg})(9.8\\text{ m s}^{-2})} = \\frac{10.0}{11.76} = 0.850\\text{ m}',
        ],
      },
    ],
    finalAnswers: [
      '(a)\\; v = 3.45\\text{ m s}^{-1}',
      '(b)\\; h_{\\max} = 0.850\\text{ m}',
    ],
  },
];
