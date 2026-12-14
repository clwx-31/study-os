import type { ModuleId, SolutionStep } from '../types/study';

export type ElectronicDrillKind = 'classify' | 'step-builder' | 'rapid-choice';

export interface ClassifyRow {
  id: string;
  expression: string;
  correctCategory: string;
  explanation: string;
  steps?: SolutionStep[];
}

export interface StepSlot {
  label: string;
  options: string[];
  correctIndex: number;
  wrongHint: string;
}

export interface ElectronicDrill {
  id: string;
  moduleId: ModuleId;
  kind: ElectronicDrillKind;
  title: string;
  subtitle: string;
  /** For 'classify' drills */
  categories?: string[];
  rows?: ClassifyRow[];
  /** For 'step-builder' drills */
  prompt?: string;
  table?: { headers: string[]; rows: string[][] };
  slots?: StepSlot[];
  assembledLatex?: string;
  summaryNote?: string;
  /** For 'rapid-choice' drills */
  choices?: string[];
  correctIndex?: number;
  explanation?: string;
  /** Full step-by-step worked solution for any drill kind */
  workedSteps?: SolutionStep[];
  /** Concise exam takeaway or sanity check */
  takeaway?: string;
}

export const ELECTRONIC_DRILLS: ElectronicDrill[] = [
  // =========================================================================
  // UNIT 1: LIMITS, CONTINUITY & RATES OF CHANGE (5 Electronic Drills)
  // =========================================================================
  {
    id: 'elec-m1-1',
    moduleId: 'module-1',
    kind: 'classify',
    title: 'Limit Strategy Matcher (No Paper Needed)',
    subtitle: 'Tap the best first algebraic/analytic strategy for each limit before doing any computation.',
    categories: ['Direct Sub', 'Factor / Cancel', 'Conjugate', "L'Hôpital / Squeeze"],
    rows: [
      {
        id: 'r1',
        expression: String.raw`$\lim_{t \to 9} \frac{9 - t}{3 - \sqrt{t}}$`,
        correctCategory: 'Conjugate',
        explanation: String.raw`Radical in denominator gives $0/0$: multiply by $(3+\sqrt{t})$ or factor $9-t=(3-\sqrt{t})(3+\sqrt{t}) \to 6$.`,
      },
      {
        id: 'r2',
        expression: String.raw`$\lim_{x \to -3} \frac{x^2 - x - 12}{x + 3}$`,
        correctCategory: 'Factor / Cancel',
        explanation: String.raw`Factors to $\frac{(x-4)(x+3)}{x+3} = x - 4 \to -7$.`,
      },
      {
        id: 'r3',
        expression: String.raw`$\lim_{x \to -4} |x + 4|$`,
        correctCategory: 'Direct Sub',
        explanation: String.raw`$|x+4|$ is continuous everywhere, so plug in directly: $|-4+4| = 0$.`,
      },
      {
        id: 'r4',
        expression: String.raw`$\lim_{x \to \pi} \frac{\sin x}{x^2 - \pi^2}$`,
        correctCategory: "L'Hôpital / Squeeze",
        explanation: String.raw`Gives $0/0$ with trig + polynomial: L'Hôpital gives $\lim_{x\to\pi}\frac{\cos x}{2x} = -\frac{1}{2\pi}$.`,
      },
    ],
    workedSteps: [
      {
        label: String.raw`Row 1: $\lim_{t \to 9}\frac{9 - t}{3 - \sqrt{t}}$ → Conjugate`,
        content: String.raw`Direct substitution gives $\frac{9-9}{3-3} = \frac{0}{0}$ with a square root in the denominator. Multiply top and bottom by the conjugate $(3+\sqrt{t})$ (or factor $9-t=(3-\sqrt{t})(3+\sqrt{t})$): $$\lim_{t\to 9}\frac{(9-t)(3+\sqrt{t})}{9-t} = \lim_{t\to 9}(3+\sqrt{t}) = 3 + 3 = 6.$$`,
      },
      {
        label: String.raw`Row 2: $\lim_{x \to -3}\frac{x^2 - x - 12}{x + 3}$ → Factor / Cancel`,
        content: String.raw`Direct substitution gives $\frac{(-3)^2 - (-3) - 12}{-3+3} = \frac{9+3-12}{0} = \frac{0}{0}$. Because both numerator and denominator are polynomials, factor and cancel the common $(x+3)$ factor: $$\lim_{x\to -3}\frac{(x-4)(x+3)}{x+3} = \lim_{x\to -3}(x-4) = -3 - 4 = -7.$$`,
      },
      {
        label: String.raw`Row 3: $\lim_{x \to -4}|x + 4|$ → Direct Sub`,
        content: String.raw`The absolute value function $|x+4|$ is continuous for all real $x$ (no denominator, no jump, no undefined point). Direct substitution immediately evaluates the limit: $$|-4 + 4| = |0| = 0.$$`,
      },
      {
        label: String.raw`Row 4: $\lim_{x \to \pi}\frac{\sin x}{x^2 - \pi^2}$ → L'Hôpital / Squeeze`,
        content: String.raw`Direct substitution gives $\frac{\sin\pi}{\pi^2-\pi^2} = \frac{0}{0}$, mixing a trig function with a polynomial so standard factoring/conjugates do not cancel cleanly. Applying L'Hôpital's Rule differentiates numerator and denominator separately: $$\lim_{x\to\pi}\frac{\cos x}{2x} = \frac{\cos\pi}{2\pi} = -\frac{1}{2\pi}.$$`,
      },
    ],
    takeaway: String.raw`Always test direct substitution first! If it yields a finite number, you're done; if it yields $\frac{0}{0}$, match the structure: polynomials → factor, radicals → conjugate, mixed transcendental/trig → L'Hôpital's Rule.`,
  },
  {
    id: 'elec-m1-2',
    moduleId: 'module-1',
    kind: 'classify',
    title: 'Discontinuity Classifier',
    subtitle: 'Look at the behavior near $x = c$ and classify the discontinuity on screen.',
    categories: ['Continuous', 'Removable (Hole)', 'Jump', 'Infinite (VA)'],
    rows: [
      {
        id: 'r1',
        expression: String.raw`$L^- = 4,\; L^+ = 4,\; f(2) = 9$`,
        correctCategory: 'Removable (Hole)',
        explanation: String.raw`Two-sided limit exists ($4$), but $f(2) \neq 4$ — a single displaced point.`,
      },
      {
        id: 'r2',
        expression: String.raw`$L^- = -1,\; L^+ = 1,\; f(2) \text{ undefined}$`,
        correctCategory: 'Jump',
        explanation: String.raw`Finite one-sided limits disagree ($-1 \neq 1$), just like $\frac{|x-2|}{x-2}$.`,
      },
      {
        id: 'r3',
        expression: String.raw`$L^- = -\infty,\; L^+ = +\infty$`,
        correctCategory: 'Infinite (VA)',
        explanation: String.raw`Unbounded blow-up at a vertical asymptote.`,
      },
      {
        id: 'r4',
        expression: String.raw`$L^- = 3,\; L^+ = 3,\; f(1) = 3$`,
        correctCategory: 'Continuous',
        explanation: String.raw`All 3 continuity conditions hold: $f(1)$ defined, limit exists, and both equal $3$.`,
      },
    ],
    workedSteps: [
      {
        label: String.raw`Row 1: $L^- = 4,\; L^+ = 4,\; f(2) = 9$ → Removable (Hole)`,
        content: String.raw`Because $L^- = L^+ = 4$, the two-sided limit $\lim_{x\to 2} f(x) = 4$ exists and is finite. However, $f(2) = 9 \neq 4$, so only the single point at $x = 2$ is displaced — a classic removable discontinuity (hole) that could be repaired by redefining $f(2)=4$.`,
      },
      {
        label: String.raw`Row 2: $L^- = -1,\; L^+ = 1,\; f(2)\text{ undefined}$ → Jump`,
        content: String.raw`Both one-sided limits are finite, but they disagree: $L^- = -1 \neq 1 = L^+$, so $\lim_{x\to 2} f(x)$ does not exist. A finite gap between the left and right branches (like $\frac{|x-2|}{x-2}$) defines a jump discontinuity.`,
      },
      {
        label: String.raw`Row 3: $L^- = -\infty,\; L^+ = +\infty$ → Infinite (VA)`,
        content: String.raw`Since the function grows without bound as $x \to c^-$ and $x \to c^+$ (at least one one-sided limit is $\pm\infty$), the graph has a vertical asymptote at $x = c$, which is an infinite discontinuity.`,
      },
      {
        label: String.raw`Row 4: $L^- = 3,\; L^+ = 3,\; f(1) = 3$ → Continuous`,
        content: String.raw`Check the 3-part definition of continuity at $x = 1$: (1) $f(1) = 3$ is defined; (2) $\lim_{x\to 1} f(x) = 3$ exists since $L^- = L^+ = 3$; (3) $\lim_{x\to 1} f(x) = f(1) = 3$. All three hold, so $f$ is continuous at $x = 1$.`,
      },
    ],
    takeaway: String.raw`Continuity at $x = c$ requires all three checks: $f(c)$ defined, $L^- = L^+$ finite, and $\lim_{x\to c}f(x) = f(c)$. Which check fails tells you the exact discontinuity type.`,
  },
  {
    id: 'elec-m1-3',
    moduleId: 'module-1',
    kind: 'step-builder',
    title: 'Negative-Infinity Radical Sign Builder',
    subtitle: 'Assemble the exact logic for $\\lim_{x \\to -\\infty} \\frac{\\sqrt{x^2 + 4x}}{4x + 1}$ mentally.',
    prompt: String.raw`Why does $\lim_{x \to -\infty} \frac{\sqrt{x^2 + 4x}}{4x + 1}$ equal $-\frac{1}{4}$ instead of $+\frac{1}{4}$? Click each correct step:`,
    slots: [
      {
        label: '1. Rewrite √(x²) when x < 0',
        options: [String.raw`$\sqrt{x^2} = x$`, String.raw`$\sqrt{x^2} = -x$`, String.raw`$\sqrt{x^2} = x^2$`],
        correctIndex: 1,
        wrongHint: 'Remember $\\sqrt{x^2} = |x|$. When $x < 0$ ($x \\to -\\infty$), $|x| = -x$!',
      },
      {
        label: '2. Factor x out of numerator & denominator',
        options: [
          String.raw`$\frac{-x\sqrt{1+4/x}}{x(4+1/x)}$`,
          String.raw`$\frac{x\sqrt{1+4/x}}{x(4+1/x)}$`,
          String.raw`$\frac{\sqrt{4/x}}{1/x}$`,
        ],
        correctIndex: 0,
        wrongHint: 'Keep the minus sign from $-x$ in the numerator!',
      },
      {
        label: '3. Take x → −∞ (so 1/x → 0)',
        options: [String.raw`$+\frac{1}{4}$`, String.raw`$-\frac{1}{4}$`, String.raw`$0$`],
        correctIndex: 1,
        wrongHint: 'Canceling $x$ leaves $\\frac{-\\sqrt{1+0}}{4+0} = -\\frac{1}{4}$.',
      },
    ],
    assembledLatex: String.raw`\lim_{x\to -\infty}\frac{\sqrt{x^2+4x}}{4x+1} = \lim_{x\to -\infty}\frac{-x\sqrt{1+4/x}}{x(4+1/x)} = -\frac{1}{4}`,
    summaryNote: 'Always test the sign of numerator and denominator at $x = -1000$ to sanity-check limits at $-\\infty$!',
    workedSteps: [
      {
        label: String.raw`Step 1: Factor $x^2$ inside the radical and apply $\sqrt{x^2} = |x|$`,
        content: String.raw`Factor the highest power $x^2$ out of the radical in the numerator: $$\sqrt{x^2 + 4x} = \sqrt{x^2\left(1 + \frac{4}{x}\right)} = |x|\sqrt{1 + \frac{4}{x}}.$$ Because $x \to -\infty$, we have $x < 0$, so $|x| = -x$ (a positive quantity!).`,
      },
      {
        label: String.raw`Step 2: Factor $x$ out of the denominator and cancel`,
        content: String.raw`Rewrite the denominator as $4x + 1 = x\left(4 + \frac{1}{x}\right)$, then cancel the common factor $x \neq 0$: $$\frac{\sqrt{x^2 + 4x}}{4x + 1} = \frac{-x\sqrt{1 + 4/x}}{x(4 + 1/x)} = \frac{-\sqrt{1 + 4/x}}{4 + 1/x}.$$`,
      },
      {
        label: String.raw`Step 3: Evaluate the limit as $x \to -\infty$`,
        content: String.raw`As $x \to -\infty$, both $\frac{4}{x} \to 0$ and $\frac{1}{x} \to 0$: $$\lim_{x\to -\infty}\frac{-\sqrt{1 + 4/x}}{4 + 1/x} = \frac{-\sqrt{1 + 0}}{4 + 0} = -\frac{1}{4}.$$`,
      },
      {
        label: 'Step 4: Sign sanity check',
        content: String.raw`At $x = -1000$, the numerator $\sqrt{(-1000)^2 - 4000} > 0$ is positive while the denominator $4(-1000)+1 = -3999 < 0$ is negative. A positive divided by a negative MUST be negative, confirming $-\frac{1}{4}$!`,
      },
    ],
    takeaway: String.raw`Whenever $x \to -\infty$ and an even root pulls out $x$, remember $\sqrt{x^2} = |x| = -x$ for $x < 0$. That single minus sign creates a second horizontal asymptote $y = -\frac{1}{4}$ distinct from $y = +\frac{1}{4}$ as $x \to +\infty$.`,
  },
  {
    id: 'elec-m1-4',
    moduleId: 'module-1',
    kind: 'rapid-choice',
    title: 'Instant End-Behavior Check',
    subtitle: 'Compare degrees mentally—no calculator needed.',
    prompt: String.raw`What is $\lim_{x \to \infty} \frac{x^4 - x^2 + 1}{x^5 + x^3 - x}$?`,
    choices: ['$1$', '$0$', '$\\infty$', '$-1$'],
    correctIndex: 1,
    explanation: String.raw`Denominator degree ($5$) is strictly greater than numerator degree ($4$), so the ratio shrinks to $0$.`,
    workedSteps: [
      {
        label: 'Step 1: Identify the highest power of $x$ in numerator and denominator',
        content: String.raw`The numerator $x^4 - x^2 + 1$ has degree $4$ (dominant term $x^4$), while the denominator $x^5 + x^3 - x$ has degree $5$ (dominant term $x^5$).`,
      },
      {
        label: String.raw`Step 2: Divide numerator and denominator by the highest power $x^5$`,
        content: String.raw`$$\lim_{x\to\infty}\frac{x^4 - x^2 + 1}{x^5 + x^3 - x} = \lim_{x\to\infty}\frac{\frac{1}{x} - \frac{1}{x^3} + \frac{1}{x^5}}{1 + \frac{1}{x^2} - \frac{1}{x^4}}.$$`,
      },
      {
        label: String.raw`Step 3: Take $x \to \infty$ using $\lim_{x\to\infty}\frac{1}{x^k} = 0$ for $k > 0$`,
        content: String.raw`Every reciprocal power vanishes, leaving $$\frac{0 - 0 + 0}{1 + 0 - 0} = \frac{0}{1} = 0.$$`,
      },
    ],
    takeaway: String.raw`End-behavior shortcut for rational functions as $x \to \pm\infty$: bottom-heavy ($\deg(\text{num}) < \deg(\text{den})$) always approaches $0$; equal degrees approach the ratio of leading coefficients.`,
  },
  {
    id: 'elec-m1-5',
    moduleId: 'module-1',
    kind: 'rapid-choice',
    title: 'Mental Symmetric Difference Quotient',
    subtitle: 'Read the two neighbors around $t = 2$ right from the table.',
    prompt: String.raw`Estimate $s'(2)$ using the symmetric difference quotient on $[1, 3]$:`,
    table: {
      headers: ['$t$ (s)', '0', '1', '2', '3', '4'],
      rows: [['$s$ (ft)', '0', '10', '32', '70', '119']],
    },
    choices: ['$38\\text{ ft/s}$', '$30\\text{ ft/s}$', '$22\\text{ ft/s}$', '$60\\text{ ft/s}$'],
    correctIndex: 1,
    explanation: String.raw`Symmetric difference quotient on $[1, 3]$: $\frac{s(3)-s(1)}{3-1} = \frac{70-10}{2} = 30\text{ ft/s}$.`,
    workedSteps: [
      {
        label: 'Step 1: Set up the symmetric difference quotient around $t = 2$',
        content: String.raw`To approximate an instantaneous rate $s'(2)$ from a table using the symmetric interval $[1, 3]$ centered at $t = 2$, compute the average rate of change: $$s'(2) \approx \frac{s(3) - s(1)}{3 - 1}.$$`,
      },
      {
        label: 'Step 2: Read the table entries and substitute',
        content: String.raw`From the table, $s(3) = 70\text{ ft}$ and $s(1) = 10\text{ ft}$. Substituting gives: $$\frac{70 - 10}{3 - 1} = \frac{60}{2}.$$`,
      },
      {
        label: 'Step 3: Simplify and attach units',
        content: String.raw`Dividing gives $30$, with units of $\frac{\text{ft}}{\text{s}}$, so $s'(2) \approx 30\text{ ft/s}$. (Notice that $22$ and $38$ are the left- and right-sided slopes on $[1,2]$ and $[2,3]$, whose average is also $\frac{22+38}{2} = 30$.)`,
      },
    ],
    takeaway: String.raw`On AP Calculus FRQs, always write the difference quotient $\frac{s(3)-s(1)}{3-1}$ explicitly before simplifying—and never divide by $1$ when the interval width is $3 - 1 = 2$!`,
  },

  // =========================================================================
  // UNIT 2: DIFFERENTIATION RULES & TECHNIQUES (5 Electronic Drills)
  // =========================================================================
  {
    id: 'elec-m2-1',
    moduleId: 'module-2',
    kind: 'classify',
    title: 'Differentiation Rule Picker',
    subtitle: 'Tap the primary rule needed to differentiate each expression cleanly.',
    categories: ['Power / Log Simplify', 'Chain Rule', 'Implicit Diff', 'Logarithmic Diff'],
    rows: [
      {
        id: 'r1',
        expression: String.raw`$y = x^{\cos x}$`,
        correctCategory: 'Logarithmic Diff',
        explanation: String.raw`Variable $x$ appears in BOTH base and exponent $\implies$ take $\ln y = \cos x\ln x$ first!`,
      },
      {
        id: 'r2',
        expression: String.raw`$x^3 + x^2 y + 4y^2 = 6$`,
        correctCategory: 'Implicit Diff',
        explanation: String.raw`$y$ is entangled implicitly; differentiate w.r.t. $x$ and attach $\frac{dy}{dx}$ to $y$-terms.`,
      },
      {
        id: 'r3',
        expression: String.raw`$y = \ln(x^2 e^x)$`,
        correctCategory: 'Power / Log Simplify',
        explanation: String.raw`Expand first to $2\ln x + x$, then differentiate effortlessly to $\frac{2}{x} + 1$!`,
      },
      {
        id: 'r4',
        expression: String.raw`$y = \arcsin(e^x)$`,
        correctCategory: 'Chain Rule',
        explanation: String.raw`Outer $\arcsin(u)$, inner $u = e^x$: $\frac{e^x}{\sqrt{1 - e^{2x}}}$.`,
      },
    ],
    workedSteps: [
      {
        label: String.raw`Row 1: $y = x^{\cos x}$ → Logarithmic Diff`,
        content: String.raw`The variable $x$ sits in BOTH the base and the exponent, so neither Power Rule nor Exponential Rule applies directly. Take $\ln$ of both sides and differentiate implicitly: $$\ln y = \cos x\ln x \implies \frac{1}{y}\frac{dy}{dx} = (-\sin x)\ln x + \frac{\cos x}{x} \implies y' = x^{\cos x}\left(\frac{\cos x}{x} - \sin x\ln x\right).$$`,
      },
      {
        label: String.raw`Row 2: $x^3 + x^2 y + 4y^2 = 6$ → Implicit Diff`,
        content: String.raw`$y$ cannot be easily isolated as $y(x)$ because of the $x^2 y$ and $4y^2$ terms. Differentiate every term w.r.t. $x$ using the Product Rule on $x^2 y$ and Chain Rule on $y$: $$3x^2 + \left(2xy + x^2\frac{dy}{dx}\right) + 8y\frac{dy}{dx} = 0 \implies \frac{dy}{dx} = -\frac{3x^2 + 2xy}{x^2 + 8y}.$$`,
      },
      {
        label: String.raw`Row 3: $y = \ln(x^2 e^x)$ → Power / Log Simplify`,
        content: String.raw`Before differentiating, apply log properties $\ln(AB) = \ln A + \ln B$ and $\ln(e^x) = x$: $$y = \ln(x^2) + \ln(e^x) = 2\ln x + x \implies y' = \frac{2}{x} + 1.$$ Simplifying first completely avoids a messy Chain + Product Rule!`,
      },
      {
        label: String.raw`Row 4: $y = \arcsin(e^x)$ → Chain Rule`,
        content: String.raw`This is a clean composite function $f(u) = \arcsin(u)$ with inner function $u = e^x$. Apply $\frac{d}{dx}[\arcsin u] = \frac{u'}{\sqrt{1 - u^2}}$: $$y' = \frac{e^x}{\sqrt{1 - (e^x)^2}} = \frac{e^x}{\sqrt{1 - e^{2x}}}.$$`,
      },
    ],
    takeaway: String.raw`Pause 3 seconds before differentiating: simplify logs/powers first, reserve Logarithmic Differentiation for $f(x)^{g(x)}$, use Implicit Differentiation when $y$ is entangled, and Chain Rule for nested functions.`,
  },
  {
    id: 'elec-m2-2',
    moduleId: 'module-2',
    kind: 'step-builder',
    title: 'Electronic Table Chain-Rule Builder',
    subtitle: 'Click each lookup value straight from the table—zero scratch paper needed.',
    prompt: String.raw`Given $H(x) = g(f(x))$, assemble $H'(1)$ using the table below:`,
    table: {
      headers: ['$x$', '$f(x)$', '$g(x)$', "$f'(x)$", "$g'(x)$"],
      rows: [
        ['1', '3', '2', '4', '6'],
        ['2', '1', '8', '5', '7'],
        ['3', '7', '2', '7', '9'],
      ],
    },
    slots: [
      {
        label: '1. Chain Rule Formula',
        options: [String.raw`$g'(f(1))\cdot f'(1)$`, String.raw`$g'(1)\cdot f'(1)$`, String.raw`$f'(g(1))\cdot g'(1)$`],
        correctIndex: 0,
        wrongHint: 'Outer is $g$, inner is $f$: differentiate outer at $f(1)$, then multiply by $f\'(1)$.',
      },
      {
        label: '2. Look up inner value f(1)',
        options: ['$2$', '$3$', '$4$'],
        correctIndex: 1,
        wrongHint: 'In row $x=1$, read column $f(x)$: $f(1) = 3$.',
      },
      {
        label: "3. Multiply g'(3) · f'(1)",
        options: ['$9 \\cdot 4 = 36$', '$6 \\cdot 4 = 24$', '$5 \\cdot 6 = 30$'],
        correctIndex: 0,
        wrongHint: 'Row $x=3$ gives $g\'(3)=9$; row $x=1$ gives $f\'(1)=4$. $9 \\times 4 = 36$!',
      },
    ],
    assembledLatex: String.raw`H'(1) = g'(f(1))\cdot f'(1) = g'(3)\cdot 4 = 9\cdot 4 = 36`,
    summaryNote: 'Always look up the inner function value FIRST before reading the outer derivative row!',
    workedSteps: [
      {
        label: 'Step 1: Write the Chain Rule for $H(x) = g(f(x))$ at $x = 1$',
        content: String.raw`Here $g$ is the outer function and $f$ is the inner function, so $$H'(x) = g'(f(x))\cdot f'(x) \implies H'(1) = g'(f(1))\cdot f'(1).$$`,
      },
      {
        label: 'Step 2: Look up $f(1)$ and $f\'(1)$ from the $x = 1$ row',
        content: String.raw`Reading across row $x = 1$: $f(1) = 3$ and $f'(1) = 4$. Substitute $f(1) = 3$ inside $g'(\cdot)$: $$H'(1) = g'(3)\cdot 4.$$`,
      },
      {
        label: 'Step 3: Look up $g\'(3)$ from the $x = 3$ row and multiply',
        content: String.raw`Jump to row $x = 3$ and read column $g'(x)$ to find $g'(3) = 9$. Multiply: $$H'(1) = 9 \cdot 4 = 36.$$`,
      },
    ],
    takeaway: String.raw`The #1 trap on table Chain Rule problems is reading $g'(1) = 6$ instead of jumping to row $x = f(1) = 3$ to read $g'(3) = 9$!`,
  },
  {
    id: 'elec-m2-3',
    moduleId: 'module-2',
    kind: 'classify',
    title: 'Continuity vs. Differentiability Detector',
    subtitle: 'Classify each feature at $x = c$ with a single click.',
    categories: ['Cont. & Diff.', 'Cont., NOT Diff.', 'Neither Cont. nor Diff.'],
    rows: [
      {
        id: 'r1',
        expression: String.raw`Sharp corner ($f'_-(1)=-1 \neq f'_+(1)=0$)`,
        correctCategory: 'Cont., NOT Diff.',
        explanation: 'Branches meet seamlessly (continuous), but slopes jump abruptly.',
      },
      {
        id: 'r2',
        expression: String.raw`Vertical tangent ($y = x^{1/3}$ at $x = 0$)`,
        correctCategory: 'Cont., NOT Diff.',
        explanation: 'Continuous everywhere, but slope blows up to $+\\infty$ at $x=0$.',
      },
      {
        id: 'r3',
        expression: String.raw`Removable hole ($L^- = L^+ \neq f(c)$)`,
        correctCategory: 'Neither Cont. nor Diff.',
        explanation: 'Discontinuity immediately destroys differentiability.',
      },
      {
        id: 'r4',
        expression: String.raw`Smooth polynomial $x^3 - 3x + 1$ at $x = 1$`,
        correctCategory: 'Cont. & Diff.',
        explanation: 'Every polynomial is continuous and differentiable for all real $x$.',
      },
    ],
    workedSteps: [
      {
        label: String.raw`Row 1: Sharp corner ($f'_-(1)=-1 \neq f'_+(1)=0$) → Cont., NOT Diff.`,
        content: String.raw`The two pieces connect at $x = 1$ (so $\lim_{x\to 1}f(x) = f(1)$, continuous), but the one-sided derivatives disagree: $f'_-(1) = -1 \neq 0 = f'_+(1)$. Therefore $f'(1)$ does not exist.`,
      },
      {
        label: String.raw`Row 2: Vertical tangent ($y = x^{1/3}$ at $x = 0$) → Cont., NOT Diff.`,
        content: String.raw`$y = x^{1/3}$ is defined and continuous at $x = 0$ ($\lim_{x\to 0} x^{1/3} = 0$). However, its derivative is $$y' = \frac{1}{3}x^{-2/3} = \frac{1}{3\sqrt[3]{x^2}} \to +\infty \text{ as } x \to 0,$$ so no finite tangent slope exists at $x = 0$.`,
      },
      {
        label: String.raw`Row 3: Removable hole ($L^- = L^+ \neq f(c)$) → Neither Cont. nor Diff.`,
        content: String.raw`Since $\lim_{x\to c}f(x) \neq f(c)$, $f$ is discontinuous at $x = c$. By the contrapositive of "differentiable $\implies$ continuous", any point that fails continuity automatically fails differentiability.`,
      },
      {
        label: String.raw`Row 4: Smooth polynomial $x^3 - 3x + 1$ at $x = 1$ → Cont. & Diff.`,
        content: String.raw`Polynomials are continuous everywhere and have a finite polynomial derivative everywhere: $f'(x) = 3x^2 - 3 \implies f'(1) = 3(1)^2 - 3 = 0$, which is finite and well-defined.`,
      },
    ],
    takeaway: String.raw`Differentiability $\implies$ Continuity, NEVER the reverse! A function can be continuous yet fail to be differentiable at a corner, cusp, or vertical tangent.`,
  },
  {
    id: 'elec-m2-4',
    moduleId: 'module-2',
    kind: 'rapid-choice',
    title: 'Exponential Base-2 Trap Check',
    subtitle: 'Spot the missing $\\ln 2$ factor immediately.',
    prompt: String.raw`What is $\frac{d}{dt}\left(2^{-t^2}\right)$?`,
    choices: [
      String.raw`$-2t \cdot 2^{-t^2}$`,
      String.raw`$(-2t\ln 2)\,2^{-t^2}$`,
      String.raw`$-t^2 \cdot 2^{-t^2 - 1}$`,
      String.raw`$(\ln 2)\,2^{-t^2}$`,
    ],
    correctIndex: 1,
    explanation: String.raw`Use $\frac{d}{dt}(a^u) = (\ln a)\,a^u u'$ with $a = 2$ and $u = -t^2 \implies u' = -2t$.`,
    workedSteps: [
      {
        label: 'Step 1: Recall the general exponential Chain Rule formula',
        content: String.raw`For any constant base $a > 0$ and inner exponent $u(t)$: $$\frac{d}{dt}\left(a^{u(t)}\right) = (\ln a)\,a^{u(t)}\cdot u'(t).$$ Here $a = 2$ and $u(t) = -t^2$.`,
      },
      {
        label: 'Step 2: Differentiate the inner exponent $u(t) = -t^2$',
        content: String.raw`Using the Power Rule, $$u'(t) = \frac{d}{dt}\left(-t^2\right) = -2t.$$`,
      },
      {
        label: 'Step 3: Combine all factors and check against the distractors',
        content: String.raw`Substitute $a = 2$, $u = -t^2$, and $u' = -2t$: $$\frac{d}{dt}\left(2^{-t^2}\right) = (\ln 2)\,2^{-t^2}(-2t) = (-2t\ln 2)\,2^{-t^2}.$$ (Notice the Power Rule trap $-t^2\cdot 2^{-t^2-1}$ is wrong because the variable is in the exponent, not the base!)`,
      },
    ],
    takeaway: String.raw`For any base $a \neq e$, ALWAYS multiply by $\ln a$ AND by the derivative of the exponent $u'(t)$. (When $a = e$, $\ln e = 1$ simply hides that factor.)`,
  },
  {
    id: 'elec-m2-5',
    moduleId: 'module-2',
    kind: 'rapid-choice',
    title: 'Quick Quotient Simplification Recognition',
    subtitle: 'Recognize the Pythagorean identity shortcut.',
    prompt: String.raw`When differentiating $y = \frac{\sin x}{1 + \cos x}$, the Quotient Rule numerator $\cos x(1 + \cos x) + \sin^2 x$ simplifies to:`,
    choices: [
      String.raw`$1 + \cos x$, giving $y' = \frac{1}{1 + \cos x}$`,
      String.raw`$\cos x$, giving $y' = \frac{\cos x}{(1 + \cos x)^2}$`,
      String.raw`$1 - \cos x$, giving $y' = \frac{1}{1 - \cos x}$`,
      String.raw`$2\cos x$, giving $y' = \frac{2\cos x}{(1+\cos x)^2}$`,
    ],
    correctIndex: 0,
    explanation: String.raw`$\cos x + \cos^2 x + \sin^2 x = \cos x + 1$, which cancels one factor of $(1+\cos x)$ in the denominator!`,
    workedSteps: [
      {
        label: String.raw`Step 1: Set up the Quotient Rule for $y = \frac{\sin x}{1 + \cos x}$`,
        content: String.raw`With $u = \sin x$ ($u' = \cos x$) and $v = 1 + \cos x$ ($v' = -\sin x$): $$y' = \frac{(1 + \cos x)(\cos x) - (\sin x)(-\sin x)}{(1 + \cos x)^2} = \frac{\cos x(1 + \cos x) + \sin^2 x}{(1 + \cos x)^2}.$$`,
      },
      {
        label: String.raw`Step 2: Expand the numerator and apply $\cos^2 x + \sin^2 x = 1$`,
        content: String.raw`Distribute $\cos x$ in the numerator: $$\cos x + \cos^2 x + \sin^2 x = \cos x + (\cos^2 x + \sin^2 x) = \cos x + 1 = 1 + \cos x.$$`,
      },
      {
        label: 'Step 3: Cancel a common factor of $(1 + \cos x)$ with the denominator',
        content: String.raw`$$y' = \frac{1 + \cos x}{(1 + \cos x)^2} = \frac{1}{1 + \cos x}.$$`,
      },
    ],
    takeaway: String.raw`In trig Quotient Rule problems, always expand the numerator and hunt for $\sin^2 x + \cos^2 x = 1$ — it almost always produces a factor that cancels part of the denominator!`,
  },

  // =========================================================================
  // UNIT 3: MOTION & RELATED RATES (5 Electronic Drills)
  // =========================================================================
  {
    id: 'elec-m3-1',
    moduleId: 'module-3',
    kind: 'classify',
    title: 'Speeding Up vs. Slowing Down Sign Clicker',
    subtitle: 'Compare the signs of velocity $v(t)$ and acceleration $a(t)$ mentally.',
    categories: ['Speeding Up', 'Slowing Down', 'Instantaneously at Rest'],
    rows: [
      {
        id: 'r1',
        expression: String.raw`$v(3) = -9\text{ m/s},\quad a(3) = -6\text{ m/s}^2$`,
        correctCategory: 'Speeding Up',
        explanation: 'Both $v$ and $a$ are NEGATIVE (same sign) $\\implies$ speeding up in the negative direction!',
      },
      {
        id: 'r2',
        expression: String.raw`$v(1) = +15\text{ m/s},\quad a(1) = -18\text{ m/s}^2$`,
        correctCategory: 'Slowing Down',
        explanation: '$v > 0$ and $a < 0$ (opposite signs) $\\implies$ slowing down.',
      },
      {
        id: 'r3',
        expression: String.raw`$v(5) = -9\text{ m/s},\quad a(5) = +6\text{ m/s}^2$`,
        correctCategory: 'Slowing Down',
        explanation: '$v < 0$ and $a > 0$ (opposite signs) $\\implies$ slowing down.',
      },
      {
        id: 'r4',
        expression: String.raw`$v(2) = 0\text{ m/s},\quad a(2) = -12\text{ m/s}^2$`,
        correctCategory: 'Instantaneously at Rest',
        explanation: 'Whenever $v(t) = 0$, the particle is instantaneously at rest (changing direction here).',
      },
    ],
    workedSteps: [
      {
        label: String.raw`Row 1: $v(3) = -9\text{ m/s},\; a(3) = -6\text{ m/s}^2$ → Speeding Up`,
        content: String.raw`Since speed is $|v(t)|$, compare the signs of $v$ and $a$: $v(3) < 0$ and $a(3) < 0$ (same sign, so $v(3)\cdot a(3) = (-9)(-6) = +54 > 0$). Velocity is becoming more negative, meaning speed $|v|$ is increasing — the particle is speeding up in the negative direction.`,
      },
      {
        label: String.raw`Row 2: $v(1) = +15\text{ m/s},\; a(1) = -18\text{ m/s}^2$ → Slowing Down`,
        content: String.raw`Here $v(1) > 0$ while $a(1) < 0$ (opposite signs, $v\cdot a = -270 < 0$). Because acceleration opposes the direction of motion, the speed $|v|$ is decreasing — the particle is slowing down.`,
      },
      {
        label: String.raw`Row 3: $v(5) = -9\text{ m/s},\; a(5) = +6\text{ m/s}^2$ → Slowing Down`,
        content: String.raw`Here $v(5) < 0$ while $a(5) > 0$ (opposite signs, $v\cdot a = -54 < 0$). Velocity is becoming less negative (closer to $0$), so speed $|v|$ is decreasing — the particle is slowing down.`,
      },
      {
        label: String.raw`Row 4: $v(2) = 0\text{ m/s},\; a(2) = -12\text{ m/s}^2$ → Instantaneously at Rest`,
        content: String.raw`Whenever $v(t) = 0$, the particle's instantaneous velocity and speed are zero, so it is instantaneously at rest. Because $a(2) = -12 \neq 0$, velocity crosses $0$ from $+$ to $-$ at $t = 2$, so it is reversing direction.`,
      },
    ],
    takeaway: String.raw`Never say "speeding up because $a(t) > 0$"! Speeding up means $v(t)$ and $a(t)$ have the SAME sign ($v\cdot a > 0$); slowing down means OPPOSITE signs ($v\cdot a < 0$).`,
  },
  {
    id: 'elec-m3-2',
    moduleId: 'module-3',
    kind: 'step-builder',
    title: 'Related Rates Blueprint: Two Moving Ships',
    subtitle: 'Build the exact signs and derivative equation for Packet #21 without touching paper.',
    prompt: String.raw`Ship A starts $150\text{ km}$ west of Ship B and travels **east** at $35\text{ km/h}$. Ship B travels **north** at $25\text{ km/h}$. At 4:00 PM ($t=4$), assemble the related rates setup:`,
    slots: [
      {
        label: '1. Sign of dx/dt (horizontal gap x shrinking)',
        options: [String.raw`$\frac{dx}{dt} = +35$`, String.raw`$\frac{dx}{dt} = -35$`, String.raw`$\frac{dx}{dt} = 0$`],
        correctIndex: 1,
        wrongHint: 'Ship A is moving TOWARD the north-south axis, so horizontal gap $x = 150 - 35t$ is decreasing!',
      },
      {
        label: '2. Relate D, x, y & differentiate w.r.t. t',
        options: [
          String.raw`$D\frac{dD}{dt} = x\frac{dx}{dt} + y\frac{dy}{dt}$`,
          String.raw`$\frac{dD}{dt} = \frac{dx}{dt} + \frac{dy}{dt}$`,
          String.raw`$D^2\frac{dD}{dt} = x^2\frac{dx}{dt} + y^2\frac{dy}{dt}$`,
        ],
        correctIndex: 0,
        wrongHint: 'Differentiating $D^2 = x^2 + y^2$ gives $2D\\,D\' = 2x\\,x\' + 2y\\,y\'$, then divide by $2$.',
      },
      {
        label: '3. Snapshot values at 4:00 PM (t = 4)',
        options: [
          String.raw`$x = 10,\; y = 100$`,
          String.raw`$x = 140,\; y = 100$`,
          String.raw`$x = 150,\; y = 25$`,
        ],
        correctIndex: 0,
        wrongHint: 'After 4 hours, Ship A covered $35(4)=140\\text{ km}$, leaving $x = 150 - 140 = 10\\text{ km}$.',
      },
    ],
    assembledLatex: String.raw`\frac{dD}{dt} = \frac{10(-35) + 100(25)}{\sqrt{10^2 + 100^2}} = \frac{2150}{\sqrt{10100}} \approx 21.39\text{ km/h}`,
    summaryNote: 'Notice how the built-in Electronic Calculator can compute $2150 / \\sqrt{10100}$ in 2 seconds!',
    workedSteps: [
      {
        label: 'Step 1: Define leg variables and assign signs to their rates',
        content: String.raw`Place the origin at Ship B's noon starting point. Let $x(t) = 150 - 35t$ be the east-west gap and $y(t) = 25t$ be the north-south gap. Because $x$ is shrinking while $y$ is growing, $$\frac{dx}{dt} = -35\text{ km/h}, \qquad \frac{dy}{dt} = +25\text{ km/h}.$$`,
      },
      {
        label: String.raw`Step 2: Relate $D, x, y$ with Pythagoras and differentiate w.r.t. $t$`,
        content: String.raw`The ships form a right triangle with hypotenuse $D$: $$D^2 = x^2 + y^2 \implies 2D\frac{dD}{dt} = 2x\frac{dx}{dt} + 2y\frac{dy}{dt} \implies D\frac{dD}{dt} = x\frac{dx}{dt} + y\frac{dy}{dt}.$$`,
      },
      {
        label: 'Step 3: Compute the snapshot coordinates at 4:00 PM ($t = 4$)',
        content: String.raw`After $t = 4\text{ h}$: $$x = 150 - 35(4) = 10\text{ km}, \quad y = 25(4) = 100\text{ km}, \quad D = \sqrt{10^2 + 100^2} = \sqrt{10{,}100} = 10\sqrt{101}\text{ km}.$$`,
      },
      {
        label: String.raw`Step 4: Substitute snapshot values and solve for $\frac{dD}{dt}$`,
        content: String.raw`$$\frac{dD}{dt} = \frac{x\frac{dx}{dt} + y\frac{dy}{dt}}{D} = \frac{10(-35) + 100(25)}{\sqrt{10{,}100}} = \frac{-350 + 2500}{\sqrt{10{,}100}} = \frac{2150}{\sqrt{10{,}100}} \approx 21.39\text{ km/h}.$$`,
      },
    ],
    takeaway: String.raw`Always draw the right triangle at time $t$ (NOT $t = 0$) and double-check whether each leg is lengthening ($+$ rate) or shrinking ($-$ rate) before plugging numbers in!`,
  },
  {
    id: 'elec-m3-3',
    moduleId: 'module-3',
    kind: 'classify',
    title: 'Related Rates Geometry Matcher',
    subtitle: 'Match each classic scenario to the exact geometric relation you differentiate.',
    categories: ['Pythagorean Theorem', 'Similar Triangles', 'Sphere Surface Area', 'Cone Volume'],
    rows: [
      {
        id: 'r1',
        expression: 'Person walking away from a 15-ft streetlight (shadow length)',
        correctCategory: 'Similar Triangles',
        explanation: String.raw`$\frac{s}{6} = \frac{x+s}{15} \implies s = \frac{2}{3}x$ (independent of distance $x$!).`,
      },
      {
        id: 'r2',
        expression: 'Snowball melting so surface area decreases at $1\\text{ cm}^2/\\text{min}$',
        correctCategory: 'Sphere Surface Area',
        explanation: String.raw`$S = \pi D^2 \implies \frac{dS}{dt} = 2\pi D\frac{dD}{dt}$.`,
      },
      {
        id: 'r3',
        expression: 'Ladder sliding down a vertical wall / two ships at right angles',
        correctCategory: 'Pythagorean Theorem',
        explanation: String.raw`$x^2 + y^2 = L^2$ (constant $L \implies L' = 0$) or $x^2 + y^2 = D^2$.`,
      },
      {
        id: 'r4',
        expression: 'Water draining from an inverted conical tank',
        correctCategory: 'Cone Volume',
        explanation: String.raw`$V = \frac{1}{3}\pi r^2 h$ (use similar triangles to eliminate $r$ in terms of $h$ first!).`,
      },
    ],
    workedSteps: [
      {
        label: 'Row 1: Streetlight & shadow length → Similar Triangles',
        content: String.raw`The 15-ft pole and the person (e.g., height $6\text{ ft}$) form two nested right triangles sharing the ground angle at the tip of the shadow: $$\frac{s}{6} = \frac{x + s}{15} \implies 15s = 6x + 6s \implies s = \frac{2}{3}x \implies \frac{ds}{dt} = \frac{2}{3}\frac{dx}{dt}.$$`,
      },
      {
        label: 'Row 2: Melting snowball surface area → Sphere Surface Area',
        content: String.raw`Surface area of a sphere is $S = 4\pi r^2 = \pi D^2$ (since $r = D/2$). Differentiating w.r.t. $t$ relates $\frac{dS}{dt} = -1$ directly to $\frac{dD}{dt}$: $$\frac{dS}{dt} = 2\pi D\frac{dD}{dt} \implies \frac{dD}{dt} = \frac{-1}{2\pi D}.$$`,
      },
      {
        label: 'Row 3: Sliding ladder or orthogonal ships → Pythagorean Theorem',
        content: String.raw`Perpendicular legs $x, y$ and hypotenuse $L$ (or $D$) satisfy $x^2 + y^2 = L^2$. Differentiating w.r.t. $t$ gives $x\frac{dx}{dt} + y\frac{dy}{dt} = L\frac{dL}{dt}$ (with $\frac{dL}{dt} = 0$ for a rigid ladder).`,
      },
      {
        label: 'Row 4: Draining inverted conical tank → Cone Volume',
        content: String.raw`Water inside a cone forms a smaller similar cone of volume $V = \frac{1}{3}\pi r^2 h$. Use the constant tank ratio $\frac{r}{h} = \frac{R}{H}$ to rewrite $V$ in terms of $h$ alone BEFORE differentiating: $V = \frac{\pi R^2}{3H^2}h^3 \implies \frac{dV}{dt} = \frac{\pi R^2}{H^2}h^2\frac{dh}{dt}$.`,
      },
    ],
    takeaway: String.raw`Step 1 of every Related Rates problem is picking the right static geometric equation linking the given rate's variable to the target rate's variable — eliminate extra variables (like $r$ in a cone) BEFORE differentiating!`,
  },
  {
    id: 'elec-m3-4',
    moduleId: 'module-3',
    kind: 'rapid-choice',
    title: 'Golden Rule of Related Rates Substitution',
    subtitle: 'Avoid the #1 mistake on related rates exams.',
    prompt: 'When solving a Related Rates problem, which quantity MAY be plugged in **before** differentiating with respect to $t$?',
    choices: [
      'The snapshot radius $D = 10\\text{ cm}$ of a melting snowball',
      'The fixed height $15\\text{ ft}$ of a streetlight pole',
      'The person’s distance $x = 40\\text{ ft}$ from the pole',
      'The time $t = 4$ hours after noon',
    ],
    correctIndex: 1,
    explanation: 'ONLY true geometric constants (like a rigid 15-ft pole or a 20-ft ladder) can be substituted before differentiating. Every changing variable must stay a symbol until AFTER taking $\\frac{d}{dt}$!',
    workedSteps: [
      {
        label: 'Step 1: Distinguish true constants from changing variables',
        content: String.raw`If a quantity changes with time $t$ (its derivative w.r.t. $t$ is nonzero), substituting a numerical snapshot BEFORE differentiating treats it as constant and falsely forces its derivative to $0$!`,
      },
      {
        label: 'Step 2: Test each option for time-dependence',
        content: String.raw`The snowball diameter $D(t)$ shrinks as it melts ($\frac{dD}{dt} \neq 0$), the person's distance $x(t)$ grows as they walk ($\frac{dx}{dt} \neq 0$), and time $t$ is the independent variable itself. Only the rigid $15\text{-ft}$ pole stays $15\text{ ft}$ for ALL $t$ ($\frac{d}{dt}(15) = 0$).`,
      },
      {
        label: 'Step 3: Conclude the safe substitution rule',
        content: String.raw`Substitute ONLY true geometric constants (like the $15\text{-ft}$ pole height) before taking $\frac{d}{dt}$; freeze all snapshot values ($D = 10$, $x = 40$, $t = 4$) strictly AFTER differentiating.`,
      },
    ],
    takeaway: String.raw`Mantra: "Constants before calculus, snapshots after calculus!" If you plug in a changing quantity too early, you'll get $0 = 0$ or lose the exact rate you're solving for.`,
  },
  {
    id: 'elec-m3-5',
    moduleId: 'module-3',
    kind: 'rapid-choice',
    title: 'Projectile Symmetry Shortcut',
    subtitle: 'Answer mentally using vertical launch symmetry.',
    prompt: String.raw`A projectile launched straight upward from the ground at $+58\text{ m/s}$ ($H(t) = 58t - 0.83t^2$) returns to the ground at $t \approx 69.88\text{ s}$. What is its **impact velocity**?`,
    choices: ['$0\\text{ m/s}$', '$+58\\text{ m/s}$', '$-58\\text{ m/s}$', '$-29\\text{ m/s}$'],
    correctIndex: 2,
    explanation: 'With constant gravity and no air resistance, impact speed equals launch speed with reversed direction: $-58\\text{ m/s}$!',
    workedSteps: [
      {
        label: 'Step 1: Find the exact impact time when $H(t) = 0$',
        content: String.raw`Factor the height function $H(t) = 58t - 0.83t^2 = t(58 - 0.83t) = 0$. The launch is at $t = 0$, and ground impact occurs at $$t_{\text{impact}} = \frac{58}{0.83} \approx 69.88\text{ s}.$$`,
      },
      {
        label: 'Step 2: Differentiate $H(t)$ to get velocity $v(t)$',
        content: String.raw`$$v(t) = H'(t) = 58 - 2(0.83)t = 58 - 1.66t.$$`,
      },
      {
        label: String.raw`Step 3: Evaluate $v(t_{\text{impact}})$ exactly`,
        content: String.raw`Substitute $t_{\text{impact}} = \frac{58}{0.83}$ into $v(t)$: $$v\left(\frac{58}{0.83}\right) = 58 - 2(0.83)\left(\frac{58}{0.83}\right) = 58 - 116 = -58\text{ m/s}.$$ The negative sign confirms downward motion at impact, with speed equal to launch speed $58\text{ m/s}$.`,
      },
    ],
    takeaway: String.raw`For ANY quadratic height $H(t) = v_0 t - c t^2$ launched from and returning to height $0$, symmetry guarantees $v(t_{\text{impact}}) = -v_0$ — regardless of the planet's gravity $c$!`,
  },

  // =========================================================================
  // UNIT 4: CURVE SKETCHING, EXTREMA & MVT (5 Electronic Drills)
  // =========================================================================
  {
    id: 'elec-m4-1',
    moduleId: 'module-4',
    kind: 'classify',
    title: "Reading the Graph of f'(x) Instantly",
    subtitle: 'You are looking at the graph of $f\'(x)$ (NOT $f$). Tap what each feature tells you about $f(x)$.',
    categories: ['f Local Max', 'f Local Min', 'f Inflection Point', 'f Concave Up'],
    rows: [
      {
        id: 'r1',
        expression: String.raw`$f'$ crosses the $x$-axis from $+$ to $-$`,
        correctCategory: 'f Local Max',
        explanation: String.raw`$f$ switches from increasing ($f'>0$) to decreasing ($f'<0$) $\implies$ local max.`,
      },
      {
        id: 'r2',
        expression: String.raw`$f'$ crosses the $x$-axis from $-$ to $+$`,
        correctCategory: 'f Local Min',
        explanation: String.raw`$f$ switches from decreasing to increasing $\implies$ local min.`,
      },
      {
        id: 'r3',
        expression: String.raw`$f'$ is rising (increasing) on $(a, b)$`,
        correctCategory: 'f Concave Up',
        explanation: String.raw`$f'$ rising means $f'' > 0$, so $f$ is concave up.`,
      },
      {
        id: 'r4',
        expression: String.raw`$f'$ has a local peak or valley at $x = c$`,
        correctCategory: 'f Inflection Point',
        explanation: String.raw`Where $f'$ turns around, $f''$ changes sign $\implies$ inflection point on $f$!`,
      },
    ],
    workedSteps: [
      {
        label: String.raw`Row 1: $f'$ crosses $x$-axis from $+$ to $-$ → f Local Max`,
        content: String.raw`When $f'$ is above the $x$-axis ($f' > 0$), $f$ is increasing; when $f'$ drops below the $x$-axis ($f' < 0$), $f$ is decreasing. By the First Derivative Test, changing from increasing to decreasing at $x = c$ produces a local maximum of $f$.`,
      },
      {
        label: String.raw`Row 2: $f'$ crosses $x$-axis from $-$ to $+$ → f Local Min`,
        content: String.raw`Here $f' < 0$ to the left ($f$ decreasing) and $f' > 0$ to the right ($f$ increasing). By the First Derivative Test, changing from decreasing to increasing produces a local minimum of $f$.`,
      },
      {
        label: String.raw`Row 3: $f'$ is rising (increasing) on $(a, b)$ → f Concave Up`,
        content: String.raw`Because $f''$ is the derivative (slope) of $f'$, "$f'$ is increasing on $(a, b)$" is equivalent to $f''(x) > 0$ on $(a, b)$, which means $f$ is concave up on $(a, b)$.`,
      },
      {
        label: String.raw`Row 4: $f'$ has a local peak or valley at $x = c$ → f Inflection Point`,
        content: String.raw`At a local extremum of $f'$, $f'$ switches from increasing to decreasing (or vice versa), meaning its slope $f''$ changes sign across $x = c$. A sign change in $f''$ defines an inflection point of $f$.`,
      },
    ],
    takeaway: String.raw`When reading a graph of $f'$, use the two-layer translation: SIGN of $f'$ ($+$ vs. $-$) controls $f$'s direction/extrema, while SLOPE of $f'$ (rising vs. falling) controls $f$'s concavity/inflection points.`,
  },
  {
    id: 'elec-m4-2',
    moduleId: 'module-4',
    kind: 'classify',
    title: 'Does the Mean Value Theorem Apply?',
    subtitle: 'Check Continuity on $[a, b]$ AND Differentiability on $(a, b)$ mentally.',
    categories: ['MVT Applies', 'Fails Continuity', 'Fails Differentiability'],
    rows: [
      {
        id: 'r1',
        expression: String.raw`$f(x) = x^3 + x - 1$ on $[0, 2]$`,
        correctCategory: 'MVT Applies',
        explanation: 'Polynomials are continuous and differentiable everywhere.',
      },
      {
        id: 'r2',
        expression: String.raw`$f(x) = |x - 1|$ on $[0, 3]$`,
        correctCategory: 'Fails Differentiability',
        explanation: 'Continuous on $[0, 3]$, but has a sharp corner at $x = 1 \\in (0, 3)$.',
      },
      {
        id: 'r3',
        expression: String.raw`$f(x) = \frac{1}{x - 2}$ on $[0, 4]$`,
        correctCategory: 'Fails Continuity',
        explanation: 'Vertical asymptote at $x = 2 \\in [0, 4]$.',
      },
      {
        id: 'r4',
        expression: String.raw`$f(x) = \sqrt{x}$ on $[0, 4]$`,
        correctCategory: 'MVT Applies',
        explanation: 'Continuous on $[0, 4]$ and differentiable on the OPEN interval $(0, 4)$ (vertical tangent is only at endpoint $0$)!',
      },
    ],
    workedSteps: [
      {
        label: String.raw`Row 1: $f(x) = x^3 + x - 1$ on $[0, 2]$ → MVT Applies`,
        content: String.raw`Every polynomial is continuous on $[0, 2]$ and differentiable on $(0, 2)$ with $f'(x) = 3x^2 + 1$. Both MVT hypotheses hold (specifically, $3c^2 + 1 = \frac{f(2)-f(0)}{2-0} = \frac{9-(-1)}{2} = 5 \implies c = \frac{2}{\sqrt{3}} \in (0, 2)$).`,
      },
      {
        label: String.raw`Row 2: $f(x) = |x - 1|$ on $[0, 3]$ → Fails Differentiability`,
        content: String.raw`$|x - 1|$ is continuous everywhere on $[0, 3]$, but its derivative jumps from $-1$ (for $x < 1$) to $+1$ (for $x > 1$). Since the corner $x = 1$ lies inside the open interval $(0, 3)$, MVT fails differentiability.`,
      },
      {
        label: String.raw`Row 3: $f(x) = \frac{1}{x - 2}$ on $[0, 4]$ → Fails Continuity`,
        content: String.raw`The denominator vanishes at $x = 2 \in [0, 4]$, creating an infinite discontinuity (vertical asymptote). Because $f$ is not continuous on $[0, 4]$, MVT fails continuity immediately.`,
      },
      {
        label: String.raw`Row 4: $f(x) = \sqrt{x}$ on $[0, 4]$ → MVT Applies`,
        content: String.raw`$\sqrt{x}$ is continuous on the CLOSED interval $[0, 4]$ (right-continuous at $x = 0$), and $f'(x) = \frac{1}{2\sqrt{x}}$ exists at EVERY point in the OPEN interval $(0, 4)$. The vertical tangent at endpoint $x = 0$ does not violate MVT (in fact, $\frac{1}{2\sqrt{c}} = \frac{2-0}{4-0} = \frac{1}{2} \implies c = 1 \in (0, 4)$)!`,
      },
    ],
    takeaway: String.raw`Check the exact brackets of MVT: continuous on CLOSED $[a, b]$, differentiable on OPEN $(a, b)$. A vertical tangent at an ENDPOINT (like $\sqrt{x}$ at $0$) is completely fine!`,
  },
  {
    id: 'elec-m4-3',
    moduleId: 'module-4',
    kind: 'step-builder',
    title: 'Closed Interval Method (Candidates Test) Builder',
    subtitle: 'Find absolute extrema of $f(x) = x^3 - 3x + 1$ on $[0, 3]$ right on screen.',
    prompt: String.raw`Click each valid step for finding absolute extrema of $f(x) = x^3 - 3x + 1$ on $[0, 3]$:`,
    slots: [
      {
        label: '1. Solve f′(x) = 3x² − 3 = 0',
        options: ['$x = \\pm 1$', '$x = 0, 3$', '$x = \\pm 3$'],
        correctIndex: 0,
        wrongHint: 'Factor $3(x^2 - 1) = 3(x-1)(x+1) = 0 \\implies x = -1, 1$.',
      },
      {
        label: '2. Keep ONLY valid candidates in [0, 3]',
        options: ['$x = -1, 0, 1, 3$', '$x = 0, 1, 3$', '$x = 1$ only'],
        correctIndex: 1,
        wrongHint: 'Discard $x = -1$ (outside $[0, 3]$) and ALWAYS include endpoints $0$ and $3$!',
      },
      {
        label: '3. Compare f(0)=1, f(1)=−1, f(3)=19',
        options: [
          'Abs Max $= 19$ (at $3$), Abs Min $= -1$ (at $1$)',
          'Abs Max $= 1$ (at $0$), Abs Min $= -1$ (at $1$)',
          'Abs Max $= 19$ (at $3$), Abs Min $= 1$ (at $0$)',
        ],
        correctIndex: 0,
        wrongHint: 'Largest $y$-value is $19$; smallest $y$-value is $-1$.',
      },
    ],
    assembledLatex: String.raw`\text{Candidates } \{0, 1, 3\} \implies f(0)=1,\; f(1)=-1\text{ (min)},\; f(3)=19\text{ (max)}`,
    summaryNote: 'Always throw out critical numbers outside $[a, b]$, and NEVER forget to test endpoints!',
    workedSteps: [
      {
        label: 'Step 1: Confirm EVT applies and find all critical numbers',
        content: String.raw`$f(x) = x^3 - 3x + 1$ is a polynomial, hence continuous on $[0, 3]$, so the Extreme Value Theorem guarantees an absolute max and min. Differentiate and set $f'(x) = 0$: $$f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1) = 0 \implies x = -1,\; x = 1.$$`,
      },
      {
        label: String.raw`Step 2: Filter to the interval $[0, 3]$ and add both endpoints`,
        content: String.raw`Discard $x = -1$ because $-1 \notin [0, 3]$. Keep the interior critical number $x = 1$ and include endpoints $x = 0$ and $x = 3$, giving candidate set $\{0, 1, 3\}$.`,
      },
      {
        label: String.raw`Step 3: Evaluate the ORIGINAL function $f(x)$ at every candidate`,
        content: String.raw`$$f(0) = 0^3 - 3(0) + 1 = 1, \quad f(1) = 1^3 - 3(1) + 1 = -1, \quad f(3) = 3^3 - 3(3) + 1 = 27 - 9 + 1 = 19.$$`,
      },
      {
        label: 'Step 4: Read off the absolute maximum and absolute minimum',
        content: String.raw`Comparing $\{1, -1, 19\}$: the **absolute maximum** is $19$ (at $x = 3$) and the **absolute minimum** is $-1$ (at $x = 1$).`,
      },
    ],
    takeaway: String.raw`On a closed interval $[a, b]$, you do NOT need a sign chart or second derivative test — the Candidates Test (plugging endpoints and in-domain critical numbers into $f$) is both faster and earns full AP justification!`,
  },
  {
    id: 'elec-m4-4',
    moduleId: 'module-4',
    kind: 'rapid-choice',
    title: 'Second Derivative Test Quick Call',
    subtitle: 'Visualize the cup shape mentally.',
    prompt: String.raw`Suppose $f'(4) = 0$ and $f''(4) = -5$. What happens at $x = 4$?`,
    choices: [
      'Local minimum (concave up cup)',
      'Local maximum (concave down cap)',
      'Inflection point',
      'Test is inconclusive',
    ],
    correctIndex: 1,
    explanation: String.raw`$f'(4) = 0$ means horizontal tangent, and $f''(4) < 0$ means concave down ($\cap$) $\implies$ local maximum!`,
    workedSteps: [
      {
        label: String.raw`Step 1: Interpret the first condition $f'(4) = 0$`,
        content: String.raw`$f'(4) = 0$ tells us $x = 4$ is a stationary critical point with a horizontal tangent line.`,
      },
      {
        label: String.raw`Step 2: Apply the Second Derivative Test to $f''(4) = -5$`,
        content: String.raw`Because $f''(4) = -5 < 0$, the graph of $f$ is concave down ($\cap$) at $x = 4$, meaning $f'$ is decreasing from $+$ to $-$ across $x = 4$.`,
      },
      {
        label: 'Step 3: Conclude local maximum',
        content: String.raw`A horizontal tangent sitting at the top of a concave-down arch ($\cap$) is a **local maximum**. (Remember: $f'' < 0 \implies$ frown $\implies$ max; $f'' > 0 \implies$ smile $\implies$ min; $f'' = 0 \implies$ inconclusive.)`,
      },
    ],
    takeaway: String.raw`Watch the sign reversal trap: NEGATIVE $f''$ gives a local MAX, POSITIVE $f''$ gives a local MIN — and the Second Derivative Test only applies when $f'(c) = 0$!`,
  },
  {
    id: 'elec-m4-5',
    moduleId: 'module-4',
    kind: 'rapid-choice',
    title: 'Inflection Point Trap Check',
    subtitle: 'Does $f\'\'(c) = 0$ guarantee an inflection point?',
    prompt: String.raw`For $f(x) = x^4$, we have $f''(x) = 12x^2$, so $f''(0) = 0$. Does $f$ have an inflection point at $x = 0$?`,
    choices: [
      'Yes, because $f\'\'(0) = 0$.',
      'No, because $f\'\'(x) = 12x^2 \ge 0$ never changes sign across $x = 0$.',
      'Yes, because $f\'(0) = 0$ as well.',
      'Cannot be determined without $f\'\'\'(0)$.',
    ],
    correctIndex: 1,
    explanation: 'An inflection point requires $f\'\'$ to **change sign**. Since $12x^2 > 0$ on both sides of $0$, $x^4$ stays concave up everywhere!',
    workedSteps: [
      {
        label: 'Step 1: Recall the exact definition of an inflection point',
        content: String.raw`A point $(c, f(c))$ is an inflection point ONLY if the concavity changes at $x = c$ — that is, $f''(x)$ must **change sign** (from $+$ to $-$ or $-$ to $+$) across $x = c$. Having $f''(c) = 0$ only flags $x = c$ as a candidate.`,
      },
      {
        label: String.raw`Step 2: Test the sign of $f''(x) = 12x^2$ on both sides of $x = 0$`,
        content: String.raw`Pick test values $x = -1$ and $x = +1$: $$f''(-1) = 12(-1)^2 = +12 > 0, \qquad f''(+1) = 12(+1)^2 = +12 > 0.$$ Since $x^2 > 0$ for all $x \neq 0$, $f''(x)$ is positive on BOTH sides of $0$.`,
      },
      {
        label: 'Step 3: Conclude there is NO inflection point at $x = 0$',
        content: String.raw`Because $f''(x) = 12x^2 \ge 0$ never changes sign across $x = 0$, $f(x) = x^4$ remains concave up everywhere (just a flattened U-shape with a local minimum at $x = 0$, not an inflection point).`,
      },
    ],
    takeaway: String.raw`Never claim an inflection point from $f''(c) = 0$ alone! On AP exams, you MUST explicitly state that $f''$ changes sign at $x = c$.`,
  },

  // =========================================================================
  // UNIT 5: APPLIED OPTIMIZATION (5 Electronic Drills)
  // =========================================================================
  {
    id: 'elec-m5-1',
    moduleId: 'module-5',
    kind: 'classify',
    title: 'Objective vs. Constraint Sorter',
    subtitle: 'Identify whether each equation is the PRIMARY (objective to optimize) or SECONDARY (fixed constraint).',
    categories: ['Primary (Objective)', 'Secondary (Constraint)'],
    rows: [
      {
        id: 'r1',
        expression: String.raw`$x^2 h = 32{,}000\text{ cm}^3$ (box must hold fixed volume)`,
        correctCategory: 'Secondary (Constraint)',
        explanation: 'Fixed volume is the constraint used to solve $h = \\frac{32{,}000}{x^2}$.',
      },
      {
        id: 'r2',
        expression: String.raw`$S = x^2 + 4xh$ (minimize cardboard material)`,
        correctCategory: 'Primary (Objective)',
        explanation: 'Surface area is what we differentiate and minimize!',
      },
      {
        id: 'r3',
        expression: String.raw`$A = (w - 2)(h - 3)$ (maximize printed poster area)`,
        correctCategory: 'Primary (Objective)',
        explanation: 'Printed area inside the margins is the quantity being maximized.',
      },
      {
        id: 'r4',
        expression: String.raw`$wh = 180\text{ in}^2$ (total poster area is fixed)`,
        correctCategory: 'Secondary (Constraint)',
        explanation: 'Total area $180$ links $h = 180/w$ so $A(w)$ becomes a 1-variable function.',
      },
    ],
    workedSteps: [
      {
        label: String.raw`Row 1: $x^2 h = 32{,}000\text{ cm}^3$ → Secondary (Constraint)`,
        content: String.raw`A fixed numerical target ($V = 32{,}000$) does NOT get differentiated to find an extremum — it is the **constraint** equation solved for one variable ($h = \frac{32{,}000}{x^2}$) to eliminate $h$ from the objective.`,
      },
      {
        label: String.raw`Row 2: $S = x^2 + 4xh$ → Primary (Objective)`,
        content: String.raw`Cardboard surface area $S$ is the quantity we want to **minimize**. Substituting $h = \frac{32{,}000}{x^2}$ turns it into $S(x) = x^2 + \frac{128{,}000}{x}$, which we differentiate ($S'(x) = 2x - \frac{128{,}000}{x^2} = 0 \implies x = 40\text{ cm}$).`,
      },
      {
        label: String.raw`Row 3: $A = (w - 2)(h - 3)$ → Primary (Objective)`,
        content: String.raw`Printed area $A$ inside the margins is the quantity being **maximized**, so it is the primary (objective) function whose derivative we set to $0$.`,
      },
      {
        label: String.raw`Row 4: $wh = 180\text{ in}^2$ → Secondary (Constraint)`,
        content: String.raw`The fixed total poster area $wh = 180$ constrains the dimensions and lets us express $h = \frac{180}{w}$, reducing the primary function $A$ to a single variable $w$.`,
      },
    ],
    takeaway: String.raw`Look for the superlative ("minimize cardboard", "maximize printed area") to spot the Primary/Objective equation, and look for the given fixed number ($32{,}000\text{ cm}^3$, $180\text{ in}^2$) to spot the Secondary/Constraint equation!`,
  },
  {
    id: 'elec-m5-2',
    moduleId: 'module-5',
    kind: 'step-builder',
    title: 'Printed Poster Electronic Optimizer (Packet #26)',
    subtitle: 'Assemble the exact optimization setup without algebra errors.',
    prompt: String.raw`A poster has fixed total area $180\text{ in}^2$, with $1\text{-in}$ margins on both sides and bottom, and a $2\text{-in}$ margin at the top. Build the optimization plan:`,
    slots: [
      {
        label: '1. Printed dimensions from overall (w, h)',
        options: [String.raw`$(w - 2)(h - 3)$`, String.raw`$(w - 1)(h - 2)$`, String.raw`$(w - 2)(h - 2)$`],
        correctIndex: 0,
        wrongHint: 'Two $1$-in side margins subtract $2$ from width; $2$-in top + $1$-in bottom subtract $3$ from height!',
      },
      {
        label: '2. Feasible domain for width w',
        options: [String.raw`$w > 0$`, String.raw`$2 < w < 60$`, String.raw`$w > 180$`],
        correctIndex: 1,
        wrongHint: 'Need $w - 2 > 0$ ($w > 2$) AND $h - 3 = \\frac{180}{w} - 3 > 0$ ($w < 60$).',
      },
      {
        label: '3. Verify max using A″(w) = −720/w³',
        options: [
          String.raw`$A''(w) < 0$ for all $w > 0 \implies$ global max`,
          String.raw`$A''(w) > 0 \implies$ global min`,
          String.raw`Need endpoints $w = 0$ and $w = \infty$`,
        ],
        correctIndex: 0,
        wrongHint: 'Concave down everywhere on $(2, 60)$ guarantees the unique critical point $w = 2\\sqrt{30}$ is the global max!',
      },
    ],
    assembledLatex: String.raw`A(w) = (w-2)\left(\frac{180}{w}-3\right) \implies A'(w) = -3 + \frac{360}{w^2} = 0 \implies w = 2\sqrt{30} \approx 10.95\text{ in}`,
    summaryNote: 'Notice how every optimization problem boils down to 3 crisp steps: Objective + Constraint, Domain, and Derivative Verification.',
    workedSteps: [
      {
        label: 'Step 1: Write objective $A$ and eliminate $h$ using the constraint',
        content: String.raw`With $1\text{-in}$ margins on left and right, printed width is $w - 2$; with $2\text{-in}$ top and $1\text{-in}$ bottom margins, printed height is $h - 3$. Substitute $h = \frac{180}{w}$: $$A(w) = (w - 2)\left(\frac{180}{w} - 3\right) = 180 - 3w - \frac{360}{w} + 6 = 186 - 3w - \frac{360}{w}.$$`,
      },
      {
        label: 'Step 2: Determine the feasible domain for $w$',
        content: String.raw`Both printed dimensions must be positive: $w - 2 > 0 \implies w > 2$, and $\frac{180}{w} - 3 > 0 \implies \frac{180}{w} > 3 \implies w < 60$. Thus the feasible domain is the open interval $(2, 60)$.`,
      },
      {
        label: String.raw`Step 3: Differentiate and solve $A'(w) = 0$`,
        content: String.raw`$$A'(w) = -3 + \frac{360}{w^2} = 0 \implies \frac{360}{w^2} = 3 \implies w^2 = 120 \implies w = \sqrt{120} = 2\sqrt{30} \approx 10.95\text{ in}.$$ (And $h = \frac{180}{2\sqrt{30}} = 3\sqrt{30} \approx 16.43\text{ in}$; note $2 < 10.95 < 60$.)`,
      },
      {
        label: 'Step 4: Verify global maximum via $A\'\'(w)$',
        content: String.raw`Differentiate once more: $$A''(w) = -\frac{720}{w^3} < 0 \quad \text{for all } w \in (2, 60).$$ Because $A$ is strictly concave down on the entire feasible domain, the unique critical number $w = 2\sqrt{30}\text{ in}$ gives the **absolute maximum** printed area.`,
      },
    ],
    takeaway: String.raw`Expand $(w-2)(180/w - 3)$ BEFORE differentiating — it turns a Product Rule headache into two effortless Power Rule terms ($-3w - 360w^{-1}$)!`,
  },
  {
    id: 'elec-m5-3',
    moduleId: 'module-5',
    kind: 'rapid-choice',
    title: 'Open-Top vs. Closed-Top Box Formula Check',
    subtitle: 'Catch the single-character change that shifts the whole answer.',
    prompt: String.raw`For a **closed-top** square-base box of base $x$ and height $h$, how does the surface area equation differ from an **open-top** box?`,
    choices: [
      String.raw`Closed-top has $S = 2x^2 + 4xh$ instead of $x^2 + 4xh$ (and optimal shape becomes a cube!).`,
      String.raw`Closed-top has $S = x^2 + 6xh$.`,
      String.raw`Both have the same optimal dimensions $x = 40, h = 20$.`,
      String.raw`Closed-top changes the volume formula to $V = 2x^2 h$.`,
    ],
    correctIndex: 0,
    explanation: 'Adding a lid adds a second $x^2$ face, changing $x^2 + 4xh$ to $2x^2 + 4xh$ (which makes the optimal closed box a cube, $h = x$, whereas open-top gives $h = x/2$)!',
    workedSteps: [
      {
        label: 'Step 1: Count the faces of an open-top vs. closed-top square-base box',
        content: String.raw`A square-base box has $4$ rectangular vertical sides of area $xh$ each ($4xh$ total). An **open-top** box has $1$ square bottom ($x^2$), giving $S_{\text{open}} = x^2 + 4xh$. A **closed-top** box adds a square lid ($+x^2$), giving $S_{\text{closed}} = 2x^2 + 4xh$.`,
      },
      {
        label: String.raw`Step 2: Substitute fixed volume $V = x^2 h \implies h = \frac{V}{x^2}$ and differentiate`,
        content: String.raw`For the closed box: $$S_{\text{closed}}(x) = 2x^2 + \frac{4V}{x} \implies S'_{\text{closed}}(x) = 4x - \frac{4V}{x^2} = 0 \implies x^3 = V.$$ Since $V = x^2 h$, this gives $x^3 = x^2 h \implies h = x$ (a perfect cube!).`,
      },
      {
        label: 'Step 3: Contrast with the open-top optimum',
        content: String.raw`For the open box, $S'_{\text{open}}(x) = 2x - \frac{4V}{x^2} = 0 \implies x^3 = 2V = 2x^2 h \implies h = \frac{x}{2}$ (like $x = 40, h = 20$). Adding the lid doubles the base coefficient and shifts the optimum to a cube ($h = x$).`,
      },
    ],
    takeaway: String.raw`Always underline "open-top" vs. "closed-top" (and "no lid" vs. "with lid") when reading a box optimization prompt — one missing coefficient of $2$ changes the optimal proportions completely!`,
  },
  {
    id: 'elec-m5-4',
    moduleId: 'module-5',
    kind: 'rapid-choice',
    title: 'Barn-Wall Pasture Quick Intuition',
    subtitle: 'Solve mentally using the 50/50 fencing rule.',
    prompt: 'A farmer has $200\\text{ ft}$ of fence for 3 sides of a rectangle against a straight barn wall ($2x + y = 200$). What dimensions maximize area?',
    choices: [
      '$x = 50\\text{ ft},\\; y = 100\\text{ ft}$ (Area $= 5{,}000\\text{ ft}^2$)',
      '$x = 66.7\\text{ ft},\\; y = 66.7\\text{ ft}$ (Area $= 4{,}444\\text{ ft}^2$)',
      '$x = 40\\text{ ft},\\; y = 120\\text{ ft}$ (Area $= 4{,}800\\text{ ft}^2$)',
      '$x = 25\\text{ ft},\\; y = 150\\text{ ft}$ (Area $= 3{,}750\\text{ ft}^2$)',
    ],
    correctIndex: 0,
    explanation: 'Put HALF the fence ($100\\text{ ft}$) parallel to the barn ($y=100$) and split the other half between the two perpendicular sides ($x=50$): $A\'(x)=200-4x=0 \\implies x=50$.',
    workedSteps: [
      {
        label: 'Step 1: Write the area objective in terms of $x$ using $2x + y = 200$',
        content: String.raw`Solve the fencing constraint for $y$: $y = 200 - 2x$ (for $0 < x < 100$). Substitute into area $A = xy$: $$A(x) = x(200 - 2x) = 200x - 2x^2.$$`,
      },
      {
        label: String.raw`Step 2: Differentiate and solve $A'(x) = 0$`,
        content: String.raw`$$A'(x) = 200 - 4x = 0 \implies 4x = 200 \implies x = 50\text{ ft}.$$ Back-substitute to find $y$: $y = 200 - 2(50) = 100\text{ ft}$.`,
      },
      {
        label: 'Step 3: Verify maximum and compute the area',
        content: String.raw`Since $A''(x) = -4 < 0$ everywhere, $x = 50\text{ ft}, y = 100\text{ ft}$ gives the global maximum area $$A = 50 \times 100 = 5{,}000\text{ ft}^2$$ (strictly larger than the square choice $4{,}444\text{ ft}^2$).`,
      },
    ],
    takeaway: String.raw`Universal rectangular fencing shortcut: allocate HALF the total fence to the sides running east-west ($y = 100$) and HALF to the sides running north-south ($2x = 100 \implies x = 50$)!`,
  },
  {
    id: 'elec-m5-5',
    moduleId: 'module-5',
    kind: 'rapid-choice',
    title: 'AP Justification Check for Open-Interval Extrema',
    subtitle: 'Know what earns the full justification point on exams.',
    prompt: 'On an open domain $x \\in (0, \\infty)$, you find a single critical number $x = 40$ where $S\'(40) = 0$. What proves $x = 40$ gives the **absolute minimum**?',
    choices: [
      'Showing $S(40) > 0$',
      'Showing $S\'(x) < 0$ for all $x \\in (0, 40)$ and $S\'(x) > 0$ for all $x \\in (40, \\infty)$ (or $S\'\'(x) > 0$ for all $x > 0$)',
      'Checking $S(39) > S(40)$ and $S(41) > S(40)$ only',
      'Plugging in $x = 0$ and $x = \\infty$',
    ],
    correctIndex: 1,
    explanation: 'A global sign change on the ENTIRE domain (or $S\'\'(x) > 0$ everywhere on $(0,\\infty)$) proves the local min is also the absolute min!',
    workedSteps: [
      {
        label: 'Step 1: Recognize why local tests and endpoint tests are not enough',
        content: String.raw`On an OPEN domain $(0, \infty)$, there are no closed endpoints to plug into a Candidates Test, and checking just $S(39)$ and $S(41)$ (or just $S''(40) > 0$ at a single point) only shows local behavior near $40$, not global behavior across $(0, \infty)$.`,
      },
      {
        label: 'Step 2: Apply the First Derivative Test for Absolute Extrema',
        content: String.raw`If $S'(x) < 0$ for ALL $x \in (0, 40)$ and $S'(x) > 0$ for ALL $x \in (40, \infty)$, then $S$ strictly decreases all the way down to $x = 40$ and strictly increases forever afterward — guaranteeing $S(40) \le S(x)$ for every $x > 0$.`,
      },
      {
        label: String.raw`Step 3: Note the equivalent global concavity argument ($S'' > 0$ everywhere)`,
        content: String.raw`Equivalently, if $S''(x) > 0$ for ALL $x \in (0, \infty)$, then $S'(x)$ is strictly increasing on $(0, \infty)$ and crosses $0$ only once at $x = 40$, which forces $S' < 0$ on $(0, 40)$ and $S' > 0$ on $(40, \infty)$.`,
      },
    ],
    takeaway: String.raw`On AP Calculus FRQs, writing "$S''(40) > 0$" proves ONLY a local min; to earn the ABSOLUTE min point on an open interval, explicitly state the sign holds for ALL $x$ in the domain!`,
  },

  // =========================================================================
  // UNIT 6: INTEGRATION & RIEMANN SUMS (5 Electronic Drills)
  // =========================================================================
  {
    id: 'elec-m6-1',
    moduleId: 'module-6',
    kind: 'classify',
    title: 'Riemann Sum Over/Under Instant Classifier',
    subtitle: 'Decide Overestimate vs. Underestimate on the number line—works above OR below the $x$-axis!',
    categories: ['Overestimate', 'Underestimate'],
    rows: [
      {
        id: 'r1',
        expression: 'Left sum on an **increasing** function',
        correctCategory: 'Underestimate',
        explanation: 'Increasing $\\implies L_n \\le \\int f \\le R_n$.',
      },
      {
        id: 'r2',
        expression: 'Left sum on a **decreasing** function',
        correctCategory: 'Overestimate',
        explanation: 'Decreasing $\\implies R_n \\le \\int f \\le L_n$.',
      },
      {
        id: 'r3',
        expression: 'Trapezoid sum on a **concave-up** function (even if $f < 0$!)',
        correctCategory: 'Overestimate',
        explanation: 'Concave up $\\implies M_n \\le \\int f \\le T_n$ numerically on the number line.',
      },
      {
        id: 'r4',
        expression: 'Midpoint sum on a **concave-down** function',
        correctCategory: 'Overestimate',
        explanation: 'Concave down $\\implies T_n \\le \\int f \\le M_n$.',
      },
    ],
    workedSteps: [
      {
        label: 'Row 1: Left sum on an increasing function → Underestimate',
        content: String.raw`If $f$ is increasing on $[a, b]$, then on every subinterval $[x_{i-1}, x_i]$ the left-endpoint value is the minimum height: $f(x_{i-1}) \le f(x)$ for all $x \in [x_{i-1}, x_i]$. Summing across all subintervals gives $L_n \le \int_a^b f(x)\,dx$, an **underestimate**.`,
      },
      {
        label: 'Row 2: Left sum on a decreasing function → Overestimate',
        content: String.raw`If $f$ is decreasing on $[a, b]$, then on every subinterval $[x_{i-1}, x_i]$ the left-endpoint value is the maximum height: $f(x_{i-1}) \ge f(x)$ for all $x \in [x_{i-1}, x_i]$. Hence $L_n \ge \int_a^b f(x)\,dx$, an **overestimate**.`,
      },
      {
        label: 'Row 3: Trapezoid sum on a concave-up function → Overestimate',
        content: String.raw`When $f''(x) > 0$ (concave up), every secant line connecting $(x_{i-1}, f(x_{i-1}))$ to $(x_i, f(x_i))$ lies ABOVE the graph of $f$. Even if $f(x) < 0$, the secant $y$-values are strictly greater (less negative) than $f(x)$, so $T_n \ge \int_a^b f(x)\,dx$ on the number line — an **overestimate**.`,
      },
      {
        label: 'Row 4: Midpoint sum on a concave-down function → Overestimate',
        content: String.raw`A midpoint rectangle on $[x_{i-1}, x_i]$ has the exact same signed area as the trapezoid bounded by the tangent line at the midpoint $m_i$. When $f''(x) < 0$ (concave down), every tangent line lies ABOVE the curve, so $M_n \ge \int_a^b f(x)\,dx$ — an **overestimate**.`,
      },
    ],
    takeaway: String.raw`Remember the two separate drivers: MONOTONICITY (increasing/decreasing) governs Left & Right sums ($L_n, R_n$), while CONCAVITY ($f'' > 0$ vs. $f'' < 0$) governs Trapezoid & Midpoint sums ($T_n, M_n$)!`,
  },
  {
    id: 'elec-m6-2',
    moduleId: 'module-6',
    kind: 'step-builder',
    title: 'Integral Properties Mental Chain (Packet #27)',
    subtitle: 'Solve $\\int_1^3 f(t)\\,dt$ electronically with zero scratch paper.',
    prompt: String.raw`Given $\int_0^1 f(t)\,dt = 2$, $\int_0^4 f(t)\,dt = -6$, and $\int_3^4 f(t)\,dt = 1$, build $\int_1^3 f(t)\,dt$:`,
    slots: [
      {
        label: '1. Split [0, 4] into 3 adjacent pieces',
        options: [
          String.raw`$\int_0^4 f = \int_0^1 f + \int_1^3 f + \int_3^4 f$`,
          String.raw`$\int_0^4 f = \int_0^1 f \cdot \int_1^3 f \cdot \int_3^4 f$`,
          String.raw`$\int_1^3 f = \int_0^4 f + \int_0^1 f + \int_3^4 f$`,
        ],
        correctIndex: 0,
        wrongHint: 'Add consecutive intervals along the number line: $[0,1] + [1,3] + [3,4] = [0,4]$.',
      },
      {
        label: '2. Plug in known numbers',
        options: [
          String.raw`$-6 = 2 + \int_1^3 f + 1$`,
          String.raw`$2 = -6 + \int_1^3 f + 1$`,
          String.raw`$-6 = 2 - \int_1^3 f - 1$`,
        ],
        correctIndex: 0,
        wrongHint: 'Substitute $\\int_0^4 f = -6$, $\\int_0^1 f = 2$, and $\\int_3^4 f = 1$.',
      },
      {
        label: '3. Isolate ∫₁³ f(t) dt',
        options: ['$-9$', '$-3$', '$+9$'],
        correctIndex: 0,
        wrongHint: '$-6 - 2 - 1 = -9$!',
      },
    ],
    assembledLatex: String.raw`\int_1^3 f(t)\,dt = -6 - 2 - 1 = -9`,
    summaryNote: 'Visualize intervals as arrows on a number line—it eliminates sign errors every time!',
    workedSteps: [
      {
        label: String.raw`Step 1: Apply interval additivity to partition $[0, 4]$`,
        content: String.raw`Break the full span $[0, 4]$ at the interior breakpoints $t = 1$ and $t = 3$: $$\int_0^4 f(t)\,dt = \int_0^1 f(t)\,dt + \int_1^3 f(t)\,dt + \int_3^4 f(t)\,dt.$$`,
      },
      {
        label: 'Step 2: Substitute the three given integral values',
        content: String.raw`Plug in $\int_0^4 f(t)\,dt = -6$, $\int_0^1 f(t)\,dt = 2$, and $\int_3^4 f(t)\,dt = 1$: $$-6 = 2 + \int_1^3 f(t)\,dt + 1 = 3 + \int_1^3 f(t)\,dt.$$`,
      },
      {
        label: String.raw`Step 3: Solve for $\int_1^3 f(t)\,dt$ and sanity-check`,
        content: String.raw`Subtract $3$ from both sides: $$\int_1^3 f(t)\,dt = -6 - 3 = -9.$$ Check by re-summing the three adjacent spans: $2 + (-9) + 1 = -6$ ✓.`,
      },
    ],
    takeaway: String.raw`Always write the widest interval on the left ($\int_0^4 = \int_0^1 + \int_1^3 + \int_3^4$) before solving — and watch for reversed limits where $\int_b^a f = -\int_a^b f$!`,
  },
  {
    id: 'elec-m6-3',
    moduleId: 'module-6',
    kind: 'classify',
    title: 'Average Value vs. Average Rate of Change Sort',
    subtitle: 'Distinguish which formula matches each phrasing on the final exam.',
    categories: ['Average Value of f', 'Average Rate of Change of f'],
    rows: [
      {
        id: 'r1',
        expression: String.raw`$\frac{1}{b-a}\int_a^b f(x)\,dx$`,
        correctCategory: 'Average Value of f',
        explanation: 'Dividing the integral of $f$ by $(b-a)$ gives the average height of $f$.',
      },
      {
        id: 'r2',
        expression: String.raw`$\frac{f(b) - f(a)}{b - a}$`,
        correctCategory: 'Average Rate of Change of f',
        explanation: 'Secant slope of $f$ over $[a, b]$.',
      },
      {
        id: 'r3',
        expression: String.raw`$\frac{1}{b-a}\int_a^b f'(x)\,dx$`,
        correctCategory: 'Average Rate of Change of f',
        explanation: String.raw`By FTC, $\frac{1}{b-a}[f(b)-f(a)]$ equals the AROC of $f$!`,
      },
      {
        id: 'r4',
        expression: 'Same units as $f(x)$ itself (e.g., $^\\circ\\text{F}$ for temperature $T(t)$)',
        correctCategory: 'Average Value of f',
        explanation: 'AROC has units of $f$ PER unit $x$; Average Value keeps the units of $f$.',
      },
    ],
    workedSteps: [
      {
        label: String.raw`Row 1: $\frac{1}{b-a}\int_a^b f(x)\,dx$ → Average Value of f`,
        content: String.raw`By definition, $f_{\text{avg}} = \frac{1}{b-a}\int_a^b f(x)\,dx$: dividing total signed area under $f$ by the interval width $(b - a)$ produces the mean height of $f$ on $[a, b]$.`,
      },
      {
        label: String.raw`Row 2: $\frac{f(b) - f(a)}{b - a}$ → Average Rate of Change of f`,
        content: String.raw`The difference quotient $\frac{\Delta f}{\Delta x} = \frac{f(b) - f(a)}{b - a}$ is the slope of the secant line connecting $(a, f(a))$ and $(b, f(b))$ — the exact definition of Average Rate of Change (AROC) of $f$.`,
      },
      {
        label: String.raw`Row 3: $\frac{1}{b-a}\int_a^b f'(x)\,dx$ → Average Rate of Change of f`,
        content: String.raw`This is the average value of $f'$, which by the Fundamental Theorem of Calculus simplifies to $$\frac{1}{b-a}\int_a^b f'(x)\,dx = \frac{f(b) - f(a)}{b - a},$$ i.e., the **Average Rate of Change of $f$**!`,
      },
      {
        label: 'Row 4: Same units as $f(x)$ itself → Average Value of f',
        content: String.raw`Dimensional check: in $\frac{1}{b-a}\int_a^b T(t)\,dt$, the integral has units $(^\circ\text{F})\cdot\text{hr}$ and dividing by $\Delta t$ ($\text{hr}$) cancels time, leaving $^\circ\text{F}$ (same units as $T$). By contrast, AROC has units $^\circ\text{F/hr}$.`,
      },
    ],
    takeaway: String.raw`Unit check saves points every time: Average VALUE of $f$ keeps $f$'s units (uses $\frac{1}{b-a}\int f$); Average RATE of $f$ adds "per unit $x$" (uses $\frac{f(b)-f(a)}{b-a}$)!`,
  },
  {
    id: 'elec-m6-4',
    moduleId: 'module-6',
    kind: 'rapid-choice',
    title: 'Mental Geometric Integral (Packet #28)',
    subtitle: 'Combine three shapes in your head.',
    prompt: String.raw`A graph $g(x)$ has an above-axis triangle of area $4$ on $[0, 2]$, a **lower semicircle** of radius $2$ on $[2, 6]$, and an above-axis triangle of area $0.5$ on $[6, 7]$. What is $\int_0^7 g(x)\,dx$?`,
    choices: [
      String.raw`$4.5 + 2\pi$`,
      String.raw`$4.5 - 2\pi$`,
      String.raw`$4.5 - 4\pi$`,
      String.raw`$3.5 - 2\pi$`,
    ],
    correctIndex: 1,
    explanation: String.raw`Lower semicircle of radius $2$ has area $\frac{1}{2}\pi(2^2) = 2\pi$ BELOW the axis $\implies 4 - 2\pi + 0.5 = 4.5 - 2\pi$.`,
    workedSteps: [
      {
        label: 'Step 1: Split the integral by geometric regions on $[0, 7]$',
        content: String.raw`By additivity, $$\int_0^7 g(x)\,dx = \int_0^2 g(x)\,dx + \int_2^6 g(x)\,dx + \int_6^7 g(x)\,dx,$$ where regions ABOVE the $x$-axis contribute positive area and regions BELOW contribute negative area.`,
      },
      {
        label: 'Step 2: Compute the signed area of the lower semicircle on $[2, 6]$',
        content: String.raw`A semicircle of radius $r = 2$ has geometric area $\frac{1}{2}\pi r^2 = \frac{1}{2}\pi(2)^2 = 2\pi$ (NOT $4\pi$, which would be a full circle!). Because it is a **lower** semicircle below the $x$-axis, its signed integral is $-2\pi$.`,
      },
      {
        label: 'Step 3: Sum all three signed contributions',
        content: String.raw`$$\int_0^7 g(x)\,dx = (+4) + (-2\pi) + (+0.5) = 4.5 - 2\pi.$$`,
      },
    ],
    takeaway: String.raw`Two classic semicircle traps in one problem: always include the $\frac{1}{2}$ in $\frac{1}{2}\pi r^2$, and always attach a MINUS sign when the region sits below the $x$-axis!`,
  },
  {
    id: 'elec-m6-5',
    moduleId: 'module-6',
    kind: 'rapid-choice',
    title: 'Unequal-Width Table Sanity Check',
    subtitle: 'Spot the common table mistake without computing.',
    prompt: 'A rate table has readings at $t = 0, 1, 3, 6$ minutes. Why is pulling out a single common width $\\Delta t = 2$ WRONG for a Riemann sum?',
    choices: [
      'Because the 3 subintervals have unequal widths $\\Delta t = 1, 2, 3$ — each term must multiply by its own width!',
      'Because there are 4 subintervals instead of 3.',
      'Because Riemann sums only work for formulas, not tables.',
      'Because $\\Delta t$ should be $6 / 4 = 1.5$.',
    ],
    correctIndex: 0,
    explanation: 'You can only factor out $\\Delta t$ when all subintervals have EQUAL width. For unequal spacing $[0,1], [1,3], [3,6]$, multiply each slice by its own width ($1, 2, 3$).',
    workedSteps: [
      {
        label: 'Step 1: List the subintervals and compute each individual width $\\Delta t_k$',
        content: String.raw`Four time values $t = 0, 1, 3, 6$ partition $[0, 6]$ into **3** subintervals with widths: $$\Delta t_1 = 1 - 0 = 1, \qquad \Delta t_2 = 3 - 1 = 2, \qquad \Delta t_3 = 6 - 3 = 3.$$`,
      },
      {
        label: 'Step 2: Compare the true Riemann sum against the faulty common-width formula',
        content: String.raw`The true Riemann sum weights each rectangle by its own base: $$r_1(1) + r_2(2) + r_3(3).$$ Pulling out a constant $\Delta t = 2$ computes $2(r_1 + r_2 + r_3) = 2r_1 + 2r_2 + 2r_3$, which wrongly doubles the first rectangle and underweights the third!`,
      },
      {
        label: 'Step 3: Conclude the table Riemann sum rule',
        content: String.raw`You may factor out $\Delta t = \frac{b-a}{n}$ ONLY when the grid is uniformly spaced. Whenever table intervals have unequal widths ($\Delta t = 1, 2, 3$), compute every term separately as $\text{height}_k \times \Delta t_k$.`,
      },
    ],
    takeaway: String.raw`Almost EVERY AP Calculus table FRQ deliberately uses unequal $\Delta t$ spacing! Always write $\Delta t_k$ above each pair of consecutive columns before summing.`,
  },
];

export function getElectronicDrillsForModule(moduleId: ModuleId): ElectronicDrill[] {
  return ELECTRONIC_DRILLS.filter((d) => d.moduleId === moduleId);
}
