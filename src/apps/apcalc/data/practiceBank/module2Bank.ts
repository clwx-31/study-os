import type { PracticeBankProblem, SolutionStep } from '../../types/study';
import {
  BankBuilder,
  fmtDec,
  fmtFrac,
  fmtLinear,
  fmtQuad,
} from './helpers';

export function buildModule2Bank(): PracticeBankProblem[] {
  const b = new BankBuilder('module-2', 'm2-b');
  const signedNum = (n: number) => (n >= 0 ? `+ ${n}` : `- ${Math.abs(n)}`);
  const fmtSignedTerm = (coeff: number, varPart: string) => {
    if (coeff === 0) return '';
    const absC = Math.abs(coeff);
    const body = varPart ? `${absC === 1 ? '' : absC}${varPart}` : `${absC}`;
    return coeff > 0 ? ` + ${body}` : ` - ${body}`;
  };

  // =========================================================================
  // TOPIC 1: Power Rule, Negative & Fractional Exponents (16 problems)
  // =========================================================================
  {
    const topic = 'Power, Negative & Radical Rules';

    // 1.1 Polynomial derivatives evaluated at a point — 8 problems
    const polyCases: [number, number, number, number, number][] = [
      [3, -4, 5, 2, 1],
      [2, 3, -6, 1, 2],
      [-1, 5, 2, -7, 3],
      [4, -1, 0, 9, -1],
      [1, -6, 9, -2, 2],
      [-2, 3, 4, 5, -2],
      [5, 0, -8, 3, 1],
      [2, -3, 1, 4, 3],
    ];
    for (const [a, bb, c, d, x0] of polyCases) {
      // f(x) = a x^3 + b x^2 + c x + d
      const deriv = 3 * a * x0 * x0 + 2 * bb * x0 + c;
      const t1 = 3 * a * x0 * x0;
      const t2 = 2 * bb * x0;
      const polyStr = `${a === 1 ? '' : a === -1 ? '-' : a}x^3${fmtSignedTerm(bb, 'x^2')}${fmtSignedTerm(c, 'x')}${fmtSignedTerm(d, '')}`;
      const derivExpr = fmtQuad(3 * a, 2 * bb, c);
      const subParts = [
        `${3 * a}(${x0})^2`,
        ...(bb !== 0 ? [`${signedNum(2 * bb)}(${x0})`] : []),
        ...(c !== 0 ? [signedNum(c)] : []),
      ].join(' ');
      const evalParts = [
        `${t1}`,
        ...(bb !== 0 ? [signedNum(t2)] : []),
        ...(c !== 0 ? [signedNum(c)] : []),
      ].join(' ');
      b.num({
        topic,
        sourceRef: 'HH §3.1',
        difficulty: 'Core',
        prompt: `Let $f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}x^3 ${bb === 0 ? '' : bb > 0 ? `+ ${bb === 1 ? '' : bb}x^2` : `- ${Math.abs(bb) === 1 ? '' : Math.abs(bb)}x^2`} ${c === 0 ? '' : c > 0 ? `+ ${c === 1 ? '' : c}x` : `- ${Math.abs(c) === 1 ? '' : Math.abs(c)}x`} ${d >= 0 ? `+ ${d}` : `- ${Math.abs(d)}`}$. Find $f'(${x0})$.`,
        answer: deriv,
        display: `$${deriv}$`,
        hint: 'Differentiate term by term using $\\frac{d}{dx}[x^n] = nx^{n-1}$, then plug in $x = ' + x0 + '$.',
        explanation: `$f'(x) = ${fmtQuad(3 * a, 2 * bb, c)}$. Plugging in $x = ${x0}$ gives $f'(${x0}) = ${deriv}$.`,
        solutionSteps: [
          {
            label: 'Step 1: Set up term-by-term Power Rule',
            content: `Differentiate $f(x) = ${polyStr}$ term by term using $\\frac{d}{dx}[kx^n] = knx^{n-1}$ and $\\frac{d}{dx}[\\text{const}] = 0$.`,
          },
          {
            label: 'Step 2: Compute $f\'(x)$',
            content: `$$f'(x) = ${a}\\cdot 3x^2${bb !== 0 ? ` ${bb > 0 ? '+' : '-'} ${Math.abs(bb)}\\cdot 2x` : ''}${c !== 0 ? ` ${signedNum(c)}` : ''} + 0 = ${derivExpr}$$`,
          },
          {
            label: `Step 3: Substitute $x = ${x0}$ and simplify`,
            content: `$$f'(${x0}) = ${subParts} = ${evalParts} = ${deriv}$$`,
          },
        ],
        takeaway: 'Always drop the constant term ($d\' = 0$) and double-check signs when plugging a negative $x_0$ into $x^2$ vs. $x$.',
      });
    }

    // 1.2 Packet #11(c) style: fractional & negative exponents — 8 problems
    const fracPow: [number, number, number][] = [
      [1, 1, 1], // x^(3/2) + x^(-5/2) at x=1 -> 3/2 - 5/2 = -1
      [2, 4, 1], // 2x^(3/2) + 4x^(-1/2) at x=1 -> 3 - 2 = 1
      [4, 8, 4], // 4x^(1/2) + 8x^(-1/2) at x=4 -> 1 - 1/2 = 1/2
      [6, 16, 4], // 6x^(1/2) + 16x^(-1/2) at x=4 -> 3/2 - 1 = 1/2
      [2, 9, 9], // 2x^(3/2) - ... let's do clean formula below
      [1, 12, 1],
      [3, 6, 1],
      [8, 32, 4],
    ];
    for (let i = 0; i < fracPow.length; i++) {
      const [A, B, x0] = fracPow[i];
      if (i % 2 === 0) {
        // f(x) = A x sqrt(x) + B / sqrt(x) = A x^(3/2) + B x^(-1/2)
        // f'(x) = (3A/2) x^(1/2) - (B/2) x^(-3/2)
        const s = Math.sqrt(x0);
        const ans = (1.5 * A) * s - (0.5 * B) / (x0 * s);
        const num = 3 * A * x0 * x0 - B;
        const den = 2 * x0 * s;
        const term1 = fmtFrac(3 * A * s, 2);
        const term2 = fmtFrac(B, 2 * x0 * s);
        b.num({
          topic,
          sourceRef: 'HH §3.1 • Packet #11(c)',
          difficulty: 'Standard',
          prompt: `Let $v(x) = ${A === 1 ? '' : A}x\\sqrt{x} + \\frac{${B}}{\\sqrt{x}}$. Evaluate $v'(${x0})$.`,
          answer: ans,
          display: `$${fmtFrac(num, den)}$`,
          hint: `Rewrite $v(x) = ${A === 1 ? '' : A}x^{3/2} + ${B}x^{-1/2}$ before applying the Power Rule.`,
          explanation: `$v'(x) = ${fmtFrac(3 * A, 2)}x^{1/2} - ${fmtFrac(B, 2)}x^{-3/2}$. At $x = ${x0}$ (with $\\sqrt{${x0}} = ${s}$): $v'(${x0}) = ${fmtFrac(num, den)}$.`,
          solutionSteps: [
            {
              label: 'Step 1: Rewrite radicals as rational powers',
              content: `Since $x\\sqrt{x} = x^1\\cdot x^{1/2} = x^{3/2}$ and $\\frac{1}{\\sqrt{x}} = x^{-1/2}$, rewrite: $$v(x) = ${A === 1 ? '' : A}x^{3/2} + ${B}x^{-1/2}$$`,
            },
            {
              label: 'Step 2: Apply the Power Rule to each term',
              content: `$$v'(x) = ${A === 1 ? '' : `${A}\\cdot `}\\frac{3}{2}x^{3/2 - 1} + ${B}\\left(-\\frac{1}{2}\\right)x^{-1/2 - 1} = ${fmtFrac(3 * A, 2)}x^{1/2} - ${fmtFrac(B, 2)}x^{-3/2}$$`,
            },
            {
              label: `Step 3: Substitute $x = ${x0}$`,
              content: `Using $${x0}^{1/2} = \\sqrt{${x0}} = ${s}$ and $${x0}^{-3/2} = \\frac{1}{${x0}\\sqrt{${x0}}} = \\frac{1}{${x0 * s}}$: $$v'(${x0}) = ${fmtFrac(3 * A, 2)}(${s}) - ${fmtFrac(B, 2)}\\cdot\\frac{1}{${x0 * s}} = ${term1} - ${term2}$$`,
            },
            {
              label: 'Step 4: Combine fractions and simplify',
              content: `$$v'(${x0}) = \\frac{${3 * A * x0 * x0} - ${B}}{${den}} = \\frac{${num}}{${den}} = ${fmtFrac(num, den)}$$`,
            },
          ],
          takeaway: 'Never use the Quotient Rule on $\\frac{B}{\\sqrt{x}}$—rewriting as $Bx^{-1/2}$ makes the Power Rule instant and less error-prone.',
        });
      } else {
        // f(x) = (A x^3 + B) / x = A x^2 + B x^(-1) => f'(x) = 2Ax - B/x^2
        const ans = 2 * A * x0 - B / (x0 * x0);
        const num = 2 * A * x0 * x0 * x0 - B;
        const den = x0 * x0;
        b.num({
          topic,
          sourceRef: 'HH §3.1',
          difficulty: 'Core',
          prompt: `Differentiate $f(x) = \\frac{${A === 1 ? '' : A}x^3 + ${B}}{x}$ by splitting the fraction first, then find $f'(${x0})$.`,
          answer: ans,
          display: `$${fmtFrac(num, den)}$`,
          hint: `Rewrite as $f(x) = ${A === 1 ? '' : A}x^2 + ${B}x^{-1}$ to avoid the Quotient Rule.`,
          explanation: `$f(x) = ${A === 1 ? '' : A}x^2 + ${B}x^{-1} \\implies f'(x) = ${2 * A}x - \\frac{${B}}{x^2}$. At $x=${x0}$, $f'(${x0}) = ${fmtFrac(num, den)}$.`,
          solutionSteps: [
            {
              label: 'Step 1: Split the fraction into power terms',
              content: `Divide each term in the numerator by $x$: $$f(x) = \\frac{${A === 1 ? '' : A}x^3}{x} + \\frac{${B}}{x} = ${A === 1 ? '' : A}x^2 + ${B}x^{-1}$$`,
            },
            {
              label: 'Step 2: Differentiate term by term using the Power Rule',
              content: `$$f'(x) = ${2 * A}x + ${B}(-1)x^{-2} = ${2 * A}x - \\frac{${B}}{x^2}$$`,
            },
            {
              label: `Step 3: Evaluate at $x = ${x0}$`,
              content: `$$f'(${x0}) = ${2 * A}(${x0}) - \\frac{${B}}{(${x0})^2} = ${2 * A * x0} - ${fmtFrac(B, den)} = ${fmtFrac(num, den)}$$`,
            },
          ],
          takeaway: 'When the denominator is a single monomial like $x$, divide through first to turn a Quotient Rule problem into a 10-second Power Rule problem.',
        });
      }
    }
  }

  // =========================================================================
  // TOPIC 2: Product & Quotient Rules (18 problems)
  // =========================================================================
  {
    const topic = 'Product & Quotient Rules';

    // 2.1 Linear-over-linear quotient rule (Packet #11b) — 9 problems
    const quotCases: [number, number, number, number, number][] = [
      [1, 2, 1, -1, 3], // Packet #11(b): (x+2)/(x-1) => -3/(x-1)^2
      [2, 1, 1, 3, 1],
      [3, -4, 2, 1, 2],
      [5, 2, 1, -2, 4],
      [1, -5, 3, 2, 1],
      [4, 3, 2, -1, 2],
      [2, -7, 1, 4, -2],
      [3, 5, 1, -3, 5],
      [6, -1, 2, 3, 0],
    ];
    for (const [a, b0, c, d, x0] of quotCases) {
      // d/dx [(ax+b)/(cx+d)] = (ad - bc)/(cx+d)^2
      const num = a * d - b0 * c;
      const denBase = c * x0 + d;
      const den = denBase * denBase;
      const hiStr = fmtLinear(a, b0);
      const loStr = fmtLinear(c, d);
      const acx = a * c === 1 ? 'x' : `${a * c}x`;
      b.num({
        topic,
        sourceRef: 'HH §3.3 • Packet #11(b)',
        difficulty: 'Core',
        prompt: `Let $h(x) = \\frac{${fmtLinear(a, b0)}}{${fmtLinear(c, d)}}$. Find $h'(${x0})$.`,
        answer: num / den,
        display: `$${fmtFrac(num, den)}$`,
        hint: 'Use Quotient Rule: $\\frac{\\text{lo}\\cdot d(\\text{hi}) - \\text{hi}\\cdot d(\\text{lo})}{\\text{lo}^2}$.',
        explanation: `$h'(x) = \\frac{${a}(${fmtLinear(c, d)}) - ${c}(${fmtLinear(a, b0)})}{(${fmtLinear(c, d)})^2} = \\frac{${num}}{(${fmtLinear(c, d)})^2}$. At $x=${x0}$, $h'(${x0}) = ${fmtFrac(num, den)}$.`,
        solutionSteps: [
          {
            label: 'Step 1: Identify numerator, denominator, and their derivatives',
            content: `Let $u(x) = ${hiStr}$ and $v(x) = ${loStr}$. Then $u'(x) = ${a}$ and $v'(x) = ${c}$.`,
          },
          {
            label: 'Step 2: Apply the Quotient Rule',
            content: `$$h'(x) = \\frac{v(x)u'(x) - u(x)v'(x)}{[v(x)]^2} = \\frac{(${loStr})(${a}) - (${hiStr})(${c})}{(${loStr})^2}$$`,
          },
          {
            label: 'Step 3: Expand and simplify the numerator',
            content: `Distribute and cancel the $${acx}$ terms: $$(${acx} ${signedNum(a * d)}) - (${acx} ${signedNum(b0 * c)}) = ${a * d} - (${b0 * c}) = ${num}$$ So $h'(x) = \\frac{${num}}{(${loStr})^2}$.`,
          },
          {
            label: `Step 4: Evaluate at $x = ${x0}$`,
            content: `At $x = ${x0}$, the denominator is $(${c}(${x0}) ${signedNum(d)})^2 = (${denBase})^2 = ${den}$, giving $$h'(${x0}) = \\frac{${num}}{${den}} = ${fmtFrac(num, den)}$$`,
          },
        ],
        takeaway: 'For any linear-over-linear function $\\frac{ax+b}{cx+d}$, the $x$-terms in the Quotient Rule numerator always cancel, leaving $\\frac{ad - bc}{(cx+d)^2}$.',
      });
    }

    // 2.2 Product rule with polynomials, exponentials & trig (Packet #11a, HH §3.3) — 9 problems
    const prodCases: [number, number, number, number][] = [
      [1, 1, 2, 1], // (x^2 + x + 1)(x^2 + 2) at x=1 -> Packet #11a!
      [2, -1, 3, 1],
      [1, 3, -1, 2],
      [3, 2, 1, -1],
      [1, -2, 4, 2],
    ];
    for (const [a, b0, c, x0] of prodCases) {
      // f(x) = (x^2 + a x + b0)(x^2 + c)
      const u = x0 * x0 + a * x0 + b0;
      const up = 2 * x0 + a;
      const v = x0 * x0 + c;
      const vp = 2 * x0;
      const ans = up * v + u * vp;
      const uStr = fmtQuad(1, a, b0);
      const vStr = fmtQuad(1, 0, c);
      const upStr = fmtLinear(2, a);
      b.num({
        topic,
        sourceRef: 'HH §3.3 • Packet #11(a)',
        difficulty: 'Standard',
        prompt: `Let $G(x) = (${fmtQuad(1, a, b0)})(${fmtQuad(1, 0, c)})$. Find $G'(${x0})$.`,
        answer: ans,
        display: `$${ans}$`,
        hint: 'Apply the Product Rule $(uv)\' = u\'v + uv\'$ and evaluate each piece at $x = ' + x0 + '$.',
        explanation: `At $x=${x0}$: $u=${u}, u'=${up}, v=${v}, v'=${vp}$. Thus $G'(${x0}) = (${up})(${v}) + (${u})(${vp}) = ${ans}$.`,
        solutionSteps: [
          {
            label: 'Step 1: Identify factors and their derivatives',
            content: `Set $u(x) = ${uStr}$ and $v(x) = ${vStr}$. Differentiate each factor: $u'(x) = ${upStr}$ and $v'(x) = 2x$.`,
          },
          {
            label: 'Step 2: Apply the Product Rule',
            content: `$$G'(x) = u'(x)v(x) + u(x)v'(x) = (${upStr})(${vStr}) + (${uStr})(2x)$$`,
          },
          {
            label: `Step 3: Evaluate each factor at $x = ${x0}$`,
            content: `$u(${x0}) = (${x0})^2 ${signedNum(a)}(${x0}) ${signedNum(b0)} = ${u}$, $u'(${x0}) = 2(${x0}) ${signedNum(a)} = ${up}$, $v(${x0}) = (${x0})^2 ${signedNum(c)} = ${v}$, and $v'(${x0}) = 2(${x0}) = ${vp}$.`,
          },
          {
            label: 'Step 4: Substitute and compute $G\'(' + x0 + ')$',
            content: `$$G'(${x0}) = (${up})(${v}) + (${u})(${vp}) = ${up * v} ${signedNum(u * vp)} = ${ans}$$`,
          },
        ],
        takeaway: 'When asked for $G\'(x_0)$ numerically, evaluate $u, u\', v, v\'$ at $x_0$ instead of expanding the polynomial—it is faster and avoids algebra mistakes.',
      });
    }

    const pqMcq: { p: string; c: string; d: string[]; h: string; e: string; steps: SolutionStep[]; takeaway: string }[] = [
      {
        p: 'Differentiate $f(x) = x^3 e^x$.',
        c: '$x^2 e^x (x + 3)$',
        d: ['$3x^2 e^x$', '$x^3 e^x + 3x^2$', '$3x^2 e^{x-1}$'],
        h: 'Use Product Rule: $(x^3)\'e^x + x^3(e^x)\'$, then factor out $x^2 e^x$.',
        e: '$f\'(x) = 3x^2 e^x + x^3 e^x = x^2 e^x(x + 3)$.',
        steps: [
          {
            label: 'Step 1: Set up the Product Rule',
            content: 'Let $u = x^3$ and $v = e^x$, so $u\' = 3x^2$ and $v\' = e^x$. Recall $(uv)\' = u\'v + uv\'$.',
          },
          {
            label: 'Step 2: Apply the Product Rule',
            content: '$$f\'(x) = (3x^2)(e^x) + (x^3)(e^x) = 3x^2 e^x + x^3 e^x$$',
          },
          {
            label: 'Step 3: Factor out the GCF',
            content: 'Factor out $x^2 e^x$ from both terms: $$f\'(x) = x^2 e^x(3 + x) = x^2 e^x(x + 3)$$',
          },
        ],
        takeaway: 'Never differentiate a product by multiplying derivatives ($(uv)\' \\neq u\'v\'$); always factor $e^x$ out at the end on AP multiple choice.',
      },
      {
        p: 'Differentiate $g(x) = \\frac{e^x}{x}$.',
        c: '$\\frac{e^x(x - 1)}{x^2}$',
        d: ['$\\frac{e^x(1 - x)}{x^2}$', '$\\frac{e^x}{1}$', '$\\frac{e^x(x + 1)}{x^2}$'],
        h: 'Quotient Rule: lo $d$(hi) $-$ hi $d$(lo) over lo squared.',
        e: '$g\'(x) = \\frac{x e^x - e^x(1)}{x^2} = \\frac{e^x(x - 1)}{x^2}$.',
        steps: [
          {
            label: 'Step 1: Identify hi and lo',
            content: 'Set $\\text{hi} = e^x$ ($\\text{hi}\' = e^x$) and $\\text{lo} = x$ ($\\text{lo}\' = 1$).',
          },
          {
            label: 'Step 2: Apply the Quotient Rule',
            content: '$$g\'(x) = \\frac{\\text{lo}\\cdot\\text{hi}\' - \\text{hi}\\cdot\\text{lo}\'}{\\text{lo}^2} = \\frac{x \\cdot e^x - e^x \\cdot 1}{x^2}$$',
          },
          {
            label: 'Step 3: Factor the numerator',
            content: 'Factor out $e^x$: $$g\'(x) = \\frac{e^x(x - 1)}{x^2}$$',
          },
        ],
        takeaway: 'Order matters in the Quotient Rule subtraction: putting hi $d$(lo) first flips the sign to $(1 - x)$.',
      },
      {
        p: 'Differentiate $y = x^2 \\ln x$.',
        c: '$2x\\ln x + x$',
        d: ['$2x\\ln x + 1$', '$\\frac{2x}{x} = 2$', '$x^2 + 2x\\ln x$'],
        h: 'Product Rule: $(x^2)\'\\ln x + x^2(\\frac{1}{x})$.',
        e: '$y\' = 2x\\ln x + x^2\\cdot\\frac{1}{x} = 2x\\ln x + x$.',
        steps: [
          {
            label: 'Step 1: Identify factors and derivatives',
            content: 'Let $u = x^2$ ($u\' = 2x$) and $v = \\ln x$ ($v\' = \\frac{1}{x}$ for $x > 0$).',
          },
          {
            label: 'Step 2: Apply the Product Rule',
            content: '$$y\' = u\'v + uv\' = (2x)(\\ln x) + (x^2)\\left(\\frac{1}{x}\\right)$$',
          },
          {
            label: 'Step 3: Simplify the algebraic product',
            content: 'Cancel one factor of $x$ in $x^2 \\cdot \\frac{1}{x} = x$: $$y\' = 2x\\ln x + x$$',
          },
        ],
        takeaway: 'Always simplify $x^n \\cdot \\frac{1}{x} = x^{n-1}$ immediately so the result matches standard AP answer forms.',
      },
      {
        p: 'Differentiate $y = \\frac{\\sin x}{1 + \\cos x}$ and simplify using $\\sin^2 x + \\cos^2 x = 1$.',
        c: '$\\frac{1}{1 + \\cos x}$',
        d: ['$\\frac{\\cos x}{1 + \\cos x}$', '$\\frac{-1}{1 + \\cos x}$', '$\\frac{1}{(1 + \\cos x)^2}$'],
        h: 'Apply Quotient Rule, then simplify $\\cos^2 x + \\sin^2 x = 1$ in the numerator.',
        e: '$y\' = \\frac{\\cos x(1+\\cos x) - \\sin x(-\\sin x)}{(1+\\cos x)^2} = \\frac{\\cos x + 1}{(1+\\cos x)^2} = \\frac{1}{1+\\cos x}$.',
        steps: [
          {
            label: 'Step 1: Set up the Quotient Rule',
            content: 'Let $u = \\sin x$ ($u\' = \\cos x$) and $v = 1 + \\cos x$ ($v\' = -\\sin x$).',
          },
          {
            label: 'Step 2: Substitute into the Quotient Rule',
            content: '$$y\' = \\frac{(1 + \\cos x)(\\cos x) - (\\sin x)(-\\sin x)}{(1 + \\cos x)^2} = \\frac{\\cos x + \\cos^2 x + \\sin^2 x}{(1 + \\cos x)^2}$$',
          },
          {
            label: 'Step 3: Apply the Pythagorean identity',
            content: 'Replace $\\cos^2 x + \\sin^2 x = 1$: $$y\' = \\frac{\\cos x + 1}{(1 + \\cos x)^2}$$',
          },
          {
            label: 'Step 4: Cancel the common factor',
            content: 'Since $1 + \\cos x \\neq 0$ on the domain, cancel one factor of $(1 + \\cos x)$: $$y\' = \\frac{1}{1 + \\cos x}$$',
          },
        ],
        takeaway: 'Watch the double negative $-(\\sin x)(-\\sin x) = +\\sin^2 x$, which unlocks the Pythagorean identity $\\cos^2 x + \\sin^2 x = 1$.',
      },
    ];
    for (const q of pqMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §3.3 • Packet #14(e)',
        difficulty: 'Standard',
        prompt: q.p,
        correct: q.c,
        distractors: q.d,
        hint: q.h,
        explanation: q.e,
        solutionSteps: q.steps,
        takeaway: q.takeaway,
      });
    }
  }

  // =========================================================================
  // TOPIC 3: Tangent Lines & Local Linearization (18 problems)
  // =========================================================================
  {
    const topic = 'Tangent Lines & Linearization';

    // 3.1 Tangent line y-intercept or evaluation (Packet #8, HH §2.2, §3.9) — 10 problems
    const tanPoly: [number, number, number, number][] = [
      [1, -3, 2, 2],
      [2, 1, -4, 1],
      [-1, 4, 1, 3],
      [3, -2, 5, -1],
      [1, 2, -3, -2],
    ];
    for (const [a, bb, c, x0] of tanPoly) {
      const y0 = a * x0 * x0 + bb * x0 + c;
      const m = 2 * a * x0 + bb;
      const bInt = y0 - m * x0;
      const xShift = x0 >= 0 ? `x - ${x0}` : `x + ${Math.abs(x0)}`;
      b.num({
        topic,
        sourceRef: 'HH §2.2 • Packet #8',
        difficulty: 'Core',
        prompt: `Find the **$y$-intercept** of the line tangent to $y = ${fmtQuad(a, bb, c)}$ at $x = ${x0}$.`,
        answer: bInt,
        display: `$${bInt}$`,
        hint: `Find $y_0 = f(${x0})$ and slope $m = f'(${x0})$, then rewrite $y - y_0 = m(x - x_0)$ in $y = mx + b$ form.`,
        explanation: `$f(${x0}) = ${y0}$ and $f'(x) = ${fmtLinear(2 * a, bb)} \\implies m = ${m}$. Tangent line: $y = ${m}(x - (${x0})) + ${y0} = ${fmtLinear(m, bInt)}$, so the $y$-intercept is $${bInt}$.`,
        solutionSteps: [
          {
            label: `Step 1: Find the point of tangency at $x = ${x0}$`,
            content: `Substitute $x = ${x0}$ into $f(x) = ${fmtQuad(a, bb, c)}$: $$y_0 = ${a}(${x0})^2 ${signedNum(bb)}(${x0}) ${signedNum(c)} = ${a * x0 * x0} ${signedNum(bb * x0)} ${signedNum(c)} = ${y0}$$ So the point of tangency is $(${x0}, ${y0})$.`,
          },
          {
            label: 'Step 2: Differentiate and find the tangent slope $m$',
            content: `$$f'(x) = ${fmtLinear(2 * a, bb)} \\implies m = f'(${x0}) = ${2 * a}(${x0}) ${signedNum(bb)} = ${m}$$`,
          },
          {
            label: 'Step 3: Write the tangent line in slope-intercept form',
            content: `Using $y - y_0 = m(x - x_0)$: $$y - (${y0}) = ${m}(${xShift}) \\implies y = ${m}x ${signedNum(-m * x0)} ${signedNum(y0)} = ${fmtLinear(m, bInt)}$$`,
          },
          {
            label: 'Step 4: Read off the $y$-intercept',
            content: `Setting $x = 0$ gives the $y$-intercept $b = ${bInt}$.`,
          },
        ],
        takeaway: 'A tangent line needs two ingredients at $x_0$: the point $y_0 = f(x_0)$ and the slope $m = f\'(x_0)$.',
      });
    }

    // 3.2 Local linearization L(x) estimates (HH §3.9) — 5 problems
    const linCases: [number, number][] = [
      [4, 4.1],
      [9, 9.3],
      [16, 15.8],
      [25, 25.5],
      [1, 1.06],
    ];
    for (const [a, xEval] of linCases) {
      const rt = Math.sqrt(a);
      const slope = 1 / (2 * rt);
      const approx = rt + slope * (xEval - a);
      const dx = xEval - a;
      const dy = slope * dx;
      b.num({
        topic,
        sourceRef: 'HH §3.9',
        difficulty: 'Standard',
        prompt: `Use the tangent line (local linearization) of $f(x) = \\sqrt{x}$ at $a = ${a}$ to approximate $\\sqrt{${xEval}}$.`,
        answer: approx,
        display: `$${fmtDec(approx, 4)}$`,
        tolerance: 0.005,
        hint: `Compute $L(x) = \\sqrt{${a}} + \\frac{1}{2\\sqrt{${a}}}(x - ${a})$ and plug in $x = ${xEval}$.`,
        explanation: `$f(${a}) = ${rt}$ and $f'(${a}) = \\frac{1}{${2 * rt}}$. Thus $L(${xEval}) = ${rt} + \\frac{${fmtDec(xEval - a, 2)}}{${2 * rt}} = ${fmtDec(approx, 4)}$.`,
        solutionSteps: [
          {
            label: 'Step 1: Recall the local linearization formula',
            content: `Near $x = a$, $f(x) \\approx L(x) = f(a) + f'(a)(x - a)$. At $a = ${a}$, $f(${a}) = \\sqrt{${a}} = ${rt}$.`,
          },
          {
            label: `Step 2: Find the derivative and slope at $a = ${a}$`,
            content: `For $f(x) = x^{1/2}$, $f'(x) = \\frac{1}{2\\sqrt{x}}$, so $$f'(${a}) = \\frac{1}{2\\sqrt{${a}}} = \\frac{1}{${2 * rt}}$$`,
          },
          {
            label: 'Step 3: Build $L(x)$ and substitute $x = ' + xEval + '$',
            content: `$$L(x) = ${rt} + \\frac{1}{${2 * rt}}(x - ${a})$$ Plugging in $x = ${xEval}$ (so $\\Delta x = ${xEval} - ${a} = ${fmtDec(dx, 2)}$): $$L(${xEval}) = ${rt} + \\frac{${fmtDec(dx, 2)}}{${2 * rt}} = ${rt} ${dy >= 0 ? '+' : '-'} ${fmtDec(Math.abs(dy), 4)}$$`,
          },
          {
            label: 'Step 4: Conclude the approximation',
            content: `$$\\sqrt{${xEval}} \\approx L(${xEval}) = ${fmtDec(approx, 4)}$$`,
          },
        ],
        takeaway: 'Pay close attention to the sign of $(x - a)$: when $x < a$, the linear adjustment $f\'(a)(x - a)$ is negative.',
      });
    }

    // 3.3 Conceptual tangent/normal/over-underestimate — 3 problems
    b.mcq({
      topic,
      sourceRef: 'HH §3.9',
      difficulty: 'Standard',
      prompt: 'Since $f(x) = \\sqrt{x}$ is concave down ($f\'\'(x) < 0$) for all $x > 0$, any tangent-line approximation $L(x)$ to $\\sqrt{x}$ is always an:',
      correct: 'Overestimate of $\\sqrt{x}$',
      distractors: ['Underestimate of $\\sqrt{x}$', 'Exact value', 'Overestimate for $x > a$ and underestimate for $x < a$'],
      hint: 'Picture a concave-down arch: does the tangent line sit above or below the curve?',
      explanation: 'For a concave-down curve, the tangent line lies **above** the graph near the point of tangency, so $L(x) > f(x)$ (an overestimate).',
      solutionSteps: [
        {
          label: 'Step 1: Verify the concavity of $f(x) = \\sqrt{x}$',
          content: 'Compute $f\'(x) = \\frac{1}{2}x^{-1/2}$ and $f\'\'(x) = -\\frac{1}{4}x^{-3/2} < 0$ for all $x > 0$, confirming the graph is strictly concave down.',
        },
        {
          label: 'Step 2: Relate concavity to tangent-line position',
          content: 'Because $f\'(x)$ is decreasing on $(0, \\infty)$, the curve bends downward away from its tangent line on both sides of $x = a$.',
        },
        {
          label: 'Step 3: Conclude overestimate vs. underestimate',
          content: 'Thus $L(x) > f(x)$ for all $x \\neq a$, meaning every tangent-line approximation $L(x)$ is an **overestimate** of $\\sqrt{x}$.',
        },
      ],
      takeaway: 'AP classic rule: concave down ($f\'\' < 0$) $\\implies$ tangent line sits **above** (overestimate); concave up ($f\'\' > 0$) $\\implies$ tangent line sits **below** (underestimate).',
    });

    b.mcq({
      topic,
      sourceRef: 'HH §2.2 • Packet #8(a)',
      difficulty: 'Core',
      prompt: 'Find the equation of the tangent line to $y = \\frac{1}{\\sqrt{x}}$ at $(1, 1)$.',
      correct: '$y = -\\frac{1}{2}x + \\frac{3}{2}$',
      distractors: ['$y = \\frac{1}{2}x + \\frac{1}{2}$', '$y = -x + 2$', '$y = -\\frac{1}{2}x + 1$'],
      hint: 'Write $y = x^{-1/2}$, find $y\'(1) = -\\frac{1}{2}$, and use point-slope form.',
      explanation: '$y\' = -\\frac{1}{2}x^{-3/2} \\implies m = -\\frac{1}{2}$. Then $y - 1 = -\\frac{1}{2}(x - 1) \\implies y = -\\frac{1}{2}x + \\frac{3}{2}$.',
      solutionSteps: [
        {
          label: 'Step 1: Rewrite using a negative fractional exponent',
          content: 'Write $y = \\frac{1}{\\sqrt{x}} = x^{-1/2}$ so we can apply the Power Rule directly.',
        },
        {
          label: 'Step 2: Differentiate and evaluate the slope at $x = 1$',
          content: '$$y\' = -\\frac{1}{2}x^{-3/2} \\implies m = y\'(1) = -\\frac{1}{2}(1)^{-3/2} = -\\frac{1}{2}$$',
        },
        {
          label: 'Step 3: Apply point-slope form at $(1, 1)$ and simplify',
          content: '$$y - 1 = -\\frac{1}{2}(x - 1) \\implies y = -\\frac{1}{2}x + \\frac{1}{2} + 1 = -\\frac{1}{2}x + \\frac{3}{2}$$',
        },
      ],
      takeaway: 'Quick sanity check: plug $x = 1$ into your tangent equation—$-\\frac{1}{2}(1) + \\frac{3}{2} = 1$, matching $(1, 1)$.',
    });

    b.num({
      topic,
      sourceRef: 'HH §2.2 • Packet #8(c)',
      difficulty: 'Challenge',
      prompt: 'Find the slope of the tangent line to $y = \\frac{\\sqrt{x}}{x + 1}$ at $(4, 0.4)$.',
      answer: -0.03,
      display: '$-\\frac{3}{100} = -0.03$',
      tolerance: 0.002,
      hint: 'Apply Quotient Rule: $y\' = \\frac{\\frac{1}{2\\sqrt{x}}(x+1) - \\sqrt{x}}{(x+1)^2}$, then plug in $x = 4$.',
      explanation: 'At $x = 4$: $y\'(4) = \\frac{\\frac{1}{4}(5) - 2}{25} = \\frac{5/4 - 8/4}{25} = -\\frac{3}{100} = -0.03$.',
      solutionSteps: [
        {
          label: 'Step 1: Identify hi, lo, and their derivatives',
          content: 'Let $u = \\sqrt{x} = x^{1/2}$ ($u\' = \\frac{1}{2\\sqrt{x}}$) and $v = x + 1$ ($v\' = 1$).',
        },
        {
          label: 'Step 2: Apply the Quotient Rule',
          content: '$$y\' = \\frac{(x + 1)\\cdot\\frac{1}{2\\sqrt{x}} - \\sqrt{x}\\cdot 1}{(x + 1)^2}$$',
        },
        {
          label: 'Step 3: Substitute $x = 4$ (with $\\sqrt{4} = 2$)',
          content: '$$y\'(4) = \\frac{(4 + 1)\\cdot\\frac{1}{2(2)} - 2}{(4 + 1)^2} = \\frac{\\frac{5}{4} - 2}{25}$$',
        },
        {
          label: 'Step 4: Simplify the complex fraction',
          content: '$$y\'(4) = \\frac{\\frac{5}{4} - \\frac{8}{4}}{25} = \\frac{-3/4}{25} = -\\frac{3}{100} = -0.03$$',
        },
      ],
      takeaway: 'Plug in $x = 4$ right after writing the Quotient Rule—evaluating $\\sqrt{4} = 2$ immediately avoids messy algebraic simplification.',
    });

    // 3.4 Normal line slopes & horizontal tangent locations — 5 problems
    const normCases: [number, number, number][] = [
      [1, 2, 1],  // y = x^2 + 2x at x=1 => m_tan = 4 => m_norm = -1/4
      [2, -3, 2], // y = 2x^2 - 3x at x=2 => m_tan = 5 => m_norm = -1/5
      [1, -5, 1], // y = x^2 - 5x at x=1 => m_tan = -3 => m_norm = 1/3
    ];
    for (const [a, bb, x0] of normCases) {
      const mTan = 2 * a * x0 + bb;
      const mNorm = -1 / mTan;
      b.num({
        topic,
        sourceRef: 'HH §2.2',
        difficulty: 'Standard',
        prompt: `Find the slope of the **normal line** (perpendicular to the tangent line) to $y = ${fmtQuad(a, bb, 0)}$ at $x = ${x0}$.`,
        answer: mNorm,
        display: `$${fmtFrac(-1, mTan)}$`,
        hint: 'First compute the tangent slope $m_{\\text{tan}} = f\'(' + x0 + ')$, then take the negative reciprocal $-1/m_{\\text{tan}}$.',
        explanation: `$f'(x) = ${fmtLinear(2 * a, bb)} \\implies m_{\\text{tan}} = ${mTan}$. Therefore $m_{\\text{normal}} = -\\frac{1}{${mTan}} = ${fmtFrac(-1, mTan)}$.`,
        solutionSteps: [
          {
            label: 'Step 1: Differentiate the curve',
            content: `For $f(x) = ${fmtQuad(a, bb, 0)}$, apply the Power Rule: $$f'(x) = ${fmtLinear(2 * a, bb)}$$`,
          },
          {
            label: `Step 2: Compute the tangent slope at $x = ${x0}$`,
            content: `$$m_{\\text{tan}} = f'(${x0}) = ${2 * a}(${x0}) ${signedNum(bb)} = ${mTan}$$`,
          },
          {
            label: 'Step 3: Take the negative reciprocal for the normal slope',
            content: `Since the normal line is perpendicular to the tangent line ($m_{\\text{normal}}\\cdot m_{\\text{tan}} = -1$): $$m_{\\text{normal}} = -\\frac{1}{${mTan}} = ${fmtFrac(-1, mTan)}$$`,
          },
        ],
        takeaway: 'Normal = perpendicular $\\implies$ flip the tangent slope AND negate it ($m_{\\text{normal}} = -1/m_{\\text{tan}}$).',
      });
    }

    b.num({
      topic,
      sourceRef: 'HH §2.2 • Packet #8(b)',
      difficulty: 'Core',
      prompt: 'At what $x$-value does $g(x) = 1 - x^3$ have a horizontal tangent line?',
      answer: 0,
      display: '$x = 0$',
      hint: 'Set $g\'(x) = -3x^2 = 0$.',
      explanation: '$g\'(x) = -3x^2 = 0 \\implies x = 0$ (where the tangent line is $y = 1$).',
      solutionSteps: [
        {
          label: 'Step 1: Translate "horizontal tangent" into an equation',
          content: 'A horizontal line has slope $0$, so we must solve $g\'(x) = 0$.',
        },
        {
          label: 'Step 2: Differentiate $g(x) = 1 - x^3$',
          content: '$$g\'(x) = 0 - 3x^2 = -3x^2$$',
        },
        {
          label: 'Step 3: Solve $g\'(x) = 0$',
          content: '$$-3x^2 = 0 \\implies x^2 = 0 \\implies x = 0$$',
        },
      ],
      takeaway: 'Notice $g(x) = 1 - x^3$ has a horizontal tangent at $x = 0$ without having a local extremum there (it is an inflection point).',
    });

    b.num({
      topic,
      sourceRef: 'HH §3.9',
      difficulty: 'Standard',
      prompt: 'Use the tangent line to $f(x) = e^x$ at $a = 0$ to approximate $e^{0.15}$.',
      answer: 1.15,
      display: '$1.15$',
      tolerance: 0.005,
      hint: 'Near $x = 0$, $e^x \\approx 1 + x$.',
      explanation: '$f(0) = 1$ and $f\'(0) = 1$, so $L(x) = 1 + x \\implies L(0.15) = 1.15$.',
      solutionSteps: [
        {
          label: 'Step 1: Evaluate $f(0)$ and $f\'(0)$',
          content: 'For $f(x) = e^x$, we have $f\'(x) = e^x$. At $a = 0$: $f(0) = e^0 = 1$ and $f\'(0) = e^0 = 1$.',
        },
        {
          label: 'Step 2: Build the local linearization $L(x)$',
          content: '$$L(x) = f(0) + f\'(0)(x - 0) = 1 + 1\\cdot x = 1 + x$$',
        },
        {
          label: 'Step 3: Evaluate at $x = 0.15$',
          content: '$$e^{0.15} \\approx L(0.15) = 1 + 0.15 = 1.15$$',
        },
      ],
      takeaway: 'Memorize $e^x \\approx 1 + x$ near $x = 0$ (and since $f\'\'(x) = e^x > 0$, $1.15$ is a slight underestimate of $e^{0.15} \\approx 1.1618$).',
    });
  }

  // =========================================================================
  // TOPIC 4: Differentiability & Piecewise Smoothness (14 problems)
  // =========================================================================
  {
    const topic = 'Differentiability & Smoothness';

    // 4.1 Solve for (a, b) so piecewise is differentiable (HH §2.6) — 7 problems
    const diffAB: [number, number, number][] = [
      [1, 2, 1], // x^2 + 1 vs ax+b at x=1: a=2, b=0
      [2, 1, 3], // x^2 + 3 at x=2: f(2)=7, f'(2)=4 => a=4, b=-1
      [3, 1, -2], // x^2 - 2 at x=3: f(3)=7, f'(3)=6 => a=6, b=-11
      [1, 3, 2], // 3x^2 + 2 at x=1: f(1)=5, f'(1)=6 => a=6, b=-1
      [2, 2, -1], // 2x^2 - 1 at x=2: f(2)=7, f'(2)=8 => a=8, b=-9
      [-1, 2, 5], // 2x^2 + 5 at x=-1: f(-1)=7, f'(-1)=-4 => a=-4, b=3
      [2, 1, 0], // x^2 at x=2: a=4, b=-4
    ];
    for (const [c, k, d] of diffAB) {
      // left: k x^2 + d, right: a x + b at x = c
      const aVal = 2 * k * c;
      const yVal = k * c * c + d;
      const bVal = yVal - aVal * c;
      const leftExpr = fmtQuad(k, 0, d);
      b.num({
        topic,
        sourceRef: 'HH §2.6 • Packet #12',
        difficulty: 'Standard',
        prompt: `Find the value of $b$ so that $f(x) = \\begin{cases} ${fmtQuad(k, 0, d)} & x \\le ${c} \\\\ ax + b & x > ${c} \\end{cases}$ is **differentiable** at $x = ${c}$.`,
        answer: bVal,
        display: `$${bVal}$`,
        hint: `First match slopes at $x = ${c}$ to find $a$, then match function values to solve for $b$.`,
        explanation: `Slope match: $a = ${2 * k}(${c}) = ${aVal}$. Continuity match: $${yVal} = ${aVal}(${c}) + b \\implies b = ${yVal} - ${aVal * c} = ${bVal}$.`,
        solutionSteps: [
          {
            label: `Step 1: State the two conditions for differentiability at $x = ${c}$`,
            content: `For $f$ to be differentiable at $x = ${c}$, it must be both **continuous** ($\\lim_{x\\to ${c}^-} f(x) = \\lim_{x\\to ${c}^+} f(x)$) and have **equal one-sided derivatives** ($f'_-(${c}) = f'_+(${c})$).`,
          },
          {
            label: 'Step 2: Match one-sided derivatives to solve for $a$',
            content: `Differentiate each branch: $\\frac{d}{dx}[${leftExpr}] = ${2 * k}x$ and $\\frac{d}{dx}[ax + b] = a$. Evaluating at $x = ${c}$: $$a = ${2 * k}(${c}) = ${aVal}$$`,
          },
          {
            label: `Step 3: Match branch values for continuity at $x = ${c}$`,
            content: `Left limit: $${k}(${c})^2 ${d === 0 ? '' : signedNum(d)} = ${yVal}$. Right limit: $a(${c}) + b = ${aVal}(${c}) + b = ${aVal * c} + b$. Setting them equal: $$${aVal * c} + b = ${yVal}$$`,
          },
          {
            label: 'Step 4: Solve for $b$',
            content: `$$b = ${yVal} - (${aVal * c}) = ${bVal}$$`,
          },
        ],
        takeaway: 'Notice the linear branch $ax + b$ is literally the tangent line to the parabola at $x = c$—differentiability forces it to share both the point and the slope.',
      });
    }

    // 4.2 Conceptual & Packet #12 differentiability checks — 7 problems
    const diffMcq: { p: string; c: string; d: string[]; h: string; e: string; steps: SolutionStep[]; takeaway: string }[] = [
      {
        p: 'Determine whether $f(x) = \\begin{cases} 2 - x & x \\le 1 \\\\ x^2 - 2x + 2 & x > 1 \\end{cases}$ is continuous and differentiable at $x = 1$.',
        c: 'Continuous at $x = 1$, NOT differentiable ($f\'_-(1) = -1 \\neq 0 = f\'_+(1)$)',
        d: [
          'Both continuous and differentiable at $x = 1$',
          'Neither continuous nor differentiable at $x = 1$',
          'Differentiable at $x = 1$, NOT continuous',
        ],
        h: 'Check $y$-values at $x=1$ first, then compare one-sided derivatives.',
        e: 'Both branches equal $1$ at $x=1$ (continuous), but $f\'_-(1) = -1$ and $f\'_+(1) = 2(1)-2 = 0$, forming a sharp corner.',
        steps: [
          {
            label: 'Step 1: Test continuity at $x = 1$',
            content: 'Compute left and right limits plus $f(1)$: $$\\lim_{x\\to 1^-} (2 - x) = 2 - 1 = 1, \\quad \\lim_{x\\to 1^+} (x^2 - 2x + 2) = 1 - 2 + 2 = 1 = f(1)$$ Since both limits equal $f(1) = 1$, $f$ is **continuous** at $x = 1$.',
          },
          {
            label: 'Step 2: Compute one-sided derivatives at $x = 1$',
            content: 'For $x < 1$, $\\frac{d}{dx}(2 - x) = -1 \\implies f\'_-(1) = -1$. For $x > 1$, $\\frac{d}{dx}(x^2 - 2x + 2) = 2x - 2 \\implies f\'_+(1) = 2(1) - 2 = 0$.',
          },
          {
            label: 'Step 3: Compare slopes and conclude',
            content: 'Because $f\'_-(1) = -1 \\neq 0 = f\'_+(1)$, the graph has a sharp corner at $(1, 1)$, so $f$ is continuous at $x = 1$ but **not differentiable** there.',
          },
        ],
        takeaway: 'Always verify continuity *before* comparing derivatives—if a piecewise function has a jump discontinuity, matching derivatives alone does NOT make it differentiable.',
      },
      {
        p: 'At $x = 0$, why does $f(x) = x^{1/3}$ fail to be differentiable?',
        c: 'Vertical tangent line ($f\'(x) = \\frac{1}{3x^{2/3}} \\to \\infty$)',
        d: ['Jump discontinuity', 'Sharp corner with finite unequal slopes', 'Function is undefined at $x = 0$'],
        h: 'Compute $f\'(x) = \\frac{1}{3}x^{-2/3}$ as $x \\to 0$.',
        e: '$f(x)=x^{1/3}$ is continuous at $0$, but its slope blows up to $+\\infty$ from both sides (vertical tangent).',
        steps: [
          {
            label: 'Step 1: Check continuity at $x = 0$',
            content: '$f(0) = 0^{1/3} = 0$ and $\\lim_{x\\to 0} x^{1/3} = 0$, so $f$ is defined and continuous at $x = 0$.',
          },
          {
            label: 'Step 2: Differentiate using the Power Rule',
            content: '$$f\'(x) = \\frac{1}{3}x^{-2/3} = \\frac{1}{3x^{2/3}}$$ Note $f\'(0)$ is undefined due to division by $0$.',
          },
          {
            label: 'Step 3: Analyze the one-sided limits of $f\'(x)$ as $x \\to 0$',
            content: 'Since $x^{2/3} = (x^{1/3})^2 > 0$ for both $x < 0$ and $x > 0$, $$\\lim_{x\\to 0^-} f\'(x) = +\\infty \\quad \\text{and} \\quad \\lim_{x\\to 0^+} f\'(x) = +\\infty$$ Thus $f$ has a **vertical tangent line** ($x = 0$).',
          },
        ],
        takeaway: 'Distinguish vertical tangent vs. cusp: both have $|f\'(x)| \\to \\infty$, but a vertical tangent has the **same** infinite sign on both sides while a cusp switches from $-\\infty$ to $+\\infty$ (or vice versa).',
      },
      {
        p: 'At $x = 0$, how does $g(x) = x^{2/3}$ fail to be differentiable?',
        c: 'Cusp ($f\'(x) \\to -\\infty$ from the left and $+\\infty$ from the right)',
        d: ['Removable discontinuity', 'Horizontal tangent', 'Finite corner with slopes $\\pm 1$'],
        h: 'Check $g\'(x) = \\frac{2}{3x^{1/3}}$ as $x \\to 0^-$ and $x \\to 0^+$.',
        e: 'Since $g\'(x) \\to -\\infty$ on the left and $+\\infty$ on the right, $g$ has a sharp vertical cusp at $x = 0$.',
        steps: [
          {
            label: 'Step 1: Check continuity and compute $g\'(x)$',
            content: '$g(0) = 0$ is continuous at $x = 0$. Applying the Power Rule: $$g\'(x) = \\frac{2}{3}x^{-1/3} = \\frac{2}{3\\sqrt[3]{x}}$$',
          },
          {
            label: 'Step 2: Evaluate one-sided limits of the slope as $x \\to 0$',
            content: 'As $x \\to 0^-$, $\\sqrt[3]{x} \\to 0^-$ so $g\'(x) \\to -\\infty$. As $x \\to 0^+$, $\\sqrt[3]{x} \\to 0^+$ so $g\'(x) \\to +\\infty$.',
          },
          {
            label: 'Step 3: Classify the non-differentiable point',
            content: 'Opposite infinite one-sided slopes ($-\\infty$ on the left, $+\\infty$ on the right) define a sharp vertical **cusp** at $x = 0$.',
          },
        ],
        takeaway: 'Keep the classic pair straight: $x^{1/3}$ has a vertical tangent (passes smoothly straight up); $x^{2/3}$ has a cusp (comes down steeply and bounces back up steeply).',
      },
      {
        p: 'Which implication is ALWAYS mathematically true?',
        c: 'If $f$ is differentiable at $c$, then $f$ is continuous at $c$',
        d: [
          'If $f$ is continuous at $c$, then $f$ is differentiable at $c$',
          'If $\\lim_{x\\to c} f(x)$ exists, then $f$ is differentiable at $c$',
          'If $f\'(c) = 0$, then $f(c) = 0$',
        ],
        h: 'Think of $f(x) = |x|$ at $x = 0$ as a counterexample to the converse.',
        e: 'Differentiability implies continuity, but continuity does NOT imply differentiability (e.g., $|x|$ is continuous at $0$ but not differentiable there).',
        steps: [
          {
            label: 'Step 1: Prove differentiability implies continuity',
            content: 'If $f\'(c) = \\lim_{x\\to c}\\frac{f(x) - f(c)}{x - c}$ exists, then $$\\lim_{x\\to c}[f(x) - f(c)] = \\lim_{x\\to c}\\left[\\frac{f(x) - f(c)}{x - c}\\cdot(x - c)\\right] = f\'(c)\\cdot 0 = 0$$ Thus $\\lim_{x\\to c} f(x) = f(c)$, so $f$ is continuous at $c$.',
          },
          {
            label: 'Step 2: Eliminate the false statements with counterexamples',
            content: 'For $f(x) = |x|$ at $c = 0$, $f$ is continuous (and $\\lim_{x\\to 0}|x| = 0$ exists), yet $f\'(0)$ does not exist—ruling out choices 2 and 3. For $f(x) = x^2 + 5$, $f\'(0) = 0$ while $f(0) = 5 \\neq 0$—ruling out choice 4.',
          },
          {
            label: 'Step 3: Conclude',
            content: 'Only **differentiability $\\implies$ continuity** is guaranteed for every function.',
          },
        ],
        takeaway: 'Memorize the contrapositive too: if $f$ is NOT continuous at $c$, then $f$ is automatically NOT differentiable at $c$.',
      },
      {
        p: 'At which $x$-value is $f(x) = |3x - 12|$ NOT differentiable?',
        c: '$x = 4$',
        d: ['$x = 0$', '$x = 3$', '$x = -4$'],
        h: 'Absolute value creates a corner where the inside expression equals $0$.',
        e: '$3x - 12 = 0 \\implies x = 4$, where the slope jumps from $-3$ to $+3$.',
        steps: [
          {
            label: 'Step 1: Find where the expression inside the absolute value is zero',
            content: 'Set the inner linear expression equal to $0$: $$3x - 12 = 0 \\implies 3x = 12 \\implies x = 4$$',
          },
          {
            label: 'Step 2: Write $f(x)$ as a piecewise function around $x = 4$',
            content: '$$f(x) = \\begin{cases} -(3x - 12) = -3x + 12 & x < 4 \\\\ 3x - 12 & x \\ge 4 \\end{cases}$$',
          },
          {
            label: 'Step 3: Compare one-sided derivatives at $x = 4$',
            content: '$f\'_-(4) = -3$ and $f\'_+(4) = +3$. Since $-3 \\neq 3$, $f$ has a sharp corner and is not differentiable at **$x = 4$**.',
          },
        ],
        takeaway: 'For any $|ax + b|$ ($a \\neq 0$), the unique corner occurs at the root $x = -b/a$, where the slope jumps from $-|a|$ to $+|a|$.',
      },
      {
        p: 'For $f(x) = \\begin{cases} x^2 & x \\le 2 \\\\ 4x - 4 & x > 2 \\end{cases}$, is $f$ differentiable at $x = 2$?',
        c: 'Yes, both continuous ($f(2)=4$) and $f\'_-(2) = f\'_+(2) = 4$',
        d: [
          'Continuous but NOT differentiable',
          'Neither continuous nor differentiable',
          'Differentiable with $f\'(2) = 2$',
        ],
        h: 'Check both $y$-values and derivatives at $x = 2$.',
        e: '$2^2 = 4 = 4(2)-4$ (continuous) and $2(2) = 4 = 4$ (matching slopes), so $f$ is differentiable at $x = 2$ with $f\'(2)=4$.',
        steps: [
          {
            label: 'Step 1: Check continuity at $x = 2$',
            content: 'Left value: $f(2) = 2^2 = 4$. Right limit: $\\lim_{x\\to 2^+}(4x - 4) = 4(2) - 4 = 4$. Since both equal $4$, $f$ is continuous at $x = 2$.',
          },
          {
            label: 'Step 2: Compute one-sided derivatives at $x = 2$',
            content: 'Left branch: $\\frac{d}{dx}(x^2) = 2x \\implies f\'_-(2) = 2(2) = 4$. Right branch: $\\frac{d}{dx}(4x - 4) = 4 \\implies f\'_+(2) = 4$.',
          },
          {
            label: 'Step 3: Conclude differentiability',
            content: 'Because $f$ is continuous at $x = 2$ AND $f\'_-(2) = f\'_+(2) = 4$, $f$ is **differentiable at $x = 2$** with $f\'(2) = 4$.',
          },
        ],
        takeaway: 'Geometrically, $y = 4x - 4$ is the exact tangent line to $y = x^2$ at $(2, 4)$, so splicing them together produces a smooth transition.',
      },
      {
        p: 'If $f$ is continuous at $x = 3$ and $f\'(x)$ changes smoothly from negative to positive at $x = 3$, what can be concluded?',
        c: '$f\'(3) = 0$ and $f$ has a local minimum at $x = 3$',
        d: [
          '$f$ is not differentiable at $x = 3$',
          '$f$ has a local maximum at $x = 3$',
          '$f(3) = 0$',
        ],
        h: 'A smooth sign change in $f\'$ passes through $0$.',
        e: 'Passing smoothly from $f\' < 0$ to $f\' > 0$ means $f\'(3) = 0$ and $f$ changes from decreasing to increasing (local min).',
        steps: [
          {
            label: 'Step 1: Determine $f\'(3)$ from the smooth sign change',
            content: 'Because $f\'(x)$ changes **smoothly** (continuously) from negative to positive at $x = 3$, the Intermediate Value Theorem forces $f\'(3) = 0$.',
          },
          {
            label: 'Step 2: Apply the First Derivative Test',
            content: '$f\'(x) < 0$ just left of $3$ means $f$ is decreasing; $f\'(x) > 0$ just right of $3$ means $f$ is increasing.',
          },
          {
            label: 'Step 3: Conclude the local extremum',
            content: 'Changing from decreasing to increasing at a continuous point gives a **local minimum** at $x = 3$ (with $f\'(3) = 0$). Note we cannot know the value of $f(3)$ itself.',
          },
        ],
        takeaway: 'Never confuse $f\'(3) = 0$ with $f(3) = 0$: the derivative being zero tells you the tangent is horizontal, not the height of the curve.',
      },
    ];
    for (const dm of diffMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §2.6 • Packet #12',
        difficulty: 'Standard',
        prompt: dm.p,
        correct: dm.c,
        distractors: dm.d,
        hint: dm.h,
        explanation: dm.e,
        solutionSteps: dm.steps,
        takeaway: dm.takeaway,
      });
    }
  }

  // =========================================================================
  // TOPIC 5: Chain Rule — Symbolic & Nested (18 problems)
  // =========================================================================
  {
    const topic = 'Chain Rule (Symbolic & Nested)';

    // 5.1 Numeric Chain Rule evaluations — 10 problems
    const crNum: [number, number, number, number][] = [
      [2, 1, 3, 1], // (2x+1)^3 at x=1 -> 3(3)^2 * 2 = 54
      [3, -2, 4, 1], // (3x-2)^4 at x=1 -> 4(1)^3 * 3 = 12
      [4, -3, 3, 1], // 3(1)^2*4 = 12
      [2, -5, 5, 3], // (2x-5)^5 at x=3 -> 5(1)^4 * 2 = 10
      [-2, 5, 3, 2], // (-2x+5)^3 at x=2 -> 3(1)^2*(-2) = -6
    ];
    for (const [m, b0, n, x0] of crNum) {
      const inner = m * x0 + b0;
      const powVal = Math.pow(inner, n - 1);
      const ans = n * powVal * m;
      const linStr = fmtLinear(m, b0);
      b.num({
        topic,
        sourceRef: 'HH §3.4',
        difficulty: 'Core',
        prompt: `Let $f(x) = (${fmtLinear(m, b0)})^{${n}}$. Find $f'(${x0})$.`,
        answer: ans,
        display: `$${ans}$`,
        hint: `Apply the Chain Rule: $f'(x) = ${n}(${fmtLinear(m, b0)})^{${n - 1}} \\cdot (${m})$.`,
        explanation: `$f'(${x0}) = ${n}(${inner})^{${n - 1}} \\cdot (${m}) = ${ans}$.`,
        solutionSteps: [
          {
            label: 'Step 1: Identify outer and inner functions',
            content: `Write $f(x) = u^{${n}}$ where the inner function is $u(x) = ${linStr}$, so $u'(x) = ${m}$.`,
          },
          {
            label: 'Step 2: Differentiate with the Power Chain Rule',
            content: `$$f'(x) = ${n}u^{${n - 1}}\\cdot u'(x) = ${n}(${linStr})^{${n - 1}}\\cdot (${m}) = ${n * m}(${linStr})^{${n - 1}}$$`,
          },
          {
            label: `Step 3: Evaluate the inner expression at $x = ${x0}$`,
            content: `$$u(${x0}) = ${m}(${x0}) ${signedNum(b0)} = ${inner}$$`,
          },
          {
            label: `Step 4: Substitute and compute $f'(${x0})$`,
            content: `$$f'(${x0}) = ${n}(${inner})^{${n - 1}}\\cdot(${m}) = ${n}\\cdot ${powVal}\\cdot (${m}) = ${ans}$$`,
          },
        ],
        takeaway: 'The #1 Chain Rule error is forgetting to multiply by the inner derivative $u\'(x) = ' + m + '$.',
      });
    }

    // Radical quadratic chain rule (Packet #14b): sqrt(x^2 + bx + c) at clean square
    const radCR: [number, number, number][] = [
      [-7, 0, 8], // sqrt(x^2 - 7x) at x=8 -> (16-7)/(2*sqrt(8)) wait not square -> let's pick clean!
      [-5, 0, 9], // 81-45=36, sqrt=6 -> (18-5)/12 = 13/12
      [3, 0, 1],  // 1+3=4, sqrt=2 -> (2+3)/4 = 5/4
      [-3, 0, 4], // 16-12=4, sqrt=2 -> (8-3)/4 = 5/4
      [8, 0, 1],  // 1+8=9, sqrt=3 -> (2+8)/6 = 5/3
      [-8, 0, 9], // 81-72=9, sqrt=3 -> (18-8)/6 = 5/3
    ];
    for (const [bb, c, x0] of radCR.slice(1)) {
      const inside = x0 * x0 + bb * x0 + c;
      const rt = Math.sqrt(inside);
      const num = 2 * x0 + bb;
      const den = 2 * rt;
      const quadStr = fmtQuad(1, bb, c);
      const duStr = fmtLinear(2, bb);
      b.num({
        topic,
        sourceRef: 'HH §3.4 • Packet #14(b)',
        difficulty: 'Standard',
        prompt: `Let $g(x) = \\sqrt{${fmtQuad(1, bb, c)}}$. Find $g'(${x0})$.`,
        answer: num / den,
        display: `$${fmtFrac(num, den)}$`,
        hint: `Use $\\frac{d}{dx}[\\sqrt{u}] = \\frac{u'}{2\\sqrt{u}}$.`,
        explanation: `$g'(x) = \\frac{${fmtLinear(2, bb)}}{2\\sqrt{${fmtQuad(1, bb, c)}}}$. At $x = ${x0}$: $g'(${x0}) = \\frac{${num}}{2\\sqrt{${inside}}} = ${fmtFrac(num, den)}$.`,
        solutionSteps: [
          {
            label: 'Step 1: Identify outer and inner layers',
            content: `Write $g(x) = \\sqrt{u} = u^{1/2}$ with inner function $u(x) = ${quadStr}$ and inner derivative $u'(x) = ${duStr}$.`,
          },
          {
            label: 'Step 2: Apply the Chain Rule for square roots',
            content: `Using $\\frac{d}{dx}[\\sqrt{u}] = \\frac{u'}{2\\sqrt{u}}$: $$g'(x) = \\frac{${duStr}}{2\\sqrt{${quadStr}}}$$`,
          },
          {
            label: `Step 3: Evaluate $u(${x0})$ and $u'(${x0})$`,
            content: `$u(${x0}) = (${x0})^2 ${signedNum(bb)}(${x0}) = ${x0 * x0} ${signedNum(bb * x0)} = ${inside}$ (so $\\sqrt{${inside}} = ${rt}$), and $u'(${x0}) = 2(${x0}) ${signedNum(bb)} = ${num}$.`,
          },
          {
            label: 'Step 4: Substitute and reduce the fraction',
            content: `$$g'(${x0}) = \\frac{${num}}{2(${rt})} = \\frac{${num}}{${den}} = ${fmtFrac(num, den)}$$`,
          },
        ],
        takeaway: 'Memorize $\\frac{d}{dx}[\\sqrt{u}] = \\frac{u\'}{2\\sqrt{u}}$—it saves time and prevents dropping the factor of $\\frac{1}{2}$ or the inner derivative.',
      });
    }

    // 5.2 Symbolic Chain Rule MCQs (Packet #14a, c, d & nested) — 8 problems
    const crMcq: { p: string; c: string; d: string[]; h: string; e: string; diff: 'Core' | 'Standard' | 'Challenge'; steps: SolutionStep[]; takeaway: string }[] = [
      {
        p: 'Differentiate $y = \\sin(\\sqrt{x})$.',
        c: '$\\frac{\\cos(\\sqrt{x})}{2\\sqrt{x}}$',
        d: ['$\\cos(\\sqrt{x})$', '$\\frac{\\cos(x)}{2\\sqrt{x}}$', '$-\\frac{\\cos(\\sqrt{x})}{2\\sqrt{x}}$'],
        h: 'Outer function is $\\sin(u)$, inner is $u = x^{1/2}$.',
        e: '$y\' = \\cos(\\sqrt{x}) \\cdot \\frac{1}{2\\sqrt{x}} = \\frac{\\cos(\\sqrt{x})}{2\\sqrt{x}}$.',
        diff: 'Core',
        steps: [
          {
            label: 'Step 1: Identify outer and inner functions',
            content: 'Outer function: $\\sin(u)$ with derivative $\\cos(u)$. Inner function: $u = \\sqrt{x} = x^{1/2}$ with derivative $u\' = \\frac{1}{2}x^{-1/2} = \\frac{1}{2\\sqrt{x}}$.',
          },
          {
            label: 'Step 2: Apply the Chain Rule',
            content: 'Keep the inner argument $\\sqrt{x}$ intact inside $\\cos(\\cdot)$ and multiply by $u\'$: $$y\' = \\cos(\\sqrt{x}) \\cdot \\frac{1}{2\\sqrt{x}}$$',
          },
          {
            label: 'Step 3: Combine into a single fraction',
            content: '$$y\' = \\frac{\\cos(\\sqrt{x})}{2\\sqrt{x}}$$',
          },
        ],
        takeaway: 'Never differentiate the inside *inside* the outer derivative—$\\sqrt{x}$ stays inside $\\cos(\\sqrt{x})$, and its derivative $\\frac{1}{2\\sqrt{x}}$ multiplies outside.',
      },
      {
        p: 'Differentiate $y = \\tan^2(x^3)$.',
        c: '$6x^2 \\tan(x^3)\\sec^2(x^3)$',
        d: ['$2\\tan(x^3)\\sec^2(x^3)$', '$6x^2\\sec^2(x^3)$', '$2\\sec^4(x^3)\\cdot 3x^2$'],
        h: 'There are THREE nested layers: $(\\cdot)^2$, $\\tan(\\cdot)$, and $x^3$.',
        e: '$y\' = 2\\tan(x^3) \\cdot \\sec^2(x^3) \\cdot 3x^2 = 6x^2\\tan(x^3)\\sec^2(x^3)$.',
        diff: 'Challenge',
        steps: [
          {
            label: 'Step 1: Rewrite exponent notation to expose all 3 layers',
            content: 'Write $y = [\\tan(x^3)]^2$: outer layer $(\\cdot)^2$, middle layer $\\tan(\\cdot)$, inner layer $x^3$.',
          },
          {
            label: 'Step 2: Peel the layers from outside to inside',
            content: '1. Outer power: $2[\\tan(x^3)]^1$\n2. Middle $\\tan$: $\\cdot \\sec^2(x^3)$\n3. Inner $x^3$: $\\cdot 3x^2$',
          },
          {
            label: 'Step 3: Multiply the factors and simplify',
            content: '$$y\' = 2\\tan(x^3) \\cdot \\sec^2(x^3) \\cdot 3x^2 = 6x^2\\tan(x^3)\\sec^2(x^3)$$',
          },
        ],
        takeaway: 'Whenever you see trig powers like $\\tan^2(x^3)$, immediately rewrite as $[\\tan(x^3)]^2$ so you clearly see the outermost power layer.',
      },
      {
        p: 'Differentiate $F(y) = \\left(\\frac{y - 6}{y + 7}\\right)^3$.',
        c: '$\\frac{39(y - 6)^2}{(y + 7)^4}$',
        d: ['$3\\left(\\frac{y - 6}{y + 7}\\right)^2$', '$\\frac{3(y - 6)^2}{(y + 7)^4}$', '$\\frac{-39(y - 6)^2}{(y + 7)^4}$'],
        h: 'Combine the Power Chain Rule with the Quotient Rule on the inside.',
        e: '$F\'(y) = 3\\left(\\frac{y-6}{y+7}\\right)^2 \\cdot \\frac{(y+7)-(y-6)}{(y+7)^2} = \\frac{39(y-6)^2}{(y+7)^4}$.',
        diff: 'Challenge',
        steps: [
          {
            label: 'Step 1: Apply the outer Power Chain Rule',
            content: 'Let $u = \\frac{y - 6}{y + 7}$, so $F(y) = u^3$ and $$F\'(y) = 3\\left(\\frac{y - 6}{y + 7}\\right)^2 \\cdot \\frac{d}{dy}\\left(\\frac{y - 6}{y + 7}\\right)$$',
          },
          {
            label: 'Step 2: Differentiate the inner quotient',
            content: 'By the Quotient Rule: $$u\' = \\frac{(y + 7)(1) - (y - 6)(1)}{(y + 7)^2} = \\frac{y + 7 - y + 6}{(y + 7)^2} = \\frac{13}{(y + 7)^2}$$',
          },
          {
            label: 'Step 3: Multiply and combine powers of $(y + 7)$',
            content: '$$F\'(y) = 3\\cdot\\frac{(y - 6)^2}{(y + 7)^2}\\cdot\\frac{13}{(y + 7)^2} = \\frac{39(y - 6)^2}{(y + 7)^4}$$',
          },
        ],
        takeaway: 'Notice the denominator power jumps from $2$ to $4$ because $(y+7)^2 \\cdot (y+7)^2 = (y+7)^4$, and $7 - (-6) = +13$.',
      },
      {
        p: 'Differentiate $y = \\cos^3(4x)$.',
        c: '$-12\\cos^2(4x)\\sin(4x)$',
        d: ['$12\\cos^2(4x)\\sin(4x)$', '$-3\\cos^2(4x)\\sin(4x)$', '$-12\\sin^2(4x)$'],
        h: 'Don\'t forget the minus sign from $(\\cos u)\' = -\\sin u$ AND the factor of $4$!',
        e: '$y\' = 3\\cos^2(4x) \\cdot (-\\sin(4x)) \\cdot 4 = -12\\cos^2(4x)\\sin(4x)$.',
        diff: 'Standard',
        steps: [
          {
            label: 'Step 1: Rewrite with explicit brackets for the 3 layers',
            content: 'Write $y = [\\cos(4x)]^3$: outer $(\\cdot)^3$, middle $\\cos(\\cdot)$, inner $4x$.',
          },
          {
            label: 'Step 2: Apply the Chain Rule layer by layer',
            content: '$$y\' = 3[\\cos(4x)]^2 \\cdot (-\\sin(4x)) \\cdot 4$$',
          },
          {
            label: 'Step 3: Combine constants and sign',
            content: 'Multiply $3 \\cdot (-1) \\cdot 4 = -12$: $$y\' = -12\\cos^2(4x)\\sin(4x)$$',
          },
        ],
        takeaway: 'Double-check two common traps on $\\cos^n(kx)$: the negative sign from $(\\cos u)\' = -\\sin u$, and the inner factor $k$.',
      },
      {
        p: 'Differentiate $y = e^{\\sin(2x)}$.',
        c: '$2\\cos(2x)e^{\\sin(2x)}$',
        d: ['$\\cos(2x)e^{\\sin(2x)}$', '$e^{2\\cos(2x)}$', '$-2\\cos(2x)e^{\\sin(2x)}$'],
        h: 'Apply Chain Rule twice: $e^u \\to \\sin(2x) \\to 2x$.',
        e: '$y\' = e^{\\sin(2x)} \\cdot \\cos(2x) \\cdot 2 = 2\\cos(2x)e^{\\sin(2x)}$.',
        diff: 'Standard',
        steps: [
          {
            label: 'Step 1: Identify the outer exponential and its exponent',
            content: 'Use $\\frac{d}{dx}[e^u] = e^u \\cdot u\'$ with $u = \\sin(2x)$.',
          },
          {
            label: 'Step 2: Differentiate the exponent $u = \\sin(2x)$ via Chain Rule',
            content: '$$u\' = \\cos(2x) \\cdot \\frac{d}{dx}(2x) = 2\\cos(2x)$$',
          },
          {
            label: 'Step 3: Multiply $e^u$ by $u\'$',
            content: '$$y\' = e^{\\sin(2x)} \\cdot 2\\cos(2x) = 2\\cos(2x)e^{\\sin(2x)}$$',
          },
        ],
        takeaway: 'In $\\frac{d}{dx}[e^{u(x)}]$, the original exponential $e^{u(x)}$ ALWAYS survives untouched as a factor—never replace the exponent with $u\'(x)$.',
      },
      {
        p: 'Differentiate $y = \\ln(\\sec x + \\tan x)$.',
        c: '$\\sec x$',
        d: ['$\\tan x$', '$\\frac{1}{\\sec x + \\tan x}$', '$\\sec^2 x$'],
        h: 'Factor $\\sec x$ out of the numerator $(\\sec x\\tan x + \\sec^2 x)$.',
        e: '$y\' = \\frac{\\sec x\\tan x + \\sec^2 x}{\\sec x + \\tan x} = \\frac{\\sec x(\\tan x + \\sec x)}{\\sec x + \\tan x} = \\sec x$.',
        diff: 'Challenge',
        steps: [
          {
            label: 'Step 1: Apply the logarithmic Chain Rule $\\frac{d}{dx}[\\ln u] = \\frac{u\'}{u}$',
            content: 'Let $u = \\sec x + \\tan x$. Recall $(\\sec x)\' = \\sec x\\tan x$ and $(\\tan x)\' = \\sec^2 x$, so $u\' = \\sec x\\tan x + \\sec^2 x$.',
          },
          {
            label: 'Step 2: Form the quotient $u\'/u$',
            content: '$$y\' = \\frac{\\sec x\\tan x + \\sec^2 x}{\\sec x + \\tan x}$$',
          },
          {
            label: 'Step 3: Factor the numerator and cancel',
            content: 'Factor $\\sec x$ from the numerator: $$y\' = \\frac{\\sec x(\\tan x + \\sec x)}{\\sec x + \\tan x} = \\sec x$$',
          },
        ],
        takeaway: 'Remember this identity in reverse too—it proves the classic antiderivative $\\int \\sec x\\,dx = \\ln|\\sec x + \\tan x| + C$.',
      },
      {
        p: 'Differentiate $y = (3x^2 + 1)^{-4}$.',
        c: '$\\frac{-24x}{(3x^2 + 1)^5}$',
        d: ['$\\frac{-4}{(3x^2 + 1)^5}$', '$\\frac{-24x}{(3x^2 + 1)^3}$', '$\\frac{24x}{(3x^2 + 1)^5}$'],
        h: 'Decrement $-4$ to $-5$, and multiply by $(3x^2+1)\' = 6x$.',
        e: '$y\' = -4(3x^2+1)^{-5}(6x) = \\frac{-24x}{(3x^2+1)^5}$.',
        diff: 'Core',
        steps: [
          {
            label: 'Step 1: Identify outer power and inner quadratic',
            content: 'Let $u = 3x^2 + 1$ ($u\' = 6x$), so $y = u^{-4}$.',
          },
          {
            label: 'Step 2: Apply the Power Chain Rule',
            content: 'Subtract $1$ from the negative exponent: $-4 - 1 = -5$. $$y\' = -4(3x^2 + 1)^{-5}\\cdot (6x)$$',
          },
          {
            label: 'Step 3: Simplify and rewrite with a positive exponent',
            content: '$$y\' = -24x(3x^2 + 1)^{-5} = \\frac{-24x}{(3x^2 + 1)^5}$$',
          },
        ],
        takeaway: 'Be careful subtracting $1$ from negative powers: $-4 - 1 = -5$ (not $-3$).',
      },
      {
        p: 'Differentiate $y = \\sqrt{1 + \\sqrt{x}}$.',
        c: '$\\frac{1}{4\\sqrt{x}\\sqrt{1 + \\sqrt{x}}}$',
        d: ['$\\frac{1}{2\\sqrt{1 + \\sqrt{x}}}$', '$\\frac{1}{2\\sqrt{x}\\sqrt{1 + \\sqrt{x}}}$', '$\\frac{\\sqrt{x}}{4\\sqrt{1 + \\sqrt{x}}}$'],
        h: 'Apply the square-root derivative rule twice.',
        e: '$y\' = \\frac{1}{2\\sqrt{1+\\sqrt{x}}} \\cdot \\frac{1}{2\\sqrt{x}} = \\frac{1}{4\\sqrt{x}\\sqrt{1+\\sqrt{x}}}$.',
        diff: 'Challenge',
        steps: [
          {
            label: 'Step 1: Set up the outer square-root Chain Rule',
            content: 'Let $u = 1 + \\sqrt{x}$, so $y = \\sqrt{u}$ and $y\' = \\frac{1}{2\\sqrt{u}}\\cdot u\' = \\frac{1}{2\\sqrt{1 + \\sqrt{x}}}\\cdot\\frac{d}{dx}(1 + \\sqrt{x})$.',
          },
          {
            label: 'Step 2: Differentiate the inner expression $1 + \\sqrt{x}$',
            content: '$$\\frac{d}{dx}(1 + x^{1/2}) = 0 + \\frac{1}{2}x^{-1/2} = \\frac{1}{2\\sqrt{x}}$$',
          },
          {
            label: 'Step 3: Multiply the two fractions',
            content: '$$y\' = \\frac{1}{2\\sqrt{1 + \\sqrt{x}}} \\cdot \\frac{1}{2\\sqrt{x}} = \\frac{1}{4\\sqrt{x}\\sqrt{1 + \\sqrt{x}}}$$',
          },
        ],
        takeaway: 'Two nested square roots bring down two factors of $\\frac{1}{2}$, producing $\\frac{1}{4}$ in the denominator.',
      },
    ];
    for (const q of crMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §3.4 • Packet #14',
        difficulty: q.diff,
        prompt: q.p,
        correct: q.c,
        distractors: q.d,
        hint: q.h,
        explanation: q.e,
        solutionSteps: q.steps,
        takeaway: q.takeaway,
      });
    }
  }

  // =========================================================================
  // TOPIC 6: Chain, Product & Quotient Rules from Tables (14 problems)
  // =========================================================================
  {
    const topic = 'Derivatives from Tables';

    // Table 1 (Packet #15 exact table) + Table 2 (fresh table)
    const tables = [
      {
        headers: ['$x$', '$f(x)$', '$g(x)$', "$f'(x)$", "$g'(x)$"],
        data: {
          1: { f: 3, g: 2, fp: 4, gp: 6 },
          2: { f: 1, g: 8, fp: 5, gp: 7 },
          3: { f: 7, g: 2, fp: 7, gp: 9 },
        } as Record<number, { f: number; g: number; fp: number; gp: number }>,
      },
      {
        headers: ['$x$', '$f(x)$', '$g(x)$', "$f'(x)$", "$g'(x)$"],
        data: {
          1: { f: 2, g: 3, fp: -4, gp: 5 },
          2: { f: 3, g: 1, fp: 6, gp: -2 },
          3: { f: 1, g: 2, fp: 3, gp: 8 },
        } as Record<number, { f: number; g: number; fp: number; gp: number }>,
      },
    ];

    for (const tab of tables) {
      const rows = [1, 2, 3].map((x) => [
        String(x),
        String(tab.data[x].f),
        String(tab.data[x].g),
        String(tab.data[x].fp),
        String(tab.data[x].gp),
      ]);
      const tableObj = { headers: tab.headers, rows };

      // 1) h(x) = f(g(x)) at x = 1
      {
        const g1 = tab.data[1].g;
        const ans = tab.data[g1].fp * tab.data[1].gp;
        b.num({
          topic,
          sourceRef: 'HH §3.4 • Packet #15',
          difficulty: 'Core',
          prompt: 'Using the table below, if $h(x) = f(g(x))$, find $h\'(1)$.',
          table: tableObj,
          answer: ans,
          display: `$${ans}$`,
          hint: '$h\'(1) = f\'(g(1)) \\cdot g\'(1)$.',
          explanation: `$h'(1) = f'(g(1)) \\cdot g'(1) = f'(${g1}) \\cdot (${tab.data[1].gp}) = (${tab.data[g1].fp})(${tab.data[1].gp}) = ${ans}$.`,
          solutionSteps: [
            {
              label: 'Step 1: Write the Chain Rule formula',
              content: 'For $h(x) = f(g(x))$, the Chain Rule gives $h\'(x) = f\'(g(x)) \\cdot g\'(x)$, so at $x = 1$: $$h\'(1) = f\'(g(1)) \\cdot g\'(1)$$',
            },
            {
              label: 'Step 2: Read the $x = 1$ row from the table',
              content: `From row $x = 1$: $g(1) = ${g1}$ and $g'(1) = ${tab.data[1].gp}$. Substitute these in: $$h'(1) = f'(${g1}) \\cdot (${tab.data[1].gp})$$`,
            },
            {
              label: `Step 3: Look up $f'(${g1})$ in row $x = ${g1}$ and multiply`,
              content: `From row $x = ${g1}$, $f'(${g1}) = ${tab.data[g1].fp}$. Therefore: $$h'(1) = (${tab.data[g1].fp})(${tab.data[1].gp}) = ${ans}$$`,
            },
          ],
          takeaway: 'Never evaluate $f\'$ at $x = 1$—you must look up $f\'$ at the inner output $g(1) = ' + g1 + '$.',
        });
      }
      // 2) H(x) = g(f(x)) at x = 1
      {
        const f1 = tab.data[1].f;
        const ans = tab.data[f1].gp * tab.data[1].fp;
        b.num({
          topic,
          sourceRef: 'HH §3.4 • Packet #15',
          difficulty: 'Core',
          prompt: 'Using the table below, if $H(x) = g(f(x))$, find $H\'(1)$.',
          table: tableObj,
          answer: ans,
          display: `$${ans}$`,
          hint: '$H\'(1) = g\'(f(1)) \\cdot f\'(1)$.',
          explanation: `$H'(1) = g'(f(1)) \\cdot f'(1) = g'(${f1}) \\cdot (${tab.data[1].fp}) = (${tab.data[f1].gp})(${tab.data[1].fp}) = ${ans}$.`,
          solutionSteps: [
            {
              label: 'Step 1: Write the Chain Rule formula',
              content: 'For $H(x) = g(f(x))$, the outer function is $g$ and inner is $f$: $$H\'(1) = g\'(f(1)) \\cdot f\'(1)$$',
            },
            {
              label: 'Step 2: Read $f(1)$ and $f\'(1)$ from row $x = 1$',
              content: `From row $x = 1$: $f(1) = ${f1}$ and $f'(1) = ${tab.data[1].fp}$, so $$H'(1) = g'(${f1}) \\cdot (${tab.data[1].fp})$$`,
            },
            {
              label: `Step 3: Look up $g'(${f1})$ in row $x = ${f1}$ and multiply`,
              content: `From row $x = ${f1}$, $g'(${f1}) = ${tab.data[f1].gp}$. Multiplying gives: $$H'(1) = (${tab.data[f1].gp})(${tab.data[1].fp}) = ${ans}$$`,
            },
          ],
          takeaway: 'Notice $H(x) = g(f(x))$ reverses the order compared to $f(g(x))$: always evaluate the outer derivative at the inner function\'s value.',
        });
      }
      // 3) P(x) = f(x) g(x) at x = 2
      {
        const d2 = tab.data[2];
        const ans = d2.fp * d2.g + d2.f * d2.gp;
        b.num({
          topic,
          sourceRef: 'HH §3.3',
          difficulty: 'Core',
          prompt: 'Using the table below, if $P(x) = f(x)\\cdot g(x)$, find $P\'(2)$.',
          table: tableObj,
          answer: ans,
          display: `$${ans}$`,
          hint: 'Product Rule: $P\'(2) = f\'(2)g(2) + f(2)g\'(2)$.',
          explanation: `$P'(2) = (${d2.fp})(${d2.g}) + (${d2.f})(${d2.gp}) = ${d2.fp * d2.g} + ${d2.f * d2.gp} = ${ans}$.`,
          solutionSteps: [
            {
              label: 'Step 1: State the Product Rule at $x = 2$',
              content: 'For $P(x) = f(x)g(x)$: $$P\'(2) = f\'(2)g(2) + f(2)g\'(2)$$',
            },
            {
              label: 'Step 2: Extract all four values from row $x = 2$',
              content: `From row $x = 2$: $f(2) = ${d2.f}$, $g(2) = ${d2.g}$, $f'(2) = ${d2.fp}$, and $g'(2) = ${d2.gp}$.`,
            },
            {
              label: 'Step 3: Substitute and evaluate',
              content: `$$P'(2) = (${d2.fp})(${d2.g}) + (${d2.f})(${d2.gp}) = ${d2.fp * d2.g} ${signedNum(d2.f * d2.gp)} = ${ans}$$`,
            },
          ],
          takeaway: 'A classic trap is computing $f\'(2)g\'(2)$—always use $f\'g + fg\'$ for a product.',
        });
      }
      // 4) Q(x) = f(x) / g(x) at x = 3
      {
        const d3 = tab.data[3];
        const num = d3.fp * d3.g - d3.f * d3.gp;
        const den = d3.g * d3.g;
        b.num({
          topic,
          sourceRef: 'HH §3.3',
          difficulty: 'Standard',
          prompt: 'Using the table below, if $Q(x) = \\frac{f(x)}{g(x)}$, find $Q\'(3)$.',
          table: tableObj,
          answer: num / den,
          display: `$${fmtFrac(num, den)}$`,
          hint: 'Quotient Rule: $Q\'(3) = \\frac{f\'(3)g(3) - f(3)g\'(3)}{[g(3)]^2}$.',
          explanation: `$Q'(3) = \\frac{(${d3.fp})(${d3.g}) - (${d3.f})(${d3.gp})}{(${d3.g})^2} = ${fmtFrac(num, den)}$.`,
          solutionSteps: [
            {
              label: 'Step 1: State the Quotient Rule at $x = 3$',
              content: 'For $Q(x) = \\frac{f(x)}{g(x)}$: $$Q\'(3) = \\frac{g(3)f\'(3) - f(3)g\'(3)}{[g(3)]^2}$$',
            },
            {
              label: 'Step 2: Read row $x = 3$ from the table',
              content: `From row $x = 3$: $f(3) = ${d3.f}$, $g(3) = ${d3.g}$, $f'(3) = ${d3.fp}$, and $g'(3) = ${d3.gp}$.`,
            },
            {
              label: 'Step 3: Substitute into the Quotient Rule',
              content: `$$Q'(3) = \\frac{(${d3.g})(${d3.fp}) - (${d3.f})(${d3.gp})}{(${d3.g})^2} = \\frac{${d3.fp * d3.g} - ${d3.f * d3.gp}}{${den}}$$`,
            },
            {
              label: 'Step 4: Simplify the fraction',
              content: `$$Q'(3) = \\frac{${num}}{${den}} = ${fmtFrac(num, den)}$$`,
            },
          ],
          takeaway: 'Check both Quotient Rule habits: put $g(3)f\'(3)$ first in the subtraction, and square $g(3)$ (not $g\'(3)$) in the denominator.',
        });
      }
      // 5) K(x) = [f(x)]^2 at x = 1
      {
        const d1 = tab.data[1];
        const ans = 2 * d1.f * d1.fp;
        b.num({
          topic,
          sourceRef: 'HH §3.4',
          difficulty: 'Core',
          prompt: 'Using the table below, if $K(x) = [f(x)]^2$, find $K\'(1)$.',
          table: tableObj,
          answer: ans,
          display: `$${ans}$`,
          hint: 'Chain Rule: $K\'(1) = 2 f(1) f\'(1)$.',
          explanation: `$K'(1) = 2(${d1.f})(${d1.fp}) = ${ans}$.`,
          solutionSteps: [
            {
              label: 'Step 1: Apply the Power Chain Rule',
              content: 'For $K(x) = [f(x)]^2$, differentiate the square and multiply by the inner derivative $f\'(x)$: $$K\'(x) = 2f(x)\\cdot f\'(x)$$',
            },
            {
              label: 'Step 2: Read $f(1)$ and $f\'(1)$ from row $x = 1$',
              content: `From row $x = 1$: $f(1) = ${d1.f}$ and $f'(1) = ${d1.fp}$.`,
            },
            {
              label: 'Step 3: Substitute and multiply',
              content: `$$K'(1) = 2(${d1.f})(${d1.fp}) = ${ans}$$`,
            },
          ],
          takeaway: 'Never write $([f(x)]^2)\' = [f\'(x)]^2$—it is $2f(x)f\'(x)$ by the Chain Rule (or equivalently Product Rule on $f\\cdot f$).',
        });
      }
      // 6) M(x) = f(x^2 + 1) at x = 1
      {
        const ans = tab.data[2].fp * 2;
        b.num({
          topic,
          sourceRef: 'HH §3.4',
          difficulty: 'Standard',
          prompt: 'Using the table below, if $M(x) = f(x^2 + 1)$, find $M\'(1)$.',
          table: tableObj,
          answer: ans,
          display: `$${ans}$`,
          hint: '$M\'(x) = f\'(x^2 + 1) \\cdot 2x$.',
          explanation: `$M'(1) = f'(1^2 + 1) \\cdot 2(1) = f'(2) \\cdot 2 = (${tab.data[2].fp})(2) = ${ans}$.`,
          solutionSteps: [
            {
              label: 'Step 1: Apply the Chain Rule symbolically',
              content: 'Outer function is $f(u)$ and inner function is $u = x^2 + 1$ ($u\' = 2x$): $$M\'(x) = f\'(x^2 + 1)\\cdot 2x$$',
            },
            {
              label: 'Step 2: Substitute $x = 1$ to find the input to $f\'$',
              content: 'At $x = 1$, $x^2 + 1 = 1^2 + 1 = 2$ and $2x = 2(1) = 2$, so $$M\'(1) = f\'(2)\\cdot 2$$',
            },
            {
              label: 'Step 3: Look up $f\'(2)$ in row $x = 2$ and multiply',
              content: `From row $x = 2$, $f'(2) = ${tab.data[2].fp}$, giving $$M'(1) = (${tab.data[2].fp})(2) = ${ans}$$`,
            },
          ],
          takeaway: 'Watch both details on $f(u(x))$: shift the table lookup to $u(1) = 2$, AND multiply by $u\'(1) = 2$.',
        });
      }
      // 7) N(x) = f(g(3)) -> f(g(x)) at x = 3
      {
        const g3 = tab.data[3].g;
        const ans = tab.data[g3].fp * tab.data[3].gp;
        b.num({
          topic,
          sourceRef: 'HH §3.4 • Packet #15',
          difficulty: 'Standard',
          prompt: 'Using the table below, if $N(x) = f(g(x))$, find $N\'(3)$.',
          table: tableObj,
          answer: ans,
          display: `$${ans}$`,
          hint: '$N\'(3) = f\'(g(3)) \\cdot g\'(3)$.',
          explanation: `$N'(3) = f'(${g3}) \\cdot (${tab.data[3].gp}) = (${tab.data[g3].fp})(${tab.data[3].gp}) = ${ans}$.`,
          solutionSteps: [
            {
              label: 'Step 1: Set up the Chain Rule at $x = 3$',
              content: 'For $N(x) = f(g(x))$: $$N\'(3) = f\'(g(3)) \\cdot g\'(3)$$',
            },
            {
              label: 'Step 2: Read row $x = 3$ from the table',
              content: `From row $x = 3$: $g(3) = ${g3}$ and $g'(3) = ${tab.data[3].gp}$. Thus: $$N'(3) = f'(${g3}) \\cdot (${tab.data[3].gp})$$`,
            },
            {
              label: `Step 3: Look up $f'(${g3})$ in row $x = ${g3}$ and multiply`,
              content: `From row $x = ${g3}$, $f'(${g3}) = ${tab.data[g3].fp}$, so $$N'(3) = (${tab.data[g3].fp})(${tab.data[3].gp}) = ${ans}$$`,
            },
          ],
          takeaway: 'Always trace compositions in two table hops: first find $g(3)$ in row $3$, then jump to row $g(3) = ' + g3 + '$ to read $f\'(' + g3 + ')$.',
        });
      }
    }
  }

  // =========================================================================
  // TOPIC 7: Trig, Exp, Log & Inverse Trig Derivatives (20 problems)
  // =========================================================================
  {
    const topic = 'Trig, Exp, Log & Inverse Trig';

    const derivMcq: { p: string; c: string; d: string[]; h: string; e: string; ref: string; diff: 'Core' | 'Standard' | 'Challenge'; steps: SolutionStep[]; takeaway: string }[] = [
      {
        p: 'Differentiate $y = \\arcsin(e^x)$.',
        c: '$\\frac{e^x}{\\sqrt{1 - e^{2x}}}$',
        d: ['$\\frac{1}{\\sqrt{1 - e^{2x}}}$', '$\\frac{e^x}{1 + e^{2x}}$', '$\\frac{e^x}{\\sqrt{1 - e^x}}$'],
        h: 'Use $\\frac{d}{dx}[\\arcsin u] = \\frac{u\'}{\\sqrt{1 - u^2}}$ with $u = e^x$.',
        e: '$y\' = \\frac{e^x}{\\sqrt{1 - (e^x)^2}} = \\frac{e^x}{\\sqrt{1 - e^{2x}}}$.',
        ref: 'HH §3.6 • Packet #14(g)',
        diff: 'Standard',
        steps: [
          {
            label: 'Step 1: Recall the $\\arcsin$ Chain Rule formula',
            content: 'Use $\\frac{d}{dx}[\\arcsin(u)] = \\frac{u\'}{\\sqrt{1 - u^2}}$ with $u = e^x$.',
          },
          {
            label: 'Step 2: Compute $u\'$ and $u^2$',
            content: '$u\' = \\frac{d}{dx}(e^x) = e^x$, and $u^2 = (e^x)^2 = e^{2x}$.',
          },
          {
            label: 'Step 3: Substitute and simplify',
            content: '$$y\' = \\frac{e^x}{\\sqrt{1 - (e^x)^2}} = \\frac{e^x}{\\sqrt{1 - e^{2x}}}$$',
          },
        ],
        takeaway: 'Remember exponent rules when squaring exponentials: $(e^x)^2 = e^{2x}$ (not $e^{x^2}$), and $\\arcsin$ has a square root with $1 - u^2$.',
      },
      {
        p: 'Differentiate $y = \\arctan(3x)$.',
        c: '$\\frac{3}{1 + 9x^2}$',
        d: ['$\\frac{1}{1 + 9x^2}$', '$\\frac{3}{1 + 3x^2}$', '$\\frac{3}{\\sqrt{1 - 9x^2}}$'],
        h: 'Use $\\frac{d}{dx}[\\arctan u] = \\frac{u\'}{1 + u^2}$ with $u = 3x$.',
        e: '$y\' = \\frac{3}{1 + (3x)^2} = \\frac{3}{1 + 9x^2}$.',
        ref: 'HH §3.6',
        diff: 'Core',
        steps: [
          {
            label: 'Step 1: Identify the $\\arctan$ Chain Rule',
            content: 'Use $\\frac{d}{dx}[\\arctan(u)] = \\frac{u\'}{1 + u^2}$ with inner function $u = 3x$.',
          },
          {
            label: 'Step 2: Compute $u\'$ and $u^2$',
            content: '$u\' = 3$ and $u^2 = (3x)^2 = 9x^2$.',
          },
          {
            label: 'Step 3: Substitute into the formula',
            content: '$$y\' = \\frac{3}{1 + (3x)^2} = \\frac{3}{1 + 9x^2}$$',
          },
        ],
        takeaway: 'Square the *entire* inner expression: $(3x)^2 = 9x^2$, not $3x^2$, and remember $\\arctan$ has NO square root in its denominator.',
      },
      {
        p: 'Differentiate $y = \\arccos(2x)$.',
        c: '$\\frac{-2}{\\sqrt{1 - 4x^2}}$',
        d: ['$\\frac{2}{\\sqrt{1 - 4x^2}}$', '$\\frac{-1}{\\sqrt{1 - 4x^2}}$', '$\\frac{-2}{1 + 4x^2}$'],
        h: 'Remember $\\frac{d}{dx}[\\arccos u] = -\\frac{u\'}{\\sqrt{1 - u^2}}$.',
        e: '$y\' = -\\frac{2}{\\sqrt{1 - (2x)^2}} = \\frac{-2}{\\sqrt{1 - 4x^2}}$.',
        ref: 'HH §3.6',
        diff: 'Standard',
        steps: [
          {
            label: 'Step 1: Recall the $\\arccos$ derivative rule',
            content: 'Since $\\arccos$ is a co-function, it carries a minus sign: $\\frac{d}{dx}[\\arccos(u)] = -\\frac{u\'}{\\sqrt{1 - u^2}}$.',
          },
          {
            label: 'Step 2: Identify $u$, $u\'$, and $u^2$',
            content: 'Here $u = 2x$, so $u\' = 2$ and $u^2 = (2x)^2 = 4x^2$.',
          },
          {
            label: 'Step 3: Substitute and conclude',
            content: '$$y\' = -\\frac{2}{\\sqrt{1 - (2x)^2}} = \\frac{-2}{\\sqrt{1 - 4x^2}}$$',
          },
        ],
        takeaway: 'Every "co-" trig and inverse trig function ($\\cos, \\cot, \\csc, \\arccos, \\operatorname{arccot}, \\operatorname{arccsc}$) has a negative derivative.',
      },
      {
        p: 'Differentiate $y = \\ln(x^2 e^x)$ by expanding with log laws first.',
        c: '$\\frac{2}{x} + 1$',
        d: ['$\\frac{2}{x} + e^x$', '$\\frac{1}{x^2 e^x}$', '$\\frac{2x}{e^x}$'],
        h: 'Rewrite $\\ln(x^2 e^x) = 2\\ln x + x$.',
        e: '$\\ln(x^2 e^x) = 2\\ln x + \\ln(e^x) = 2\\ln x + x \\implies y\' = \\frac{2}{x} + 1$.',
        ref: 'HH §3.6 • Packet #14(h)',
        diff: 'Core',
        steps: [
          {
            label: 'Step 1: Expand using logarithm product and power rules',
            content: '$$y = \\ln(x^2 e^x) = \\ln(x^2) + \\ln(e^x) = 2\\ln x + x$$',
          },
          {
            label: 'Step 2: Differentiate term by term',
            content: 'Using $\\frac{d}{dx}[\\ln x] = \\frac{1}{x}$ and $\\frac{d}{dx}[x] = 1$: $$y\' = 2\\cdot\\frac{1}{x} + 1$$',
          },
          {
            label: 'Step 3: Simplify',
            content: '$$y\' = \\frac{2}{x} + 1$$',
          },
        ],
        takeaway: 'Expanding with log laws BEFORE differentiating turns products/quotients/powers inside $\\ln(\\cdot)$ into trivial sums.',
      },
      {
        p: 'Differentiate $y = 2^{-t^2}$.',
        c: '$(-2t\\ln 2)\\cdot 2^{-t^2}$',
        d: ['$-2t\\cdot 2^{-t^2}$', '$-t^2 \\cdot 2^{-t^2 - 1}$', '$(2t\\ln 2)\\cdot 2^{-t^2}$'],
        h: 'Use $\\frac{d}{dt}[b^u] = (\\ln b)\\cdot b^u \\cdot u\'$.',
        e: '$y\' = (\\ln 2) \\cdot 2^{-t^2} \\cdot (-2t) = (-2t\\ln 2)2^{-t^2}$.',
        ref: 'HH §3.2, §3.4 • Packet #14(j)',
        diff: 'Standard',
        steps: [
          {
            label: 'Step 1: Recall the general exponential Chain Rule',
            content: 'For base $b > 0$, $\\frac{d}{dt}[b^u] = (\\ln b)\\cdot b^u \\cdot u\'$. Here $b = 2$ and $u = -t^2$.',
          },
          {
            label: 'Step 2: Differentiate the exponent $u = -t^2$',
            content: '$$u\' = \\frac{d}{dt}(-t^2) = -2t$$',
          },
          {
            label: 'Step 3: Substitute and group factors',
            content: '$$y\' = (\\ln 2)\\cdot 2^{-t^2} \\cdot (-2t) = (-2t\\ln 2)\\cdot 2^{-t^2}$$',
          },
        ],
        takeaway: 'Do NOT apply the Power Rule to $2^{-t^2}$ (the variable is in the exponent, not the base), and never drop the $\\ln 2$ scaling factor for non-$e$ bases.',
      },
      {
        p: 'Differentiate $y = 5^{3x}$.',
        c: '$3(\\ln 5)\\cdot 5^{3x}$',
        d: ['$3\\cdot 5^{3x}$', '$3x\\cdot 5^{3x-1}$', '$(\\ln 5)\\cdot 5^{3x}$'],
        h: 'Don\'t forget BOTH $\\ln 5$ and the Chain Rule factor $3$!',
        e: '$y\' = (\\ln 5)\\cdot 5^{3x} \\cdot 3 = 3(\\ln 5)5^{3x}$.',
        ref: 'HH §3.2, §3.4',
        diff: 'Core',
        steps: [
          {
            label: 'Step 1: Set up the exponential Chain Rule',
            content: 'Use $\\frac{d}{dx}[b^u] = (\\ln b)\\cdot b^u \\cdot u\'$ with base $b = 5$ and exponent $u = 3x$.',
          },
          {
            label: 'Step 2: Differentiate the inner exponent',
            content: '$$u\' = \\frac{d}{dx}(3x) = 3$$',
          },
          {
            label: 'Step 3: Combine factors',
            content: '$$y\' = (\\ln 5)\\cdot 5^{3x} \\cdot 3 = 3(\\ln 5)\\cdot 5^{3x}$$',
          },
        ],
        takeaway: 'Quick check: $5^{3x} = e^{(3\\ln 5)x}$, whose derivative immediately pulls down the constant $3\\ln 5$.',
      },
      {
        p: 'Differentiate $h(\\theta) = \\theta\\csc\\theta - \\cot\\theta$.',
        c: '$\\csc\\theta - \\theta\\csc\\theta\\cot\\theta + \\csc^2\\theta$',
        d: [
          '$\\csc\\theta + \\theta\\csc\\theta\\cot\\theta - \\csc^2\\theta$',
          '$-\\theta\\csc\\theta\\cot\\theta + \\csc^2\\theta$',
          '$\\csc\\theta - \\theta\\csc^2\\theta$',
        ],
        h: 'Recall $(\\csc\\theta)\' = -\\csc\\theta\\cot\\theta$ and $(\\cot\\theta)\' = -\\csc^2\\theta$.',
        e: 'Product Rule on $\\theta\\csc\\theta$ gives $\\csc\\theta - \\theta\\csc\\theta\\cot\\theta$, and $-(\\cot\\theta)\' = +\\csc^2\\theta$.',
        ref: 'HH §3.5 • Packet #14(f)',
        diff: 'Challenge',
        steps: [
          {
            label: 'Step 1: Split into two terms and identify rules',
            content: 'Apply the Product Rule to $\\theta\\csc\\theta$ and the standard trig rule to $-\\cot\\theta$. Recall $(\\csc\\theta)\' = -\\csc\\theta\\cot\\theta$ and $(\\cot\\theta)\' = -\\csc^2\\theta$.',
          },
          {
            label: 'Step 2: Differentiate the product $\\theta\\csc\\theta$',
            content: '$$\\frac{d}{d\\theta}[\\theta\\csc\\theta] = (1)\\csc\\theta + \\theta(-\\csc\\theta\\cot\\theta) = \\csc\\theta - \\theta\\csc\\theta\\cot\\theta$$',
          },
          {
            label: 'Step 3: Differentiate $-\\cot\\theta$ and combine',
            content: '$$\\frac{d}{d\\theta}[-\\cot\\theta] = -(-\\csc^2\\theta) = +\\csc^2\\theta$$ Combining both parts gives: $$h\'(\\theta) = \\csc\\theta - \\theta\\csc\\theta\\cot\\theta + \\csc^2\\theta$$',
          },
        ],
        takeaway: 'Track every minus sign carefully: both $\\csc\\theta$ and $\\cot\\theta$ have negative derivatives, so $-\\frac{d}{d\\theta}(\\cot\\theta)$ flips to $+\\csc^2\\theta$.',
      },
      {
        p: 'Differentiate $y = \\sec(5x)$.',
        c: '$5\\sec(5x)\\tan(5x)$',
        d: ['$\\sec(5x)\\tan(5x)$', '$5\\sec^2(5x)$', '$-5\\sec(5x)\\tan(5x)$'],
        h: 'Recall $(\\sec u)\' = \\sec u\\tan u \\cdot u\'$.',
        e: '$y\' = \\sec(5x)\\tan(5x) \\cdot 5 = 5\\sec(5x)\\tan(5x)$.',
        ref: 'HH §3.5',
        diff: 'Core',
        steps: [
          {
            label: 'Step 1: Recall the $\\sec$ Chain Rule',
            content: 'Use $\\frac{d}{dx}[\\sec(u)] = \\sec(u)\\tan(u)\\cdot u\'$ with $u = 5x$.',
          },
          {
            label: 'Step 2: Differentiate the inner argument $u = 5x$',
            content: '$u\' = 5$, and keep $5x$ inside BOTH $\\sec$ and $\\tan$.',
          },
          {
            label: 'Step 3: Multiply and simplify',
            content: '$$y\' = \\sec(5x)\\tan(5x) \\cdot 5 = 5\\sec(5x)\\tan(5x)$$',
          },
        ],
        takeaway: 'Keep $(\\sec u)\' = \\sec u\\tan u\\cdot u\'$ distinct from $(\\tan u)\' = \\sec^2 u\\cdot u\'$.',
      },
      {
        p: 'Differentiate $y = \\cot(x^2)$.',
        c: '$-2x\\csc^2(x^2)$',
        d: ['$2x\\csc^2(x^2)$', '$-2x\\sec^2(x^2)$', '$-\\csc^2(x^2)$'],
        h: 'Co-functions always carry a minus sign: $(\\cot u)\' = -\\csc^2(u)\\cdot u\'$.',
        e: '$y\' = -\\csc^2(x^2)\\cdot 2x = -2x\\csc^2(x^2)$.',
        ref: 'HH §3.5',
        diff: 'Core',
        steps: [
          {
            label: 'Step 1: Recall the $\\cot$ Chain Rule',
            content: 'Use $\\frac{d}{dx}[\\cot(u)] = -\\csc^2(u)\\cdot u\'$ with $u = x^2$.',
          },
          {
            label: 'Step 2: Compute $u\'$',
            content: '$$u\' = \\frac{d}{dx}(x^2) = 2x$$',
          },
          {
            label: 'Step 3: Substitute and write in standard order',
            content: '$$y\' = -\\csc^2(x^2)\\cdot 2x = -2x\\csc^2(x^2)$$',
          },
        ],
        takeaway: '$\\tan$ pairs with $+\\sec^2$; $\\cot$ pairs with $-\\csc^2$. Always bring the inner derivative $2x$ to the front.',
      },
      {
        p: 'Differentiate $y = \\log_{10}(x^3 + 1)$.',
        c: '$\\frac{3x^2}{(x^3 + 1)\\ln 10}$',
        d: ['$\\frac{3x^2}{x^3 + 1}$', '$\\frac{3x^2 \\ln 10}{x^3 + 1}$', '$\\frac{1}{(x^3 + 1)\\ln 10}$'],
        h: 'Convert $\\log_{10}(u) = \\frac{\\ln u}{\\ln 10}$ first.',
        e: '$y\' = \\frac{1}{\\ln 10}\\cdot\\frac{3x^2}{x^3+1} = \\frac{3x^2}{(x^3+1)\\ln 10}$.',
        ref: 'HH §3.6',
        diff: 'Standard',
        steps: [
          {
            label: 'Step 1: Convert base-10 log to natural log',
            content: 'By the change-of-base formula: $$y = \\log_{10}(x^3 + 1) = \\frac{1}{\\ln 10}\\ln(x^3 + 1)$$',
          },
          {
            label: 'Step 2: Differentiate $\\ln(u)$ with the Chain Rule',
            content: 'With $u = x^3 + 1$ and $u\' = 3x^2$: $$\\frac{d}{dx}[\\ln(x^3 + 1)] = \\frac{3x^2}{x^3 + 1}$$',
          },
          {
            label: 'Step 3: Multiply by the constant $\\frac{1}{\\ln 10}$',
            content: '$$y\' = \\frac{1}{\\ln 10}\\cdot\\frac{3x^2}{x^3 + 1} = \\frac{3x^2}{(x^3 + 1)\\ln 10}$$',
          },
        ],
        takeaway: 'Notice the symmetry: $(b^x)\'$ **multiplies** by $\\ln b$, whereas $(\\log_b x)\'$ **divides** by $\\ln b$.',
      },
      {
        p: 'Differentiate $y = \\ln\\left(\\frac{x^4}{(2x+1)^3}\\right)$.',
        c: '$\\frac{4}{x} - \\frac{6}{2x + 1}$',
        d: ['$\\frac{4}{x} - \\frac{3}{2x + 1}$', '$\\frac{4}{x} + \\frac{6}{2x + 1}$', '$\\frac{4x^3}{3(2x+1)^2}$'],
        h: 'Expand first: $4\\ln x - 3\\ln(2x+1)$.',
        e: '$y = 4\\ln x - 3\\ln(2x+1) \\implies y\' = \\frac{4}{x} - 3\\cdot\\frac{2}{2x+1} = \\frac{4}{x} - \\frac{6}{2x+1}$.',
        ref: 'HH §3.6',
        diff: 'Standard',
        steps: [
          {
            label: 'Step 1: Expand with quotient and power log laws',
            content: '$$y = \\ln(x^4) - \\ln((2x + 1)^3) = 4\\ln x - 3\\ln(2x + 1)$$',
          },
          {
            label: 'Step 2: Differentiate each term with Chain Rule',
            content: 'For $4\\ln x$, the derivative is $\\frac{4}{x}$. For $-3\\ln(2x + 1)$, the inner derivative is $\\frac{d}{dx}(2x + 1) = 2$, giving $-3\\cdot\\frac{2}{2x + 1}$.',
          },
          {
            label: 'Step 3: Simplify the coefficients',
            content: '$$y\' = \\frac{4}{x} - \\frac{6}{2x + 1}$$',
          },
        ],
        takeaway: 'Don\'t forget the Chain Rule factor of $2$ inside $\\ln(2x + 1)$—multiplying $3 \\cdot 2 = 6$ catches the most common distractor.',
      },
      {
        p: 'Differentiate $y = \\arctan(e^{2x})$.',
        c: '$\\frac{2e^{2x}}{1 + e^{4x}}$',
        d: ['$\\frac{e^{2x}}{1 + e^{4x}}$', '$\\frac{2e^{2x}}{1 + e^{2x}}$', '$\\frac{2e^{2x}}{\\sqrt{1 - e^{4x}}}$'],
        h: 'Use $\\frac{u\'}{1 + u^2}$ with $u = e^{2x}$, so $u^2 = e^{4x}$.',
        e: '$y\' = \\frac{2e^{2x}}{1 + (e^{2x})^2} = \\frac{2e^{2x}}{1 + e^{4x}}$.',
        ref: 'HH §3.6',
        diff: 'Standard',
        steps: [
          {
            label: 'Step 1: Set up the $\\arctan$ Chain Rule',
            content: 'Use $\\frac{d}{dx}[\\arctan(u)] = \\frac{u\'}{1 + u^2}$ with $u = e^{2x}$.',
          },
          {
            label: 'Step 2: Compute $u\'$ and $u^2$',
            content: 'By the exponential Chain Rule, $u\' = 2e^{2x}$. Squaring $u$ gives $u^2 = (e^{2x})^2 = e^{4x}$.',
          },
          {
            label: 'Step 3: Substitute into $\\frac{u\'}{1 + u^2}$',
            content: '$$y\' = \\frac{2e^{2x}}{1 + e^{4x}}$$',
          },
        ],
        takeaway: 'Two nested Chain Rule checkpoints: pull out the $2$ in $(e^{2x})\' = 2e^{2x}$, AND double the exponent when squaring $(e^{2x})^2 = e^{4x}$.',
      },
    ];
    for (const q of derivMcq) {
      b.mcq({
        topic,
        sourceRef: q.ref,
        difficulty: q.diff,
        prompt: q.p,
        correct: q.c,
        distractors: q.d,
        hint: q.h,
        explanation: q.e,
        solutionSteps: q.steps,
        takeaway: q.takeaway,
      });
    }

    // 8 numeric evaluations of trig/exp/log/inv-trig derivatives
    const invNum: [string, string, number, string, string, SolutionStep[], string][] = [
      [
        'f(x) = \\arctan(2x)',
        '0',
        2,
        '$2$',
        '$f\'(x) = \\frac{2}{1+4x^2} \\implies f\'(0) = 2$.',
        [
          {
            label: 'Step 1: Set up the $\\arctan$ Chain Rule',
            content: 'Apply $\\frac{d}{dx}[\\arctan(u)] = \\frac{u\'}{1 + u^2}$ with $u = 2x$ ($u\' = 2$, $u^2 = 4x^2$).',
          },
          {
            label: 'Step 2: Write $f\'(x)$',
            content: '$$f\'(x) = \\frac{2}{1 + (2x)^2} = \\frac{2}{1 + 4x^2}$$',
          },
          {
            label: 'Step 3: Evaluate at $x = 0$',
            content: '$$f\'(0) = \\frac{2}{1 + 4(0)^2} = \\frac{2}{1} = 2$$',
          },
        ],
        'Near $x = 0$, $\\arctan(kx) \\approx kx$, so its slope at the origin is simply $k = 2$.',
      ],
      [
        'f(x) = \\arctan(x)',
        '1',
        0.5,
        '$\\frac{1}{2}$',
        '$f\'(x) = \\frac{1}{1+x^2} \\implies f\'(1) = \\frac{1}{2}$.',
        [
          {
            label: 'Step 1: Recall the standard $\\arctan$ derivative',
            content: '$$f\'(x) = \\frac{d}{dx}[\\arctan x] = \\frac{1}{1 + x^2}$$',
          },
          {
            label: 'Step 2: Substitute $x = 1$',
            content: '$$f\'(1) = \\frac{1}{1 + 1^2} = \\frac{1}{1 + 1}$$',
          },
          {
            label: 'Step 3: Simplify',
            content: '$$f\'(1) = \\frac{1}{2}$$',
          },
        ],
        'This value shows up constantly on AP exams because $\\arctan(1) = \\frac{\\pi}{4}$ and $(\\arctan)\'(1) = \\frac{1}{2}$ are both clean.',
      ],
      [
        'f(x) = \\arcsin(x/2)',
        '1',
        1 / Math.sqrt(3),
        '$\\frac{1}{\\sqrt{3}}$',
        '$f\'(x) = \\frac{1/2}{\\sqrt{1-x^2/4}} = \\frac{1}{\\sqrt{4-x^2}} \\implies f\'(1) = \\frac{1}{\\sqrt{3}}$.',
        [
          {
            label: 'Step 1: Apply the $\\arcsin$ Chain Rule',
            content: 'With $u = \\frac{x}{2}$ ($u\' = \\frac{1}{2}$): $$f\'(x) = \\frac{1/2}{\\sqrt{1 - (x/2)^2}} = \\frac{1/2}{\\sqrt{1 - x^2/4}}$$',
          },
          {
            label: 'Step 2: Simplify the denominator',
            content: 'Factor $\\frac{1}{4}$ out of the radical ($\\sqrt{1/4} = \\frac{1}{2}$) and cancel with the numerator: $$f\'(x) = \\frac{1/2}{\\frac{1}{2}\\sqrt{4 - x^2}} = \\frac{1}{\\sqrt{4 - x^2}}$$',
          },
          {
            label: 'Step 3: Evaluate at $x = 1$',
            content: '$$f\'(1) = \\frac{1}{\\sqrt{4 - 1^2}} = \\frac{1}{\\sqrt{3}}$$',
          },
        ],
        'Memorize the scaled form $\\frac{d}{dx}[\\arcsin(x/a)] = \\frac{1}{\\sqrt{a^2 - x^2}}$ (for $a > 0$); you will use it backwards during integration.',
      ],
      [
        'f(x) = \\ln(x^3 e^{2x})',
        '1',
        5,
        '$5$',
        '$f(x) = 3\\ln x + 2x \\implies f\'(x) = \\frac{3}{x} + 2 \\implies f\'(1) = 5$.',
        [
          {
            label: 'Step 1: Expand with logarithm laws before differentiating',
            content: '$$f(x) = \\ln(x^3) + \\ln(e^{2x}) = 3\\ln x + 2x$$',
          },
          {
            label: 'Step 2: Differentiate term by term',
            content: '$$f\'(x) = \\frac{3}{x} + 2$$',
          },
          {
            label: 'Step 3: Substitute $x = 1$',
            content: '$$f\'(1) = \\frac{3}{1} + 2 = 5$$',
          },
        ],
        'Always simplify $\\ln(e^{2x}) = 2x$ before taking any derivative.',
      ],
      [
        'f(x) = e^{3x-3}',
        '1',
        3,
        '$3$',
        '$f\'(x) = 3e^{3x-3} \\implies f\'(1) = 3e^0 = 3$.',
        [
          {
            label: 'Step 1: Apply the exponential Chain Rule',
            content: 'Using $\\frac{d}{dx}[e^u] = e^u\\cdot u\'$ with $u = 3x - 3$ ($u\' = 3$): $$f\'(x) = 3e^{3x - 3}$$',
          },
          {
            label: 'Step 2: Substitute $x = 1$',
            content: '$$f\'(1) = 3e^{3(1) - 3} = 3e^0$$',
          },
          {
            label: 'Step 3: Evaluate $e^0 = 1$',
            content: '$$f\'(1) = 3(1) = 3$$',
          },
        ],
        'Remember $e^0 = 1$ (never $0$) and never forget the inner derivative factor $3$.',
      ],
      [
        'f(x) = \\tan(2x)',
        '0',
        2,
        '$2$',
        '$f\'(x) = 2\\sec^2(2x) \\implies f\'(0) = 2(1) = 2$.',
        [
          {
            label: 'Step 1: Apply the $\\tan$ Chain Rule',
            content: 'Using $\\frac{d}{dx}[\\tan(u)] = \\sec^2(u)\\cdot u\'$ with $u = 2x$ ($u\' = 2$): $$f\'(x) = 2\\sec^2(2x)$$',
          },
          {
            label: 'Step 2: Evaluate $\\sec(0)$',
            content: 'Since $\\cos(0) = 1$, $\\sec(0) = \\frac{1}{\\cos(0)} = 1$, so $\\sec^2(0) = 1^2 = 1$.',
          },
          {
            label: 'Step 3: Substitute $x = 0$',
            content: '$$f\'(0) = 2\\sec^2(0) = 2(1) = 2$$',
          },
        ],
        'Near $x = 0$, $\\tan(kx) \\approx kx$, confirming that $f\'(0) = 2$.',
      ],
      [
        'f(x) = \\ln(x^2 + 3)',
        '1',
        0.5,
        '$\\frac{1}{2}$',
        '$f\'(x) = \\frac{2x}{x^2+3} \\implies f\'(1) = \\frac{2}{4} = \\frac{1}{2}$.',
        [
          {
            label: 'Step 1: Apply the $\\ln(u)$ Chain Rule',
            content: 'With $u = x^2 + 3$ and $u\' = 2x$, $\\frac{d}{dx}[\\ln u] = \\frac{u\'}{u}$ gives: $$f\'(x) = \\frac{2x}{x^2 + 3}$$',
          },
          {
            label: 'Step 2: Substitute $x = 1$',
            content: '$$f\'(1) = \\frac{2(1)}{1^2 + 3} = \\frac{2}{4}$$',
          },
          {
            label: 'Step 3: Reduce the fraction',
            content: '$$f\'(1) = \\frac{1}{2}$$',
          },
        ],
        'Note that $\\ln(x^2 + 3)$ CANNOT be split into $\\ln(x^2) + \\ln(3)$—log laws only split products and quotients, never sums.',
      ],
      [
        'f(x) = x e^{1-x}',
        '1',
        0,
        '$0$',
        '$f\'(x) = e^{1-x}(1 - x) \\implies f\'(1) = 0$.',
        [
          {
            label: 'Step 1: Set up Product Rule + Chain Rule',
            content: 'Let $u = x$ ($u\' = 1$) and $v = e^{1-x}$. By Chain Rule, $v\' = e^{1-x}\\cdot(-1) = -e^{1-x}$.',
          },
          {
            label: 'Step 2: Apply the Product Rule and factor',
            content: '$$f\'(x) = (1)e^{1-x} + x(-e^{1-x}) = e^{1-x}(1 - x)$$',
          },
          {
            label: 'Step 3: Evaluate at $x = 1$',
            content: '$$f\'(1) = e^{1-1}(1 - 1) = e^0 \\cdot 0 = 0$$',
          },
        ],
        'Watch the minus sign from $\\frac{d}{dx}(1 - x) = -1$—this creates a horizontal tangent (and global maximum) at $x = 1$.',
      ],
    ];
    for (const [fn, pt, ans, disp, exp, steps, takeaway] of invNum) {
      b.num({
        topic,
        sourceRef: 'HH §3.2, §3.5, §3.6',
        difficulty: 'Standard',
        prompt: `Let $${fn}$. Evaluate $f'(${pt})$.`,
        answer: ans,
        display: disp,
        hint: 'Differentiate using the appropriate transcendental rule and Chain Rule, then substitute $x = ' + pt + '$.',
        explanation: exp,
        solutionSteps: steps,
        takeaway,
      });
    }
  }

  // =========================================================================
  // TOPIC 8: Implicit & Logarithmic Differentiation (18 problems)
  // =========================================================================
  {
    const topic = 'Implicit & Logarithmic Diff.';

    // 8.1 Implicit differentiation numeric slope at a point — 10 problems
    // Family: a x^2 + b x y + c y^2 = k => 2ax + by + bxy' + 2cyy' = 0 => y' = -(2ax + by)/(bx + 2cy)
    const impPts: [number, number, number, number, number][] = [
      [1, 1, 1, 1, 2],  // x^2 + xy + y^2 = 7 at (1,2)
      [2, -1, 1, 1, 1], // 2x^2 - xy + y^2 = 2 at (1,1)
      [1, 2, -1, 2, 1], // x^2 + 2xy - y^2 = 7 at (2,1)
      [3, 1, 2, 1, -1], // 3x^2 + xy + 2y^2 = 4 at (1,-1)
      [1, -2, 3, 2, 1], // x^2 - 2xy + 3y^2 = 3 at (2,1)
      [2, 3, 1, -1, 2], // 2x^2 + 3xy + y^2 = 0 at (-1,2)
    ];
    for (const [a, bb, c, x0, y0] of impPts) {
      const k = a * x0 * x0 + bb * x0 * y0 + c * y0 * y0;
      const num = -(2 * a * x0 + bb * y0);
      const den = bb * x0 + 2 * c * y0;
      const eq = `${a === 1 ? '' : a}x^2 ${bb === 1 ? '+ xy' : bb === -1 ? '- xy' : bb > 0 ? `+ ${bb}xy` : `- ${Math.abs(bb)}xy`} ${c === 1 ? '+ y^2' : c === -1 ? '- y^2' : c > 0 ? `+ ${c}y^2` : `- ${Math.abs(c)}y^2`} = ${k}`;
      const bbCoef = bb === 1 ? '+' : bb === -1 ? '-' : bb > 0 ? `+ ${bb}` : `- ${Math.abs(bb)}`;
      const c2Coef = 2 * c > 0 ? `+ ${2 * c}` : `- ${Math.abs(2 * c)}`;
      const leftNonYp = 2 * a * x0 + bb * y0;
      b.num({
        topic,
        sourceRef: 'HH §3.7 • Packet #16(a)',
        difficulty: 'Standard',
        prompt: `Find the slope $\\frac{dy}{dx}$ of the curve $${eq}$ at the point $(${x0}, ${y0})$.`,
        answer: num / den,
        display: `$${fmtFrac(num, den)}$`,
        hint: 'Differentiate term by term w.r.t. $x$ (use Product Rule on the $xy$ term!), then plug in $(x, y) = (' + x0 + ', ' + y0 + ')$.',
        explanation: `Differentiating: $${2 * a}x ${bb >= 0 ? `+ ${bb}` : `- ${Math.abs(bb)}`}(y + x y') ${2 * c >= 0 ? `+ ${2 * c}` : `- ${Math.abs(2 * c)}`}y y' = 0$. Plugging in $(${x0}, ${y0})$ gives $y' = \\frac{${num}}{${den}} = ${fmtFrac(num, den)}$.`,
        solutionSteps: [
          {
            label: 'Step 1: Differentiate both sides implicitly with respect to $x$',
            content: `Treat $y$ as a function of $x$ (applying the Product Rule to $xy$ and the Chain Rule to $y^2$, with $y' = \\frac{dy}{dx}$): $$${2 * a}x ${bbCoef}(y + xy') ${c2Coef}yy' = 0$$`,
          },
          {
            label: `Step 2: Substitute $(x, y) = (${x0}, ${y0})$ immediately`,
            content: `$$${2 * a}(${x0}) ${bb >= 0 ? `+ ${bb}` : `- ${Math.abs(bb)}`}\\bigl(${y0} + (${x0})y'\\bigr) ${c2Coef}(${y0})y' = 0$$`,
          },
          {
            label: 'Step 3: Collect constant terms and $y\'$ terms',
            content: `Constant terms: $${2 * a * x0} ${signedNum(bb * y0)} = ${leftNonYp}$. Coefficient of $y'$: $${bb * x0} ${signedNum(2 * c * y0)} = ${den}$. Thus: $$${leftNonYp} ${den >= 0 ? `+ ${den}` : `- ${Math.abs(den)}`}y' = 0 \\implies ${den}y' = ${num}$$`,
          },
          {
            label: 'Step 4: Solve for $y\'$ and simplify',
            content: `$$\\frac{dy}{dx} = \\frac{${num}}{${den}} = ${fmtFrac(num, den)}$$`,
          },
        ],
        takeaway: 'When you only need the numeric slope at $(x_0, y_0)$, substitute $(x_0, y_0)$ right after differentiating—solving a linear number equation is much faster and cleaner than isolating $y\'$ symbolically first.',
      });
    }

    // Cubic implicit (Packet #16a exact family): x^3 + a x^2 y + b y^2 = k
    const impCub: [number, number, number, number][] = [
      [1, 4, 1, 1], // x^3 + x^2 y + 4y^2 = 6 at (1,1) -> -(3+2)/(1+8) = -5/9
      [2, 3, 1, 1], // x^3 + 2x^2 y + 3y^2 = 6 at (1,1) -> -(3+4)/(2+6) = -7/8
      [-1, 2, 2, 1], // x^3 - x^2 y + 2y^2 = 6 at (2,1) -> -(12-4)/(-4+4) wait den=0! Let's use (1,2)
      [1, 2, 1, 2], // x^3 + x^2 y + 2y^2 = 11 at (1,2) -> -(3+4)/(1+8) = -7/9
    ];
    for (const [a, bb, x0, y0] of [impCub[0], impCub[1], impCub[3], [2, 1, -1, 2] as [number, number, number, number]]) {
      const k = x0 * x0 * x0 + a * x0 * x0 * y0 + bb * y0 * y0;
      const num = -(3 * x0 * x0 + 2 * a * x0 * y0);
      const den = a * x0 * x0 + 2 * bb * y0;
      const aStr = a === 1 ? '' : `${a}`;
      const nonYp = 3 * x0 * x0 + 2 * a * x0 * y0;
      b.num({
        topic,
        sourceRef: 'HH §3.7 • Packet #16(a)',
        difficulty: 'Standard',
        prompt: `For the curve $x^3 + ${a === 1 ? '' : a}x^2 y + ${bb === 1 ? '' : bb}y^2 = ${k}$, find $\\frac{dy}{dx}$ at $(${x0}, ${y0})$.`,
        answer: num / den,
        display: `$${fmtFrac(num, den)}$`,
        hint: `Remember Product Rule on $${a === 1 ? '' : a}x^2 y$: $${2 * a}xy + ${a === 1 ? '' : a}x^2 y'$.`,
        explanation: `$3x^2 + ${2 * a}xy + ${a === 1 ? '' : a}x^2 y' + ${2 * bb}y y' = 0 \\implies y' = \\frac{-3x^2 - ${2 * a}xy}{${a === 1 ? '' : a}x^2 + ${2 * bb}y}$. At $(${x0},${y0})$, $y' = ${fmtFrac(num, den)}$.`,
        solutionSteps: [
          {
            label: 'Step 1: Differentiate both sides with respect to $x$',
            content: `Apply the Power Rule to $x^3$, Product Rule to $${aStr}x^2 y$, and Chain Rule to $${bb === 1 ? '' : bb}y^2$ (note $\\frac{d}{dx}(${k}) = 0$): $$3x^2 + (${2 * a}xy + ${aStr}x^2 y') + ${2 * bb}yy' = 0$$`,
          },
          {
            label: 'Step 2: Group $y\'$ terms and isolate $y\'$',
            content: `$$(${aStr}x^2 + ${2 * bb}y)y' = -(3x^2 + ${2 * a}xy)$$`,
          },
          {
            label: `Step 3: Substitute $(x, y) = (${x0}, ${y0})$`,
            content: `Numerator: $-(3(${x0})^2 + ${2 * a}(${x0})(${y0})) = -(${3 * x0 * x0} ${signedNum(2 * a * x0 * y0)}) = -(${nonYp}) = ${num}$. Denominator: $${a}(${x0})^2 + ${2 * bb}(${y0}) = ${a * x0 * x0} ${signedNum(2 * bb * y0)} = ${den}$.`,
          },
          {
            label: 'Step 4: Compute $\\frac{dy}{dx}$ and simplify',
            content: `$$\\frac{dy}{dx} = \\frac{${num}}{${den}} = ${fmtFrac(num, den)}$$`,
          },
        ],
        takeaway: 'Every mixed term like $x^2 y$ requires the Product Rule, and every constant on the right side differentiates to $0$.',
      });
    }

    // 8.2 Implicit & Logarithmic Differentiation MCQs (Packet #14i, #16b, #16c) — 8 problems
    const impMcq: { p: string; c: string; d: string[]; h: string; e: string; ref: string; steps: SolutionStep[]; takeaway: string }[] = [
      {
        p: 'Use logarithmic differentiation to find $\\frac{dy}{dx}$ for $y = x^{\\cos x}$ ($x > 0$).',
        c: '$x^{\\cos x}\\left(\\frac{\\cos x}{x} - \\sin x\\ln x\\right)$',
        d: [
          '$\\cos x \\cdot x^{\\cos x - 1}$',
          '$x^{\\cos x}\\left(\\frac{\\cos x}{x} + \\sin x\\ln x\\right)$',
          '$(\\ln x) x^{\\cos x}(-\\sin x)$',
        ],
        h: 'Take $\\ln$ of both sides: $\\ln y = \\cos x \\cdot \\ln x$, then differentiate implicitly.',
        e: '$\\frac{y\'}{y} = -\\sin x\\ln x + \\frac{\\cos x}{x} \\implies y\' = x^{\\cos x}\\left(\\frac{\\cos x}{x} - \\sin x\\ln x\\right)$.',
        ref: 'HH §3.6 • Packet #14(i)',
        steps: [
          {
            label: 'Step 1: Take the natural log of both sides to bring down the exponent',
            content: 'Because both base and exponent depend on $x$, neither Power Rule nor $b^x$ rule applies directly: $$\\ln y = \\ln(x^{\\cos x}) = (\\cos x)(\\ln x)$$',
          },
          {
            label: 'Step 2: Differentiate both sides with respect to $x$',
            content: 'Use implicit differentiation on $\\ln y$ and Product Rule on $(\\cos x)(\\ln x)$: $$\\frac{y\'}{y} = (-\\sin x)(\\ln x) + (\\cos x)\\left(\\frac{1}{x}\\right) = \\frac{\\cos x}{x} - \\sin x\\ln x$$',
          },
          {
            label: 'Step 3: Multiply by $y = x^{\\cos x}$',
            content: '$$\\frac{dy}{dx} = y\\left(\\frac{\\cos x}{x} - \\sin x\\ln x\\right) = x^{\\cos x}\\left(\\frac{\\cos x}{x} - \\sin x\\ln x\\right)$$',
          },
        ],
        takeaway: 'Any time you see a variable raised to a variable ($f(x)^{g(x)}$), reach immediately for logarithmic differentiation.',
      },
      {
        p: 'Use logarithmic differentiation to find $\\frac{dy}{dx}$ for $y = x^x$ ($x > 0$).',
        c: '$x^x(\\ln x + 1)$',
        d: ['$x\\cdot x^{x-1}$', '$x^x\\ln x$', '$x^x(\\ln x - 1)$'],
        h: 'Write $\\ln y = x\\ln x$ and differentiate both sides w.r.t. $x$.',
        e: '$\\frac{y\'}{y} = \\ln x + x\\cdot\\frac{1}{x} = \\ln x + 1 \\implies y\' = x^x(\\ln x + 1)$.',
        ref: 'HH §3.6',
        steps: [
          {
            label: 'Step 1: Take $\\ln$ of both sides',
            content: '$$\\ln y = \\ln(x^x) = x\\ln x$$',
          },
          {
            label: 'Step 2: Differentiate implicitly using the Product Rule',
            content: '$$\\frac{y\'}{y} = (1)\\ln x + x\\left(\\frac{1}{x}\\right) = \\ln x + 1$$',
          },
          {
            label: 'Step 3: Multiply by $y = x^x$',
            content: '$$\\frac{dy}{dx} = x^x(\\ln x + 1)$$',
          },
        ],
        takeaway: 'Classic exam trap: $(x^x)\'$ is neither $x\\cdot x^{x-1}$ (Power Rule) nor $x^x\\ln x$ (exponential rule)—it is their sum $x^x(1 + \\ln x)$!',
      },
      {
        p: 'Use logarithmic differentiation to find $\\frac{dy}{dx}$ for $y = (\\sin x)^x$ ($\\sin x > 0$).',
        c: '$(\\sin x)^x(\\ln(\\sin x) + x\\cot x)$',
        d: [
          '$x(\\sin x)^{x-1}\\cos x$',
          '$(\\sin x)^x(\\ln(\\sin x) + x\\tan x)$',
          '$(\\sin x)^x(\\cos x)$',
        ],
        h: 'Take $\\ln y = x\\ln(\\sin x)$, then apply Product Rule.',
        e: '$\\frac{y\'}{y} = \\ln(\\sin x) + x\\frac{\\cos x}{\\sin x} \\implies y\' = (\\sin x)^x(\\ln(\\sin x) + x\\cot x)$.',
        ref: 'HH §3.6',
        steps: [
          {
            label: 'Step 1: Take $\\ln$ of both sides',
            content: '$$\\ln y = \\ln\\bigl((\\sin x)^x\\bigr) = x\\ln(\\sin x)$$',
          },
          {
            label: 'Step 2: Differentiate using Product Rule + Chain Rule',
            content: '$$\\frac{y\'}{y} = (1)\\ln(\\sin x) + x\\cdot\\frac{\\cos x}{\\sin x} = \\ln(\\sin x) + x\\cot x$$',
          },
          {
            label: 'Step 3: Multiply by $y = (\\sin x)^x$',
            content: '$$\\frac{dy}{dx} = (\\sin x)^x\\bigl(\\ln(\\sin x) + x\\cot x\\bigr)$$',
          },
        ],
        takeaway: 'Remember $\\frac{\\cos x}{\\sin x} = \\cot x$ (not $\\tan x$) when differentiating $\\ln(\\sin x)$.',
      },
      {
        p: 'Find $\\frac{dy}{dx}$ implicitly for $4\\cos x\\sin y = 1$.',
        c: '$\\tan x\\tan y$',
        d: ['$-\\tan x\\tan y$', '$\\cot x\\cot y$', '$\\frac{\\sin x}{\\cos y}$'],
        h: 'Apply Product Rule to $\\cos x \\cdot \\sin y$: $-\\sin x\\sin y + \\cos x\\cos y\\cdot y\' = 0$.',
        e: 'Solving for $y\'$: $y\' = \\frac{\\sin x\\sin y}{\\cos x\\cos y} = \\tan x\\tan y$.',
        ref: 'HH §3.7 • Packet #16(c)',
        steps: [
          {
            label: 'Step 1: Differentiate both sides using Product Rule and Chain Rule',
            content: 'Since $4$ is a constant factor and $\\frac{d}{dx}(1) = 0$: $$4\\bigl[(-\\sin x)\\sin y + (\\cos x)(\\cos y\\cdot y\')\\bigr] = 0$$',
          },
          {
            label: 'Step 2: Divide by $4$ and isolate the $y\'$ term',
            content: '$$-\\sin x\\sin y + \\cos x\\cos y\\cdot y\' = 0 \\implies \\cos x\\cos y\\cdot y\' = \\sin x\\sin y$$',
          },
          {
            label: 'Step 3: Solve for $y\'$ and rewrite using $\\tan$',
            content: '$$y\' = \\frac{\\sin x\\sin y}{\\cos x\\cos y} = \\frac{\\sin x}{\\cos x}\\cdot\\frac{\\sin y}{\\cos y} = \\tan x\\tan y$$',
          },
        ],
        takeaway: 'Notice the minus sign from $(\\cos x)\' = -\\sin x$ turns positive when you move the term to the right side of the equation.',
      },
      {
        p: 'Find $\\frac{dy}{dx}$ implicitly for $\\frac{y}{x - y} = x^2 + 1$.',
        c: '$\\frac{2x(x - y)^2 + y}{x}$',
        d: ['$\\frac{2x(x - y)^2 - y}{x}$', '$\\frac{2x(x - y) + y}{x}$', '$2x(x - y)^2$'],
        h: 'Use Quotient Rule on $\\frac{y}{x-y}$: $\\frac{y\'(x-y) - y(1 - y\')}{(x-y)^2} = 2x$ (notice the $yy\'$ terms cancel!).',
        e: '$\\frac{x y\' - y}{(x-y)^2} = 2x \\implies x y\' - y = 2x(x-y)^2 \\implies y\' = \\frac{2x(x-y)^2 + y}{x}$.',
        ref: 'HH §3.7 • Packet #16(b)',
        steps: [
          {
            label: 'Step 1: Differentiate both sides with respect to $x$',
            content: 'Apply the Quotient Rule on the left side and Power Rule on the right side: $$\\frac{(x - y)y\' - y(1 - y\')}{(x - y)^2} = 2x$$',
          },
          {
            label: 'Step 2: Simplify the numerator (watch the cancellation!)',
            content: 'Expand the numerator: $xy\' - yy\' - y + yy\' = xy\' - y$. Thus: $$\\frac{xy\' - y}{(x - y)^2} = 2x$$',
          },
          {
            label: 'Step 3: Clear the denominator and solve for $y\'$',
            content: '$$xy\' - y = 2x(x - y)^2 \\implies xy\' = 2x(x - y)^2 + y \\implies y\' = \\frac{2x(x - y)^2 + y}{x}$$',
          },
        ],
        takeaway: 'Expanding the Quotient Rule numerator carefully reveals $-yy\' + yy\' = 0$, dramatically simplifying the algebra.',
      },
      {
        p: 'Find $\\frac{dy}{dx}$ implicitly for $e^{xy} = 2y + x$.',
        c: '$\\frac{1 - y e^{xy}}{x e^{xy} - 2}$',
        d: ['$\\frac{1 + y e^{xy}}{x e^{xy} - 2}$', '$\\frac{1 - e^{xy}}{e^{xy} - 2}$', '$\\frac{y e^{xy} - 1}{x e^{xy} + 2}$'],
        h: 'Differentiate $e^{xy}$ as $e^{xy}(y + x y\')$.',
        e: '$e^{xy}(y + x y\') = 2y\' + 1 \\implies y\'(x e^{xy} - 2) = 1 - y e^{xy} \\implies y\' = \\frac{1 - y e^{xy}}{x e^{xy} - 2}$.',
        ref: 'HH §3.7',
        steps: [
          {
            label: 'Step 1: Differentiate both sides implicitly',
            content: 'Use Chain Rule + Product Rule on $e^{xy}$: $$e^{xy}(y + xy\') = 2y\' + 1$$',
          },
          {
            label: 'Step 2: Distribute $e^{xy}$ and group $y\'$ terms on the left',
            content: '$$ye^{xy} + xe^{xy}y\' = 2y\' + 1 \\implies (xe^{xy} - 2)y\' = 1 - ye^{xy}$$',
          },
          {
            label: 'Step 3: Divide to isolate $y\'$',
            content: '$$\\frac{dy}{dx} = \\frac{1 - ye^{xy}}{xe^{xy} - 2}$$',
          },
        ],
        takeaway: 'Don\'t forget to distribute $e^{xy}$ across BOTH terms of $(y + xy\')$ before moving terms to opposite sides.',
      },
      {
        p: 'At what points does the circle $x^2 + y^2 = 25$ have a vertical tangent line?',
        c: '$(5, 0)$ and $(-5, 0)$',
        d: ['$(0, 5)$ and $(0, -5)$', '$(3, 4)$ and $(-3, -4)$', 'Nowhere'],
        h: 'A vertical tangent occurs where the denominator of $\\frac{dy}{dx} = -\\frac{x}{y}$ equals $0$ (with nonzero numerator).',
        e: '$y\' = -\\frac{x}{y}$ is undefined when $y = 0 \\implies x = \\pm 5$.',
        ref: 'HH §3.7',
        steps: [
          {
            label: 'Step 1: Find $\\frac{dy}{dx}$ implicitly',
            content: 'Differentiate $x^2 + y^2 = 25$: $$2x + 2yy\' = 0 \\implies \\frac{dy}{dx} = -\\frac{x}{y}$$',
          },
          {
            label: 'Step 2: Set the denominator equal to $0$ for vertical tangents',
            content: 'A vertical tangent occurs where the slope is infinite (denominator $= 0$ and numerator $\\neq 0$): $y = 0$.',
          },
          {
            label: 'Step 3: Substitute $y = 0$ back into the curve equation',
            content: '$$x^2 + 0^2 = 25 \\implies x = \\pm 5$$ Check numerator: $-x = \\mp 5 \\neq 0$, so the vertical tangents occur at **$(5, 0)$ and $(-5, 0)$**.',
          },
        ],
        takeaway: 'Horizontal tangent $\\iff$ numerator of $\\frac{dy}{dx}$ is $0$ (denominator $\\neq 0$); vertical tangent $\\iff$ denominator is $0$ (numerator $\\neq 0$).',
      },
      {
        p: 'Use logarithmic differentiation to find $f\'(1)$ for $f(x) = x^{3x}$.',
        c: '$3$',
        d: ['$1$', '$3\\ln 3$', '$0$'],
        h: '$\\ln y = 3x\\ln x \\implies y\' = x^{3x}(3\\ln x + 3)$, then plug in $x = 1$.',
        e: 'At $x = 1$: $f\'(1) = 1^3(3\\ln 1 + 3) = 1(0 + 3) = 3$.',
        ref: 'HH §3.6',
        steps: [
          {
            label: 'Step 1: Take $\\ln$ of both sides',
            content: 'Let $y = x^{3x}$. Taking natural logs: $$\\ln y = 3x\\ln x$$',
          },
          {
            label: 'Step 2: Differentiate implicitly using the Product Rule',
            content: '$$\\frac{y\'}{y} = 3\\ln x + 3x\\left(\\frac{1}{x}\\right) = 3\\ln x + 3 \\implies f\'(x) = x^{3x}(3\\ln x + 3)$$',
          },
          {
            label: 'Step 3: Evaluate at $x = 1$',
            content: 'Using $1^3 = 1$ and $\\ln 1 = 0$: $$f\'(1) = 1^{3(1)}(3\\ln 1 + 3) = 1(0 + 3) = 3$$',
          },
        ],
        takeaway: 'Remember $\\ln 1 = 0$ and $1^k = 1$, which makes evaluating logarithmic derivatives at $x = 1$ super clean.',
      },
    ];
    for (const q of impMcq) {
      b.mcq({
        topic,
        sourceRef: q.ref,
        difficulty: 'Challenge',
        prompt: q.p,
        correct: q.c,
        distractors: q.d,
        hint: q.h,
        explanation: q.e,
        solutionSteps: q.steps,
        takeaway: q.takeaway,
      });
    }
  }

  // =========================================================================
  // TOPIC 9: Higher-Order Derivatives & Limit Definition (20 problems)
  // =========================================================================
  {
    const topic = 'Higher-Order & Limit Definition';

    // 9.1 Second derivative of Packet #17(a) rational family: x^2 / (x + a) — 5 problems
    for (const a of [1, 2, 3, -1, 4]) {
      // y = x^2/(x+a) = x - a + a^2/(x+a) => y' = 1 - a^2/(x+a)^2 => y'' = 2 a^2 / (x+a)^3
      const x0 = a === -1 ? 2 : 1;
      const num = 2 * a * a;
      const den = Math.pow(x0 + a, 3);
      const linDen = a > 0 ? `x + ${a}` : `x - ${Math.abs(a)}`;
      const linQuot = a > 0 ? `x - ${a}` : `x + ${Math.abs(a)}`;
      const a2 = a * a;
      const baseEval = x0 + a;
      b.num({
        topic,
        sourceRef: 'HH §2.5 • Packet #17(a)',
        difficulty: 'Challenge',
        prompt: `Let $y = \\frac{x^2}{${a > 0 ? `x + ${a}` : `x - ${Math.abs(a)}`}}$. Evaluate the second derivative $y''(${x0})$.`,
        answer: num / den,
        display: `$${fmtFrac(num, den)}$`,
        hint: `Shortcut: rewrite $y = x ${a > 0 ? `- ${a}` : `+ ${Math.abs(a)}`} + \\frac{${a * a}}{${a > 0 ? `x + ${a}` : `x - ${Math.abs(a)}`}}$ by polynomial division!`,
        explanation: `$y' = 1 - \\frac{${a * a}}{(${a > 0 ? `x+${a}` : `x-${Math.abs(a)}`})^2}$ and $y'' = \\frac{${num}}{(${a > 0 ? `x+${a}` : `x-${Math.abs(a)}`})^3}$. At $x=${x0}$, $y''(${x0}) = ${fmtFrac(num, den)}$.`,
        solutionSteps: [
          {
            label: 'Step 1: Rewrite using polynomial division to avoid nested Quotient Rules',
            content: `Write $x^2 = (x^2 - ${a2}) + ${a2} = (${linDen})(${linQuot}) + ${a2}$, so: $$y = ${linQuot} + ${a2}(${linDen})^{-1}$$`,
          },
          {
            label: 'Step 2: Compute the first derivative $y\'$',
            content: `Differentiate term by term using the Power/Chain Rule: $$y' = 1 - ${a2}(${linDen})^{-2} = 1 - \\frac{${a2}}{(${linDen})^2}$$`,
          },
          {
            label: 'Step 3: Differentiate again to find $y\'\'$',
            content: `Since $\\frac{d}{dx}(1) = 0$ and $\\frac{d}{dx}[(${linDen})^{-2}] = -2(${linDen})^{-3}$: $$y'' = -${a2}(-2)(${linDen})^{-3} = \\frac{${num}}{(${linDen})^3}$$`,
          },
          {
            label: `Step 4: Evaluate at $x = ${x0}$`,
            content: `At $x = ${x0}$, $${linDen} = ${baseEval}$ and $(${baseEval})^3 = ${den}$, giving $$y''(${x0}) = \\frac{${num}}{${den}} = ${fmtFrac(num, den)}$$`,
          },
        ],
        takeaway: 'Dividing an improper rational function BEFORE taking higher derivatives eliminates messy Quotient Rules and makes $y\'\'$ a two-line Power Rule.',
      });
    }

    // 9.2 Higher-order trig, exp, poly — 7 problems
    const hiMcq: { p: string; c: string; d: string[]; h: string; e: string; ref: string; steps: SolutionStep[]; takeaway: string }[] = [
      {
        p: 'Find $y\'\'$ for $y = \\theta\\sin\\theta$.',
        c: '$-\\theta\\sin\\theta + 2\\cos\\theta$',
        d: ['$\\theta\\cos\\theta + \\sin\\theta$', '$-\\theta\\sin\\theta + \\cos\\theta$', '$\\theta\\sin\\theta - 2\\cos\\theta$'],
        h: 'Differentiate twice using Product Rule: $y\' = \\theta\\cos\\theta + \\sin\\theta$.',
        e: '$y\' = \\theta\\cos\\theta + \\sin\\theta \\implies y\'\' = (\\cos\\theta - \\theta\\sin\\theta) + \\cos\\theta = -\\theta\\sin\\theta + 2\\cos\\theta$.',
        ref: 'HH §3.5 • Packet #17(b)',
        steps: [
          {
            label: 'Step 1: Compute $y\'$ using the Product Rule',
            content: '$$y\' = (1)\\sin\\theta + \\theta\\cos\\theta = \\theta\\cos\\theta + \\sin\\theta$$',
          },
          {
            label: 'Step 2: Differentiate $y\'$ term by term to find $y\'\'$',
            content: 'Apply Product Rule to $\\theta\\cos\\theta$ and standard rule to $\\sin\\theta$: $$y\'\' = \\bigl[(1)\\cos\\theta + \\theta(-\\sin\\theta)\\bigr] + \\cos\\theta$$',
          },
          {
            label: 'Step 3: Combine like terms',
            content: '$$y\'\' = -\\theta\\sin\\theta + 2\\cos\\theta$$',
          },
        ],
        takeaway: 'Notice the two $\\cos\\theta$ terms combine to $+2\\cos\\theta$—a common error is forgetting to differentiate the second term $\\sin\\theta$ in $y\'$.',
      },
      {
        p: 'What is the 27th derivative of $f(x) = \\sin x$?',
        c: '$-\\cos x$',
        d: ['$\\cos x$', '$-\\sin x$', '$\\sin x$'],
        h: 'Derivatives of $\\sin x$ cycle every $4$: $\\sin, \\cos, -\\sin, -\\cos$. Find $27 \\bmod 4$.',
        e: '$27 = 4(6) + 3$, so $f^{(27)}(x) = f^{(3)}(x) = -\\cos x$.',
        ref: 'HH §3.5',
        steps: [
          {
            label: 'Step 1: Write out the 4-derivative cycle of $\\sin x$',
            content: '$f^{(0)}(x) = \\sin x$, $f^{(1)}(x) = \\cos x$, $f^{(2)}(x) = -\\sin x$, $f^{(3)}(x) = -\\cos x$, and $f^{(4)}(x) = \\sin x$ (repeats every $4$).',
          },
          {
            label: 'Step 2: Reduce the order modulo $4$',
            content: 'Divide $27$ by $4$: $$27 = 4(6) + 3 \\implies 27 \\equiv 3 \\pmod{4}$$',
          },
          {
            label: 'Step 3: Match the remainder to the cycle',
            content: '$$f^{(27)}(x) = f^{(3)}(x) = -\\cos x$$',
          },
        ],
        takeaway: 'Every 4th derivative of $\\sin x$ or $\\cos x$ returns to the original function, so only the remainder $n \\bmod 4$ matters.',
      },
      {
        p: 'What is the 42nd derivative of $f(x) = \\cos x$?',
        c: '$-\\cos x$',
        d: ['$\\cos x$', '$\\sin x$', '$-\\sin x$'],
        h: 'Compute $42 \\bmod 4 = 2$, so match the 2nd derivative of $\\cos x$.',
        e: '$42 = 4(10) + 2$, so $f^{(42)}(x) = f\'\'(x) = -\\cos x$.',
        ref: 'HH §3.5',
        steps: [
          {
            label: 'Step 1: Write out the 4-step derivative cycle of $\\cos x$',
            content: '$f^{(0)}(x) = \\cos x$, $f^{(1)}(x) = -\\sin x$, $f^{(2)}(x) = -\\cos x$, $f^{(3)}(x) = \\sin x$, and $f^{(4)}(x) = \\cos x$.',
          },
          {
            label: 'Step 2: Find the remainder of $42$ divided by $4$',
            content: '$$42 = 4(10) + 2 \\implies 42 \\equiv 2 \\pmod{4}$$',
          },
          {
            label: 'Step 3: Match to $f^{(2)}(x)$',
            content: '$$f^{(42)}(x) = f\'\'(x) = -\\cos x$$',
          },
        ],
        takeaway: 'Quick check: any even derivative of $\\cos x$ is $\\pm\\cos x$; divisible by $4$ gives $+\\cos x$, and remainder $2$ gives $-\\cos x$.',
      },
      {
        p: 'Find $f^{(4)}(x)$ for $f(x) = e^{-2x}$.',
        c: '$16e^{-2x}$',
        d: ['$-16e^{-2x}$', '$8e^{-2x}$', '$-8e^{-2x}$'],
        h: 'Each derivative multiplies by $-2$, so four derivatives multiply by $(-2)^4$.',
        e: '$f^{(4)}(x) = (-2)^4 e^{-2x} = 16e^{-2x}$.',
        ref: 'HH §3.2, §3.4',
        steps: [
          {
            label: 'Step 1: Identify the pattern of repeated Chain Rule factors',
            content: 'Each differentiation of $e^{-2x}$ multiplies by $-2$: $f\'(x) = -2e^{-2x}$, $f\'\'(x) = (-2)^2 e^{-2x} = 4e^{-2x}$, $f\'\'\'(x) = (-2)^3 e^{-2x} = -8e^{-2x}$.',
          },
          {
            label: 'Step 2: Apply the general formula $f^{(n)}(x) = k^n e^{kx}$',
            content: 'With $k = -2$ and $n = 4$: $$f^{(4)}(x) = (-2)^4 e^{-2x}$$',
          },
          {
            label: 'Step 3: Evaluate $(-2)^4$',
            content: 'Since $4$ is even, $(-2)^4 = +16$, giving $$f^{(4)}(x) = 16e^{-2x}$$',
          },
        ],
        takeaway: 'Check the sign parity: $(-2)^n$ is positive for even $n$ and negative for odd $n$.',
      },
      {
        p: 'If $f(x) = \\ln x$, what is $f\'\'\'(x)$?',
        c: '$\\frac{2}{x^3}$',
        d: ['$-\\frac{2}{x^3}$', '$\\frac{1}{x^3}$', '$-\\frac{1}{x^2}$'],
        h: '$f\'(x) = x^{-1}$, $f\'\'(x) = -x^{-2}$, differentiate once more.',
        e: '$f\'\'\'(x) = 2x^{-3} = \\frac{2}{x^3}$.',
        ref: 'HH §3.6',
        steps: [
          {
            label: 'Step 1: Compute the first derivative in power form',
            content: '$$f\'(x) = \\frac{1}{x} = x^{-1}$$',
          },
          {
            label: 'Step 2: Compute the second derivative',
            content: '$$f\'\'(x) = (-1)x^{-2} = -x^{-2}$$',
          },
          {
            label: 'Step 3: Compute the third derivative and rewrite as a fraction',
            content: '$$f\'\'\'(x) = -(-2)x^{-3} = 2x^{-3} = \\frac{2}{x^3}$$',
          },
        ],
        takeaway: 'Notice the alternating signs and factorial coefficients: $(\\ln x)^{(n)} = (-1)^{n-1}\\frac{(n-1)!}{x^n}$.',
      },
      {
        p: 'For the curve $x^2 + y^2 = 9$, what is $\\frac{d^2 y}{dx^2}$ in terms of $x$ and $y$?',
        c: '$-\\frac{9}{y^3}$',
        d: ['$-\\frac{x}{y}$', '$\\frac{9}{y^3}$', '$-\\frac{1}{y}$'],
        h: 'Differentiate $y\' = -\\frac{x}{y}$ with Quotient Rule, substitute $y\' = -\\frac{x}{y}$, and use $x^2 + y^2 = 9$.',
        e: '$y\'\' = -\\frac{y - x(-x/y)}{y^2} = -\\frac{y^2 + x^2}{y^3} = -\\frac{9}{y^3}$.',
        ref: 'HH §3.7',
        steps: [
          {
            label: 'Step 1: Find the first derivative $y\'$ implicitly',
            content: 'Differentiate $x^2 + y^2 = 9$: $$2x + 2yy\' = 0 \\implies y\' = -\\frac{x}{y}$$',
          },
          {
            label: 'Step 2: Differentiate $y\' = -\\frac{x}{y}$ using the Quotient Rule',
            content: '$$y\'\' = -\\frac{y(1) - x(y\')}{y^2}$$',
          },
          {
            label: 'Step 3: Substitute $y\' = -\\frac{x}{y}$ back in',
            content: '$$y\'\' = -\\frac{y - x(-x/y)}{y^2} = -\\frac{y + \\frac{x^2}{y}}{y^2} = -\\frac{y^2 + x^2}{y^3}$$',
          },
          {
            label: 'Step 4: Use the original circle equation $x^2 + y^2 = 9$',
            content: 'Replace $x^2 + y^2$ with $9$: $$\\frac{d^2 y}{dx^2} = -\\frac{9}{y^3}$$',
          },
        ],
        takeaway: 'Always look for the original implicit equation ($x^2 + y^2 = 9$) hiding inside $y\'\'$—substituting it back is a staple AP simplification.',
      },
      {
        p: 'What is the 5th derivative of $p(x) = 3x^5 - 7x^4 + 12x^2 - 9$?',
        c: '$360$',
        d: ['$120$', '$15$', '$0$'],
        h: 'The 5th derivative of $x^5$ is $5! = 120$; all lower-degree terms vanish.',
        e: '$p^{(5)}(x) = 3 \\cdot 5! = 3 \\cdot 120 = 360$.',
        ref: 'HH §3.1',
        steps: [
          {
            label: 'Step 1: Eliminate all terms of degree less than $5$',
            content: 'Any power $x^k$ with $k < 5$ differentiates to $0$ by the 5th derivative, so $-7x^4 + 12x^2 - 9$ contributes $0$.',
          },
          {
            label: 'Step 2: Apply the $n$-th derivative rule to $3x^5$',
            content: 'Recall $\\frac{d^n}{dx^n}[x^n] = n!$. Here $5! = 5\\cdot 4\\cdot 3\\cdot 2\\cdot 1 = 120$.',
          },
          {
            label: 'Step 3: Multiply by the leading coefficient $3$',
            content: '$$p^{(5)}(x) = 3 \\cdot 5! = 3 \\cdot 120 = 360$$',
          },
        ],
        takeaway: 'For any degree-$n$ polynomial $a_n x^n + \\dots + a_0$, its $n$-th derivative is the constant $a_n \\cdot n!$, and its $(n+1)$-st derivative is $0$.',
      },
    ];
    for (const q of hiMcq) {
      b.mcq({
        topic,
        sourceRef: q.ref,
        difficulty: 'Standard',
        prompt: q.p,
        correct: q.c,
        distractors: q.d,
        hint: q.h,
        explanation: q.e,
        solutionSteps: q.steps,
        takeaway: q.takeaway,
      });
    }

    // 9.3 Recognizing Limit Definition of Derivative (HH §2.2, AP classic!) — 8 problems
    const limDef: { expr: string; ans: number; disp: string; hint: string; exp: string; steps: SolutionStep[]; takeaway: string }[] = [
      {
        expr: '\\lim_{h\\to 0} \\frac{(3 + h)^4 - 81}{h}',
        ans: 108,
        disp: '$108$',
        hint: 'Recognize this as $f\'(3)$ where $f(x) = x^4$.',
        exp: 'This is $f\'(3)$ for $f(x) = x^4$: $f\'(x) = 4x^3 \\implies f\'(3) = 4(27) = 108$.',
        steps: [
          {
            label: 'Step 1: Match the limit to $\\lim_{h\\to 0}\\frac{f(a+h) - f(a)}{h}$',
            content: 'Identify $f(x) = x^4$ and $a = 3$. Check that $f(3) = 3^4 = 81$, so the limit equals $f\'(3)$.',
          },
          {
            label: 'Step 2: Differentiate $f(x) = x^4$',
            content: '$$f\'(x) = 4x^3$$',
          },
          {
            label: 'Step 3: Evaluate at $x = 3$',
            content: '$$f\'(3) = 4(3)^3 = 4(27) = 108$$',
          },
        ],
        takeaway: 'Never waste time expanding $(3 + h)^4$—spotting the derivative definition turns a 2-minute algebra grind into a 5-second Power Rule.',
      },
      {
        expr: '\\lim_{h\\to 0} \\frac{\\sin(\\pi + h) - 0}{h}',
        ans: -1,
        disp: '$-1$',
        hint: 'Recognize $f\'(\\pi)$ for $f(x) = \\sin x$.',
        exp: 'Since $\\sin\\pi = 0$, this is $\\left.\\frac{d}{dx}(\\sin x)\\right|_{x=\\pi} = \\cos\\pi = -1$.',
        steps: [
          {
            label: 'Step 1: Match to the derivative definition at $a = \\pi$',
            content: 'Let $f(x) = \\sin x$ and $a = \\pi$. Since $f(\\pi) = \\sin\\pi = 0$, the limit is $\\lim_{h\\to 0}\\frac{f(\\pi + h) - f(\\pi)}{h} = f\'(\\pi)$.',
          },
          {
            label: 'Step 2: Compute $f\'(x)$',
            content: '$$f\'(x) = \\frac{d}{dx}(\\sin x) = \\cos x$$',
          },
          {
            label: 'Step 3: Evaluate at $x = \\pi$',
            content: '$$f\'(\\pi) = \\cos(\\pi) = -1$$',
          },
        ],
        takeaway: 'When a term like $- 0$ is omitted or written explicitly, check whether $f(a) = 0$ so you recognize the hidden difference quotient.',
      },
      {
        expr: '\\lim_{x\\to 2} \\frac{x^5 - 32}{x - 2}',
        ans: 80,
        disp: '$80$',
        hint: 'Recognize the alternate derivative definition $f\'(2)$ for $f(x) = x^5$.',
        exp: '$f\'(2)$ for $f(x) = x^5$ is $5(2)^4 = 80$.',
        steps: [
          {
            label: 'Step 1: Match to the alternate definition $\\lim_{x\\to a}\\frac{f(x) - f(a)}{x - a}$',
            content: 'Identify $f(x) = x^5$ and $a = 2$. Check $f(2) = 2^5 = 32$, so the limit equals $f\'(2)$.',
          },
          {
            label: 'Step 2: Differentiate $f(x) = x^5$',
            content: '$$f\'(x) = 5x^4$$',
          },
          {
            label: 'Step 3: Evaluate at $x = 2$',
            content: '$$f\'(2) = 5(2)^4 = 5(16) = 80$$',
          },
        ],
        takeaway: 'Both $\\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h}$ and $\\lim_{x\\to a}\\frac{f(x)-f(a)}{x-a}$ represent $f\'(a)$—be ready to recognize either form on sight.',
      },
      {
        expr: '\\lim_{h\\to 0} \\frac{\\ln(e + h) - 1}{h}',
        ans: 1 / Math.E,
        disp: '$\\frac{1}{e}$',
        hint: 'Since $\\ln(e) = 1$, this is $f\'(e)$ for $f(x) = \\ln x$.',
        exp: '$f\'(x) = \\frac{1}{x} \\implies f\'(e) = \\frac{1}{e} \\approx 0.368$.',
        steps: [
          {
            label: 'Step 1: Identify $f(x)$ and $a$',
            content: 'Set $f(x) = \\ln x$ and $a = e$. Since $f(e) = \\ln(e) = 1$, the limit is $\\lim_{h\\to 0}\\frac{\\ln(e+h) - \\ln(e)}{h} = f\'(e)$.',
          },
          {
            label: 'Step 2: Differentiate $f(x) = \\ln x$',
            content: '$$f\'(x) = \\frac{1}{x}$$',
          },
          {
            label: 'Step 3: Evaluate at $x = e$',
            content: '$$f\'(e) = \\frac{1}{e} \\approx 0.368$$',
          },
        ],
        takeaway: 'AP questions love replacing $f(a)$ with its evaluated constant (like $\\ln e = 1$) to disguise the difference quotient.',
      },
      {
        expr: '\\lim_{h\\to 0} \\frac{e^{2 + h} - e^2}{h}',
        ans: Math.E * Math.E,
        disp: '$e^2$',
        hint: 'Recognize $f\'(2)$ for $f(x) = e^x$.',
        exp: '$\\left.\\frac{d}{dx}(e^x)\\right|_{x=2} = e^2 \\approx 7.389$.',
        steps: [
          {
            label: 'Step 1: Match to $\\lim_{h\\to 0}\\frac{f(a+h) - f(a)}{h}$',
            content: 'Identify $f(x) = e^x$ and $a = 2$, so $f(2) = e^2$ and the limit represents $f\'(2)$.',
          },
          {
            label: 'Step 2: Differentiate $f(x) = e^x$',
            content: '$$f\'(x) = e^x$$',
          },
          {
            label: 'Step 3: Evaluate at $x = 2$',
            content: '$$f\'(2) = e^2 \\approx 7.389$$',
          },
        ],
        takeaway: 'Notice the alternate check: factoring $e^2$ out gives $e^2\\lim_{h\\to 0}\\frac{e^h - 1}{h} = e^2(1) = e^2$.',
      },
      {
        expr: '\\lim_{x\\to 16} \\frac{\\sqrt{x} - 4}{x - 16}',
        ans: 0.125,
        disp: '$\\frac{1}{8}$',
        hint: 'Recognize $f\'(16)$ for $f(x) = \\sqrt{x}$.',
        exp: '$f\'(16) = \\frac{1}{2\\sqrt{16}} = \\frac{1}{8}$.',
        steps: [
          {
            label: 'Step 1: Match to the alternate derivative definition',
            content: 'Identify $f(x) = \\sqrt{x}$ and $a = 16$. Since $f(16) = \\sqrt{16} = 4$, the limit equals $f\'(16)$.',
          },
          {
            label: 'Step 2: Differentiate $f(x) = x^{1/2}$',
            content: '$$f\'(x) = \\frac{1}{2\\sqrt{x}}$$',
          },
          {
            label: 'Step 3: Evaluate at $x = 16$',
            content: '$$f\'(16) = \\frac{1}{2\\sqrt{16}} = \\frac{1}{2(4)} = \\frac{1}{8} = 0.125$$',
          },
        ],
        takeaway: 'You can verify by factoring the denominator: $x - 16 = (\\sqrt{x} - 4)(\\sqrt{x} + 4)$, leaving $\\frac{1}{\\sqrt{16} + 4} = \\frac{1}{8}$.',
      },
      {
        expr: '\\lim_{h\\to 0} \\frac{\\cos(\\frac{\\pi}{6} + h) - \\frac{\\sqrt{3}}{2}}{h}',
        ans: -0.5,
        disp: '$-\\frac{1}{2}$',
        hint: 'Recognize $f\'(\\pi/6)$ for $f(x) = \\cos x$.',
        exp: '$\\left.\\frac{d}{dx}(\\cos x)\\right|_{\\pi/6} = -\\sin(\\pi/6) = -\\frac{1}{2}$.',
        steps: [
          {
            label: 'Step 1: Match to the derivative definition at $a = \\frac{\\pi}{6}$',
            content: 'Let $f(x) = \\cos x$ and $a = \\frac{\\pi}{6}$. Verify $f(\\frac{\\pi}{6}) = \\cos(\\frac{\\pi}{6}) = \\frac{\\sqrt{3}}{2}$, so the limit equals $f\'(\\frac{\\pi}{6})$.',
          },
          {
            label: 'Step 2: Differentiate $f(x) = \\cos x$',
            content: '$$f\'(x) = -\\sin x$$',
          },
          {
            label: 'Step 3: Evaluate at $x = \\frac{\\pi}{6}$',
            content: '$$f\'\\left(\\frac{\\pi}{6}\\right) = -\\sin\\left(\\frac{\\pi}{6}\\right) = -\\frac{1}{2}$$',
          },
        ],
        takeaway: 'Don\'t drop the minus sign in $(\\cos x)\' = -\\sin x$, and make sure you know unit-circle values at $\\frac{\\pi}{6}, \\frac{\\pi}{4}, \\frac{\\pi}{3}$ cold.',
      },
      {
        expr: '\\lim_{h\\to 0} \\frac{\\arctan(1 + h) - \\frac{\\pi}{4}}{h}',
        ans: 0.5,
        disp: '$\\frac{1}{2}$',
        hint: 'Recognize $f\'(1)$ for $f(x) = \\arctan x$.',
        exp: '$\\left.\\frac{1}{1 + x^2}\\right|_{x=1} = \\frac{1}{2}$.',
        steps: [
          {
            label: 'Step 1: Identify $f(x)$ and $a$',
            content: 'Let $f(x) = \\arctan x$ and $a = 1$. Since $\\arctan(1) = \\frac{\\pi}{4}$, the limit is $\\lim_{h\\to 0}\\frac{\\arctan(1+h) - \\arctan(1)}{h} = f\'(1)$.',
          },
          {
            label: 'Step 2: Differentiate $f(x) = \\arctan x$',
            content: '$$f\'(x) = \\frac{1}{1 + x^2}$$',
          },
          {
            label: 'Step 3: Evaluate at $x = 1$',
            content: '$$f\'(1) = \\frac{1}{1 + 1^2} = \\frac{1}{2}$$',
          },
        ],
        takeaway: 'Seeing $\\frac{\\pi}{4}$ subtracted from $\\arctan(1 + h)$ is the giveaway that this limit is asking for $(\\arctan)\'(1)$.',
      },
    ];
    for (const ld of limDef) {
      b.num({
        topic,
        sourceRef: 'HH §2.2',
        difficulty: 'Standard',
        prompt: `Evaluate $${ld.expr}$ by recognizing it as a derivative $f'(a)$.`,
        answer: ld.ans,
        display: ld.disp,
        tolerance: 0.015,
        hint: ld.hint,
        explanation: ld.exp,
        solutionSteps: ld.steps,
        takeaway: ld.takeaway,
      });
    }
  }

  return b.build();
}
