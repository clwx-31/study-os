import { ProblemData } from '../types';

export const PROBLEMS_6_TO_10: ProblemData[] = [
  // =========================================================================
  // PROBLEM 6: BLOCK SLIDING ON LONG SLAB
  // =========================================================================
  {
    id: 6,
    slug: 'block-on-slab-friction',
    title: 'Block Sliding on Long Slab',
    subtitle: 'Action–Reaction Friction FBD, Momentum Conservation & Work–Energy Theorem',
    worksheetTag: 'Mech 1 — Block on Slab Friction',
    ibTopics: ['A.2', 'A.3'],
    ibAlignmentSummary:
      'IB SL A.2 Momentum Conservation & Friction FBD ($F_f = \\mu_k N$), paired with A.3 Work–Energy Theorem ($W_{\\text{net}} = f_k x_S = \\Delta E_k$) to find distance directly.',
    calculusPreview:
      'M_B v_0 = (M_B + M_S)v_f, \\qquad f_k = \\mu_k M_B g, \\qquad f_k x_S = \\frac{1}{2}M_S v_f^2',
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
              'Because the floor is frictionless, no net horizontal external force acts on the **block + slab system** (the kinetic friction forces $-f_k$ on the block and $+f_k$ on the slab are internal Newton’s 3rd Law pairs and cancel). Set total momentum before sliding equal to total momentum once they move together at common speed $v_f$:',
            formula: 'p_{\\text{before}} = p_{\\text{after}} \\implies M_B v_0 + M_S u_S = (M_B + M_S) v_f',
            equations: [
              'M_B v_0 + M_S(0) = (M_B + M_S)v_f',
              'v_f = \\frac{M_B v_0}{M_B + M_S}',
            ],
          },
          {
            id: '6b-2',
            phase: 'Substitution',
            title: 'Substitute Masses and Initial Speed',
            explanation:
              'Plug in $M_B = 0.50\\text{ kg}$, $M_S = 3.0\\text{ kg}$, and $v_0 = 4.0\\text{ m s}^{-1}$ and evaluate:',
            equations: [
              'v_f = \\frac{(0.50)(4.0)}{0.50 + 3.0} = \\frac{2.0}{3.5} \\approx 0.571\\text{ m s}^{-1} \\approx 0.57\\text{ m s}^{-1}',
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
            title: 'Calculate the Forward Kinetic Friction Force $f_k$ Pushing the Slab',
            explanation:
              'Find the normal contact force between block and slab ($N_B = M_B g$), then compute kinetic friction $f_k = \\mu_k N_B$. By Newton’s 3rd Law, this exact forward force $+f_k$ is the **only horizontal force** acting on the slab:',
            formula: 'N_B = M_B g, \\qquad f_k = \\mu_k N_B = \\mu_k M_B g',
            visual: 'p6-slip-fbd',
            equations: [
              'f_k = (0.20)(0.50\\text{ kg})(9.8\\text{ m s}^{-2}) = 0.98\\text{ N}\\text{ (to the right on slab)}',
            ],
          },
          {
            id: '6c-2',
            phase: 'Evaluation',
            title: 'Solve Directly for $x_S$ via the Work–Energy Theorem ($W_{\\text{net}} = \\Delta E_k$)',
            explanation:
              'No kinematics or time needed! Since $+f_k$ pushes the slab in the exact direction of its displacement ($\\cos 0^\\circ = +1$) from rest ($u_S = 0$) to speed $v_f = 0.5714\\text{ m s}^{-1}$, set the work done by friction equal to the slab’s kinetic energy gain and solve for $x_S$:',
            formula: 'W_{\\text{net}} = \\Delta E_k \\implies f_k\\,x_S = \\frac{1}{2}M_S v_f^2 - 0 \\implies x_S = \\frac{M_S v_f^2}{2 f_k}',
            equations: [
              '\\Delta E_{k,\\text{slab}} = \\frac{1}{2}(3.0\\text{ kg})(0.5714\\text{ m s}^{-1})^2 = (1.5)(0.3265) = 0.490\\text{ J}',
              'x_S = \\frac{\\Delta E_{k,\\text{slab}}}{f_k} = \\frac{0.490\\text{ J}}{0.98\\text{ N}} = 0.50\\text{ m}',
            ],
            note: 'Work–Energy skips finding acceleration $a_S$ AND slip time $t$ completely—and directly hands you the answer to Part (d) as well!',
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
            title: 'Apply IB SL Work Formula ($W = F s \\cos\\theta$)',
            explanation:
              'Friction pushes the slab **to the right**, in the **exact same direction** as the slab’s displacement ($\\theta = 0^\\circ, \\cos 0^\\circ = +1$), so friction does **positive** work on the slab:',
            formula: 'W = F s \\cos\\theta',
            equations: [
              'W_{f\\text{ on slab}} = f_k\\,x_S\\cos 0^\\circ = (0.98\\text{ N})(0.50\\text{ m})(1) = +0.49\\text{ J}',
            ],
          },
          {
            id: '6d-2',
            phase: 'Result',
            title: 'Independent Check via Work–Energy Theorem ($W_{\\text{net}} = \\Delta E_k$)',
            explanation:
              'Since friction is the only horizontal force on the slab, the work it does must equal the slab’s gain in kinetic energy from rest:',
            formula: 'W_{\\text{net}} = \\Delta E_k = \\frac{1}{2}M_S v_f^2 - \\frac{1}{2}M_S u_S^2',
            equations: [
              '\\Delta E_{k,\\text{slab}} = \\frac{1}{2}(3.0)(0.5714)^2 - 0 = (1.5)(0.3265) = +0.49\\text{ J}',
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
        question: 'Which physics principle finds the slab distance $x_S$ most directly once $v_f$ and $f_k$ are known (without needing time $t$ or acceleration $a_S$)?',
        options: [
          'Impulse–Momentum Theorem ($f_k t = M_S v_f$)',
          'Work–Energy Theorem ($f_k x_S = \\frac{1}{2}M_S v_f^2$)',
          'Conservation of Mechanical Energy of the whole system',
          'Centripetal Force ($F_c = mv^2/r$)',
        ],
        correctIndex: 1,
        explanation:
          'Applying the Work–Energy Theorem to the slab alone relates friction force $f_k$, distance $x_S$, and final speed $v_f$ directly in one line: $f_k x_S = \\frac{1}{2}M_S v_f^2$.',
        steps: [
          {
            label: 'Step 1: Apply Work–Energy to the Slab',
            content: 'Friction $+f_k$ is the only horizontal force accelerating the slab from rest:',
            equation: 'f_k x_S = \\frac{1}{2}M_S v_f^2 \\implies x_S = \\frac{0.49\\text{ J}}{0.98\\text{ N}} = 0.50\\text{ m}',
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
    subtitle: 'IB Lab Linearization, Parabolic $F$–$x$ Area & Cart Impact Speed',
    worksheetTag: 'Mech 2 — Nonlinear Spring Lab',
    ibTopics: ['A.3'],
    ibAlignmentSummary:
      'IB SL Data Linearization ($F$ vs. $x^2$), parabolic area under the $F$–$x$ graph ($W = \\frac{1}{3}F_{\\max}x = \\frac{1}{3}Ax^3$), and IB SL Energy Conservation.',
    calculusPreview: 'F(x) = Ax^2 \\implies W = \\text{Area under } F\\text{–}x = \\frac{1}{3}F_{\\max}x = \\frac{1}{3}A(0.10)^3',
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
            title: 'IB Lab Linearization: Match $F = Ax^2$ to $y = mX + c$',
            explanation:
              'Compare $F = Ax^2$ term-by-term with the straight-line equation $y = mX + c$. Choosing **$y = F$ (in $\\text{N}$)** on the vertical axis and **$X = x^2$ (in $\\text{m}^2$)** on the horizontal axis forces the curve into a straight line through the origin whose gradient is $A$:',
            formula: 'y = m X + c \\quad \\Longleftrightarrow \\quad F = A\\,(x^2) + 0',
            equations: ['\\text{Vertical axis: } F\\;(\\text{N}), \\qquad \\text{Horizontal axis: } x^2\\;(\\text{m}^2), \\qquad \\text{gradient} = A'],
          },
          {
            id: '7ac-2',
            phase: 'Evaluation',
            title: 'Square Every $x$ Value to Compute the $x^2$ Column',
            explanation: 'Compute $x^2$ (in $\\text{m}^2$) for each of the five experimental displacements:',
            equations: [
              '(0.05)^2 = 0.0025,\\quad (0.10)^2 = 0.0100,\\quad (0.15)^2 = 0.0225,\\quad (0.20)^2 = 0.0400,\\quad (0.25)^2 = 0.0625\\;\\text{m}^2',
            ],
          },
          {
            id: '7ac-3',
            phase: 'Diagram',
            title: 'Plot the Linearized Graph ($F$ vs. $x^2$)',
            explanation:
              'Plot all five $(x^2, F)$ pairs with labeled axes and units, then draw a single straight line of best fit passing through the origin:',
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
            title: 'Calculate the Gradient of the Best-Fit Line (With Units)',
            explanation:
              'Pick two widely spaced points that lie on the best-fit line—here $(0, 0)$ and $(0.0625\\text{ m}^2, 106\\text{ N})$—and compute rise over run:',
            formula: 'A = \\text{gradient} = \\frac{F_2 - F_1}{x_2^2 - x_1^2}',
            equations: [
              'A = \\frac{106\\text{ N} - 0}{0.0625\\text{ m}^2 - 0} = 1696\\text{ N m}^{-2} \\approx 1.70 \\times 10^3\\text{ N m}^{-2}',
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
            phase: 'Graph Area',
            title: 'Area Under Curved $F(x) = Ax^2$ (Parabolic Graph Geometry)',
            explanation:
              'Work done compressing any spring equals the **area under its $F$–$x$ graph**. A straight Hooke’s-law line $F = kx$ fills $\\frac{1}{2}$ of its enclosing rectangle ($\\text{Area}_{\\triangle} = \\frac{1}{2}F_{\\max}x = \\frac{1}{2}kx^2$), while the parabola $F(x) = Ax^2$ curves underneath the line and fills **$\\frac{1}{3}$** of the enclosing rectangle of base $x_{\\max}$ and height $F_{\\max} = A x_{\\max}^2$:',
            formula: 'W = \\text{Area under } F\\text{–}x = \\frac{1}{3}\\times\\text{base}\\times\\text{height} = \\frac{1}{3}\\,x_{\\max}\\,(A x_{\\max}^2) = \\frac{1}{3} A x_{\\max}^3',
            visual: 'p7-nonlinear-area',
            equations: [
              'W = \\frac{1}{3}\\,x_{\\max}\\,F_{\\max} = \\frac{1}{3}(0.10)\\bigl(A(0.10)^2\\bigr) = \\frac{1}{3}A(0.10)^3',
            ],
            note: 'Standard geometric result for a parabola $y = Ax^2$ from $0$ to $x$: area $= \\frac{1}{3}\\times\\text{base}\\times\\text{height}$ (compared with $\\frac{1}{2}$ for a straight-line triangle).',
          },
          {
            id: '7e-2',
            phase: 'Evaluation',
            title: 'Substitute $A = 1.70 \\times 10^3\\text{ N m}^{-2}$ and $x_{\\max} = 0.10\\text{ m}$',
            explanation: 'Cube $0.10$ carefully ($(0.10)^3 = 0.0010 = 10^{-3}$) and evaluate:',
            equations: [
              'W = \\frac{1}{3}(1700)(0.10)^3 = \\frac{1}{3}(1700)(0.0010) = \\frac{1.70}{3} \\approx 0.567\\text{ J} \\approx 0.57\\text{ J}',
            ],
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
            title: 'Equate Cart Kinetic Energy to Spring Elastic Work',
            explanation:
              'On a frictionless horizontal floor, all of the cart’s initial kinetic energy converts into the $W = 0.567\\text{ J}$ of elastic energy stored in the compressed spring at the moment the cart stops:',
            formula: 'E_{k,\\text{initial}} = W_{\\text{spring}} \\implies \\frac{1}{2}m v_0^2 = W',
            equations: ['v_0 = \\sqrt{\\frac{2W}{m}}'],
          },
          {
            id: '7f-2',
            phase: 'Result',
            title: 'Substitute $W = 0.567\\text{ J}$ and $m = 0.50\\text{ kg}$',
            explanation: 'Evaluate step by step:',
            equations: [
              'v_0 = \\sqrt{\\frac{2(0.567)}{0.50}} = \\sqrt{\\frac{1.133}{0.50}} = \\sqrt{2.27} \\approx 1.5\\text{ m s}^{-1}',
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
          'A linear Hooke’s-law graph fills $\\frac{1}{2}$ of the enclosing rectangle (triangle area $\\frac{1}{2}Fx$), whereas a parabola $F = Ax^2$ curves underneath the line and fills $\\frac{1}{3}$ of the enclosing rectangle ($\\frac{1}{3}Fx = \\frac{1}{3}Ax^3$).',
        steps: [
          {
            label: 'Step 1: Apply Parabolic Area Geometry',
            content: 'Standard geometric area under the parabola $F = Ax^2$ from $0$ to $x$ is $\\frac{1}{3}\\times\\text{base}\\times\\text{height}$:',
            equation: 'W = \\frac{1}{3}\\,x\\,(A x^2) = \\frac{1}{3}Ax^3',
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
        back: 'Standard parabolic geometry fills $\\frac{1}{3}$ of the enclosing rectangle: $\\frac{1}{3}\\times\\text{base}\\times\\text{height} = \\frac{1}{3}x(Ax^2) = \\frac{1}{3}Ax^3$ (never $\\frac{1}{2}kx^2$!).',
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
    subtitle: 'Incline Dynamics, Energy Conservation & Horizontal Projectile Motion Graphs',
    worksheetTag: 'Mech 3 — Ramp & Table Projectile',
    ibTopics: ['A.1', 'A.2', 'A.3'],
    ibAlignmentSummary:
      'IB SL A.2 Inclined Plane ($a = g\\sin\\theta$), A.3 Conservation of Energy ($v = \\sqrt{2gL\\sin\\theta}$), and A.1 Motion Graph Geometry ($v_y$–$t$ triangle area $H = \\frac{1}{2}gt^2$).',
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
            title: 'Resolve Weight Parallel to the Ramp and Apply Newton’s Second Law',
            explanation:
              'Tilt your axes along the ramp. Weight $Mg$ splits into a perpendicular component $Mg\\cos\\theta$ (balanced by normal force $N$) and a down-ramp component $Mg\\sin\\theta$. With no friction or rotation, $Mg\\sin\\theta$ is the sole net force along the ramp:',
            formula: 'F_{\\text{net},\\parallel} = M a \\qquad \\text{with } F_{\\parallel} = M g\\sin\\theta',
            visual: 'p8-ramp-fbd',
            equations: [
              'M g\\sin\\theta = M a',
              'a = g\\sin\\theta',
            ],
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
            title: 'Use Conservation of Mechanical Energy ($E_{p,\\text{top}} = E_{k,\\text{bottom}}$)',
            explanation:
              'A ramp of length $L$ inclined at angle $\\theta$ drops through vertical height $h = L\\sin\\theta$. With no friction or rotation, all gravitational potential energy at the top converts into kinetic energy at the bottom—cancel mass $M$ and solve directly for $v$:',
            formula: 'h = L\\sin\\theta, \\qquad M g h = \\frac{1}{2} M v^2 \\implies v = \\sqrt{2gh}',
            equations: [
              'M g(L\\sin\\theta) = \\frac{1}{2}M v^2',
              'v^2 = 2gL\\sin\\theta \\implies v = \\sqrt{2gL\\sin\\theta}',
            ],
          },
          {
            id: '8b-2',
            phase: 'Concept',
            title: 'Independent Check via the Work–Energy Theorem ($W_{\\text{net}} = F_{\\parallel} L = \\Delta E_k$)',
            explanation:
              'The down-ramp net force $F_{\\parallel} = Mg\\sin\\theta$ does work $W = (Mg\\sin\\theta)L$ over distance $L$, giving $(Mg\\sin\\theta)L = \\frac{1}{2}Mv^2 \\implies v = \\sqrt{2gL\\sin\\theta}$!',
            formula: 'W_{\\text{net}} = F_{\\parallel}\\,L = \\Delta E_k',
            equations: ['(Mg\\sin\\theta)L = \\frac{1}{2}Mv^2 \\implies v = \\sqrt{2gL\\sin\\theta}'],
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
            phase: 'Graph Area',
            title: 'Step 1 — Find Fall Time $t$ from the Vertical $v_y$–$t$ Triangle Area',
            explanation:
              'Leaving the horizontal tabletop, vertical motion starts at $v_y(0) = 0$ with constant downward acceleration $a_y = g$. Because the gradient of the $v_y$–$t$ graph is $g$, vertical speed grows linearly as $v_y(t) = g t$, forming a right triangle of base $t$ and height $g t$. Its area equals the vertical drop height $H$:',
            formula: 'v_y(t) = g t, \\qquad H = \\text{Area}_{\\triangle} = \\frac{1}{2}\\cdot\\text{base}\\cdot\\text{height} = \\frac{1}{2}\\,t\\,(g t) = \\frac{1}{2}g t^2',
            visual: 'p8-projectile-split',
            equations: [
              'H = \\frac{1}{2}\\,t\\,(g t) = \\frac{1}{2}g t^2 \\implies t^2 = \\frac{2H}{g}',
              't = \\sqrt{\\frac{2H}{g}}',
            ],
          },
          {
            id: '8c-2',
            phase: 'Result',
            title: 'Step 2 — Find Horizontal Range from the $v_x$–$t$ Rectangle Area ($x = v\\,t$)',
            explanation:
              'With no air resistance, horizontal velocity stays constant at $v = \\sqrt{2gL\\sin\\theta}$ ($a_x = 0$), so the $v_x$–$t$ graph is a rectangle of width $t$ and height $v$. Multiply $v$ and $t$ under a single square root so $g$ cancels cleanly:',
            formula: 'x = \\text{Area}_{\\text{rect}} = v\\,t',
            equations: [
              'x = \\sqrt{2gL\\sin\\theta}\\cdot\\sqrt{\\frac{2H}{g}} = \\sqrt{\\frac{4gHL\\sin\\theta}{g}}',
              'x = \\sqrt{4HL\\sin\\theta} = 2\\sqrt{HL\\sin\\theta}',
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
            title: 'Combine Newton’s 2nd Law Down the Ramp with Rolling Torque ($\\tau = I\\alpha$)',
            explanation:
              'Static friction $f_s$ acts up the ramp to spin the thin hoop ($I = MR^2$) without slipping ($\\alpha = a/R$). Write Newton’s 2nd Law for translation down the ramp and torque about the hoop’s center, then substitute $f_s = Ma$ to isolate $a$:',
            formula: 'Mg\\sin\\theta - f_s = M a, \\qquad \\tau = f_s R = I\\alpha = (M R^2)\\!\\left(\\frac{a}{R}\\right)',
            visual: 'p8-ramp-fbd',
            equations: [
              'f_s R = (M R^2)\\!\\left(\\frac{a}{R}\\right) = M R a \\implies f_s = M a',
              'M g\\sin\\theta - M a = M a \\implies 2 M a = M g\\sin\\theta \\implies a = \\frac{1}{2}g\\sin\\theta',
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
            title: 'Split Gravitational Energy Equally into Translation and Rotation ($I = MR^2$)',
            explanation:
              'For a thin hoop rolling without slipping ($\\omega = v/R$), gravitational potential energy $Mg(L\\sin\\theta)$ at the top splits equally between translational and rotational kinetic energy at the bottom:',
            formula: 'M g L\\sin\\theta = \\frac{1}{2}M v^2 + \\frac{1}{2}I\\omega^2 \\qquad \\text{with } I = MR^2,\\; \\omega = \\frac{v}{R}',
            equations: [
              'M g L\\sin\\theta = \\frac{1}{2}M v^2 + \\frac{1}{2}(MR^2)\\!\\left(\\frac{v}{R}\\right)^2 = M v^2',
              'v^2 = gL\\sin\\theta \\implies v = \\sqrt{gL\\sin\\theta}',
            ],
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
            title: 'Multiply Rolling Launch Speed by the Same Fall Time $t = \\sqrt{2H/g}$',
            explanation: 'Vertical fall time from height $H$ is unchanged ($t = \\sqrt{2H/g}$), so multiply $x_{\\text{roll}} = v\\,t$:',
            formula: 'x = v\\,t',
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
          'How do you derive the vertical fall time $t$ from a horizontal tabletop of height $H$ using motion graphs?',
        options: [
          'Use the $v_y$–$t$ triangle area: $v_y(t) = gt$ gives $H = \\frac{1}{2}\\,t\\,(gt) = \\frac{1}{2}gt^2 \\implies t = \\sqrt{2H/g}$',
          'Set $H = vt$',
          'Set $v = gH$',
          'Set $t = H/g$',
        ],
        correctIndex: 0,
        explanation:
          'Vertical and horizontal motions are independent. Starting from rest ($v_y(0) = 0$) with constant slope $a_y = g$, vertical speed grows linearly as $v_y(t) = gt$, and the area under the $v_y$–$t$ right triangle is $H = \\frac{1}{2}(t)(gt) = \\frac{1}{2}gt^2$.',
        steps: [
          {
            label: 'Step 1: Compute the Area Under the $v_y$–$t$ Triangle',
            content: 'With $v_y(0) = 0$ and constant downward acceleration $g$, the $v_y$–$t$ graph is a triangle of base $t$ and height $gt$:',
            equation: 'H = \\frac{1}{2}\\,t\\,(g t) = \\frac{1}{2}gt^2 \\implies t = \\sqrt{\\frac{2H}{g}}',
          },
        ],
      },
    ],
    flashcards: [
      {
        id: 'fc8-1',
        front: 'Two-step Energy + Graph-Area solution for the Ramp → Table Edge Projectile (Problem 8)',
        back: '1) Ramp speed from Energy Conservation ($MgL\\sin\\theta = \\frac{1}{2}Mv^2 \\implies v = \\sqrt{2gL\\sin\\theta}$). 2) Fall time from the vertical $v_y$–$t$ triangle area ($H = \\frac{1}{2}t(gt) = \\frac{1}{2}gt^2 \\implies t = \\sqrt{2H/g}$). Multiply by $v$ for the $v_x$–$t$ rectangle area $x = vt$.',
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
    subtitle: 'Force Resolution, Normal Reaction, Kinetic Friction, Motion Graphs & Liftoff',
    worksheetTag: 'Mech 1 — Angled Pull & Liftoff',
    ibTopics: ['A.1', 'A.2'],
    ibAlignmentSummary:
      'IB SL A.2 Force Components, Normal Force & Friction ($F_f = \\mu_k N$), Liftoff Threshold ($N = 0$), and A.1 Motion Graph Geometry ($a$–$t$ rectangle area for $v(t)$, $v$–$t$ triangle area for $x(t)$).',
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
            title: 'Resolve Vertical Forces and Set $\\sum F_y = 0$',
            explanation:
              'While the block stays on the surface, vertical acceleration is zero ($a_y = 0$). Resolve the angled pull $F_1$ into its upward vertical component $F_{1y} = F_1\\sin\\theta$ and horizontal component $F_{1x} = F_1\\cos\\theta$. Balance upward forces against downward weight:',
            formula: '\\sum F_y = 0 \\implies N + F_1\\sin\\theta - mg = 0',
            visual: 'p9-pull-vs-push',
            equations: [
              'N + F_1\\sin\\theta = mg',
              'N = mg - F_1\\sin\\theta',
            ],
            note: 'Pulling upward reduces the normal force below $mg$, which reduces friction; pushing downward would add $+F_1\\sin\\theta$ and increase friction!',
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
              'Horizontally, the forward pull component is $F_1\\cos\\theta$ and backward kinetic friction is $f_k = \\mu_k N$. Write Newton’s Second Law and isolate $\\mu_k N$:',
            formula: '\\sum F_x = m a_1 \\quad \\text{with } f_k = \\mu_k N',
            equations: [
              'F_1\\cos\\theta - \\mu_k N = m a_1',
              '\\mu_k N = F_1\\cos\\theta - m a_1',
            ],
          },
          {
            id: '9c-2',
            phase: 'Result',
            title: 'Substitute $N = mg - F_1\\sin\\theta$ from Part (b) and Divide',
            explanation: 'Divide both sides by $N = mg - F_1\\sin\\theta$:',
            formula: '\\mu_k = \\frac{F_1\\cos\\theta - m a_1}{N}',
            equations: [
              '\\mu_k = \\frac{F_1\\cos\\theta - m a_1}{mg - F_1\\sin\\theta}',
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
            phase: 'Graph Area',
            title: 'Find $v(t)$ and $x(t)$ from Motion Graph Areas (Rectangle & Triangle)',
            explanation:
              'Starting from rest ($v(0) = 0$) at $x(0) = 0$ with constant acceleration $a_1$, the area of the $a$–$t$ rectangle of base $t$ and height $a_1$ gives speed $v(t) = a_1 t$. That straight line forms a right triangle of base $t$ and height $a_1 t$ on the $v$–$t$ graph, whose area gives displacement $x(t)$:',
            formula: 'v(t) = \\text{Area}_{\\text{rect}} = a_1 t, \\qquad x(t) = \\text{Area}_{\\triangle} = \\frac{1}{2}\\cdot\\text{base}\\cdot\\text{height} = \\frac{1}{2}\\,t\\,(a_1 t) = \\frac{1}{2}a_1 t^2',
            equations: [
              'v(t) = a_1 t \\quad (\\text{straight line through origin, gradient } a_1)',
              'x(t) = \\frac{1}{2}\\,t\\,(a_1 t) = \\frac{1}{2}a_1 t^2 \\quad (\\text{upward parabola, flat tangent at } t = 0)',
            ],
          },
          {
            id: '9d-2',
            phase: 'Diagram',
            title: 'Sketches of $v(t)$ and $x(t)$',
            explanation:
              'Notice the exact gradient–area link on IB SL motion graphs: the gradient (slope) of $x(t)$ is instantaneous velocity $v(t) = a_1 t$ (starts flat at $0$ and gets steeper), the gradient of $v(t)$ is constant acceleration $a_1$, and the triangle area under $v(t)$ is $\\frac{1}{2}(\\text{base } t)(\\text{height } a_1 t) = \\frac{1}{2}a_1 t^2 = x(t)$!',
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
              'Just as the block loses contact with the floor, the normal force vanishes ($N = 0$)—which immediately sets kinetic friction $f_k = \\mu_k N = 0$ as well! Solve our Part (b) normal force equation for the maximum pull $F_{\\max}$:',
            formula: 'N = mg - F\\sin\\theta = 0 \\qquad \\text{and} \\qquad f_k = \\mu_k N = 0',
            equations: [
              'mg - F_{\\max}\\sin\\theta = 0',
              'F_{\\max} = \\frac{mg}{\\sin\\theta}',
            ],
          },
          {
            id: '9e-2',
            phase: 'Result',
            title: 'Substitute $F_{\\max}$ and $f_k = 0$ into Horizontal Newton’s Second Law',
            explanation:
              'With friction gone, the only horizontal force is $F_{\\max}\\cos\\theta$. Substitute $F_{\\max} = \\frac{mg}{\\sin\\theta}$, cancel $m$, and simplify $\\frac{\\cos\\theta}{\\sin\\theta} = \\cot\\theta$:',
            formula: 'F_{\\max}\\cos\\theta - 0 = m a_{\\max}',
            equations: [
              'm a_{\\max} = \\left(\\frac{mg}{\\sin\\theta}\\right)\\cos\\theta',
              'a_{\\max} = g\\frac{\\cos\\theta}{\\sin\\theta} = g\\cot\\theta = \\frac{g}{\\tan\\theta}',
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
          'The gradient (slope) of an $x$–$t$ graph is instantaneous velocity $v$. Since the block starts from rest ($v(0) = 0$), the curve leaves the origin horizontally!',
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
        back: 'From rest with constant acceleration $a_1$: the $a$–$t$ rectangle area gives $v(t) = a_1 t$ (straight line of gradient $a_1$), and the $v$–$t$ triangle area gives $x(t) = \\frac{1}{2}t(a_1 t) = \\frac{1}{2}a_1 t^2$ (upward parabola starting flat).',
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
            title: 'Rearrange IB SL Circular Orbital Speed $v = \\frac{2\\pi r}{T}$ for Radius $r$',
            explanation:
              'In one orbital period $T = 7.08 \\times 10^3\\text{ s}$, the spacecraft travels one full circumference $2\\pi r$ at constant speed $v = 3.40 \\times 10^3\\text{ m s}^{-1}$. Rearrange for $r$ before plugging in numbers:',
            formula: 'v = \\frac{2\\pi r}{T} \\implies r = \\frac{v T}{2\\pi}',
            visual: 'p10-circular-orbit',
            equations: [
              'r = \\frac{(3.40 \\times 10^3\\text{ m s}^{-1})(7.08 \\times 10^3\\text{ s})}{2\\pi}',
              'r = \\frac{2.407 \\times 10^7}{6.283} = 3.83 \\times 10^6\\text{ m}',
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
            title: 'Set Gravitational Force Equal to Centripetal Force and Isolate $M_M$',
            explanation:
              'Gravity supplies the inward centripetal force that keeps the GS in circular orbit. Cancel the spacecraft mass $m$ and one factor of $r$, then solve symbolically for $M_M$:',
            formula: 'F_g = F_c \\implies \\frac{G M_M m}{r^2} = \\frac{m v^2}{r}',
            equations: [
              '\\frac{G M_M}{r} = v^2 \\implies M_M = \\frac{v^2 r}{G}',
            ],
          },
          {
            id: '10b-2',
            phase: 'Evaluation',
            title: 'Substitute $v$, $r$, and $G = 6.67 \\times 10^{-11}\\text{ N m}^2\\text{ kg}^{-2}$',
            explanation: 'Square $v$ first, multiply by $r = 3.83 \\times 10^6\\text{ m}$, then divide by $G$:',
            equations: [
              'M_M = \\frac{(3.40 \\times 10^3)^2(3.83 \\times 10^6)}{6.67 \\times 10^{-11}} = \\frac{(1.156 \\times 10^7)(3.83 \\times 10^6)}{6.67 \\times 10^{-11}}',
              'M_M = \\frac{4.427 \\times 10^{13}}{6.67 \\times 10^{-11}} = 6.64 \\times 10^{23}\\text{ kg}',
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
            title: 'Combine Kinetic and Gravitational Potential Energy for a Circular Orbit',
            explanation:
              'Start from the IB Data Booklet definitions $E_k = +\\frac{1}{2}mv^2$ and $E_p = -\\frac{GM_M m}{r}$. Using $\\frac{GM_M}{r} = v^2$ from Part (b), notice that $E_p = -mv^2 = -2E_k$, so total energy simplifies cleanly to $E = -E_k = -\\frac{1}{2}mv^2$:',
            formula: 'E = E_k + E_p = \\frac{1}{2}m v^2 - \\frac{G M_M m}{r} = -\\frac{G M_M m}{2r} = -\\frac{1}{2}m v^2',
            equations: [
              'E = \\frac{1}{2}mv^2 - mv^2 = -\\frac{1}{2}m v^2',
            ],
          },
          {
            id: '10c-2',
            phase: 'Evaluation',
            title: 'Substitute $m = 930\\text{ kg}$ and $v = 3.40 \\times 10^3\\text{ m s}^{-1}$',
            explanation: 'Keep the minus sign—every gravitationally bound orbit has negative total energy!',
            equations: [
              'E = -\\frac{1}{2}(930)(3.40 \\times 10^3)^2 = -(465)(1.156 \\times 10^7) = -5.38 \\times 10^9\\text{ J}',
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
            title: 'Derive IB SL Kepler’s Third Law ($T^2 \\propto r^3$)',
            explanation:
              'Substitute circular speed $v = \\frac{2\\pi r}{T}$ into $\\frac{GM_M}{r} = v^2$ and solve for period $T$:',
            formula: '\\frac{G M_M}{r} = \\left(\\frac{2\\pi r}{T}\\right)^2 \\implies T^2 = \\frac{4\\pi^2}{G M_M} r^3',
            equations: ['T = 2\\pi\\sqrt{\\frac{r^3}{G M_M}} \\implies T \\propto r^{3/2}'],
          },
          {
            id: '10d-2',
            phase: 'Result',
            title: 'Smaller Radius Means a Shorter Period',
            explanation:
              'A lower orbit has a smaller radius $r$, so the spacecraft travels a shorter circumference **and** moves faster ($v = \\sqrt{GM_M/r}$ increases). Both effects make the new orbital period **less than** the original period.',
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
            title: 'Step 1 — Add Mars’s Radius $R_M$ to Both Surface Altitudes',
            explanation:
              'Orbital radii are **always** measured from the **center** of Mars, never from its surface! Convert both altitudes to $\\times 10^6\\text{ m}$ and add $R_M = 3.43 \\times 10^6\\text{ m}$:',
            formula: 'r = R_{\\text{planet}} + h_{\\text{altitude}}',
            visual: 'p10-elliptical-apsides',
            equations: [
              'r_p = R_M + h_p = 3.43 \\times 10^6 + 0.371 \\times 10^6 = 3.801 \\times 10^6\\text{ m}',
              'r_a = R_M + h_a = 3.43 \\times 10^6 + 0.436 \\times 10^6 = 3.866 \\times 10^6\\text{ m}',
            ],
          },
          {
            id: '10e-2',
            phase: 'Result',
            title: 'Step 2 — Apply Conservation of Angular Momentum at Apsides ($r_p v_p = r_a v_a$)',
            explanation:
              'At closest approach (perigee) and furthest distance (apogee), velocity is perpendicular to the radius vector ($\\sin 90^\\circ = 1$), so angular momentum $L = m r v$ is conserved. Cancel $m$, isolate $v_a$, and substitute:',
            formula: 'm r_p v_p = m r_a v_a \\implies v_a = v_p\\left(\\frac{r_p}{r_a}\\right)',
            equations: [
              'v_a = (3.40 \\times 10^3\\text{ m s}^{-1})\\left(\\frac{3.801 \\times 10^6\\text{ m}}{3.866 \\times 10^6\\text{ m}}\\right)',
              'v_a = (3.40 \\times 10^3)(0.9832) = 3.34 \\times 10^3\\text{ m s}^{-1}',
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
