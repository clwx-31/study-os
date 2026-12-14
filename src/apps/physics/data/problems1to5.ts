import { ProblemData } from '../types';

export const PROBLEMS_1_TO_5: ProblemData[] = [
  {
    id: 1,
    slug: 'ballistic-pendulum',
    title: 'Ballistic Pendulum',
    subtitle: 'Momentum Conservation, Work-Energy Line Integrals & Circular Motion',
    worksheetTag: 'Mech 1 — Ballistic Pendulum',
    imagePath: './images/01_IMG_0764_ballistic_pendulum.jpg',
    ibTopics: ['A.2', 'A.3'],
    ibAlignmentSummary:
      'A.2 Forces & Momentum (Impulse, Conservation of Momentum, Circular Motion), A.3 Work, Energy & Power, IB Lab Design.',
    calculusPreview: '\\int_{P_i}^{P_f} dP_x = 0, \\quad \\int_0^{y_f} -(m+M_0)g\\,dy = \\int_V^0 (m+M_0)v\\,dv',
    statement:
      'In a laboratory experiment, you wish to determine the initial speed of a dart just after it leaves a dart gun. The dart, of mass $m$, is fired with the gun very close to a wooden block of mass $M_0$, which hangs from a cord of length $\\ell$ and negligible mass. Assume the size of the block is negligible compared to $\\ell$, and the dart is moving horizontally when it hits the left side of the block at its center and becomes embedded in it. The block swings up to a maximum angle $\\theta_{\\max}$ from the vertical. Express your answers in terms of $m$, $M_0$, $\\ell$, $\\theta_{\\max}$, and $g$.',
    givenSummary: [
      'Dart mass $m$, fired horizontally at initial speed $v_0$',
      'Hanging wooden block mass $M_0$ on massless cord of length $\\ell$',
      'Completely inelastic embedding, then pendulum swing to $\\theta_{\\max}$',
      'Additional equipment for part (c): Meter stick, Stopwatch, Set of known masses, Protractor, $5\\text{ m}$ of string, Five more blocks of mass $M_0$, Spring',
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
            title: 'Collision Phase: Newton’s Second Law in Differential Momentum Form',
            explanation:
              'Treat the dart and hanging block as one horizontal system during the brief collision ($t \\in [0, \\Delta t]$ with $\\Delta t \\to 0$). The cord remains vertical during this instant, so there is zero net external horizontal force.',
            equations: [
              '\\sum F_{\\text{ext},x} = \\frac{dP_x}{dt} = 0',
            ],
          },
          {
            id: '1a-2',
            phase: 'Integral Setup',
            title: 'Integrate Momentum Over the Collision Duration',
            explanation:
              'Separate differentials and integrate from the state immediately before impact ($P_i$) to immediately after embedding ($P_f$).',
            equations: [
              '\\int_{P_i}^{P_f} dP_x = \\int_0^{\\Delta t} 0\\,dt \\implies P_f - P_i = 0 \\implies P_i = P_f',
            ],
          },
          {
            id: '1a-3',
            phase: 'Substitution',
            title: 'Express Post-Collision Speed $V$ in Terms of $v_0$',
            explanation:
              'Substitute initial momentum $P_i = mv_0$ (block initially at rest) and final combined momentum $P_f = (m + M_0)V$.',
            equations: [
              'm v_0 = (m + M_0)V \\implies V = \\frac{m}{m + M_0} v_0',
            ],
          },
          {
            id: '1a-4',
            phase: 'Principle',
            title: 'Swing Phase: Geometry & Work-Energy Theorem via Line Integrals',
            explanation:
              'Set $y = 0$ at the lowest point. At maximum angle $\\theta_{\\max}$, the vertical height rises to $y_f = \\ell - \\ell\\cos\\theta_{\\max} = \\ell(1 - \\cos\\theta_{\\max})$. Apply $W_{\\text{net}} = W_T + W_g = \\Delta K$. Because cord tension $\\mathbf{T}$ is always perpendicular to the arc displacement $d\\mathbf{r}$, tension does zero work.',
            equations: [
              'W_T = \\int \\mathbf{T} \\cdot d\\mathbf{r} = \\int T \\cos(90^\\circ)\\,ds = 0',
            ],
          },
          {
            id: '1a-5',
            phase: 'Integral Setup',
            title: 'Set Up Gravitational Work & Kinetic Energy Integrals',
            explanation:
              'Integrate the constant downward gravitational force $\\mathbf{F}_g = -(m + M_0)g\\,\\hat{\\mathbf{j}}$ from $y = 0$ to $y = y_f$, and integrate the kinetic energy change from $v = V$ to $v = 0$ (derived via $\\int F_{\\text{net}}\\,ds = \\int (m+M_0)v\\frac{dv}{ds}\\,ds$).',
            equations: [
              'W_g = \\int_0^{y_f} -(m + M_0)g\\,dy, \\qquad \\Delta K = \\int_{V}^{0} (m + M_0)v\\,dv',
            ],
          },
          {
            id: '1a-6',
            phase: 'Evaluation',
            title: 'Evaluate Both Definite Integrals and Equate $W_g = \\Delta K$',
            explanation:
              'Evaluate the antiderivatives at their exact limits, substitute $y_f = \\ell(1 - \\cos\\theta_{\\max})$, and cancel the common factor $-(m + M_0)$.',
            equations: [
              'W_g = -(m + M_0)g\\Big[y\\Big]_0^{y_f} = -(m + M_0)g\\ell(1 - \\cos\\theta_{\\max})',
              '\\Delta K = (m + M_0)\\left[\\frac{1}{2}v^2\\right]_{V}^{0} = -\\frac{1}{2}(m + M_0)V^2',
              '-(m + M_0)g\\ell(1 - \\cos\\theta_{\\max}) = -\\frac{1}{2}(m + M_0)V^2 \\implies V = \\sqrt{2g\\ell(1 - \\cos\\theta_{\\max})}',
            ],
          },
          {
            id: '1a-7',
            phase: 'Result',
            title: 'Combine Momentum and Energy Results to Solve for $v_0$',
            explanation:
              'Substitute $V = \\frac{m}{m + M_0}v_0$ into the swing speed equation and isolate $v_0$.',
            equations: [
              '\\frac{m}{m + M_0}v_0 = \\sqrt{2g\\ell(1 - \\cos\\theta_{\\max})} \\implies v_0 = \\frac{m + M_0}{m}\\sqrt{2g\\ell(1 - \\cos\\theta_{\\max})}',
            ],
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
            title: 'Speed Upon Returning to the Lowest Point',
            explanation:
              'After embedding, only conservative gravity does work ($W_T = 0$), so integrating $W_g = \\Delta K$ from $y_f$ back to $y = 0$ restores the exact same speed squared $V^2 = 2g\\ell(1 - \\cos\\theta_{\\max})$.',
            equations: [
              '\\int_{y_f}^{0} -(m+M_0)g\\,dy = \\int_0^V (m+M_0)v\\,dv \\implies V^2 = 2g\\ell(1 - \\cos\\theta_{\\max})',
            ],
          },
          {
            id: '1b-2',
            phase: 'Substitution',
            title: 'Radial Newton’s Second Law at the Bottom of the Circular Arc',
            explanation:
              'At the lowest point, inward radial direction is vertically upward. Cord tension $T$ points upward (inward) while weight $(m + M_0)g$ points downward (outward), providing the centripetal acceleration $a_r = V^2/\\ell$.',
            equations: [
              '\\sum F_r = (m + M_0)a_r = (m + M_0)\\frac{V^2}{\\ell}',
              'T - (m + M_0)g = (m + M_0)\\frac{V^2}{\\ell}',
            ],
          },
          {
            id: '1b-3',
            phase: 'Result',
            title: 'Substitute $V^2$ and Simplify for Tension $T$',
            explanation:
              'Insert $V^2 = 2g\\ell(1 - \\cos\\theta_{\\max})$, cancel $\\ell$, and collect common factors.',
            equations: [
              'T = (m + M_0)g + (m + M_0)\\frac{2g\\ell(1 - \\cos\\theta_{\\max})}{\\ell}',
              'T = (m + M_0)g + 2(m + M_0)g(1 - \\cos\\theta_{\\max}) = (m + M_0)g(3 - 2\\cos\\theta_{\\max})',
            ],
            note: 'Sanity check: when $\\theta_{\\max} = 0$, $\\cos 0 = 1$ and $T = (m+M_0)g$ (static hanging weight).',
          },
        ],
        finalAnswer: 'T = (m + M_0)g(3 - 2\\cos\\theta_{\\max})',
      },
      {
        id: 'c',
        label: '(c)',
        prompt:
          'Without destroying or disassembling any of the available equipment (meter stick, stopwatch, known masses, protractor, string, five blocks, spring), design another practical method for determining $v_0$. Indicate the measurements you would take and how $v_0$ is calculated.',
        steps: [
          {
            id: '1c-1',
            phase: 'Concept',
            title: 'Experimental Method: Horizontal Projectile Launch from Lab Table',
            explanation:
              'Fire the dart horizontally from the edge of the lab table (using the protractor to confirm a $0^\\circ$ launch angle). Use the **meter stick** to measure two distances: the vertical launch height $H$ from the gun barrel to the floor, and the horizontal landing range $x$ from directly beneath the barrel to the landing point (repeat multiple trials to reduce random uncertainty).',
          },
          {
            id: '1c-2',
            phase: 'Integral Setup',
            title: 'Derive Vertical Flight Time $t_f$ Strictly by Integration',
            explanation:
              'Taking $+y$ upward with $y(0) = H$ and $v_y(0) = 0$, integrate $a_y = \\frac{dv_y}{dt} = -g$ twice with respect to time.',
            equations: [
              'v_y(t) = v_y(0) + \\int_0^t (-g)\\,dt\' = -gt',
              'y(t) = H + \\int_0^t (-gt\')\\,dt\' = H - g\\left[\\frac{t\'^2}{2}\\right]_0^t = H - \\frac{1}{2}gt^2',
            ],
          },
          {
            id: '1c-3',
            phase: 'Evaluation',
            title: 'Solve for Impact Time $t_f$ and Integrate Horizontal Motion',
            explanation:
              'The dart hits the floor when $y(t_f) = 0$. Horizontally, neglecting air drag, $a_x = \\frac{dv_x}{dt} = 0 \\implies v_x(t) = v_0$.',
            equations: [
              'H - \\frac{1}{2}gt_f^2 = 0 \\implies t_f = \\sqrt{\\frac{2H}{g}}',
              'x = \\int_0^{t_f} v_0\\,dt = v_0\\Big[t\\Big]_0^{t_f} = v_0 t_f',
            ],
          },
          {
            id: '1c-4',
            phase: 'Result',
            title: 'Expression for Launch Speed $v_0$',
            explanation:
              'Divide the measured horizontal range $x$ by $t_f = \\sqrt{2H/g}$. No stopwatch reaction-time error is introduced!',
            equations: [
              'v_0 = \\frac{x}{t_f} = x\\sqrt{\\frac{g}{2H}}',
            ],
          },
        ],
        finalAnswer: 'v_0 = x\\sqrt{\\frac{g}{2H}}',
      },
    ],
    quiz: [
      {
        id: 'q1-1',
        question: 'Why can we NOT equate initial dart kinetic energy $\\frac{1}{2}mv_0^2$ directly to final gravitational potential energy $(m+M_0)g\\ell(1-\\cos\\theta_{\\max})$?',
        options: [
          'Because cord tension does negative work during the swing.',
          'Because the embedding collision is completely inelastic and dissipates mechanical energy into heat/deformation, while linear momentum is conserved.',
          'Because gravitational force is not conservative along a curved path.',
          'Because momentum is only conserved during the swing phase, not the collision.',
        ],
        correctIndex: 1,
        explanation:
          'During the collision, internal non-conservative forces do negative net work, so mechanical energy is lost. However, $\\sum F_{\\text{ext},x} = \\frac{dP_x}{dt} = 0$, so $\\int dP_x = 0$ holds across the collision, and $W_g = \\Delta K$ holds afterward during the swing.',
        steps: [
          {
            label: 'Step 1: Separate Collision Momentum from Swing Energy',
            content:
              'Across the brief horizontal embedding ($\\Delta t \\to 0$), the cord remains vertical so $\\sum F_{\\text{ext},x} = \\frac{dP_x}{dt} = 0$. Integrating conserves horizontal momentum, whereas internal friction and deformation forces inside the block are non-conservative.',
            equation:
              '\\int_{P_i}^{P_f} dP_x = 0 \\implies m v_0 = (m + M_0)V \\implies V = \\frac{m}{m + M_0}v_0',
          },
          {
            label: 'Step 2: Compare Kinetic Energy Before and After Impact',
            content:
              'Evaluate the post-collision kinetic energy $K_f = \\int_0^V (m + M_0)v\\,dv = \\frac{1}{2}(m + M_0)V^2$ and substitute $V = \\frac{m}{m + M_0}v_0$ to compare against $K_i = \\frac{1}{2}mv_0^2$.',
            equation:
              'K_f = \\frac{1}{2}(m + M_0)\\left(\\frac{m}{m + M_0}v_0\\right)^2 = \\frac{m}{m + M_0}\\left(\\frac{1}{2}mv_0^2\\right) < K_i',
          },
          {
            label: 'Step 3: Conclude Why Mechanical Energy Is Not Conserved Across Impact',
            content:
              'Because $\\frac{m}{m + M_0} < 1$, a fraction $\\frac{M_0}{m + M_0}$ of the dart’s initial kinetic energy is dissipated into heat, sound, and deformation during the completely inelastic embedding. Gravity IS conservative and tension does zero work during the swing, ruling out the other distractors.',
          },
        ],
      },
      {
        id: 'q1-2',
        question: 'Why does the cord tension $\\mathbf{T}$ contribute zero work to the integral $W_T = \\int \\mathbf{T}\\cdot d\\mathbf{r}$ during the pendulum swing?',
        options: [
          'Because tension stays constant throughout the swing.',
          'Because $\\mathbf{T}$ is always perpendicular to the instantaneous arc displacement $d\\mathbf{r}$, making $\\mathbf{T}\\cdot d\\mathbf{r} = T\\cos(90^\\circ)\\,ds = 0$.',
          'Because the dart and block move at constant speed.',
          'Because the cord has length $\\ell$.',
        ],
        correctIndex: 1,
        explanation:
          'Along any circular arc of fixed radius $\\ell$, the radial tension vector is everywhere orthogonal to the tangential displacement $d\\mathbf{r}$, so the dot product vanishes identically at every point of the integral.',
        steps: [
          {
            label: 'Step 1: Write the Line Integral for Work Done by Tension',
            content:
              'By definition, the work done by cord tension $\\mathbf{T}$ along the curved pendulum path $C$ is the line integral of $\\mathbf{T} \\cdot d\\mathbf{r}$, where $\\phi$ is the angle between $\\mathbf{T}$ and the infinitesimal displacement $d\\mathbf{r}$.',
            equation: 'W_T = \\int_C \\mathbf{T} \\cdot d\\mathbf{r} = \\int_C T\\cos\\phi\\,ds',
          },
          {
            label: 'Step 2: Evaluate the Dot Product Along the Circular Arc ($ds = \\ell\\,d\\theta$)',
            content:
              'Because the cord length $\\ell$ is fixed, $d\\mathbf{r}$ is strictly tangential to the circle while $\\mathbf{T}$ points radially inward toward the pivot. Thus $\\phi = 90^\\circ$ everywhere along the arc and the integrand vanishes identically.',
            equation:
              'W_T = \\int_0^{\\theta_{\\max}} T\\cos(90^\\circ)\\,\\ell\\,d\\theta = \\int_0^{\\theta_{\\max}} 0\\,d\\theta = 0',
          },
          {
            label: 'Step 3: Conclude and Rule Out Distractors',
            content:
              'Zero work results strictly from $\\mathbf{T} \\perp d\\mathbf{r}$ at every instant. Neither tension nor speed stays constant during the swing (both decrease as $\\theta$ increases), eliminating the other options.',
          },
        ],
      },
      {
        id: 'q1-3',
        question: 'What happens to the cord tension $T = (m+M_0)g(3 - 2\\cos\\theta_{\\max})$ at the bottom of the swing if the pendulum swings up to $\\theta_{\\max} = 90^\\circ$?',
        options: [
          '$T = (m+M_0)g$',
          '$T = 2(m+M_0)g$',
          '$T = 3(m+M_0)g$',
          '$T = 0$',
        ],
        correctIndex: 2,
        explanation:
          'At $\\theta_{\\max} = 90^\\circ$, $\\cos(90^\\circ) = 0$, giving $T = (m+M_0)g(3 - 0) = 3(m+M_0)g$ — triple the static weight due to the centripetal term $(m+M_0)V^2/\\ell = 2(m+M_0)g$.',
        steps: [
          {
            label: 'Step 1: Combine the Swing Work-Energy Integral with Radial Newton’s 2nd Law',
            content:
              'Integrating gravity from $y_f = \\ell(1 - \\cos\\theta_{\\max})$ back to $y = 0$ gives $V^2 = 2g\\ell(1 - \\cos\\theta_{\\max})$. At the lowest point, radial Newton’s 2nd Law gives $T - (m + M_0)g = (m + M_0)V^2/\\ell$.',
            equation:
              'T = (m + M_0)g + (m + M_0)\\frac{2g\\ell(1 - \\cos\\theta_{\\max})}{\\ell} = (m + M_0)g(3 - 2\\cos\\theta_{\\max})',
          },
          {
            label: 'Step 2: Substitute $\\theta_{\\max} = 90^\\circ$ Explicitly',
            content:
              'At $\\theta_{\\max} = 90^\\circ$, the pendulum drops a full vertical distance $y_f = \\ell$ and $\\cos(90^\\circ) = 0$.',
            equation:
              'T = (m + M_0)g\\big(3 - 2\\cos 90^\\circ\\big) = (m + M_0)g(3 - 0) = 3(m + M_0)g',
          },
          {
            label: 'Step 3: Verify the Result and Rule Out Distractors',
            content:
              'At the bottom, tension supplies both the static weight $(m + M_0)g$ AND the centripetal force $2(m + M_0)g$, totaling $3(m + M_0)g$. Picking $2(m + M_0)g$ forgets to add the static weight, while $(m + M_0)g$ ignores the centripetal acceleration.',
          },
        ],
      },
    ],
    flashcards: [
      {
        id: 'fc1-1',
        front: 'Two-stage strategy for the Ballistic Pendulum',
        back: 'Stage 1 (Collision): Conserve horizontal momentum via $\\int dP_x = 0$ to relate $v_0$ and $V$. Stage 2 (Swing): Apply work-energy $\\int_0^{y_f} -(m+M_0)g\\,dy = \\int_V^0 (m+M_0)v\\,dv$ to relate $V$ and $\\theta_{\\max}$.',
        equation: 'v_0 = \\frac{m+M_0}{m}\\sqrt{2g\\ell(1 - \\cos\\theta_{\\max})}',
      },
      {
        id: 'fc1-2',
        front: 'Bottom-of-swing cord tension $T$',
        back: 'Apply radial Newton’s 2nd Law $T - (m+M_0)g = (m+M_0)V^2/\\ell$ and substitute $V^2 = 2g\\ell(1 - \\cos\\theta_{\\max})$.',
        equation: 'T = (m+M_0)g(3 - 2\\cos\\theta_{\\max})',
      },
    ],
  },
  {
    id: 2,
    slug: 'drag-penetration-and-planet-tunnel',
    title: 'Viscous Penetration & Planet Tunnel',
    subtitle: 'Chain-Rule Linear Drag Integration & Shell Theorem Gravity ($r < R$)',
    worksheetTag: 'Mech 1(d) & Mech 2 — Drag & Gravity',
    imagePath: './images/02_IMG_0765_drag_penetration_and_planet_tunnel.jpg',
    ibTopics: ['A.1', 'A.2', 'D.1'],
    ibAlignmentSummary:
      'A.1/A.2 Calculus Kinematics ($v\\,dv/dx$) & Velocity-Dependent Drag; D.1 Gravitational Fields (Shell Theorem Extension).',
    extensionBadge: 'HL / AP C Extension: Viscous Drag ODE & Shell Theorem Integral',
    calculusPreview: 'm v \\frac{dv}{dx} = -bv, \\qquad M_{\\text{enc}}(r) = \\int_0^r \\rho(4\\pi r\'^2)\\,dr\'',
    statement:
      'This worksheet page contains two calculus mechanics problems: **Mech 1(d)** analyzes a dart shot at speed $v_0$ into a fixed wooden block that exerts a velocity-dependent resistive force $\\mathbf{F} = -b\\mathbf{v}$, and **Mech 2** analyzes a ball of mass $m$ moving inside a narrow diametric tunnel drilled through a spherical, nonrotating planet of radius $R$ and uniform density $\\rho$.',
    givenSummary: [
      'Mech 1(d): Dart mass $m$, entry speed $v_0$, resistive force $\\mathbf{F} = -b\\mathbf{v}$ inside fixed block',
      'Mech 2: Spherical nonrotating planet of radius $R$, uniform mass density $\\rho$, ball of mass $m$ at radial distance $r$ from center',
    ],
    parts: [
      {
        id: '1d',
        label: 'Mech 1(d)',
        prompt:
          'The dart is now shot into a block of wood that is fixed in place. The block exerts a force $\\mathbf{F} = -b\\mathbf{v}$ on the dart, where $b$ is a constant. Derive an expression for the penetration distance $L$ in terms of $m$, $v_0$, and $b$.',
        extensionBadge: 'Calculus ODE (Chain Rule)',
        steps: [
          {
            id: '2-1d-1',
            phase: 'Principle',
            title: 'Write Newton’s Second Law for the Dart',
            explanation:
              'Inside the fixed block, the only horizontal force is the linear resistive force $F = -bv$.',
            equations: [
              'F = m\\frac{dv}{dt} = -bv',
            ],
          },
          {
            id: '2-1d-2',
            phase: 'Substitution',
            title: 'Apply the Chain Rule to Eliminate Time $t$',
            explanation:
              'Because we want stopping distance $L$ as a function of initial velocity $v_0$ (not time), rewrite $\\frac{dv}{dt}$ using the chain rule $\\frac{dv}{dt} = \\frac{dv}{dx}\\frac{dx}{dt} = v\\frac{dv}{dx}$.',
            equations: [
              'm v \\frac{dv}{dx} = -b v',
            ],
          },
          {
            id: '2-1d-3',
            phase: 'Integral Setup',
            title: 'Cancel $v > 0$, Separate Variables, and Set Exact Limits',
            explanation:
              'While the dart is penetrating ($v > 0$), divide both sides by $v$ to get $m\\,dv = -b\\,dx$. Integrate from entry $(x = 0, v = v_0)$ to rest $(x = L, v = 0)$.',
            equations: [
              '\\int_{v_0}^{0} m\\,dv = \\int_{0}^{L} -b\\,dx',
            ],
          },
          {
            id: '2-1d-4',
            phase: 'Evaluation',
            title: 'Evaluate Both Antiderivatives',
            explanation: 'Apply the Fundamental Theorem of Calculus to each side.',
            equations: [
              'm\\Big[v\\Big]_{v_0}^{0} = -b\\Big[x\\Big]_{0}^{L} \\implies m(0 - v_0) = -b(L - 0) \\implies -mv_0 = -bL',
            ],
          },
          {
            id: '2-1d-5',
            phase: 'Result',
            title: 'Solve for Stopping Distance $L$',
            explanation: 'Divide both sides by $-b$. Notice that $L$ scales linearly with $v_0$ (unlike constant friction where $L \\propto v_0^2$).',
            equations: [
              'L = \\frac{m v_0}{b}',
            ],
          },
        ],
        finalAnswer: 'L = \\frac{m v_0}{b}',
      },
      {
        id: '2a',
        label: 'Mech 2(a)',
        prompt:
          'Show that the force on the ball of mass $m$ at a distance $r < R$ from the center of the uniform planet is given by $F = -Cr$, where $C = \\frac{4}{3}\\pi G\\rho m$.',
        extensionBadge: 'D.1 Shell Theorem Extension',
        steps: [
          {
            id: '2-2a-1',
            phase: 'Principle',
            title: 'Apply Newton’s Shell Theorem',
            explanation:
              'For a spherically symmetric mass distribution, spherical shells at radius $r\' > r$ exert zero net gravitational force on mass $m$. Only the enclosed mass $M_{\\text{enc}}(r)$ within $0 \\le r\' \\le r$ attracts the ball toward the center.',
            equations: [
              'F(r) = -\\frac{G M_{\\text{enc}}(r) m}{r^2}',
            ],
          },
          {
            id: '2-2a-2',
            phase: 'Integral Setup',
            title: 'Integrate Density Over Concentric Spherical Shells',
            explanation:
              'Build the enclosed mass by integrating uniform density $\\rho$ over thin spherical shells of surface area $4\\pi r\'^2$ and thickness $dr\'$, so $dV = 4\\pi r\'^2\\,dr\'$.',
            equations: [
              'M_{\\text{enc}}(r) = \\int_0^r \\rho\\,dV = \\int_0^r \\rho(4\\pi r\'^2)\\,dr\'',
            ],
          },
          {
            id: '2-2a-3',
            phase: 'Evaluation',
            title: 'Evaluate the Volume Integral',
            explanation: 'Pull the constants $4\\pi\\rho$ outside the integral and integrate $r\'^2$.',
            equations: [
              'M_{\\text{enc}}(r) = 4\\pi\\rho \\left[\\frac{r\'^3}{3}\\right]_0^r = \\frac{4}{3}\\pi\\rho r^3',
            ],
          },
          {
            id: '2-2a-4',
            phase: 'Result',
            title: 'Substitute $M_{\\text{enc}}(r)$ into Universal Gravitation',
            explanation:
              'Cancel $r^2$ in the denominator against $r^3$ in the numerator. The negative sign indicates an inward restoring force opposite to $+r$.',
            equations: [
              'F(r) = -\\frac{G\\left(\\frac{4}{3}\\pi\\rho r^3\\right)m}{r^2} = -\\left(\\frac{4}{3}\\pi G\\rho m\\right)r = -Cr, \\qquad C = \\frac{4}{3}\\pi G\\rho m',
            ],
          },
        ],
        finalAnswer: 'F(r) = -Cr, \\quad C = \\frac{4}{3}\\pi G\\rho m',
      },
      {
        id: '2b',
        label: 'Mech 2(b)',
        prompt:
          'On the axes from $r = 0$ to $r = 5R$, sketch the gravitational force $F(r)$ on the ball as a function of distance $r$ from the center of the planet.',
        steps: [
          {
            id: '2-2b-1',
            phase: 'Principle',
            title: 'Interior Region ($0 \\le r \\le R$): Linear Restoring Force',
            explanation:
              'Inside the planet, $F(r) = -Cr$ is a straight line starting at the origin $(0, 0)$ with constant negative slope $-C$, reaching its most negative (strongest inward) value at the surface: $F(R) = -CR = -F_R$.',
            equations: [
              'F(r) = -Cr \\quad (0 \\le r \\le R), \\qquad F(R) = -F_R = -\\frac{GMm}{R^2}',
            ],
          },
          {
            id: '2-2b-2',
            phase: 'Substitution',
            title: 'Exterior Region ($r > R$): Inverse-Square Decay',
            explanation:
              'Outside the planet, the entire mass $M = \\frac{4}{3}\\pi\\rho R^3$ is enclosed, so $F(r)$ obeys the standard inverse-square law relative to surface force $-F_R$.',
            equations: [
              'F(r) = -\\frac{GMm}{r^2} = -F_R\\left(\\frac{R}{r}\\right)^2 \\quad (r > R)',
            ],
          },
          {
            id: '2-2b-3',
            phase: 'Diagram',
            title: 'Key Plotted Values & Complete $F(r)$ Graph',
            explanation:
              'Evaluate the exact ratio at each marked grid point: at $2R$, $F = -\\frac{1}{4}F_R$; at $3R$, $F = -\\frac{1}{9}F_R$; at $4R$, $F = -\\frac{1}{16}F_R$; at $5R$, $F = -\\frac{1}{25}F_R$, approaching $0$ asymptotically as $r \\to \\infty$. Notice the sharp cusp at $r = R$ where the slope flips from negative to positive.',
            diagramType: 'sketch-p2',
          },
        ],
        finalAnswer: 'F(r) = \\begin{cases} -Cr & 0 \\le r \\le R \\\\ -F_R(R/r)^2 & r > R \\end{cases}',
      },
    ],
    quiz: [
      {
        id: 'q2-1',
        question: 'In Mech 1(d), why does $m\\frac{dv}{dt} = -bv$ become so clean to integrate for penetration distance $L$?',
        options: [
          'Because acceleration is constant.',
          'Because substituting $\\frac{dv}{dt} = v\\frac{dv}{dx}$ yields $mv\\frac{dv}{dx} = -bv$, allowing $v$ to cancel so $m\\,dv = -b\\,dx$.',
          'Because $F = -bv$ is a conservative force.',
          'Because the dart never loses kinetic energy.',
        ],
        correctIndex: 1,
        explanation:
          'Writing $a = v\\frac{dv}{dx}$ cancels the factor of $v$ on both sides, making $dv/dx = -b/m$ constant in space even though $v(t) = v_0 e^{-bt/m}$ decays exponentially in time!',
        steps: [
          {
            label: 'Step 1: Apply Newton’s Second Law and the Chain Rule',
            content:
              'Inside the fixed block, $m\\frac{dv}{dt} = -bv$. Because we want stopping distance $L$ rather than elapsed time $t$, rewrite $\\frac{dv}{dt}$ using the chain rule $\\frac{dv}{dt} = \\frac{dv}{dx}\\frac{dx}{dt} = v\\frac{dv}{dx}$.',
            equation: 'm\\frac{dv}{dt} = -bv \\implies m v\\frac{dv}{dx} = -b v',
          },
          {
            label: 'Step 2: Cancel $v > 0$, Separate Variables, and Integrate',
            content:
              'While the dart is moving ($v > 0$), dividing both sides by $v$ eliminates velocity from the integrand, leaving a direct separation from $(x = 0, v = v_0)$ to $(x = L, v = 0)$.',
            equation:
              '\\int_{v_0}^{0} m\\,dv = \\int_{0}^{L} -b\\,dx \\implies -m v_0 = -b L \\implies L = \\frac{m v_0}{b}',
          },
          {
            label: 'Step 3: Conclude and Rule Out Distractors',
            content:
              'Canceling $v$ via $a = v\\frac{dv}{dx}$ makes $dv/dx = -b/m$ constant in space, yielding the elementary integral. Acceleration $a(t) = -(b/m)v(t)$ is NOT constant in time, and viscous drag is non-conservative (dissipating all kinetic energy), ruling out the other choices.',
          },
        ],
      },
      {
        id: 'q2-2',
        question: 'Inside a uniform planet ($r < R$), how does the gravitational force magnitude $|F(r)|$ vary with $r$?',
        options: [
          'Proportional to $1/r^2$',
          'Constant everywhere inside',
          'Directly proportional to $r$ (linear)',
          'Proportional to $r^3$',
        ],
        correctIndex: 2,
        explanation:
          'Enclosed mass grows as $r^3$ ($M_{\\text{enc}} = \\int_0^r 4\\pi\\rho r\'^2\\,dr\' = \\frac{4}{3}\\pi\\rho r^3$) while the gravitational law divides by $r^2$, leaving $F(r) \\propto r^3 / r^2 = r$.',
        steps: [
          {
            label: 'Step 1: Apply Newton’s Shell Theorem for $r < R$',
            content:
              'For a spherically symmetric planet, outer shells ($r\' > r$) exert zero net force on mass $m$. Only the enclosed mass $M_{\\text{enc}}(r)$ within radius $r$ contributes to $|F(r)| = \\frac{G M_{\\text{enc}}(r) m}{r^2}$.',
            equation:
              'M_{\\text{enc}}(r) = \\int_0^r \\rho\\,dV = \\int_0^r \\rho\\,(4\\pi r\'^2)\\,dr\' = \\frac{4}{3}\\pi\\rho r^3',
          },
          {
            label: 'Step 2: Substitute $M_{\\text{enc}}(r)$ Into Universal Gravitation',
            content:
              'Insert the evaluated mass integral into Newton’s Law of Gravitation and simplify the powers of $r$.',
            equation:
              '|F(r)| = \\frac{G\\left(\\frac{4}{3}\\pi\\rho r^3\\right)m}{r^2} = \\left(\\frac{4}{3}\\pi G\\rho m\\right)r = Cr',
          },
          {
            label: 'Step 3: Identify Linear Scaling and Rule Out Traps',
            content:
              'Because $r^3 / r^2 = r$, the interior force magnitude is directly proportional to $r$. Choosing $1/r^2$ mistakenly treats the entire planet mass as enclosed when $r < R$, and choosing $r^3$ forgets the $1/r^2$ denominator.',
          },
        ],
      },
      {
        id: 'q2-3',
        question: 'If the gravitational force magnitude at the planet’s surface ($r = R$) is $F_R$, what is its magnitude at $r = 3R$?',
        options: [
          '$\\frac{1}{3}F_R$',
          '$\\frac{1}{6}F_R$',
          '$\\frac{1}{9}F_R$',
          '$3F_R$',
        ],
        correctIndex: 2,
        explanation:
          'For $r > R$, $F(r) = -F_R(R/r)^2$. At $r = 3R$, $|F(3R)| = F_R(1/3)^2 = \\frac{1}{9}F_R$.',
        steps: [
          {
            label: 'Step 1: Apply Exterior Universal Gravitation ($r \\ge R$)',
            content:
              'Outside the planet ($r > R$), the entire planetary mass $M = \\int_0^R \\rho(4\\pi r\'^2)\\,dr\' = \\frac{4}{3}\\pi\\rho R^3$ is enclosed, so $|F(r)|$ obeys the inverse-square law.',
            equation: '|F(r)| = \\frac{GMm}{r^2}, \\qquad F_R = |F(R)| = \\frac{GMm}{R^2}',
          },
          {
            label: 'Step 2: Form the Ratio $|F(3R)| / F_R$ and Evaluate',
            content:
              'Divide $|F(r)|$ by $F_R$ so the constants $GMm$ cancel, then substitute $r = 3R$.',
            equation:
              '\\frac{|F(3R)|}{F_R} = \\left(\\frac{R}{3R}\\right)^2 = \\left(\\frac{1}{3}\\right)^2 = \\frac{1}{9} \\implies |F(3R)| = \\frac{1}{9}F_R',
          },
          {
            label: 'Step 3: Conclude and Rule Out Scaling Traps',
            content:
              'Tripling the radial distance reduces the exterior gravitational force by $3^2 = 9$, giving $\\frac{1}{9}F_R$. Selecting $\\frac{1}{3}F_R$ forgets to square the ratio, and $3F_R$ mistakenly applies the interior linear law $|F(r)| \\propto r$ outside the surface.',
          },
        ],
      },
    ],
    flashcards: [
      {
        id: 'fc2-1',
        front: 'Chain-rule substitution for $a$ when force depends on $v$ and you need distance $x$',
        back: 'Replace $\\frac{dv}{dt}$ with $\\frac{dv}{dx}\\frac{dx}{dt} = v\\frac{dv}{dx}$, separate variables, and integrate with exact limits.',
        equation: 'm v \\frac{dv}{dx} = -bv \\implies L = \\frac{mv_0}{b}',
      },
      {
        id: 'fc2-2',
        front: 'Why does a ball in a uniform planet tunnel execute Simple Harmonic Motion?',
        back: 'The Shell Theorem gives $F(r) = -Cr$ with $C = \\frac{4}{3}\\pi G\\rho m$, which has the exact Hooke’s-law restoring form $m\\frac{d^2r}{dt^2} = -Cr$.',
        equation: '\\omega = \\sqrt{\\frac{C}{m}} = \\sqrt{\\frac{4}{3}\\pi G\\rho}',
      },
    ],
  },
  {
    id: 3,
    slug: 'quadratic-air-drag',
    title: 'Falling Ball with Quadratic Air Drag',
    subtitle: 'Nonlinear Drag Differential Equation, Terminal Speed & Energy Dissipation',
    worksheetTag: 'Mech 2 — Quadratic Air Drag',
    imagePath: './images/03_IMG_0766_quadratic_air_drag.jpg',
    ibTopics: ['A.2', 'A.3'],
    ibAlignmentSummary:
      'A.2 Forces & Air Resistance (Terminal Velocity), A.3 Work-Energy Theorem & Energy Dissipation.',
    extensionBadge: 'Differential Equation Extension ($m\\,dv/dt = mg - bv^2$)',
    calculusPreview: 'm\\frac{dv}{dt} = mg - bv^2, \\qquad E_{\\text{diss}} = \\int_0^h mg\\,dy - \\int_0^{v_t} mv\\,dv',
    statement:
      'A rubber ball of mass $m$ is dropped from a cliff. As the ball falls, it is subject to air drag (a resistive force caused by the air). The drag force on the ball has magnitude $bv^2$, where $b$ is a constant drag coefficient and $v$ is the instantaneous speed of the ball. The drag coefficient $b$ is directly proportional to the cross-sectional area of the ball and the density of the air and does not depend on the mass of the ball. As the ball falls, its speed approaches a constant value called the terminal speed.',
    givenSummary: [
      'Ball mass $m$, dropped from rest ($v(0) = 0$) from height $h$',
      'Upward quadratic air drag force $F_d = bv^2$',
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
            title: 'Free-Body Diagram Before Terminal Speed ($v < v_t$)',
            explanation:
              'Two vertical forces act on the falling ball: a downward gravitational force $F_g = mg$ and an upward air drag force $F_d = bv^2$. Because the ball has not yet reached terminal speed ($v < v_t$), the drag force is strictly smaller than the weight ($bv^2 < mg$), so the downward arrow MUST be drawn longer than the upward arrow.',
            diagramType: 'fbd-p3',
          },
        ],
        finalAnswer: 'F_g = mg \\text{ (downward, longer)}, \\quad F_d = bv^2 \\text{ (upward, shorter)}',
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
            title: 'Express Instantaneous Acceleration from Newton’s Second Law',
            explanation:
              'Taking the downward direction as positive, divide the net force $\\sum F_y = mg - bv^2$ by mass $m$.',
            equations: [
              'a(t) = \\frac{dv}{dt} = \\frac{mg - bv^2}{m} = g - \\frac{b}{m}v^2',
            ],
          },
          {
            id: '3b-2',
            phase: 'Result',
            title: 'Analyze the Sign and Trend of $a(t)$',
            explanation:
              'Initially at $v = 0$, $a = g$. As the ball speeds up ($v$ increases), the drag term $\\frac{b}{m}v^2$ increases toward $g$. Consequently, the magnitude of the acceleration **decreases** continuously and approaches $0$ asymptotically as $v \\to v_t$.',
            equations: [
              'v \\uparrow \\implies \\frac{b}{m}v^2 \\uparrow \\implies a(t) = g - \\frac{b}{m}v^2 \\downarrow 0',
            ],
          },
        ],
        finalAnswer: '\\text{Decreases asymptotically toward } 0',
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
            title: 'Newton’s Second Law as a First-Order ODE',
            explanation:
              'Substitute $a = \\frac{dv}{dt}$ and the downward-positive net force $\\sum F_y = mg - bv^2$ into $\\sum F_y = m\\frac{dv}{dt}$.',
            equations: [
              'm\\frac{dv}{dt} = mg - bv^2 \\qquad \\text{or} \\qquad \\frac{dv}{dt} = g - \\frac{b}{m}v^2',
            ],
            note: 'Note: For curiosity, integrating this separable ODE gives $v(t) = v_t \\tanh(gt/v_t)$, which smoothly approaches $v_t$ without ever overshooting.',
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
            title: 'Set the Derivative $\\frac{dv}{dt} = 0$',
            explanation:
              'Terminal speed is the equilibrium speed at which velocity stops changing, meaning $\\frac{dv}{dt} = 0$.',
            equations: [
              'm(0) = mg - b v_t^2 \\implies b v_t^2 = mg',
            ],
          },
          {
            id: '3d-2',
            phase: 'Result',
            title: 'Solve Algebraically for $v_t$',
            explanation: 'Divide by $b$ and take the positive square root for speed.',
            equations: [
              'v_t^2 = \\frac{mg}{b} \\implies v_t = \\sqrt{\\frac{mg}{b}}',
            ],
          },
        ],
        finalAnswer: 'v_t = \\sqrt{\\frac{mg}{b}}',
      },
      {
        id: 'e',
        label: '(e)',
        prompt:
          'Determine the energy dissipated by the drag force during the fall if the ball is released at height $h$ and reaches its terminal speed before hitting the ground, in terms of the given quantities and fundamental constants.',
        steps: [
          {
            id: '3e-1',
            phase: 'Principle',
            title: 'Apply the Work-Energy Theorem Over the Full Fall',
            explanation:
              'Let $y = 0$ be the cliff top and $y = h$ be the ground (downward positive). The total work done by gravity and air drag equals the change in kinetic energy.',
            equations: [
              'W_g + W_{\\text{drag}} = \\Delta K',
            ],
          },
          {
            id: '3e-2',
            phase: 'Integral Setup',
            title: 'Set Up Definite Integrals for Gravitational Work and $\\Delta K$',
            explanation:
              'Integrate constant gravitational force $mg$ over $y \\in [0, h]$, and integrate $mv\\,dv$ from rest ($v = 0$) to impact speed ($v = v_t$).',
            equations: [
              'W_g = \\int_0^h mg\\,dy, \\qquad \\Delta K = \\int_0^{v_t} m v\\,dv',
            ],
          },
          {
            id: '3e-3',
            phase: 'Evaluation',
            title: 'Evaluate Integrals and Substitute $v_t^2 = mg/b$',
            explanation: 'Evaluate both antiderivatives and substitute $v_t^2$ from part (d).',
            equations: [
              'W_g = mg\\Big[y\\Big]_0^h = mgh',
              '\\Delta K = m\\left[\\frac{1}{2}v^2\\right]_0^{v_t} = \\frac{1}{2}m v_t^2 = \\frac{1}{2}m\\left(\\frac{mg}{b}\\right) = \\frac{m^2 g}{2b}',
            ],
          },
          {
            id: '3e-4',
            phase: 'Result',
            title: 'Compute Positive Energy Dissipated $E_{\\text{diss}} = -W_{\\text{drag}}$',
            explanation:
              'Since air drag opposes displacement, $W_{\\text{drag}} < 0$; the positive thermal energy dissipated into the air is $E_{\\text{diss}} = -W_{\\text{drag}} = W_g - \\Delta K$.',
            equations: [
              'E_{\\text{diss}} = -W_{\\text{drag}} = mgh - \\frac{m^2 g}{2b}',
            ],
          },
        ],
        finalAnswer: 'E_{\\text{diss}} = mgh - \\frac{m^2 g}{2b}',
      },
    ],
    quiz: [
      {
        id: 'q3-1',
        question: 'When the falling ball reaches half its terminal speed ($v = \\frac{1}{2}v_t$), what is its instantaneous acceleration $a = \\frac{dv}{dt}$?',
        options: [
          '$\\frac{1}{2}g$',
          '$\\frac{3}{4}g$',
          '$\\frac{1}{4}g$',
          '$0$',
        ],
        correctIndex: 1,
        explanation:
          'Since $bv_t^2 = mg$, at $v = \\frac{1}{2}v_t$ we have $bv^2 = \\frac{1}{4}bv_t^2 = \\frac{1}{4}mg$. Therefore $a = g - \\frac{b}{m}v^2 = g - \\frac{1}{4}g = \\frac{3}{4}g$.',
        steps: [
          {
            label: 'Step 1: Write the Drag ODE and Terminal-Speed Condition',
            content:
              'Taking downward as positive, Newton’s 2nd Law gives $m\\frac{dv}{dt} = mg - bv^2$. At terminal speed $v_t$, acceleration is zero ($\\frac{dv}{dt} = 0$), which fixes $\\frac{b}{m}v_t^2 = g$.',
            equation: 'a = \\frac{dv}{dt} = g - \\frac{b}{m}v^2, \\qquad \\frac{b}{m}v_t^2 = g',
          },
          {
            label: 'Step 2: Substitute $v = \\frac{1}{2}v_t$ Explicitly',
            content:
              'Because drag is quadratic in $v$, halving the speed reduces the drag deceleration term to one-quarter of $g$.',
            equation:
              'a = g - \\frac{b}{m}\\left(\\frac{1}{2}v_t\\right)^2 = g - \\frac{1}{4}\\left(\\frac{b}{m}v_t^2\\right) = g - \\frac{1}{4}g = \\frac{3}{4}g',
          },
          {
            label: 'Step 3: Conclude and Rule Out Distractors',
            content:
              'The instantaneous acceleration is $\\frac{3}{4}g$. Picking $\\frac{1}{2}g$ mistakenly assumes linear drag ($F_d = bv$), while picking $\\frac{1}{4}g$ reports only the drag deceleration term instead of subtracting it from $g$.',
          },
        ],
      },
      {
        id: 'q3-2',
        question: 'If two spheres have the same cross-sectional area (same $b$) but sphere B has 4 times the mass of sphere A, how does sphere B’s terminal speed compare?',
        options: [
          'Same terminal speed',
          '$2$ times larger',
          '$4$ times larger',
          '$\\frac{1}{2}$ as large',
        ],
        correctIndex: 1,
        explanation:
          'From $v_t = \\sqrt{mg/b}$, multiplying $m$ by $4$ multiplies $v_t$ by $\\sqrt{4} = 2$.',
        steps: [
          {
            label: 'Step 1: Solve for Terminal Speed from $\\frac{dv}{dt} = 0$',
            content:
              'Set $\\frac{dv}{dt} = 0$ in the quadratic drag differential equation $m\\frac{dv}{dt} = mg - bv^2$ and isolate $v_t$.',
            equation: 'mg - b v_t^2 = 0 \\implies v_t = \\sqrt{\\frac{mg}{b}}',
          },
          {
            label: 'Step 2: Evaluate the Ratio $v_{t,B} / v_{t,A}$ for $m_B = 4m_A$',
            content:
              'Since both spheres have identical cross-sectional area (same $b$) and the same $g$, take the ratio of their terminal speeds.',
            equation:
              '\\frac{v_{t,B}}{v_{t,A}} = \\sqrt{\\frac{4 m_A g / b}{m_A g / b}} = \\sqrt{4} = 2',
          },
          {
            label: 'Step 3: Conclude and Rule Out Linear Scaling Traps',
            content:
              'Because $v_t \\propto \\sqrt{m}$ under quadratic air drag, $4$ times the mass gives $\\sqrt{4} = 2$ times the terminal speed. Answering $4$ times larger forgets the square root, while claiming the same terminal speed ignores air drag altogether.',
          },
        ],
      },
      {
        id: 'q3-3',
        question: 'How do we find the energy dissipated by drag without explicitly integrating $F_d(y) = bv(y)^2$ along $y$?',
        options: [
          'Assume $F_d = mg$ for the entire fall.',
          'Use the Work-Energy Theorem: $E_{\\text{diss}} = -W_{\\text{drag}} = \\int_0^h mg\\,dy - \\int_0^{v_t} mv\\,dv = mgh - \\frac{1}{2}mv_t^2$.',
          'Multiply $v_t$ by $h$.',
          'Take the derivative of $v_t$ with respect to $h$.',
        ],
        correctIndex: 1,
        explanation:
          'Work-Energy relates total work $W_g + W_{\\text{drag}}$ directly to the endpoint kinetic energy $\\Delta K = \\frac{1}{2}mv_t^2$, bypassing the path-dependent integral of $bv^2\\,dy$.',
        steps: [
          {
            label: 'Step 1: Apply the Work-Energy Theorem Over the Full Fall',
            content:
              'Across the drop from $(y = 0, v = 0)$ to $(y = h, v = v_t)$, the total work done by gravity and air drag equals the change in kinetic energy: $W_g + W_{\\text{drag}} = \\Delta K$.',
            equation: 'E_{\\text{diss}} = -W_{\\text{drag}} = W_g - \\Delta K',
          },
          {
            label: 'Step 2: Evaluate the Endpoint Integrals $W_g$ and $\\Delta K$',
            content:
              'Because $W_g$ and $\\Delta K$ depend only on the known initial and final states, evaluate both definite integrals directly and substitute $v_t^2 = mg/b$.',
            equation:
              'E_{\\text{diss}} = \\int_0^h mg\\,dy - \\int_0^{v_t} m v\\,dv = mgh - \\frac{1}{2}m v_t^2 = mgh - \\frac{m^2 g}{2b}',
          },
          {
            label: 'Step 3: Conclude Why Work-Energy Bypasses $\\int bv(y)^2\\,dy$',
            content:
              'Subtracting the final kinetic energy from the gravitational work yields the exact dissipated energy without needing $v(y)$. Assuming $F_d = mg$ overestimates the loss (since $F_d < mg$ before terminal speed), and $v_t h$ does not even have units of energy.',
          },
        ],
      },
    ],
    flashcards: [
      {
        id: 'fc3-1',
        front: 'Quadratic air drag differential equation & terminal speed',
        back: 'Downward positive: $m\\frac{dv}{dt} = mg - bv^2$. Setting $\\frac{dv}{dt} = 0$ yields $v_t$.',
        equation: 'v_t = \\sqrt{\\frac{mg}{b}}',
      },
      {
        id: 'fc3-2',
        front: 'Energy dissipated by drag when reaching $v_t$ after falling height $h$',
        back: 'Apply $W_g + W_{\\text{drag}} = \\Delta K$, then $E_{\\text{diss}} = -W_{\\text{drag}} = mgh - \\frac{1}{2}mv_t^2$.',
        equation: 'E_{\\text{diss}} = mgh - \\frac{m^2 g}{2b}',
      },
    ],
  },
  {
    id: 4,
    slug: 'cart-collision-sensors',
    title: 'Cart Collision Sensor Graphs',
    subtitle: 'Graphical Calculus: Secant Acceleration, Impulse Area Integral & Energy Loss',
    worksheetTag: 'Mech 1 — Motion & Force Sensors',
    imagePath: './images/04_IMG_0767_cart_collision_sensors.jpg',
    ibTopics: ['A.1', 'A.2', 'A.3'],
    ibAlignmentSummary:
      'A.1 Kinematics Graphs, A.2 Impulse & Momentum ($\\Delta p = \\int F\\,dt$), A.3 Kinetic Energy Loss.',
    calculusPreview: 'a_{\\text{avg}} = \\frac{1}{\\Delta t}\\int_{t_1}^{t_2}\\frac{dv}{dt}\\,dt, \\qquad |\\Delta p| = \\left|\\int_{0.33}^{0.37} F(t)\\,dt\\right|',
    statement:
      'A motion sensor and a force sensor record the motion of a cart along a track. The cart is given a push so that it moves toward the force sensor and then collides with it. The two sensors record velocity $v(t)$ and contact force magnitude $F(t)$ as functions of time $t$ from $0.30\\text{ s}$ to $0.40\\text{ s}$.',
    givenSummary: [
      'From $v(t)$ graph: $v(0.33\\text{ s}) \\approx +0.22\\text{ m s}^{-1}$ and $v(0.37\\text{ s}) \\approx -0.18\\text{ m s}^{-1}$',
      'From $F(t)$ graph: approximately triangular force pulse from $t_1 = 0.33\\text{ s}$ to $t_2 = 0.37\\text{ s}$ ($\\Delta t = 0.04\\text{ s}$)',
      'Peak force magnitude $F_{\\max} \\approx 40\\text{ N}$ at $t = 0.35\\text{ s}$',
    ],
    parts: [
      {
        id: 'a',
        label: '(a)',
        prompt: 'Determine the cart’s average acceleration between $t = 0.33\\text{ s}$ and $t = 0.37\\text{ s}$.',
        steps: [
          {
            id: '4a-1',
            phase: 'Principle',
            title: 'Average Value of $a(t) = \\frac{dv}{dt}$ Over $[t_1, t_2]$',
            explanation:
              'By the Mean Value Integral definition and Fundamental Theorem of Calculus, the average acceleration over $[t_1, t_2]$ is the time-averaged integral of $\\frac{dv}{dt}$.',
            equations: [
              'a_{\\text{avg}} = \\frac{1}{t_2 - t_1}\\int_{t_1}^{t_2} \\frac{dv}{dt}\\,dt = \\frac{v(t_2) - v(t_1)}{t_2 - t_1}',
            ],
          },
          {
            id: '4a-2',
            phase: 'Substitution',
            title: 'Read Endpoint Velocities from the Motion Sensor Graph',
            explanation:
              'At $t_1 = 0.33\\text{ s}$, the velocity curve begins dropping from $v_1 \\approx +0.22\\text{ m s}^{-1}$. At $t_2 = 0.37\\text{ s}$, it levels off at $v_2 \\approx -0.18\\text{ m s}^{-1}$.',
            equations: [
              'a_{\\text{avg}} = \\frac{-0.18\\text{ m s}^{-1} - (+0.22\\text{ m s}^{-1})}{0.37\\text{ s} - 0.33\\text{ s}}',
            ],
          },
          {
            id: '4a-3',
            phase: 'Result',
            title: 'Evaluate Numerical Average Acceleration',
            explanation: 'Divide the total velocity change $\\Delta v = -0.40\\text{ m s}^{-1}$ by $\\Delta t = 0.04\\text{ s}$.',
            equations: [
              'a_{\\text{avg}} = \\frac{-0.40\\text{ m s}^{-1}}{0.04\\text{ s}} = -10\\text{ m s}^{-2}',
            ],
          },
        ],
        finalAnswer: 'a_{\\text{avg}} \\approx -10\\text{ m s}^{-2}',
      },
      {
        id: 'b',
        label: '(b)',
        prompt: 'Determine the magnitude of the change in the cart’s momentum during the collision.',
        steps: [
          {
            id: '4b-1',
            phase: 'Principle',
            title: 'Impulse-Momentum Theorem via Definite Integral',
            explanation:
              'From Newton’s Second Law $F(t) = \\frac{dp}{dt}$, integrate both sides across the collision window $[0.33\\text{ s}, 0.37\\text{ s}]$.',
            equations: [
              '|\\Delta p| = \\left|\\int_{p_i}^{p_f} dp\\right| = \\left|\\int_{0.33}^{0.37} F(t)\\,dt\\right|',
            ],
          },
          {
            id: '4b-2',
            phase: 'Evaluation',
            title: 'Evaluate the Definite Integral Geometrically (Area Under $F(t)$)',
            explanation:
              'The force-time pulse is very well modeled as a triangle of base $\\Delta t = 0.37 - 0.33 = 0.04\\text{ s}$ and peak height $F_{\\max} = 40\\text{ N}$ (alternatively, counting grid boxes of area $0.01\\text{ s} \\times 10\\text{ N} = 0.10\\text{ N s}$ yields $\\approx 8$ boxes).',
            equations: [
              '|\\Delta p| \\approx \\frac{1}{2}(\\text{base})(\\text{height}) = \\frac{1}{2}(0.04\\text{ s})(40\\text{ N}) = 0.80\\text{ N}\\cdot\\text{s}',
            ],
          },
        ],
        finalAnswer: '|\\Delta p| \\approx 0.80\\text{ N}\\cdot\\text{s} \\; (\\text{or } 0.80\\text{ kg m s}^{-1})',
      },
      {
        id: 'c',
        label: '(c)',
        prompt: 'Determine the mass of the cart.',
        steps: [
          {
            id: '4c-1',
            phase: 'Integral Setup',
            title: 'Relate Momentum Change to Mass and Velocity Change',
            explanation:
              'For a constant-mass cart, integrate $dp = m\\,dv$ between $v_i$ and $v_f$.',
            equations: [
              '\\Delta p = \\int_{v_i}^{v_f} m\\,dv = m\\Big[v\\Big]_{v_i}^{v_f} = m(v_f - v_i)',
            ],
          },
          {
            id: '4c-2',
            phase: 'Result',
            title: 'Solve for Mass $m$',
            explanation:
              'Divide $|\\Delta p| = 0.80\\text{ N}\\cdot\\text{s}$ from part (b) by $|v_f - v_i| = |-0.18 - 0.22| = 0.40\\text{ m s}^{-1}$.',
            equations: [
              'm = \\frac{|\\Delta p|}{|v_f - v_i|} = \\frac{0.80\\text{ N}\\cdot\\text{s}}{0.40\\text{ m s}^{-1}} = 2.0\\text{ kg}',
            ],
          },
        ],
        finalAnswer: 'm \\approx 2.0\\text{ kg}',
      },
      {
        id: 'd',
        label: '(d)',
        prompt: 'Determine the energy lost in the collision between the force sensor and the cart.',
        steps: [
          {
            id: '4d-1',
            phase: 'Integral Setup',
            title: 'Kinetic Energy Change by Integration',
            explanation:
              'Compute $\\Delta K$ from the kinetic energy integral between initial velocity $v_i = +0.22\\text{ m s}^{-1}$ and rebound velocity $v_f = -0.18\\text{ m s}^{-1}$.',
            equations: [
              '\\Delta K = \\int_{v_i}^{v_f} m v\\,dv = m\\left[\\frac{1}{2}v^2\\right]_{v_i}^{v_f} = \\frac{1}{2}m(v_f^2 - v_i^2)',
            ],
          },
          {
            id: '4d-2',
            phase: 'Evaluation',
            title: 'Substitute $m = 2.0\\text{ kg}$ and Sensor Velocities',
            explanation:
              'Note that kinetic energy depends on $v^2$ (always positive), so the negative sign on $v_f = -0.18\\text{ m s}^{-1}$ squares out.',
            equations: [
              '\\Delta K = \\frac{1}{2}(2.0\\text{ kg})\\Big((-0.18\\text{ m s}^{-1})^2 - (0.22\\text{ m s}^{-1})^2\\Big)',
              '\\Delta K = (1.0)(0.0324 - 0.0484)\\text{ J} = -0.016\\text{ J}',
            ],
          },
          {
            id: '4d-3',
            phase: 'Result',
            title: 'State Energy Lost',
            explanation:
              'The negative sign indicates $0.016\\text{ J}$ of kinetic energy was converted into thermal energy and sound during the partially inelastic rebound.',
            equations: [
              'E_{\\text{lost}} = |\\Delta K| \\approx 0.016\\text{ J}',
            ],
          },
        ],
        finalAnswer: 'E_{\\text{lost}} \\approx 0.016\\text{ J}',
      },
    ],
    quiz: [
      {
        id: 'q4-1',
        question: 'Why is the magnitude of the velocity change $|\\Delta v|$ equal to $0.40\\text{ m s}^{-1}$ rather than $0.04\\text{ m s}^{-1}$?',
        options: [
          'Because velocity is a vector and reverses sign from $+0.22$ to $-0.18\\text{ m s}^{-1}$, so $\\Delta v = -0.18 - 0.22 = -0.40\\text{ m s}^{-1}$.',
          'Because we multiply by $10$.',
          'Because the sensor has a $0.33\\text{ s}$ offset.',
          'Because the cart loses mass during the bounce.',
        ],
        correctIndex: 0,
        explanation:
          'Velocity reverses direction! The vector change is $v_f - v_i = (-0.18) - (+0.22) = -0.40\\text{ m s}^{-1}$, which has magnitude $0.40\\text{ m s}^{-1}$.',
        steps: [
          {
            label: 'Step 1: Define Signed Velocity Change via the Fundamental Theorem of Calculus',
            content:
              'Velocity along the track is a signed 1D vector. By the Fundamental Theorem of Calculus, the net change over $[0.33\\text{ s}, 0.37\\text{ s}]$ is the signed difference between final and initial velocities.',
            equation: '\\Delta v = \\int_{0.33}^{0.37} a(t)\\,dt = v(0.37) - v(0.33)',
          },
          {
            label: 'Step 2: Substitute the Signed Endpoint Velocities from the Graph',
            content:
              'The cart approaches with $v_i = +0.22\\text{ m s}^{-1}$ and rebounds with $v_f = -0.18\\text{ m s}^{-1}$. Preserving both signs yields the true vector change.',
            equation:
              '\\Delta v = (-0.18\\text{ m s}^{-1}) - (+0.22\\text{ m s}^{-1}) = -0.40\\text{ m s}^{-1} \\implies |\\Delta v| = 0.40\\text{ m s}^{-1}',
          },
          {
            label: 'Step 3: Conclude and Identify the Sign-Error Trap',
            content:
              'Because the cart reverses direction, the collision must first bring $v$ to $0$ ($-0.22\\text{ m s}^{-1}$) and then accelerate it backward ($-0.18\\text{ m s}^{-1}$), giving $|\\Delta v| = 0.40\\text{ m s}^{-1}$. Getting $0.04\\text{ m s}^{-1}$ comes from subtracting speeds $|v_i| - |v_f|$ and ignoring the sign flip.',
          },
        ],
      },
      {
        id: 'q4-2',
        question: 'On the $F(t)$ graph, what calculus operation converts the curve into the impulse $J = \\Delta p$?',
        options: [
          'Taking the slope $\\frac{dF}{dt}$ at the peak',
          'Evaluating the definite integral $\\int_{t_1}^{t_2} F(t)\\,dt$ (the area under the curve)',
          'Dividing $F_{\\max}$ by $\\Delta t$',
          'Multiplying $F_{\\max}$ by $v_i$',
        ],
        correctIndex: 1,
        explanation:
          'Since $F(t) = \\frac{dp}{dt}$, integrating over the collision interval gives $\\Delta p = \\int_{t_1}^{t_2} F(t)\\,dt$, geometrically equal to the shaded area under $F(t)$.',
        steps: [
          {
            label: 'Step 1: Start from Newton’s Second Law in Differential Momentum Form',
            content:
              'Net force is the time derivative of linear momentum, $F(t) = \\frac{dp}{dt}$. Separate differentials to isolate $dp = F(t)\\,dt$.',
            equation: 'F(t) = \\frac{dp}{dt} \\implies dp = F(t)\\,dt',
          },
          {
            label: 'Step 2: Integrate Both Sides Over the Collision Interval $[t_1, t_2]$',
            content:
              'Integrating from $t_1 = 0.33\\text{ s}$ to $t_2 = 0.37\\text{ s}$ gives impulse $J = \\Delta p$, which is geometrically the area under the triangular force pulse.',
            equation:
              'J = \\Delta p = \\int_{p_i}^{p_f} dp = \\int_{t_1}^{t_2} F(t)\\,dt \\approx \\frac{1}{2}(0.04\\text{ s})(40\\text{ N}) = 0.80\\text{ N}\\cdot\\text{s}',
          },
          {
            label: 'Step 3: Conclude and Rule Out Derivative/Algebra Traps',
            content:
              'Definite integration (area under $F(t)$) produces impulse with units $\\text{N}\\cdot\\text{s} = \\text{kg m s}^{-1}$. Taking the slope $\\frac{dF}{dt}$ or dividing $F_{\\max}$ by $\\Delta t$ gives units of $\\text{N s}^{-1}$, not momentum.',
          },
        ],
      },
      {
        id: 'q4-3',
        question: 'How can you tell immediately from the $v(t)$ graph alone that the collision is inelastic?',
        options: [
          'The velocity goes through zero.',
          'The rebound speed $|v_f| = 0.18\\text{ m s}^{-1}$ is strictly less than the incoming speed $|v_i| = 0.22\\text{ m s}^{-1}$, so $K_f < K_i$.',
          'The force peaks at $40\\text{ N}$.',
          'The collision lasts $0.04\\text{ s}$.',
        ],
        correctIndex: 1,
        explanation:
          'In an elastic collision with an immovable wall/sensor, the cart would rebound with $|v_f| = |v_i|$ so $\\Delta K = 0$. Because $|v_f| < |v_i|$, kinetic energy is lost.',
        steps: [
          {
            label: 'Step 1: Express Kinetic Energy Change via the Velocity Integral',
            content:
              'A collision is elastic if and only if $\\Delta K = 0$ and inelastic if $\\Delta K < 0$. Integrate $mv\\,dv$ between $v_i$ and $v_f$.',
            equation:
              '\\Delta K = \\int_{v_i}^{v_f} m v\\,dv = \\frac{1}{2}m\\left(v_f^2 - v_i^2\\right) = \\frac{1}{2}m\\left(|v_f|^2 - |v_i|^2\\right)',
          },
          {
            label: 'Step 2: Evaluate the Sign of $v_f^2 - v_i^2$ from the Graph',
            content:
              'Substitute the endpoint speeds $|v_i| = 0.22\\text{ m s}^{-1}$ and $|v_f| = 0.18\\text{ m s}^{-1}$ read directly from the $v(t)$ curve.',
            equation:
              'v_f^2 - v_i^2 = (-0.18)^2 - (0.22)^2 = 0.0324 - 0.0484 = -0.016\\text{ m}^2\\text{s}^{-2} < 0 \\implies K_f < K_i',
          },
          {
            label: 'Step 3: Conclude and Rule Out Non-Diagnostic Distractors',
            content:
              'Because $|v_f| < |v_i|$ directly guarantees $\\Delta K < 0$, mechanical energy was lost and the collision is inelastic. Crossing $v = 0$, having a $40\\text{ N}$ peak force, and lasting $0.04\\text{ s}$ all occur in perfectly elastic rebounds too, so none of those prove inelasticity.',
          },
        ],
      },
    ],
    flashcards: [
      {
        id: 'fc4-1',
        front: 'Graphical calculus dictionary for sensor graphs',
        back: 'Slope of $v(t)$ = instantaneous acceleration $a(t)$. Secant of $v(t)$ = $a_{\\text{avg}}$. Area under $F(t)$ = impulse $\\Delta p = \\int F(t)\\,dt$.',
        equation: 'm = \\frac{\\left|\\int_{t_1}^{t_2} F(t)\\,dt\\right|}{|v(t_2) - v(t_1)|}',
      },
      {
        id: 'fc4-2',
        front: 'Kinetic energy lost in a rebound collision',
        back: 'Integrate $mv\\,dv$ from $v_i$ to $v_f$. Watch the signs of $v_i$ and $v_f$, and remember $v_f^2 > 0$.',
        equation: 'E_{\\text{lost}} = -\\Delta K = \\frac{1}{2}m(v_i^2 - v_f^2)',
      },
    ],
  },
  {
    id: 5,
    slug: 'rolling-cart-and-spring',
    title: 'Rolling Cart with 4 Disk Tires & Spring',
    subtitle: 'Rotational Inertia Integral, Rolling Work-Energy & Elastic Spring Compression',
    worksheetTag: 'Mech 2 — Rolling Cart & Spring Bumper',
    imagePath: './images/05_IMG_0768_rolling_cart_and_spring.jpg',
    ibTopics: ['A.3', 'A.2'],
    ibAlignmentSummary:
      'A.3 Core IB SL: Work-Energy & Spring Integration ($W_s = \\int -kx\\,dx$); HL / AP C Extension: Rotational Inertia $I = \\int r^2\\,dm$ & Rolling Kinetic Energy.',
    extensionBadge: 'Mixed: Core IB SL Work-Energy + HL / AP C Rotational Inertia ($I = \\int r^2\\,dm$)',
    classNote:
      'Syllabus Note: Rotational inertia ($I = \\int r^2\\,dm$) in part (a) and rolling kinetic energy in part (b) are HL / AP Physics C extensions. The Work-Energy Theorem, spring work integral $W_s = \\int_0^{x_m} (-kx)\\,dx$, and inelastic collision reasoning in parts (c)–(d) are core IB Physics SL!',
    calculusPreview: 'I = \\int_0^r r\'^2\\,dm, \\qquad W_s = \\int_0^{x_m} (-kx)\\,dx = -\\frac{1}{2}kx_m^2',
    statement:
      'A cart is made of a block of mass $m$ and four solid rubber tires each of mass $m/4$ and radius $r$. Each tire may be considered to be a solid disk (rotational inertia $\\frac{1}{2}MR^2$ derived via $I = \\int r^2\\,dm$). The cart is released from rest and rolls without slipping from the top of an inclined plane of height $h$, then rolls across a horizontal surface into a spring bumper of spring constant $k$. Express all algebraic answers in terms of the given quantities ($m, r, h, k$) and fundamental constants.',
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
        extensionBadge: 'HL / AP C Extension: $I = \\int r^2\\,dm$',
        steps: [
          {
            id: '5a-1',
            phase: 'Principle',
            title: 'Derive Disk Rotational Inertia from First-Principles Integration',
            explanation:
              'For one uniform solid disk of mass $M = m/4$ and radius $r$, slice it into concentric rings of radius $r\'$, thickness $dr\'$, area $2\\pi r\'\\,dr\'$, and areal density $\\sigma = \\frac{M}{\\pi r^2}$. Thus $dm = \\frac{M}{\\pi r^2}(2\\pi r\'\\,dr\')$.',
            equations: [
              'I_{\\text{disk}} = \\int r\'^2\\,dm = \\int_0^r r\'^2 \\left(\\frac{M}{\\pi r^2}\\,2\\pi r\'\\,dr\'\\right)',
            ],
          },
          {
            id: '5a-2',
            phase: 'Evaluation',
            title: 'Evaluate the Radial Integral for One Tire',
            explanation: 'Factor out constants and integrate $r\'^3$ from $0$ to $r$, then substitute $M = m/4$.',
            equations: [
              'I_{\\text{disk}} = \\frac{2M}{r^2}\\left[\\frac{r\'^4}{4}\\right]_0^r = \\frac{1}{2}Mr^2 = \\frac{1}{2}\\left(\\frac{m}{4}\\right)r^2 = \\frac{1}{8}mr^2',
            ],
          },
          {
            id: '5a-3',
            phase: 'Result',
            title: 'Sum Over All Four Identical Tires',
            explanation: 'Rotational inertia about parallel wheel axes is additive for the 4 identical tires.',
            equations: [
              'I_{\\text{tot}} = 4\\,I_{\\text{disk}} = 4\\left(\\frac{1}{8}mr^2\\right) = \\frac{1}{2}mr^2',
            ],
          },
        ],
        finalAnswer: 'I_{\\text{tot}} = \\frac{1}{2}mr^2',
      },
      {
        id: 'b',
        label: '(b)',
        prompt: 'Determine the speed $v$ of the cart when it reaches the bottom of the incline.',
        extensionBadge: 'Core SL Work-Energy + HL Rolling Term',
        steps: [
          {
            id: '5b-1',
            phase: 'Integral Setup',
            title: 'Gravitational Work Done on Total Mass $M_{\\text{tot}} = 2m$',
            explanation:
              'Static friction at the instantaneous point of contact does zero work in pure rolling without slipping. Integrate the downward gravitational force $(2m)g$ over vertical drop $h$.',
            equations: [
              'W_g = \\int_0^h (2m)g\\,dy = (2m)g\\Big[y\\Big]_0^h = 2mgh',
            ],
          },
          {
            id: '5b-2',
            phase: 'Integral Setup',
            title: 'Total Kinetic Energy (Translational + Rotational Integrals)',
            explanation:
              'Integrate translational kinetic energy for total mass $2m$ and rotational kinetic energy for the 4 tires with total inertia $I_{\\text{tot}} = \\frac{1}{2}mr^2$, applying the no-slip constraint $\\omega = v/r$.',
            equations: [
              'K = \\int_0^v (2m)v\'\\,dv\' + \\int_0^{\\omega} I_{\\text{tot}}\\omega\'\\,d\\omega\' = \\frac{1}{2}(2m)v^2 + \\frac{1}{2}I_{\\text{tot}}\\omega^2',
              'K = mv^2 + \\frac{1}{2}\\left(\\frac{1}{2}mr^2\\right)\\left(\\frac{v}{r}\\right)^2 = mv^2 + \\frac{1}{4}mv^2 = \\frac{5}{4}mv^2',
            ],
          },
          {
            id: '5b-3',
            phase: 'Result',
            title: 'Equate $W_g = K$ and Solve for Speed $v$',
            explanation: 'Cancel $m$ from both sides and isolate $v$.',
            equations: [
              '2mgh = \\frac{5}{4}mv^2 \\implies v^2 = \\frac{8}{5}gh \\implies v = \\sqrt{\\frac{8}{5}gh}',
            ],
            note: 'Notice that if the wheels had zero rotational inertia (pure sliding SL model), $2mgh = mv^2 \\implies v = \\sqrt{2gh}$, which is faster because no energy is diverted into wheel spin!',
          },
        ],
        finalAnswer: 'v = \\sqrt{\\frac{8}{5}gh}',
      },
      {
        id: 'c',
        label: '(c)',
        prompt:
          'After rolling down the incline and across the horizontal surface, the cart collides with a bumper of negligible mass attached to an ideal spring of spring constant $k$. Determine the maximum distance $x_m$ the spring is compressed before the cart and bumper come to rest.',
        steps: [
          {
            id: '5c-1',
            phase: 'Integral Setup',
            title: 'Integrate the Ideal Spring Force $F_s(x) = -kx$',
            explanation:
              'As the cart compresses the spring from $x = 0$ to $x = x_m$, the spring exerts restoring force $F_s(x) = -kx$ opposite to displacement. Integrate $F_s(x)$ over $[0, x_m]$.',
            equations: [
              'W_s = \\int_0^{x_m} (-kx)\\,dx = -k\\left[\\frac{1}{2}x^2\\right]_0^{x_m} = -\\frac{1}{2}k x_m^2',
            ],
          },
          {
            id: '5c-2',
            phase: 'Substitution',
            title: 'Apply Work-Energy Theorem ($W_s = \\Delta K$)',
            explanation:
              'Because the bumper has negligible mass, no energy is lost on impact, and static friction stops wheel rotation without dissipation as the cart slows to rest ($K_f = 0$). All initial kinetic energy at the bottom ($K_{\\text{bottom}} = \\frac{5}{4}mv^2 = 2mgh$) is absorbed by the spring!',
            equations: [
              'W_s = K_f - K_{\\text{bottom}} = 0 - 2mgh = -2mgh',
              '-\\frac{1}{2}k x_m^2 = -2mgh',
            ],
          },
          {
            id: '5c-3',
            phase: 'Result',
            title: 'Solve for Maximum Compression $x_m$',
            explanation: 'Multiply both sides by $-2/k$ and take the positive square root.',
            equations: [
              'x_m^2 = \\frac{4mgh}{k} \\implies x_m = 2\\sqrt{\\frac{mgh}{k}}',
            ],
            note: 'Remarkable insight: $x_m$ depends ONLY on the total initial gravitational energy $2mgh$ and spring constant $k$ — even the rotational inertia cancels out once all energy converts to spring potential energy!',
          },
        ],
        finalAnswer: 'x_m = 2\\sqrt{\\frac{mgh}{k}}',
      },
      {
        id: 'd',
        label: '(d)',
        prompt:
          'Now assume that the bumper has a non-negligible mass. After the collision with the bumper, the spring is compressed to a maximum distance of about $90\\%$ of the value of $x_m$ in part (c). Give a reasonable explanation for this decrease.',
        steps: [
          {
            id: '5d-1',
            phase: 'Concept',
            title: 'Inelastic Collision Energy Dissipation',
            explanation:
              'When the bumper has non-negligible mass $m_b$, the cart collides with a stationary massive object and moves together with it (an **inelastic collision**). Linear momentum is conserved across the brief collision ($\\int dP_x = 0$), which forces mechanical energy to be dissipated into thermal energy, sound, and permanent/vibrational deformation.',
            equations: [
              'K_{\\text{after impact}} < K_{\\text{bottom}} = 2mgh',
            ],
          },
          {
            id: '5d-2',
            phase: 'Result',
            title: 'Consequence for the Spring Work Integral',
            explanation:
              'With less mechanical energy remaining to convert into elastic potential energy $\\int_0^{x_m\'} kx\\,dx = \\frac{1}{2}k(x_m\')^2$, the maximum spring compression must decrease ($x_m\' \\approx 0.90\\,x_m$, meaning $(0.90)^2 = 81\\%$ of the mechanical energy remains and $\\approx 19\\%$ was dissipated).',
            equations: [
              '\\frac{1}{2}k(x_m\')^2 = K_{\\text{after impact}} < 2mgh \\implies x_m\' < x_m',
            ],
          },
        ],
        finalAnswer: '\\text{Inelastic impact with massive bumper dissipates mechanical energy, reducing } \\int_0^{x_m\'} kx\\,dx.',
      },
    ],
    quiz: [
      {
        id: 'q5-1',
        question: 'Why does the maximum spring compression $x_m = 2\\sqrt{\\frac{mgh}{k}}$ NOT depend on the rotational inertia of the tires when the bumper is massless?',
        options: [
          'Because the tires stop spinning at the bottom of the ramp.',
          'Because both translational and rotational kinetic energy come from $W_g = 2mgh$, and both convert completely into $\\int_0^{x_m} kx\\,dx = \\frac{1}{2}kx_m^2$ when the cart stops.',
          'Because $I_{\\text{tot}}$ equals zero.',
          'Because spring force is independent of $x$.',
        ],
        correctIndex: 1,
        explanation:
          'At rest against the spring, both $v = 0$ and $\\omega = 0$, so ALL initial mechanical energy $2mgh$ (whether temporarily translational or rotational) ends up stored in the spring!',
        steps: [
          {
            label: 'Step 1: Apply the Work-Energy Theorem Over the Full Motion',
            content:
              'From release at rest on top of the ramp to instantaneous rest at maximum spring compression $x_m$, static friction does zero work in pure rolling and the massless bumper dissipates zero energy, so $W_g + W_s = \\Delta K_{\\text{tot}} = 0$.',
            equation: 'W_g + W_s = \\Delta K_{\\text{trans}} + \\Delta K_{\\text{rot}} = (0 - 0) + (0 - 0) = 0',
          },
          {
            label: 'Step 2: Evaluate Both Work Integrals and Solve for $x_m$',
            content:
              'Integrate gravitational force $(2m)g$ over vertical drop $h$ and spring force $-kx$ from $0$ to $x_m$.',
            equation:
              '\\int_0^h (2m)g\\,dy + \\int_0^{x_m} (-kx)\\,dx = 0 \\implies 2mgh - \\frac{1}{2}k x_m^2 = 0 \\implies x_m = 2\\sqrt{\\frac{mgh}{k}}',
          },
          {
            label: 'Step 3: Conclude Why $I_{\\text{tot}}$ Cancels Out',
            content:
              'Although $I_{\\text{tot}} = \\frac{1}{2}mr^2$ slows the cart at the bottom by storing $\\frac{1}{4}mv^2$ in wheel spin, both translational and rotational kinetic energy vanish completely ($v = 0, \\omega = 0$) at $x_m$, transferring $100\\%$ of $2mgh$ into the spring. The tires neither have zero inertia nor stop spinning at the bottom of the ramp.',
          },
        ],
      },
      {
        id: 'q5-2',
        question: 'If the maximum spring compression drops to $90\\%$ ($0.90\\,x_m$) with a massive bumper, approximately what percentage of the cart’s mechanical energy was dissipated in the collision?',
        options: [
          '$10\\%$',
          '$19\\%$',
          '$81\\%$',
          '$90\\%$',
        ],
        correctIndex: 1,
        explanation:
          'Spring energy is $\\int_0^x kx\'\\,dx\' = \\frac{1}{2}kx^2 \\propto x^2$. At $0.90\\,x_m$, stored energy is $(0.90)^2 = 0.81 = 81\\%$, so $100\\% - 81\\% = 19\\%$ was dissipated.',
        steps: [
          {
            label: 'Step 1: Derive Stored Spring Energy via Integration',
            content:
              'The elastic potential energy stored when compressing an ideal spring by $x$ is the definite integral of $kx\'\\,dx\'$, which scales as $x^2$.',
            equation: 'U_s(x) = -W_s = \\int_0^x k x\'\\,dx\' = \\frac{1}{2}k x^2 \\propto x^2',
          },
          {
            label: 'Step 2: Evaluate the Energy Ratio at $x_m\' = 0.90\\,x_m$',
            content:
              'Compare the remaining stored energy $U_s(0.90\\,x_m)$ to the original energy $U_s(x_m)$ and subtract from $100\\%$ to get the percentage dissipated.',
            equation:
              '\\frac{U_s(0.90\\,x_m)}{U_s(x_m)} = \\frac{\\frac{1}{2}k(0.90\\,x_m)^2}{\\frac{1}{2}k x_m^2} = (0.90)^2 = 0.81 = 81\\% \\implies \\text{Energy lost} = 100\\% - 81\\% = 19\\%',
          },
          {
            label: 'Step 3: Conclude and Rule Out the $10\\%$ and $81\\%$ Traps',
            content:
              'Approximately $19\\%$ of the mechanical energy was lost in the inelastic collision. Choosing $10\\%$ mistakenly assumes spring energy is linear in $x$ rather than quadratic, while $81\\%$ is the fraction remaining rather than the fraction dissipated.',
          },
        ],
      },
      {
        id: 'q5-3',
        question: 'What is the total mass of the cart (block mass $m$ plus 4 tires each of mass $m/4$)?',
        options: [
          '$m$',
          '$\\frac{5}{4}m$',
          '$2m$',
          '$4m$',
        ],
        correctIndex: 2,
        explanation:
          '$M_{\\text{tot}} = m + 4(m/4) = m + m = 2m$. Missing the factor of $2m$ is the most common mistake on this problem!',
        steps: [
          {
            label: 'Step 1: Set Up the Total System Mass Sum',
            content:
              'Total cart mass $M_{\\text{tot}} = \\int_{\\text{cart}} dm$ equals the mass of the cart body plus the sum of all four identical disk tires.',
            equation: 'M_{\\text{tot}} = m_{\\text{block}} + \\sum_{i=1}^{4} m_{\\text{tire},i}',
          },
          {
            label: 'Step 2: Substitute $m_{\\text{block}} = m$ and $m_{\\text{tire}} = \\frac{m}{4}$',
            content:
              'Multiply the single-tire mass $\\frac{m}{4}$ by $4$ and add it to the body mass $m$.',
            equation: 'M_{\\text{tot}} = m + 4\\left(\\frac{m}{4}\\right) = m + m = 2m',
          },
          {
            label: 'Step 3: Conclude and Avoid the Most Common Mistake',
            content:
              'The total cart mass is $2m$, which enters both $W_g = 2mgh$ and $K_{\\text{trans}} = \\frac{1}{2}(2m)v^2 = mv^2$. Selecting $m$ omits the four tires completely, while selecting $\\frac{5}{4}m$ adds only one tire instead of all four.',
          },
        ],
      },
    ],
    flashcards: [
      {
        id: 'fc5-1',
        front: 'Solid disk rotational inertia integral $I = \\int r^2\\,dm$',
        back: 'Slice disk into rings $dm = \\frac{M}{\\pi R^2}(2\\pi r\'\\,dr\')$ and integrate $\\int_0^R r\'^2\\,dm$.',
        equation: 'I_{\\text{disk}} = \\frac{2M}{R^2}\\left[\\frac{r\'^4}{4}\\right]_0^R = \\frac{1}{2}MR^2',
      },
      {
        id: 'fc5-2',
        front: 'Energy partitioning for rolling cart with 4 disk tires ($M_{\\text{tot}} = 2m$, $I_{\\text{tot}} = \\frac{1}{2}mr^2$)',
        back: 'Translational $K = \\frac{1}{2}(2m)v^2 = mv^2$; Rotational $K = \\frac{1}{2}(\\frac{1}{2}mr^2)(v/r)^2 = \\frac{1}{4}mv^2$; Total $K = \\frac{5}{4}mv^2$.',
        equation: '2mgh = \\frac{5}{4}mv^2 \\implies v = \\sqrt{\\frac{8}{5}gh}',
      },
    ],
  },
];
