import { ProblemData } from '../types';

export const PROBLEMS_1_TO_5: ProblemData[] = [
  // =========================================================================
  // PROBLEM 1: BALLISTIC PENDULUM & VISCOUS DART
  // =========================================================================
  {
    id: 1,
    slug: 'ballistic-pendulum',
    title: 'Ballistic Pendulum & Viscous Dart',
    subtitle: 'Inelastic Momentum, Energy Conservation, Tension & Linear Drag Penetration',
    worksheetTag: 'Mech 1 — Dart & Block (Parts a–d)',
    ibTopics: ['A.1', 'A.2', 'A.3'],
    ibAlignmentSummary:
      'IB SL A.2 Conservation of Momentum, Circular Motion ($F_c = mv^2/\\ell$), & Impulse–Momentum for linear drag $F = -bv$ in Part (d), plus A.3 Conservation of Mechanical Energy ($E_k \\to E_p$).',
    extensionBadge: 'Impulse–Momentum Drag Method in Part (d)',
    calculusPreview:
      'mv_0 = (m+M_0)v_f, \\qquad T = (m+M_0)g(3 - 2\\cos\\theta_{\\max}), \\qquad x_{\\max} = \\frac{mv_0}{b}',
    statement:
      'In a laboratory experiment, you wish to determine the initial speed of a dart just after it leaves a dart gun. The dart, of mass $m$, is fired with the gun very close to a wooden block of mass $M_0$, which hangs from a cord of length $\\ell$ and negligible mass. Assume the size of the block is negligible compared to $\\ell$, and the dart is moving horizontally when it hits the left side of the block at its center and becomes embedded in it. The block swings up to a maximum angle $\\theta_{\\max}$ from the vertical. In part (d), the same dart is shot at speed $v_0$ into a wooden block that is fixed in place and exerts a velocity-dependent resistive force $\\mathbf{F} = -b\\mathbf{v}$. Express your answers in terms of $m$, $M_0$, $\\ell$, $\\theta_{\\max}$, $v_0$, $b$, and $g$.',
    givenSummary: [
      'Dart mass $m$, fired horizontally at initial speed $v_0$',
      'Hanging wooden block mass $M_0$ on massless cord of length $\\ell$',
      'Completely inelastic collision (dart embeds), then swings to maximum angle $\\theta_{\\max}$',
      'Lab equipment for part (c): Meter stick, Stopwatch, Set of known masses, Protractor, $5\\text{ m}$ of string, Five more blocks of mass $M_0$, Spring',
      'Part (d): Same dart shot at speed $v_0$ into a **fixed** wooden block exerting linear drag $\\mathbf{F} = -b\\mathbf{v}$',
    ],
    parts: [
      {
        id: 'a',
        label: '(a)',
        prompt: 'Determine the speed $v_0$ of the dart immediately before it strikes the block.',
        steps: [
          {
            id: '1a-1',
            phase: 'Principle',
            title: 'Split into Two Stages: Collision (Momentum) then Swing (Energy)',
            explanation:
              'Never apply energy conservation across an inelastic impact because thermal energy and sound are lost as the dart embeds. Instead, solve **backward** or **stage-by-stage**: use **conservation of linear momentum** across the brief impact, then **conservation of mechanical energy** across the smooth pendulum swing.',
            formula:
              '\\text{Stage 1 (Impact): } \\sum p_{\\text{before}} = \\sum p_{\\text{after}} \\qquad | \\qquad \\text{Stage 2 (Swing): } E_{k,\\text{bottom}} = \\Delta E_{p,\\text{top}}',
          },
          {
            id: '1a-2',
            phase: 'Substitution',
            title: 'Stage 1 — Conservation of Horizontal Momentum Across Impact',
            explanation:
              'During the tiny instant of impact, no net horizontal external force acts on the dart–block system. Identify the initial masses and velocities: dart has mass $m$ and speed $v_0$; block has mass $M_0$ and initial speed $u_2 = 0$. After sticking together, the combined mass $(m + M_0)$ moves at common speed $v_f$. Substitute into the momentum conservation law and isolate $v_0$:',
            formula: 'm_1 u_1 + m_2 u_2 = (m_1 + m_2) v_f',
            visual: 'p1-collision',
            equations: [
              'm v_0 + M_0(0) = (m + M_0) v_f',
              'm v_0 = (m + M_0) v_f',
              'v_0 = \\frac{m + M_0}{m}\\,v_f',
            ],
            note: 'We now have $v_0$ in terms of $v_f$. Next, we use the swing geometry and energy conservation to find $v_f$.',
          },
          {
            id: '1a-3',
            phase: 'Concept',
            title: 'Stage 2a — Right-Triangle Geometry for Vertical Height Rise $h$',
            explanation:
              'At the lowest point, the block hangs a full cord length $\\ell$ below the pivot. When the cord swings out to angle $\\theta_{\\max}$, drop a horizontal line to the vertical axis to form a right triangle of hypotenuse $\\ell$: the adjacent vertical leg below the pivot is $\\ell\\cos\\theta_{\\max}$. Subtract this from the full length $\\ell$ to get the vertical rise $h$:',
            formula: 'h = \\ell - y = \\ell - \\ell\\cos\\theta_{\\max}',
            visual: 'p1-swing-geometry',
            equations: ['h = \\ell(1 - \\cos\\theta_{\\max})'],
          },
          {
            id: '1a-4',
            phase: 'Evaluation',
            title: 'Stage 2b — Conservation of Mechanical Energy During the Swing',
            explanation:
              'Once the dart is embedded, only gravity and cord tension act. Cord tension is always perpendicular to the circular path ($W_T = T s\\cos 90^\\circ = 0$), so total mechanical energy is conserved. Set kinetic energy at the bottom equal to gravitational potential energy gained at the highest point (where $v = 0$), substitute $M_{\\text{tot}} = m + M_0$ and $h = \\ell(1 - \\cos\\theta_{\\max})$, cancel $(m + M_0)$, and solve for $v_f$:',
            formula: 'E_k = \\Delta E_p \\implies \\frac{1}{2} M_{\\text{tot}} v_f^2 = M_{\\text{tot}} g h',
            equations: [
              '\\frac{1}{2}(m + M_0)v_f^2 = (m + M_0)g\\,\\ell(1 - \\cos\\theta_{\\max})',
              '\\frac{1}{2} v_f^2 = g\\ell(1 - \\cos\\theta_{\\max}) \\implies v_f^2 = 2g\\ell(1 - \\cos\\theta_{\\max})',
              'v_f = \\sqrt{2g\\ell(1 - \\cos\\theta_{\\max})}',
            ],
            note: 'Notice that the combined mass $(m + M_0)$ cancels cleanly from both sides of the swing energy equation.',
          },
          {
            id: '1a-5',
            phase: 'Result',
            title: 'Combine Stage 1 and Stage 2 to Solve for $v_0$',
            explanation:
              'Substitute our swing expression $v_f = \\sqrt{2g\\ell(1 - \\cos\\theta_{\\max})}$ back into the Stage 1 momentum equation $v_0 = \\frac{m+M_0}{m}v_f$:',
            formula: 'v_0 = \\frac{m + M_0}{m}\\,v_f',
            equations: ['v_0 = \\frac{m + M_0}{m}\\sqrt{2g\\ell(1 - \\cos\\theta_{\\max})}'],
          },
        ],
        finalAnswer: 'v_0 = \\frac{m + M_0}{m}\\sqrt{2g\\ell(1 - \\cos\\theta_{\\max})}',
      },
      {
        id: 'b',
        label: '(b)',
        prompt:
          'The dart and block subsequently swing as a pendulum. Determine the tension in the cord when it returns to the lowest point of the swing.',
        steps: [
          {
            id: '1b-1',
            phase: 'Principle',
            title: 'Newton’s Second Law for Circular Motion at the Bottom of the Arc',
            explanation:
              'With negligible air resistance, the block swings back to the lowest point with the same speed $v_f$ (where $v_f^2 = 2g\\ell(1 - \\cos\\theta_{\\max})$). Look at the forces along the radial (vertical) line: tension $T$ pulls **upward toward the pivot**, while weight $(m+M_0)g$ pulls **downward away from the pivot**. Because the block is moving along a circle of radius $r = \\ell$, the net inward force must equal the centripetal force:',
            formula: 'F_{\\text{net, toward center}} = F_c = \\frac{M_{\\text{tot}} v^2}{r}',
            visual: 'p1-bottom-fbd',
            equations: [
              'T - (m + M_0)g = \\frac{(m + M_0)v_f^2}{\\ell}',
              'T = (m + M_0)g + \\frac{(m + M_0)v_f^2}{\\ell}',
            ],
          },
          {
            id: '1b-2',
            phase: 'Substitution',
            title: 'Substitute $v_f^2 = 2g\\ell(1 - \\cos\\theta_{\\max})$ and Cancel $\\ell$',
            explanation:
              'Replace $v_f^2$ directly using our Part (a) energy result, cancel the cord length $\\ell$ from numerator and denominator, and factor out the common weight $(m + M_0)g$:',
            formula: 'v_f^2 = 2g\\ell(1 - \\cos\\theta_{\\max})',
            equations: [
              'T = (m + M_0)g + \\frac{(m + M_0)\\cdot 2g\\ell(1 - \\cos\\theta_{\\max})}{\\ell}',
              'T = (m + M_0)g + 2(m + M_0)g(1 - \\cos\\theta_{\\max})',
              'T = (m + M_0)g\\bigl[1 + 2(1 - \\cos\\theta_{\\max})\\bigr]',
            ],
          },
          {
            id: '1b-3',
            phase: 'Result',
            title: 'Expand and Combine Terms Inside the Brackets',
            explanation:
              'Distribute the $2$ inside the brackets ($1 + 2 - 2\\cos\\theta_{\\max} = 3 - 2\\cos\\theta_{\\max}$) to get the clean final result:',
            equations: ['T = (m + M_0)g(3 - 2\\cos\\theta_{\\max})'],
            note: 'Sanity check: if $\\theta_{\\max} = 0^\\circ$ (hanging at rest), $\\cos 0^\\circ = 1 \\implies T = (m+M_0)g$. If $\\theta_{\\max} = 90^\\circ$, $\\cos 90^\\circ = 0 \\implies T = 3(m+M_0)g$.',
          },
        ],
        finalAnswer: 'T = (m + M_0)g(3 - 2\\cos\\theta_{\\max})',
      },
      {
        id: 'c',
        label: '(c)',
        prompt:
          'Without destroying or disassembling any of the available equipment (meter stick, stopwatch, known masses, protractor, string, five blocks of mass $M_0$, spring), design an experiment to determine $v_0$ if $\\theta_{\\max}$ is too small to measure accurately.',
        steps: [
          {
            id: '1c-1',
            phase: 'Concept',
            title: 'Method A (Simplest IB Lab): Horizontal Projectile Launch',
            explanation:
              'Fire the dart horizontally from a measured tabletop height $H$ above the floor (using the **meter stick**) and measure the horizontal landing range $R$ on the floor. Vertically, starting from $v_y(0) = 0$ with constant acceleration $a_y = g$, the $a_y$–$t$ rectangle area gives $v_y(t) = g t$, forming a right triangle of base $t$ and height $g t$ on the $v_y$–$t$ graph whose area equals drop height $H$. Horizontally, $a_x = 0$, so the $v_x$–$t$ rectangle area gives $R = v_0 t$. No stopwatch reaction-time error!',
            formula: 'v_y(t) = g t, \\qquad H = \\text{Area}_{\\triangle} = \\frac{1}{2}\\,t\\,(g t) = \\frac{1}{2}g t^2, \\qquad R = \\text{Area}_{\\text{rect}} = v_0\\,t',
            visual: 'p8-projectile-split',
            equations: [
              '\\text{Vertical } v_y\\text{–}t \\text{ triangle area: } \\quad H = \\frac{1}{2}\\,t\\,(g t) = \\frac{1}{2}g t^2 \\implies t = \\sqrt{\\frac{2H}{g}}',
              '\\text{Horizontal } v_x\\text{–}t \\text{ rectangle area: } \\quad R = v_0 t \\implies v_0 = \\frac{R}{t} = R\\sqrt{\\frac{g}{2H}}',
            ],
          },
          {
            id: '1c-2',
            phase: 'Concept',
            title: 'Method B (Using the Spring): Calibrate $k$, then Use Momentum + Elastic Energy',
            explanation:
              'First calibrate the spring using Hooke’s law: hang known masses $m_i$ from the **spring**, measure static extensions $\\Delta x_i$, and take the slope of $m_i g$ vs. $\\Delta x_i$ to get $k$. Next, mount the spring horizontally, fire the dart into a block attached to the spring, measure maximum compression $x_{\\max}$, and apply momentum conservation followed by elastic energy conservation:',
            formula:
              'F = k\\Delta x, \\qquad m v_0 = (m + M_0)v_f, \\qquad \\frac{1}{2}(m+M_0)v_f^2 = \\frac{1}{2}k x_{\\max}^2',
            equations: [
              'v_f = \\sqrt{\\frac{k}{m + M_0}}\\,x_{\\max}',
              'v_0 = \\frac{m + M_0}{m}\\,v_f = \\frac{m + M_0}{m}\\sqrt{\\frac{k}{m + M_0}}\\,x_{\\max}',
            ],
          },
          {
            id: '1c-3',
            phase: 'Concept',
            title: 'Control Uncertainties for Full IB Lab Marks',
            explanation:
              'Repeat at least 5 trials to calculate a mean range $\\bar{R}$ and reduce random uncertainty, verify the gun barrel is strictly horizontal ($0^\\circ$) using the protractor, and avoid human reaction-time uncertainty from a handheld stopwatch.',
          },
        ],
        finalAnswer:
          '\\text{Horizontal launch from height } H \\text{ to range } R: \\quad v_0 = R\\sqrt{\\frac{g}{2H}}',
      },
      {
        id: 'd',
        label: '(d)',
        prompt:
          'The dart is now shot at speed $v_0$ into a block of wood that is fixed in place. The block exerts a resistive force $\\mathbf{F} = -b\\mathbf{v}$ on the dart, where $b$ is a positive constant and $\\mathbf{v}$ is the velocity of the dart. Derive an expression for the distance $x_{\\max}$ the dart penetrates into the block before stopping.',
        steps: [
          {
            id: '1d-1',
            phase: 'Principle',
            title: 'Relate Average Drag Force to Average Speed ($F_{\\text{avg}} = -b\\,v_{\\text{avg}}$)',
            explanation:
              'Because the retarding force $F = -bv$ is directly proportional to velocity $v$ at every instant, the average drag force over any time interval $\\Delta t$ is strictly proportional to the average speed $v_{\\text{avg}}$:',
            formula: 'F(t) = -b\\,v(t) \\implies F_{\\text{avg}} = -b\\,v_{\\text{avg}}',
            visual: 'p2-linear-drag',
            equations: [
              'F_{\\text{avg}} = -b\\,v_{\\text{avg}}',
              '\\Delta x = v_{\\text{avg}}\\,\\Delta t',
            ],
          },
          {
            id: '1d-2',
            phase: 'Graph Area',
            title: 'Apply Impulse–Momentum ($J = F_{\\text{avg}}\\,\\Delta t = \\Delta p$) and Recognize $\\Delta x = v_{\\text{avg}}\\,\\Delta t$',
            explanation:
              'By the IB SL Impulse–Momentum Theorem, the impulse $J = F_{\\text{avg}}\\,\\Delta t$ (area under the $F$–$t$ graph) equals the dart’s change in momentum $m(v_f - v_i)$. Substitute $F_{\\text{avg}} = -b\\,v_{\\text{avg}}$ and group $v_{\\text{avg}}\\,\\Delta t = \\Delta x$:',
            formula: 'J = F_{\\text{avg}}\\,\\Delta t = \\Delta p = m(v_f - v_i)',
            equations: [
              '(-b\\,v_{\\text{avg}})\\,\\Delta t = m(v_f - v_i)',
              '-b(v_{\\text{avg}}\\,\\Delta t) = m(v_f - v_i)',
              '-b\\,\\Delta x = m(v_f - v_i)',
            ],
            note: 'Notice how $\\Delta t$ vanishes completely because $v_{\\text{avg}}\\,\\Delta t$ is the exact total displacement $\\Delta x$!',
          },
          {
            id: '1d-3',
            phase: 'Evaluation',
            title: 'Substitute Entry Speed ($v_i = v_0$) and Full-Stop Speed ($v_f = 0$)',
            explanation:
              'Plug in the start and end states of the dart: at entry, $x_i = 0$ and $v_i = v_0$; at full stop, $x_f = x_{\\max}$ (so $\\Delta x = x_{\\max}$) and $v_f = 0$:',
            formula: '-b\\,\\Delta x = m(v_f - v_i) \\implies \\Delta x = \\frac{m(v_i - v_f)}{b}',
            equations: [
              '-b\\,x_{\\max} = m(0 - v_0)',
              '-b\\,x_{\\max} = -m v_0',
            ],
          },
          {
            id: '1d-4',
            phase: 'Result',
            title: 'Divide by $-b$ to Isolate $x_{\\max}$',
            explanation: 'Cancel the minus signs and divide both sides by $b$:',
            equations: ['x_{\\max} = \\frac{mv_0}{b}'],
            note: 'Unit check: $\\frac{\\text{kg}\\cdot\\text{m s}^{-1}}{\\text{kg s}^{-1}} = \\text{m}$. Doubling $v_0$ doubles $x_{\\max}$ (linear scaling, unlike constant friction where $x \\propto v_0^2$).',
          },
        ],
        finalAnswer: 'x_{\\max} = \\frac{mv_0}{b}',
      },
    ],
    quiz: [
      {
        id: 'q1-1',
        question:
          'Why can we NOT set $\\frac{1}{2}mv_0^2 = (m+M_0)g\\ell(1-\\cos\\theta_{\\max})$ in Problem 1(a)?',
        options: [
          'Cord tension does non-zero work during the swing.',
          'Mechanical energy is dissipated as heat and deformation during the completely inelastic collision.',
          'Horizontal momentum is not conserved during the impact.',
          'Gravity acts horizontally during the collision.',
        ],
        correctIndex: 1,
        explanation:
          'Embedding the dart is a completely inelastic collision, so a fraction $\\frac{M_0}{m+M_0}$ of the dart’s initial kinetic energy turns into heat and sound. Momentum is conserved during impact; mechanical energy is conserved only after impact during the swing.',
        steps: [
          {
            label: 'Step 1: Separate Impact from Swing',
            content:
              'Across impact, momentum is conserved: $mv_0 = (m+M_0)v_f$, so $v_f = \\frac{m}{m+M_0}v_0$.',
          },
          {
            label: 'Step 2: Compare Kinetic Energy Before and After Impact',
            content: 'Compute the ratio of post-impact kinetic energy to initial kinetic energy:',
            equation:
              '\\frac{E_{k,\\text{after}}}{E_{k,\\text{before}}} = \\frac{\\frac{1}{2}(m+M_0)\\left(\\frac{m}{m+M_0}v_0\\right)^2}{\\frac{1}{2}mv_0^2} = \\frac{m}{m+M_0} < 1',
          },
          {
            label: 'Step 3: Conclude',
            content:
              'Because $E_{k,\\text{after}} < E_{k,\\text{before}}$, mechanical energy is lost to heat/deformation during embedding, so you must use momentum first and energy second.',
          },
        ],
      },
      {
        id: 'q1-2',
        question: 'How much work does the cord tension $T$ do as the pendulum swings to $\\theta_{\\max}$?',
        options: [
          '$T\\ell\\theta_{\\max}$',
          '$T\\ell(1-\\cos\\theta_{\\max})$',
          'Zero, because tension is always perpendicular to the velocity ($\\cos 90^\\circ = 0$).',
          '$-T\\ell\\sin\\theta_{\\max}$',
        ],
        correctIndex: 2,
        explanation:
          'By IB SL work $W = Fs\\cos\\theta$, the cord tension always points radially inward ($90^\\circ$ to the tangential displacement), so $W_T = 0$.',
        steps: [
          {
            label: 'Step 1: Apply IB SL Work Definition',
            content: 'For any force acting at angle $\\phi$ to the direction of motion, $W = F s\\cos\\phi$.',
          },
          {
            label: 'Step 2: Check Angle Between Tension and Velocity',
            content:
              'Along a circular arc, velocity is tangential while cord tension points radially inward, so $\\phi = 90^\\circ$ at every instant:',
            equation: 'W_T = T s \\cos 90^\\circ = 0',
          },
        ],
      },
      {
        id: 'q1-3',
        question: 'If the pendulum reaches $\\theta_{\\max} = 90^\\circ$, what is the tension $T$ at the bottom?',
        options: ['$(m+M_0)g$', '$2(m+M_0)g$', '$3(m+M_0)g$', '$4(m+M_0)g$'],
        correctIndex: 2,
        explanation:
          'Substitute $\\theta_{\\max} = 90^\\circ$ ($\\cos 90^\\circ = 0$) into $T = (m+M_0)g(3 - 2\\cos\\theta_{\\max})$ to get $T = 3(m+M_0)g$.',
        steps: [
          {
            label: 'Step 1: Use the Bottom-of-Swing Tension Formula',
            content: 'From circular motion $T - (m+M_0)g = \\frac{(m+M_0)v_f^2}{\\ell}$ with $v_f^2 = 2g\\ell(1 - \\cos\\theta_{\\max})$:',
            equation: 'T = (m+M_0)g(3 - 2\\cos\\theta_{\\max})',
          },
          {
            label: 'Step 2: Plug in $\\theta_{\\max} = 90^\\circ$',
            content: 'Since $\\cos 90^\\circ = 0$:',
            equation: 'T = (m+M_0)g(3 - 0) = 3(m+M_0)g',
          },
        ],
      },
      {
        id: 'q1-4',
        question:
          'In part (d), if the dart enters the fixed viscous block ($F = -bv$) with double the entry speed ($2v_0$), how does its stopping distance $x_{\\max}$ change?',
        options: [
          'It stays the same.',
          'It doubles ($2x_{\\max}$).',
          'It quadruples ($4x_{\\max}$).',
          'It increases by $\\sqrt{2}$.',
        ],
        correctIndex: 1,
        explanation:
          'From Impulse–Momentum with $F_{\\text{avg}} = -b\\,v_{\\text{avg}}$, we obtain $-b\\,\\Delta x = m(v_f - v_i) \\implies x_{\\max} = mv_0/b$, which is directly proportional to $v_0$ (unlike constant friction where $x \\propto v_0^2$).',
        steps: [
          {
            label: 'Step 1: Apply Impulse–Momentum with Average Speed',
            content: 'Substitute $F_{\\text{avg}} = -b\\,v_{\\text{avg}}$ and $v_{\\text{avg}}\\,\\Delta t = x_{\\max}$ into $F_{\\text{avg}}\\,\\Delta t = m(0 - v_0)$ to get $-b\\,x_{\\max} = -mv_0$.',
          },
          {
            label: 'Step 2: Solve for Stopping Distance',
            content: 'Dividing by $-b$ gives $x_{\\max} = \\frac{mv_0}{b}$, which scales linearly with $v_0$:',
            equation: 'x_{\\max}(2v_0) = \\frac{m(2v_0)}{b} = 2x_{\\max}',
          },
        ],
      },
    ],
    flashcards: [
      {
        id: 'fc1-1',
        front: 'Ballistic Pendulum: Two-stage IB SL strategy for finding dart speed $v_0$',
        back: 'Stage 1: Conserve momentum across the inelastic impact ($mv_0 = (m+M_0)v_f$). Stage 2: Conserve energy during the swing ($\\frac{1}{2}(m+M_0)v_f^2 = (m+M_0)gh$ with $h = \\ell(1-\\cos\\theta_{\\max})$).',
        equation: 'v_0 = \\frac{m+M_0}{m}\\sqrt{2g\\ell(1-\\cos\\theta_{\\max})}',
      },
      {
        id: 'fc1-2',
        front: 'Tension at the bottom of a pendulum released from angle $\\theta_{\\max}$',
        back: 'Use $T - mg_{\\text{tot}} = m_{\\text{tot}}v_f^2/\\ell$ with $v_f^2 = 2g\\ell(1 - \\cos\\theta_{\\max})$.',
        equation: 'T = (m+M_0)g(3 - 2\\cos\\theta_{\\max})',
      },
      {
        id: 'fc1-3',
        front: 'Dart stopping distance for linear viscous drag $F = -bv$ (Part d)',
        back: 'Use Impulse–Momentum with average speed: $(-b\\,v_{\\text{avg}})\\Delta t = m(0 - v_0) \\implies -b\\,x_{\\max} = -mv_0$.',
        equation: 'x_{\\max} = \\frac{mv_0}{b}',
      },
    ],
  },

  // =========================================================================
  // PROBLEM 2: PLANET TUNNEL & UNIFORM SPHERE GRAVITY
  // =========================================================================
  {
    id: 2,
    slug: 'planet-tunnel-gravity',
    title: 'Planet Tunnel & Uniform Sphere Gravity',
    subtitle: 'Enclosed Mass Shell Result, Linear Interior Force & Inverse-Square Exterior Profile',
    worksheetTag: 'Mech 2 — Planet Tunnel Gravity',
    ibTopics: ['D.1'],
    ibAlignmentSummary:
      'IB SL D.1 Universal Gravitation $F_g = GMm/r^2$ combined with the uniform-sphere enclosed-mass shell result inside ($r < R$) and outside ($r \\ge R$) a planet.',
    extensionBadge: 'Shell Theorem Result for $r < R$',
    calculusPreview:
      'F(r < R) = -\\frac{4}{3}\\pi G\\rho m r, \\qquad F(r \\ge R) = -\\frac{GMm}{r^2}',
    statement:
      'A narrow, straight diametric tunnel is drilled completely through the center of a spherical, nonrotating planet of radius $R$ and uniform mass density $\\rho$. A small ball of mass $m$ is placed inside the tunnel at distance $r$ from the center of the planet, and later moved outside the planet up to $r = 5R$.',
    givenSummary: [
      'Spherical, nonrotating planet of radius $R$ and uniform mass density $\\rho$',
      'Total planet mass $M = \\rho\\left(\\frac{4}{3}\\pi R^3\\right)$ and surface gravitational force $F_R = \\frac{GMm}{R^2}$',
      'Small test ball of mass $m$ at radial distance $r$ from the planet’s center ($0 \\le r \\le 5R$)',
    ],
    parts: [
      {
        id: 'a',
        label: '(a)',
        prompt:
          'Show that the gravitational force on the ball of mass $m$ at a distance $r < R$ from the center of the uniform planet is given by $F = -\\frac{4}{3}\\pi G\\rho m r$.',
        steps: [
          {
            id: '2a-1',
            phase: 'Principle',
            title: 'Shell Result: Only Mass Inside Radius $r$ Pulls on the Ball',
            explanation:
              'By symmetry of a uniform spherical planet, the gravitational pulls from all mass in the outer shell ($r$ to $R$) cancel out identically to zero. Only the inner sphere of radius $r$ acts on the ball, pulling it as if its entire enclosed mass $M_{\\text{enc}}$ were concentrated at the center:',
            formula: 'F(r) = -\\frac{G M_{\\text{enc}} m}{r^2} \\quad (\\text{minus sign} = \\text{inward toward } r = 0)',
            visual: 'p2-shell-sphere',
          },
          {
            id: '2a-2',
            phase: 'Substitution',
            title: 'Express Enclosed Mass $M_{\\text{enc}}$ Using Density and Sphere Volume',
            explanation:
              'Relate mass to uniform density $\\rho$ and the volume of the inner sphere of radius $r$:',
            formula: 'M = \\rho V \\qquad \\text{and} \\qquad V_{\\text{sphere}} = \\frac{4}{3}\\pi r^3',
            equations: ['M_{\\text{enc}} = \\rho\\left(\\frac{4}{3}\\pi r^3\\right) = \\frac{4}{3}\\pi\\rho r^3'],
          },
          {
            id: '2a-3',
            phase: 'Evaluation',
            title: 'Substitute $M_{\\text{enc}}$ into Universal Gravitation and Simplify $r^3 / r^2$',
            explanation:
              'Plug $M_{\\text{enc}} = \\frac{4}{3}\\pi\\rho r^3$ into $F(r) = -\\frac{G M_{\\text{enc}} m}{r^2}$ and cancel $r^2$:',
            formula: 'F(r) = -\\frac{G M_{\\text{enc}} m}{r^2}',
            equations: [
              'F(r) = -\\frac{G\\left(\\frac{4}{3}\\pi\\rho r^3\\right)m}{r^2}',
              'F(r) = -\\frac{4}{3}\\pi G\\rho m \\cdot \\frac{r^3}{r^2} = -\\frac{4}{3}\\pi G\\rho m r',
            ],
            note: 'Notice $F \\propto -r$ has the exact same form as Hooke’s law ($F = -kx$)—so a ball dropped down the tunnel executes Simple Harmonic Motion!',
          },
        ],
        finalAnswer: 'F(r) = -\\frac{4}{3}\\pi G\\rho m r \\quad (0 \\le r \\le R)',
      },
      {
        id: 'b',
        label: '(b)',
        prompt:
          'On the axes from $r = 0$ to $r = 5R$, sketch the gravitational force $F(r)$ on the ball as a function of distance $r$ from the center of the planet.',
        steps: [
          {
            id: '2b-1',
            phase: 'Concept',
            title: 'Region 1 — Inside the Planet ($0 \\le r \\le R$): Linear Growth to Peak $F_R$',
            explanation:
              'From Part (a), the force magnitude grows linearly from $0$ at the center to its peak surface value $F_R = \\frac{GMm}{R^2}$ at $r = R$:',
            formula: '|F(r)| = F_R\\left(\\frac{r}{R}\\right) \\quad (0 \\le r \\le R)',
            equations: ['|F(0)| = 0, \\qquad |F(0.5R)| = 0.5 F_R, \\qquad |F(R)| = F_R'],
          },
          {
            id: '2b-2',
            phase: 'Concept',
            title: 'Region 2 — Outside the Planet ($r \\ge R$): Inverse-Square Decay',
            explanation:
              'Outside the planet, the entire planet mass $M$ is enclosed, so Newton’s universal gravitation gives an inverse-square decay. Compute exact reference points at $2R, 3R, 4R, 5R$:',
            formula: '|F(r)| = \\frac{GMm}{r^2} = F_R\\left(\\frac{R}{r}\\right)^2 \\quad (r \\ge R)',
            equations: [
              '|F(2R)| = F_R\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}F_R, \\qquad |F(3R)| = \\frac{1}{9}F_R',
              '|F(4R)| = \\frac{1}{16}F_R, \\qquad |F(5R)| = \\frac{1}{25}F_R',
            ],
          },
          {
            id: '2b-3',
            phase: 'Diagram',
            title: 'Sketch of $F(r)$ from $r = 0$ to $r = 5R$',
            explanation:
              'Join the straight diagonal segment from $(0,0)$ to $(R, F_R)$ to the smooth $1/r^2$ hyperbola approaching zero asymptotically as $r \\to \\infty$:',
            diagramType: 'sketch-p2',
          },
        ],
        finalAnswer:
          'F(r) = \\begin{cases} -\\left(\\frac{F_R}{R}\\right)r, & 0 \\le r \\le R \\\\[4pt] -F_R\\left(\\frac{R}{r}\\right)^2, & r \\ge R \\end{cases}',
      },
    ],
    quiz: [
      {
        id: 'q2-1',
        question:
          'Where does the magnitude of the gravitational force $|F(r)|$ on the ball reach its MAXIMUM value for a uniform spherical planet of radius $R$?',
        options: [
          'At the very center ($r = 0$).',
          'At the planet’s surface ($r = R$).',
          'Halfway down the tunnel ($r = 0.5R$).',
          'At $r = 2R$ above the center.',
        ],
        correctIndex: 1,
        explanation:
          'Inside ($r < R$) gravity grows linearly from $0$ to $F_R$, and outside ($r > R$) it drops as $1/r^2$, so the peak pull is right at the surface $r = R$.',
        steps: [
          {
            label: 'Step 1: Compare Both Regions',
            content: 'For $r < R$, $|F| = F_R(r/R) < F_R$; for $r > R$, $|F| = F_R(R/r)^2 < F_R$.',
          },
          {
            label: 'Step 2: Identify the Peak',
            content: 'Both branches meet at their global maximum right at $r = R$:',
            equation: '|F|_{\\max} = |F(R)| = \\frac{GMm}{R^2} = F_R',
          },
        ],
      },
      {
        id: 'q2-2',
        question:
          'Inside a uniform spherical planet, at $r = \\frac{1}{2}R$ from the center, what is the gravitational force compared to the surface value $F_R$?',
        options: ['$4F_R$', '$2F_R$', '$\\frac{1}{2}F_R$', '$\\frac{1}{4}F_R$'],
        correctIndex: 2,
        explanation:
          'Inside a uniform sphere, $F(r) \\propto r$, so at half the radius the gravitational pull is exactly $\\frac{1}{2}F_R$.',
        steps: [
          {
            label: 'Step 1: Use Linear Interior Force',
            content: 'For $r < R$, $M_{\\text{enc}} \\propto r^3$ while gravity divides by $r^2$, leaving $F(r) \\propto r$.',
          },
          {
            label: 'Step 2: Substitute $r = R/2$',
            content: 'Halving $r$ halves the force:',
            equation: 'F(R/2) = \\frac{1}{2}F_R',
          },
        ],
      },
      {
        id: 'q2-3',
        question:
          'Outside the planet at distance $r = 3R$ from the center, what is the gravitational force compared to $F_R$?',
        options: ['$\\frac{1}{3}F_R$', '$\\frac{1}{6}F_R$', '$\\frac{1}{9}F_R$', '$\\frac{1}{27}F_R$'],
        correctIndex: 2,
        explanation:
          'Outside the planet, $F_g = \\frac{GMm}{r^2} \\propto 1/r^2$, so tripling $r$ reduces the force by $3^2 = 9$.',
        steps: [
          {
            label: 'Step 1: Apply Inverse-Square Law ($r \\ge R$)',
            content: 'Use IB SL gravitation $F(r) = \\frac{GMm}{r^2}$:',
            equation: '\\frac{F(3R)}{F(R)} = \\left(\\frac{R}{3R}\\right)^2 = \\frac{1}{9}',
          },
        ],
      },
    ],
    flashcards: [
      {
        id: 'fc2-1',
        front: 'Shell result: Which mass pulls on a ball at distance $r < R$ inside a uniform sphere?',
        back: 'Outer shells cancel identically to zero; only the enclosed inner sphere of radius $r$ ($M_{\\text{enc}} = \\frac{4}{3}\\pi\\rho r^3$) pulls inward toward the center.',
        equation: 'M_{\\text{enc}} = \\frac{4}{3}\\pi\\rho r^3 = M\\left(\\frac{r}{R}\\right)^3',
      },
      {
        id: 'fc2-2',
        front: 'Gravitational force inside vs. outside a uniform planet of radius $R$',
        back: 'Inside ($r < R$): grows linearly ($F \\propto r$). Outside ($r > R$): drops as inverse square ($F \\propto 1/r^2$). Peaks at the surface $r = R$.',
        equation: 'F(r<R) = -\\frac{4}{3}\\pi G\\rho m r, \\quad F(r\\ge R) = -\\frac{GMm}{r^2}',
      },
    ],
  },

  // =========================================================================
  // PROBLEM 3: FALLING BALL WITH QUADRATIC AIR DRAG
  // =========================================================================
  {
    id: 3,
    slug: 'quadratic-air-drag',
    title: 'Falling Ball with Quadratic Air Drag',
    subtitle: 'Free-Body Diagram, Decreasing Acceleration, Terminal Speed & Energy Loss',
    worksheetTag: 'Mech 2 — Quadratic Air Drag',
    ibTopics: ['A.2', 'A.3'],
    ibAlignmentSummary:
      'IB SL A.2 Forces, Air Resistance & Terminal Velocity ($F_{\\text{net}} = 0$), A.3 Conservation of Energy with Drag Dissipation.',
    calculusPreview:
      'ma = mg - bv^2, \\qquad v_t = \\sqrt{\\frac{mg}{b}}, \\qquad E_{\\text{diss}} = mgh - \\frac{1}{2}mv_t^2',
    statement:
      'A rubber ball of mass $m$ is dropped from a cliff. As the ball falls, it is subject to air drag (a resistive force caused by the air). The drag force on the ball has magnitude $bv^2$, where $b$ is a constant drag coefficient and $v$ is the instantaneous speed of the ball. The drag coefficient $b$ is directly proportional to the cross-sectional area of the ball and the density of the air and does not depend on the mass of the ball. As the ball falls, its speed approaches a constant value called the terminal speed.',
    givenSummary: [
      'Ball mass $m$, dropped from rest ($u = 0$) from height $h$',
      'Downward weight $mg$; upward quadratic air drag $F_d = bv^2$',
      'Reaches terminal speed $v_t$ before hitting the ground',
    ],
    parts: [
      {
        id: 'a',
        label: '(a)',
        prompt:
          'Draw and label all the forces on the ball at some instant before it reaches terminal speed.',
        steps: [
          {
            id: '3a-1',
            phase: 'Diagram',
            title: 'Free-Body Diagram Before Terminal Speed',
            explanation:
              'Two vertical forces act on the falling ball: **weight $mg$** pointing downward, and **air drag $F_d = bv^2$** pointing upward. Because the ball has not yet reached terminal speed, the downward arrow $mg$ must be drawn **longer** than the upward arrow $bv^2$.',
            diagramType: 'fbd-p3',
          },
        ],
        finalAnswer: '\\text{Downward: } mg \\quad (\\text{longer}), \\qquad \\text{Upward: } F_d = bv^2 \\quad (\\text{shorter})',
      },
      {
        id: 'b',
        label: '(b)',
        prompt:
          'State whether the magnitude of the acceleration of the ball increases, decreases, or remains the same as the ball approaches terminal speed. Explain.',
        steps: [
          {
            id: '3b-1',
            phase: 'Principle',
            title: 'Write Newton’s Second Law for the Falling Ball',
            explanation:
              'Choose **downward as positive** (the direction of motion). The downward weight is $+mg$ and upward air drag is $-bv^2$. Divide by $m$ to express $a$ explicitly as a function of speed $v$:',
            formula: 'F_{\\text{net}} = m a \\implies a = \\frac{F_{\\text{down}} - F_{\\text{up}}}{m}',
            equations: [
              'm a = mg - bv^2',
              'a = \\frac{mg - bv^2}{m} = g - \\frac{b}{m}v^2',
            ],
          },
          {
            id: '3b-2',
            phase: 'Result',
            title: 'Trace What Happens as Speed $v$ Increases',
            explanation:
              'At release ($v = 0$), drag is zero so $a = g$. As the ball accelerates downward, $v$ increases, causing the subtracted term $\\frac{b}{m}v^2$ to grow while $g$ stays constant. Therefore the magnitude of acceleration **decreases** smoothly from $g$ down to $0$ at terminal speed.',
          },
        ],
        finalAnswer: '\\text{Decreases — as } v \\text{ rises, } bv^2 \\text{ grows, so } a = g - \\frac{b}{m}v^2 \\to 0.',
      },
      {
        id: 'c',
        label: '(c)',
        prompt:
          'Write Newton’s Second Law equation relating the ball’s instantaneous acceleration $a$ to its speed $v$, and evaluate $a$ at release ($v = 0$) and at half terminal speed ($v = \\frac{1}{2}v_t$).',
        steps: [
          {
            id: '3c-1',
            phase: 'Principle',
            title: 'Relate Instantaneous Acceleration $a$ to Speed $v$ via Newton’s Second Law',
            explanation:
              'Take downward as positive. Downward weight $+mg$ minus upward quadratic drag $-bv^2$ equals $ma$. Divide through by $m$ to express $a$ directly as a function of speed $v$:',
            formula: 'F_{\\text{net}} = m a \\implies m a = mg - bv^2',
            equations: [
              'm a = mg - bv^2',
              'a = g - \\frac{b}{m}v^2',
            ],
          },
          {
            id: '3c-2',
            phase: 'Evaluation',
            title: 'Evaluate $a$ at Release ($v = 0$) and at Half Terminal Speed ($v = \\frac{1}{2}v_t$)',
            explanation:
              'At release ($v = 0$), drag is zero so $a = g$. At terminal speed $v_t$, drag balances weight ($b v_t^2 = mg$), so at $v = \\frac{1}{2}v_t$ the drag force is $b\\left(\\frac{1}{2}v_t\\right)^2 = \\frac{1}{4}b v_t^2 = \\frac{1}{4}mg$, leaving $a = \\frac{3}{4}g$:',
            formula: 'b v_t^2 = mg \\implies b\\!\\left(\\frac{1}{2}v_t\\right)^2 = \\frac{1}{4}mg',
            equations: [
              '\\text{At } v = 0: \\quad a = g - \\frac{b}{m}(0)^2 = g',
              '\\text{At } v = \\frac{1}{2}v_t: \\quad m a = mg - \\frac{1}{4}mg = \\frac{3}{4}mg \\implies a = \\frac{3}{4}g',
            ],
          },
        ],
        finalAnswer: 'a = g - \\frac{b}{m}v^2; \\qquad a(0) = g, \\qquad a\\!\\left(\\tfrac{1}{2}v_t\\right) = \\tfrac{3}{4}g',
      },
      {
        id: 'd',
        label: '(d)',
        prompt:
          'Determine the terminal speed $v_t$ in terms of the given quantities and fundamental constants.',
        steps: [
          {
            id: '3d-1',
            phase: 'Principle',
            title: 'Set Net Force and Acceleration Equal to Zero at Terminal Speed',
            explanation:
              'At terminal speed $v = v_t$, velocity becomes constant so acceleration drops to zero ($a = 0$). That means upward quadratic drag has grown until it exactly balances downward weight:',
            formula: 'F_{\\text{net}} = 0 \\implies F_{\\text{drag}} = F_{\\text{gravity}}',
            visual: 'p3-fbd-falling',
            equations: [
              'mg - b v_t^2 = 0',
              'b v_t^2 = mg',
            ],
          },
          {
            id: '3d-2',
            phase: 'Result',
            title: 'Divide by $b$ and Take the Square Root',
            explanation: 'Isolate $v_t^2$, then take the positive root since speed is positive:',
            equations: [
              'v_t^2 = \\frac{mg}{b}',
              'v_t = \\sqrt{\\frac{mg}{b}}',
            ],
            note: 'Heavier balls of the same cross-sectional area (same $b$) reach a higher terminal speed ($v_t \\propto \\sqrt{m}$).',
          },
        ],
        finalAnswer: 'v_t = \\sqrt{\\frac{mg}{b}}',
      },
      {
        id: 'e',
        label: '(e)',
        prompt:
          'Determine the energy dissipated by the drag force during the fall if the ball is released at height $h$ and reaches its terminal speed before hitting the ground.',
        steps: [
          {
            id: '3e-1',
            phase: 'Principle',
            title: 'Use IB SL Conservation of Energy Across Start and Finish',
            explanation:
              'Comparing only the top (height $h$, speed $0$) and the bottom (height $0$, terminal speed $v_t$) via Conservation of Energy avoids needing to track the changing drag force along the path! Any missing mechanical energy was dissipated as heat into the air:',
            formula: 'E_{p,\\text{top}} = E_{k,\\text{bottom}} + E_{\\text{diss}} \\implies E_{\\text{diss}} = mgh - \\frac{1}{2}m v_t^2',
            visual: 'p3-energy-bar',
          },
          {
            id: '3e-2',
            phase: 'Substitution',
            title: 'Substitute $v_t^2 = \\frac{mg}{b}$ from Part (d) and Simplify',
            explanation:
              'Since the problem asks for the answer in terms of $m, g, h, b$, replace $v_t^2$ directly using Part (d):',
            formula: 'v_t^2 = \\frac{mg}{b}',
            equations: [
              'E_{\\text{diss}} = mgh - \\frac{1}{2}m\\left(\\frac{mg}{b}\\right)',
              'E_{\\text{diss}} = mgh - \\frac{m^2 g}{2b}',
            ],
          },
        ],
        finalAnswer: 'E_{\\text{diss}} = mgh - \\frac{m^2 g}{2b}',
      },
    ],
    quiz: [
      {
        id: 'q3-1',
        question:
          'When the falling ball reaches half its terminal speed ($v = \\frac{1}{2}v_t$), what is its downward acceleration?',
        options: ['$\\frac{1}{4}g$', '$\\frac{1}{2}g$', '$\\frac{3}{4}g$', '$g$'],
        correctIndex: 2,
        explanation:
          'Because drag depends on $v^2$, at half terminal speed drag is only $\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$ of $mg$, leaving $a = \\frac{3}{4}g$.',
        steps: [
          {
            label: 'Step 1: Write $a$ Using $bv_t^2 = mg$',
            content: 'Factor $g$ out of $a = g - \\frac{b}{m}v^2$:',
            equation: 'a = g\\left(1 - \\frac{v^2}{v_t^2}\\right)',
          },
          {
            label: 'Step 2: Plug in $v = \\frac{1}{2}v_t$',
            content: 'Square the half:',
            equation: 'a = g\\left(1 - \\frac{1}{4}\\right) = \\frac{3}{4}g',
          },
        ],
      },
      {
        id: 'q3-2',
        question:
          'Ball B has the same size (same $b$) as Ball A but $4\\times$ the mass ($4m$). How does its terminal speed compare?',
        options: ['Same $v_t$', '$2v_t$', '$4v_t$', '$\\frac{1}{2}v_t$'],
        correctIndex: 1,
        explanation: 'Since $v_t = \\sqrt{mg/b} \\propto \\sqrt{m}$, quadrupling the mass doubles the terminal speed.',
        steps: [
          {
            label: 'Step 1: Compare Using $v_t = \\sqrt{mg/b}$',
            content: 'Substitute $4m$ in place of $m$:',
            equation: 'v_{t,B} = \\sqrt{\\frac{4mg}{b}} = 2\\sqrt{\\frac{mg}{b}} = 2v_{t,A}',
          },
        ],
      },
      {
        id: 'q3-3',
        question: 'Why is conservation of energy so effective for finding drag energy loss in part (e)?',
        options: [
          'Because air drag is constant throughout the fall.',
          'Because comparing total mechanical energy at the top ($mgh$) and bottom ($\\frac{1}{2}mv_t^2$) gives the loss directly without needing to track the changing drag force along the path.',
          'Because terminal speed does not depend on $b$.',
          'Because constant-acceleration formulas give the exact distance to reach terminal speed.',
        ],
        correctIndex: 1,
        explanation:
          'Energy conservation only needs the initial and final states: $E_{\\text{diss}} = mgh - \\frac{1}{2}mv_t^2$.',
        steps: [
          {
            label: 'Step 1: Apply Endpoint Energy Conservation',
            content: 'Initial energy is $mgh$; final kinetic energy at terminal speed is $\\frac{1}{2}mv_t^2$:',
            equation: 'E_{\\text{diss}} = E_{\\text{initial}} - E_{\\text{final}} = mgh - \\frac{1}{2}mv_t^2',
          },
        ],
      },
    ],
    flashcards: [
      {
        id: 'fc3-1',
        front: 'How do you find terminal speed $v_t$ for quadratic drag $F_d = bv^2$?',
        back: 'Set $F_{\\text{net}} = 0$ (weight equals drag): $mg = bv_t^2$.',
        equation: 'v_t = \\sqrt{\\frac{mg}{b}}',
      },
      {
        id: 'fc3-2',
        front: 'Energy dissipated by air drag over a fall of height $h$ ending at $v_t$',
        back: 'Subtract final kinetic energy from initial gravitational potential energy.',
        equation: 'E_{\\text{diss}} = mgh - \\frac{1}{2}mv_t^2 = mgh - \\frac{m^2 g}{2b}',
      },
    ],
  },

  // =========================================================================
  // PROBLEM 4: CART COLLISION SENSOR GRAPHS
  // =========================================================================
  {
    id: 4,
    slug: 'cart-collision-sensors',
    title: 'Cart Collision Sensor Graphs',
    subtitle: 'Average Acceleration, Impulse Area Under $F(t)$, Cart Mass & Energy Loss',
    worksheetTag: 'Mech 1 — Motion & Force Sensors',
    ibTopics: ['A.1', 'A.2', 'A.3'],
    ibAlignmentSummary:
      'IB SL A.1 Average Acceleration ($\\Delta v / \\Delta t$), A.2 Impulse = Area Under $F$–$t$ Graph ($J = \\Delta p$), A.3 Kinetic Energy Loss.',
    calculusPreview:
      'a_{\\text{avg}} = \\frac{v - u}{\\Delta t}, \\qquad |J| = \\text{Area under } F\\text{–}t\\text{ graph} = m|\\Delta v|',
    statement:
      'A motion sensor and a force sensor record the motion of a cart along a track. The cart is given a push so that it moves toward the force sensor and then collides with it. The two sensors record velocity $v(t)$ and contact force magnitude $F(t)$ as functions of time $t$ from $0.30\\text{ s}$ to $0.40\\text{ s}$.',
    givenSummary: [
      'From $v(t)$ graph: $u = +0.22\\text{ m s}^{-1}$ at $t_1 = 0.33\\text{ s}$ and $v = -0.18\\text{ m s}^{-1}$ at $t_2 = 0.37\\text{ s}$',
      'From $F(t)$ graph: triangular force pulse from $t_1 = 0.33\\text{ s}$ to $t_2 = 0.37\\text{ s}$ ($\\Delta t = 0.04\\text{ s}$)',
      'Peak force magnitude $F_{\\max} \\approx 40\\text{ N}$ at $t = 0.35\\text{ s}$',
    ],
    parts: [
      {
        id: 'a',
        label: '(a)',
        prompt:
          'Determine the cart’s average acceleration between $t = 0.33\\text{ s}$ and $t = 0.37\\text{ s}$.',
        steps: [
          {
            id: '4a-1',
            phase: 'Principle',
            title: 'Read Signed Velocities from the Graph & Apply Average Acceleration',
            explanation:
              'Read the velocities at the start and end of contact directly off the $v(t)$ graph: $u = +0.22\\text{ m s}^{-1}$ at $t_1 = 0.33\\text{ s}$ and $v = -0.18\\text{ m s}^{-1}$ at $t_2 = 0.37\\text{ s}$. Keep the negative sign after rebound because the cart reversed direction!',
            formula: 'a_{\\text{avg}} = \\frac{\\Delta v}{\\Delta t} = \\frac{v - u}{t_2 - t_1}',
            visual: 'p4-rebound-vectors',
            equations: [
              '\\Delta v = v - u = (-0.18) - (+0.22) = -0.40\\text{ m s}^{-1}',
              '\\Delta t = t_2 - t_1 = 0.37 - 0.33 = 0.04\\text{ s}',
              'a_{\\text{avg}} = \\frac{-0.40\\text{ m s}^{-1}}{0.04\\text{ s}} = -10\\text{ m s}^{-2}',
            ],
            note: 'The minus sign confirms the acceleration is directed away from the force sensor (opposite the initial velocity).',
          },
        ],
        finalAnswer: 'a_{\\text{avg}} = -10\\text{ m s}^{-2} \\quad (\\text{magnitude } 10\\text{ m s}^{-2})',
      },
      {
        id: 'b',
        label: '(b)',
        prompt: 'Determine the magnitude of the change in the cart’s momentum during the collision.',
        steps: [
          {
            id: '4b-1',
            phase: 'Principle',
            title: 'Impulse Equals the Area Under the Force–Time Graph',
            explanation:
              'By the IB SL impulse–momentum theorem, the magnitude of momentum change $|\\Delta p|$ equals the impulse $|J|$, which is the geometric area under the $F(t)$ pulse. Here the pulse is a symmetric triangle with base $\\Delta t = 0.37 - 0.33 = 0.04\\text{ s}$ and peak height $F_{\\max} = 40\\text{ N}$:',
            formula: '|\\Delta p| = |J| = \\text{Area under } F\\text{–}t\\text{ graph} = \\text{Area}_{\\triangle} = \\frac{1}{2}\\times \\text{base} \\times \\text{height}',
            visual: 'p4-triangle-impulse',
            equations: [
              '|\\Delta p| = \\frac{1}{2}(0.04\\text{ s})(40\\text{ N})',
              '|\\Delta p| = (0.02)(40) = 0.80\\text{ N s} = 0.80\\text{ kg m s}^{-1}',
            ],
            note: 'Because the force pulse is a triangle, impulse is found directly from the triangle area $\\frac{1}{2}\\times\\text{base}\\times\\text{height}$!',
          },
        ],
        finalAnswer: '|\\Delta p| = 0.80\\text{ N s} = 0.80\\text{ kg m s}^{-1}',
      },
      {
        id: 'c',
        label: '(c)',
        prompt: 'Determine the mass of the cart.',
        steps: [
          {
            id: '4c-1',
            phase: 'Evaluation',
            title: 'Rearrange $|\\Delta p| = m|\\Delta v|$ to Solve for Mass $m$',
            explanation:
              'From Part (b) we have $|\\Delta p| = 0.80\\text{ kg m s}^{-1}$, and from Part (a) we have $|\\Delta v| = |-0.40| = 0.40\\text{ m s}^{-1}$. Divide $|\\Delta p|$ by $|\\Delta v|$:',
            formula: '|\\Delta p| = m|\\Delta v| \\implies m = \\frac{|\\Delta p|}{|\\Delta v|}',
            equations: [
              'm = \\frac{0.80\\text{ kg m s}^{-1}}{0.40\\text{ m s}^{-1}} = 2.0\\text{ kg}',
            ],
          },
        ],
        finalAnswer: 'm = 2.0\\text{ kg}',
      },
      {
        id: 'd',
        label: '(d)',
        prompt: 'Determine the energy lost in the collision between the force sensor and the cart.',
        steps: [
          {
            id: '4d-1',
            phase: 'Substitution',
            title: 'Compute Initial and Final Kinetic Energies Separately',
            explanation:
              'Substitute $m = 2.0\\text{ kg}$ along with the approach speed $u = 0.22\\text{ m s}^{-1}$ and rebound speed $|v| = 0.18\\text{ m s}^{-1}$ into the kinetic energy formula:',
            formula: 'E_k = \\frac{1}{2} m v^2',
            equations: [
              'E_{k,i} = \\frac{1}{2}(2.0)(0.22)^2 = (1.0)(0.0484) = 0.0484\\text{ J}',
              'E_{k,f} = \\frac{1}{2}(2.0)(-0.18)^2 = (1.0)(0.0324) = 0.0324\\text{ J}',
            ],
          },
          {
            id: '4d-2',
            phase: 'Result',
            title: 'Subtract Final From Initial to Find Energy Dissipated',
            explanation:
              'The difference between initial and final kinetic energy was lost as heat and sound during the impact:',
            formula: 'E_{\\text{lost}} = E_{k,i} - E_{k,f}',
            equations: ['E_{\\text{lost}} = 0.0484 - 0.0324 = 0.016\\text{ J}'],
          },
        ],
        finalAnswer: 'E_{\\text{lost}} = 0.016\\text{ J}',
      },
    ],
    quiz: [
      {
        id: 'q4-1',
        question:
          'Why is the velocity change magnitude $|\\Delta v| = 0.40\\text{ m s}^{-1}$ rather than $0.04\\text{ m s}^{-1}$?',
        options: [
          'Because time is squared.',
          'Because the cart reverses direction ($+0.22$ to $-0.18$), so $\\Delta v = -0.18 - 0.22 = -0.40\\text{ m s}^{-1}$.',
          'Because mass equals $2.0\\text{ kg}$.',
          'Because force is measured in newtons.',
        ],
        correctIndex: 1,
        explanation:
          'Velocity is a vector! Rebounding reverses the sign, so you subtract signed velocities: $-0.18 - (+0.22) = -0.40\\text{ m s}^{-1}$.',
        steps: [
          {
            label: 'Step 1: Subtract Signed Velocities',
            content: 'Apply $\\Delta v = v - u$ with $u = +0.22$ and $v = -0.18$:',
            equation: '\\Delta v = -0.18 - (+0.22) = -0.40\\text{ m s}^{-1}',
          },
        ],
      },
      {
        id: 'q4-2',
        question: 'Which feature of the force–time graph gives the change in momentum $\\Delta p$?',
        options: [
          'The peak value $F_{\\max}$',
          'The steepest slope of the $F$–$t$ graph',
          'The area under the $F$–$t$ graph',
          'The collision duration $\\Delta t$ alone',
        ],
        correctIndex: 2,
        explanation:
          'Impulse equals the area under the force–time graph, which equals the change in momentum $\\Delta p$.',
        steps: [
          {
            label: 'Step 1: Recall IB SL Impulse–Momentum Theorem',
            content: 'Impulse $J$ is the area under the $F$–$t$ graph and equals $\\Delta p$:',
            equation: '\\Delta p = J = \\text{Area under } F(t) = \\frac{1}{2}(0.04)(40) = 0.80\\text{ N s}',
          },
        ],
      },
      {
        id: 'q4-3',
        question: 'How can you tell immediately from the $v(t)$ graph that the collision is inelastic?',
        options: [
          'The force peak is triangular.',
          'The rebound speed ($0.18\\text{ m s}^{-1}$) is smaller than the approach speed ($0.22\\text{ m s}^{-1}$), so $E_{k,f} < E_{k,i}$.',
          'The collision lasts $0.04\\text{ s}$.',
          'The velocity crosses zero.',
        ],
        correctIndex: 1,
        explanation:
          'In an elastic rebound off a fixed sensor, speed would be unchanged ($0.22\\text{ m s}^{-1}$). A slower rebound proves kinetic energy was lost.',
        steps: [
          {
            label: 'Step 1: Compare Approach and Rebound Speeds',
            content: 'Since $|v_f| = 0.18 < |v_i| = 0.22$, kinetic energy $\\frac{1}{2}mv^2$ decreased during the collision.',
          },
        ],
      },
    ],
    flashcards: [
      {
        id: 'fc4-1',
        front: 'Impulse from a triangular $F(t)$ sensor graph',
        back: 'Take the area of the triangle: $\\frac{1}{2} \\times \\text{base } (\\Delta t) \\times \\text{height } (F_{\\max})$, and set equal to $m|\\Delta v|$.',
        equation: '|\\Delta p| = \\frac{1}{2} F_{\\max}\\Delta t = m|v - u|',
      },
      {
        id: 'fc4-2',
        front: 'Common sign trap in rebound collisions',
        back: 'Always assign $+$ to approach and $-$ to rebound so $|\\Delta v| = |v_{\\text{after}}| + |v_{\\text{before}}|$, not their difference!',
        equation: '\\Delta v = (-0.18) - (+0.22) = -0.40\\text{ m s}^{-1}',
      },
    ],
  },

  // =========================================================================
  // PROBLEM 5: ROLLING CART WITH 4 DISK TIRES & SPRING
  // =========================================================================
  {
    id: 5,
    slug: 'rolling-cart-and-spring',
    title: 'Rolling Cart with 4 Disk Tires & Spring',
    subtitle: 'Total Inertia, Energy Conservation with Rolling Wheels & Spring Compression',
    worksheetTag: 'Mech 2 — Rolling Cart & Spring Bumper',
    ibTopics: ['A.2', 'A.3'],
    ibAlignmentSummary:
      'IB SL A.3 Conservation of Energy ($E_p \\to E_k \\to E_H = \\frac{1}{2}kx^2$), paired with given solid-disk rolling inertia $I = \\frac{1}{2}Mr^2$.',
    extensionBadge: 'Uses Given Rotational Inertia $I_{\\text{disk}} = \\frac{1}{2}Mr^2$',
    calculusPreview:
      '2mgh = \\frac{1}{2}(2m)v^2 + \\frac{1}{2}I_{\\text{tot}}\\left(\\frac{v}{r}\\right)^2 = \\frac{1}{2}k x_m^2',
    statement:
      'A cart is made of a block of mass $m$ and four solid rubber tires each of mass $m/4$ and radius $r$. Each tire may be considered to be a solid disk (rotational inertia $\\frac{1}{2}MR^2$). The cart is released from rest and rolls without slipping from the top of an inclined plane of height $h$, then rolls across a horizontal surface into a spring bumper of spring constant $k$. Express all algebraic answers in terms of the given quantities ($m, r, h, k$) and fundamental constants.',
    givenSummary: [
      'Cart body mass $m$; 4 solid disk tires each of mass $M = m/4$ and radius $r$',
      'Total cart mass $M_{\\text{tot}} = m + 4(m/4) = 2m$',
      'Incline vertical height $h$; ideal spring constant $k$',
      'Rolls without slipping ($\\omega = v/r$)',
    ],
    parts: [
      {
        id: 'a',
        label: '(a)',
        prompt: 'Determine the total rotational inertia of all four tires.',
        steps: [
          {
            id: '5a-1',
            phase: 'Substitution',
            title: 'Find the Rotational Inertia of One Solid-Disk Tire',
            explanation:
              'The problem gives the solid-disk inertia formula $I_{\\text{disk}} = \\frac{1}{2}MR^2$. Substitute one tire’s mass $M = \\frac{m}{4}$ and radius $R = r$:',
            formula: 'I_{\\text{disk}} = \\frac{1}{2} M R^2',
            equations: [
              'I_{\\text{1 tire}} = \\frac{1}{2}\\left(\\frac{m}{4}\\right)r^2 = \\frac{1}{8}mr^2',
            ],
          },
          {
            id: '5a-2',
            phase: 'Result',
            title: 'Sum Over All Four Identical Tires',
            explanation:
              'Rotational inertia is additive for bodies spinning at the same angular speed $\\omega = v/r$, so multiply by $4$:',
            formula: 'I_{\\text{tot}} = 4 \\times I_{\\text{1 tire}}',
            equations: [
              'I_{\\text{tot}} = 4\\left(\\frac{1}{8}mr^2\\right) = \\frac{4}{8}mr^2 = \\frac{1}{2}mr^2',
            ],
          },
        ],
        finalAnswer: 'I_{\\text{tot}} = \\frac{1}{2}mr^2',
      },
      {
        id: 'b',
        label: '(b)',
        prompt: 'Determine the speed $v$ of the cart when it reaches the bottom of the incline.',
        steps: [
          {
            id: '5b-1',
            phase: 'Principle',
            title: 'Include Total Mass ($2m$) in Conservation of Mechanical Energy',
            explanation:
              'First sum the total mass of the cart: body $m$ plus four tires of $m/4$ gives $M_{\\text{tot}} = m + 4(m/4) = 2m$. At the top of the ramp, all energy is gravitational potential $E_p = M_{\\text{tot}}gh$. At the bottom, it splits into **translational** kinetic energy of the entire $2m$ cart plus **rotational** kinetic energy of the 4 spinning tires:',
            formula: 'M_{\\text{tot}} g h = \\frac{1}{2} M_{\\text{tot}} v^2 + \\frac{1}{2} I_{\\text{tot}} \\omega^2',
            visual: 'p5-rolling-energy',
            equations: [
              'M_{\\text{tot}} = m + 4\\left(\\frac{m}{4}\\right) = 2m',
              '(2m)gh = \\frac{1}{2}(2m)v^2 + \\frac{1}{2}I_{\\text{tot}}\\omega^2',
            ],
          },
          {
            id: '5b-2',
            phase: 'Substitution',
            title: 'Substitute $I_{\\text{tot}} = \\frac{1}{2}mr^2$ and Rolling Condition $\\omega = v/r$',
            explanation:
              'Because the tires roll without slipping, $\\omega = v/r$. Plug both in, cancel $r^2$, and combine the like $mv^2$ terms:',
            formula: '\\omega = \\frac{v}{r} \\qquad \\text{and} \\qquad I_{\\text{tot}} = \\frac{1}{2}mr^2',
            equations: [
              '2mgh = mv^2 + \\frac{1}{2}\\left(\\frac{1}{2}mr^2\\right)\\left(\\frac{v}{r}\\right)^2',
              '2mgh = mv^2 + \\frac{1}{4}mv^2 = \\left(1 + \\frac{1}{4}\\right)mv^2 = \\frac{5}{4}mv^2',
            ],
          },
          {
            id: '5b-3',
            phase: 'Result',
            title: 'Cancel $m$ and Solve for $v$',
            explanation: 'Divide both sides by $m$, multiply by $\\frac{4}{5}$, and take the square root:',
            equations: [
              '2gh = \\frac{5}{4}v^2 \\implies v^2 = \\frac{8}{5}gh',
              'v = \\sqrt{\\frac{8}{5}gh}',
            ],
            note: 'Notice $\\sqrt{\\frac{8}{5}gh} < \\sqrt{2gh}$ because $20\\%$ of the kinetic energy goes into spinning the four wheels!',
          },
        ],
        finalAnswer: 'v = \\sqrt{\\frac{8}{5}gh}',
      },
      {
        id: 'c',
        label: '(c)',
        prompt:
          'After rolling down the incline and across the horizontal surface, the cart collides with a bumper of negligible mass attached to an ideal spring of constant $k$. Determine the maximum compression $x_m$ of the spring.',
        steps: [
          {
            id: '5c-1',
            phase: 'Principle',
            title: 'Conserve Energy Directly from Top of Ramp to Full Stop at Spring',
            explanation:
              'At maximum compression $x_m$, the cart momentarily stops completely ($v = 0$ and $\\omega = 0$). Since there is no friction loss, **all** initial gravitational potential energy $(2m)gh$ has converted into IB SL elastic potential energy $E_H = \\frac{1}{2}k x_m^2$:',
            formula: 'E_{p,\\text{top}} = E_{H,\\text{spring}} \\implies M_{\\text{tot}} g h = \\frac{1}{2} k x_m^2',
            equations: ['2mgh = \\frac{1}{2}k x_m^2'],
            note: 'Even simpler: you don’t even need $I_{\\text{tot}}$ here—all initial gravitational energy goes into the spring.',
          },
          {
            id: '5c-2',
            phase: 'Result',
            title: 'Isolate $x_m$ Step by Step',
            explanation: 'Multiply both sides by $2$, divide by $k$, and take the square root (pulling $\\sqrt{4} = 2$ outside):',
            equations: [
              '4mgh = k x_m^2 \\implies x_m^2 = \\frac{4mgh}{k}',
              'x_m = \\sqrt{\\frac{4mgh}{k}} = 2\\sqrt{\\frac{mgh}{k}}',
            ],
          },
        ],
        finalAnswer: 'x_m = 2\\sqrt{\\frac{mgh}{k}}',
      },
      {
        id: 'd',
        label: '(d)',
        prompt:
          'Now assume that the bumper has a non-negligible mass. After the collision with the bumper, the spring is compressed to a maximum distance of $90\\%$ of $x_m$. Give a reasonable explanation for this decrease.',
        steps: [
          {
            id: '5d-1',
            phase: 'Concept',
            title: 'Inelastic Collision with a Massive Bumper Dissipates Mechanical Energy',
            explanation:
              'When the moving cart strikes a **massive** bumper and moves together with it, the collision is **inelastic**: momentum is conserved, but part of the cart’s kinetic energy is permanently converted into **thermal energy, sound, and deformation** during impact, leaving less energy to compress the spring.',
          },
          {
            id: '5d-2',
            phase: 'Evaluation',
            title: 'Quantify the Exact Percentage of Energy Lost ($E_H \\propto x^2$)',
            explanation:
              'Compare the new stored elastic energy at $x = 0.90\\,x_m$ to the original stored energy at $x_m$:',
            formula: 'E_H = \\frac{1}{2}k x^2 \\implies \\frac{E_{H,\\text{new}}}{E_{H,\\text{old}}} = \\left(\\frac{x_{\\text{new}}}{x_m}\\right)^2',
            equations: [
              '\\frac{E_{H,\\text{new}}}{E_{H,\\text{old}}} = \\frac{\\frac{1}{2}k(0.90\\,x_m)^2}{\\frac{1}{2}k x_m^2} = (0.90)^2 = 0.81 = 81\\%',
              '\\text{Percentage lost} = 100\\% - 81\\% = 19\\%',
            ],
          },
        ],
        finalAnswer:
          '\\text{Inelastic impact with the massive bumper dissipates } 19\\% \\text{ of the energy as heat/sound } (0.90^2 = 0.81).',
      },
    ],
    quiz: [
      {
        id: 'q5-1',
        question:
          'In part (c), if the four tires were replaced with hollow hoops of the same mass $m/4$ (larger $I$), how would the maximum spring compression $x_m$ change?',
        options: [
          '$x_m$ would decrease because the cart moves slower.',
          '$x_m$ would increase because hoops store more rotational energy.',
          '$x_m$ stays identical ($2\\sqrt{mgh/k}$) because all initial $2mgh$ still converts into $\\frac{1}{2}kx_m^2$ when the cart stops.',
          '$x_m$ would halve.',
        ],
        correctIndex: 2,
        explanation:
          'At maximum compression the cart is completely at rest ($v = 0, \\omega = 0$), so total initial $E_p = 2mgh$ still equals $\\frac{1}{2}kx_m^2$ regardless of tire shape!',
        steps: [
          {
            label: 'Step 1: Compare Start and Stop Energies',
            content: 'Both $E_{k,\\text{trans}}$ and $E_{k,\\text{rot}}$ are zero at the start and at maximum compression:',
            equation: '2mgh = \\frac{1}{2}kx_m^2 \\implies x_m = 2\\sqrt{\\frac{mgh}{k}}',
          },
        ],
      },
      {
        id: 'q5-2',
        question:
          'If maximum spring compression drops to $90\\%$ of $x_m$, what percentage of the mechanical energy was lost?',
        options: ['$10\\%$', '$19\\%$', '$20\\%$', '$81\\%$'],
        correctIndex: 1,
        explanation:
          'Because $E_H = \\frac{1}{2}kx^2$, $0.90^2 = 0.81$ of the energy remains, so $1 - 0.81 = 19\\%$ was lost.',
        steps: [
          {
            label: 'Step 1: Use $E_H \\propto x^2$',
            content: 'Square the compression ratio $0.90$:',
            equation: '\\text{Fraction lost} = 1 - (0.90)^2 = 1 - 0.81 = 0.19 = 19\\%',
          },
        ],
      },
      {
        id: 'q5-3',
        question: 'What is the total mass of the cart (body mass $m$ plus 4 tires of mass $m/4$ each)?',
        options: ['$m$', '$\\frac{5}{4}m$', '$2m$', '$4m$'],
        correctIndex: 2,
        explanation: 'Add the body and all 4 tires: $M_{\\text{tot}} = m + 4(m/4) = 2m$.',
        steps: [
          {
            label: 'Step 1: Sum Body + 4 Tires',
            content: 'Include all four tires in total mass:',
            equation: 'M_{\\text{tot}} = m + 4\\left(\\frac{m}{4}\\right) = 2m',
          },
        ],
      },
    ],
    flashcards: [
      {
        id: 'fc5-1',
        front: 'Biggest trap in Problem 5 (Rolling Cart)',
        back: 'Forgetting to add the 4 tires to the cart body! Total mass is $M_{\\text{tot}} = m + 4(m/4) = 2m$, so $E_p = 2mgh$.',
        equation: 'M_{\\text{tot}} = 2m, \\qquad I_{\\text{tot}} = 4\\left(\\frac{1}{2}\\cdot\\frac{m}{4}r^2\\right) = \\frac{1}{2}mr^2',
      },
      {
        id: 'fc5-2',
        front: 'Fast IB SL way to find max spring compression $x_m$ in part (c)',
        back: 'Jump straight from top of ramp to full stop at max compression: $2mgh = \\frac{1}{2}kx_m^2$.',
        equation: 'x_m = 2\\sqrt{\\frac{mgh}{k}}',
      },
    ],
  },
];
