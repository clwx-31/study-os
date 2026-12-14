import { ProblemData } from '../types';

export const PROBLEMS_6_TO_10: ProblemData[] = [
  {
    id: 6,
    slug: 'block-on-slab-friction',
    title: 'Block Sliding on Long Slab',
    subtitle: 'Coupled FBDs, Momentum Conservation & Calculus Chain-Rule Kinematics',
    worksheetTag: 'Mech 1 — Block on Slab Friction',
    imagePath: './images/06_IMG_0769_block_on_slab_friction.jpg',
    ibTopics: ['A.2', 'A.3'],
    ibAlignmentSummary:
      'A.2 Forces, Newton’s 3rd Law Friction Pairs & Momentum Conservation; A.3 Work-Energy Theorem.',
    calculusPreview: '\\int_{P_i}^{P_f} dP_x = 0, \\quad \\int_0^{v_f} v_S\\,dv_S = \\int_0^{x_S} a_S\\,dx_S, \\quad W_f = \\int_0^{x_S} f_k\\,dx',
    statement:
      'A small block of mass $M_B = 0.50\\text{ kg}$ is placed on a long slab of mass $M_S = 3.0\\text{ kg}$. Initially, the slab is at rest and the block has a speed $v_0 = 4.0\\text{ m s}^{-1}$ to the right. The coefficient of kinetic friction between the block and the slab is $\\mu_k = 0.20$, and there is no friction between the slab and the horizontal floor on which it moves. At some moment later, before the block reaches the right end of the slab, both the block and the slab attain identical speeds $v_f$.',
    givenSummary: [
      'Block mass $M_B = 0.50\\text{ kg}$, initial velocity $v_0 = 4.0\\text{ m s}^{-1}$ right',
      'Slab mass $M_S = 3.0\\text{ kg}$, initially at rest ($v_{S,0} = 0$)',
      'Kinetic friction coefficient between block and slab: $\\mu_k = 0.20$; frictionless floor',
      'Standard IB gravitational acceleration $g = 9.8\\text{ m s}^{-2}$',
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
            title: 'Coupled Free-Body Diagrams (Newton’s Third Law Pairs)',
            explanation:
              'On the **Block**: weight $M_B g$ downward, upward normal force $N_B$ from the slab, and kinetic friction $f_k$ to the **left** (opposing its rightward motion relative to the slab). On the **Slab**: weight $M_S g$ downward, downward normal force $N_B$ pushed by the block, upward normal force $N_{\\text{floor}}$ from the floor, and kinetic friction $f_k$ to the **right** (the Newton’s Third Law reaction force accelerating the slab forward!).',
            diagramType: 'fbd-p6',
          },
        ],
        finalAnswer: '\\text{Block: } M_B g \\downarrow, N_B \\uparrow, f_k \\leftarrow \\quad | \\quad \\text{Slab: } M_S g \\downarrow, N_B \\downarrow, N_{\\text{floor}} \\uparrow, f_k \\rightarrow',
      },
      {
        id: 'b',
        label: '(b)',
        prompt: 'Calculate the common final speed $v_f$.',
        steps: [
          {
            id: '6b-1',
            phase: 'Principle',
            title: 'Zero Net External Horizontal Force on the Block-Slab System',
            explanation:
              'The horizontal floor is frictionless, and the friction pair $\\pm f_k$ is purely internal to the block-slab system. Hence the total horizontal momentum has zero time derivative.',
            equations: [
              '\\sum F_{\\text{ext},x} = \\frac{dP_x}{dt} = 0',
            ],
          },
          {
            id: '6b-2',
            phase: 'Integral Setup',
            title: 'Integrate Momentum Conservation from Initial to Final State',
            explanation: 'Integrate $dP_x = 0$ from $P_i = M_B v_0$ to $P_f = (M_B + M_S)v_f$.',
            equations: [
              '\\int_{P_i}^{P_f} dP_x = 0 \\implies M_B v_0 = (M_B + M_S)v_f',
            ],
          },
          {
            id: '6b-3',
            phase: 'Result',
            title: 'Substitute Numerical Values and Solve for $v_f$',
            explanation: 'Plug in $M_B = 0.50\\text{ kg}$, $M_S = 3.0\\text{ kg}$, and $v_0 = 4.0\\text{ m s}^{-1}$.',
            equations: [
              'v_f = \\frac{M_B v_0}{M_B + M_S} = \\frac{(0.50\\text{ kg})(4.0\\text{ m s}^{-1})}{0.50\\text{ kg} + 3.0\\text{ kg}} = \\frac{2.0}{3.5} = \\frac{4}{7}\\text{ m s}^{-1} \\approx 0.571\\text{ m s}^{-1}',
            ],
          },
        ],
        finalAnswer: 'v_f = \\frac{4}{7}\\text{ m s}^{-1} \\approx 0.571\\text{ m s}^{-1}',
      },
      {
        id: 'c',
        label: '(c)',
        prompt: 'Calculate the distance $x_S$ the slab has traveled at the moment it reaches $v_f$.',
        steps: [
          {
            id: '6c-1',
            phase: 'Substitution',
            title: 'Compute Kinetic Friction Force on the Slab',
            explanation:
              'Vertical equilibrium on the block gives $N_B = M_B g$. Using $g = 9.8\\text{ m s}^{-2}$, find the constant forward friction force $f_k$ acting on the slab.',
            equations: [
              'f_k = \\mu_k N_B = \\mu_k M_B g = (0.20)(0.50\\text{ kg})(9.8\\text{ m s}^{-2}) = 0.98\\text{ N}',
            ],
          },
          {
            id: '6c-2',
            phase: 'Principle',
            title: 'Slab Acceleration via Newton’s 2nd Law & Chain Rule (Zero SUVAT)',
            explanation:
              'Express the slab’s acceleration $a_S = \\frac{dv_S}{dt}$ using the chain rule $\\frac{dv_S}{dt} = v_S\\frac{dv_S}{dx_S}$.',
            equations: [
              'a_S = v_S\\frac{dv_S}{dx_S} = \\frac{f_k}{M_S} = \\frac{0.98\\text{ N}}{3.0\\text{ kg}} \\approx 0.3267\\text{ m s}^{-2}',
            ],
          },
          {
            id: '6c-3',
            phase: 'Integral Setup',
            title: 'Separate Variables and Integrate with Exact Limits',
            explanation: 'Integrate from initial rest $(x_S = 0, v_S = 0)$ to $(x_S, v_f)$.',
            equations: [
              '\\int_0^{v_f} v_S\\,dv_S = \\int_0^{x_S} a_S\\,dx_S',
            ],
          },
          {
            id: '6c-4',
            phase: 'Evaluation',
            title: 'Evaluate Both Antiderivatives and Solve for $x_S$',
            explanation: 'Evaluate the definite integrals and substitute $v_f = 4/7\\text{ m s}^{-1}$ and $a_S = 0.98/3.0\\text{ m s}^{-2}$.',
            equations: [
              '\\left[\\frac{1}{2}v_S^2\\right]_0^{v_f} = a_S\\Big[x_S\\Big]_0^{x_S} \\implies \\frac{1}{2}v_f^2 = a_S x_S',
              'x_S = \\frac{v_f^2}{2a_S} = \\frac{(4/7)^2}{2(0.98/3.0)} = \\frac{0.32653}{0.65333} \\approx 0.500\\text{ m}',
            ],
          },
        ],
        finalAnswer: 'x_S \\approx 0.500\\text{ m}',
      },
      {
        id: 'd',
        label: '(d)',
        prompt: 'Calculate the work done by friction on the slab from the beginning of its motion until it reaches $v_f$.',
        steps: [
          {
            id: '6d-1',
            phase: 'Integral Setup',
            title: 'Direct Line Integral of Friction Force Over Slab Displacement',
            explanation:
              'Friction on the slab points to the right, in the exact same direction as the slab’s displacement $dx$, so it does **positive** work on the slab!',
            equations: [
              'W_f = \\int_0^{x_S} f_k\\,dx = f_k\\Big[x\\Big]_0^{x_S} = f_k x_S = (0.98\\text{ N})(0.500\\text{ m}) \\approx 0.490\\text{ J}',
            ],
          },
          {
            id: '6d-2',
            phase: 'Result',
            title: 'Independent Cross-Check via Work-Energy Integral',
            explanation:
              'Verify that the net work on the slab equals its kinetic energy gain $\\Delta K_S = \\int_0^{v_f} M_S v_S\\,dv_S$.',
            equations: [
              'W_f = \\Delta K_S = \\int_0^{v_f} M_S v_S\\,dv_S = \\frac{1}{2}M_S v_f^2 = \\frac{1}{2}(3.0\\text{ kg})\\left(\\frac{4}{7}\\text{ m s}^{-1}\\right)^2 \\approx 0.490\\text{ J}',
            ],
            note: 'Notice that friction does $+0.490\\text{ J}$ of positive work on the slab, while doing much larger negative work on the faster-moving block — so net thermal energy is still dissipated overall!',
          },
        ],
        finalAnswer: 'W_f \\approx 0.490\\text{ J}',
      },
    ],
    quiz: [
      {
        id: 'q6-1',
        question: 'Can kinetic friction ever do POSITIVE work on an object?',
        options: [
          'No, friction always does negative work on every object.',
          'Yes! On the slab, kinetic friction points in the direction of the slab’s displacement, so $W_f = \\int_0^{x_S} (+f_k)\\,dx = +0.490\\text{ J} > 0$.',
          'Only if the floor also has friction.',
          'Only when $v_f = 0$.',
        ],
        correctIndex: 1,
        explanation:
          'Kinetic friction opposes RELATIVE slipping between surfaces, not necessarily absolute velocity. It pushes the slab forward in the direction of its motion, doing $+0.490\\text{ J}$ of positive work on the slab.',
        steps: [
          {
            label: 'Step 1: Identify the work integral and friction direction',
            content:
              'Work along a 1D path is the line integral $W_f = \\int \\mathbf{f}_k \\cdot d\\mathbf{x} = \\int f_k \\cos\\phi\\,dx$. Kinetic friction opposes relative slipping: because the block slides rightward over the slab, the block pushes the slab rightward ($+f_k$)—in the exact same direction as the slab’s displacement ($\\phi = 0^\\circ$).',
            equation: 'W_f = \\int_0^{x_S} \\mathbf{f}_k \\cdot d\\mathbf{x} = \\int_0^{x_S} (+f_k)\\cos(0^\\circ)\\,dx',
          },
          {
            label: 'Step 2: Evaluate the definite work integral on the slab',
            content:
              'With constant $f_k = \\mu_k M_B g = (0.20)(0.50)(9.8) = 0.98\\text{ N}$ over $x_S \\approx 0.500\\text{ m}$, integrate from $0$ to $x_S$ (which also matches the work-energy integral $\\Delta K_S = \\int_0^{v_f} M_S v_S\\,dv_S$).',
            equation: 'W_f = f_k\\Big[x\\Big]_0^{x_S} = (0.98\\text{ N})(0.500\\text{ m}) = +0.490\\text{ J} = \\frac{1}{2}M_S v_f^2 > 0',
          },
          {
            label: 'Step 3: Conclude and rule out the "always negative" trap',
            content:
              'Option B is correct: kinetic friction does $+0.490\\text{ J}$ of positive work on the slab, accelerating it from rest to $v_f = \\frac{4}{7}\\text{ m s}^{-1}$. Option A is the classic misconception—while net friction work on the combined block-slab system is negative ($-f_k x_{\\text{rel}} < 0$), friction on an individual body does positive work whenever it points along that body’s displacement.',
          },
        ],
      },
      {
        id: 'q6-2',
        question: 'Why does the slab’s free-body diagram include a downward normal force $N_B$ in addition to its own weight $M_S g$?',
        options: [
          'Because the floor pushes downward on the slab.',
          'By Newton’s Third Law: since the slab pushes upward on the block with $N_B$, the block must push downward on the slab with equal magnitude $N_B$.',
          'Because the block is accelerating downward.',
          'Because kinetic friction acts vertically.',
        ],
        correctIndex: 1,
        explanation:
          'Every contact interaction comes in an equal-and-opposite Third Law pair: the block pushes down on the slab with $N_B = M_B g$, so the floor supports $N_{\\text{floor}} = (M_B + M_S)g$.',
        steps: [
          {
            label: 'Step 1: Apply Newton’s Second and Third Laws at the block-slab interface',
            content:
              'Vertical equilibrium on the block ($\\sum F_{B,y} = M_B\\frac{d^2y_B}{dt^2} = 0$) requires an upward normal force $N_B = M_B g$ exerted by the slab on the block. By Newton’s Third Law, contact forces always come in equal-and-opposite action–reaction pairs.',
            equation: '\\mathbf{N}_{\\text{block on slab}} = -\\mathbf{N}_{\\text{slab on block}} \\implies N_B = M_B g\\;(\\text{downward on slab})',
          },
          {
            label: 'Step 2: Write vertical equilibrium for the slab',
            content:
              'Setting the slab’s vertical acceleration $\\frac{d^2y_S}{dt^2} = 0$ balances the upward floor normal force $N_{\\text{floor}}$ against both the slab’s own weight $M_S g$ and the downward contact push $N_B$ from the block.',
            equation: '\\sum F_{S,y} = N_{\\text{floor}} - M_S g - N_B = 0 \\implies N_{\\text{floor}} = (M_S + M_B)g',
          },
          {
            label: 'Step 3: Conclude and eliminate the distractors',
            content:
              'Option B is correct because the downward $N_B$ on the slab is the exact Newton’s Third Law reaction to the upward $N_B$ on the block. Option A fails because a floor can only push upward on a resting slab, and Options C–D fail because $\\frac{d^2y}{dt^2} = 0$ and kinetic friction acts strictly horizontally.',
          },
        ],
      },
      {
        id: 'q6-3',
        question: 'In part (c), which calculus relation directly connects the slab’s velocity $v_S$ to its displacement $x_S$ without solving for time $t$?',
        options: [
          '$\\int a_S\\,dt = x_S$',
          '$a_S = v_S\\frac{dv_S}{dx_S} \\implies \\int_0^{v_f} v_S\\,dv_S = \\int_0^{x_S} a_S\\,dx_S$',
          '$\\frac{dx_S}{dv_S} = a_S$',
          '$\\int_0^{v_f} M_S\\,dv_S = x_S$',
        ],
        correctIndex: 1,
        explanation:
          'Applying the chain rule $a_S = \\frac{dv_S}{dt} = v_S\\frac{dv_S}{dx_S}$ and integrating from $0$ to $v_f$ and $0$ to $x_S$ yields $\\frac{1}{2}v_f^2 = a_S x_S$ directly from calculus.',
        steps: [
          {
            label: 'Step 1: Apply the chain rule to eliminate time $t$',
            content:
              'Start from Newton’s Second Law $a_S = \\frac{dv_S}{dt} = \\frac{f_k}{M_S}$ and rewrite the time derivative in terms of position $x_S$ using the chain rule and $v_S = \\frac{dx_S}{dt}$.',
            equation: 'a_S = \\frac{dv_S}{dt} = \\frac{dv_S}{dx_S}\\frac{dx_S}{dt} = v_S\\frac{dv_S}{dx_S}',
          },
          {
            label: 'Step 2: Separate variables and integrate with exact limits',
            content:
              'Multiply both sides by $dx_S$ and integrate from initial rest $(x_S = 0, v_S = 0)$ to $(x_S, v_f)$ to solve directly for $x_S$.',
            equation: '\\int_0^{v_f} v_S\\,dv_S = \\int_0^{x_S} a_S\\,dx_S \\implies \\left[\\frac{1}{2}v_S^2\\right]_0^{v_f} = a_S\\Big[x_S\\Big]_0^{x_S} \\implies x_S = \\frac{v_f^2}{2a_S}',
          },
          {
            label: 'Step 3: Conclude and check units of the distractors',
            content:
              'Option B is the exact separable chain-rule integral that yields $x_S \\approx 0.500\\text{ m}$ without ever computing time $t$. Option A is dimensionally wrong because $\\int a_S\\,dt = \\Delta v_S$ (velocity, not position), and Options C–D have inconsistent units ($\\text{s}$ and $\\text{kg m s}^{-1}$).',
          },
        ],
      },
    ],
    flashcards: [
      {
        id: 'fc6-1',
        front: 'Momentum conservation for sliding block-on-slab (frictionless floor)',
        back: 'Internal friction cancels in the two-body system ($\\sum F_{\\text{ext},x} = \\frac{dP_x}{dt} = 0$), so $M_B v_0 = (M_B + M_S)v_f$.',
        equation: 'v_f = \\frac{M_B}{M_B + M_S}v_0 = \\frac{4}{7}\\text{ m s}^{-1}',
      },
      {
        id: 'fc6-2',
        front: 'Two independent calculus methods to find $W_f$ on the slab',
        back: 'Method 1: Direct force integral $\\int_0^{x_S} f_k\\,dx$. Method 2: Work-Energy integral $\\int_0^{v_f} M_S v_S\\,dv_S = \\frac{1}{2}M_S v_f^2$.',
        equation: 'W_f = f_k x_S = \\frac{1}{2}M_S v_f^2 \\approx 0.490\\text{ J}',
      },
    ],
  },
  {
    id: 7,
    slug: 'nonlinear-spring-ax2',
    title: 'Nonlinear Spring $F(x) = Ax^2$',
    subtitle: 'IB Experimental Linearization, Cubic Work Integral & Cart Collision Speed',
    worksheetTag: 'Mech 2 — Nonlinear Spring Lab',
    imagePath: './images/07_IMG_0770_nonlinear_spring_Ax2.jpg',
    ibTopics: ['A.3'],
    ibAlignmentSummary:
      'IB Experimental Linearization (IA / Paper 1B Data Processing), A.3 Variable-Force Work $W = \\int F(x)\\,dx$.',
    calculusPreview: 'F(x) = Ax^2 \\implies W = \\int_0^{0.10} Ax^2\\,dx = \\frac{A}{3}(0.10)^3',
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
            title: 'Linearizing the Power Law $F(x) = A x^2$',
            explanation:
              'Compare $F = A x^2$ directly to the linear equation $y = mx + c$. By choosing vertical axis $y = F$ (in $\\text{N}$) and horizontal axis $x_{\\text{plot}} = x^2$ (in $\\text{m}^2$), the data form a straight line passing through the origin whose gradient (slope) equals the constant $A$.',
            equations: [
              'F = A(x^2) + 0 \\quad \\Longleftrightarrow \\quad y = (\\text{slope})\\,X + 0, \\qquad \\text{slope} = A',
            ],
          },
          {
            id: '7ac-2',
            phase: 'Evaluation',
            title: 'Calculate $x^2$ Values with Units ($\\text{m}^2$)',
            explanation:
              'Square each measured compression $x$: $(0.05)^2 = 0.0025\\text{ m}^2$, $(0.10)^2 = 0.0100\\text{ m}^2$, $(0.15)^2 = 0.0225\\text{ m}^2$, $(0.20)^2 = 0.0400\\text{ m}^2$, and $(0.25)^2 = 0.0625\\text{ m}^2$.',
          },
          {
            id: '7ac-3',
            phase: 'Diagram',
            title: 'Linearized Plot: $F\\;(\\text{N})$ vs. $x^2\\;(\\text{m}^2)$',
            explanation:
              'Plot the five $(x^2, F)$ points and draw a single best-fit straight line through the origin.',
            diagramType: 'sketch-p7',
          },
        ],
        finalAnswer: '\\text{Graph } F\\;(\\text{N}) \\text{ vs. } x^2\\;(\\text{m}^2) \\text{ to obtain a straight line of slope } A.',
      },
      {
        id: 'd',
        label: '(d)',
        prompt: 'Using your linearized graph, calculate the constant $A$ (including units).',
        steps: [
          {
            id: '7d-1',
            phase: 'Evaluation',
            title: 'Compute the Best-Fit Gradient $\\frac{\\Delta F}{\\Delta(x^2)}$',
            explanation:
              'Choose two widely separated points on the best-fit line, such as $(0, 0)$ and $(0.0625\\text{ m}^2, 106\\text{ N})$ (least-squares regression across all 5 points also gives $1.696\\times 10^3\\text{ N m}^{-2}$).',
            equations: [
              'A = \\frac{\\Delta F}{\\Delta(x^2)} \\approx \\frac{106\\text{ N} - 0\\text{ N}}{0.0625\\text{ m}^2 - 0\\text{ m}^2} \\approx 1.70 \\times 10^3\\text{ N m}^{-2}',
            ],
          },
        ],
        finalAnswer: 'A \\approx 1.70 \\times 10^3\\text{ N m}^{-2}',
      },
      {
        id: 'e',
        label: '(e)',
        prompt: 'Calculate the work done by the cart in compressing the spring $0.10\\text{ m}$ from its equilibrium length.',
        steps: [
          {
            id: '7e-1',
            phase: 'Principle',
            title: 'Variable-Force Work Integral (Do NOT Use $\\frac{1}{2}kx^2$!)',
            explanation:
              'Because the force is nonlinear ($F(x) = Ax^2$), Hooke’s law $\\frac{1}{2}kx^2$ is invalid. We MUST integrate the applied force $F(x)$ directly with respect to $x$.',
            equations: [
              'W = \\int_0^{x_{\\max}} F(x)\\,dx = \\int_0^{0.10} A x^2\\,dx',
            ],
          },
          {
            id: '7e-2',
            phase: 'Evaluation',
            title: 'Evaluate the Power-Rule Antiderivative at the Exact Limits',
            explanation:
              'Integrate $x^2 \\to x^3/3$ from $0$ to $0.10\\text{ m}$ and substitute $A = 1.70\\times 10^3\\text{ N m}^{-2}$.',
            equations: [
              'W = A\\left[\\frac{x^3}{3}\\right]_0^{0.10} = \\frac{A}{3}(0.10\\text{ m})^3 = \\frac{1.70\\times 10^3\\text{ N m}^{-2}}{3}(0.001\\text{ m}^3) \\approx 0.567\\text{ J}',
            ],
          },
        ],
        finalAnswer: 'W \\approx 0.567\\text{ J}',
      },
      {
        id: 'f',
        label: '(f)',
        prompt: 'Calculate the speed of the $0.50\\text{ kg}$ cart just before it strikes the spring.',
        steps: [
          {
            id: '7f-1',
            phase: 'Integral Setup',
            title: 'Work-Energy Theorem on the Cart',
            explanation:
              'By Newton’s Third Law, the spring does negative work $W_{\\text{on cart}} = -W = -0.567\\text{ J}$ to stop the cart from initial speed $v_0$ to $0$.',
            equations: [
              '\\Delta K = \\int_{v_0}^{0} m v\\,dv = m\\left[\\frac{1}{2}v^2\\right]_{v_0}^{0} = -\\frac{1}{2}m v_0^2 = -W',
            ],
          },
          {
            id: '7f-2',
            phase: 'Result',
            title: 'Solve for Incoming Speed $v_0$',
            explanation: 'Substitute $W = 0.567\\text{ J}$ and $m = 0.50\\text{ kg}$.',
            equations: [
              'v_0 = \\sqrt{\\frac{2W}{m}} = \\sqrt{\\frac{2(0.567\\text{ J})}{0.50\\text{ kg}}} = \\sqrt{2.267}\\text{ m s}^{-1} \\approx 1.51\\text{ m s}^{-1}',
            ],
          },
        ],
        finalAnswer: 'v_0 \\approx 1.51\\text{ m s}^{-1}',
      },
    ],
    quiz: [
      {
        id: 'q7-1',
        question: 'Which definite integral gives the work required to compress the nonlinear spring $F(x) = Ax^2$ from $x = 0$ to $x = d$?',
        options: [
          '$\\frac{1}{2}Ad^2$',
          '$\\int_0^d Ax^2\\,dx = \\frac{1}{3}Ad^3$',
          '$\\int_0^d 2Ax\\,dx = Ad^2$',
          '$Ad^2$',
        ],
        correctIndex: 1,
        explanation:
          'Work is always $W = \\int_0^d F(x)\\,dx$. Integrating $Ax^2$ gives $A[x^3/3]_0^d = \\frac{1}{3}Ad^3$.',
        steps: [
          {
            label: 'Step 1: Set up the variable-force work integral',
            content:
              'Because the restoring force $F(x) = Ax^2$ is quadratic rather than linear, Hooke’s law ($F = kx$) does not apply. Use the general work integral over the compression interval $[0, d]$.',
            equation: 'W = \\int_0^d F(x)\\,dx = \\int_0^d Ax^2\\,dx',
          },
          {
            label: 'Step 2: Evaluate the power-rule antiderivative at the limits',
            content:
              'Factor out the constant $A$, apply $\\int x^2\\,dx = \\frac{x^3}{3}$, and substitute the upper and lower limits $x = d$ and $x = 0$.',
            equation: 'W = A\\left[\\frac{x^3}{3}\\right]_0^d = A\\left(\\frac{d^3}{3} - 0\\right) = \\frac{1}{3}Ad^3',
          },
          {
            label: 'Step 3: Conclude and rule out the Hooke’s-law and derivative traps',
            content:
              'Option B ($\\frac{1}{3}Ad^3$) is correct. Option A ($\\frac{1}{2}Ad^2$) is the common trap of plugging $A$ into the linear-spring formula $\\frac{1}{2}kd^2$, while Option C mistakenly differentiates $Ax^2$ to $2Ax$ before integrating.',
          },
        ],
      },
      {
        id: 'q7-2',
        question: 'What are the SI units of the constant $A$ in $F(x) = Ax^2$?',
        options: [
          '$\\text{N m}^{-1}$',
          '$\\text{N m}^{-2}$',
          '$\\text{N m}^2$',
          '$\\text{J m}^{-2}$',
        ],
        correctIndex: 1,
        explanation:
          'Since $A = F / x^2$, its units are $\\text{N} / \\text{m}^2 = \\text{N m}^{-2}$ (the slope units of $F$ vs. $x^2$).',
        steps: [
          {
            label: 'Step 1: Isolate $A$ from the nonlinear force law',
            content:
              'Solve $F(x) = Ax^2$ for $A$; equivalently, $A$ is the gradient $\\frac{dF}{d(x^2)}$ of the linearized plot of $F$ against $x^2$.',
            equation: 'A = \\frac{F(x)}{x^2} = \\frac{dF}{d(x^2)}',
          },
          {
            label: 'Step 2: Substitute SI units of force and squared displacement',
            content:
              'Force $F$ has SI unit $\\text{N}$ and $x^2$ has SI unit $\\text{m}^2$, so dividing yields the exact SI unit of $A$.',
            equation: '[A] = \\frac{[F]}{[x]^2} = \\frac{\\text{N}}{\\text{m}^2} = \\text{N m}^{-2}',
          },
          {
            label: 'Step 3: Conclude and rule out the linear spring constant trap',
            content:
              'Option B ($\\text{N m}^{-2}$) is correct. Option A ($\\text{N m}^{-1}$) is the unit of a linear Hookean spring constant $k = F/x$, while Option C ($\\text{N m}^2$) multiplies by $x^2$ instead of dividing.',
          },
        ],
      },
      {
        id: 'q7-3',
        question: 'If the cart’s incoming speed $v_0$ doubles while colliding with this $F(x) = Ax^2$ spring, by what factor does the maximum compression $x_{\\max}$ increase?',
        options: [
          '$2$ (doubles)',
          '$4$',
          '$4^{1/3} \\approx 1.59$',
          '$\\sqrt{2} \\approx 1.41$',
        ],
        correctIndex: 2,
        explanation:
          'Kinetic energy $\\frac{1}{2}mv_0^2$ quadruples ($\\times 4$), and since $W = \\frac{1}{3}Ax_{\\max}^3 \\propto x_{\\max}^3$, $x_{\\max}$ increases by $4^{1/3} \\approx 1.59$!',
        steps: [
          {
            label: 'Step 1: Equate the kinetic energy integral to the spring work integral',
            content:
              'At maximum compression $x_{\\max}$ the cart momentarily comes to rest ($v = 0$). By the Work-Energy Theorem, the initial kinetic energy equals the work required to compress the spring.',
            equation: '\\int_0^{v_0} mv\\,dv = \\int_0^{x_{\\max}} Ax^2\\,dx \\implies \\frac{1}{2}mv_0^2 = \\frac{1}{3}Ax_{\\max}^3',
          },
          {
            label: 'Step 2: Solve for the scaling ratio when $v_0 \\to 2v_0$',
            content:
              'Isolate $x_{\\max}$ as a power of $v_0$ and evaluate the ratio for the doubled incoming speed $v_0\' = 2v_0$.',
            equation: 'x_{\\max} = \\left(\\frac{3m}{2A}\\right)^{1/3}v_0^{2/3} \\implies \\frac{x_{\\max}\'}{x_{\\max}} = \\left(\\frac{2v_0}{v_0}\\right)^{2/3} = 2^{2/3} = 4^{1/3} \\approx 1.59',
          },
          {
            label: 'Step 3: Conclude and rule out the linear-spring scaling trap',
            content:
              'Option C ($4^{1/3} \\approx 1.59$) is correct because doubling $v_0$ quadruples kinetic energy ($4\\times$), which scales $x_{\\max}^3$ by $4$. Option A (doubling) is the trap for a linear spring ($x_{\\max}^2 \\propto v_0^2 \\implies x_{\\max} \\propto v_0$), whereas this cubic energy well stiffens faster and compresses less.',
          },
        ],
      },
    ],
    flashcards: [
      {
        id: 'fc7-1',
        front: 'How to linearize $F(x) = Ax^2$ in an IB Physics lab',
        back: 'Plot $F$ (vertical) against $x^2$ (horizontal). The best-fit straight line through the origin has gradient $A$ with units $\\text{N m}^{-2}$.',
        equation: 'A = \\frac{\\Delta F}{\\Delta(x^2)} \\approx 1.70 \\times 10^3\\text{ N m}^{-2}',
      },
      {
        id: 'fc7-2',
        front: 'Work integral for a quadratic spring $F(x) = Ax^2$',
        back: 'Never use $\\frac{1}{2}kx^2$! Integrate $F(x)$ directly with exact limits.',
        equation: 'W = \\int_0^d Ax^2\\,dx = \\frac{1}{3}Ad^3',
      },
    ],
  },
  {
    id: 8,
    slug: 'hoop-ramp-projectile',
    title: 'Ramp to Table Edge Projectile',
    subtitle: 'Incline Calculus Kinematics & Horizontal Projectile Trajectory',
    worksheetTag: 'Mech 3 — Ramp & Table Projectile',
    imagePath: './images/08_IMG_0771_hoop_ramp_projectile.jpg',
    ibTopics: ['A.1', 'A.2', 'A.3'],
    ibAlignmentSummary:
      'A.1 Calculus Kinematics & Projectile Motion, A.2 Forces on Inclines, A.3 Work-Energy; Optional HL / AP C Rolling Extension ($I = MR^2$).',
    extensionBadge: 'Class Default: IB SL Non-Rotating ("ignore rotating") + Optional HL/AP C Rolling Toggle',
    classNote:
      'Worksheet Annotation Respected: Handwritten note on the page says "ignore rotating" for parts (a)/(b), and part (d) is crossed out. This module defaults to the IB SL Non-Rotating (Frictionless Sliding) Calculus Solution. Toggle "Show AP C / HL Rolling Extension ($I = MR^2$)" below to compare both derivations and trajectories!',
    calculusPreview: 'v\\frac{dv}{ds} = g\\sin\\theta, \\quad y(t) = H + \\int_0^t (-gt\')\\,dt\' \\implies x = 2\\sqrt{HL\\sin\\theta}',
    statement:
      'An object of mass $M$ (originally a thin hoop of radius $R$ and rotational inertia $MR^2$, with handwritten class instruction **"ignore rotating"** for parts (a)–(b), and part (d) crossed out) is released from rest from the top of a ramp of length $L$ inclined at angle $\\theta$ to a horizontal tabletop. The table has height $H$ above the floor. After reaching the bottom of the ramp, it travels horizontally off the table edge and lands on the floor. Express all algebraic answers in terms of $M, L, \\theta, H$, and fundamental constants.',
    givenSummary: [
      'Ramp length $L$ at incline angle $\\theta$ above the horizontal tabletop',
      'Horizontal tabletop height $H$ above the floor; released from rest at top of ramp',
      'Default mode: **IB SL Non-Rotating ("ignore rotating")** per worksheet annotation; part (d) omitted',
      'Optional extension toggle: **AP C / HL Rolling Hoop ($I = MR^2$)** without slipping',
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
            title: 'Newton’s Second Law Along the Frictionless Ramp',
            explanation:
              'Ignoring rotation (frictionless slide along axis $s$ pointing down the ramp), the only force component parallel to the incline is the component of gravity $Mg\\sin\\theta$.',
            equations: [
              '\\sum F_s = M\\frac{dv}{dt} = M g \\sin\\theta',
            ],
          },
          {
            id: '8a-2',
            phase: 'Result',
            title: 'Cancel Mass $M$ to Find Acceleration',
            explanation: 'Divide both sides by $M$. Acceleration is independent of mass.',
            equations: [
              'a = \\frac{dv}{dt} = g\\sin\\theta',
            ],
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
            title: 'Apply Chain Rule Along the Ramp Coordinate $s$',
            explanation:
              'Use $a = \\frac{dv}{dt} = v\\frac{dv}{ds} = g\\sin\\theta$ to relate speed $v$ directly to distance $s$ down the ramp without SUVAT.',
            equations: [
              'v\\frac{dv}{ds} = g\\sin\\theta',
            ],
          },
          {
            id: '8b-2',
            phase: 'Integral Setup',
            title: 'Separate Variables and Set Exact Limits',
            explanation: 'Integrate from top of ramp $(s = 0, v = 0)$ to bottom of ramp $(s = L, v)$.',
            equations: [
              '\\int_0^v v\'\\,dv\' = \\int_0^L g\\sin\\theta\\,ds',
            ],
          },
          {
            id: '8b-3',
            phase: 'Evaluation',
            title: 'Evaluate Both Definite Integrals and Solve for $v$',
            explanation: 'Evaluate the antiderivatives and take the positive square root.',
            equations: [
              '\\left[\\frac{1}{2}v\'^2\\right]_0^v = g\\sin\\theta\\Big[s\\Big]_0^L \\implies \\frac{1}{2}v^2 = gL\\sin\\theta \\implies v = \\sqrt{2gL\\sin\\theta}',
            ],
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
            phase: 'Integral Setup',
            title: 'Vertical Velocity & Position by Integration (Zero SUVAT)',
            explanation:
              'After leaving the table horizontally at $t = 0$ with $y(0) = H$ and $v_y(0) = 0$, integrate vertical acceleration $\\frac{dv_y}{dt} = -g$ twice.',
            equations: [
              'v_y(t) = 0 + \\int_0^t (-g)\\,dt\' = -gt',
              'y(t) = H + \\int_0^t (-gt\')\\,dt\' = H - g\\left[\\frac{t\'^2}{2}\\right]_0^t = H - \\frac{1}{2}gt^2',
            ],
          },
          {
            id: '8c-2',
            phase: 'Evaluation',
            title: 'Solve for Floor Impact Time $t_f$',
            explanation: 'Set $y(t_f) = 0$ and solve for $t_f > 0$.',
            equations: [
              'H - \\frac{1}{2}gt_f^2 = 0 \\implies t_f = \\sqrt{\\frac{2H}{g}}',
            ],
          },
          {
            id: '8c-3',
            phase: 'Result',
            title: 'Integrate Horizontal Motion ($a_x = 0 \\implies v_x = v$) Over $[0, t_f]$',
            explanation:
              'Integrate constant horizontal speed $v = \\sqrt{2gL\\sin\\theta}$ over the flight duration $t_f$. Notice that $g$ cancels completely!',
            equations: [
              'x = \\int_0^{t_f} v\\,dt = v\\,t_f = \\sqrt{2gL\\sin\\theta}\\sqrt{\\frac{2H}{g}} = 2\\sqrt{HL\\sin\\theta}',
            ],
            note: 'Part (d) on the original worksheet (comparing a rolling disk vs. hoop) is crossed out per your class instructions; toggle the HL / AP C Rolling Extension above if you want to explore rolling dynamics too.',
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
          'AP C / HL Extension: Derive the acceleration of the center of mass of the thin hoop ($I = MR^2$) rolling without slipping down the ramp.',
        extensionBadge: 'AP C / HL Rolling Extension ($I = MR^2$)',
        steps: [
          {
            id: '8ra-1',
            phase: 'Principle',
            title: 'Coupled Translation & Rotation Equations',
            explanation:
              'Static friction $f_s$ points up the ramp, opposing gravity along the ramp while providing clockwise torque $\\tau = f_s R$ about the hoop’s center. Apply no-slip kinematic constraint $\\frac{d\\omega}{dt} = \\frac{a}{R}$.',
            equations: [
              '\\text{Translation: } M g\\sin\\theta - f_s = M a',
              '\\text{Rotation: } \\tau = f_s R = I\\frac{d\\omega}{dt} = (MR^2)\\left(\\frac{a}{R}\\right) \\implies f_s = M a',
            ],
          },
          {
            id: '8ra-2',
            phase: 'Result',
            title: 'Eliminate $f_s$ and Solve for $a$',
            explanation: 'Substitute $f_s = Ma$ into the translational equation.',
            equations: [
              'M g\\sin\\theta - Ma = Ma \\implies M g\\sin\\theta = 2Ma \\implies a = \\frac{1}{2}g\\sin\\theta',
            ],
          },
        ],
        finalAnswer: 'a = \\frac{1}{2}g\\sin\\theta',
      },
      {
        id: 'b',
        label: '(b) [Rolling]',
        prompt:
          'AP C / HL Extension: Derive the center-of-mass speed $v$ of the rolling hoop at the bottom of the ramp.',
        extensionBadge: 'AP C / HL Rolling Extension ($I = MR^2$)',
        steps: [
          {
            id: '8rb-1',
            phase: 'Integral Setup',
            title: 'Integrate Chain-Rule Kinematics $v\\frac{dv}{ds} = \\frac{1}{2}g\\sin\\theta$',
            explanation: 'Integrate from $(s = 0, v = 0)$ to $(s = L, v)$.',
            equations: [
              '\\int_0^v v\'\\,dv\' = \\int_0^L \\frac{1}{2}g\\sin\\theta\\,ds',
            ],
          },
          {
            id: '8rb-2',
            phase: 'Result',
            title: 'Evaluate Antiderivatives and Solve for $v$',
            explanation: 'Half of the gravitational work goes into rotational kinetic energy, cutting $v^2$ in half compared to sliding.',
            equations: [
              '\\frac{1}{2}v^2 = \\frac{1}{2}gL\\sin\\theta \\implies v = \\sqrt{gL\\sin\\theta}',
            ],
          },
        ],
        finalAnswer: 'v = \\sqrt{gL\\sin\\theta}',
      },
      {
        id: 'c',
        label: '(c) [Rolling]',
        prompt:
          'AP C / HL Extension: Derive the horizontal landing distance $x$ for the rolling hoop.',
        extensionBadge: 'AP C / HL Rolling Extension ($I = MR^2$)',
        steps: [
          {
            id: '8rc-1',
            phase: 'Result',
            title: 'Integrate Horizontal Speed Over Flight Time $t_f = \\sqrt{2H/g}$',
            explanation:
              'Vertical fall time is still $t_f = \\sqrt{2H/g}$ (from $y(t) = H + \\int_0^t (-gt\')\\,dt\' = 0$), so integrating $v_x = \\sqrt{gL\\sin\\theta}$ yields a shorter landing range by a factor of $1/\\sqrt{2}$.',
            equations: [
              'x_{\\text{hoop}} = \\int_0^{t_f} v\\,dt = \\sqrt{gL\\sin\\theta}\\sqrt{\\frac{2H}{g}} = \\sqrt{2HL\\sin\\theta}',
            ],
          },
        ],
        finalAnswer: 'x_{\\text{hoop}} = \\sqrt{2HL\\sin\\theta}',
      },
    ],
    quiz: [
      {
        id: 'q8-1',
        question: 'In the IB SL Non-Rotating solution, why does gravitational acceleration $g$ cancel out of the landing distance $x = 2\\sqrt{HL\\sin\\theta}$?',
        options: [
          'Because gravity does not act on the table.',
          'Because launch speed scales as $\\sqrt{g}$ while fall time scales as $1/\\sqrt{g}$, so their product $v\\,t_f$ is independent of $g$!',
          'Because $H$ is measured in meters.',
          'Because $\\sin\\theta$ cancels $g$.',
        ],
        correctIndex: 1,
        explanation:
          'Higher $g$ speeds up the launch ($v \\propto \\sqrt{g}$) by the exact same factor that it shortens the fall time ($t_f \\propto 1/\\sqrt{g}$), so the landing spot is the same even on the Moon!',
        steps: [
          {
            label: 'Step 1: Identify how $v$ and $t_f$ depend on $g$ from their integrals',
            content:
              'Integrating $v\\frac{dv}{ds} = g\\sin\\theta$ from $s = 0$ to $L$ gives the horizontal launch speed $v$, while integrating $a_y = -g$ twice from $y(0) = H$ to $y(t_f) = 0$ gives the fall time $t_f$.',
            equation: 'v = \\sqrt{2gL\\sin\\theta} \\propto g^{1/2}, \\qquad t_f = \\sqrt{\\frac{2H}{g}} \\propto g^{-1/2}',
          },
          {
            label: 'Step 2: Integrate constant horizontal speed over $[0, t_f]$',
            content:
              'With $a_x = 0$, the landing distance is $x = \\int_0^{t_f} v\\,dt = v\\,t_f$. Multiply the two square roots explicitly so the $g$ factors cancel inside the radical.',
            equation: 'x = \\int_0^{t_f} v\\,dt = \\sqrt{2gL\\sin\\theta}\\sqrt{\\frac{2H}{g}} = \\sqrt{\\frac{4gHL\\sin\\theta}{g}} = 2\\sqrt{HL\\sin\\theta}',
          },
          {
            label: 'Step 3: Conclude and rule out the distractors',
            content:
              'Option B is correct: stronger gravity boosts launch speed by $\\sqrt{g}$ and shortens flight time by the exact reciprocal $1/\\sqrt{g}$, leaving $x$ independent of $g$. Option A is false (gravity acts throughout the ramp and flight), and Options C–D are physically and dimensionally invalid.',
          },
        ],
      },
      {
        id: 'q8-2',
        question: 'If you toggle ON the HL / AP C Rolling Hoop extension ($I = MR^2$), how does the landing distance compare to the non-rotating sliding distance?',
        options: [
          'It lands farther by a factor of $\\sqrt{2}$.',
          'It lands at the exact same spot.',
          'It lands closer by a factor of $1/\\sqrt{2}$ ($\\approx 70.7\\%$) because half of its potential energy goes into rotational kinetic energy.',
          'It does not reach the bottom of the ramp.',
        ],
        correctIndex: 2,
        explanation:
          '$x_{\\text{hoop}} = \\sqrt{2HL\\sin\\theta} = \\frac{1}{\\sqrt{2}}\\left(2\\sqrt{HL\\sin\\theta}\\right) \\approx 0.707\\,x_{\\text{slide}}$.',
        steps: [
          {
            label: 'Step 1: Compare ramp accelerations for sliding vs. rolling hoop',
            content:
              'For a thin hoop ($I = MR^2$) rolling without slipping ($\\frac{d\\omega}{dt} = \\frac{a}{R}$), static friction produces torque $f_s R = (MR^2)(a/R) \\implies f_s = Ma$. Substituting into $Mg\\sin\\theta - f_s = Ma$ halves the ramp acceleration.',
            equation: 'a_{\\text{hoop}} = \\frac{1}{2}g\\sin\\theta = \\frac{1}{2}a_{\\text{slide}}',
          },
          {
            label: 'Step 2: Integrate $v\\frac{dv}{ds} = a$ and form the range ratio',
            content:
              'Integrating $\\int_0^v v\'\\,dv\' = \\int_0^L a\\,ds$ yields $v_{\\text{hoop}} = \\sqrt{gL\\sin\\theta} = \\frac{1}{\\sqrt{2}}v_{\\text{slide}}$. Because vertical fall time $t_f = \\sqrt{2H/g}$ is unchanged by rotation, the horizontal range scales identically.',
            equation: '\\frac{x_{\\text{hoop}}}{x_{\\text{slide}}} = \\frac{v_{\\text{hoop}}\\,t_f}{v_{\\text{slide}}\\,t_f} = \\frac{\\sqrt{gL\\sin\\theta}}{\\sqrt{2gL\\sin\\theta}} = \\frac{1}{\\sqrt{2}} \\approx 0.707',
          },
          {
            label: 'Step 3: Conclude and rule out the "same spot" and reversed-ratio traps',
            content:
              'Option C is correct: half of the gravitational work $MgL\\sin\\theta$ is stored as rotational kinetic energy $\\frac{1}{2}I\\omega^2 = \\frac{1}{2}Mv^2$, cutting $v^2$ in half and shrinking the landing distance to $70.7\\%$. Option B ignores rotational energy, while Option A inverts the ratio.',
          },
        ],
      },
      {
        id: 'q8-3',
        question: 'Without using SUVAT, which integral sequence derives the fall time $t_f = \\sqrt{2H/g}$ from $a_y = -g$?',
        options: [
          'Differentiate $H$ twice with respect to $t$.',
          'Integrate $v_y(t) = \\int_0^t (-g)\\,dt\' = -gt$, then integrate $y(t) = H + \\int_0^t (-gt\')\\,dt\' = H - \\frac{1}{2}gt^2$, and set $y(t_f) = 0$.',
          'Integrate $F = mg$ over $x$.',
          'Set $v_y = H/t$.',
        ],
        correctIndex: 1,
        explanation:
          'Two definite time integrals from $0$ to $t$ derive $y(t) = H - \\frac{1}{2}gt^2$ rigorously from $a_y = \\frac{d^2y}{dt^2} = -g$.',
        steps: [
          {
            label: 'Step 1: Integrate vertical acceleration once to find $v_y(t)$',
            content:
              'Leaving the horizontal tabletop gives $v_y(0) = 0$. Integrate $\\frac{dv_y}{dt} = -g$ from $0$ to $t$.',
            equation: 'v_y(t) = v_y(0) + \\int_0^t (-g)\\,dt\' = 0 - g\\Big[t\'\\Big]_0^t = -gt',
          },
          {
            label: 'Step 2: Integrate vertical velocity to find $y(t)$ and solve $y(t_f) = 0$',
            content:
              'Using $\\frac{dy}{dt} = v_y(t)$ with initial height $y(0) = H$, integrate $-gt\'$ from $0$ to $t$ and set the floor impact height $y(t_f) = 0$.',
            equation: 'y(t) = H + \\int_0^t (-gt\')\\,dt\' = H - g\\left[\\frac{t\'^2}{2}\\right]_0^t = H - \\frac{1}{2}gt^2 = 0 \\implies t_f = \\sqrt{\\frac{2H}{g}}',
          },
          {
            label: 'Step 3: Conclude and rule out differentiation and constant-speed traps',
            content:
              'Option B states the exact two-step definite integral derivation from $a_y = \\frac{d^2y}{dt^2} = -g$. Option A differentiates constant $H$ (giving $0$) instead of integrating $a_y$, and Option D wrongly assumes constant vertical speed ($v_y = H/t$), which fails whenever $a_y \\neq 0$.',
          },
        ],
      },
    ],
    flashcards: [
      {
        id: 'fc8-1',
        front: 'IB SL Default (Non-Rotating) Ramp + Projectile Results',
        back: 'Acceleration $a = g\\sin\\theta$, bottom speed from $\\int_0^v v\'\\,dv\' = \\int_0^L g\\sin\\theta\\,ds$, and horizontal range $x = v\\sqrt{2H/g}$.',
        equation: 'v = \\sqrt{2gL\\sin\\theta}, \\qquad x = 2\\sqrt{HL\\sin\\theta}',
      },
      {
        id: 'fc8-2',
        front: 'AP C / HL Rolling Hoop ($I = MR^2$) Comparison',
        back: 'Rotational inertia halves the acceleration down the ramp ($a = \\frac{1}{2}g\\sin\\theta$) and reduces bottom speed and range by $1/\\sqrt{2}$.',
        equation: 'v_{\\text{hoop}} = \\sqrt{gL\\sin\\theta}, \\qquad x_{\\text{hoop}} = \\sqrt{2HL\\sin\\theta}',
      },
    ],
  },
  {
    id: 9,
    slug: 'angled-pull-friction-liftoff',
    title: 'Block Pulled at Angle $\\theta$ & Liftoff',
    subtitle: 'Angled Friction Equilibrium, Integral Kinematics Graphs & Liftoff Threshold',
    worksheetTag: 'Mech 1 — Angled Pull & Liftoff',
    imagePath: './images/09_IMG_0772_angled_pull_friction_liftoff.jpg',
    ibTopics: ['A.1', 'A.2'],
    ibAlignmentSummary:
      'A.1 Calculus Graphs ($v = \\int a\\,dt$, $x = \\int v\\,dt$), A.2 Forces, Kinetic Friction & Contact Threshold.',
    calculusPreview: 'v(t) = \\int_0^t a_1\\,dt\' = a_1 t, \\quad x(t) = \\int_0^t a_1 t\'\\,dt\' = \\frac{1}{2}a_1 t^2, \\quad a_{\\max} = g\\cot\\theta',
    statement:
      'A block of mass $m$ is pulled along a rough horizontal surface by a constant applied force of magnitude $F_1$ that acts at an angle $\\theta$ above the horizontal. The acceleration of the block is $a_1$. Express all algebraic answers in terms of $m$, $F_1$, $\\theta$, $a_1$, and fundamental constants.',
    givenSummary: [
      'Block mass $m$ on rough horizontal surface (kinetic friction coefficient $\\mu_k$)',
      'Constant applied force $F_1$ directed at angle $\\theta$ above the $+x$ horizontal',
      'Observed horizontal acceleration $a_1$; starts from rest at $x(0) = 0, v(0) = 0$ for part (d)',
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
            title: 'Free-Body Diagram of the Block',
            explanation:
              'Draw only actual forces (never resolve components onto the official FBD as extra arrows): downward weight $mg$, upward normal force $N$, leftward kinetic friction $f_k = \\mu_k N$, and applied pull $F_1$ at angle $\\theta$ above the $+x$ axis.',
            diagramType: 'fbd-p9',
          },
        ],
        finalAnswer: 'mg\\;(\\downarrow), \\quad N\\;(\\uparrow), \\quad f_k\\;(\\leftarrow), \\quad F_1\\;(\\text{at angle } \\theta \\text{ above } +x)',
      },
      {
        id: 'b',
        label: '(b)',
        prompt: 'Derive an expression for the normal force $N$ exerted by the surface on the block.',
        steps: [
          {
            id: '9b-1',
            phase: 'Principle',
            title: 'Vertical Equilibrium ($\\frac{d^2y}{dt^2} = 0$)',
            explanation:
              'While the block slides along the horizontal surface, its vertical acceleration is zero: $\\sum F_y = m\\frac{d^2y}{dt^2} = 0$.',
            equations: [
              'N + F_1\\sin\\theta - mg = 0',
            ],
          },
          {
            id: '9b-2',
            phase: 'Result',
            title: 'Solve for Normal Force $N$',
            explanation:
              'Notice that the upward component $F_1\\sin\\theta$ reduces the normal force below $mg$ (which also reduces kinetic friction!).',
            equations: [
              'N = mg - F_1\\sin\\theta',
            ],
          },
        ],
        finalAnswer: 'N = mg - F_1\\sin\\theta',
      },
      {
        id: 'c',
        label: '(c)',
        prompt: 'Derive an expression for the coefficient of kinetic friction $\\mu_k$ between the block and the surface.',
        steps: [
          {
            id: '9c-1',
            phase: 'Principle',
            title: 'Horizontal Newton’s Second Law',
            explanation:
              'Equate horizontal net force $F_1\\cos\\theta - f_k$ to $m\\frac{d^2x}{dt^2} = m a_1$.',
            equations: [
              'F_1\\cos\\theta - \\mu_k N = m a_1',
            ],
          },
          {
            id: '9c-2',
            phase: 'Result',
            title: 'Substitute $N = mg - F_1\\sin\\theta$ and Isolate $\\mu_k$',
            explanation: 'Rearrange for $\\mu_k N$ and divide by $N$.',
            equations: [
              '\\mu_k = \\frac{F_1\\cos\\theta - m a_1}{N} = \\frac{F_1\\cos\\theta - m a_1}{mg - F_1\\sin\\theta}',
            ],
          },
        ],
        finalAnswer: '\\mu_k = \\frac{F_1\\cos\\theta - m a_1}{mg - F_1\\sin\\theta}',
      },
      {
        id: 'd',
        label: '(d)',
        prompt:
          'Sketch graphs of the speed $v(t)$ and displacement $x(t)$ of the block as functions of time $t$ if the block started from rest at $x = 0$ and $t = 0$.',
        steps: [
          {
            id: '9d-1',
            phase: 'Integral Setup',
            title: 'Derive $v(t)$ and $x(t)$ by Definite Integration (Zero SUVAT)',
            explanation:
              'Since acceleration $a(t) = a_1$ is constant and $v(0) = 0, x(0) = 0$, integrate $a_1$ once to get velocity and a second time to get displacement.',
            equations: [
              'v(t) = 0 + \\int_0^t a_1\\,dt\' = a_1\\Big[t\'\\Big]_0^t = a_1 t',
              'x(t) = 0 + \\int_0^t v(t\')\\,dt\' = \\int_0^t a_1 t\'\\,dt\' = a_1\\left[\\frac{t\'^2}{2}\\right]_0^t = \\frac{1}{2}a_1 t^2',
            ],
          },
          {
            id: '9d-2',
            phase: 'Diagram',
            title: 'Calculus Sketch of $v(t)$ (Linear) and $x(t)$ (Parabolic)',
            explanation:
              '$v(t) = a_1 t$ is a straight line through the origin with constant slope $a_1$. $x(t) = \\frac{1}{2}a_1 t^2$ is an upward-opening parabola starting horizontally at the origin (since slope $\\frac{dx}{dt}|_{t=0} = v(0) = 0$) with monotonically increasing tangent slope.',
            diagramType: 'sketch-p9',
          },
        ],
        finalAnswer: 'v(t) = a_1 t \\;(\\text{line}), \\qquad x(t) = \\frac{1}{2}a_1 t^2 \\;(\\text{parabola})',
      },
      {
        id: 'e',
        label: '(e)',
        prompt:
          'If the applied force is large enough, the block will lose contact with the surface. Derive an expression for the magnitude of the greatest acceleration $a_{\\max}$ that the block can have and still maintain contact with the ground.',
        steps: [
          {
            id: '9e-1',
            phase: 'Principle',
            title: 'Identify the Liftoff Contact Threshold ($N \\to 0$)',
            explanation:
              'Because the floor can only push upward ($N \\ge 0$), the block remains in contact only while $N = mg - F_1\\sin\\theta \\ge 0$. At the threshold of liftoff, $N \\to 0$.',
            equations: [
              'mg - F_{1,\\max}\\sin\\theta = 0 \\implies F_{1,\\max} = \\frac{mg}{\\sin\\theta}',
            ],
          },
          {
            id: '9e-2',
            phase: 'Substitution',
            title: 'Kinetic Friction Vanishes at Liftoff ($f_k = \\mu_k N = 0$)',
            explanation:
              'As $N \\to 0$, kinetic friction $f_k = \\mu_k N$ also drops to $0$! Substitute $F_{1,\\max}$ and $f_k = 0$ into the horizontal Newton’s Second Law.',
            equations: [
              'm a_{\\max} = F_{1,\\max}\\cos\\theta - 0 = \\left(\\frac{mg}{\\sin\\theta}\\right)\\cos\\theta = mg\\cot\\theta',
            ],
          },
          {
            id: '9e-3',
            phase: 'Result',
            title: 'Cancel $m$ to Obtain $a_{\\max}$',
            explanation:
              'Remarkably, $a_{\\max}$ is completely independent of both the mass $m$ AND the friction coefficient $\\mu_k$!',
            equations: [
              'a_{\\max} = g\\cot\\theta = \\frac{g}{\\tan\\theta}',
            ],
          },
        ],
        finalAnswer: 'a_{\\max} = g\\cot\\theta',
      },
    ],
    quiz: [
      {
        id: 'q9-1',
        question: 'Why does the maximum horizontal acceleration before liftoff, $a_{\\max} = g\\cot\\theta$, NOT depend on $\\mu_k$?',
        options: [
          'Because friction is always zero on horizontal surfaces.',
          'Because at the liftoff threshold $N \\to 0$, which makes kinetic friction $f_k = \\mu_k N = 0$ regardless of $\\mu_k$.',
          'Because $\\mu_k$ cancels with $\\sin\\theta$.',
          'Because the block is already airborne.',
        ],
        correctIndex: 1,
        explanation:
          'Right as the block is about to lift off, $N = 0$, so $f_k = \\mu_k(0) = 0$. Only the horizontal pull component $F_{1,\\max}\\cos\\theta = mg\\cot\\theta$ remains!',
        steps: [
          {
            label: 'Step 1: Apply vertical equilibrium at the liftoff contact threshold',
            content:
              'While on the surface, $\\sum F_y = m\\frac{d^2y}{dt^2} = 0$ gives $N = mg - F_1\\sin\\theta$. Because the floor cannot pull downward ($N \\ge 0$), liftoff begins precisely as $N \\to 0$.',
            equation: 'N \\to 0 \\implies mg - F_{1,\\max}\\sin\\theta = 0 \\implies F_{1,\\max} = \\frac{mg}{\\sin\\theta}',
          },
          {
            label: 'Step 2: Substitute $N = 0$ into friction and horizontal Newton’s Second Law',
            content:
              'Since kinetic friction is $f_k = \\mu_k N$, taking $N \\to 0$ forces $f_k \\to 0$ for any finite $\\mu_k$, leaving only the horizontal pull component in $\\sum F_x = m\\frac{d^2x}{dt^2}$.',
            equation: 'f_k = \\mu_k(0) = 0 \\implies m a_{\\max} = F_{1,\\max}\\cos\\theta - 0 = \\frac{mg\\cos\\theta}{\\sin\\theta} \\implies a_{\\max} = g\\cot\\theta',
          },
          {
            label: 'Step 3: Conclude and rule out the distractor explanations',
            content:
              'Option B is correct: $\\mu_k$ drops out because it multiplies $N = 0$ at the verge of liftoff. Option A is false (friction is nonzero whenever $N > 0$ on a rough surface), and Option C invents a nonexistent algebraic cancellation between $\\mu_k$ and $\\sin\\theta$.',
          },
        ],
      },
      {
        id: 'q9-2',
        question: 'On the $x(t)$ graph in part (d), what must the tangent slope $\\frac{dx}{dt}$ be at $t = 0$?',
        options: [
          '$a_1$',
          'Zero (horizontal tangent), because the block starts from rest: $v(0) = \\left.\\frac{dx}{dt}\\right|_{t=0} = 0$.',
          'Infinite (vertical tangent)',
          '$-g$',
        ],
        correctIndex: 1,
        explanation:
          'The slope of $x(t)$ is $v(t) = a_1 t$. At $t = 0$, the slope is $0$, so the parabola must start flat at the origin and curve upward.',
        steps: [
          {
            label: 'Step 1: Integrate constant acceleration $a_1$ twice from rest',
            content:
              'With $v(0) = 0$ and $x(0) = 0$, integrate $\\frac{dv}{dt} = a_1$ and $\\frac{dx}{dt} = v(t)$ explicitly from $0$ to $t$.',
            equation: 'v(t) = \\int_0^t a_1\\,dt\' = a_1 t, \\qquad x(t) = \\int_0^t a_1 t\'\\,dt\' = \\frac{1}{2}a_1 t^2',
          },
          {
            label: 'Step 2: Differentiate $x(t)$ and evaluate the tangent slope at $t = 0$',
            content:
              'The tangent slope of the position graph is $\\frac{dx}{dt} = v(t)$. Evaluate this derivative at $t = 0$.',
            equation: '\\left.\\frac{dx}{dt}\\right|_{t=0} = \\left.\\frac{d}{dt}\\left(\\frac{1}{2}a_1 t^2\\right)\\right|_{t=0} = a_1(0) = 0',
          },
          {
            label: 'Step 3: Conclude and avoid the $v(t)$-vs-$x(t)$ slope trap',
            content:
              'Option B is correct: the parabola $x(t) = \\frac{1}{2}a_1 t^2$ has a horizontal tangent (slope $0$) at the origin. Option A ($a_1$) is the classic graph trap of confusing the slope of the $v(t)$ line ($\\frac{dv}{dt} = a_1$) with the initial slope of $x(t)$ ($v(0) = 0$).',
          },
        ],
      },
      {
        id: 'q9-3',
        question: 'If the pull angle $\\theta = 45^\\circ$, what is the greatest horizontal acceleration the block can achieve without lifting off the surface?',
        options: [
          '$0$',
          '$\\frac{1}{2}g$',
          '$g$',
          '$2g$',
        ],
        correctIndex: 2,
        explanation:
          'At $\\theta = 45^\\circ$, $\\cot(45^\\circ) = 1$, so $a_{\\max} = g\\cot(45^\\circ) = g \\approx 9.8\\text{ m s}^{-2}$.',
        steps: [
          {
            label: 'Step 1: Recall the liftoff acceleration expression from $N \\to 0$',
            content:
              'At the verge of liftoff, $F_{1,\\max} = \\frac{mg}{\\sin\\theta}$ and $f_k = 0$, so horizontal Newton’s Second Law ($m a_{\\max} = F_{1,\\max}\\cos\\theta$) gives $a_{\\max} = g\\cot\\theta$.',
            equation: 'a_{\\max} = \\frac{F_{1,\\max}\\cos\\theta}{m} = \\frac{(mg/\\sin\\theta)\\cos\\theta}{m} = g\\cot\\theta = \\frac{g}{\\tan\\theta}',
          },
          {
            label: 'Step 2: Substitute $\\theta = 45^\\circ$ and evaluate',
            content:
              'At $45^\\circ$, $\\sin(45^\\circ) = \\cos(45^\\circ) = \\frac{\\sqrt{2}}{2}$, so their ratio $\\cot(45^\\circ)$ equals $1$.',
            equation: 'a_{\\max} = g\\cot(45^\\circ) = g \\cdot \\frac{\\sqrt{2}/2}{\\sqrt{2}/2} = g \\approx 9.8\\text{ m s}^{-2}',
          },
          {
            label: 'Step 3: Conclude and verify with component symmetry',
            content:
              'Option C ($g$) is correct: at $45^\\circ$, the upward and horizontal components of $\\mathbf{F}_1$ are equal, so just as $F_{1,y}$ reaches $mg$ to lift the block, $F_{1,x}$ also equals $mg$, giving $a_{\\max} = mg/m = g$. Option B ($\\frac{1}{2}g$) comes from mistakenly multiplying $\\sin(45^\\circ)\\cos(45^\\circ) = \\frac{1}{2}$ instead of dividing.',
          },
        ],
      },
    ],
    flashcards: [
      {
        id: 'fc9-1',
        front: 'Angled pull normal force & liftoff threshold',
        back: 'Vertical equilibrium gives $N = mg - F_1\\sin\\theta$. Liftoff begins when $N \\to 0$, causing $f_k = \\mu_k N \\to 0$ as well.',
        equation: 'F_{1,\\max} = \\frac{mg}{\\sin\\theta} \\implies a_{\\max} = g\\cot\\theta',
      },
      {
        id: 'fc9-2',
        front: 'Calculus relationship between $a(t), v(t), x(t)$ for constant $a_1$ from rest',
        back: 'Integrate twice from $0$ to $t$ — zero SUVAT needed!',
        equation: 'v(t) = \\int_0^t a_1\\,dt\' = a_1 t, \\qquad x(t) = \\int_0^t a_1 t\'\\,dt\' = \\frac{1}{2}a_1 t^2',
      },
    ],
  },
  {
    id: 10,
    slug: 'mars-global-surveyor-orbits',
    title: 'Mars Global Surveyor Orbits',
    subtitle: 'Circular Orbits, Radial Potential Energy Integral & Elliptical Angular Momentum',
    worksheetTag: 'Mech 2 — Mars Global Surveyor',
    imagePath: './images/10_IMG_0773_mars_global_surveyor_orbits.jpg',
    ibTopics: ['D.1', 'A.3'],
    ibAlignmentSummary:
      'D.1 Gravitational Fields, Circular Orbits, Gravitational Potential Energy $U(r) = -\\int_\\infty^r F\\,dr$, Angular Momentum Conservation.',
    calculusPreview: 'U(r) = -\\int_\\infty^r \\left(-\\frac{GM_M m}{r\'^2}\\right)dr\' = -\\frac{GM_M m}{r}, \\quad \\frac{d\\mathbf{L}}{dt} = \\mathbf{0}',
    statement:
      'In March 1999 the Mars Global Surveyor (GS) entered its final orbit about Mars, sending data back to Earth. Assume a circular orbit with a period of $1.18 \\times 10^2\\text{ minutes} = 7.08 \\times 10^3\\text{ s}$ and orbital speed of $3.40 \\times 10^3\\text{ m s}^{-1}$. The mass of the GS is $930\\text{ kg}$ and the radius of Mars is $3.43 \\times 10^6\\text{ m}$.',
    givenSummary: [
      'Orbital period $T = 7.08 \\times 10^3\\text{ s}$, orbital speed $v = 3.40 \\times 10^3\\text{ m s}^{-1}$',
      'Spacecraft mass $m = 930\\text{ kg}$, Mars radius $R_M = 3.43 \\times 10^6\\text{ m}$',
      'Gravitational constant $G = 6.67 \\times 10^{-11}\\text{ N m}^2\\text{ kg}^{-2}$',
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
            phase: 'Integral Setup',
            title: 'Arc-Length Integral Over One Full Orbital Period $T$',
            explanation:
              'In a circular orbit of constant speed $v$, integrating speed over one full period $T$ equals the circumference $2\\pi r$.',
            equations: [
              '\\int_0^T v\\,dt = 2\\pi r \\implies vT = 2\\pi r \\implies r = \\frac{vT}{2\\pi}',
            ],
          },
          {
            id: '10a-2',
            phase: 'Result',
            title: 'Substitute Numerical Values',
            explanation: 'Insert $v = 3.40\\times 10^3\\text{ m s}^{-1}$ and $T = 7.08\\times 10^3\\text{ s}$.',
            equations: [
              'r = \\frac{(3.40 \\times 10^3\\text{ m s}^{-1})(7.08 \\times 10^3\\text{ s})}{2\\pi} \\approx 3.83 \\times 10^6\\text{ m}',
            ],
            note: 'Note: This is $r$ measured from Mars’s center, about $4.0 \\times 10^5\\text{ m}$ ($400\\text{ km}$) above the Martian surface ($R_M = 3.43\\times 10^6\\text{ m}$).',
          },
        ],
        finalAnswer: 'r \\approx 3.83 \\times 10^6\\text{ m}',
      },
      {
        id: 'b',
        label: '(b)',
        prompt: 'Calculate the mass of Mars $M_M$.',
        steps: [
          {
            id: '10b-1',
            phase: 'Principle',
            title: 'Universal Gravitation Supplies Centripetal Force',
            explanation:
              'Equate the inward gravitational force to $m a_r = m v^2 / r$ and cancel spacecraft mass $m$.',
            equations: [
              '\\frac{G M_M m}{r^2} = m\\frac{v^2}{r} \\implies M_M = \\frac{v^2 r}{G}',
            ],
          },
          {
            id: '10b-2',
            phase: 'Result',
            title: 'Substitute $v$, $r$, and $G$',
            explanation: 'Use $r = 3.83\\times 10^6\\text{ m}$ from part (a) and $G = 6.67\\times 10^{-11}\\text{ N m}^2\\text{ kg}^{-2}$.',
            equations: [
              'M_M = \\frac{(3.40 \\times 10^3\\text{ m s}^{-1})^2 (3.83 \\times 10^6\\text{ m})}{6.67 \\times 10^{-11}\\text{ N m}^2\\text{ kg}^{-2}} \\approx 6.64 \\times 10^{23}\\text{ kg}',
            ],
          },
        ],
        finalAnswer: 'M_M \\approx 6.64 \\times 10^{23}\\text{ kg}',
      },
      {
        id: 'c',
        label: '(c)',
        prompt: 'Calculate the total mechanical energy $E$ of the GS in this circular orbit.',
        steps: [
          {
            id: '10c-1',
            phase: 'Integral Setup',
            title: 'Derive Gravitational Potential Energy via Radial Work Integral',
            explanation:
              'With $U(\\infty) = 0$, gravitational potential energy is the negative of the work done by the inward gravitational force $\\mathbf{F}_g = -\\frac{GM_M m}{r\'^2}\\hat{\\mathbf{r}}$ as the spacecraft moves from $\\infty$ to $r$.',
            equations: [
              'U(r) = -\\int_{\\infty}^{r} \\mathbf{F}_g(r\') \\cdot d\\mathbf{r}\' = -\\int_{\\infty}^{r} \\left(-\\frac{G M_M m}{r\'^2}\\right)dr\' = G M_M m \\left[-\\frac{1}{r\'}\\right]_{\\infty}^{r} = -\\frac{G M_M m}{r}',
            ],
          },
          {
            id: '10c-2',
            phase: 'Substitution',
            title: 'Combine $K = \\int_0^v mv\'\\,dv\'$ and $U(r)$ Using the Circular Orbit Condition',
            explanation:
              'From part (b), $\\frac{G M_M}{r} = v^2$, so $U(r) = -mv^2$ while $K = \\int_0^v mv\'\\,dv\' = \\frac{1}{2}mv^2$.',
            equations: [
              'E = K + U = \\frac{1}{2}m v^2 - m v^2 = -\\frac{1}{2}m v^2',
            ],
          },
          {
            id: '10c-3',
            phase: 'Result',
            title: 'Evaluate Total Mechanical Energy $E$',
            explanation: 'Plug in $m = 930\\text{ kg}$ and $v = 3.40\\times 10^3\\text{ m s}^{-1}$. The negative sign confirms a gravitationally bound orbit.',
            equations: [
              'E = -\\frac{1}{2}(930\\text{ kg})(3.40 \\times 10^3\\text{ m s}^{-1})^2 \\approx -5.38 \\times 10^9\\text{ J}',
            ],
          },
        ],
        finalAnswer: 'E \\approx -5.38 \\times 10^9\\text{ J}',
      },
      {
        id: 'd',
        label: '(d)',
        prompt:
          'If the GS was to be placed in a lower circular orbit (closer to the surface of Mars), would the new orbital period be greater than or less than the given period? Justify your answer.',
        steps: [
          {
            id: '10d-1',
            phase: 'Principle',
            title: 'Derive Kepler’s Third Law from Centripetal Gravity',
            explanation:
              'Substitute $v = \\frac{2\\pi r}{T}$ into $\\frac{G M_M}{r^2} = \\frac{v^2}{r}$ and solve for $T$.',
            equations: [
              '\\frac{G M_M}{r^2} = \\frac{4\\pi^2 r^2}{r T^2} \\implies T^2 = \\frac{4\\pi^2}{G M_M}r^3 \\implies T = 2\\pi\\sqrt{\\frac{r^3}{G M_M}}',
            ],
          },
          {
            id: '10d-2',
            phase: 'Result',
            title: 'Compare Lower Orbit Period',
            explanation:
              '**Less than** the given period. Since $T \\propto r^{3/2}$, a smaller orbital radius $r$ means both a shorter circumference AND a faster orbital speed $v = \\sqrt{GM_M/r}$, yielding a strictly shorter period $T$.',
            equations: [
              'r_{\\text{new}} < r \\implies T_{\\text{new}} < T',
            ],
          },
        ],
        finalAnswer: '\\text{Less than (since } T \\propto r^{3/2}\\text{)}',
      },
      {
        id: 'e',
        label: '(e)',
        prompt:
          'In fact, the orbit the GS entered was slightly elliptical with its closest approach at $3.71 \\times 10^5\\text{ m}$ above the surface and its furthest distance at $4.36 \\times 10^5\\text{ m}$ above the surface. If the speed at closest approach is $3.40 \\times 10^3\\text{ m s}^{-1}$, calculate the speed at the furthest point of the orbit.',
        steps: [
          {
            id: '10e-1',
            phase: 'Substitution',
            title: 'Convert Altitudes Above Surface to Center-to-Center Radii',
            explanation:
              'Crucial step: add Mars’s radius $R_M = 3.43\\times 10^6\\text{ m}$ to each altitude above the surface!',
            equations: [
              'r_p = R_M + 3.71 \\times 10^5\\text{ m} = 3.43 \\times 10^6 + 0.371 \\times 10^6 = 3.801 \\times 10^6\\text{ m}',
              'r_a = R_M + 4.36 \\times 10^5\\text{ m} = 3.43 \\times 10^6 + 0.436 \\times 10^6 = 3.866 \\times 10^6\\text{ m}',
            ],
          },
          {
            id: '10e-2',
            phase: 'Principle',
            title: 'Conservation of Angular Momentum from Central Force Torque',
            explanation:
              'Gravitational force $\\mathbf{F}_g$ is strictly antiparallel to position vector $\\mathbf{r}$ from Mars’s center, so net torque is identically zero. Integrate $\\frac{d\\mathbf{L}}{dt} = \\mathbf{0}$.',
            equations: [
              '\\boldsymbol{\\tau} = \\mathbf{r} \\times \\mathbf{F}_g = \\mathbf{0} = \\frac{d\\mathbf{L}}{dt} \\implies \\int_{L_p}^{L_a} dL = 0 \\implies L_p = L_a',
            ],
          },
          {
            id: '10e-3',
            phase: 'Result',
            title: 'Apply $m r_p v_p = m r_a v_a$ at the Apsides ($\\mathbf{v} \\perp \\mathbf{r}$)',
            explanation:
              'At both periapsis and apoapsis, velocity is perpendicular to the radial vector ($\\sin 90^\\circ = 1$). Cancel $m$ and solve for $v_a$.',
            equations: [
              'm r_p v_p = m r_a v_a \\implies v_a = v_p\\frac{r_p}{r_a} = (3.40 \\times 10^3\\text{ m s}^{-1})\\frac{3.801 \\times 10^6\\text{ m}}{3.866 \\times 10^6\\text{ m}} \\approx 3.34 \\times 10^3\\text{ m s}^{-1}',
            ],
          },
        ],
        finalAnswer: 'v_a \\approx 3.34 \\times 10^3\\text{ m s}^{-1}',
      },
    ],
    quiz: [
      {
        id: 'q10-1',
        question: 'In a circular gravitational orbit, how is the total mechanical energy $E = K + U$ related to the kinetic energy $K$?',
        options: [
          '$E = +K$',
          '$E = -K$',
          '$E = 0$',
          '$E = -2K$',
        ],
        correctIndex: 1,
        explanation:
          'Because $U = -\\frac{GM_M m}{r} = -2\\left(\\frac{1}{2}mv^2\\right) = -2K$, we always have $E = K + (-2K) = -K = -\\frac{1}{2}mv^2 < 0$.',
        steps: [
          {
            label: 'Step 1: Derive $U(r)$ via radial integration and link it to $K$',
            content:
              'Integrating the inward gravitational force from $\\infty$ to $r$ gives $U(r) = -\\int_\\infty^r \\left(-\\frac{GM_M m}{r\'^2}\\right)dr\' = -\\frac{GM_M m}{r}$. For a circular orbit, centripetal gravity gives $\\frac{GM_M m}{r^2} = \\frac{mv^2}{r} \\implies \\frac{GM_M m}{r} = mv^2$.',
            equation: 'K = \\int_0^v mv\'\\,dv\' = \\frac{1}{2}mv^2, \\qquad U = -\\frac{GM_M m}{r} = -mv^2 = -2K',
          },
          {
            label: 'Step 2: Sum $K$ and $U$ to find total mechanical energy $E$',
            content:
              'Substitute $U = -2K$ directly into $E = K + U$.',
            equation: 'E = K + U = K + (-2K) = -K = -\\frac{1}{2}mv^2 < 0',
          },
          {
            label: 'Step 3: Conclude and rule out the sign and factor-of-2 traps',
            content:
              'Option B ($E = -K$) is correct: any gravitationally bound circular orbit has negative total energy equal in magnitude to its kinetic energy. Option D ($E = -2K$) confuses total energy $E$ with potential energy $U$, while Option A ($E = +K$) drops the negative sign of $U$.',
          },
        ],
      },
      {
        id: 'q10-2',
        question: 'What is the most common numerical trap in part (e) when using $r_p v_p = r_a v_a$?',
        options: [
          'Forgetting to square the velocities.',
          'Plugging in the altitudes above the surface ($3.71\\times 10^5$ and $4.36\\times 10^5\\text{ m}$) instead of adding $R_M = 3.43\\times 10^6\\text{ m}$ to get center-to-center radii!',
          'Using $G$ instead of $g$.',
          'Converting minutes to seconds.',
        ],
        correctIndex: 1,
        explanation:
          'Angular momentum $\\mathbf{L} = \\mathbf{r} \\times \\mathbf{p}$ is defined about the center of Mars (the force center), so you MUST add Mars’s radius $R_M$ to the surface altitudes!',
        steps: [
          {
            label: 'Step 1: Identify the origin of $\\mathbf{r}$ in $\\mathbf{L} = \\mathbf{r} \\times \\mathbf{p}$',
            content:
              'Gravitational force points toward Mars’s center, so $\\boldsymbol{\\tau} = \\mathbf{r} \\times \\mathbf{F}_g = \\mathbf{0}$ holds only when $r$ is measured from the center of Mars—meaning $r = R_M + h$, not surface altitude $h$ alone.',
            equation: 'r = R_M + h \\implies L_p = L_a \\iff (R_M + h_p)v_p = (R_M + h_a)v_a',
          },
          {
            label: 'Step 2: Compare the true center-to-center result with the altitude-only trap',
            content:
              'Adding $R_M = 3.43\\times 10^6\\text{ m}$ gives $r_p = 3.801\\times 10^6\\text{ m}$ and $r_a = 3.866\\times 10^6\\text{ m}$ (a mild $1.7\\%$ speed decrease), whereas using altitudes $h_p/h_a$ produces an unphysical $15\\%$ drop.',
            equation: 'v_a = v_p\\frac{3.801\\times 10^6}{3.866\\times 10^6} \\approx 3.34\\times 10^3\\text{ m s}^{-1} \\;\\neq\\; v_p\\frac{3.71\\times 10^5}{4.36\\times 10^5} \\approx 2.89\\times 10^3\\text{ m s}^{-1}',
          },
          {
            label: 'Step 3: Conclude and eliminate the other options',
            content:
              'Option B is correct: forgetting to add planetary radius $R_M$ to surface altitudes is the primary orbital-mechanics exam trap. Option A is wrong because angular momentum is linear in $v$ (not $v^2$), and Options C–D do not appear in $r_p v_p = r_a v_a$.',
          },
        ],
      },
      {
        id: 'q10-3',
        question: 'Why is angular momentum $\\mathbf{L}$ conserved along an elliptical orbit even though orbital speed $v$ changes?',
        options: [
          'Because gravitational force is zero.',
          'Because gravity is a central force ($\\mathbf{F}_g \\parallel \\mathbf{r}$), so $\\boldsymbol{\\tau} = \\mathbf{r} \\times \\mathbf{F}_g = \\mathbf{0} = \\frac{d\\mathbf{L}}{dt}$.',
          'Because kinetic energy is constant.',
          'Because Mars has no atmosphere.',
        ],
        correctIndex: 1,
        explanation:
          'A central force exerts zero torque about the center of attraction, so $\\frac{d\\mathbf{L}}{dt} = \\mathbf{0}$ and $\\int d\\mathbf{L} = \\mathbf{0}$ everywhere along the orbit.',
        steps: [
          {
            label: 'Step 1: Compute net torque from the central gravitational force',
            content:
              'By Newton’s Second Law for rotation, $\\frac{d\\mathbf{L}}{dt} = \\boldsymbol{\\tau} = \\mathbf{r} \\times \\mathbf{F}_g$. Because gravity points directly along $-\\hat{\\mathbf{r}}$, the angle between $\\mathbf{r}$ and $\\mathbf{F}_g$ is $180^\\circ$ ($\\sin 180^\\circ = 0$).',
            equation: '\\frac{d\\mathbf{L}}{dt} = \\boldsymbol{\\tau} = \\mathbf{r} \\times \\left(-\\frac{GM_M m}{r^2}\\hat{\\mathbf{r}}\\right) = \\mathbf{0}',
          },
          {
            label: 'Step 2: Integrate $\\frac{d\\mathbf{L}}{dt} = \\mathbf{0}$ between any two orbital points',
            content:
              'Integrating the zero time derivative from periapsis to apoapsis proves that $\\mathbf{L}$ remains constant even as $r$ increases and $v$ decreases inversely.',
            equation: '\\int_{t_p}^{t_a} \\frac{d\\mathbf{L}}{dt}\\,dt = \\mathbf{L}_a - \\mathbf{L}_p = \\mathbf{0} \\implies m r_p v_p = m r_a v_a',
          },
          {
            label: 'Step 3: Conclude and eliminate the misconceptions',
            content:
              'Option B is correct: zero torque from a central force guarantees $\\frac{d\\mathbf{L}}{dt} = \\mathbf{0}$. Option A is false because $\\mathbf{F}_g \\neq \\mathbf{0}$ is what bends the trajectory and changes speed, and Option C is false because $K = \\frac{1}{2}mv^2$ varies continuously along an elliptical orbit.',
          },
        ],
      },
    ],
    flashcards: [
      {
        id: 'fc10-1',
        front: 'Gravitational potential energy integral from $\\infty$ to $r$',
        back: 'Integrate $-\\mathbf{F}_g\\cdot d\\mathbf{r}$ from $\\infty$ to $r$.',
        equation: 'U(r) = -\\int_\\infty^r \\left(-\\frac{GMm}{r\'^2}\\right)dr\' = -\\frac{GMm}{r}',
      },
      {
        id: 'fc10-2',
        front: 'Circular orbit energy relations & elliptical apsides conservation',
        back: 'Circular: $U = -2K$, $E = -K = -\\frac{1}{2}mv^2$. Elliptical: $\\boldsymbol{\\tau} = \\mathbf{0} \\implies r_p v_p = r_a v_a$ (using center-to-center radii $R_M + h$).',
        equation: 'v_a = v_p\\frac{R_M + h_p}{R_M + h_a}',
      },
    ],
  },
];
