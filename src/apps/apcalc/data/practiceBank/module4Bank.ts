import type { PracticeBankProblem, SolutionStep } from '../../types/study';
import { BankBuilder, fmtDec, fmtLinear, fmtQuad, fmtShift } from './helpers';

export function buildModule4Bank(): PracticeBankProblem[] {
  const b = new BankBuilder('module-4', 'm4-b');

  // =========================================================================
  // TOPIC 1: Even, Odd & Symmetry Analysis (16 problems)
  // =========================================================================
  {
    const topic = 'Even, Odd & Symmetry';

    // 1.1 Evaluate f(-a) from odd/even symmetry (Packet #1) — 8 problems
    const symCases: [number, number, 'odd' | 'even'][] = [
      [2, 2.8, 'odd'],   // Packet #1(b)
      [3, -4.5, 'odd'],
      [4, 7, 'odd'],
      [-5, 6.2, 'odd'],
      [2, 3.5, 'even'],
      [4, -8, 'even'],
      [-3, 9.1, 'even'],
      [6, -1.4, 'odd'],
    ];
    for (const [x0, fx0, parity] of symCases) {
      const ans = parity === 'odd' ? -fx0 : fx0;
      const ansFmt = fmtDec(ans, 2);
      const fx0Fmt = fmtDec(fx0, 2);
      const negExpr = fx0 < 0 ? `-(${fx0Fmt})` : `-${fx0Fmt}`;
      b.num({
        topic,
        sourceRef: 'HH §1.3 • Packet #1',
        difficulty: 'Core',
        prompt: `Suppose $f$ is an **${parity}** function and $f(${x0}) = ${fx0}$. What is $f(${-x0})$?`,
        answer: ans,
        display: `$${fmtDec(ans, 2)}$`,
        hint: parity === 'odd' ? 'Odd functions satisfy $f(-x) = -f(x)$.' : 'Even functions satisfy $f(-x) = f(x)$.',
        explanation:
          parity === 'odd'
            ? `Since $f$ is odd, $f(${-x0}) = -f(${x0}) = ${fmtDec(ans, 2)}$.`
            : `Since $f$ is even, $f(${-x0}) = f(${x0}) = ${fmtDec(ans, 2)}$.`,
        solutionSteps:
          parity === 'odd'
            ? [
                {
                  label: 'Recall the odd-function identity',
                  content: 'An odd function has $180^\\circ$ rotational symmetry about the origin, meaning $$f(-x) = -f(x)$$ for every $x$ in its domain.',
                },
                {
                  label: `Substitute $x = ${x0}$`,
                  content: `Replacing $x$ with $${x0}$ gives $$f(${-x0}) = -f(${x0}).$$`,
                },
                {
                  label: 'Evaluate using the given value',
                  content: `Substitute $f(${x0}) = ${fx0Fmt}$: $$f(${-x0}) = ${negExpr} = ${ansFmt}.$$`,
                },
              ]
            : [
                {
                  label: 'Recall the even-function identity',
                  content: 'An even function is symmetric across the $y$-axis, meaning $$f(-x) = f(x)$$ for every $x$ in its domain.',
                },
                {
                  label: `Substitute $x = ${x0}$`,
                  content: `Replacing $x$ with $${x0}$ gives $$f(${-x0}) = f(${x0}).$$`,
                },
                {
                  label: 'Evaluate using the given value',
                  content: `Since $f(${x0}) = ${fx0Fmt}$, the output is unchanged: $$f(${-x0}) = ${ansFmt}.$$`,
                },
              ],
        takeaway:
          parity === 'odd'
            ? 'For an odd function, negating the input negates the output: $(x, y) \\mapsto (-x, -y)$.'
            : 'For an even function, negating the input leaves the output identical: $(x, y) \\mapsto (-x, y)$.',
      });
    }

    // 1.2 Conceptual symmetry & derivative parity — 8 problems
    const symMcq: {
      p: string;
      c: string;
      d: string[];
      h: string;
      e: string;
      steps: SolutionStep[];
      takeaway: string;
    }[] = [
      {
        p: 'What geometric symmetry does every **odd** function possess?',
        c: '$180^\\circ$ rotational symmetry about the origin $(0, 0)$',
        d: [
          'Reflection symmetry across the $y$-axis',
          'Reflection symmetry across the $x$-axis',
          'Reflection symmetry across $y = x$',
        ],
        h: 'An odd function maps every point $(x, y)$ to $(-x, -y)$.',
        e: '$f(-x) = -f(x)$ maps $(x, y) \\mapsto (-x, -y)$, which is $180^\\circ$ rotation about the origin.',
        steps: [
          {
            label: 'Write the algebraic definition',
            content: 'A function $f$ is odd if and only if $f(-x) = -f(x)$ for all $x$ in its domain.',
          },
          {
            label: 'Translate to graph coordinates',
            content: 'If $(x, y)$ lies on $y = f(x)$, then $(-x, -y)$ must also lie on the graph because $f(-x) = -y$.',
          },
          {
            label: 'Identify the geometric transformation',
            content: 'Negating both coordinates $(x, y) \\mapsto (-x, -y)$ is a $180^\\circ$ rotation about the origin $(0, 0)$ (whereas $y$-axis reflection maps $(x, y) \\mapsto (-x, y)$ for even functions).',
          },
        ],
        takeaway: 'Odd = origin symmetry ($180^\\circ$ rotation); Even = $y$-axis mirror symmetry.',
      },
      {
        p: 'If a differentiable function $f$ is **odd**, what is the parity of its derivative $f\'$?',
        c: '$f\'$ is an **even** function ($f\'(-x) = f\'(x)$)',
        d: [
          '$f\'$ is also an odd function',
          '$f\'$ is neither even nor odd',
          '$f\'$ is always constant',
        ],
        h: 'Differentiate both sides of $f(-x) = -f(x)$ using the Chain Rule (or test $f(x) = x^3$).',
        e: 'Differentiating $f(-x) = -f(x)$ gives $-f\'(-x) = -f\'(x) \\implies f\'(-x) = f\'(x)$ (even).',
        steps: [
          {
            label: 'Start from the odd-function identity',
            content: 'Because $f$ is odd, $f(-x) = -f(x)$ holds for all $x$.',
          },
          {
            label: 'Differentiate both sides via the Chain Rule',
            content: 'Taking $\\frac{d}{dx}$ of both sides gives $$f\'(-x) \\cdot (-1) = -f\'(x) \\implies -f\'(-x) = -f\'(x).$$',
          },
          {
            label: 'Simplify and verify with an example',
            content: 'Dividing by $-1$ yields $f\'(-x) = f\'(x)$, which is the definition of an **even** function. Quick check: $f(x) = x^3$ (odd) has $f\'(x) = 3x^2$ (even).',
          },
        ],
        takeaway: 'Every derivative flips parity: odd $\\to$ even $\\to$ odd $\\to$ even.',
      },
      {
        p: 'If a differentiable function $f$ is **even**, what is the parity of its derivative $f\'$?',
        c: '$f\'$ is an **odd** function ($f\'(-x) = -f\'(x)$)',
        d: [
          '$f\'$ is also an even function',
          '$f\'(0) = 1$',
          '$f\'$ has no zeros',
        ],
        h: 'Differentiate $f(-x) = f(x)$ using the Chain Rule (or test $f(x) = x^2$).',
        e: '$-f\'(-x) = f\'(x) \\implies f\'(-x) = -f\'(x)$, so $f\'$ is odd (and $f\'(0) = 0$!).',
        steps: [
          {
            label: 'Start from the even-function identity',
            content: 'Because $f$ is even, $f(-x) = f(x)$ for all $x$.',
          },
          {
            label: 'Differentiate both sides via the Chain Rule',
            content: 'Applying $\\frac{d}{dx}$ gives $$f\'(-x) \\cdot (-1) = f\'(x) \\implies -f\'(-x) = f\'(x).$$',
          },
          {
            label: 'Solve for $f\'(-x)$ and verify',
            content: 'Multiplying by $-1$ yields $f\'(-x) = -f\'(x)$, so $f\'$ is **odd**. Quick check: $f(x) = x^2$ (even) has $f\'(x) = 2x$ (odd).',
          },
        ],
        takeaway: 'Any differentiable even function has an odd derivative, forcing a horizontal tangent $f\'(0) = 0$ at the origin.',
      },
      {
        p: 'If an **odd** function $f$ is increasing on $[0, 4]$ and decreasing on $[4, 6]$, how does $f$ behave on $[-6, -4]$?',
        c: 'Decreasing on $[-6, -4]$',
        d: ['Increasing on $[-6, -4]$', 'Constant on $[-6, -4]$', 'Cannot be determined'],
        h: 'Remember $f\'$ is even! So $f\'(-x)$ has the SAME sign as $f\'(x)$.',
        e: 'Rotating $180^\\circ$ preserves slope sign: decreasing on $[4, 6]$ means also decreasing on $[-6, -4]$.',
        steps: [
          {
            label: 'Relate $f$ on $[-6, -4]$ to $f$ on $[4, 6]$',
            content: 'Let $-6 \\le x_1 < x_2 \\le -4$. Negating reverses the inequality: $4 \\le -x_2 < -x_1 \\le 6$.',
          },
          {
            label: 'Apply decreasing behavior on $[4, 6]$',
            content: 'Since $f$ is decreasing on $[4, 6]$ and $-x_2 < -x_1$, we have $f(-x_2) > f(-x_1)$.',
          },
          {
            label: 'Use odd symmetry $f(-x) = -f(x)$',
            content: 'Rewriting gives $-f(x_2) > -f(x_1) \\implies f(x_2) < f(x_1)$, so $f$ is **decreasing** on $[-6, -4]$. (Equivalently, $f\'$ is even so $f\'(-x) = f\'(x) < 0$.)',
          },
        ],
        takeaway: 'Odd functions preserve monotonicity across $x \\mapsto -x$ (increasing stays increasing; decreasing stays decreasing).',
      },
      {
        p: 'If an **even** function $f$ is increasing on $[0, 3]$, how does $f$ behave on $[-3, 0]$?',
        c: 'Decreasing on $[-3, 0]$',
        d: ['Increasing on $[-3, 0]$', 'Constant on $[-3, 0]$', 'Concave down on $[-3, 0]$'],
        h: 'Picture $f(x) = x^2$: rising on the right means falling on the left.',
        e: 'Mirror symmetry across the $y$-axis reverses slope signs ($f\'(-x) = -f\'(x)$), so $f$ is decreasing on $[-3, 0]$.',
        steps: [
          {
            label: 'Compare two points in $[-3, 0]$',
            content: 'Take any $-3 \\le x_1 < x_2 \\le 0$. Negating gives $0 \\le -x_2 < -x_1 \\le 3$.',
          },
          {
            label: 'Apply increasing behavior on $[0, 3]$',
            content: 'Since $f$ is increasing on $[0, 3]$, $-x_2 < -x_1 \\implies f(-x_2) < f(-x_1)$.',
          },
          {
            label: 'Use even symmetry $f(-x) = f(x)$',
            content: 'Therefore $f(x_2) < f(x_1)$ whenever $x_1 < x_2$, so $f$ is **decreasing** on $[-3, 0]$. (Equivalently, $f\'$ is odd so $f\'(-x) = -f\'(x) < 0$.)',
          },
        ],
        takeaway: 'Even functions reverse increasing/decreasing across the $y$-axis, just like $y = x^2$.',
      },
      {
        p: 'Classify $g(x) = x^3 \\cos(x)$ as even, odd, or neither.',
        c: 'Odd',
        d: ['Even', 'Neither even nor odd', 'Both even and odd'],
        h: 'Compute $g(-x) = (-x)^3 \\cos(-x)$.',
        e: '$(-x)^3 = -x^3$ and $\\cos(-x) = \\cos(x)$, so $g(-x) = -x^3\\cos x = -g(x)$ (odd).',
        steps: [
          {
            label: 'Substitute $-x$ into $g(x)$',
            content: 'Evaluate $$g(-x) = (-x)^3 \\cos(-x).$$',
          },
          {
            label: 'Simplify each factor using known parities',
            content: 'Since $x^3$ is odd, $(-x)^3 = -x^3$. Since $\\cos(x)$ is even, $\\cos(-x) = \\cos(x)$.',
          },
          {
            label: 'Compare with $g(x)$ and $-g(x)$',
            content: 'Multiplying gives $g(-x) = -x^3 \\cos(x) = -g(x)$, so $g$ is **odd**.',
          },
        ],
        takeaway: 'Product parity acts like sign multiplication: $(\\text{odd}) \\cdot (\\text{even}) = \\text{odd}$.',
      },
      {
        p: 'Classify $h(x) = x \\sin(x) + x^2$ as even, odd, or neither.',
        c: 'Even',
        d: ['Odd', 'Neither even nor odd', 'Constant'],
        h: 'Compute $h(-x) = (-x)\\sin(-x) + (-x)^2$.',
        e: '$(-x)(-\\sin x) + x^2 = x\\sin x + x^2 = h(x)$, so $h$ is even.',
        steps: [
          {
            label: 'Substitute $-x$ into $h(x)$',
            content: 'Compute $$h(-x) = (-x)\\sin(-x) + (-x)^2.$$',
          },
          {
            label: 'Simplify each term',
            content: 'Since $\\sin(-x) = -\\sin(x)$, the first term is $(-x)(-\\sin x) = +x\\sin x$, and the second term is $(-x)^2 = x^2$.',
          },
          {
            label: 'Compare with $h(x)$',
            content: 'We get $h(-x) = x\\sin(x) + x^2 = h(x)$, so $h$ is **even**.',
          },
        ],
        takeaway: '$(\\text{odd}) \\cdot (\\text{odd}) = \\text{even}$, and the sum of two even functions is even.',
      },
      {
        p: 'For any odd function $f$ defined at $x = 0$, what MUST $f(0)$ equal?',
        c: '$0$',
        d: ['$1$', '$-1$', 'Any real number'],
        h: 'Plug $x = 0$ into $f(-x) = -f(x)$.',
        e: '$f(0) = -f(0) \\implies 2f(0) = 0 \\implies f(0) = 0$.',
        steps: [
          {
            label: 'Write the odd-function identity',
            content: 'Every odd function satisfies $f(-x) = -f(x)$ for all $x$ in its domain.',
          },
          {
            label: 'Substitute $x = 0$',
            content: 'Since $-0 = 0$ and $0$ is in the domain, $$f(0) = -f(0).$$',
          },
          {
            label: 'Solve for $f(0)$',
            content: 'Adding $f(0)$ to both sides gives $2f(0) = 0 \\implies f(0) = 0$.',
          },
        ],
        takeaway: 'Every odd function defined at $0$ must pass through the origin $(0, 0)$ — though note $1/x$ is odd without being defined at $0$.',
      },
    ];
    for (const q of symMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §1.3 • Packet #1',
        difficulty: 'Core',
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
  // TOPIC 2: Critical Numbers & First Derivative Test (20 problems)
  // =========================================================================
  {
    const topic = 'Critical Numbers & 1st Deriv Test';

    // 2.1 Cubics with exact integer critical points: f'(x) = 3(x - r1)(x - r2), r1 < r2
    // Local max at r1, local min at r2 (leading coeff > 0)
    const critCubics: [number, number, 'max' | 'min'][] = [
      [-1, 3, 'max'],
      [-1, 3, 'min'],
      [-2, 4, 'max'],
      [-2, 4, 'min'],
      [0, 4, 'max'],
      [0, 4, 'min'],
      [-3, 1, 'max'],
      [-3, 1, 'min'],
      [1, 5, 'max'],
      [1, 5, 'min'],
    ];
    for (const [r1, r2, target] of critCubics) {
      // f(x) = x^3 - 1.5(r1+r2)x^2 + 3 r1 r2 x + 5
      const b2 = (3 * (r1 + r2)) / 2;
      const c1 = 3 * r1 * r2;
      const ans = target === 'max' ? r1 : r2;
      const bTerm = b2 === 0 ? '' : b2 > 0 ? ` - ${b2}x^2` : ` + ${Math.abs(b2)}x^2`;
      const cTerm = c1 === 0 ? '' : c1 > 0 ? ` + ${c1}x` : ` - ${Math.abs(c1)}x`;
      const f1 = r1 === 0 ? 'x' : `(${fmtShift(r1)})`;
      const f2 = r2 === 0 ? 'x' : `(${fmtShift(r2)})`;
      const fpExpanded = fmtQuad(3, -2 * b2, c1);
      const tLeft = r1 - 1;
      const tMid = (r1 + r2) / 2;
      const tRight = r2 + 1;
      const vLeft = 3 * (tLeft - r1) * (tLeft - r2);
      const vMid = 3 * (tMid - r1) * (tMid - r2);
      const vRight = 3 * (tRight - r1) * (tRight - r2);
      const fppAtAns = 6 * ans - 2 * b2;
      b.num({
        topic,
        sourceRef: 'HH §4.1',
        difficulty: 'Core',
        prompt: `Find the $x$-value where $f(x) = x^3${bTerm}${cTerm} + 5$ has a **local ${target === 'max' ? 'maximum' : 'minimum'}**.`,
        answer: ans,
        display: `$x = ${ans}$`,
        hint: `Factor $f'(x) = 3(x ${r1 >= 0 ? `- ${r1}` : `+ ${Math.abs(r1)}`})(x ${r2 >= 0 ? `- ${r2}` : `+ ${Math.abs(r2)}`})$ and check the sign change of $f'$.`,
        explanation: `$f'(x) = 3(x - ${r1})(x - ${r2})$ is positive on $(-\\infty, ${r1})$, negative on $(${r1}, ${r2})$, and positive on $(${r2}, \\infty)$. Thus local max at $x = ${r1}$ and local min at $x = ${r2}$.`,
        solutionSteps: [
          {
            label: 'Differentiate $f(x)$',
            content: `Using the Power Rule, $$f'(x) = ${fpExpanded}.$$`,
          },
          {
            label: 'Factor $f\'(x)$ and find critical numbers',
            content: `Factor out $3$ and split the quadratic: $$f'(x) = 3${f1}${f2} = 0 \\implies x = ${r1} \\text{ and } x = ${r2}.$$`,
          },
          {
            label: 'Build a First Derivative sign chart',
            content: `Test one point in each subinterval: $f'(${tLeft}) = ${vLeft} > 0$ on $(-\\infty, ${r1})$, $f'(${tMid}) = ${vMid} < 0$ on $(${r1}, ${r2})$, and $f'(${tRight}) = ${vRight} > 0$ on $(${r2}, \\infty)$.`,
          },
          {
            label: `Identify the local ${target === 'max' ? 'maximum' : 'minimum'}`,
            content:
              target === 'max'
                ? `At $x = ${r1}$, $f'$ changes from $+$ to $-$ (increasing to decreasing), so $f$ has a **local maximum** at $x = ${r1}$. (Sanity check: $f''(${r1}) = ${fppAtAns} < 0$.)`
                : `At $x = ${r2}$, $f'$ changes from $-$ to $+$ (decreasing to increasing), so $f$ has a **local minimum** at $x = ${r2}$. (Sanity check: $f''(${r2}) = ${fppAtAns} > 0$.)`,
          },
        ],
        takeaway: 'For any cubic with positive leading coefficient ($a > 0$), the smaller critical number is always the local max and the larger is always the local min.',
      });
    }

    // 2.2 Non-polynomial critical numbers: x e^(-kx), x + a/x, x^(2/3)(x - k) — 8 problems
    const nonPolyCrit: {
      fn: string;
      ans: number;
      disp: string;
      exp: string;
      ref: string;
      steps: SolutionStep[];
      takeaway: string;
    }[] = [
      {
        fn: 'f(x) = x e^{-2x}',
        ans: 0.5,
        disp: '$\\frac{1}{2}$',
        exp: '$f\'(x) = e^{-2x}(1 - 2x) = 0 \\implies x = \\frac{1}{2}$ (local max).',
        ref: 'HH §4.1',
        steps: [
          {
            label: 'Differentiate using Product and Chain Rules',
            content: 'Differentiate $x$ and $e^{-2x}$: $$f\'(x) = (1)e^{-2x} + x(-2e^{-2x}) = e^{-2x}(1 - 2x).$$',
          },
          {
            label: 'Set $f\'(x) = 0$ and use $e^{-2x} > 0$',
            content: 'Because $e^{-2x}$ is strictly positive for all real $x$, only the linear factor can vanish: $$1 - 2x = 0 \\implies x = \\frac{1}{2}.$$',
          },
          {
            label: 'Verify domain and positivity',
            content: '$x = \\frac{1}{2} > 0$ is in the domain, and $f\'$ changes from $+$ to $-$ there (local maximum).',
          },
        ],
        takeaway: 'Always factor out the exponential $e^{kx}$ — it is never $0$, so it never contributes extra critical numbers.',
      },
      {
        fn: 'f(x) = x e^{-5x}',
        ans: 0.2,
        disp: '$\\frac{1}{5}$',
        exp: '$f\'(x) = e^{-5x}(1 - 5x) = 0 \\implies x = \\frac{1}{5}$ (local max).',
        ref: 'HH §4.1',
        steps: [
          {
            label: 'Differentiate using Product and Chain Rules',
            content: 'Compute $$f\'(x) = (1)e^{-5x} + x(-5e^{-5x}) = e^{-5x}(1 - 5x).$$',
          },
          {
            label: 'Solve $f\'(x) = 0$',
            content: 'Since $e^{-5x} > 0$ for all $x$, solve $$1 - 5x = 0 \\implies x = \\frac{1}{5} = 0.2.$$',
          },
          {
            label: 'Confirm positive critical number',
            content: '$x = \\frac{1}{5} > 0$ is the unique critical number (and $f\'$ changes $+ \\to -$, giving a local max).',
          },
        ],
        takeaway: 'For the surge family $x e^{-kx}$ ($k > 0$), the peak always occurs at $x = 1/k$.',
      },
      {
        fn: 'f(x) = x^2 e^{-x}',
        ans: 2,
        disp: '$2$',
        exp: '$f\'(x) = x e^{-x}(2 - x) = 0 \\implies x = 0$ (local min), $x = 2$ (local max).',
        ref: 'HH §4.1',
        steps: [
          {
            label: 'Differentiate using Product and Chain Rules',
            content: 'Apply the Product Rule: $$f\'(x) = 2x e^{-x} + x^2(-e^{-x}) = x e^{-x}(2 - x).$$',
          },
          {
            label: 'Solve $f\'(x) = 0$',
            content: 'Since $e^{-x} > 0$ everywhere, $x(2 - x) = 0 \\implies x = 0$ or $x = 2$.',
          },
          {
            label: 'Select the positive critical number ($x > 0$)',
            content: 'Between $x = 0$ and $x = 2$, the strictly positive critical number is $x = 2$ (where $f\'$ changes $+ \\to -$, a local max).',
          },
        ],
        takeaway: 'Read domain restrictions carefully: $x = 0$ is a critical number of $x^2 e^{-x}$, but the prompt asks for $x > 0$.',
      },
      {
        fn: 'f(x) = x + \\frac{9}{x} \\text{ for } x > 0',
        ans: 3,
        disp: '$3$',
        exp: '$f\'(x) = 1 - \\frac{9}{x^2} = 0 \\implies x = 3$ (local min).',
        ref: 'HH §4.1',
        steps: [
          {
            label: 'Rewrite with a negative exponent and differentiate',
            content: 'Write $f(x) = x + 9x^{-1}$. Then $$f\'(x) = 1 - 9x^{-2} = 1 - \\frac{9}{x^2}.$$',
          },
          {
            label: 'Solve $f\'(x) = 0$',
            content: 'Set $1 - \\frac{9}{x^2} = 0 \\implies \\frac{9}{x^2} = 1 \\implies x^2 = 9 \\implies x = \\pm 3$.',
          },
          {
            label: 'Apply the domain $x > 0$',
            content: 'Discarding $x = -3$ leaves $x = 3$. Since $f\'(x) < 0$ on $(0, 3)$ and $f\'(x) > 0$ on $(3, \\infty)$, $x = 3$ is a local minimum.',
          },
        ],
        takeaway: 'For $x + a/x$ ($a > 0, x > 0$), the unique minimum always occurs at $x = \\sqrt{a}$ (matching AM-GM).',
      },
      {
        fn: 'f(x) = x + \\frac{16}{x} \\text{ for } x > 0',
        ans: 4,
        disp: '$4$',
        exp: '$f\'(x) = 1 - \\frac{16}{x^2} = 0 \\implies x = 4$ (local min).',
        ref: 'HH §4.1',
        steps: [
          {
            label: 'Differentiate term by term',
            content: 'Rewriting $f(x) = x + 16x^{-1}$ gives $$f\'(x) = 1 - 16x^{-2} = 1 - \\frac{16}{x^2}.$$',
          },
          {
            label: 'Solve $f\'(x) = 0$',
            content: 'Setting $1 - \\frac{16}{x^2} = 0$ gives $x^2 = 16 \\implies x = \\pm 4$.',
          },
          {
            label: 'Apply the domain $x > 0$',
            content: 'Keeping the positive root gives $x = 4$ (note $x = 0$ is not in the domain of $f$, so it is not a critical number).',
          },
        ],
        takeaway: 'Points where $f$ itself is undefined (like $x = 0$ here) are NEVER critical numbers.',
      },
      {
        fn: 'f(x) = x - 4\\ln x \\text{ for } x > 0',
        ans: 4,
        disp: '$4$',
        exp: '$f\'(x) = 1 - \\frac{4}{x} = 0 \\implies x = 4$ (local min).',
        ref: 'HH §4.1',
        steps: [
          {
            label: 'Differentiate $f(x)$',
            content: 'Using $\\frac{d}{dx}(\\ln x) = \\frac{1}{x}$, $$f\'(x) = 1 - \\frac{4}{x} = \\frac{x - 4}{x}.$$',
          },
          {
            label: 'Solve $f\'(x) = 0$ for $x > 0$',
            content: 'Setting the numerator equal to $0$ gives $x - 4 = 0 \\implies x = 4$.',
          },
          {
            label: 'Check sign change on $x > 0$',
            content: 'Since $x > 0$, $f\'(x) < 0$ on $(0, 4)$ and $f\'(x) > 0$ on $(4, \\infty)$, confirming $x = 4$ is a local minimum.',
          },
        ],
        takeaway: 'Writing $f\'(x)$ over a single common denominator makes both zeros and sign charts effortless.',
      },
      {
        fn: 'f(x) = x^2 - 8\\ln x \\text{ for } x > 0',
        ans: 2,
        disp: '$2$',
        exp: '$f\'(x) = 2x - \\frac{8}{x} = 0 \\implies x^2 = 4 \\implies x = 2$.',
        ref: 'HH §4.1',
        steps: [
          {
            label: 'Differentiate $f(x)$',
            content: 'Compute $$f\'(x) = 2x - \\frac{8}{x} = \\frac{2(x^2 - 4)}{x}.$$',
          },
          {
            label: 'Solve $f\'(x) = 0$',
            content: 'The numerator vanishes when $x^2 - 4 = 0 \\implies x = \\pm 2$.',
          },
          {
            label: 'Restrict to the domain $x > 0$',
            content: 'Because $\\ln x$ requires $x > 0$, only $x = 2$ is a valid critical number (and $f\'$ changes $- \\to +$, giving a local min).',
          },
        ],
        takeaway: 'Always reject roots outside the natural domain of $\\ln x$ ($x > 0$).',
      },
      {
        fn: 'f(x) = \\frac{\\ln x}{x} \\text{ for } x > 0',
        ans: Math.E,
        disp: '$e$',
        exp: '$f\'(x) = \\frac{1 - \\ln x}{x^2} = 0 \\implies \\ln x = 1 \\implies x = e$ (local max).',
        ref: 'HH §4.1',
        steps: [
          {
            label: 'Differentiate using the Quotient Rule',
            content: 'With top $\\ln x$ and bottom $x$: $$f\'(x) = \\frac{x \\cdot \\frac{1}{x} - (\\ln x)(1)}{x^2} = \\frac{1 - \\ln x}{x^2}.$$',
          },
          {
            label: 'Solve $f\'(x) = 0$ for $x > 0$',
            content: 'Since $x^2 > 0$ on $(0, \\infty)$, set the numerator to zero: $$1 - \\ln x = 0 \\implies \\ln x = 1 \\implies x = e.$$',
          },
          {
            label: 'Verify sign change',
            content: 'For $0 < x < e$, $\\ln x < 1$ so $f\'(x) > 0$; for $x > e$, $\\ln x > 1$ so $f\'(x) < 0$. Thus $x = e$ is the unique positive critical number (local max).',
          },
        ],
        takeaway: '$f(x) = \\frac{\\ln x}{x}$ peaking at $x = e$ is a classic AP Calculus function (and explains why $e^\\pi > \\pi^e$!).',
      },
    ];
    for (const item of nonPolyCrit) {
      b.num({
        topic,
        sourceRef: item.ref,
        difficulty: 'Standard',
        prompt: `Find the positive critical number $x > 0$ of $${item.fn}$.`,
        answer: item.ans,
        display: item.disp,
        tolerance: 0.02,
        hint: 'Compute $f\'(x)$ and solve $f\'(x) = 0$ for $x > 0$.',
        explanation: item.exp,
        solutionSteps: item.steps,
        takeaway: item.takeaway,
      });
    }

    b.mcq({
      topic,
      sourceRef: 'HH §4.1',
      difficulty: 'Standard',
      prompt: 'Which of the following is a critical number of $f(x) = (x - 5)^{2/3}$?',
      correct: '$x = 5$, because $f(5)$ is defined while $f\'(5)$ is undefined',
      distractors: [
        'None, because $f\'(x)$ is never equal to $0$',
        '$x = 0$, because $f(0) > 0$',
        '$x = 5$, because $f\'(5) = 0$',
      ],
      hint: 'A critical number is in the domain of $f$ where $f\'(c) = 0$ OR $f\'(c)$ DNE.',
      explanation: '$f\'(x) = \\frac{2}{3(x-5)^{1/3}}$ is undefined at $x = 5$, while $f(5) = 0$ is in the domain. Thus $x = 5$ is a critical number (and a local min!).',
      solutionSteps: [
        {
          label: 'State the definition of a critical number',
          content: 'A number $c$ in the domain of $f$ is a critical number if either $f\'(c) = 0$ **or** $f\'(c)$ does not exist.',
        },
        {
          label: 'Differentiate $f(x) = (x - 5)^{2/3}$',
          content: 'By the Power and Chain Rules, $$f\'(x) = \\frac{2}{3}(x - 5)^{-1/3} = \\frac{2}{3(x - 5)^{1/3}}.$$',
        },
        {
          label: 'Check where $f\'(x) = 0$ or DNE',
          content: 'The numerator $2$ is never $0$, so $f\'(x) \\neq 0$ everywhere. However, the denominator is $0$ at $x = 5$, making $f\'(5)$ undefined.',
        },
        {
          label: 'Verify $x = 5$ is in the domain of $f$',
          content: 'Since $f(5) = (5 - 5)^{2/3} = 0$ is defined, $x = 5$ **is** a critical number (a sharp cusp and local minimum).',
        },
      ],
      takeaway: 'Never forget the second half of the critical-number definition: $f\'(c)$ DNE (with $f(c)$ defined) yields cusps and corners.',
    });

    b.mcq({
      topic,
      sourceRef: 'HH §4.1',
      difficulty: 'Standard',
      prompt: 'For $f(x) = x^3$, $f\'(0) = 0$. By the First Derivative Test, what happens at $x = 0$?',
      correct: 'Neither a local maximum nor a local minimum ($f\'(x) = 3x^2 \\ge 0$ never changes sign)',
      distractors: [
        'Local minimum',
        'Local maximum',
        'Vertical asymptote',
      ],
      hint: 'Check the sign of $f\'(x) = 3x^2$ to the left and right of $0$.',
      explanation: '$f\'(x) = 3x^2 > 0$ on both sides of $0$, so $f$ keeps increasing through a flat saddle/inflection point.',
      solutionSteps: [
        {
          label: 'Compute the first derivative',
          content: 'For $f(x) = x^3$, $$f\'(x) = 3x^2,$$ which equals $0$ at $x = 0$.',
        },
        {
          label: 'Test signs of $f\'(x)$ on both sides of $0$',
          content: 'At $x = -1$: $f\'(-1) = 3(-1)^2 = 3 > 0$. At $x = 1$: $f\'(1) = 3(1)^2 = 3 > 0$.',
        },
        {
          label: 'Apply the First Derivative Test',
          content: 'Because $f\'$ stays positive ($+ \\to +$) and does not change sign across $x = 0$, $x = 0$ is **neither** a local max nor a local min (it is a horizontal inflection point).',
        },
      ],
      takeaway: '$f\'(c) = 0$ alone does NOT guarantee an extremum — $f\'$ must actually change sign.',
    });
  }

  // =========================================================================
  // TOPIC 3: Intervals of Increase & Decrease (16 problems)
  // =========================================================================
  {
    const topic = 'Increasing & Decreasing';

    const incMcq: {
      p: string;
      c: string;
      d: string[];
      h: string;
      e: string;
      steps: SolutionStep[];
      takeaway: string;
    }[] = [
      {
        p: 'Given $f\'(x) = (x + 2)(x - 5)$, on which interval is $f$ **decreasing**?',
        c: '$(-2, 5)$',
        d: ['$(-\\infty, -2) \\cup (5, \\infty)$', '$(-\\infty, 5)$', '$(-2, \\infty)$'],
        h: 'Find where $f\'(x) < 0$ using a sign chart with roots $-2$ and $5$.',
        e: 'Since $f\'$ is an upward-opening parabola with roots $-2$ and $5$, $f\'(x) < 0$ on $(-2, 5)$.',
        steps: [
          {
            label: 'Find the zeros of $f\'(x)$',
            content: 'Set $(x + 2)(x - 5) = 0 \\implies x = -2$ and $x = 5$. These split the real line into $(-\\infty, -2)$, $(-2, 5)$, and $(5, \\infty)$.',
          },
          {
            label: 'Test the sign of $f\'(x)$ on each interval',
            content: 'At $x = -3$: $f\'(-3) = (-1)(-8) = +8 > 0$. At $x = 0$: $f\'(0) = (2)(-5) = -10 < 0$. At $x = 6$: $f\'(6) = (8)(1) = +8 > 0$.',
          },
          {
            label: 'Read off the decreasing interval',
            content: 'A function decreases where $f\'(x) < 0$, which occurs exclusively on $(-2, 5)$.',
          },
        ],
        takeaway: 'Remember: the sign of $f\'$ (not whether $f\'$ is rising or falling) determines where $f$ increases or decreases.',
      },
      {
        p: 'Given $f\'(x) = -x(x - 4)$, on which interval is $f$ **increasing**?',
        c: '$(0, 4)$',
        d: ['$(-\\infty, 0) \\cup (4, \\infty)$', '$(4, \\infty)$', '$(-\\infty, 0)$'],
        h: 'Watch the leading minus sign! Test $x = 2$: $f\'(2) = -2(-2) = +4 > 0$.',
        e: 'Downward-opening quadratic $f\'(x) > 0$ strictly between its roots $0$ and $4$.',
        steps: [
          {
            label: 'Find the critical numbers',
            content: 'Solve $-x(x - 4) = 0 \\implies x = 0$ and $x = 4$.',
          },
          {
            label: 'Test a point in each subinterval',
            content: 'At $x = -1$: $f\'(-1) = -(-1)(-5) = -5 < 0$. At $x = 2$: $f\'(2) = -(2)(-2) = +4 > 0$. At $x = 5$: $f\'(5) = -(5)(1) = -5 < 0$.',
          },
          {
            label: 'Identify where $f\'(x) > 0$',
            content: 'Since $f\'(x) > 0$ on $(0, 4)$, $f$ is **increasing** on $(0, 4)$.',
          },
        ],
        takeaway: 'Never overlook a leading negative sign — it flips the entire sign chart!',
      },
      {
        p: 'Given $f\'(x) = (x - 1)^2 (x - 3)$, on which interval is $f$ **increasing**?',
        c: '$(3, \\infty)$',
        d: ['$(1, 3)$', '$(-\\infty, 1) \\cup (3, \\infty)$', '$(-\\infty, 3)$'],
        h: '$(x - 1)^2 \\ge 0$ everywhere, so the sign of $f\'(x)$ matches the sign of $(x - 3)$.',
        e: '$f\'(x) > 0$ only when $x > 3$, so $f$ is increasing on $(3, \\infty)$.',
        steps: [
          {
            label: 'Locate the zeros of $f\'(x)$',
            content: 'Setting $(x - 1)^2(x - 3) = 0$ gives $x = 1$ (multiplicity $2$) and $x = 3$ (multiplicity $1$).',
          },
          {
            label: 'Analyze the sign of each factor',
            content: 'For all $x \\neq 1$, $(x - 1)^2 > 0$. Thus $f\'(x)$ has the same sign as $(x - 3)$: negative on $(-\\infty, 1)$ and $(1, 3)$ (e.g. $f\'(0) = -3$, $f\'(2) = -1$), and positive on $(3, \\infty)$ (e.g. $f\'(4) = 9$).',
          },
          {
            label: 'Conclude the increasing interval',
            content: '$f\'(x) > 0$ solely on $(3, \\infty)$, so $f$ is increasing on $(3, \\infty)$.',
          },
        ],
        takeaway: 'Even-multiplicity roots like $(x - 1)^2$ do NOT flip the sign on a sign chart.',
      },
      {
        p: 'On what interval is $f(x) = x^2 - 6x + 11$ **increasing**?',
        c: '$(3, \\infty)$',
        d: ['$(-\\infty, 3)$', '$(6, \\infty)$', '$(-\\infty, \\infty)$'],
        h: 'Solve $f\'(x) = 2x - 6 > 0$.',
        e: '$2x - 6 > 0 \\implies x > 3$.',
        steps: [
          {
            label: 'Compute the first derivative',
            content: 'Differentiate term by term: $$f\'(x) = 2x - 6 = 2(x - 3).$$',
          },
          {
            label: 'Solve $f\'(x) > 0$',
            content: 'Set $2(x - 3) > 0 \\implies x - 3 > 0 \\implies x > 3$.',
          },
          {
            label: 'State the interval',
            content: '$f$ is increasing on $(3, \\infty)$ (to the right of the parabola\'s vertex at $x = 3$).',
          },
        ],
        takeaway: 'For an upward-opening parabola $ax^2 + bx + c$ ($a > 0$), $f$ always increases to the right of its vertex $x = -b/(2a)$.',
      },
      {
        p: 'On what interval is $f(x) = e^{-x^2}$ **decreasing**?',
        c: '$(0, \\infty)$',
        d: ['$(-\\infty, 0)$', 'Nowhere (always increasing)', '$(-\\infty, \\infty)$'],
        h: 'Compute $f\'(x) = -2x e^{-x^2}$. Remember $e^{-x^2} > 0$ always.',
        e: '$f\'(x) = -2x e^{-x^2} < 0$ whenever $x > 0$.',
        steps: [
          {
            label: 'Differentiate using the Chain Rule',
            content: 'Let $u = -x^2$, so $u\' = -2x$: $$f\'(x) = e^{-x^2}(-2x) = -2x e^{-x^2}.$$',
          },
          {
            label: 'Determine where $f\'(x) < 0$',
            content: 'Because $e^{-x^2} > 0$ for every real $x$, the sign of $f\'(x)$ matches the sign of $-2x$: $$-2x < 0 \\iff x > 0.$$',
          },
          {
            label: 'State the decreasing interval',
            content: '$f$ is decreasing on $(0, \\infty)$ (the right half of the symmetric bell curve).',
          },
        ],
        takeaway: 'Since $e^{\\text{anything}} > 0$, you can divide it out of inequalities without ever flipping the sign.',
      },
      {
        p: 'On what interval ($x > 0$) is $f(x) = x \\ln x$ **decreasing**?',
        c: '$(0, e^{-1})$',
        d: ['$(e^{-1}, \\infty)$', '$(0, 1)$', '$(1, \\infty)$'],
        h: 'Compute $f\'(x) = \\ln x + 1$ and solve $\\ln x + 1 < 0$.',
        e: '$\\ln x < -1 \\implies 0 < x < e^{-1}$.',
        steps: [
          {
            label: 'Differentiate using the Product Rule',
            content: 'Compute $$f\'(x) = (1)\\ln x + x \\cdot \\frac{1}{x} = \\ln x + 1.$$',
          },
          {
            label: 'Find the critical point and solve $f\'(x) < 0$',
            content: 'Set $\\ln x + 1 < 0 \\implies \\ln x < -1$. Exponentiating both sides (since $e^u$ is strictly increasing) gives $x < e^{-1}$.',
          },
          {
            label: 'Intersect with the domain $x > 0$',
            content: 'Combining $x > 0$ and $x < e^{-1}$ yields the decreasing interval $(0, e^{-1})$.',
          },
        ],
        takeaway: 'Always intersect your inequality solution with the natural domain of $\\ln x$, which is $(0, \\infty)$.',
      },
      {
        p: 'Given $f\'(x) = x^2 + 4$, how does $f$ behave on $(-\\infty, \\infty)$?',
        c: 'Strictly increasing everywhere',
        d: [
          'Has local extrema at $x = \\pm 2$',
          'Decreasing on $(-2, 2)$',
          'Concave up everywhere',
        ],
        h: 'Can $x^2 + 4$ ever be $0$ or negative for real $x$?',
        e: 'Since $f\'(x) = x^2 + 4 \\ge 4 > 0$ for all real $x$, $f$ is strictly increasing on $(-\\infty, \\infty)$.',
        steps: [
          {
            label: 'Check for real zeros of $f\'(x)$',
            content: 'Try solving $x^2 + 4 = 0 \\implies x^2 = -4$, which has **no real solutions**.',
          },
          {
            label: 'Determine the sign of $f\'(x)$ everywhere',
            content: 'Because $x^2 \\ge 0$ for all real $x$, we have $f\'(x) = x^2 + 4 \\ge 4 > 0$ on all of $(-\\infty, \\infty)$.',
          },
          {
            label: 'Conclude monotonicity (and rule out distractors)',
            content: 'Since $f\'(x) > 0$ everywhere, $f$ is strictly increasing on $(-\\infty, \\infty)$. (Note $f\'\'(x) = 2x$ changes sign at $0$, so $f$ is NOT concave up everywhere.)',
          },
        ],
        takeaway: 'A sum of a square plus a positive constant ($x^2 + c, c > 0$) never vanishes and never changes sign.',
      },
      {
        p: 'On $[0, 2\\pi]$, where is $f(x) = \\sin x$ **decreasing**?',
        c: '$(\\frac{\\pi}{2}, \\frac{3\\pi}{2})$',
        d: ['$(0, \\pi)$', '$(\\pi, 2\\pi)$', '$(0, \\frac{\\pi}{2}) \\cup (\\frac{3\\pi}{2}, 2\\pi)$'],
        h: 'Solve $f\'(x) = \\cos x < 0$ on $[0, 2\\pi]$.',
        e: '$\\cos x < 0$ in Quadrants II and III: $(\\frac{\\pi}{2}, \\frac{3\\pi}{2})$.',
        steps: [
          {
            label: 'Differentiate $f(x) = \\sin x$',
            content: 'We have $f\'(x) = \\cos x$.',
          },
          {
            label: 'Find critical points in $[0, 2\\pi]$',
            content: 'Solve $\\cos x = 0$ on $[0, 2\\pi]$ to get $x = \\frac{\\pi}{2}$ and $x = \\frac{3\\pi}{2}$.',
          },
          {
            label: 'Determine where $\\cos x < 0$',
            content: 'Testing $x = \\pi$ gives $\\cos(\\pi) = -1 < 0$, while $\\cos(0) = 1 > 0$ and $\\cos(2\\pi) = 1 > 0$. Thus $f$ decreases on $(\\frac{\\pi}{2}, \\frac{3\\pi}{2})$.',
          },
        ],
        takeaway: 'Don\'t confuse where $\\sin x < 0$ (which is $(\\pi, 2\\pi)$) with where $\\sin x$ is *decreasing* (where $\\cos x < 0$).',
      },
      {
        p: 'For $f(x) = \\frac{x}{x^2 + 1}$, on which interval is $f$ **increasing**?',
        c: '$(-1, 1)$',
        d: ['$(-\\infty, -1) \\cup (1, \\infty)$', '$(0, \\infty)$', '$(-\\infty, 0)$'],
        h: 'Compute $f\'(x) = \\frac{1 - x^2}{(x^2 + 1)^2}$ and solve $1 - x^2 > 0$.',
        e: 'The denominator is always positive, so $f\'(x) > 0 \\iff 1 - x^2 > 0 \\iff -1 < x < 1$.',
        steps: [
          {
            label: 'Differentiate via the Quotient Rule',
            content: 'Compute $$f\'(x) = \\frac{(x^2 + 1)(1) - x(2x)}{(x^2 + 1)^2} = \\frac{1 - x^2}{(x^2 + 1)^2} = \\frac{(1 - x)(1 + x)}{(x^2 + 1)^2}.$$',
          },
          {
            label: 'Find critical numbers',
            content: 'The denominator $(x^2 + 1)^2 \\ge 1$ is always strictly positive, so zeros occur where $1 - x^2 = 0 \\implies x = -1, 1$.',
          },
          {
            label: 'Check the sign of $f\'(x)$',
            content: 'At $x = 0$: $f\'(0) = \\frac{1}{1} > 0$. At $x = \\pm 2$: $f\'(\\pm 2) = \\frac{-3}{25} < 0$. Hence $f$ increases on $(-1, 1)$.',
          },
        ],
        takeaway: 'When a Quotient Rule derivative has an always-positive squared denominator, the sign chart depends solely on the numerator.',
      },
      {
        p: 'Given $f\'(x) = \\frac{x - 2}{x + 1}$, on which intervals is $f$ **increasing**?',
        c: '$(-\\infty, -1) \\cup (2, \\infty)$',
        d: ['$(-1, 2)$', '$(2, \\infty)$ only', '$(-\\infty, 2)$'],
        h: 'Put BOTH $x = -1$ (where $f\'$ DNE) and $x = 2$ (where $f\' = 0$) on your sign chart!',
        e: 'Sign of $\\frac{x-2}{x+1}$: $+$ on $(-\\infty,-1)$, $-$ on $(-1,2)$, $+$ on $(2,\\infty)$.',
        steps: [
          {
            label: 'Find ALL partition points of $f\'(x)$',
            content: 'Numerator $x - 2 = 0 \\implies x = 2$; denominator $x + 1 = 0 \\implies x = -1$ (where $f\'$ is undefined). Both go on the sign chart!',
          },
          {
            label: 'Test each subinterval',
            content: 'On $(-\\infty, -1)$: $f\'(-2) = \\frac{-4}{-1} = +4 > 0$. On $(-1, 2)$: $f\'(0) = \\frac{-2}{1} = -2 < 0$. On $(2, \\infty)$: $f\'(3) = \\frac{1}{4} > 0$.',
          },
          {
            label: 'State the increasing intervals',
            content: '$f\'(x) > 0$ on $(-\\infty, -1)$ and $(2, \\infty)$, so $f$ is increasing on $(-\\infty, -1) \\cup (2, \\infty)$.',
          },
        ],
        takeaway: 'Always place BOTH numerator zeros AND denominator zeros (discontinuities/vertical asymptotes) on a sign chart, because signs can flip across either.',
      },
    ];
    for (const q of incMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §4.1',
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

    // 6 numeric: length of decreasing interval for cubic f'(x) = 3(x - r1)(x - r2)
    for (const [r1, r2] of [[-2, 4], [1, 7], [-5, 3], [0, 6], [-1, 9], [2, 10]]) {
      const b2 = (3 * (r1 + r2)) / 2;
      const c1 = 3 * r1 * r2;
      const len = r2 - r1;
      const f1 = r1 === 0 ? 'x' : `(${fmtShift(r1)})`;
      const f2 = r2 === 0 ? 'x' : `(${fmtShift(r2)})`;
      const fpExpanded = fmtQuad(3, -2 * b2, c1);
      const tMid = (r1 + r2) / 2;
      const vMid = 3 * (tMid - r1) * (tMid - r2);
      const r1Sub = r1 < 0 ? `(${r1})` : `${r1}`;
      b.num({
        topic,
        sourceRef: 'HH §4.1',
        difficulty: 'Core',
        prompt: `What is the **length** of the interval on which $f(x) = x^3 ${b2 === 0 ? '' : b2 > 0 ? `- ${b2}x^2` : `+ ${Math.abs(b2)}x^2`} ${c1 === 0 ? '' : c1 > 0 ? `+ ${c1}x` : `- ${Math.abs(c1)}x`}$ is decreasing?`,
        answer: len,
        display: `$${len}$`,
        hint: 'Find the two roots $r_1 < r_2$ of $f\'(x) = 0$; the decreasing interval is $(r_1, r_2)$ of length $r_2 - r_1$.',
        explanation: `$f'(x) = 3(x - ${r1})(x - ${r2}) < 0$ on $(${r1}, ${r2})$, which has length $${r2} - (${r1}) = ${len}$.`,
        solutionSteps: [
          {
            label: 'Differentiate $f(x)$',
            content: `Using the Power Rule, $$f'(x) = ${fpExpanded}.$$`,
          },
          {
            label: 'Factor $f\'(x)$ and find critical numbers',
            content: `Factor out $3$: $$f'(x) = 3${f1}${f2} = 0 \\implies x = ${r1} \\text{ and } x = ${r2}.$$`,
          },
          {
            label: 'Find where $f\'(x) < 0$',
            content: `Since $f'(x)$ is an upward-opening parabola, it is negative strictly between its roots. Verify at the midpoint $x = ${tMid}$: $f'(${tMid}) = ${vMid} < 0$. So $f$ is decreasing on $(${r1}, ${r2})$.`,
          },
          {
            label: 'Compute the interval length',
            content: `The length of $(${r1}, ${r2})$ is $$${r2} - ${r1Sub} = ${len}.$$`,
          },
        ],
        takeaway: 'The length of an interval $(r_1, r_2)$ is always $r_2 - r_1$ — watch the double negative when $r_1 < 0$.',
      });
    }
  }

  // =========================================================================
  // TOPIC 4: Concavity, Inflection Points & 2nd Deriv Test (20 problems)
  // =========================================================================
  {
    const topic = 'Concavity & Inflection Points';

    // 4.1 Cubic inflection point x = -b / (3a) — 8 problems
    const infCubics: [number, number, number][] = [
      [1, -6, 9],   // x = 2
      [1, 9, -2],   // x = -3
      [2, -12, 5],  // x = 2
      [1, -15, 1],  // x = 5
      [-1, 3, 4],   // x = 1
      [3, 18, -7],  // x = -2
      [2, 6, 1],    // x = -1
      [1, -12, 36], // x = 4
    ];
    for (const [a, bb, c] of infCubics) {
      const xInf = -bb / (3 * a);
      const fpStr = fmtQuad(3 * a, 2 * bb, c);
      const fppStr = fmtLinear(6 * a, 2 * bb);
      const leftVal = -6 * a;
      const rightVal = 6 * a;
      b.num({
        topic,
        sourceRef: 'HH §4.1',
        difficulty: 'Core',
        prompt: `Find the $x$-coordinate of the **inflection point** of $f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}x^3 ${bb > 0 ? `+ ${bb}x^2` : `- ${Math.abs(bb)}x^2`} ${c > 0 ? `+ ${c}x` : `- ${Math.abs(c)}x`} + 2$.`,
        answer: xInf,
        display: `$x = ${xInf}$`,
        hint: 'Compute $f\'\'(x) = 6ax + 2b$ and solve $f\'\'(x) = 0$ (check that $f\'\'$ changes sign!).',
        explanation: `$f''(x) = ${fmtLinear(6 * a, 2 * bb)} = 0 \\implies x = ${xInf}$. Since $f''$ is linear with nonzero slope, it changes sign at $x = ${xInf}$.`,
        solutionSteps: [
          {
            label: 'Compute the first derivative $f\'(x)$',
            content: `Differentiating term by term gives $$f'(x) = ${fpStr}.$$`,
          },
          {
            label: 'Compute the second derivative $f\'\'(x)$',
            content: `Differentiate $f'(x)$ once more: $$f''(x) = ${fppStr}.$$`,
          },
          {
            label: 'Solve $f\'\'(x) = 0$',
            content: `Set $${fppStr} = 0 \\implies ${6 * a}x = ${-2 * bb} \\implies x = ${xInf}.$$`,
          },
          {
            label: 'Confirm concavity changes sign',
            content: `Evaluate on each side: $f''(${xInf - 1}) = ${leftVal}$ (${leftVal < 0 ? 'concave down' : 'concave up'}) and $f''(${xInf + 1}) = ${rightVal}$ (${rightVal > 0 ? 'concave up' : 'concave down'}). Because $f''$ changes sign, $x = ${xInf}$ is the inflection point.`,
          },
        ],
        takeaway: 'Every cubic $ax^3 + bx^2 + cx + d$ has exactly one inflection point at $x = -\\frac{b}{3a}$ (which is also its center of rotational symmetry).',
      });
    }

    // 4.2 Quartic / exp / trig concavity & 2nd Deriv Test MCQs — 12 problems
    const concMcq: {
      p: string;
      c: string;
      d: string[];
      h: string;
      e: string;
      diff: 'Core' | 'Standard' | 'Challenge';
      steps: SolutionStep[];
      takeaway: string;
    }[] = [
      {
        p: 'How many **inflection points** does $f(x) = x^4$ have?',
        c: '$0$ ($f\'\'(x) = 12x^2 \\ge 0$ never changes sign at $x = 0$)',
        d: ['$1$ (at $x = 0$)', '$2$ (at $x = \\pm 1$)', '$4$'],
        h: 'An inflection point requires $f\'\'$ to **change sign**, not merely equal $0$!',
        e: '$f\'\'(x) = 12x^2$ is positive for all $x \\neq 0$, so $f$ is concave up everywhere with NO inflection point.',
        diff: 'Standard',
        steps: [
          {
            label: 'Compute $f\'(x)$ and $f\'\'(x)$',
            content: 'We have $f\'(x) = 4x^3$ and $$f\'\'(x) = 12x^2.$$',
          },
          {
            label: 'Find candidates where $f\'\'(x) = 0$',
            content: 'Setting $12x^2 = 0$ yields the sole candidate $x = 0$.',
          },
          {
            label: 'Test for a sign change in $f\'\'(x)$',
            content: 'At $x = -1$: $f\'\'(-1) = 12 > 0$. At $x = 1$: $f\'\'(1) = 12 > 0$. Since $f\'\'$ stays positive ($+ \\to +$) and never changes sign, $f(x) = x^4$ has **$0$ inflection points**.',
          },
        ],
        takeaway: 'AP trap: $f\'\'(c) = 0$ is necessary (for smooth functions) but NOT sufficient — concavity must actually flip sign!',
      },
      {
        p: 'Find all inflection points of $f(x) = x^4 - 6x^2 + 5$.',
        c: '$x = -1$ and $x = 1$',
        d: ['$x = 0$ only', '$x = -\\sqrt{3}$ and $x = \\sqrt{3}$', 'None'],
        h: 'Compute $f\'\'(x) = 12x^2 - 12 = 12(x - 1)(x + 1)$.',
        e: '$f\'\'(x) = 12(x-1)(x+1)$ changes sign at both $x = -1$ and $x = 1$.',
        diff: 'Core',
        steps: [
          {
            label: 'Compute the first and second derivatives',
            content: '$f\'(x) = 4x^3 - 12x$, so $$f\'\'(x) = 12x^2 - 12.$$',
          },
          {
            label: 'Factor $f\'\'(x)$ and solve $f\'\'(x) = 0$',
            content: 'Factor out $12$: $$f\'\'(x) = 12(x^2 - 1) = 12(x + 1)(x - 1) = 0 \\implies x = -1, \\ 1.$$',
          },
          {
            label: 'Verify sign changes in $f\'\'(x)$',
            content: 'Testing $x = -2, 0, 2$ gives $f\'\'(-2) = 36 > 0$, $f\'\'(0) = -12 < 0$, and $f\'\'(2) = 36 > 0$. Signs change $+ \\to - \\to +$, confirming inflection points at $x = -1$ and $x = 1$.',
          },
        ],
        takeaway: 'Notice $x = \\pm\\sqrt{3}$ are the local minima ($f\' = 0$), not the inflection points ($f\'\' = 0$).',
      },
      {
        p: 'Find the inflection point of $f(x) = x e^{-x}$.',
        c: '$x = 2$',
        d: ['$x = 1$', '$x = 0$', '$x = -2$'],
        h: '$f\'(x) = (1 - x)e^{-x}$; differentiate once more to get $f\'\'(x) = (x - 2)e^{-x}$.',
        e: '$f\'\'(x) = (x - 2)e^{-x}$ changes sign from $-$ to $+$ at $x = 2$.',
        diff: 'Standard',
        steps: [
          {
            label: 'Compute $f\'(x)$ via the Product Rule',
            content: '$$f\'(x) = (1)e^{-x} + x(-e^{-x}) = (1 - x)e^{-x}.$$',
          },
          {
            label: 'Compute $f\'\'(x)$ via the Product Rule',
            content: '$$f\'\'(x) = (-1)e^{-x} + (1 - x)(-e^{-x}) = (x - 2)e^{-x}.$$',
          },
          {
            label: 'Solve $f\'\'(x) = 0$ and verify sign change',
            content: 'Since $e^{-x} > 0$, $x - 2 = 0 \\implies x = 2$. For $x < 2$, $f\'\'(x) < 0$; for $x > 2$, $f\'\'(x) > 0$. Thus $x = 2$ is the inflection point.',
          },
        ],
        takeaway: 'For $x e^{-x}$, the peak is at $x = 1$ and the inflection point is at twice that, $x = 2$.',
      },
      {
        p: 'Suppose $f\'(4) = 0$ and $f\'\'(4) = -7$. By the **Second Derivative Test**, what occurs at $x = 4$?',
        c: 'Local maximum (horizontal tangent on a concave-down arch)',
        d: ['Local minimum', 'Inflection point', 'Test is inconclusive'],
        h: 'Visualize $f\'\' < 0$: concave down like a frown $\\cap$.',
        e: '$f\'(4) = 0$ and $f\'\'(4) < 0$ guarantees a **local maximum** at $x = 4$.',
        diff: 'Core',
        steps: [
          {
            label: 'Verify the critical-point hypothesis',
            content: 'We are given $f\'(4) = 0$, so $f$ has a horizontal tangent at $x = 4$.',
          },
          {
            label: 'Interpret the sign of $f\'\'(4)$',
            content: 'Since $f\'\'(4) = -7 < 0$, the graph of $f$ is **concave down** ($\\cap$) around $x = 4$.',
          },
          {
            label: 'Conclude via the Second Derivative Test',
            content: 'A horizontal tangent at the top of a concave-down arch must be a **local maximum**.',
          },
        ],
        takeaway: 'Second Derivative Test memory hook: $f\'\' < 0$ is a frown $\\cap$ (top = max); $f\'\' > 0$ is a smile $\\cup$ (bottom = min).',
      },
      {
        p: 'Suppose $f\'(2) = 0$ and $f\'\'(2) = 5$. By the **Second Derivative Test**, what occurs at $x = 2$?',
        c: 'Local minimum (horizontal tangent in a concave-up cup)',
        d: ['Local maximum', 'Inflection point', 'Test is inconclusive'],
        h: 'Visualize $f\'\' > 0$: concave up like a smile $\\cup$.',
        e: '$f\'(2) = 0$ and $f\'\'(2) > 0$ guarantees a **local minimum** at $x = 2$.',
        diff: 'Core',
        steps: [
          {
            label: 'Verify the critical-point hypothesis',
            content: 'Because $f\'(2) = 0$, $x = 2$ is a stationary critical point with a horizontal tangent.',
          },
          {
            label: 'Interpret the sign of $f\'\'(2)$',
            content: 'Because $f\'\'(2) = 5 > 0$, the curve is **concave up** ($\\cup$) near $x = 2$.',
          },
          {
            label: 'Apply the Second Derivative Test',
            content: 'A horizontal tangent at the bottom of a concave-up cup guarantees a **local minimum** at $x = 2$.',
          },
        ],
        takeaway: 'Remember that the Second Derivative Test ONLY applies when $f\'(c) = 0$ first — knowing $f\'\'(2) > 0$ alone does not make $x = 2$ a min.',
      },
      {
        p: 'Suppose $f\'(0) = 0$ and $f\'\'(0) = 0$. What does the Second Derivative Test conclude?',
        c: 'Inconclusive — you must fall back to the First Derivative Test (could be max, min, or neither)',
        d: [
          'Guaranteed inflection point',
          'Guaranteed local minimum',
          'Guaranteed local maximum',
        ],
        h: 'Compare $x^4$ (min), $-x^4$ (max), and $x^3$ (neither) — all have $f\'(0) = f\'\'(0) = 0$!',
        e: 'When $f\'\'(c) = 0$, the Second Derivative Test gives NO conclusion; use the First Derivative Test.',
        diff: 'Standard',
        steps: [
          {
            label: 'Recall the three cases of the Second Derivative Test',
            content: 'When $f\'(c) = 0$: $f\'\'(c) > 0 \\implies$ local min; $f\'\'(c) < 0 \\implies$ local max; $f\'\'(c) = 0 \\implies$ **inconclusive**.',
          },
          {
            label: 'Test three counterexamples that all satisfy $f\'(0) = f\'\'(0) = 0$',
            content: '$f(x) = x^4$ has a local **min** at $0$; $f(x) = -x^4$ has a local **max** at $0$; $f(x) = x^3$ has **neither** (an inflection point) at $0$.',
          },
          {
            label: 'State the required fallback',
            content: 'Because all three behaviors are possible, the test is **inconclusive** and you must use the First Derivative Test (sign change of $f\'$).',
          },
        ],
        takeaway: 'Never conclude "inflection point" just because $f\'(c) = f\'\'(c) = 0$ — think of $x^4$!',
      },
      {
        p: 'On what interval is $f(x) = \\ln(x^2 + 1)$ concave UP?',
        c: '$(-1, 1)$',
        d: ['$(-\\infty, -1) \\cup (1, \\infty)$', '$(0, \\infty)$', '$(-\\infty, \\infty)$'],
        h: 'Compute $f\'(x) = \\frac{2x}{x^2+1}$ and $f\'\'(x) = \\frac{2(1 - x^2)}{(x^2+1)^2}$.',
        e: '$f\'\'(x) = \\frac{2(1-x^2)}{(x^2+1)^2} > 0 \\iff 1 - x^2 > 0 \\iff -1 < x < 1$.',
        diff: 'Challenge',
        steps: [
          {
            label: 'Compute $f\'(x)$ via the Chain Rule',
            content: '$$f\'(x) = \\frac{1}{x^2 + 1} \\cdot 2x = \\frac{2x}{x^2 + 1}.$$',
          },
          {
            label: 'Compute $f\'\'(x)$ via the Quotient Rule',
            content: '$$f\'\'(x) = \\frac{(x^2 + 1)(2) - (2x)(2x)}{(x^2 + 1)^2} = \\frac{2x^2 + 2 - 4x^2}{(x^2 + 1)^2} = \\frac{2(1 - x^2)}{(x^2 + 1)^2}.$$',
          },
          {
            label: 'Solve $f\'\'(x) > 0$',
            content: 'Because $(x^2 + 1)^2 > 0$ for all real $x$, $f\'\'(x) > 0 \\iff 1 - x^2 > 0 \\iff x^2 < 1 \\iff -1 < x < 1$.',
          },
        ],
        takeaway: 'For rational derivatives, simplify the numerator completely before solving for zeros and signs.',
      },
      {
        p: 'For the bell curve $f(x) = e^{-x^2/2}$, at what $x$-values do the inflection points occur?',
        c: '$x = -1$ and $x = 1$',
        d: ['$x = 0$ only', '$x = -\\sqrt{2}$ and $x = \\sqrt{2}$', 'None'],
        h: 'Compute $f\'(x) = -x e^{-x^2/2}$ and $f\'\'(x) = (x^2 - 1)e^{-x^2/2}$.',
        e: '$f\'\'(x) = (x^2 - 1)e^{-x^2/2}$ changes sign at $x = \\pm 1$.',
        diff: 'Challenge',
        steps: [
          {
            label: 'Compute $f\'(x)$ using the Chain Rule',
            content: 'Since $\\frac{d}{dx}(-x^2/2) = -x$, $$f\'(x) = -x e^{-x^2/2}.$$',
          },
          {
            label: 'Compute $f\'\'(x)$ using Product and Chain Rules',
            content: '$$f\'\'(x) = (-1)e^{-x^2/2} + (-x)(-x e^{-x^2/2}) = (x^2 - 1)e^{-x^2/2} = (x - 1)(x + 1)e^{-x^2/2}.$$',
          },
          {
            label: 'Solve $f\'\'(x) = 0$ and verify sign changes',
            content: 'Since $e^{-x^2/2} > 0$, $f\'\'(x) = 0$ at $x = -1$ and $x = 1$. Testing $x = -2, 0, 2$ gives signs $+, -, +$, so both $x = -1$ and $x = 1$ are inflection points.',
          },
        ],
        takeaway: 'In statistics, the inflection points of the standard normal curve $e^{-x^2/2}$ sit at $\\pm 1$ standard deviation from the mean!',
      },
      {
        p: 'On $[0, 2\\pi]$, where is $f(x) = \\sin x$ concave DOWN?',
        c: '$(0, \\pi)$',
        d: ['$\\left(\\pi, 2\\pi\\right)$', '$(\\frac{\\pi}{2}, \\frac{3\\pi}{2})$', '$(0, 2\\pi)$'],
        h: 'Compute $f\'\'(x) = -\\sin x$ and solve $-\\sin x < 0 \\iff \\sin x > 0$.',
        e: '$f\'\'(x) = -\\sin x < 0$ on $(0, \\pi)$, where the sine arch bends downward.',
        diff: 'Core',
        steps: [
          {
            label: 'Differentiate twice',
            content: '$f\'(x) = \\cos x$, and differentiating again gives $$f\'\'(x) = -\\sin x.$$',
          },
          {
            label: 'Solve the concavity inequality $f\'\'(x) < 0$',
            content: 'Concave down means $-\\sin x < 0 \\iff \\sin x > 0$.',
          },
          {
            label: 'Locate $\\sin x > 0$ on $[0, 2\\pi]$',
            content: 'On $[0, 2\\pi]$, $\\sin x > 0$ in Quadrants I and II, i.e., on $(0, \\pi)$.',
          },
        ],
        takeaway: 'Because $(\\sin x)\'\' = -\\sin x$, the sine wave is always concave toward the $x$-axis (down when above, up when below).',
      },
      {
        p: 'If $f\'\'(x) = (x - 2)^2(x + 3)(x - 5)$, how many inflection points does $f$ have?',
        c: '$2$ (at $x = -3$ and $x = 5$ only)',
        d: ['$3$ (at $x = -3, 2, 5$)', '$1$ (at $x = 2$ only)', '$4$'],
        h: 'Check which factors have ODD powers (sign change) vs. EVEN powers (no sign change).',
        e: '$(x - 2)^2 \\ge 0$ does not change sign at $x = 2$, so only $x = -3$ and $x = 5$ are inflection points.',
        diff: 'Standard',
        steps: [
          {
            label: 'List all zeros of $f\'\'(x)$',
            content: 'Setting $(x - 2)^2(x + 3)(x - 5) = 0$ gives three candidates: $x = -3$, $x = 2$, and $x = 5$.',
          },
          {
            label: 'Build a sign chart for $f\'\'(x)$',
            content: 'Since $(x - 2)^2 > 0$ for all $x \\neq 2$, test $x = -4, 0, 3, 6$: $f\'\'(-4) > 0$, $f\'\'(0) < 0$, $f\'\'(3) < 0$, $f\'\'(6) > 0$. The sign pattern is $+, -, -, +$.',
          },
          {
            label: 'Count actual sign changes',
            content: 'Signs change at $x = -3$ ($+ \\to -$) and $x = 5$ ($- \\to +$), but **not** at $x = 2$ ($- \\to -$). Thus $f$ has exactly **$2$** inflection points.',
          },
        ],
        takeaway: 'Only odd-multiplicity roots of $f\'\'$ create sign changes and inflection points.',
      },
      {
        p: 'Where is $f(x) = x^3 - 3x^2 - 9x + 1$ **concave down**?',
        c: '$(-\\infty, 1)$',
        d: ['$(1, \\infty)$', '$(-1, 3)$', '$(-\\infty, -1)$'],
        h: 'Solve $f\'\'(x) = 6x - 6 < 0$.',
        e: '$6x - 6 < 0 \\implies x < 1$.',
        diff: 'Core',
        steps: [
          {
            label: 'Compute $f\'(x)$ and $f\'\'(x)$',
            content: '$f\'(x) = 3x^2 - 6x - 9$, and differentiating again gives $$f\'\'(x) = 6x - 6 = 6(x - 1).$$',
          },
          {
            label: 'Solve $f\'\'(x) < 0$',
            content: 'Concave down requires $6(x - 1) < 0 \\implies x < 1$.',
          },
          {
            label: 'Write the interval',
            content: '$f$ is concave down on $(-\\infty, 1)$ (and concave up on $(1, \\infty)$).',
          },
        ],
        takeaway: 'Don\'t mix up $(-1, 3)$ (where $f$ is *decreasing*) with $(-\\infty, 1)$ (where $f$ is *concave down*).',
      },
      {
        p: 'If $f\'$ is **decreasing** on $(a, b)$, then $f$ is ______ on $(a, b)$.',
        c: 'Concave down',
        d: ['Concave up', 'Decreasing', 'Constant'],
        h: 'What is the sign of $(f\')\' = f\'\'$ when $f\'$ is decreasing?',
        e: '$f\'$ decreasing $\\iff f\'\' < 0 \\iff f$ is concave down.',
        diff: 'Core',
        steps: [
          {
            label: 'Translate "$f\'$ is decreasing" into a derivative sign',
            content: 'Any function $g$ is decreasing when $g\' < 0$. Applying this to $g = f\'$ gives $(f\')\' = f\'\' < 0$ on $(a, b)$.',
          },
          {
            label: 'Translate $f\'\' < 0$ into a geometric property of $f$',
            content: 'Having $f\'\'(x) < 0$ on $(a, b)$ means the slopes of tangent lines to $f$ are getting smaller as $x$ increases, so the curve bends downward.',
          },
          {
            label: 'Conclude',
            content: '$f$ is **concave down** on $(a, b)$. (Notice $f$ itself can still be increasing — like $\\ln x$ — as long as $f\' > 0$ while decreasing.)',
          },
        ],
        takeaway: 'Core AP Calculus bridge: $f\'$ decreasing $\\iff f\'\' < 0 \\iff f$ concave down.',
      },
    ];
    for (const q of concMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §4.1',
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
  // TOPIC 5: Absolute Extrema & Candidates Test (EVT) (20 problems)
  // =========================================================================
  {
    const topic = 'Absolute Extrema (Candidates Test)';

    // 5.1 Cubic on closed interval [a, b] (Packet #22 exact + variations) — 12 problems
    // f(x) = x^3 - 3 k^2 x + d => critical points at x = +-k
    const evtCubics: [number, number, number, number, 'max' | 'min'][] = [
      [1, 1, 0, 3, 'max'],   // Packet #22: x^3 - 3x + 1 on [0, 3] => abs max 19 at x=3
      [1, 1, 0, 3, 'min'],   // Packet #22: abs min -1 at x=1
      [1, 2, -2, 2, 'max'],  // x^3 - 3x + 2 on [-2, 2]: f(-2)=0, f(-1)=4, f(1)=0, f(2)=4 => max 4
      [1, 2, -2, 2, 'min'],  // min 0
      [2, 0, 0, 4, 'max'],   // x^3 - 12x on [0, 4]: f(0)=0, f(2)=-16, f(4)=16 => max 16
      [2, 0, 0, 4, 'min'],   // min -16
      [2, 5, -3, 1, 'max'],  // x^3 - 12x + 5 on [-3, 1]: f(-3)=14, f(-2)=21, f(1)=-6 => max 21
      [2, 5, -3, 1, 'min'],  // min -6
      [1, -4, -3, 2, 'max'], // x^3 - 3x - 4 on [-3, 2]: f(-3)=-22, f(-1)=-2, f(1)=-6, f(2)=-2 => max -2
      [1, -4, -3, 2, 'min'], // min -22
      [3, 1, 0, 4, 'max'],   // x^3 - 27x + 1 on [0, 4]: f(0)=1, f(3)=-53, f(4)=-43 => max 1
      [3, 1, 0, 4, 'min'],   // min -53
    ];
    for (const [k, d, lo, hi, mode] of evtCubics) {
      const f = (x: number) => x * x * x - 3 * k * k * x + d;
      const cands = [lo, hi];
      if (-k > lo && -k < hi) cands.push(-k);
      if (k > lo && k < hi) cands.push(k);
      const vals = cands.map((x) => f(x));
      const ans = mode === 'max' ? Math.max(...vals) : Math.min(...vals);
      const dStr = d === 0 ? '' : d > 0 ? ` + ${d}` : ` - ${Math.abs(d)}`;
      const sortedCands = [...cands].sort((a, bVal) => a - bVal);
      const insideCrits = [-k, k].filter((x) => x > lo && x < hi);
      const outsideCrits = [-k, k].filter((x) => x < lo || x > hi);
      const filterNote =
        outsideCrits.length > 0
          ? `Keeping only critical numbers inside $(${lo}, ${hi})$ gives $x = ${insideCrits.join(', ')}$ (discarding $x = ${outsideCrits.join(', ')}$ outside $[${lo}, ${hi}]$).`
          : `Both $x = -${k}$ and $x = ${k}$ lie inside $(${lo}, ${hi})$, so we keep both.`;
      const evalList = sortedCands
        .map((x) => {
          const xParen = x < 0 ? `(${x})` : `${x}`;
          return `$f(${x}) = ${xParen}^3 - ${3 * k * k}(${x})${dStr} = ${f(x)}$`;
        })
        .join('; ');
      const winners = sortedCands.filter((x) => f(x) === ans);
      const winnerStr = winners.map((x) => `$x = ${x}$`).join(' and ');
      b.num({
        topic,
        sourceRef: 'HH §4.2 • Packet #22',
        difficulty: 'Standard',
        prompt: `Find the **absolute ${mode === 'max' ? 'maximum' : 'minimum'} value** (the $y$-value) of $f(x) = x^3 - ${3 * k * k}x${dStr}$ on the closed interval $[${lo}, ${hi}]$.`,
        answer: ans,
        display: `$${ans}$`,
        hint: `Solve $f'(x) = 3x^2 - ${3 * k * k} = 0$, keep ONLY critical points inside $[${lo}, ${hi}]$, and test all candidates including endpoints.`,
        explanation: `Critical points of $f$ are $x = \\pm ${k}$. Testing all candidates in $[${lo}, ${hi}]$: ${cands.map((x) => `$f(${x}) = ${f(x)}$`).join(', ')}. The absolute ${mode === 'max' ? 'maximum' : 'minimum'} value is $${ans}$.`,
        solutionSteps: [
          {
            label: 'Confirm EVT and differentiate $f(x)$',
            content: `Since $f$ is a polynomial, it is continuous on the closed interval $[${lo}, ${hi}]$, so the Extreme Value Theorem (Candidates Test) applies. Differentiate: $$f'(x) = 3x^2 - ${3 * k * k} = 3(x - ${k})(x + ${k}).$$`,
          },
          {
            label: `Find critical numbers inside $[${lo}, ${hi}]$`,
            content: `Solving $f'(x) = 0$ gives $x = -${k}$ and $x = ${k}$. ${filterNote}`,
          },
          {
            label: 'Evaluate $f(x)$ at all candidates (endpoints + interior critical points)',
            content: `Test $x \\in \\{${sortedCands.join(', ')}\\}$: ${evalList}.`,
          },
          {
            label: `Select the absolute ${mode === 'max' ? 'maximum' : 'minimum'} value`,
            content: `Comparing all candidate $y$-values, the ${mode === 'max' ? 'largest' : 'smallest'} value is $${ans}$ (attained at ${winnerStr}).`,
          },
        ],
        takeaway: 'On a closed interval $[a, b]$, ALWAYS test endpoints alongside interior critical numbers — and report the $y$-value when asked for the "maximum/minimum value."',
      });
    }

    // 5.2 Non-cubic closed-interval extrema — 8 problems
    const evtOther: {
      p: string;
      ans: number;
      disp: string;
      h: string;
      e: string;
      steps: SolutionStep[];
      takeaway: string;
    }[] = [
      {
        p: 'Find the **absolute minimum value** of $f(x) = x + \\frac{4}{x}$ on $[1, 5]$.',
        ans: 4,
        disp: '$4$',
        h: 'Critical point: $1 - 4/x^2 = 0 \\implies x = 2 \\in [1, 5]$. Compare $f(1), f(2), f(5)$.',
        e: '$f(1) = 5$, $f(2) = 4$, $f(5) = 5.8$. Absolute minimum value is $4$.',
        steps: [
          {
            label: 'Verify continuity and differentiate',
            content: '$f(x) = x + 4x^{-1}$ is continuous on $[1, 5]$ (since $0 \\notin [1, 5]$). Differentiate: $$f\'(x) = 1 - \\frac{4}{x^2}.$$',
          },
          {
            label: 'Find critical points inside $[1, 5]$',
            content: 'Set $1 - \\frac{4}{x^2} = 0 \\implies x^2 = 4 \\implies x = \\pm 2$. Only $x = 2$ lies inside $[1, 5]$.',
          },
          {
            label: 'Evaluate all candidates',
            content: '$f(1) = 1 + 4 = 5$, $f(2) = 2 + 2 = 4$, and $f(5) = 5 + \\frac{4}{5} = 5.8$.',
          },
          {
            label: 'Conclude the absolute minimum',
            content: 'The smallest candidate value is $4$ (at $x = 2$).',
          },
        ],
        takeaway: 'Even though $x = 0$ makes $f$ undefined, $0 \\notin [1, 5]$, so $f$ is completely continuous on $[1, 5]$ and EVT applies cleanly.',
      },
      {
        p: 'Find the **absolute maximum value** of $f(x) = x + \\frac{4}{x}$ on $[1, 5]$.',
        ans: 5.8,
        disp: '$\\frac{29}{5} = 5.8$',
        h: 'Evaluate $f(1) = 5$, $f(2) = 4$, and $f(5) = 5 + \\frac{4}{5}$.',
        e: 'Comparing endpoints and critical point: $f(5) = 5.8$ is the largest value.',
        steps: [
          {
            label: 'Find critical points in $[1, 5]$',
            content: 'Differentiate: $f\'(x) = 1 - \\frac{4}{x^2} = 0 \\implies x^2 = 4$. Keeping only roots in $[1, 5]$ gives $x = 2$.',
          },
          {
            label: 'Evaluate $f$ at endpoints and interior critical point',
            content: '$f(1) = 1 + \\frac{4}{1} = 5$; $f(2) = 2 + \\frac{4}{2} = 4$; $f(5) = 5 + \\frac{4}{5} = \\frac{29}{5} = 5.8$.',
          },
          {
            label: 'Identify the largest $y$-value',
            content: 'Comparing $5$, $4$, and $5.8$, the absolute maximum value is $\\frac{29}{5} = 5.8$ (attained at the right endpoint $x = 5$).',
          },
        ],
        takeaway: 'When a single interior critical point is a local minimum, the absolute maximum MUST occur at one of the two endpoints.',
      },
      {
        p: 'Find the **absolute maximum value** of $f(x) = 2x^2 - 8x + 3$ on $[0, 5]$.',
        ans: 13,
        disp: '$13$',
        h: 'Vertex is at $x = 2$. Compare $f(0), f(2), f(5)$.',
        e: '$f(0) = 3$, $f(2) = -5$, $f(5) = 50 - 40 + 3 = 13$. Absolute max is $13$.',
        steps: [
          {
            label: 'Differentiate and find the critical point',
            content: 'Compute $f\'(x) = 4x - 8 = 0 \\implies x = 2$, which lies inside $[0, 5]$.',
          },
          {
            label: 'Evaluate $f(x)$ at all candidates',
            content: '$f(0) = 3$; $f(2) = 2(4) - 8(2) + 3 = -5$; $f(5) = 2(25) - 8(5) + 3 = 50 - 40 + 3 = 13$.',
          },
          {
            label: 'Pick the absolute maximum',
            content: 'The largest output among $\\{3, -5, 13\\}$ is $13$ (at the endpoint $x = 5$, which is farthest from the vertex $x = 2$).',
          },
        ],
        takeaway: 'For an upward parabola, the absolute maximum on $[a, b]$ always occurs at the endpoint farther from the vertex.',
      },
      {
        p: 'Find the **absolute minimum value** of $f(x) = x^4 - 2x^2 + 3$ on $[-2, 2]$.',
        ans: 2,
        disp: '$2$',
        h: 'Solve $f\'(x) = 4x(x^2 - 1) = 0 \\implies x = -1, 0, 1$. Test $-2, -1, 0, 1, 2$.',
        e: '$f(\\pm 2) = 11$, $f(0) = 3$, $f(\\pm 1) = 2$. Absolute minimum value is $2$.',
        steps: [
          {
            label: 'Differentiate and factor $f\'(x)$',
            content: '$$f\'(x) = 4x^3 - 4x = 4x(x^2 - 1) = 4x(x - 1)(x + 1).$$',
          },
          {
            label: 'List all candidates in $[-2, 2]$',
            content: 'The critical points $x = -1, 0, 1$ all lie inside $[-2, 2]$. Together with endpoints $x = \\pm 2$, the candidates are $\\{-2, -1, 0, 1, 2\\}$.',
          },
          {
            label: 'Evaluate $f$ at every candidate (using even symmetry)',
            content: '$f(\\pm 2) = 16 - 8 + 3 = 11$; $f(\\pm 1) = 1 - 2 + 3 = 2$; $f(0) = 3$.',
          },
          {
            label: 'Conclude the absolute minimum',
            content: 'The smallest value is $2$, attained symmetrically at both $x = -1$ and $x = 1$.',
          },
        ],
        takeaway: 'Even symmetry ($f(-x) = f(x)$) cuts your Candidates Test arithmetic in half!',
      },
      {
        p: 'Find the **absolute maximum value** of $f(x) = x^4 - 2x^2 + 3$ on $[-2, 2]$.',
        ans: 11,
        disp: '$11$',
        h: 'Compare endpoints $x = \\pm 2$ with critical points $x = 0, \\pm 1$.',
        e: '$f(\\pm 2) = 16 - 8 + 3 = 11$ is the absolute maximum.',
        steps: [
          {
            label: 'Find interior critical points',
            content: '$f\'(x) = 4x^3 - 4x = 4x(x - 1)(x + 1) = 0 \\implies x = -1, 0, 1$, all in $[-2, 2]$.',
          },
          {
            label: 'Evaluate all candidates',
            content: '$f(\\pm 2) = (-2)^4 - 2(-2)^2 + 3 = 11$; $f(\\pm 1) = 1 - 2 + 3 = 2$; $f(0) = 3$.',
          },
          {
            label: 'Select the absolute maximum value',
            content: 'Comparing $11$, $2$, and $3$, the absolute maximum value is $11$ (attained at both endpoints $x = -2$ and $x = 2$).',
          },
        ],
        takeaway: 'An absolute maximum value is unique, even when it is attained at two different $x$-values ($x = -2$ and $x = 2$).',
      },
      {
        p: 'Find the **absolute minimum value** of $f(x) = |x - 3| + 2$ on $[0, 5]$.',
        ans: 2,
        disp: '$2$',
        h: '$x = 3$ is a critical number (corner where $f\'$ DNE)!',
        e: '$f(0) = 5$, $f(3) = 2$, $f(5) = 4$. Absolute minimum is $2$ (at the corner $x = 3$).',
        steps: [
          {
            label: 'Write $f(x)$ piecewise and find where $f\' = 0$ or DNE',
            content: 'For $x < 3$, $f(x) = (3 - x) + 2$ so $f\'(x) = -1$. For $x > 3$, $f(x) = (x - 3) + 2$ so $f\'(x) = +1$. Thus $f\'(3)$ does not exist, making $x = 3 \\in [0, 5]$ a critical number.',
          },
          {
            label: 'Evaluate all candidates (endpoints and corner)',
            content: '$f(0) = |0 - 3| + 2 = 5$; $f(3) = |3 - 3| + 2 = 2$; $f(5) = |5 - 3| + 2 = 4$.',
          },
          {
            label: 'Conclude the absolute minimum',
            content: 'The minimum value on $[0, 5]$ is $2$, attained at the sharp corner $x = 3$.',
          },
        ],
        takeaway: 'EVT only requires continuity — not differentiability — so corners and cusps must ALWAYS be included in the Candidates Test.',
      },
      {
        p: 'Find the **absolute maximum value** of $f(x) = 6x^{2/3} - 4x$ on $[0, 8]$.',
        ans: 2,
        disp: '$2$',
        h: '$f\'(x) = 4x^{-1/3} - 4 = 0 \\implies x = 1$. Compare $f(0), f(1), f(8)$.',
        e: '$f(0) = 0$, $f(1) = 6 - 4 = 2$, $f(8) = 24 - 32 = -8$. Absolute maximum is $2$.',
        steps: [
          {
            label: 'Differentiate $f(x)$',
            content: 'Using the Power Rule: $$f\'(x) = 6 \\cdot \\frac{2}{3} x^{-1/3} - 4 = \\frac{4}{x^{1/3}} - 4.$$',
          },
          {
            label: 'Find critical numbers in $[0, 8]$',
            content: 'Set $\\frac{4}{x^{1/3}} - 4 = 0 \\implies x^{1/3} = 1 \\implies x = 1$. Also $f\'(0)$ DNE, and $x = 0$ is already the left endpoint.',
          },
          {
            label: 'Evaluate $f$ at $x = 0, 1, 8$',
            content: '$f(0) = 0$; $f(1) = 6(1) - 4(1) = 2$; $f(8) = 6(8^{2/3}) - 4(8) = 6(4) - 32 = -8$.',
          },
          {
            label: 'Select the absolute maximum',
            content: 'The largest value among $\\{0, 2, -8\\}$ is $2$ (at $x = 1$).',
          },
        ],
        takeaway: 'Evaluate fractional powers by taking the root first: $8^{2/3} = (\\sqrt[3]{8})^2 = 2^2 = 4$.',
      },
      {
        p: 'Find the **absolute minimum value** of $f(x) = 6x^{2/3} - 4x$ on $[0, 8]$.',
        ans: -8,
        disp: '$-8$',
        h: 'Test $f(0), f(1), f(8)$.',
        e: '$f(0) = 0$, $f(1) = 2$, $f(8) = 6(4) - 32 = -8$. Absolute minimum is $-8$.',
        steps: [
          {
            label: 'Differentiate and locate critical numbers',
            content: '$f\'(x) = 4x^{-1/3} - 4 = 0 \\implies x = 1$ (and $x = 0$ is both an endpoint and a point where $f\'$ DNE).',
          },
          {
            label: 'Evaluate every candidate in $[0, 8]$',
            content: '$f(0) = 0$; $f(1) = 6(1) - 4(1) = 2$; $f(8) = 6(8^{2/3}) - 4(8) = 6(4) - 32 = -8$.',
          },
          {
            label: 'Select the absolute minimum',
            content: 'Comparing $0$, $2$, and $-8$, the absolute minimum value is $-8$ (at the right endpoint $x = 8$).',
          },
        ],
        takeaway: 'Notice how $-4x$ overtakes $6x^{2/3}$ for large $x$, pulling the right endpoint well below $f(0) = 0$.',
      },
    ];
    for (const q of evtOther) {
      b.num({
        topic,
        sourceRef: 'HH §4.2 • Packet #22',
        difficulty: 'Standard',
        prompt: q.p,
        answer: q.ans,
        display: q.disp,
        hint: q.h,
        explanation: q.e,
        solutionSteps: q.steps,
        takeaway: q.takeaway,
      });
    }
  }

  // =========================================================================
  // TOPIC 6: Mean Value Theorem (MVT) & Rolle's Theorem (20 problems)
  // =========================================================================
  {
    const topic = "MVT & Rolle's Theorem";

    // 6.1 Find c satisfying MVT for polynomials/roots/logs (Packet #23, HH §3.10) — 12 problems
    const mvtNum: {
      p: string;
      ans: number;
      disp: string;
      h: string;
      e: string;
      diff: 'Core' | 'Standard' | 'Challenge';
      steps: SolutionStep[];
      takeaway: string;
    }[] = [
      {
        p: 'Find the value $c \\in (0, 2)$ guaranteed by the Mean Value Theorem for $f(x) = x^3 + x - 1$ on $[0, 2]$.',
        ans: (2 * Math.sqrt(3)) / 3,
        disp: '$\\frac{2\\sqrt{3}}{3} \\approx 1.155$',
        h: 'Compute $\\frac{f(2)-f(0)}{2-0} = 5$ and solve $3c^2 + 1 = 5$.',
        e: '$\\frac{9 - (-1)}{2} = 5$. Setting $3c^2 + 1 = 5 \\implies c^2 = \\frac{4}{3} \\implies c = \\frac{2\\sqrt{3}}{3} \\approx 1.155$.',
        diff: 'Standard',
        steps: [
          {
            label: 'Check MVT hypotheses and compute average rate of change',
            content: 'As a polynomial, $f$ is continuous on $[0, 2]$ and differentiable on $(0, 2)$. Evaluate endpoints: $f(0) = -1$ and $f(2) = 8 + 2 - 1 = 9$, so $$\\frac{f(2) - f(0)}{2 - 0} = \\frac{9 - (-1)}{2} = \\frac{10}{2} = 5.$$',
          },
          {
            label: 'Differentiate and set $f\'(c)$ equal to the average slope',
            content: '$f\'(x) = 3x^2 + 1$, so MVT requires $$3c^2 + 1 = 5.$$',
          },
          {
            label: 'Solve for $c$ and filter to $(0, 2)$',
            content: '$3c^2 = 4 \\implies c^2 = \\frac{4}{3} \\implies c = \\pm \\frac{2}{\\sqrt{3}} = \\pm \\frac{2\\sqrt{3}}{3}$. Since $c \\in (0, 2)$, keep the positive root $c = \\frac{2\\sqrt{3}}{3} \\approx 1.155$.',
          },
        ],
        takeaway: 'Always verify that your solved $c$ lies strictly inside the open interval $(a, b)$ — discard any root outside $(a, b)$.',
      },
      {
        p: 'Find the value $c \\in (1, 5)$ guaranteed by the Mean Value Theorem for $f(x) = x^2 - 4x + 7$ on $[1, 5]$.',
        ans: 3,
        disp: '$3$',
        h: 'For ANY quadratic on $[a, b]$, MVT always lands at the exact midpoint $c = \\frac{a+b}{2}$!',
        e: '$\\frac{f(5)-f(1)}{4} = \\frac{12-4}{4} = 2$. $f\'(c) = 2c - 4 = 2 \\implies c = 3$.',
        diff: 'Core',
        steps: [
          {
            label: 'Compute the average rate of change on $[1, 5]$',
            content: 'Evaluate $f(1) = 1 - 4 + 7 = 4$ and $f(5) = 25 - 20 + 7 = 12$. Thus $$\\frac{f(5) - f(1)}{5 - 1} = \\frac{12 - 4}{4} = 2.$$',
          },
          {
            label: 'Set $f\'(c)$ equal to $2$',
            content: 'Differentiate: $f\'(x) = 2x - 4$. Setting $2c - 4 = 2$ gives $2c = 6$.',
          },
          {
            label: 'Solve and verify $c \\in (1, 5)$',
            content: '$c = 3$, which is indeed in $(1, 5)$ (and equals the midpoint $\\frac{1 + 5}{2}$).',
          },
        ],
        takeaway: 'Shortcut & sanity check: for ANY quadratic $ax^2 + bx + k$ on $[a, b]$, the MVT point is always the exact midpoint $c = \\frac{a+b}{2}$.',
      },
      {
        p: 'Find the value $c \\in (0, 3)$ guaranteed by the MVT for $f(x) = x^3$ on $[0, 3]$.',
        ans: Math.sqrt(3),
        disp: '$\\sqrt{3} \\approx 1.732$',
        h: 'Set $3c^2 = \\frac{27 - 0}{3 - 0} = 9$.',
        e: '$3c^2 = 9 \\implies c^2 = 3 \\implies c = \\sqrt{3} \\approx 1.732$.',
        diff: 'Core',
        steps: [
          {
            label: 'Compute the average rate of change on $[0, 3]$',
            content: '$f(0) = 0$ and $f(3) = 27$, so $$\\frac{f(3) - f(0)}{3 - 0} = \\frac{27 - 0}{3} = 9.$$',
          },
          {
            label: 'Set $f\'(c) = 9$',
            content: 'Since $f\'(x) = 3x^2$, we solve $$3c^2 = 9 \\implies c^2 = 3.$$',
          },
          {
            label: 'Select the root inside $(0, 3)$',
            content: '$c = \\pm\\sqrt{3}$; since $c \\in (0, 3)$, we conclude $c = \\sqrt{3} \\approx 1.732$.',
          },
        ],
        takeaway: 'For $f(x) = x^3$ on $[0, b]$, MVT always yields $c = b/\\sqrt{3}$ (notice $1.732 > 1.5$, shifted past the midpoint because $x^3$ is concave up).',
      },
      {
        p: 'Find the value $c \\in (0, 4)$ guaranteed by the MVT for $f(x) = \\sqrt{x}$ on $[0, 4]$.',
        ans: 1,
        disp: '$1$',
        h: 'Set $\\frac{1}{2\\sqrt{c}} = \\frac{\\sqrt{4} - \\sqrt{0}}{4 - 0} = \\frac{1}{2}$.',
        e: '$\\frac{1}{2\\sqrt{c}} = \\frac{1}{2} \\implies \\sqrt{c} = 1 \\implies c = 1$.',
        diff: 'Core',
        steps: [
          {
            label: 'Verify MVT hypotheses and find average slope',
            content: '$\\sqrt{x}$ is continuous on $[0, 4]$ and differentiable on the open interval $(0, 4)$ (endpoint differentiability at $0$ is NOT required!). Average slope: $$\\frac{f(4) - f(0)}{4 - 0} = \\frac{2 - 0}{4} = \\frac{1}{2}.$$',
          },
          {
            label: 'Differentiate and equate $f\'(c) = \\frac{1}{2}$',
            content: 'Since $f\'(x) = \\frac{1}{2\\sqrt{x}}$, set $$\\frac{1}{2\\sqrt{c}} = \\frac{1}{2}.$$',
          },
          {
            label: 'Solve for $c$',
            content: 'Cross-multiplying gives $2\\sqrt{c} = 2 \\implies \\sqrt{c} = 1 \\implies c = 1 \\in (0, 4)$.',
          },
        ],
        takeaway: 'MVT only needs differentiability on $(a, b)$, so $f\'(0)$ being undefined does not stop MVT from applying to $\\sqrt{x}$ on $[0, 4]$.',
      },
      {
        p: 'Find the value $c \\in (1, 9)$ guaranteed by the MVT for $f(x) = \\sqrt{x}$ on $[1, 9]$.',
        ans: 4,
        disp: '$4$',
        h: 'Average slope is $\\frac{3 - 1}{9 - 1} = \\frac{1}{4}$. Solve $\\frac{1}{2\\sqrt{c}} = \\frac{1}{4}$.',
        e: '$2\\sqrt{c} = 4 \\implies \\sqrt{c} = 2 \\implies c = 4$.',
        diff: 'Standard',
        steps: [
          {
            label: 'Compute the average rate of change on $[1, 9]$',
            content: '$f(1) = 1$ and $f(9) = 3$, giving $$\\frac{f(9) - f(1)}{9 - 1} = \\frac{3 - 1}{8} = \\frac{1}{4}.$$',
          },
          {
            label: 'Equate $f\'(c)$ to the average slope',
            content: 'With $f\'(x) = \\frac{1}{2\\sqrt{x}}$, set $$\\frac{1}{2\\sqrt{c}} = \\frac{1}{4}.$$',
          },
          {
            label: 'Solve for $c$ and check interval membership',
            content: '$2\\sqrt{c} = 4 \\implies \\sqrt{c} = 2 \\implies c = 4$, which lies inside $(1, 9)$.',
          },
        ],
        takeaway: 'Notice $\\sqrt{c} = \\frac{\\sqrt{1} + \\sqrt{9}}{2} = 2$: for $f(x) = \\sqrt{x}$ on $[a, b]$, $\\sqrt{c}$ is always the midpoint of $\\sqrt{a}$ and $\\sqrt{b}$.',
      },
      {
        p: 'Find the value $c \\in (1, 4)$ guaranteed by the MVT for $f(x) = \\frac{1}{x}$ on $[1, 4]$.',
        ans: 2,
        disp: '$2$',
        h: 'Average slope is $\\frac{1/4 - 1}{4 - 1} = -\\frac{1}{4}$. Solve $-\\frac{1}{c^2} = -\\frac{1}{4}$.',
        e: '$c^2 = 4 \\implies c = 2 \\in (1, 4)$ (the geometric mean $\\sqrt{1\\cdot 4}$!).',
        diff: 'Standard',
        steps: [
          {
            label: 'Confirm hypotheses and compute average slope',
            content: 'Since $0 \\notin [1, 4]$, $f(x) = 1/x$ is continuous on $[1, 4]$ and differentiable on $(1, 4)$. Average slope: $$\\frac{f(4) - f(1)}{4 - 1} = \\frac{\\frac{1}{4} - 1}{3} = \\frac{-3/4}{3} = -\\frac{1}{4}.$$',
          },
          {
            label: 'Differentiate and set $f\'(c) = -\\frac{1}{4}$',
            content: 'Since $f\'(x) = -\\frac{1}{x^2}$, solve $$-\\frac{1}{c^2} = -\\frac{1}{4} \\implies c^2 = 4.$$',
          },
          {
            label: 'Select $c \\in (1, 4)$',
            content: '$c = \\pm 2$, and only $c = 2$ lies in $(1, 4)$.',
          },
        ],
        takeaway: 'For $f(x) = k/x$ on $[a, b]$ ($0 < a < b$), MVT always lands at the geometric mean $c = \\sqrt{ab}$.',
      },
      {
        p: 'Find the value $c \\in (1, 9)$ guaranteed by the MVT for $f(x) = \\frac{6}{x}$ on $[1, 9]$.',
        ans: 3,
        disp: '$3$',
        h: 'Solve $-\\frac{6}{c^2} = \\frac{6/9 - 6}{8} = -\\frac{2}{3}$.',
        e: '$c^2 = 9 \\implies c = 3 \\in (1, 9)$.',
        diff: 'Standard',
        steps: [
          {
            label: 'Compute the average rate of change on $[1, 9]$',
            content: '$f(1) = 6$ and $f(9) = \\frac{6}{9} = \\frac{2}{3}$. Thus $$\\frac{f(9) - f(1)}{9 - 1} = \\frac{\\frac{2}{3} - 6}{8} = \\frac{-16/3}{8} = -\\frac{2}{3}.$$',
          },
          {
            label: 'Set $f\'(c) = -\\frac{2}{3}$',
            content: 'With $f\'(x) = -\\frac{6}{x^2}$, solve $$-\\frac{6}{c^2} = -\\frac{2}{3} \\implies 2c^2 = 18 \\implies c^2 = 9.$$',
          },
          {
            label: 'Select the root inside $(1, 9)$',
            content: '$c = \\pm 3$; keeping the root in $(1, 9)$ gives $c = 3$ (matching $\\sqrt{1 \\cdot 9} = 3$).',
          },
        ],
        takeaway: 'Scaling a function by a constant $6$ scales both $f\'(c)$ and the average slope by $6$, leaving $c$ unchanged!',
      },
      {
        p: 'Find the value $c \\in (1, e)$ guaranteed by the MVT for $f(x) = \\ln x$ on $[1, e]$.',
        ans: Math.E - 1,
        disp: '$e - 1 \\approx 1.718$',
        h: 'Solve $\\frac{1}{c} = \\frac{\\ln e - \\ln 1}{e - 1} = \\frac{1}{e - 1}$.',
        e: '$\\frac{1}{c} = \\frac{1}{e - 1} \\implies c = e - 1 \\approx 1.718$.',
        diff: 'Standard',
        steps: [
          {
            label: 'Compute the average rate of change on $[1, e]$',
            content: 'Since $\\ln 1 = 0$ and $\\ln e = 1$, $$\\frac{f(e) - f(1)}{e - 1} = \\frac{1 - 0}{e - 1} = \\frac{1}{e - 1}.$$',
          },
          {
            label: 'Differentiate and apply MVT',
            content: '$f\'(x) = \\frac{1}{x}$, so MVT sets $$\\frac{1}{c} = \\frac{1}{e - 1}.$$',
          },
          {
            label: 'Solve and check bounds',
            content: 'Taking reciprocals gives $c = e - 1 \\approx 1.718$, which satisfies $1 < 1.718 < 2.718 = e$.',
          },
        ],
        takeaway: 'Always double-check that your numerical approximation sits between the endpoints ($1 < 1.718 < e$).',
      },
      {
        p: 'Find the value $c \\in (0, 2)$ guaranteed by the MVT for $f(x) = e^x$ on $[0, 2]$.',
        ans: Math.log((Math.E * Math.E - 1) / 2),
        disp: '$\\ln\\left(\\frac{e^2 - 1}{2}\\right) \\approx 1.161$',
        h: 'Set $e^c = \\frac{e^2 - 1}{2}$ and take $\\ln$ of both sides.',
        e: '$c = \\ln\\left(\\frac{e^2 - 1}{2}\\right) \\approx 1.161$.',
        diff: 'Challenge',
        steps: [
          {
            label: 'Compute the average slope on $[0, 2]$',
            content: '$f(0) = e^0 = 1$ and $f(2) = e^2$, so $$\\frac{f(2) - f(0)}{2 - 0} = \\frac{e^2 - 1}{2}.$$',
          },
          {
            label: 'Set $f\'(c)$ equal to the average slope',
            content: 'Since $f\'(x) = e^x$, solve $$e^c = \\frac{e^2 - 1}{2}.$$',
          },
          {
            label: 'Isolate $c$ with the natural logarithm',
            content: 'Taking $\\ln$ of both sides yields $$c = \\ln\\left(\\frac{e^2 - 1}{2}\\right) \\approx \\ln(3.1945) \\approx 1.161 \\in (0, 2).$$',
          },
        ],
        takeaway: 'Leave exact forms like $\\ln\\left(\\frac{e^2 - 1}{2}\\right)$ until the very last step to avoid rounding error.',
      },
      {
        p: 'Find the value $c \\in (0, 6)$ guaranteed by **Rolle\'s Theorem** for $f(x) = x^2 - 6x + 5$ on $[0, 6]$.',
        ans: 3,
        disp: '$3$',
        h: 'Notice $f(0) = f(6) = 5$, so Rolle\'s Theorem guarantees $f\'(c) = 0$.',
        e: '$f\'(c) = 2c - 6 = 0 \\implies c = 3$.',
        diff: 'Core',
        steps: [
          {
            label: 'Verify all three hypotheses of Rolle\'s Theorem',
            content: '$f$ is a polynomial, so it is continuous on $[0, 6]$ and differentiable on $(0, 6)$. Check endpoints: $f(0) = 5$ and $f(6) = 36 - 36 + 5 = 5$, so $f(0) = f(6)$.',
          },
          {
            label: 'Set $f\'(c) = 0$',
            content: 'Differentiate: $f\'(x) = 2x - 6$. Rolle\'s Theorem guarantees $c \\in (0, 6)$ with $$2c - 6 = 0.$$',
          },
          {
            label: 'Solve for $c$',
            content: '$2c = 6 \\implies c = 3 \\in (0, 6)$.',
          },
        ],
        takeaway: 'Rolle\'s Theorem is just MVT when $f(a) = f(b)$, making the secant slope equal to $0$.',
      },
      {
        p: 'Find the value $c \\in (-2, 4)$ guaranteed by the MVT for $f(x) = 3x^2 - 5x + 1$ on $[-2, 4]$.',
        ans: 1,
        disp: '$1$',
        h: 'For any quadratic on $[a, b]$, MVT gives $c = \\frac{a+b}{2}$. Verify with $f\'(c) = 6c - 5$!',
        e: '$\\frac{f(4)-f(-2)}{6} = \\frac{29 - 23}{6} = 1$. Setting $6c - 5 = 1 \\implies c = 1$.',
        diff: 'Core',
        steps: [
          {
            label: 'Evaluate endpoints and average slope on $[-2, 4]$',
            content: '$f(-2) = 3(4) - 5(-2) + 1 = 23$ and $f(4) = 3(16) - 5(4) + 1 = 29$. Thus $$\\frac{f(4) - f(-2)}{4 - (-2)} = \\frac{29 - 23}{6} = 1.$$',
          },
          {
            label: 'Differentiate and set $f\'(c) = 1$',
            content: '$f\'(x) = 6x - 5$, so set $$6c - 5 = 1 \\implies 6c = 6.$$',
          },
          {
            label: 'Solve and verify with the quadratic midpoint rule',
            content: '$c = 1 \\in (-2, 4)$, which matches $\\frac{-2 + 4}{2} = 1$.',
          },
        ],
        takeaway: 'Watch signs when plugging negative endpoints like $x = -2$ into $-5x$: $-5(-2) = +10$.',
      },
      {
        p: 'A car travels $130$ miles along a toll road in exactly $2$ hours. By the MVT, at some instant during the trip the speedometer MUST read at least how many mph?',
        ans: 65,
        disp: '$65$ mph',
        h: 'Average velocity is $\\frac{130}{2}$. MVT guarantees instantaneous velocity equals average velocity.',
        e: 'Since position is continuous and differentiable, MVT guarantees some time $c$ with $v(c) = \\frac{130}{2} = 65\\text{ mph}$.',
        diff: 'Core',
        steps: [
          {
            label: 'Model with position $s(t)$ and check MVT hypotheses',
            content: 'Let $s(t)$ be the car\'s position in miles at time $t \\in [0, 2]$ hours, with $s(0) = 0$ and $s(2) = 130$. Position is continuous on $[0, 2]$ and differentiable on $(0, 2)$.',
          },
          {
            label: 'Compute the average velocity',
            content: '$$v_{\\text{avg}} = \\frac{s(2) - s(0)}{2 - 0} = \\frac{130 - 0}{2} = 65 \\text{ mph}.$$',
          },
          {
            label: 'Apply the Mean Value Theorem',
            content: 'MVT guarantees at least one instant $c \\in (0, 2)$ where the instantaneous velocity $s\'(c) = v(c) = 65\\text{ mph}$.',
          },
        ],
        takeaway: 'In motion problems, MVT guarantees that instantaneous velocity $s\'(c)$ equals average velocity $\\frac{\\Delta s}{\\Delta t}$ at least once.',
      },
    ];
    for (const q of mvtNum) {
      b.num({
        topic,
        sourceRef: 'HH §3.10 • Packet #23',
        difficulty: q.diff,
        prompt: q.p,
        answer: q.ans,
        display: q.disp,
        tolerance: 0.02,
        hint: q.h,
        explanation: q.e,
        solutionSteps: q.steps,
        takeaway: q.takeaway,
      });
    }

    // 6.2 MVT hypothesis traps & inequality consequences — 8 problems
    const mvtMcq: {
      p: string;
      c: string;
      d: string[];
      h: string;
      e: string;
      steps: SolutionStep[];
      takeaway: string;
    }[] = [
      {
        p: 'Why does the Mean Value Theorem NOT apply to $f(x) = |x - 2|$ on $[0, 4]$?',
        c: '$f$ is not differentiable at $x = 2 \\in (0, 4)$',
        d: [
          '$f$ is not continuous at $x = 2$',
          '$f(0) = f(4)$, which violates MVT',
          'MVT never applies to intervals containing $0$',
        ],
        h: 'Check BOTH hypotheses: continuous on $[a,b]$ AND differentiable on $(a,b)$.',
        e: '$|x-2|$ is continuous on $[0, 4]$, but has a sharp corner at $x = 2$, failing differentiability on $(0, 4)$.',
        steps: [
          {
            label: 'Recall the two MVT hypotheses on $[0, 4]$',
            content: 'MVT requires: (1) $f$ is continuous on $[0, 4]$, and (2) $f$ is differentiable on $(0, 4)$.',
          },
          {
            label: 'Check continuity on $[0, 4]$',
            content: '$f(x) = |x - 2|$ has no holes, jumps, or asymptotes, so it IS continuous on $[0, 4]$.',
          },
          {
            label: 'Check differentiability on $(0, 4)$',
            content: 'For $x < 2$, $f\'(x) = -1$; for $x > 2$, $f\'(x) = +1$. Because left and right derivatives disagree at $x = 2 \\in (0, 4)$, $f\'(2)$ does not exist and MVT fails.',
          },
        ],
        takeaway: 'Notice the secant slope here is $\\frac{2 - 2}{4} = 0$, yet $f\'(x) = \\pm 1$ is NEVER $0$ — illustrating why differentiability on $(a, b)$ is essential!',
      },
      {
        p: 'Why does the Mean Value Theorem NOT apply to $f(x) = \\frac{1}{x - 1}$ on $[0, 3]$?',
        c: '$f$ is discontinuous (and undefined) at $x = 1 \\in [0, 3]$',
        d: [
          '$f\'(x) < 0$ everywhere',
          '$f(0)$ is negative',
          'MVT only applies to polynomials',
        ],
        h: 'Is $x = 1$ inside $[0, 3]$?',
        e: 'A vertical asymptote at $x = 1$ violates continuity on $[0, 3]$.',
        steps: [
          {
            label: 'Check the domain of $f(x) = \\frac{1}{x - 1}$',
            content: 'The denominator $x - 1$ equals $0$ at $x = 1$, creating a vertical asymptote there.',
          },
          {
            label: 'Check whether the discontinuity lies in $[0, 3]$',
            content: 'Since $0 < 1 < 3$, $x = 1$ lies strictly inside $[0, 3]$.',
          },
          {
            label: 'Conclude which MVT hypothesis fails',
            content: '$f$ is not continuous on $[0, 3]$ (and not differentiable at $x = 1$), so MVT does not apply. (Indeed, the secant slope is $+\\frac{1}{2}$, while $f\'(x) = -\\frac{1}{(x-1)^2} < 0$ everywhere!)',
          },
        ],
        takeaway: 'Always check for denominator zeros inside $[a, b]$ before applying MVT to a rational function.',
      },
      {
        p: 'Suppose $f$ is differentiable everywhere, $f(1) = 4$, and $f\'(x) \\ge 3$ for all $x \\in [1, 5]$. By the MVT, what is the SMALLEST possible value of $f(5)$?',
        c: '$16$',
        d: ['$12$', '$7$', '$19$'],
        h: 'By MVT, $\\frac{f(5) - f(1)}{5 - 1} = f\'(c) \\ge 3$.',
        e: '$f(5) - 4 = 4 f\'(c) \\ge 4(3) = 12 \\implies f(5) \\ge 16$.',
        steps: [
          {
            label: 'Apply MVT on $[1, 5]$',
            content: 'Because $f$ is differentiable everywhere, it is continuous on $[1, 5]$ and differentiable on $(1, 5)$. MVT guarantees some $c \\in (1, 5)$ such that $$\\frac{f(5) - f(1)}{5 - 1} = f\'(c).$$',
          },
          {
            label: 'Substitute known values and the derivative bound',
            content: 'Plug in $f(1) = 4$ and $f\'(c) \\ge 3$: $$\\frac{f(5) - 4}{4} = f\'(c) \\ge 3.$$',
          },
          {
            label: 'Solve the inequality for $f(5)$',
            content: 'Multiply by $4$: $f(5) - 4 \\ge 12 \\implies f(5) \\ge 16$. So the smallest possible value is $16$ (achieved when $f\'(x) \\equiv 3$).',
          },
        ],
        takeaway: 'Rearranging MVT as $f(b) = f(a) + f\'(c)(b - a)$ turns derivative bounds directly into function value bounds.',
      },
      {
        p: 'Suppose $f$ is differentiable everywhere, $f(0) = 10$, and $|f\'(x)| \\le 2$ for all $x$. What is the MAXIMUM possible value of $f(3)$?',
        c: '$16$',
        d: ['$12$', '$6$', '$20$'],
        h: '$f(3) - f(0) = 3 f\'(c) \\le 3(2)$.',
        e: '$f(3) \\le 10 + 3(2) = 16$.',
        steps: [
          {
            label: 'Unpack the inequality $|f\'(x)| \\le 2$',
            content: '$|f\'(x)| \\le 2$ means $-2 \\le f\'(x) \\le 2$ for all $x$, so the slope can be at most $2$.',
          },
          {
            label: 'Apply MVT on $[0, 3]$',
            content: 'There exists $c \\in (0, 3)$ such that $$f(3) - f(0) = f\'(c)(3 - 0) = 3f\'(c).$$',
          },
          {
            label: 'Bound $f(3)$ from above',
            content: 'Using $f(0) = 10$ and $f\'(c) \\le 2$: $$f(3) = 10 + 3f\'(c) \\le 10 + 3(2) = 16.$$',
          },
        ],
        takeaway: 'Think intuitively: starting at $10$ and rising at most $2$ units per $x$-unit over $\\Delta x = 3$ lets you reach at most $10 + 6 = 16$.',
      },
      {
        p: 'Does $f(x) = x^{2/3}$ satisfy the hypotheses of Rolle\'s Theorem on $[-1, 1]$?',
        c: 'No, because $f\'(0)$ does not exist ($0 \\in (-1, 1)$)',
        d: [
          'Yes, because $f(-1) = f(1) = 1$',
          'No, because $f$ is discontinuous at $x = 0$',
          'Yes, with $c = 0$',
        ],
        h: 'Check $f\'(x) = \\frac{2}{3x^{1/3}}$ at $x = 0$.',
        e: 'Even though $f(-1) = f(1) = 1$ and $f$ is continuous, $f$ has a cusp at $x = 0$, failing differentiability on $(-1, 1)$.',
        steps: [
          {
            label: 'Check continuity and endpoint equality',
            content: '$f(x) = x^{2/3} = (\\sqrt[3]{x})^2$ is continuous on $[-1, 1]$, and $f(-1) = 1 = f(1)$. Both of those hypotheses hold!',
          },
          {
            label: 'Check differentiability on $(-1, 1)$',
            content: 'Differentiate: $$f\'(x) = \\frac{2}{3}x^{-1/3} = \\frac{2}{3\\sqrt[3]{x}}.$$ At $x = 0 \\in (-1, 1)$, we divide by $0$, so $f\'(0)$ does not exist (a vertical cusp).',
          },
          {
            label: 'Conclude',
            content: 'Because differentiability fails at $x = 0 \\in (-1, 1)$, $f$ does **not** satisfy Rolle\'s Theorem hypotheses.',
          },
        ],
        takeaway: 'Check ALL THREE hypotheses of Rolle\'s Theorem: continuous on $[a,b]$, differentiable on $(a,b)$, AND $f(a) = f(b)$.',
      },
      {
        p: 'If $f\'(x) = 0$ for every $x$ in an open interval $(a, b)$, what does the MVT prove about $f$ on $(a, b)$?',
        c: '$f(x)$ must be constant on $(a, b)$',
        d: ['$f(x) = 0$ everywhere', '$f$ has infinitely many extrema', '$f$ is linear with nonzero slope'],
        h: 'For any $x_1, x_2 \\in (a,b)$, $f(x_2) - f(x_1) = f\'(c)(x_2 - x_1) = 0$.',
        e: 'Zero derivative throughout an interval guarantees $f(x_2) = f(x_1)$ for all points in the interval.',
        steps: [
          {
            label: 'Pick any two points $x_1 < x_2$ in $(a, b)$',
            content: 'Since $f$ is differentiable on $(a, b)$, it is continuous on $[x_1, x_2]$ and differentiable on $(x_1, x_2)$.',
          },
          {
            label: 'Apply MVT on $[x_1, x_2]$',
            content: 'There exists $c \\in (x_1, x_2)$ such that $$f(x_2) - f(x_1) = f\'(c)(x_2 - x_1).$$',
          },
          {
            label: 'Substitute $f\'(c) = 0$ and conclude',
            content: 'Since $f\'(c) = 0$, we get $f(x_2) - f(x_1) = 0 \\implies f(x_2) = f(x_1)$. Because $x_1, x_2$ were arbitrary, $f$ is **constant** on $(a, b)$ (not necessarily $0$!).',
          },
        ],
        takeaway: 'This MVT corollary is the foundation of the "+ C" in indefinite integrals — it works on a single connected interval, NOT across a gap like $x \\neq 0$.',
      },
      {
        p: 'Does $f(x) = \\sqrt{x}$ satisfy the MVT hypotheses on $[0, 4]$ even though $f\'(0)$ is undefined?',
        c: 'Yes! MVT only requires differentiability on the OPEN interval $(0, 4)$ and continuity on $[0, 4]$',
        d: [
          'No, because $f\'(0)$ DNE',
          'No, because $\\sqrt{x}$ is not defined for $x < 0$',
          'Only if $f(0) = f(4)$',
        ],
        h: 'Notice the parentheses vs. brackets in MVT: continuous on $[a,b]$, differentiable on $(a,b)$!',
        e: 'Endpoint differentiability is NOT required by MVT! $\\sqrt{x}$ is continuous on $[0,4]$ and differentiable on $(0,4)$, so MVT holds (with $c = 1$).',
        steps: [
          {
            label: 'State the exact MVT interval requirements',
            content: 'MVT requires continuity on the **closed** interval $[0, 4]$ and differentiability ONLY on the **open** interval $(0, 4)$.',
          },
          {
            label: 'Verify both conditions for $f(x) = \\sqrt{x}$',
            content: '$\\sqrt{x}$ is right-continuous at $0$ and continuous on all of $[0, 4]$. Its derivative $f\'(x) = \\frac{1}{2\\sqrt{x}}$ exists for every $x > 0$, hence everywhere on $(0, 4)$.',
          },
          {
            label: 'Conclude',
            content: 'Since $x = 0$ is an endpoint (not in $(0, 4)$), $f\'(0)$ being undefined is irrelevant — **Yes**, MVT applies (and yields $c = 1$).',
          },
        ],
        takeaway: 'Brackets vs. parentheses matter on AP FRQs: always write "continuous on $[a, b]$ and differentiable on $(a, b)$."',
      },
      {
        p: 'A differentiable function $g$ has $g(2) = 5$ and $g(6) = 17$. Which conclusion is GUARANTEED by MVT?',
        c: 'There exists $c \\in (2, 6)$ such that $g\'(c) = 3$',
        d: [
          'There exists $c \\in (2, 6)$ such that $g\'(c) = 0$',
          'There exists $c \\in (2, 6)$ such that $g\'\'(c) = 3$',
          '$g\'(4) = 3$',
        ],
        h: 'Compute $\\frac{g(6) - g(2)}{6 - 2}$.',
        e: '$\\frac{17 - 5}{6 - 2} = \\frac{12}{4} = 3$, so MVT guarantees some $c \\in (2, 6)$ with $g\'(c) = 3$.',
        steps: [
          {
            label: 'Verify MVT hypotheses on $[2, 6]$',
            content: 'Because $g$ is differentiable, it is also continuous on $[2, 6]$ and differentiable on $(2, 6)$.',
          },
          {
            label: 'Compute the average rate of change',
            content: '$$\\frac{g(6) - g(2)}{6 - 2} = \\frac{17 - 5}{4} = \\frac{12}{4} = 3.$$',
          },
          {
            label: 'State the MVT guarantee (and reject distractors)',
            content: 'MVT guarantees **some** $c \\in (2, 6)$ with $g\'(c) = 3$. It does NOT force $c$ to be the midpoint $4$ (unless $g$ is quadratic), nor does it say anything about $g\'\'$.',
          },
        ],
        takeaway: 'MVT is an existence theorem: it guarantees *at least one* $c \\in (a, b)$, not that $c$ is the midpoint.',
      },
    ];
    for (const q of mvtMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §3.10 • Packet #23',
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
  // TOPIC 7: Reading f' and f'' Graphs & Tables (18 problems)
  // =========================================================================
  {
    const topic = "Reading f' & f'' Graphs";

    const graphMcq: {
      p: string;
      c: string;
      d: string[];
      h: string;
      e: string;
      steps: SolutionStep[];
      takeaway: string;
    }[] = [
      {
        p: 'You are looking at the graph of **$f\'(x)$** (NOT $f$). Where does $f$ have a **local maximum**?',
        c: 'Where the graph of $f\'$ crosses the $x$-axis from **above** ($+$) to **below** ($-$)',
        d: [
          'Where the graph of $f\'$ reaches a peak (highest point)',
          'Where the graph of $f\'$ crosses the $x$-axis from below ($-$) to above ($+$)',
          'Where $f\'$ is positive everywhere',
        ],
        h: 'Local max of $f$ means $f$ goes from increasing ($f\'>0$) to decreasing ($f\'<0$).',
        e: 'A sign change of $f\'$ from $+$ to $-$ (crossing the $x$-axis downward) corresponds to a local maximum of $f$.',
        steps: [
          {
            label: 'Recall the First Derivative Test for a local maximum',
            content: '$f$ has a local maximum at $c$ when $f\'$ changes sign from **positive** ($f$ increasing) to **negative** ($f$ decreasing).',
          },
          {
            label: 'Translate signs of $f\'$ into graph height of $y = f\'(x)$',
            content: '$f\'(x) > 0$ means the graph of $f\'$ lies **above** the $x$-axis; $f\'(x) < 0$ means it lies **below** the $x$-axis.',
          },
          {
            label: 'Identify the visual feature on the graph of $f\'$',
            content: 'Therefore $f$ has a local maximum precisely where the graph of $f\'$ **crosses the $x$-axis from above ($+$) to below ($-$)**.',
          },
        ],
        takeaway: 'Never read a peak of $f\'$ as a peak of $f$: peaks of $f\'$ are inflection points of $f$, whereas $x$-axis crossings of $f\'$ are extrema of $f$!',
      },
      {
        p: 'You are looking at the graph of **$f\'(x)$**. Where does $f$ have an **inflection point**?',
        c: 'Where the graph of $f\'$ has a local maximum or local minimum (changes from increasing to decreasing or vice versa)',
        d: [
          'Where the graph of $f\'$ crosses the $x$-axis',
          'Where $f\'(x) > 0$',
          'Where $f\'(x)$ is linear',
        ],
        h: 'Inflection point of $f$ $\\iff$ $f\'\'$ changes sign $\\iff$ the slope of $f\'$ changes sign!',
        e: 'Peaks and valleys of $f\'$ are where $f\'\'$ changes sign, giving inflection points of $f$.',
        steps: [
          {
            label: 'State the condition for an inflection point of $f$',
            content: '$f$ has an inflection point at $c$ if and only if $f\'\'$ changes sign across $c$.',
          },
          {
            label: 'Relate $f\'\'$ to the graph of $f\'$',
            content: 'Since $f\'\' = (f\')\'$, the sign of $f\'\'$ is the **slope** (increasing vs. decreasing) of the graph of $f\'$.',
          },
          {
            label: 'Identify where the slope of $f\'$ changes sign',
            content: '$f\'$ switches between increasing and decreasing precisely at its **local maxima and local minima** (peaks and valleys).',
          },
        ],
        takeaway: 'AP rubric phrasing: "$f$ has an inflection point at $x = c$ because $f\'$ changes from increasing to decreasing (or decreasing to increasing) at $x = c$."',
      },
      {
        p: 'Suppose $f\'(x) > 0$ on $(0, 5)$ and $f\'$ reaches its highest value at $x = 3$. What is true about $f$ at $x = 3$?',
        c: '$f$ is increasing most steeply at $x = 3$ (inflection point of $f$)',
        d: [
          '$f$ has a local maximum at $x = 3$',
          '$f$ has a horizontal tangent at $x = 3$',
          '$f$ changes from increasing to decreasing at $x = 3$',
        ],
        h: 'A peak of $f\'$ means maximum slope of $f$, NOT maximum height of $f$!',
        e: 'Because $f\'(3)$ is a local max of $f\'$, $f$ has its steepest upward slope and an inflection point at $x = 3$.',
        steps: [
          {
            label: 'Interpret $f\'(x) > 0$ on $(0, 5)$',
            content: 'Because $f\'(x)$ stays strictly positive on all of $(0, 5)$, $f$ is strictly **increasing** across the entire interval — so $f$ cannot have a local maximum or horizontal tangent at $x = 3$.',
          },
          {
            label: 'Interpret "$f\'$ reaches its highest value at $x = 3$"',
            content: '$f\'(x)$ measures the instantaneous slope of $f$. Having $f\'(3)$ be maximal means $f$ has its **steepest upward slope** at $x = 3$.',
          },
          {
            label: 'Connect to concavity',
            content: 'Because $f\'$ changes from increasing to decreasing at $x = 3$, $f\'\'$ changes from $+$ to $-$, making $x = 3$ an **inflection point** of $f$.',
          },
        ],
        takeaway: 'Always translate "$f\'$ has a maximum" as "the *rate of change* of $f$ is maximized" (steepest rise, inflection point).',
      },
      {
        p: 'Suppose $f$ is continuous on $[0, 6]$ and $f\'(x) < 0$ for all $x \\in (0, 6)$. Where does $f$ attain its **absolute maximum** on $[0, 6]$?',
        c: 'At the left endpoint $x = 0$',
        d: ['At the right endpoint $x = 6$', 'At $x = 3$', 'There is no absolute maximum'],
        h: 'If $f$ goes strictly downhill from $0$ to $6$, where is it highest?',
        e: 'Since $f$ decreases throughout $[0, 6]$, its highest point is at the start $x = 0$.',
        steps: [
          {
            label: 'Check existence via EVT',
            content: 'Because $f$ is continuous on the closed interval $[0, 6]$, EVT guarantees an absolute maximum exists.',
          },
          {
            label: 'Use the sign of $f\'(x)$',
            content: 'Since $f\'(x) < 0$ for all $x \\in (0, 6)$, $f$ is strictly **decreasing** across $[0, 6]$: $f(0) > f(x) > f(6)$ for every $x \\in (0, 6)$.',
          },
          {
            label: 'Conclude the location of the absolute maximum',
            content: 'A strictly decreasing function starts at its highest value, so the absolute maximum occurs at the **left endpoint $x = 0$**.',
          },
        ],
        takeaway: 'Strictly decreasing on $[a, b]$ $\\implies$ abs max at $x = a$, abs min at $x = b$.',
      },
      {
        p: 'Suppose $f\'$ is negative on $(0, 2)$ and positive on $(2, 6)$, with $\\int_0^2 |f\'| = 5$ and $\\int_2^6 f\' = 9$. Where does $f$ attain its **absolute maximum** on $[0, 6]$?',
        c: 'At $x = 6$',
        d: ['At $x = 0$', 'At $x = 2$', 'At $x = 4$'],
        h: '$f$ drops by $5$ from $x=0$ to $x=2$, then rises by $9$ from $x=2$ to $x=6$.',
        e: 'Net change $f(6) - f(0) = -5 + 9 = +4 > 0$, so $f(6) > f(0) > f(2)$. Absolute max is at $x = 6$.',
        steps: [
          {
            label: 'List all candidates for absolute max on $[0, 6]$',
            content: 'The only critical number is $x = 2$ (where $f\'$ changes $- \\to +$, a local min). So the candidates are $x = 0, 2, 6$.',
          },
          {
            label: 'Track exact changes in $f$ using signed areas under $f\'$',
            content: 'From $0$ to $2$, $f\' < 0$ with area $5$, so $f(2) = f(0) - 5$. From $2$ to $6$, $f\' > 0$ with area $9$, so $f(6) = f(2) + 9 = f(0) - 5 + 9 = f(0) + 4$.',
          },
          {
            label: 'Compare candidate values',
            content: 'Ordering the three values gives $f(2) = f(0) - 5 < f(0) < f(0) + 4 = f(6)$, so the **absolute maximum** is at $x = 6$.',
          },
        ],
        takeaway: 'On AP FRQs with graphs of $f\'$, compare areas above vs. below the $x$-axis to determine which endpoint wins the absolute max/min!',
      },
      {
        p: 'If $f(x)$ is concave UP on $(a, b)$, what must be true about the graph of $f\'(x)$ on $(a, b)$?',
        c: 'The graph of $f\'$ is **increasing** on $(a, b)$',
        d: [
          'The graph of $f\'$ is above the $x$-axis on $(a, b)$',
          'The graph of $f\'$ is concave up on $(a, b)$',
          'The graph of $f\'$ is decreasing on $(a, b)$',
        ],
        h: '$f$ concave up $\\iff f\'\' > 0 \\iff (f\')\' > 0$.',
        e: 'Positive second derivative means $f\'$ has positive slope, so $f\'$ is increasing.',
        steps: [
          {
            label: 'Translate concavity of $f$ to $f\'\'$',
            content: '$f$ is concave up on $(a, b)$ means $f\'\'(x) > 0$ on $(a, b)$.',
          },
          {
            label: 'Interpret $f\'\'$ as the derivative of $f\'$',
            content: 'Since $f\'\'(x) = (f\')\'(x) > 0$, the derivative of $f\'$ is positive on $(a, b)$.',
          },
          {
            label: 'Conclude behavior of the graph of $f\'$',
            content: 'A function with positive derivative is increasing, so the graph of $f\'$ is **increasing** on $(a, b)$ (whether $f\'$ lies above or below the $x$-axis).',
          },
        ],
        takeaway: 'Remember: $f$ concave up tells you $f\'$ is *rising*, NOT that $f\'$ is positive ($f(x) = x^2$ on $(-2, 0)$ is concave up while $f\'(x) = 2x < 0$).',
      },
      {
        p: 'Suppose $f(2) = 1$, $f\'(2) = -3$, and $f\'\'(x) > 0$ for all $x$. Which could be the value of $f(3)$?',
        c: '$-1.5$ (must be strictly greater than the tangent line value $1 - 3(1) = -2$)',
        d: ['$-2$', '$-3$', '$-5$'],
        h: 'Concave up means the curve bends **above** its tangent line $L(x) = 1 - 3(x - 2)$.',
        e: 'Tangent line predicts $L(3) = -2$; since $f\'\' > 0$, the true graph stays strictly above the tangent line, so $f(3) > -2$.',
        steps: [
          {
            label: 'Build the tangent line at $x = 2$',
            content: 'Using point $(2, 1)$ and slope $f\'(2) = -3$: $$L(x) = f(2) + f\'(2)(x - 2) = 1 - 3(x - 2).$$',
          },
          {
            label: 'Evaluate the tangent line approximation at $x = 3$',
            content: '$$L(3) = 1 - 3(3 - 2) = 1 - 3 = -2.$$',
          },
          {
            label: 'Use concavity ($f\'\' > 0$) to compare $f(3)$ with $L(3)$',
            content: 'Because $f\'\'(x) > 0$ everywhere, the graph of $f$ is strictly concave up and lies strictly **above** its tangent line for all $x \\neq 2$. Thus $f(3) > -2$, and only **$-1.5$** satisfies $f(3) > -2$.',
          },
        ],
        takeaway: 'Concave UP $\\implies$ tangent line is an UNDERestimate ($L(x) < f(x)$); concave DOWN $\\implies$ tangent line is an OVERestimate ($L(x) > f(x)$).',
      },
      {
        p: 'You are shown three curves: a cubic, a parabola, and a line. Which is $f$, which is $f\'$, and which is $f\'\'$?',
        c: '$f$ is the cubic, $f\'$ is the parabola, $f\'\'$ is the line',
        d: [
          '$f$ is the line, $f\'$ is the parabola, $f\'\'$ is the cubic',
          '$f$ is the parabola, $f\'$ is the cubic, $f\'\'$ is the line',
          '$f$ is the cubic, $f\'$ is the line, $f\'\'$ is the parabola',
        ],
        h: 'Each derivative of a polynomial lowers its degree by $1$.',
        e: 'Degree $3 \\to$ degree $2 \\to$ degree $1$.',
        steps: [
          {
            label: 'Apply the Power Rule to polynomial degrees',
            content: 'Differentiating a polynomial of degree $n \\ge 1$ reduces its degree by exactly $1$: $\\frac{d}{dx}(x^n) = nx^{n-1}$.',
          },
          {
            label: 'Match the degrees of the three given curves',
            content: 'Cubic = degree $3$, parabola = degree $2$, line = degree $1$.',
          },
          {
            label: 'Assign $f \\to f\' \\to f\'\'$',
            content: 'Going down by $1$ degree each time gives $f =$ cubic (deg $3$), $f\' =$ parabola (deg $2$), $f\'\' =$ line (deg $1$).',
          },
        ],
        takeaway: 'You can also cross-check turning points: a cubic has up to $2$ extrema (matching the $2$ roots of a parabola), and a parabola has $1$ vertex (matching the $1$ root of a line).',
      },
      {
        p: 'If the graph of $f\'$ lies completely **below** the $x$-axis on $(1, 5)$ and is **rising** (sloping upward) on $(1, 5)$, how does $f$ look on $(1, 5)$?',
        c: 'Decreasing and concave up',
        d: ['Increasing and concave down', 'Decreasing and concave down', 'Increasing and concave up'],
        h: '$f\' < 0$ gives decreasing; $f\'$ rising gives $f\'\' > 0$ (concave up).',
        e: 'Below the axis ($f\' < 0$) $\\implies$ decreasing; rising ($f\'\' > 0$) $\\implies$ concave up.',
        steps: [
          {
            label: 'Read the sign of $f\'$ (height relative to $x$-axis)',
            content: 'Because the graph of $f\'$ lies **below** the $x$-axis on $(1, 5)$, $f\'(x) < 0$, which means $f$ is **decreasing**.',
          },
          {
            label: 'Read the slope of $f\'$ (which is $f\'\'$)',
            content: 'Because the graph of $f\'$ is **rising**, $(f\')\'(x) = f\'\'(x) > 0$, which means $f$ is **concave up**.',
          },
          {
            label: 'Combine both properties',
            content: 'On $(1, 5)$, $f$ is **decreasing and concave up** (curving like the left half of a smile $\\cup$, falling more and more gently).',
          },
        ],
        takeaway: 'Two independent questions when reading a graph of $f\'$: (1) Above or below $x$-axis? (gives inc/dec of $f$). (2) Rising or falling? (gives concavity of $f$).',
      },
      {
        p: 'If the graph of $f\'$ lies **above** the $x$-axis on $(2, 7)$ and is **falling** (sloping downward) on $(2, 7)$, how does $f$ look on $(2, 7)$?',
        c: 'Increasing and concave down',
        d: ['Decreasing and concave down', 'Increasing and concave up', 'Decreasing and concave up'],
        h: '$f\' > 0$ gives increasing; $f\'$ falling gives $f\'\' < 0$ (concave down).',
        e: 'Above the axis ($f\' > 0$) $\\implies$ increasing; falling ($f\'\' < 0$) $\\implies$ concave down.',
        steps: [
          {
            label: 'Read the sign of $f\'$ on $(2, 7)$',
            content: 'Since $f\'$ lies **above** the $x$-axis, $f\'(x) > 0$, so $f$ is **increasing**.',
          },
          {
            label: 'Read the slope of $f\'$ on $(2, 7)$',
            content: 'Since $f\'$ is **falling**, $f\'\'(x) < 0$, so $f$ is **concave down**.',
          },
          {
            label: 'Combine both conclusions',
            content: 'On $(2, 7)$, $f$ is **increasing and concave down** (rising at a slowing rate, like $\\sqrt{x}$ or $\\ln x$).',
          },
        ],
        takeaway: 'Visualize "increasing and concave down" as the left side of an arch $\\cap$ — climbing upward, but leveling off.',
      },
      {
        p: 'Suppose $f\'$ is continuous and has zeros ONLY at $x = -2, 1, 4$, with $f\'(-3) = 2$, $f\'(0) = -1$, $f\'(2) = -3$, $f\'(5) = 4$. Where does $f$ have a **local minimum**?',
        c: '$x = 4$',
        d: ['$x = -2$', '$x = 1$', 'Both $x = 1$ and $x = 4$'],
        h: 'Trace the signs of $f\'$: $+, -, -, +$. Local min occurs at $- \\to +$.',
        e: 'At $x = -2$: $+ \\to -$ (local max). At $x = 1$: $- \\to -$ (neither). At $x = 4$: $- \\to +$ (local min).',
        steps: [
          {
            label: 'Partition the number line at the zeros of $f\'$',
            content: 'Since $f\'$ is continuous and only zero at $-2, 1, 4$, it keeps constant sign on $(-\\infty, -2)$, $(-2, 1)$, $(1, 4)$, and $(4, \\infty)$.',
          },
          {
            label: 'Build the sign chart from the given sample values',
            content: '$f\'(-3) = 2 > 0$ ($+$ on $(-\\infty, -2)$); $f\'(0) = -1 < 0$ ($-$ on $(-2, 1)$); $f\'(2) = -3 < 0$ ($-$ on $(1, 4)$); $f\'(5) = 4 > 0$ ($+$ on $(4, \\infty)$). Sign pattern: $+, -, -, +$.',
          },
          {
            label: 'Apply the First Derivative Test at each critical point',
            content: 'At $x = -2$: $+ \\to -$ (local max). At $x = 1$: $- \\to -$ (neither). At $x = 4$: $- \\to +$ (**local minimum**).',
          },
        ],
        takeaway: 'Never assume signs alternate across zeros — always read the actual test values on each subinterval!',
      },
      {
        p: 'In the same sign pattern ($f\'$ has signs $+, -, -, +$ separated by $-2, 1, 4$), what occurs at $x = 1$?',
        c: 'Neither a local max nor a local min (horizontal inflection point)',
        d: ['Local minimum', 'Local maximum', 'Vertical asymptote'],
        h: '$f\'$ stays negative on both sides of $x = 1$.',
        e: 'Because $f\'$ touches $0$ at $x = 1$ without changing sign, $f$ has no local extremum there.',
        steps: [
          {
            label: 'Check the sign of $f\'$ to the left and right of $x = 1$',
            content: 'On $(-2, 1)$, $f\' < 0$. At $x = 1$, $f\'(1) = 0$. On $(1, 4)$, $f\' < 0$.',
          },
          {
            label: 'Apply the First Derivative Test',
            content: 'Because $f\'$ does **not** change sign across $x = 1$ ($- \\to -$), $f$ keeps decreasing through $x = 1$, so it is **neither** a local max nor a local min.',
          },
          {
            label: 'Identify the geometry at $x = 1$',
            content: 'Since $f\'(1) = 0$ is a local max of $f\'$ (touching $0$ from below), $f\'$ changes from increasing to decreasing, giving $f$ a **horizontal inflection point** (like $y = -x^3$ at $0$).',
          },
        ],
        takeaway: 'When $f\'$ bounces off the $x$-axis without crossing, $f$ pauses horizontally and continues in the same direction (inflection point, not extremum).',
      },
    ];
    for (const q of graphMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §2.3, §4.1',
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

    // 6 table-based f' / f'' sign-reading problems
    const signTable = {
      headers: ['$x$', '$-2$', '$-1$', '$0$', '$1$', '$2$', '$3$'],
      rows: [
        ["$f'(x)$", '$3$', '$0$', '$-4$', '$0$', '$2$', '$5$'],
        ["$f''(x)$", '$-5$', '$-3$', '$0$', '$4$', '$3$', '$1$'],
      ],
    };
    const tabQs: {
      p: string;
      c: string;
      d: string[];
      h: string;
      e: string;
      steps: SolutionStep[];
      takeaway: string;
    }[] = [
      {
        p: 'Based on the table of continuous $f\'$ and $f\'\'$ below, what occurs at $x = -1$?',
        c: 'Local maximum of $f$',
        d: ['Local minimum of $f$', 'Inflection point of $f$', 'Discontinuity of $f$'],
        h: 'Check $f\'(-1) = 0$ and $f\'\'(-1) = -3 < 0$.',
        e: 'By the Second Derivative Test (and sign change $+ \\to -$ of $f\'$), $x = -1$ is a local maximum.',
        steps: [
          {
            label: 'Read the values at $x = -1$ from the table',
            content: 'In the column for $x = -1$: $f\'(-1) = 0$ and $f\'\'(-1) = -3$.',
          },
          {
            label: 'Apply the Second Derivative Test',
            content: 'Since $f\'(-1) = 0$ and $f\'\'(-1) = -3 < 0$ (concave down), $f$ has a **local maximum** at $x = -1$.',
          },
          {
            label: 'Cross-check with the First Derivative Test',
            content: 'Neighboring table values $f\'(-2) = 3 > 0$ and $f\'(0) = -4 < 0$ confirm $f\'$ switches $+ \\to -$, consistent with a local maximum.',
          },
        ],
        takeaway: 'When a table gives both $f\'$ and $f\'\'$, use the Second Derivative Test directly at zeros of $f\'$ — and cross-check with nearby signs of $f\'$.',
      },
      {
        p: 'Based on the same table below, what occurs at $x = 1$?',
        c: 'Local minimum of $f$',
        d: ['Local maximum of $f$', 'Inflection point of $f$', 'Neither max nor min'],
        h: 'Check $f\'(1) = 0$ and $f\'\'(1) = 4 > 0$.',
        e: '$f\'(1) = 0$ and $f\'\'(1) = 4 > 0$ gives a local minimum at $x = 1$.',
        steps: [
          {
            label: 'Read the column $x = 1$ in the table',
            content: 'The table gives $f\'(1) = 0$ and $f\'\'(1) = 4$.',
          },
          {
            label: 'Apply the Second Derivative Test',
            content: 'Since $f\'(1) = 0$ and $f\'\'(1) = 4 > 0$ (concave up $\\cup$), $x = 1$ is a **local minimum** of $f$.',
          },
          {
            label: 'Cross-check with nearby values of $f\'$',
            content: 'To the left $f\'(0) = -4 < 0$ and to the right $f\'(2) = 2 > 0$, confirming the $- \\to +$ sign change.',
          },
        ],
        takeaway: '$f\'(c) = 0$ paired with $f\'\'(c) > 0$ always locks in a local minimum.',
      },
      {
        p: 'Based on the table below, at which $x$-value does $f$ have an **inflection point**?',
        c: '$x = 0$',
        d: ['$x = -1$', '$x = 1$', '$x = 2$'],
        h: 'Look for where $f\'\'(x)$ changes sign.',
        e: '$f\'\'$ changes from negative ($-3$ at $x=-1$) through $0$ at $x=0$ to positive ($4$ at $x=1$), so $x = 0$ is an inflection point.',
        steps: [
          {
            label: 'Scan the $f\'\'(x)$ row for zeros',
            content: 'Looking across the $f\'\'(x)$ row: $-5, -3, 0, 4, 3, 1$. The only zero shown is $f\'\'(0) = 0$.',
          },
          {
            label: 'Verify a sign change in $f\'\'$ across $x = 0$',
            content: 'To the left of $0$, $f\'\'(-1) = -3 < 0$ (concave down). To the right of $0$, $f\'\'(1) = 4 > 0$ (concave up).',
          },
          {
            label: 'Conclude the inflection point',
            content: 'Because $f\'\'$ changes sign from $-$ to $+$ at $x = 0$, $f$ has an **inflection point at $x = 0$**.',
          },
        ],
        takeaway: 'Notice $f\'(0) = -4 \\neq 0$ — an inflection point does NOT need a horizontal tangent (most inflection points are slanted, like $y = \\sin x$ at $0$).',
      },
      {
        p: 'Based on the table below, how does $f$ behave at $x = 2$?',
        c: 'Increasing and concave up',
        d: ['Decreasing and concave up', 'Increasing and concave down', 'Decreasing and concave down'],
        h: 'Read the signs of $f\'(2) = 2$ and $f\'\'(2) = 3$.',
        e: 'Both $f\'(2) > 0$ and $f\'\'(2) > 0$, so $f$ is increasing and concave up.',
        steps: [
          {
            label: 'Read $f\'(2)$ and $f\'\'(2)$ from the table',
            content: 'At $x = 2$: $f\'(2) = 2$ and $f\'\'(2) = 3$.',
          },
          {
            label: 'Interpret each sign',
            content: '$f\'(2) = 2 > 0 \\implies f$ is **increasing**. $f\'\'(2) = 3 > 0 \\implies f$ is **concave up**.',
          },
          {
            label: 'Combine both descriptions',
            content: 'At $x = 2$, $f$ is **increasing and concave up**.',
          },
        ],
        takeaway: 'Signs of $f\'$ and $f\'\'$ give the 4 basic curve-sketching arcs: $(+,+)$, $(+,-)$, $(-,+)$, $(-,-)$.',
      },
      {
        p: 'Based on the table below, how does $f$ behave at $x = -2$?',
        c: 'Increasing and concave down',
        d: ['Decreasing and concave down', 'Increasing and concave up', 'Decreasing and concave up'],
        h: 'Read $f\'(-2) = 3 > 0$ and $f\'\'(-2) = -5 < 0$.',
        e: '$f\'(-2) > 0$ (increasing) and $f\'\'(-2) < 0$ (concave down).',
        steps: [
          {
            label: 'Read $f\'(-2)$ and $f\'\'(-2)$ from the table',
            content: 'In the $x = -2$ column: $f\'(-2) = 3$ and $f\'\'(-2) = -5$.',
          },
          {
            label: 'Interpret the two derivative signs',
            content: '$f\'(-2) = 3 > 0 \\implies f$ is **increasing**. $f\'\'(-2) = -5 < 0 \\implies f$ is **concave down**.',
          },
          {
            label: 'Combine both descriptions',
            content: 'At $x = -2$, $f$ is **increasing and concave down**.',
          },
        ],
        takeaway: 'Don\'t let the negative input $x = -2$ fool you — only the signs of $f\'(-2)$ and $f\'\'(-2)$ matter.',
      },
      {
        p: 'Based on the table below, on which interval is $f$ guaranteed to be **decreasing**?',
        c: '$(-1, 1)$',
        d: ['$(-2, -1)$', '$(1, 3)$', '$(0, 3)$'],
        h: 'Look where $f\'(x) < 0$.',
        e: '$f\'$ is negative between its zeros $x = -1$ and $x = 1$, so $f$ decreases on $(-1, 1)$.',
        steps: [
          {
            label: 'Inspect the $f\'(x)$ row across the table',
            content: 'The values of $f\'(x)$ are: $3$ (at $-2$), $0$ (at $-1$), $-4$ (at $0$), $0$ (at $1$), $2$ (at $2$), $5$ (at $3$).',
          },
          {
            label: 'Identify where $f\'(x) < 0$',
            content: 'Between the zeros $x = -1$ and $x = 1$, $f\'$ dips to $-4 < 0$, whereas on $(-2, -1)$ and $(1, 3)$ the values of $f\'$ are positive.',
          },
          {
            label: 'Conclude the decreasing interval',
            content: '$f$ is decreasing on **$(-1, 1)$**.',
          },
        ],
        takeaway: 'Always read the $f\'(x)$ row — NOT the $f\'\'(x)$ row — when asked where $f$ is decreasing.',
      },
    ];
    for (const q of tabQs) {
      b.mcq({
        topic,
        sourceRef: 'HH §4.1',
        difficulty: 'Core',
        prompt: q.p,
        table: signTable,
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
  // TOPIC 8: Families of Functions & Parameters (HH §4.4) (14 problems)
  // =========================================================================
  {
    const topic = 'Families of Functions (HH §4.4)';

    // 8.1 Find parameter a so f(x) = x^3 - a x has critical point at x = r => a = 3 r^2 — 4 problems
    for (const r of [2, 3, 4, 5]) {
      const aAns = 3 * r * r;
      b.num({
        topic,
        sourceRef: 'HH §4.4',
        difficulty: 'Standard',
        prompt: `Consider the family $f(x) = x^3 - ax$ ($a > 0$). Find the value of the parameter $a$ so that $f$ has a local minimum at $x = ${r}$.`,
        answer: aAns,
        display: `$a = ${aAns}$`,
        hint: `Compute $f'(x) = 3x^2 - a$ and set $f'(${r}) = 0$.`,
        explanation: `$f'(${r}) = 3(${r})^2 - a = 0 \\implies a = ${aAns}$ (and $f''(${r}) = ${6 * r} > 0$ confirms a local min).`,
        solutionSteps: [
          {
            label: 'Differentiate $f(x)$ treating $a$ as a constant',
            content: `Using the Power Rule with parameter $a$: $$f'(x) = 3x^2 - a.$$`,
          },
          {
            label: `Enforce the critical-point condition $f'(${r}) = 0$`,
            content: `For a local minimum at $x = ${r}$, we must have $$f'(${r}) = 3(${r})^2 - a = 0 \\implies 3(${r * r}) - a = 0.$$`,
          },
          {
            label: 'Solve for $a$',
            content: `$$a = ${aAns}.$$`,
          },
          {
            label: 'Confirm it is a local minimum via the Second Derivative Test',
            content: `Compute $f''(x) = 6x$. At $x = ${r}$, $f''(${r}) = 6(${r}) = ${6 * r} > 0$, confirming $x = ${r}$ is indeed a **local minimum** (while $x = -${r}$ is the local maximum).`,
          },
        ],
        takeaway: 'When differentiating a family of functions, treat parameters like $a$ as fixed constants, then solve for the parameter using the desired feature.',
      });
    }

    // 8.2 Find parameter k so f(x) = x^2 + k/x has local min at x = r => k = 2 r^3 — 4 problems
    for (const r of [1, 2, 3, 4]) {
      const kAns = 2 * r * r * r;
      b.num({
        topic,
        sourceRef: 'HH §4.4',
        difficulty: 'Standard',
        prompt: `For the family $f(x) = x^2 + \\frac{k}{x}$ ($x > 0$), find the parameter $k$ that places the local minimum at $x = ${r}$.`,
        answer: kAns,
        display: `$k = ${kAns}$`,
        hint: `Set $f'(x) = 2x - \\frac{k}{x^2} = 0$ at $x = ${r}$.`,
        explanation: `$2(${r}) - \\frac{k}{${r}^2} = 0 \\implies k = 2(${r})^3 = ${kAns}$.`,
        solutionSteps: [
          {
            label: 'Rewrite and differentiate with respect to $x$',
            content: `Write $f(x) = x^2 + kx^{-1}$. Treating $k$ as constant: $$f'(x) = 2x - kx^{-2} = 2x - \\frac{k}{x^2}.$$`,
          },
          {
            label: `Set $f'(${r}) = 0$`,
            content: `Substitute $x = ${r}$: $$2(${r}) - \\frac{k}{${r}^2} = 0 \\implies ${2 * r} = \\frac{k}{${r * r}}.$$`,
          },
          {
            label: 'Solve for $k$',
            content: `Multiply both sides by $${r * r}$: $$k = ${2 * r} \\cdot ${r * r} = 2(${r})^3 = ${kAns}.$$`,
          },
          {
            label: 'Verify local minimum via the Second Derivative Test',
            content: `Compute $f''(x) = 2 + \\frac{2k}{x^3}$. With $k = ${kAns}$ at $x = ${r}$, $f''(${r}) = 2 + \\frac{${2 * kAns}}{${r * r * r}} = 2 + 4 = 6 > 0$, confirming a **local minimum**.`,
          },
        ],
        takeaway: 'Notice the general scaling law: for $f(x) = x^2 + k/x$, the minimum sits at $x = (k/2)^{1/3}$, so doubling the desired $x$ requires $8\\times$ as large a $k$!',
      });
    }

    // 8.3 Surge function f(t) = a t e^(-b t) (HH §4.4 signature!) — 6 problems
    for (const [bParam, ask] of [[0.2, 'max'], [0.5, 'max'], [0.25, 'inf'], [0.5, 'inf'], [2, 'max'], [4, 'inf']] as [number, 'max' | 'inf'][]) {
      const ans = ask === 'max' ? 1 / bParam : 2 / bParam;
      const ansFmt = fmtDec(ans, 2);
      b.num({
        topic,
        sourceRef: 'HH §4.4',
        difficulty: 'Challenge',
        prompt: `A drug concentration follows the surge curve $C(t) = 10t e^{-${bParam}t}$ ($t \\ge 0$). Find the time $t$ of the **${ask === 'max' ? 'maximum concentration' : 'inflection point'}**.`,
        answer: ans,
        display: `$t = ${fmtDec(ans, 2)}$`,
        hint:
          ask === 'max'
            ? `For $t e^{-bt}$, $C'(t) = 10(1 - bt)e^{-bt} = 0 \\implies t = \\frac{1}{b}$.`
            : `For $t e^{-bt}$, $C''(t) = 10b(bt - 2)e^{-bt} = 0 \\implies t = \\frac{2}{b}$.`,
        explanation:
          ask === 'max'
            ? `$C'(t) = 10(1 - ${bParam}t)e^{-${bParam}t} = 0 \\implies t = \\frac{1}{${bParam}} = ${fmtDec(ans, 2)}$.`
            : `$C''(t) = 10(${bParam})(${bParam}t - 2)e^{-${bParam}t} = 0 \\implies t = \\frac{2}{${bParam}} = ${fmtDec(ans, 2)}$.`,
        solutionSteps:
          ask === 'max'
            ? [
                {
                  label: 'Differentiate $C(t)$ using Product and Chain Rules',
                  content: `$$C'(t) = 10e^{-${bParam}t} + 10t(-${bParam}e^{-${bParam}t}) = 10(1 - ${bParam}t)e^{-${bParam}t}.$$`,
                },
                {
                  label: 'Solve $C\'(t) = 0$',
                  content: `Since $10e^{-${bParam}t} > 0$ for all $t$, set the linear factor to zero: $$1 - ${bParam}t = 0 \\implies t = \\frac{1}{${bParam}} = ${ansFmt}.$$`,
                },
                {
                  label: 'Verify it is a global maximum for $t \\ge 0$',
                  content: `For $0 \\le t < ${ansFmt}$, $1 - ${bParam}t > 0$ so $C'(t) > 0$ (rising). For $t > ${ansFmt}$, $1 - ${bParam}t < 0$ so $C'(t) < 0$ (falling). Thus $t = ${ansFmt}$ gives the **maximum concentration**.`,
                },
              ]
            : [
                {
                  label: 'Compute the first derivative $C\'(t)$',
                  content: `Using Product and Chain Rules: $$C'(t) = 10e^{-${bParam}t} + 10t(-${bParam}e^{-${bParam}t}) = 10(1 - ${bParam}t)e^{-${bParam}t}.$$`,
                },
                {
                  label: 'Compute the second derivative $C\'\'(t)$',
                  content: `Differentiate again: $$C''(t) = 10(-${bParam})e^{-${bParam}t} + 10(1 - ${bParam}t)(-${bParam}e^{-${bParam}t}) = 10(${bParam})(${bParam}t - 2)e^{-${bParam}t}.$$`,
                },
                {
                  label: 'Solve $C\'\'(t) = 0$',
                  content: `Since $10(${bParam})e^{-${bParam}t} > 0$, we need $$${bParam}t - 2 = 0 \\implies t = \\frac{2}{${bParam}} = ${ansFmt}.$$`,
                },
                {
                  label: 'Confirm concavity changes sign',
                  content: `For $t < ${ansFmt}$, $C''(t) < 0$ (concave down); for $t > ${ansFmt}$, $C''(t) > 0$ (concave up). Hence $t = ${ansFmt}$ is the **inflection point** (fastest decay rate).`,
                },
              ],
        takeaway: `For any surge curve $C(t) = A t e^{-bt}$ ($A, b > 0$), the coefficient $A$ only scales height — peak time is ALWAYS $t = \\frac{1}{b}$ and inflection time is ALWAYS $t = \\frac{2}{b}$.`,
      });
    }
  }

  // =========================================================================
  // TOPIC 9: Theorem Synthesis (IVT, EVT, Rolle, MVT) (12 problems)
  // =========================================================================
  {
    const topic = 'Theorem Synthesis (IVT/EVT/MVT)';

    const thmTable = {
      headers: ['$x$', '$0$', '$2$', '$5$', '$8$'],
      rows: [['$f(x)$', '$-3$', '$4$', '$4$', '$10$']],
    };
    const synthMcq: {
      p: string;
      c: string;
      d: string[];
      h: string;
      e: string;
      withTable?: boolean;
      steps: SolutionStep[];
      takeaway: string;
    }[] = [
      {
        p: 'Let $f$ be twice-differentiable with values given below. Which theorem guarantees $f(c) = 0$ for some $c \\in (0, 2)$?',
        c: 'Intermediate Value Theorem (IVT)',
        d: ['Mean Value Theorem (MVT)', 'Rolle\'s Theorem', 'Extreme Value Theorem (EVT)'],
        h: 'Guaranteeing a specific output $y$-value ($f(c) = 0$) uses IVT.',
        e: 'Since $f$ is continuous and $f(0) = -3 < 0 < 4 = f(2)$, IVT guarantees a root in $(0, 2)$.',
        withTable: true,
        steps: [
          {
            label: 'Identify what is being guaranteed',
            content: 'We want to guarantee a value of $f(c)$ itself (namely $f(c) = 0$), NOT a value of $f\'(c)$. Guaranteeing outputs of $f$ is the job of the **Intermediate Value Theorem (IVT)**.',
          },
          {
            label: 'Verify the IVT hypotheses on $[0, 2]$',
            content: 'Because $f$ is twice-differentiable, $f$ is continuous on $[0, 2]$. From the table, $f(0) = -3$ and $f(2) = 4$.',
          },
          {
            label: 'Confirm the target lies between the endpoint values',
            content: 'Since $-3 < 0 < 4$, IVT guarantees at least one $c \\in (0, 2)$ such that $f(c) = 0$.',
          },
        ],
        takeaway: 'Quick theorem selector: guaranteeing $f(c) = k \\implies$ **IVT**; guaranteeing $f\'(c) = m \\implies$ **MVT** (or **Rolle** if $m = 0$).',
      },
      {
        p: 'Using the same twice-differentiable function below, which theorem guarantees $f\'(c) = 0$ for some $c \\in (2, 5)$?',
        c: 'Rolle\'s Theorem (special case of MVT since $f(2) = f(5) = 4$)',
        d: ['Intermediate Value Theorem (IVT)', 'Squeeze Theorem', 'L\'Hôpital\'s Rule'],
        h: 'Notice $f(2) = 4 = f(5)$!',
        e: 'Since $f$ is differentiable and $f(2) = f(5) = 4$, Rolle\'s Theorem guarantees $f\'(c) = 0$ for some $c \\in (2, 5)$.',
        withTable: true,
        steps: [
          {
            label: 'Check endpoint values on $[2, 5]$',
            content: 'From the table, $f(2) = 4$ and $f(5) = 4$, so $f(2) = f(5)$ and the average slope is $\\frac{4 - 4}{5 - 2} = 0$.',
          },
          {
            label: 'Verify continuity and differentiability',
            content: 'Since $f$ is twice-differentiable, it is continuous on $[2, 5]$ and differentiable on $(2, 5)$.',
          },
          {
            label: 'Identify the theorem',
            content: 'All three hypotheses of **Rolle\'s Theorem** (the $f(a) = f(b)$ special case of MVT) hold, guaranteeing some $c \\in (2, 5)$ with $f\'(c) = 0$.',
          },
        ],
        takeaway: 'Whenever a table repeats the same $y$-value for a differentiable function, Rolle\'s Theorem immediately guarantees $f\'(c) = 0$ in between!',
      },
      {
        p: 'Using the table below, which value of $f\'(c)$ is guaranteed for some $c \\in (5, 8)$ by the MVT?',
        c: '$f\'(c) = 2$',
        d: ['$f\'(c) = 6$', '$f\'(c) = 3$', '$f\'(c) = 0$'],
        h: 'Compute $\\frac{f(8) - f(5)}{8 - 5}$.',
        e: '$\\frac{10 - 4}{8 - 5} = \\frac{6}{3} = 2$, so MVT guarantees $f\'(c) = 2$ for some $c \\in (5, 8)$.',
        withTable: true,
        steps: [
          {
            label: 'Confirm MVT applies on $[5, 8]$',
            content: '$f$ is differentiable everywhere, hence continuous on $[5, 8]$ and differentiable on $(5, 8)$.',
          },
          {
            label: 'Compute the average rate of change on $[5, 8]$',
            content: 'Reading $f(5) = 4$ and $f(8) = 10$ from the table: $$\\frac{f(8) - f(5)}{8 - 5} = \\frac{10 - 4}{3} = \\frac{6}{3} = 2.$$',
          },
          {
            label: 'State the MVT conclusion',
            content: 'By MVT, there exists $c \\in (5, 8)$ with $f\'(c) = 2$.',
          },
        ],
        takeaway: 'Don\'t forget to divide by the interval width $\\Delta x = 8 - 5 = 3$ (distractor $6$ is just $\\Delta y$).',
      },
      {
        p: 'Using the table below, what value of $f\'(c)$ is guaranteed on $(0, 8)$ by MVT?',
        c: '$f\'(c) = \\frac{13}{8}$',
        d: ['$f\'(c) = \\frac{7}{8}$', '$f\'(c) = \\frac{10}{8}$', '$f\'(c) = 13$'],
        h: 'Compute $\\frac{f(8) - f(0)}{8 - 0}$.',
        e: '$\\frac{10 - (-3)}{8 - 0} = \\frac{13}{8}$.',
        withTable: true,
        steps: [
          {
            label: 'Read the endpoint values for $[0, 8]$',
            content: 'From the table, $f(0) = -3$ and $f(8) = 10$.',
          },
          {
            label: 'Compute the average rate of change carefully',
            content: 'Watch the double negative: $$\\frac{f(8) - f(0)}{8 - 0} = \\frac{10 - (-3)}{8} = \\frac{13}{8}.$$',
          },
          {
            label: 'Conclude via MVT',
            content: 'Since $f$ is differentiable on $(0, 8)$ and continuous on $[0, 8]$, MVT guarantees $f\'(c) = \\frac{13}{8}$ for some $c \\in (0, 8)$.',
          },
        ],
        takeaway: 'Always wrap negative table values in parentheses when subtracting: $10 - (-3) = 13$, NOT $7$!',
      },
      {
        p: 'Which theorem guarantees that EVERY continuous function on a closed bounded interval $[a, b]$ achieves both an absolute maximum and an absolute minimum?',
        c: 'Extreme Value Theorem (EVT)',
        d: ['Mean Value Theorem (MVT)', 'Intermediate Value Theorem (IVT)', 'Fundamental Theorem of Calculus'],
        h: 'Think of the word "Extreme" (max and min).',
        e: 'The Extreme Value Theorem guarantees global max and min on closed intervals $[a,b]$ whenever $f$ is continuous.',
        steps: [
          {
            label: 'Match the conclusion to the theorem',
            content: 'An absolute maximum and absolute minimum are called global **extrema**, guaranteed by the **Extreme Value Theorem (EVT)**.',
          },
          {
            label: 'Check the exact hypotheses of EVT',
            content: 'EVT requires two things: (1) $f$ is **continuous** on $[a, b]$, and (2) the interval $[a, b]$ is **closed and bounded**.',
          },
          {
            label: 'Distinguish from IVT and MVT',
            content: 'IVT guarantees intermediate $y$-values; MVT guarantees a tangent slope $f\'(c)$; only **EVT** guarantees absolute max and min values.',
          },
        ],
        takeaway: 'EVT is the theorem that justifies the Candidates Test on closed intervals $[a, b]$.',
      },
      {
        p: 'Why can $f(x) = \\frac{1}{x}$ fail to have an absolute maximum on the OPEN interval $(0, 1)$ without violating EVT?',
        c: '$(0, 1)$ is not a closed interval (missing the endpoint $0$, where $f \\to \\infty$)',
        d: ['$f$ is not differentiable on $(0, 1)$', '$f$ is negative on $(0, 1)$', 'EVT only applies to polynomials'],
        h: 'EVT requires BOTH continuity AND a **closed** interval $[a, b]$.',
        e: 'Open intervals do not satisfy the closed-interval hypothesis of EVT.',
        steps: [
          {
            label: 'State both hypotheses of EVT',
            content: 'EVT requires: (1) $f$ is continuous on the interval, AND (2) the interval is **closed and bounded** $[a, b]$.',
          },
          {
            label: 'Check each hypothesis for $f(x) = 1/x$ on $(0, 1)$',
            content: '$f(x) = 1/x$ IS continuous (and even differentiable) at every point in $(0, 1)$, but $(0, 1)$ is **open**, not closed.',
          },
          {
            label: 'Observe why no maximum exists',
            content: 'As $x \\to 0^+$, $1/x \\to +\\infty$, so $f$ grows without bound on $(0, 1)$ — no contradiction with EVT because the closed-interval hypothesis was not met.',
          },
        ],
        takeaway: 'Whenever a theorem\'s conclusion fails, at least one of its hypotheses MUST have failed — always check closedness $[a, b]$ for EVT.',
      },
      {
        p: 'If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, and $f\'(x) = 0$ has NO solutions in $(a, b)$, then $f$ can have at most how many roots in $[a, b]$?',
        c: 'At most $1$ root (by Rolle\'s Theorem)',
        d: ['At most $2$ roots', 'Infinitely many roots', 'Always $0$ roots'],
        h: 'What would Rolle\'s Theorem force if $f$ had TWO distinct roots?',
        e: 'Two distinct roots $r_1 < r_2$ would force some $c \\in (r_1, r_2)$ with $f\'(c) = 0$ by Rolle\'s Theorem — contradiction!',
        steps: [
          {
            label: 'Set up a proof by contradiction',
            content: 'Suppose $f$ had **two** distinct roots $r_1 < r_2$ in $[a, b]$, so $f(r_1) = 0 = f(r_2)$.',
          },
          {
            label: 'Apply Rolle\'s Theorem on $[r_1, r_2]$',
            content: 'Since $f$ is continuous on $[r_1, r_2]$, differentiable on $(r_1, r_2)$, and $f(r_1) = f(r_2) = 0$, Rolle\'s Theorem guarantees some $c \\in (r_1, r_2) \\subset (a, b)$ with $f\'(c) = 0$.',
          },
          {
            label: 'Reach a contradiction and conclude',
            content: 'We are given that $f\'(x) = 0$ has NO solutions in $(a, b)$ — contradiction! Therefore $f$ can have **at most $1$ root** in $[a, b]$.',
          },
        ],
        takeaway: 'General rule by Rolle\'s Theorem: between any two distinct roots of $f$ lies at least one root of $f\'$.',
      },
      {
        p: 'Suppose $f\'(1) = 4$ and $f\'(5) = 4$, and $f$ is twice-differentiable. Which conclusion is guaranteed on $(1, 5)$?',
        c: 'There exists $c \\in (1, 5)$ such that $f\'\'(c) = 0$ (Rolle\'s Theorem applied to $f\'$)',
        d: [
          'There exists $c \\in (1, 5)$ such that $f\'(c) = 0$',
          'There exists $c \\in (1, 5)$ such that $f(c) = 4$',
          '$f(5) - f(1) = 16$',
        ],
        h: 'Apply Rolle\'s Theorem to the function $g(x) = f\'(x)$!',
        e: 'Since $f\'$ is differentiable and $f\'(1) = f\'(5) = 4$, Rolle\'s Theorem applied to $f\'$ guarantees $f\'\'(c) = 0$ for some $c \\in (1, 5)$.',
        steps: [
          {
            label: 'Define $g(x) = f\'(x)$',
            content: 'Because we are given values of $f\'$ (not $f$), apply our theorems to $g(x) = f\'(x)$.',
          },
          {
            label: 'Verify Rolle\'s Theorem hypotheses for $g = f\'$ on $[1, 5]$',
            content: 'Since $f$ is twice-differentiable, $g = f\'$ is continuous on $[1, 5]$ and differentiable on $(1, 5)$ with $g\' = f\'\'$. Moreover, $g(1) = 4 = g(5)$.',
          },
          {
            label: 'Apply Rolle\'s Theorem to $g$',
            content: 'There exists $c \\in (1, 5)$ such that $g\'(c) = 0$, which means **$f\'\'(c) = 0$**.',
          },
        ],
        takeaway: 'AP favorite trick: applying MVT or Rolle\'s Theorem to $f\'$ gives conclusions about $f\'\'$ (just as applying them to $v(t)$ gives conclusions about acceleration $a(t)$).',
      },
      {
        p: 'Which hypothesis is REQUIRED for MVT that is NOT required for IVT or EVT?',
        c: 'Differentiability on the open interval $(a, b)$',
        d: [
          'Continuity on the closed interval $[a, b]$',
          'Positivity of $f(a)$',
          'Having $f(a) = f(b)$',
        ],
        h: 'IVT and EVT only need continuity; MVT needs smoothness inside $(a,b)$ too.',
        e: 'MVT requires continuity on $[a,b]$ AND differentiability on $(a,b)$.',
        steps: [
          {
            label: 'Compare hypotheses of IVT and EVT',
            content: 'Both IVT and EVT require ONLY that $f$ is **continuous on $[a, b]$** (corners like $|x|$ are totally fine!).',
          },
          {
            label: 'State the hypotheses of MVT',
            content: 'MVT requires continuity on $[a, b]$ **AND differentiability on $(a, b)$**.',
          },
          {
            label: 'Identify the extra requirement',
            content: 'The additional hypothesis unique to MVT (among these three) is **differentiability on $(a, b)$**.',
          },
        ],
        takeaway: 'Memorize the theorem hierarchy: IVT & EVT need $C([a, b])$; MVT adds differentiability on $(a, b)$; Rolle adds $f(a) = f(b)$.',
      },
      {
        p: 'If $f(x) = x^3 + 2x + 1$, how many real roots does $f(x) = 0$ have?',
        c: 'Exactly $1$ real root (IVT gives at least one; $f\'(x) = 3x^2 + 2 > 0$ forbids more than one)',
        d: ['Exactly $3$ real roots', '$0$ real roots', 'Exactly $2$ real roots'],
        h: 'Combine IVT ($f(-1) = -2 < 0 < 1 = f(0)$) with Rolle\'s Theorem ($f\' > 0$ everywhere).',
        e: 'IVT guarantees a root in $(-1, 0)$, and since $f\'(x) = 3x^2 + 2 > 0$ everywhere, $f$ is strictly increasing so it crosses the $x$-axis only once.',
        steps: [
          {
            label: 'Prove AT LEAST ONE root exists using IVT',
            content: '$f$ is a polynomial (continuous everywhere). Evaluate $f(-1) = -1 - 2 + 1 = -2 < 0$ and $f(0) = 1 > 0$. By IVT, $f(c) = 0$ for at least one $c \\in (-1, 0)$.',
          },
          {
            label: 'Prove AT MOST ONE root exists using $f\'$ and Rolle\'s Theorem',
            content: 'Differentiate: $$f\'(x) = 3x^2 + 2 \\ge 2 > 0$$ for all real $x$. If $f$ had two roots, Rolle\'s Theorem would force $f\'(c) = 0$ somewhere, which is impossible.',
          },
          {
            label: 'Combine "at least one" and "at most one"',
            content: 'Therefore $f(x) = 0$ has **exactly $1$ real root**.',
          },
        ],
        takeaway: 'Classic two-punch proof of "exactly one root": (1) IVT gives $\\ge 1$ root; (2) $f\'$ never zero (Rolle\'s Theorem) gives $\\le 1$ root.',
      },
      {
        p: 'If $g\'(x) = f\'(x)$ for all $x \\in \\mathbb{R}$, what does the MVT guarantee about $g(x)$ and $f(x)$?',
        c: '$g(x) = f(x) + C$ for some constant $C$',
        d: ['$g(x) = f(x)$ identically', '$g(0) = f(0)$', '$g(x) = C \\cdot f(x)$'],
        h: 'Consider $h(x) = g(x) - f(x)$, which has $h\'(x) = 0$ everywhere.',
        e: 'Since $(g - f)\'(x) = 0$ everywhere, $g(x) - f(x)$ must be a constant $C$.',
        steps: [
          {
            label: 'Define the difference function $h(x) = g(x) - f(x)$',
            content: 'Differentiating gives $$h\'(x) = g\'(x) - f\'(x) = 0$$ for all $x \\in \\mathbb{R}$.',
          },
          {
            label: 'Apply the Zero-Derivative Corollary of MVT',
            content: 'By MVT, for any $x \\in \\mathbb{R}$, $h(x) - h(0) = h\'(c)(x - 0) = 0$, so $h(x) = h(0) = C$ is constant.',
          },
          {
            label: 'Solve for $g(x)$',
            content: 'Substituting back $g(x) - f(x) = C$ yields **$g(x) = f(x) + C$** (identical graphs shifted vertically by $C$).',
          },
        ],
        takeaway: 'Two functions with the same derivative on an interval differ only by an additive constant $C$ — never assume $C = 0$ without an initial condition!',
      },
      {
        p: 'To prove a continuous function $f$ has an absolute minimum on an OPEN interval $(0, \\infty)$ when it has a SINGLE critical point $c > 0$, what suffices?',
        c: 'Show $f\'(x) < 0$ for all $x < c$ and $f\'(x) > 0$ for all $x > c$ (or $f\'\'(x) > 0$ for all $x > 0$)',
        d: [
          'Show only that $f\'(c) = 0$',
          'Check $f(0)$ and $f(\\infty)$ only',
          'Apply Rolle\'s Theorem',
        ],
        h: 'Remember EVT does NOT apply to open intervals, so global sign analysis of $f\'$ or $f\'\'$ is needed!',
        e: 'If $f$ decreases everywhere to the left of $c$ and increases everywhere to the right of $c$ (or is globally concave up), then $c$ is the global minimum.',
        steps: [
          {
            label: 'Explain why EVT and local tests alone are not enough',
            content: 'The Candidates Test (EVT) does NOT apply to the open unbounded interval $(0, \\infty)$, and $f\'(c) = 0$ alone does not even prove $c$ is a local extremum.',
          },
          {
            label: 'Apply the First Derivative Test for Absolute Extrema',
            content: 'If $f\'(x) < 0$ for **all** $x \\in (0, c)$ and $f\'(x) > 0$ for **all** $x \\in (c, \\infty)$, then $f$ strictly decreases into $c$ and strictly increases away from $c$, forcing $f(c) \\le f(x)$ for all $x > 0$.',
          },
          {
            label: 'Note the equivalent global concavity test',
            content: 'Alternatively, if $f\'\'(x) > 0$ for **all** $x > 0$ (not just at $c$), $f\'$ strictly increases from negative to positive across $c$, giving the exact same global-minimum guarantee.',
          },
        ],
        takeaway: 'On AP optimization FRQs over open intervals like $(0, \\infty)$, you MUST justify global (not just local) extremality via the global sign of $f\'$ or $f\'\'$!',
      },
    ];
    for (const q of synthMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §1.7, §3.10, §4.2',
        difficulty: 'Standard',
        prompt: q.p,
        table: q.withTable ? thmTable : undefined,
        correct: q.c,
        distractors: q.d,
        hint: q.h,
        explanation: q.e,
        solutionSteps: q.steps,
        takeaway: q.takeaway,
      });
    }
  }

  return b.build();
}
