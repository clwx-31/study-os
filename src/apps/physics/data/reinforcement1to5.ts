import { IBTopicId } from '../types';

export interface ReinforcementStep {
  title: string;
  explanation: string;
  equation?: string;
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
  // PARENT 1: BALLISTIC PENDULUM
  // =========================================================================
  {
    id: '1A',
    parentId: 1,
    parentTitle: 'Ballistic Pendulum',
    variantLabel: 'Variant A',
    title: 'Clay Wad Threshold for a $90^\\circ$ Swing',
    ibTopics: ['A.2', 'A.3'],
    whatsDifferent:
      'Instead of finding $v_0$ from a measured angle, you work backward from a target $\\theta_{\\max} = 90^\\circ$, compute the exact percentage of energy lost in the impact, and find bottom tension numerically.',
    statement:
      'A $0.040\\text{ kg}$ lump of soft clay is fired horizontally at a stationary $0.36\\text{ kg}$ metal sphere hanging from a $1.20\\text{ m}$ light string. The clay sticks to the sphere on impact.',
    given: [
      'Clay mass $m = 0.040\\text{ kg}$; hanging sphere mass $M = 0.36\\text{ kg}$ ($m+M = 0.40\\text{ kg}$)',
      'String length $\\ell = 1.20\\text{ m}$; target swing angle $\\theta_{\\max} = 90^\\circ$',
      'Gravitational field strength $g = 9.8\\text{ m s}^{-2}$',
    ],
    questions: [
      '(a) Calculate the minimum initial clay speed $v_0$ so that the string swings all the way to horizontal ($\\theta_{\\max} = 90^\\circ$).',
      '(b) Determine the percentage of the clay’s initial kinetic energy dissipated as heat during the impact.',
      '(c) Calculate the tension $T$ in the string at the lowest point just after impact.',
    ],
    hint: 'Work backward from the horizontal position ($h = \\ell$): use energy conservation to get post-impact speed $v_f$, then use momentum conservation to recover $v_0$.',
    steps: [
      {
        title: '(a) Find post-impact speed $v_f$ via energy conservation',
        explanation:
          'To reach $\\theta_{\\max} = 90^\\circ$, the combined mass must rise by $h = \\ell(1 - \\cos 90^\\circ) = \\ell = 1.20\\text{ m}$:',
        equation:
          '\\frac{1}{2}(m+M)v_f^2 = (m+M)g\\ell \\implies v_f = \\sqrt{2(9.8)(1.20)} = \\sqrt{23.52} \\approx 4.85\\text{ m s}^{-1}',
      },
      {
        title: '(a) Recover $v_0$ via conservation of horizontal momentum',
        explanation: 'Across the inelastic impact, $m v_0 = (m+M)v_f$:',
        equation:
          'v_0 = \\frac{m+M}{m}\\,v_f = \\frac{0.40}{0.040}(4.850) = 48.5\\text{ m s}^{-1}',
      },
      {
        title: '(b) Calculate fraction of kinetic energy lost during impact',
        explanation:
          'Compare kinetic energy just before ($\\frac{1}{2}mv_0^2 = 47.0\\text{ J}$) and just after ($\\frac{1}{2}(m+M)v_f^2 = 4.70\\text{ J}$):',
        equation:
          '\\text{Fraction lost} = 1 - \\frac{m}{m+M} = 1 - \\frac{0.040}{0.40} = 0.90 = 90\\%',
      },
      {
        title: '(c) Bottom-of-swing tension via circular motion',
        explanation: 'At the lowest point, $T - (m+M)g = \\frac{(m+M)v_f^2}{\\ell}$:',
        equation:
          'T = (0.40)(9.8) + \\frac{(0.40)(23.52)}{1.20} = 3.92 + 7.84 = 11.8\\text{ N}',
      },
    ],
    finalAnswers: [
      '(a)\\; v_0 = 48.5\\text{ m s}^{-1}',
      '(b)\\; 90\\%\\text{ of initial } E_k \\text{ dissipated}',
      '(c)\\; T = 11.8\\text{ N}',
    ],
  },
  {
    id: '1B',
    parentId: 1,
    parentTitle: 'Ballistic Pendulum',
    variantLabel: 'Variant B',
    title: 'Pass-Through Projectile (Does Not Embed!)',
    ibTopics: ['A.2', 'A.3'],
    whatsDifferent:
      'The projectile passes completely THROUGH the wooden block instead of embedding—so the mass of the swinging pendulum is just $M$, and you must keep the exiting projectile’s momentum in $p_{\\text{after}}$!',
    statement:
      'A $0.015\\text{ kg}$ projectile moving horizontally at $420\\text{ m s}^{-1}$ passes completely through a stationary $1.50\\text{ kg}$ wooden block hanging from a $1.60\\text{ m}$ cord and emerges horizontally at $120\\text{ m s}^{-1}$.',
    given: [
      'Projectile mass $m = 0.015\\text{ kg}$, entry speed $u_b = 420\\text{ m s}^{-1}$, exit speed $v_b = 120\\text{ m s}^{-1}$',
      'Hanging block mass $M = 1.50\\text{ kg}$, cord length $\\ell = 1.60\\text{ m}$',
    ],
    questions: [
      '(a) Find the speed $v_{\\text{block}}$ of the wooden block immediately after the projectile exits.',
      '(b) Determine the maximum angle $\\theta_{\\max}$ reached by the cord.',
      '(c) Calculate the cord tension $T$ immediately after the projectile exits.',
    ],
    hint: 'Write full two-body momentum conservation: $m u_b = m v_b + M v_{\\text{block}}$. Only the block of mass $M$ swings!',
    steps: [
      {
        title: '(a) Conservation of horizontal momentum with pass-through',
        explanation: 'Both the exiting projectile and the block carry rightward momentum after impact:',
        equation:
          'm u_b = m v_b + M v_{\\text{block}} \\implies (0.015)(420 - 120) = 1.50\\,v_{\\text{block}} \\implies v_{\\text{block}} = \\frac{4.50}{1.50} = 3.00\\text{ m s}^{-1}',
      },
      {
        title: '(b) Use energy conservation on the swinging block to find $h$ and $\\theta_{\\max}$',
        explanation: 'All of the block’s kinetic energy converts into gravitational potential energy $Mgh$:',
        equation:
          'h = \\frac{v_{\\text{block}}^2}{2g} = \\frac{3.00^2}{2(9.8)} = 0.459\\text{ m}',
      },
      {
        title: '(b) Convert vertical rise $h$ into angle $\\theta_{\\max}$',
        explanation: 'Use $h = \\ell(1 - \\cos\\theta_{\\max})$:',
        equation:
          '\\cos\\theta_{\\max} = 1 - \\frac{h}{\\ell} = 1 - \\frac{0.459}{1.60} = 0.713 \\implies \\theta_{\\max} = 44.5^\\circ',
      },
      {
        title: '(c) Cord tension at the bottom right after exit',
        explanation: 'Apply $T - Mg = M v_{\\text{block}}^2 / \\ell$ using only the block mass $M = 1.50\\text{ kg}$:',
        equation:
          'T = 1.50\\left(9.8 + \\frac{3.00^2}{1.60}\\right) = 1.50(15.425) = 23.1\\text{ N}',
      },
    ],
    finalAnswers: [
      '(a)\\; v_{\\text{block}} = 3.00\\text{ m s}^{-1}',
      '(b)\\; \\theta_{\\max} = 44.5^\\circ',
      '(c)\\; T = 23.1\\text{ N}',
    ],
  },

  // =========================================================================
  // PARENT 2: VISCOUS PENETRATION & PLANET TUNNEL
  // =========================================================================
  {
    id: '2A',
    parentId: 2,
    parentTitle: 'Viscous Penetration & Planet Tunnel',
    variantLabel: 'Variant A',
    title: 'Coasting Kayak with Linear Water Drag',
    ibTopics: ['A.1', 'A.2'],
    whatsDifferent:
      'Applies the exact same $F = -bv$ reasoning to a numeric water-drag scenario and asks for a PARTIAL slowing distance between two nonzero speeds, not just total stopping distance.',
    statement:
      'A $240\\text{ kg}$ kayak stops paddling at speed $u = 4.5\\text{ m s}^{-1}$ on calm water and experiences a resistive drag force $F = -bv$ with $b = 60\\text{ kg s}^{-1}$.',
    given: [
      'Kayak + paddler mass $m = 240\\text{ kg}$',
      'Initial speed $u = 4.5\\text{ m s}^{-1}$; linear drag coefficient $b = 60\\text{ kg s}^{-1}$',
    ],
    questions: [
      '(a) Find the kayak’s initial deceleration magnitude the instant paddling stops.',
      '(b) Calculate the distance the kayak coasts while slowing from $4.5\\text{ m s}^{-1}$ down to $1.5\\text{ m s}^{-1}$.',
      '(c) Find the total coasting distance until the kayak comes to rest.',
    ],
    hint: 'Start from $m\\frac{dv}{dt} = -b\\frac{dx}{dt} \\implies m\\,dv = -b\\,dx$, then integrate between any two speeds $v_1$ and $v_2$.',
    steps: [
      {
        title: '(a) Initial deceleration from Newton’s 2nd Law',
        explanation: 'At $t = 0$, $v = 4.5\\text{ m s}^{-1}$ so $F_0 = -bu$:',
        equation: '|a_0| = \\frac{b u}{m} = \\frac{(60)(4.5)}{240} = 1.13\\text{ m s}^{-2}',
      },
      {
        title: '(b) Partial coasting distance from $4.5\\text{ m s}^{-1}$ to $1.5\\text{ m s}^{-1}$',
        explanation:
          'Canceling $dt$ in $m\\frac{dv}{dt} = -b\\frac{dx}{dt}$ gives $m\\,dv = -b\\,dx$, so $\\Delta x = \\frac{m(v_1 - v_2)}{b}$:',
        equation:
          '\\Delta x = \\frac{240(4.5 - 1.5)}{60} = 4(3.0) = 12.0\\text{ m}',
      },
      {
        title: '(c) Total stopping distance ($v_2 = 0$)',
        explanation: 'Set final speed to zero:',
        equation: 'x_{\\max} = \\frac{m u}{b} = \\frac{240(4.5)}{60} = 18.0\\text{ m}',
      },
    ],
    finalAnswers: [
      '(a)\\; |a_0| = 1.13\\text{ m s}^{-2}',
      '(b)\\; \\Delta x = 12.0\\text{ m}',
      '(c)\\; x_{\\max} = 18.0\\text{ m}',
    ],
  },
  {
    id: '2B',
    parentId: 2,
    parentTitle: 'Viscous Penetration & Planet Tunnel',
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
        title: '(a) Gravity at depth $0.25R$ below the surface ($r = 0.75R$)',
        explanation:
          'Because $r$ is measured from the center, depth $d = 0.25R$ means $r = R - 0.25R = 0.75R$. Inside a uniform sphere, $g(r) \\propto r$:',
        equation: 'g(0.75R) = 0.75\\,g_0 = 0.75(2.4) = 1.8\\text{ m s}^{-2}',
      },
      {
        title: '(b) Gravity at altitude $R$ above the surface ($r = 2R$)',
        explanation:
          'Distance from center is $r = R + R = 2R$. Outside the asteroid, apply the inverse-square law:',
        equation: 'g(2R) = g_0\\left(\\frac{R}{2R}\\right)^2 = \\frac{1}{4}(2.4) = 0.60\\text{ m s}^{-2}',
      },
      {
        title: '(c) Find BOTH radii where $g = 0.60\\text{ m s}^{-2} = \\frac{1}{4}g_0$',
        explanation:
          'The $g(r)$ curve rises linearly inside and falls as $1/r^2$ outside, so any value below $g_0$ occurs twice:',
        equation:
          '\\text{Inside: } \\frac{r_1}{R} = \\frac{1}{4} \\implies r_1 = 0.25R; \\qquad \\text{Outside: } \\left(\\frac{R}{r_2}\\right)^2 = \\frac{1}{4} \\implies r_2 = 2.0R',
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
        title: '(a) Find new terminal speed using $v_t = \\sqrt{mg/b}$',
        explanation: 'Since $v_t \\propto 1/\\sqrt{b}$, multiplying $b$ by $9$ divides terminal speed by $\\sqrt{9} = 3$:',
        equation:
          'v_{t2} = \\sqrt{\\frac{mg}{9 b_1}} = \\frac{1}{3}\\sqrt{\\frac{mg}{b_1}} = \\frac{45}{3} = 15\\text{ m s}^{-1}',
      },
      {
        title: '(b) Apply Newton’s 2nd Law the instant the chute opens',
        explanation:
          'At $v = 45\\text{ m s}^{-1}$, initial drag equaled $b_1 v_{t1}^2 = mg$. Increasing $b$ by $9\\times$ immediately makes upward drag $F_d = 9mg$:',
        equation:
          'F_{\\text{net, up}} = F_d - mg = 9mg - mg = 8mg \\implies a = 8g = 8(9.8) = 78.4\\text{ m s}^{-2}\\text{ upward}',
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
        title: '(a) Solve for $b$ from $mg = bv_t^2$',
        explanation: 'At terminal speed, upward drag balances weight:',
        equation:
          'b = \\frac{mg}{v_t^2} = \\frac{(0.025)(9.8)}{22^2} = \\frac{0.245}{484} = 5.06 \\times 10^{-4}\\text{ kg m}^{-1}',
      },
      {
        title: '(b) Acceleration at $v = 11\\text{ m s}^{-1} = \\frac{1}{2}v_t$',
        explanation: 'Use $a = g\\bigl(1 - (v/v_t)^2\\bigr)$:',
        equation: 'a = 9.8\\left(1 - \\left(\\frac{11}{22}\\right)^2\\right) = 9.8(0.75) = 7.35\\text{ m s}^{-2}',
      },
      {
        title: '(c) Energy dissipated by air drag via energy conservation',
        explanation: 'Subtract final kinetic energy from initial gravitational potential energy:',
        equation:
          'E_{\\text{diss}} = mgh - \\frac{1}{2}mv_t^2 = (0.025)(9.8)(400) - \\frac{1}{2}(0.025)(22^2) = 98.0 - 6.05 = 92.0\\text{ J}',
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
        title: '(a) Impulse equals area of the trapezoid under $F(t)$',
        explanation: 'Add the two side triangles and middle rectangle (or use $\\frac{1}{2}(b_1 + b_2)h$):',
        equation:
          '|J| = \\frac{1}{2}(0.08 + 0.04)(30) = (0.06)(30) = 1.80\\text{ N s}',
      },
      {
        title: '(b) Find signed rebound velocity via $J = m(v - u)$',
        explanation: 'Since the bumper pushes in the negative direction, $J = -1.80\\text{ N s}$:',
        equation:
          '-1.80 = 1.5(v - 0.80) \\implies v - 0.80 = -1.20 \\implies v = -0.40\\text{ m s}^{-1}',
      },
      {
        title: '(c) Kinetic energy lost in the collision',
        explanation: 'Compare initial and final kinetic energy:',
        equation:
          'E_{\\text{lost}} = \\frac{1}{2}(1.5)(0.80)^2 - \\frac{1}{2}(1.5)(-0.40)^2 = 0.48 - 0.12 = 0.36\\text{ J}',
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
        title: '(a) Impulse equals change in momentum',
        explanation: 'Start from $J = \\Delta p = m(v - u)$:',
        equation: 'J = (0.046)(65 - 0) = 2.99\\text{ N s}',
      },
      {
        title: '(b) Average force from $F_{\\text{avg}} = J / \\Delta t$',
        explanation: 'Convert $0.50\\text{ ms} = 5.0 \\times 10^{-4}\\text{ s}$:',
        equation: 'F_{\\text{avg}} = \\frac{2.99}{5.0 \\times 10^{-4}} = 5.98 \\times 10^3\\text{ N} \\approx 6.0\\text{ kN}',
      },
      {
        title: '(c) Peak force from triangular area $J = \\frac{1}{2}F_{\\max}\\Delta t$',
        explanation: 'Solve for $F_{\\max}$:',
        equation: 'F_{\\max} = \\frac{2J}{\\Delta t} = 2 F_{\\text{avg}} = 1.20 \\times 10^4\\text{ N} \\approx 12\\text{ kN}',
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
        title: '(a) Solid cylinder speed at bottom ($I = \\frac{1}{2}MR^2$)',
        explanation: 'Substitute $I = \\frac{1}{2}MR^2$ and $\\omega = v/R$ into conservation of energy:',
        equation:
          'Mgh = \\frac{1}{2}Mv^2 + \\frac{1}{4}Mv^2 = \\frac{3}{4}Mv^2 \\implies v_{\\text{cyl}} = \\sqrt{\\frac{4}{3}(9.8)(1.50)} = 4.43\\text{ m s}^{-1}',
      },
      {
        title: '(a) Hollow hoop speed at bottom ($I = MR^2$)',
        explanation: 'For the hoop, rotational energy equals translational energy:',
        equation:
          'Mgh = \\frac{1}{2}Mv^2 + \\frac{1}{2}Mv^2 = Mv^2 \\implies v_{\\text{hoop}} = \\sqrt{(9.8)(1.50)} = 3.83\\text{ m s}^{-1}',
      },
      {
        title: '(b) Maximum spring compression for BOTH objects',
        explanation:
          'At maximum compression, BOTH objects come completely to rest ($v = 0, \\omega = 0$), so all initial gravitational energy $Mgh = 29.4\\text{ J}$ is stored in the spring—yielding the exact same compression!',
        equation:
          'Mgh = \\frac{1}{2}k x_{\\max}^2 \\implies x_{\\max} = \\sqrt{\\frac{2(2.0)(9.8)(1.50)}{400}} = 0.383\\text{ m}',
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
        title: 'Compute initial elastic potential energy $E_H$',
        explanation: 'Apply IB SL elastic energy formula:',
        equation: 'E_H = \\frac{1}{2}k x^2 = \\frac{1}{2}(320)(0.25)^2 = 10.0\\text{ J}',
      },
      {
        title: '(a) Find flat-floor rolling speed $v$',
        explanation: 'Equate $E_H$ to translational plus rotational kinetic energy ($I = \\frac{2}{5}MR^2$):',
        equation:
          '\\frac{1}{2}Mv^2 + \\frac{1}{2}\\left(\\frac{2}{5}MR^2\\right)\\left(\\frac{v}{R}\\right)^2 = \\frac{7}{10}Mv^2 = 10.0\\text{ J}',
      },
      {
        title: '(a) Solve for $v$',
        explanation: 'Substitute $M = 1.2\\text{ kg}$:',
        equation: 'v = \\sqrt{\\frac{10(10.0)}{7(1.2)}} = \\sqrt{11.90} = 3.45\\text{ m s}^{-1}',
      },
      {
        title: '(b) Maximum vertical height $h_{\\max}$ on the ramp',
        explanation: 'At the turnaround point, both $v = 0$ and $\\omega = 0$, so $Mgh_{\\max} = 10.0\\text{ J}$:',
        equation: 'h_{\\max} = \\frac{10.0}{(1.2)(9.8)} = 0.850\\text{ m}',
      },
    ],
    finalAnswers: [
      '(a)\\; v = 3.45\\text{ m s}^{-1}',
      '(b)\\; h_{\\max} = 0.850\\text{ m}',
    ],
  },
];
