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
    ibTopics: ['A.2', 'A.3'],
    whatsDifferent:
      'Goes one crucial step beyond Problem 6: uses Impulse–Momentum ($f_k t = M_S v_f$) for the slip time and the Work–Energy Theorem ($W = \\Delta E_k$) on BOTH bodies to find $x_{\\text{crate}}$ and $x_{\\text{cart}}$—subtracting them to get the minimum cart length!',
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
    hint: 'Use Impulse–Momentum ($f_k t = M_S v_f$) for slip time $t$, then use the Work–Energy Theorem ($-f_k x_B = \\Delta E_{k,B}$ and $+f_k x_S = \\Delta E_{k,S}$) to get both displacements. The crate’s relative slide across the cart is $L_{\\min} = x_B - x_S$!',
    steps: [
      {
        title: '(a) Common Final Speed via Conservation of Horizontal Momentum',
        explanation:
          'On frictionless ice, no net horizontal external force acts on the **crate + cart** system (internal friction forces cancel). Rearrange for $v_f$, then plug in $M_B = 1.0\\text{ kg}$, $M_S = 2.0\\text{ kg}$, $v_0 = 6.0\\text{ m s}^{-1}$:',
        formula: 'M_B v_0 + M_S(0) = (M_B + M_S)v_f \\implies v_f = \\frac{M_B v_0}{M_B + M_S}',
        equations: [
          'v_f = \\frac{(1.0)(6.0)}{1.0 + 2.0} = \\frac{6.0}{3.0} = 2.0\\text{ m s}^{-1}',
        ],
      },
      {
        title: '(b) Calculate Friction Force $f_k$ & Slip Time $t$ via Impulse–Momentum',
        explanation:
          'First find kinetic friction $f_k = \\mu_k M_B g$. By Newton’s 3rd Law, $+f_k$ is the sole horizontal force accelerating the cart from rest to $v_f = 2.0\\text{ m s}^{-1}$. Apply the Impulse–Momentum Theorem ($J = f_k t = \\Delta p_S$) directly to the cart:',
        formula: 'f_k = \\mu_k M_B g, \\qquad J = f_k\\,t = M_S(v_f - 0) \\implies t = \\frac{M_S v_f}{f_k}',
        visual: 'p6-slip-fbd',
        equations: [
          'f_k = (0.30)(1.0)(9.8) = 2.94\\text{ N}',
          't = \\frac{(2.0\\text{ kg})(2.0\\text{ m s}^{-1})}{2.94\\text{ N}} = \\frac{4.0}{2.94} = 1.361\\text{ s} \\approx 1.36\\text{ s}',
        ],
      },
      {
        title: '(c) Find Both Ground Displacements ($x_B$ and $x_S$) via the Work–Energy Theorem',
        explanation:
          'Apply $W_{\\text{net}} = \\Delta E_k$ separately to the slowing crate (where friction does negative work $-f_k x_B$) and the accelerating cart (where friction does positive work $+f_k x_S$):',
        formula: '-f_k x_B = \\frac{1}{2}M_B(v_f^2 - v_0^2), \\qquad +f_k x_S = \\frac{1}{2}M_S(v_f^2 - 0)',
        equations: [
          'x_B = \\frac{\\frac{1}{2}(1.0)(6.0^2 - 2.0^2)}{2.94} = \\frac{(0.5)(32.0)}{2.94} = \\frac{16.0}{2.94} = 5.442\\text{ m}',
          'x_S = \\frac{\\frac{1}{2}(2.0)(2.0^2)}{2.94} = \\frac{4.0}{2.94} = 1.361\\text{ m}',
        ],
      },
      {
        title: '(c) Subtract to Find Relative Sliding Distance (Minimum Cart Length)',
        explanation:
          'While the crate travels $5.44\\text{ m}$ over the ice, the cart deck moves $1.36\\text{ m}$ forward underneath it—so the crate slides only the difference across the deck:',
        formula: 'L_{\\min} = x_B - x_S',
        equations: [
          'L_{\\min} = 5.442 - 1.361 = 4.081\\text{ m} \\approx 4.08\\text{ m}',
        ],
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
    title: 'Toolbox on Ice Sled: Work Accounting & Thermal Energy Proof',
    ibTopics: ['A.2', 'A.3'],
    whatsDifferent:
      'Deepens Problem 6(d) in a standalone scenario by comparing work done by friction on BOTH bodies and proving how internal friction converts kinetic energy into heat ($E_{\\text{thermal}} = f_k L_{\\text{slip}}$)!',
    statement:
      'A $2.0\\text{ kg}$ toolbox slides horizontally at $v_0 = 8.0\\text{ m s}^{-1}$ onto a stationary $6.0\\text{ kg}$ sled resting on frictionless ice. Kinetic friction between the toolbox and sled ($\\mu_k = 0.25$) brings them to a common final speed before the toolbox reaches the end of the sled.',
    given: [
      'Toolbox mass $M_B = 2.0\\text{ kg}$, initial speed $v_0 = 8.0\\text{ m s}^{-1}$',
      'Sled mass $M_S = 6.0\\text{ kg}$, initially at rest ($u_S = 0$); frictionless ice',
      'Kinetic friction between toolbox and sled: $\\mu_k = 0.25$; $g = 9.8\\text{ m s}^{-2}$',
    ],
    questions: [
      '(a) Find the common final speed $v_f$, kinetic friction force $f_k$, and ground displacements $x_B$ and $x_S$ during slipping.',
      '(b) Calculate the work done by friction on the toolbox ($W_B$) and on the sled ($W_S$), verifying each against $\\Delta E_k$.',
      '(c) Prove that the total thermal energy generated equals $f_k L_{\\text{slip}}$ where $L_{\\text{slip}} = x_B - x_S$ (not $f_k x_B$!).',
    ],
    hint: 'Find $v_f$ from momentum conservation, $f_k = \\mu_k M_B g$, and both displacements directly from the Work–Energy Theorem ($W = \\Delta E_k$). Friction does NEGATIVE work on the slowing toolbox and POSITIVE work on the accelerating sled.',
    steps: [
      {
        title: '(a) Common Speed $v_f$, Friction $f_k$, and Displacements $x_B, x_S$ via Work–Energy',
        explanation:
          'Conserve horizontal momentum first to get $v_f$, compute $f_k = \\mu_k M_B g$, then apply the Work–Energy Theorem ($W = \\Delta E_k$) to each body individually to find $x_B$ and $x_S$ directly without needing time $t$:',
        formula:
          'M_B v_0 = (M_B + M_S)v_f, \\qquad f_k = \\mu_k M_B g, \\qquad -f_k x_B = \\Delta E_{k,B}, \\qquad +f_k x_S = \\Delta E_{k,S}',
        visual: 'p6-slip-fbd',
        equations: [
          'v_f = \\frac{(2.0)(8.0)}{2.0 + 6.0} = \\frac{16.0}{8.0} = 2.0\\text{ m s}^{-1}, \\qquad f_k = (0.25)(2.0)(9.8) = 4.90\\text{ N}',
          'x_B = \\frac{\\frac{1}{2}(2.0)(8.0^2 - 2.0^2)}{4.90} = \\frac{60.0\\text{ J}}{4.90\\text{ N}} = 12.245\\text{ m} \\approx 12.2\\text{ m}',
          'x_S = \\frac{\\frac{1}{2}(6.0)(2.0^2 - 0^2)}{4.90} = \\frac{12.0\\text{ J}}{4.90\\text{ N}} = 2.449\\text{ m} \\approx 2.45\\text{ m}',
        ],
      },
      {
        title: '(b) Negative Work on Toolbox ($W_B$) & Positive Work on Sled ($W_S$)',
        explanation:
          'On the toolbox, friction points opposite to rightward motion ($\\cos 180^\\circ = -1$). On the sled, Newton’s 3rd Law friction pushes forward ($\\cos 0^\\circ = +1$). Verify both against $\\Delta E_k = \\frac{1}{2}m(v_f^2 - u^2)$:',
        formula: 'W = F s \\cos\\theta, \\qquad \\Delta E_k = \\frac{1}{2}m(v_f^2 - u^2)',
        equations: [
          'W_B = -(4.90)(12.245) = -60.0\\text{ J} = \\frac{1}{2}(2.0)(2.0^2 - 8.0^2) \\;\\checkmark',
          'W_S = +(4.90)(2.449) = +12.0\\text{ J} = \\frac{1}{2}(6.0)(2.0^2 - 0^2) \\;\\checkmark',
        ],
      },
      {
        title: '(c) Sum Internal Works to Prove $E_{\\text{thermal}} = f_k L_{\\text{slip}}$',
        explanation:
          'Add both works and factor out $-f_k$ to show heat depends strictly on the **relative** sliding distance $L_{\\text{slip}} = x_B - x_S = 12.245 - 2.449 = 9.796\\text{ m}$:',
        formula: 'W_{\\text{net, internal}} = W_B + W_S = -f_k x_B + f_k x_S = -f_k(x_B - x_S) = -f_k L_{\\text{slip}}',
        equations: [
          'W_B + W_S = -60.0\\text{ J} + 12.0\\text{ J} = -48.0\\text{ J}',
          'E_{\\text{thermal}} = f_k L_{\\text{slip}} = (4.90\\text{ N})(9.796\\text{ m}) = 48.0\\text{ J} \\;\\checkmark',
        ],
      },
    ],
    finalAnswers: [
      '(a)\\; v_f = 2.0\\text{ m s}^{-1}, \\quad x_B = 12.2\\text{ m}, \\quad x_S = 2.45\\text{ m}',
      '(b)\\; W_B = -60.0\\text{ J}, \\quad W_S = +12.0\\text{ J}',
      '(c)\\; E_{\\text{thermal}} = 48.0\\text{ J} = f_k L_{\\text{slip}}',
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
    title: 'Parabolic Dock Bumper $F(x) = Ax^2$ (Lab Calibration & Parabolic Area)',
    ibTopics: ['A.3'],
    whatsDifferent:
      'Applies Problem 7’s $F(x) = Ax^2$ linearization and parabolic area geometry ($\\frac{1}{3}\\times\\text{base}\\times\\text{height}$) to a stiffer dock bumper with fresh calibration data and a heavier trolley!',
    statement:
      'A heavy rubber dock bumper obeys the parabolic force law $F(x) = A x^2$, where $x$ is compression distance. Lab testing shows that a force of $96\\text{ N}$ compresses the bumper by $0.20\\text{ m}$.',
    given: [
      'Force law $F(x) = A x^2$; calibration point $F(0.20\\text{ m}) = 96\\text{ N}$',
      'A $4.0\\text{ kg}$ trolley hits the bumper horizontally on a frictionless track and stops at $x_{\\max} = 0.25\\text{ m}$',
    ],
    questions: [
      '(a) State which graph linearizes this law and calculate $A$ with its SI units.',
      '(b) Using the parabolic $F$–$x$ area factor ($W = \\frac{1}{3}\\times\\text{base}\\times\\text{height}$), calculate the work done compressing the bumper from $0$ to $0.25\\text{ m}$.',
      '(c) Calculate the impact speed $v_0$ of the $4.0\\text{ kg}$ trolley.',
    ],
    hint: 'Plot $F$ vs. $x^2$ for a straight line of gradient $A$. Then compute peak force $F_{\\max} = A(0.25)^2$ and apply parabolic area geometry $W = \\frac{1}{3}\\,x_{\\max}\\,F_{\\max} = \\frac{1}{3}A x_{\\max}^3$.',
    steps: [
      {
        title: '(a) Linearize $F(x) = Ax^2$ and Calculate $A$ with Proper SI Units',
        explanation:
          'Match $F = A(x^2) + 0$ to $y = mX + c$: plot **$F$ ($\\text{N}$) on the y-axis vs. $x^2$ ($\\text{m}^2$) on the x-axis** to get a straight line through $(0,0)$ of gradient $A$. Solve $A = F / x^2$ at $x = 0.20\\text{ m}$:',
        formula: 'F = A x^2 \\implies A = \\frac{F}{x^2}',
        equations: [
          'A = \\frac{96\\text{ N}}{(0.20\\text{ m})^2} = \\frac{96\\text{ N}}{0.040\\text{ m}^2} = 2.4 \\times 10^3\\text{ N m}^{-2}',
        ],
      },
      {
        title: '(b) Area Under Parabolic $F(x) = Ax^2$ (Parabolic Graph Geometry)',
        explanation:
          'Work equals the area under the $F$–$x$ curve from $0$ to $x_{\\max} = 0.25\\text{ m}$. A parabola $y = Ax^2$ fills **$\\frac{1}{3}$** of its enclosing rectangle (of base $x_{\\max}$ and height $F_{\\max} = A x_{\\max}^2$):',
        formula: 'W = \\text{Area under } F\\text{–}x = \\frac{1}{3}\\,x_{\\max}\\,F_{\\max} = \\frac{1}{3}A x_{\\max}^3',
        visual: 'p7-nonlinear-area',
        equations: [
          'F_{\\max} = (2400\\text{ N m}^{-2})(0.25\\text{ m})^2 = (2400)(0.0625) = 150\\text{ N}',
          'W = \\frac{1}{3}(0.25\\text{ m})(150\\text{ N}) = \\frac{37.5}{3} = 12.5\\text{ J}',
        ],
      },
      {
        title: '(c) Impact Speed via IB SL Conservation of Energy',
        explanation:
          'On a frictionless track, the $4.0\\text{ kg}$ trolley’s initial kinetic energy converts entirely into the $12.5\\text{ J}$ of elastic energy stored in the bumper:',
        formula: '\\frac{1}{2} m v_0^2 = W \\implies v_0 = \\sqrt{\\frac{2W}{m}}',
        equations: [
          'v_0 = \\sqrt{\\frac{2(12.5\\text{ J})}{4.0\\text{ kg}}} = \\sqrt{\\frac{25.0}{4.0}} = \\sqrt{6.25} = 2.50\\text{ m s}^{-1}',
        ],
      },
    ],
    finalAnswers: [
      '(a)\\; \\text{Plot } F \\text{ vs. } x^2; \\quad A = 2.4 \\times 10^3\\text{ N m}^{-2}',
      '(b)\\; W = 12.5\\text{ J}',
      '(c)\\; v_0 = 2.50\\text{ m s}^{-1}',
    ],
  },
  {
    id: '7B',
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    variantLabel: 'Variant B',
    title: 'Pre-Compressed Hooke’s-Law Spring (Trapezoid Area Between Nonzero Limits)',
    ibTopics: ['A.3'],
    whatsDifferent:
      'Compresses a linear Hooke’s-law spring between two NONZERO positions ($0.10\\text{ m}$ to $0.20\\text{ m}$)—testing the trapezoid $F$–$x$ area vs. the common trap of plugging $(x_2 - x_1)$ into $\\frac{1}{2}k(\\Delta x)^2$!',
    statement:
      'A linear shock-absorber spring obeys Hooke’s law $F(x) = k x$ with spring constant $k = 300\\text{ N m}^{-1}$. It is compressed further from an initial compression $x_1 = 0.10\\text{ m}$ to a final compression $x_2 = 0.20\\text{ m}$.',
    given: [
      'Hooke’s-law spring constant $k = 300\\text{ N m}^{-1}$',
      'Compression interval from $x_1 = 0.10\\text{ m}$ to $x_2 = 0.20\\text{ m}$; block mass $m = 1.0\\text{ kg}$',
    ],
    questions: [
      '(a) Using the trapezoid area under the $F$–$x$ graph, calculate the work required to compress the spring from $x_1 = 0.10\\text{ m}$ to $x_2 = 0.20\\text{ m}$.',
      '(b) A $1.0\\text{ kg}$ block is held against the spring at $x = 0.20\\text{ m}$ on a frictionless track and released from rest. Find its speed as it passes $x = 0.10\\text{ m}$.',
    ],
    hint: 'Find the endpoint forces $F_1 = kx_1$ and $F_2 = kx_2$, then take the trapezoid area $W = \\frac{1}{2}(F_1 + F_2)(x_2 - x_1)$ (equivalently $\\frac{1}{2}kx_2^2 - \\frac{1}{2}kx_1^2$, never $\\frac{1}{2}k(x_2 - x_1)^2$!).',
    steps: [
      {
        title: '(a) Find Endpoint Forces $F_1$ and $F_2$ and Compute the $F$–$x$ Trapezoid Area',
        explanation:
          'Work done compressing the spring strictly **between** $x_1 = 0.10\\text{ m}$ and $x_2 = 0.20\\text{ m}$ equals the area of the trapezoid under the straight line $F = kx$, with parallel vertical sides $F_1 = k x_1$ and $F_2 = k x_2$ and width $(x_2 - x_1)$:',
        formula: 'W = \\text{Area}_{\\text{trapezoid}} = \\frac{1}{2}(F_1 + F_2)(x_2 - x_1)',
        equations: [
          'F_1 = (300\\text{ N m}^{-1})(0.10\\text{ m}) = 30\\text{ N}, \\qquad F_2 = (300\\text{ N m}^{-1})(0.20\\text{ m}) = 60\\text{ N}',
          'W = \\frac{1}{2}(30\\text{ N} + 60\\text{ N})(0.20\\text{ m} - 0.10\\text{ m}) = (45\\text{ N})(0.10\\text{ m}) = 4.50\\text{ J}',
        ],
      },
      {
        title: '(a) Verify via Big-Triangle Minus Small-Triangle Elastic Energy ($\\Delta E_H$)',
        explanation:
          'Equivalently, subtract stored elastic energy at $x_1$ from stored elastic energy at $x_2$ (notice why $\\frac{1}{2}k(x_2 - x_1)^2 = 1.50\\text{ J}$ would be wrong—it misses the rectangle of height $F_1$ underneath!):',
        formula: 'W = E_H(x_2) - E_H(x_1) = \\frac{1}{2}k(x_2^2 - x_1^2)',
        equations: [
          'E_H(0.20) = \\frac{1}{2}(300)(0.20)^2 = 6.00\\text{ J}, \\qquad E_H(0.10) = \\frac{1}{2}(300)(0.10)^2 = 1.50\\text{ J}',
          'W = 6.00\\text{ J} - 1.50\\text{ J} = 4.50\\text{ J} \\;\\checkmark',
        ],
      },
      {
        title: '(b) Block Speed at $x = 0.10\\text{ m}$ via Conservation of Energy',
        explanation:
          'As the spring expands from $0.20\\text{ m}$ back to $0.10\\text{ m}$, it releases that exact $4.50\\text{ J}$ of stored elastic energy into the $1.0\\text{ kg}$ block’s kinetic energy:',
        formula: '\\frac{1}{2} m v^2 = \\Delta E_H = 4.50\\text{ J} \\implies v = \\sqrt{\\frac{2\\Delta E_H}{m}}',
        equations: [
          'v = \\sqrt{\\frac{2(4.50\\text{ J})}{1.0\\text{ kg}}} = \\sqrt{9.00} = 3.00\\text{ m s}^{-1}',
        ],
      },
    ],
    finalAnswers: [
      '(a)\\; W = 4.50\\text{ J}',
      '(b)\\; v = 3.00\\text{ m s}^{-1}',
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
    hint: 'On an incline, normal force is $N = mg\\cos\\theta$, so $a = g(\\sin\\theta - \\mu_k\\cos\\theta)$. Use the Work–Energy Theorem ($W_{\\text{net}} = \\Delta E_k$) for bottom speed $v$, and use the vertical $v_y$–$t$ triangle area ($H = \\frac{1}{2}t(gt) = \\frac{1}{2}gt^2$) for the drop time!',
    steps: [
      {
        title: '(a) Resolve Incline Forces With Friction to Find Acceleration $a$',
        explanation:
          'Perpendicular to the ramp, $N = mg\\cos\\theta$, so up-ramp kinetic friction is $f_k = \\mu_k N = \\mu_k mg\\cos\\theta$. Along the ramp, down-ramp gravity $mg\\sin\\theta$ opposes friction. Cancel $m$ and substitute $\\theta = 30^\\circ, \\mu_k = 0.15$:',
        formula: 'm g\\sin\\theta - \\mu_k m g\\cos\\theta = m a \\implies a = g(\\sin\\theta - \\mu_k\\cos\\theta)',
        visual: 'p8-ramp-fbd',
        equations: [
          'a = 9.8(\\sin 30^\\circ - 0.15\\cos 30^\\circ) = 9.8(0.500 - 0.15 \\times 0.8660)',
          'a = 9.8(0.500 - 0.1299) = 9.8(0.3701) = 3.627\\text{ m s}^{-2} \\approx 3.63\\text{ m s}^{-2}',
        ],
      },
      {
        title: '(a) Find Launch Speed $v$ at the Bottom via the Work–Energy Theorem',
        explanation:
          'Along the ramp of length $L = 2.0\\text{ m}$, net down-ramp force is $F_{\\text{net}} = ma = mg(\\sin\\theta - \\mu_k\\cos\\theta)$. Equate net work $W_{\\text{net}} = F_{\\text{net}} L$ to final kinetic energy $\\frac{1}{2}mv^2$, cancel $m$, and solve for $v$:',
        formula: 'W_{\\text{net}} = F_{\\text{net}}\\,L = \\Delta E_k \\implies (m a)L = \\frac{1}{2}m v^2 \\implies v = \\sqrt{2 a L}',
        equations: [
          'v = \\sqrt{2(3.627\\text{ m s}^{-2})(2.0\\text{ m})} = \\sqrt{14.51} = 3.809\\text{ m s}^{-1} \\approx 3.81\\text{ m s}^{-1}',
        ],
      },
      {
        title: '(b) Fall Time $t$ via Vertical $v_y$–$t$ Triangle Area & Horizontal Range $x = vt$',
        explanation:
          'Leaving the horizontal table ($v_y(0) = 0$, drop height $H = 1.25\\text{ m}$), vertical speed grows linearly as $v_y(t) = g t$, so the $v_y$–$t$ triangle area gives $H = \\frac{1}{2}\\,t\\,(g t) = \\frac{1}{2}g t^2$. Solve for $t$, then multiply by constant horizontal launch speed $v$ ($v_x$–$t$ rectangle area):',
        formula: 'v_y(t) = g t, \\qquad H = \\text{Area}_{\\triangle} = \\frac{1}{2}\\,t\\,(g t) = \\frac{1}{2} g t^2 \\implies t = \\sqrt{\\frac{2H}{g}}, \\qquad x = v\\,t',
        visual: 'p8-projectile-split',
        equations: [
          't = \\sqrt{\\frac{2(1.25)}{9.8}} = \\sqrt{0.2551} = 0.5051\\text{ s}',
          'x = (3.809\\text{ m s}^{-1})(0.5051\\text{ s}) = 1.924\\text{ m} \\approx 1.92\\text{ m}',
        ],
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
        title: '(a) Work Backward: Find Fall Time $t$ via Vertical $v_y$–$t$ Triangle Area & Required Speed $v$',
        explanation:
          'Vertical drop time depends only on table height $H = 0.80\\text{ m}$ ($v_y(0) = 0$). Vertical speed grows linearly as $v_y(t) = g t$, so the $v_y$–$t$ triangle area gives $H = \\frac{1}{2}\\,t\\,(g t) = \\frac{1}{2}g t^2$. Solve for $t$, then divide target range $x = 1.60\\text{ m}$ by $t$:',
        formula: 'H = \\text{Area}_{\\triangle} = \\frac{1}{2}\\,t\\,(g t) = \\frac{1}{2} g t^2 \\implies t = \\sqrt{\\frac{2H}{g}}, \\qquad x = v\\,t \\implies v = \\frac{x}{t}',
        visual: 'p8-projectile-split',
        equations: [
          't = \\sqrt{\\frac{2(0.80)}{9.8}} = \\sqrt{0.1633} = 0.4041\\text{ s}',
          'v = \\frac{1.60\\text{ m}}{0.4041\\text{ s}} = 3.960\\text{ m s}^{-1} \\approx 3.96\\text{ m s}^{-1}',
        ],
      },
      {
        title: '(b) Solve for Required Release Distance $L$ Up the Frictionless Ramp',
        explanation:
          'Along the frictionless ramp of angle $\\theta = 37^\\circ$, vertical drop is $h = L\\sin\\theta$. Use energy conservation ($mgh = \\frac{1}{2}mv^2$, canceling $m$) to isolate $L$:',
        formula: 'm g(L\\sin\\theta) = \\frac{1}{2}m v^2 \\implies L = \\frac{v^2}{2g\\sin\\theta}',
        visual: 'p8-ramp-fbd',
        equations: [
          'L = \\frac{(3.960)^2}{2(9.8)(0.60)} = \\frac{15.68}{11.76} = 1.333\\text{ m} \\approx 1.33\\text{ m}',
        ],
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
        title: '(a) Vertical Equilibrium With a DOWNWARD Push Component (Sign Flip!)',
        explanation:
          'Because the push is directed $30^\\circ$ **below** the horizontal, its vertical component $F\\sin\\theta$ points **downward**—adding to the crate’s weight $mg$! Therefore the floor must push upward with $N = mg + F\\sin\\theta$:',
        formula: '\\sum F_y = 0 \\implies N - mg - F\\sin\\theta = 0 \\implies N = mg + F\\sin\\theta',
        visual: 'p9-pull-vs-push',
        equations: [
          'N = (10)(9.8) + 80\\sin 30^\\circ = 98 + 80(0.50)',
          'N = 98 + 40 = 138\\text{ N}',
        ],
      },
      {
        title: '(b) Calculate Kinetic Friction $f_k$ and Horizontal Acceleration $a$',
        explanation:
          'First compute $f_k = \\mu_k N$ using our enlarged normal force $138\\text{ N}$, then apply horizontal Newton’s Second Law ($F\\cos\\theta - f_k = ma$):',
        formula: 'f_k = \\mu_k N, \\qquad F\\cos\\theta - f_k = m a \\implies a = \\frac{F\\cos\\theta - f_k}{m}',
        equations: [
          'f_k = (0.40)(138\\text{ N}) = 55.2\\text{ N}',
          'F\\cos 30^\\circ = 80(0.8660) = 69.28\\text{ N}',
          'a = \\frac{69.28 - 55.2}{10} = \\frac{14.08}{10} = 1.41\\text{ m s}^{-2}',
        ],
      },
      {
        title: '(c) Physical Comparison: Higher Friction & Impossible Liftoff',
        explanation:
          'Pushing downward increases $N = mg + F\\sin\\theta$ strictly above $mg$, which directly increases kinetic friction $f_k = \\mu_k N$. Moreover, as $F$ grows, $N$ only becomes **larger**—it can never drop to zero, so liftoff is physically impossible when pushing downward.',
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
    title: 'Snow Sled: Liftoff Limit, Impulse & Graph-Area Distance',
    ibTopics: ['A.1', 'A.2'],
    whatsDifferent:
      'Turns Problem 9’s purely symbolic derivation into a concrete numerical sled scenario linking liftoff force $F_{\\max}$, acceleration, Impulse–Momentum speed, and $v$–$t$ triangle-area displacement!',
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
    hint: 'For liftoff, set $N = mg - F_{\\max}\\sin 37^\\circ = 0$. For part (b), verify $50\\text{ N} < F_{\\max}$, compute $N$ and $f_k$, then find $v(t) = a t$ (via the $a$–$t$ rectangle area or Impulse–Momentum $F_{\\text{net}}t = mv$) and take the triangle area under $v(t)$!',
    steps: [
      {
        title: '(a) Liftoff Pull Force $F_{\\max}$ (Condition: $N = 0$)',
        explanation:
          'The sled lifts off the snow the instant the upward rope component $F_{\\max}\\sin\\theta$ equals the sled’s full weight $mg$, making normal force $N = 0$:',
        formula: 'N = mg - F_{\\max}\\sin\\theta = 0 \\implies F_{\\max} = \\frac{mg}{\\sin\\theta}',
        visual: 'p9-pull-vs-push',
        equations: [
          'F_{\\max} = \\frac{(5.0)(9.8)}{0.60} = \\frac{49.0}{0.60} = 81.67\\text{ N} \\approx 81.7\\text{ N}',
        ],
      },
      {
        title: '(b) Compute Normal Force $N$ and Friction $f_k$ at $F = 50\\text{ N}$',
        explanation:
          'Check contact first: since $50\\text{ N} < 81.7\\text{ N}$, the sled stays firmly on the snow! Compute $N = mg - F\\sin 37^\\circ$ and then $f_k = \\mu_k N$:',
        formula: 'N = mg - F\\sin\\theta, \\qquad f_k = \\mu_k N',
        equations: [
          'N = (5.0)(9.8) - 50(0.60) = 49.0 - 30.0 = 19.0\\text{ N}',
          'f_k = (0.25)(19.0\\text{ N}) = 4.75\\text{ N}',
        ],
      },
      {
        title: '(b) Horizontal Acceleration via Newton’s Second Law',
        explanation:
          'Use the horizontal pull component $F\\cos 37^\\circ = 50(0.80) = 40.0\\text{ N}$ minus backward friction $4.75\\text{ N}$:',
        formula: 'F\\cos\\theta - f_k = m a \\implies a = \\frac{F\\cos\\theta - f_k}{m}',
        equations: [
          'a = \\frac{50(0.80) - 4.75}{5.0} = \\frac{40.0 - 4.75}{5.0} = \\frac{35.25}{5.0} = 7.05\\text{ m s}^{-2}',
        ],
      },
      {
        title: '(b) Final Speed & Distance After $3.0\\text{ s}$ via Motion Graph Areas',
        explanation:
          'Starting from rest ($v(0) = 0$) with constant acceleration $a = 7.05\\text{ m s}^{-2}$, the $a$–$t$ rectangle area (equivalently Impulse–Momentum $F_{\\text{net}}t = mv$) gives $v(3.0\\text{ s}) = a t$. Then the area of the $v$–$t$ right triangle ($\\frac{1}{2}\\times\\text{base}\\times\\text{height}$) gives distance $s$:',
        formula: 'v(t) = \\text{Area}_{a\\text{–}t} = a t, \\qquad s = \\text{Area}_{\\triangle} = \\frac{1}{2}\\,t\\,v(t)',
        visual: 'p9-motion-graphs',
        equations: [
          'v(3.0) = (7.05\\text{ m s}^{-2})(3.0\\text{ s}) = 21.15\\text{ m s}^{-1} \\approx 21.2\\text{ m s}^{-1}',
          's = \\text{Area}_{\\triangle} = \\frac{1}{2}(3.0\\text{ s})(21.15\\text{ m s}^{-1}) = 31.73\\text{ m} \\approx 31.7\\text{ m}',
        ],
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
        title: '(a) Derive and Solve Kepler’s Third Law for Orbital Radius $r$',
        explanation:
          'Combine gravity = centripetal force ($\\frac{GM_E m}{r^2} = \\frac{mv^2}{r}$) with circular speed ($v = \\frac{2\\pi r}{T}$) to eliminate $v$, isolate $r^3$, and take the cube root:',
        formula: '\\frac{G M_E}{r^2} = \\frac{4\\pi^2 r}{T^2} \\implies r = \\left(\\frac{G M_E T^2}{4\\pi^2}\\right)^{1/3}',
        visual: 'p10-circular-orbit',
        equations: [
          'r^3 = \\frac{(6.67\\times 10^{-11})(5.97\\times 10^{24})(86\\,400)^2}{4\\pi^2} = \\frac{2.972 \\times 10^{24}}{39.48} = 7.528 \\times 10^{22}\\text{ m}^3',
          'r = (7.528 \\times 10^{22})^{1/3} = 4.223 \\times 10^7\\text{ m} \\approx 4.22 \\times 10^7\\text{ m}',
        ],
      },
      {
        title: '(b) Subtract Earth’s Radius $R_E$ to Find Altitude Above the Surface',
        explanation:
          'Kepler’s Third Law always gives distance $r$ from Earth’s **center**! Subtract $R_E = 6.37 \\times 10^6\\text{ m} = 0.637 \\times 10^7\\text{ m}$ to get surface altitude $h$:',
        formula: 'h = r - R_E',
        equations: [
          'h = 4.223 \\times 10^7 - 0.637 \\times 10^7 = 3.586 \\times 10^7\\text{ m} \\approx 3.59 \\times 10^7\\text{ m}\\;(35\\,900\\text{ km})',
        ],
      },
      {
        title: '(c) Compute Circular Speed $v$ and Bound Total Energy $E$',
        explanation:
          'First find orbital speed from circumference over period, then apply the circular-orbit total energy shortcut $E = -E_k = -\\frac{1}{2}mv^2$:',
        formula: 'v = \\frac{2\\pi r}{T} \\qquad \\text{and} \\qquad E = -\\frac{G M_E m}{2r} = -\\frac{1}{2}m v^2',
        equations: [
          'v = \\frac{2\\pi(4.223 \\times 10^7\\text{ m})}{86\\,400\\text{ s}} = 3071\\text{ m s}^{-1} = 3.07 \\times 10^3\\text{ m s}^{-1}',
          'E = -\\frac{1}{2}(1200)(3071)^2 = -(600)(9.431 \\times 10^6) = -5.66 \\times 10^9\\text{ J}',
        ],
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
        title: '(a) Compute Total Circular Orbital Energy $E_1$ and $E_2$',
        explanation:
          'Apply the IB Data Booklet total circular orbit energy formula $E = -\\frac{GMm}{2r}$. Since $r_2 = 2 r_1$, notice $E_2$ is exactly half as negative as $E_1$:',
        formula: 'E = E_k + E_p = -\\frac{G M m}{2r}',
        visual: 'p10-circular-orbit',
        equations: [
          'E_1 = -\\frac{(6.67\\times 10^{-11})(4.0\\times 10^{24})(500)}{2(8.0\\times 10^6)} = -\\frac{1.334 \\times 10^{17}}{1.60 \\times 10^7} = -8.338 \\times 10^9\\text{ J}',
          'E_2 = \\frac{1}{2}E_1 = -4.169 \\times 10^9\\text{ J}',
        ],
      },
      {
        title: '(a) Find Minimum Thruster Work $\\Delta E = E_2 - E_1$ (Watch Double Negative!)',
        explanation:
          'Subtract initial energy from final energy—boosting to a higher orbit moves $E$ closer to $0$, so the thrusters must do **positive** work:',
        formula: 'W_{\\text{thrusters}} = \\Delta E = E_2 - E_1',
        equations: [
          '\\Delta E = (-4.169 \\times 10^9) - (-8.338 \\times 10^9) = +4.169 \\times 10^9\\text{ J} \\approx +4.17 \\times 10^9\\text{ J}',
        ],
      },
      {
        title: '(b) Orbital Period Ratio via Kepler’s Third Law ($T \\propto r^{3/2}$)',
        explanation:
          'Take the ratio of $T = 2\\pi\\sqrt{r^3/(GM)}$ for the two orbits so $2\\pi$, $G$, and $M$ all cancel cleanly, then plug in $r_2 / r_1 = 2$:',
        formula: 'T^2 \\propto r^3 \\implies \\frac{T_2}{T_1} = \\left(\\frac{r_2}{r_1}\\right)^{3/2}',
        equations: [
          '\\frac{T_2}{T_1} = 2^{3/2} = \\sqrt{2^3} = \\sqrt{8} = 2\\sqrt{2} \\approx 2.83',
        ],
      },
      {
        title: '(c) Speed Ratio in Elliptical Transfer Orbit via Angular Momentum Conservation',
        explanation:
          'At closest approach ($r_p = r_1$) and furthest distance ($r_a = r_2$), velocity is perpendicular to the radius vector, so $m r_p v_p = m r_a v_a$. Cancel $m$ and solve for $v_p / v_a$:',
        formula: 'm r_p v_p = m r_a v_a \\implies \\frac{v_p}{v_a} = \\frac{r_a}{r_p}',
        visual: 'p10-elliptical-apsides',
        equations: [
          '\\frac{v_p}{v_a} = \\frac{r_2}{r_1} = \\frac{1.6 \\times 10^7\\text{ m}}{8.0 \\times 10^6\\text{ m}} = 2.0',
        ],
      },
    ],
    finalAnswers: [
      '(a)\\; \\Delta E = +4.17 \\times 10^9\\text{ J}',
      '(b)\\; T_2 / T_1 = 2\\sqrt{2} \\approx 2.83',
      '(c)\\; v_p / v_a = 2.0',
    ],
  },
];
