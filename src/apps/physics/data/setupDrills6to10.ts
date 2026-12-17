import type { SetupQuestion } from './setupDrills1to5';

export const SETUP_DRILLS_6_TO_10: SetupQuestion[] = [
  // =========================================================================
  // P6: BLOCK SLIDING ON LONG SLAB (S051–S060)
  // =========================================================================
  {
    id: 'S051',
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2'],
    skillTag: 'System Momentum',
    prompt:
      'A small block ($M_B$) slides at initial speed $v_0$ onto a stationary long slab ($M_S$) resting on a **frictionless** floor. Kinetic friction ($\\mu_k$) between block and slab eventually brings both to a common speed $v_f$.',
    question: 'Which setup finds the common final speed $v_f$ directly?',
    options: [
      '$\\frac{1}{2}M_B v_0^2 = \\frac{1}{2}(M_B + M_S)v_f^2$',
      '$M_B v_0 = M_S v_f$',
      '$M_B v_0 = (M_B + M_S) v_f$',
      '$M_B v_0 - \\mu_k M_B g = (M_B + M_S) v_f$',
    ],
    correctIndex: 2,
    hint: 'On a frictionless floor, the friction forces between block and slab are INTERNAL Newton’s 3rd Law pairs!',
    formulaUsed: '\\sum p_{\\text{before}} = \\sum p_{\\text{after}} \\implies M_B v_0 + M_S(0) = (M_B + M_S)v_f',
    explanation:
      'Because the floor exerts no horizontal force, the internal friction forces $-f_k$ and $+f_k$ cancel across the block–slab system, conserving total horizontal momentum.',
    trapNote:
      'Kinetic friction converts mechanical energy into heat, so never equate initial and final kinetic energy here.',
  },
  {
    id: 'S052',
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2'],
    skillTag: 'Stacked Normal Force',
    prompt:
      'A block of mass $M_B$ slides across the top of a slab of mass $M_S$ resting on a horizontal floor.',
    question: 'Which vertical equilibrium equation correctly gives the upward floor normal force $N_{\\text{floor}}$ on the slab?',
    options: [
      '$N_{\\text{floor}} = M_S g$',
      '$N_{\\text{floor}} = M_S g - M_B g$',
      '$N_{\\text{floor}} = M_B g$',
      '$N_{\\text{floor}} = M_S g + N_B = (M_B + M_S)g$',
    ],
    correctIndex: 3,
    hint: 'Draw the slab’s FBD: the block pushes DOWN on the slab with normal force $N_B = M_B g$, in addition to the slab’s own weight $M_S g$.',
    formulaUsed: '\\sum F_{y,\\text{slab}} = 0 \\implies N_{\\text{floor}} - M_S g - N_B = 0 \\implies N_{\\text{floor}} = (M_B + M_S)g',
    explanation:
      'The floor supports both the slab’s weight $M_S g$ and the downward contact force $N_B = M_B g$ exerted by the block.',
    trapNote:
      'Writing $N_{\\text{floor}} = M_S g$ forgets the downward Newton’s 3rd Law contact force from the block sitting on top.',
  },
  {
    id: 'S053',
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2'],
    skillTag: '3rd Law Friction Push',
    prompt:
      'As the block ($M_B$) slides to the right across the slab ($M_S$) on a frictionless floor, kinetic friction between them has magnitude $f_k = \\mu_k M_B g$.',
    question: 'Which horizontal Newton’s 2nd Law equations apply to the block and to the slab (taking right as positive)?',
    options: [
      'Block: $-f_k = M_B a_B$; Slab: $+f_k = M_S a_S$',
      'Block: $-f_k = M_B a_B$; Slab: $-f_k = M_S a_S$',
      'Block: $+f_k = M_B a_B$; Slab: $-f_k = M_S a_S$',
      'Block: $-\\mu_k(M_B+M_S)g = M_B a_B$; Slab: $+\\mu_k(M_B+M_S)g = M_S a_S$',
    ],
    correctIndex: 0,
    hint: 'Friction slows the block (points LEFT on block), so by Newton’s 3rd Law which way does it push the slab?',
    formulaUsed: 'f_k = \\mu_k M_B g \\implies a_B = -\\frac{f_k}{M_B}, \\qquad a_S = +\\frac{f_k}{M_S}',
    explanation:
      'Kinetic friction opposes relative slipping: it pushes the top block LEFT (decelerating it) and pushes the bottom slab RIGHT (accelerating it from rest).',
    trapNote:
      'The contact normal at the slipping interface is $N_B = M_B g$ (only the block’s weight), NOT $(M_B + M_S)g$.',
  },
  {
    id: 'S054',
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.3'],
    skillTag: 'Zero-SUVAT Slab Distance',
    prompt:
      'Once you know the forward kinetic friction $f_k = \\mu_k M_B g$ and common final speed $v_f$, you need the distance $x_S$ the slab travels from rest until reaching $v_f$.',
    question: 'Which single-line Work–Energy setup gives $x_S$ WITHOUT needing acceleration $a_S$ or time $t$?',
    options: [
      '$-f_k x_S = \\frac{1}{2}M_S v_f^2$',
      '$+f_k x_S = \\frac{1}{2}M_S v_f^2$',
      '$+f_k x_S = \\frac{1}{2}(M_B + M_S)v_f^2$',
      '$+f_k x_S = \\frac{1}{2}M_B v_0^2$',
    ],
    correctIndex: 1,
    hint: 'Apply $W_{\\text{net}} = \\Delta E_k$ to the SLAB alone: friction pushes right in the same direction as $x_S$ ($\\cos 0^\\circ = +1$).',
    formulaUsed: 'W_{f\\text{ on slab}} = \\Delta E_{k,\\text{slab}} \\implies +f_k x_S = \\frac{1}{2}M_S v_f^2 - 0',
    explanation:
      'Friction is the only horizontal force on the slab and points forward, so it does positive work $+f_k x_S$ equal to the slab’s kinetic energy gain $\\frac{1}{2}M_S v_f^2$.',
    trapNote:
      'Do not put a minus sign on $W_{f\\text{ on slab}}$—friction accelerates the slab forward, doing positive work!',
  },
  {
    id: 'S055',
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.3'],
    skillTag: 'Zero-SUVAT Block Distance',
    prompt:
      'The top block ($M_B$) slows from $v_0$ to $v_f$ under backward kinetic friction $-f_k$ while moving rightward through ground displacement $x_B$.',
    question: 'Which Work–Energy setup gives $x_B$ directly without time $t$?',
    options: [
      '$+f_k x_B = \\frac{1}{2}M_B v_f^2$',
      '$-f_k x_B = \\frac{1}{2}M_B(v_0 - v_f)^2$',
      '$-f_k x_B = \\frac{1}{2}M_B(v_f^2 - v_0^2)$',
      '$-f_k x_B = \\frac{1}{2}M_B v_0^2$',
    ],
    correctIndex: 2,
    hint: 'Work on the block is negative ($f_k x_B\\cos 180^\\circ = -f_k x_B$), and $\\Delta E_k = E_{k,f} - E_{k,i}$ is also negative!',
    formulaUsed: 'W_{f\\text{ on block}} = \\Delta E_{k,\\text{block}} \\implies -f_k x_B = \\frac{1}{2}M_B v_f^2 - \\frac{1}{2}M_B v_0^2',
    explanation:
      'Both sides are negative because $v_f < v_0$, yielding $x_B = \\frac{M_B(v_0^2 - v_f^2)}{2 f_k} > 0$.',
    trapNote:
      'Never replace $v_f^2 - v_0^2$ with $(v_f - v_0)^2$—that is an algebraic error!',
  },
  {
    id: 'S056',
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2'],
    skillTag: 'Zero-SUVAT Slip Time',
    prompt:
      'You know friction force $f_k = \\mu_k M_B g$ and common final speed $v_f$ of the slab ($M_S$, starting from rest).',
    question: 'Which Impulse–Momentum setup gives the exact slipping duration $t$ directly?',
    options: [
      '$f_k\\,t = M_S v_f$',
      '$f_k\\,t = M_B v_0$',
      '$f_k\\,t = (M_B + M_S)v_f$',
      '$f_k\\,t = \\frac{1}{2}M_S v_f^2$',
    ],
    correctIndex: 0,
    hint: 'Apply $J = F_{\\text{net}}\\,t = \\Delta p$ to the SLAB alone (from $p_i = 0$ to $p_f = M_S v_f$).',
    formulaUsed: 'J_{\\text{on slab}} = \\Delta p_{\\text{slab}} \\implies f_k\\,t = M_S(v_f - 0) \\implies t = \\frac{M_S v_f}{f_k}',
    explanation:
      'Impulse on the slab equals its momentum gain $M_S v_f$ (equivalently on the block, $-f_k t = M_B(v_f - v_0)$ gives the exact same $t$!).',
    trapNote:
      'Using $(M_B + M_S)v_f$ wrongly applies an internal force to the combined system.',
  },
  {
    id: 'S057',
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.3'],
    skillTag: 'Minimum Slab Length via Heat',
    prompt:
      'A crate ($M_B$) slides at $v_0$ onto a stationary frictionless flatbed cart ($M_S$) until both move at $v_f$. You want the **minimum cart length $L_{\\min} = x_B - x_S$** in ONE energy step!',
    question: 'Which system energy equation gives $L_{\\min}$ directly from total thermal energy generated?',
    options: [
      '$f_k L_{\\min} = \\frac{1}{2}M_B v_0^2$',
      '$f_k L_{\\min} = \\frac{1}{2}M_S v_f^2$',
      '$f_k L_{\\min} = \\frac{1}{2}M_B v_0^2 - \\frac{1}{2}(M_B + M_S)v_f^2$',
      '$f_k L_{\\min} = \\frac{1}{2}M_B(v_0 - v_f)^2$',
    ],
    correctIndex: 2,
    hint: 'Sum the internal friction works $W_B + W_S = -f_k x_B + f_k x_S = -f_k(x_B - x_S) = -f_k L_{\\min}$!',
    formulaUsed: 'E_{\\text{thermal}} = f_k L_{\\min} = E_{k,\\text{initial}} - E_{k,\\text{final}} = \\frac{1}{2}M_B v_0^2 - \\frac{1}{2}(M_B + M_S)v_f^2',
    explanation:
      'Thermal energy generated by sliding friction ALWAYS equals $f_k$ times the **relative** sliding distance $L_{\\min} = x_B - x_S$—giving $L_{\\min}$ in one shot without even computing $x_B$ or $x_S$!',
    trapNote:
      'Multiplying $f_k x_B$ overcounts heat because the cart underneath moves forward by $x_S$.',
  },
  {
    id: 'S058',
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2'],
    skillTag: 'Opposing Initial Velocities',
    prompt:
      'A block ($M_B$) moves RIGHT at $+v_B$ onto a long slab ($M_S$) that is initially moving LEFT at $-v_S$ on frictionless ice. They slide until reaching common velocity $v_f$.',
    question: 'Taking right as positive, which momentum setup determines $v_f$ (including its sign)?',
    options: [
      '$M_B v_B + M_S v_S = (M_B + M_S) v_f$',
      '$M_B v_B - M_S v_S = (M_B + M_S) v_f$',
      '$M_B v_B - M_S v_S = (M_B - M_S) v_f$',
      '$M_B v_B = M_S v_S$',
    ],
    correctIndex: 1,
    hint: 'Keep velocity signs in initial momentum, and ADD the two masses together once they move as one!',
    formulaUsed: 'M_B(+v_B) + M_S(-v_S) = (M_B + M_S)v_f',
    explanation:
      'Opposite velocities subtract in initial momentum ($M_B v_B - M_S v_S$), while the final combined mass is always positive $(M_B + M_S)$.',
    trapNote:
      'Never subtract masses $(M_B - M_S)$—mass is always a positive scalar.',
  },
  {
    id: 'S059',
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2'],
    skillTag: 'No-Slip Pull Threshold',
    prompt:
      'Now a block ($M_B$) rests on a slab ($M_S$) on a frictionless floor (static friction coefficient $\\mu_s$ between them). You pull the **bottom slab** rightward with force $F$.',
    question: 'Which two-step setup finds the maximum pull $F_{\\max}$ before the top block begins to slip?',
    options: [
      '$a_{\\max} = \\frac{\\mu_s M_B g}{M_B} = \\mu_s g \\;\\text{ and }\\; F_{\\max} = (M_B + M_S) a_{\\max}$',
      '$F_{\\max} = \\mu_s M_B g$',
      '$F_{\\max} = \\mu_s M_S g$',
      '$a_{\\max} = \\frac{\\mu_s (M_B + M_S) g}{M_B} \\;\\text{ and }\\; F_{\\max} = M_S a_{\\max}$',
    ],
    correctIndex: 0,
    hint: 'Only static friction ($f_{s,\\max} = \\mu_s M_B g$) accelerates the top block! Once you know its max acceleration $a_{\\max}$, apply $F = M_{\\text{tot}} a_{\\max}$ to both together.',
    formulaUsed: 'f_{s,\\max} = \\mu_s M_B g = M_B a_{\\max} \\implies a_{\\max} = \\mu_s g, \\qquad F_{\\max} = (M_B + M_S)a_{\\max}',
    explanation:
      'Static friction limits the top block to $a_{\\max} = \\mu_s g$, and pulling BOTH blocks together at that acceleration requires $F_{\\max} = (M_B + M_S)\\mu_s g$.',
    trapNote:
      'Setting $F_{\\max} = \\mu_s M_B g$ forgets that $F$ has to accelerate the bottom slab $M_S$ too!',
  },
  {
    id: 'S060',
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2'],
    skillTag: 'Rough Floor Threshold',
    prompt:
      'Suppose the floor under the slab ($M_S$) is NO LONGER frictionless—it has static friction coefficient $\\mu_{\\text{floor}}$. A top block ($M_B$) slides right across the slab with kinetic friction $\\mu_k$.',
    question: 'What condition must hold for the bottom slab to break free and start moving across the floor?',
    options: [
      '$\\mu_k M_B g > \\mu_{\\text{floor}} M_S g$',
      '$\\mu_k M_B g > \\mu_{\\text{floor}} (M_B + M_S) g$',
      '$\\mu_k (M_B + M_S) g > \\mu_{\\text{floor}} M_S g$',
      '$\\mu_k > \\mu_{\\text{floor}}$',
    ],
    correctIndex: 1,
    hint: 'Compare the forward pull from the top block ($\\mu_k M_B g$) against the maximum floor static grip using the FULL floor normal force $N_{\\text{floor}} = (M_B + M_S)g$!',
    formulaUsed: 'f_{\\text{drive}} > f_{\\text{floor, max}} \\implies \\mu_k M_B g > \\mu_{\\text{floor}}(M_B + M_S)g',
    explanation:
      'The top interface uses $N_B = M_B g$, while the floor interface supports BOTH masses ($N_{\\text{floor}} = (M_B + M_S)g$).',
    trapNote:
      'Using $M_S g$ for the floor normal force underestimates the floor’s static grip.',
  },

  // =========================================================================
  // P7: NONLINEAR SPRINGS, INTEGRALS & LINEARIZATION (S061–S070)
  // =========================================================================
  {
    id: 'S061',
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    skillTag: 'IB Lab Linearization',
    prompt:
      'Experimental force–compression data follow $F(x) = A x^2$. You must linearize the data so the gradient directly equals $A$.',
    question: 'Which axes and gradient units are correct?',
    options: [
      'Plot $F$ vs. $x$; gradient $= A$ (units $\\text{N m}^{-1}$)',
      'Plot $F$ vs. $x^2$; gradient $= A$ (units $\\text{N m}^{-2}$)',
      'Plot $F^2$ vs. $x$; gradient $= A$ (units $\\text{N}^2\\text{ m}^{-1}$)',
      'Plot $F$ vs. $1/x^2$; gradient $= A$ (units $\\text{N m}^2$)',
    ],
    correctIndex: 1,
    hint: 'Match $F = A(x^2) + 0$ directly to $y = m X + c$, then check $[A] = [F]/[x^2]$.',
    formulaUsed: 'y = m X + c \\iff F = A(x^2) + 0, \\qquad [A] = \\frac{\\text{N}}{\\text{m}^2} = \\text{N m}^{-2}',
    explanation:
      'Setting $y = F$ and $X = x^2$ produces a straight line through the origin whose slope is $A$ in $\\text{N m}^{-2}$.',
    trapNote:
      'Do not assume spring constants always have Hooke’s-law units of $\\text{N m}^{-1}$—always deduce units from the power law!',
  },
  {
    id: 'S062',
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    skillTag: 'Quadratic Spring Work',
    prompt:
      'A nonlinear spring obeys $F(x) = A x^2$ and is compressed from equilibrium ($x = 0$) to maximum compression $x_m$.',
    question: 'Which power-rule area integral correctly computes the stored elastic work $W$?',
    options: [
      '$W = \\frac{1}{2} F(x_m)\\,x_m = \\frac{1}{2} A x_m^3$',
      '$W = F(x_m)\\,x_m = A x_m^3$',
      '$W = \\int_0^{x_m} A x^2\\,dx = \\frac{1}{3} A x_m^3$',
      '$W = \\left.\\frac{d}{dx}(Ax^2)\\right|_{x_m} = 2 A x_m$',
    ],
    correctIndex: 2,
    hint: 'Because $F(x) = Ax^2$ is a parabola (curved below a triangle!), integrate $\\int_0^{x_m} x^2\\,dx = \\frac{1}{3}x_m^3$.',
    formulaUsed: 'W = \\int_0^{x_m} F(x)\\,dx = \\int_0^{x_m} A x^2\\,dx = \\left[\\frac{1}{3}A x^3\\right]_0^{x_m} = \\frac{1}{3}A x_m^3',
    explanation:
      'The parabola $Ax^2$ bows downward beneath the straight diagonal line, so its area is $\\frac{1}{3}$ (not $\\frac{1}{2}$) of the bounding rectangle $F(x_m) x_m$.',
    trapNote:
      'Using $\\frac{1}{2} F x$ only works for linear Hooke’s-law springs ($F = kx$), never for $Ax^2$!',
  },
  {
    id: 'S063',
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    skillTag: 'Cubic Bumper Integral',
    prompt:
      'A heavy dock bumper obeys a cubic law $F(x) = B x^3$ and stops a cart of mass $m$ at compression $x_m$ on a frictionless floor.',
    question: 'Which setup correctly determines the cart’s pre-impact speed $v_0$?',
    options: [
      '$\\frac{1}{2} m v_0^2 = \\int_0^{x_m} B x^3\\,dx = \\frac{1}{4} B x_m^4$',
      '$\\frac{1}{2} m v_0^2 = \\frac{1}{3} B x_m^3$',
      '$\\frac{1}{2} m v_0^2 = \\frac{1}{2} B x_m^4$',
      '$\\frac{1}{2} m v_0^2 = 3 B x_m^2$',
    ],
    correctIndex: 0,
    hint: 'Apply the power rule $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$ with $n = 3$, then equate to $\\frac{1}{2}mv_0^2$.',
    formulaUsed: '\\frac{1}{2} m v_0^2 = \\int_0^{x_m} B x^3\\,dx = \\frac{1}{4} B x_m^4',
    explanation:
      'Raising the exponent from $3$ to $4$ and dividing by $4$ gives stored elastic energy $U = \\frac{1}{4}B x_m^4$.',
    trapNote:
      'Remember to increase the exponent AND divide by the new exponent ($4$), not differentiate ($3Bx^2$).',
  },
  {
    id: 'S064',
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    skillTag: 'Nonzero Integration Limits',
    prompt:
      'A progressive shock absorber resists compression with $F(x) = k x + A x^2$. You compress it from an already-compressed position $x_1$ to a deeper compression $x_2$.',
    question: 'Which definite integral setup gives the work $W$ required between $x_1$ and $x_2$?',
    options: [
      '$W = \\frac{1}{2}k(x_2 - x_1)^2 + \\frac{1}{3}A(x_2 - x_1)^3$',
      '$W = \\int_{x_1}^{x_2} (kx + Ax^2)\\,dx = \\left(\\frac{1}{2}k x_2^2 + \\frac{1}{3}A x_2^3\\right) - \\left(\\frac{1}{2}k x_1^2 + \\frac{1}{3}A x_1^3\\right)$',
      '$W = \\frac{1}{2}k x_2^2 + \\frac{1}{3}A x_2^3$',
      '$W = F(x_2)(x_2 - x_1)$',
    ],
    correctIndex: 1,
    hint: 'Evaluate the antiderivative $U(x) = \\frac{1}{2}kx^2 + \\frac{1}{3}Ax^3$ at $x_2$ and subtract $U(x_1)$—do NOT put $(x_2 - x_1)$ inside the powers!',
    formulaUsed: 'W = \\int_{x_1}^{x_2} (kx + Ax^2)\\,dx = \\left[\\frac{1}{2}kx^2 + \\frac{1}{3}Ax^3\\right]_{x_1}^{x_2}',
    explanation:
      'By the Fundamental Theorem of Calculus, $W = U(x_2) - U(x_1)$. Because $x_2^2 - x_1^2 \\neq (x_2 - x_1)^2$, plugging $\\Delta x$ into the powers gives the wrong answer!',
    trapNote:
      'Using $(x_2 - x_1)^2$ pretends the spring started uncompressed at $x_1$ instead of already pushing back!',
  },
  {
    id: 'S065',
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    skillTag: 'Cart Impact Speed Setup',
    prompt:
      'A cart of mass $m$ strikes a horizontal nonlinear spring ($F = Ax^2$) on a frictionless track and stops after compressing it by $x_{\\max}$.',
    question: 'Which algebraic isolation correctly solves for the cart’s initial speed $v_0$?',
    options: [
      '$\\frac{1}{2}mv_0^2 = \\frac{1}{3}Ax_{\\max}^3 \\implies v_0 = \\sqrt{\\frac{2 A x_{\\max}^3}{3 m}}$',
      '$\\frac{1}{2}mv_0^2 = \\frac{1}{3}Ax_{\\max}^3 \\implies v_0 = \\sqrt{\\frac{A x_{\\max}^3}{6 m}}$',
      '$\\frac{1}{2}mv_0^2 = A x_{\\max}^2 \\implies v_0 = \\sqrt{\\frac{2A}{m}}\\,x_{\\max}$',
      '$v_0 = \\frac{2 A x_{\\max}^3}{3 m}$',
    ],
    correctIndex: 0,
    hint: 'Multiply both sides of $\\frac{1}{2}mv_0^2 = \\frac{1}{3}Ax_{\\max}^3$ by $2$, divide by $m$, and take the square root.',
    formulaUsed: '\\frac{1}{2}m v_0^2 = \\frac{1}{3}A x_{\\max}^3 \\implies v_0^2 = \\frac{2 A x_{\\max}^3}{3 m} \\implies v_0 = \\sqrt{\\frac{2 A x_{\\max}^3}{3 m}}',
    explanation:
      'Multiplying $\\frac{1}{3}$ by $2$ puts $2$ in the numerator and $3$ in the denominator before taking the square root.',
    trapNote:
      'Dividing by $2$ instead of multiplying by $2$ mistakenly puts $6$ in the denominator.',
  },
  {
    id: 'S066',
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    skillTag: 'Nonlinear Scaling Ratio',
    prompt:
      'A cart hitting a nonlinear spring ($U = \\frac{1}{3}Ax^3$) at speed $v_0$ compresses it by $x_1$. The same cart now hits the spring at **double the speed** ($2v_0$).',
    question: 'Which proportionality setup finds the new maximum compression $x_2$?',
    options: [
      '$x_2 = 2 x_1$',
      '$x_2 = 4 x_1$',
      '$x^3 \\propto v_0^2 \\implies \\left(\\frac{x_2}{x_1}\\right)^3 = 2^2 = 4 \\implies x_2 = 4^{1/3} x_1$',
      '$x_2 = \\sqrt{2}\\,x_1$',
    ],
    correctIndex: 2,
    hint: 'Doubling $v_0$ quadruples kinetic energy ($v^2 \\to 4v^2$), which must equal $\\frac{1}{3}A x^3$!',
    formulaUsed: '\\frac{1}{3}A x^3 = \\frac{1}{2}m v_0^2 \\implies x^3 \\propto v_0^2 \\implies \\frac{x_2}{x_1} = \\left(\\frac{2v_0}{v_0}\\right)^{2/3} = 4^{1/3}',
    explanation:
      'Because $x$ is cubed while $v_0$ is squared, quadrupling kinetic energy only increases $x$ by $\\sqrt[3]{4} \\approx 1.59$ (the spring gets stiffer rapidly as it compresses!).',
    trapNote:
      'Linear springs give $x \\propto v_0$ (doubling $v_0$ doubles $x$); nonlinear $Ax^2$ springs stiffen faster so $x$ less than doubles.',
  },
  {
    id: 'S067',
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    skillTag: 'Nonlinear Spring + Friction',
    prompt:
      'A cart ($m$) hits a horizontal nonlinear spring ($F = Ax^2$) at speed $v_0$, but now the floor under the spring has kinetic friction $\\mu_k$. The cart stops at compression $x_{\\max}$.',
    question: 'Which energy conservation equation correctly includes BOTH spring storage AND friction loss?',
    options: [
      '$\\frac{1}{2}m v_0^2 = \\frac{1}{3}A x_{\\max}^3 - \\mu_k m g x_{\\max}$',
      '$\\frac{1}{2}m v_0^2 = \\frac{1}{3}A x_{\\max}^3 + \\mu_k m g x_{\\max}$',
      '$\\frac{1}{2}m v_0^2 = \\frac{1}{2}A x_{\\max}^2 + \\mu_k m g x_{\\max}$',
      '$\\frac{1}{2}m v_0^2 + \\mu_k m g x_{\\max} = \\frac{1}{3}A x_{\\max}^3$',
    ],
    correctIndex: 1,
    hint: 'Initial kinetic energy splits into TWO positive buckets: elastic energy stored in the spring PLUS thermal energy lost to friction!',
    formulaUsed: 'E_{k,\\text{initial}} = U_{\\text{spring}} + E_{\\text{thermal}} \\implies \\frac{1}{2}m v_0^2 = \\frac{1}{3}A x_{\\max}^3 + \\mu_k m g x_{\\max}',
    explanation:
      'Because friction steals energy as heat ($+\\mu_k mg x_{\\max}$ on the right side), less energy goes into $\\frac{1}{3}Ax_{\\max}^3$, making $x_{\\max}$ smaller than on a frictionless track.',
    trapNote:
      'Putting $-\\mu_k mg x_{\\max}$ on the right side would make friction INCREASE the compression!',
  },
  {
    id: 'S068',
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    skillTag: 'Force From Potential Energy',
    prompt:
      'A nonlinear elastic band has stored potential energy $U(x) = \\alpha x^4$ for stretch $x$.',
    question: 'Which calculus relation recovers the restoring force $F(x)$ exerted BY the band?',
    options: [
      '$F(x) = -\\frac{dU}{dx} = -4\\alpha x^3$',
      '$F(x) = \\int U(x)\\,dx = \\frac{1}{5}\\alpha x^5$',
      '$F(x) = \\frac{U(x)}{x} = \\alpha x^3$',
      '$F(x) = +4\\alpha x^3$',
    ],
    correctIndex: 0,
    hint: 'Since $U(x) = -\\int F(x)\\,dx$, how do you invert an integral to get force back?',
    formulaUsed: 'F(x) = -\\frac{dU}{dx} = -\\frac{d}{dx}(\\alpha x^4) = -4\\alpha x^3',
    explanation:
      'Conservative force is the negative derivative (negative slope) of potential energy; the minus sign shows the band pulls back toward $x = 0$.',
    trapNote:
      'Dividing $U/x$ gives average force, NOT instantaneous force $F(x) = -dU/dx$.',
  },
  {
    id: 'S069',
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.1'],
    skillTag: 'Pendulum Lab Linearization',
    prompt:
      'In an IB lab, you measure pendulum period $T$ for several lengths $\\ell$, governed by $T = 2\\pi\\sqrt{\\ell / g}$.',
    question: 'Which linearized plot gives a straight line through the origin whose gradient directly yields $g$?',
    options: [
      'Plot $T$ vs. $\\ell$; gradient $= \\frac{2\\pi}{g}$',
      'Plot $T^2$ vs. $\\ell$; gradient $= \\frac{4\\pi^2}{g}$',
      'Plot $T^2$ vs. $\\sqrt{\\ell}$; gradient $= \\frac{4\\pi^2}{g}$',
      'Plot $T$ vs. $\\ell^2$; gradient $= \\frac{4\\pi^2}{g}$',
    ],
    correctIndex: 1,
    hint: 'Square both sides of $T = 2\\pi\\sqrt{\\ell / g}$ to remove the square root!',
    formulaUsed: 'T^2 = \\left(\\frac{4\\pi^2}{g}\\right)\\ell \\quad \\Longleftrightarrow \\quad y = m X + 0',
    explanation:
      'Squaring gives $T^2 = \\frac{4\\pi^2}{g}\\ell$, so plotting $T^2$ on the y-axis vs. $\\ell$ on the x-axis produces slope $m = 4\\pi^2/g \\implies g = 4\\pi^2/m$.',
    trapNote:
      'Don’t forget to square $2\\pi$ into $4\\pi^2$ when squaring both sides!',
  },
  {
    id: 'S070',
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    skillTag: 'Fractional Power Integral',
    prompt:
      'A softening foam pad resists compression with a square-root force law $F(x) = c\\,x^{1/2}$ from $x = 0$ to $x_m$.',
    question: 'Which power-rule work integral gives the energy absorbed by the foam pad?',
    options: [
      '$W = \\int_0^{x_m} c\\,x^{1/2}\\,dx = \\frac{2}{3} c\\,x_m^{3/2}$',
      '$W = \\frac{1}{2} c\\,x_m^{3/2}$',
      '$W = \\frac{1}{2} c\\,x_m^{-1/2}$',
      '$W = \\frac{3}{2} c\\,x_m^{3/2}$',
    ],
    correctIndex: 0,
    hint: 'Apply $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$ with $n = \\frac{1}{2}$ (note $\\frac{1}{3/2} = \\frac{2}{3}$!).',
    formulaUsed: 'W = \\int_0^{x_m} c\\,x^{1/2}\\,dx = c\\left[\\frac{x^{3/2}}{3/2}\\right]_0^{x_m} = \\frac{2}{3} c\\,x_m^{3/2}',
    explanation:
      'Because $x^{1/2}$ arches UPWARD above a triangle, its area is $\\frac{2}{3}$ (larger than $\\frac{1}{2}$) of the bounding rectangle $c x_m^{1/2}\\cdot x_m$.',
    trapNote:
      'Dividing by $3/2$ equals multiplying by $2/3$, not $3/2$.',
  },

  // =========================================================================
  // P8: RAMP TO TABLE EDGE PROJECTILE (S071–S080)
  // =========================================================================
  {
    id: 'S071',
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.2'],
    skillTag: 'Frictionless Ramp Force',
    prompt:
      'A block of mass $M$ slides without friction or rotation down a ramp inclined at angle $\\theta$ to the horizontal.',
    question: 'Which Newton’s 2nd Law setup along the ramp gives its acceleration $a$?',
    options: [
      '$M g\\cos\\theta = M a \\implies a = g\\cos\\theta$',
      '$M g\\sin\\theta = M a \\implies a = g\\sin\\theta$',
      '$M g\\tan\\theta = M a \\implies a = g\\tan\\theta$',
      '$M g = M a \\implies a = g$',
    ],
    correctIndex: 1,
    hint: 'Sanity-check at $\\theta = 0^\\circ$ (flat table): acceleration must be $0$, and $\\sin 0^\\circ = 0$!',
    formulaUsed: 'F_{\\text{net},\\parallel} = M g\\sin\\theta = M a \\implies a = g\\sin\\theta',
    explanation:
      'Weight resolves into $Mg\\sin\\theta$ parallel to the incline and $Mg\\cos\\theta$ perpendicular to the incline (canceled by normal force $N$).',
    trapNote:
      'Always test $\\theta = 0^\\circ$ to catch sine/cosine swaps immediately!',
  },
  {
    id: 'S072',
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.3'],
    skillTag: 'Zero-SUVAT Ramp Speed',
    prompt:
      'An object of mass $M$ slides from rest down a frictionless ramp of length $L$ inclined at angle $\\theta$ (ignoring rotation).',
    question: 'Which Conservation of Energy setup directly yields its speed $v$ at the bottom?',
    options: [
      '$M g L = \\frac{1}{2}M v^2$',
      '$M g(L\\cos\\theta) = \\frac{1}{2}M v^2$',
      '$M g(L\\sin\\theta) = \\frac{1}{2}M v^2$',
      '$M g(L\\tan\\theta) = \\frac{1}{2}M v^2$',
    ],
    correctIndex: 2,
    hint: 'Gravitational potential energy depends on the VERTICAL height drop $h$, which is the side OPPOSITE angle $\\theta$ in the ramp right triangle.',
    formulaUsed: 'E_{p,\\text{top}} = E_{k,\\text{bottom}} \\implies M g(L\\sin\\theta) = \\frac{1}{2}M v^2 \\implies v = \\sqrt{2gL\\sin\\theta}',
    explanation:
      'Vertical drop is $h = L\\sin\\theta$; equating $Mgh = \\frac{1}{2}Mv^2$ cancels $M$ and gives $v = \\sqrt{2gL\\sin\\theta}$ without using kinematics.',
    trapNote:
      'Using ramp length $L$ instead of vertical height $L\\sin\\theta$ overestimates gravitational potential energy.',
  },
  {
    id: 'S073',
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.2'],
    skillTag: 'Rough Ramp Dynamics',
    prompt:
      'A block of mass $m$ slides down a **rough** ramp of angle $\\theta$ with kinetic friction coefficient $\\mu_k$.',
    question: 'Which Newton’s 2nd Law setup gives its acceleration $a$ down the ramp?',
    options: [
      '$m g\\sin\\theta - \\mu_k m g = m a$',
      '$m g\\sin\\theta - \\mu_k m g\\cos\\theta = m a$',
      '$m g\\cos\\theta - \\mu_k m g\\sin\\theta = m a$',
      '$m g\\sin\\theta + \\mu_k m g\\cos\\theta = m a$',
    ],
    correctIndex: 1,
    hint: 'On an incline, normal force is $N = mg\\cos\\theta$ (not $mg$!), and kinetic friction points UP the ramp opposing the slide.',
    formulaUsed: 'N = mg\\cos\\theta, \\quad f_k = \\mu_k N \\implies mg\\sin\\theta - \\mu_k mg\\cos\\theta = ma',
    explanation:
      'Subtracting up-ramp friction $\\mu_k mg\\cos\\theta$ from down-ramp weight $mg\\sin\\theta$ and canceling $m$ gives $a = g(\\sin\\theta - \\mu_k\\cos\\theta)$.',
    trapNote:
      'Writing $f_k = \\mu_k mg$ forgets that the ramp tilts the normal force to $mg\\cos\\theta$.',
  },
  {
    id: 'S074',
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.3'],
    skillTag: 'Rough Ramp Work–Energy',
    prompt:
      'A block ($m$) starts from rest and slides distance $L$ down a rough ramp (angle $\\theta$, kinetic friction $\\mu_k$).',
    question: 'Which Work–Energy setup gives its speed $v$ at the bottom without using SUVAT?',
    options: [
      '$m g(L\\sin\\theta) - (\\mu_k m g\\cos\\theta)L = \\frac{1}{2}m v^2$',
      '$m g(L\\sin\\theta) + (\\mu_k m g\\cos\\theta)L = \\frac{1}{2}m v^2$',
      '$m g(L\\sin\\theta) - (\\mu_k m g\\cos\\theta)(L\\sin\\theta) = \\frac{1}{2}m v^2$',
      '$m g L - \\mu_k m g L = \\frac{1}{2}m v^2$',
    ],
    correctIndex: 0,
    hint: 'Gravity acts over vertical drop $L\\sin\\theta$, while friction acts along the FULL ramp path length $L$!',
    formulaUsed: 'W_{\\text{gravity}} + W_{\\text{friction}} = \\Delta E_k \\implies mg(L\\sin\\theta) - (\\mu_k mg\\cos\\theta)L = \\frac{1}{2}mv^2',
    explanation:
      'Gravity releases $mg(L\\sin\\theta)$ of potential energy, friction dissipates $f_k L = (\\mu_k mg\\cos\\theta)L$ along the slope, and the remainder becomes $\\frac{1}{2}mv^2$.',
    trapNote:
      'Do not multiply friction by $L\\sin\\theta$—friction opposes motion over the entire ramp length $L$.',
  },
  {
    id: 'S075',
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.1'],
    skillTag: 'Zero-SUVAT Drop Integral',
    prompt:
      'An object leaves a horizontal tabletop of height $H$ at horizontal speed $v$ (so initial vertical velocity $v_y(0) = 0$).',
    question: 'Which first-principles calculus / graph-area setup derives the fall time $t$?',
    options: [
      '$v_y(t) = \\int_0^t g\\,d\\tau = gt \\implies H = \\int_0^t g\\tau\\,d\\tau = \\frac{1}{2}gt^2$',
      '$H = \\int_0^t v\\,d\\tau = v t$',
      '$H = g t$',
      '$\\frac{1}{2} m v^2 = m g H \\implies t = \\frac{H}{v}$',
    ],
    correctIndex: 0,
    hint: 'Integrate vertical acceleration $a_y = g$ once to get $v_y(\\tau) = g\\tau$, then take the area of the $v_y$–$t$ triangle!',
    formulaUsed: 'v_y(t) = \\int_0^t g\\,d\\tau = gt, \\qquad H = \\int_0^t v_y(\\tau)\\,d\\tau = \\frac{1}{2}gt^2 \\implies t = \\sqrt{\\frac{2H}{g}}',
    explanation:
      'Vertical motion is completely independent of horizontal speed $v$; the area under $v_y(\\tau) = g\\tau$ from $0$ to $t$ is the triangle area $\\frac{1}{2}(t)(gt) = \\frac{1}{2}gt^2$.',
    trapNote:
      'Horizontal launch speed $v$ has ZERO effect on how long it takes to fall height $H$.',
  },
  {
    id: 'S076',
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.1', 'A.3'],
    skillTag: 'Gravity-Free Range Check',
    prompt:
      'Combining ramp exit speed $v = \\sqrt{2gL\\sin\\theta}$ with vertical fall time $t = \\sqrt{2H/g}$ gives landing distance $x = v\\,t$.',
    question: 'Which combined setup simplifies $x$ and reveals what happens if the experiment is moved to the Moon ($g_{\\text{Moon}} = g/6$)?',
    options: [
      '$x = \\sqrt{2gL\\sin\\theta}\\cdot\\sqrt{\\frac{2H}{g}} = 2\\sqrt{HL\\sin\\theta}$ ($g$ cancels—identical on the Moon!)',
      '$x = \\frac{2\\sqrt{HL\\sin\\theta}}{g}$ (6× farther on the Moon)',
      '$x = 2g\\sqrt{HL\\sin\\theta}$ (6× closer on the Moon)',
      '$x = \\sqrt{\\frac{HL\\sin\\theta}{g}}$ ($\\sqrt{6}$× farther on the Moon)',
    ],
    correctIndex: 0,
    hint: 'Put both square roots together: $g$ is in the numerator of $v$ and the denominator of $t$!',
    formulaUsed: 'x = v\\,t = \\sqrt{2gL\\sin\\theta}\\cdot\\sqrt{\\frac{2H}{g}} = \\sqrt{4HL\\sin\\theta} = 2\\sqrt{HL\\sin\\theta}',
    explanation:
      'Lower Moon gravity slows the ramp exit speed by $1/\\sqrt{6}$ but extends fall time by $\\sqrt{6}$, canceling out identically!',
    trapNote:
      'Students often guess objects fly farther on the Moon without checking that the ramp launch speed ALSO shrinks with $\\sqrt{g}$.',
  },
  {
    id: 'S077',
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.3'],
    skillTag: 'Sliding UP a Rough Ramp',
    prompt:
      'A block ($m$) is launched **UP** a rough incline (angle $\\theta$, kinetic friction $\\mu_k$) with initial speed $v_0$ and stops after sliding distance $L$ up the slope.',
    question: 'Which Work–Energy setup solves for the stopping distance $L$ along the slope?',
    options: [
      '$\\frac{1}{2}m v_0^2 = m g(L\\sin\\theta) - (\\mu_k m g\\cos\\theta)L$',
      '$\\frac{1}{2}m v_0^2 = m g(L\\sin\\theta) + (\\mu_k m g\\cos\\theta)L$',
      '$\\frac{1}{2}m v_0^2 = m g(L\\sin\\theta)$',
      '$\\frac{1}{2}m v_0^2 = (\\mu_k m g\\cos\\theta)L$',
    ],
    correctIndex: 1,
    hint: 'Going UP the slope, BOTH gravity AND friction oppose motion—so initial kinetic energy splits into height gained PLUS heat lost!',
    formulaUsed: 'E_{k,\\text{initial}} = \\Delta E_p + E_{\\text{thermal}} \\implies \\frac{1}{2}m v_0^2 = m g L\\sin\\theta + \\mu_k m g L\\cos\\theta',
    explanation:
      'Moving upward reverses kinetic friction to point DOWN the slope (same direction as $mg\\sin\\theta$), so BOTH terms add together to stop the block sooner.',
    trapNote:
      'Copying the minus sign from the downhill equation wrongly predicts that friction helps push the block farther uphill!',
  },
  {
    id: 'S078',
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.1'],
    skillTag: 'Angled Launch Off Cliff',
    prompt:
      'Instead of horizontal, a ball is launched at speed $v$ at angle $\\alpha$ **above** the horizontal from a cliff of height $H$ above the sea (taking **upward as positive**, $y(0) = 0$, sea at $y = -H$).',
    question: 'Which vertical integration setup gives the time $t$ when the ball hits the sea?',
    options: [
      '$-H = \\int_0^t (v\\sin\\alpha - g\\tau)\\,d\\tau = (v\\sin\\alpha)t - \\frac{1}{2}gt^2$',
      '$+H = (v\\sin\\alpha)t + \\frac{1}{2}gt^2$',
      '$-H = (v\\cos\\alpha)t - \\frac{1}{2}gt^2$',
      '$0 = (v\\sin\\alpha)t - \\frac{1}{2}gt^2$',
    ],
    correctIndex: 0,
    hint: 'Initial upward velocity is $+v\\sin\\alpha$, acceleration is $-g$, and final vertical displacement is $-H$ (below launch level)!',
    formulaUsed: 'v_y(\\tau) = v\\sin\\alpha - g\\tau \\implies \\Delta y = -H = \\int_0^t (v\\sin\\alpha - g\\tau)\\,d\\tau = (v\\sin\\alpha)t - \\frac{1}{2}gt^2',
    explanation:
      'With upward positive, launch velocity is $+v\\sin\\alpha$, gravity pulls down ($-g$), and landing $H$ meters lower puts $\\Delta y = -H$.',
    trapNote:
      'Writing $+H$ instead of $-H$ solves for when the ball reaches height $H$ ABOVE the cliff instead of the sea below!',
  },
  {
    id: 'S079',
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.3'],
    skillTag: 'Rolling Hoop Derivative',
    prompt:
      'For a thin hoop ($I = MR^2$) rolling without slipping down a ramp of angle $\\theta$, energy conservation after distance $s$ gives $M g(s\\sin\\theta) = \\frac{1}{2}Mv^2 + \\frac{1}{2}(MR^2)(v/R)^2 = Mv^2$.',
    question: 'Which gentle calculus step extracts the hoop’s acceleration $a = \\frac{dv}{dt}$ directly from $v^2 = (g\\sin\\theta)s$?',
    options: [
      'Differentiate both sides with respect to $t$: $2v\\frac{dv}{dt} = (g\\sin\\theta)\\frac{ds}{dt} \\implies 2va = (g\\sin\\theta)v \\implies a = \\frac{1}{2}g\\sin\\theta$',
      'Divide by $s$: $a = g\\sin\\theta$',
      'Integrate both sides: $a = 2g\\sin\\theta$',
      'Set $v = 0 \\implies a = 0$',
    ],
    correctIndex: 0,
    hint: 'Apply the chain rule $\\frac{d}{dt}(v^2) = 2v\\frac{dv}{dt} = 2va$ and recall $\\frac{ds}{dt} = v$!',
    formulaUsed: '\\frac{d}{dt}\\bigl(v^2\\bigr) = \\frac{d}{dt}\\bigl(g\\sin\\theta\\cdot s\\bigr) \\implies 2v\\,a = (g\\sin\\theta)\\,v \\implies a = \\frac{1}{2}g\\sin\\theta',
    explanation:
      'Differentiating energy with respect to time cancels $v$ from both sides and immediately yields $a = \\frac{1}{2}g\\sin\\theta$—half the sliding acceleration!',
    trapNote:
      'Forgetting the factor of $2$ from $\\frac{d}{dt}(v^2) = 2v\\,dv/dt$ misses the $\\frac{1}{2}$ factor.',
  },
  {
    id: 'S080',
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.2'],
    skillTag: 'Static Incline Threshold',
    prompt:
      'A block of mass $m$ rests motionless on a ramp tilted at angle $\\theta$ with static friction coefficient $\\mu_s$.',
    question: 'Which equilibrium threshold setup gives the minimum $\\mu_s$ needed to prevent the block from sliding?',
    options: [
      '$m g\\sin\\theta \\le \\mu_s m g\\cos\\theta \\implies \\mu_s \\ge \\tan\\theta$',
      '$m g\\cos\\theta \\le \\mu_s m g\\sin\\theta \\implies \\mu_s \\ge \\cot\\theta$',
      '$m g\\sin\\theta \\le \\mu_s m g \\implies \\mu_s \\ge \\sin\\theta$',
      '$m g\\sin\\theta = m a$',
    ],
    correctIndex: 0,
    hint: 'Down-ramp gravity $mg\\sin\\theta$ cannot exceed maximum static grip $f_{s,\\max} = \\mu_s N = \\mu_s mg\\cos\\theta$.',
    formulaUsed: 'mg\\sin\\theta \\le f_{s,\\max} = \\mu_s mg\\cos\\theta \\implies \\mu_s \\ge \\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta',
    explanation:
      'Mass $m$ and $g$ cancel out cleanly, leaving the classic critical tilt angle condition $\\mu_s = \\tan\\theta_c$.',
    trapNote:
      'Using $N = mg$ gives $\\mu_s \\ge \\sin\\theta$, which wrongly predicts $\\mu_s = 1$ could hold a block on a $90^\\circ$ vertical wall!',
  },

  // =========================================================================
  // P9: ANGLED PULL/PUSH, LIFTOFF & MOTION GRAPHS (S081–S090)
  // =========================================================================
  {
    id: 'S081',
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.2'],
    skillTag: 'Upward Pull Normal Force',
    prompt:
      'A block of mass $m$ is pulled along a rough horizontal floor by a rope force $F_1$ angled at $\\theta$ **above** the horizontal without lifting off.',
    question: 'Which vertical equilibrium setup correctly gives the normal force $N$?',
    options: [
      '$N = mg$',
      '$N + F_1\\sin\\theta = mg \\implies N = mg - F_1\\sin\\theta$',
      '$N = mg + F_1\\sin\\theta$',
      '$N + F_1\\cos\\theta = mg \\implies N = mg - F_1\\cos\\theta$',
    ],
    correctIndex: 1,
    hint: 'The rope’s vertical component $F_1\\sin\\theta$ helps lift the block UPWARD alongside normal force $N$.',
    formulaUsed: '\\sum F_y = 0 \\implies N + F_1\\sin\\theta - mg = 0 \\implies N = mg - F_1\\sin\\theta',
    explanation:
      'Pulling upward offloads part of the weight from the floor, reducing $N$ below $mg$ (which also reduces kinetic friction $f_k = \\mu_k N$).',
    trapNote:
      'Assuming $N = mg$ whenever a floor is flat fails the moment any applied force has a vertical component!',
  },
  {
    id: 'S082',
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.2'],
    skillTag: 'Downward Push Sign Flip',
    prompt:
      'Instead of pulling upward, a student **pushes downward** on a crate of mass $m$ with force $F$ directed at angle $\\theta$ **below** the horizontal.',
    question: 'Which vertical equilibrium setup gives the normal force $N$ exerted by the floor?',
    options: [
      '$N = mg - F\\sin\\theta$',
      '$N = mg + F\\sin\\theta$',
      '$N = mg + F\\cos\\theta$',
      '$N = mg$',
    ],
    correctIndex: 1,
    hint: 'Pushing downward presses the crate HARDER into the floor—so the floor must support BOTH $mg$ AND $F\\sin\\theta$!',
    formulaUsed: '\\sum F_y = 0 \\implies N - mg - F\\sin\\theta = 0 \\implies N = mg + F\\sin\\theta',
    explanation:
      'The downward component $F\\sin\\theta$ adds to weight $mg$, increasing $N$ and friction—and making liftoff ($N = 0$) impossible.',
    trapNote:
      'Never copy $N = mg - F\\sin\\theta$ without checking whether the force vector points above or below the horizontal!',
  },
  {
    id: 'S083',
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.2'],
    skillTag: 'Coupled Friction Dynamics',
    prompt:
      'A block ($m$) accelerates horizontally at $a_1$ across a rough floor ($\\mu_k$) while pulled by $F_1$ at angle $\\theta$ above the horizontal.',
    question: 'Which complete horizontal Newton’s 2nd Law equation solves for $\\mu_k$?',
    options: [
      '$F_1\\cos\\theta - \\mu_k mg = m a_1$',
      '$F_1\\cos\\theta - \\mu_k(mg - F_1\\sin\\theta) = m a_1$',
      '$F_1 - \\mu_k(mg - F_1\\sin\\theta) = m a_1$',
      '$F_1\\sin\\theta - \\mu_k(mg - F_1\\cos\\theta) = m a_1$',
    ],
    correctIndex: 1,
    hint: 'Put the horizontal pull component ($F_1\\cos\\theta$) minus friction $\\mu_k N$ (with $N = mg - F_1\\sin\\theta$) equal to $ma_1$.',
    formulaUsed: 'F_1\\cos\\theta - \\mu_k(mg - F_1\\sin\\theta) = m a_1 \\implies \\mu_k = \\frac{F_1\\cos\\theta - m a_1}{mg - F_1\\sin\\theta}',
    explanation:
      'Both the forward driving force ($F_1\\cos\\theta$) and the reduced friction ($\\mu_k(mg - F_1\\sin\\theta)$) depend on angle $\\theta$.',
    trapNote:
      'Using $\\mu_k mg$ forgets that the upward pull reduces $N$, while using full $F_1$ forgets to take the horizontal component.',
  },
  {
    id: 'S084',
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.2'],
    skillTag: 'Liftoff Threshold Force',
    prompt:
      'As the upward angled pull $F$ at angle $\\theta$ increases, the block of mass $m$ eventually loses contact with the floor.',
    question: 'Which condition defines the exact liftoff force $F_{\\max}$?',
    options: [
      '$f_k = mg \\implies F_{\\max} = \\frac{mg}{\\mu_k}$',
      '$N = 0 \\implies mg - F_{\\max}\\sin\\theta = 0 \\implies F_{\\max} = \\frac{mg}{\\sin\\theta}$',
      '$N = mg \\implies F_{\\max}\\sin\\theta = 0$',
      '$F_{\\max}\\cos\\theta = mg \\implies F_{\\max} = \\frac{mg}{\\cos\\theta}$',
    ],
    correctIndex: 1,
    hint: 'Losing contact with the floor means the floor pushes up with ZERO normal force ($N = 0$).',
    formulaUsed: 'N = mg - F_{\\max}\\sin\\theta = 0 \\implies F_{\\max} = \\frac{mg}{\\sin\\theta}',
    explanation:
      'The instant the upward component $F_{\\max}\\sin\\theta$ equals full weight $mg$, the floor no longer needs to push up ($N = 0$).',
    trapNote:
      'Notice $F_{\\max}$ does NOT depend on $\\mu_k$—it is purely a vertical force balance.',
  },
  {
    id: 'S085',
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.2'],
    skillTag: 'Max Accel at Liftoff',
    prompt:
      'At the exact threshold of liftoff ($N = 0$, $F_{\\max} = mg/\\sin\\theta$), you want the greatest horizontal acceleration $a_{\\max}$ the block can have while barely touching the floor.',
    question: 'Which horizontal setup correctly gives $a_{\\max}$?',
    options: [
      '$f_k = \\mu_k(0) = 0 \\implies m a_{\\max} = F_{\\max}\\cos\\theta = mg\\cot\\theta$',
      '$m a_{\\max} = F_{\\max}\\cos\\theta - \\mu_k mg$',
      '$m a_{\\max} = F_{\\max} = \\frac{mg}{\\sin\\theta}$',
      '$m a_{\\max} = mg\\tan\\theta$',
    ],
    correctIndex: 0,
    hint: 'Since $N = 0$ at liftoff, what happens to kinetic friction $f_k = \\mu_k N$?!',
    formulaUsed: 'N = 0 \\implies f_k = 0 \\implies m a_{\\max} = \\left(\\frac{mg}{\\sin\\theta}\\right)\\cos\\theta \\implies a_{\\max} = g\\cot\\theta',
    explanation:
      'At liftoff, $N = 0$ kills friction completely, leaving only the horizontal component $\\left(\\frac{mg}{\\sin\\theta}\\right)\\cos\\theta = mg\\cot\\theta$.',
    trapNote:
      'Keeping a friction term at liftoff is contradictory because friction cannot exist when $N = 0$!',
  },
  {
    id: 'S086',
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.2'],
    skillTag: 'Optimal Pull Angle (Calculus)',
    prompt:
      'Pulling a sled at constant velocity ($a = 0$) at angle $\\theta$ requires force $F(\\theta) = \\frac{\\mu_k mg}{\\cos\\theta + \\mu_k\\sin\\theta}$.',
    question: 'Which calculus condition finds the optimal angle $\\theta^*$ that **minimizes** the required pull force $F$?',
    options: [
      'Maximize denominator $D(\\theta) = \\cos\\theta + \\mu_k\\sin\\theta$: $\\frac{dD}{d\\theta} = -\\sin\\theta + \\mu_k\\cos\\theta = 0 \\implies \\tan\\theta^* = \\mu_k$',
      'Set $\\theta^* = 0^\\circ$ (always best to pull strictly horizontally)',
      'Set $N = 0 \\implies \\sin\\theta^* = \\mu_k$',
      'Set $\\cos\\theta^* = \\mu_k$',
    ],
    correctIndex: 0,
    hint: 'To minimize a fraction with a constant numerator, MAXIMIZE its denominator by setting its derivative with respect to $\\theta$ equal to zero!',
    formulaUsed: '\\frac{d}{d\\theta}(\\cos\\theta + \\mu_k\\sin\\theta) = 0 \\implies -\\sin\\theta^* + \\mu_k\\cos\\theta^* = 0 \\implies \\tan\\theta^* = \\mu_k',
    explanation:
      'A slight upward angle trades a tiny drop in horizontal pull for a bigger drop in friction, minimizing effort precisely at $\\tan\\theta^* = \\mu_k$.',
    trapNote:
      'Pulling strictly horizontally ($\\theta = 0^\\circ$) is only optimal on a FRICTIONLESS floor ($\\mu_k = 0$).',
  },
  {
    id: 'S087',
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.1'],
    skillTag: 'Zero-SUVAT Motion Graphs',
    prompt:
      'A block starts from rest ($v(0) = 0$) at $x(0) = 0$ and moves with constant horizontal acceleration $a_1$.',
    question: 'Which first-principles integration setup derives BOTH $v(t)$ and $x(t)$ for sketching their graphs?',
    options: [
      '$v(t) = \\int_0^t a_1\\,d\\tau = a_1 t \\quad\\text{and}\\quad x(t) = \\int_0^t a_1\\tau\\,d\\tau = \\frac{1}{2}a_1 t^2$',
      '$v(t) = \\frac{da_1}{dt} = 0 \\quad\\text{and}\\quad x(t) = a_1 t$',
      '$v(t) = a_1 t^2 \\quad\\text{and}\\quad x(t) = a_1 t$',
      '$v(t) = \\frac{1}{2}a_1 t^2 \\quad\\text{and}\\quad x(t) = a_1 t$',
    ],
    correctIndex: 0,
    hint: 'Velocity is the integral (area) of $a(t)$, and position is the integral (area) of $v(t)$!',
    formulaUsed: 'v(t) = \\int_0^t a_1\\,d\\tau = a_1 t, \\qquad x(t) = \\int_0^t v(\\tau)\\,d\\tau = \\frac{1}{2}a_1 t^2',
    explanation:
      'Area under the constant $a_1$ rectangle gives linear $v(t) = a_1 t$; area under the $v(t)$ triangle gives parabolic $x(t) = \\frac{1}{2}a_1 t^2$ with zero initial slope.',
    trapNote:
      'Check the gradient of your $x(t)$ sketch at $t = 0$: because $v(0) = 0$, the parabola MUST start horizontally flat!',
  },
  {
    id: 'S088',
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.1', 'A.2'],
    skillTag: 'Impulse + Graph Area',
    prompt:
      'A sled of mass $m$ starts from rest under a constant net horizontal force $F_{\\text{net}}$ for time $T$.',
    question: 'Which Zero-SUVAT pair finds final speed $v(T)$ AND distance traveled $s$ using Impulse–Momentum + $v$–$t$ area?',
    options: [
      '$F_{\\text{net}} T = m v(T) \\quad\\text{and}\\quad s = \\text{Area}_{\\triangle} = \\frac{1}{2}\\,T\\,v(T)$',
      '$F_{\\text{net}} T = m v(T) \\quad\\text{and}\\quad s = T\\,v(T)$',
      '$F_{\\text{net}} T = \\frac{1}{2}m v(T)^2 \\quad\\text{and}\\quad s = \\frac{1}{2}T v(T)$',
      '$F_{\\text{net}} = m v(T) \\quad\\text{and}\\quad s = v(T)/T$',
    ],
    correctIndex: 0,
    hint: 'Impulse $F_{\\text{net}}T = \\Delta p = mv$ gives final speed $v(T)$, and because $v(t)$ rises linearly from $0$ to $v(T)$, the displacement is the triangle area $\\frac{1}{2} T v(T)$!',
    formulaUsed: 'J = F_{\\text{net}} T = m v(T), \\qquad s = \\int_0^T v(t)\\,dt = \\frac{1}{2}\\,T\\,v(T)',
    explanation:
      'Combining Impulse–Momentum with the geometric triangle area under $v(t)$ solves any constant-force time problem with zero memorized kinematics!',
    trapNote:
      'Multiplying $T\\,v(T)$ treats speed as constant at its final value—double the true distance!',
  },
  {
    id: 'S089',
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.3'],
    skillTag: 'Work of Angled Pull',
    prompt:
      'A student pulls a heavy suitcase horizontally across distance $d$ using a constant handle tension $F$ angled at $\\theta$ above the floor.',
    question: 'Which setup correctly computes the work $W_F$ done by the student’s pulling force?',
    options: [
      '$W_F = F d$',
      '$W_F = F d \\cos\\theta$',
      '$W_F = F d \\sin\\theta$',
      '$W_F = (F\\cos\\theta + F\\sin\\theta) d$',
    ],
    correctIndex: 1,
    hint: 'Only the component of force PARALLEL to the horizontal displacement does work!',
    formulaUsed: 'W = F s \\cos\\theta = (F\\cos\\theta)\\,d',
    explanation:
      'The vertical pull component $F\\sin\\theta$ is perpendicular to the horizontal floor displacement ($\\cos 90^\\circ = 0$), so it does zero work.',
    trapNote:
      'Never add $F\\sin\\theta \\cdot d$—perpendicular force components never do mechanical work.',
  },
  {
    id: 'S090',
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.2'],
    skillTag: 'Static vs Kinetic Start',
    prompt:
      'A crate ($m$) sits at rest on a rough horizontal floor with static coefficient $\\mu_s$ and kinetic coefficient $\\mu_k$ ($\\mu_s > \\mu_k$). You pull horizontally with force $F$.',
    question: 'Which pair gives (1) the minimum force to GET IT MOVING and (2) its initial acceleration the instant it breaks free?',
    options: [
      '(1) $F_{\\text{start}} = \\mu_s mg$; (2) $a = \\frac{\\mu_s mg - \\mu_k mg}{m} = (\\mu_s - \\mu_k)g$',
      '(1) $F_{\\text{start}} = \\mu_k mg$; (2) $a = 0$',
      '(1) $F_{\\text{start}} = \\mu_s mg$; (2) $a = 0$',
      '(1) $F_{\\text{start}} = (\\mu_s + \\mu_k)mg$; (2) $a = \\mu_k g$',
    ],
    correctIndex: 0,
    hint: 'To start moving you must overcome $\\mu_s mg$, and the instant it slips friction drops suddenly to $\\mu_k mg$!',
    formulaUsed: 'F_{\\text{start}} = \\mu_s mg, \\qquad m a = F_{\\text{start}} - f_k = (\\mu_s - \\mu_k)mg',
    explanation:
      'Because $\\mu_k < \\mu_s$, holding the breakaway force $\\mu_s mg$ constant immediately produces a sudden forward jerk $a = (\\mu_s - \\mu_k)g > 0$.',
    trapNote:
      'Thinking $a = 0$ right after breakaway forgets that friction drops from static to kinetic once sliding starts.',
  },

  // =========================================================================
  // P10: CIRCULAR ORBITS, KEPLER, ENERGY & ELLIPSES (S091–S100)
  // =========================================================================
  {
    id: 'S091',
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['A.2', 'D.1'],
    skillTag: 'Orbit Radius from v & T',
    prompt:
      'A spacecraft orbits Mars in a circular orbit with known orbital speed $v$ and known period $T$ (in seconds).',
    question: 'Which setup immediately calculates the orbital radius $r$?',
    options: [
      '$v = \\frac{2\\pi r}{T} \\implies r = \\frac{v T}{2\\pi}$',
      '$v = \\frac{\\pi r^2}{T} \\implies r = \\sqrt{\\frac{v T}{\\pi}}$',
      '$r = \\frac{2\\pi v}{T}$',
      '$r = v T$',
    ],
    correctIndex: 0,
    hint: 'In one full period $T$, the spacecraft travels one circular circumference $2\\pi r$.',
    formulaUsed: 'v = \\frac{\\text{circumference}}{\\text{period}} = \\frac{2\\pi r}{T} \\implies r = \\frac{v T}{2\\pi}',
    explanation:
      'Remember to convert $T$ from minutes/hours into seconds before computing $r = vT/(2\\pi)$.',
    trapNote:
      'Do not use circle area $\\pi r^2$ instead of circumference $2\\pi r$.',
  },
  {
    id: 'S092',
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['A.2', 'D.1'],
    skillTag: 'Weighing a Planet',
    prompt:
      'You know the circular orbital speed $v$ and orbital radius $r$ of a satellite of mass $m$ orbiting a planet of unknown mass $M$.',
    question: 'Which setup isolates the planet’s mass $M$?',
    options: [
      '$\\frac{G M m}{r^2} = \\frac{m v^2}{r} \\implies M = \\frac{v^2 r}{G}$',
      '$\\frac{G M m}{r} = \\frac{1}{2} m v^2 \\implies M = \\frac{v^2 r}{2 G}$',
      '$\\frac{G M m}{r^2} = m g \\implies M = \\frac{g r^2}{G}$',
      '$\\frac{G M m}{r^2} = \\frac{M v^2}{r} \\implies m = \\frac{v^2 r}{G}$',
    ],
    correctIndex: 0,
    hint: 'Set universal gravitational force equal to the satellite’s centripetal force ($F_g = F_c$).',
    formulaUsed: '\\frac{G M m}{r^2} = \\frac{m v^2}{r} \\implies M = \\frac{v^2 r}{G}',
    explanation:
      'The satellite mass $m$ cancels completely—meaning orbital motion weighs the CENTRAL planet $M$, not the orbiting satellite!',
    trapNote:
      'Setting $GMm/r = \\frac{1}{2}mv^2$ mistakenly uses escape-velocity energy instead of circular orbit force balance (off by a factor of 2!).',
  },
  {
    id: 'S093',
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['D.1'],
    skillTag: 'Deriving Kepler’s 3rd Law',
    prompt:
      'A geostationary satellite orbits Earth (mass $M_E$) with known period $T = 24\\text{ h} = 86\\,400\\text{ s}$, and its speed $v$ is NOT given.',
    question: 'Which combined setup derives Kepler’s Third Law to solve for orbital radius $r$?',
    options: [
      '$\\frac{G M_E m}{r^2} = \\frac{m}{r}\\left(\\frac{2\\pi r}{T}\\right)^2 \\implies r^3 = \\frac{G M_E T^2}{4\\pi^2}$',
      '$\\frac{G M_E m}{r^2} = \\frac{m}{r}\\left(\\frac{2\\pi r}{T}\\right) \\implies r^2 = \\frac{G M_E T}{2\\pi}$',
      '$r^3 = \\frac{4\\pi^2}{G M_E T^2}$',
      '$r = \\frac{G M_E T^2}{4\\pi^2}$',
    ],
    correctIndex: 0,
    hint: 'Plug $v = \\frac{2\\pi r}{T}$ into $\\frac{GM_E}{r} = v^2$, square the entire fraction $\\left(\\frac{2\\pi r}{T}\\right)^2$, and collect all powers of $r$!',
    formulaUsed: '\\frac{G M_E}{r} = \\left(\\frac{2\\pi r}{T}\\right)^2 = \\frac{4\\pi^2 r^2}{T^2} \\implies r^3 = \\frac{G M_E T^2}{4\\pi^2}',
    explanation:
      'Multiplying both sides by $r$ puts $r^3$ together, so taking the cube root gives $r = (G M_E T^2 / 4\\pi^2)^{1/3}$.',
    trapNote:
      'Forgetting to square $2\\pi$ (into $4\\pi^2$) or forgetting the cube root at the end are the two most common Kepler mistakes.',
  },
  {
    id: 'S094',
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['A.3', 'D.1'],
    skillTag: 'Circular Orbit Total Energy',
    prompt:
      'A satellite of mass $m$ circles Mars (mass $M_M$) at radius $r$ with orbital speed $v$.',
    question: 'Which expression correctly gives its **total mechanical energy $E = E_k + E_p$**?',
    options: [
      '$E = +\\frac{1}{2}m v^2$',
      '$E = \\frac{G M_M m}{2r} - \\frac{G M_M m}{r} = -\\frac{G M_M m}{2r} = -\\frac{1}{2}m v^2$',
      '$E = -\\frac{G M_M m}{r}$',
      '$E = \\frac{1}{2}m v^2 + \\frac{G M_M m}{r}$',
    ],
    correctIndex: 1,
    hint: 'Gravitational potential energy is NEGATIVE ($E_p = -GMm/r$) and equals $-2 E_k$ in any circular orbit!',
    formulaUsed: 'E = E_k + E_p = \\left(+\\frac{GM_M m}{2r}\\right) + \\left(-\\frac{GM_M m}{r}\\right) = -\\frac{GM_M m}{2r} = -\\frac{1}{2}m v^2',
    explanation:
      'Because $E_p$ is twice as big as $E_k$ and negative, total energy of ANY bound circular orbit is simply $-E_k = -\\frac{1}{2}mv^2 < 0$.',
    trapNote:
      'Forgetting the minus sign in $E_p = -GMm/r$ produces positive energy (which would mean an unbound escaping spacecraft!).',
  },
  {
    id: 'S095',
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['D.1'],
    skillTag: 'Surface Altitude Conversion',
    prompt:
      'Using Kepler’s Third Law, you calculate a satellite’s circular orbital radius as $r = \\left(\\frac{GM_E T^2}{4\\pi^2}\\right)^{1/3}$. The exam asks for its **altitude $h$ above Earth’s surface** (Earth radius $R_E$).',
    question: 'Which setup correctly computes altitude $h$?',
    options: [
      '$h = r$',
      '$h = r + R_E$',
      '$h = r - R_E$',
      '$h = R_E - r$',
    ],
    correctIndex: 2,
    hint: 'Kepler’s Third Law ALWAYS solves for center-to-center distance $r = R_E + h$.',
    formulaUsed: 'r = R_E + h \\implies h = r - R_E',
    explanation:
      'Subtract Earth’s radius $R_E$ from orbital radius $r$ to measure height above the ground.',
    trapNote:
      'Leaving $r$ as your final answer when the prompt asks for "altitude above the surface" loses the final mark!',
  },
  {
    id: 'S096',
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['A.3', 'D.1'],
    skillTag: 'Orbital Boost Work',
    prompt:
      'Mission control fires thrusters to lift a probe ($m$) from a lower circular orbit of radius $r_1$ into a higher circular orbit of radius $r_2 > r_1$ around planet $M$.',
    question: 'Which energy setup gives the minimum positive work $W_{\\text{thrusters}}$ required?',
    options: [
      '$W = E_2 - E_1 = \\left(-\\frac{GMm}{2r_2}\\right) - \\left(-\\frac{GMm}{2r_1}\\right) = \\frac{GMm}{2}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)$',
      '$W = \\left(-\\frac{GMm}{r_2}\\right) - \\left(-\\frac{GMm}{r_1}\\right)$',
      '$W = E_1 - E_2 = -\\frac{GMm}{2}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)$',
      '$W = \\frac{1}{2}m(v_2^2 - v_1^2) < 0$',
    ],
    correctIndex: 0,
    hint: 'Use TOTAL circular orbit energy $E = -\\frac{GMm}{2r}$ (including the factor of $2$ in the denominator!) and take final minus initial ($E_2 - E_1 > 0$).',
    formulaUsed: 'W = \\Delta E = E_2 - E_1 = -\\frac{GMm}{2r_2} - \\left(-\\frac{GMm}{2r_1}\\right) = \\frac{GMm}{2}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)',
    explanation:
      'Because $r_2 > r_1$, $\\frac{1}{r_1} > \\frac{1}{r_2}$, so $W > 0$! Even though the probe slows down in the higher orbit, potential energy increases by TWICE as much as kinetic energy drops.',
    trapNote:
      'Using $\\Delta E_p$ alone (missing the $2$ in the denominator) ignores the decrease in orbital kinetic energy and overestimates thruster work by $2\\times$!',
  },
  {
    id: 'S097',
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['D.1'],
    skillTag: 'Elliptical Apsides + Altitude',
    prompt:
      'A spacecraft orbits Mars (radius $R_M$) in an ellipse with closest **altitude** $h_p$ (where speed is $v_p$) and furthest **altitude** $h_a$ above the surface.',
    question: 'Which angular momentum conservation setup gives its speed $v_a$ at the furthest point?',
    options: [
      '$h_p v_p = h_a v_a \\implies v_a = v_p\\left(\\frac{h_p}{h_a}\\right)$',
      '$(R_M + h_p) v_p = (R_M + h_a) v_a \\implies v_a = v_p\\left(\\frac{R_M + h_p}{R_M + h_a}\\right)$',
      '$(R_M + h_p)^2 v_p = (R_M + h_a)^2 v_a$',
      '$(R_M + h_p) v_a = (R_M + h_a) v_p$',
    ],
    correctIndex: 1,
    hint: 'At perigee and apogee, $m r_p v_p = m r_a v_a$—and $r$ MUST be measured from Mars’s CENTER ($R_M + h$)!',
    formulaUsed: 'r_p = R_M + h_p, \\quad r_a = R_M + h_a \\implies m r_p v_p = m r_a v_a \\implies v_a = v_p\\left(\\frac{R_M + h_p}{R_M + h_a}\\right)',
    explanation:
      'Adding $R_M$ to both surface altitudes gives true orbital radii $r_p$ and $r_a$, and since $r_a > r_p$, speed at apogee is smaller ($v_a < v_p$).',
    trapNote:
      'Plugging surface altitudes $h_p/h_a$ directly into $r_p v_p = r_a v_a$ is the #1 mistake on Problem 10(e)!',
  },
  {
    id: 'S098',
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['A.3', 'D.1'],
    skillTag: 'Surface Escape Speed',
    prompt:
      'A rocket of mass $m$ is launched from the surface of a planet (mass $M$, radius $R$) with the minimum speed $v_{\\text{esc}}$ needed to reach $r \\to \\infty$ with zero leftover speed.',
    question: 'Which energy conservation equation correctly derives $v_{\\text{esc}}$?',
    options: [
      '$\\frac{1}{2}m v_{\\text{esc}}^2 - \\frac{G M m}{R} = 0 \\implies v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}}$',
      '$\\frac{1}{2}m v_{\\text{esc}}^2 - \\frac{G M m}{2R} = 0 \\implies v_{\\text{esc}} = \\sqrt{\\frac{GM}{R}}$',
      '$\\frac{1}{2}m v_{\\text{esc}}^2 + \\frac{G M m}{R} = 0$',
      '$\\frac{G M m}{R^2} = \\frac{m v_{\\text{esc}}^2}{R}$',
    ],
    correctIndex: 0,
    hint: 'At infinity with zero final speed, BOTH $E_k(\\infty) = 0$ and $E_p(\\infty) = 0$, so total energy must equal ZERO!',
    formulaUsed: 'E_{\\text{surface}} = E_{\\infty} = 0 \\implies \\frac{1}{2}m v_{\\text{esc}}^2 - \\frac{GMm}{R} = 0 \\implies v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}}',
    explanation:
      'Setting total energy $E_k + E_p = 0$ cancels $m$ and gives $v_{\\text{esc}} = \\sqrt{2GM/R} = \\sqrt{2}\\,v_{\\text{orbit}}$.',
    trapNote:
      'Setting $F_g = F_c$ gives circular orbital speed $\\sqrt{GM/R}$, NOT escape speed $\\sqrt{2GM/R}$!',
  },
  {
    id: 'S099',
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['A.3', 'D.1'],
    skillTag: 'Escape From Existing Orbit',
    prompt:
      'A probe of mass $m$ is ALREADY in a circular orbit of radius $r$ around planet $M$ (where its total energy is $E_{\\text{orbit}} = -\\frac{GMm}{2r}$).',
    question: 'Which setup gives the **additional** thruster energy $W_{\\text{esc}}$ needed to escape to infinity?',
    options: [
      '$W_{\\text{esc}} = 0 - \\left(-\\frac{GMm}{r}\\right) = +\\frac{GMm}{r}$',
      '$W_{\\text{esc}} = 0 - \\left(-\\frac{GMm}{2r}\\right) = +\\frac{GMm}{2r} = +E_{k,\\text{orbit}}$',
      '$W_{\\text{esc}} = -\\frac{GMm}{2r}$',
      '$W_{\\text{esc}} = +\\frac{2GMm}{r}$',
    ],
    correctIndex: 1,
    hint: 'The probe already has $+\\frac{GMm}{2r}$ of kinetic energy! How much energy raises $E_{\\text{orbit}} = -\\frac{GMm}{2r}$ up to $E_{\\infty} = 0$?',
    formulaUsed: 'W_{\\text{esc}} = E_{\\infty} - E_{\\text{orbit}} = 0 - \\left(-\\frac{GMm}{2r}\\right) = +\\frac{GMm}{2r}',
    explanation:
      'Escaping from an existing circular orbit only requires adding energy equal to the orbit’s current kinetic energy ($+\\frac{GMm}{2r}$, boosting speed by $\\sqrt{2}$).',
    trapNote:
      'Using $+GMm/r$ ignores the kinetic energy the probe ALREADY possesses in orbit!',
  },
  {
    id: 'S100',
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['D.1'],
    skillTag: 'Kepler Period Ratio',
    prompt:
      'Satellite B orbits the same planet as Satellite A at **triple the orbital radius** ($r_B = 3 r_A$).',
    question: 'Which Kepler’s Third Law ratio setup gives $T_B / T_A$?',
    options: [
      '$\\frac{T_B}{T_A} = \\frac{r_B}{r_A} = 3$',
      '$\\frac{T_B}{T_A} = \\left(\\frac{r_B}{r_A}\\right)^2 = 9$',
      '$T^2 \\propto r^3 \\implies \\frac{T_B}{T_A} = \\left(\\frac{r_B}{r_A}\\right)^{3/2} = 3^{3/2} = 3\\sqrt{3}$',
      '$\\frac{T_B}{T_A} = \\left(\\frac{r_B}{r_A}\\right)^{2/3} = 3^{2/3}$',
    ],
    correctIndex: 2,
    hint: 'From $T^2 = \\frac{4\\pi^2}{GM}r^3$, take the square root of BOTH sides to solve for $T$ in terms of $r$!',
    formulaUsed: 'T^2 \\propto r^3 \\implies T \\propto r^{3/2} \\implies \\frac{T_B}{T_A} = \\left(\\frac{r_B}{r_A}\\right)^{3/2} = 3^{3/2}',
    explanation:
      'Taking the square root of $r^3$ gives $r^{3/2}$: tripling radius increases period by $3^{3/2} = \\sqrt{27} = 3\\sqrt{3} \\approx 5.20$.',
    trapNote:
      'Flipping the exponent to $2/3$ gives the ratio of radii from periods ($r \\propto T^{2/3}$), not periods from radii!',
  },
];
