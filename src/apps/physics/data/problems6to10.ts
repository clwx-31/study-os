import { ProblemData } from '../types';

export const PROBLEMS_6_TO_10: ProblemData[] = [
  // =========================================================================
  // PROBLEM 6: BLOCK SLIDING ON LONG SLAB
  // =========================================================================
  {
    id: 6,
    slug: 'block-on-slab-friction',
    title: 'Block Sliding on Long Slab',
    subtitle: 'Action–Reaction Friction FBD, Momentum Conservation, SUVAT & Work Done by Friction',
    worksheetTag: 'Mech 1 — Block on Slab Friction',
    ibTopics: ['A.1', 'A.2', 'A.3'],
    ibAlignmentSummary:
      'IB SL A.2 Momentum Conservation & Friction FBD ($F_f = \\mu_k N$), A.1 SUVAT ($v^2 = u^2 + 2as$), A.3 Work-Energy Theorem ($W = F s = \\Delta E_k$).',
    calculusPreview:
      'M_B v_0 = (M_B + M_S)v_f, \\qquad a_S = \\frac{\\mu_k M_B g}{M_S}, \\qquad v_f^2 = 2 a_S x_S',
    statement:
      'A small block of mass $M_B = 0.50\\text{ kg}$ is placed on a long slab of mass $M_S = 3.0\\text{ kg}$. Initially, the slab is at rest and the block has a speed $v_0 = 4.0\\text{ m s}^{-1}$ to the right. The coefficient of kinetic friction between the block and the slab is $\\mu_k = 0.20$, and there is no friction between the slab and the horizontal floor on which it moves. At some moment later, before the block reaches the right end of the slab, both the block and the slab attain identical speeds $v_f$.',
    givenSummary: [
      'Block mass $M_B = 0.50\\text{ kg}$, initial velocity $v_0 = 4.0\\text{ m s}^{-1}$ right',
      'Slab mass $M_S = 3.0\\text{ kg}$, initially at rest ($u_S = 0$)',
      'Kinetic friction coefficient between block and slab: $\\mu_k = 0.20$; frictionless floor',
      'IB standard gravitational field strength $g = 9.8\\text{ m s}^{-2}$',
    ],
    parts: [
      {
        id: 'a',
        label: '(a)',
        prompt:
          'Draw and label vectors to represent all forces acting on the block and on the slab as the block slides on the slab.',
        steps: [
          {
            id: '6a-1',
            phase: 'Diagram',
            title: 'Free-Body Diagrams with Newton’s 3rd Law Pairs',
            explanation:
              '**On the block ($M_B$):** Weight $M_B g$ down, normal force $N_B$ up, and kinetic friction $f_k$ **to the left** (opposing its rightward slide). **On the slab ($M_S$):** Weight $M_S g$ down, downward contact normal $N_B$ from the block, upward floor normal $N_{\\text{floor}} = (M_B + M_S)g$, and kinetic friction $f_k$ **to the right** (Newton’s 3rd Law partner—this is what accelerates the slab forward!).',
            diagramType: 'fbd-p6',
          },
        ],
        finalAnswer:
          '\\text{Block: } M_B g \\downarrow,\\; N_B \\uparrow,\\; f_k \\leftarrow \\qquad | \\qquad \\text{Slab: } M_S g \\downarrow,\\; N_B \\downarrow,\\; N_{\\text{floor}} \\uparrow,\\; f_k \\rightarrow',
      },
      {
        id: 'b',
        label: '(b)',
        prompt: 'Calculate the common final speed $v_f$.',
        steps: [
          {
            id: '6b-1',
            phase: 'Principle',
            title: 'Apply IB SL Conservation of Horizontal Momentum',
            explanation:
              'Because the floor is frictionless, no net horizontal external force acts on the block + slab system (the friction forces $-f_k$ and $+f_k$ are internal and cancel). Therefore total horizontal momentum is conserved:',
            equations: ['p_{\\text{before}} = p_{\\text{after}} \\implies M_B v_0 + 0 = (M_B + M_S)v_f'],
          },
          {
            id: '6b-2',
            phase: 'Substitution',
            title: 'Substitute Given Masses and Initial Speed',
            explanation: 'Plug in $M_B = 0.50\\text{ kg}$, $M_S = 3.0\\text{ kg}$, and $v_0 = 4.0\\text{ m s}^{-1}$:',
            equations: [
              'v_f = \\frac{M_B v_0}{M_B + M_S} = \\frac{(0.50)(4.0)}{0.50 + 3.0} = \\frac{2.0}{3.5} \\approx 0.571\\text{ m s}^{-1}',
            ],
          },
        ],
        finalAnswer: 'v_f = 0.57\\text{ m s}^{-1}',
      },
      {
        id: 'c',
        label: '(c)',
        prompt: 'Calculate the distance $x_S$ the slab has traveled at the moment it reaches $v_f$.',
        steps: [
          {
            id: '6c-1',
            phase: 'Substitution',
            title: 'Find Friction Force $f_k$ and Slab Acceleration $a_S$',
            explanation:
              'The normal force between the block and slab is $N_B = M_B g$, so kinetic friction is constant:',
            equations: [
              'f_k = \\mu_k M_B g = (0.20)(0.50)(9.8) = 0.98\\text{ N}',
              'a_S = \\frac{f_k}{M_S} = \\frac{0.98}{3.0} \\approx 0.327\\text{ m s}^{-2}',
            ],
          },
          {
            id: '6c-2',
            phase: 'Evaluation',
            title: 'Use IB SL SUVAT ($v^2 = u^2 + 2as$) Directly!',
            explanation:
              'Because $a_S$ is constant and the slab starts from rest ($u_S = 0$), plug straight into $v_f^2 = u_S^2 + 2 a_S x_S$:',
            equations: [
              'x_S = \\frac{v_f^2 - 0}{2 a_S} = \\frac{(0.5714)^2}{2(0.3267)} = \\frac{0.3265}{0.6533} \\approx 0.50\\text{ m}',
            ],
            note: 'Super clean double-check via IB SL Work-Energy on the slab: $f_k x_S = \\frac{1}{2}M_S v_f^2 \\implies x_S = \\frac{0.49\\text{ J}}{0.98\\text{ N}} = 0.50\\text{ m}$!',
          },
        ],
        finalAnswer: 'x_S = 0.50\\text{ m}',
      },
      {
        id: 'd',
        label: '(d)',
        prompt:
          'Calculate the work done by friction on the slab from the beginning of its motion until it reaches $v_f$.',
        steps: [
          {
            id: '6d-1',
            phase: 'Evaluation',
            title: 'Use IB SL Work ($W = F s\\cos\\theta$) — Check with $\\Delta E_k$',
            explanation:
              'Friction pushes the slab **to the right**, in the **same direction** as its displacement ($\\theta = 0^\\circ, \\cos 0^\\circ = +1$), so friction does **positive** work on the slab:',
            equations: [
              'W_{f\\text{ on slab}} = f_k x_S \\cos 0^\\circ = (0.98\\text{ N})(0.50\\text{ m}) = +0.49\\text{ J}',
            ],
          },
          {
            id: '6d-2',
            phase: 'Result',
            title: 'Verify with the Work-Energy Theorem ($W_{\\text{net}} = \\Delta E_k$)',
            explanation: 'Since friction is the only horizontal force on the slab, work done must equal its kinetic energy gain:',
            equations: [
              '\\Delta E_{k,\\text{slab}} = \\frac{1}{2}M_S v_f^2 - 0 = \\frac{1}{2}(3.0)(0.5714)^2 = +0.49\\text{ J}',
            ],
          },
        ],
        finalAnswer: 'W_{f \\text{ on slab}} = +0.49\\text{ J}',
      },
    ],
    quiz: [
      {
        id: 'q6-1',
        question: 'What is the sign of the work done by kinetic friction on the slab as it speeds up?',
        options: [
          'Negative, because friction always does negative work.',
          'Positive, because friction acts rightward in the same direction as the slab’s displacement.',
          'Zero, because the floor is frictionless.',
          'Negative, because total mechanical energy of the system decreases.',
        ],
        correctIndex: 1,
        explanation:
          'Friction on the slab points right—in the direction the slab moves ($\\cos 0^\\circ = +1$)—accelerating it from rest and doing $+0.49\\text{ J}$ of positive work.',
        steps: [
          {
            label: 'Step 1: Check Angle Between Force and Displacement',
            content: 'Friction accelerates the slab to the right, so $\\theta = 0^\\circ$:',
            equation: 'W = f_k x_S \\cos 0^\\circ = +0.49\\text{ J} > 0',
          },
        ],
      },
      {
        id: 'q6-2',
        question: 'What is the magnitude of the upward normal force exerted by the floor on the slab?',
        options: ['$M_S g$', '$M_B g$', '$(M_B + M_S)g$', '$(M_S - M_B)g$'],
        correctIndex: 2,
        explanation:
          'Vertically, the slab feels its own weight $M_S g$ plus the downward contact normal $N_B = M_B g$ from the block, so the floor pushes up with $(M_B + M_S)g$.',
        steps: [
          {
            label: 'Step 1: Vertical Equilibrium on the Slab',
            content: 'Upward forces equal downward forces on the slab:',
            equation: 'N_{\\text{floor}} = M_S g + N_B = (M_S + M_B)g',
          },
        ],
      },
      {
        id: 'q6-3',
        question: 'Which IB SL SUVAT equation finds the slab distance $x_S$ most directly once $v_f$ and $a_S$ are known?',
        options: [
          '$v = u + at$',
          '$v^2 = u^2 + 2as$',
          '$s = ut$',
          '$F = ma$',
        ],
        correctIndex: 1,
        explanation:
          'Because we know $u = 0$, $v = v_f$, and constant $a = a_S$ without needing time $t$, $v^2 = u^2 + 2as$ gives $x_S = v_f^2 / (2a_S)$ in one line.',
        steps: [
          {
            label: 'Step 1: Pick the Time-Independent SUVAT Formula',
            content: 'Use $v^2 = u^2 + 2as$ with $u = 0$:',
            equation: 'x_S = \\frac{v_f^2}{2a_S} = \\frac{(0.571)^2}{2(0.327)} = 0.50\\text{ m}',
          },
        ],
      },
    ],
    flashcards: [
      {
        id: 'fc6-1',
        front: 'Direction of kinetic friction on the block vs. on the slab (Problem 6)',
        back: 'Left on the block (slowing it down) and RIGHT on the slab (Newton’s 3rd Law pair, speeding the slab up!).',
        equation: 'f_k = \\mu_k M_B g',
      },
      {
        id: 'fc6-2',
        front: 'Fast IB SL double-check for work done by friction on the slab',
        back: 'Both $W = f_k x_S$ and $\\Delta E_k = \\frac{1}{2}M_S v_f^2$ must give the exact same answer ($+0.49\\text{ J}$).',
        equation: 'W = f_k x_S = \\frac{1}{2}M_S v_f^2 = +0.49\\text{ J}',
      },
    ],
  },

  // =========================================================================
  // PROBLEM 7: NONLINEAR SPRING F(x) = Ax^2
  // =========================================================================
  {
    id: 7,
    slug: 'nonlinear-spring-ax2',
    title: 'Nonlinear Spring $F(x) = Ax^2$',
    subtitle: 'IB Lab Linearization, Area-Under-Curve Integral & Cart Impact Speed',
    worksheetTag: 'Mech 2 — Nonlinear Spring Lab',
    ibTopics: ['A.3'],
    ibAlignmentSummary:
      'IB SL Data Linearization ($F$ vs. $x^2$), gentle power-rule work integral $W = \\int Ax^2\\,dx$ (area under $F$–$x$), and IB SL Energy Conservation.',
    calculusPreview: 'F(x) = Ax^2 \\implies W = \\int_0^{0.10} Ax^2\\,dx = \\frac{1}{3}A(0.10)^3',
    statement:
      'A nonlinear spring is compressed various distances $x$, and the force $F$ required to compress it is measured for each distance (see data table below). Assume that the magnitude of the force applied by the spring is of the form $F(x) = Ax^2$. The spring is then placed horizontally on a frictionless floor with one end fixed to a wall. A cart of mass $0.50\\text{ kg}$ collides head-on with the free end, compressing it a maximum distance of $0.10\\text{ m}$.',
    givenSummary: [
      'Nonlinear force law: $F(x) = A x^2$',
      'Five experimental $(x, F)$ measurements from $x = 0.05\\text{ m}$ to $0.25\\text{ m}$',
      'Horizontal cart mass $m = 0.50\\text{ kg}$, frictionless floor, maximum compression $x_{\\max} = 0.10\\text{ m}$',
    ],
    dataTable: {
      headers: ['$x\\;(\\text{m})$', '$F\\;(\\text{N})$', '$x^2\\;(\\text{m}^2)$ (computed)'],
      rows: [
        ['0.05', '4', '0.0025'],
        ['0.10', '17', '0.0100'],
        ['0.15', '38', '0.0225'],
        ['0.20', '68', '0.0400'],
        ['0.25', '106', '0.0625'],
      ],
    },
    parts: [
      {
        id: 'a-c',
        label: '(a)–(c)',
        prompt:
          '(a) Which quantities should be graphed to yield a straight line whose slope gives $A$? (b) Compute the missing column values with units. (c) Plot the linearized graph with labeled axes and scales.',
        steps: [
          {
            id: '7ac-1',
            phase: 'Principle',
            title: 'IB Lab Linearization: Match $F = Ax^2$ to $y = mx + c$',
            explanation:
              'Plot **$F$ (in $\\text{N}$) on the vertical axis** against **$x^2$ (in $\\text{m}^2$) on the horizontal axis**. Because $F = A(x^2) + 0$, the data lie on a straight line through the origin with gradient equal to $A$.',
            equations: ['y = m X + c \\quad \\Longleftrightarrow \\quad F = A(x^2) + 0, \\qquad \\text{gradient} = A'],
          },
          {
            id: '7ac-2',
            phase: 'Evaluation',
            title: 'Compute $x^2$ in $\\text{m}^2$ for Each Row',
            explanation: 'Square each displacement measurement $x$:',
            equations: [
              '(0.05)^2 = 0.0025,\\quad (0.10)^2 = 0.0100,\\quad (0.15)^2 = 0.0225,\\quad (0.20)^2 = 0.0400,\\quad (0.25)^2 = 0.0625\\;\\text{m}^2',
            ],
          },
          {
            id: '7ac-3',
            phase: 'Diagram',
            title: 'Linearized Graph ($F$ vs. $x^2$)',
            explanation:
              'Draw the best-fit straight line through the origin and the 5 plotted points:',
            diagramType: 'sketch-p7',
          },
        ],
        finalAnswer: '\\text{Plot } F\\;(\\text{N}) \\text{ vs. } x^2\\;(\\text{m}^2) \\text{ to get a straight line through } (0,0) \\text{ of slope } A.',
      },
      {
        id: 'd',
        label: '(d)',
        prompt: 'Using your linearized graph, calculate the constant $A$ (including units).',
        steps: [
          {
            id: '7d-1',
            phase: 'Evaluation',
            title: 'Find the Gradient from Two Widely Spaced Points on the Best-Fit Line',
            explanation:
              'Using $(0, 0)$ and $(0.0625\\text{ m}^2, 106\\text{ N})$ on the best-fit line:',
            equations: [
              'A = \\frac{\\Delta F}{\\Delta(x^2)} = \\frac{106 - 0}{0.0625 - 0} \\approx 1696 \\approx 1.7 \\times 10^3\\text{ N m}^{-2}',
            ],
            note: 'Always include units! Since $A = F / x^2$, its SI units are $\\text{N m}^{-2}$.',
          },
        ],
        finalAnswer: 'A \\approx 1.70 \\times 10^3\\text{ N m}^{-2}',
      },
      {
        id: 'e',
        label: '(e)',
        prompt:
          'Calculate the work done by the cart in compressing the spring $0.10\\text{ m}$ from its equilibrium length.',
        steps: [
          {
            id: '7e-1',
            phase: 'Integral Setup',
            title: 'Area Under Curved $F(x)$ Graph — One Simple Power-Rule Integral',
            explanation:
              'Because $F(x) = Ax^2$ is curved (NOT a straight Hooke’s-law triangle!), you cannot use $\\frac{1}{2}kx^2$. Instead, work equals the area under the $F$–$x$ curve from $0$ to $0.10\\text{ m}$, which is just one easy power-rule integral ($\\int x^2\\,dx = \\frac{1}{3}x^3$):',
            equations: [
              'W = \\int_0^{0.10} A x^2\\,dx = \\left[\\frac{1}{3}A x^3\\right]_0^{0.10} = \\frac{1}{3}A(0.10)^3',
            ],
          },
          {
            id: '7e-2',
            phase: 'Evaluation',
            title: 'Substitute $A = 1700\\text{ N m}^{-2}$',
            explanation: 'Evaluate numerically:',
            equations: ['W = \\frac{1}{3}(1700)(0.0010) \\approx 0.567\\text{ J} \\approx 0.57\\text{ J}'],
          },
        ],
        finalAnswer: 'W = \\frac{1}{3}A(0.10)^3 \\approx 0.57\\text{ J}',
      },
      {
        id: 'f',
        label: '(f)',
        prompt: 'Calculate the speed of the $0.50\\text{ kg}$ cart just before it strikes the spring.',
        steps: [
          {
            id: '7f-1',
            phase: 'Principle',
            title: 'Apply IB SL Conservation of Energy ($E_k = W_{\\text{spring}}$)',
            explanation:
              'On a frictionless horizontal floor, all of the cart’s initial kinetic energy converts into the $0.567\\text{ J}$ of elastic energy stored in the compressed spring:',
            equations: ['\\frac{1}{2}m v_0^2 = W = 0.567\\text{ J}'],
          },
          {
            id: '7f-2',
            phase: 'Result',
            title: 'Solve for $v_0$',
            explanation: 'Substitute $m = 0.50\\text{ kg}$:',
            equations: [
              'v_0 = \\sqrt{\\frac{2W}{m}} = \\sqrt{\\frac{2(0.567)}{0.50}} = \\sqrt{2.27} \\approx 1.5\\text{ m s}^{-1}',
            ],
          },
        ],
        finalAnswer: 'v_0 \\approx 1.5\\text{ m s}^{-1}',
      },
    ],
    quiz: [
      {
        id: 'q7-1',
        question: 'Why can’t you compute the spring energy of $F(x) = Ax^2$ using $\\frac{1}{2}F x$?',
        options: [
          'Because the spring is horizontal.',
          'Because $F(x) = Ax^2$ is a parabola, not a triangle; the area under $Ax^2$ is $\\frac{1}{3}Ax^3$ (not $\\frac{1}{2}Ax^3$).',
          'Because $A$ has units of $\\text{N m}^{-1}$.',
          'Because work does not equal area under $F$–$x$.',
        ],
        correctIndex: 1,
        explanation:
          'A linear Hooke’s-law graph is a triangle (area $\\frac{1}{2}bh$), whereas a parabola $Ax^2$ has area $\\int_0^x Ax^2\\,dx = \\frac{1}{3}Ax^3$.',
        steps: [
          {
            label: 'Step 1: Integrate the Power Law',
            content: 'Area under $F = Ax^2$ from $0$ to $x$:',
            equation: 'W = \\int_0^x A x^2\\,dx = \\frac{1}{3}Ax^3',
          },
        ],
      },
      {
        id: 'q7-2',
        question: 'What are the SI units of the constant $A$ in $F(x) = Ax^2$?',
        options: ['$\\text{N m}$', '$\\text{N m}^{-1}$', '$\\text{N m}^{-2}$', '$\\text{J m}^{-2}$'],
        correctIndex: 2,
        explanation: 'Rearranging $A = F / x^2$ gives units of $\\text{N} / \\text{m}^2 = \\text{N m}^{-2}$.',
        steps: [
          {
            label: 'Step 1: Isolate $A$ and Check Units',
            content: 'Divide force (N) by squared distance ($\\text{m}^2$):',
            equation: '[A] = \\frac{[F]}{[x^2]} = \\text{N m}^{-2}',
          },
        ],
      },
      {
        id: 'q7-3',
        question: 'If the cart hits the nonlinear spring ($U = \\frac{1}{3}Ax^3$) at $2v_0$, how does $x_{\\max}$ change?',
        options: [
          'It doubles ($2x_{\\max}$).',
          'It increases by $4^{1/3} \\approx 1.59\\times$.',
          'It quadruples ($4x_{\\max}$).',
          'It increases by $\\sqrt{2}$.',
        ],
        correctIndex: 1,
        explanation:
          'Doubling $v_0$ quadruples kinetic energy ($\\frac{1}{2}mv^2$), so $x_{\\max}^3$ quadruples and $x_{\\max}$ grows by $\\sqrt[3]{4} \\approx 1.59$.',
        steps: [
          {
            label: 'Step 1: Equate Energy Scaling',
            content: 'Since $\\frac{1}{3}Ax_{\\max}^3 = \\frac{1}{2}mv_0^2 \\implies x_{\\max}^3 \\propto v_0^2$:',
            equation: '\\frac{x_{\\text{new}}}{x_{\\max}} = (2^2)^{1/3} = 4^{1/3} \\approx 1.59',
          },
        ],
      },
    ],
    flashcards: [
      {
        id: 'fc7-1',
        front: 'Area under a nonlinear spring curve $F(x) = Ax^2$',
        back: 'Use the simple power-rule integral: $\\int_0^x Ax^2\\,dx = \\frac{1}{3}Ax^3$ (never $\\frac{1}{2}kx^2$!).',
        equation: 'W = U(x) = \\frac{1}{3}Ax^3',
      },
      {
        id: 'fc7-2',
        front: 'How to linearize $F = Ax^2$ on an IB Physics SL lab / Paper 1B',
        back: 'Plot $F$ (y-axis) vs. $x^2$ (x-axis). The gradient of the straight line through $(0,0)$ equals $A$ (units: $\\text{N m}^{-2}$).',
        equation: 'A = \\frac{\\Delta F}{\\Delta(x^2)}',
      },
    ],
  },

  // =========================================================================
  // PROBLEM 8: RAMP TO TABLE EDGE PROJECTILE
  // =========================================================================
  {
    id: 8,
    slug: 'hoop-ramp-projectile',
    title: 'Ramp to Table Edge Projectile',
    subtitle: 'Incline Acceleration, Energy Conservation & Horizontal SUVAT Projectile Range',
    worksheetTag: 'Mech 3 — Ramp & Table Projectile',
    ibTopics: ['A.1', 'A.2', 'A.3'],
    ibAlignmentSummary:
      'IB SL A.2 Inclined Plane ($a = g\\sin\\theta$), A.3 Conservation of Energy ($v = \\sqrt{2gL\\sin\\theta}$), and A.1 Horizontal Projectile SUVAT ($H = \\frac{1}{2}gt^2$).',
    classNote:
      'Default view follows your class worksheet instruction ("ignore rotating", part (d) omitted). Use the toggle if you want to compare the rolling-hoop extension.',
    calculusPreview:
      'a = g\\sin\\theta, \\qquad v = \\sqrt{2gL\\sin\\theta}, \\qquad x = v\\sqrt{\\frac{2H}{g}} = 2\\sqrt{HL\\sin\\theta}',
    statement:
      'An object of mass $M$ (originally a thin hoop of radius $R$ and rotational inertia $MR^2$, with handwritten class instruction **"ignore rotating"** for parts (a)–(b), and part (d) crossed out) is released from rest from the top of a ramp of length $L$ inclined at angle $\\theta$ to a horizontal tabletop. The table has height $H$ above the floor. After reaching the bottom of the ramp, it travels horizontally off the table edge and lands on the floor. Express all algebraic answers in terms of $M, L, \\theta, H$, and fundamental constants.',
    givenSummary: [
      'Ramp length $L$ inclined at angle $\\theta$ above the horizontal tabletop (vertical drop $h = L\\sin\\theta$)',
      'Tabletop height $H$ above the floor; released from rest ($u = 0$) at top of ramp',
      'Default mode: **IB SL Non-Rotating ("ignore rotating")**',
      'Optional comparison toggle: **Rolling Hoop ($I = MR^2$)**',
    ],
    parts: [
      {
        id: 'a',
        label: '(a)',
        prompt:
          'Derive an expression for the acceleration of the object as it moves down the ramp (IB SL Default: ignoring rotation).',
        steps: [
          {
            id: '8a-1',
            phase: 'Principle',
            title: 'Resolve Weight Along the Frictionless Ramp',
            explanation:
              'Ignoring rotation and friction, the only force acting parallel to the incline is the down-ramp component of weight, $M g\\sin\\theta$. Apply IB SL Newton’s Second Law ($F_{\\text{net}} = Ma$):',
            equations: ['M g\\sin\\theta = M a \\implies a = g\\sin\\theta'],
            note: 'Mass $M$ cancels completely—any frictionless sliding object accelerates down an incline at $g\\sin\\theta$.',
          },
        ],
        finalAnswer: 'a = g\\sin\\theta',
      },
      {
        id: 'b',
        label: '(b)',
        prompt:
          'Derive an expression for the speed of the object when it reaches the bottom of the ramp of length $L$ (IB SL Default: ignoring rotation).',
        steps: [
          {
            id: '8b-1',
            phase: 'Principle',
            title: 'Use IB SL SUVAT ($v^2 = u^2 + 2as$) OR Energy Conservation!',
            explanation:
              'Both IB SL methods give the exact same answer in two lines! Using constant-acceleration SUVAT with $u = 0$, $a = g\\sin\\theta$, and $s = L$:',
            equations: ['v^2 = 0^2 + 2(g\\sin\\theta)L \\implies v = \\sqrt{2gL\\sin\\theta}'],
          },
          {
            id: '8b-2',
            phase: 'Concept',
            title: 'Quick Energy Conservation Check',
            explanation:
              'The vertical drop down the ramp is $h = L\\sin\\theta$, so $Mgh = \\frac{1}{2}Mv^2 \\implies v = \\sqrt{2gL\\sin\\theta}$. Both agree!',
          },
        ],
        finalAnswer: 'v = \\sqrt{2gL\\sin\\theta}',
      },
      {
        id: 'c',
        label: '(c)',
        prompt:
          'Derive an expression for the horizontal distance $x$ from the edge of the table to where the object lands on the floor.',
        steps: [
          {
            id: '8c-1',
            phase: 'Substitution',
            title: 'Find Time of Flight $t$ Using Vertical IB SL SUVAT',
            explanation:
              'Leaving the horizontal tabletop, initial vertical velocity is $u_y = 0$, vertical displacement is $H$, and vertical acceleration is $g$:',
            equations: ['H = 0 + \\frac{1}{2}gt^2 \\implies t = \\sqrt{\\frac{2H}{g}}'],
          },
          {
            id: '8c-2',
            phase: 'Result',
            title: 'Multiply Constant Horizontal Speed $v$ by Time $t$',
            explanation:
              'With no air resistance, horizontal speed stays constant at $v = \\sqrt{2gL\\sin\\theta}$:',
            equations: [
              'x = v\\,t = \\sqrt{2gL\\sin\\theta}\\cdot\\sqrt{\\frac{2H}{g}} = \\sqrt{4HL\\sin\\theta} = 2\\sqrt{HL\\sin\\theta}',
            ],
            note: 'Notice $g$ cancels out completely—the landing distance would be identical on the Moon!',
          },
        ],
        finalAnswer: 'x = 2\\sqrt{HL\\sin\\theta}',
      },
    ],
    rollingExtensionParts: [
      {
        id: 'a',
        label: '(a) [Rolling]',
        prompt:
          'Rolling Comparison: Derive the acceleration of the center of mass of the thin hoop ($I = MR^2$) rolling without slipping.',
        steps: [
          {
            id: '8ra-1',
            phase: 'Principle',
            title: 'Energy Split for a Rolling Hoop ($I = MR^2$)',
            explanation:
              'For a thin hoop rolling without slipping ($\\omega = v/R$), rotational kinetic energy equals translational kinetic energy: $E_{k,\\text{rot}} = \\frac{1}{2}(MR^2)(v/R)^2 = \\frac{1}{2}Mv^2$. So total $E_k = Mv^2$ (twice a sliding block!), which cuts the acceleration in half:',
            equations: [
              'Mg(s\\sin\\theta) = \\frac{1}{2}Mv^2 + \\frac{1}{2}Mv^2 = Mv^2 \\implies v^2 = g\\sin\\theta\\cdot s',
              '\\text{Compare to } v^2 = 2as \\implies a = \\frac{1}{2}g\\sin\\theta',
            ],
          },
        ],
        finalAnswer: 'a = \\frac{1}{2}g\\sin\\theta',
      },
      {
        id: 'b',
        label: '(b) [Rolling]',
        prompt: 'Rolling Comparison: Derive the speed $v$ of the rolling hoop at the bottom of the ramp.',
        steps: [
          {
            id: '8rb-1',
            phase: 'Evaluation',
            title: 'Apply Energy Conservation at $s = L$',
            explanation: 'Since $MgL\\sin\\theta = \\frac{1}{2}Mv^2 + \\frac{1}{2}Mv^2 = Mv^2$:',
            equations: ['v = \\sqrt{gL\\sin\\theta}'],
          },
        ],
        finalAnswer: 'v = \\sqrt{gL\\sin\\theta}',
      },
      {
        id: 'c',
        label: '(c) [Rolling]',
        prompt: 'Rolling Comparison: Derive the horizontal landing distance $x$ for the rolling hoop.',
        steps: [
          {
            id: '8rc-1',
            phase: 'Result',
            title: 'Multiply Rolling Speed by the Same Fall Time $t = \\sqrt{2H/g}$',
            explanation: 'Vertical fall time is unchanged, so:',
            equations: [
              'x_{\\text{roll}} = \\sqrt{gL\\sin\\theta}\\cdot\\sqrt{\\frac{2H}{g}} = \\sqrt{2HL\\sin\\theta}',
            ],
          },
        ],
        finalAnswer: 'x_{\\text{roll}} = \\sqrt{2HL\\sin\\theta}',
      },
    ],
    quiz: [
      {
        id: 'q8-1',
        question:
          'If this exact ramp-and-table experiment is performed on the Moon (where $g_{\\text{Moon}} = g/6$), how does the horizontal landing distance $x$ change?',
        options: [
          'It becomes $6\\times$ larger.',
          'It stays completely unchanged ($x = 2\\sqrt{HL\\sin\\theta}$ does not depend on $g$).',
          'It becomes $\\sqrt{6}\\times$ smaller.',
          'It becomes $6\\times$ smaller.',
        ],
        correctIndex: 1,
        explanation:
          'Lower $g$ slows the launch speed by $\\sqrt{g}$, but increases the fall time by $1/\\sqrt{g}$, so $g$ cancels out identically!',
        steps: [
          {
            label: 'Step 1: Check $g$-Dependence in $x = v\\,t$',
            content: 'Multiply launch speed $v \\propto \\sqrt{g}$ by fall time $t \\propto 1/\\sqrt{g}$:',
            equation: 'x = \\sqrt{2gL\\sin\\theta}\\cdot\\sqrt{\\frac{2H}{g}} = 2\\sqrt{HL\\sin\\theta}',
          },
        ],
      },
      {
        id: 'q8-2',
        question:
          'Compared to the non-rotating IB SL object, where does a rolling thin hoop ($I = MR^2$) land on the floor?',
        options: [
          'At the exact same distance.',
          'Closer to the table by a factor of $1/\\sqrt{2} \\approx 0.71$.',
          'Farther by a factor of $\\sqrt{2}$.',
          'Half as far ($0.50\\times$).',
        ],
        correctIndex: 1,
        explanation:
          'Half of the hoop’s gravitational energy goes into spinning, so its launch speed is $1/\\sqrt{2}$ times the sliding speed, making its landing range $1/\\sqrt{2}$ as far.',
        steps: [
          {
            label: 'Step 1: Ratio of Horizontal Ranges',
            content: 'Divide rolling range by sliding range:',
            equation: '\\frac{x_{\\text{roll}}}{x_{\\text{slide}}} = \\frac{\\sqrt{2HL\\sin\\theta}}{2\\sqrt{HL\\sin\\theta}} = \\frac{1}{\\sqrt{2}}',
          },
        ],
      },
      {
        id: 'q8-3',
        question:
          'Which IB SL SUVAT equation gives the fall time $t$ from the horizontal tabletop of height $H$?',
        options: [
          '$H = \\frac{1}{2}gt^2 \\implies t = \\sqrt{2H/g}$',
          '$H = vt$',
          '$v = gH$',
          '$t = H/g$',
        ],
        correctIndex: 0,
        explanation:
          'Vertical and horizontal projectile motions are independent. With $u_y = 0$, $s = ut + \\frac{1}{2}at^2$ simplifies to $H = \\frac{1}{2}gt^2$.',
        steps: [
          {
            label: 'Step 1: Apply Vertical SUVAT with $u_y = 0$',
            content: 'Substitute $s = H$, $u_y = 0$, and $a_y = g$:',
            equation: 'H = \\frac{1}{2}gt^2 \\implies t = \\sqrt{\\frac{2H}{g}}',
          },
        ],
      },
    ],
    flashcards: [
      {
        id: 'fc8-1',
        front: 'Two-step IB SL solution for the Ramp → Table Edge Projectile (Problem 8)',
        back: '1) Ramp speed from energy or SUVAT: $v = \\sqrt{2gL\\sin\\theta}$. 2) Fall time from vertical SUVAT: $t = \\sqrt{2H/g}$. Multiply $x = vt$.',
        equation: 'x = 2\\sqrt{HL\\sin\\theta}',
      },
      {
        id: 'fc8-2',
        front: 'Why does gravity $g$ cancel out of the landing distance $x$?',
        back: 'Stronger gravity makes the object exit faster ($v \\propto \\sqrt{g}$) but fall to the floor sooner ($t \\propto 1/\\sqrt{g}$); the two effects cancel exactly.',
        equation: 'x = \\sqrt{2gL\\sin\\theta}\\sqrt{\\frac{2H}{g}} = 2\\sqrt{HL\\sin\\theta}',
      },
    ],
  },

  // =========================================================================
  // PROBLEM 9: BLOCK PULLED AT ANGLE θ & LIFTOFF
  // =========================================================================
  {
    id: 9,
    slug: 'angled-pull-friction-liftoff',
    title: 'Block Pulled at Angle $\\theta$ & Liftoff',
    subtitle: 'Force Resolution, Normal Reaction, Kinetic Friction, SUVAT Graphs & Liftoff',
    worksheetTag: 'Mech 1 — Angled Pull & Liftoff',
    ibTopics: ['A.1', 'A.2'],
    ibAlignmentSummary:
      'IB SL A.2 Force Components, Normal Force & Friction ($F_f = \\mu_k N$), Liftoff Threshold ($N = 0$), and A.1 Constant-Acceleration SUVAT Graphs.',
    calculusPreview:
      'N = mg - F_1\\sin\\theta, \\qquad \\mu_k = \\frac{F_1\\cos\\theta - ma_1}{mg - F_1\\sin\\theta}, \\qquad F_{\\max} = \\frac{mg}{\\sin\\theta}',
    statement:
      'A block of mass $m$ is pulled along a rough horizontal surface by a constant applied force of magnitude $F_1$ that acts at an angle $\\theta$ above the horizontal. The acceleration of the block is $a_1$. Express all algebraic answers in terms of $m$, $F_1$, $\\theta$, $a_1$, and fundamental constants.',
    givenSummary: [
      'Block mass $m$ on rough horizontal surface (kinetic friction coefficient $\\mu_k$)',
      'Constant pull force $F_1$ at angle $\\theta$ above the horizontal',
      'Observed horizontal acceleration $a_1$; starts from rest ($u = 0$) at $t = 0$ for part (d)',
    ],
    parts: [
      {
        id: 'a',
        label: '(a)',
        prompt: 'Draw and label a free-body diagram showing all the forces acting on the block.',
        steps: [
          {
            id: '9a-1',
            phase: 'Diagram',
            title: 'Four Forces Acting on the Pulled Block',
            explanation:
              'Draw the four actual physical forces (do not draw components as extra arrows on an IB exam FBD—keep them dashed if shown for working): **Weight $mg$** down, **Normal force $N$** up, **Kinetic friction $f_k$** left, and **Applied force $F_1$** up-right at angle $\\theta$.',
            diagramType: 'fbd-p9',
          },
        ],
        finalAnswer: '\\text{Weight } mg\\downarrow,\\; \\text{Normal } N\\uparrow,\\; \\text{Friction } f_k\\leftarrow,\\; \\text{Pull } F_1\\text{ at angle }\\theta',
      },
      {
        id: 'b',
        label: '(b)',
        prompt: 'Derive an expression for the normal force $N$ exerted by the surface on the block.',
        steps: [
          {
            id: '9b-1',
            phase: 'Principle',
            title: 'Vertical Equilibrium ($\\sum F_y = 0$)',
            explanation:
              'While the block slides along the surface without lifting off, vertical acceleration is zero ($a_y = 0$). Resolve $F_1$ into upward component $F_1\\sin\\theta$ and horizontal component $F_1\\cos\\theta$:',
            equations: ['N + F_1\\sin\\theta = mg \\implies N = mg - F_1\\sin\\theta'],
            note: 'Pulling upward reduces the normal force below $mg$, which also reduces kinetic friction!',
          },
        ],
        finalAnswer: 'N = mg - F_1\\sin\\theta',
      },
      {
        id: 'c',
        label: '(c)',
        prompt:
          'Derive an expression for the coefficient of kinetic friction $\\mu_k$ between the block and the surface.',
        steps: [
          {
            id: '9c-1',
            phase: 'Principle',
            title: 'Apply Horizontal Newton’s Second Law ($\\sum F_x = ma_1$)',
            explanation:
              'Horizontally, $F_1\\cos\\theta$ pulls forward while kinetic friction $f_k = \\mu_k N$ opposes motion:',
            equations: ['F_1\\cos\\theta - \\mu_k N = m a_1'],
          },
          {
            id: '9c-2',
            phase: 'Result',
            title: 'Substitute $N = mg - F_1\\sin\\theta$ and Solve for $\\mu_k$',
            explanation: 'Isolate $\\mu_k$:',
            equations: [
              '\\mu_k N = F_1\\cos\\theta - m a_1 \\implies \\mu_k = \\frac{F_1\\cos\\theta - m a_1}{mg - F_1\\sin\\theta}',
            ],
          },
        ],
        finalAnswer: '\\mu_k = \\frac{F_1\\cos\\theta - m a_1}{mg - F_1\\sin\\theta}',
      },
      {
        id: 'd',
        label: '(d)',
        prompt:
          'Sketch graphs of the speed $v(t)$ and displacement $x(t)$ of the block as functions of time $t$ if the block started from rest at $x = 0, t = 0$.',
        steps: [
          {
            id: '9d-1',
            phase: 'Principle',
            title: 'Apply IB SL SUVAT Equations for Constant Acceleration $a_1$',
            explanation:
              'With $u = 0$ and constant acceleration $a_1$, IB SL SUVAT directly gives both functions of time:',
            equations: [
              'v(t) = u + a_1 t = a_1 t \\quad (\\text{straight line through origin, gradient } a_1)',
              'x(t) = ut + \\frac{1}{2}a_1 t^2 = \\frac{1}{2}a_1 t^2 \\quad (\\text{upward parabola, flat tangent at } t = 0)',
            ],
          },
          {
            id: '9d-2',
            phase: 'Diagram',
            title: 'Sketches of $v(t)$ and $x(t)$',
            explanation:
              'Note the gentle calculus check: the gradient of $x(t)$ is $v(t) = a_1 t$ (starts at $0$ and gets steeper), and the area under the $v(t)$ triangle is $\\frac{1}{2}(t)(a_1 t) = \\frac{1}{2}a_1 t^2 = x(t)$!',
            diagramType: 'sketch-p9',
          },
        ],
        finalAnswer: 'v(t) = a_1 t \\;(\\text{linear}), \\qquad x(t) = \\frac{1}{2}a_1 t^2 \\;(\\text{parabolic})',
      },
      {
        id: 'e',
        label: '(e)',
        prompt:
          'If the applied force is large enough, the block will lose contact with the surface. Derive an expression for the magnitude of the greatest acceleration $a_{\\max}$ the block can have and still maintain contact with the ground.',
        steps: [
          {
            id: '9e-1',
            phase: 'Principle',
            title: 'Liftoff Threshold Occurs When Normal Force Drops to Zero ($N = 0$)',
            explanation:
              'Just as the block is about to lift off the floor, contact vanishes so $N = 0$—which also makes friction $f_k = \\mu_k N = 0$!',
            equations: ['N = mg - F_{\\max}\\sin\\theta = 0 \\implies F_{\\max} = \\frac{mg}{\\sin\\theta}'],
          },
          {
            id: '9e-2',
            phase: 'Result',
            title: 'Find Maximum Horizontal Acceleration $a_{\\max}$',
            explanation:
              'Plug $F_{\\max}$ and $f_k = 0$ into horizontal Newton’s Second Law ($F_{\\max}\\cos\\theta = m a_{\\max}$):',
            equations: [
              'm a_{\\max} = F_{\\max}\\cos\\theta = \\left(\\frac{mg}{\\sin\\theta}\\right)\\cos\\theta \\implies a_{\\max} = g\\cot\\theta = \\frac{g}{\\tan\\theta}',
            ],
            note: 'Notice $\\mu_k$ disappears completely because friction drops to zero at liftoff!',
          },
        ],
        finalAnswer: 'a_{\\max} = g\\cot\\theta = \\frac{g}{\\tan\\theta}',
      },
    ],
    quiz: [
      {
        id: 'q9-1',
        question: 'Why does the friction coefficient $\\mu_k$ vanish from $a_{\\max} = g\\cot\\theta$ at liftoff?',
        options: [
          'Because friction turns into static friction.',
          'Because at the instant of liftoff $N = 0$, so kinetic friction $f_k = \\mu_k N = 0$.',
          'Because $\\cos\\theta = 0$.',
          'Because mass cancels friction.',
        ],
        correctIndex: 1,
        explanation: 'At the liftoff threshold $N \\to 0$, so $f_k = \\mu_k N \\to 0$ regardless of how rough the floor is.',
        steps: [
          {
            label: 'Step 1: Set $N = 0$ at Liftoff',
            content: 'With $N = 0$, both $f_k = \\mu_k(0) = 0$ and $F_{\\max} = mg/\\sin\\theta$.',
            equation: 'a_{\\max} = \\frac{F_{\\max}\\cos\\theta}{m} = g\\cot\\theta',
          },
        ],
      },
      {
        id: 'q9-2',
        question: 'On the $x(t) = \\frac{1}{2}a_1 t^2$ graph starting from rest, what is the slope at $t = 0$?',
        options: ['$a_1$', 'Zero (horizontal tangent, since initial velocity $u = 0$)', '$\\frac{1}{2}a_1$', 'Undefined'],
        correctIndex: 1,
        explanation:
          'The gradient of an $x$–$t$ graph is velocity $v = dx/dt$. Since the block starts from rest ($v(0) = 0$), the curve leaves the origin horizontally!',
        steps: [
          {
            label: 'Step 1: Gradient of $x(t)$ Equals Velocity $v(t)$',
            content: 'At $t = 0$, $v(0) = a_1(0) = 0$, so the tangent to $x(t)$ is flat at the origin.',
          },
        ],
      },
      {
        id: 'q9-3',
        question: 'If the block is pulled at $\\theta = 45^\\circ$, what is the greatest horizontal acceleration before liftoff?',
        options: ['$0$', '$0.5g$', '$g$', '$2g$'],
        correctIndex: 2,
        explanation: 'At $\\theta = 45^\\circ$, $\\cot 45^\\circ = 1$, so $a_{\\max} = g$.',
        steps: [
          {
            label: 'Step 1: Evaluate $a_{\\max} = g\\cot\\theta$ at $45^\\circ$',
            content: 'Since $\\tan 45^\\circ = 1$:',
            equation: 'a_{\\max} = g\\cot 45^\\circ = g',
          },
        ],
      },
    ],
    flashcards: [
      {
        id: 'fc9-1',
        front: 'Normal force & liftoff threshold for a block pulled upward at angle $\\theta$',
        back: 'Vertical equilibrium gives $N = mg - F_1\\sin\\theta$. Liftoff happens when $N = 0 \\implies F_{\\max} = mg/\\sin\\theta$ and $a_{\\max} = g\\cot\\theta$.',
        equation: 'N = mg - F_1\\sin\\theta, \\qquad a_{\\max} = g\\cot\\theta',
      },
      {
        id: 'fc9-2',
        front: 'Shape of $v(t)$ and $x(t)$ for constant acceleration $a_1$ from rest',
        back: 'Use IB SL SUVAT: $v(t) = a_1 t$ is a straight line with slope $a_1$; $x(t) = \\frac{1}{2}a_1 t^2$ is an upward parabola starting with zero slope.',
        equation: 'v(t) = a_1 t, \\qquad x(t) = \\frac{1}{2}a_1 t^2',
      },
    ],
  },

  // =========================================================================
  // PROBLEM 10: MARS GLOBAL SURVEYOR ORBITS
  // =========================================================================
  {
    id: 10,
    slug: 'mars-global-surveyor-orbits',
    title: 'Mars Global Surveyor Orbits',
    subtitle: 'Circular Orbit Radius, Planetary Mass, Total Orbital Energy & Elliptical Speed',
    worksheetTag: 'Mech 2 — Mars Global Surveyor',
    ibTopics: ['A.2', 'A.3', 'D.1'],
    ibAlignmentSummary:
      'IB SL D.1 Universal Gravitation & Circular Orbits ($v = 2\\pi r/T$, $GMm/r^2 = mv^2/r$, $E = -GMm/2r$) + Elliptical Conservation of Angular Momentum ($r_p v_p = r_a v_a$).',
    calculusPreview:
      'r = \\frac{vT}{2\\pi}, \\qquad M_M = \\frac{v^2 r}{G}, \\qquad E = -\\frac{1}{2}mv^2 = -\\frac{GM_M m}{2r}',
    statement:
      'In March 1999 the Mars Global Surveyor (GS) entered its final orbit about Mars, sending data back to Earth. Assume a circular orbit with a period of $1.18 \\times 10^2\\text{ minutes} = 7.08 \\times 10^3\\text{ s}$ and orbital speed of $3.40 \\times 10^3\\text{ m s}^{-1}$. The mass of the GS is $930\\text{ kg}$ and the radius of Mars is $3.43 \\times 10^6\\text{ m}$.',
    givenSummary: [
      'Orbital period $T = 7.08 \\times 10^3\\text{ s}$, circular orbital speed $v = 3.40 \\times 10^3\\text{ m s}^{-1}$',
      'Spacecraft mass $m = 930\\text{ kg}$, Mars radius $R_M = 3.43 \\times 10^6\\text{ m}$',
      'IB Data Booklet constant $G = 6.67 \\times 10^{-11}\\text{ N m}^2\\text{ kg}^{-2}$',
      'Part (e) elliptical altitudes above surface: closest $3.71 \\times 10^5\\text{ m}$ (with $v_p = 3.40 \\times 10^3\\text{ m s}^{-1}$), furthest $4.36 \\times 10^5\\text{ m}$',
    ],
    parts: [
      {
        id: 'a',
        label: '(a)',
        prompt: 'Calculate the radius $r$ of the GS circular orbit.',
        steps: [
          {
            id: '10a-1',
            phase: 'Principle',
            title: 'Use IB SL Circular Speed Formula $v = \\frac{2\\pi r}{T}$',
            explanation:
              'In one period $T$, the spacecraft travels one full circumference $2\\pi r$ at constant speed $v$:',
            equations: [
              'r = \\frac{vT}{2\\pi} = \\frac{(3.40 \\times 10^3\\text{ m s}^{-1})(7.08 \\times 10^3\\text{ s})}{2\\pi} = 3.83 \\times 10^6\\text{ m}',
            ],
            note: 'Sanity check: $r = 3.83 \\times 10^6\\text{ m} > R_M = 3.43 \\times 10^6\\text{ m}$ (about $400\\text{ km}$ altitude above Mars’s surface).',
          },
        ],
        finalAnswer: 'r = 3.83 \\times 10^6\\text{ m}',
      },
      {
        id: 'b',
        label: '(b)',
        prompt: 'Calculate the mass of Mars $M_M$.',
        steps: [
          {
            id: '10b-1',
            phase: 'Principle',
            title: 'Set Gravitational Force Equal to Centripetal Force',
            explanation:
              'Gravity provides the required centripetal force for the circular orbit:',
            equations: [
              '\\frac{G M_M m}{r^2} = \\frac{m v^2}{r} \\implies M_M = \\frac{v^2 r}{G}',
            ],
          },
          {
            id: '10b-2',
            phase: 'Evaluation',
            title: 'Substitute $v$, $r$, and $G$',
            explanation: 'Plug in the values from the prompt and part (a):',
            equations: [
              'M_M = \\frac{(3.40 \\times 10^3)^2(3.83 \\times 10^6)}{6.67 \\times 10^{-11}} = 6.64 \\times 10^{23}\\text{ kg}',
            ],
          },
        ],
        finalAnswer: 'M_M = 6.64 \\times 10^{23}\\text{ kg}',
      },
      {
        id: 'c',
        label: '(c)',
        prompt: 'Calculate the total mechanical energy $E$ of the GS in this circular orbit.',
        steps: [
          {
            id: '10c-1',
            phase: 'Principle',
            title: 'Use IB SL Orbital Energy Formulas ($E = E_k + E_p$)',
            explanation:
              'From the IB Data Booklet, $E_k = +\\frac{1}{2}mv^2 = +\\frac{GM_M m}{2r}$ and $E_p = -\\frac{GM_M m}{r}$. Adding them gives the super neat circular-orbit shortcut $E = -E_k = -\\frac{1}{2}mv^2$:',
            equations: [
              'E = E_k + E_p = \\frac{GM_M m}{2r} - \\frac{GM_M m}{r} = -\\frac{GM_M m}{2r} = -\\frac{1}{2}m v^2',
            ],
          },
          {
            id: '10c-2',
            phase: 'Evaluation',
            title: 'Substitute $m = 930\\text{ kg}$ and $v = 3.40 \\times 10^3\\text{ m s}^{-1}$',
            explanation: 'Don’t forget the negative sign—every bound orbit has negative total energy!',
            equations: [
              'E = -\\frac{1}{2}(930)(3.40 \\times 10^3)^2 = -5.38 \\times 10^9\\text{ J}',
            ],
          },
        ],
        finalAnswer: 'E = -5.38 \\times 10^9\\text{ J}',
      },
      {
        id: 'd',
        label: '(d)',
        prompt:
          'If the GS was to be placed in a lower circular orbit (closer to the surface of Mars), would the new orbital period be greater than, less than, or equal to the original period? Justify your answer.',
        steps: [
          {
            id: '10d-1',
            phase: 'Principle',
            title: 'Use Kepler’s Third Law ($T^2 \\propto r^3$)',
            explanation:
              'Combining $v = \\frac{2\\pi r}{T}$ with $v = \\sqrt{\\frac{GM_M}{r}}$ yields IB SL Kepler’s Third Law:',
            equations: ['T = 2\\pi\\sqrt{\\frac{r^3}{G M_M}} \\implies T \\propto r^{3/2}'],
          },
          {
            id: '10d-2',
            phase: 'Result',
            title: 'Smaller Radius Means a Shorter Period',
            explanation:
              'A lower orbit has a smaller radius $r$, so the spacecraft travels a shorter circumference **and** moves faster ($v = \\sqrt{GM_M/r}$ increases). Therefore the new orbital period is **less than** the original period.',
          },
        ],
        finalAnswer: '\\text{Less than — since } T = 2\\pi\\sqrt{\\frac{r^3}{GM_M}}, \\text{ smaller } r \\implies \\text{smaller } T.',
      },
      {
        id: 'e',
        label: '(e)',
        prompt:
          'In fact, the orbit the GS entered was slightly elliptical with its closest approach at $3.71 \\times 10^5\\text{ m}$ above the surface (where its speed was $3.40 \\times 10^3\\text{ m s}^{-1}$) and its furthest distance at $4.36 \\times 10^5\\text{ m}$ above the surface. Calculate the speed of the GS at its furthest distance from Mars.',
        steps: [
          {
            id: '10e-1',
            phase: 'Substitution',
            title: 'Add Mars’s Radius $R_M$ to Both Altitudes!',
            explanation:
              'Orbital radii are ALWAYS measured from the **center** of Mars, not its surface:',
            equations: [
              'r_p = R_M + h_p = 3.43 \\times 10^6 + 0.371 \\times 10^6 = 3.801 \\times 10^6\\text{ m}',
              'r_a = R_M + h_a = 3.43 \\times 10^6 + 0.436 \\times 10^6 = 3.866 \\times 10^6\\text{ m}',
            ],
          },
          {
            id: '10e-2',
            phase: 'Result',
            title: 'Apply Conservation of Angular Momentum ($r_p v_p = r_a v_a$)',
            explanation:
              'At closest (perigee) and furthest (apogee) points, velocity is perpendicular to the radius vector, so $m r_p v_p = m r_a v_a$:',
            equations: [
              'v_a = v_p\\left(\\frac{r_p}{r_a}\\right) = (3.40 \\times 10^3)\\left(\\frac{3.801 \\times 10^6}{3.866 \\times 10^6}\\right) = 3.34 \\times 10^3\\text{ m s}^{-1}',
            ],
            note: 'Sanity check: the spacecraft slows down slightly as it climbs further from Mars ($3.34 < 3.40\\times 10^3\\text{ m s}^{-1}$).',
          },
        ],
        finalAnswer: 'v_a = 3.34 \\times 10^3\\text{ m s}^{-1}',
      },
    ],
    quiz: [
      {
        id: 'q10-1',
        question:
          'In a circular orbit where kinetic energy is $E_k = +5.38 \\times 10^9\\text{ J}$, what is the total mechanical energy $E$?',
        options: [
          '$+5.38 \\times 10^9\\text{ J}$',
          '$-5.38 \\times 10^9\\text{ J}$',
          '$-1.08 \\times 10^{10}\\text{ J}$',
          '$0\\text{ J}$',
        ],
        correctIndex: 1,
        explanation:
          'For any circular orbit, $E_p = -2E_k$, so $E = E_k + E_p = -E_k = -5.38 \\times 10^9\\text{ J}$.',
        steps: [
          {
            label: 'Step 1: Use $E = -E_k$ for Circular Orbits',
            content: 'Since $E_p = -\\frac{GMm}{r} = -2E_k$:',
            equation: 'E = E_k + (-2E_k) = -E_k = -5.38 \\times 10^9\\text{ J}',
          },
        ],
      },
      {
        id: 'q10-2',
        question:
          'What is the most common mistake in part (e) when using $r_p v_p = r_a v_a$?',
        options: [
          'Forgetting to add Mars’s radius $R_M$ to the surface altitudes $h_p$ and $h_a$.',
          'Forgetting to multiply by $G$.',
          'Using $930\\text{ kg}$ for mass.',
          'Converting minutes to seconds.',
        ],
        correctIndex: 0,
        explanation:
          'Using altitudes alone ($3.71/4.36$) gives a wildly wrong answer; $r_p$ and $r_a$ must be measured from the center of Mars ($R_M + h$).',
        steps: [
          {
            label: 'Step 1: Measure Radius From Planet Center',
            content: 'Always compute $r = R_M + h$ before taking the ratio $r_p / r_a$.',
          },
        ],
      },
      {
        id: 'q10-3',
        question: 'Why does orbital speed stay lower at apogee than at perigee in an elliptical orbit?',
        options: [
          'Gravity disappears at apogee.',
          'As the spacecraft climbs to larger $r$, gravitational potential energy increases so kinetic energy (and speed) decreases—matching $r_p v_p = r_a v_a$.',
          'The mass of Mars decreases.',
          'Air drag slows it down.',
        ],
        correctIndex: 1,
        explanation:
          'Both conservation of energy ($E_k + E_p = \\text{const}$) and angular momentum ($r v = \\text{const}$ at apsides) confirm speed is smaller at larger $r$.',
        steps: [
          {
            label: 'Step 1: Link Larger $r$ to Lower Speed',
            content: 'From $r_p v_p = r_a v_a$ with $r_a > r_p$, we immediately get $v_a < v_p$.',
          },
        ],
      },
    ],
    flashcards: [
      {
        id: 'fc10-1',
        front: 'Three core IB SL circular orbit relations',
        back: 'Circumference speed $v = 2\\pi r/T$, gravity = centripetal force $GMm/r^2 = mv^2/r$, and total energy $E = -E_k = -\\frac{GMm}{2r}$.',
        equation: 'v = \\sqrt{\\frac{GM}{r}}, \\qquad T = 2\\pi\\sqrt{\\frac{r^3}{GM}}, \\qquad E = -\\frac{1}{2}mv^2',
      },
      {
        id: 'fc10-2',
        front: 'Elliptical orbit speed ratio between closest and furthest points',
        back: 'Always add the planet’s radius $R$ to surface altitudes first ($r = R + h$), then apply $r_p v_p = r_a v_a$.',
        equation: 'v_a = v_p\\left(\\frac{R + h_p}{R + h_a}\\right)',
      },
    ],
  },
];
