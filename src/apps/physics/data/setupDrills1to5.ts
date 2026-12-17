import type { IBTopicId } from '../types';

export interface SetupQuestion {
  id: string; // 'S001'..'S100'
  parentId: number; // 1..10
  parentTitle: string;
  ibTopics: IBTopicId[];
  skillTag: string;
  prompt: string;
  question: string;
  options: string[]; // 4 RichMathText/LaTeX setup choices
  correctIndex: number;
  hint: string;
  formulaUsed: string; // raw KaTeX (no $ delimiters)
  explanation: string;
  trapNote: string;
}

export const SETUP_DRILLS_1_TO_5: SetupQuestion[] = [
  // =========================================================================
  // P1: BALLISTIC PENDULUM & VISCOUS DART (S001–S010)
  // =========================================================================
  {
    id: 'S001',
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.2'],
    skillTag: 'Inelastic Impact',
    prompt:
      'A dart of mass $m$ moving horizontally at speed $v_0$ strikes and embeds inside a stationary hanging wooden block of mass $M_0$.',
    question:
      'Which equation correctly relates $v_0$ to the speed $v_f$ of the dart–block system immediately after embedding?',
    options: [
      '$m v_0 = (m + M_0) v_f$',
      '$\\frac{1}{2} m v_0^2 = \\frac{1}{2}(m + M_0) v_f^2$',
      '$m v_0 = M_0 v_f$',
      '$m v_0 = (m + M_0) g \\ell$',
    ],
    correctIndex: 0,
    hint: 'Embedding is completely inelastic—heat is lost, so which conservation law still holds across the brief horizontal impact?',
    formulaUsed: '\\sum p_{\\text{before}} = \\sum p_{\\text{after}} \\implies m v_0 + M_0(0) = (m + M_0) v_f',
    explanation:
      'No net horizontal external force acts during the brief impact, so horizontal linear momentum is conserved and both masses move together at $v_f$.',
    trapNote:
      'Never equate kinetic energy before and after a sticky collision—heat and deformation dissipate $\\frac{M_0}{m+M_0}$ of the dart’s energy.',
  },
  {
    id: 'S002',
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.3'],
    skillTag: 'Pendulum Swing Geometry',
    prompt:
      'Immediately after impact, the combined block-and-dart mass $(m + M_0)$ swings from the bottom of a cord of length $\\ell$ with speed $v_f$ up to maximum angle $\\theta_{\\max}$ from the vertical.',
    question:
      'Which energy conservation setup correctly relates $v_f$ to $\\theta_{\\max}$?',
    options: [
      '$\\frac{1}{2}(m + M_0) v_f^2 = (m + M_0) g \\ell \\cos\\theta_{\\max}$',
      '$\\frac{1}{2}(m + M_0) v_f^2 = (m + M_0) g \\ell (1 - \\cos\\theta_{\\max})$',
      '$\\frac{1}{2}(m + M_0) v_f^2 = (m + M_0) g \\ell \\sin\\theta_{\\max}$',
      '$\\frac{1}{2} m v_0^2 = (m + M_0) g \\ell (1 - \\cos\\theta_{\\max})$',
    ],
    correctIndex: 1,
    hint: 'At angle $\\theta_{\\max}$, the vertical distance below the pivot is $\\ell\\cos\\theta_{\\max}$. Subtract that from full length $\\ell$.',
    formulaUsed: 'E_{k,\\text{bottom}} = \\Delta E_{p,\\text{top}} \\implies \\frac{1}{2}(m+M_0)v_f^2 = (m+M_0)g\\ell(1 - \\cos\\theta_{\\max})',
    explanation:
      'Vertical height rise is $h = \\ell - \\ell\\cos\\theta_{\\max} = \\ell(1 - \\cos\\theta_{\\max})$. Cord tension is perpendicular to velocity ($W_T = 0$), so mechanical energy is conserved during the swing.',
    trapNote:
      'Watch out for using $\\ell\\cos\\theta_{\\max}$ (distance below the pivot, not height rise) or $\\ell\\sin\\theta_{\\max}$ (horizontal shift, not vertical height).',
  },
  {
    id: 'S003',
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.2'],
    skillTag: 'Pass-Through Momentum',
    prompt:
      'A projectile of mass $m$ enters a stationary hanging block of mass $M$ at horizontal speed $u_b$, passes completely THROUGH it, and exits horizontally in the same direction at speed $v_b$.',
    question:
      'Which setup correctly determines the block’s speed $v_{\\text{block}}$ right after exit?',
    options: [
      '$m u_b = (m + M) v_{\\text{block}}$',
      '$m u_b = m v_b + M v_{\\text{block}}$',
      '$m u_b + m v_b = M v_{\\text{block}}$',
      '$\\frac{1}{2} m u_b^2 = \\frac{1}{2} m v_b^2 + \\frac{1}{2} M v_{\\text{block}}^2$',
    ],
    correctIndex: 1,
    hint: 'After impact, the projectile and the block are TWO separate bodies moving forward.',
    formulaUsed: 'm u_b + M(0) = m v_b + M v_{\\text{block}}',
    explanation:
      'Both objects carry rightward momentum after the pass-through, so $p_{\\text{after}} = m v_b + M v_{\\text{block}}$.',
    trapNote:
      'Do not add $m + M$ when the bullet exits, and do not assume kinetic energy is conserved—piercing wood dissipates massive heat.',
  },
  {
    id: 'S004',
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.2'],
    skillTag: 'Rebound Sign Flip',
    prompt:
      'A rubber dart of mass $m$ traveling right at $+v_0$ hits a stationary hanging block of mass $M$ and bounces straight BACKWARD (left) with speed $v_r$.',
    question:
      'Taking right as positive, which momentum setup gives the block’s forward speed $v_{\\text{block}}$?',
    options: [
      '$m v_0 = m v_r + M v_{\\text{block}}$',
      '$m v_0 = -m v_r + M v_{\\text{block}}$',
      '$m v_0 = (m + M) v_{\\text{block}}$',
      '$m v_0 - M v_{\\text{block}} = 0$',
    ],
    correctIndex: 1,
    hint: 'Momentum is a vector! Rebounding to the left carries a negative velocity $-v_r$.',
    formulaUsed: 'p_{\\text{before}} = p_{\\text{after}} \\implies +m v_0 = m(-v_r) + M v_{\\text{block}}',
    explanation:
      'Because the dart rebounds leftward, its final momentum is $-m v_r$, which actually gives the block MORE forward momentum ($M v_{\\text{block}} = m(v_0 + v_r)$) than if the dart stuck!',
    trapNote:
      'Forgetting the minus sign on $-m v_r$ predicts a smaller block speed instead of the larger rebound impulse.',
  },
  {
    id: 'S005',
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.2'],
    skillTag: 'Bottom-of-Arc Tension',
    prompt:
      'The embedded dart-and-block system of total mass $M_{\\text{tot}} = m + M_0$ swings through the lowest point of a circular arc of radius $\\ell$ with speed $v_f$.',
    question: 'Which Newton’s 2nd Law setup gives the cord tension $T$ at the lowest point?',
    options: [
      '$T = M_{\\text{tot}} g$',
      '$T + M_{\\text{tot}} g = \\frac{M_{\\text{tot}} v_f^2}{\\ell}$',
      '$T - M_{\\text{tot}} g = \\frac{M_{\\text{tot}} v_f^2}{\\ell}$',
      '$M_{\\text{tot}} g - T = \\frac{M_{\\text{tot}} v_f^2}{\\ell}$',
    ],
    correctIndex: 2,
    hint: 'At the bottom of a circle, which direction does the centripetal acceleration point—toward the pivot (up) or away (down)?',
    formulaUsed: 'F_{\\text{net, toward center}} = F_c \\implies T - M_{\\text{tot}} g = \\frac{M_{\\text{tot}} v_f^2}{\\ell}',
    explanation:
      'The center of the circle is directly ABOVE the bob, so upward tension $T$ must exceed downward weight $M_{\\text{tot}}g$ by the exact centripetal force $M_{\\text{tot}} v_f^2 / \\ell$.',
    trapNote:
      'Students often set $T = mg$ (only valid at rest) or write $T = mv^2/\\ell$ while forgetting weight.',
  },
  {
    id: 'S006',
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.2'],
    skillTag: 'General-Angle Tension',
    prompt:
      'As the pendulum of total mass $M_{\\text{tot}}$ and cord length $\\ell$ swings upward, at angle $\\theta$ from the vertical its instantaneous speed is $v$.',
    question: 'Which radial force equation correctly gives the cord tension $T$ at angle $\\theta$?',
    options: [
      '$T - M_{\\text{tot}} g \\cos\\theta = \\frac{M_{\\text{tot}} v^2}{\\ell}$',
      '$T - M_{\\text{tot}} g \\sin\\theta = \\frac{M_{\\text{tot}} v^2}{\\ell}$',
      '$T \\cos\\theta - M_{\\text{tot}} g = \\frac{M_{\\text{tot}} v^2}{\\ell}$',
      '$T - M_{\\text{tot}} g = \\frac{M_{\\text{tot}} v^2}{\\ell}$',
    ],
    correctIndex: 0,
    hint: 'Resolve weight $M_{\\text{tot}}g$ along the cord (radial axis) and perpendicular to the cord (tangential axis).',
    formulaUsed: '\\sum F_{\\text{radial}} = F_c \\implies T - M_{\\text{tot}} g\\cos\\theta = \\frac{M_{\\text{tot}} v^2}{\\ell}',
    explanation:
      'The outward radial component of weight along the cord is $M_{\\text{tot}}g\\cos\\theta$ (check: at $\\theta = 0^\\circ$, $\\cos 0^\\circ = 1$ recovers $T - M_{\\text{tot}}g = M_{\\text{tot}}v^2/\\ell$).',
    trapNote:
      '$M_{\\text{tot}}g\\sin\\theta$ is the tangential restoring force that slows the bob down—not the radial force.',
  },
  {
    id: 'S007',
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.2', 'A.3'],
    skillTag: 'Inelastic Energy Fraction',
    prompt:
      'A dart of mass $m$ at speed $v_0$ embeds into a stationary block of mass $M_0$, giving common post-impact speed $v_f = \\frac{m}{m+M_0}v_0$.',
    question:
      'Which setup gives the **fraction** of the dart’s initial kinetic energy **lost** as heat during the impact?',
    options: [
      '$\\frac{E_{k,i} - E_{k,f}}{E_{k,i}} = 1 - \\frac{m}{m + M_0}$',
      '$\\frac{E_{k,f}}{E_{k,i}} = \\frac{m}{m + M_0}$',
      '$\\frac{E_{k,i} - E_{k,f}}{E_{k,i}} = 1 - \\left(\\frac{m}{m + M_0}\\right)^2$',
      '$E_{\\text{lost}} = \\frac{1}{2}M_0 v_0^2$',
    ],
    correctIndex: 0,
    hint: 'Compute $E_{k,f}/E_{k,i} = \\frac{\\frac{1}{2}(m+M_0)v_f^2}{\\frac{1}{2}mv_0^2}$ and notice one factor of $(m+M_0)$ cancels!',
    formulaUsed: '\\frac{E_{k,f}}{E_{k,i}} = \\frac{\\frac{1}{2}(m+M_0)\\left(\\frac{m}{m+M_0}v_0\\right)^2}{\\frac{1}{2}mv_0^2} = \\frac{m}{m+M_0} \\implies \\text{Fraction lost} = 1 - \\frac{m}{m+M_0}',
    explanation:
      'The retained fraction is $\\frac{m}{m+M_0}$, so the dissipated fraction is $1 - \\frac{m}{m+M_0} = \\frac{M_0}{m+M_0}$.',
    trapNote:
      'Forgetting the factor $(m+M_0)$ in $E_{k,f} = \\frac{1}{2}(m+M_0)v_f^2$ falsely leaves the ratio squared.',
  },
  {
    id: 'S008',
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.1', 'A.2'],
    skillTag: 'Linear Drag Setup',
    prompt:
      'A dart of mass $m$ enters a fixed wooden block at speed $v_0$. The block exerts a velocity-dependent drag force $F = -bv$.',
    question:
      'Which first-principles calculus setup directly yields the stopping distance $x_{\\max}$ without finding $v(t)$ first?',
    options: [
      '$m\\frac{dv}{dt} = -b\\frac{dx}{dt} \\implies m\\int_{v_0}^{0} dv = -b\\int_{0}^{x_{\\max}} dx$',
      '$-b v_0 x_{\\max} = 0 - \\frac{1}{2}m v_0^2$',
      '$m\\int_{0}^{v_0} v\\,dv = -b\\int_{0}^{x_{\\max}} dx$',
      '$F_{\\text{net}} = -b v_0 = m a \\implies x_{\\max} = \\frac{v_0^2}{2a}$',
    ],
    correctIndex: 0,
    hint: 'Substitute $v = \\frac{dx}{dt}$ into $m\\frac{dv}{dt} = -bv$ and cancel $dt$!',
    formulaUsed: 'm\\frac{dv}{dt} = -b\\,v = -b\\frac{dx}{dt} \\implies m\\int_{v_0}^{0} dv = -b\\int_{0}^{x_{\\max}} dx',
    explanation:
      'Canceling $dt$ immediately gives $m\\,dv = -b\\,dx$, so integrating from $(v_0, 0)$ to $(0, x_{\\max})$ yields $x_{\\max} = mv_0/b$ in two lines.',
    trapNote:
      'Treating $-bv_0$ as a constant force (Work $= -bv_0 x_{\\max}$) fails because the drag force shrinks to zero as the dart slows.',
  },
  {
    id: 'S009',
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.1', 'A.2'],
    skillTag: 'Partial Viscous Braking',
    prompt:
      'A projectile of mass $m$ enters a viscous gel trough ($F = -bv$) at speed $v_1$ and slows down to a lower nonzero speed $v_2$.',
    question:
      'Which integral setup gives the distance $\\Delta x$ traveled while slowing from $v_1$ to $v_2$?',
    options: [
      '$m\\int_{v_1}^{v_2} dv = -b\\int_{0}^{\\Delta x} dx \\implies \\Delta x = \\frac{m(v_1 - v_2)}{b}$',
      '$m\\int_{v_2}^{v_1} dv = -b\\int_{0}^{\\Delta x} dx \\implies \\Delta x = \\frac{m(v_2 - v_1)}{b}$',
      '$\\Delta x = \\frac{m(v_1^2 - v_2^2)}{2b}$',
      '$\\Delta x = \\frac{m(v_1 + v_2)}{2b}$',
    ],
    correctIndex: 0,
    hint: 'Keep the lower limit at initial state $(v_1, 0)$ and upper limit at final state $(v_2, \\Delta x)$.',
    formulaUsed: 'm\\int_{v_1}^{v_2} dv = -b\\int_{0}^{\\Delta x} dx \\implies m(v_2 - v_1) = -b\\,\\Delta x',
    explanation:
      'Matching limits gives $m(v_2 - v_1) = -b\\Delta x$, and dividing by $-b$ flips $(v_2 - v_1)$ to positive $(v_1 - v_2)$, giving $\\Delta x = \\frac{m(v_1 - v_2)}{b} > 0$.',
    trapNote:
      'Reversing one integral’s limits without reversing the other gives a negative distance.',
  },
  {
    id: 'S010',
    parentId: 1,
    parentTitle: 'Ballistic Pendulum & Viscous Dart',
    ibTopics: ['A.1'],
    skillTag: 'Horizontal Lab Launch',
    prompt:
      'To measure dart speed $v_0$ without a stopwatch, you fire the dart horizontally from a tabletop of height $H$ and measure horizontal landing distance $R$ on the floor.',
    question:
      'Which zero-SUVAT first-principles setup links $H$, $R$, and $g$ to find $v_0$?',
    options: [
      '$H = \\int_0^t g\\tau\\,d\\tau = \\frac{1}{2}gt^2 \\;\\text{ and }\\; R = \\int_0^t v_0\\,d\\tau = v_0 t$',
      '$\\frac{1}{2} m v_0^2 = m g H \\;\\text{ and }\\; R = v_0 t$',
      '$H = g t \\;\\text{ and }\\; R = \\frac{1}{2}v_0 t^2$',
      '$R = \\int_0^t g\\tau\\,d\\tau = \\frac{1}{2}gt^2 \\;\\text{ and }\\; H = v_0 t$',
    ],
    correctIndex: 0,
    hint: 'Vertical fall starts with $v_y(0)=0$ and $a_y = g$; horizontal speed stays constant at $v_0$.',
    formulaUsed: 'v_y(t) = \\int_0^t g\\,d\\tau = gt \\implies H = \\int_0^t g\\tau\\,d\\tau = \\frac{1}{2}gt^2, \\qquad R = v_0 t',
    explanation:
      'The area under the vertical velocity triangle $v_y = gt$ sets $H = \\frac{1}{2}gt^2 \\implies t = \\sqrt{2H/g}$, and horizontal motion gives $v_0 = R/t = R\\sqrt{g/(2H)}$.',
    trapNote:
      'Never set $\\frac{1}{2}mv_0^2 = mgH$—the dart does NOT stop on the floor; it gains vertical speed while keeping $v_0$ horizontally.',
  },

  // =========================================================================
  // P2: PLANET TUNNEL & UNIFORM SPHERE GRAVITY (S011–S020)
  // =========================================================================
  {
    id: 'S011',
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['D.1'],
    skillTag: 'Enclosed Mass Shell',
    prompt:
      'A small ball lies at radial distance $r < R$ inside a uniform spherical planet of total mass $M$, radius $R$, and uniform density $\\rho$.',
    question:
      'Which expression correctly gives the enclosed mass $M_{\\text{enc}}$ that actually pulls on the ball?',
    options: [
      '$M_{\\text{enc}} = \\rho\\left(\\frac{4}{3}\\pi r^3\\right) = M\\left(\\frac{r}{R}\\right)^3$',
      '$M_{\\text{enc}} = M\\left(\\frac{r}{R}\\right)^2$',
      '$M_{\\text{enc}} = M\\left(\\frac{r}{R}\\right)$',
      '$M_{\\text{enc}} = M - \\rho\\left(\\frac{4}{3}\\pi r^3\\right)$',
    ],
    correctIndex: 0,
    hint: 'Mass equals density times spherical volume $V = \\frac{4}{3}\\pi r^3$.',
    formulaUsed: 'M_{\\text{enc}} = \\rho V_{\\text{inner}} = \\frac{4}{3}\\pi\\rho r^3 = M\\left(\\frac{r}{R}\\right)^3',
    explanation:
      'Outer spherical shells cancel out identically by symmetry; only the inner sphere of radius $r$ pulls inward, and its volume scales with $r^3$.',
    trapNote:
      'Do not confuse the scaling of enclosed mass ($\\propto r^3$) with the scaling of interior gravitational force ($\\propto r^3/r^2 = r$).',
  },
  {
    id: 'S012',
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['D.1'],
    skillTag: 'Interior Force Derivation',
    prompt:
      'Using the enclosed mass $M_{\\text{enc}} = \\frac{4}{3}\\pi\\rho r^3$, you want to derive the inward gravitational force $F(r)$ on mass $m$ at radius $r < R$.',
    question: 'Which substitution into Newton’s Law of Gravitation is set up correctly?',
    options: [
      '$F(r) = -\\frac{G\\left(\\frac{4}{3}\\pi\\rho r^3\\right)m}{r^2}$',
      '$F(r) = -\\frac{G\\left(\\frac{4}{3}\\pi\\rho R^3\\right)m}{r^2}$',
      '$F(r) = -\\frac{G\\left(\\frac{4}{3}\\pi\\rho r^3\\right)m}{R^2}$',
      '$F(r) = -\\frac{G\\left(\\frac{4}{3}\\pi\\rho r^2\\right)m}{r^2}$',
    ],
    correctIndex: 0,
    hint: 'Put enclosed radius $r$ in BOTH the enclosed mass volume AND the inverse-square denominator.',
    formulaUsed: 'F(r) = -\\frac{G M_{\\text{enc}} m}{r^2} = -\\frac{G\\left(\\frac{4}{3}\\pi\\rho r^3\\right)m}{r^2} = -\\frac{4}{3}\\pi G\\rho m r',
    explanation:
      'The inner sphere acts as a point mass $M_{\\text{enc}}(r)$ at the center at distance $r$ from the ball, so $r^3 / r^2$ simplifies cleanly to $r$.',
    trapNote:
      'Using total mass $R^3$ in the numerator predicts infinite gravity at $r = 0$, whereas real gravity vanishes at the center!',
  },
  {
    id: 'S013',
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['D.1'],
    skillTag: 'Depth-vs-Radius Trap',
    prompt:
      'A uniform spherical asteroid of radius $R$ has surface gravitational field strength $g_0$. A miner descends a vertical shaft to a **depth $d$ below the surface**.',
    question: 'Which setup correctly calculates the gravitational field strength at depth $d$?',
    options: [
      '$g = g_0\\left(\\frac{d}{R}\\right)$',
      '$g = g_0\\left(\\frac{R - d}{R}\\right)$',
      '$g = g_0\\left(\\frac{R}{R - d}\\right)^2$',
      '$g = g_0\\left(\\frac{R - d}{R}\\right)^3$',
    ],
    correctIndex: 1,
    hint: 'The linear interior formula $g(r) = g_0(r/R)$ measures $r$ from the CENTER, not from the surface!',
    formulaUsed: 'r = R - d \\implies g = g_0\\left(\\frac{r}{R}\\right) = g_0\\left(\\frac{R - d}{R}\\right)',
    explanation:
      'A depth $d$ below the surface sits at radial distance $r = R - d$ from the center. Check: at $d = 0$ (surface), $g = g_0$; at $d = R$ (center), $g = 0$.',
    trapNote:
      'Plugging depth $d$ straight in for $r$ gives $g = 0$ at the surface—always convert depth to center radius $r = R - d$ first!',
  },
  {
    id: 'S014',
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['D.1'],
    skillTag: 'Altitude-vs-Radius Trap',
    prompt:
      'A probe hovers at **altitude $h$ above the surface** of a uniform planet of radius $R$ and surface gravity $g_0$.',
    question: 'Which setup correctly computes the gravitational field strength at altitude $h$?',
    options: [
      '$g = g_0\\left(\\frac{R}{h}\\right)^2$',
      '$g = g_0\\left(\\frac{R}{R + h}\\right)^2$',
      '$g = g_0\\left(\\frac{R + h}{R}\\right)$',
      '$g = g_0\\left(\\frac{R}{R + h}\\right)$',
    ],
    correctIndex: 1,
    hint: 'Outside the planet ($r \\ge R$), gravity obeys inverse-square scaling with distance from the CENTER $r = R + h$.',
    formulaUsed: 'r = R + h \\implies g(r) = g_0\\left(\\frac{R}{r}\\right)^2 = g_0\\left(\\frac{R}{R + h}\\right)^2',
    explanation:
      'Because $g = GM/r^2$ and $g_0 = GM/R^2$, taking the ratio gives $g/g_0 = (R/r)^2$ with $r = R + h$.',
    trapNote:
      'Forgetting to add $R$ to $h$ is the #1 gravitation mistake on IB exams.',
  },
  {
    id: 'S015',
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['D.1'],
    skillTag: 'Twin-Location Gravity',
    prompt:
      'For a uniform spherical planet of radius $R$ and surface gravity $g_0$, there are **two** radii ($r_1 < R$ inside and $r_2 > R$ outside) where $g = \\frac{1}{4}g_0$.',
    question: 'Which pair of equations solves for BOTH $r_1$ and $r_2$?',
    options: [
      '$\\frac{r_1}{R} = \\frac{1}{4} \\quad\\text{and}\\quad \\left(\\frac{R}{r_2}\\right)^2 = \\frac{1}{4}$',
      '$\\left(\\frac{r_1}{R}\\right)^2 = \\frac{1}{4} \\quad\\text{and}\\quad \\left(\\frac{R}{r_2}\\right)^2 = \\frac{1}{4}$',
      '$\\frac{r_1}{R} = \\frac{1}{4} \\quad\\text{and}\\quad \\frac{R}{r_2} = \\frac{1}{4}$',
      '$\\left(\\frac{r_1}{R}\\right)^3 = \\frac{1}{4} \\quad\\text{and}\\quad \\left(\\frac{R}{r_2}\\right)^2 = \\frac{1}{4}$',
    ],
    correctIndex: 0,
    hint: 'Inside is linear ($\\propto r$); outside is inverse-square ($\\propto 1/r^2$).',
    formulaUsed: '\\text{Inside: } \\frac{r_1}{R} = \\frac{g}{g_0} \\qquad | \\qquad \\text{Outside: } \\left(\\frac{R}{r_2}\\right)^2 = \\frac{g}{g_0}',
    explanation:
      'Setting $r_1/R = 1/4$ gives $r_1 = 0.25R$, and setting $(R/r_2)^2 = 1/4$ gives $R/r_2 = 1/2 \\implies r_2 = 2R$.',
    trapNote:
      'Do not apply the $1/r^2$ formula inside the planet or the linear formula outside.',
  },
  {
    id: 'S016',
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['A.3', 'D.1'],
    skillTag: 'Tunnel Gravity Work',
    prompt:
      'A ball of mass $m$ is dropped from rest at the surface ($r = R$) of a uniform planet down an evacuated diametric tunnel to the center ($r = 0$). Inside, $|F(r)| = m g_0 (r/R)$.',
    question: 'Which setup correctly computes the work $W$ done by gravity from the surface to the center?',
    options: [
      '$W = m g_0 R$',
      '$W = \\int_{0}^{R} m g_0 \\frac{r}{R}\\,dr = \\frac{1}{2} m g_0 R$',
      '$W = \\frac{G M m}{R}$',
      '$W = \\int_{0}^{R} \\frac{G M m}{r^2}\\,dr$',
    ],
    correctIndex: 1,
    hint: 'The inward force drops linearly from $mg_0$ at $r = R$ to $0$ at $r = 0$—what is the area under a triangle?',
    formulaUsed: 'W = \\int_{0}^{R} |F(r)|\\,dr = \\int_{0}^{R} m g_0\\frac{r}{R}\\,dr = \\frac{1}{2} m g_0 R',
    explanation:
      'Because the force varies linearly from $0$ to $mg_0$ over distance $R$, the work equals the triangular area under $|F(r)|$: $\\frac{1}{2}(R)(mg_0) = \\frac{1}{2}mg_0 R$.',
    trapNote:
      'Using $W = mg_0 R$ assumes gravity stays constant at $mg_0$ all the way to the center—it actually drops linearly to zero!',
  },
  {
    id: 'S017',
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['A.3', 'D.1'],
    skillTag: 'Speed at Planet Center',
    prompt:
      'A probe of mass $m$ is dropped from rest at the surface ($r = R$) down a frictionless diametric tunnel through a uniform planet of surface gravity $g_0$.',
    question: 'Which Work–Energy setup gives its maximum speed $v_{\\max}$ as it crosses the center?',
    options: [
      '$\\frac{1}{2} m v_{\\max}^2 = m g_0 R$',
      '$\\frac{1}{2} m v_{\\max}^2 = \\frac{1}{2} m g_0 R$',
      '$\\frac{1}{2} m v_{\\max}^2 = 2 m g_0 R$',
      '$m v_{\\max} = m g_0 R$',
    ],
    correctIndex: 1,
    hint: 'Equate final kinetic energy at the center to the triangular work integral $\\frac{1}{2}mg_0 R$.',
    formulaUsed: 'W_{\\text{gravity}} = \\Delta E_k \\implies \\frac{1}{2} m g_0 R = \\frac{1}{2} m v_{\\max}^2 \\implies v_{\\max} = \\sqrt{g_0 R}',
    explanation:
      'Both $\\frac{1}{2}$ and $m$ cancel cleanly, leaving $v_{\\max} = \\sqrt{g_0 R}$ (the exact same speed as a low circular surface orbit!).',
    trapNote:
      'Using $\\sqrt{2g_0 R}$ (constant-$g$ free fall) overestimates the speed by $\\sqrt{2}$ because gravity weakens as you go deeper.',
  },
  {
    id: 'S018',
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['D.1'],
    skillTag: 'Density-Radius Scaling',
    prompt:
      'Planet X has the **same uniform density $\\rho$** as Planet Y, but **twice the radius** ($R_X = 2 R_Y$).',
    question:
      'Which setup correctly expresses the ratio of their surface gravitational field strengths $g_X / g_Y$?',
    options: [
      '$g = \\frac{G\\left(\\frac{4}{3}\\pi\\rho R^3\\right)}{R^2} = \\frac{4}{3}\\pi G\\rho R \\implies \\frac{g_X}{g_Y} = \\frac{R_X}{R_Y} = 2$',
      '$g = \\frac{GM}{R^2} \\implies \\frac{g_X}{g_Y} = \\left(\\frac{R_Y}{R_X}\\right)^2 = \\frac{1}{4}$',
      '$M \\propto R^3 \\implies \\frac{g_X}{g_Y} = \\left(\\frac{R_X}{R_Y}\\right)^3 = 8$',
      '$\\frac{g_X}{g_Y} = 1$',
    ],
    correctIndex: 0,
    hint: 'Hold $\\rho$ constant (NOT $M$ constant!): express $M = \\frac{4}{3}\\pi\\rho R^3$ before taking the ratio.',
    formulaUsed: 'g_{\\text{surface}} = \\frac{G M}{R^2} = \\frac{G\\left(\\frac{4}{3}\\pi\\rho R^3\\right)}{R^2} = \\frac{4}{3}\\pi G\\rho R \\propto \\rho R',
    explanation:
      'At constant density, doubling radius increases mass by $2^3 = 8$ while $1/R^2$ divides by $4$, so surface gravity doubles ($8/4 = 2$).',
    trapNote:
      'Forgetting that $M$ also changes when density $\\rho$ is held constant is a classic IB Paper 1 trap.',
  },
  {
    id: 'S019',
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['D.1'],
    skillTag: 'Hollow Cavity Symmetry',
    prompt:
      'Imagine a uniform spherical shell of mass $M$ with inner radius $R_1$ and outer radius $R_2$ (completely empty cavity for $r < R_1$). A ball of mass $m$ floats inside the cavity at $r = 0.5 R_1$.',
    question: 'What is the correct gravitational force setup on the ball inside the hollow cavity?',
    options: [
      '$F = -\\frac{G M m}{(0.5 R_1)^2}$',
      '$M_{\\text{enc}} = 0 \\implies F = 0$',
      '$F = -\\frac{G M m}{R_2^2}\\left(\\frac{0.5 R_1}{R_2}\\right)$',
      '$F = -\\frac{G M m}{(R_2 - 0.5 R_1)^2}$',
    ],
    correctIndex: 1,
    hint: 'By the Shell Result, how much mass lies INSIDE a sphere of radius $r = 0.5 R_1$?',
    formulaUsed: 'M_{\\text{enc}}(r < R_1) = 0 \\implies F_g = -\\frac{G(0)m}{r^2} = 0',
    explanation:
      'Every spherical shell outside radius $r$ exerts zero net gravitational force on any point inside it, so an astronaut anywhere inside a hollow spherical cavity is completely weightless.',
    trapNote:
      'Even off-center inside the cavity ($r = 0.5 R_1$), the closer wall pulls harder per unit mass, but there is more mass on the far side—the two effects cancel identically.',
  },
  {
    id: 'S020',
    parentId: 2,
    parentTitle: 'Planet Tunnel & Uniform Sphere Gravity',
    ibTopics: ['A.3', 'D.1'],
    skillTag: 'Partial Tunnel Drop',
    prompt:
      'A probe of mass $m$ is dropped from rest at the surface ($r = R$) of a uniform planet down a tunnel and reaches the halfway point ($r = R/2$).',
    question: 'Which definite integral setup gives its kinetic energy $\\frac{1}{2}m v^2$ at $r = R/2$?',
    options: [
      '$\\frac{1}{2}m v^2 = \\int_{R/2}^{R} m g_0\\frac{r}{R}\\,dr$',
      '$\\frac{1}{2}m v^2 = \\int_{0}^{R/2} m g_0\\frac{r}{R}\\,dr$',
      '$\\frac{1}{2}m v^2 = m g_0\\left(\\frac{R}{2}\\right)$',
      '$\\frac{1}{2}m v^2 = \\frac{1}{2} m g_0\\left(\\frac{R}{2}\\right)$',
    ],
    correctIndex: 0,
    hint: 'The probe moved through the OUTER half of the tunnel ($r$ between $R/2$ and $R$), where gravity is stronger!',
    formulaUsed: 'E_k = W = \\int_{R/2}^{R} |F(r)|\\,dr = \\int_{R/2}^{R} m g_0\\frac{r}{R}\\,dr = \\frac{3}{8}m g_0 R',
    explanation:
      'Integrating from $R/2$ to $R$ computes the trapezoid area under $|F(r)|$ over the outer half—which accounts for $75\\%$ ($3/4$) of the total energy gained on the way to the center!',
    trapNote:
      'Integrating from $0$ to $R/2$ computes the inner triangle ($25\\%$), not the outer half where the probe actually fell.',
  },

  // =========================================================================
  // P3: QUADRATIC AIR DRAG (S021–S030)
  // =========================================================================
  {
    id: 'S021',
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2'],
    skillTag: 'Drag Differential Eq',
    prompt:
      'A ball of mass $m$ falls downward through air that exerts an upward quadratic drag force $F_d = bv^2$.',
    question:
      'Taking **downward as positive**, which differential equation correctly models the ball’s speed $v(t)$?',
    options: [
      '$m\\frac{dv}{dt} = mg - bv^2$',
      '$m\\frac{dv}{dt} = bv^2 - mg$',
      '$m\\frac{dv}{dt} = mg + bv^2$',
      '$m\\frac{dv}{dt} = -bv^2$',
    ],
    correctIndex: 0,
    hint: 'With downward positive, weight is $+mg$ and upward drag opposes motion ($-bv^2$).',
    formulaUsed: 'F_{\\text{net}} = m a \\implies m\\frac{dv}{dt} = mg - bv^2',
    explanation:
      'Downward gravity drives the fall ($+mg$) while upward drag resists it ($-bv^2$), and Newton’s 2nd Law sets $F_{\\text{net}} = m\\frac{dv}{dt}$.',
    trapNote:
      'Always declare your positive axis first; writing $bv^2 - mg$ with downward positive gives negative acceleration while speeding up.',
  },
  {
    id: 'S022',
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2'],
    skillTag: 'Terminal Speed Condition',
    prompt:
      'A falling raindrop of mass $m$ experiences quadratic air drag $F_d = bv^2$ and reaches its constant terminal speed $v_t$.',
    question: 'Which condition directly determines $v_t$?',
    options: [
      '$a = \\frac{dv}{dt} = 0 \\implies mg - b v_t^2 = 0$',
      '$\\frac{1}{2} m v_t^2 = b v_t^2$',
      '$m v_t = b v_t^2$',
      '$a = g \\implies b v_t^2 = 0$',
    ],
    correctIndex: 0,
    hint: 'Constant velocity means zero acceleration and zero net force.',
    formulaUsed: 'F_{\\text{net}} = 0 \\implies mg - b v_t^2 = 0 \\implies v_t = \\sqrt{\\frac{mg}{b}}',
    explanation:
      'At terminal speed, speed stops changing ($dv/dt = 0$), so upward drag exactly balances downward weight.',
    trapNote:
      'Do not set kinetic energy equal to drag force—energy (J) and force (N) do not even share units.',
  },
  {
    id: 'S023',
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2'],
    skillTag: 'Acceleration Fraction',
    prompt:
      'A falling ball with quadratic drag ($F_d = bv^2$) has terminal speed $v_t$. At some instant, its downward speed is $v = \\frac{1}{2}v_t$.',
    question:
      'Which setup gives its downward acceleration $a$ purely in terms of $g$ and $v / v_t$?',
    options: [
      '$a = g\\left(1 - \\frac{v}{v_t}\\right)$',
      '$a = g\\left(1 - \\left(\\frac{v}{v_t}\\right)^2\\right)$',
      '$a = g\\left(\\frac{v}{v_t}\\right)^2$',
      '$a = \\frac{g}{2}$',
    ],
    correctIndex: 1,
    hint: 'Divide $ma = mg - bv^2$ by $m$ and substitute $b/m = g/v_t^2$ from terminal speed.',
    formulaUsed: 'a = g - \\frac{b}{m}v^2 = g\\left(1 - \\frac{v^2}{v_t^2}\\right)',
    explanation:
      'Because drag scales with $v^2$, at half terminal speed drag is only $(1/2)^2 = 1/4$ of weight, leaving $a = \\frac{3}{4}g$.',
    trapNote:
      'Assuming $a = \\frac{1}{2}g$ at $v = \\frac{1}{2}v_t$ treats quadratic drag as if it were linear drag!',
  },
  {
    id: 'S024',
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2'],
    skillTag: 'Super-Terminal Entry',
    prompt:
      'A probe is fired straight **downward** from a high-altitude balloon at initial speed $v_0 = 2 v_t$ (faster than its terminal speed $v_t$).',
    question:
      'Taking **upward as positive**, which Newton’s 2nd Law setup gives its initial acceleration?',
    options: [
      '$m a_{\\text{up}} = b(2 v_t)^2 - mg = 4mg - mg = 3mg$',
      '$m a_{\\text{up}} = mg - b(2 v_t)^2$',
      '$m a_{\\text{up}} = b(2 v_t)^2 + mg$',
      '$a_{\\text{up}} = 0\\text{ (already past terminal speed)}$',
    ],
    correctIndex: 0,
    hint: 'Since $b v_t^2 = mg$, doubling speed to $2v_t$ makes upward drag $4\\times$ larger than weight!',
    formulaUsed: 'F_{\\text{net, up}} = F_d - mg = b(2v_t)^2 - mg = 4mg - mg = 3mg',
    explanation:
      'Moving downward faster than $v_t$ makes upward drag ($4mg$) exceed downward weight ($mg$), producing a strong **upward** acceleration ($3g$) that slows the probe down toward $v_t$.',
    trapNote:
      'Drag still opposes velocity (downward velocity $\\implies$ upward drag), so the net force points upward.',
  },
  {
    id: 'S025',
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2'],
    skillTag: 'Upward Throw With Drag',
    prompt:
      'Instead of being dropped, the rubber ball of mass $m$ is thrown straight **UPWARD** into air that exerts quadratic drag of magnitude $bv^2$.',
    question:
      'While the ball is rising (taking **upward as positive**), which differential equation governs its motion?',
    options: [
      '$m\\frac{dv}{dt} = -mg + bv^2$',
      '$m\\frac{dv}{dt} = -mg - bv^2$',
      '$m\\frac{dv}{dt} = +mg - bv^2$',
      '$m\\frac{dv}{dt} = -mg$',
    ],
    correctIndex: 1,
    hint: 'When velocity points UPWARD, which way does air drag point? Which way does gravity point?',
    formulaUsed: 'F_{\\text{net, up}} = -F_g - F_d \\implies m\\frac{dv}{dt} = -mg - bv^2',
    explanation:
      'While rising, BOTH gravity and air drag pull **downward**, so their magnitudes ADD together ($|a| > g$ on the way up!).',
    trapNote:
      'Never blindly copy $mg - bv^2$—drag ALWAYS opposes the current direction of velocity!',
  },
  {
    id: 'S026',
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.3'],
    skillTag: 'Drag Energy Loss',
    prompt:
      'A ball of mass $m$ is dropped from rest at height $h$ and reaches terminal speed $v_t = \\sqrt{mg/b}$ before hitting the ground.',
    question:
      'Which setup finds the thermal energy $E_{\\text{diss}}$ dissipated to the air without integrating $bv^2$?',
    options: [
      '$E_{\\text{diss}} = mgh - \\frac{1}{2}m v_t^2 = mgh - \\frac{m^2 g}{2b}$',
      '$E_{\\text{diss}} = (b v_t^2)\\,h$',
      '$E_{\\text{diss}} = mgh + \\frac{1}{2}m v_t^2$',
      '$E_{\\text{diss}} = \\frac{1}{2}m v_t^2$',
    ],
    correctIndex: 0,
    hint: 'Compare total mechanical energy at the top ($mgh$) with total mechanical energy at the bottom ($\\frac{1}{2}mv_t^2$).',
    formulaUsed: 'E_{p,\\text{top}} = E_{k,\\text{bottom}} + E_{\\text{diss}} \\implies E_{\\text{diss}} = mgh - \\frac{1}{2}m v_t^2',
    explanation:
      'Conservation of energy jumps straight between start and finish—all missing gravitational potential energy became heat in the air.',
    trapNote:
      'Writing $(bv_t^2)h = mgh$ wrongly assumes the ball was already at terminal speed for the entire fall.',
  },
  {
    id: 'S027',
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2'],
    skillTag: 'Parachute Opening Shock',
    prompt:
      'A skydiver of mass $m$ falls steadily at terminal speed $v_{t1}$ with drag constant $b_1$. She opens her parachute, abruptly changing the drag constant to $b_2 = 9 b_1$ while her speed is still $v_{t1}$.',
    question: 'Which pair of setups gives her new terminal speed $v_{t2}$ AND her instant upward acceleration?',
    options: [
      '$v_{t2} = \\frac{v_{t1}}{\\sqrt{9}} = \\frac{v_{t1}}{3} \\;\\text{ and }\\; m a_{\\text{up}} = 9mg - mg$',
      '$v_{t2} = \\frac{v_{t1}}{9} \\;\\text{ and }\\; m a_{\\text{up}} = 9mg - mg$',
      '$v_{t2} = \\frac{v_{t1}}{3} \\;\\text{ and }\\; m a_{\\text{up}} = 3mg - mg$',
      '$v_{t2} = 3 v_{t1} \\;\\text{ and }\\; m a_{\\text{up}} = mg - 9mg$',
    ],
    correctIndex: 0,
    hint: 'Check BOTH powers: $v_t = \\sqrt{mg/b}$ has a square root, whereas instantaneous drag $F_d = b_2 v_{t1}^2$ is linear in $b_2$!',
    formulaUsed: 'v_{t2} = \\sqrt{\\frac{mg}{9b_1}} = \\frac{1}{3}v_{t1}, \\qquad F_d = (9b_1)v_{t1}^2 = 9mg \\implies m a_{\\text{up}} = 9mg - mg',
    explanation:
      'Multiplying $b$ by $9$ cuts terminal speed by $\\sqrt{9} = 3$, while instantaneously multiplying upward drag by $9$ (from $mg$ to $9mg$), yielding $8g$ upward.',
    trapNote:
      'Mixing up the $\\sqrt{9}$ factor in $v_t$ with the direct factor of $9$ in $F_d = bv^2$ is a classic exam trap.',
  },
  {
    id: 'S028',
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.2'],
    skillTag: 'Size-Scaling Terminal Speed',
    prompt:
      'Two solid hailstones made of the **same ice** (same density $\\rho$) have radii $R$ and $2R$. Drag coefficient $b$ is proportional to cross-sectional area ($b \\propto R^2$).',
    question: 'Which proportionality setup correctly compares their terminal speeds?',
    options: [
      '$m \\propto R^3,\\; b \\propto R^2 \\implies v_t = \\sqrt{\\frac{mg}{b}} \\propto \\sqrt{\\frac{R^3}{R^2}} = \\sqrt{R}$',
      '$m \\propto R^3,\\; b \\propto R^2 \\implies v_t \\propto \\frac{R^3}{R^2} = R$',
      '$b \\propto R^2 \\implies v_t \\propto \\frac{1}{R}$',
      '$m$ cancels so $v_t$ is identical for both hailstones',
    ],
    correctIndex: 0,
    hint: 'Volume (and mass) grows as $R^3$ while cross-sectional area grows as $R^2$. Plug both inside the square root!',
    formulaUsed: 'v_t = \\sqrt{\\frac{mg}{b}} \\propto \\sqrt{\\frac{\\rho R^3}{R^2}} = \\sqrt{R}',
    explanation:
      'Larger solid spheres have a larger volume-to-area ratio ($R^3/R^2 = R$), so inside the square root $v_t$ scales as $\\sqrt{R}$—the larger hailstone falls $\\sqrt{2}\\times$ faster!',
    trapNote:
      'Remember $b$ only stays constant when two balls have the SAME size; changing radius changes BOTH $m$ and $b$.',
  },
  {
    id: 'S029',
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.3'],
    skillTag: 'Signed Work of Drag',
    prompt:
      'A ball of mass $m$ drops from rest through height $h$ and strikes the ground at speed $v$ (before reaching terminal speed).',
    question: 'Which Work–Energy setup gives the **signed work $W_{\\text{drag}}$** done BY the air drag force?',
    options: [
      '$W_{\\text{drag}} = mgh - \\frac{1}{2}mv^2$',
      '$W_{\\text{drag}} = \\frac{1}{2}mv^2 - mgh$',
      '$W_{\\text{drag}} = \\frac{1}{2}mv^2 + mgh$',
      '$W_{\\text{drag}} = -\\frac{1}{2}mv^2$',
    ],
    correctIndex: 1,
    hint: 'Drag opposes downward displacement ($\\cos 180^\\circ = -1$), so $W_{\\text{drag}}$ MUST be negative!',
    formulaUsed: 'W_{\\text{gravity}} + W_{\\text{drag}} = \\Delta E_k \\implies mgh + W_{\\text{drag}} = \\frac{1}{2}mv^2 \\implies W_{\\text{drag}} = \\frac{1}{2}mv^2 - mgh',
    explanation:
      'Since $\\frac{1}{2}mv^2 < mgh$, writing $W_{\\text{drag}} = \\Delta E_{\\text{mech}} = \\frac{1}{2}mv^2 - mgh$ properly gives a negative number ($W_{\\text{drag}} = -E_{\\text{diss}}$).',
    trapNote:
      'Energy dissipated ($E_{\\text{diss}} > 0$) is positive, whereas work done BY a resistive force ($W_{\\text{drag}} < 0$) is negative!',
  },
  {
    id: 'S030',
    parentId: 3,
    parentTitle: 'Falling Ball with Quadratic Air Drag',
    ibTopics: ['A.3'],
    skillTag: 'Terminal Thermal Power',
    prompt:
      'A falling stone of mass $m$ has reached its steady terminal speed $v_t$ under quadratic air drag $F_d = bv^2$.',
    question: 'Which setup gives the rate (power $P$) at which gravitational energy is being converted into heat?',
    options: [
      '$P = F_d v_t = mg v_t$',
      '$P = \\frac{1}{2} m v_t^2$',
      '$P = m g / v_t$',
      '$P = 0\\text{ (since speed is constant)}$',
    ],
    correctIndex: 0,
    hint: 'Mechanical power of a force acting at speed $v$ is $P = Fv$, and at terminal speed $F_d = mg$.',
    formulaUsed: 'P = F_d v_t = (mg) v_t = b v_t^3',
    explanation:
      'Even though kinetic energy is constant ($\\Delta E_k = 0$), height decreases at rate $v_t$, so gravitational potential energy turns into thermal energy at rate $mg v_t$.',
    trapNote:
      'Constant speed does NOT mean zero thermal dissipation—gravity is still doing positive work that air drag immediately turns into heat.',
  },

  // =========================================================================
  // P4: CART COLLISION SENSOR GRAPHS & IMPULSE (S031–S040)
  // =========================================================================
  {
    id: 'S031',
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.1', 'A.2'],
    skillTag: 'Rebound Avg Acceleration',
    prompt:
      'A cart approaches a force sensor at $+0.22\\text{ m s}^{-1}$ at $t_1 = 0.33\\text{ s}$ and rebounds away at $-0.18\\text{ m s}^{-1}$ at $t_2 = 0.37\\text{ s}$.',
    question: 'Which setup correctly computes the cart’s average acceleration $a_{\\text{avg}}$?',
    options: [
      '$a_{\\text{avg}} = \\frac{0.22 - 0.18}{0.37 - 0.33}$',
      '$a_{\\text{avg}} = \\frac{(-0.18) - (+0.22)}{0.37 - 0.33}$',
      '$a_{\\text{avg}} = \\frac{(-0.18) + (+0.22)}{0.37 - 0.33}$',
      '$a_{\\text{avg}} = \\frac{-0.18}{0.37}$',
    ],
    correctIndex: 1,
    hint: 'Velocity is a vector: compute final velocity MINUS initial velocity, keeping both signs!',
    formulaUsed: 'a_{\\text{avg}} = \\frac{v - u}{t_2 - t_1} = \\frac{(-0.18) - (+0.22)}{0.37 - 0.33}',
    explanation:
      'Reversing direction from $+0.22$ to $-0.18$ produces a signed velocity change of $-0.40\\text{ m s}^{-1}$, giving $a_{\\text{avg}} = -10\\text{ m s}^{-2}$.',
    trapNote:
      'Subtracting speeds ($0.22 - 0.18 = 0.04$) is ten times too small because it ignores the direction reversal!',
  },
  {
    id: 'S032',
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    skillTag: 'Triangular Impulse Area',
    prompt:
      'A force sensor records a symmetric triangular contact pulse lasting $\\Delta t$ with maximum force $F_{\\max}$ at the peak.',
    question: 'Which setup gives the magnitude of the momentum change $|\\Delta p|$ during the collision?',
    options: [
      '$|\\Delta p| = F_{\\max}\\,\\Delta t$',
      '$|\\Delta p| = \\int_{t_1}^{t_2} F(t)\\,dt = \\frac{1}{2} F_{\\max}\\,\\Delta t$',
      '$|\\Delta p| = \\frac{F_{\\max}}{\\Delta t}$',
      '$|\\Delta p| = \\frac{1}{2} F_{\\max} (\\Delta t)^2$',
    ],
    correctIndex: 1,
    hint: 'Impulse equals the geometric AREA under the $F$–$t$ graph.',
    formulaUsed: '|\\Delta p| = |J| = \\int_{t_1}^{t_2} F(t)\\,dt = \\frac{1}{2}\\times \\Delta t \\times F_{\\max}',
    explanation:
      'The area of a triangle of base $\\Delta t$ and height $F_{\\max}$ is $\\frac{1}{2} F_{\\max}\\Delta t$.',
    trapNote:
      'Multiplying $F_{\\max}\\Delta t$ computes the area of the bounding rectangle—double the true impulse!',
  },
  {
    id: 'S033',
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    skillTag: 'Trapezoidal Impulse Area',
    prompt:
      'A bumper contact force rises linearly from $0$ to $F_{\\max}$ in $t_r$, stays flat at $F_{\\max}$ for $t_{\\text{flat}}$, and drops linearly back to $0$ in $t_r$ (total duration $T = 2t_r + t_{\\text{flat}}$).',
    question: 'Which area setup gives the impulse magnitude $|J|$?',
    options: [
      '$|J| = \\frac{1}{2} T F_{\\max}$',
      '$|J| = \\frac{1}{2}(T + t_{\\text{flat}}) F_{\\max}$',
      '$|J| = T F_{\\max}$',
      '$|J| = (T - t_{\\text{flat}}) F_{\\max}$',
    ],
    correctIndex: 1,
    hint: 'Recall the area of a trapezoid with parallel bottom base $b_1 = T$ and top base $b_2 = t_{\\text{flat}}$.',
    formulaUsed: '|J| = \\text{Area}_{\\text{trapezoid}} = \\frac{1}{2}(b_1 + b_2)h = \\frac{1}{2}(T + t_{\\text{flat}})F_{\\max}',
    explanation:
      'Equivalently, add the two side triangles ($2\\cdot\\frac{1}{2}t_r F_{\\max} = t_r F_{\\max}$) plus the middle rectangle ($t_{\\text{flat}} F_{\\max}$) = $(t_r + t_{\\text{flat}})F_{\\max} = \\frac{1}{2}(T + t_{\\text{flat}})F_{\\max}$.',
    trapNote:
      'Using $\\frac{1}{2}T F_{\\max}$ treats a trapezoid as a triangle and undercounts the flat top.',
  },
  {
    id: 'S034',
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    skillTag: 'Sensor Mass Determination',
    prompt:
      'From sensor graphs, you find the triangular $F$–$t$ area is $|J|$, approach velocity is $+u$, and rebound velocity is $-v$.',
    question: 'Which setup correctly isolates the cart’s mass $m$?',
    options: [
      '$m = \\frac{|J|}{u - v}$',
      '$m = \\frac{|J|}{u + v}$',
      '$m = |J|(u + v)$',
      '$m = \\frac{F_{\\max}}{u + v}$',
    ],
    correctIndex: 1,
    hint: 'Because the cart reverses from $+u$ to $-v$, what is $|\\Delta v| = |(-v) - (+u)|$?',
    formulaUsed: '|J| = m|\\Delta v| = m(u + v) \\implies m = \\frac{|J|}{u + v}',
    explanation:
      'Reversing direction makes $|\\Delta v| = u + v$, so dividing $|J|$ by $(u + v)$ gives the exact cart mass.',
    trapNote:
      'Dividing by $(u - v)$ fails to account for the direction flip.',
  },
  {
    id: 'S035',
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    skillTag: 'Forward Rebound Prediction',
    prompt:
      'A cart of mass $m$ moves right at $+u$ into a bumper that exerts an opposing impulse of magnitude $|J|$ (to the left).',
    question: 'Which signed Impulse–Momentum setup predicts the cart’s final velocity $v$?',
    options: [
      '$+|J| = m(v - u)$',
      '$-|J| = m(v - u)$',
      '$-|J| = m(u - v)$',
      '$|J| = m v$',
    ],
    correctIndex: 1,
    hint: 'Since $+u$ is to the right and the bumper pushes LEFT, the impulse vector is negative: $J = -|J|$.',
    formulaUsed: 'J = m(v - u) \\implies -|J| = m(v - u) \\implies v = u - \\frac{|J|}{m}',
    explanation:
      'Assigning $J = -|J|$ subtracts $|J|/m$ from $+u$: if $|J|/m > u$, $v$ automatically comes out negative (rebound!).',
    trapNote:
      'Using $+|J| = m(v - u)$ makes the bumper speed the cart UP in the forward direction!',
  },
  {
    id: 'S036',
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.3'],
    skillTag: 'Collision Energy Loss',
    prompt:
      'A cart of mass $m$ approaches a fixed sensor at $+u$ and rebounds at $-v$ (with $v < u$).',
    question: 'Which setup gives the kinetic energy lost to heat and sound during the impact?',
    options: [
      '$E_{\\text{lost}} = \\frac{1}{2}m(u - v)^2$',
      '$E_{\\text{lost}} = \\frac{1}{2}m u^2 - \\frac{1}{2}m v^2$',
      '$E_{\\text{lost}} = \\frac{1}{2}m(u + v)^2$',
      '$E_{\\text{lost}} = \\frac{1}{2}m u^2 + \\frac{1}{2}m v^2$',
    ],
    correctIndex: 1,
    hint: 'Kinetic energy is a scalar: compute $E_{k,i} = \\frac{1}{2}mu^2$ and $E_{k,f} = \\frac{1}{2}m(-v)^2$ separately, then subtract!',
    formulaUsed: 'E_{\\text{lost}} = E_{k,i} - E_{k,f} = \\frac{1}{2}m u^2 - \\frac{1}{2}m v^2',
    explanation:
      'Squaring $-v$ makes $E_{k,f} = +\\frac{1}{2}mv^2$, and energy lost is the difference between initial and final kinetic energy.',
    trapNote:
      'Never write $\\frac{1}{2}m(\\Delta v)^2$—that is NOT equal to $\\Delta(\\frac{1}{2}mv^2)$!',
  },
  {
    id: 'S037',
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    skillTag: 'Peak vs Average Force',
    prompt:
      'A golf club hits a stationary ball of mass $m$ to launch speed $v$ during contact time $\\Delta t$, producing a symmetric triangular $F$–$t$ pulse.',
    question: 'Which setup correctly relates the **peak** force $F_{\\max}$ to $m$, $v$, and $\\Delta t$?',
    options: [
      '$F_{\\max} = \\frac{m v}{\\Delta t}$',
      '$\\frac{1}{2} F_{\\max}\\,\\Delta t = m v \\implies F_{\\max} = \\frac{2 m v}{\\Delta t}$',
      '$F_{\\max} = \\frac{m v}{2\\Delta t}$',
      '$F_{\\max} = \\frac{m v^2}{2\\Delta t}$',
    ],
    correctIndex: 1,
    hint: 'Set the triangle area $\\frac{1}{2}F_{\\max}\\Delta t$ equal to momentum change $\\Delta p = mv$.',
    formulaUsed: '\\frac{1}{2} F_{\\max}\\,\\Delta t = m(v - 0) \\implies F_{\\max} = \\frac{2 m v}{\\Delta t} = 2 F_{\\text{avg}}',
    explanation:
      'A triangle of the same base and area as a rectangle must be TWICE as tall, so $F_{\\max} = 2 F_{\\text{avg}}$.',
    trapNote:
      '$mv / \\Delta t$ is the AVERAGE force, not the peak force of a triangular pulse.',
  },
  {
    id: 'S038',
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2', 'A.3'],
    skillTag: 'Bouncing Ball Impulse',
    prompt:
      'A ball of mass $m$ is dropped from height $h_1$ onto a hard floor and rebounds straight up to a lower height $h_2$.',
    question: 'Which combined Energy + Impulse setup gives the upward impulse $J$ delivered by the floor?',
    options: [
      '$J = m\\left(\\sqrt{2g h_2} - \\sqrt{2g h_1}\\right)$',
      '$J = m\\left(\\sqrt{2g h_2} + \\sqrt{2g h_1}\\right)$',
      '$J = m g (h_1 - h_2)$',
      '$J = m\\sqrt{2g(h_1 - h_2)}$',
    ],
    correctIndex: 1,
    hint: 'Find impact speed $v_{\\text{in}} = -\\sqrt{2gh_1}$ (down) and rebound speed $v_{\\text{out}} = +\\sqrt{2gh_2}$ (up), then take $m(v_{\\text{out}} - v_{\\text{in}})$!',
    formulaUsed: 'J = m(v_{\\text{out}} - v_{\\text{in}}) = m\\bigl(+\\sqrt{2gh_2} - (-\\sqrt{2gh_1})\\bigr) = m\\left(\\sqrt{2gh_2} + \\sqrt{2gh_1}\\right)',
    explanation:
      'Energy conservation gives speeds before and after bounce, and the direction reversal turns subtraction of signed velocities into addition of speeds.',
    trapNote:
      'Subtracting the two speeds ignores the sign flip at the floor.',
  },
  {
    id: 'S039',
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    skillTag: 'Curved Force-Pulse Integral',
    prompt:
      'A smooth cushion exerts a curved force pulse $F(t) = c\\,t(T - t)$ on a cart from $t = 0$ to $t = T$.',
    question: 'Which calculus setup gives the total impulse $J$ delivered to the cart?',
    options: [
      '$J = \\int_0^T c\\,t(T - t)\\,dt$',
      '$J = \\frac{1}{2} F(T/2)\\,T$',
      '$J = \\left.\\frac{dF}{dt}\\right|_{t=T/2} \\cdot T$',
      '$J = c\\,T(T - T)$',
    ],
    correctIndex: 0,
    hint: 'When $F(t)$ is curved (not a straight triangle or trapezoid), how do you find the exact area under $F(t)$?',
    formulaUsed: 'J = \\int_{t_1}^{t_2} F(t)\\,dt = \\int_0^T \\bigl(c T t - c t^2\\bigr)\\,dt',
    explanation:
      'Impulse is ALWAYS the definite integral $\\int F(t)\\,dt$ (here a simple power-rule integral giving $\\frac{1}{6}c T^3$, whereas a triangle approximation would underestimate the rounded parabola).',
    trapNote:
      'Triangle area $\\frac{1}{2}bh$ only works for straight-sided triangles—not smooth curves!',
  },
  {
    id: 'S040',
    parentId: 4,
    parentTitle: 'Cart Collision Sensor Graphs',
    ibTopics: ['A.2'],
    skillTag: 'Crumple Zone / Airbag',
    prompt:
      'Car A (rigid bumper) and Car B (crumple zone) have identical mass $m$ and crash from speed $v_0$ to rest, but Car B extends the collision time by a factor of $5$ ($\\Delta t_B = 5\\,\\Delta t_A$).',
    question: 'Which comparison setup accurately compares impulse $J$ and average force $F_{\\text{avg}}$?',
    options: [
      '$J_B = J_A = -mv_0 \\quad\\text{and}\\quad F_{\\text{avg},B} = \\frac{1}{5} F_{\\text{avg},A}$',
      '$J_B = \\frac{1}{5} J_A \\quad\\text{and}\\quad F_{\\text{avg},B} = \\frac{1}{5} F_{\\text{avg},A}$',
      '$J_B = 5 J_A \\quad\\text{and}\\quad F_{\\text{avg},B} = F_{\\text{avg},A}$',
      '$J_B = J_A \\quad\\text{and}\\quad F_{\\text{avg},B} = 5 F_{\\text{avg},A}$',
    ],
    correctIndex: 0,
    hint: 'Both cars experience the EXACT same momentum change $\\Delta p = 0 - mv_0$!',
    formulaUsed: 'J = \\Delta p = -m v_0 \\;(\\text{same}), \\qquad F_{\\text{avg}} = \\frac{\\Delta p}{\\Delta t} \\propto \\frac{1}{\\Delta t}',
    explanation:
      'Crumple zones do NOT reduce the impulse—they stretch the same impulse over a longer $\\Delta t$, reducing average impact force by $1/5$.',
    trapNote:
      'Many students mistakenly think airbags reduce the change in momentum; $\\Delta p$ is fixed by initial and final velocity.',
  },

  // =========================================================================
  // P5: ROLLING CART, ROTATIONAL ENERGY & SPRINGS (S041–S050)
  // =========================================================================
  {
    id: 'S041',
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    skillTag: 'Total Mass & Inertia',
    prompt:
      'A cart consists of a body of mass $m$ plus **four** solid-disk tires ($I_{\\text{disk}} = \\frac{1}{2}MR^2$), each of mass $m/4$ and radius $r$.',
    question: 'Which setup correctly gives BOTH the total cart mass $M_{\\text{tot}}$ and total tire inertia $I_{\\text{tot}}$?',
    options: [
      '$M_{\\text{tot}} = m, \\qquad I_{\\text{tot}} = \\frac{1}{2}mr^2$',
      '$M_{\\text{tot}} = m + 4\\left(\\frac{m}{4}\\right) = 2m, \\qquad I_{\\text{tot}} = 4\\cdot\\frac{1}{2}\\left(\\frac{m}{4}\\right)r^2 = \\frac{1}{2}mr^2$',
      '$M_{\\text{tot}} = 2m, \\qquad I_{\\text{tot}} = \\frac{1}{8}mr^2$',
      '$M_{\\text{tot}} = 2m, \\qquad I_{\\text{tot}} = 2mr^2$',
    ],
    correctIndex: 1,
    hint: 'Remember to include the 4 tires in total mass AND multiply one tire’s inertia by 4!',
    formulaUsed: 'M_{\\text{tot}} = m + 4\\left(\\frac{m}{4}\\right) = 2m, \\qquad I_{\\text{tot}} = 4\\left[\\frac{1}{2}\\left(\\frac{m}{4}\\right)r^2\\right] = \\frac{1}{2}mr^2',
    explanation:
      'The body + 4 tires weigh $2m$ total, and each tire has $I = \\frac{1}{8}mr^2$, so four tires sum to $\\frac{1}{2}mr^2$.',
    trapNote:
      'Forgetting to add the 4 tires to the cart body mass ($M_{\\text{tot}} = 2m$, not $m$) ruins every subsequent part of Problem 5!',
  },
  {
    id: 'S042',
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    skillTag: 'Rolling Energy Split',
    prompt:
      'The cart from Problem 5 ($M_{\\text{tot}} = 2m$, $I_{\\text{tot}} = \\frac{1}{2}mr^2$) rolls without slipping ($\\omega = v/r$) from rest down a ramp of vertical height $h$.',
    question: 'Which energy conservation equation correctly finds the speed $v$ at the bottom?',
    options: [
      '$(2m)gh = \\frac{1}{2}(2m)v^2$',
      '$(2m)gh = \\frac{1}{2}(2m)v^2 + \\frac{1}{2}\\left(\\frac{1}{2}mr^2\\right)\\left(\\frac{v}{r}\\right)^2$',
      '$mgh = \\frac{1}{2}mv^2 + \\frac{1}{2}\\left(\\frac{1}{2}mr^2\\right)\\left(\\frac{v}{r}\\right)^2$',
      '$(2m)gh = \\frac{1}{2}(2m)v^2 + \\frac{1}{2}(2mr^2)\\left(\\frac{v}{r}\\right)^2$',
    ],
    correctIndex: 1,
    hint: 'Include $M_{\\text{tot}} = 2m$ in $E_p$ and $E_{k,\\text{trans}}$, plus $\\frac{1}{2}I_{\\text{tot}}\\omega^2$ for the 4 spinning tires.',
    formulaUsed: 'M_{\\text{tot}}gh = \\frac{1}{2}M_{\\text{tot}}v^2 + \\frac{1}{2}I_{\\text{tot}}\\left(\\frac{v}{r}\\right)^2',
    explanation:
      'Substituting $M_{\\text{tot}} = 2m$ and $I_{\\text{tot}} = \\frac{1}{2}mr^2$ cancels $r^2$ and gives $2mgh = mv^2 + \\frac{1}{4}mv^2 = \\frac{5}{4}mv^2$.',
    trapNote:
      'Omitting $\\frac{1}{2}I\\omega^2$ treats the cart as sliding without spinning its wheels.',
  },
  {
    id: 'S043',
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    skillTag: 'Top-to-Spring Shortcut',
    prompt:
      'The rolling cart ($M_{\\text{tot}} = 2m$, $I_{\\text{tot}} = \\frac{1}{2}mr^2$) rolls down height $h$ and compresses a massless horizontal spring bumper ($k$) until the cart stops completely ($v = 0, \\omega = 0$).',
    question: 'Which single-step energy setup directly finds the maximum compression $x_m$?',
    options: [
      '$(2m)gh = \\frac{1}{2}k x_m^2$',
      '$\\frac{1}{2}(2m)v^2 = \\frac{1}{2}k x_m^2 \\;\\text{ (translational } E_k \\text{ only)}$',
      '$mgh = \\frac{1}{2}k x_m^2$',
      '$(2m)gh = k x_m$',
    ],
    correctIndex: 0,
    hint: 'At maximum compression, BOTH translation AND wheel rotation have stopped—where did ALL the initial $E_p$ go?',
    formulaUsed: 'E_{p,\\text{top}} = E_{H,\\text{spring}} \\implies (2m)gh = \\frac{1}{2}k x_m^2',
    explanation:
      'Static friction on the flat floor converts both translational AND rotational kinetic energy into elastic potential energy, so $x_m$ depends ONLY on initial $(2m)gh$ and $k$—not on $I_{\\text{tot}}$!',
    trapNote:
      'Using only translational kinetic energy $\\frac{1}{2}(2m)v^2$ throws away the $20\\%$ of energy stored in the spinning tires.',
  },
  {
    id: 'S044',
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    skillTag: 'Quadratic Spring Ratio',
    prompt:
      'When the spring bumper has non-negligible mass, an inelastic collision causes the maximum spring compression to drop to $90\\%$ of the ideal value ($x_{\\text{new}} = 0.90\\,x_m$).',
    question: 'Which setup gives the exact fraction of mechanical energy lost during the impact?',
    options: [
      '$1 - 0.90 = 10\\%$',
      '$1 - (0.90)^2 = 1 - 0.81 = 19\\%$',
      '$(0.90)^2 = 81\\%$',
      '$1 - \\sqrt{0.90} = 5.1\\%$',
    ],
    correctIndex: 1,
    hint: 'Spring energy $E_H = \\frac{1}{2}kx^2$ depends on the SQUARE of compression $x$.',
    formulaUsed: '\\frac{E_{H,\\text{new}}}{E_{H,\\text{old}}} = \\left(\\frac{0.90\\,x_m}{x_m}\\right)^2 = 0.81 \\implies \\text{Loss} = 1 - 0.81 = 19\\%',
    explanation:
      'Retaining $90\\%$ of compression means retaining $(0.90)^2 = 81\\%$ of elastic energy, so $19\\%$ was dissipated as heat/sound.',
    trapNote:
      'Answering $10\\%$ forgets that elastic potential energy is proportional to $x^2$, not $x$.',
  },
  {
    id: 'S045',
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    skillTag: 'Spring-Launched Sphere',
    prompt:
      'A horizontal spring ($k$) compressed by $x$ launches a solid sphere ($M$, $I = \\frac{2}{5}MR^2$) that rolls without slipping across a flat floor.',
    question: 'Which energy setup determines the sphere’s flat-floor translational speed $v$?',
    options: [
      '$\\frac{1}{2}kx^2 = \\frac{1}{2}Mv^2$',
      '$\\frac{1}{2}kx^2 = \\frac{1}{2}Mv^2 + \\frac{1}{2}\\left(\\frac{2}{5}MR^2\\right)\\left(\\frac{v}{R}\\right)^2 = \\frac{7}{10}Mv^2$',
      '$\\frac{1}{2}kx^2 = \\frac{1}{2}Mv^2 + \\frac{2}{5}Mv^2 = \\frac{9}{10}Mv^2$',
      '$kx = \\frac{7}{10}Mv^2$',
    ],
    correctIndex: 1,
    hint: 'Don’t forget the $\\frac{1}{2}$ in front of BOTH $\\frac{1}{2}Mv^2$ AND $\\frac{1}{2}I\\omega^2$!',
    formulaUsed: '\\frac{1}{2}k x^2 = \\frac{1}{2}Mv^2 + \\frac{1}{2}\\left(\\frac{2}{5}MR^2\\right)\\left(\\frac{v}{R}\\right)^2 = \\frac{7}{10}Mv^2',
    explanation:
      'Multiplying $\\frac{1}{2} \\times \\frac{2}{5}$ gives $\\frac{1}{5}Mv^2$, and $\\frac{1}{2} + \\frac{1}{5} = \\frac{7}{10}Mv^2$.',
    trapNote:
      'Dropping the $\\frac{1}{2}$ in $\\frac{1}{2}I\\omega^2$ wrongly produces $\\frac{9}{10}Mv^2$.',
  },
  {
    id: 'S046',
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    skillTag: 'Rolling vs Sliding Uphill',
    prompt:
      'A rolling solid cylinder ($I = \\frac{1}{2}MR^2$) and a frictionless sliding block of the SAME mass $M$ approach identical ramps with the **same horizontal translational speed $v_0$**.',
    question: 'Which energy comparison correctly predicts which one climbs higher up its ramp?',
    options: [
      'Both reach $h = v_0^2/(2g)$ because both have the same $v_0$.',
      'The cylinder climbs HIGHER: $Mgh_{\\text{cyl}} = \\frac{1}{2}Mv_0^2 + \\frac{1}{4}Mv_0^2 = \\frac{3}{4}Mv_0^2 > \\frac{1}{2}Mv_0^2$.',
      'The sliding block climbs higher because the cylinder loses energy to rotation.',
      'The cylinder climbs half as high as the block.',
    ],
    correctIndex: 1,
    hint: 'They start with the same $v_0$, NOT the same total energy—the spinning cylinder ALSO carries rotational kinetic energy!',
    formulaUsed: 'Mgh_{\\text{cyl}} = \\frac{3}{4}Mv_0^2 \\implies h_{\\text{cyl}} = \\frac{3v_0^2}{4g} > h_{\\text{block}} = \\frac{v_0^2}{2g}',
    explanation:
      'At the same launch speed $v_0$, the rolling cylinder starts with $50\\%$ MORE total kinetic energy (extra $\\frac{1}{4}Mv_0^2$ in spin), all of which converts into height.',
    trapNote:
      'Going DOWN a ramp from the same height, the block wins; going UP a ramp from the same speed, the rolling object climbs higher!',
  },
  {
    id: 'S047',
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.2', 'A.3'],
    skillTag: 'Massive Bumper Two-Stage',
    prompt:
      'A sliding cart of mass $M$ moving at $v$ hits and sticks to a stationary bumper plate of mass $M_b$ attached to an ideal horizontal spring ($k$).',
    question: 'Which two-stage setup correctly finds the maximum spring compression $x_m$?',
    options: [
      '$\\frac{1}{2}Mv^2 = \\frac{1}{2}k x_m^2$ directly',
      'Stage 1: $Mv = (M + M_b)V$; Stage 2: $\\frac{1}{2}(M + M_b)V^2 = \\frac{1}{2}k x_m^2$',
      'Stage 1: $Mv = M_b V$; Stage 2: $\\frac{1}{2}M_b V^2 = \\frac{1}{2}k x_m^2$',
      'Stage 1: $\\frac{1}{2}Mv^2 = \\frac{1}{2}(M+M_b)V^2$; Stage 2: $(M+M_b)V = k x_m$',
    ],
    correctIndex: 1,
    hint: 'Just like the ballistic pendulum: sticky impact uses Momentum FIRST, then spring compression uses Energy SECOND!',
    formulaUsed: 'Mv = (M + M_b)V, \\qquad \\frac{1}{2}(M + M_b)V^2 = \\frac{1}{2}k x_m^2',
    explanation:
      'Energy is dissipated during the inelastic impact with the massive plate, so you must find post-impact speed $V$ via momentum before setting post-impact $E_k$ equal to $\\frac{1}{2}kx_m^2$.',
    trapNote:
      'Skipping momentum conservation ignores the inelastic heat loss in the collision.',
  },
  {
    id: 'S048',
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    skillTag: 'Rotational Energy Fraction',
    prompt:
      'A solid disk ($I = \\frac{1}{2}MR^2$) rolls without slipping along a level floor at speed $v$.',
    question: 'Which ratio gives the fraction of its **total** kinetic energy that is rotational?',
    options: [
      '$\\frac{E_{k,\\text{rot}}}{E_{k,\\text{tot}}} = \\frac{\\frac{1}{4}Mv^2}{\\frac{1}{2}Mv^2 + \\frac{1}{4}Mv^2} = \\frac{1}{3}$',
      '$\\frac{E_{k,\\text{rot}}}{E_{k,\\text{tot}}} = \\frac{\\frac{1}{4}Mv^2}{\\frac{1}{2}Mv^2} = \\frac{1}{2}$',
      '$\\frac{E_{k,\\text{rot}}}{E_{k,\\text{tot}}} = \\frac{1}{4}$',
      '$\\frac{E_{k,\\text{rot}}}{E_{k,\\text{tot}}} = \\frac{2}{3}$',
    ],
    correctIndex: 0,
    hint: 'Divide rotational $E_k$ by TOTAL $E_k = E_{k,\\text{trans}} + E_{k,\\text{rot}}$, not just by $E_{k,\\text{trans}}$!',
    formulaUsed: '\\frac{E_{k,\\text{rot}}}{E_{k,\\text{trans}} + E_{k,\\text{rot}}} = \\frac{\\frac{1}{4}Mv^2}{\\frac{3}{4}Mv^2} = \\frac{1}{3}',
    explanation:
      'Translational energy is $\\frac{2}{4}Mv^2$ and rotational is $\\frac{1}{4}Mv^2$, making total energy $\\frac{3}{4}Mv^2$—so exactly $1/3$ is rotational.',
    trapNote:
      'Dividing $\\frac{1}{4}$ by $\\frac{1}{2}$ gives $1/2$, which is the ratio of rotational to translational (not total) energy.',
  },
  {
    id: 'S049',
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    skillTag: 'Vertical Spring Drop Trap',
    prompt:
      'A block of mass $m$ is dropped from rest at height $h$ **above the top** of an uncompressed vertical spring ($k$). The spring compresses a maximum distance $x$ before stopping the block.',
    question: 'Which energy conservation equation correctly solves for $x$?',
    options: [
      '$mgh = \\frac{1}{2}k x^2$',
      '$mg(h + x) = \\frac{1}{2}k x^2$',
      '$mg(h - x) = \\frac{1}{2}k x^2$',
      '$mg(h + x) = k x$',
    ],
    correctIndex: 1,
    hint: 'As the spring compresses by $x$, does the block keep falling vertically?',
    formulaUsed: '\\Delta E_p = E_H \\implies mg(h + x) = \\frac{1}{2}k x^2',
    explanation:
      'The block drops a TOTAL vertical distance of $(h + x)$ from release to lowest point, so all $mg(h + x)$ turns into $\\frac{1}{2}kx^2$.',
    trapNote:
      'Writing $mgh = \\frac{1}{2}kx^2$ forgets the extra gravitational potential energy released during the compression distance $x$!',
  },
  {
    id: 'S050',
    parentId: 5,
    parentTitle: 'Rolling Cart with 4 Disk Tires & Spring',
    ibTopics: ['A.3'],
    skillTag: 'Parallel Springs Bumper',
    prompt:
      'The rolling cart ($M_{\\text{tot}} = 2m$) rolls down height $h$ and hits TWO identical side-by-side (parallel) springs, each of spring constant $k$, compressing both equally by $x_m$.',
    question: 'Which energy setup determines the maximum compression $x_m$?',
    options: [
      '$2mgh = 2\\left(\\frac{1}{2}k x_m^2\\right) = k x_m^2$',
      '$2mgh = \\frac{1}{2}\\left(\\frac{k}{2}\\right)x_m^2$',
      '$2mgh = \\frac{1}{2}k x_m^2$',
      '$2mgh = 2 k x_m$',
    ],
    correctIndex: 0,
    hint: 'Two parallel springs compressed by the same $x_m$ each store $\\frac{1}{2}kx_m^2$ of elastic energy ($k_{\\text{eff}} = 2k$).',
    formulaUsed: 'E_{p,\\text{top}} = E_{H,1} + E_{H,2} \\implies 2mgh = \\frac{1}{2}k x_m^2 + \\frac{1}{2}k x_m^2 = k x_m^2',
    explanation:
      'Two parallel springs double the effective stiffness ($k_{\\text{eff}} = 2k$), reducing $x_m$ by a factor of $1/\\sqrt{2}$.',
    trapNote:
      'Using $k/2$ confuses parallel springs with series springs.',
  },
];
