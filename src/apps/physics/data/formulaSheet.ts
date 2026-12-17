import { IBTopicId } from '../types';

export interface IBTopicMeta {
  id: IBTopicId;
  code: string;
  theme: string;
  title: string;
  shortTitle: string;
  description: string;
  accent: string;
  badgeClass: string;
}

export const IB_TOPICS: Record<IBTopicId, IBTopicMeta> = {
  'A.1': {
    id: 'A.1',
    code: 'A.1',
    theme: 'Theme A: Space, Time & Motion',
    title: 'A.1 Kinematics',
    shortTitle: 'A.1 Kinematics',
    description:
      'IB SL kinematics via motion graphs (gradient & area), impulse–momentum, work–energy, and independent projectile components—zero memorized SUVAT shortcuts.',
    accent: 'sky',
    badgeClass:
      'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30',
  },
  'A.2': {
    id: 'A.2',
    code: 'A.2',
    theme: 'Theme A: Space, Time & Motion',
    title: 'A.2 Forces & Momentum',
    shortTitle: 'A.2 Forces & Momentum',
    description:
      'Free-body diagrams, Newton’s Laws (F = ma), dry friction, impulse as area under F–t, conservation of momentum, circular motion, and air drag.',
    accent: 'indigo',
    badgeClass:
      'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30',
  },
  'A.3': {
    id: 'A.3',
    code: 'A.3',
    theme: 'Theme A: Space, Time & Motion',
    title: 'A.3 Work, Energy & Power',
    shortTitle: 'A.3 Work & Energy',
    description:
      'Work (W = Fs cos θ and area under F–x), kinetic energy, gravitational & elastic potential energy, conservation of mechanical energy, and energy loss.',
    accent: 'emerald',
    badgeClass:
      'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
  },
  'D.1': {
    id: 'D.1',
    code: 'D.1',
    theme: 'Theme D: Fields',
    title: 'D.1 Gravitational Fields & Orbits',
    shortTitle: 'D.1 Gravitational Fields',
    description:
      'Newton’s universal gravitation, field strength g = GM/r², circular orbital speed and period, total orbital energy, and shell-theorem gravity inside a sphere.',
    accent: 'amber',
    badgeClass:
      'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
  },
};

export interface FormulaEntry {
  name: string;
  tex: string;
  units: string;
  ibNote: string;
  isExtension?: boolean;
}

export interface FormulaSection {
  id: string;
  title: string;
  subtitle: string;
  entries: FormulaEntry[];
}

export const FORMULA_SECTIONS: FormulaSection[] = [
  {
    id: 'A.1',
    title: 'A.1 Kinematics (Motion Graph Gradient & Area — Zero SUVAT)',
    subtitle: 'Theme A: Space, Time & Motion',
    entries: [
      {
        name: 'Motion Graphs (Gradient & Area)',
        tex: 'v = \\text{gradient of } x\\text{–}t, \\qquad a = \\text{gradient of } v\\text{–}t, \\qquad \\Delta v = \\text{Area under } a\\text{–}t, \\qquad \\Delta x = \\text{Area under } v\\text{–}t',
        units: 'x: \\text{m}, \\quad v: \\text{m s}^{-1}, \\quad a: \\text{m s}^{-2}',
        ibNote: 'No memorized SUVAT needed: area under $a$–$t$ gives velocity change $\\Delta v$, and area under $v$–$t$ gives displacement $\\Delta x$.',
      },
      {
        name: 'Graph Area Shortcut for Constant Acceleration from Rest',
        tex: 'v(t) = \\text{Area}_{\\square}(a\\text{–}t) = at, \\qquad \\Delta x = \\text{Area}_{\\triangle}(v\\text{–}t) = \\frac{1}{2}\\,t\\,(at) = \\frac{1}{2}at^2',
        units: 'v: \\text{m s}^{-1}, \\quad \\Delta x: \\text{m}',
        ibNote: 'When time $t$ is NOT needed, use the Work–Energy Theorem ($W_{\\text{net}} = \\Delta E_k$) instead of kinematics.',
      },
      {
        name: 'Average Acceleration',
        tex: 'a_{\\text{avg}} = \\frac{\\Delta v}{\\Delta t} = \\frac{v - u}{t_2 - t_1}',
        units: '\\text{m s}^{-2}',
        ibNote: 'Secant slope between two points on a velocity-time sensor graph.',
      },
    ],
  },
  {
    id: 'A.2',
    title: 'A.2 Forces, Momentum & Circular Motion',
    subtitle: 'Theme A: Space, Time & Motion',
    entries: [
      {
        name: 'Newton’s Second Law',
        tex: 'F_{\\text{net}} = ma = \\frac{\\Delta p}{\\Delta t}',
        units: 'F: \\text{N} = \\text{kg m s}^{-2}, \\quad p = mv: \\text{N s}',
        ibNote: 'Core IB SL law: draw a free-body diagram, resolve forces along $x$ and $y$, then apply $F_{\\text{net}} = ma$.',
      },
      {
        name: 'Impulse & Conservation of Momentum',
        tex: 'J = F_{\\text{avg}}\\Delta t = \\text{Area under } F\\text{–}t = \\Delta p = m(v - u)',
        units: 'J, \\Delta p: \\text{N s}',
        ibNote: 'When no net external force acts on a system, total momentum is conserved: $\\sum p_{\\text{before}} = \\sum p_{\\text{after}}$.',
      },
      {
        name: 'Dynamic & Static Friction',
        tex: 'F_f = \\mu_k N \\;(\\text{sliding}), \\qquad F_f \\le \\mu_s N \\;(\\text{static})',
        units: '\\mu_k, \\mu_s: \\text{dimensionless}',
        ibNote: 'Find normal reaction $N$ from vertical equilibrium first; liftoff occurs when $N = 0$.',
      },
      {
        name: 'Circular Motion (Centripetal Force)',
        tex: 'v = \\frac{2\\pi r}{T}, \\qquad a_c = \\frac{v^2}{r}, \\qquad F_c = \\frac{mv^2}{r}',
        units: 'a_c: \\text{m s}^{-2}, \\quad F_c: \\text{N}',
        ibNote: 'Resultant force toward the center of the circle equals $mv^2/r$ (e.g., $T - mg = mv^2/\\ell$ at bottom of a pendulum).',
      },
      {
        name: 'Terminal Speed with Drag',
        tex: 'F_{\\text{net}} = 0 \\implies mg = F_{\\text{drag}} \\quad (\\text{e.g. } mg = bv_t^2 \\implies v_t = \\sqrt{\\frac{mg}{b}})',
        units: 'v_t: \\text{m s}^{-1}',
        ibNote: 'At terminal speed, upward drag balances weight so net force and acceleration are zero ($a = 0$).',
      },
    ],
  },
  {
    id: 'A.3',
    title: 'A.3 Work, Energy & Power',
    subtitle: 'Theme A: Space, Time & Motion',
    entries: [
      {
        name: 'Work Done (Constant & Variable Force)',
        tex: 'W = Fs\\cos\\theta \\quad (\\text{constant } F), \\qquad W = \\text{Area under } F\\text{–}x \\text{ graph}',
        units: 'W: \\text{J} = \\text{N m}',
        ibNote: 'Use $W = Fs\\cos\\theta$ for constant forces; use graph area (triangle, trapezoid, or parabolic $\\frac{1}{3}F_{\\max}x$) when $F$ changes with $x$.',
      },
      {
        name: 'Kinetic, Gravitational & Elastic Potential Energy',
        tex: 'E_k = \\frac{1}{2}mv^2, \\qquad \\Delta E_p = mg\\Delta h, \\qquad E_H = \\frac{1}{2}kx^2',
        units: 'E: \\text{J}',
        ibNote: 'IB SL Data Booklet energy forms. For a parabolic spring $F = Ax^2$, area under $F$–$x$ is $\\frac{1}{3}$ of the bounding rectangle: $W = \\frac{1}{3}Ax^3$.',
      },
      {
        name: 'Conservation of Energy & Work-Energy Theorem',
        tex: 'W_{\\text{net}} = \\Delta E_k, \\qquad E_{\\text{initial}} = E_{\\text{final}} + E_{\\text{dissipated}}',
        units: 'E: \\text{J}',
        ibNote: 'Energy lost to drag or friction equals initial mechanical energy minus final mechanical energy.',
      },
    ],
  },
  {
    id: 'D.1',
    title: 'D.1 Gravitational Fields & Orbits',
    subtitle: 'Theme D: Fields',
    entries: [
      {
        name: 'Newton’s Law of Gravitation & Field Strength',
        tex: 'F_g = \\frac{GMm}{r^2}, \\qquad g = \\frac{F_g}{m} = \\frac{GM}{r^2}',
        units: 'G = 6.67 \\times 10^{-11}\\text{ N m}^2\\text{ kg}^{-2}',
        ibNote: 'IB SL Data Booklet gravitation law; near Earth’s surface $g = 9.8\\text{ m s}^{-2}$.',
      },
      {
        name: 'Circular Orbits & Kepler’s Third Law',
        tex: '\\frac{GMm}{r^2} = \\frac{mv^2}{r} \\implies v = \\sqrt{\\frac{GM}{r}}, \\qquad T^2 = \\frac{4\\pi^2}{GM}r^3',
        units: 'r: \\text{m}, \\quad T: \\text{s}',
        ibNote: 'Set gravitational force equal to centripetal force to relate $M$, $r$, $v$, and $T$.',
      },
      {
        name: 'Gravitational Potential & Total Orbital Energy',
        tex: 'E_p = -\\frac{GMm}{r}, \\qquad E_{\\text{tot}} = E_k + E_p = \\frac{1}{2}mv^2 - \\frac{GMm}{r} = -\\frac{GMm}{2r}',
        units: 'E: \\text{J}',
        ibNote: 'In a circular orbit, $E_k = +\\frac{GMm}{2r}$ and $E_p = -\\frac{GMm}{r}$, so $E_{\\text{tot}} = -E_k < 0$.',
      },
      {
        name: 'Uniform Sphere Interior Gravity (Shell Result)',
        tex: 'M_{\\text{enc}} = \\rho\\left(\\frac{4}{3}\\pi r^3\\right) \\implies F_g(r) = \\frac{4}{3}\\pi G\\rho m r \\quad (r < R)',
        units: '\\rho: \\text{kg m}^{-3}',
        ibNote: 'Only the mass inside radius $r$ pulls inward; force grows linearly with $r$ inside the planet and drops as $1/r^2$ outside.',
        isExtension: true,
      },
    ],
  },
  {
    id: 'EXT',
    title: 'Rotational & Lab Skills (Used in P5, P7, P8, P10)',
    subtitle: 'Targeted Extensions & IB Data Processing',
    entries: [
      {
        name: 'Rolling Energy & Moment of Inertia',
        tex: 'E_{k,\\text{rot}} = \\frac{1}{2}I\\omega^2, \\qquad v = \\omega r \\qquad \\left(I_{\\text{disk}} = \\frac{1}{2}Mr^2,\\; I_{\\text{hoop}} = MR^2\\right)',
        units: 'I: \\text{kg m}^2, \\quad \\omega: \\text{rad s}^{-1}',
        ibNote: 'Use directly with conservation of energy when a problem explicitly includes rolling wheels/hoops.',
        isExtension: true,
      },
      {
        name: 'Angular Momentum in Elliptical Orbits',
        tex: 'L = m r v\\sin\\phi = \\text{const} \\implies r_p v_p = r_a v_a',
        units: 'L: \\text{kg m}^2\\text{ s}^{-1}',
        ibNote: 'At closest (perigee) and furthest (apogee) points, $\\mathbf{v} \\perp \\mathbf{r}$ so $r_p v_p = r_a v_a$.',
        isExtension: true,
      },
      {
        name: 'IB Lab Linearization',
        tex: 'F = A x^2 \\implies \\text{Plot } F \\text{ vs. } x^2 \\text{ to get a straight line with slope } A',
        units: '\\text{Slope units} = \\frac{\\text{N}}{\\text{m}^2}',
        ibNote: 'Match power laws to $y = mx + c$ so the gradient directly gives the unknown constant.',
      },
    ],
  },
];
