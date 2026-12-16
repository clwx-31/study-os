import { ProblemData } from '../types';

export const PROBLEMS_1_TO_5: ProblemData[] = [
  // =========================================================================
  // PROBLEM 1: BALLISTIC PENDULUM
  // =========================================================================
  {
    id: 1,
    slug: 'ballistic-pendulum',
    title: 'Ballistic Pendulum',
    subtitle: 'Inelastic Momentum Conservation, Energy Conservation & Pendulum Tension',
    worksheetTag: 'Mech 1 — Ballistic Pendulum',
    ibTopics: ['A.2', 'A.3'],
    ibAlignmentSummary:
      'IB SL A.2 Conservation of Linear Momentum & Circular Motion ($F_c = mv^2/\\ell$), A.3 Conservation of Mechanical Energy ($E_k \\to E_p$).',
    calculusPreview:
      'mv_0 = (m+M_0)v_f, \\qquad \\frac{1}{2}(m+M_0)v_f^2 = (m+M_0)g\\ell(1-\\cos\\theta_{\\max})',
    statement:
      'In a laboratory experiment, you wish to determine the initial speed of a dart just after it leaves a dart gun. The dart, of mass $m$, is fired with the gun very close to a wooden block of mass $M_0$, which hangs from a cord of length $\\ell$ and negligible mass. Assume the size of the block is negligible compared to $\\ell$, and the dart is moving horizontally when it hits the left side of the block at its center and becomes embedded in it. The block swings up to a maximum angle $\\theta_{\\max}$ from the vertical. Express your answers in terms of $m$, $M_0$, $\\ell$, $\\theta_{\\max}$, and $g$.',
    givenSummary: [
      'Dart mass $m$, fired horizontally at initial speed $v_0$',
      'Hanging wooden block mass $M_0$ on massless cord of length $\\ell$',
      'Completely inelastic collision (dart embeds), then swings to maximum angle $\\theta_{\\max}$',
      'Lab equipment for part (c): Meter stick, Stopwatch, Set of known masses, Protractor, $5\\text{ m}$ of string, Five more blocks of mass $M_0$, Spring',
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
              'Never apply energy conservation across an inelastic impact because thermal energy and sound are lost as the dart embeds. Instead, use **conservation of linear momentum** during the instant of impact, then **conservation of mechanical energy** during the smooth swing upward.',
          },
          {
            id: '1a-2',
            phase: 'Substitution',
            title: 'Stage 1 — Conservation of Horizontal Momentum Across Impact',
            explanation:
              'During the brief collision, no net horizontal external force acts on the dart–block system, so total horizontal momentum before impact equals total momentum immediately after:',
            equations: [
              'p_{\\text{before}} = p_{\\text{after}} \\implies m v_0 = (m + M_0) v_f',
              'v_0 = \\frac{m + M_0}{m}\\,v_f',
            ],
          },
          {
            id: '1a-3',
            phase: 'Concept',
            title: 'Stage 2 — Geometry of the Vertical Rise $h$',
            explanation:
              'At the lowest point, the block is a distance $\\ell$ below the pivot. At angle $\\theta_{\\max}$, its vertical distance below the pivot is $\\ell\\cos\\theta_{\\max}$, so its vertical height gain is:',
            equations: ['h = \\ell - \\ell\\cos\\theta_{\\max} = \\ell(1 - \\cos\\theta_{\\max})'],
          },
          {
            id: '1a-4',
            phase: 'Evaluation',
            title: 'Apply Conservation of Mechanical Energy to the Swing',
            explanation:
              'Cord tension always acts perpendicular to the circular path ($W_T = T s\\cos 90^\\circ = 0$), so all kinetic energy just after impact converts into gravitational potential energy at the top:',
            equations: [
              'E_{k,\\text{bottom}} = \\Delta E_{p,\\text{top}}',
              '\\frac{1}{2}(m + M_0)v_f^2 = (m + M_0)g\\ell(1 - \\cos\\theta_{\\max})',
              'v_f = \\sqrt{2g\\ell(1 - \\cos\\theta_{\\max})}',
            ],
            note: 'Notice that the combined mass $(m + M_0)$ cancels cleanly from both sides of the swing energy equation.',
          },
          {
            id: '1a-5',
            phase: 'Result',
            title: 'Substitute $v_f$ Back into Momentum Conservation',
            explanation:
              'Substitute $v_f$ into $v_0 = \\frac{m+M_0}{m}v_f$ to obtain the dart’s launch speed purely in terms of the allowed variables:',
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
            title: 'Circular Motion at the Lowest Point of the Swing',
            explanation:
              'With negligible air resistance, the block returns to the bottom with the same speed $v_f^2 = 2g\\ell(1 - \\cos\\theta_{\\max})$. At the bottom, tension $T$ pulls upward toward the center and weight $(m+M_0)g$ pulls downward. By IB SL circular motion ($F_{\\text{net}} = F_c = \\frac{mv^2}{r}$):',
            equations: ['T - (m + M_0)g = \\frac{(m + M_0)v_f^2}{\\ell}'],
          },
          {
            id: '1b-2',
            phase: 'Substitution',
            title: 'Substitute $v_f^2 = 2g\\ell(1 - \\cos\\theta_{\\max})$',
            explanation:
              'Plug in $v_f^2$ and cancel $\\ell$ to simplify the centripetal term:',
            equations: [
              'T = (m + M_0)g + \\frac{(m + M_0)\\cdot 2g\\ell(1 - \\cos\\theta_{\\max})}{\\ell}',
              'T = (m + M_0)g\\bigl[1 + 2(1 - \\cos\\theta_{\\max})\\bigr]',
            ],
          },
          {
            id: '1b-3',
            phase: 'Result',
            title: 'Simplify the Tension Expression',
            explanation: 'Combine the constants inside the brackets:',
            equations: ['T = (m + M_0)g(3 - 2\\cos\\theta_{\\max})'],
            note: 'Sanity check: if $\\theta_{\\max} = 0^\\circ$ (hanging at rest), $\\cos 0^\\circ = 1 \\implies T = (m+M_0)g$. If $\\theta_{\\max} = 90^\\circ$, $T = 3(m+M_0)g$.',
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
              'Fire the dart horizontally from a known tabletop height $H$ above the floor (measured with the **meter stick**) and measure the horizontal landing range $R$ on the floor. No stopwatch is needed!',
            equations: [
              '\\text{Vertical SUVAT } (u_y = 0): \\quad H = \\frac{1}{2}gt^2 \\implies t = \\sqrt{\\frac{2H}{g}}',
              '\\text{Horizontal } (a_x = 0): \\quad R = v_0 t \\implies v_0 = R\\sqrt{\\frac{g}{2H}}',
            ],
          },
          {
            id: '1c-2',
            phase: 'Concept',
            title: 'Method B (Using the Spring): Calibrate $k$, then Use Energy',
            explanation:
              'Hang known masses $m_i$ from the **spring** and measure static extensions $\\Delta x_i$ with the meter stick. Plot $m_i g$ vs. $\\Delta x_i$; the slope gives $k$. Then mount the spring horizontally, fire the dart into a block attached to the spring, measure max compression $x_{\\max}$, and apply momentum + elastic energy conservation:',
            equations: [
              '\\frac{1}{2}(m+M_0)v_f^2 = \\frac{1}{2}k x_{\\max}^2 \\implies v_0 = \\frac{m+M_0}{m}\\sqrt{\\frac{k}{m+M_0}}\\,x_{\\max}',
            ],
          },
          {
            id: '1c-3',
            phase: 'Concept',
            title: 'Control Uncertainties for Full IB Lab Marks',
            explanation:
              'Repeat at least 5 trials to calculate a mean and reduce random uncertainty, verify the gun barrel is level using the protractor, and avoid human reaction-time error from a stopwatch.',
          },
        ],
        finalAnswer:
          '\\text{Horizontal launch from height } H \\text{ to range } R: \\quad v_0 = R\\sqrt{\\frac{g}{2H}}',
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
    ],
  },

  // =========================================================================
  // PROBLEM 2: VISCOUS PENETRATION & PLANET TUNNEL
  // =========================================================================
  {
    id: 2,
    slug: 'drag-penetration-and-planet-tunnel',
    title: 'Viscous Penetration & Planet Tunnel',
    subtitle: 'Linear Drag Stopping Distance (Gentle Calculus) & Uniform Sphere Gravity',
    worksheetTag: 'Mech 1(d) & Mech 2 — Drag & Gravity',
    ibTopics: ['A.1', 'A.2', 'D.1'],
    ibAlignmentSummary:
      'Gentle calculus for variable drag force $F = -bv$, plus IB SL D.1 Universal Gravitation $F_g = GMm/r^2$ inside and outside a uniform planet.',
    extensionBadge: 'Gentle Calculus Step (Mech 1d) + Shell Result (Mech 2)',
    calculusPreview:
      'm\\frac{dv}{dt} = -bv \\implies x_{\\max} = \\frac{mv_0}{b}, \\qquad F_g(r < R) = \\frac{4}{3}\\pi G\\rho m r',
    statement:
      'This worksheet page contains two mechanics problems: **Mech 1(d)** analyzes a dart shot at speed $v_0$ into a fixed wooden block that exerts a velocity-dependent resistive force $\\mathbf{F} = -b\\mathbf{v}$, and **Mech 2** analyzes a ball of mass $m$ moving inside a narrow diametric tunnel drilled through a spherical, nonrotating planet of radius $R$ and uniform density $\\rho$.',
    givenSummary: [
      'Mech 1(d): Dart mass $m$, entry speed $v_0$, resistive force $\\mathbf{F} = -b\\mathbf{v}$ inside fixed block',
      'Mech 2: Spherical planet of radius $R$, uniform mass density $\\rho$, ball of mass $m$ at distance $r$ from center',
    ],
    parts: [
      {
        id: '1d',
        label: 'Mech 1(d)',
        prompt:
          'The dart is now shot into a block of wood that is fixed in place. The block exerts a force $\\mathbf{F} = -b\\mathbf{v}$ on the dart, where $b$ is a positive constant and $\\mathbf{v}$ is the velocity of the dart. Derive an expression for the distance $x_{\\max}$ the dart penetrates into the block before stopping.',
        steps: [
          {
            id: '2-1d-1',
            phase: 'Principle',
            title: 'Why SUVAT Cannot Be Used Here',
            explanation:
              'Because the retarding force $F = -bv$ shrinks as the dart slows down, the acceleration $a = -\\frac{b}{m}v$ is **not constant**. This is a great place for one short, clean calculus step using $v = \\frac{dx}{dt}$!',
            equations: ['F_{\\text{net}} = ma \\implies m\\frac{dv}{dt} = -b\\,v = -b\\frac{dx}{dt}'],
          },
          {
            id: '2-1d-2',
            phase: 'Integral Setup',
            title: 'Cancel $dt$ — Velocity and Position Are Simply Proportional!',
            explanation:
              'Since $v = \\frac{dx}{dt}$, both sides are time derivatives. Multiplying by $dt$ gives a super simple direct relationship between a tiny change in speed $dv$ and a tiny step forward $dx$:',
            equations: ['m\\,dv = -b\\,dx'],
            note: 'No messy exponentials or logarithms needed—just add up all the tiny changes from start to stop!',
          },
          {
            id: '2-1d-3',
            phase: 'Evaluation',
            title: 'Sum (Integrate) from Entry $(v = v_0, x = 0)$ to Stop $(v = 0, x = x_{\\max})$',
            explanation:
              'Adding up all changes $dv$ from $v_0$ to $0$ gives $(0 - v_0) = -v_0$, and adding up $dx$ from $0$ to $x_{\\max}$ gives $x_{\\max}$:',
            equations: [
              'm\\int_{v_0}^{0} dv = -b\\int_{0}^{x_{\\max}} dx',
              'm(0 - v_0) = -b\\,x_{\\max} \\implies -mv_0 = -b\\,x_{\\max}',
            ],
          },
          {
            id: '2-1d-4',
            phase: 'Result',
            title: 'Solve for Maximum Penetration Distance $x_{\\max}$',
            explanation: 'Divide both sides by $-b$:',
            equations: ['x_{\\max} = \\frac{mv_0}{b}'],
            note: 'Unit check: $\\frac{\\text{kg}\\cdot\\text{m s}^{-1}}{\\text{kg s}^{-1}} = \\text{m}$. Doubling $v_0$ doubles the penetration depth.',
          },
        ],
        finalAnswer: 'x_{\\max} = \\frac{mv_0}{b}',
      },
      {
        id: '2a',
        label: 'Mech 2(a)',
        prompt:
          'Show that the force on the ball of mass $m$ at a distance $r < R$ from the center of the uniform planet is given by $F = -\\frac{4}{3}\\pi G\\rho m r$.',
        steps: [
          {
            id: '2-2a-1',
            phase: 'Principle',
            title: 'Shell Result: Only Mass Inside Radius $r$ Pulls on the Ball',
            explanation:
              'By symmetry of a uniform sphere, all the spherical shells **outside** radius $r$ cancel out completely. Only the inner sphere of radius $r$ pulls the ball toward the planet’s center.',
          },
          {
            id: '2-2a-2',
            phase: 'Substitution',
            title: 'Find the Enclosed Mass Using Density $\\rho = M/V$',
            explanation:
              'Using the volume of a sphere $V = \\frac{4}{3}\\pi r^3$ and uniform density $\\rho$:',
            equations: ['M_{\\text{enc}} = \\rho V = \\frac{4}{3}\\pi\\rho r^3'],
          },
          {
            id: '2-2a-3',
            phase: 'Evaluation',
            title: 'Substitute $M_{\\text{enc}}$ into IB SL Universal Gravitation',
            explanation:
              'Apply $F_g = \\frac{GM_{\\text{enc}}m}{r^2}$ (with a minus sign because gravity pulls radially inward toward $r = 0$):',
            equations: [
              'F(r) = -\\frac{G M_{\\text{enc}} m}{r^2} = -\\frac{G\\left(\\frac{4}{3}\\pi\\rho r^3\\right)m}{r^2}',
              'F(r) = -\\frac{4}{3}\\pi G\\rho m r',
            ],
            note: 'Notice $F \\propto -r$ matches Hooke’s law ($F = -kx$)—so a ball dropped down the tunnel executes Simple Harmonic Motion!',
          },
        ],
        finalAnswer: 'F(r) = -\\frac{4}{3}\\pi G\\rho m r \\quad (0 \\le r \\le R)',
      },
      {
        id: '2b',
        label: 'Mech 2(b)',
        prompt:
          'On the axes from $r = 0$ to $r = 5R$, sketch the gravitational force $F(r)$ on the ball as a function of distance $r$ from the center of the planet.',
        steps: [
          {
            id: '2-2b-1',
            phase: 'Concept',
            title: 'Region 1 — Inside the Planet ($0 \\le r \\le R$): Straight Line',
            explanation:
              'Inside the planet, $|F(r)| = \\frac{4}{3}\\pi G\\rho m r$ increases **linearly** from $F(0) = 0$ at the center to a maximum value $F_R = \\frac{GMm}{R^2}$ at the surface $r = R$.',
          },
          {
            id: '2-2b-2',
            phase: 'Concept',
            title: 'Region 2 — Outside the Planet ($r \\ge R$): Inverse-Square Curve',
            explanation:
              'Outside the planet, all of the planet’s mass $M$ is enclosed, so standard IB SL gravitation gives $|F(r)| = \\frac{GMm}{r^2} = F_R\\left(\\frac{R}{r}\\right)^2$:',
            equations: [
              '|F(2R)| = \\frac{1}{4}F_R, \\quad |F(3R)| = \\frac{1}{9}F_R, \\quad |F(4R)| = \\frac{1}{16}F_R, \\quad |F(5R)| = \\frac{1}{25}F_R',
            ],
          },
          {
            id: '2-2b-3',
            phase: 'Diagram',
            title: 'Sketch of $F(r)$ from $r = 0$ to $r = 5R$',
            explanation:
              'Plot a straight diagonal line from $(0,0)$ to $(R, F_R)$ (or $-F_R$ if signed), joined smoothly at $r = R$ to a $1/r^2$ curve approaching zero:',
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
          'If a dart enters a fixed viscous block ($F = -bv$) with double the entry speed ($2v_0$), how does its stopping distance $x_{\\max}$ change?',
        options: [
          'It stays the same.',
          'It doubles ($2x_{\\max}$).',
          'It quadruples ($4x_{\\max}$).',
          'It increases by $\\sqrt{2}$.',
        ],
        correctIndex: 1,
        explanation:
          'From $m\\,dv = -b\\,dx$, stopping distance is $x_{\\max} = mv_0/b$, which is directly proportional to $v_0$ (unlike constant friction where $x \\propto v_0^2$).',
        steps: [
          {
            label: 'Step 1: Relate $dv$ and $dx$',
            content: 'From $m\\frac{dv}{dt} = -b\\frac{dx}{dt}$, cancel $dt$ to get $m\\,dv = -b\\,dx$.',
          },
          {
            label: 'Step 2: Solve for Stopping Distance',
            content: 'Summing from $v_0$ to $0$ gives $x_{\\max} = \\frac{mv_0}{b}$, which scales linearly with $v_0$.',
            equation: 'x_{\\max}(2v_0) = \\frac{m(2v_0)}{b} = 2x_{\\max}',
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
        front: 'Stopping distance for linear viscous drag $F = -bv$',
        back: 'Write $m\\frac{dv}{dt} = -b\\frac{dx}{dt} \\implies m\\,dv = -b\\,dx$, then sum from $v_0$ to $0$.',
        equation: 'x_{\\max} = \\frac{mv_0}{b}',
      },
      {
        id: 'fc2-2',
        front: 'Gravitational force inside vs. outside a uniform planet of radius $R$',
        back: 'Inside ($r < R$): grows linearly ($F \\propto r$). Outside ($r > R$): drops as inverse square ($F \\propto 1/r^2$). Peaks at $r = R$.',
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
      'm\\frac{dv}{dt} = mg - bv^2, \\qquad v_t = \\sqrt{\\frac{mg}{b}}, \\qquad E_{\\text{diss}} = mgh - \\frac{1}{2}mv_t^2',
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
            title: 'Apply IB SL Newton’s Second Law ($F_{\\text{net}} = ma$)',
            explanation:
              'Taking downward as positive, the net force on the falling ball is $F_{\\text{net}} = mg - bv^2$, giving:',
            equations: ['a = \\frac{F_{\\text{net}}}{m} = g - \\frac{b}{m}v^2'],
          },
          {
            id: '3b-2',
            phase: 'Result',
            title: 'Acceleration Decreases from $g$ to $0$',
            explanation:
              'As the ball falls, its speed $v$ increases, so the upward drag $bv^2$ increases while weight $mg$ stays constant. Therefore the net downward force $mg - bv^2$ shrinks, and the magnitude of acceleration **decreases** continuously from $g$ down to $0$ at terminal speed.',
          },
        ],
        finalAnswer: '\\text{Decreases — as } v \\text{ rises, } bv^2 \\text{ grows, so } a = g - \\frac{b}{m}v^2 \\to 0.',
      },
      {
        id: 'c',
        label: '(c)',
        prompt:
          'Write, but do NOT solve, a differential equation for the instantaneous speed $v$ of the ball in terms of time $t$, the given quantities, and fundamental constants.',
        steps: [
          {
            id: '3c-1',
            phase: 'Principle',
            title: 'Replace $a$ with $\\frac{dv}{dt}$ in Newton’s Second Law',
            explanation:
              'Acceleration is simply the rate of change of velocity, $a = \\frac{dv}{dt}$. Substituting this into $ma = mg - bv^2$ immediately gives the required differential equation (no solving needed!):',
            equations: ['m\\frac{dv}{dt} = mg - bv^2 \\qquad \\text{or} \\qquad \\frac{dv}{dt} = g - \\frac{b}{m}v^2'],
          },
        ],
        finalAnswer: 'm\\frac{dv}{dt} = mg - bv^2',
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
            title: 'At Terminal Speed, Net Force and Acceleration Are Zero',
            explanation:
              'Terminal speed is reached when speed becomes constant ($a = \\frac{dv}{dt} = 0$), meaning upward drag exactly balances downward weight:',
            equations: ['F_{\\text{net}} = 0 \\implies mg - b v_t^2 = 0 \\implies b v_t^2 = mg'],
          },
          {
            id: '3d-2',
            phase: 'Result',
            title: 'Solve for $v_t$',
            explanation: 'Divide by $b$ and take the positive square root:',
            equations: ['v_t = \\sqrt{\\frac{mg}{b}}'],
            note: 'Heavier balls of the same size (same $b$) have a higher terminal speed ($v_t \\propto \\sqrt{m}$).',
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
            title: 'Use IB SL Conservation of Energy (No Calculus Integral Needed!)',
            explanation:
              'We do NOT need to integrate the complicated drag force! By conservation of energy, initial gravitational potential energy splits into final kinetic energy plus thermal energy dissipated by air drag:',
            equations: ['E_{p,\\text{top}} = E_{k,\\text{bottom}} + E_{\\text{diss}}'],
          },
          {
            id: '3e-2',
            phase: 'Substitution',
            title: 'Plug in $E_p = mgh$ and $E_k = \\frac{1}{2}mv_t^2$',
            explanation: 'Rearrange for $E_{\\text{diss}}$ and substitute $v_t^2 = \\frac{mg}{b}$ from part (d):',
            equations: [
              'E_{\\text{diss}} = mgh - \\frac{1}{2}mv_t^2 = mgh - \\frac{1}{2}m\\left(\\frac{mg}{b}\\right)',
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
          'Because comparing total mechanical energy at the top ($mgh$) and bottom ($\\frac{1}{2}mv_t^2$) gives the loss directly without integrating $bv^2$.',
          'Because terminal speed does not depend on $b$.',
          'Because SUVAT gives the exact distance to reach terminal speed.',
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
      'a_{\\text{avg}} = \\frac{v - u}{\\Delta t}, \\qquad |J| = \\text{Area} = \\int F\\,dt = m|\\Delta v|',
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
            title: 'Use IB SL Average Acceleration ($a_{\\text{avg}} = \\Delta v / \\Delta t$)',
            explanation:
              'Read the signed initial velocity $u$ and final velocity $v$ directly off the $v(t)$ graph—keep the negative sign after rebound!',
            equations: [
              'a_{\\text{avg}} = \\frac{v - u}{t_2 - t_1} = \\frac{-0.18 - (+0.22)}{0.37 - 0.33}',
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
            title: 'Impulse Equals Area Under the Force–Time Graph',
            explanation:
              'By the IB SL impulse–momentum theorem, $|\\Delta p| = |J| = \\text{Area under } F(t) = \\int_{t_1}^{t_2} F(t)\\,dt$. Since the pulse is a clean triangle of base $\\Delta t = 0.04\\text{ s}$ and height $F_{\\max} = 40\\text{ N}$:',
            equations: [
              '|\\Delta p| = |J| = \\frac{1}{2}\\times \\text{base} \\times \\text{height} = \\frac{1}{2}(0.04\\text{ s})(40\\text{ N}) = 0.80\\text{ N s}',
            ],
            note: 'Notice how the integral $\\int F\\,dt$ is just a triangle area formula here!',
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
            title: 'Combine $|\\Delta p| = m|\\Delta v|$ with Parts (a) and (b)',
            explanation:
              'We know $|\\Delta p| = 0.80\\text{ kg m s}^{-1}$ and $|\\Delta v| = |-0.18 - 0.22| = 0.40\\text{ m s}^{-1}$, so solve directly for $m$:',
            equations: [
              'm = \\frac{|\\Delta p|}{|\\Delta v|} = \\frac{0.80\\text{ kg m s}^{-1}}{0.40\\text{ m s}^{-1}} = 2.0\\text{ kg}',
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
            title: 'Compute Initial and Final Kinetic Energy ($E_k = \\frac{1}{2}mv^2$)',
            explanation:
              'Use $m = 2.0\\text{ kg}$ with the pre-collision speed $0.22\\text{ m s}^{-1}$ and post-collision speed $0.18\\text{ m s}^{-1}$:',
            equations: [
              'E_{k,i} = \\frac{1}{2}(2.0)(0.22)^2 = 0.0484\\text{ J}',
              'E_{k,f} = \\frac{1}{2}(2.0)(-0.18)^2 = 0.0324\\text{ J}',
            ],
          },
          {
            id: '4d-2',
            phase: 'Result',
            title: 'Subtract to Find Energy Lost',
            explanation: 'The mechanical energy dissipated as heat and sound is:',
            equations: ['E_{\\text{lost}} = E_{k,i} - E_{k,f} = 0.0484 - 0.0324 = 0.016\\text{ J}'],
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
          'The maximum slope $dF/dt$',
          'The area under the $F(t)$ curve ($J = \\int F\\,dt$)',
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
            title: 'Use the Given Disk Formula $I_{\\text{disk}} = \\frac{1}{2}Mr^2$ for One Tire',
            explanation:
              'Each tire has mass $M = \\frac{m}{4}$ and radius $r$:',
            equations: ['I_{\\text{1 tire}} = \\frac{1}{2}\\left(\\frac{m}{4}\\right)r^2 = \\frac{1}{8}mr^2'],
          },
          {
            id: '5a-2',
            phase: 'Result',
            title: 'Multiply by 4 Tires',
            explanation: 'Since all four tires are identical and rotate at the same angular speed $\\omega = v/r$:',
            equations: ['I_{\\text{tot}} = 4 \\times \\frac{1}{8}mr^2 = \\frac{1}{2}mr^2'],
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
            title: 'Apply Conservation of Mechanical Energy',
            explanation:
              'Don’t forget the total mass is $M_{\\text{tot}} = m + 4(m/4) = 2m$! At the top, energy is purely gravitational potential energy $E_p = (2m)gh$. At the bottom, it splits into translational kinetic energy of the whole cart plus rotational kinetic energy of the four tires:',
            equations: ['2mgh = \\frac{1}{2}(2m)v^2 + \\frac{1}{2}I_{\\text{tot}}\\omega^2'],
          },
          {
            id: '5b-2',
            phase: 'Substitution',
            title: 'Substitute $I_{\\text{tot}} = \\frac{1}{2}mr^2$ and $\\omega = v/r$',
            explanation: 'Notice how $r^2$ cancels cleanly:',
            equations: [
              '2mgh = mv^2 + \\frac{1}{2}\\left(\\frac{1}{2}mr^2\\right)\\left(\\frac{v}{r}\\right)^2 = mv^2 + \\frac{1}{4}mv^2 = \\frac{5}{4}mv^2',
            ],
          },
          {
            id: '5b-3',
            phase: 'Result',
            title: 'Solve for $v$',
            explanation: 'Cancel $m$ from both sides and take the square root:',
            equations: ['v^2 = \\frac{8}{5}gh \\implies v = \\sqrt{\\frac{8}{5}gh}'],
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
            title: 'Conserve Energy Directly from Top of Ramp to Full Stop!',
            explanation:
              'At maximum spring compression, both $v = 0$ and $\\omega = 0$—all kinetic energy (translational AND rotational) has converted into IB SL elastic potential energy $E_H = \\frac{1}{2}k x_m^2$!',
            equations: ['E_{p,\\text{top}} = E_{H,\\text{spring}} \\implies 2mgh = \\frac{1}{2}k x_m^2'],
            note: 'Even simpler: you don’t even need $I_{\\text{tot}}$ here—all initial gravitational energy goes into the spring.',
          },
          {
            id: '5c-2',
            phase: 'Result',
            title: 'Solve for Maximum Compression $x_m$',
            explanation: 'Multiply both sides by $2$, divide by $k$, and take the square root:',
            equations: ['x_m^2 = \\frac{4mgh}{k} \\implies x_m = 2\\sqrt{\\frac{mgh}{k}}'],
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
            title: 'Inelastic Collision with a Massive Bumper Dissipates Energy',
            explanation:
              'When the moving cart strikes a massive bumper and sticks/moves with it, the collision is **inelastic**: momentum is conserved, but part of the cart’s kinetic energy is converted into **thermal energy, sound, and deformation** during impact.',
          },
          {
            id: '5d-2',
            phase: 'Evaluation',
            title: 'Quantify the Energy Drop ($E_H \\propto x^2$)',
            explanation:
              'Since elastic potential energy is $E_H = \\frac{1}{2}kx^2$, compressing to $0.90\\,x_m$ stores only $(0.90)^2 = 81\\%$ of the initial mechanical energy—meaning $19\\%$ was dissipated in the collision:',
            equations: [
              '\\frac{E_{H,\\text{new}}}{E_{H,\\text{old}}} = \\frac{\\frac{1}{2}k(0.90\\,x_m)^2}{\\frac{1}{2}k x_m^2} = 0.81 \\implies 19\\%\\text{ energy lost}',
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
