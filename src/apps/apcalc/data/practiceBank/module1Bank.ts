import type { PracticeBankProblem } from '../../types/study';
import {
  BankBuilder,
  fmtDec,
  fmtFrac,
  fmtLinear,
  fmtQuad,
  fmtShift,
} from './helpers';

export function buildModule1Bank(): PracticeBankProblem[] {
  const b = new BankBuilder('module-1', 'm1-b');

  // =========================================================================
  // TOPIC 1: Avg & Inst Rate of Change (18 problems)
  // =========================================================================
  {
    const topic = 'Avg & Inst Rate of Change';

    // 1.1 Quadratic projectile average velocity (Packet #2, HH §2.1) — 8 problems
    const projCases: [number, number, number, number, string][] = [
      [58, 0.83, 1, 2, 'Core'],
      [58, 0.83, 1, 1.5, 'Core'],
      [58, 0.83, 1, 1.1, 'Standard'],
      [80, 16, 1, 3, 'Core'],
      [64, 16, 0.5, 2, 'Standard'],
      [40, 4.9, 1, 2, 'Standard'],
      [96, 16, 2, 4, 'Standard'],
      [50, 5, 1, 1.2, 'Challenge'],
    ];
    for (const [v0, g, t1, t2, diff] of projCases) {
      const h = (t: number) => v0 * t - g * t * t;
      const h1 = h(t1);
      const h2 = h(t2);
      const dh = h2 - h1;
      const dt = t2 - t1;
      const avg = dh / dt;
      const h1Sub = h1 < 0 ? `(${fmtDec(h1, 4)})` : fmtDec(h1, 4);
      b.num({
        topic,
        sourceRef: 'HH §2.1 • Packet #2',
        difficulty: diff as 'Core' | 'Standard' | 'Challenge',
        prompt: `A projectile's height is modeled by $h(t) = ${v0}t - ${g}t^2$. Compute the average velocity over the interval $[${t1}, ${t2}]$.`,
        answer: avg,
        display: `$${fmtDec(avg, 3)}$`,
        tolerance: 0.02,
        unitHint: 'Round to 3 decimal places if needed',
        hint: `Compute $\\frac{h(${t2}) - h(${t1})}{${t2} - ${t1}}$, or simplify to $${v0} - ${g}(t_1 + t_2)$.`,
        explanation: `$h(${t2}) = ${fmtDec(h2, 4)}$ and $h(${t1}) = ${fmtDec(h1, 4)}$. Therefore, $\\frac{h(${t2}) - h(${t1})}{${t2} - ${t1}} = ${v0} - ${g}(${t1} + ${t2}) = ${fmtDec(avg, 3)}$.`,
        solutionSteps: [
          {
            label: 'Set up the average velocity formula',
            content: `Average velocity over $[${t1}, ${t2}]$ is the difference quotient $v_{\\text{avg}} = \\frac{h(${t2}) - h(${t1})}{${t2} - ${t1}}$.`,
          },
          {
            label: 'Evaluate the height at both endpoints',
            content: `$h(${t1}) = ${v0}(${t1}) - ${g}(${t1})^2 = ${fmtDec(v0 * t1, 4)} - ${fmtDec(g * t1 * t1, 4)} = ${fmtDec(h1, 4)}$, and $h(${t2}) = ${v0}(${t2}) - ${g}(${t2})^2 = ${fmtDec(v0 * t2, 4)} - ${fmtDec(g * t2 * t2, 4)} = ${fmtDec(h2, 4)}$.`,
          },
          {
            label: 'Divide change in height by elapsed time',
            content: `$v_{\\text{avg}} = \\frac{${fmtDec(h2, 4)} - ${h1Sub}}{${t2} - ${t1}} = \\frac{${fmtDec(dh, 4)}}{${fmtDec(dt, 4)}} = ${fmtDec(avg, 3)}$.`,
          },
          {
            label: 'Verify with the quadratic shortcut',
            content: `Factoring $(t_2 - t_1)$ out of $h(t_2) - h(t_1)$ gives $v_0 - g(t_1 + t_2) = ${v0} - ${g}(${t1} + ${t2}) = ${v0} - ${fmtDec(g * (t1 + t2), 4)} = ${fmtDec(avg, 3)}$.`,
          },
        ],
        takeaway: `For any quadratic $h(t) = v_0 t - g t^2$, the average velocity on $[t_1, t_2]$ simplifies cleanly to $v_0 - g(t_1 + t_2)$, which equals the instantaneous velocity at the midpoint $t = \\frac{t_1 + t_2}{2}$.`,
      });
    }

    // 1.2 Tabular average rate & symmetric difference quotient (Packet #3 & #10, HH §1.1, §2.1) — 6 problems
    const tabCases: {
      vals: number[];
      idxA: number;
      idxB: number;
      mode: 'avg' | 'sym';
      unit: string;
      ctx: string;
      diff: 'Core' | 'Standard' | 'Challenge';
    }[] = [
      { vals: [0, 10, 32, 70, 119, 178], idxA: 2, idxB: 4, mode: 'avg', unit: 'ft/s', ctx: 'vehicle position $s(t)$ (ft)', diff: 'Core' },
      { vals: [0, 10, 32, 70, 119, 178], idxA: 2, idxB: 5, mode: 'avg', unit: 'ft/s', ctx: 'vehicle position $s(t)$ (ft)', diff: 'Core' },
      { vals: [0, 10, 32, 70, 119, 178], idxA: 1, idxB: 3, mode: 'sym', unit: 'ft/s', ctx: 'vehicle position $s(t)$ (ft)', diff: 'Standard' },
      { vals: [4, 15, 34, 61, 96, 139], idxA: 2, idxB: 4, mode: 'sym', unit: 'm/s', ctx: 'runner distance $s(t)$ (m)', diff: 'Standard' },
      { vals: [120, 138, 162, 195, 236, 285], idxA: 1, idxB: 4, mode: 'avg', unit: 'gal/min', ctx: 'tank volume $V(t)$ (gal)', diff: 'Core' },
      { vals: [120, 138, 162, 195, 236, 285], idxA: 2, idxB: 4, mode: 'sym', unit: 'gal/min', ctx: 'tank volume $V(t)$ (gal)', diff: 'Standard' },
    ];
    for (const tc of tabCases) {
      const yA = tc.vals[tc.idxA];
      const yB = tc.vals[tc.idxB];
      const dy = yB - yA;
      const dt = tc.idxB - tc.idxA;
      const ans = dy / dt;
      const mid = (tc.idxA + tc.idxB) / 2;
      const fnSym = tc.ctx.includes('V(t)') ? 'V' : 's';
      const prompt =
        tc.mode === 'avg'
          ? `Using the table of ${tc.ctx}, find the average rate of change over $[${tc.idxA}, ${tc.idxB}]$ (in ${tc.unit}).`
          : `Using the table of ${tc.ctx}, estimate the instantaneous rate of change at $t = ${mid}$ using the symmetric difference quotient on $[${tc.idxA}, ${tc.idxB}]$ (in ${tc.unit}).`;
      b.num({
        topic,
        sourceRef: 'HH §2.1 • Packet #3 & #10',
        difficulty: tc.diff,
        prompt,
        table: {
          headers: ['$t$', '0', '1', '2', '3', '4', '5'],
          rows: [['Value', ...tc.vals.map(String)]],
        },
        answer: ans,
        display: `$${fmtFrac(tc.vals[tc.idxB] - tc.vals[tc.idxA], tc.idxB - tc.idxA)} \\approx ${fmtDec(ans, 3)}$`,
        tolerance: 0.02,
        unitHint: `Value in ${tc.unit}`,
        hint: `Compute $\\frac{f(${tc.idxB}) - f(${tc.idxA})}{${tc.idxB} - ${tc.idxA}}$.`,
        explanation: `$\\frac{${tc.vals[tc.idxB]} - ${tc.vals[tc.idxA]}}{${tc.idxB} - ${tc.idxA}} = \\frac{${tc.vals[tc.idxB] - tc.vals[tc.idxA]}}{${tc.idxB - tc.idxA}} = ${fmtDec(ans, 3)}\\text{ ${tc.unit}}$.`,
        solutionSteps: [
          {
            label: tc.mode === 'avg' ? 'Identify the average rate formula' : 'Set up the symmetric difference quotient',
            content:
              tc.mode === 'avg'
                ? `The average rate of change over $[${tc.idxA}, ${tc.idxB}]$ is $\\frac{${fnSym}(${tc.idxB}) - ${fnSym}(${tc.idxA})}{${tc.idxB} - ${tc.idxA}}$.`
                : `To estimate $${fnSym}'(${mid})$ symmetrically, use the secant slope across the balanced interval $[${tc.idxA}, ${tc.idxB}]$ centered at $t = ${mid}$: $${fnSym}'(${mid}) \\approx \\frac{${fnSym}(${tc.idxB}) - ${fnSym}(${tc.idxA})}{${tc.idxB} - ${tc.idxA}}$.`,
          },
          {
            label: 'Read the endpoint values from the table',
            content: `From the table, $${fnSym}(${tc.idxA}) = ${yA}$ and $${fnSym}(${tc.idxB}) = ${yB}$.`,
          },
          {
            label: 'Compute and simplify the quotient',
            content: `$\\frac{${yB} - ${yA}}{${tc.idxB} - ${tc.idxA}} = \\frac{${dy}}{${dt}} = ${fmtFrac(dy, dt)} \\approx ${fmtDec(ans, 3)}\\text{ ${tc.unit}}$.`,
          },
        ],
        takeaway:
          tc.mode === 'avg'
            ? `On AP tabular problems, always show the explicit difference quotient $\\frac{${fnSym}(b)-${fnSym}(a)}{b-a}$ before simplifying, and check that output/input units match ${tc.unit}.`
            : `The symmetric difference quotient straddles $t = ${mid}$ equally on both sides ($${mid} \\pm ${(tc.idxB - tc.idxA) / 2}$), which is generally more accurate than a one-sided secant slope.`,
      });
    }

    // 1.3 Population scaling & HH §1.1–1.4 conceptual rate problems — 4 problems
    const popTables: [number[], number, number][] = [
      [[793, 820, 839, 874], 1, 2],
      [[410, 445, 490, 524], 0, 2],
    ];
    for (const [P, i1, i2] of popTables) {
      const years = [1991, 1993, 1995, 1997];
      const dp = P[i2] - P[i1];
      const dy = years[i2] - years[i1];
      const rateThousands = dp / dy;
      const ratePeople = rateThousands * 1000;
      b.num({
        topic,
        sourceRef: 'HH §1.1 • Packet #10',
        difficulty: 'Standard',
        prompt: `A city's population $P$ (in **thousands**) is listed below. Find the average rate of growth over $[${years[i1]}, ${years[i2]}]$ in **people per year**.`,
        table: {
          headers: ['Year', ...years.map(String)],
          rows: [['$P$ (thousands)', ...P.map(String)]],
        },
        answer: ratePeople,
        display: `$${ratePeople}$ people/yr`,
        tolerance: 1,
        unitHint: 'Enter in people/year (multiply thousands by 1000)',
        hint: 'Watch the units! $P$ is given in thousands, so multiply your slope by $1000$.',
        explanation: `$\\frac{${P[i2]} - ${P[i1]}}{${years[i2]} - ${years[i1]}} = ${fmtDec(rateThousands, 3)}\\text{ thousand/yr} = ${ratePeople}\\text{ people/yr}$.`,
        solutionSteps: [
          {
            label: 'Set up the average rate of change',
            content: `Over $[${years[i1]}, ${years[i2]}]$, the average rate of growth is $\\frac{P(${years[i2]}) - P(${years[i1]})}{${years[i2]} - ${years[i1]}}$.`,
          },
          {
            label: 'Substitute values from the table (in thousands)',
            content: `$P(${years[i1]}) = ${P[i1]}$ thousand and $P(${years[i2]}) = ${P[i2]}$ thousand, so $\\Delta P = ${P[i2]} - ${P[i1]} = ${dp}$ thousand over $\\Delta t = ${years[i2]} - ${years[i1]} = ${dy}$ years.`,
          },
          {
            label: 'Compute the slope in thousands per year',
            content: `$\\frac{${dp}}{${dy}} = ${fmtDec(rateThousands, 3)}\\text{ thousand people/yr}$.`,
          },
          {
            label: 'Convert to people per year',
            content: `Multiply by $1000$ to match the requested units: $${fmtDec(rateThousands, 3)} \\times 1000 = ${ratePeople}\\text{ people/yr}$.`,
          },
        ],
        takeaway: 'Always check the scale in the table label ("thousands", "millions", etc.)—forgetting the factor of $1000$ is one of the most common AP unit traps.',
      });
    }

    b.mcq({
      topic,
      sourceRef: 'HH §1.2 & §1.4',
      difficulty: 'Standard',
      prompt: 'A bacterial culture doubles every $4$ hours: $P(t) = 100 \\cdot 2^{t/4}$. What is the exact continuous growth rate constant $k$ if rewritten as $P(t) = 100e^{kt}$?',
      correct: '$k = \\frac{\\ln 2}{4}$',
      distractors: ['$k = \\frac{4}{\\ln 2}$', '$k = 4\\ln 2$', '$k = \\frac{1}{2}$'],
      hint: 'Set $e^{4k} = 2$ and take the natural logarithm of both sides.',
      explanation: '$2^{t/4} = (e^{\\ln 2})^{t/4} = e^{(\\frac{\\ln 2}{4})t}$, so $k = \\frac{\\ln 2}{4}$.',
      solutionSteps: [
        {
          label: 'Equate the two exponential forms',
          content: 'Set $100e^{kt} = 100 \\cdot 2^{t/4}$ and divide both sides by $100$ to get $e^{kt} = 2^{t/4}$.',
        },
        {
          label: 'Rewrite base $2$ using base $e$ (or plug in $t = 4$)',
          content: 'Since $2 = e^{\\ln 2}$, we have $2^{t/4} = (e^{\\ln 2})^{t/4} = e^{(\\frac{\\ln 2}{4})t}$. Equivalently, setting $t = 4$ gives $e^{4k} = 2$.',
        },
        {
          label: 'Solve for $k$',
          content: 'Taking the natural log of $e^{4k} = 2$ yields $4k = \\ln 2 \\implies k = \\frac{\\ln 2}{4}$.',
        },
      ],
      takeaway: 'For any doubling time $T$, the continuous growth constant is always $k = \\frac{\\ln 2}{T}$ (never $\\frac{T}{\\ln 2}$).',
    });

    b.mcq({
      topic,
      sourceRef: 'HH §2.1 • Packet #2',
      difficulty: 'Core',
      prompt: 'Geometrically, the average rate of change $\\frac{f(b)-f(a)}{b-a}$ represents the slope of the ______, while $\\lim_{b\\to a}\\frac{f(b)-f(a)}{b-a}$ represents the slope of the ______.',
      correct: 'secant line through $(a,f(a))$ and $(b,f(b))$; tangent line at $x=a$',
      distractors: [
        'tangent line at $x=a$; secant line through $(a,f(a))$ and $(b,f(b))$',
        'normal line at $x=a$; horizontal asymptote of $f$',
        'secant line; area under $f$ on $[a,b]$',
      ],
      hint: 'Two distinct points determine a secant line; collapsing them into one point yields a tangent line.',
      explanation: 'A secant line connects two points on the curve; taking the limit as the second point approaches the first yields the tangent line at $x=a$.',
      solutionSteps: [
        {
          label: 'Interpret the average rate of change',
          content: 'The quotient $\\frac{f(b) - f(a)}{b - a} = \\frac{\\Delta y}{\\Delta x}$ is the rise-over-run slope between the two distinct points $(a, f(a))$ and $(b, f(b))$, which is the **secant line**.',
        },
        {
          label: 'Interpret the limit as $b \\to a$',
          content: 'As $b \\to a$, the second point $(b, f(b))$ slides along the curve toward $(a, f(a))$, and the secant lines rotate toward the **tangent line** at $x = a$.',
        },
        {
          label: 'Match to the choices',
          content: 'Thus average rate of change = slope of the secant line, and the limiting instantaneous rate of change = slope of the tangent line at $x = a$.',
        },
      ],
      takeaway: 'Average rate $\\leftrightarrow$ secant slope (two points); instantaneous rate $\\leftrightarrow$ tangent slope (limit as the two points merge).',
    });
  }

  // =========================================================================
  // TOPIC 2: Limit Laws & Direct Evaluation (16 problems)
  // =========================================================================
  {
    const topic = 'Limit Laws & Direct Eval';

    // 2.1 Limit laws from given values (Packet #4, HH §1.8) — 8 problems
    const lawCases: [number, number, number, number][] = [
      [2, 5, 3, -1],
      [-3, 4, 2, 1],
      [6, -2, 1, 4],
      [4, 9, -2, 3],
    ];
    for (const [L, M, c, k] of lawCases) {
      const kStr = k >= 0 ? `+ ${k}` : `- ${Math.abs(k)}`;
      const term2 = -3 * M;
      const term2Str = term2 >= 0 ? `+ ${term2}` : `- ${Math.abs(term2)}`;
      const ans1 = 2 * L - 3 * M + k;
      b.num({
        topic,
        sourceRef: 'HH §1.8 • Packet #4',
        difficulty: 'Core',
        prompt: `Suppose $\\lim_{x\\to ${c}} f(x) = ${L}$ and $\\lim_{x\\to ${c}} g(x) = ${M}$. Evaluate $\\lim_{x\\to ${c}} \\bigl(2f(x) - 3g(x) ${kStr}\\bigr)$.`,
        answer: ans1,
        display: `$${ans1}$`,
        hint: 'Use the Constant Multiple and Sum/Difference Limit Laws.',
        explanation: `$2(${L}) - 3(${M}) ${kStr} = ${2 * L} ${term2Str} ${kStr} = ${ans1}$.`,
        solutionSteps: [
          {
            label: 'Apply Sum/Difference and Constant Multiple Limit Laws',
            content: `Since both $\\lim_{x\\to ${c}} f(x)$ and $\\lim_{x\\to ${c}} g(x)$ exist, split the limit: $2\\lim_{x\\to ${c}} f(x) - 3\\lim_{x\\to ${c}} g(x) ${kStr}$.`,
          },
          {
            label: 'Substitute the known limit values',
            content: `Replace $\\lim_{x\\to ${c}} f(x) = ${L}$ and $\\lim_{x\\to ${c}} g(x) = ${M}$: $2(${L}) - 3(${M}) ${kStr}$.`,
          },
          {
            label: 'Simplify arithmetically',
            content: `$${2 * L} ${term2Str} ${kStr} = ${2 * L + term2} ${kStr} = ${ans1}$.`,
          },
        ],
        takeaway: 'Limit laws allow you to distribute limits over sums, differences, and constant multiples whenever every component limit exists.',
      });

      const rad = L * L + M + 5;
      const sqrtVal = Math.sqrt(rad);
      const ans2 = c * c * L + M;
      const mSign = M >= 0 ? `+ ${M}` : `- ${Math.abs(M)}`;
      if (Number.isInteger(sqrtVal)) {
        b.num({
          topic,
          sourceRef: 'HH §1.8 • Packet #4(c)',
          difficulty: 'Core',
          prompt: `Given $\\lim_{x\\to ${c}} f(x) = ${L}$ and $\\lim_{x\\to ${c}} g(x) = ${M}$, evaluate $\\lim_{x\\to ${c}} \\sqrt{[f(x)]^2 + g(x) + 5}$.`,
          answer: sqrtVal,
          display: `$${sqrtVal}$`,
          hint: 'Pass the limit inside the square root since the radicand approaches a positive number.',
          explanation: `$\\sqrt{(${L})^2 + (${M}) + 5} = \\sqrt{${rad}} = ${sqrtVal}$.`,
          solutionSteps: [
            {
              label: 'Apply Root, Power, and Sum Limit Laws',
              content: `Because $\\sqrt{u}$ is continuous for $u > 0$, pass the limit inside the radical: $\\sqrt{\\bigl(\\lim_{x\\to ${c}} f(x)\\bigr)^2 + \\lim_{x\\to ${c}} g(x) + 5}$.`,
            },
            {
              label: 'Evaluate the radicand',
              content: `Substitute $f \\to ${L}$ and $g \\to ${M}$: $(${L})^2 ${mSign} + 5 = ${L * L} ${mSign} + 5 = ${rad} > 0$.`,
            },
            {
              label: 'Take the principal square root',
              content: `$\\sqrt{${rad}} = ${sqrtVal}$.`,
            },
          ],
          takeaway: 'Always confirm the radicand approaches a positive value before passing a limit inside an even root.',
        });
      } else {
        b.num({
          topic,
          sourceRef: 'HH §1.8 • Packet #4(b)',
          difficulty: 'Core',
          prompt: `Given $\\lim_{x\\to ${c}} f(x) = ${L}$ and $\\lim_{x\\to ${c}} g(x) = ${M}$, evaluate $\\lim_{x\\to ${c}} \\bigl(x^2 f(x) + g(x)\\bigr)$.`,
          answer: ans2,
          display: `$${ans2}$`,
          hint: 'Apply the Product and Sum Limit Laws directly.',
          explanation: `$(${c})^2(${L}) + (${M}) = ${c * c * L} + (${M}) = ${ans2}$.`,
          solutionSteps: [
            {
              label: 'Apply Product, Power, and Sum Limit Laws',
              content: `Since every piece has a finite limit as $x \\to ${c}$, split into $\\bigl(\\lim_{x\\to ${c}} x\\bigr)^2 \\cdot \\lim_{x\\to ${c}} f(x) + \\lim_{x\\to ${c}} g(x)$.`,
            },
            {
              label: 'Substitute each limit value',
              content: `Using $\\lim_{x\\to ${c}} x = ${c}$, $\\lim_{x\\to ${c}} f(x) = ${L}$, and $\\lim_{x\\to ${c}} g(x) = ${M}$: $(${c})^2(${L}) + (${M})$.`,
            },
            {
              label: 'Compute the final value',
              content: `$${c * c}(${L}) ${mSign} = ${c * c * L} ${mSign} = ${ans2}$.`,
            },
          ],
          takeaway: 'Watch signs when squaring a negative $c$ (e.g. $(-2)^2 = +4$) before multiplying by the limit of $f(x)$.',
        });
      }
    }

    // 2.2 Direct substitution (polynomial, rational, trig, log, abs) — 8 problems
    const directCases: {
      expr: string;
      pt: string;
      ans: number;
      disp: string;
      exp: string;
      diff: 'Core' | 'Standard';
      steps: { label: string; content: string }[];
      takeaway: string;
    }[] = [
      {
        expr: '|x + 4|',
        pt: '-4',
        ans: 0,
        disp: '$0$',
        exp: 'Direct substitution: $|-4 + 4| = |0| = 0$.',
        diff: 'Core',
        steps: [
          { label: 'Check continuity at $x = -4$', content: 'The absolute value function $|x + 4|$ is continuous for all real $x$ (a corner breaks differentiability, not continuity).' },
          { label: 'Apply direct substitution', content: 'Substitute $x = -4$ directly: $\\lim_{x\\to -4} |x + 4| = |-4 + 4|$.' },
          { label: 'Simplify', content: '$|-4 + 4| = |0| = 0$.' },
        ],
        takeaway: 'An absolute value function is always continuous everywhere, even at its sharp corner.',
      },
      {
        expr: '|2x - 7|',
        pt: '2',
        ans: 3,
        disp: '$3$',
        exp: 'Direct substitution: $|2(2) - 7| = |-3| = 3$.',
        diff: 'Core',
        steps: [
          { label: 'Check continuity at $x = 2$', content: '$|2x - 7|$ is a composition of continuous functions, so direct substitution is valid.' },
          { label: 'Substitute $x = 2$', content: '$|2(2) - 7| = |4 - 7| = |-3|$.' },
          { label: 'Evaluate the absolute value', content: '$|-3| = 3$.' },
        ],
        takeaway: 'Evaluate the expression inside the absolute value bars completely before taking the magnitude.',
      },
      {
        expr: '\\frac{x^2 + 5}{x + 3}',
        pt: '1',
        ans: 1.5,
        disp: '$\\frac{3}{2}$',
        exp: '$\\frac{1^2 + 5}{1 + 3} = \\frac{6}{4} = \\frac{3}{2}$.',
        diff: 'Core',
        steps: [
          { label: 'Check the denominator at $x = 1$', content: 'At $x = 1$, the denominator is $1 + 3 = 4 \\neq 0$, so the rational function is continuous at $x = 1$.' },
          { label: 'Substitute $x = 1$ into numerator and denominator', content: '$\\frac{1^2 + 5}{1 + 3} = \\frac{1 + 5}{4} = \\frac{6}{4}$.' },
          { label: 'Reduce the fraction', content: '$\\frac{6}{4} = \\frac{3}{2}$.' },
        ],
        takeaway: 'Always test direct substitution first—if the denominator is nonzero, no factoring or L\'Hôpital is needed.',
      },
      {
        expr: '\\cos(2x) + x',
        pt: '0',
        ans: 1,
        disp: '$1$',
        exp: '$\\cos(0) + 0 = 1 + 0 = 1$.',
        diff: 'Core',
        steps: [
          { label: 'Check continuity at $x = 0$', content: 'Both $\\cos(2x)$ and $x$ are continuous on $(-\\infty, \\infty)$, so their sum is continuous at $x = 0$.' },
          { label: 'Substitute $x = 0$', content: '$\\cos(2 \\cdot 0) + 0 = \\cos(0) + 0$.' },
          { label: 'Evaluate $\\cos(0)$', content: 'Since $\\cos(0) = 1$, the limit is $1 + 0 = 1$.' },
        ],
        takeaway: 'Memorize $\\cos(0) = 1$ and $\\sin(0) = 0$—mixing them up is an easy point to lose on direct-substitution limits.',
      },
      {
        expr: 'e^{x-2} + 3x',
        pt: '2',
        ans: 7,
        disp: '$7$',
        exp: '$e^{2-2} + 3(2) = e^0 + 6 = 1 + 6 = 7$.',
        diff: 'Core',
        steps: [
          { label: 'Check continuity at $x = 2$', content: 'Exponential and linear functions are continuous everywhere, so direct substitution applies.' },
          { label: 'Substitute $x = 2$', content: '$e^{2 - 2} + 3(2) = e^0 + 6$.' },
          { label: 'Simplify using $e^0 = 1$', content: '$1 + 6 = 7$.' },
        ],
        takeaway: 'Remember $e^0 = 1$ (not $0$!), so $e^{2-2} + 6 = 1 + 6 = 7$.',
      },
      {
        expr: '\\ln(x^2 + e)',
        pt: '0',
        ans: 1,
        disp: '$1$',
        exp: '$\\ln(0 + e) = \\ln(e) = 1$.',
        diff: 'Standard',
        steps: [
          { label: 'Check the domain of $\\ln$ at $x = 0$', content: 'At $x = 0$, the inside is $0^2 + e = e > 0$, which lies in the domain of $\\ln$, so the function is continuous at $x = 0$.' },
          { label: 'Substitute $x = 0$', content: '$\\lim_{x\\to 0} \\ln(x^2 + e) = \\ln(0^2 + e) = \\ln(e)$.' },
          { label: 'Evaluate $\\ln(e)$', content: 'By definition of the natural logarithm, $\\ln(e) = 1$.' },
        ],
        takeaway: 'Key exact values for AP Calculus: $\\ln(1) = 0$ and $\\ln(e) = 1$.',
      },
      {
        expr: '\\frac{\\sin x}{\\cos x + 1}',
        pt: '\\pi/2',
        ans: 1,
        disp: '$1$',
        exp: '$\\frac{\\sin(\\pi/2)}{\\cos(\\pi/2) + 1} = \\frac{1}{0 + 1} = 1$.',
        diff: 'Standard',
        steps: [
          { label: 'Check the denominator at $x = \\pi/2$', content: 'Since $\\cos(\\pi/2) = 0$, the denominator approaches $0 + 1 = 1 \\neq 0$, so direct substitution works.' },
          { label: 'Substitute $x = \\pi/2$', content: '$\\frac{\\sin(\\pi/2)}{\\cos(\\pi/2) + 1} = \\frac{1}{0 + 1}$.' },
          { label: 'Simplify', content: '$\\frac{1}{1} = 1$.' },
        ],
        takeaway: 'Don\'t jump to trig identities or L\'Hôpital\'s Rule before checking the denominator—here $\\cos(\\pi/2) + 1 = 1 \\neq 0$.',
      },
      {
        expr: '\\sqrt{3x^2 - 2x + 1}',
        pt: '-2',
        ans: Math.sqrt(17),
        disp: '$\\sqrt{17}$',
        exp: '$\\sqrt{3(-2)^2 - 2(-2) + 1} = \\sqrt{12 + 4 + 1} = \\sqrt{17}$.',
        diff: 'Standard',
        steps: [
          { label: 'Evaluate the radicand at $x = -2$', content: '$3(-2)^2 - 2(-2) + 1 = 3(4) + 4 + 1 = 12 + 4 + 1 = 17$.' },
          { label: 'Verify continuity of the square root', content: 'Because $17 > 0$, $\\sqrt{3x^2 - 2x + 1}$ is continuous at $x = -2$, so the limit passes inside the radical.' },
          { label: 'Write the exact limit', content: '$\\lim_{x\\to -2} \\sqrt{3x^2 - 2x + 1} = \\sqrt{17}$.' },
        ],
        takeaway: 'Be careful with double negatives: $-2(-2) = +4$ and $(-2)^2 = +4$.',
      },
    ];
    for (const dc of directCases) {
      b.num({
        topic,
        sourceRef: 'HH §1.8 • Packet #5(d)',
        difficulty: dc.diff,
        prompt: `Evaluate $\\lim_{x\\to ${dc.pt}} ${dc.expr}$.`,
        answer: dc.ans,
        display: dc.disp,
        hint: 'Check whether direct substitution produces a valid defined value before trying algebraic tricks.',
        explanation: dc.exp,
        solutionSteps: dc.steps,
        takeaway: dc.takeaway,
      });
    }
  }

  // =========================================================================
  // TOPIC 3: Factoring & Cancellation Limits (20 problems)
  // =========================================================================
  {
    const topic = 'Factoring & Cancellation';

    // 3.1 Quadratic over linear (Packet #5c) — 10 problems
    const qlCases: [number, number][] = [
      [-3, 4],
      [2, -5],
      [5, 2],
      [-4, -1],
      [6, -3],
      [-2, 7],
      [3, 8],
      [-5, 2],
      [4, -6],
      [7, 1],
    ];
    for (const [r, s] of qlCases) {
      // (x - r)(x - s) = x^2 - (r+s)x + r*s
      const bCoef = -(r + s);
      const cCoef = r * s;
      const numLatex = fmtQuad(1, bCoef, cCoef);
      const denLatex = fmtShift(r);
      const ans = r - s;
      const midTermVal = bCoef * r;
      const midTermSub = bCoef === 0 ? '' : bCoef > 0 ? `+ ${bCoef}(${r})` : `- ${Math.abs(bCoef)}(${r})`;
      const midTermEval = midTermVal === 0 ? '' : midTermVal > 0 ? `+ ${midTermVal}` : `- ${Math.abs(midTermVal)}`;
      const cTermStr = cCoef === 0 ? '' : cCoef > 0 ? `+ ${cCoef}` : `- ${Math.abs(cCoef)}`;
      const rSubDen = r > 0 ? `${r} - ${r}` : `${r} + ${Math.abs(r)}`;
      const sSub = s > 0 ? `${r} - ${s}` : `${r} + ${Math.abs(s)}`;
      b.num({
        topic,
        sourceRef: 'HH §1.8 • Packet #5(c)',
        difficulty: 'Core',
        prompt: `Evaluate $\\lim_{x\\to ${r}} \\frac{${numLatex}}{${denLatex}}$.`,
        answer: ans,
        display: `$${ans}$`,
        hint: `Direct substitution yields $0/0$. Factor the numerator to cancel $(${denLatex})$.`,
        explanation: `Factor: $\\frac{(${fmtShift(r)})(${fmtShift(s)})}{${fmtShift(r)}} = ${fmtShift(s)}$ for $x\\neq ${r}$. Substituting $x = ${r}$ gives $${r} - (${s}) = ${ans}$.`,
        solutionSteps: [
          {
            label: 'Test direct substitution at $x = ' + r + '$',
            content: `Numerator: $(${r})^2 ${midTermSub} ${cTermStr} = ${r * r} ${midTermEval} ${cTermStr} = 0$. Denominator: $${rSubDen} = 0$. This is the indeterminate form $0/0$, so $(${denLatex})$ is a common factor.`,
          },
          {
            label: 'Factor the numerator and cancel',
            content: `Factor $${numLatex} = (${fmtShift(r)})(${fmtShift(s)})$. For $x \\neq ${r}$, cancel $(${denLatex})$: $\\frac{(${fmtShift(r)})(${fmtShift(s)})}{${denLatex}} = ${fmtShift(s)}$.`,
          },
          {
            label: 'Evaluate the simplified limit',
            content: `$\\lim_{x\\to ${r}} (${fmtShift(s)}) = ${sSub} = ${ans}$.`,
          },
        ],
        takeaway: `Whenever a polynomial evaluates to $0$ at $x = ${r}$, $(${denLatex})$ is guaranteed to be a factor; canceling it removes the removable discontinuity (hole) without changing the limit.`,
      });
    }

    // 3.2 Quadratic over quadratic — 5 problems
    const qqCases: [number, number, number][] = [
      [2, -3, 5],
      [-1, 4, -6],
      [3, 7, -2],
      [-4, 1, 2],
      [5, -1, 3],
    ];
    for (const [r, p, q] of qqCases) {
      const numL = fmtQuad(1, -(r + p), r * p);
      const denL = fmtQuad(1, -(r + q), r * q);
      const ansNum = r - p;
      const ansDen = r - q;
      const pSub = p > 0 ? `${r} - ${p}` : `${r} + ${Math.abs(p)}`;
      const qSub = q > 0 ? `${r} - ${q}` : `${r} + ${Math.abs(q)}`;
      b.num({
        topic,
        sourceRef: 'HH §1.8',
        difficulty: 'Standard',
        prompt: `Evaluate $\\lim_{x\\to ${r}} \\frac{${numL}}{${denL}}$.`,
        answer: ansNum / ansDen,
        display: `$${fmtFrac(ansNum, ansDen)}$`,
        hint: `Factor both numerator and denominator to cancel $(${fmtShift(r)})$.`,
        explanation: `$\\frac{(${fmtShift(r)})(${fmtShift(p)})}{(${fmtShift(r)})(${fmtShift(q)})} = \\frac{${fmtShift(p)}}{${fmtShift(q)}}$. At $x = ${r}$, this equals $${fmtFrac(ansNum, ansDen)}$.`,
        solutionSteps: [
          {
            label: 'Verify the $0/0$ indeterminate form',
            content: `Substituting $x = ${r}$ makes both $${numL} = 0$ and $${denL} = 0$, confirming that $(${fmtShift(r)})$ divides both numerator and denominator.`,
          },
          {
            label: 'Factor both quadratics',
            content: `$${numL} = (${fmtShift(r)})(${fmtShift(p)})$ and $${denL} = (${fmtShift(r)})(${fmtShift(q)})$.`,
          },
          {
            label: `Cancel $(${fmtShift(r)})$ and substitute $x = ${r}$`,
            content: `For $x \\neq ${r}$, $\\frac{(${fmtShift(r)})(${fmtShift(p)})}{(${fmtShift(r)})(${fmtShift(q)})} = \\frac{${fmtShift(p)}}{${fmtShift(q)}}$. Now substitute $x = ${r}$: $\\frac{${pSub}}{${qSub}} = \\frac{${ansNum}}{${ansDen}} = ${fmtFrac(ansNum, ansDen)}$.`,
          },
        ],
        takeaway: `Once $0/0$ confirms $x = ${r}$ is a root of both quadratics, factoring is immediate: $(${fmtShift(r)})$ must be one factor of each.`,
      });
    }

    // 3.3 Difference/sum of cubes & higher powers — 5 problems
    const cubeCases: [number, number][] = [
      [2, 1],
      [3, 1],
      [-2, 1],
      [4, 1],
      [5, 2],
    ];
    for (const [a, mult] of cubeCases) {
      const a3 = a * a * a;
      const ans = mult * 3 * a * a;
      const numLatex = a > 0 ? `${mult === 1 ? '' : mult}(x^3 - ${a3})` : `${mult === 1 ? '' : mult}(x^3 + ${Math.abs(a3)})`;
      const quadFactor = `x^2 ${a > 0 ? `+ ${a}x` : `- ${Math.abs(a)}x`} + ${a * a}`;
      const multPrefix = mult === 1 ? '' : `${mult}`;
      const cubeRule = a > 0 ? 'x^3 - a^3 = (x - a)(x^2 + ax + a^2)' : 'x^3 + b^3 = (x + b)(x^2 - bx + b^2)';
      b.num({
        topic,
        sourceRef: 'HH §1.8',
        difficulty: 'Standard',
        prompt: `Evaluate $\\lim_{x\\to ${a}} \\frac{${numLatex}}{${fmtShift(a)}}$.`,
        answer: ans,
        display: `$${ans}$`,
        hint: `Factor $x^3 - a^3 = (x - a)(x^2 + ax + a^2)$ (or recognize $f'(${a})$ for $f(x) = ${mult === 1 ? '' : mult}x^3$).`,
        explanation: `Canceling $(${fmtShift(a)})$ leaves $${mult === 1 ? '' : `${mult}(`}${quadFactor}${mult === 1 ? '' : ')'}$. Substituting $x = ${a}$ gives $${mult === 1 ? '' : `${mult} \\cdot `}3(${a})^2 = ${ans}$.`,
        solutionSteps: [
          {
            label: 'Confirm the $0/0$ indeterminate form',
            content: `At $x = ${a}$, the numerator is $${multPrefix === '' ? '' : `${multPrefix} \\cdot `}\\bigl((${a})^3 ${a > 0 ? `- ${a3}` : `+ ${Math.abs(a3)}`}\\bigr) = 0$ and the denominator is $${a} ${a > 0 ? `- ${a}` : `+ ${Math.abs(a)}`} = 0$.`,
          },
          {
            label: 'Factor using the difference/sum of cubes identity',
            content: `Apply $${cubeRule}$: $${numLatex} = ${multPrefix}(${fmtShift(a)})(${quadFactor})$.`,
          },
          {
            label: `Cancel $(${fmtShift(a)})$ and evaluate at $x = ${a}$`,
            content: `For $x \\neq ${a}$, the quotient simplifies to $${multPrefix === '' ? quadFactor : `${multPrefix}(${quadFactor})`}$. Substituting $x = ${a}$ gives $${multPrefix === '' ? '' : `${multPrefix}\\bigl(`}(${a})^2 ${a > 0 ? `+ ${a}(${a})` : `- ${Math.abs(a)}(${a})`} + ${a * a}${multPrefix === '' ? '' : '\\bigr)'} = ${multPrefix === '' ? '' : `${multPrefix}(`}${a * a} + ${a * a} + ${a * a}${multPrefix === '' ? '' : ')'} = ${ans}$.`,
          },
        ],
        takeaway: `Quick derivative cross-check: $\\lim_{x\\to a}\\frac{${multPrefix}x^3 - ${multPrefix}a^3}{x - a} = \\left.\\frac{d}{dx}[${multPrefix}x^3]\\right|_{x=${a}} = ${3 * mult}(${a})^2 = ${ans}$.`,
      });
    }
  }

  // =========================================================================
  // TOPIC 4: Conjugates & Complex Fractions (20 problems)
  // =========================================================================
  {
    const topic = 'Conjugates & Complex Frac';

    // 4.1 Packet #5(a) family: (a^2 - t)/(a - sqrt(t)) — 6 problems
    for (const a of [2, 3, 4, 5, 6, 7]) {
      const a2 = a * a;
      b.num({
        topic,
        sourceRef: 'HH §1.8 • Packet #5(a)',
        difficulty: 'Core',
        prompt: `Evaluate $\\lim_{t\\to ${a2}} \\frac{${a2} - t}{${a} - \\sqrt{t}}$.`,
        answer: 2 * a,
        display: `$${2 * a}$`,
        hint: `Factor $${a2} - t = (${a} - \\sqrt{t})(${a} + \\sqrt{t})$ or multiply by the conjugate $${a} + \\sqrt{t}$.`,
        explanation: `$\\frac{(${a} - \\sqrt{t})(${a} + \\sqrt{t})}{${a} - \\sqrt{t}} = ${a} + \\sqrt{t} \\xrightarrow{t\\to ${a2}} ${a} + ${a} = ${2 * a}$.`,
        solutionSteps: [
          {
            label: `Verify $0/0$ at $t = ${a2}$`,
            content: `Substituting $t = ${a2}$ gives $\\frac{${a2} - ${a2}}{${a} - \\sqrt{${a2}}} = \\frac{0}{${a} - ${a}} = \\frac{0}{0}$, an indeterminate form.`,
          },
          {
            label: 'Factor the numerator as a difference of squares',
            content: `Write $t = (\\sqrt{t})^2$ so $${a2} - t = (${a} - \\sqrt{t})(${a} + \\sqrt{t})$. (Equivalently, multiply numerator and denominator by the conjugate $${a} + \\sqrt{t}$.)`,
          },
          {
            label: `Cancel $(${a} - \\sqrt{t})$ and evaluate`,
            content: `For $t \\neq ${a2}$, $\\frac{(${a} - \\sqrt{t})(${a} + \\sqrt{t})}{${a} - \\sqrt{t}} = ${a} + \\sqrt{t}$. Taking $t \\to ${a2}$ yields $${a} + \\sqrt{${a2}} = ${a} + ${a} = ${2 * a}$.`,
          },
        ],
        takeaway: `Treating $a^2 - t$ as $(a - \\sqrt{t})(a + \\sqrt{t})$ lets you cancel directly in one step without expanding conjugate products.`,
      });
    }

    // 4.2 Radical conjugate limits: (sqrt(x + k) - c) / (x - x0) — 6 problems
    const conjCases: [number, number][] = [
      [5, 3], // x0 = 4, sqrt(x+5)-3 / (x-4) -> 1/6
      [7, 4], // x0 = 9 -> 1/8
      [1, 2], // x0 = 3 -> 1/4
      [9, 3], // x0 = 0 -> 1/6
      [16, 5], // x0 = 9 -> 1/10
      [11, 6], // x0 = 25 -> 1/12
    ];
    for (const [k, c] of conjCases) {
      const x0 = c * c - k;
      const shiftStr = fmtShift(x0);
      const denZeroCheck = x0 === 0 ? '$0$' : `$${x0} - ${x0} = 0$`;
      b.num({
        topic,
        sourceRef: 'HH §1.8',
        difficulty: 'Standard',
        prompt: `Evaluate $\\lim_{x\\to ${x0}} \\frac{\\sqrt{x + ${k}} - ${c}}{${shiftStr}}$.`,
        answer: 1 / (2 * c),
        display: `$${fmtFrac(1, 2 * c)}$`,
        hint: `Multiply numerator and denominator by the conjugate $\\sqrt{x + ${k}} + ${c}$.`,
        explanation: `$\\frac{(x+${k}) - ${c * c}}{(${shiftStr})(\\sqrt{x+${k}} + ${c})} = \\frac{1}{\\sqrt{x+${k}} + ${c}} \\to \\frac{1}{${c} + ${c}} = \\frac{1}{${2 * c}}$.`,
        solutionSteps: [
          {
            label: `Verify the $0/0$ form at $x = ${x0}$`,
            content: `Numerator: $\\sqrt{${x0} + ${k}} - ${c} = \\sqrt{${c * c}} - ${c} = ${c} - ${c} = 0$. Denominator: ${denZeroCheck}. Since we get $0/0$, rationalize the numerator.`,
          },
          {
            label: 'Multiply top and bottom by the conjugate',
            content: `Multiply by $\\frac{\\sqrt{x + ${k}} + ${c}}{\\sqrt{x + ${k}} + ${c}}$ using $(A - B)(A + B) = A^2 - B^2$: $\\frac{(x + ${k}) - ${c * c}}{(${shiftStr})(\\sqrt{x + ${k}} + ${c})} = \\frac{${shiftStr}}{(${shiftStr})(\\sqrt{x + ${k}} + ${c})}$.`,
          },
          {
            label: `Cancel $(${shiftStr})$ and substitute $x = ${x0}$`,
            content: `For $x \\neq ${x0}$, cancel $(${shiftStr})$ to leave $\\frac{1}{\\sqrt{x + ${k}} + ${c}}$. Substituting $x = ${x0}$ gives $\\frac{1}{\\sqrt{${c * c}} + ${c}} = \\frac{1}{${c} + ${c}} = ${fmtFrac(1, 2 * c)}$.`,
          },
        ],
        takeaway: `Keep the denominator factored as $(${shiftStr})(\\sqrt{x + ${k}} + ${c})$—never distribute it, or you will hide the canceling factor.`,
      });
    }

    // 4.3 Packet #5(b) family: complex fractions — 8 problems
    const cfCases: [number, number][] = [
      [2, 1],
      [3, 1],
      [4, 1],
      [5, 1],
      [-2, 1],
      [-3, 1],
      [2, 3],
      [4, 5],
    ];
    for (const [a, mult] of cfCases) {
      const ansNum = -mult;
      const ansDen = a * a;
      const aStr = a < 0 ? `(${a})` : `${a}`;
      const absA = Math.abs(a);
      const expr =
        a > 0
          ? `\\frac{\\frac{${mult}}{x} - \\frac{${mult}}{${a}}}{x - ${a}}`
          : `\\frac{\\frac{${mult}}{x} + \\frac{${mult}}{${absA}}}{x + ${absA}}`;
      const steps =
        a > 0
          ? [
              {
                label: `Check direct substitution at $x = ${a}$`,
                content: `Numerator: $\\frac{${mult}}{${a}} - \\frac{${mult}}{${a}} = 0$. Denominator: $${a} - ${a} = 0$. This is $0/0$.`,
              },
              {
                label: `Combine numerator over common denominator $${a}x$`,
                content: `$\\frac{${mult}}{x} - \\frac{${mult}}{${a}} = \\frac{${mult}\\cdot ${a} - ${mult}x}{${a}x} = \\frac{${mult}(${a} - x)}{${a}x}$, so the expression becomes $\\frac{${mult}(${a} - x)}{${a}x(x - ${a})}$.`,
              },
              {
                label: `Factor out $-1$ and cancel $(x - ${a})$`,
                content: `Since $${a} - x = -(x - ${a})$, cancel $(x - ${a})$ for $x \\neq ${a}$ to obtain $\\frac{-${mult}}{${a}x}$.`,
              },
              {
                label: `Substitute $x = ${a}$`,
                content: `$\\lim_{x\\to ${a}} \\frac{-${mult}}{${a}x} = \\frac{-${mult}}{${a}(${a})} = ${fmtFrac(ansNum, ansDen)}$.`,
              },
            ]
          : [
              {
                label: `Check direct substitution at $x = ${a}$`,
                content: `Numerator: $\\frac{${mult}}{${a}} + \\frac{${mult}}{${absA}} = 0$. Denominator: $${a} + ${absA} = 0$. This is $0/0$.`,
              },
              {
                label: `Combine numerator over common denominator $${absA}x$`,
                content: `$\\frac{${mult}}{x} + \\frac{${mult}}{${absA}} = \\frac{${mult}\\cdot ${absA} + ${mult}x}{${absA}x} = \\frac{${mult}(x + ${absA})}{${absA}x}$, so the expression becomes $\\frac{${mult}(x + ${absA})}{${absA}x(x + ${absA})}$.`,
              },
              {
                label: `Cancel $(x + ${absA})$`,
                content: `For $x \\neq ${a}$, cancel the common factor $(x + ${absA})$ to leave $\\frac{${mult}}{${absA}x}$.`,
              },
              {
                label: `Substitute $x = ${a}$`,
                content: `$\\lim_{x\\to ${a}} \\frac{${mult}}{${absA}x} = \\frac{${mult}}{${absA}(${a})} = \\frac{${mult}}{-${a * a}} = ${fmtFrac(ansNum, ansDen)}$.`,
              },
            ];
      b.num({
        topic,
        sourceRef: 'HH §1.8 • Packet #5(b)',
        difficulty: mult > 1 || a < 0 ? 'Standard' : 'Core',
        prompt: `Evaluate $\\lim_{x\\to ${a}} ${expr}$.`,
        answer: ansNum / ansDen,
        display: `$${fmtFrac(ansNum, ansDen)}$`,
        hint: 'Combine the numerator over a common denominator, then cancel the $(x - a)$ factor.',
        explanation: `Clearing fractions gives $\\frac{${mult}(${a} - x)}{${aStr}x(${fmtShift(a)})} = \\frac{-${mult}}{${aStr}x} \\xrightarrow{x\\to ${a}} ${fmtFrac(ansNum, ansDen)}$.`,
        solutionSteps: steps,
        takeaway: `Notice that this limit is the derivative definition of $f(x) = \\frac{${mult}}{x}$ at $x = ${a}$, which gives $f'(${a}) = -\\frac{${mult}}{(${a})^2} = ${fmtFrac(ansNum, ansDen)}$.`,
      });
    }
  }

  // =========================================================================
  // TOPIC 5: One-Sided, Absolute Value & Piecewise Limits (20 problems)
  // =========================================================================
  {
    const topic = 'One-Sided & Piecewise Limits';

    // 5.1 Absolute value one-sided & two-sided (Packet #5e) — 8 problems
    const absCases: [number, number, '+' | '-' | 'both'][] = [
      [2, 1, '+'],
      [2, 1, '-'],
      [2, 1, 'both'],
      [-3, 4, '+'],
      [-3, 4, '-'],
      [5, -2, '+'],
      [5, -2, '-'],
      [-1, 3, 'both'],
    ];
    for (const [a, k, side] of absCases) {
      const shift = fmtShift(a);
      const coef = k === 1 ? '' : k === -1 ? '-' : `${k}`;
      const expr = `\\frac{${coef}|${shift}|}{${shift}}`;
      if (side === 'both') {
        b.mcq({
          topic,
          sourceRef: 'HH §1.8 • Packet #5(e)',
          difficulty: 'Core',
          prompt: `Evaluate the two-sided limit $\\lim_{x\\to ${a}} ${expr}$.`,
          correct: 'Does Not Exist (DNE)',
          distractors: [`$${k}$`, `$${-k}$`, '$0$'],
          hint: `Compare the left-hand limit ($x < ${a}$) and the right-hand limit ($x > ${a}$).`,
          explanation: `For $x > ${a}$, the ratio is $${k}$; for $x < ${a}$, it is $${-k}$. Since $${k} \\neq ${-k}$, the two-sided limit **DNE**.`,
          solutionSteps: [
            {
              label: `Rewrite $|${shift}|$ piecewise around $x = ${a}$`,
              content: `By definition of absolute value, $|${shift}| = ${shift}$ when $x > ${a}$, and $|${shift}| = -(${shift})$ when $x < ${a}$.`,
            },
            {
              label: `Compute the right-hand limit ($x \\to ${a}^+$)`,
              content: `For $x > ${a}$, $\\frac{${coef}|${shift}|}{${shift}} = \\frac{${coef}(${shift})}{${shift}} = ${k}$, so $L^+ = ${k}$.`,
            },
            {
              label: `Compute the left-hand limit ($x \\to ${a}^-$)`,
              content: `For $x < ${a}$, $\\frac{${coef}|${shift}|}{${shift}} = \\frac{${k === 1 ? '-' : `${-k}`}(${shift})}{${shift}} = ${-k}$, so $L^- = ${-k}$.`,
            },
            {
              label: 'Compare one-sided limits',
              content: `Since $L^- = ${-k} \\neq ${k} = L^+$, the two-sided limit **Does Not Exist (DNE)**.`,
            },
          ],
          takeaway: `Any quotient of the form $\\frac{k|x - a|}{x - a}$ ($k \\neq 0$) jumps from $-k$ to $+k$ at $x = a$, so its two-sided limit never exists.`,
        });
      } else {
        const val = side === '+' ? k : -k;
        const simplifiedNum =
          side === '+'
            ? `${k === 1 ? '' : k === -1 ? '-' : `${k}`}(${shift})`
            : `${k === 1 ? '-' : k === -1 ? '' : `${-k}`}(${shift})`;
        b.num({
          topic,
          sourceRef: 'HH §1.8 • Packet #5(e)',
          difficulty: 'Core',
          prompt: `Evaluate the one-sided limit $\\lim_{x\\to ${a}^{${side}}} ${expr}$.`,
          answer: val,
          display: `$${val}$`,
          hint: side === '+' ? `For $x > ${a}$, $|${shift}| = ${shift}$.` : `For $x < ${a}$, $|${shift}| = -(${shift})$.`,
          explanation:
            side === '+'
              ? `As $x \\to ${a}^+$, $|${shift}| = ${shift}$, so the ratio simplifies to $${val}$.`
              : `As $x \\to ${a}^-$, $|${shift}| = -(${shift})$, so the ratio simplifies to $${val}$.`,
          solutionSteps: [
            {
              label: `Determine the sign of $${shift}$ as $x \\to ${a}^{${side}}$`,
              content:
                side === '+'
                  ? `Approaching from the right means $x > ${a}$, so $${shift} > 0$.`
                  : `Approaching from the left means $x < ${a}$, so $${shift} < 0$.`,
            },
            {
              label: 'Drop the absolute value bars accordingly',
              content:
                side === '+'
                  ? `Since $${shift} > 0$, $|${shift}| = ${shift}$.`
                  : `Since $${shift} < 0$, $|${shift}| = -(${shift})$, so $${k === 1 ? '' : `${k} \\cdot `}|${shift}| = ${simplifiedNum}$.`,
            },
            {
              label: `Cancel $(${shift})$ and evaluate`,
              content: `For $x ${side === '+' ? '>' : '<'} ${a}$, $\\frac{${simplifiedNum}}{${shift}} = ${val}$. Therefore, $\\lim_{x\\to ${a}^{${side}}} ${expr} = ${val}$.`,
            },
          ],
          takeaway: 'Never blindly assume $x \\to a^-$ gives a negative answer—multiply the sign flip from the absolute value by any leading coefficient $k$!',
        });
      }
    }

    // 5.2 Piecewise function limits (Packet #6, HH §1.8) — 12 problems
    const pwCases: [number, number, number, number, number, '+' | '-' | 'both'][] = [
      [2, 1, 1, 3, 2, '-'],
      [2, 1, 1, 3, 2, '+'],
      [2, 1, 1, 3, 2, 'both'],
      [3, -2, 1, 0, 1, 'both'], // 3(1)-2=1, 1^2+0=1 -> exists!
      [2, 3, 1, 3, 0, 'both'], // 3 and 3 -> exists!
      [-1, 5, 2, 1, 2, '-'],
      [-1, 5, 2, 1, 2, '+'],
      [-1, 5, 2, 1, 2, 'both'],
      [4, -1, 1, 2, -1, '-'],
      [4, -1, 1, 2, -1, '+'],
      [2, 0, 1, 0, 2, 'both'], // 4 and 4 -> exists!
      [3, 1, 1, -2, 3, 'both'], // 10 vs 7 -> DNE
    ];
    for (const [m, b0, a2, c2, cut, side] of pwCases) {
      const leftExpr = fmtLinear(m, b0);
      const rightExpr = fmtQuad(a2, 0, c2);
      const L = m * cut + b0;
      const R = a2 * cut * cut + c2;
      const fnDef = `f(x) = \\begin{cases} ${leftExpr} & x < ${cut} \\\\ ${rightExpr} & x > ${cut} \\end{cases}`;
      const mStr = m === 1 ? '' : m === -1 ? '-' : `${m}`;
      const leftSub =
        b0 === 0
          ? `${mStr}(${cut}) = ${L}`
          : `${mStr}(${cut}) ${b0 > 0 ? `+ ${b0}` : `- ${Math.abs(b0)}`} = ${m * cut} ${b0 > 0 ? `+ ${b0}` : `- ${Math.abs(b0)}`} = ${L}`;
      const a2Str = a2 === 1 ? '' : `${a2}`;
      const rightSub =
        c2 === 0
          ? `${a2Str}(${cut})^2 = ${R}`
          : `${a2Str}(${cut})^2 ${c2 > 0 ? `+ ${c2}` : `- ${Math.abs(c2)}`} = ${a2 * cut * cut} ${c2 > 0 ? `+ ${c2}` : `- ${Math.abs(c2)}`} = ${R}`;
      if (side === 'both') {
        const exists = L === R;
        b.mcq({
          topic,
          sourceRef: 'HH §1.8 • Packet #6',
          difficulty: 'Standard',
          prompt: `Let $${fnDef}$. Evaluate $\\lim_{x\\to ${cut}} f(x)$.`,
          correct: exists ? `$${L}$` : 'Does Not Exist (DNE)',
          distractors: exists
            ? ['Does Not Exist (DNE)', `$${L + 2}$`, `$${L - 1}$`]
            : [`$${L}$`, `$${R}$`, `$${L + R}$`],
          hint: `Compute both $L^- = \\lim_{x\\to ${cut}^-}(${leftExpr})$ and $L^+ = \\lim_{x\\to ${cut}^+}(${rightExpr})$ and check if they agree.`,
          explanation: `$L^- = ${L}$ and $L^+ = ${R}$. ${exists ? `Since $L^- = L^+ = ${L}$, the two-sided limit equals $${L}$ (even though $f(${cut})$ is omitted!).` : `Since $${L} \\neq ${R}$, the two-sided limit **DNE**.`}`,
          solutionSteps: [
            {
              label: `Evaluate the left-hand limit ($x \\to ${cut}^-$)`,
              content: `For $x < ${cut}$, $f(x) = ${leftExpr}$, so $L^- = \\lim_{x\\to ${cut}^-} (${leftExpr}) = ${leftSub}$.`,
            },
            {
              label: `Evaluate the right-hand limit ($x \\to ${cut}^+$)`,
              content: `For $x > ${cut}$, $f(x) = ${rightExpr}$, so $L^+ = \\lim_{x\\to ${cut}^+} (${rightExpr}) = ${rightSub}$.`,
            },
            {
              label: 'Compare $L^-$ and $L^+$ to conclude',
              content: exists
                ? `Since $L^- = L^+ = ${L}$, the two-sided limit exists and equals $${L}$ (notice that $f(${cut})$ does not need to be defined for the limit to exist).`
                : `Since $L^- = ${L} \\neq ${R} = L^+$, the left and right limits disagree, so $\\lim_{x\\to ${cut}} f(x)$ **Does Not Exist (DNE)**.`,
            },
          ],
          takeaway: exists
            ? `A limit depends only on values near $x = ${cut}$, NOT at $x = ${cut}$—a missing value $f(${cut})$ does not stop the limit from existing.`
            : 'For a two-sided limit to exist at a piecewise boundary, both one-sided limits must be finite and equal.',
        });
      } else {
        const val = side === '-' ? L : R;
        b.num({
          topic,
          sourceRef: 'HH §1.8 • Packet #6',
          difficulty: 'Core',
          prompt: `Let $${fnDef}$. Evaluate $\\lim_{x\\to ${cut}^{${side}}} f(x)$.`,
          answer: val,
          display: `$${val}$`,
          hint: side === '-' ? `Use the left branch $x < ${cut}$.` : `Use the right branch $x > ${cut}$.`,
          explanation:
            side === '-'
              ? `Using the $x < ${cut}$ branch: $${leftExpr}$ at $x = ${cut}$ gives $${L}$.`
              : `Using the $x > ${cut}$ branch: $${rightExpr}$ at $x = ${cut}$ gives $${R}$.`,
          solutionSteps: [
            {
              label: `Select the branch for $x \\to ${cut}^{${side}}$`,
              content:
                side === '-'
                  ? `Approaching from the left means $x < ${cut}$, so use the first branch: $f(x) = ${leftExpr}$.`
                  : `Approaching from the right means $x > ${cut}$, so use the second branch: $f(x) = ${rightExpr}$.`,
            },
            {
              label: `Substitute $x = ${cut}$ into the chosen polynomial`,
              content:
                side === '-'
                  ? `Because $${leftExpr}$ is continuous everywhere, $\\lim_{x\\to ${cut}^-} (${leftExpr}) = ${leftSub}$.`
                  : `Because $${rightExpr}$ is continuous everywhere, $\\lim_{x\\to ${cut}^+} (${rightExpr}) = ${rightSub}$.`,
            },
            {
              label: 'State the one-sided limit',
              content: `Therefore, $\\lim_{x\\to ${cut}^{${side}}} f(x) = ${val}$.`,
            },
          ],
          takeaway: `A one-sided limit as $x \\to ${cut}^{${side}}$ uses ONLY the branch valid for $x ${side === '-' ? '<' : '>'} ${cut}$.`,
        });
      }
    }
  }

  // =========================================================================
  // TOPIC 6: Continuity, Discontinuities & IVT (20 problems)
  // =========================================================================
  {
    const topic = 'Continuity & IVT';

    // 6.1 Solve for k to make piecewise continuous (HH §1.7) — 8 problems
    const contK: [number, number, number, number][] = [
      [2, 3, 1, 2],   // k*x + 3 = x^2 + 2 at x=2 => 2k+3=6 => k=3/2 -> let's pick clean integer k!
      [1, 4, 2, -1],
      [3, -2, 1, 5],
      [2, 1, 3, 3],
      [-2, 5, 1, 1],
      [4, -3, 1, 1],
      [3, 2, 2, -4],
      [-1, 6, 2, 2],
    ];
    for (const [c, b0, a2, c2] of contK) {
      // left: k x + b0, right: a2 x^2 + c2 at x = c (c != 0)
      const rhs = a2 * c * c + c2;
      const kNum = rhs - b0;
      const kVal = kNum / c;
      const b0Str = b0 >= 0 ? `+ ${b0}` : `- ${Math.abs(b0)}`;
      const b0Opp = b0 >= 0 ? `- ${b0}` : `+ ${Math.abs(b0)}`;
      const c2Str = c2 >= 0 ? `+ ${c2}` : `- ${Math.abs(c2)}`;
      const a2Str = a2 === 1 ? '' : `${a2}`;
      const ckTerm = c === 1 ? 'k' : c === -1 ? '-k' : `${c}k`;
      b.num({
        topic,
        sourceRef: 'HH §1.7',
        difficulty: 'Standard',
        prompt: `Find the value of the constant $k$ that makes $f(x) = \\begin{cases} kx ${b0Str} & x \\le ${c} \\\\ ${fmtQuad(a2, 0, c2)} & x > ${c} \\end{cases}$ continuous at $x = ${c}$.`,
        answer: kVal,
        display: `$${fmtFrac(kNum, c)}$`,
        hint: `Set the left-hand limit at $x=${c}$ equal to the right-hand limit at $x=${c}$.`,
        explanation: `Match branches at $x = ${c}$: $k(${c}) ${b0Str} = ${a2}(${c})^2 ${c2Str} = ${rhs} \\implies ${c}k = ${kNum} \\implies k = ${fmtFrac(kNum, c)}$.`,
        solutionSteps: [
          {
            label: `State the continuity requirement at $x = ${c}$`,
            content: `For $f$ to be continuous at $x = ${c}$, we must have $\\lim_{x\\to ${c}^-} f(x) = \\lim_{x\\to ${c}^+} f(x) = f(${c})$.`,
          },
          {
            label: 'Evaluate the left-hand limit and $f(' + c + ')$',
            content: `Using the $x \\le ${c}$ branch: $\\lim_{x\\to ${c}^-} (kx ${b0Str}) = f(${c}) = k(${c}) ${b0Str} = ${ckTerm} ${b0Str}$.`,
          },
          {
            label: 'Evaluate the right-hand limit',
            content: `Using the $x > ${c}$ branch: $\\lim_{x\\to ${c}^+} (${fmtQuad(a2, 0, c2)}) = ${a2Str}(${c})^2 ${c2Str} = ${a2 * c * c} ${c2Str} = ${rhs}$.`,
          },
          {
            label: 'Equate the two sides and solve for $k$',
            content: `$${ckTerm} ${b0Str} = ${rhs} \\implies ${ckTerm} = ${rhs} ${b0Opp} = ${kNum} \\implies k = \\frac{${kNum}}{${c}} = ${fmtFrac(kNum, c)}$.`,
          },
        ],
        takeaway: `On AP piecewise continuity problems, always explicitly write $\\lim_{x\\to c^-} f(x) = \\lim_{x\\to c^+} f(x) = f(c)$ before setting the two formulas equal.`,
      });
    }

    // 6.2 Classify discontinuity & one-sided continuity (Packet #7, HH §1.7) — 6 problems
    const discCases: {
      prompt: string;
      correct: string;
      distractors: string[];
      hint: string;
      exp: string;
      steps: { label: string; content: string }[];
      takeaway: string;
    }[] = [
      {
        prompt: 'At $x = 3$, what type of discontinuity does $f(x) = \\frac{x^2 - 9}{x - 3}$ have?',
        correct: 'Removable discontinuity (hole)',
        distractors: ['Jump discontinuity', 'Infinite discontinuity (vertical asymptote)', 'Continuous at $x = 3$'],
        hint: 'Check if $(x - 3)$ cancels out cleanly.',
        exp: 'Since $\\frac{(x-3)(x+3)}{x-3} = x+3$ for $x\\neq 3$, the limit exists ($6$) while $f(3)$ is undefined — a removable discontinuity.',
        steps: [
          { label: 'Test direct substitution at $x = 3$', content: '$f(3) = \\frac{3^2 - 9}{3 - 3} = \\frac{0}{0}$, so $f(3)$ is undefined and $f$ is discontinuous at $x = 3$.' },
          { label: 'Factor and compute $\\lim_{x\\to 3} f(x)$', content: '$\\frac{x^2 - 9}{x - 3} = \\frac{(x - 3)(x + 3)}{x - 3} = x + 3$ for $x \\neq 3$, so $\\lim_{x\\to 3} f(x) = 3 + 3 = 6$ (finite!).' },
          { label: 'Classify the discontinuity', content: 'Because the two-sided limit exists and is finite ($6$) while $f(3)$ is undefined, $x = 3$ is a **removable discontinuity (hole)**.' },
        ],
        takeaway: 'A $0/0$ factor that cancels completely from the denominator creates a hole (removable discontinuity), not a vertical asymptote.',
      },
      {
        prompt: 'At $x = -2$, what type of discontinuity does $g(x) = \\frac{x + 5}{x + 2}$ have?',
        correct: 'Infinite discontinuity (vertical asymptote)',
        distractors: ['Removable discontinuity (hole)', 'Jump discontinuity', 'Oscillating discontinuity'],
        hint: 'Direct substitution gives $3/0$ (nonzero over zero).',
        exp: 'Nonzero numerator ($3$) over zero denominator produces a vertical asymptote (infinite discontinuity) at $x = -2$.',
        steps: [
          { label: 'Evaluate numerator and denominator at $x = -2$', content: 'Numerator approaches $-2 + 5 = 3 \\neq 0$, while denominator approaches $-2 + 2 = 0$.' },
          { label: 'Analyze the one-sided limits', content: 'As $x \\to -2^+$, $x + 2 \\to 0^+$ so $g(x) \\to +\\infty$; as $x \\to -2^-$, $x + 2 \\to 0^-$ so $g(x) \\to -\\infty$.' },
          { label: 'Classify the discontinuity', content: 'Since the function grows without bound near $x = -2$, $g$ has an **infinite discontinuity (vertical asymptote)** at $x = -2$.' },
        ],
        takeaway: 'Nonzero over zero ($\\frac{c}{0}$, $c \\neq 0$) ALWAYS signals a vertical asymptote (infinite discontinuity).',
      },
      {
        prompt: 'For $f(x) = \\begin{cases} 2x + 1 & x \\le -1 \\\\ 3x & -1 < x < 1 \\\\ 2x - 1 & x \\ge 1 \\end{cases}$, how is $f$ behaving at $x = -1$?',
        correct: 'Jump discontinuity; continuous from the left',
        distractors: [
          'Jump discontinuity; continuous from the right',
          'Removable discontinuity; neither left- nor right-continuous',
          'Continuous at $x = -1$',
        ],
        hint: 'Compare $L^- = -1$, $L^+ = -3$, and $f(-1) = -1$.',
        exp: '$L^- = -1 = f(-1)$ while $L^+ = -3$, so $f$ has a jump discontinuity and is **left-continuous** at $x = -1$.',
        steps: [
          { label: 'Compute the left-hand limit and function value at $x = -1$', content: 'Because $x \\le -1$ uses $2x + 1$, both $L^- = \\lim_{x\\to -1^-}(2x + 1) = 2(-1) + 1 = -1$ and $f(-1) = -1$.' },
          { label: 'Compute the right-hand limit at $x = -1$', content: 'For $-1 < x < 1$, $f(x) = 3x$, so $L^+ = \\lim_{x\\to -1^+}(3x) = 3(-1) = -3$.' },
          { label: 'Classify discontinuity and one-sided continuity', content: 'Since $L^- = -1$ and $L^+ = -3$ are finite but unequal, $f$ has a **jump discontinuity**. Because $L^- = f(-1) = -1$, $f$ is **continuous from the left**.' },
        ],
        takeaway: 'Left-continuous means $\\lim_{x\\to c^-} f(x) = f(c)$; right-continuous means $\\lim_{x\\to c^+} f(x) = f(c)$.',
      },
      {
        prompt: 'For $f(x) = \\begin{cases} 2x + 1 & x \\le -1 \\\\ 3x & -1 < x < 1 \\\\ 2x - 1 & x \\ge 1 \\end{cases}$, how is $f$ behaving at $x = 1$?',
        correct: 'Jump discontinuity; continuous from the right',
        distractors: [
          'Jump discontinuity; continuous from the left',
          'Infinite discontinuity',
          'Continuous at $x = 1$',
        ],
        hint: 'Compare $L^- = 3$, $L^+ = 1$, and $f(1) = 1$.',
        exp: '$L^+ = 1 = f(1)$ while $L^- = 3$, so $f$ has a jump discontinuity and is **right-continuous** at $x = 1$.',
        steps: [
          { label: 'Compute the left-hand limit at $x = 1$', content: 'For $-1 < x < 1$, $f(x) = 3x$, so $L^- = \\lim_{x\\to 1^-}(3x) = 3(1) = 3$.' },
          { label: 'Compute the right-hand limit and function value at $x = 1$', content: 'Because $x \\ge 1$ uses $2x - 1$, both $L^+ = \\lim_{x\\to 1^+}(2x - 1) = 2(1) - 1 = 1$ and $f(1) = 1$.' },
          { label: 'Classify discontinuity and one-sided continuity', content: 'Since $L^- = 3 \\neq 1 = L^+$ (both finite), $f$ has a **jump discontinuity**. Because $L^+ = f(1) = 1$, $f$ is **continuous from the right**.' },
        ],
        takeaway: 'Look at which inequality carries the equals sign ($\\le$ vs $\\ge$) to see which side matches $f(c)$.',
      },
      {
        prompt: 'At $x = 0$, what type of discontinuity does $h(x) = \\frac{|x|}{x}$ have?',
        correct: 'Jump discontinuity',
        distractors: ['Removable discontinuity', 'Infinite discontinuity', 'Continuous everywhere'],
        hint: 'Left limit is $-1$ and right limit is $+1$.',
        exp: 'Both one-sided limits are finite but unequal ($-1 \\neq 1$), which defines a jump discontinuity.',
        steps: [
          { label: 'Compute the left-hand limit as $x \\to 0^-$', content: 'For $x < 0$, $|x| = -x$, so $h(x) = \\frac{-x}{x} = -1$, giving $L^- = -1$.' },
          { label: 'Compute the right-hand limit as $x \\to 0^+$', content: 'For $x > 0$, $|x| = x$, so $h(x) = \\frac{x}{x} = 1$, giving $L^+ = 1$.' },
          { label: 'Classify the discontinuity at $x = 0$', content: 'Both one-sided limits are finite, but $L^- = -1 \\neq 1 = L^+$, so $h$ has a **jump discontinuity** of height $2$ at $x = 0$.' },
        ],
        takeaway: 'Even though $\\frac{|x|}{x}$ gives $0/0$ at $x = 0$, it is NOT a removable discontinuity because the left and right limits disagree.',
      },
      {
        prompt: 'Which three conditions must ALL hold for $f$ to be continuous at $x = c$?',
        correct: '$f(c)$ is defined, $\\lim_{x\\to c} f(x)$ exists, and $\\lim_{x\\to c} f(x) = f(c)$',
        distractors: [
          '$f(c)$ is defined, $f\'(c)$ exists, and $f\'(c) = 0$',
          '$\\lim_{x\\to c^-} f(x)$ exists and $f(c) > 0$',
          '$f(c) = 0$ and $\\lim_{x\\to c} f(x) = 0$',
        ],
        hint: 'Recall the 3-part definition of continuity at a point.',
        exp: 'Continuity at $c$ requires: (1) $f(c)$ exists, (2) $\\lim_{x\\to c} f(x)$ exists, and (3) $\\lim_{x\\to c} f(x) = f(c)$. Differentiability is NOT required.',
        steps: [
          { label: 'Recall Condition 1 (point exists)', content: '$f(c)$ must be defined (no open hole or vertical asymptote at $x = c$).' },
          { label: 'Recall Condition 2 (two-sided limit exists)', content: '$\\lim_{x\\to c} f(x)$ must exist as a finite number, meaning $\\lim_{x\\to c^-} f(x) = \\lim_{x\\to c^+} f(x)$.' },
          { label: 'Recall Condition 3 (limit matches point)', content: '$\\lim_{x\\to c} f(x) = f(c)$ so the curve passes through the point rather than jumping over a displaced dot. Note: $f\'(c)$ is NOT needed (e.g. $|x|$ is continuous at $0$).' },
        ],
        takeaway: 'Memorize the 3-part checklist verbatim—AP FRQs award points for explicitly verifying all three parts.',
      },
    ];
    for (const dc of discCases) {
      b.mcq({
        topic,
        sourceRef: 'HH §1.7 • Packet #7',
        difficulty: 'Core',
        prompt: dc.prompt,
        correct: dc.correct,
        distractors: dc.distractors,
        hint: dc.hint,
        explanation: dc.exp,
        solutionSteps: dc.steps,
        takeaway: dc.takeaway,
      });
    }

    // 6.3 IVT problems (HH §1.7) — 6 problems
    const ivtCases: {
      p: string;
      c: string;
      d: string[];
      h: string;
      e: string;
      diff: 'Core' | 'Standard' | 'Challenge';
      steps: { label: string; content: string }[];
      takeaway: string;
    }[] = [
      {
        p: 'Let $f(x) = x^3 + x - 5$. By the Intermediate Value Theorem, on which interval is $f$ guaranteed to have a root ($f(c) = 0$)?',
        c: '$[1, 2]$',
        d: ['$[0, 1]$', '$[2, 3]$', '$[-2, -1]$'],
        h: 'Evaluate $f$ at the endpoints and look for a sign change.',
        e: '$f$ is a polynomial (continuous everywhere). $f(1) = -3 < 0$ and $f(2) = 5 > 0$, so by IVT there is a root in $(1, 2)$.',
        diff: 'Core',
        steps: [
          { label: 'Verify the IVT continuity hypothesis', content: '$f(x) = x^3 + x - 5$ is a polynomial, so it is continuous on every closed interval $[a, b]$.' },
          { label: 'Evaluate $f$ at the endpoints of $[1, 2]$', content: '$f(1) = 1^3 + 1 - 5 = -3 < 0$ and $f(2) = 2^3 + 2 - 5 = 8 + 2 - 5 = 5 > 0$.' },
          { label: 'Apply the Intermediate Value Theorem', content: 'Because $f(1) < 0 < f(2)$ and $f$ is continuous on $[1, 2]$, IVT guarantees at least one $c \\in (1, 2)$ with $f(c) = 0$.' },
        ],
        takeaway: 'To justify a root by IVT, always state BOTH: (1) $f$ is continuous on $[a, b]$, and (2) $0$ lies strictly between $f(a)$ and $f(b)$.',
      },
      {
        p: 'A continuous function $g$ satisfies $g(0) = -4$, $g(2) = 3$, and $g(5) = -1$. What is the MINIMUM number of solutions to $g(x) = 0$ on $[0, 5]$ guaranteed by IVT?',
        c: '$2$',
        d: ['$0$', '$1$', '$3$'],
        h: 'Count the sign changes across consecutive known points.',
        e: '$g$ changes sign on $(0, 2)$ (from $-4$ to $3$) and again on $(2, 5)$ (from $3$ to $-1$), guaranteeing at least $2$ zeros.',
        diff: 'Standard',
        steps: [
          { label: 'Check the first subinterval $[0, 2]$', content: 'Since $g$ is continuous on $[0, 2]$ with $g(0) = -4 < 0 < 3 = g(2)$, IVT guarantees at least one root $c_1 \\in (0, 2)$.' },
          { label: 'Check the second subinterval $[2, 5]$', content: 'Since $g$ is continuous on $[2, 5]$ with $g(2) = 3 > 0 > -1 = g(5)$, IVT guarantees at least one root $c_2 \\in (2, 5)$.' },
          { label: 'Combine the disjoint intervals', content: 'Because $(0, 2)$ and $(2, 5)$ do not overlap, $c_1 \\neq c_2$, guaranteeing at least $2$ distinct solutions to $g(x) = 0$ on $[0, 5]$.' },
        ],
        takeaway: 'Each sign change between consecutive table values guarantees at least one zero in that open subinterval.',
      },
      {
        p: 'Suppose $h(x) = \\frac{1}{x - 1}$ on $[0, 2]$. Notice $h(0) = -1 < 0$ and $h(2) = 1 > 0$, yet $h(x) = 0$ has NO solution. Why does this NOT contradict IVT?',
        c: '$h$ is not continuous on $[0, 2]$ (discontinuous at $x = 1$)',
        d: [
          '$h$ is not differentiable at $x = 0$',
          'IVT only applies to polynomials',
          'IVT requires $h(0) > 0$',
        ],
        h: 'Check the hypothesis of the Intermediate Value Theorem on $[0, 2]$.',
        e: 'IVT requires continuity on the entire closed interval $[a, b]$. Here $h$ has a vertical asymptote at $x = 1 \\in [0, 2]$.',
        diff: 'Standard',
        steps: [
          { label: 'State the hypotheses of IVT', content: 'IVT requires $h$ to be continuous at EVERY point of the closed interval $[0, 2]$.' },
          { label: 'Check for discontinuities of $h(x) = \\frac{1}{x - 1}$ on $[0, 2]$', content: 'The denominator $x - 1 = 0$ at $x = 1 \\in [0, 2]$, where $h$ has an infinite discontinuity (vertical asymptote).' },
          { label: 'Conclude why IVT does not apply', content: 'Because the continuity hypothesis fails inside $[0, 2]$, the graph can jump across $y = 0$ at the asymptote without ever hitting $0$.' },
        ],
        takeaway: 'NEVER skip checking continuity on the ENTIRE closed interval $[a, b]$—a single asymptote or jump inside $(a, b)$ breaks IVT.',
      },
      {
        p: 'Let $f(x) = \\cos x - x$. On which interval does IVT guarantee a solution to $\\cos x = x$?',
        c: '$[0, \\pi/2]$',
        d: ['$[\\pi/2, \\pi]$', '$[\\pi, 2\\pi]$', '$[-\\pi, -\\pi/2]$'],
        h: 'Check the signs of $f(0)$ and $f(\\pi/2)$.',
        e: '$f(0) = 1 > 0$ and $f(\\pi/2) = -\\pi/2 < 0$. Since $f$ is continuous, IVT guarantees a root in $(0, \\pi/2)$.',
        diff: 'Standard',
        steps: [
          { label: 'Rewrite $\\cos x = x$ as a root problem', content: 'A solution to $\\cos x = x$ is a zero of $f(x) = \\cos x - x$, which is continuous everywhere.' },
          { label: 'Evaluate $f$ at $x = 0$ and $x = \\pi/2$', content: '$f(0) = \\cos(0) - 0 = 1 > 0$, while $f(\\pi/2) = \\cos(\\pi/2) - \\frac{\\pi}{2} = 0 - \\frac{\\pi}{2} \\approx -1.571 < 0$.' },
          { label: 'Apply IVT on $[0, \\pi/2]$', content: 'Since $f(\\pi/2) < 0 < f(0)$ and $f$ is continuous on $[0, \\pi/2]$, IVT guarantees some $c \\in (0, \\pi/2)$ where $f(c) = 0$, i.e., $\\cos c = c$.' },
        ],
        takeaway: 'To show $g(x) = h(x)$ has a solution via IVT, define $f(x) = g(x) - h(x)$ and find a sign change.',
      },
      {
        p: 'A continuous function $f$ has $f(1) = 4$ and $f(5) = 12$. Which statement is GUARANTEED by IVT?',
        c: 'There is some $c \\in (1, 5)$ such that $f(c) = 9$',
        d: [
          'There is some $c \\in (1, 5)$ such that $f\'(c) = 2$',
          'There is some $c \\in (1, 5)$ such that $f(c) = 0$',
          '$f(3) = 8$',
        ],
        h: 'IVT guarantees outputs ($y$-values) between $f(a)$ and $f(b)$, NOT slopes or exact midpoint values.',
        e: 'Since $4 < 9 < 12$ and $f$ is continuous on $[1, 5]$, IVT guarantees some $c \\in (1,5)$ with $f(c) = 9$. (Note: $f\'(c)=2$ would require MVT and differentiability.)',
        diff: 'Challenge',
        steps: [
          { label: 'Identify the guaranteed output range from IVT', content: 'Because $f$ is continuous on $[1, 5]$ with $f(1) = 4$ and $f(5) = 12$, IVT guarantees every target output $k$ satisfying $4 < k < 12$ is attained at some $c \\in (1, 5)$.' },
          { label: 'Check the valid target value', content: 'Since $4 < 9 < 12$, there MUST exist $c \\in (1, 5)$ with $f(c) = 9$.' },
          { label: 'Eliminate the classic AP distractors', content: '$f\'(c) = 2$ requires the Mean Value Theorem (and differentiability, which is NOT given); $0$ is outside $[4, 12]$; and $f(3) = 8$ assumes $f$ is linear.' },
        ],
        takeaway: 'IVT = intermediate **values** ($f(c) = k$, needs continuity only). MVT = intermediate **slopes** ($f\'(c) = \\frac{f(b)-f(a)}{b-a}$, also needs differentiability).',
      },
      {
        p: 'If $f(x) = e^x - 4x$, evaluate $f(0)$ and $f(1)$ to decide whether IVT guarantees a root on $[0, 1]$.',
        c: 'Yes, because $f(0) = 1 > 0$ and $f(1) = e - 4 < 0$',
        d: [
          'No, because both $f(0)$ and $f(1)$ are positive',
          'No, because $e^x$ is not continuous at $0$',
          'Yes, because $f(0) = 0$',
        ],
        h: 'Remember $e \\approx 2.718$, so compare $e - 4$ with $0$.',
        e: '$f(0) = 1 > 0$ and $f(1) = e - 4 \\approx -1.282 < 0$. Since $f$ is continuous on $[0,1]$, IVT guarantees a root in $(0,1)$.',
        diff: 'Standard',
        steps: [
          { label: 'Confirm continuity on $[0, 1]$', content: 'Both $e^x$ and $4x$ are continuous everywhere, so $f(x) = e^x - 4x$ is continuous on $[0, 1]$.' },
          { label: 'Evaluate $f(0)$ and $f(1)$', content: '$f(0) = e^0 - 4(0) = 1 > 0$, and $f(1) = e^1 - 4(1) = e - 4 \\approx 2.718 - 4 = -1.282 < 0$.' },
          { label: 'Apply IVT', content: 'Since $f(1) < 0 < f(0)$, IVT guarantees at least one $c \\in (0, 1)$ such that $f(c) = 0$.' },
        ],
        takeaway: 'Know $e \\approx 2.718$ (between $2$ and $3$) so you can determine signs of expressions like $e - 4 < 0$ without a calculator.',
      },
    ];
    for (const ic of ivtCases) {
      b.mcq({
        topic,
        sourceRef: 'HH §1.7',
        difficulty: ic.diff,
        prompt: ic.p,
        correct: ic.c,
        distractors: ic.d,
        hint: ic.h,
        explanation: ic.e,
        solutionSteps: ic.steps,
        takeaway: ic.takeaway,
      });
    }
  }

  // =========================================================================
  // TOPIC 7: Limits at Infinity & Growth Dominance (20 problems)
  // =========================================================================
  {
    const topic = 'Limits at Infinity & Dominance';

    // 7.1 Rational functions at infinity (Packet #24a, HH §1.6, §1.8) — 8 problems
    const ratInf: {
      num: string;
      den: string;
      ans: number;
      disp: string;
      exp: string;
      steps: { label: string; content: string }[];
      takeaway: string;
    }[] = [
      {
        num: '3x^2 - 5x + 1',
        den: '6x^2 + 2x - 7',
        ans: 0.5,
        disp: '$\\frac{1}{2}$',
        exp: 'Equal degree ($2$): ratio of leading coefficients $\\frac{3}{6} = \\frac{1}{2}$.',
        steps: [
          { label: 'Identify the highest power of $x$', content: 'Both numerator ($3x^2 - 5x + 1$) and denominator ($6x^2 + 2x - 7$) have degree $2$.' },
          { label: 'Divide numerator and denominator by $x^2$', content: '$\\frac{3 - \\frac{5}{x} + \\frac{1}{x^2}}{6 + \\frac{2}{x} - \\frac{7}{x^2}}$.' },
          { label: 'Take the limit as $x \\to \\infty$', content: 'Every term of the form $\\frac{c}{x^p} \\to 0$, leaving $\\frac{3 - 0 + 0}{6 + 0 - 0} = \\frac{3}{6} = \\frac{1}{2}$.' },
        ],
        takeaway: 'When numerator and denominator have equal degree, the limit at $\\pm\\infty$ is simply the ratio of leading coefficients.',
      },
      {
        num: '4x^3 + x - 2',
        den: '2x^3 - 9x^2 + 5',
        ans: 2,
        disp: '$2$',
        exp: 'Equal degree ($3$): ratio of leading coefficients $\\frac{4}{2} = 2$.',
        steps: [
          { label: 'Identify the highest power of $x$', content: 'Both numerator and denominator are degree-$3$ polynomials, with leading terms $4x^3$ and $2x^3$.' },
          { label: 'Divide numerator and denominator by $x^3$', content: '$\\frac{4 + \\frac{1}{x^2} - \\frac{2}{x^3}}{2 - \\frac{9}{x} + \\frac{5}{x^3}}$.' },
          { label: 'Evaluate as $x \\to \\infty$', content: 'All lower-order reciprocal terms vanish, giving $\\frac{4}{2} = 2$.' },
        ],
        takeaway: 'Ignore lower-degree terms (like $-9x^2$) as $x \\to \\infty$—only the dominant $x^3$ terms control the ratio.',
      },
      {
        num: 'x^4 - x^2 + 1',
        den: 'x^5 + x^3 - x',
        ans: 0,
        disp: '$0$',
        exp: 'Denominator degree ($5$) $>$ numerator degree ($4$), so the limit is $0$.',
        steps: [
          { label: 'Compare degrees of numerator and denominator', content: 'Numerator has degree $4$ (leading term $x^4$), while denominator has degree $5$ (leading term $x^5$).' },
          { label: 'Divide top and bottom by the denominator\'s highest power $x^5$', content: '$\\frac{\\frac{1}{x} - \\frac{1}{x^3} + \\frac{1}{x^5}}{1 + \\frac{1}{x^2} - \\frac{1}{x^4}}$.' },
          { label: 'Evaluate as $x \\to \\infty$', content: 'The numerator approaches $0 - 0 + 0 = 0$ and the denominator approaches $1 + 0 - 0 = 1$, so the limit is $\\frac{0}{1} = 0$.' },
        ],
        takeaway: 'Whenever the denominator has strictly larger degree than the numerator, the rational function approaches $0$ as $x \\to \\pm\\infty$ (horizontal asymptote $y = 0$).',
      },
      {
        num: '7x^2 + 9',
        den: 'x^3 - 4x',
        ans: 0,
        disp: '$0$',
        exp: 'Denominator degree ($3$) $>$ numerator degree ($2$), so the limit is $0$.',
        steps: [
          { label: 'Compare degrees', content: 'Numerator has degree $2$ ($7x^2$) and denominator has degree $3$ ($x^3$).' },
          { label: 'Divide top and bottom by $x^3$', content: '$\\frac{\\frac{7}{x} + \\frac{9}{x^3}}{1 - \\frac{4}{x^2}}$.' },
          { label: 'Evaluate as $x \\to \\infty$', content: 'As $x \\to \\infty$, this approaches $\\frac{0 + 0}{1 - 0} = 0$.' },
        ],
        takeaway: 'Denominator grows faster ($x^3 \\gg x^2$), driving the fraction to $0$.',
      },
      {
        num: '-5x^4 + 3x',
        den: '2x^4 + x^2 - 1',
        ans: -2.5,
        disp: '$-\\frac{5}{2}$',
        exp: 'Equal degree ($4$): ratio of leading coefficients $-\\frac{5}{2}$.',
        steps: [
          { label: 'Identify leading terms', content: 'Both numerator and denominator have degree $4$, with leading terms $-5x^4$ and $2x^4$.' },
          { label: 'Divide top and bottom by $x^4$', content: '$\\frac{-5 + \\frac{3}{x^3}}{2 + \\frac{1}{x^2} - \\frac{1}{x^4}}$.' },
          { label: 'Evaluate as $x \\to \\infty$', content: 'All $\\frac{c}{x^p}$ terms approach $0$, leaving $\\frac{-5}{2} = -\\frac{5}{2}$.' },
        ],
        takeaway: 'Keep track of negative leading coefficients—they determine the sign of the horizontal asymptote.',
      },
      {
        num: '(2x - 1)(3x + 4)',
        den: '5x^2 + 2x',
        ans: 1.2,
        disp: '$\\frac{6}{5}$',
        exp: 'Leading term of numerator is $6x^2$; leading term of denominator is $5x^2$, giving $\\frac{6}{5}$.',
        steps: [
          { label: 'Expand the numerator to find its leading term', content: '$(2x - 1)(3x + 4) = 6x^2 + 8x - 3x - 4 = 6x^2 + 5x - 4$, which has degree $2$ and leading term $6x^2$.' },
          { label: 'Divide numerator and denominator by $x^2$', content: '$\\frac{6 + \\frac{5}{x} - \\frac{4}{x^2}}{5 + \\frac{2}{x}}$.' },
          { label: 'Evaluate as $x \\to \\infty$', content: 'Letting $x \\to \\infty$ kills the $\\frac{1}{x}$ and $\\frac{1}{x^2}$ terms, giving $\\frac{6}{5}$.' },
        ],
        takeaway: 'For factored polynomials, you only need the product of the leading terms ($2x \\cdot 3x = 6x^2$) to read off the limit at infinity.',
      },
      {
        num: '8x - 3',
        den: '4x + 11',
        ans: 2,
        disp: '$2$',
        exp: 'Equal degree ($1$): ratio of leading coefficients $\\frac{8}{4} = 2$.',
        steps: [
          { label: 'Identify degrees', content: 'Both numerator ($8x - 3$) and denominator ($4x + 11$) are linear (degree $1$).' },
          { label: 'Divide numerator and denominator by $x$', content: '$\\frac{8 - \\frac{3}{x}}{4 + \\frac{11}{x}}$.' },
          { label: 'Take the limit as $x \\to \\infty$', content: 'Since $\\frac{3}{x} \\to 0$ and $\\frac{11}{x} \\to 0$, the limit is $\\frac{8}{4} = 2$.' },
        ],
        takeaway: 'Constant shifts ($-3$, $+11$) become negligible compared to $x$ as $x \\to \\infty$.',
      },
      {
        num: '9x^3 - 2x^2',
        den: '-3x^3 + 7',
        ans: -3,
        disp: '$-3$',
        exp: 'Equal degree ($3$): ratio of leading coefficients $\\frac{9}{-3} = -3$.',
        steps: [
          { label: 'Identify leading terms', content: 'Numerator has leading term $9x^3$ and denominator has leading term $-3x^3$ (both degree $3$).' },
          { label: 'Divide numerator and denominator by $x^3$', content: '$\\frac{9 - \\frac{2}{x}}{-3 + \\frac{7}{x^3}}$.' },
          { label: 'Evaluate as $x \\to \\infty$', content: 'As $x \\to \\infty$, this approaches $\\frac{9}{-3} = -3$.' },
        ],
        takeaway: 'Watch the minus sign on the leading term $-3x^3$ in the denominator.',
      },
    ];
    for (const rc of ratInf) {
      b.num({
        topic,
        sourceRef: 'HH §1.6, §1.8 • Packet #24(a)',
        difficulty: 'Core',
        prompt: `Evaluate $\\lim_{x\\to\\infty} \\frac{${rc.num}}{${rc.den}}$.`,
        answer: rc.ans,
        display: rc.disp,
        hint: 'Compare the highest powers (degrees) of $x$ in numerator and denominator.',
        explanation: rc.exp,
        solutionSteps: rc.steps,
        takeaway: rc.takeaway,
      });
    }

    // 7.2 Negative/Positive infinity radical trap (Packet #24b) — 6 problems
    const radInf: [number, number, number, number, '+' | '-'][] = [
      [1, 4, 4, 1, '-'], // Packet #24(b) exact: -1/4
      [9, 2, 3, -5, '-'], // -3/3 = -1
      [4, -3, 5, 2, '-'], // -2/5
      [16, 7, 2, 1, '+'], // +4/2 = 2
      [25, 1, 10, -3, '-'], // -5/10 = -1/2
      [4, 9, 6, -1, '+'], // +2/6 = 1/3
    ];
    for (const [a2, bx, c, d, dir] of radInf) {
      const a = Math.sqrt(a2);
      const sign = dir === '-' ? -1 : 1;
      const ans = (sign * a) / c;
      const radInner = `${a2 === 1 ? '' : a2}x^2 ${bx >= 0 ? `+ ${bx}x` : `- ${Math.abs(bx)}x`}`;
      const bxFrac = bx >= 0 ? `+ \\frac{${bx}}{x}` : `- \\frac{${Math.abs(bx)}}{x}`;
      const dFrac = d >= 0 ? `+ \\frac{${d}}{x}` : `- \\frac{${Math.abs(d)}}{x}`;
      const infLatex = dir === '-' ? '-\\infty' : '\\infty';
      const signStr = dir === '-' ? '-' : '';
      b.num({
        topic,
        sourceRef: 'HH §1.8 • Packet #24(b)',
        difficulty: 'Challenge',
        prompt: `Evaluate $\\lim_{x\\to ${infLatex}} \\frac{\\sqrt{${radInner}}}{${fmtLinear(c, d)}}$.`,
        answer: ans,
        display: `$${fmtFrac(sign * a, c)}$`,
        hint:
          dir === '-'
            ? 'Careful! For $x < 0$, $\\sqrt{x^2} = |x| = -x$, which introduces a minus sign!'
            : 'For $x > 0$, $\\sqrt{x^2} = x$. Divide top and bottom by $x$.',
        explanation:
          dir === '-'
            ? `For $x < 0$, $\\sqrt{${radInner}} = |x|\\sqrt{${a2} + ${bx}/x} = -x\\sqrt{${a2} + ${bx}/x}$. Dividing by $x$ gives $\\frac{-${a}}{${c}} = ${fmtFrac(sign * a, c)}$.`
            : `For $x > 0$, dividing numerator and denominator by $x$ gives $\\frac{\\sqrt{${a2} + ${bx}/x}}{${c} + ${d}/x} \\to \\frac{${a}}{${c}} = ${fmtFrac(sign * a, c)}$.`,
        solutionSteps: [
          {
            label: 'Factor $x^2$ out from inside the square root',
            content: `$\\sqrt{${radInner}} = \\sqrt{x^2\\left(${a2} ${bxFrac}\\right)} = |x|\\sqrt{${a2} ${bxFrac}}$.`,
          },
          {
            label: dir === '-' ? 'Use $|x| = -x$ because $x \\to -\\infty$' : 'Use $|x| = x$ because $x \\to +\\infty$',
            content:
              dir === '-'
                ? `Since $x \\to -\\infty$, we have $x < 0$, so $|x| = -x$. Thus the numerator is $-x\\sqrt{${a2} ${bxFrac}}$ (note the crucial minus sign!).`
                : `Since $x \\to +\\infty$, we have $x > 0$, so $|x| = x$. Thus the numerator is $x\\sqrt{${a2} ${bxFrac}}$.`,
          },
          {
            label: 'Divide numerator and denominator by $x$',
            content: `$\\frac{${signStr}x\\sqrt{${a2} ${bxFrac}}}{x\\left(${c} ${dFrac}\\right)} = \\frac{${signStr}\\sqrt{${a2} ${bxFrac}}}{${c} ${dFrac}}$.`,
          },
          {
            label: `Take the limit as $x \\to ${infLatex}$`,
            content: `As $x \\to ${infLatex}$, both $\\frac{${bx}}{x} \\to 0$ and $\\frac{${d}}{x} \\to 0$, leaving $\\frac{${signStr}\\sqrt{${a2}}}{${c}} = \\frac{${sign * a}}{${c}} = ${fmtFrac(sign * a, c)}$.`,
          },
        ],
        takeaway:
          dir === '-'
            ? 'Always write $\\sqrt{x^2} = |x|$ first! As $x \\to -\\infty$, $|x| = -x$ flips the sign—this is one of the highest-yield AP horizontal-asymptote traps.'
            : 'For $x \\to +\\infty$, $\\sqrt{x^2} = |x| = +x$, so the sign stays positive (unlike $x \\to -\\infty$, where $|x| = -x$).',
      });
    }

    // 7.3 Exponential / Log dominance & Horizontal Asymptotes (HH §4.7) — 6 problems
    const domCases: {
      p: string;
      c: string;
      d: string[];
      h: string;
      e: string;
      steps: { label: string; content: string }[];
      takeaway: string;
    }[] = [
      {
        p: 'Evaluate $\\lim_{x\\to\\infty} \\frac{x^{100}}{e^{0.01x}}$.',
        c: '$0$',
        d: ['$\\infty$', '$100$', '$0.01$'],
        h: 'Compare exponential growth vs. polynomial (power) growth as $x\\to\\infty$.',
        e: 'Any growing exponential $e^{kx}$ ($k>0$) eventually dominates any power $x^n$, so the ratio approaches $0$.',
        steps: [
          { label: 'Identify the indeterminate form', content: 'As $x \\to \\infty$, both $x^{100} \\to \\infty$ and $e^{0.01x} \\to \\infty$, giving $\\infty/\\infty$.' },
          { label: 'Apply growth dominance (or repeated L\'Hôpital)', content: 'Differentiating $100$ times turns the numerator into the constant $100!$, while the denominator remains exponential: $(0.01)^{100} e^{0.01x} \\to \\infty$.' },
          { label: 'Evaluate the limit', content: 'A constant divided by a quantity growing to $\\infty$ approaches $0$.' },
        ],
        takeaway: 'Any exponential $e^{kx}$ ($k > 0$) eventually beats any power $x^n$—no matter how small $k$ is or how huge $n$ is.',
      },
      {
        p: 'Evaluate $\\lim_{x\\to\\infty} \\frac{\\ln(x)}{x^{0.1}}$.',
        c: '$0$',
        d: ['$\\infty$', '$10$', '$1$'],
        h: 'Compare logarithmic growth vs. any positive power $x^p$ ($p > 0$).',
        e: 'Every positive power $x^p$ ($p>0$) dominates $\\ln x$ as $x\\to\\infty$ (confirmable via one step of L\'Hôpital: $\\frac{1/x}{0.1 x^{-0.9}} = \\frac{10}{x^{0.1}} \\to 0$).',
        steps: [
          { label: 'Verify the $\\infty/\\infty$ form', content: 'As $x \\to \\infty$, both $\\ln x \\to \\infty$ and $x^{0.1} \\to \\infty$, so L\'Hôpital\'s Rule applies.' },
          { label: 'Differentiate numerator and denominator', content: '$\\lim_{x\\to\\infty} \\frac{\\frac{d}{dx}[\\ln x]}{\\frac{d}{dx}[x^{0.1}]} = \\lim_{x\\to\\infty} \\frac{1/x}{0.1 x^{-0.9}} = \\lim_{x\\to\\infty} \\frac{x^{-1}}{0.1 x^{-0.9}}$.' },
          { label: 'Simplify exponents and evaluate', content: '$\\frac{x^{-1}}{0.1 x^{-0.9}} = \\frac{10}{x^{0.1}} \\xrightarrow{x\\to\\infty} 0$.' },
        ],
        takeaway: 'Logarithms grow slower than EVERY positive power $x^p$ ($p > 0$), even tiny fractional powers like $x^{0.1}$.',
      },
      {
        p: 'Evaluate $\\lim_{x\\to -\\infty} \\frac{3e^x + 8}{5e^x + 2}$.',
        c: '$4$',
        d: ['$\\frac{3}{5}$', '$0$', '$\\infty$'],
        h: 'What happens to $e^x$ as $x \\to -\\infty$?',
        e: 'As $x \\to -\\infty$, $e^x \\to 0$, leaving $\\frac{0 + 8}{0 + 2} = 4$.',
        steps: [
          { label: 'Determine the behavior of $e^x$ as $x \\to -\\infty$', content: 'Recall that $e^x = \\frac{1}{e^{|x|}} \\to 0$ as $x \\to -\\infty$ (unlike $x \\to +\\infty$, where $e^x \\to \\infty$).' },
          { label: 'Substitute $\\lim_{x\\to -\\infty} e^x = 0$ directly', content: 'Because the denominator approaches $5(0) + 2 = 2 \\neq 0$, this is NOT indeterminate: $\\frac{3(0) + 8}{5(0) + 2}$.' },
          { label: 'Simplify', content: '$\\frac{8}{2} = 4$.' },
        ],
        takeaway: 'Always check whether the limit is $x \\to +\\infty$ or $x \\to -\\infty$ with $e^x$: as $x \\to -\\infty$, $e^x$ vanishes to $0$!',
      },
      {
        p: 'Evaluate $\\lim_{x\\to +\\infty} \\frac{3e^x + 8}{5e^x + 2}$.',
        c: '$\\frac{3}{5}$',
        d: ['$4$', '$0$', '$\\infty$'],
        h: 'Divide numerator and denominator by $e^x$.',
        e: 'Dividing top and bottom by $e^x$ gives $\\frac{3 + 8e^{-x}}{5 + 2e^{-x}} \\to \\frac{3}{5}$.',
        steps: [
          { label: 'Recognize the $\\infty/\\infty$ form as $x \\to +\\infty$', content: 'As $x \\to +\\infty$, $e^x \\to \\infty$, so both numerator and denominator grow without bound.' },
          { label: 'Divide numerator and denominator by the dominant term $e^x$', content: '$\\frac{3e^x + 8}{5e^x + 2} \\cdot \\frac{e^{-x}}{e^{-x}} = \\frac{3 + 8e^{-x}}{5 + 2e^{-x}}$.' },
          { label: 'Take the limit as $x \\to +\\infty$', content: 'Since $e^{-x} \\to 0$, the expression approaches $\\frac{3 + 0}{5 + 0} = \\frac{3}{5}$.' },
        ],
        takeaway: 'As $x \\to +\\infty$, $e^x$ dominates constants, so the ratio approaches the ratio of coefficients of $e^x$.',
      },
      {
        p: 'How many distinct horizontal asymptotes does $f(x) = \\frac{4e^x - 1}{2e^x + 5}$ have?',
        c: '$2$ ($y = 2$ and $y = -\\frac{1}{5}$)',
        d: ['$1$ ($y = 2$ only)', '$0$ (none)', '$2$ ($y = 2$ and $y = 0$)'],
        h: 'Check BOTH $x \\to +\\infty$ and $x \\to -\\infty$!',
        e: 'As $x\\to\\infty$, $f(x)\\to \\frac{4}{2} = 2$. As $x\\to -\\infty$, $e^x\\to 0$, so $f(x)\\to -\\frac{1}{5}$. Two horizontal asymptotes!',
        steps: [
          { label: 'Compute the right-end limit ($x \\to +\\infty$)', content: 'Divide top and bottom by $e^x$: $\\lim_{x\\to\\infty} \\frac{4 - e^{-x}}{2 + 5e^{-x}} = \\frac{4}{2} = 2$, giving the horizontal asymptote $y = 2$.' },
          { label: 'Compute the left-end limit ($x \\to -\\infty$)', content: 'Since $e^x \\to 0$ as $x \\to -\\infty$, $\\lim_{x\\to -\\infty} \\frac{4e^x - 1}{2e^x + 5} = \\frac{0 - 1}{0 + 5} = -\\frac{1}{5}$, giving a second horizontal asymptote $y = -\\frac{1}{5}$.' },
          { label: 'Count distinct horizontal asymptotes', content: 'Because $2 \\neq -\\frac{1}{5}$, $f(x)$ has **$2$ distinct horizontal asymptotes**: $y = 2$ and $y = -\\frac{1}{5}$.' },
        ],
        takeaway: 'Unlike rational functions (at most $1$ HA), functions with $e^x$, $\\arctan x$, or $\\sqrt{x^2 + c}$ can have **$2$ different horizontal asymptotes**—always check BOTH $\\pm\\infty$!',
      },
      {
        p: 'Rank the following functions from SLOWEST to FASTEST growth as $x \\to \\infty$: $f(x) = x^4$, $g(x) = (\\ln x)^{10}$, $h(x) = 2^x$.',
        c: '$(\\ln x)^{10} \\ll x^4 \\ll 2^x$',
        d: ['$x^4 \\ll (\\ln x)^{10} \\ll 2^x$', '$(\\ln x)^{10} \\ll 2^x \\ll x^4$', '$2^x \\ll x^4 \\ll (\\ln x)^{10}$'],
        h: 'Recall the dominance hierarchy: Logs $\\ll$ Powers $\\ll$ Exponentials.',
        e: 'Logarithmic powers grow slower than any positive power of $x$, which in turn grows slower than any exponential $b^x$ ($b>1$).',
        steps: [
          { label: 'Classify each function family', content: '$g(x) = (\\ln x)^{10}$ is logarithmic-power, $f(x) = x^4$ is a polynomial power, and $h(x) = 2^x = e^{(\\ln 2)x}$ is exponential with base $2 > 1$.' },
          { label: 'Compare $(\\ln x)^{10}$ vs. $x^4$', content: '$\\frac{(\\ln x)^{10}}{x^4} = \\left(\\frac{\\ln x}{x^{0.4}}\\right)^{10} \\to 0^{10} = 0$, so $(\\ln x)^{10} \\ll x^4$.' },
          { label: 'Compare $x^4$ vs. $2^x$', content: 'Every exponential $b^x$ ($b > 1$) dominates every power $x^n$, so $\\frac{x^4}{2^x} \\to 0$, giving $x^4 \\ll 2^x$. Combining both: $(\\ln x)^{10} \\ll x^4 \\ll 2^x$.' },
        ],
        takeaway: 'Remember the universal hierarchy as $x \\to \\infty$: $(\\ln x)^a \\ll x^b \\ll c^x$ for any $a > 0$, $b > 0$, $c > 1$.',
      },
    ];
    for (const dc of domCases) {
      b.mcq({
        topic,
        sourceRef: 'HH §4.7',
        difficulty: 'Standard',
        prompt: dc.p,
        correct: dc.c,
        distractors: dc.d,
        hint: dc.h,
        explanation: dc.e,
        solutionSteps: dc.steps,
        takeaway: dc.takeaway,
      });
    }
  }

  // =========================================================================
  // TOPIC 8: L'Hôpital's Rule & Squeeze Theorem (22 problems)
  // =========================================================================
  {
    const topic = "L'Hôpital & Squeeze Theorem";

    // 8.1 Trig 0/0 L'Hôpital — 6 problems
    const trigLH: {
      expr: string;
      ans: number;
      disp: string;
      exp: string;
      steps: { label: string; content: string }[];
      takeaway: string;
    }[] = [
      {
        expr: '\\frac{\\sin(5x)}{2x}',
        ans: 2.5,
        disp: '$\\frac{5}{2}$',
        exp: 'Form $0/0$: $\\lim_{x\\to 0}\\frac{5\\cos(5x)}{2} = \\frac{5}{2}$.',
        steps: [
          { label: 'Verify the $0/0$ indeterminate form', content: 'As $x \\to 0$, $\\sin(5\\cdot 0) = 0$ and $2(0) = 0$. Since both approach $0$, L\'Hôpital\'s Rule applies.' },
          { label: 'Differentiate numerator and denominator separately', content: '$\\frac{d}{dx}[\\sin(5x)] = 5\\cos(5x)$ (by the Chain Rule) and $\\frac{d}{dx}[2x] = 2$.' },
          { label: 'Evaluate the resulting limit at $x = 0$', content: '$\\lim_{x\\to 0} \\frac{5\\cos(5x)}{2} = \\frac{5\\cos(0)}{2} = \\frac{5(1)}{2} = \\frac{5}{2}$.' },
        ],
        takeaway: 'With L\'Hôpital\'s Rule, differentiate top and bottom SEPARATELY (never use the Quotient Rule), and don\'t forget the Chain Rule factor $5$.',
      },
      {
        expr: '\\frac{\\tan(6x)}{3x}',
        ans: 2,
        disp: '$2$',
        exp: 'Form $0/0$: $\\lim_{x\\to 0}\\frac{6\\sec^2(6x)}{3} = 2$.',
        steps: [
          { label: 'Verify the $0/0$ indeterminate form', content: 'At $x = 0$, $\\tan(0) = 0$ and $3(0) = 0$, giving $0/0$, so L\'Hôpital\'s Rule applies.' },
          { label: 'Differentiate numerator and denominator separately', content: '$\\frac{d}{dx}[\\tan(6x)] = 6\\sec^2(6x)$ and $\\frac{d}{dx}[3x] = 3$.' },
          { label: 'Evaluate at $x = 0$', content: '$\\lim_{x\\to 0} \\frac{6\\sec^2(6x)}{3} = \\frac{6\\sec^2(0)}{3} = \\frac{6(1)^2}{3} = 2$.' },
        ],
        takeaway: 'Recall $\\sec(0) = \\frac{1}{\\cos(0)} = 1$, and for small $u$, $\\tan(u) \\approx u$ gives a fast sanity check: $\\frac{6x}{3x} = 2$.',
      },
      {
        expr: '\\frac{\\sin(4x)}{\\sin(7x)}',
        ans: 4 / 7,
        disp: '$\\frac{4}{7}$',
        exp: 'Form $0/0$: $\\lim_{x\\to 0}\\frac{4\\cos(4x)}{7\\cos(7x)} = \\frac{4}{7}$.',
        steps: [
          { label: 'Verify the $0/0$ indeterminate form', content: 'As $x \\to 0$, both $\\sin(4x) \\to 0$ and $\\sin(7x) \\to 0$, confirming $0/0$.' },
          { label: 'Apply L\'Hôpital\'s Rule with the Chain Rule', content: '$\\frac{d}{dx}[\\sin(4x)] = 4\\cos(4x)$ and $\\frac{d}{dx}[\\sin(7x)] = 7\\cos(7x)$.' },
          { label: 'Evaluate at $x = 0$', content: '$\\lim_{x\\to 0} \\frac{4\\cos(4x)}{7\\cos(7x)} = \\frac{4\\cos(0)}{7\\cos(0)} = \\frac{4(1)}{7(1)} = \\frac{4}{7}$.' },
        ],
        takeaway: 'Standard shortcut: $\\lim_{x\\to 0} \\frac{\\sin(ax)}{\\sin(bx)} = \\frac{a}{b}$ for all $b \\neq 0$.',
      },
      {
        expr: '\\frac{1 - \\cos(2x)}{x^2}',
        ans: 2,
        disp: '$2$',
        exp: 'Apply L\'Hôpital twice: $\\frac{2\\sin(2x)}{2x} \\to \\frac{4\\cos(2x)}{2} = 2$.',
        steps: [
          { label: 'Verify $0/0$ and apply L\'Hôpital (Round 1)', content: 'At $x = 0$, $\\frac{1 - \\cos(0)}{0^2} = \\frac{0}{0}$. Differentiating top and bottom gives $\\lim_{x\\to 0} \\frac{2\\sin(2x)}{2x}$.' },
          { label: 'Re-verify $0/0$ and apply L\'Hôpital (Round 2)', content: 'At $x = 0$, $\\frac{2\\sin(0)}{2(0)} = \\frac{0}{0}$ is STILL indeterminate, so apply L\'Hôpital again: $\\lim_{x\\to 0} \\frac{4\\cos(2x)}{2}$.' },
          { label: 'Evaluate at $x = 0$', content: '$\\frac{4\\cos(0)}{2} = \\frac{4(1)}{2} = 2$.' },
        ],
        takeaway: 'Always re-check that the result is still $0/0$ before applying L\'Hôpital a second time—stop as soon as direct substitution works!',
      },
      {
        expr: '\\frac{1 - \\cos(3x)}{x^2}',
        ans: 4.5,
        disp: '$\\frac{9}{2}$',
        exp: 'Apply L\'Hôpital twice: $\\frac{3\\sin(3x)}{2x} \\to \\frac{9\\cos(3x)}{2} = \\frac{9}{2}$.',
        steps: [
          { label: 'Verify $0/0$ and apply L\'Hôpital (Round 1)', content: 'At $x = 0$, $\\frac{1 - \\cos(0)}{0^2} = \\frac{0}{0}$. Differentiating top and bottom yields $\\lim_{x\\to 0} \\frac{3\\sin(3x)}{2x}$.' },
          { label: 'Re-verify $0/0$ and apply L\'Hôpital (Round 2)', content: 'Since $\\frac{3\\sin(0)}{2(0)} = \\frac{0}{0}$, differentiate top and bottom once more: $\\lim_{x\\to 0} \\frac{9\\cos(3x)}{2}$.' },
          { label: 'Evaluate at $x = 0$', content: '$\\frac{9\\cos(0)}{2} = \\frac{9(1)}{2} = \\frac{9}{2}$.' },
        ],
        takeaway: 'Pattern check: $\\lim_{x\\to 0} \\frac{1 - \\cos(kx)}{x^2} = \\frac{k^2}{2}$ (here $k = 3$ gives $\\frac{9}{2}$).',
      },
      {
        expr: '\\frac{\\sin(3x) - 3x}{x^3}',
        ans: -4.5,
        disp: '$-\\frac{9}{2}$',
        exp: 'Apply L\'Hôpital 3 times: $\\frac{3\\cos(3x)-3}{3x^2} \\to \\frac{-9\\sin(3x)}{6x} \\to \\frac{-27\\cos(3x)}{6} = -\\frac{9}{2}$.',
        steps: [
          { label: 'Verify $0/0$ and apply L\'Hôpital (Round 1)', content: 'At $x = 0$, $\\frac{\\sin(0) - 0}{0^3} = \\frac{0}{0}$. Differentiate top and bottom: $\\lim_{x\\to 0} \\frac{3\\cos(3x) - 3}{3x^2}$.' },
          { label: 'Re-verify $0/0$ and apply L\'Hôpital (Round 2)', content: 'At $x = 0$, $\\frac{3(1) - 3}{0} = \\frac{0}{0}$. Differentiate again: $\\lim_{x\\to 0} \\frac{-9\\sin(3x)}{6x}$.' },
          { label: 'Re-verify $0/0$ and apply L\'Hôpital (Round 3)', content: 'At $x = 0$, $\\frac{0}{0}$ persists. Differentiate a third time: $\\lim_{x\\to 0} \\frac{-27\\cos(3x)}{6}$.' },
          { label: 'Evaluate and reduce', content: '$\\frac{-27\\cos(0)}{6} = \\frac{-27}{6} = -\\frac{9}{2}$.' },
        ],
        takeaway: 'Every derivative of $\\sin(3x)$ pulls out another factor of $3$ (giving $3^3 = 27$), and $\\frac{d}{dx}[\\cos(3x)] = -3\\sin(3x)$ supplies the minus sign.',
      },
    ];
    for (const tl of trigLH) {
      b.num({
        topic,
        sourceRef: 'HH §4.7',
        difficulty: tl.expr.includes('x^3') ? 'Challenge' : 'Standard',
        prompt: `Evaluate $\\lim_{x\\to 0} ${tl.expr}$ using L'Hôpital's Rule.`,
        answer: tl.ans,
        display: tl.disp,
        hint: 'Verify the $0/0$ indeterminate form first, then differentiate numerator and denominator separately.',
        explanation: tl.exp,
        solutionSteps: tl.steps,
        takeaway: tl.takeaway,
      });
    }

    // 8.2 Exp & Log 0/0 L'Hôpital — 6 problems
    const expLH: {
      pt: string;
      expr: string;
      ans: number;
      disp: string;
      exp: string;
      steps: { label: string; content: string }[];
      takeaway: string;
    }[] = [
      {
        pt: '0',
        expr: '\\frac{e^{4x} - 1}{2x}',
        ans: 2,
        disp: '$2$',
        exp: 'Form $0/0$: $\\lim_{x\\to 0}\\frac{4e^{4x}}{2} = 2$.',
        steps: [
          { label: 'Verify the $0/0$ indeterminate form', content: 'At $x = 0$, $e^0 - 1 = 1 - 1 = 0$ and $2(0) = 0$, confirming $0/0$.' },
          { label: 'Differentiate numerator and denominator separately', content: '$\\frac{d}{dx}[e^{4x} - 1] = 4e^{4x}$ and $\\frac{d}{dx}[2x] = 2$.' },
          { label: 'Evaluate at $x = 0$', content: '$\\lim_{x\\to 0} \\frac{4e^{4x}}{2} = \\frac{4e^0}{2} = \\frac{4(1)}{2} = 2$.' },
        ],
        takeaway: 'Remember $\\frac{d}{dx}[e^{kx}] = ke^{kx}$ and $e^0 = 1$.',
      },
      {
        pt: '0',
        expr: '\\frac{\\ln(1 + 5x)}{3x}',
        ans: 5 / 3,
        disp: '$\\frac{5}{3}$',
        exp: 'Form $0/0$: $\\lim_{x\\to 0}\\frac{5/(1+5x)}{3} = \\frac{5}{3}$.',
        steps: [
          { label: 'Verify the $0/0$ indeterminate form', content: 'At $x = 0$, $\\ln(1 + 0) = \\ln(1) = 0$ and $3(0) = 0$, giving $0/0$.' },
          { label: 'Differentiate numerator and denominator separately', content: 'By the Chain Rule, $\\frac{d}{dx}[\\ln(1 + 5x)] = \\frac{5}{1 + 5x}$, while $\\frac{d}{dx}[3x] = 3$.' },
          { label: 'Evaluate at $x = 0$', content: '$\\lim_{x\\to 0} \\frac{5/(1 + 5x)}{3} = \\frac{5/(1 + 0)}{3} = \\frac{5}{3}$.' },
        ],
        takeaway: 'For $\\frac{d}{dx}[\\ln(u)] = \\frac{u\'}{u}$, never drop the Chain Rule factor $u\' = 5$.',
      },
      {
        pt: '1',
        expr: '\\frac{\\ln x}{x - 1}',
        ans: 1,
        disp: '$1$',
        exp: 'Form $0/0$: $\\lim_{x\\to 1}\\frac{1/x}{1} = 1$.',
        steps: [
          { label: 'Verify the $0/0$ form at $x = 1$', content: 'At $x = 1$, $\\ln(1) = 0$ and $1 - 1 = 0$, so L\'Hôpital\'s Rule applies.' },
          { label: 'Differentiate numerator and denominator', content: '$\\frac{d}{dx}[\\ln x] = \\frac{1}{x}$ and $\\frac{d}{dx}[x - 1] = 1$.' },
          { label: 'Substitute $x = 1$', content: '$\\lim_{x\\to 1} \\frac{1/x}{1} = \\frac{1/1}{1} = 1$.' },
        ],
        takeaway: 'This limit is also the derivative definition of $f(x) = \\ln x$ at $x = 1$: $f\'(1) = \\frac{1}{1} = 1$.',
      },
      {
        pt: '1',
        expr: '\\frac{x^3 - 1}{\\ln x}',
        ans: 3,
        disp: '$3$',
        exp: 'Form $0/0$: $\\lim_{x\\to 1}\\frac{3x^2}{1/x} = 3$.',
        steps: [
          { label: 'Verify the $0/0$ form at $x = 1$', content: 'At $x = 1$, $1^3 - 1 = 0$ and $\\ln(1) = 0$, confirming $0/0$.' },
          { label: 'Apply L\'Hôpital\'s Rule', content: '$\\frac{d}{dx}[x^3 - 1] = 3x^2$ and $\\frac{d}{dx}[\\ln x] = \\frac{1}{x}$, giving $\\lim_{x\\to 1} \\frac{3x^2}{1/x}$.' },
          { label: 'Simplify and substitute $x = 1$', content: '$\\lim_{x\\to 1} 3x^3 = 3(1)^3 = 3$.' },
        ],
        takeaway: 'Dividing by $1/x$ multiplies by $x$, turning $\\frac{3x^2}{1/x}$ cleanly into $3x^3$.',
      },
      {
        pt: '0',
        expr: '\\frac{e^{2x} - 1 - 2x}{x^2}',
        ans: 2,
        disp: '$2$',
        exp: 'Apply L\'Hôpital twice: $\\frac{2e^{2x} - 2}{2x} \\to \\frac{4e^{2x}}{2} = 2$.',
        steps: [
          { label: 'Verify $0/0$ and apply L\'Hôpital (Round 1)', content: 'At $x = 0$, $\\frac{e^0 - 1 - 0}{0^2} = \\frac{0}{0}$. Differentiate top and bottom: $\\lim_{x\\to 0} \\frac{2e^{2x} - 2}{2x}$.' },
          { label: 'Re-verify $0/0$ and apply L\'Hôpital (Round 2)', content: 'At $x = 0$, $\\frac{2(1) - 2}{0} = \\frac{0}{0}$ is still indeterminate. Differentiate again: $\\lim_{x\\to 0} \\frac{4e^{2x}}{2}$.' },
          { label: 'Evaluate at $x = 0$', content: '$\\frac{4e^0}{2} = \\frac{4(1)}{2} = 2$.' },
        ],
        takeaway: 'When the denominator is $x^2$, expect two rounds of L\'Hôpital\'s Rule (confirming $0/0$ before each round).',
      },
      {
        pt: '0',
        expr: '\\frac{e^{3x} - e^x}{x}',
        ans: 2,
        disp: '$2$',
        exp: 'Form $0/0$: $\\lim_{x\\to 0}\\frac{3e^{3x} - e^x}{1} = 3 - 1 = 2$.',
        steps: [
          { label: 'Verify the $0/0$ form at $x = 0$', content: 'At $x = 0$, $e^0 - e^0 = 1 - 1 = 0$ and the denominator is $0$, so L\'Hôpital applies.' },
          { label: 'Differentiate numerator and denominator separately', content: '$\\frac{d}{dx}[e^{3x} - e^x] = 3e^{3x} - e^x$ and $\\frac{d}{dx}[x] = 1$.' },
          { label: 'Evaluate at $x = 0$', content: '$\\lim_{x\\to 0} (3e^{3x} - e^x) = 3e^0 - e^0 = 3(1) - 1 = 2$.' },
        ],
        takeaway: 'Notice $e^{3x} - e^x = e^x(e^{2x} - 1)$, which gives a fast check: $\\lim_{x\\to 0} e^x \\cdot \\frac{e^{2x} - 1}{x} = 1 \\cdot 2 = 2$.',
      },
    ];
    for (const el of expLH) {
      b.num({
        topic,
        sourceRef: 'HH §4.7',
        difficulty: 'Standard',
        prompt: `Evaluate $\\lim_{x\\to ${el.pt}} ${el.expr}$.`,
        answer: el.ans,
        display: el.disp,
        hint: 'Check that both numerator and denominator approach $0$, then apply L\'Hôpital\'s Rule.',
        explanation: el.exp,
        solutionSteps: el.steps,
        takeaway: el.takeaway,
      });
    }

    // 8.3 Packet #24(c) family: sin(kx)/(x^2 - pi^2) — 4 problems
    const piLH: [number, number][] = [
      [1, 1], // Packet #24c: -1/(2pi)
      [2, 1], // 2cos(2pi)/(2pi) = 1/pi
      [3, 1], // 3cos(3pi)/(2pi) = -3/(2pi)
      [1, 2], // cos(pi)/(4pi) = -1/(4pi)
    ];
    for (const [k, m] of piLH) {
      const sign = k % 2 === 1 ? -1 : 1;
      const ans = (sign * k) / (2 * m * Math.PI);
      const fracCoeff = fmtFrac(sign * k, 2 * m);
      const disp =
        sign * k === -1
          ? `$-\\frac{1}{${2 * m}\\pi}$`
          : fracCoeff.includes('\\frac')
            ? `$${fracCoeff.replace(/\\frac\{(\d+)\}\{(\d+)\}/, '\\frac{$1}{$2\\pi}')}$`
            : `$\\frac{${sign * k}}{${2 * m}\\pi}$`;
      const dispBare = disp.replace(/^\$|\$$/g, '');
      const kx = k === 1 ? 'x' : `${k}x`;
      const kpi = k === 1 ? '\\pi' : `${k}\\pi`;
      const kCoef = k === 1 ? '' : `${k}`;
      const mCoef = m === 1 ? '' : `${m}`;
      b.num({
        topic,
        sourceRef: 'HH §4.7 • Packet #24(c)',
        difficulty: 'Challenge',
        prompt: `Evaluate $\\lim_{x\\to \\pi} \\frac{\\sin(${kx})}{${mCoef}(x^2 - \\pi^2)}$.`,
        answer: ans,
        display: disp,
        tolerance: 0.01,
        unitHint: 'You can enter expressions like -1/(2*pi)',
        hint: 'Verify $0/0$ at $x=\\pi$, then differentiate numerator and denominator separately.',
        explanation: `Form $0/0$. By L'Hôpital's Rule: $\\lim_{x\\to\\pi}\\frac{${kCoef}\\cos(${kx})}{${2 * m}x} = \\frac{${sign * k}}{${2 * m}\\pi} \\approx ${fmtDec(ans, 4)}$.`,
        solutionSteps: [
          {
            label: 'Verify the $0/0$ indeterminate form at $x = \\pi$',
            content: `Numerator: $\\sin(${kpi}) = 0$. Denominator: $${mCoef}(\\pi^2 - \\pi^2) = 0$. Since both limits are $0$, L'Hôpital's Rule applies.`,
          },
          {
            label: 'Differentiate numerator and denominator separately',
            content: `$\\frac{d}{dx}[\\sin(${kx})] = ${kCoef}\\cos(${kx})$ and $\\frac{d}{dx}[${mCoef}(x^2 - \\pi^2)] = ${2 * m}x$ (remember $\\pi^2$ is a constant, so its derivative is $0$!).`,
          },
          {
            label: 'Substitute $x = \\pi$ and simplify',
            content: `$\\lim_{x\\to\\pi} \\frac{${kCoef}\\cos(${kx})}{${2 * m}x} = \\frac{${k === 1 ? '' : `${k}\\cdot `}\\cos(${kpi})}{${2 * m}\\pi} = \\frac{${k === 1 ? `${sign}` : `${k}(${sign})`}}{${2 * m}\\pi} = ${dispBare} \\approx ${fmtDec(ans, 4)}$.`,
          },
        ],
        takeaway: `Two frequent exam traps here: (1) $\\pi^2$ is a constant so $\\frac{d}{dx}[\\pi^2] = 0$, NOT $2\\pi$, and (2) $\\cos(k\\pi) = (-1)^k$ alternates between $-1$ (odd $k$) and $+1$ (even $k$).`,
      });
    }

    // 8.4 Squeeze Theorem & Non-0/0 L'Hôpital Traps (Packet #24d, HH §1.8, §4.7) — 6 problems
    const sqzCases: {
      p: string;
      c: string;
      d: string[];
      h: string;
      e: string;
      steps: { label: string; content: string }[];
      takeaway: string;
    }[] = [
      {
        p: 'Evaluate $\\lim_{x\\to\\infty} e^{-x}\\sin(5x)$.',
        c: '$0$ (by the Squeeze Theorem)',
        d: ['Does Not Exist (oscillates)', '$1$', '$5$'],
        h: 'Use $-1 \\le \\sin(5x) \\le 1$ and multiply by $e^{-x} > 0$.',
        e: 'Since $-e^{-x} \\le e^{-x}\\sin(5x) \\le e^{-x}$ and both outer bounds approach $0$ as $x\\to\\infty$, the Squeeze Theorem gives $0$.',
        steps: [
          { label: 'Bound the oscillating trig factor', content: 'For all real $x$, $-1 \\le \\sin(5x) \\le 1$.' },
          { label: 'Multiply by the positive factor $e^{-x} > 0$', content: 'Because $e^{-x} > 0$ for all $x$, the inequalities stay in the same direction: $-e^{-x} \\le e^{-x}\\sin(5x) \\le e^{-x}$.' },
          { label: 'Take limits of both outer functions as $x \\to \\infty$', content: '$\\lim_{x\\to\\infty}(-e^{-x}) = 0$ and $\\lim_{x\\to\\infty}(e^{-x}) = 0$. By the Squeeze Theorem, $\\lim_{x\\to\\infty} e^{-x}\\sin(5x) = 0$.' },
        ],
        takeaway: 'Any bounded oscillating factor ($\\sin$, $\\cos$) multiplied by a factor that goes to $0$ has limit $0$ by the Squeeze Theorem.',
      },
      {
        p: 'Evaluate $\\lim_{x\\to 0} x^2 \\cos\\left(\\frac{1}{x}\\right)$.',
        c: '$0$ (by the Squeeze Theorem)',
        d: ['$1$', 'Does Not Exist (oscillates)', '$\\infty$'],
        h: 'Bound $\\cos(1/x)$ between $-1$ and $1$, then multiply by $x^2 \\ge 0$.',
        e: '$-x^2 \\le x^2\\cos(1/x) \\le x^2$. As $x\\to 0$, both $-x^2$ and $x^2$ approach $0$, so the limit is $0$.',
        steps: [
          { label: 'Bound the oscillating factor for $x \\neq 0$', content: 'Although $\\cos(1/x)$ oscillates infinitely fast near $0$, it always satisfies $-1 \\le \\cos\\left(\\frac{1}{x}\\right) \\le 1$.' },
          { label: 'Multiply through by $x^2 > 0$ (for $x \\neq 0$)', content: '$-x^2 \\le x^2\\cos\\left(\\frac{1}{x}\\right) \\le x^2$.' },
          { label: 'Apply the Squeeze Theorem as $x \\to 0$', content: 'Since $\\lim_{x\\to 0}(-x^2) = 0$ and $\\lim_{x\\to 0}(x^2) = 0$, the trapped middle function must also satisfy $\\lim_{x\\to 0} x^2\\cos\\left(\\frac{1}{x}\\right) = 0$.' },
        ],
        takeaway: 'Product Limit Law does NOT apply here because $\\lim_{x\\to 0}\\cos(1/x)$ does not exist—you MUST use the Squeeze Theorem.',
      },
      {
        p: 'Suppose $4x - 9 \\le f(x) \\le x^2 - 4x + 7$ for all $x$. What is $\\lim_{x\\to 4} f(x)$?',
        c: '$7$',
        d: ['$4$', '$0$', 'Cannot be determined without knowing $f(x)$'],
        h: 'Evaluate both the lower and upper bounding functions at $x = 4$.',
        e: 'At $x = 4$: $4(4) - 9 = 7$ and $4^2 - 4(4) + 7 = 7$. By the Squeeze Theorem, $\\lim_{x\\to 4} f(x) = 7$.',
        steps: [
          { label: 'Evaluate the limit of the lower bound as $x \\to 4$', content: '$\\lim_{x\\to 4}(4x - 9) = 4(4) - 9 = 16 - 9 = 7$.' },
          { label: 'Evaluate the limit of the upper bound as $x \\to 4$', content: '$\\lim_{x\\to 4}(x^2 - 4x + 7) = 4^2 - 4(4) + 7 = 16 - 16 + 7 = 7$.' },
          { label: 'Apply the Squeeze Theorem', content: 'Because $4x - 9 \\le f(x) \\le x^2 - 4x + 7$ and both outer bounds approach $7$, the Squeeze Theorem forces $\\lim_{x\\to 4} f(x) = 7$.' },
        ],
        takeaway: 'You do not need an explicit formula for $f(x)$ when two bounding functions meet at the same limit value.',
      },
      {
        p: 'A student applies L\'Hôpital\'s Rule to $\\lim_{x\\to 0} \\frac{\\cos x}{x + 1}$ and gets $\\lim_{x\\to 0} \\frac{-\\sin x}{1} = 0$. What is the TRUE limit?',
        c: '$1$ (L\'Hôpital does NOT apply because it is not $0/0$ or $\\infty/\\infty$)',
        d: ['$0$ (the student was right)', '$-1$', 'DNE'],
        h: 'ALWAYS check direct substitution before using L\'Hôpital\'s Rule!',
        e: 'Direct substitution gives $\\frac{\\cos 0}{0 + 1} = \\frac{1}{1} = 1$. It was NEVER indeterminate, so L\'Hôpital\'s Rule is invalid here!',
        steps: [
          { label: 'Check direct substitution at $x = 0$', content: 'Numerator approaches $\\cos(0) = 1$ and denominator approaches $0 + 1 = 1$.' },
          { label: 'Check whether L\'Hôpital\'s Rule is allowed', content: 'Because $\\frac{1}{1}$ is NOT an indeterminate form ($0/0$ or $\\pm\\infty/\\infty$), L\'Hôpital\'s Rule is **illegal** here and produces a bogus answer ($0$).' },
          { label: 'State the true limit', content: 'By direct substitution, $\\lim_{x\\to 0} \\frac{\\cos x}{x + 1} = \\frac{1}{1} = 1$.' },
        ],
        takeaway: 'Golden rule of L\'Hôpital: NEVER differentiate until you have verified $0/0$ or $\\pm\\infty/\\infty$—AP graders also deduct points if you don\'t state the separate numerator and denominator limits.',
      },
      {
        p: 'Evaluate $\\lim_{x\\to\\infty} \\frac{3 + \\sin x}{x}$.',
        c: '$0$',
        d: ['$3$', 'Does Not Exist', '$1$'],
        h: 'Since $-1 \\le \\sin x \\le 1$, bound the numerator between $2$ and $4$.',
        e: '$\\frac{2}{x} \\le \\frac{3 + \\sin x}{x} \\le \\frac{4}{x}$. Both bounds approach $0$ as $x\\to\\infty$, so the limit is $0$.',
        steps: [
          { label: 'Bound the numerator $3 + \\sin x$', content: 'Since $-1 \\le \\sin x \\le 1$, adding $3$ to all parts gives $2 \\le 3 + \\sin x \\le 4$.' },
          { label: 'Divide by $x > 0$ (as $x \\to \\infty$)', content: 'For $x > 0$, $\\frac{2}{x} \\le \\frac{3 + \\sin x}{x} \\le \\frac{4}{x}$.' },
          { label: 'Apply the Squeeze Theorem', content: 'Since $\\lim_{x\\to\\infty}\\frac{2}{x} = 0$ and $\\lim_{x\\to\\infty}\\frac{4}{x} = 0$, the Squeeze Theorem gives $\\lim_{x\\to\\infty}\\frac{3 + \\sin x}{x} = 0$.' },
        ],
        takeaway: 'A bounded numerator divided by a denominator going to $\\infty$ always approaches $0$.',
      },
      {
        p: 'Evaluate $\\lim_{x\\to 0^+} x \\ln x$ by rewriting it as $\\lim_{x\\to 0^+} \\frac{\\ln x}{1/x}$.',
        c: '$0$',
        d: ['$-\\infty$', '$-1$', '$1$'],
        h: 'The rewritten form is $-\\infty / \\infty$, so apply L\'Hôpital\'s Rule.',
        e: '$\\lim_{x\\to 0^+}\\frac{1/x}{-1/x^2} = \\lim_{x\\to 0^+}(-x) = 0$.',
        steps: [
          { label: 'Identify the indeterminate form after rewriting', content: 'Originally $x \\ln x$ has form $0 \\cdot (-\\infty)$. Rewritten as $\\frac{\\ln x}{1/x}$, as $x \\to 0^+$ we have $\\ln x \\to -\\infty$ and $\\frac{1}{x} \\to +\\infty$, which is $-\\infty/\\infty$—ready for L\'Hôpital!' },
          { label: 'Differentiate numerator and denominator separately', content: '$\\frac{d}{dx}[\\ln x] = \\frac{1}{x}$ and $\\frac{d}{dx}[x^{-1}] = -x^{-2} = -\\frac{1}{x^2}$.' },
          { label: 'Simplify the algebraic fraction before taking the limit', content: '$\\lim_{x\\to 0^+} \\frac{1/x}{-1/x^2} = \\lim_{x\\to 0^+} \\left(\\frac{1}{x} \\cdot (-x^2)\\right) = \\lim_{x\\to 0^+} (-x) = 0$.' },
        ],
        takeaway: 'For $0 \\cdot \\infty$ products with $\\ln x$, ALWAYS move the power of $x$ to the denominator (keep $\\ln x$ on top) so differentiating eliminates $\\ln x$ cleanly.',
      },
    ];
    for (const sc of sqzCases) {
      b.mcq({
        topic,
        sourceRef: 'HH §1.8, §4.7 • Packet #24(d)',
        difficulty: 'Standard',
        prompt: sc.p,
        correct: sc.c,
        distractors: sc.d,
        hint: sc.h,
        explanation: sc.e,
        solutionSteps: sc.steps,
        takeaway: sc.takeaway,
      });
    }
  }

  return b.build();
}
