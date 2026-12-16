import { ReinforcementProblem } from './reinforcement1to5';

export const REINFORCEMENT_6_TO_10: ReinforcementProblem[] = [
  // =========================================================================
  // PARENT 6: BLOCK SLIDING ON LONG SLAB
  // =========================================================================
  {
    id: '6A',
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    variantLabel: 'Variant A',
    title: 'Minimum Flatbed Cart Length (Keep the Crate Onboard!)',
    ibTopics: ['A.1', 'A.2'],
    whatsDifferent:
      'Goes one crucial step beyond Problem 6: instead of just the slab’s displacement $x_S$, you find BOTH $x_{\\text{crate}}$ and $x_{\\text{cart}}$ via SUVAT and subtract them to get the minimum cart length!',
    statement:
      'A $1.0\\text{ kg}$ crate slides horizontally at $v_0 = 6.0\\text{ m s}^{-1}$ onto the left end of a stationary $2.0\\text{ kg}$ flatbed cart resting on frictionless ice. The coefficient of kinetic friction between the crate and cart is $\\mu_k = 0.30$.',
    given: [
      'Crate mass $M_B = 1.0\\text{ kg}$, initial speed $v_0 = 6.0\\text{ m s}^{-1}$',
      'Cart mass $M_S = 2.0\\text{ kg}$, initially at rest; $\\mu_k = 0.30$; frictionless ice',
    ],
    questions: [
      '(a) Calculate the common final speed $v_f$ when slipping stops.',
      '(b) Find the slip time $t$ required to reach $v_f$.',
      '(c) Calculate the minimum length $L_{\\min}$ of the flatbed cart so the crate does not slide off the right end.',
    ],
    hint: 'Find $x_B$ and $x_S$ over the same slip time $t$ using $s = \\frac{u+v}{2}t$. The crate’s relative slide across the cart is $L_{\\min} = x_B - x_S$!',
    steps: [
      {
        title: '(a) Common final speed via conservation of momentum',
        explanation: 'No horizontal external force acts on the crate–cart system on frictionless ice:',
        equation:
          'M_B v_0 = (M_B + M_S)v_f \\implies v_f = \\frac{(1.0)(6.0)}{1.0 + 2.0} = 2.0\\text{ m s}^{-1}',
      },
      {
        title: '(b) Find friction, accelerations, and slip time $t$ via SUVAT',
        explanation: 'Friction $f_k = \\mu_k M_B g = (0.30)(1.0)(9.8) = 2.94\\text{ N}$ slows the crate and speeds up the cart:',
        equation:
          'a_S = \\frac{f_k}{M_S} = \\frac{2.94}{2.0} = 1.47\\text{ m s}^{-2} \\implies t = \\frac{v_f - 0}{a_S} = \\frac{2.0}{1.47} = 1.36\\text{ s}',
      },
      {
        title: '(c) Relative sliding distance $L_{\\min} = x_B - x_S$',
        explanation: 'Use IB SL SUVAT $s = \\frac{u+v}{2}t$ for both bodies:',
        equation:
          'x_B = \\frac{6.0 + 2.0}{2}(1.361) = 5.44\\text{ m}, \\quad x_S = \\frac{0 + 2.0}{2}(1.361) = 1.36\\text{ m}',
      },
      {
        title: '(c) Subtract to find minimum cart length',
        explanation: 'The crate slides $x_B - x_S$ relative to the cart’s deck:',
        equation: 'L_{\\min} = x_B - x_S = 5.44 - 1.36 = 4.08\\text{ m}',
      },
    ],
    finalAnswers: [
      '(a)\\; v_f = 2.0\\text{ m s}^{-1}',
      '(b)\\; t = 1.36\\text{ s}',
      '(c)\\; L_{\\min} = 4.08\\text{ m}',
    ],
  },
  {
    id: '6B',
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    variantLabel: 'Variant B',
    title: 'Work Accounting & Thermal Energy Proof',
    ibTopics: ['A.2', 'A.3'],
    whatsDifferent:
      'Deepens Problem 6(d) by comparing work done by friction on BOTH bodies and proving how internal friction converts kinetic energy into heat ($E_{\\text{thermal}} = f_k L_{\\min}$)!',
    statement:
      'Using the crate–cart system from Variant 6A ($M_B = 1.0\\text{ kg}$, $M_S = 2.0\\text{ kg}$, $v_0 = 6.0\\text{ m s}^{-1}$, $v_f = 2.0\\text{ m s}^{-1}$, $f_k = 2.94\\text{ N}$, $x_B = 5.44\\text{ m}$, $x_S = 1.36\\text{ m}$), analyze the energy budget of internal friction.',
    given: [
      'Friction magnitude $f_k = 2.94\\text{ N}$ (left on crate, right on cart)',
      'Ground displacements during slipping: $x_B = 5.44\\text{ m}$, $x_S = 1.36\\text{ m}$ ($L_{\\min} = 4.08\\text{ m}$)',
    ],
    questions: [
      '(a) Calculate the work done by friction on the crate ($W_B$) and verify against $\\Delta E_{k,B}$.',
      '(b) Calculate the work done by friction on the cart ($W_S$) and verify against $\\Delta E_{k,S}$.',
      '(c) Show that the total thermal energy generated equals $f_k L_{\\min}$ (not $f_k x_B$!).',
    ],
    hint: 'Remember friction does NEGATIVE work on the slowing crate and POSITIVE work on the accelerating cart; their sum equals the net kinetic energy lost by the system!',
    steps: [
      {
        title: '(a) Negative work by friction on the crate',
        explanation: 'Friction points opposite to the crate’s rightward displacement ($\\cos 180^\\circ = -1$):',
        equation:
          'W_B = -f_k x_B = -(2.94)(5.442) = -16.0\\text{ J} = \\frac{1}{2}(1.0)(2.0^2 - 6.0^2)',
      },
      {
        title: '(b) Positive work by friction on the cart',
        explanation: 'Friction pushes the cart forward in the direction of its motion ($\\cos 0^\\circ = +1$):',
        equation:
          'W_S = +f_k x_S = +(2.94)(1.361) = +4.0\\text{ J} = \\frac{1}{2}(2.0)(2.0^2 - 0)',
      },
      {
        title: '(c) Net internal work equals $-f_k L_{\\min}$ (heat generated)',
        explanation: 'Add both works together and compare to total kinetic energy lost:',
        equation:
          'W_B + W_S = -16.0 + 4.0 = -12.0\\text{ J} = -f_k(x_B - x_S) = -(2.94)(4.082) = -12.0\\text{ J}',
      },
    ],
    finalAnswers: [
      '(a)\\; W_B = -16.0\\text{ J}',
      '(b)\\; W_S = +4.0\\text{ J}',
      '(c)\\; E_{\\text{thermal}} = 12.0\\text{ J} = f_k L_{\\min}',
    ],
  },

  // =========================================================================
  // PARENT 7: NONLINEAR SPRING F(x) = Ax^2
  // =========================================================================
  {
    id: '7A',
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    variantLabel: 'Variant A',
    title: 'Cubic Dock Bumper $F(x) = Bx^3$',
    ibTopics: ['A.3'],
    whatsDifferent:
      'Changes the power law from quadratic ($Ax^2$) to cubic ($Bx^3$), forcing you to choose the right linearization axis, deduce new units ($\\text{N m}^{-3}$), and integrate $\\int Bx^3\\,dx = \\frac{1}{4}Bx^4$!',
    statement:
      'A heavy rubber dock bumper obeys the cubic force law $F(x) = B x^3$, where $x$ is compression distance. Lab testing shows that a force of $64\\text{ N}$ compresses the bumper by $0.20\\text{ m}$.',
    given: [
      'Force law $F(x) = B x^3$; calibration point $F(0.20\\text{ m}) = 64\\text{ N}$',
      'A $4.0\\text{ kg}$ trolley hits the bumper horizontally on a frictionless track and stops at $x_{\\max} = 0.25\\text{ m}$',
    ],
    questions: [
      '(a) State which graph linearizes this law and calculate $B$ with its SI units.',
      '(b) Use a power-rule integral to find the work done compressing the bumper from $0$ to $0.25\\text{ m}$.',
      '(c) Calculate the impact speed $v_0$ of the $4.0\\text{ kg}$ trolley.',
    ],
    hint: 'Plot $F$ vs. $x^3$ for a straight line of slope $B$. Then integrate $W = \\int_0^{0.25} Bx^3\\,dx = \\frac{1}{4}B(0.25)^4$.',
    steps: [
      {
        title: '(a) Linearization and constant $B$ with units',
        explanation: 'Plot $F$ on the y-axis vs. $x^3$ on the x-axis. Compute $B = F / x^3$:',
        equation: 'B = \\frac{64\\text{ N}}{(0.20\\text{ m})^3} = \\frac{64}{0.0080} = 8.0 \\times 10^3\\text{ N m}^{-3}',
      },
      {
        title: '(b) Area under $F(x) = Bx^3$ via gentle power-rule integral',
        explanation: 'Integrate from $x = 0$ to $x = 0.25\\text{ m}$:',
        equation:
          'W = \\int_0^{0.25} 8000\\,x^3\\,dx = \\left[2000\\,x^4\\right]_0^{0.25} = 2000(0.25)^4 = 7.81\\text{ J}',
      },
      {
        title: '(c) Impact speed via IB SL conservation of energy',
        explanation: 'Set initial kinetic energy equal to stored elastic energy $7.81\\text{ J}$:',
        equation:
          '\\frac{1}{2}(4.0)v_0^2 = 7.8125 \\implies v_0 = \\sqrt{\\frac{2(7.8125)}{4.0}} = 1.98\\text{ m s}^{-1}',
      },
    ],
    finalAnswers: [
      '(a)\\; \\text{Plot } F \\text{ vs. } x^3; \\quad B = 8.0 \\times 10^3\\text{ N m}^{-3}',
      '(b)\\; W = 7.81\\text{ J}',
      '(c)\\; v_0 = 1.98\\text{ m s}^{-1}',
    ],
  },
  {
    id: '7B',
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    variantLabel: 'Variant B',
    title: 'Hybrid Shock Absorber $F(x) = 200x + 900x^2$ (Nonzero Limits)',
    ibTopics: ['A.3'],
    whatsDifferent:
      'Combines a Hooke’s-law term AND a nonlinear term, AND integrates between two NONZERO compressions ($0.10\\text{ m}$ to $0.20\\text{ m}$) so you cannot ignore the lower limit!',
    statement:
      'A progressive shock-absorber spring resists compression according to $F(x) = 200x + 900x^2$ (with $F$ in $\\text{N}$ and $x$ in $\\text{m}$).',
    given: [
      'Force law $F(x) = 200x + 900x^2$ (SI units)',
      'Compression interval from $x_1 = 0.10\\text{ m}$ to $x_2 = 0.20\\text{ m}$; block mass $m = 1.0\\text{ kg}$',
    ],
    questions: [
      '(a) Calculate the work required to compress the spring from $x_1 = 0.10\\text{ m}$ to $x_2 = 0.20\\text{ m}$.',
      '(b) A $1.0\\text{ kg}$ block is held against the spring at $x = 0.20\\text{ m}$ on a frictionless track and released from rest. Find its speed as it passes $x = 0.10\\text{ m}$.',
    ],
    hint: 'Evaluate the antiderivative $U(x) = 100x^2 + 300x^3$ at BOTH endpoints and subtract: $W = U(0.20) - U(0.10)$.',
    steps: [
      {
        title: '(a) Integrate $F(x) = 200x + 900x^2$ between $0.10\\text{ m}$ and $0.20\\text{ m}$',
        explanation: 'Apply the power rule term by term:',
        equation:
          'W = \\int_{0.10}^{0.20} (200x + 900x^2)\\,dx = \\Big[100x^2 + 300x^3\\Big]_{0.10}^{0.20}',
      },
      {
        title: '(a) Evaluate upper minus lower limit',
        explanation: 'Do not forget to subtract the lower limit at $x = 0.10\\text{ m}$:',
        equation:
          'W = \\bigl(100(0.04) + 300(0.008)\\bigr) - \\bigl(100(0.01) + 300(0.001)\\bigr) = 6.40 - 1.30 = 5.10\\text{ J}',
      },
      {
        title: '(b) Speed at $x = 0.10\\text{ m}$ via energy conservation',
        explanation: 'The $5.10\\text{ J}$ released by the spring converts directly into kinetic energy of the $1.0\\text{ kg}$ block:',
        equation:
          '\\frac{1}{2}(1.0)v^2 = 5.10 \\implies v = \\sqrt{10.2} = 3.19\\text{ m s}^{-1}',
      },
    ],
    finalAnswers: [
      '(a)\\; W = 5.10\\text{ J}',
      '(b)\\; v = 3.19\\text{ m s}^{-1}',
    ],
  },

  // =========================================================================
  // PARENT 8: RAMP TO TABLE EDGE PROJECTILE
  // =========================================================================
  {
    id: '8A',
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    variantLabel: 'Variant A',
    title: 'Rough Ramp Feeding a Horizontal Projectile Drop',
    ibTopics: ['A.1', 'A.2', 'A.3'],
    whatsDifferent:
      'Adds kinetic friction ($\\mu_k = 0.15$) on the inclined ramp—so you must include $f_k = \\mu_k mg\\cos\\theta$ before finding the launch speed and projectile landing range!',
    statement:
      'A $0.80\\text{ kg}$ block is released from rest at the top of a **rough** ramp of length $L = 2.0\\text{ m}$ inclined at $\\theta = 30^\\circ$ ($\\mu_k = 0.15$). At the bottom, it transitions smoothly onto a short frictionless tabletop of height $H = 1.25\\text{ m}$ and flies horizontally off the edge.',
    given: [
      'Block mass $m = 0.80\\text{ kg}$, ramp length $L = 2.0\\text{ m}$, angle $\\theta = 30^\\circ$, ramp friction $\\mu_k = 0.15$',
      'Tabletop height $H = 1.25\\text{ m}$, $g = 9.8\\text{ m s}^{-2}$',
    ],
    questions: [
      '(a) Find the block’s acceleration down the rough ramp and its speed $v$ at the bottom.',
      '(b) Calculate the horizontal distance $x$ from the table edge to where the block hits the floor.',
    ],
    hint: 'On an incline, normal force is $N = mg\\cos\\theta$, so $a = g(\\sin\\theta - \\mu_k\\cos\\theta)$. Then use IB SL SUVAT for both the ramp and the vertical drop!',
    steps: [
      {
        title: '(a) Acceleration down the rough incline',
        explanation: 'Resolve forces along and perpendicular to the ramp ($N = mg\\cos\\theta$, $f_k = \\mu_k mg\\cos\\theta$):',
        equation:
          'a = g(\\sin 30^\\circ - \\mu_k\\cos 30^\\circ) = 9.8(0.500 - 0.15 \\times 0.866) = 3.63\\text{ m s}^{-2}',
      },
      {
        title: '(a) Bottom speed via IB SL SUVAT ($v^2 = u^2 + 2as$)',
        explanation: 'Starting from rest ($u = 0$) over $L = 2.0\\text{ m}$:',
        equation: 'v = \\sqrt{2(3.627)(2.0)} = \\sqrt{14.51} = 3.81\\text{ m s}^{-1}',
      },
      {
        title: '(b) Fall time and horizontal landing range via projectile SUVAT',
        explanation: 'Vertical fall time depends only on table height $H = 1.25\\text{ m}$:',
        equation:
          't = \\sqrt{\\frac{2H}{g}} = \\sqrt{\\frac{2(1.25)}{9.8}} = 0.505\\text{ s} \\implies x = vt = (3.81)(0.505) = 1.92\\text{ m}',
      },
    ],
    finalAnswers: [
      '(a)\\; a = 3.63\\text{ m s}^{-2}, \\quad v = 3.81\\text{ m s}^{-1}',
      '(b)\\; x = 1.92\\text{ m}',
    ],
  },
  {
    id: '8B',
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    variantLabel: 'Variant B',
    title: 'Target Cup Challenge: Solve Backward for Ramp Distance $L$',
    ibTopics: ['A.1', 'A.3'],
    whatsDifferent:
      'Turns Problem 8 into a reverse-engineering lab problem: you are told WHERE the cup is on the floor and must compute the exact release point $L$ up the ramp to hit it!',
    statement:
      'A frictionless ramp inclined at $\\theta = 37^\\circ$ ($\\sin 37^\\circ = 0.60$) meets a horizontal tabletop of height $H = 0.80\\text{ m}$ above the floor. You place a small target cup on the floor at horizontal distance $x = 1.60\\text{ m}$ from the table edge.',
    given: [
      'Ramp angle $\\theta = 37^\\circ$ ($\\sin 37^\\circ = 0.60$), tabletop height $H = 0.80\\text{ m}$',
      'Target landing range $x = 1.60\\text{ m}$; ignore rotation and air drag',
    ],
    questions: [
      '(a) What horizontal launch speed $v$ off the table edge is required to land inside the cup?',
      '(b) How far up the ramp ($L$) must a small sliding puck be released from rest to achieve that speed?',
    ],
    hint: 'Find fall time $t = \\sqrt{2H/g}$ first, divide $x/t$ to get required speed $v$, then use $v^2 = 2gL\\sin\\theta$ to isolate $L$.',
    steps: [
      {
        title: '(a) Fall time and required horizontal speed $v$',
        explanation: 'Use vertical SUVAT $H = \\frac{1}{2}gt^2$ to get $t$, then $v = x/t$:',
        equation:
          't = \\sqrt{\\frac{2(0.80)}{9.8}} = 0.404\\text{ s} \\implies v = \\frac{1.60}{0.404} = 3.96\\text{ m s}^{-1}',
      },
      {
        title: '(b) Solve for release distance $L$ up the ramp',
        explanation: 'Use energy conservation $mg(L\\sin\\theta) = \\frac{1}{2}mv^2$ (or $x = 2\\sqrt{HL\\sin\\theta}$):',
        equation:
          'L = \\frac{v^2}{2g\\sin 37^\\circ} = \\frac{3.96^2}{2(9.8)(0.60)} = \\frac{15.68}{11.76} = 1.33\\text{ m}',
      },
    ],
    finalAnswers: [
      '(a)\\; v = 3.96\\text{ m s}^{-1}',
      '(b)\\; L = 1.33\\text{ m}',
    ],
  },

  // =========================================================================
  // PARENT 9: BLOCK PULLED AT ANGLE θ & LIFTOFF
  // =========================================================================
  {
    id: '9A',
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    variantLabel: 'Variant A',
    title: 'Pushing Downward at Angle $\\theta$ (The Normal-Force Sign Flip)',
    ibTopics: ['A.2'],
    whatsDifferent:
      'Flips the pull into a DOWNWARD PUSH! Tests whether you actually draw the FBD ($N = mg + F\\sin\\theta$) instead of blindly copying $N = mg - F\\sin\\theta$ from Problem 9!',
    statement:
      'Instead of pulling upward, a student **pushes downward** on a $10\\text{ kg}$ crate along a rough horizontal floor ($\\mu_k = 0.40$) with a force $F = 80\\text{ N}$ directed at $\\theta = 30^\\circ$ **below** the horizontal.',
    given: [
      'Crate mass $m = 10\\text{ kg}$, kinetic friction $\\mu_k = 0.40$',
      'Downward push $F = 80\\text{ N}$ at $\\theta = 30^\\circ$ below horizontal, $g = 9.8\\text{ m s}^{-2}$',
    ],
    questions: [
      '(a) Calculate the normal reaction force $N$ exerted by the floor.',
      '(b) Determine the horizontal acceleration $a$ of the crate.',
      '(c) Explain physically why pushing increases friction and why liftoff is impossible when pushing downward.',
    ],
    hint: 'Because the vertical component $F\\sin 30^\\circ$ points DOWNWARD, the floor must support BOTH weight $mg$ AND $F\\sin 30^\\circ$!',
    steps: [
      {
        title: '(a) Vertical equilibrium with downward push component',
        explanation: 'Upward normal force balances both weight and the downward push component:',
        equation: 'N = mg + F\\sin 30^\\circ = (10)(9.8) + 80(0.50) = 98 + 40 = 138\\text{ N}',
      },
      {
        title: '(b) Kinetic friction and horizontal Newton’s 2nd Law',
        explanation: 'Compute $f_k = \\mu_k N$ and apply $F\\cos 30^\\circ - f_k = ma$:',
        equation:
          'f_k = (0.40)(138) = 55.2\\text{ N} \\implies a = \\frac{80\\cos 30^\\circ - 55.2}{10} = \\frac{69.3 - 55.2}{10} = 1.41\\text{ m s}^{-2}',
      },
      {
        title: '(c) Physical comparison with pulling upward',
        explanation:
          'Pushing downward increases $N$ above $mg$, which directly enlarges friction $f_k = \\mu_k N$. Because $N = mg + F\\sin\\theta$ only grows larger as $F$ increases, $N$ can never reach $0$, so liftoff can never happen.',
      },
    ],
    finalAnswers: [
      '(a)\\; N = 138\\text{ N}',
      '(b)\\; a = 1.41\\text{ m s}^{-2}',
      '(c)\\; N = mg + F\\sin\\theta > mg \\implies \\text{higher friction, no liftoff}',
    ],
  },
  {
    id: '9B',
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    variantLabel: 'Variant B',
    title: 'Snow Sled: Liftoff Limit & Concrete SUVAT Kinematics',
    ibTopics: ['A.1', 'A.2'],
    whatsDifferent:
      'Turns Problem 9’s purely symbolic derivation into a concrete numerical sled scenario linking liftoff force $F_{\\max}$, acceleration, and 3-second SUVAT speed & displacement!',
    statement:
      'A $5.0\\text{ kg}$ sled rests on rough snow ($\\mu_k = 0.25$) and is pulled by a rope angled at $\\theta = 37^\\circ$ above the horizontal ($\\sin 37^\\circ = 0.60$, $\\cos 37^\\circ = 0.80$).',
    given: [
      'Sled mass $m = 5.0\\text{ kg}$, $\\mu_k = 0.25$, pull angle $\\theta = 37^\\circ$',
      'Applied pull for part (b): $F = 50\\text{ N}$ from rest for $t = 3.0\\text{ s}$',
    ],
    questions: [
      '(a) Calculate the exact rope tension $F_{\\max}$ that causes the sled to lift off the snow.',
      '(b) With a steady pull of $F = 50\\text{ N}$ starting from rest, calculate the sled’s acceleration $a$, speed after $3.0\\text{ s}$, and distance traveled in $3.0\\text{ s}$.',
    ],
    hint: 'For liftoff, set $N = mg - F_{\\max}\\sin 37^\\circ = 0$. For part (b), verify $50\\text{ N} < F_{\\max}$, compute $N$ and $f_k$, then apply IB SL SUVAT!',
    steps: [
      {
        title: '(a) Liftoff pull force $F_{\\max}$ ($N = 0$)',
        explanation: 'Set $N = mg - F_{\\max}\\sin 37^\\circ = 0$:',
        equation: 'F_{\\max} = \\frac{mg}{\\sin 37^\\circ} = \\frac{(5.0)(9.8)}{0.60} = 81.7\\text{ N}',
      },
      {
        title: '(b) Normal force, friction, and acceleration at $F = 50\\text{ N}$',
        explanation: 'Since $50\\text{ N} < 81.7\\text{ N}$, the sled stays on the snow:',
        equation:
          'N = 49 - 50(0.60) = 19\\text{ N}, \\quad f_k = 0.25(19) = 4.75\\text{ N}',
      },
      {
        title: '(b) Horizontal acceleration via Newton’s 2nd Law',
        explanation: 'Resolve horizontal forces:',
        equation: 'a = \\frac{50(0.80) - 4.75}{5.0} = \\frac{35.25}{5.0} = 7.05\\text{ m s}^{-2}',
      },
      {
        title: '(b) Final speed and distance after $3.0\\text{ s}$ via IB SL SUVAT',
        explanation: 'Starting from rest ($u = 0$):',
        equation:
          'v = at = (7.05)(3.0) = 21.2\\text{ m s}^{-1}, \\qquad s = \\frac{1}{2}at^2 = \\frac{1}{2}(7.05)(3.0)^2 = 31.7\\text{ m}',
      },
    ],
    finalAnswers: [
      '(a)\\; F_{\\max} = 81.7\\text{ N}',
      '(b)\\; a = 7.05\\text{ m s}^{-2}, \\quad v = 21.2\\text{ m s}^{-1}, \\quad s = 31.7\\text{ m}',
    ],
  },

  // =========================================================================
  // PARENT 10: MARS GLOBAL SURVEYOR ORBITS
  // =========================================================================
  {
    id: '10A',
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    variantLabel: 'Variant A',
    title: 'Geostationary Satellite Altitude & Bound Orbital Energy',
    ibTopics: ['D.1'],
    whatsDifferent:
      'Inverts Problem 10: you are given planetary mass $M_E$ and period $T = 24\\text{ h}$ (NOT orbital speed $v$!), so you use Kepler’s Third Law to find orbital radius $r$ and subtract $R_E$ for altitude!',
    statement:
      'A $1200\\text{ kg}$ communications satellite is placed in a circular geostationary orbit around Earth with orbital period $T = 24.0\\text{ hours} = 86\\,400\\text{ s}$.',
    given: [
      'Satellite mass $m = 1200\\text{ kg}$, period $T = 86\\,400\\text{ s}$',
      'Earth mass $M_E = 5.97 \\times 10^{24}\\text{ kg}$, Earth radius $R_E = 6.37 \\times 10^6\\text{ m}$',
      'Gravitational constant $G = 6.67 \\times 10^{-11}\\text{ N m}^2\\text{ kg}^{-2}$',
    ],
    questions: [
      '(a) Calculate the orbital radius $r$ from Earth’s center using Kepler’s Third Law.',
      '(b) Determine the satellite’s altitude $h$ above Earth’s surface.',
      '(c) Calculate the orbital speed $v$ and total mechanical energy $E$ of the satellite.',
    ],
    hint: 'Combine $\\frac{GM_E m}{r^2} = \\frac{mv^2}{r}$ with $v = \\frac{2\\pi r}{T}$ to get $r^3 = \\frac{GM_E T^2}{4\\pi^2}$. Remember $h = r - R_E$ and $E = -\\frac{1}{2}mv^2$!',
    steps: [
      {
        title: '(a) Solve for $r$ via Kepler’s Third Law',
        explanation: 'Isolate $r^3$ from $T^2 = \\frac{4\\pi^2}{GM_E}r^3$:',
        equation:
          'r = \\left(\\frac{G M_E T^2}{4\\pi^2}\\right)^{1/3} = \\left(\\frac{(6.67\\times 10^{-11})(5.97\\times 10^{24})(86\\,400)^2}{4\\pi^2}\\right)^{1/3} = 4.22 \\times 10^7\\text{ m}',
      },
      {
        title: '(b) Subtract Earth’s radius $R_E$ for surface altitude',
        explanation: 'Altitude is measured from the surface, not the center:',
        equation: 'h = r - R_E = 4.223 \\times 10^7 - 0.637 \\times 10^7 = 3.59 \\times 10^7\\text{ m}\\;(35\\,900\\text{ km})',
      },
      {
        title: '(c) Orbital speed and total mechanical energy',
        explanation: 'Use $v = 2\\pi r / T$ and the circular-orbit energy shortcut $E = -\\frac{1}{2}mv^2$:',
        equation:
          'v = \\frac{2\\pi(4.223\\times 10^7)}{86\\,400} = 3.07 \\times 10^3\\text{ m s}^{-1}, \\qquad E = -\\frac{1}{2}(1200)(3071)^2 = -5.66 \\times 10^9\\text{ J}',
      },
    ],
    finalAnswers: [
      '(a)\\; r = 4.22 \\times 10^7\\text{ m}',
      '(b)\\; h = 3.59 \\times 10^7\\text{ m}',
      '(c)\\; v = 3.07 \\times 10^3\\text{ m s}^{-1}, \\quad E = -5.66 \\times 10^9\\text{ J}',
    ],
  },
  {
    id: '10B',
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    variantLabel: 'Variant B',
    title: 'Orbital Boost Work, Period Ratio & Transfer Speed Ratio',
    ibTopics: ['A.3', 'D.1'],
    whatsDifferent:
      'Challenges you to calculate the WORK required to lift a probe to a higher circular orbit ($\\Delta E = E_2 - E_1 > 0$) and solve IB-style proportional ratios without brute-force arithmetic!',
    statement:
      'A $500\\text{ kg}$ space probe circles a planet of mass $M = 4.0 \\times 10^{24}\\text{ kg}$ at radius $r_1 = 8.0 \\times 10^6\\text{ m}$. Mission control fires its thrusters to boost it into a higher circular orbit of radius $r_2 = 1.6 \\times 10^7\\text{ m}$ (double the original radius).',
    given: [
      'Probe mass $m = 500\\text{ kg}$, planet mass $M = 4.0 \\times 10^{24}\\text{ kg}$',
      'Initial radius $r_1 = 8.0 \\times 10^6\\text{ m}$; final radius $r_2 = 1.6 \\times 10^7\\text{ m} = 2r_1$',
    ],
    questions: [
      '(a) Calculate the minimum work $\\Delta E$ the thrusters must do to move the probe from $r_1$ to $r_2$.',
      '(b) Find the ratio of the new orbital period to the old orbital period, $T_2 / T_1$.',
      '(c) During an elliptical transfer orbit that touches $r_1$ at perigee and $r_2$ at apogee, find the exact speed ratio $v_p / v_a$.',
    ],
    hint: 'Compute $E_1 = -\\frac{GMm}{2r_1}$ and $E_2 = -\\frac{GMm}{2r_2}$, then take $\\Delta E = E_2 - E_1$ (watch the double negative—moving to a higher orbit requires POSITIVE work!).',
    steps: [
      {
        title: '(a) Compute total energy in both orbits and take $\\Delta E = E_2 - E_1$',
        explanation: 'Use $E = -\\frac{GMm}{2r}$ (since $r_2 = 2r_1$, $E_2 = \\frac{1}{2}E_1$):',
        equation:
          'E_1 = -\\frac{(6.67\\times 10^{-11})(4.0\\times 10^{24})(500)}{2(8.0\\times 10^6)} = -8.34 \\times 10^9\\text{ J}, \\quad E_2 = -4.17 \\times 10^9\\text{ J}',
      },
      {
        title: '(a) Minimum thruster work $\\Delta E$',
        explanation: 'Subtract initial energy from final energy:',
        equation:
          '\\Delta E = E_2 - E_1 = (-4.17 \\times 10^9) - (-8.34 \\times 10^9) = +4.17 \\times 10^9\\text{ J}',
      },
      {
        title: '(b) Orbital period ratio via Kepler’s Third Law ($T \\propto r^{3/2}$)',
        explanation: 'Since $r_2 / r_1 = 2$:',
        equation: '\\frac{T_2}{T_1} = \\left(\\frac{r_2}{r_1}\\right)^{3/2} = 2^{3/2} = 2\\sqrt{2} \\approx 2.83',
      },
      {
        title: '(c) Speed ratio in elliptical transfer orbit',
        explanation: 'By conservation of angular momentum at perigee and apogee ($r_p v_p = r_a v_a$):',
        equation: '\\frac{v_p}{v_a} = \\frac{r_a}{r_p} = \\frac{r_2}{r_1} = 2.0',
      },
    ],
    finalAnswers: [
      '(a)\\; \\Delta E = +4.17 \\times 10^9\\text{ J}',
      '(b)\\; T_2 / T_1 = 2\\sqrt{2} \\approx 2.83',
      '(c)\\; v_p / v_a = 2.0',
    ],
  },
];
