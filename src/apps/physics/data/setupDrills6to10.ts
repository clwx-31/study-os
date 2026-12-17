import type { SetupQuestion } from './setupTypes';

export const SETUP_DRILLS_6_TO_10: SetupQuestion[] = [
  // =========================================================================
  // P6: BLOCK SLIDING ON LONG SLAB (S051–S060)
  // =========================================================================
  {
    id: 'S051',
    round: 1,
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'System Momentum',
    prompt:
      'A small metal block of mass $M_B = 2.0\\text{ kg}$ slides horizontally at initial speed $v_0 = 6.0\\text{ m s}^{-1}$ onto the left end of a stationary long wooden slab of mass $M_S = 4.0\\text{ kg}$ resting on a **frictionless** horizontal floor. Kinetic friction ($\\mu_k = 0.25$) between the block and slab eventually brings both to a common horizontal speed $v_f$.',
    question: 'Fill in the missing mass factor in the horizontal momentum conservation equation to find $v_f$ directly.',
    segments: ['M_B v_0 = ', '\\,v_f'],
    blanks: [
      {
        label: 'Combined moving mass',
        choices: ['M_S', '(M_B + M_S)', '(M_S - M_B)', '\\frac{1}{2}(M_B + M_S)'],
        correctIndex: 1,
      },
    ],
    hint: 'On a frictionless floor, the friction forces between block and slab are internal Newton’s 3rd Law pairs, and both bodies move together at $v_f$ once slipping stops.',
    formulaUsed: '\\sum p_{\\text{before}} = \\sum p_{\\text{after}} \\implies M_B v_0 + M_S(0) = (M_B + M_S)v_f',
    explanation:
      'Because the frictionless floor exerts no horizontal external force, the internal friction pair $-f_k$ and $+f_k$ cancels across the block–slab system, conserving total horizontal momentum with final combined mass $(M_B + M_S)$.',
    trapNote:
      'Kinetic friction converts mechanical energy into thermal energy, so never equate initial and final kinetic energy to find $v_f$.',
  },
  {
    id: 'S052',
    round: 1,
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Stacked Normal Force',
    prompt:
      'A steel block of mass $M_B = 3.0\\text{ kg}$ slides across the flat top surface of a long slab of mass $M_S = 5.0\\text{ kg}$ resting on a horizontal floor. Neither body accelerates vertically. Taking **upward as positive**, the floor pushes up on the slab with normal force $N_{\\text{floor}}$, while the block pushes down on the slab with contact normal force $N_B = M_B g$.',
    question: 'Toggle the exact signs in the slab’s vertical equilibrium equation ($\\sum F_{y,\\text{slab}} = 0$) to determine $N_{\\text{floor}}$.',
    segments: ['N_{\\text{floor}} ', ' M_S g ', ' M_B g = 0'],
    toggles: [
      { label: 'Sign of slab weight', choices: ['+', '-'], correctIndex: 1 },
      { label: 'Sign of block contact push', choices: ['+', '-'], correctIndex: 1 },
    ],
    hint: 'Both the slab’s own weight $M_S g$ and the downward contact force $N_B = M_B g$ from the block sitting on top push DOWNWARD on the slab.',
    formulaUsed: '\\sum F_{y,\\text{slab}} = 0 \\implies N_{\\text{floor}} - M_S g - M_B g = 0 \\implies N_{\\text{floor}} = (M_B + M_S)g',
    explanation:
      'With upward positive, both downward forces on the slab carry minus signs, so the floor normal force supports the combined weight $(M_B + M_S)g$.',
    trapNote:
      'Writing $N_{\\text{floor}} = M_S g$ forgets the downward Newton’s 3rd Law contact force exerted by the top block on the slab.',
  },
  {
    id: 'S053',
    round: 1,
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: '3rd Law Friction Push',
    prompt:
      'A block of mass $M_B = 2.0\\text{ kg}$ slides to the **right** at initial speed $v_0 = 5.0\\text{ m s}^{-1}$ across the top of an initially stationary slab of mass $M_S = 6.0\\text{ kg}$ resting on a frictionless floor. The kinetic friction between block and slab has constant magnitude $f_k = \\mu_k M_B g$ (with $\\mu_k = 0.30$). Take **right as positive**.',
    question: 'Toggle the direction sign of kinetic friction $f_k$ in Newton’s 2nd Law for the block and for the slab.',
    segments: ['\\text{Block: } ', ' f_k = M_B a_B, \\qquad \\text{Slab: } ', ' f_k = M_S a_S'],
    toggles: [
      { label: 'Friction sign on block', choices: ['+', '-'], correctIndex: 1 },
      { label: 'Friction sign on slab', choices: ['+', '-'], correctIndex: 0 },
    ],
    hint: 'Kinetic friction opposes relative slipping: it slows the rightward-moving top block (pointing left) and by Newton’s 3rd Law drags the bottom slab forward (pointing right).',
    formulaUsed: 'f_k = \\mu_k M_B g \\implies -f_k = M_B a_B, \\qquad +f_k = M_S a_S',
    explanation:
      'On the block, friction points left ($-f_k$), decelerating it from $v_0$. On the slab, the equal-and-opposite reaction force points right ($+f_k$), accelerating the slab from rest.',
    trapNote:
      'The normal force at the slipping interface is only the block’s weight $M_B g$, not $(M_B + M_S)g$, and friction on the slab points FORWARD, not backward!',
  },
  {
    id: 'S054',
    round: 1,
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.3'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Work–Energy Slab Distance',
    prompt:
      'A block of mass $M_B = 2.0\\text{ kg}$ slides at $v_0 = 8.0\\text{ m s}^{-1}$ onto a stationary slab of mass $M_S = 6.0\\text{ kg}$ resting on a frictionless floor. Forward kinetic friction of magnitude $f_k = \\mu_k M_B g$ (with $\\mu_k = 0.20$) accelerates the slab from rest to common final speed $v_f = 2.0\\text{ m s}^{-1}$ over ground displacement $x_S$.',
    question: 'Complete the single-line Work–Energy equation ($W_{\\text{net}} = \\Delta E_k$) for the **slab alone** to find $x_S$ without using time $t$.',
    segments: ['', ' = \\frac{1}{2}', '\\,v_f^2'],
    blanks: [
      {
        label: 'Net work on slab',
        choices: ['+f_k x_S', '-f_k x_S', '+f_k x_B'],
        correctIndex: 0,
      },
      {
        label: 'Mass of accelerated body',
        choices: ['M_S', 'M_B', '(M_B + M_S)', '(M_S - M_B)'],
        correctIndex: 0,
      },
    ],
    hint: 'Apply $W_{\\text{net}} = \\Delta E_k$ strictly to the SLAB: friction pushes rightward in the exact same direction as displacement $x_S$ ($\\cos 0^\\circ = +1$).',
    formulaUsed: 'W_{f\\text{ on slab}} = \\Delta E_{k,\\text{slab}} \\implies +f_k x_S = \\frac{1}{2}M_S v_f^2 - 0',
    explanation:
      'Because kinetic friction is the sole horizontal force acting on the slab and points forward along $x_S$, it does positive work $+f_k x_S$ equal to the slab’s kinetic energy gain $\\frac{1}{2}M_S v_f^2$.',
    trapNote:
      'Do not attach a minus sign to friction work on the slab—friction speeds the slab up, so its work on the slab is positive!',
  },
  {
    id: 'S055',
    round: 1,
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Impulse–Momentum Slip Time',
    prompt:
      'A crate of mass $M_B = 1.5\\text{ kg}$ slides at $v_0 = 6.0\\text{ m s}^{-1}$ onto a stationary flatbed slab of mass $M_S = 4.5\\text{ kg}$ on frictionless ice. Kinetic friction of magnitude $f_k = \\mu_k M_B g$ (with $\\mu_k = 0.25$) acts horizontally for slipping duration $t$ until the slab accelerates from rest to common speed $v_f = 1.5\\text{ m s}^{-1}$.',
    question: 'Assemble the Impulse–Momentum equation ($J = \\Delta p$) applied to the **slab alone** to find the slipping duration $t$ directly.',
    tiles: [
      'f_k t',
      '=',
      'M_S v_f',
      'M_B v_0',
      '(M_B + M_S)v_f',
      '\\frac{1}{2}M_S v_f^2',
    ],
    slotCount: 3,
    validSequences: [
      [0, 1, 2],
      [2, 1, 0],
    ],
    hint: 'Impulse on the slab alone is $+f_k t$, and the slab starts from rest ($p_i = 0$) and ends with momentum $p_f = M_S v_f$.',
    formulaUsed: 'J_{\\text{on slab}} = \\Delta p_{\\text{slab}} \\implies f_k t = M_S(v_f - 0) \\implies t = \\frac{M_S v_f}{f_k}',
    explanation:
      'Applying $J = \\Delta p$ to the slab directly yields $f_k t = M_S v_f$ (equivalently on the block, $-f_k t = M_B(v_f - v_0)$ gives the identical time $t$).',
    trapNote:
      'Using $(M_B + M_S)v_f$ wrongly applies an internal friction force to the combined two-body system.',
  },
  {
    id: 'S056',
    round: 1,
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Opposing Initial Velocities',
    prompt:
      'A block of mass $M_B = 2.0\\text{ kg}$ moves **right** at speed $v_B = 5.0\\text{ m s}^{-1}$ onto a long slab of mass $M_S = 3.0\\text{ kg}$ that is initially moving **left** at speed $v_S = 2.0\\text{ m s}^{-1}$ on a frictionless ice sheet. Kinetic friction ($\\mu_k = 0.20$) brings both to a common final velocity $v_f$. Take **right as positive**.',
    question: 'Assemble the horizontal momentum conservation equation that determines the common velocity $v_f$ (including its sign).',
    tiles: [
      'M_B v_B',
      '-',
      'M_S v_S',
      '=',
      '(M_B + M_S)v_f',
      '+',
      '(M_B - M_S)v_f',
    ],
    slotCount: 5,
    validSequences: [
      [0, 1, 2, 3, 4],
      [4, 3, 0, 1, 2],
      [0, 3, 4, 5, 2],
      [0, 3, 2, 5, 4],
      [4, 5, 2, 3, 0],
      [2, 5, 4, 3, 0],
      [0, 1, 4, 3, 2],
      [2, 3, 0, 1, 4],
    ],
    hint: 'Keep the negative velocity sign on the leftward-moving slab ($-M_S v_S$), while the final combined mass is always positive $(M_B + M_S)$.',
    formulaUsed: 'M_B(+v_B) + M_S(-v_S) = (M_B + M_S)v_f',
    explanation:
      'Opposite initial velocities subtract in the initial momentum sum ($M_B v_B - M_S v_S$), while the combined mass moving together at the end is always $(M_B + M_S)$.',
    trapNote:
      'Never write $(M_B - M_S)v_f$—velocity has a sign, whereas mass is always an additive positive scalar.',
  },
  {
    id: 'S057',
    round: 1,
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2', 'A.3'],
    difficulty: 'Medium',
    kind: 'stage-order',
    skillTag: 'Slab Distance & Slip Time Plan',
    prompt:
      'A block of mass $M_B = 1.0\\text{ kg}$ slides at speed $v_0 = 9.0\\text{ m s}^{-1}$ onto a stationary long slab of mass $M_S = 2.0\\text{ kg}$ on a frictionless horizontal floor. Kinetic friction ($\\mu_k = 0.30$) acts between them until slipping stops. You must find BOTH the ground distance $x_S$ traveled by the slab and the slipping time $t$ using conservation laws and Work–Energy / Impulse–Momentum.',
    question: 'Select and order the EXACT 3 physics steps to determine $v_f$, then $x_S$, then $t$ (leave out any invalid trap cards!).',
    cards: [
      'Conserve system horizontal momentum: $M_B v_0 = (M_B + M_S)v_f$ to solve for the common final speed $v_f$',
      'Apply Work–Energy to the slab alone: $+(\\mu_k M_B g)x_S = \\frac{1}{2}M_S v_f^2$ to solve for slab displacement $x_S$',
      'Apply Impulse–Momentum to the slab alone: $(\\mu_k M_B g)t = M_S v_f$ to solve for slipping duration $t$',
      'Conserve system kinetic energy: $\\frac{1}{2}M_B v_0^2 = \\frac{1}{2}(M_B + M_S)v_f^2$ to solve for $v_f$',
      'Apply Impulse–Momentum to the whole system: $(\\mu_k M_B g)t = (M_B + M_S)v_f$ to solve for $t$',
    ],
    correctOrder: [0, 1, 2],
    hint: 'Find the common speed $v_f$ first via system momentum, then isolate the slab alone using $W_{\\text{net}} = \\Delta E_k$ for distance and $J = \\Delta p$ for time!',
    formulaUsed: 'M_B v_0 = (M_B + M_S)v_f \\;\\to\\; f_k x_S = \\frac{1}{2}M_S v_f^2 \\;\\to\\; f_k t = M_S v_f',
    explanation:
      'System momentum yields $v_f$ despite internal friction; isolating the slab alone with $f_k = \\mu_k M_B g$ then gives $x_S$ via Work–Energy and $t$ via Impulse–Momentum.',
    trapNote:
      'Kinetic energy is NOT conserved during slipping, and an internal friction force $f_k$ cannot appear in a system-wide impulse equation.',
  },
  {
    id: 'S058',
    round: 1,
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Minimum Slab Length via Heat',
    prompt:
      'A crate of mass $M_B = 2.0\\text{ kg}$ slides at speed $v_0 = 6.0\\text{ m s}^{-1}$ onto the left edge of a stationary flatbed cart of mass $M_S = 4.0\\text{ kg}$ resting on a frictionless track. Kinetic friction of magnitude $f_k = \\mu_k M_B g$ (with $\\mu_k = 0.25$) acts until both reach common speed $v_f = \\frac{M_B}{M_B + M_S}v_0$. You want the **minimum cart length $L_{\\min} = x_B - x_S$** so the crate does not slide off the far end, in ONE system-energy step.',
    question: 'Which system energy equation gives $L_{\\min}$ directly from total thermal energy generated?',
    options: [
      '$f_k L_{\\min} = \\frac{1}{2}M_B v_0^2$',
      '$f_k L_{\\min} = \\frac{1}{2}M_S v_f^2$',
      '$f_k L_{\\min} = \\frac{1}{2}M_B v_0^2 - \\frac{1}{2}(M_B + M_S)v_f^2$',
      '$f_k L_{\\min} = \\frac{1}{2}M_B(v_0 - v_f)^2$',
    ],
    correctIndex: 2,
    hint: 'Add the friction work on the crate ($-f_k x_B$) and on the cart ($+f_k x_S$): their sum is $-f_k(x_B - x_S) = -f_k L_{\\min}$, which equals total mechanical energy lost!',
    formulaUsed: 'E_{\\text{thermal}} = f_k L_{\\min} = E_{k,\\text{initial}} - E_{k,\\text{final}} = \\frac{1}{2}M_B v_0^2 - \\frac{1}{2}(M_B + M_S)v_f^2',
    explanation:
      'Total thermal energy generated at a slipping interface always equals $f_k$ times the **relative** slip distance $L_{\\min} = x_B - x_S$, which equals $E_{k,\\text{initial}} - E_{k,\\text{final}}$ without separately solving for $x_B$ and $x_S$.',
    trapNote:
      'Setting $f_k L_{\\min} = \\frac{1}{2}M_B(v_0 - v_f)^2$ confuses $(v_0 - v_f)^2$ with $v_0^2 - v_f^2$ and drops the cart’s kinetic energy term.',
  },
  {
    id: 'S059',
    round: 1,
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'No-Slip Pull Threshold',
    prompt:
      'A small block of mass $M_B = 1.5\\text{ kg}$ rests on top of a flat slab of mass $M_S = 3.5\\text{ kg}$ on a **frictionless** horizontal floor. The coefficient of static friction between the block and slab is $\\mu_s = 0.40$. A horizontal rightward pulling force $F$ is applied directly to the **bottom slab**.',
    question: 'Which two-step Newton’s 2nd Law setup gives the maximum pull $F_{\\max}$ before the top block begins to slip?',
    options: [
      '$a_{\\max} = \\frac{\\mu_s M_B g}{M_B} = \\mu_s g \\;\\text{ and }\\; F_{\\max} = (M_B + M_S) a_{\\max}$',
      '$F_{\\max} = \\mu_s M_B g$',
      '$F_{\\max} = \\mu_s M_S g$',
      '$a_{\\max} = \\frac{\\mu_s (M_B + M_S) g}{M_B} \\;\\text{ and }\\; F_{\\max} = M_S a_{\\max}$',
    ],
    correctIndex: 0,
    hint: 'Only static friction ($f_{s,\\max} = \\mu_s M_B g$) accelerates the top block! Find its maximum acceleration $a_{\\max}$ first, then pull BOTH masses together at $a_{\\max}$.',
    formulaUsed: 'f_{s,\\max} = \\mu_s M_B g = M_B a_{\\max} \\implies a_{\\max} = \\mu_s g, \\qquad F_{\\max} = (M_B + M_S)a_{\\max}',
    explanation:
      'Static friction limits the top block to $a_{\\max} = \\mu_s g$; because the two bodies move together right up to the slipping threshold, the external force on the combined system is $F_{\\max} = (M_B + M_S)\\mu_s g$.',
    trapNote:
      'Setting $F_{\\max} = \\mu_s M_B g$ ignores that the applied force $F$ must also accelerate the bottom slab $M_S$.',
  },
  {
    id: 'S060',
    round: 1,
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Rough Floor Breakaway Threshold',
    prompt:
      'A wooden block of mass $M_B = 2.0\\text{ kg}$ slides rightward across the top of a stationary slab of mass $M_S = 4.0\\text{ kg}$ resting on a **rough** horizontal floor. Kinetic friction between block and slab has coefficient $\\mu_k$, while static friction between the slab and the floor has coefficient $\\mu_{\\text{floor}}$.',
    question: 'What inequality must hold for the bottom slab to break free and begin sliding across the rough floor?',
    options: [
      '$\\mu_k M_B g > \\mu_{\\text{floor}} M_S g$',
      '$\\mu_k (M_B + M_S) g > \\mu_{\\text{floor}} M_S g$',
      '$\\mu_k > \\mu_{\\text{floor}}$',
      '$\\mu_k M_B g > \\mu_{\\text{floor}} (M_B + M_S) g$',
    ],
    correctIndex: 3,
    hint: 'Compare the rightward driving force from the top block ($\\mu_k M_B g$) against the maximum leftward static grip from the floor using the FULL floor normal force $N_{\\text{floor}} = (M_B + M_S)g$.',
    formulaUsed: 'f_{\\text{drive}} > f_{\\text{floor, max}} \\implies \\mu_k M_B g > \\mu_{\\text{floor}}(M_B + M_S)g',
    explanation:
      'The upper interface carries only $N_B = M_B g$, giving forward drag $\\mu_k M_B g$, whereas the floor supports both masses ($N_{\\text{floor}} = (M_B + M_S)g$), giving maximum static grip $\\mu_{\\text{floor}}(M_B + M_S)g$.',
    trapNote:
      'Using $M_S g$ for the floor normal force omits the top block’s weight pressing down through the slab onto the floor.',
  },

  // =========================================================================
  // P7: NONLINEAR SPRING F(x) = Ax^2 (S061–S070)
  // =========================================================================
  {
    id: 'S061',
    round: 1,
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'IB Lab Linearization',
    prompt:
      'A student measures compression force $F$ (in $\\text{N}$) and compression distance $x$ (in $\\text{m}$) for a nonlinear elastomer spring governed by $F(x) = A x^2$, where $A$ is a positive constant. The student wants a straight-line graph passing through the origin whose gradient equals $A$ directly.',
    question: 'Fill in the required horizontal-axis variable and the SI units of the gradient $A$.',
    segments: ['\\text{Plot } F \\text{ vs. } ', ', \\qquad [A] = ', ''],
    blanks: [
      {
        label: 'Horizontal-axis variable',
        choices: ['x', 'x^2', '1/x^2', '\\sqrt{x}'],
        correctIndex: 1,
      },
      {
        label: 'Units of constant A',
        choices: ['\\text{N m}^{-1}', '\\text{N m}^{-2}', '\\text{N m}^2', '\\text{N}^2\\text{ m}^{-1}'],
        correctIndex: 1,
      },
    ],
    hint: 'Match $F = A(x^2) + 0$ directly to $y = m X + c$, then solve for $[A] = [F]/[x^2]$.',
    formulaUsed: 'y = m X + c \\iff F = A(x^2) + 0, \\qquad [A] = \\frac{\\text{N}}{\\text{m}^2} = \\text{N m}^{-2}',
    explanation:
      'Plotting $F$ on the vertical axis against $x^2$ on the horizontal axis yields a straight line through the origin with slope $A = F / x^2$ in units of $\\text{N m}^{-2}$.',
    trapNote:
      'Do not assume every spring constant has Hooke’s-law units of $\\text{N m}^{-1}$—always derive units directly from the force law!',
  },
  {
    id: 'S062',
    round: 1,
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Quadratic Spring Work',
    prompt:
      'A nonlinear buffer spring exerts a restoring force of magnitude $F(x) = A x^2$ (with $A = 450\\text{ N m}^{-2}$) when compressed by distance $x$ from equilibrium. An external pusher slowly compresses the spring from $x = 0$ to maximum compression $x_m = 0.20\\text{ m}$.',
    question: 'Complete the parabolic $F$–$x$ graph-area formula giving the elastic work $W$ stored in the spring.',
    segments: ['W = \\text{Area under } F\\text{–}x = ', '\\,A\\,', ''],
    blanks: [
      {
        label: 'Parabolic area fraction',
        choices: ['\\frac{1}{2}', '\\frac{1}{3}', '1', '2'],
        correctIndex: 1,
      },
      {
        label: 'Power of compression',
        choices: ['x_m', 'x_m^2', 'x_m^3', 'x_m^4'],
        correctIndex: 2,
      },
    ],
    hint: 'A parabola $F = A x^2$ sits below the straight Hooke’s-law line and fills $\\frac{1}{3}$ of its bounding rectangle (base $x_m$, height $A x_m^2$).',
    formulaUsed: 'W = \\frac{1}{3}\\times\\text{base}\\times\\text{height} = \\frac{1}{3}\\,x_m\\,(A x_m^2) = \\frac{1}{3}A x_m^3',
    explanation:
      'Because the parabola $F(x) = Ax^2$ curves downward below a straight diagonal line, the area under the curve is $\\frac{1}{3}$ (not $\\frac{1}{2}$) of the bounding rectangle $F(x_m)\\,x_m = A x_m^3$.',
    trapNote:
      'Using the triangle formula $\\frac{1}{2} F x$ is valid ONLY for linear Hooke’s-law springs ($F = kx$), never for quadratic springs!',
  },
  {
    id: 'S063',
    round: 1,
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Nonlinear Spring + Friction',
    prompt:
      'A lab cart of mass $m = 0.80\\text{ kg}$ slides at speed $v_0 = 3.0\\text{ m s}^{-1}$ along a **rough** horizontal track (kinetic friction coefficient $\\mu_k = 0.15$) and strikes a horizontal nonlinear spring obeying $F(x) = A x^2$ (with $A = 600\\text{ N m}^{-2}$). The cart comes momentarily to rest after compressing the spring by $x_{\\max}$.',
    question: 'Toggle the exponent and sign in the energy conservation equation accounting for BOTH elastic storage and friction heating.',
    segments: ['\\frac{1}{2}m v_0^2 = \\frac{1}{3}A x_{\\max}^{', '} ', ' \\mu_k m g x_{\\max}'],
    toggles: [
      { label: 'Spring energy exponent', choices: ['2', '3'], correctIndex: 1 },
      { label: 'Sign of thermal energy bucket', choices: ['+', '-'], correctIndex: 0 },
    ],
    hint: 'The cart’s initial kinetic energy splits into TWO positive final buckets: stored elastic energy $\\frac{1}{3}Ax_{\\max}^3$ PLUS thermal energy $+\\mu_k m g x_{\\max}$ dissipated while sliding!',
    formulaUsed: 'E_{k,\\text{initial}} = U_{\\text{spring}} + E_{\\text{thermal}} \\implies \\frac{1}{2}m v_0^2 = \\frac{1}{3}A x_{\\max}^3 + \\mu_k m g x_{\\max}',
    explanation:
      'Adding $+\\mu_k m g x_{\\max}$ on the right ensures that friction removes energy from the spring, reducing $x_{\\max}$ relative to a frictionless track.',
    trapNote:
      'Putting $-\\mu_k m g x_{\\max}$ on the right-hand side would absurdly predict that friction makes the spring compress MORE!',
  },
  {
    id: 'S064',
    round: 1,
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Parabolic Bumper Stopping Speed',
    prompt:
      'A heavy dock bumper resists compression with a parabolic force law $F(x) = A x^2$ (where $A = 2.0 \\times 10^4\\text{ N m}^{-2}$), so the shaded area under its $F$–$x$ curve up to compression $x_m$ is $\\frac{1}{3}x_m F(x_m) = \\frac{1}{3}A x_m^3$. A freight cart of mass $m = 50\\text{ kg}$ rolls along a frictionless horizontal track at unknown speed $v_0$, strikes the uncompressed bumper, and stops momentarily at maximum compression $x_m = 0.30\\text{ m}$.',
    question: 'Assemble the Conservation of Energy equation that solves for the cart’s pre-impact speed $v_0$.',
    tiles: [
      '\\frac{1}{2}m v_0^2',
      '=',
      '\\frac{1}{3}A x_m^3',
      '\\frac{1}{2}A x_m^3',
      '\\frac{1}{2}A x_m^2',
      'A x_m^3',
    ],
    slotCount: 3,
    validSequences: [
      [0, 1, 2],
      [2, 1, 0],
    ],
    hint: 'Equate the cart’s initial kinetic energy $\\frac{1}{2}m v_0^2$ to the parabolic $F$–$x$ area $\\frac{1}{3}A x_m^3$ stored at full compression.',
    formulaUsed: '\\frac{1}{2}m v_0^2 = \\text{Area}_{\\text{parabola}} = \\frac{1}{3}A x_m^3',
    explanation:
      'On a frictionless track, all initial kinetic energy converts into stored elastic energy, giving $\\frac{1}{2}m v_0^2 = \\frac{1}{3}A x_m^3$.',
    trapNote:
      'Do not use the linear triangle factor $\\frac{1}{2}A x_m^3$ or the Hooke’s-law form $\\frac{1}{2}A x_m^2$—a parabola fills $\\frac{1}{3}$ of the rectangle $x_m(A x_m^2)$.',
  },
  {
    id: 'S065',
    round: 1,
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    difficulty: 'Medium',
    kind: 'sign-toggle',
    skillTag: 'Vertical Spring Drop Energy Signs',
    prompt:
      'A block of mass $m = 1.2\\text{ kg}$ is attached to the bottom of a vertical Hooke’s-law spring (spring constant $k = 120\\text{ N m}^{-1}$) held at its unstretched natural length ($x = 0$). The block is released from rest and drops downward to its lowest momentary turning point at extension $x_{\\max}$ (where $v = 0$ again).',
    question: 'Set the energy change signs and exponent in $\\Delta E_p + \\Delta E_H = 0$ between release and lowest point.',
    segments: ['0 = ', ' m g x_{\\max} ', ' \\frac{1}{2} k x_{\\max}^{', '}'],
    toggles: [
      { label: 'Sign of gravitational PE change', choices: ['+', '-'], correctIndex: 1 },
      { label: 'Sign of elastic PE change', choices: ['+', '-'], correctIndex: 0 },
      { label: 'Exponent of Hooke’s-law stretch', choices: ['1', '2', '3'], correctIndex: 1 },
    ],
    hint: 'As the block falls by $x_{\\max}$, gravitational potential energy DECREASES ($-mgx_{\\max}$) while elastic potential energy INCREASES ($+\\frac{1}{2}kx_{\\max}^2$)!',
    formulaUsed: '\\Delta E_p + \\Delta E_H = 0 \\implies -m g x_{\\max} + \\frac{1}{2}k x_{\\max}^2 = 0 \\implies x_{\\max} = \\frac{2mg}{k}',
    explanation:
      'Because $v = 0$ at both release and the lowest turning point, $\\Delta E_k = 0$, so the lost gravitational energy $mgx_{\\max}$ equals the gained elastic energy $\\frac{1}{2}kx_{\\max}^2$ (giving $x_{\\max} = 2mg/k$, twice the static equilibrium stretch $mg/k$).',
    trapNote:
      'Do not set $kx_{\\max} = mg$ at the lowest point—at the bottom turning point the block is accelerating UPWARD, so $x_{\\max} = 2mg/k$, not $mg/k$!',
  },
  {
    id: 'S066',
    round: 1,
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    difficulty: 'Medium',
    kind: 'stage-order',
    skillTag: 'Lab Data to Impact Speed Plan',
    prompt:
      'In a lab practical, you are given a table of static force–compression pairs $(x, F)$ for a nonlinear spring known to follow $F(x) = A x^2$. Next, a cart of known mass $m$ rolls on a frictionless track into the uncompressed spring and stops at measured compression $x_{\\max}$. You must determine the cart’s unknown impact speed $v_0$.',
    question: 'Select and order the EXACT 3 steps to go from the static $(x, F)$ data table to the cart’s launch speed $v_0$ (leave out any trap cards!).',
    cards: [
      'Plot $F$ against $x^2$ and measure the straight-line gradient to determine constant $A$',
      'Use the parabolic $F$–$x$ graph area $U(x_{\\max}) = \\frac{1}{3}x_{\\max}F(x_{\\max}) = \\frac{1}{3}A x_{\\max}^3$ to find stored elastic energy',
      'Apply conservation of mechanical energy: $\\frac{1}{2}m v_0^2 = \\frac{1}{3}A x_{\\max}^3 \\implies v_0 = \\sqrt{\\frac{2 A x_{\\max}^3}{3 m}}$',
      'Compute stored elastic energy using the Hooke’s-law triangle formula $U = \\frac{1}{2}F(x_{\\max})\\,x_{\\max}$',
      'Plot $F$ against $x$ and take the average slope as the constant stiffness $k$',
    ],
    correctOrder: [0, 1, 2],
    hint: 'Linearize first to extract $A$, use the parabolic $F$–$x$ area ($\\frac{1}{3}$ of the bounding rectangle) for stored energy, and finally equate $E_k$ to $U$.',
    formulaUsed: 'A = \\text{slope}(F\\text{ vs. }x^2) \\;\\to\\; U = \\frac{1}{3}A x_{\\max}^3 \\;\\to\\; v_0 = \\sqrt{\\frac{2 A x_{\\max}^3}{3 m}}',
    explanation:
      'Linearizing $F$ vs. $x^2$ isolates $A$, the parabolic graph area gives $\\frac{1}{3}Ax_{\\max}^3$, and energy conservation converts that energy directly into $v_0$.',
    trapNote:
      'Using $\\frac{1}{2}F(x_{\\max})x_{\\max}$ overestimates the stored energy by $50\\%$ because $Ax^2$ curves beneath the straight line.',
  },
  {
    id: 'S067',
    round: 1,
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.1'],
    difficulty: 'Medium',
    kind: 'fill-blank',
    skillTag: 'Pendulum Lab Linearization',
    prompt:
      'In an IB mechanics investigation, you measure the oscillation period $T$ of a simple pendulum for six string lengths $\\ell$ between $0.40\\text{ m}$ and $1.40\\text{ m}$, governed by $T = 2\\pi\\sqrt{\\ell / g}$. You want to plot a straight line through the origin against $\\ell$ on the horizontal axis so that its gradient yields $g$.',
    question: 'Fill in the vertical-axis quantity and the theoretical gradient expression in the linearized equation.',
    segments: ['', ' = \\left(', '\\right)\\ell'],
    blanks: [
      {
        label: 'Vertical-axis quantity',
        choices: ['T', 'T^2', '\\sqrt{T}', '1/T^2'],
        correctIndex: 1,
      },
      {
        label: 'Gradient expression',
        choices: ['\\frac{2\\pi}{g}', '\\frac{4\\pi^2}{g}', '\\frac{g}{4\\pi^2}', '\\frac{2\\pi^2}{g}'],
        correctIndex: 1,
      },
    ],
    hint: 'Square BOTH sides of $T = 2\\pi\\sqrt{\\ell / g}$ to eliminate the square root—don’t forget to square $2\\pi$ as well!',
    formulaUsed: 'T^2 = \\left(\\frac{4\\pi^2}{g}\\right)\\ell \\quad\\Longleftrightarrow\\quad y = m X + 0',
    explanation:
      'Squaring both sides gives $T^2 = (4\\pi^2 / g)\\ell$, so plotting $T^2$ vs. $\\ell$ yields a straight line through the origin with slope $m = 4\\pi^2 / g \\implies g = 4\\pi^2 / m$.',
    trapNote:
      'Forgetting to square the prefactor $2\\pi$ into $4\\pi^2$ makes your calculated value of $g$ off by a factor of $2\\pi$!',
  },
  {
    id: 'S068',
    round: 1,
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Pre-Compressed Spring Trapezoid',
    prompt:
      'A linear vehicle coil spring obeys Hooke’s law $F(x) = k x$ (with $k = 500\\text{ N m}^{-1}$). Starting from an already-compressed position $x_1 = 0.10\\text{ m}$ (where $F_1 = k x_1$), a hydraulic press compresses it further to $x_2 = 0.25\\text{ m}$ (where $F_2 = k x_2$).',
    question: 'Which trapezoid $F$–$x$ area / elastic energy difference setup correctly gives the additional work $W$ required between $x_1$ and $x_2$?',
    options: [
      '$W = \\frac{1}{2}k(x_2 - x_1)^2$',
      '$W = \\text{Area}_{\\text{trap}} = \\frac{1}{2}(k x_1 + k x_2)(x_2 - x_1) = \\frac{1}{2}k x_2^2 - \\frac{1}{2}k x_1^2$',
      '$W = \\frac{1}{2}k x_2^2$',
      '$W = k x_2 (x_2 - x_1)$',
    ],
    correctIndex: 1,
    hint: 'Between $x_1$ and $x_2$, the region under the straight line $F = kx$ is a TRAPEZOID of heights $kx_1$ and $kx_2$ and width $(x_2 - x_1)$—equivalently $E_H(x_2) - E_H(x_1)$!',
    formulaUsed: 'W = \\text{Area}_{\\text{trap}} = \\frac{1}{2}(F_1 + F_2)(x_2 - x_1) = \\frac{1}{2}k x_2^2 - \\frac{1}{2}k x_1^2',
    explanation:
      'Evaluating the trapezoid area (or $E_H(x_2) - E_H(x_1)$) properly accounts for the preload force $k x_1$ already pushing back at $x_1$, whereas $x_2^2 - x_1^2 \\neq (x_2 - x_1)^2$.',
    trapNote:
      'Plugging $(x_2 - x_1)$ into $\\frac{1}{2}k(\\Delta x)^2$ pretends the spring started relaxed with zero force at $x_1$!',
  },
  {
    id: 'S069',
    round: 1,
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Nonlinear Scaling Ratio',
    prompt:
      'A glider of mass $m = 0.50\\text{ kg}$ slides on a frictionless air track at speed $v_0$ into a horizontal nonlinear spring whose stored energy is $U(x) = \\frac{1}{3}A x^3$, compressing it by maximum distance $x_1$. In a second trial, the exact same glider hits the same uncompressed spring at **double the speed** ($2v_0$).',
    question: 'Which proportionality setup correctly finds the new maximum compression $x_2$ in terms of $x_1$?',
    options: [
      '$x_2 = 2 x_1$',
      '$x_2 = 4 x_1$',
      '$x^3 \\propto v_0^2 \\implies \\left(\\frac{x_2}{x_1}\\right)^3 = 2^2 = 4 \\implies x_2 = 4^{1/3} x_1$',
      '$x_2 = \\sqrt{2}\\,x_1$',
    ],
    correctIndex: 2,
    hint: 'Doubling $v_0$ multiplies initial kinetic energy $\\frac{1}{2}mv_0^2$ by $4$, which must equal $\\frac{1}{3}A x^3$!',
    formulaUsed: '\\frac{1}{3}A x^3 = \\frac{1}{2}m v_0^2 \\implies x^3 \\propto v_0^2 \\implies \\frac{x_2}{x_1} = \\left(\\frac{2v_0}{v_0}\\right)^{2/3} = 4^{1/3}',
    explanation:
      'Because elastic energy scales with $x^3$ while kinetic energy scales with $v_0^2$, quadrupling $E_k$ multiplies $x$ by $\\sqrt[3]{4} \\approx 1.59$ rather than $2$.',
    trapNote:
      'Only linear Hooke’s-law springs ($U \\propto x^2$) give $x \\propto v_0$; stiffening $Ax^2$ springs compress by LESS than double when impact speed doubles.',
  },
  {
    id: 'S070',
    round: 1,
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Piecewise-Linear F–x Area',
    prompt:
      'A crushable safety foam pad resists compression in two linear stages: from $x = 0$ to $x = d = 0.06\\text{ m}$, the resistive force rises linearly from $0$ to plateau force $F_0 = 400\\text{ N}$; from $x = d$ to maximum crush depth $x_m = 0.16\\text{ m}$, the foam crushes at constant force $F_0 = 400\\text{ N}$.',
    question: 'Which $F$–$x$ graph-area decomposition correctly computes the total energy $W$ absorbed by the foam pad?',
    options: [
      '$W = \\text{Area}_{\\triangle} + \\text{Area}_{\\square} = \\frac{1}{2}F_0 d + F_0(x_m - d)$',
      '$W = \\frac{1}{2}F_0 x_m$',
      '$W = F_0 x_m$',
      '$W = \\frac{1}{2}F_0 d + F_0 x_m$',
    ],
    correctIndex: 0,
    hint: 'Split the $F$–$x$ graph at $x = d$: the first part ($0$ to $d$) is a right triangle of area $\\frac{1}{2}F_0 d$, and the second part ($d$ to $x_m$) is a rectangle of width $(x_m - d)$ and height $F_0$!',
    formulaUsed: 'W = \\text{Area under } F\\text{–}x = \\frac{1}{2}F_0 d + F_0(x_m - d)',
    explanation:
      'Adding the initial ramp triangle ($\\frac{1}{2}F_0 d$) and the flat plateau rectangle ($F_0(x_m - d)$) gives the exact area under the two-stage force–compression graph.',
    trapNote:
      'Using $F_0 x_m$ for the rectangle double-counts the region $[0, d]$ where the force has not yet reached $F_0$!',
  },

  // =========================================================================
  // P8: RAMP TO TABLE EDGE PROJECTILE (S071–S080)
  // =========================================================================
  {
    id: 'S071',
    round: 1,
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Frictionless Ramp Force',
    prompt:
      'A smooth block of mass $M = 1.2\\text{ kg}$ is released from rest on a frictionless ramp inclined at angle $\\theta = 30^\\circ$ above the horizontal. It slides straight down the ramp without rotating.',
    question: 'Fill in the missing trigonometric factor in Newton’s 2nd Law along the ramp to find the block’s downhill acceleration $a$.',
    segments: ['M g\\,', ' = M a'],
    blanks: [
      {
        label: 'Incline trig factor',
        choices: ['\\cos\\theta', '\\sin\\theta', '\\tan\\theta', '1'],
        correctIndex: 1,
      },
    ],
    hint: 'Test the flat-table limit $\\theta = 0^\\circ$: acceleration must drop to $0$, and $\\sin 0^\\circ = 0$!',
    formulaUsed: 'F_{\\text{net},\\parallel} = M g\\sin\\theta = M a \\implies a = g\\sin\\theta',
    explanation:
      'Weight resolves into $M g\\sin\\theta$ parallel to the incline (driving acceleration) and $M g\\cos\\theta$ perpendicular to the incline (balanced by the normal force $N$).',
    trapNote:
      'Always sanity-check $\\theta = 0^\\circ$ and $\\theta = 90^\\circ$ to catch sine/cosine swaps immediately.',
  },
  {
    id: 'S072',
    round: 1,
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.3'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Ramp Bottom Speed via Energy',
    prompt:
      'A small puck of mass $M = 0.50\\text{ kg}$ is released from rest at the top of a frictionless ramp of slant length $L = 1.80\\text{ m}$ inclined at angle $\\theta = 25^\\circ$ above the horizontal. It slides smoothly to the bottom without rotating.',
    question: 'Fill in the vertical height drop $h$ inside the conservation of energy equation to solve directly for bottom speed $v$.',
    segments: ['M g\\left(', '\\right) = \\frac{1}{2}M v^2'],
    blanks: [
      {
        label: 'Vertical drop h',
        choices: ['L', 'L\\cos\\theta', 'L\\sin\\theta', 'L\\tan\\theta'],
        correctIndex: 2,
      },
    ],
    hint: 'Gravitational potential energy depends strictly on the vertical elevation drop $h$, which is the side OPPOSITE angle $\\theta$ in the right triangle of hypotenuse $L$.',
    formulaUsed: 'E_{p,\\text{top}} = E_{k,\\text{bottom}} \\implies M g(L\\sin\\theta) = \\frac{1}{2}M v^2 \\implies v = \\sqrt{2gL\\sin\\theta}',
    explanation:
      'Using vertical drop $h = L\\sin\\theta$ in $Mgh = \\frac{1}{2}Mv^2$ cancels mass $M$ and yields exit speed $v = \\sqrt{2gL\\sin\\theta}$ in one line.',
    trapNote:
      'Plugging the full ramp length $L$ instead of $L\\sin\\theta$ treats the block as falling straight down distance $L$!',
  },
  {
    id: 'S073',
    round: 1,
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Rough Ramp Downhill Dynamics',
    prompt:
      'A wooden block of mass $m = 2.0\\text{ kg}$ slides downward along a **rough** ramp inclined at angle $\\theta = 35^\\circ$ above the horizontal with kinetic friction coefficient $\\mu_k = 0.20$. Take **down the ramp as positive**.',
    question: 'Toggle the friction sign and normal-force trig factor in Newton’s 2nd Law along the slope to find acceleration $a$.',
    segments: ['m g\\sin\\theta ', ' \\mu_k m g\\,', ' = m a'],
    toggles: [
      { label: 'Sign of kinetic friction', choices: ['+', '-'], correctIndex: 1 },
      { label: 'Normal-force trig factor', choices: ['\\cos\\theta', '\\sin\\theta', '1'], correctIndex: 0 },
    ],
    hint: 'As the block slides down, kinetic friction points UP the ramp (negative), and the ramp normal force is $N = m g\\cos\\theta$ (not $m g$).',
    formulaUsed: 'N = m g\\cos\\theta, \\quad f_k = \\mu_k N \\implies m g\\sin\\theta - \\mu_k m g\\cos\\theta = m a',
    explanation:
      'Subtracting up-ramp friction $\\mu_k m g\\cos\\theta$ from down-ramp weight $m g\\sin\\theta$ and canceling $m$ gives $a = g(\\sin\\theta - \\mu_k\\cos\\theta)$.',
    trapNote:
      'Writing $f_k = \\mu_k m g$ forgets that tilting the surface reduces the normal force to $m g\\cos\\theta$.',
  },
  {
    id: 'S074',
    round: 1,
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.3'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Sliding Up a Rough Ramp',
    prompt:
      'A crate of mass $m = 3.0\\text{ kg}$ is launched **UP** a rough ramp inclined at angle $\\theta = 28^\\circ$ (kinetic friction coefficient $\\mu_k = 0.25$) with initial speed $v_0 = 6.0\\text{ m s}^{-1}$. It comes momentarily to rest after sliding slant distance $L$ up the slope.',
    question: 'Toggle the sign and trig factor in the energy balance equation to solve for the uphill stopping distance $L$.',
    segments: ['\\frac{1}{2}m v_0^2 = m g L\\sin\\theta ', ' \\mu_k m g L\\,', ''],
    toggles: [
      { label: 'Sign of friction heat term', choices: ['+', '-'], correctIndex: 0 },
      { label: 'Normal-force trig factor', choices: ['\\cos\\theta', '\\sin\\theta'], correctIndex: 0 },
    ],
    hint: 'Going UP the slope, both gravity and kinetic friction oppose motion, so initial kinetic energy splits into height gained PLUS thermal energy generated over distance $L$.',
    formulaUsed: 'E_{k,\\text{initial}} = \\Delta E_p + E_{\\text{thermal}} \\implies \\frac{1}{2}m v_0^2 = m g L\\sin\\theta + \\mu_k m g L\\cos\\theta',
    explanation:
      'When moving uphill, kinetic friction reverses to point down the slope alongside $m g\\sin\\theta$, so both energy sinks add together ($+$) to shorten the stopping distance $L$.',
    trapNote:
      'Using a minus sign from the downhill formula wrongly claims that friction helps push the crate farther uphill!',
  },
  {
    id: 'S075',
    round: 1,
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.3'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Rough Ramp Work–Energy',
    prompt:
      'A block of mass $m = 1.5\\text{ kg}$ starts from rest at the top of a rough incline of slant length $L = 2.4\\text{ m}$ and angle $\\theta = 32^\\circ$ (kinetic friction coefficient $\\mu_k = 0.18$). It slides straight to the bottom, reaching speed $v$.',
    question: 'Assemble the Work–Energy equation ($W_{\\text{gravity}} + W_{\\text{friction}} = \\Delta E_k$) that solves directly for $v$.',
    tiles: [
      'm g L\\sin\\theta',
      '-',
      '\\mu_k m g L\\cos\\theta',
      '=',
      '\\frac{1}{2}m v^2',
      '+',
      '\\mu_k m g L\\sin\\theta',
    ],
    slotCount: 5,
    validSequences: [
      [0, 1, 2, 3, 4],
      [4, 3, 0, 1, 2],
      [0, 3, 4, 5, 2],
      [0, 3, 2, 5, 4],
      [4, 5, 2, 3, 0],
      [2, 5, 4, 3, 0],
      [0, 1, 4, 3, 2],
      [2, 3, 0, 1, 4],
    ],
    hint: 'Gravity releases $m g(L\\sin\\theta)$ over the vertical drop, while friction ($f_k = \\mu_k m g\\cos\\theta$) removes energy along the FULL slant path length $L$.',
    formulaUsed: 'W_{\\text{gravity}} + W_{\\text{friction}} = \\Delta E_k \\implies m g L\\sin\\theta - \\mu_k m g L\\cos\\theta = \\frac{1}{2}m v^2',
    explanation:
      'Gravitational potential drop $m g L\\sin\\theta$ minus friction dissipation $(\\mu_k m g\\cos\\theta)L$ leaves the block’s final kinetic energy $\\frac{1}{2}m v^2$.',
    trapNote:
      'Never multiply friction by $L\\sin\\theta$—friction acts parallel to the ramp across the entire slant distance $L$.',
  },
  {
    id: 'S076',
    round: 1,
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.2'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Static Incline Threshold',
    prompt:
      'A rubber-soled block of mass $m = 0.75\\text{ kg}$ rests motionless on a board tilted slowly upward until it sits at the critical angle $\\theta = 38^\\circ$ where it is just on the verge of sliding. The static friction coefficient between block and board is $\\mu_s$.',
    question: 'Assemble the along-ramp equilibrium threshold equation that isolates the minimum static coefficient $\\mu_s$.',
    tiles: [
      'm g\\sin\\theta',
      '=',
      '\\mu_s m g\\cos\\theta',
      '\\mu_s m g',
      '\\mu_s m g\\sin\\theta',
      'm g\\cos\\theta',
    ],
    slotCount: 3,
    validSequences: [
      [0, 1, 2],
      [2, 1, 0],
    ],
    hint: 'At the verge of slipping, the downhill gravity component $m g\\sin\\theta$ exactly equals the maximum static grip $f_{s,\\max} = \\mu_s N$ with $N = m g\\cos\\theta$.',
    formulaUsed: 'm g\\sin\\theta = f_{s,\\max} = \\mu_s m g\\cos\\theta \\implies \\mu_s = \\tan\\theta',
    explanation:
      'Equating $m g\\sin\\theta = \\mu_s m g\\cos\\theta$ cancels $m g$ cleanly, showing the critical tilt angle satisfies $\\mu_s = \\tan\\theta$ independently of mass.',
    trapNote:
      'Using $N = m g$ gives $\\mu_s = \\sin\\theta$, which falsely claims $\\mu_s = 1$ could hold a block against a $90^\\circ$ vertical wall!',
  },
  {
    id: 'S077',
    round: 1,
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.1', 'A.3'],
    difficulty: 'Medium',
    kind: 'stage-order',
    skillTag: 'Ramp-to-Floor Full Strategy',
    prompt:
      'A smooth slider of mass $M = 0.40\\text{ kg}$ starts from rest at the top of a frictionless ramp of length $L = 1.50\\text{ m}$ and angle $\\theta = 30^\\circ$ mounted on a horizontal tabletop. At the bottom of the ramp, a smooth curved bend redirects the slider horizontally off the edge of the table (height $H = 1.25\\text{ m}$ above the floor). You must find the horizontal landing distance $x$ from the table edge.',
    question: 'Select and order the EXACT 3 physics steps needed to predict the landing distance $x$ (leave out any trap cards!).',
    cards: [
      'Apply energy conservation on the ramp: $M g(L\\sin\\theta) = \\frac{1}{2}M v^2$ to find horizontal launch speed $v$',
      'Use the vertical $v_y$–$t$ triangle area ($v_y = gt$) to relate drop height $H = \\frac{1}{2}\\,t\\,(gt) = \\frac{1}{2}g t^2$ to fall time $t$',
      'Use constant horizontal velocity during flight ($a_x = 0$) to compute horizontal landing range $x = v\\,t$',
      'Equate ramp potential energy to table drop energy: $M g L = M g H$ to find $x$',
      'Use $H = v\\,t$ to find the time of flight directly from the horizontal launch speed $v$',
    ],
    correctOrder: [0, 1, 2],
    hint: 'Find the table-edge launch speed $v$ from ramp energy first, then find fall time $t$ from vertical free fall alone, and finally multiply $x = v\\,t$!',
    formulaUsed: 'v = \\sqrt{2gL\\sin\\theta} \\;\\to\\; H = \\text{Area}_{\\triangle}(v_y\\text{–}t) = \\frac{1}{2}g t^2 \\;\\to\\; x = v\\,t',
    explanation:
      'Ramp energy sets horizontal exit speed $v$, the independent vertical $v_y$–$t$ triangle area gives fall time $t = \\sqrt{2H/g}$, and constant horizontal flight gives $x = v\\,t$.',
    trapNote:
      'Horizontal speed $v$ has zero influence on vertical fall time $t$, which depends solely on tabletop height $H$ and $g$.',
  },
  {
    id: 'S078',
    round: 1,
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.1', 'A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Gravity-Free Range Check',
    prompt:
      'A frictionless block slides from rest down a ramp of slant length $L$ and angle $\\theta$, smoothly curves onto a horizontal table of height $H$ above the floor, and flies horizontally off the edge. Energy conservation gives launch speed $v = \\sqrt{2gL\\sin\\theta}$, and the vertical $v_y$–$t$ triangle area $H = \\frac{1}{2}t(gt) = \\frac{1}{2}gt^2$ gives fall time $t = \\sqrt{2H/g}$. The identical apparatus is transported to the Moon, where $g_{\\text{Moon}} = g / 6$.',
    question: 'Which combined expression simplifies the horizontal range $x = v\\,t$ and predicts how $x$ changes on the Moon?',
    options: [
      '$x = \\frac{2\\sqrt{HL\\sin\\theta}}{g}$ ($6\\times$ farther on the Moon)',
      '$x = 2g\\sqrt{HL\\sin\\theta}$ ($6\\times$ closer on the Moon)',
      '$x = \\sqrt{\\frac{HL\\sin\\theta}{g}}$ ($\\sqrt{6}\\times$ farther on the Moon)',
      '$x = \\sqrt{2gL\\sin\\theta}\\cdot\\sqrt{\\frac{2H}{g}} = 2\\sqrt{HL\\sin\\theta}$ ($g$ cancels—identical range on the Moon!)',
    ],
    correctIndex: 3,
    hint: 'Combine both square roots into a single radical: notice $g$ sits in the numerator of $v$ and in the denominator of $t$!',
    formulaUsed: 'x = v\\,t = \\sqrt{2gL\\sin\\theta}\\cdot\\sqrt{\\frac{2H}{g}} = \\sqrt{4HL\\sin\\theta} = 2\\sqrt{HL\\sin\\theta}',
    explanation:
      'On the Moon, weaker gravity reduces the ramp exit speed by $1/\\sqrt{6}$ while lengthening the fall time by $\\sqrt{6}$; the two factors cancel identically, leaving $x$ unchanged.',
    trapNote:
      'Guessing that projectiles always land farther on the Moon overlooks that gravity also powers the block’s acceleration down the ramp!',
  },
  {
    id: 'S079',
    round: 1,
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.1'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Angled Launch Off Cliff',
    prompt:
      'A steel ball is fired at initial speed $v = 18\\text{ m s}^{-1}$ at launch angle $\\alpha = 35^\\circ$ **above** the horizontal from the edge of a coastal cliff of height $H = 25\\text{ m}$ above the ocean. Take **upward as positive**, with $y(0) = 0$ at the launch point and the ocean surface at $y = -H$. Ignore air resistance.',
    question: 'Which $v_y$–$t$ graph-area setup correctly yields the total flight time $t$ until splashdown?',
    options: [
      '$+H = (v\\sin\\alpha)t + \\frac{1}{2}g t^2$',
      '$-H = \\frac{v_{y,0} + v_y(t)}{2}\\,t = (v\\sin\\alpha)t - \\frac{1}{2}g t^2$',
      '$-H = (v\\cos\\alpha)t - \\frac{1}{2}g t^2$',
      '$0 = (v\\sin\\alpha)t - \\frac{1}{2}g t^2$',
    ],
    correctIndex: 1,
    hint: 'With upward positive, vertical velocity decreases linearly from $v_{y,0} = +v\\sin\\alpha$ to $v_y(t) = v\\sin\\alpha - gt$, so the signed $v_y$–$t$ area $\\frac{v_{y,0} + v_y(t)}{2}\\,t$ equals net vertical displacement $\\Delta y = -H$.',
    formulaUsed: 'v_y(t) = v\\sin\\alpha - g t \\implies \\Delta y = -H = \\frac{v_{y,0} + v_y(t)}{2}\\,t = (v\\sin\\alpha)t - \\frac{1}{2}g t^2',
    explanation:
      'Taking the average vertical velocity $\\frac{1}{2}(v_{y,0} + v_y(t))$ times flight time $t$ (the signed area under the straight $v_y$–$t$ line) gives $(v\\sin\\alpha)t - \\frac{1}{2}gt^2$, which equals $-H$ at the water below.',
    trapNote:
      'Setting $\\Delta y = +H$ solves for when the ball is $H$ meters ABOVE the cliff top rather than at the sea below!',
  },
  {
    id: 'S080',
    round: 1,
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Rolling Hoop Torque & N2L',
    prompt:
      'A thin circular hoop of mass $M = 0.60\\text{ kg}$, radius $R = 0.15\\text{ m}$, and moment of inertia $I = M R^2$ rolls without slipping ($\\alpha = a/R$) from rest down a rough ramp inclined at angle $\\theta = 25^\\circ$. Static friction $f_s$ acts up the ramp to provide the torque that spins the hoop.',
    question: 'Which Newton’s 2nd Law + Torque setup correctly extracts the hoop’s downhill linear acceleration $a$?',
    options: [
      '$M g\\sin\\theta - f_s = M a$ and $f_s R = (M R^2)\\frac{a}{R} \\implies f_s = M a \\implies 2 M a = M g\\sin\\theta \\implies a = \\frac{1}{2}g\\sin\\theta$',
      '$M g\\sin\\theta = M a \\implies a = g\\sin\\theta$ (static friction does not affect acceleration)',
      '$M g\\sin\\theta + f_s = M a$ and $f_s = M a \\implies a = 2g\\sin\\theta$',
      '$f_s R = M R^2 a \\implies a = \\frac{g\\sin\\theta}{R}$',
    ],
    correctIndex: 0,
    hint: 'Write linear Newton’s 2nd Law down the ramp ($Mg\\sin\\theta - f_s = Ma$) and rotational torque about the center ($\\tau = f_s R = I\\alpha = (MR^2)(a/R)$), then eliminate $f_s$!',
    formulaUsed: 'M g\\sin\\theta - f_s = M a, \\quad f_s R = (M R^2)\\frac{a}{R} \\implies f_s = M a \\implies a = \\frac{1}{2}g\\sin\\theta',
    explanation:
      'Torque from static friction gives $f_s = Ma$; substituting into $Mg\\sin\\theta - f_s = Ma$ yields $2Ma = Mg\\sin\\theta \\implies a = \\frac{1}{2}g\\sin\\theta$, exactly half the acceleration of a frictionless sliding block.',
    trapNote:
      'Do not omit up-ramp static friction $f_s$ from the linear force equation—it reduces $a$ while simultaneously supplying the torque that rotates the hoop.',
  },

  // =========================================================================
  // P9: BLOCK PULLED AT ANGLE theta & LIFTOFF (S081–S090)
  // =========================================================================
  {
    id: 'S081',
    round: 1,
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Upward Pull Normal Force',
    prompt:
      'A wooden block of mass $m = 5.0\\text{ kg}$ is dragged rightward across a rough horizontal floor by a rope pulling with tension $F_1 = 30\\text{ N}$ angled at $\\theta = 35^\\circ$ **above** the horizontal. The block remains in contact with the floor ($a_y = 0$).',
    question: 'Toggle the sign and trig component in the solved vertical equilibrium equation for the floor normal force $N$.',
    segments: ['N = m g ', ' F_1\\,', ''],
    toggles: [
      { label: 'Sign of vertical pull term', choices: ['+', '-'], correctIndex: 1 },
      { label: 'Vertical component trig factor', choices: ['\\sin\\theta', '\\cos\\theta'], correctIndex: 0 },
    ],
    hint: 'The upward rope component $F_1\\sin\\theta$ helps lift the block alongside normal force $N$, reducing how hard the floor needs to push up.',
    formulaUsed: '\\sum F_y = 0 \\implies N + F_1\\sin\\theta - m g = 0 \\implies N = m g - F_1\\sin\\theta',
    explanation:
      'Because $F_1\\sin\\theta$ points upward, it offloads part of the weight $m g$, making $N = m g - F_1\\sin\\theta < m g$ and lowering kinetic friction $f_k = \\mu_k N$.',
    trapNote:
      'Assuming $N = m g$ on every horizontal floor fails the moment any applied force tilts above or below the horizontal!',
  },
  {
    id: 'S082',
    round: 1,
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Downward Push Sign Flip',
    prompt:
      'A worker **pushes downward** on a heavy crate of mass $m = 12\\text{ kg}$ across a rough level warehouse floor with a handle force $F = 80\\text{ N}$ directed at angle $\\theta = 30^\\circ$ **below** the horizontal. The crate moves strictly horizontally ($a_y = 0$).',
    question: 'Toggle the sign and trig component in the vertical equilibrium equation for the floor normal force $N$.',
    segments: ['N = m g ', ' F\\,', ''],
    toggles: [
      { label: 'Sign of vertical push term', choices: ['+', '-'], correctIndex: 0 },
      { label: 'Vertical component trig factor', choices: ['\\sin\\theta', '\\cos\\theta'], correctIndex: 0 },
    ],
    hint: 'Pushing downward presses the crate HARDER into the floor—so the floor must balance BOTH weight $m g$ AND the downward push $F\\sin\\theta$!',
    formulaUsed: '\\sum F_y = 0 \\implies N - m g - F\\sin\\theta = 0 \\implies N = m g + F\\sin\\theta',
    explanation:
      'The downward vertical component $F\\sin\\theta$ adds to the weight $m g$, increasing $N$ and friction and making floor liftoff impossible.',
    trapNote:
      'Never blindly copy $N = m g - F\\sin\\theta$ without checking whether the force vector points above or below the horizontal!',
  },
  {
    id: 'S083',
    round: 1,
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.3'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Work of Angled Pull',
    prompt:
      'A traveler pulls a heavy wheeled suitcase of mass $m = 18\\text{ kg}$ strictly horizontally across an airport floor through displacement $d = 25\\text{ m}$ using a constant handle force $F = 45\\text{ N}$ angled at $\\theta = 40^\\circ$ above the horizontal.',
    question: 'Fill in the missing trigonometric factor in the mechanical work formula $W_F$ for the work done by the traveler’s pulling force.',
    segments: ['W_F = F d\\,', ''],
    blanks: [
      {
        label: 'Work projection factor',
        choices: ['1', '\\cos\\theta', '\\sin\\theta', '\\tan\\theta'],
        correctIndex: 1,
      },
    ],
    hint: 'Mechanical work counts ONLY the component of force parallel to the horizontal displacement $d$.',
    formulaUsed: 'W_F = \\vec{F}\\cdot\\vec{d} = (F\\cos\\theta)\\,d = F d\\cos\\theta',
    explanation:
      'The horizontal pull component $F\\cos\\theta$ does work $F d\\cos\\theta$, whereas the vertical component $F\\sin\\theta$ is perpendicular to the floor displacement ($\\cos 90^\\circ = 0$) and does zero work.',
    trapNote:
      'Never write $W_F = F d$ or add $F\\sin\\theta\\cdot d$—perpendicular force components never transfer mechanical energy along a horizontal track.',
  },
  {
    id: 'S084',
    round: 1,
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Liftoff Threshold Force',
    prompt:
      'A block of mass $m = 4.0\\text{ kg}$ rests on a rough horizontal floor (kinetic friction coefficient $\\mu_k = 0.30$) and is pulled by a rope angled at $\\theta = 40^\\circ$ above the horizontal. The tension $F$ is gradually increased until the block reaches the exact threshold force $F_{\\max}$ where it begins to lift off the floor.',
    question: 'Fill in the liftoff normal-force value and the missing trigonometric factor to define $F_{\\max}$.',
    segments: ['N = ', ' \\implies F_{\\max} = \\frac{m g}{', '}'],
    blanks: [
      {
        label: 'Normal force at liftoff',
        choices: ['0', 'm g', '\\mu_k m g'],
        correctIndex: 0,
      },
      {
        label: 'Denominator trig factor',
        choices: ['\\sin\\theta', '\\cos\\theta', '\\tan\\theta', '\\mu_k'],
        correctIndex: 0,
      },
    ],
    hint: 'The instant the block loses contact with the floor, the floor stops pushing upward ($N = 0$), so $F_{\\max}\\sin\\theta$ alone must equal $m g$.',
    formulaUsed: 'N = m g - F_{\\max}\\sin\\theta = 0 \\implies F_{\\max} = \\frac{m g}{\\sin\\theta}',
    explanation:
      'Setting $N = 0$ in vertical equilibrium gives $F_{\\max}\\sin\\theta = m g \\implies F_{\\max} = m g / \\sin\\theta$, completely independent of $\\mu_k$.',
    trapNote:
      'Friction coefficient $\\mu_k$ does NOT appear in $F_{\\max}$—liftoff is strictly a vertical force balance!',
  },
  {
    id: 'S085',
    round: 1,
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.2'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Coupled Friction Dynamics',
    prompt:
      'A crate of mass $m = 6.0\\text{ kg}$ accelerates horizontally at $a_1 = 2.0\\text{ m s}^{-2}$ along a rough level floor (unknown kinetic friction coefficient $\\mu_k$) while pulled by a rope force $F_1 = 40\\text{ N}$ directed at angle $\\theta = 30^\\circ$ above the horizontal without lifting off.',
    question: 'Assemble the complete horizontal Newton’s 2nd Law equation (with $N$ already substituted) that solves for $\\mu_k$.',
    tiles: [
      'F_1\\cos\\theta',
      '-',
      '\\mu_k(m g - F_1\\sin\\theta)',
      '=',
      'm a_1',
      '+',
      '\\mu_k m g',
    ],
    slotCount: 5,
    validSequences: [
      [0, 1, 2, 3, 4],
      [4, 3, 0, 1, 2],
      [0, 3, 4, 5, 2],
      [0, 3, 2, 5, 4],
      [4, 5, 2, 3, 0],
      [2, 5, 4, 3, 0],
      [0, 1, 4, 3, 2],
      [2, 3, 0, 1, 4],
    ],
    hint: 'Forward driving force is the horizontal pull $F_1\\cos\\theta$, and backward kinetic friction is $\\mu_k N = \\mu_k(m g - F_1\\sin\\theta)$.',
    formulaUsed: 'F_1\\cos\\theta - \\mu_k(m g - F_1\\sin\\theta) = m a_1 \\implies \\mu_k = \\frac{F_1\\cos\\theta - m a_1}{m g - F_1\\sin\\theta}',
    explanation:
      'Angle $\\theta$ enters BOTH the horizontal forward pull ($F_1\\cos\\theta$) and the reduced friction force ($\\mu_k(m g - F_1\\sin\\theta)$).',
    trapNote:
      'Substituting $\\mu_k m g$ instead of $\\mu_k(m g - F_1\\sin\\theta)$ ignores the unloading effect of the upward rope pull.',
  },
  {
    id: 'S086',
    round: 1,
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.2'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Static-to-Kinetic Breakaway',
    prompt:
      'A heavy toolbox of mass $m = 8.0\\text{ kg}$ sits at rest on a rough horizontal bench where static friction coefficient is $\\mu_s = 0.50$ and kinetic friction coefficient is $\\mu_k = 0.35$. You pull strictly horizontally with the exact minimum force $F_{\\text{start}} = \\mu_s m g$ required to break it free, and keep pulling with that exact same force the instant it begins sliding.',
    question: 'Assemble Newton’s 2nd Law for the toolbox immediately after breakaway to find its sudden initial acceleration $a$.',
    tiles: [
      '\\mu_s m g',
      '-',
      '\\mu_k m g',
      '=',
      'm a',
      '+',
      '0',
    ],
    slotCount: 5,
    validSequences: [
      [0, 1, 2, 3, 4],
      [4, 3, 0, 1, 2],
      [0, 3, 4, 5, 2],
      [0, 3, 2, 5, 4],
      [4, 5, 2, 3, 0],
      [2, 5, 4, 3, 0],
      [0, 1, 4, 3, 2],
      [2, 3, 0, 1, 4],
    ],
    hint: 'To start moving you pull with $F_{\\text{start}} = \\mu_s m g$; the instant slipping begins, backward friction drops abruptly from $\\mu_s m g$ to $\\mu_k m g$!',
    formulaUsed: 'F_{\\text{start}} - f_k = m a \\implies \\mu_s m g - \\mu_k m g = m a \\implies a = (\\mu_s - \\mu_k)g',
    explanation:
      'Holding the breakaway pull $\\mu_s m g$ constant while friction drops to $\\mu_k m g$ creates an unbalanced net force $(\\mu_s - \\mu_k)m g$ and an immediate forward jerk $a = (\\mu_s - \\mu_k)g$.',
    trapNote:
      'Setting $m a = 0$ at breakaway forgets that kinetic friction is smaller than maximum static friction once motion starts.',
  },
  {
    id: 'S087',
    round: 1,
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.2'],
    difficulty: 'Medium',
    kind: 'stage-order',
    skillTag: 'Max Accel at Liftoff Plan',
    prompt:
      'A block of mass $m = 3.0\\text{ kg}$ rests on a rough horizontal floor (kinetic friction coefficient $\\mu_k = 0.25$) and is pulled by a rope fixed at angle $\\theta = 35^\\circ$ above the horizontal. You must find the maximum possible horizontal acceleration $a_{\\max}$ the block can achieve while still barely touching the floor.',
    question: 'Select and order the EXACT 3 steps to derive $a_{\\max} = g\\cot\\theta$ (leave out any invalid trap cards!).',
    cards: [
      'Impose the liftoff condition $N = 0$ in vertical equilibrium $N + F_{\\max}\\sin\\theta = m g$ to get $F_{\\max} = m g / \\sin\\theta$',
      'Use $N = 0$ to conclude that kinetic friction vanishes identically at liftoff: $f_k = \\mu_k N = 0$',
      'Apply horizontal Newton’s 2nd Law with zero friction: $m a_{\\max} = F_{\\max}\\cos\\theta = m g\\cot\\theta \\implies a_{\\max} = g\\cot\\theta$',
      'Subtract full floor friction in horizontal equilibrium: $m a_{\\max} = F_{\\max}\\cos\\theta - \\mu_k m g$',
      'Set $F_{\\max}\\cos\\theta = m g$ to find the maximum rope tension before liftoff',
    ],
    correctOrder: [0, 1, 2],
    hint: 'Find $F_{\\max}$ from $N = 0$ first, notice what $N = 0$ does to kinetic friction $f_k = \\mu_k N$, and then plug $F_{\\max}$ into the horizontal force balance!',
    formulaUsed: 'N = 0 \\implies F_{\\max} = \\frac{m g}{\\sin\\theta}, \\quad f_k = 0 \\implies m a_{\\max} = F_{\\max}\\cos\\theta \\implies a_{\\max} = g\\cot\\theta',
    explanation:
      'At the exact liftoff threshold $N = 0$, friction disappears completely, leaving only the horizontal pull component $(m g / \\sin\\theta)\\cos\\theta = m g\\cot\\theta$.',
    trapNote:
      'Keeping a nonzero friction term at liftoff is a logical contradiction because sliding friction cannot exist when normal force $N = 0$!',
  },
  {
    id: 'S088',
    round: 1,
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.2'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Pull Up vs. Push Down Comparison',
    prompt:
      'A sled of mass $m = 15\\text{ kg}$ is moved at **constant velocity** ($a = 0$) across a rough snow field (kinetic friction coefficient $\\mu_k = 0.25$) in two separate trials: first by **pulling upward** at angle $\\theta = 30^\\circ$ above the horizontal with force $F_{\\text{pull}}$, and second by **pushing downward** at the same angle $\\theta = 30^\\circ$ below the horizontal with force $F_{\\text{push}}$.',
    question: 'Which pair of equilibrium force setups correctly compares $F_{\\text{pull}}$ and $F_{\\text{push}}$?',
    options: [
      '$F_{\\text{pull}} = \\frac{\\mu_k m g}{\\cos\\theta} \\quad\\text{and}\\quad F_{\\text{push}} = \\frac{\\mu_k m g}{\\cos\\theta}$ (equal magnitudes)',
      '$F_{\\text{pull}} = \\frac{\\mu_k m g}{\\cos\\theta - \\mu_k\\sin\\theta} \\quad\\text{and}\\quad F_{\\text{push}} = \\frac{\\mu_k m g}{\\cos\\theta + \\mu_k\\sin\\theta}$',
      '$F_{\\text{pull}} = \\frac{\\mu_k m g}{\\cos\\theta + \\mu_k\\sin\\theta} \\quad\\text{and}\\quad F_{\\text{push}} = \\frac{\\mu_k m g}{\\cos\\theta - \\mu_k\\sin\\theta}$ ($F_{\\text{pull}} < F_{\\text{push}}$)',
      '$F_{\\text{pull}} = \\mu_k m g\\cos\\theta \\quad\\text{and}\\quad F_{\\text{push}} = \\mu_k m g\\sin\\theta$',
    ],
    correctIndex: 2,
    hint: 'Pulling upward REDUCES normal force ($N = mg - F\\sin\\theta$), making the denominator LARGER ($\\cos\\theta + \\mu_k\\sin\\theta$); pushing downward INCREASES normal force ($N = mg + F\\sin\\theta$), shrinking the denominator to $(\\cos\\theta - \\mu_k\\sin\\theta)$!',
    formulaUsed: 'F_{\\text{pull}} = \\frac{\\mu_k m g}{\\cos\\theta + \\mu_k\\sin\\theta}, \\qquad F_{\\text{push}} = \\frac{\\mu_k m g}{\\cos\\theta - \\mu_k\\sin\\theta}',
    explanation:
      'Pulling upward lightens the sled on the snow and shrinks friction, so $F_{\\text{pull}}$ has a larger denominator and requires strictly less force than pushing downward at the same angle.',
    trapNote:
      'Swapping the $+$ and $-$ signs in the denominator reverses the physics—pushing downward can even jam completely if $\\mu_k\\sin\\theta \\ge \\cos\\theta$!',
  },
  {
    id: 'S089',
    round: 1,
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.1'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Motion Graphs by Graph Area',
    prompt:
      'A laboratory block of mass $m = 2.0\\text{ kg}$ starts from rest ($v(0) = 0$) at position $x(0) = 0$ and moves along a horizontal track under a constant net horizontal force that produces constant acceleration $a_1 = 2.5\\text{ m s}^{-2}$.',
    question: 'Which motion-graph area setup derives BOTH $v(t)$ and $x(t)$ directly from the flat $a(t) = a_1$ graph?',
    options: [
      '$v(t) = a_1\\text{ (constant)} \\quad\\text{and}\\quad x(t) = a_1 t$',
      '$v(t) = \\text{Area}_{\\square}(a\\text{–}t) = a_1 t \\quad\\text{and}\\quad x(t) = \\text{Area}_{\\triangle}(v\\text{–}t) = \\frac{1}{2}\\,t\\,(a_1 t) = \\frac{1}{2}a_1 t^2$',
      '$v(t) = a_1 t^2 \\quad\\text{and}\\quad x(t) = a_1 t$',
      '$v(t) = \\frac{1}{2}a_1 t^2 \\quad\\text{and}\\quad x(t) = a_1 t$',
    ],
    correctIndex: 1,
    hint: 'Velocity change is the rectangular area under the flat $a$–$t$ graph, and displacement is the triangular area under the straight-line $v$–$t$ graph!',
    formulaUsed: 'v(t) = \\text{Area}_{\\square}(a\\text{–}t) = a_1 t, \\qquad x(t) = \\text{Area}_{\\triangle}(v\\text{–}t) = \\frac{1}{2}a_1 t^2',
    explanation:
      'The rectangular area under constant $a_1$ yields linear $v(t) = a_1 t$, and the triangular area under $v(t)$ yields parabolic $x(t) = \\frac{1}{2}a_1 t^2$ with zero initial gradient at $t = 0$.',
    trapNote:
      'Check the slope of your $x(t)$ graph at $t = 0$: since $v(0) = 0$, the parabola MUST start horizontally flat!',
  },
  {
    id: 'S090',
    round: 1,
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.1', 'A.2'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Impulse + Graph Area Pair',
    prompt:
      'A loaded sled of mass $m = 10\\text{ kg}$ starts from rest ($v(0) = 0$) and is pushed across horizontal ice by a constant net horizontal force $F_{\\text{net}} = 25\\text{ N}$ for time duration $T = 4.0\\text{ s}$.',
    question: 'Which pair of first-principles equations finds BOTH final speed $v(T)$ and total distance $s$ using Impulse–Momentum and the $v$–$t$ graph area?',
    options: [
      '$F_{\\text{net}} T = m v(T) \\quad\\text{and}\\quad s = T\\,v(T)$',
      '$F_{\\text{net}} T = \\frac{1}{2}m v(T)^2 \\quad\\text{and}\\quad s = \\frac{1}{2}T\\,v(T)$',
      '$F_{\\text{net}} = m v(T) \\quad\\text{and}\\quad s = \\frac{v(T)}{T}$',
      '$F_{\\text{net}} T = m v(T) \\quad\\text{and}\\quad s = \\text{Area}_{\\triangle} = \\frac{1}{2}\\,T\\,v(T)$',
    ],
    correctIndex: 3,
    hint: 'Impulse $F_{\\text{net}} T = \\Delta p = m v(T)$ gives the final speed, and because $v(t)$ rises linearly from $0$ to $v(T)$, the displacement is the triangle area under the $v$–$t$ line!',
    formulaUsed: 'J = F_{\\text{net}} T = m v(T), \\qquad s = \\text{Area}_{\\triangle}(v\\text{–}t) = \\frac{1}{2}\\,T\\,v(T)',
    explanation:
      'Combining Impulse–Momentum ($F_{\\text{net}}T = m v(T)$) with the geometric triangle area $\\frac{1}{2} T v(T)$ determines both final speed and displacement directly from first principles.',
    trapNote:
      'Computing $s = T\\,v(T)$ assumes the sled traveled at its final peak speed the entire time—overestimating distance by a factor of $2$!',
  },

  // =========================================================================
  // P10: MARS GLOBAL SURVEYOR ORBITS (S091–S100)
  // =========================================================================
  {
    id: 'S091',
    round: 1,
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['A.2', 'D.1'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Orbit Radius from v & T',
    prompt:
      'The Mars Global Surveyor spacecraft orbits Mars in a circular mapping orbit with constant orbital speed $v = 3.36 \\times 10^3\\text{ m s}^{-1}$ and orbital period $T = 7.08 \\times 10^3\\text{ s}$ ($118\\text{ min}$).',
    question: 'Fill in the path distance traveled during one full orbit to compute the center-to-center orbital radius $r$.',
    segments: ['v = \\frac{', '}{T} \\implies r = \\frac{v T}{2\\pi}'],
    blanks: [
      {
        label: 'Distance per full orbit',
        choices: ['2\\pi r', '\\pi r^2', '\\pi r', '4\\pi r^2'],
        correctIndex: 0,
      },
    ],
    hint: 'In one full orbital period $T$, the spacecraft traces out one complete circle of circumference $2\\pi r$.',
    formulaUsed: 'v = \\frac{\\text{circumference}}{\\text{period}} = \\frac{2\\pi r}{T} \\implies r = \\frac{v T}{2\\pi}',
    explanation:
      'Constant circular orbital speed equals circumference divided by period ($v = 2\\pi r / T$), which rearranges directly to $r = v T / (2\\pi)$ once $T$ is in seconds.',
    trapNote:
      'Never use circle area $\\pi r^2$ instead of circumference $2\\pi r$, and always convert period $T$ from minutes or hours into seconds first!',
  },
  {
    id: 'S092',
    round: 1,
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['D.1'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Surface Altitude Conversion',
    prompt:
      'A communications satellite circles Earth (mean radius $R_E = 6.37 \\times 10^6\\text{ m}$) in a circular orbit of center-to-center orbital radius $r = 4.22 \\times 10^7\\text{ m}$. You need to convert between center-to-center radius $r$ and surface altitude $h$ above the ground.',
    question: 'Toggle the exact signs connecting orbital radius $r$, Earth’s radius $R_E$, and surface altitude $h$.',
    segments: ['r = R_E ', ' h \\qquad\\implies\\qquad h = r ', ' R_E'],
    toggles: [
      { label: 'Sign in r expression', choices: ['+', '-'], correctIndex: 0 },
      { label: 'Sign in h expression', choices: ['+', '-'], correctIndex: 1 },
    ],
    hint: 'Orbital radius $r$ is ALWAYS measured from the planet’s center, so it equals planet radius $R_E$ PLUS altitude $h$ above the surface.',
    formulaUsed: 'r = R_E + h \\implies h = r - R_E',
    explanation:
      'Newton’s law of gravitation and Kepler’s Third Law always use center-to-center distance $r = R_E + h$, so finding altitude above the surface requires subtracting $R_E$.',
    trapNote:
      'Reporting center-to-center radius $r$ when an exam asks for "altitude above the surface" is one of the easiest marks to lose.',
  },
  {
    id: 'S093',
    round: 1,
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['A.3', 'D.1'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Circular Orbit Total Energy',
    prompt:
      'A mapping satellite of mass $m = 1060\\text{ kg}$ circles Mars (mass $M_M = 6.42 \\times 10^{23}\\text{ kg}$) in a bound circular orbit of center-to-center radius $r = 3.79 \\times 10^6\\text{ m}$, where its kinetic energy is $E_k = +\\frac{G M_M m}{2r}$.',
    question: 'Toggle the signs and final denominator in the total mechanical energy expression $E = E_k + E_p$ for this circular orbit.',
    segments: ['E = \\frac{G M_M m}{2r} ', ' \\frac{G M_M m}{r} = ', ' \\frac{G M_M m}{', '}'],
    toggles: [
      { label: 'Sign of gravitational potential energy', choices: ['+', '-'], correctIndex: 1 },
      { label: 'Sign of total orbital energy', choices: ['+', '-'], correctIndex: 1 },
      { label: 'Denominator of total energy', choices: ['r', '2r'], correctIndex: 1 },
    ],
    hint: 'Gravitational potential energy is NEGATIVE ($E_p = -G M_M m / r$) and has twice the magnitude of $E_k = +G M_M m / (2r)$.',
    formulaUsed: 'E = E_k + E_p = \\left(+\\frac{G M_M m}{2r}\\right) + \\left(-\\frac{G M_M m}{r}\\right) = -\\frac{G M_M m}{2r}',
    explanation:
      'Adding $+\\frac{1}{2}$ and $-1$ gives $-\\frac{1}{2}$, so total mechanical energy of any bound circular orbit is $E = -\\frac{G M_M m}{2r} = -E_k < 0$.',
    trapNote:
      'Dropping the minus sign on $E_p$ produces positive total energy, which describes an unbound escaping spacecraft rather than a closed orbit!',
  },
  {
    id: 'S094',
    round: 1,
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['A.2', 'D.1'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Weighing a Planet',
    prompt:
      'A science probe of mass $m = 850\\text{ kg}$ travels in a circular orbit of known radius $r = 3.79 \\times 10^6\\text{ m}$ at known constant speed $v = 3.36 \\times 10^3\\text{ m s}^{-1}$ around Mars (unknown planetary mass $M$).',
    question: 'Assemble the force-balance equation ($F_g = F_c$) that isolates Mars’s mass $M = \\frac{v^2 r}{G}$.',
    tiles: [
      '\\frac{G M m}{r^2}',
      '=',
      '\\frac{m v^2}{r}',
      '\\frac{G M m}{r}',
      '\\frac{1}{2}m v^2',
      '\\frac{M v^2}{r}',
    ],
    slotCount: 3,
    validSequences: [
      [0, 1, 2],
      [2, 1, 0],
    ],
    hint: 'Universal gravitational attraction $F_g = G M m / r^2$ supplies the exact centripetal force $F_c = m v^2 / r$ acting on the orbiting probe of mass $m$.',
    formulaUsed: '\\frac{G M m}{r^2} = \\frac{m v^2}{r} \\implies M = \\frac{v^2 r}{G}',
    explanation:
      'Setting $F_g = F_c$ cancels the probe’s mass $m$ and one factor of $r$, leaving $M = v^2 r / G$—showing orbital data weigh the central planet $M$, not the satellite.',
    trapNote:
      'Setting $G M m / r = \\frac{1}{2}m v^2$ confuses circular orbital dynamics with escape-speed energy and makes $M$ wrong by a factor of $2$!',
  },
  {
    id: 'S095',
    round: 1,
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['A.3', 'D.1'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Surface Escape Speed',
    prompt:
      'A launch vehicle of mass $m = 2.0 \\times 10^4\\text{ kg}$ is launched from the surface of Mars (mass $M = 6.42 \\times 10^{23}\\text{ kg}$, radius $R = 3.39 \\times 10^6\\text{ m}$) with the minimum speed $v_{\\text{esc}}$ needed to coast to $r \\to \\infty$ with zero leftover speed. Ignore atmospheric drag.',
    question: 'Assemble the conservation of total mechanical energy equation ($E_{\\text{surface}} = E_{\\infty}$) that derives $v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}}$.',
    tiles: [
      '\\frac{1}{2}m v_{\\text{esc}}^2',
      '-',
      '\\frac{G M m}{R}',
      '=',
      '0',
      '+',
      '\\frac{G M m}{2R}',
    ],
    slotCount: 5,
    validSequences: [
      [0, 1, 2, 3, 4],
      [4, 3, 0, 1, 2],
      [2, 1, 0, 3, 4],
      [4, 3, 2, 1, 0],
    ],
    hint: 'At $r \\to \\infty$ with zero final speed, both $E_k(\\infty) = 0$ and $E_p(\\infty) = 0$, so surface total energy $E_k + E_p$ must equal zero!',
    formulaUsed: 'E_{\\text{surface}} = E_{\\infty} = 0 \\implies \\frac{1}{2}m v_{\\text{esc}}^2 - \\frac{G M m}{R} = 0 \\implies v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}}',
    explanation:
      'Setting $\\frac{1}{2}m v_{\\text{esc}}^2 - \\frac{G M m}{R} = 0$ cancels rocket mass $m$ and yields $v_{\\text{esc}} = \\sqrt{2GM/R} = \\sqrt{2}\\,v_{\\text{orbit}}$.',
    trapNote:
      'Using $\\frac{GMm}{2R}$ mixes up circular total energy with surface gravitational potential energy $-GMm/R$.',
  },
  {
    id: 'S096',
    round: 1,
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['D.1'],
    difficulty: 'Medium',
    kind: 'stage-order',
    skillTag: 'Geostationary Altitude Plan',
    prompt:
      'A weather satellite of mass $m$ is placed in a circular geostationary orbit around Earth (mass $M_E = 5.97 \\times 10^{24}\\text{ kg}$, radius $R_E = 6.37 \\times 10^6\\text{ m}$) with orbital period $T = 86\\,400\\text{ s}$. Its orbital speed $v$ is not given. You must determine its **altitude $h$ above Earth’s surface**.',
    question: 'Select and order the EXACT 3 steps to derive and compute altitude $h$ from $T$, $M_E$, and $R_E$ (leave out any trap cards!).',
    cards: [
      'Equate gravitational force to centripetal force: $\\frac{G M_E m}{r^2} = \\frac{m v^2}{r}$ to relate $v^2$ and $r$',
      'Substitute $v = \\frac{2\\pi r}{T}$ to derive Kepler’s Third Law $r^3 = \\frac{G M_E T^2}{4\\pi^2}$ and take the cube root for $r$',
      'Convert center-to-center orbital radius $r$ into surface altitude by subtracting Earth’s radius: $h = r - R_E$',
      'Equate escape energy $\\frac{1}{2}m v^2 = \\frac{G M_E m}{r}$ to find $r$ from $v$',
      'Report orbital radius $r = (G M_E T^2 / 4\\pi^2)^{1/3}$ directly as the altitude above Earth’s surface',
    ],
    correctOrder: [0, 1, 2],
    hint: 'Start from $F_g = F_c$, eliminate unknown $v$ using $v = 2\\pi r / T$ to get $r$, and finally subtract $R_E$ to get surface altitude $h$!',
    formulaUsed: '\\frac{G M_E}{r} = \\left(\\frac{2\\pi r}{T}\\right)^2 \\implies r = \\left(\\frac{G M_E T^2}{4\\pi^2}\\right)^{1/3} \\implies h = r - R_E',
    explanation:
      'Substituting $v = 2\\pi r / T$ into $F_g = F_c$ derives $r^3 = G M_E T^2 / (4\\pi^2)$ cleanly without memorization, and subtracting $R_E$ gives altitude above ground.',
    trapNote:
      'Forgetting to square $2\\pi$ into $4\\pi^2$, forgetting the cube root, or forgetting to subtract $R_E$ are the three classic Kepler exam traps.',
  },
  {
    id: 'S097',
    round: 1,
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['D.1'],
    difficulty: 'Medium',
    kind: 'fill-blank',
    skillTag: 'Kepler Period Ratio',
    prompt:
      'Two relay satellites, A and B, move in circular orbits around Mars. Satellite B orbits at **triple the orbital radius** of Satellite A ($r_B = 3 r_A$). Both obey Kepler’s Third Law, $T^2 = \\frac{4\\pi^2}{G M_M} r^3$.',
    question: 'Fill in the scaling exponent and exact simplified ratio giving the period ratio $T_B / T_A$.',
    segments: ['\\frac{T_B}{T_A} = \\left(\\frac{r_B}{r_A}\\right)^{', '} = ', ''],
    blanks: [
      {
        label: 'Exponent of radius ratio',
        choices: ['1', '2', '3/2', '2/3'],
        correctIndex: 2,
      },
      {
        label: 'Exact ratio for r_B = 3 r_A',
        choices: ['3', '9', '3\\sqrt{3}', '3^{2/3}'],
        correctIndex: 2,
      },
    ],
    hint: 'From $T^2 \\propto r^3$, take the square root of BOTH sides to obtain $T \\propto r^{3/2}$, then evaluate $3^{3/2} = \\sqrt{27}$.',
    formulaUsed: 'T^2 \\propto r^3 \\implies T \\propto r^{3/2} \\implies \\frac{T_B}{T_A} = \\left(\\frac{r_B}{r_A}\\right)^{3/2} = 3^{3/2} = 3\\sqrt{3}',
    explanation:
      'Taking the square root of $r^3$ gives $r^{3/2}$, so tripling the orbital radius increases the orbital period by $3^{3/2} = 3\\sqrt{3} \\approx 5.20$.',
    trapNote:
      'Flipping the exponent to $2/3$ computes the radius ratio from periods ($r \\propto T^{2/3}$) instead of the period ratio from radii!',
  },
  {
    id: 'S098',
    round: 1,
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['A.3', 'D.1'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Orbital Boost Thruster Work',
    prompt:
      'Mission controllers fire onboard thrusters to transfer a $950\\text{ kg}$ probe from a lower circular orbit of radius $r_1 = 3.80 \\times 10^6\\text{ m}$ to a higher circular orbit of radius $r_2 = 5.40 \\times 10^6\\text{ m}$ around Mars (mass $M = 6.42 \\times 10^{23}\\text{ kg}$).',
    question: 'Which total-energy setup correctly computes the minimum positive work $W_{\\text{thrusters}}$ required to raise the orbit?',
    options: [
      '$W = E_2 - E_1 = \\left(-\\frac{GMm}{2r_2}\\right) - \\left(-\\frac{GMm}{2r_1}\\right) = \\frac{GMm}{2}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)$',
      '$W = \\left(-\\frac{GMm}{r_2}\\right) - \\left(-\\frac{GMm}{r_1}\\right) = GMm\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)$',
      '$W = E_1 - E_2 = -\\frac{GMm}{2}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)$',
      '$W = \\frac{1}{2}m(v_2^2 - v_1^2) < 0$',
    ],
    correctIndex: 0,
    hint: 'Use TOTAL circular orbit energy $E = -\\frac{GMm}{2r}$ (including the factor of $2$ in the denominator!) and take final minus initial ($E_2 - E_1 > 0$).',
    formulaUsed: 'W = \\Delta E = E_2 - E_1 = -\\frac{GMm}{2r_2} - \\left(-\\frac{GMm}{2r_1}\\right) = \\frac{GMm}{2}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)',
    explanation:
      'Because $r_2 > r_1$, $\\frac{1}{r_1} > \\frac{1}{r_2}$ so $W > 0$: potential energy rises by twice as much as kinetic energy falls, making the net thruster work exactly half of $\\Delta E_p$.',
    trapNote:
      'Using $\\Delta E_p$ alone (dropping the factor of $2$ in the denominator) ignores that the probe slows down in the higher orbit and overestimates thruster work by $2\\times$!',
  },
  {
    id: 'S099',
    round: 1,
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['D.1'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Elliptical Apsides + Altitude',
    prompt:
      'During aerobraking insertion, a spacecraft of mass $m = 1060\\text{ kg}$ follows an elliptical orbit around Mars (mean radius $R_M = 3.39 \\times 10^6\\text{ m}$). At periapsis (closest approach), its **altitude above the Martian surface** is $h_p = 2.60 \\times 10^5\\text{ m}$ and its speed is $v_p = 4.65 \\times 10^3\\text{ m s}^{-1}$. At apoapsis (furthest point), its **altitude above the surface** is $h_a = 5.40 \\times 10^7\\text{ m}$.',
    question: 'Which conservation of angular momentum setup correctly gives the spacecraft’s speed $v_a$ at apoapsis?',
    options: [
      '$h_p v_p = h_a v_a \\implies v_a = v_p\\left(\\frac{h_p}{h_a}\\right)$',
      '$(R_M + h_p)^2 v_p = (R_M + h_a)^2 v_a \\implies v_a = v_p\\left(\\frac{R_M + h_p}{R_M + h_a}\\right)^2$',
      '$(R_M + h_p) v_a = (R_M + h_a) v_p \\implies v_a = v_p\\left(\\frac{R_M + h_a}{R_M + h_p}\\right)$',
      '$(R_M + h_p) v_p = (R_M + h_a) v_a \\implies v_a = v_p\\left(\\frac{R_M + h_p}{R_M + h_a}\\right)$',
    ],
    correctIndex: 3,
    hint: 'At both periapsis and apoapsis, velocity is perpendicular to the radius vector so $L = m r_p v_p = m r_a v_a$—and $r$ MUST be measured from Mars’s CENTER ($R_M + h$)!',
    formulaUsed: 'r_p = R_M + h_p, \\quad r_a = R_M + h_a \\implies m r_p v_p = m r_a v_a \\implies v_a = v_p\\left(\\frac{R_M + h_p}{R_M + h_a}\\right)',
    explanation:
      'Adding Mars’s radius $R_M$ converts surface altitudes into true center-to-center lever arms $r_p$ and $r_a$; since $r_a > r_p$, speed at apoapsis is slower ($v_a < v_p$).',
    trapNote:
      'Plugging surface altitudes $h_p / h_a$ directly into $r_p v_p = r_a v_a$ without adding $R_M$ is the #1 error on elliptical orbit questions!',
  },
  {
    id: 'S100',
    round: 1,
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['A.3', 'D.1'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Escape From Existing Orbit',
    prompt:
      'A deep-space probe of mass $m = 720\\text{ kg}$ is ALREADY cruising in a circular parking orbit of radius $r = 4.00 \\times 10^6\\text{ m}$ around Mars (mass $M = 6.42 \\times 10^{23}\\text{ kg}$), where its total mechanical energy is $E_{\\text{orbit}} = -\\frac{GMm}{2r}$. Mission control wants to boost the probe from this circular orbit to escape to $r \\to \\infty$ with zero leftover speed.',
    question: 'Which energy setup gives the minimum **additional** thruster energy $W_{\\text{esc}}$ required?',
    options: [
      '$W_{\\text{esc}} = 0 - \\left(-\\frac{GMm}{r}\\right) = +\\frac{GMm}{r}$',
      '$W_{\\text{esc}} = 0 - \\left(-\\frac{GMm}{2r}\\right) = +\\frac{GMm}{2r} = +E_{k,\\text{orbit}}$',
      '$W_{\\text{esc}} = -\\frac{GMm}{2r}$',
      '$W_{\\text{esc}} = +\\frac{2GMm}{r}$',
    ],
    correctIndex: 1,
    hint: 'The probe already possesses $+\\frac{GMm}{2r}$ of orbital kinetic energy! Calculate $E_{\\infty} - E_{\\text{orbit}}$ to raise total energy from $-\\frac{GMm}{2r}$ up to $0$.',
    formulaUsed: 'W_{\\text{esc}} = E_{\\infty} - E_{\\text{orbit}} = 0 - \\left(-\\frac{GMm}{2r}\\right) = +\\frac{GMm}{2r}',
    explanation:
      'Escaping from an existing circular orbit only requires supplying additional work equal to the orbit’s current kinetic energy ($+\\frac{GMm}{2r}$, multiplying speed by $\\sqrt{2}$).',
    trapNote:
      'Using $+GMm/r$ is the energy needed to escape from REST at radius $r$—it ignores all the kinetic energy the orbiting probe already has!',
  },
];
