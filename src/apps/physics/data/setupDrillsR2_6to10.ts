import type { SetupQuestion } from './setupTypes';

export const SETUP_DRILLS_R2_6_TO_10: SetupQuestion[] = [
  // =========================================================================
  // P6: BLOCK SLIDING ON LONG SLAB — ROUND 2 (S151–S160)
  // =========================================================================
  {
    id: 'S151',
    round: 2,
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Three-Block Stack Normals',
    prompt:
      'Three rectangular blocks—top block $m_1 = 2.0\\text{ kg}$, middle block $m_2 = 3.0\\text{ kg}$, and bottom block $m_3 = 5.0\\text{ kg}$—sit stacked at rest on a level horizontal floor.',
    question:
      'Fill in the missing mass sum in the equilibrium equation for the upward normal force $N_{32}$ exerted by the bottom block $m_3$ on the middle block $m_2$.',
    segments: ['N_{32} = ', '\\,g'],
    blanks: [
      {
        label: 'Supported mass above interface',
        choices: ['m_2', '(m_1 + m_2)', '(m_2 + m_3)', '(m_1 + m_2 + m_3)'],
        correctIndex: 1,
      },
    ],
    hint: 'Draw a combined free-body diagram of everything resting ON TOP OF the bottom block: both $m_1$ and $m_2$.',
    formulaUsed:
      '\\sum F_{y,\\,(1+2)} = 0 \\implies N_{32} = (m_1 + m_2)g',
    explanation:
      'The interface between $m_3$ and $m_2$ must support both the middle block’s weight $m_2 g$ and the downward normal force $N_{12} = m_1 g$ from the top block.',
    trapNote:
      'Using $m_2 g$ ignores the top block pushing down, while $(m_1 + m_2 + m_3)g$ is the floor normal force beneath $m_3$.',
  },
  {
    id: 'S152',
    round: 2,
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.3'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Static Friction Work',
    prompt:
      'A $40\\text{ kg}$ wooden crate rides without slipping on the flat bed of a delivery truck that accelerates smoothly rightward from rest through ground displacement $d = 25\\text{ m}$ to final speed $v = 10\\text{ m s}^{-1}$. Forward static friction $f_s$ is the only horizontal force acting on the crate.',
    question:
      'Toggle the sign of the work done by static friction on the crate and the matching kinetic energy term in the Work–Energy equation.',
    segments: ['W_{f_s} = ', '\\,f_s d = ', ''],
    toggles: [
      { label: 'Sign of static friction work', choices: ['-', '+'], correctIndex: 1 },
      {
        label: 'Kinetic energy change',
        choices: ['\\frac{1}{2} m v^2', '0', '-\\frac{1}{2} m v^2'],
        correctIndex: 0,
      },
    ],
    hint: 'Static friction pushes the crate RIGHTWARD in the exact same direction as its ground displacement $d$ ($\\cos 0^\\circ = +1$).',
    formulaUsed:
      'W_{f_s} = +f_s d = \\Delta E_k = \\frac{1}{2} m v^2 - 0 > 0',
    explanation:
      'Although the crate does not slip relative to the truck bed, it moves forward across the ground under forward static friction, so static friction does positive work $+f_s d$ equal to the crate’s kinetic energy gain.',
    trapNote:
      'Never assume static friction always does zero work—it does zero work only when the contact surface itself is stationary!',
  },
  {
    id: 'S153',
    round: 2,
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Braking Flatbed Threshold',
    prompt:
      'A $120\\text{ kg}$ crate rests unsecured on the horizontal bed of a flatbed truck traveling at $20\\text{ m s}^{-1}$. The driver brakes steadily with constant deceleration magnitude $a = 3.5\\text{ m s}^{-2}$, and the crate stays put without sliding forward.',
    question:
      'Complete the static-friction threshold equation giving the minimum static friction coefficient $\\mu_{s,\\min}$ needed to prevent slipping.',
    segments: ['\\mu_{s,\\min} m g = m a \\implies \\mu_{s,\\min} = ', ''],
    blanks: [
      {
        label: 'Minimum friction coefficient',
        choices: ['\\frac{g}{a}', '\\frac{a}{g}', 'a g', '\\frac{a}{m g}'],
        correctIndex: 1,
      },
    ],
    hint: 'Backward static friction $f_s \\le \\mu_s m g$ must supply the crate’s backward net force $m a$; cancel mass $m$ from both sides.',
    formulaUsed:
      'f_{s,\\max} = \\mu_{s,\\min} m g = m a \\implies \\mu_{s,\\min} = \\frac{a}{g}',
    explanation:
      'Mass $m$ cancels cleanly between $f_{s,\\max} = \\mu_s m g$ and $F_{\\text{net}} = m a$, leaving the dimensionless ratio $\\mu_{s,\\min} = a/g$.',
    trapNote:
      'Inverting the ratio to $g/a$ gives a larger required $\\mu_s$ for gentler braking, which is backwards!',
  },
  {
    id: 'S154',
    round: 2,
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Two-Block Contact Force',
    prompt:
      'Block 1 ($m_1 = 4.0\\text{ kg}$, rear) and Block 2 ($m_2 = 6.0\\text{ kg}$, front) sit touching side-by-side on a frictionless horizontal floor. You push rightward on the rear face of Block 1 with horizontal force $F = 30\\text{ N}$, accelerating both blocks together at $a = F/(m_1 + m_2)$. Let $F_{21}$ be the magnitude of the internal contact force between the blocks.',
    question:
      'Set the sign and mass factor in Block 1’s horizontal Newton’s 2nd Law equation (taking right as positive).',
    segments: ['F ', ' F_{21} = ', '\\,a'],
    toggles: [
      { label: 'Sign of contact force on Block 1', choices: ['+', '-'], correctIndex: 1 },
      { label: 'Mass of Block 1 FBD', choices: ['m_1', 'm_2', '(m_1 + m_2)'], correctIndex: 0 },
    ],
    hint: 'Block 2 pushes BACKWARD (leftward) on Block 1 by Newton’s 3rd Law, and the FBD covers Block 1 alone.',
    formulaUsed:
      'F - F_{21} = m_1 a, \\qquad F_{12} = m_2 a = \\frac{m_2}{m_1 + m_2} F',
    explanation:
      'On Block 1 alone, rightward external push $F$ minus leftward contact push $F_{21}$ equals $m_1 a$, while on Block 2 alone $+F_{12} = m_2 a$ gives the same internal force magnitude.',
    trapNote:
      'Putting $(m_1 + m_2)a$ on the right-hand side mixes an internal force $F_{21}$ into a combined-system equation where internal forces must cancel.',
  },
  {
    id: 'S155',
    round: 2,
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Drop onto Moving Sled',
    prompt:
      'A long flat sled of mass $M_S = 18\\text{ kg}$ glides smoothly along frictionless horizontal rails at speed $v_0 = 6.0\\text{ m s}^{-1}$. A crate of mass $M_B = 6.0\\text{ kg}$ is dropped vertically straight down (with zero horizontal velocity) onto the rough top of the sled. Kinetic friction between crate and sled brings both to a common horizontal speed $v_f$.',
    question:
      'Assemble the horizontal momentum conservation equation that directly determines the common final speed $v_f$.',
    tiles: [
      'M_S v_0',
      '=',
      '(M_B + M_S) v_f',
      'M_B v_0',
      'M_S v_f',
      '(M_S - M_B) v_f',
    ],
    slotCount: 3,
    validSequences: [
      [0, 1, 2],
      [2, 1, 0],
    ],
    hint: 'Before the drop, only the sled $M_S$ carries horizontal momentum; afterward, friction is internal and both masses travel together at $v_f$.',
    formulaUsed:
      'M_S v_0 + M_B(0) = (M_B + M_S) v_f \\implies v_f = \\frac{M_S}{M_B + M_S} v_0',
    explanation:
      'Vertical impact forces act perpendicular to the rails and the rails are frictionless, so total horizontal momentum is strictly conserved as $M_S v_0 = (M_B + M_S) v_f$.',
    trapNote:
      'Do not use $M_B v_0$ on the left—here the SLED is initially moving and the dropped crate starts with zero horizontal speed!',
  },
  {
    id: 'S156',
    round: 2,
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Rough Table Pulley System',
    prompt:
      'Block 1 ($m_1 = 5.0\\text{ kg}$) slides rightward across a rough horizontal tabletop (kinetic friction coefficient $\\mu_k = 0.25$). It is tied by a light taut cord passing over a frictionless, massless pulley at the table edge to a hanging Block 2 ($m_2 = 3.0\\text{ kg}$) descending vertically.',
    question:
      'Assemble the combined-system Newton’s 2nd Law equation along the direction of motion to find the common acceleration $a$.',
    tiles: [
      'm_2 g',
      '-',
      '\\mu_k m_1 g',
      '=',
      '(m_1 + m_2) a',
      '+',
      'm_1 g',
      'm_2 a',
    ],
    slotCount: 5,
    validSequences: [
      [0, 1, 2, 3, 4],
      [4, 3, 0, 1, 2],
      [0, 3, 4, 5, 2],
      [0, 3, 2, 5, 4],
      [4, 5, 2, 3, 0],
      [2, 5, 4, 3, 0],
    ],
    hint: 'Along the string path, hanging weight $m_2 g$ pulls forward, tabletop friction $\\mu_k m_1 g$ resists backward, string tension cancels internally, and BOTH masses accelerate.',
    formulaUsed:
      'm_2 g - \\mu_k m_1 g = (m_1 + m_2) a \\implies a = \\frac{m_2 - \\mu_k m_1}{m_1 + m_2}\\,g',
    explanation:
      'Treating both blocks as a single connected system cancels internal string tension $T$, leaving driving weight $m_2 g$ minus opposing friction $\\mu_k m_1 g$ accelerating total mass $(m_1 + m_2)$.',
    trapNote:
      'Writing $m_2 a$ on the right forgets that the hanging weight must also accelerate the tabletop block $m_1$!',
  },
  {
    id: 'S157',
    round: 2,
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2'],
    difficulty: 'Medium',
    kind: 'stage-order',
    skillTag: 'Pulling Top Block Threshold',
    prompt:
      'A top block ($M_B = 2.0\\text{ kg}$) rests on a long slab ($M_S = 6.0\\text{ kg}$) on a frictionless horizontal floor, with static friction coefficient $\\mu_s = 0.40$ between block and slab. A horizontal rightward force $F$ pulls directly on the **TOP block $M_B$**.',
    question:
      'Select and order the exact 3 physics steps needed to find the maximum top-block pull $F_{\\max}$ before the block begins to slip across the slab (leave out trap cards!).',
    cards: [
      'Apply Newton’s 2nd Law to the combined two-body system at that acceleration: $F_{\\max} = (M_B + M_S) a_{\\max}$',
      'Set the top block’s maximum acceleration directly to $a_{\\max} = \\mu_s g$ as if the bottom slab were being pulled',
      'Isolate the bottom slab $M_S$ (driven solely by forward static friction) to find $a_{\\max}$: $\\mu_s M_B g = M_S a_{\\max} \\implies a_{\\max} = \\frac{\\mu_s M_B g}{M_S}$',
      'Set $F_{\\max} = \\mu_s(M_B + M_S)g$ using the floor normal force beneath the slab',
      'Substitute $a_{\\max}$ into the system equation to get $F_{\\max} = \\mu_s M_B g\\left(1 + \\frac{M_B}{M_S}\\right)$',
    ],
    correctOrder: [2, 0, 4],
    hint: 'Always isolate the block that is NOT touched by the external pull $F$—here that is the bottom slab $M_S$—to find the limiting acceleration $a_{\\max}$!',
    formulaUsed:
      '\\mu_s M_B g = M_S a_{\\max} \\;\\to\\; F_{\\max} = (M_B + M_S)a_{\\max} = \\mu_s M_B g\\left(1 + \\frac{M_B}{M_S}\\right)',
    explanation:
      'Because $F$ acts on $M_B$, static friction $f_{s,\\max} = \\mu_s M_B g$ is the ONLY horizontal force accelerating the bottom slab $M_S$, capping the shared acceleration at $a_{\\max} = \\mu_s M_B g / M_S$.',
    trapNote:
      'Writing $a_{\\max} = \\mu_s g$ only applies when you pull the BOTTOM slab; when you pull the TOP block, divide $f_{s,\\max}$ by $M_S$, not $M_B$!',
  },
  {
    id: 'S158',
    round: 2,
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2', 'A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Fractional Thermal Loss',
    prompt:
      'A small block of mass $M_B = 3.0\\text{ kg}$ slides at initial speed $v_0 = 8.0\\text{ m s}^{-1}$ onto a stationary long slab of mass $M_S = 5.0\\text{ kg}$ resting on a frictionless floor. Kinetic friction between them eventually brings both to the common final speed $v_f = \\frac{M_B}{M_B + M_S} v_0$.',
    question:
      'Which exact energy-ratio setup calculates the **fraction** of the block’s initial kinetic energy dissipated as thermal energy during slipping?',
    options: [
      '$\\frac{\\Delta E_{\\text{th}}}{E_{k,i}} = \\frac{M_B}{M_B + M_S}$',
      '$\\frac{\\Delta E_{\\text{th}}}{E_{k,i}} = 1 - \\frac{\\frac{1}{2}(M_B + M_S)v_f^2}{\\frac{1}{2}M_B v_0^2} = 1 - \\frac{M_B}{M_B + M_S} = \\frac{M_S}{M_B + M_S}$',
      '$\\frac{\\Delta E_{\\text{th}}}{E_{k,i}} = 1 - \\left(\\frac{M_B}{M_B + M_S}\\right)^2$',
      '$\\frac{\\Delta E_{\\text{th}}}{E_{k,i}} = \\frac{\\mu_k M_B g}{\\frac{1}{2}M_B v_0^2}$',
    ],
    correctIndex: 1,
    hint: 'Compute the remaining kinetic energy fraction $\\frac{E_{k,f}}{E_{k,i}}$ by substituting $v_f = \\frac{M_B}{M_B + M_S}v_0$, then subtract from $1$.',
    formulaUsed:
      '\\frac{E_{k,f}}{E_{k,i}} = \\frac{(M_B + M_S)v_f^2}{M_B v_0^2} = \\frac{M_B}{M_B + M_S} \\implies \\frac{\\Delta E_{\\text{th}}}{E_{k,i}} = \\frac{M_S}{M_B + M_S}',
    explanation:
      'One factor of $(M_B + M_S)$ cancels when substituting $v_f^2$, leaving retained fraction $\\frac{M_B}{M_B + M_S}$ and dissipated thermal fraction $1 - \\frac{M_B}{M_B + M_S} = \\frac{M_S}{M_B + M_S}$ (completely independent of $\\mu_k$!).',
    trapNote:
      'Squaring $\\frac{M_B}{M_B + M_S}$ without including the mass increase factor $\\frac{M_B + M_S}{M_B}$ produces the wrong lost fraction.',
  },
  {
    id: 'S159',
    round: 2,
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2', 'A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Spring on Free-Sliding Slab',
    prompt:
      'A frictionless block of mass $M_B = 2.0\\text{ kg}$ glides rightward at $v_0 = 5.0\\text{ m s}^{-1}$ across the **frictionless** top surface of a stationary long slab of mass $M_S = 8.0\\text{ kg}$ resting on a frictionless floor. The block strikes and compresses an ideal horizontal spring ($k = 400\\text{ N m}^{-1}$) fixed to the right end of the slab.',
    question:
      'Which coupled conservation setup correctly determines the maximum compression $x_{\\max}$ of the spring?',
    options: [
      '$\\frac{1}{2} M_B v_0^2 = \\frac{1}{2} k x_{\\max}^2$',
      '$M_B v_0 = M_S v_c \\quad \\text{and} \\quad \\frac{1}{2}M_B v_0^2 = \\frac{1}{2}M_S v_c^2 + \\frac{1}{2}k x_{\\max}^2$',
      '$M_B v_0 = (M_B + M_S) v_c \\quad \\text{and} \\quad \\frac{1}{2}(M_B + M_S)v_c^2 = \\frac{1}{2}k x_{\\max}^2$',
      '$M_B v_0 = (M_B + M_S) v_c \\quad \\text{and} \\quad \\frac{1}{2}M_B v_0^2 = \\frac{1}{2}(M_B + M_S)v_c^2 + \\frac{1}{2}k x_{\\max}^2$',
    ],
    correctIndex: 3,
    hint: 'At maximum compression, the block stops moving RELATIVE to the slab—meaning both share a nonzero common velocity $v_c$ while total mechanical energy is conserved!',
    formulaUsed:
      'v_c = \\frac{M_B v_0}{M_B + M_S}, \\qquad \\frac{1}{2}M_B v_0^2 = \\frac{1}{2}(M_B + M_S)v_c^2 + \\frac{1}{2}k x_{\\max}^2',
    explanation:
      'No friction acts anywhere, so both horizontal momentum and total mechanical energy are conserved; at maximum compression, both bodies momentarily move together at $v_c$, and the remaining kinetic energy difference sits stored in the spring.',
    trapNote:
      'Setting $\\frac{1}{2}M_B v_0^2 = \\frac{1}{2}k x_{\\max}^2$ assumes the slab is bolted to the floor—a free slab recoils forward, keeping part of the energy kinetic!',
  },
  {
    id: 'S160',
    round: 2,
    parentId: 6,
    parentTitle: 'Block Sliding on Long Slab',
    ibTopics: ['A.2'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Slip Time Mass Scaling',
    prompt:
      'A block of mass $M_B$ slides at initial speed $v_0$ onto a stationary long slab of fixed mass $M_S$ on a frictionless floor, with kinetic friction coefficient $\\mu_k$ between block and slab. You combine momentum conservation ($v_f = \\frac{M_B v_0}{M_B + M_S}$) with Impulse–Momentum on the slab ($f_k t = M_S v_f$, where $f_k = \\mu_k M_B g$).',
    question:
      'Which simplified expression for the slipping duration $t$ and physical comparison between a heavier block and a lighter block (same $v_0$, $M_S$, $\\mu_k$) is correct?',
    options: [
      '$t = \\frac{M_B v_0}{\\mu_k g(M_B + M_S)}$; a heavier block slips for a LONGER time.',
      '$t = \\frac{v_0}{\\mu_k g}$; slipping time is completely INDEPENDENT of $M_B$ and $M_S$.',
      '$t = \\frac{M_S v_0}{\\mu_k g(M_B + M_S)}$; a heavier block slips for a SHORTER time.',
      '$t = \\frac{(M_B + M_S)v_0}{\\mu_k M_B g}$; a lighter block slips for a SHORTER time.',
    ],
    correctIndex: 2,
    hint: 'Substitute $v_f = \\frac{M_B v_0}{M_B + M_S}$ and $f_k = \\mu_k M_B g$ into $t = \\frac{M_S v_f}{f_k}$ and cancel $M_B$ carefully!',
    formulaUsed:
      't = \\frac{M_S v_f}{\\mu_k M_B g} = \\frac{M_S}{\\mu_k M_B g}\\left(\\frac{M_B v_0}{M_B + M_S}\\right) = \\frac{M_S v_0}{\\mu_k g(M_B + M_S)}',
    explanation:
      'Factor $M_B$ cancels from the numerator, leaving $M_B$ only in the denominator $(M_B + M_S)$: a heavier block generates a larger friction force $f_k = \\mu_k M_B g$ that brings the slab up to speed faster, shortening the slip time!',
    trapNote:
      'Guessing $t = v_0/(\\mu_k g)$ treats the slab as bolted down ($M_S \\to \\infty$), forgetting that the slab accelerates toward the block.',
  },

  // =========================================================================
  // P7: NONLINEAR SPRING F(x) = Ax^2 — ROUND 2 (S161–S170)
  // =========================================================================
  {
    id: 'S161',
    round: 2,
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Vertical Nonlinear Equilibrium',
    prompt:
      'A vertical nonlinear elastic cord hangs from a fixed ceiling hook and exerts an upward restoring force of magnitude $F(x) = A x^2$ (with $A = 800\\text{ N m}^{-2}$) when stretched downward by distance $x$. A block of mass $m = 2.0\\text{ kg}$ is lowered slowly until it hangs motionless at equilibrium stretch $x_{\\text{eq}}$.',
    question:
      'Complete the vertical force equilibrium equation used to solve for the equilibrium stretch $x_{\\text{eq}}$.',
    segments: ['A x_{\\text{eq}}^2 = ', ' \\implies x_{\\text{eq}} = \\sqrt{\\frac{m g}{A}}'],
    blanks: [
      {
        label: 'Downward balancing force',
        choices: ['m g', '\\frac{1}{2} m g', 'm g x_{\\text{eq}}', '\\frac{1}{3} m g'],
        correctIndex: 0,
      },
    ],
    hint: 'At static equilibrium, the upward restoring force $F(x_{\\text{eq}}) = A x_{\\text{eq}}^2$ balances the downward weight $m g$ directly—no energy calculation is needed for static equilibrium!',
    formulaUsed:
      '\\sum F_y = 0 \\implies A x_{\\text{eq}}^2 - m g = 0 \\implies x_{\\text{eq}} = \\sqrt{\\frac{m g}{A}}',
    explanation:
      'Lowering the mass slowly dissipates excess energy so the block settles where net force is zero: $A x_{\\text{eq}}^2 = m g$.',
    trapNote:
      'Equating energy $\\frac{1}{3}A x^3 = m g x$ finds the lowest turnaround point of a free drop, NOT the static equilibrium stretch!',
  },
  {
    id: 'S162',
    round: 2,
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.2', 'A.3'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Spring Restoring Force vs Energy Sign',
    prompt:
      'A horizontal spring of stiffness $k = 200\\text{ N m}^{-1}$ has its relaxed end at $x = 0$ (take **right as positive**). A block pushes the spring to the **left**, compressing it to negative displacement $x = -0.15\\text{ m} < 0$.',
    question:
      'Toggle the exact signs of the spring’s horizontal restoring force $F_x$ and stored elastic potential energy $E_e$ while compressed at $x < 0$.',
    segments: ['F_x = -k x ', ' 0, \\qquad E_e = ', '\\,\\frac{1}{2} k x^2 > 0'],
    toggles: [
      { label: 'Sign of restoring force at x < 0', choices: ['>', '<', '='], correctIndex: 0 },
      { label: 'Sign of elastic energy term', choices: ['+', '-'], correctIndex: 0 },
    ],
    hint: 'Because $x < 0$, the minus sign in Hooke’s law $F_x = -kx$ makes $F_x$ POSITIVE (pushing right back toward $x = 0$), while squaring $x$ keeps elastic energy $E_e = +\\frac{1}{2}kx^2$ strictly positive!',
    formulaUsed:
      'x < 0 \\implies F_x = -k x > 0 \\;(\\text{rightward}), \\qquad E_e = +\\frac{1}{2} k x^2 > 0',
    explanation:
      'A compressed spring ($x < 0$) pushes rightward ($F_x > 0$) to restore equilibrium, and stored elastic potential energy $E_e = +\\frac{1}{2}kx^2$ is positive for BOTH stretching ($x > 0$) and compression ($x < 0$).',
    trapNote:
      'Do not assume compression stores negative energy—elastic potential energy depends on $x^2$, which is always positive whether the spring is stretched or compressed!',
  },
  {
    id: 'S163',
    round: 2,
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Constant A from Stored Energy',
    prompt:
      'Compressing a nonlinear bumper obeying the parabolic force law $F(x) = A x^2$ slowly from $x = 0$ to maximum compression $x_m = 0.25\\text{ m}$ (peak force $F_{\\max} = A x_m^2$) stores a measured elastic potential energy $U = 15\\text{ J}$. The area beneath a parabola $F = A x^2$ from $0$ to $x_m$ is exactly one-third of its bounding rectangle ($\\frac{1}{3} F_{\\max} x_m$).',
    question:
      'Fill in the parabolic $F$–$x$ graph area expression to isolate the nonlinear stiffness constant $A$.',
    segments: ['U = \\frac{1}{3} F_{\\max} x_m = ', ' \\implies A = \\frac{3 U}{x_m^3}'],
    blanks: [
      {
        label: 'Stored elastic energy U',
        choices: ['\\frac{1}{2} A x_m^2', '\\frac{1}{3} A x_m^3', 'A x_m^3', '\\frac{1}{4} A x_m^4'],
        correctIndex: 1,
      },
    ],
    hint: 'Substitute peak force $F_{\\max} = A x_m^2$ directly into the parabolic area $U = \\frac{1}{3} F_{\\max} x_m$.',
    formulaUsed:
      'U = \\frac{1}{3} F_{\\max} x_m = \\frac{1}{3}(A x_m^2)x_m = \\frac{1}{3} A x_m^3 \\implies A = \\frac{3 U}{x_m^3}',
    explanation:
      'Substituting $F_{\\max} = A x_m^2$ into the parabolic $F$–$x$ area $\\frac{1}{3}F_{\\max}x_m$ gives $U = \\frac{1}{3}A x_m^3$, so solving for $A$ gives $A = 3U / x_m^3$ (with units $\\text{N m}^{-2}$).',
    trapNote:
      'Using $\\frac{1}{2}A x_m^2$ wrongly copies Hooke’s law for a linear spring—even the units ($\\text{N}$) fail to match energy ($\\text{J}$)!',
  },
  {
    id: 'S164',
    round: 2,
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Nonlinear Bumper + Friction Stop',
    prompt:
      'A $2.0\\text{ kg}$ lab cart gliding at speed $v_0 = 4.0\\text{ m s}^{-1}$ enters a rough horizontal braking zone (kinetic friction coefficient $\\mu_k = 0.20$) and compresses a nonlinear bumper obeying $F(x) = A x^2$ (stored elastic energy $U(x) = \\frac{1}{3} A x^3$, with $A = 600\\text{ N m}^{-2}$). The cart comes to rest at maximum compression $x_m$.',
    question:
      'Assemble the Work–Energy equation linking initial kinetic energy, stored nonlinear bumper energy, and friction heat over distance $x_m$.',
    tiles: [
      '\\frac{1}{2} m v_0^2',
      '=',
      '\\frac{1}{3} A x_m^3',
      '+',
      '\\mu_k m g x_m',
      '-',
      '\\frac{1}{2} A x_m^2',
    ],
    slotCount: 5,
    validSequences: [
      [0, 1, 2, 3, 4],
      [0, 1, 4, 3, 2],
      [2, 3, 4, 1, 0],
      [4, 3, 2, 1, 0],
      [0, 5, 4, 1, 2],
      [2, 1, 0, 5, 4],
      [0, 5, 2, 1, 4],
      [4, 1, 0, 5, 2],
    ],
    hint: 'The cart’s initial kinetic energy $\\frac{1}{2}m v_0^2$ splits into elastic potential energy $\\frac{1}{3}A x_m^3$ stored in the bumper PLUS thermal energy $\\mu_k m g x_m$ dissipated by friction!',
    formulaUsed:
      '\\frac{1}{2} m v_0^2 = \\frac{1}{3} A x_m^3 + \\mu_k m g x_m',
    explanation:
      'Because the cart stops at $x_m$, all initial kinetic energy $\\frac{1}{2}m v_0^2$ is accounted for by the parabolic bumper energy $\\frac{1}{3}A x_m^3$ plus kinetic friction heat $\\mu_k m g x_m$.',
    trapNote:
      'Using $\\frac{1}{2}A x_m^2$ copies the linear-spring formula (wrong units and shape!), and subtracting friction heat on the right side would wrongly claim friction increases compression!',
  },
  {
    id: 'S165',
    round: 2,
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    difficulty: 'Medium',
    kind: 'fill-blank',
    skillTag: 'Tapering Winch F–x Triangle Area',
    prompt:
      'A motorized cable winch pulls a $50\\text{ kg}$ sled across frictionless ice from $x = 0$ to $x = L = 12\\text{ m}$ using a horizontal force that decreases linearly with position from $F(0) = F_0 = 200\\text{ N}$ down to $F(L) = 0$: $F(x) = F_0\\left(1 - \\frac{x}{L}\\right)$. On a force–displacement ($F$–$x$) graph, this forms a straight line from $(0, F_0)$ to $(L, 0)$.',
    question:
      'Fill in the average force and total work done by the winch using the right-triangle area under the $F$–$x$ graph.',
    segments: [
      'W = F_{\\text{avg}} L = \\left(',
      '\\right) L = ',
      '',
    ],
    blanks: [
      {
        label: 'Average force F_avg',
        choices: ['F_0', '\\frac{1}{2} F_0', '\\frac{1}{3} F_0', '2 F_0'],
        correctIndex: 1,
      },
      {
        label: 'Total work W',
        choices: ['F_0 L', '\\frac{1}{2} F_0 L', '\\frac{1}{3} F_0 L', '0'],
        correctIndex: 1,
      },
    ],
    hint: 'A straight line from $(0, F_0)$ to $(L, 0)$ bounds a right triangle of base $L$ and height $F_0$, whose area is $\\frac{1}{2}\\times\\text{base}\\times\\text{height}$ (equivalently $F_{\\text{avg}} = \\frac{1}{2}(F_0 + 0)$).',
    formulaUsed:
      'W = \\text{Area}_{\\triangle} = \\frac{1}{2}(\\text{base})(\\text{height}) = \\frac{1}{2} F_0 L',
    explanation:
      'Because $F(x)$ decreases linearly from $F_0$ to $0$ over distance $L$, the $F$–$x$ graph is a right triangle with area $W = \\frac{1}{2}F_0 L = 1200\\text{ J}$ (average force $\\frac{1}{2}F_0$).',
    trapNote:
      'Multiplying peak force $F_0$ by $L$ computes the full bounding rectangle and doubles the true work of a linearly tapering force!',
  },
  {
    id: 'S166',
    round: 2,
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Partial-Release Cart Speed',
    prompt:
      'A frictionless cart of mass $m = 0.50\\text{ kg}$ is held at rest against a nonlinear spring ($F(x) = A x^2$, with $A = 900\\text{ N m}^{-2}$) compressed to $x_2 = 0.30\\text{ m}$. After release, you want the cart’s speed $v$ at the instant it passes a smaller compression $x_1 = 0.10\\text{ m}$ (while still pushed by the spring).',
    question:
      'Assemble the mechanical energy conservation equation linking the initial state ($x_2$, at rest) to the intermediate state ($x_1$, speed $v$).',
    tiles: [
      '\\frac{1}{3} A x_2^3',
      '=',
      '\\frac{1}{3} A x_1^3',
      '+',
      '\\frac{1}{2} m v^2',
      '-',
      '\\frac{1}{3} A (x_2 - x_1)^3',
    ],
    slotCount: 5,
    validSequences: [
      [0, 1, 2, 3, 4],
      [0, 1, 4, 3, 2],
      [2, 3, 4, 1, 0],
      [4, 3, 2, 1, 0],
      [0, 5, 2, 1, 4],
      [4, 1, 0, 5, 2],
      [0, 5, 4, 1, 2],
      [2, 1, 0, 5, 4],
    ],
    hint: 'At $x_1 > 0$, the spring STILL holds residual potential energy $\\frac{1}{3}A x_1^3$, so only the difference $U(x_2) - U(x_1)$ turns into kinetic energy $\\frac{1}{2}mv^2$!',
    formulaUsed:
      'U(x_2) = U(x_1) + E_k \\implies \\frac{1}{3}A x_2^3 = \\frac{1}{3}A x_1^3 + \\frac{1}{2}m v^2',
    explanation:
      'Equating total initial energy $\\frac{1}{3}A x_2^3$ to remaining elastic energy $\\frac{1}{3}A x_1^3$ plus kinetic energy $\\frac{1}{2}m v^2$ yields $\\frac{1}{2}mv^2 = \\frac{1}{3}A(x_2^3 - x_1^3)$.',
    trapNote:
      'Never replace $x_2^3 - x_1^3$ with $(x_2 - x_1)^3$—the spring pushes much harder between $x_1$ and $x_2$ than between $0$ and $(x_2 - x_1)$!',
  },
  {
    id: 'S167',
    round: 2,
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    difficulty: 'Medium',
    kind: 'stage-order',
    skillTag: 'Log-Log Power-Law Linearization',
    prompt:
      'In an IB physics lab, an elastic polymer strip follows an unknown power-law force curve $F(x) = A x^n$, where BOTH the proportionality constant $A$ and the exponent $n$ are unknown. You measure pairs of $(x, F)$ data and must extract $n$ and $A$ from a single linear graph.',
    question:
      'Select and order the exact 3 steps to determine both $n$ and $A$ cleanly using logarithms (leave out trap cards!).',
    cards: [
      'Plot $F$ directly against $x^2$ and read both $n$ and $A$ off the gradient',
      'Take natural logarithms of both sides to transform the power law into linear form: $\\ln F = n\\ln x + \\ln A$',
      'Plot $\\ln F$ on the vertical axis against $\\ln x$ on the horizontal axis to obtain a straight-line fit',
      'Read $A$ directly equal to the vertical intercept $c$ without taking an exponential',
      'Identify the exponent $n$ from the straight-line gradient and recover $A = e^c$ from the vertical intercept $c = \\ln A$',
    ],
    correctOrder: [1, 2, 4],
    hint: 'Compare $\\ln F = n\\ln x + \\ln A$ term-by-term with the straight-line equation $y = m X + c$!',
    formulaUsed:
      '\\ln F = n\\ln x + \\ln A \\quad \\Longleftrightarrow \\quad y = m X + c \\implies n = m,\\; A = e^c',
    explanation:
      'Taking logs turns any unknown power law $F = A x^n$ into a straight line whose slope is the exponent $n$ and whose y-intercept is $\\ln A$, giving $A = e^{c}$.',
    trapNote:
      'Plotting $F$ vs. $x^2$ only works when you already KNOW $n = 2$; and the y-intercept of a log-log plot is $\\ln A$, NOT $A$ itself!',
  },
  {
    id: 'S168',
    round: 2,
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3', 'D.1'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Inverse-Square Potential Energy Work',
    prompt:
      'A small test mass interacts with a fixed central body via an attractive inverse-square force whose IB SL potential energy is $E_p(r) = -\\frac{k}{r}$ (where $k = 12\\text{ J m}$ and $E_p \\to 0$ as $r \\to \\infty$). An external winch slowly pulls the test mass outward from $r_1 = 0.20\\text{ m}$ to $r_2 = 0.60\\text{ m}$.',
    question:
      'Using the potential energy formula $E_p(r) = -\\frac{k}{r}$ directly, which exact energy-difference setup gives the positive external work $W_{\\text{ext}}$ done by the winch?',
    options: [
      '$W_{\\text{ext}} = \\Delta E_p = E_p(r_2) - E_p(r_1) = \\left(-\\frac{k}{r_2}\\right) - \\left(-\\frac{k}{r_1}\\right) = k\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)$',
      '$W_{\\text{ext}} = E_p(r_2) - E_p(r_1) = \\frac{k}{r_2} - \\frac{k}{r_1} = k\\left(\\frac{1}{r_2} - \\frac{1}{r_1}\\right)$',
      '$W_{\\text{ext}} = \\frac{k}{r_1 - r_2} = -\\frac{k}{r_2 - r_1}$',
      '$W_{\\text{ext}} = \\frac{k}{r_2^2}(r_2 - r_1)$',
    ],
    correctIndex: 0,
    hint: 'Keep the minus sign in $E_p(r) = -\\frac{k}{r}$ when computing $\\Delta E_p = E_p(r_2) - E_p(r_1)$: subtracting a negative turns $-\\left(-\\frac{k}{r_1}\\right)$ into $+\\frac{k}{r_1}$!',
    formulaUsed:
      'W_{\\text{ext}} = \\Delta E_p = \\left(-\\frac{k}{r_2}\\right) - \\left(-\\frac{k}{r_1}\\right) = k\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)',
    explanation:
      'Because $r_2 > r_1$, $\\frac{1}{r_1} > \\frac{1}{r_2}$, so $W_{\\text{ext}} = k(1/r_1 - 1/r_2) = 40\\text{ J} > 0$: pulling outward against an attractive inverse-square force raises potential energy closer to zero.',
    trapNote:
      'Dropping the minus sign on $E_p = -k/r$ gives negative external work, while using $\\frac{k}{r_2^2}(r_2 - r_1)$ wrongly treats the inverse-square force as constant!',
  },
  {
    id: 'S169',
    round: 2,
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Piecewise-Linear Bumper F–x Area',
    prompt:
      'A two-stage crash buffer obeys linear stiffness $k_1$ for $0 \\le x \\le d$ (reaching force $F_d = k_1 d$ at $x = d$), and then engages a stiffer secondary slope $k_2$ for $d \\le x \\le x_m$ so $F(x) = k_1 d + k_2(x - d)$ rises linearly from $F_d$ to $F_m = k_1 d + k_2(x_m - d)$ (with $d = 0.10\\text{ m}$ and $x_m = 0.25\\text{ m}$).',
    question:
      'Using the exact triangle + trapezoid area under the two-stage $F$–$x$ graph, which setup computes the total energy absorbed from $x = 0$ to $x = x_m$?',
    options: [
      '$W = \\frac{1}{2} k_1 x_m^2 + \\frac{1}{2} k_2 x_m^2$',
      '$W = \\frac{1}{2} k_1 d^2 + \\frac{1}{2} k_2(x_m - d)^2$',
      '$W = \\frac{1}{2}k_1 d^2 + \\frac{1}{2}(F_d + F_m)(x_m - d) = \\frac{1}{2}k_1 d^2 + k_1 d(x_m - d) + \\frac{1}{2}k_2(x_m - d)^2$',
      '$W = \\frac{1}{2} F_m x_m = \\frac{1}{2}\\left[k_1 d + k_2(x_m - d)\\right]x_m$',
    ],
    correctIndex: 2,
    hint: 'Split the $F$–$x$ graph at $x = d$: Stage 1 is a right triangle $\\frac{1}{2}k_1 d^2$, and Stage 2 is a trapezoid of width $(x_m - d)$ sitting on top of the constant baseline force $F_d = k_1 d$!',
    formulaUsed:
      'W = \\text{Area}_{\\triangle} + \\text{Area}_{\\text{trap}} = \\frac{1}{2}k_1 d^2 + \\frac{1}{2}(F_d + F_m)(x_m - d) = \\frac{1}{2}k_1 d^2 + k_1 d(x_m - d) + \\frac{1}{2}k_2(x_m - d)^2',
    explanation:
      'The Stage 2 trapezoid splits into a rectangular pedestal $F_d(x_m - d) = k_1 d(x_m - d)$ plus a top triangle $\\frac{1}{2}k_2(x_m - d)^2$, added to the Stage 1 triangle $\\frac{1}{2}k_1 d^2$.',
    trapNote:
      'Omitting the rectangular pedestal $k_1 d(x_m - d)$ pretends the primary spring force suddenly dropped to zero at $x = d$, while $\\frac{1}{2}F_m x_m$ ignores the bend in the graph!',
  },
  {
    id: 'S170',
    round: 2,
    parentId: 7,
    parentTitle: 'Nonlinear Spring $F(x) = Ax^2$',
    ibTopics: ['A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Symmetric Stretch −x₀ to +x₀',
    prompt:
      'A symmetric nonlinear restoring spring exerts force magnitude $A x^2$ directed back toward equilibrium $x = 0$ on both sides (so the external holding force is $F_{\\text{ext}}(x) = A x|x|$ and stored potential energy is $U(x) = \\frac{1}{3}A|x|^3$). Compare the net work $W_1$ done by an external agent slowly moving the end from $x = -x_0$ to $x = +x_0$ versus the work $W_2$ from $x = 0$ to $x = +x_0$.',
    question:
      'Which exact comparison between $W_1$ (from $-x_0$ to $+x_0$) and $W_2$ (from $0$ to $+x_0$) is physically correct?',
    options: [
      '$W_1 = 2 W_2 = \\frac{2}{3} A x_0^3$ because the total travel distance is doubled.',
      '$W_1 = 8 W_2 = \\frac{8}{3} A x_0^3$ because $(2 x_0)^3 = 8 x_0^3$.',
      '$W_1 = -W_2 = -\\frac{1}{3} A x_0^3$ because the spring starts compressed.',
      '$W_1 = U(+x_0) - U(-x_0) = 0$, whereas $W_2 = U(+x_0) - U(0) = \\frac{1}{3}A x_0^3$.',
    ],
    correctIndex: 3,
    hint: 'Because the spring force is conservative, $W_{\\text{ext}} = \\Delta U = U_{\\text{final}} - U_{\\text{initial}}$—and check whether $U(+x_0)$ and $U(-x_0)$ are equal!',
    formulaUsed:
      'W_1 = \\left(-\\frac{1}{3}A x_0^3\\right) + \\left(+\\frac{1}{3}A x_0^3\\right) = U(+x_0) - U(-x_0) = 0, \\qquad W_2 = U(+x_0) - U(0) = \\frac{1}{3}A x_0^3',
    explanation:
      'Moving slowly from $-x_0$ back to $0$ does NEGATIVE external work $-\\frac{1}{3}A x_0^3$ (the compressed spring pushes the agent), which exactly cancels the positive work $+\\frac{1}{3}A x_0^3$ needed from $0$ to $+x_0$, giving $W_1 = 0$.',
    trapNote:
      'Computing $W_1 = \\frac{2}{3}A x_0^3$ ignores that the force reverses direction across $x = 0$—the agent receives energy back on the first half of the trip!',
  },

  // =========================================================================
  // P8: RAMP TO TABLE EDGE PROJECTILE — ROUND 2 (S171–S180)
  // =========================================================================
  {
    id: 'S171',
    round: 2,
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.3'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Zero-Kinematics Impact Speed',
    prompt:
      'A $0.80\\text{ kg}$ block is released from rest at the top of a frictionless ramp of length $L = 1.50\\text{ m}$ inclined at $\\theta = 30^\\circ$. It curves smoothly onto a frictionless tabletop of height $H = 1.10\\text{ m}$ above the floor and flies off the edge as a projectile.',
    question:
      'Complete the single-line Energy Conservation setup that finds the block’s impact speed $v_{\\text{floor}}$ right before hitting the floor—without computing flight time or horizontal range!',
    segments: ['\\frac{1}{2} m v_{\\text{floor}}^2 = m g\\,', ''],
    blanks: [
      {
        label: 'Total vertical drop',
        choices: [
          'L\\sin\\theta',
          'H',
          '(L\\sin\\theta + H)',
          '(L\\cos\\theta + H)',
        ],
        correctIndex: 2,
      },
    ],
    hint: 'Without friction or air resistance, only the TOTAL vertical height lost from ramp top all the way to the floor determines final speed $v_{\\text{floor}}$!',
    formulaUsed:
      'm g(L\\sin\\theta + H) = \\frac{1}{2} m v_{\\text{floor}}^2 \\implies v_{\\text{floor}} = \\sqrt{2 g(L\\sin\\theta + H)}',
    explanation:
      'Both ramp normal force and zero air drag do zero work, so total gravitational potential energy $m g(L\\sin\\theta + H)$ converts cleanly into impact kinetic energy $\\frac{1}{2}m v_{\\text{floor}}^2$.',
    trapNote:
      'Do not waste time finding $v_x$ and $v_y$ separately when only the impact SPEED is asked—Energy Conservation gets $v_{\\text{floor}}$ in one line!',
  },
  {
    id: 'S172',
    round: 2,
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Banked Frictionless Curve',
    prompt:
      'A $1200\\text{ kg}$ car rounds an icy, frictionless circular highway curve of radius $r = 80\\text{ m}$ banked at angle $\\theta$ above the horizontal at constant design speed $v = 20\\text{ m s}^{-1}$ without sliding up or down the slope. The road’s normal force $N$ acts perpendicular to the banked surface.',
    question:
      'Toggle the exact trigonometric components of normal force $N$ in the horizontal centripetal equation and vertical equilibrium equation.',
    segments: ['N ', ' = \\frac{m v^2}{r}, \\qquad N ', ' = m g'],
    toggles: [
      { label: 'Horizontal inward component', choices: ['\\sin\\theta', '\\cos\\theta'], correctIndex: 0 },
      { label: 'Vertical upward component', choices: ['\\sin\\theta', '\\cos\\theta'], correctIndex: 1 },
    ],
    hint: 'Normal force $N$ tilts by angle $\\theta$ from the VERTICAL: check $\\theta = 0^\\circ$ (flat road), where vertical $N\\cos 0^\\circ = mg$ and horizontal $N\\sin 0^\\circ = 0$!',
    formulaUsed:
      'N\\sin\\theta = \\frac{m v^2}{r}, \\quad N\\cos\\theta = m g \\implies \\tan\\theta = \\frac{v^2}{r g}',
    explanation:
      'Because the circular track is horizontal, centripetal acceleration points horizontally inward (NOT down the ramp!), so resolving $N$ into horizontal ($N\\sin\\theta$) and vertical ($N\\cos\\theta$) axes yields $\\tan\\theta = v^2/(rg)$.',
    trapNote:
      'Never tilt your axes along the banked road like a ramp slide—the centripetal acceleration vector is strictly horizontal!',
  },
  {
    id: 'S173',
    round: 2,
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.1'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Downward-Angled Cliff Launch',
    prompt:
      'A stone is thrown off a sea cliff of height $H = 35\\text{ m}$ with initial speed $v = 14\\text{ m s}^{-1}$ directed at angle $\\alpha = 25^\\circ$ **below** the horizontal. Take **upward as the positive $y$-direction**, so $a_y = -g$.',
    question:
      'Using the linear $v_y$–$t$ graph starting from initial vertical velocity $v_{y,0}$ with constant slope $a_y = -g$, toggle both signs in the stone’s vertical velocity equation $v_y(\\tau)$.',
    segments: ['v_y(\\tau) = ', '\\,v\\sin\\alpha ', '\\,g\\tau'],
    toggles: [
      { label: 'Sign of initial vertical velocity', choices: ['+', '-'], correctIndex: 1 },
      { label: 'Sign of gravity term', choices: ['+', '-'], correctIndex: 1 },
    ],
    hint: 'With upward chosen positive, BOTH the initial downward throw component and the downward gravitational acceleration carry negative signs.',
    formulaUsed:
      'v_y(\\tau) = v_{y,0} + a_y\\tau = -v\\sin\\alpha - g\\tau',
    explanation:
      'Because the stone starts moving downward ($v_{y,0} = -v\\sin\\alpha$) and accelerates downward ($-g$), both terms share the same negative sign so vertical speed grows continuously downward.',
    trapNote:
      'Using $+v\\sin\\alpha - g\\tau$ describes an UPWARD throw that slows down first, giving the wrong flight time and impact velocity.',
  },
  {
    id: 'S174',
    round: 2,
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.2', 'A.3'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Quarter-Circle Track Normal',
    prompt:
      'A $0.50\\text{ kg}$ ice puck is released from rest at the top rim of a smooth frictionless quarter-circle track of radius $R = 1.20\\text{ m}$. At the horizontal bottom of the track, Energy Conservation ($mgR = \\frac{1}{2}mv^2$) gives $v^2 = 2gR$.',
    question:
      'Complete the radial Newton’s 2nd Law equation at the bottom of the curved track to obtain the normal force $N$.',
    segments: ['N - m g = \\frac{m v^2}{R} = ', ' \\implies N = 3 m g'],
    blanks: [
      {
        label: 'Centripetal force at bottom',
        choices: ['m g', '2 m g', '3 m g', '\\frac{1}{2} m g'],
        correctIndex: 1,
      },
    ],
    hint: 'Substitute $v^2 = 2 g R$ directly into $\\frac{m v^2}{R}$ and cancel radius $R$!',
    formulaUsed:
      'N - m g = \\frac{m(2 g R)}{R} = 2 m g \\implies N = 3 m g',
    explanation:
      'At the bottom of a frictionless quarter-circle drop, the required upward centripetal force is $2mg$, so the track must push upward with $N = mg + 2mg = 3mg$—independent of radius $R$!',
    trapNote:
      'Writing $N = mg$ ignores the circular curvature at the bottom of the track, while writing $N = 2mg$ forgets the puck’s weight!',
  },
  {
    id: 'S175',
    round: 2,
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.3'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Rough Ramp to Rough Table',
    prompt:
      'A $2.0\\text{ kg}$ wooden block is released from rest at the top of a rough ramp of length $L = 3.0\\text{ m}$ inclined at $\\theta = 35^\\circ$ ($\\mu_k = 0.20$). It transitions smoothly onto a rough horizontal tabletop with the same kinetic friction coefficient $\\mu_k = 0.20$ and slides distance $d$ along the table before stopping.',
    question:
      'Assemble the single-line Work–Energy equation from ramp top to final stop to solve directly for stopping distance $d$.',
    tiles: [
      'm g L\\sin\\theta',
      '=',
      '\\mu_k m g L\\cos\\theta',
      '+',
      '\\mu_k m g d',
      '-',
      '\\mu_k m g L\\sin\\theta',
    ],
    slotCount: 5,
    validSequences: [
      [0, 1, 2, 3, 4],
      [0, 1, 4, 3, 2],
      [2, 3, 4, 1, 0],
      [4, 3, 2, 1, 0],
      [0, 5, 2, 1, 4],
      [4, 1, 0, 5, 2],
      [0, 5, 4, 1, 2],
      [2, 1, 0, 5, 4],
    ],
    hint: 'Because the block starts and ends at rest ($\\Delta E_k = 0$), all initial potential energy $mgL\\sin\\theta$ equals total thermal energy dissipated on the ramp plus the table!',
    formulaUsed:
      'm g L\\sin\\theta = \\mu_k m g L\\cos\\theta + \\mu_k m g d \\implies d = \\frac{L(\\sin\\theta - \\mu_k\\cos\\theta)}{\\mu_k}',
    explanation:
      'On the ramp the normal force is $mg\\cos\\theta$ (dissipating $\\mu_k m g L\\cos\\theta$), whereas on the flat table the normal force is $mg$ (dissipating $\\mu_k m g d$); notice $m$ and $g$ cancel out completely!',
    trapNote:
      'Using $mg$ on the ramp or $mg\\cos\\theta$ on the flat table mixes up the two different normal forces.',
  },
  {
    id: 'S176',
    round: 2,
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.3'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Spring Launcher on Rough Ramp',
    prompt:
      'A $1.5\\text{ kg}$ block sits against a compressed ideal spring ($k = 600\\text{ N m}^{-1}$, compression $x_0 = 0.25\\text{ m}$) mounted at the base of a rough ramp inclined at $\\theta = 30^\\circ$ (kinetic friction coefficient $\\mu_k = 0.25$). Upon release from rest, the block shoots distance $L$ up the ramp before momentarily stopping.',
    question:
      'Assemble the Work–Energy equation from compressed release to maximum travel distance $L$ up the rough ramp.',
    tiles: [
      '\\frac{1}{2} k x_0^2',
      '=',
      'm g L\\sin\\theta',
      '+',
      '\\mu_k m g L\\cos\\theta',
      '-',
      'm g L\\cos\\theta',
    ],
    slotCount: 5,
    validSequences: [
      [0, 1, 2, 3, 4],
      [0, 1, 4, 3, 2],
      [2, 3, 4, 1, 0],
      [4, 3, 2, 1, 0],
      [0, 5, 4, 1, 2],
      [2, 1, 0, 5, 4],
      [0, 5, 2, 1, 4],
      [4, 1, 0, 5, 2],
    ],
    hint: 'The block starts and stops at rest ($\\Delta E_k = 0$), so initial spring energy splits cleanly between gravitational potential energy gained and friction heat along distance $L$.',
    formulaUsed:
      '\\frac{1}{2} k x_0^2 = m g L\\sin\\theta + \\mu_k m g L\\cos\\theta \\implies L = \\frac{k x_0^2}{2 m g(\\sin\\theta + \\mu_k\\cos\\theta)}',
    explanation:
      'Initial elastic energy $\\frac{1}{2}k x_0^2$ pays both for lifting the block through vertical height $L\\sin\\theta$ and for overcoming kinetic friction $\\mu_k m g\\cos\\theta$ along the ramp.',
    trapNote:
      'Subtracting friction heat instead of adding it on the final side would falsely claim friction helps push the block farther up the ramp!',
  },
  {
    id: 'S177',
    round: 2,
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.2', 'A.3'],
    difficulty: 'Medium',
    kind: 'stage-order',
    skillTag: 'Loop-the-Loop Release Height',
    prompt:
      'A frictionless stunt cart of mass $m = 0.40\\text{ kg}$ is released from rest at vertical height $h$ on an entry ramp leading smoothly into a vertical circular loop-the-loop of radius $R = 0.50\\text{ m}$.',
    question:
      'Select and order the exact 3 physics steps needed to derive the minimum release height $h_{\\min} = \\frac{5}{2}R$ so the cart barely maintains track contact at the top of the loop (leave out trap cards!).',
    cards: [
      'Set the cart’s speed at the top of the loop to $v_{\\text{top}} = 0$ so $m g h_{\\min} = m g(2R)$',
      'Apply radial Newton’s 2nd Law at the loop’s top (height $2R$) with contact threshold $N = 0$: $m g = \\frac{m v_{\\text{top}}^2}{R} \\implies v_{\\text{top}}^2 = g R$',
      'Apply conservation of mechanical energy from release height $h_{\\min}$ to loop top: $m g h_{\\min} = m g(2R) + \\frac{1}{2} m v_{\\text{top}}^2$',
      'Set upward normal force $N = m g$ at the top of the loop so $2 m g = m v_{\\text{top}}^2 / R$',
      'Substitute $v_{\\text{top}}^2 = g R$ into the energy equation to obtain $h_{\\min} = 2R + \\frac{1}{2}R = \\frac{5}{2}R$',
    ],
    correctOrder: [1, 2, 4],
    hint: 'At the top of the loop, gravity alone provides the downward centripetal force at the liftoff threshold ($N = 0$), so $v_{\\text{top}}$ CANNOT be zero!',
    formulaUsed:
      'N = 0 \\implies v_{\\text{top}}^2 = g R \\;\\to\\; m g h_{\\min} = m g(2R) + \\frac{1}{2}m(g R) \\implies h_{\\min} = \\frac{5}{2}R',
    explanation:
      'The cart needs $2R$ of height just to reach the top plus an extra $\\frac{1}{2}R$ of height to maintain the minimum circular speed $v_{\\text{top}} = \\sqrt{gR}$ without falling off the track.',
    trapNote:
      'Releasing from $h = 2R$ brings the cart to $v = 0$ before it reaches the top—it falls off the track midway up the upper half!',
  },
  {
    id: 'S178',
    round: 2,
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.1', 'A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Clearing a Vertical Wall',
    prompt:
      'A steel marble leaves the edge of a horizontal tabletop of height $H = 1.80\\text{ m}$ with horizontal launch speed $v_0 = 4.0\\text{ m s}^{-1}$. A thin vertical barrier wall of height $h_w = 1.00\\text{ m}$ stands on the floor at horizontal distance $d = 1.20\\text{ m}$ from the table edge.',
    question:
      'Using horizontal travel time $t_w = d/v_0$ and the $v_y$–$t$ triangle area for vertical drop $\\Delta y(t) = \\frac{1}{2}t(g t) = \\frac{1}{2}g t^2$, which exact inequality tests whether the marble clears the top of the wall?',
    options: [
      '$\\frac{1}{2} g\\left(\\frac{d}{v_0}\\right)^2 > h_w$',
      '$H - \\frac{1}{2} g\\left(\\frac{v_0}{d}\\right)^2 > h_w$',
      '$H - \\frac{1}{2} g\\left(\\frac{d}{v_0}\\right)^2 > h_w$',
      '$H + \\frac{1}{2} g\\left(\\frac{d}{v_0}\\right)^2 > h_w$',
    ],
    correctIndex: 2,
    hint: 'Find the marble’s height ABOVE THE FLOOR at instant $t_w = d/v_0$ by subtracting its vertical drop $\\frac{1}{2}g t_w^2$ from the tabletop height $H$!',
    formulaUsed:
      't_w = \\frac{d}{v_0}, \\qquad y(t_w) = H - \\frac{1}{2}g\\left(\\frac{d}{v_0}\\right)^2 > h_w',
    explanation:
      'At horizontal distance $d$, the marble has fallen $\\Delta y = \\frac{1}{2}g(d/v_0)^2$ below the table edge, so its height above the floor is $H - \\Delta y$, which must exceed the wall height $h_w$.',
    trapNote:
      'Comparing $\\Delta y > h_w$ directly confuses the distance FALLEN from the table with the remaining height ABOVE the floor!',
  },
  {
    id: 'S179',
    round: 2,
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Sliding Block vs Rolling Sphere',
    prompt:
      'A frictionless sliding ice block and a uniform solid sphere ($I = \\frac{2}{5}m R^2$, rolling without slipping) are released from rest from identical vertical height $h$ on twin ramps feeding onto a horizontal tabletop of height $H$ above the floor. Both launch horizontally off the edge and fall for the same time $t_{\\text{fall}} = \\sqrt{2H/g}$.',
    question:
      'Which energy setup correctly derives the horizontal landing-range ratio $R_{\\text{sphere}} / R_{\\text{block}}$?',
    options: [
      '$m g h = \\frac{1}{2}m v_b^2$ and $m g h = \\frac{1}{2}m v_s^2 + \\frac{1}{2}\\left(\\frac{2}{5}m R^2\\right)\\left(\\frac{v_s}{R}\\right)^2 = \\frac{7}{10}m v_s^2 \\implies \\frac{R_{\\text{sphere}}}{R_{\\text{block}}} = \\frac{v_s}{v_b} = \\sqrt{\\frac{5}{7}}$',
      '$\\frac{R_{\\text{sphere}}}{R_{\\text{block}}} = 1$ because mass cancels from $mgh = \\frac{1}{2}mv^2$ for both objects.',
      '$m g h = \\frac{7}{10}m v_s^2 \\implies \\frac{R_{\\text{sphere}}}{R_{\\text{block}}} = \\frac{5}{7}$',
      '$m g h = \\frac{1}{2}m v_s^2 + \\frac{2}{5}m v_s^2 = \\frac{9}{10}m v_s^2 \\implies \\frac{R_{\\text{sphere}}}{R_{\\text{block}}} = \\sqrt{\\frac{5}{9}}$',
    ],
    correctIndex: 0,
    hint: 'For the rolling sphere, potential energy $mgh$ splits into translational KE $\\frac{1}{2}mv_s^2$ PLUS rotational KE $\\frac{1}{2}I\\omega^2 = \\frac{1}{2}(\\frac{2}{5}mR^2)(v_s/R)^2 = \\frac{1}{5}mv_s^2$!',
    formulaUsed:
      'v_b = \\sqrt{2 g h}, \\quad v_s = \\sqrt{\\frac{10}{7} g h} \\implies \\frac{R_{\\text{sphere}}}{R_{\\text{block}}} = \\frac{v_s t_{\\text{fall}}}{v_b t_{\\text{fall}}} = \\sqrt{\\frac{5}{7}}',
    explanation:
      'Because part of $mgh$ goes into spinning the sphere, it leaves the tabletop slower by $\\sqrt{5/7}$; since both drop through the same height $H$ in identical time $t_{\\text{fall}}$, the horizontal range scales in exact proportion to launch speed.',
    trapNote:
      'Forgetting the factor $\\frac{1}{2}$ in $\\frac{1}{2}I\\omega^2$ yields $\\frac{9}{10}mv_s^2$ instead of $\\frac{7}{10}mv_s^2$, and forgetting the square root gives $5/7$ instead of $\\sqrt{5/7}$.',
  },
  {
    id: 'S180',
    round: 2,
    parentId: 8,
    parentTitle: 'Ramp to Table Edge Projectile',
    ibTopics: ['A.1', 'A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Landing Angle via Pure Energy',
    prompt:
      'A frictionless puck starts from rest at vertical height $h$ above a horizontal tabletop of height $H$ above the floor. It glides horizontally off the edge at speed $v_x$ and hits the floor with velocity vector angled at $\\phi$ below the horizontal.',
    question:
      'Using Energy Conservation ONLY (no flight time $t$ needed!), which setup expresses the floor landing angle $\\tan\\phi = |v_y|/v_x$ directly in terms of $h$ and $H$?',
    options: [
      '$\\tan\\phi = \\frac{H}{h}$',
      '$\\frac{1}{2}m v_x^2 = m g h \\;\\text{ and }\\; \\frac{1}{2}m v_y^2 = m g H \\implies \\tan\\phi = \\frac{|v_y|}{v_x} = \\sqrt{\\frac{H}{h}}$',
      '$\\tan\\phi = \\sqrt{\\frac{h}{H}}$',
      '$\\tan\\phi = \\sqrt{\\frac{H + h}{h}}$',
    ],
    correctIndex: 1,
    hint: 'Since $v_x$ remains constant during free fall, the kinetic energy gained during the drop $H$ goes ENTIRELY into vertical kinetic energy $\\frac{1}{2}m v_y^2 = m g H$!',
    formulaUsed:
      'v_x = \\sqrt{2 g h}, \\quad |v_y| = \\sqrt{2 g H} \\implies \\tan\\phi = \\frac{|v_y|}{v_x} = \\sqrt{\\frac{H}{h}}',
    explanation:
      'Ramp descent gives $v_x = \\sqrt{2gh}$ and vertical free fall adds $\\frac{1}{2}m v_y^2 = mgH \\implies |v_y| = \\sqrt{2gH}$, so $\\tan\\phi = \\sqrt{H/h}$ immediately—check $H = h$ gives $\\phi = 45^\\circ$!',
    trapNote:
      'Taking $\\sqrt{(H+h)/h}$ puts the TOTAL impact speed $v_{\\text{floor}}$ in the numerator instead of the vertical component $|v_y|$, which computes $1/\\cos\\phi$ rather than $\\tan\\phi$.',
  },

  // =========================================================================
  // P9: BLOCK PULLED AT ANGLE θ & LIFTOFF — ROUND 2 (S181–S190)
  // =========================================================================
  {
    id: 'S181',
    round: 2,
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Crate Pinned to Vertical Wall',
    prompt:
      'A $5.0\\text{ kg}$ crate is pressed flat against a rough vertical wall (static friction coefficient $\\mu_s = 0.60$) by a purely horizontal hand push $F$ so that the crate stays motionless without sliding down.',
    question:
      'Complete the vertical friction-equilibrium setup giving the minimum horizontal push $F_{\\min}$ needed to hold the crate up.',
    segments: ['f_{s,\\max} = \\mu_s\\,', ' \\ge m g \\implies F_{\\min} = ', ''],
    blanks: [
      {
        label: 'Wall normal force N',
        choices: ['m g', 'F', 'F\\sin\\theta', 'F + m g'],
        correctIndex: 1,
      },
      {
        label: 'Minimum horizontal push',
        choices: ['\\mu_s m g', '\\frac{m g}{\\mu_s}', '\\frac{\\mu_s}{m g}', 'm g'],
        correctIndex: 1,
      },
    ],
    hint: 'On a vertical wall, horizontal equilibrium gives normal force $N = F$ (NOT $mg$!), while upward static friction $\\mu_s N$ balances downward weight $m g$.',
    formulaUsed:
      'N = F, \\qquad f_{s,\\max} = \\mu_s F \\ge m g \\implies F_{\\min} = \\frac{m g}{\\mu_s}',
    explanation:
      'Because gravity acts parallel to the vertical wall, the wall’s normal force comes strictly from your horizontal push ($N = F$); dividing by $\\mu_s < 1$ means $F_{\\min}$ is LARGER than the crate’s weight $mg$!',
    trapNote:
      'Reflexively setting $N = mg$ makes $f_s = \\mu_s mg < mg$, which wrongly claims a crate can never be held against a wall with $\\mu_s < 1$.',
  },
  {
    id: 'S182',
    round: 2,
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.2'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Angled Pull on an Incline',
    prompt:
      'A $6.0\\text{ kg}$ crate sits on a ramp inclined at $\\alpha = 25^\\circ$ above the horizontal while a rope pulls it with tension $F = 30\\text{ N}$ angled at $\\beta = 20^\\circ$ **above the ramp surface** (without lifting off).',
    question:
      'Toggle the trigonometric factors and sign in the perpendicular equilibrium equation for the ramp normal force $N$.',
    segments: ['N = m g\\,', ' ', ' F\\,', ''],
    toggles: [
      { label: 'Perpendicular weight component', choices: ['\\cos\\alpha', '\\sin\\alpha'], correctIndex: 0 },
      { label: 'Sign of rope normal lift', choices: ['+', '-'], correctIndex: 1 },
      { label: 'Perpendicular rope component', choices: ['\\sin\\beta', '\\cos\\beta'], correctIndex: 0 },
    ],
    hint: 'Perpendicular to the ramp, weight pushes into the ramp with $mg\\cos\\alpha$, while the rope’s off-ramp component $F\\sin\\beta$ helps lift the crate away from the ramp.',
    formulaUsed:
      '\\sum F_{\\perp} = 0 \\implies N + F\\sin\\beta - m g\\cos\\alpha = 0 \\implies N = m g\\cos\\alpha - F\\sin\\beta',
    explanation:
      'Pulling at angle $\\beta$ above the ramp reduces the normal force below $mg\\cos\\alpha$ by $F\\sin\\beta$, which simultaneously reduces friction $\\mu_k N$.',
    trapNote:
      'Do not use the same angle for both gravity and the rope—gravity resolves with ramp angle $\\alpha$, while rope tension resolves with its angle $\\beta$ relative to the ramp!',
  },
  {
    id: 'S183',
    round: 2,
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.3'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Power of Angled Pull',
    prompt:
      'A mover drags a $25\\text{ kg}$ crate at constant horizontal speed $v = 1.8\\text{ m s}^{-1}$ across a rough warehouse floor by pulling with tension $F = 90\\text{ N}$ along a strap angled at $\\theta = 35^\\circ$ above the horizontal.',
    question:
      'Complete the instantaneous mechanical power formula delivered to the crate by the mover’s strap.',
    segments: ['P = \\vec{F}\\cdot\\vec{v} = F v\\,', ''],
    blanks: [
      {
        label: 'Directional projection factor',
        choices: ['\\sin\\theta', '\\cos\\theta', '\\tan\\theta', '1'],
        correctIndex: 1,
      },
    ],
    hint: 'Only the force component PARALLEL to the horizontal velocity ($F\\cos\\theta$) does work and delivers power!',
    formulaUsed:
      'P = \\frac{\\Delta W}{\\Delta t} = \\vec{F}\\cdot\\vec{v} = F v\\cos\\theta',
    explanation:
      'The vertical component $F\\sin\\theta$ is perpendicular to the horizontal motion and delivers zero power, leaving $P = Fv\\cos\\theta$.',
    trapNote:
      'Computing $P = Fv$ without $\\cos\\theta$ overestimates the mover’s power output by counting the perpendicular lifting component.',
  },
  {
    id: 'S184',
    round: 2,
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.3'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Work–Energy Braking Distance',
    prompt:
      'A $1400\\text{ kg}$ car locks its wheels while traveling at $v_0 = 24\\text{ m s}^{-1}$ on a flat rough asphalt road (kinetic friction coefficient $\\mu_k = 0.70$) and skids straight to a complete halt over braking distance $d$.',
    question:
      'Assemble the single-line Work–Energy setup that gives braking distance $d$ directly—with zero acceleration or time steps.',
    tiles: [
      '\\mu_k m g d',
      '=',
      '\\frac{1}{2} m v_0^2',
      'm g d',
      '\\frac{1}{2} m v_0',
      '\\mu_k m g',
    ],
    slotCount: 3,
    validSequences: [
      [0, 1, 2],
      [2, 1, 0],
    ],
    hint: 'Equate the magnitude of negative friction work $|W_f| = f_k d = \\mu_k m g d$ to the initial kinetic energy lost $\\frac{1}{2}m v_0^2$!',
    formulaUsed:
      '-\\mu_k m g d = 0 - \\frac{1}{2}m v_0^2 \\implies \\mu_k m g d = \\frac{1}{2}m v_0^2 \\implies d = \\frac{v_0^2}{2\\mu_k g}',
    explanation:
      'Mass cancels cleanly, revealing that braking distance scales as $v_0^2$: doubling your speed quadruples your stopping distance!',
    trapNote:
      'Forgetting $d$ on the friction side equates a force ($\\text{N}$) to an energy ($\\text{J}$)—always check units!',
  },
  {
    id: 'S185',
    round: 2,
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.1'],
    difficulty: 'Medium',
    kind: 'sign-toggle',
    skillTag: 'Graph Gradient & Curvature on x–t',
    prompt:
      'A test sled glides along a straight track. On its position–time ($x$–$t$) graph during the interval $t \\in (2\\text{ s}, 4\\text{ s})$, the curve slopes steadily UPWARD ($x$ is increasing) while flattening out (bending CONCAVE-DOWN) toward a smooth peak at $t = 4\\text{ s}$.',
    question:
      'Using graph gradients (velocity $v$ = gradient of $x$–$t$; acceleration $a$ = gradient of $v$–$t$), toggle the exact signs of $v$ and $a$ during $t \\in (2\\text{ s}, 4\\text{ s})$.',
    segments: [
      'v = \\text{gradient of } x\\text{-}t\\; ',
      ' \\;0, \\qquad a = \\text{gradient of } v\\text{-}t\\; ',
      ' \\;0',
    ],
    toggles: [
      { label: 'Sign of velocity v', choices: ['>', '<', '='], correctIndex: 0 },
      { label: 'Sign of acceleration a', choices: ['>', '<', '='], correctIndex: 1 },
    ],
    hint: 'An upward slope on $x$–$t$ means $v > 0$, while flattening out (concave-down) means that positive slope $v$ is DECREASING toward zero, so $a < 0$!',
    formulaUsed:
      'v = \\text{gradient of } x\\text{-}t > 0 \\;(\\text{rising }x), \\qquad a = \\text{gradient of } v\\text{-}t < 0 \\;(\\text{flattening slope, slowing})',
    explanation:
      'Because $v > 0$ and $a < 0$ have opposite signs, the sled is still moving forward in the positive direction while slowing down to a momentary stop at the $x$–$t$ peak.',
    trapNote:
      'Negative acceleration ($a < 0$) does NOT mean the object is moving backward—it means the gradient of the $x$–$t$ graph is becoming less positive!',
  },
  {
    id: 'S186',
    round: 2,
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.2'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Tow-Rope Tension Between Sleds',
    prompt:
      'Two cargo sleds—rear sled $m_1 = 20\\text{ kg}$ and front sled $m_2 = 30\\text{ kg}$—are connected by a horizontal tow rope on level snow (kinetic friction coefficient $\\mu_k = 0.15$). A snowmobile pulls the front sled rightward so both sleds accelerate together at known acceleration $a = 1.2\\text{ m s}^{-2}$.',
    question:
      'Assemble horizontal Newton’s 2nd Law for the **rear sled $m_1$ alone** to solve directly for the tow-rope tension $T$.',
    tiles: [
      'T',
      '-',
      '\\mu_k m_1 g',
      '=',
      'm_1 a',
      '+',
      '\\mu_k (m_1 + m_2) g',
      '(m_1 + m_2) a',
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
    hint: 'On the rear sled $m_1$ alone, forward tension $T$ must overcome its own friction $\\mu_k m_1 g$ AND supply its own net force $m_1 a$!',
    formulaUsed:
      'T - \\mu_k m_1 g = m_1 a \\implies T = m_1(a + \\mu_k g)',
    explanation:
      'Isolating the rear sled avoids the unknown snowmobile force completely: $T$ balances rear friction $\\mu_k m_1 g$ plus rear acceleration $m_1 a$.',
    trapNote:
      'Using $(m_1 + m_2)$ calculates the snowmobile’s pull on the FRONT sled instead of the internal tow-rope tension $T$!',
  },
  {
    id: 'S187',
    round: 2,
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.1'],
    difficulty: 'Medium',
    kind: 'stage-order',
    skillTag: 'Two-Stage Motion Graph Area',
    prompt:
      'An electric cart starts from rest at $x = 0$, accelerates uniformly at constant acceleration $a_1 = 2.0\\text{ m s}^{-2}$ for duration $t_1 = 4.0\\text{ s}$, and then coasts at constant velocity $v_1$ for a further duration $t_2 = 6.0\\text{ s}$.',
    question:
      'Select and order the exact 3 graph-area steps needed to find the cart’s total displacement $x_{\\text{tot}}$ from its $a$–$t$ and $v$–$t$ graphs (leave out trap cards!).',
    cards: [
      'Treat the entire journey as a single triangle of base $(t_1 + t_2)$ and height $v_1$: $x_{\\text{tot}} = \\frac{1}{2}v_1(t_1 + t_2)$',
      'Find the cruising velocity $v_1$ from the rectangular area under the $a$–$t$ graph over $[0, t_1]$: $v_1 = a_1 t_1$',
      'Multiply $a_1$ by total time $(t_1 + t_2)$ to claim the cruising velocity is $v_1 = a_1(t_1 + t_2)$',
      'Find the acceleration-stage displacement from the triangular area under the $v$–$t$ graph over $[0, t_1]$: $x_1 = \\frac{1}{2}v_1 t_1 = \\frac{1}{2}a_1 t_1^2$',
      'Add the coasting-stage rectangular area under the $v$–$t$ graph ($x_2 = v_1 t_2$) to obtain total displacement $x_{\\text{tot}} = \\frac{1}{2}a_1 t_1^2 + a_1 t_1 t_2$',
    ],
    correctOrder: [1, 3, 4],
    hint: 'First find $v_1$ from the $a$–$t$ rectangle over $t_1$, then split the $v$–$t$ graph into a triangle (during acceleration $t_1$) plus a rectangle (during coasting $t_2$)!',
    formulaUsed:
      'v_1 = a_1 t_1 \\;\\to\\; x_1 = \\frac{1}{2}v_1 t_1 = \\frac{1}{2}a_1 t_1^2 \\;\\to\\; x_{\\text{tot}} = x_1 + v_1 t_2 = \\frac{1}{2}a_1 t_1^2 + a_1 t_1 t_2',
    explanation:
      'The $a$–$t$ rectangle gives $v_1 = 8.0\\text{ m s}^{-1}$; on the $v$–$t$ graph, the acceleration triangle covers $x_1 = 16\\text{ m}$ and the flat coasting rectangle covers $x_2 = 48\\text{ m}$, totaling $x_{\\text{tot}} = 64\\text{ m}$.',
    trapNote:
      'Using one triangle across $(t_1 + t_2)$ ignores the flat constant-speed plateau, while multiplying $a_1$ by $(t_1 + t_2)$ wrongly assumes the cart kept accelerating during coasting!',
  },
  {
    id: 'S188',
    round: 2,
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.3'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Angled Pull Work–Energy',
    prompt:
      'A $30\\text{ kg}$ rescue sled starts from rest on level rough snow (kinetic friction coefficient $\\mu_k = 0.20$) and is dragged horizontally through distance $d = 15\\text{ m}$ by a constant rope tension $T = 120\\text{ N}$ angled at $\\theta = 30^\\circ$ above the horizontal (without lifting off).',
    question:
      'Which single Work–Energy equation correctly determines the sled’s final speed $v$ after distance $d$?',
    options: [
      '$(T - \\mu_k m g)\\,d = \\frac{1}{2} m v^2$',
      '$(T\\cos\\theta - \\mu_k m g)\\,d = \\frac{1}{2} m v^2$',
      '$\\left[T\\cos\\theta - \\mu_k(m g + T\\sin\\theta)\\right] d = \\frac{1}{2} m v^2$',
      '$\\left[T\\cos\\theta - \\mu_k(m g - T\\sin\\theta)\\right] d = \\frac{1}{2} m v^2$',
    ],
    correctIndex: 3,
    hint: 'Forward work uses $T\\cos\\theta$, while the upward component $T\\sin\\theta$ reduces normal force to $N = m g - T\\sin\\theta$, reducing friction heat to $\\mu_k(mg - T\\sin\\theta)d$!',
    formulaUsed:
      'W_{\\text{net}} = \\left[T\\cos\\theta - \\mu_k(m g - T\\sin\\theta)\\right] d = \\frac{1}{2} m v^2',
    explanation:
      'Net work equals positive forward rope work $(T\\cos\\theta)d$ minus negative friction work $\\mu_k N d = \\mu_k(mg - T\\sin\\theta)d$, which equals final kinetic energy $\\frac{1}{2}mv^2$.',
    trapNote:
      'Using $\\mu_k m g$ ignores the upward lift $T\\sin\\theta$ reducing normal force, while $m g + T\\sin\\theta$ is for pushing DOWNWARD!',
  },
  {
    id: 'S189',
    round: 2,
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.2'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Angled Push Up Vertical Wall',
    prompt:
      'A $4.0\\text{ kg}$ crate is pushed against a rough vertical wall (kinetic friction coefficient $\\mu_k = 0.30$) by an applied force $F$ angled at $\\theta = 35^\\circ$ **above** the horizontal so that the crate slides steadily **UPWARD** at constant velocity.',
    question:
      'Which exact pair of horizontal and vertical equilibrium equations determines the required force $F$?',
    options: [
      '$N = F\\sin\\theta \\quad \\text{and} \\quad F\\cos\\theta = m g + \\mu_k N$',
      '$N = F\\cos\\theta \\quad \\text{and} \\quad F\\sin\\theta = m g + \\mu_k F\\cos\\theta$',
      '$N = F\\cos\\theta \\quad \\text{and} \\quad F\\sin\\theta + \\mu_k F\\cos\\theta = m g$',
      '$N = m g \\quad \\text{and} \\quad F\\sin\\theta = m g + \\mu_k m g$',
    ],
    correctIndex: 1,
    hint: 'Horizontal push $F\\cos\\theta$ presses into the wall ($N = F\\cos\\theta$), upward push $F\\sin\\theta$ drives the crate up, and because the crate slides UPWARD, kinetic friction points DOWNWARD alongside $mg$!',
    formulaUsed:
      'N = F\\cos\\theta, \\qquad F\\sin\\theta = m g + \\mu_k F\\cos\\theta \\implies F = \\frac{m g}{\\sin\\theta - \\mu_k\\cos\\theta}',
    explanation:
      'Sliding upward means kinetic friction opposes motion by pointing downward, so upward push $F\\sin\\theta$ must overcome BOTH weight $mg$ and downward friction $\\mu_k F\\cos\\theta$.',
    trapNote:
      'Adding $+\\mu_k F\\cos\\theta$ on the upward side corresponds to a crate sliding DOWNWARD (or barely held from slipping down), not being pushed upward!',
  },
  {
    id: 'S190',
    round: 2,
    parentId: 9,
    parentTitle: 'Block Pulled at Angle $\\theta$ & Liftoff',
    ibTopics: ['A.2'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Downward Push Locking Angle',
    prompt:
      'A heavy crate of mass $m$ rests on a rough horizontal floor with static friction coefficient $\\mu_s$. You push downward on it with force $F$ angled at $\\theta$ **below** the horizontal. Above a critical “locking angle” $\\theta_{\\text{lock}}$, NO push $F$—no matter how huge—can make the crate slide!',
    question:
      'Which exact threshold inequality derives the locking-angle condition where sliding becomes impossible for ANY force $F > 0$?',
    options: [
      '$F\\cos\\theta > \\mu_s(m g + F\\sin\\theta) \\implies F(\\cos\\theta - \\mu_s\\sin\\theta) > \\mu_s m g$; impossible whenever $\\tan\\theta \\ge \\frac{1}{\\mu_s}$',
      '$F\\cos\\theta > \\mu_s(m g - F\\sin\\theta) \\implies F(\\cos\\theta + \\mu_s\\sin\\theta) > \\mu_s m g$; impossible whenever $\\tan\\theta \\ge \\mu_s$',
      '$F\\sin\\theta > \\mu_s m g$; impossible whenever $\\sin\\theta \\le \\mu_s$',
      '$F\\cos\\theta > \\mu_s m g$; impossible whenever $\\tan\\theta \\ge \\mu_s$',
    ],
    correctIndex: 0,
    hint: 'Push harder downward and you increase BOTH horizontal drive ($F\\cos\\theta$) AND extra friction grip ($\\mu_s F\\sin\\theta$); check when the extra friction grows faster than the horizontal drive!',
    formulaUsed:
      'F(\\cos\\theta - \\mu_s\\sin\\theta) > \\mu_s m g \\implies \\text{locked when } \\cos\\theta \\le \\mu_s\\sin\\theta \\iff \\tan\\theta \\ge \\frac{1}{\\mu_s}',
    explanation:
      'Whenever $\\cos\\theta - \\mu_s\\sin\\theta \\le 0$ (i.e., $\\tan\\theta \\ge 1/\\mu_s$), pushing harder adds MORE static friction resistance than forward horizontal push, permanently jamming the crate into the floor!',
    trapNote:
      'Mixing up $\\tan\\theta \\ge \\mu_s$ with $\\tan\\theta \\ge 1/\\mu_s$ predicts locking at tiny shallow push angles when $\\mu_s$ is small—the exact opposite of reality!',
  },

  // =========================================================================
  // P10: MARS GLOBAL SURVEYOR ORBITS — ROUND 2 (S191–S200)
  // =========================================================================
  {
    id: 'S191',
    round: 2,
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['D.1'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Orbital Speed Scaling Ratio',
    prompt:
      'Two weather satellites orbit a planet of mass $M$ in circular orbits: Satellite 1 orbits at radius $r_1$ with speed $v_1$, while Satellite 2 orbits four times farther out at radius $r_2 = 4 r_1$ with speed $v_2$.',
    question:
      'Using $v = \\sqrt{\\frac{G M}{r}}$, fill in the exact orbital speed ratio expression to compare $v_2$ with $v_1$.',
    segments: ['\\frac{v_2}{v_1} = ', ''],
    blanks: [
      {
        label: 'Orbital speed ratio',
        choices: [
          '\\sqrt{\\frac{r_2}{r_1}}',
          '\\sqrt{\\frac{r_1}{r_2}}',
          '\\frac{r_1}{r_2}',
          '\\left(\\frac{r_1}{r_2}\\right)^2',
        ],
        correctIndex: 1,
      },
    ],
    hint: 'Circular orbital speed $v = \\sqrt{GM/r}$ is INVERSELY proportional to $\\sqrt{r}$, so the higher orbit moves SLOWER!',
    formulaUsed:
      'v = \\sqrt{\\frac{G M}{r}} \\implies \\frac{v_2}{v_1} = \\sqrt{\\frac{r_1}{r_2}} = \\sqrt{\\frac{1}{4}} = \\frac{1}{2}',
    explanation:
      'Canceling $\\sqrt{GM}$ leaves $v_2/v_1 = \\sqrt{r_1/r_2}$; quadrupling the orbital radius cuts the orbital speed in half.',
    trapNote:
      'Writing $\\sqrt{r_2/r_1}$ predicts higher orbits move faster, contradicting gravity weakening at larger radius.',
  },
  {
    id: 'S192',
    round: 2,
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['A.2', 'D.1'],
    difficulty: 'Easy',
    kind: 'fill-blank',
    skillTag: 'Orbital Field Strength g(r)',
    prompt:
      'A scientific satellite orbits Earth in a circular orbit of radius $r = 7.0 \\times 10^6\\text{ m}$ at constant orbital speed $v = 7.55 \\times 10^3\\text{ m s}^{-1}$.',
    question:
      'Complete the orbital identity showing that the local gravitational field strength $g(r)$ at orbit altitude equals the satellite’s centripetal acceleration.',
    segments: ['\\frac{G M m}{r^2} = m\\,g(r) = \\frac{m v^2}{r} \\implies g(r) = ', ''],
    blanks: [
      {
        label: 'Local gravitational field strength',
        choices: ['\\frac{v}{r}', '\\frac{v^2}{r}', '\\frac{v^2}{r^2}', '\\frac{v}{r^2}'],
        correctIndex: 1,
      },
    ],
    hint: 'Cancel satellite mass $m$ directly between $m\\,g(r)$ and $\\frac{m v^2}{r}$!',
    formulaUsed:
      'g(r) = \\frac{G M}{r^2} = a_c = \\frac{v^2}{r}',
    explanation:
      'Because gravity is the ONLY force on an orbiting satellite, its acceleration $v^2/r$ equals the local gravitational field strength $g(r)$—giving $g(r)$ directly from $v$ and $r$ without needing $G$ or $M$!',
    trapNote:
      'Do not divide by $r^2$ when using $v^2/r$—check units: $(\\text{m s}^{-1})^2 / \\text{m} = \\text{m s}^{-2} = \\text{N kg}^{-1}$.',
  },
  {
    id: 'S193',
    round: 2,
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['D.1'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Circular Orbit Energy at r vs 2r',
    prompt:
      'Two identical $500\\text{ kg}$ communications satellites orbit a planet of mass $M$ in circular orbits of radii $r$ and $2r$. Recall that a circular orbit’s total mechanical energy is $E_{\\text{tot}}(r) = -\\frac{G M m}{2r}$.',
    question:
      'Toggle the sign of $E_{\\text{tot}}(2r)$ and the exact inequality comparing $E_{\\text{tot}}(2r)$ with $E_{\\text{tot}}(r)$.',
    segments: ['E_{\\text{tot}}(2r) = ', '\\,\\frac{G M m}{4 r} \\; ', ' \\; E_{\\text{tot}}(r)'],
    toggles: [
      { label: 'Sign of bound total energy', choices: ['+', '-'], correctIndex: 1 },
      { label: 'Energy comparison', choices: ['>', '<', '='], correctIndex: 0 },
    ],
    hint: 'Bound orbits have NEGATIVE total energy, and on the negative number line $-\\frac{1}{4}$ is GREATER (less negative) than $-\\frac{1}{2}$!',
    formulaUsed:
      'E_{\\text{tot}}(2r) = -\\frac{G M m}{4r} > -\\frac{G M m}{2r} = E_{\\text{tot}}(r)',
    explanation:
      'Lifting a satellite from $r$ to $2r$ requires positive thruster work $\\Delta E = +\\frac{GMm}{4r}$, raising its total energy closer to zero (less negative).',
    trapNote:
      'Comparing magnitudes without signs tricks students into thinking $E(2r) < E(r)$—always keep the minus sign on bound orbital energy!',
  },
  {
    id: 'S194',
    round: 2,
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['D.1'],
    difficulty: 'Easy',
    kind: 'sign-toggle',
    skillTag: 'Atmospheric Drag Spiral Paradox',
    prompt:
      'A low-Earth-orbit CubeSat encounters faint upper-atmosphere air drag, causing it to spiral gradually inward from circular orbital radius $r_1$ to a slightly lower circular radius $r_2 < r_1$.',
    question:
      'Toggle the signs of the change in total mechanical energy $\\Delta E_{\\text{tot}}$ and the change in orbital speed $\\Delta v$ as the satellite drops inward.',
    segments: ['\\Delta E_{\\text{tot}} ', ' 0, \\qquad \\Delta v ', ' 0'],
    toggles: [
      { label: 'Change in total energy', choices: ['>', '<', '='], correctIndex: 1 },
      { label: 'Change in orbital speed', choices: ['>', '<', '='], correctIndex: 0 },
    ],
    hint: 'Air drag removes mechanical energy ($\\Delta E_{\\text{tot}} < 0$), dropping $r$ smaller—and check what happens to $v = \\sqrt{GM/r}$ when $r$ shrinks!',
    formulaUsed:
      'W_{\\text{drag}} = \\Delta E_{\\text{tot}} < 0 \\implies r\\text{ decreases} \\implies v = \\sqrt{\\frac{G M}{r}}\\text{ increases }(\\Delta v > 0)',
    explanation:
      'In the famous satellite-drag paradox, negative drag work lowers total energy and pulls the orbit inward, where gravity releases twice as much potential energy—half goes to heat and half SPEEDS UP the satellite!',
    trapNote:
      'Assuming air drag always makes a satellite slow down ignores that dropping deeper into Earth’s gravity well accelerates it faster than drag brakes it!',
  },
  {
    id: 'S195',
    round: 2,
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['D.1'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Scaled Moon Escape Speed',
    prompt:
      'A rocky exoplanet moon has mass $M_{\\text{moon}} = \\frac{1}{4} M_E$ and radius $R_{\\text{moon}} = \\frac{1}{2} R_E$ relative to Earth (where Earth’s surface escape speed is $v_{e,E} = \\sqrt{2 G M_E / R_E} = 11.2\\text{ km s}^{-1}$).',
    question:
      'Assemble the exact symbolic scaling-ratio equation that gives the moon’s escape speed $v_{e,\\text{moon}}$ in terms of $v_{e,E}$.',
    tiles: [
      '\\frac{v_{e,\\text{moon}}}{v_{e,E}}',
      '=',
      '\\sqrt{\\frac{M_{\\text{moon}} R_E}{M_E R_{\\text{moon}}}}',
      '\\sqrt{\\frac{M_{\\text{moon}} R_{\\text{moon}}}{M_E R_E}}',
      '\\frac{M_{\\text{moon}} R_E}{M_E R_{\\text{moon}}}',
      '\\sqrt{\\frac{M_E R_{\\text{moon}}}{M_{\\text{moon}} R_E}}',
    ],
    slotCount: 3,
    validSequences: [
      [0, 1, 2],
      [2, 1, 0],
    ],
    hint: 'Divide $v_{e,\\text{moon}} = \\sqrt{\\frac{2 G M_{\\text{moon}}}{R_{\\text{moon}}}}$ by $v_{e,E} = \\sqrt{\\frac{2 G M_E}{R_E}}$ and cancel $2 G$!',
    formulaUsed:
      '\\frac{v_{e,\\text{moon}}}{v_{e,E}} = \\sqrt{\\frac{M_{\\text{moon}}/M_E}{R_{\\text{moon}}/R_E}} = \\sqrt{\\frac{1/4}{1/2}} = \\frac{1}{\\sqrt{2}}',
    explanation:
      'Mass sits in the numerator and radius in the denominator inside the square root, so $\\frac{1/4}{1/2} = \\frac{1}{2}$ under the root yields $v_{e,\\text{moon}} = v_{e,E}/\\sqrt{2} \\approx 7.9\\text{ km s}^{-1}$.',
    trapNote:
      'Forgetting the square root gives $\\frac{1}{2}v_{e,E}$ instead of $\\frac{1}{\\sqrt{2}}v_{e,E}$!',
  },
  {
    id: 'S196',
    round: 2,
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['A.2', 'D.1'],
    difficulty: 'Medium',
    kind: 'equation-builder',
    skillTag: 'Equal-Mass Binary Star Orbit',
    prompt:
      'Two identical stars, each of mass $M$, orbit their common midpoint in the same circular path of radius $R$, always remaining diametrically opposite each other (center-to-center separation $2R$).',
    question:
      'Assemble the radial force equation for one star to solve for its orbital speed $v$.',
    tiles: [
      '\\frac{G M^2}{(2R)^2}',
      '=',
      '\\frac{M v^2}{R}',
      '\\frac{G M^2}{R^2}',
      '\\frac{M v^2}{2R}',
      '\\frac{2 G M^2}{R^2}',
    ],
    slotCount: 3,
    validSequences: [
      [0, 1, 2],
      [2, 1, 0],
    ],
    hint: 'Gravity uses the FULL center-to-center distance ($2R$) between the two stars, whereas centripetal force uses each star’s circular orbit radius ($R$) around their midpoint!',
    formulaUsed:
      '\\frac{G M^2}{(2R)^2} = \\frac{M v^2}{R} \\implies v = \\sqrt{\\frac{G M}{4 R}}',
    explanation:
      'Keeping the two different geometric lengths straight—separation $2R$ in Newton’s gravity law and orbit radius $R$ in $Mv^2/R$—gives $v = \\sqrt{GM/(4R)}$, half the speed of orbiting a fixed mass $M$ at radius $R$.',
    trapNote:
      'Using $R^2$ in gravity (treating the other star as sitting at the center) or $2R$ in centripetal force both give the wrong factor inside the square root!',
  },
  {
    id: 'S197',
    round: 2,
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['A.2', 'D.1'],
    difficulty: 'Medium',
    kind: 'stage-order',
    skillTag: 'Planet Density from Orbit Period',
    prompt:
      'An exploratory probe orbits in a tight circular path just skimming the surface ($r = R$) of a spherical airless planet of unknown mass $M$ and unknown radius $R$, with measured orbital period $T$.',
    question:
      'Select and order the exact 3 steps to determine the planet’s mean density $\\rho$ directly from $T$ alone (leave out trap cards!).',
    cards: [
      'Measure the planet’s radius $R$ separately first, because $R$ cannot cancel out of $\\rho$',
      'Equate gravitational force to centripetal force at $r = R$: $\\frac{G M m}{R^2} = m\\frac{4\\pi^2 R}{T^2} \\implies M = \\frac{4\\pi^2 R^3}{G T^2}$',
      'Express the planet’s mass in terms of mean density and spherical volume: $M = \\rho\\left(\\frac{4}{3}\\pi R^3\\right)$',
      'Equate gravitational energy $-\\frac{G M m}{R}$ to $\\frac{1}{2}m v^2$ to isolate $M$',
      'Set the two expressions for $M$ equal and cancel $R^3$ to obtain $\\rho = \\frac{3\\pi}{G T^2}$',
    ],
    correctOrder: [1, 2, 4],
    hint: 'Kepler’s 3rd Law gives $M \\propto R^3 / T^2$, and spherical volume gives $M \\propto \\rho R^3$—watch $R^3$ cancel completely!',
    formulaUsed:
      '\\rho\\left(\\frac{4}{3}\\pi R^3\\right) = \\frac{4\\pi^2 R^3}{G T^2} \\implies \\rho = \\frac{3\\pi}{G T^2}',
    explanation:
      'Because both orbital dynamics and spherical volume scale as $R^3$, the unknown planetary radius cancels out identically, allowing astronomers to weigh a planet’s mean density from a single clock measurement $T$!',
    trapNote:
      'Forgetting the factor of $4\\pi^2$ in $a_c = 4\\pi^2 R/T^2$ or using $4\\pi R^2$ (surface area) instead of $\\frac{4}{3}\\pi R^3$ (volume) ruins the cancellation.',
  },
  {
    id: 'S198',
    round: 2,
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['D.1'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Virial ΔEk vs ΔEp on Orbit Drop',
    prompt:
      'A $600\\text{ kg}$ spacecraft transitions from a higher circular orbit of radius $r_1$ to a lower circular orbit of radius $r_2 < r_1$ around a planet of mass $M$. Recall for any circular orbit that $E_k = +\\frac{G M m}{2r}$ and $E_p = -\\frac{G M m}{r}$.',
    question:
      'Which exact relation links the kinetic energy change $\\Delta E_k$ and gravitational potential energy change $\\Delta E_p$ during this downward transition?',
    options: [
      '$\\Delta E_k = -\\Delta E_p > 0$ because mechanical energy is conserved between circular orbits.',
      '$\\Delta E_k = -\\frac{1}{2}\\Delta E_p > 0$ (satellite speeds UP while total energy drops by $\\Delta E_{\\text{tot}} = \\frac{1}{2}\\Delta E_p < 0$).',
      '$\\Delta E_k = +\\frac{1}{2}\\Delta E_p < 0$ (satellite slows DOWN as it drops to the lower orbit).',
      '$\\Delta E_k = -2\\Delta E_p > 0$ because kinetic energy is twice as large as potential energy.',
    ],
    correctIndex: 1,
    hint: 'Since $E_k = -\\frac{1}{2}E_p$ holds in BOTH circular orbits, take the difference $\\Delta E_k = -\\frac{1}{2}\\Delta E_p$, and check the sign of $\\Delta E_p$ when $r_2 < r_1$!',
    formulaUsed:
      'E_k = -\\frac{1}{2}E_p \\implies \\Delta E_k = -\\frac{1}{2}\\Delta E_p > 0, \\qquad \\Delta E_{\\text{tot}} = \\Delta E_k + \\Delta E_p = +\\frac{1}{2}\\Delta E_p < 0',
    explanation:
      'Dropping to a smaller radius makes $E_p$ more negative ($\\Delta E_p < 0$); exactly half of that released potential energy increases kinetic energy ($\\Delta E_k = -\\frac{1}{2}\\Delta E_p > 0$), while the other half must be shed by retrorockets or drag ($\\Delta E_{\\text{tot}} < 0$).',
    trapNote:
      'Claiming $\\Delta E_k = -\\Delta E_p$ wrongly assumes total energy is constant—you CANNOT drop between two circular orbits without removing energy!',
  },
  {
    id: 'S199',
    round: 2,
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['D.1'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Hohmann Transfer Total Energy',
    prompt:
      'A Mars probe of mass $m$ fires its engine to enter an elliptical Hohmann transfer orbit around a planet of mass $M$, with closest approach (periapsis) distance $r_p$ and farthest distance (apoapsis) $r_a$ measured from the planet’s center.',
    question:
      'Using the ellipse’s semi-major axis $a = \\frac{r_p + r_a}{2}$, which exact expression gives the probe’s constant total mechanical energy $E$ throughout the transfer?',
    options: [
      '$E = -\\frac{G M m}{2(r_p + r_a)}$',
      '$E = -\\frac{G M m}{2\\sqrt{r_p r_a}}$',
      '$E = -\\frac{G M m}{2 a} = -\\frac{G M m}{r_p + r_a}$',
      '$E = -\\frac{G M m}{r_p} - \\frac{G M m}{r_a}$',
    ],
    correctIndex: 2,
    hint: 'Substitute $a = \\frac{r_p + r_a}{2}$ directly into the universal elliptical orbit energy formula $E = -\\frac{G M m}{2a}$ and cancel the factor of $2$!',
    formulaUsed:
      'a = \\frac{r_p + r_a}{2}, \\qquad E = -\\frac{G M m}{2 a} = -\\frac{G M m}{r_p + r_a}',
    explanation:
      'Replacing $2a$ with the full major axis $(r_p + r_a)$ gives $E = -\\frac{GMm}{r_p + r_a}$—quick sanity check: for a circular orbit $r_p = r_a = r$, it immediately recovers $E = -\\frac{GMm}{2r}$!',
    trapNote:
      'Keeping an extra factor of $2$ in the denominator ($-GMm/[2(r_p+r_a)]$) forgets that $2a = r_p + r_a$ already cancels the $2$!',
  },
  {
    id: 'S200',
    round: 2,
    parentId: 10,
    parentTitle: 'Mars Global Surveyor Orbits',
    ibTopics: ['D.1'],
    difficulty: 'Hard',
    kind: 'mcq',
    skillTag: 'Surface-to-Orbit Launch Energy',
    prompt:
      'A $1200\\text{ kg}$ satellite starts at rest on the surface of a non-rotating airless planet of mass $M$ and radius $R$. Mission control must launch it into a circular orbit at altitude $h$ above the surface (orbital radius $r = R + h$).',
    question:
      'Which exact energy-difference setup calculates the minimum mechanical work $W_{\\min}$ required to place the satellite into that circular orbit?',
    options: [
      '$W_{\\min} = E_{\\text{orbit}} - E_{\\text{surface}} = -\\frac{G M m}{2(R + h)} - \\left(-\\frac{G M m}{R}\\right) = G M m\\left(\\frac{1}{R} - \\frac{1}{2(R + h)}\\right)$',
      '$W_{\\min} = \\Delta E_p = -\\frac{G M m}{R + h} - \\left(-\\frac{G M m}{R}\\right)$',
      '$W_{\\min} = \\frac{G M m}{2(R + h)}$',
      '$W_{\\min} = -\\frac{G M m}{2(R + h)} - \\left(-\\frac{G M m}{2 R}\\right)$',
    ],
    correctIndex: 0,
    hint: 'On the surface the satellite is AT REST ($E_{\\text{surface}} = -GMm/R$, no kinetic energy!), whereas in circular orbit at $R + h$ it has total energy $E_{\\text{orbit}} = -GMm/[2(R+h)]$ (BOTH PE and orbital KE)!',
    formulaUsed:
      'W_{\\min} = E_{\\text{orbit}} - E_{\\text{surface}} = -\\frac{G M m}{2(R + h)} - \\left(-\\frac{G M m}{R}\\right) = G M m\\left(\\frac{1}{R} - \\frac{1}{2(R + h)}\\right)',
    explanation:
      'Subtracting the stationary surface energy $-GMm/R$ from the circular orbit energy $-GMm/[2(R+h)]$ accounts for BOTH lifting the satellite to altitude $h$ AND accelerating it to orbital speed $v = \\sqrt{GM/(R+h)}$!',
    trapNote:
      'Using $\\Delta E_p$ alone only lifts the satellite to height $h$ at zero speed (so it falls straight back down!), while using $-GMm/(2R)$ falsely assumes it was already orbiting at the surface!',
  },
];
