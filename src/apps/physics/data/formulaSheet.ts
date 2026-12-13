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
    title: 'A.1 Kinematics (Calculus-Based)',
    shortTitle: 'A.1 Kinematics',
    description:
      'Instantaneous velocity and acceleration as time derivatives, displacement and velocity change as definite integrals, and chain-rule position kinematics — strictly zero SUVAT.',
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
      'Newton’s Second Law in differential momentum form, impulse as the definite time integral of force, friction, circular motion, and resistive drag ODEs.',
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
      'Work as the line integral of force, the Work-Energy Theorem derived by integration, elastic and nonlinear springs, mechanical energy conservation, and dissipation.',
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
      'Universal gravitation, enclosed-mass shell integration, gravitational potential energy from radial work integration, circular orbits, and angular momentum in elliptical orbits.',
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
    title: 'A.1 Kinematics (Strictly Calculus — Zero SUVAT)',
    subtitle: 'Theme A: Space, Time & Motion',
    entries: [
      {
        name: 'Instantaneous Velocity & Acceleration',
        tex: 'v(t) = \\frac{dx}{dt}, \\qquad a(t) = \\frac{dv}{dt} = \\frac{d^2x}{dt^2}',
        units: 'v: \\text{m s}^{-1}, \\quad a: \\text{m s}^{-2}',
        ibNote: 'Gradient of an $x(t)$ graph gives $v(t)$; gradient of a $v(t)$ graph gives $a(t)$.',
      },
      {
        name: 'Velocity & Position by Definite Integration',
        tex: 'v(t) = v_0 + \\int_{t_0}^{t} a(t\')\\,dt\', \\qquad x(t) = x_0 + \\int_{t_0}^{t} v(t\')\\,dt\'',
        units: 'x: \\text{m}, \\quad t: \\text{s}',
        ibNote: 'Signed area under $a(t)$ gives $\\Delta v$; signed area under $v(t)$ gives displacement $\\Delta x$.',
      },
      {
        name: 'Chain-Rule (Time-Independent) Kinematics',
        tex: 'a = \\frac{dv}{dt} = \\frac{dv}{dx}\\frac{dx}{dt} = v\\frac{dv}{dx} \\implies \\int_{v_i}^{v_f} v\\,dv = \\int_{x_i}^{x_f} a(x)\\,dx',
        units: 'v^2: \\text{m}^2\\text{ s}^{-2}',
        ibNote: 'Replaces all constant-acceleration shortcuts and works for ANY variable acceleration $a(x)$ or $a(v)$.',
      },
      {
        name: 'Average Acceleration from Definite Integral',
        tex: 'a_{\\text{avg}} = \\frac{1}{t_2 - t_1}\\int_{t_1}^{t_2} \\frac{dv}{dt}\\,dt = \\frac{v(t_2) - v(t_1)}{t_2 - t_1}',
        units: '\\text{m s}^{-2}',
        ibNote: 'Secant slope between $(t_1, v_1)$ and $(t_2, v_2)$ on a velocity-time sensor graph.',
      },
    ],
  },
  {
    id: 'A.2',
    title: 'A.2 Forces, Momentum & Circular Motion',
    subtitle: 'Theme A: Space, Time & Motion',
    entries: [
      {
        name: 'Newton’s Second Law (Momentum Form)',
        tex: '\\mathbf{F}_{\\text{net}} = \\frac{d\\mathbf{p}}{dt} = \\frac{d(m\\mathbf{v})}{dt}',
        units: 'F: \\text{N} = \\text{kg m s}^{-2}, \\quad p: \\text{N s} = \\text{kg m s}^{-1}',
        ibNote: 'IB SL core definition: resultant force equals the rate of change of linear momentum.',
      },
      {
        name: 'Impulse & Momentum Conservation',
        tex: '\\mathbf{J} = \\Delta \\mathbf{p} = \\int_{t_1}^{t_2} \\mathbf{F}(t)\\,dt; \\qquad \\sum \\mathbf{F}_{\\text{ext}} = \\mathbf{0} \\implies \\int d\\mathbf{P} = \\mathbf{0}',
        units: 'J, \\Delta p: \\text{N s}',
        ibNote: 'Impulse is the area under a force-time graph. Zero net external force preserves total system momentum.',
      },
      {
        name: 'Dry Kinetic & Static Friction',
        tex: 'f_k = \\mu_k N, \\qquad f_s \\le \\mu_s N',
        units: '\\mu_k, \\mu_s: \\text{dimensionless}',
        ibNote: 'Normal force $N \\ge 0$; object loses contact (liftoff) at the threshold $N \\to 0$.',
      },
      {
        name: 'Centripetal Acceleration & Radial Force',
        tex: 'a_r = \\frac{v^2}{r} = \\omega^2 r, \\qquad \\sum F_r = m\\frac{v^2}{r}',
        units: 'a_r: \\text{m s}^{-2}',
        ibNote: 'Directed toward the center of curvature along the inward radial axis.',
      },
      {
        name: 'Resistive Drag ODEs (Linear & Quadratic)',
        tex: 'm\\frac{dv}{dt} = -bv \\quad (\\text{linear}), \\qquad m\\frac{dv}{dt} = mg - bv^2 \\quad (\\text{quadratic})',
        units: 'b_{\\text{lin}}: \\text{kg s}^{-1}, \\quad b_{\\text{quad}}: \\text{kg m}^{-1}',
        ibNote: 'Terminal velocity occurs when $\\frac{dv}{dt} = 0$.',
        isExtension: true,
      },
    ],
  },
  {
    id: 'A.3',
    title: 'A.3 Work, Energy & Power',
    subtitle: 'Theme A: Space, Time & Motion',
    entries: [
      {
        name: 'Work as a Line Integral',
        tex: 'W = \\int \\mathbf{F} \\cdot d\\mathbf{r} = \\int_{x_1}^{x_2} F_x(x)\\,dx',
        units: 'W: \\text{J} = \\text{N m}',
        ibNote: 'Area under a force-displacement graph. Perpendicular forces (such as ideal cord tension $\\mathbf{T} \\perp d\\mathbf{r}$) do zero work.',
      },
      {
        name: 'Work-Energy Theorem (Integral Derivation)',
        tex: 'W_{\\text{net}} = \\int_{x_i}^{x_f} m v\\frac{dv}{dx}\\,dx = \\int_{v_i}^{v_f} m v\\,dv = \\frac{1}{2}m(v_f^2 - v_i^2) = \\Delta K',
        units: 'K: \\text{J}',
        ibNote: 'Valid for constant or variable net forces along any path.',
      },
      {
        name: 'Spring & Nonlinear Elastic Work',
        tex: 'W_{\\text{Hooke}} = \\int_0^x (-kx\')\\,dx\' = -\\frac{1}{2}kx^2, \\qquad W_{\\text{nonlin}} = \\int_0^x A(x\')^2\\,dx\' = \\frac{1}{3}Ax^3',
        units: 'k: \\text{N m}^{-1}, \\quad A: \\text{N m}^{-2}',
        ibNote: 'Always integrate $F(x)$ directly; do not assume $\\frac{1}{2}kx^2$ for a nonlinear spring.',
      },
      {
        name: 'Energy Dissipated by Non-Conservative Forces',
        tex: 'W_{\\text{cons}} + W_{\\text{nc}} = \\Delta K \\implies E_{\\text{diss}} = -W_{\\text{nc}} = -\\Delta E_{\\text{mech}}',
        units: 'E_{\\text{diss}}: \\text{J}',
        ibNote: 'Accounts for thermal energy, sound, and drag losses.',
      },
    ],
  },
  {
    id: 'D.1',
    title: 'D.1 Gravitational Fields & Orbital Mechanics',
    subtitle: 'Theme D: Fields',
    entries: [
      {
        name: 'Newton’s Law of Universal Gravitation & Field Strength',
        tex: '\\mathbf{F}_g(r) = -\\frac{GMm}{r^2}\\hat{\\mathbf{r}}, \\qquad g(r) = \\frac{F_g}{m} = \\frac{GM}{r^2}',
        units: 'G = 6.67 \\times 10^{-11}\\text{ N m}^2\\text{ kg}^{-2}',
        ibNote: 'IB Data Booklet constant $G = 6.67 \\times 10^{-11}\\text{ N m}^2\\text{ kg}^{-2}$; $g = 9.8\\text{ m s}^{-2}$ near Earth.',
      },
      {
        name: 'Gravitational Potential Energy (Radial Integral)',
        tex: 'U(r) = -\\int_{\\infty}^{r} \\mathbf{F}_g(r\') \\cdot d\\mathbf{r}\' = -\\int_{\\infty}^{r} \\left(-\\frac{GMm}{r\'^2}\\right)dr\' = -\\frac{GMm}{r}',
        units: 'U: \\text{J}',
        ibNote: 'Reference zero is defined at $r \\to \\infty$; bound orbits always have $E = K + U < 0$.',
      },
      {
        name: 'Circular Orbit Speed, Period & Total Energy',
        tex: 'v = \\sqrt{\\frac{GM}{r}}, \\qquad T = 2\\pi\\sqrt{\\frac{r^3}{GM}}, \\qquad E = K + U = -\\frac{GMm}{2r} = -\\frac{1}{2}mv^2',
        units: 'T: \\text{s}, \\quad E: \\text{J}',
        ibNote: 'Derived from $\\frac{GMm}{r^2} = m\\frac{v^2}{r}$ and arc-length integral $\\int_0^T v\\,dt = 2\\pi r$.',
      },
      {
        name: 'Uniform Sphere Enclosed Mass (Shell Theorem)',
        tex: 'M_{\\text{enc}}(r) = \\int_0^r \\rho(4\\pi r\'^2)\\,dr\' = \\frac{4}{3}\\pi\\rho r^3 \\implies F(r) = -\\left(\\frac{4}{3}\\pi G\\rho m\\right)r \\quad (r < R)',
        units: '\\rho: \\text{kg m}^{-3}',
        ibNote: 'Inside a uniform sphere, gravitational force is linear in $r$ (restoring SHM force).',
        isExtension: true,
      },
    ],
  },
  {
    id: 'EXT',
    title: 'HL / AP C Rotational Extensions & IB Lab Skills',
    subtitle: 'Extensions & Experimental Analysis',
    entries: [
      {
        name: 'Rotational Inertia & Torque-Angular Momentum',
        tex: 'I = \\int r^2\\,dm, \\qquad \\boldsymbol{\\tau} = \\mathbf{r} \\times \\mathbf{F} = \\frac{d\\mathbf{L}}{dt} = I\\frac{d\\boldsymbol{\\omega}}{dt}',
        units: 'I: \\text{kg m}^2, \\quad L: \\text{kg m}^2\\text{ s}^{-1}',
        ibNote: 'Solid disk: $I = \\frac{1}{2}MR^2$. Thin hoop: $I = MR^2$. Central gravity gives $\\boldsymbol{\\tau} = \\mathbf{0} \\implies L = mrv\\sin\\phi = \\text{const}$.',
        isExtension: true,
      },
      {
        name: 'Rotational Kinetic Energy & Rolling Without Slipping',
        tex: 'K_{\\text{rot}} = \\int_0^{\\omega} I\\omega\'\\,d\\omega\' = \\frac{1}{2}I\\omega^2, \\qquad v_{\\text{cm}} = \\omega R',
        units: 'K_{\\text{rot}}: \\text{J}',
        ibNote: 'Used in Problem 5 (cart with 4 disk tires) and Problem 8 optional rolling extension.',
        isExtension: true,
      },
      {
        name: 'IB Experimental Linearization',
        tex: 'F(x) = A x^n \\implies \\text{Plot } F \\text{ vs. } x^n \\text{ to obtain straight line of slope } A',
        units: '\\text{Slope units} = \\frac{\\text{vertical units}}{\\text{horizontal units}}',
        ibNote: 'Core IB Physics SL IA/Paper 1B skill: linearize power laws to determine constants from gradient.',
      },
    ],
  },
];
