import type { PracticeBankProblem, SolutionStep } from '../../types/study';
import { BankBuilder, fmtDec, fmtFrac } from './helpers';

export function buildModule6Bank(): PracticeBankProblem[] {
  const b = new BankBuilder('module-6', 'm6-b');

  // =========================================================================
  // TOPIC 1: Left & Right Riemann Sums from Tables (18 problems)
  // =========================================================================
  {
    const topic = 'Tabular Riemann Sums';

    // 1.1 Packet #29 uniform velocity table + fresh uniform tables (HH §5.1, §5.2) — 12 problems
    const uniformTables: {
      dt: number;
      t: number[];
      v: number[];
      unit: string;
      ctx: string;
      ref: string;
    }[] = [
      {
        dt: 0.5,
        t: [0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0],
        v: [0, 6.2, 10.8, 14.9, 18.1, 19.4, 20.2],
        unit: 'ft',
        ctx: 'runner speed $v(t)$ (ft/s)',
        ref: 'HH §5.1 • Packet #29',
      },
      {
        dt: 2,
        t: [0, 2, 4, 6, 8],
        v: [10, 14, 20, 24, 30],
        unit: 'm',
        ctx: 'car velocity $v(t)$ (m/s)',
        ref: 'HH §5.1',
      },
      {
        dt: 1,
        t: [0, 1, 2, 3, 4],
        v: [25, 21, 16, 10, 3],
        unit: 'm',
        ctx: 'braking car velocity $v(t)$ (m/s)',
        ref: 'HH §5.1',
      },
      {
        dt: 3,
        t: [0, 3, 6, 9, 12],
        v: [4, 7, 11, 14, 18],
        unit: 'gal',
        ctx: 'water inflow rate $r(t)$ (gal/min)',
        ref: 'HH §5.1, §5.2',
      },
    ];

    for (const tab of uniformTables) {
      const tableObj = {
        headers: ['$t$', ...tab.t.map(String)],
        rows: [['Rate', ...tab.v.map(String)]],
      };
      const leftVals = tab.v.slice(0, -1);
      const rightVals = tab.v.slice(1);
      const leftHeightSum = leftVals.reduce((s, x) => s + x, 0);
      const rightHeightSum = rightVals.reduce((s, x) => s + x, 0);
      const leftSum = tab.dt * leftHeightSum;
      const rightSum = tab.dt * rightHeightSum;
      const trapSum = (leftSum + rightSum) / 2;
      const nSub = tab.t.length - 1;
      const tStart = tab.t[0];
      const tEnd = tab.t[tab.t.length - 1];
      const isIncreasing = tab.v.every((val, i) => i === 0 || val >= tab.v[i - 1]);
      const isDecreasing = tab.v.every((val, i) => i === 0 || val <= tab.v[i - 1]);
      const monoNoteLeft = isIncreasing
        ? 'Because the tabulated rate is increasing, each left rectangle sits beneath the curve, making $L$ an underestimate.'
        : isDecreasing
          ? 'Because the tabulated rate is decreasing, each left rectangle extends above the curve, making $L$ an overestimate.'
          : 'Check whether the rate increases or decreases to judge over- vs. underestimation.';
      const monoNoteRight = isIncreasing
        ? 'Because the tabulated rate is increasing, each right rectangle extends above the curve, making $R$ an overestimate.'
        : isDecreasing
          ? 'Because the tabulated rate is decreasing, each right rectangle sits beneath the curve, making $R$ an underestimate.'
          : 'Check whether the rate increases or decreases to judge over- vs. underestimation.';
      const trapPairTerms: string[] = [];
      const trapPairVals: string[] = [];
      for (let i = 0; i < nSub; i++) {
        const area = 0.5 * (tab.v[i] + tab.v[i + 1]) * tab.dt;
        trapPairTerms.push(`\\frac{${tab.v[i]} + ${tab.v[i + 1]}}{2}(${tab.dt})`);
        trapPairVals.push(fmtDec(area, 2));
      }

      b.num({
        topic,
        sourceRef: tab.ref,
        difficulty: 'Core',
        prompt: `Using the table of ${tab.ctx} below, compute the **Left Riemann Sum** estimate of the total accumulation on $[${tStart}, ${tEnd}]$ (in ${tab.unit}).`,
        table: tableObj,
        answer: leftSum,
        display: `$${fmtDec(leftSum, 2)}\\text{ ${tab.unit}}$`,
        tolerance: 0.05,
        hint: `Uniform step $\\Delta t = ${tab.dt}$. Multiply $\\Delta t$ by the sum of the first ${leftVals.length} values (drop the last entry).`,
        explanation: `$L = ${tab.dt}(${leftVals.join(' + ')}) = ${tab.dt}(${fmtDec(leftSum / tab.dt, 2)}) = ${fmtDec(leftSum, 2)}\\text{ ${tab.unit}}$.`,
        solutionSteps: [
          {
            label: 'Identify uniform step width and left endpoints',
            content: `There are $${nSub}$ equal subintervals on $[${tStart}, ${tEnd}]$, each of width $\\Delta t = ${tab.dt}$. For a Left Riemann Sum, use the left-endpoint heights at $t = ${tab.t.slice(0, -1).join(', ')}$ (dropping the final value $${tab.v[nSub]}$ at $t = ${tEnd}$).`,
          },
          {
            label: 'Sum the left-endpoint heights',
            content: `Factor out the common width $\\Delta t = ${tab.dt}$: $$L_{${nSub}} = ${tab.dt}\\bigl(${leftVals.join(' + ')}\\bigr) = ${tab.dt}(${fmtDec(leftHeightSum, 2)}).$$`,
          },
          {
            label: 'Multiply and attach units',
            content: `Evaluating the product gives $$L_{${nSub}} = ${fmtDec(leftSum, 2)}\\text{ ${tab.unit}}.$$ ${monoNoteLeft}`,
          },
        ],
        takeaway: `On a uniform table with $n$ subintervals, $L_n$ always uses the first $n$ rate values and omits the last entry; rate $\\times$ time gives total accumulation in ${tab.unit}.`,
      });

      b.num({
        topic,
        sourceRef: tab.ref,
        difficulty: 'Core',
        prompt: `Using the same table of ${tab.ctx}, compute the **Right Riemann Sum** estimate on $[${tStart}, ${tEnd}]$ (in ${tab.unit}).`,
        table: tableObj,
        answer: rightSum,
        display: `$${fmtDec(rightSum, 2)}\\text{ ${tab.unit}}$`,
        tolerance: 0.05,
        hint: `Uniform step $\\Delta t = ${tab.dt}$. Multiply $\\Delta t$ by the sum of the last ${rightVals.length} values (drop the first entry).`,
        explanation: `$R = ${tab.dt}(${rightVals.join(' + ')}) = ${tab.dt}(${fmtDec(rightSum / tab.dt, 2)}) = ${fmtDec(rightSum, 2)}\\text{ ${tab.unit}}$.`,
        solutionSteps: [
          {
            label: 'Identify uniform step width and right endpoints',
            content: `The $${nSub}$ subintervals on $[${tStart}, ${tEnd}]$ each have width $\\Delta t = ${tab.dt}$. For a Right Riemann Sum, use the right-endpoint heights at $t = ${tab.t.slice(1).join(', ')}$ (omitting the first value $${tab.v[0]}$ at $t = ${tStart}$).`,
          },
          {
            label: 'Sum the right-endpoint heights',
            content: `Factor out $\\Delta t = ${tab.dt}$: $$R_{${nSub}} = ${tab.dt}\\bigl(${rightVals.join(' + ')}\\bigr) = ${tab.dt}(${fmtDec(rightHeightSum, 2)}).$$`,
          },
          {
            label: 'Multiply and attach units',
            content: `Multiplying yields $$R_{${nSub}} = ${fmtDec(rightSum, 2)}\\text{ ${tab.unit}}.$$ ${monoNoteRight}`,
          },
        ],
        takeaway: `A quick check on any uniform table: $R_n - L_n = \\Delta t\\bigl(y_{\\text{last}} - y_{\\text{first}}\\bigr) = ${tab.dt}(${tab.v[nSub]} - ${tab.v[0]}) = ${fmtDec(rightSum - leftSum, 2)}\\text{ ${tab.unit}}$.`,
      });

      b.num({
        topic,
        sourceRef: tab.ref,
        difficulty: 'Standard',
        prompt: `Using the table of ${tab.ctx} below, compute the **Trapezoidal Sum** estimate on $[${tStart}, ${tEnd}]$ (in ${tab.unit}).`,
        table: tableObj,
        answer: trapSum,
        display: `$${fmtDec(trapSum, 2)}\\text{ ${tab.unit}}$`,
        tolerance: 0.05,
        hint: 'For any table, $T = \\frac{L + R}{2}$ (or sum $\\frac{1}{2}(y_i + y_{i+1})\\Delta t$).',
        explanation: `$T = \\frac{L + R}{2} = \\frac{${fmtDec(leftSum, 2)} + ${fmtDec(rightSum, 2)}}{2} = ${fmtDec(trapSum, 2)}\\text{ ${tab.unit}}$.`,
        solutionSteps: [
          {
            label: 'Set up the Trapezoidal Rule on each subinterval',
            content: `With uniform width $\\Delta t = ${tab.dt}$, each trapezoid on $[t_i, t_{i+1}]$ has area $\\frac{y_i + y_{i+1}}{2}\\Delta t$: $$T_{${nSub}} = ${trapPairTerms.join(' + ')}.$$`,
          },
          {
            label: 'Evaluate each trapezoid and sum',
            content: `Computing the $${nSub}$ individual trapezoid areas gives $$T_{${nSub}} = ${trapPairVals.join(' + ')} = ${fmtDec(trapSum, 2)}.$$`,
          },
          {
            label: 'Cross-check using $T = (L + R)/2$ and attach units',
            content: `Equivalently, averaging the Left and Right sums gives $T_{${nSub}} = \\frac{${fmtDec(leftSum, 2)} + ${fmtDec(rightSum, 2)}}{2} = ${fmtDec(trapSum, 2)}\\text{ ${tab.unit}}$.`,
          },
        ],
        takeaway: 'On a uniform partition, $T_n = \\frac{L_n + R_n}{2}$ is also equivalent to weighting the first and last endpoints by $1$ and every interior value by $2$, then multiplying by $\\frac{\\Delta t}{2}$.',
      });
    }

    // 1.2 Non-uniform subinterval tables (AP Calculus FRQ staple!) — 6 problems
    const nonUniform = [
      { t: [0, 1, 4, 6, 10], f: [3, 5, 8, 6, 2] },
      { t: [1, 3, 4, 8, 10], f: [2, 6, 10, 12, 16] },
    ];
    for (const nu of nonUniform) {
      const tableObj = {
        headers: ['$x$', ...nu.t.map(String)],
        rows: [['$f(x)$', ...nu.f.map(String)]],
      };
      let L = 0;
      let R = 0;
      let T = 0;
      const widths: number[] = [];
      const subIntervals: string[] = [];
      const lTerms: string[] = [];
      const lVals: number[] = [];
      const rTerms: string[] = [];
      const rVals: number[] = [];
      const tTerms: string[] = [];
      const tVals: string[] = [];
      for (let i = 0; i < nu.t.length - 1; i++) {
        const w = nu.t[i + 1] - nu.t[i];
        widths.push(w);
        subIntervals.push(`[${nu.t[i]}, ${nu.t[i + 1]}]: \\Delta x_${i + 1} = ${nu.t[i + 1]} - ${nu.t[i]} = ${w}`);
        const lv = w * nu.f[i];
        const rv = w * nu.f[i + 1];
        const tv = 0.5 * w * (nu.f[i] + nu.f[i + 1]);
        L += lv;
        R += rv;
        T += tv;
        lTerms.push(`${w}(${nu.f[i]})`);
        lVals.push(lv);
        rTerms.push(`${w}(${nu.f[i + 1]})`);
        rVals.push(rv);
        tTerms.push(`\\frac{${nu.f[i]}+${nu.f[i + 1]}}{2}(${w})`);
        tVals.push(fmtDec(tv, 2));
      }
      const xStart = nu.t[0];
      const xEnd = nu.t[nu.t.length - 1];

      b.num({
        topic,
        sourceRef: 'HH §5.2 • AP FRQ Style',
        difficulty: 'Standard',
        prompt: `Compute the **Left Riemann Sum** for $\\int_{${xStart}}^{${xEnd}} f(x)\\,dx$ using the 4 **unequal** subintervals in the table below.`,
        table: tableObj,
        answer: L,
        display: `$${L}$`,
        hint: 'Watch the widths $\\Delta x_i$ — they are NOT all the same!',
        explanation: `$L = ${lTerms.join(' + ')} = ${L}$.`,
        solutionSteps: [
          {
            label: 'Compute each unequal subinterval width',
            content: `Find $\\Delta x_i = x_{i+1} - x_i$ for each of the 4 subintervals: $${subIntervals.join(', \\; ')}$.`,
          },
          {
            label: 'Multiply each width by its left-endpoint height',
            content: `Using $f(${nu.t[0]}) = ${nu.f[0]}$, $f(${nu.t[1]}) = ${nu.f[1]}$, $f(${nu.t[2]}) = ${nu.f[2]}$, and $f(${nu.t[3]}) = ${nu.f[3]}$: $$L = ${lTerms.join(' + ')} = ${lVals.join(' + ')}.$$`,
          },
          {
            label: 'Sum the four rectangle areas',
            content: `Adding the four terms gives $$L = ${L}.$$`,
          },
        ],
        takeaway: 'Never factor out a single $\\Delta x$ on a non-uniform AP table—compute every subinterval width $x_{i+1} - x_i$ individually.',
      });

      b.num({
        topic,
        sourceRef: 'HH §5.2 • AP FRQ Style',
        difficulty: 'Standard',
        prompt: `Compute the **Right Riemann Sum** for $\\int_{${xStart}}^{${xEnd}} f(x)\\,dx$ using the 4 **unequal** subintervals in the table below.`,
        table: tableObj,
        answer: R,
        display: `$${R}$`,
        hint: 'Multiply each subinterval width $\\Delta x_i$ by its RIGHT endpoint height.',
        explanation: `$R = ${rTerms.join(' + ')} = ${R}$.`,
        solutionSteps: [
          {
            label: 'Compute each unequal subinterval width',
            content: `The 4 subinterval widths are $${subIntervals.join(', \\; ')}$.`,
          },
          {
            label: 'Multiply each width by its right-endpoint height',
            content: `Using $f(${nu.t[1]}) = ${nu.f[1]}$, $f(${nu.t[2]}) = ${nu.f[2]}$, $f(${nu.t[3]}) = ${nu.f[3]}$, and $f(${nu.t[4]}) = ${nu.f[4]}$: $$R = ${rTerms.join(' + ')} = ${rVals.join(' + ')}.$$`,
          },
          {
            label: 'Sum the four rectangle areas',
            content: `Adding the four products gives $$R = ${R}.$$`,
          },
        ],
        takeaway: 'Notice the first value $f(' + xStart + ') = ' + nu.f[0] + '$ is unused in a Right Riemann Sum, while every other table value pairs with the width immediately to its left.',
      });

      b.num({
        topic,
        sourceRef: 'HH §5.2 • AP FRQ Style',
        difficulty: 'Challenge',
        prompt: `Compute the **Trapezoidal Sum** for $\\int_{${xStart}}^{${xEnd}} f(x)\\,dx$ using the 4 **unequal** subintervals in the table below.`,
        table: tableObj,
        answer: T,
        display: `$${fmtDec(T, 2)}$`,
        hint: 'Compute each trapezoid $\\frac{f(x_i) + f(x_{i+1})}{2}\\Delta x_i$ separately (or average $L$ and $R$!).',
        explanation: `$T = ${tTerms.join(' + ')} = ${fmtDec(T, 2)}$.`,
        solutionSteps: [
          {
            label: 'Compute each unequal subinterval width and set up trapezoids',
            content: `The widths are $${widths.join(', ')}$ on $[${nu.t[0]},${nu.t[1]}], [${nu.t[1]},${nu.t[2]}], [${nu.t[2]},${nu.t[3]}], [${nu.t[3]},${nu.t[4]}]$. Apply $A_i = \\frac{f(x_i) + f(x_{i+1})}{2}\\Delta x_i$: $$T = ${tTerms.join(' + ')}.$$`,
          },
          {
            label: 'Evaluate each trapezoid area',
            content: `Computing each fraction times its width gives $$T = ${tVals.join(' + ')}.$$`,
          },
          {
            label: 'Sum and verify via $(L + R)/2$',
            content: `Adding the 4 trapezoids yields $T = ${fmtDec(T, 2)}$. As a check, $\\frac{L + R}{2} = \\frac{${L} + ${R}}{2} = ${fmtDec(T, 2)}$.`,
          },
        ],
        takeaway: 'Even when subintervals have unequal widths, $T = \\frac{L + R}{2}$ still holds—just do NOT use the uniform $1, 2, 2, \\dots, 2, 1$ shortcut!',
      });
    }
  }

  // =========================================================================
  // TOPIC 2: Formula Riemann Sums (L_n, R_n, M_n, T_n) (20 problems)
  // =========================================================================
  {
    const topic = 'Formula Riemann Sums (L, R, M, T)';

    const riemannSpecs: {
      fnLatex: string;
      fn: (x: number) => number;
      a: number;
      bEnd: number;
      n: number;
      method: 'L' | 'R' | 'M' | 'T';
    }[] = [
      { fnLatex: 'x^2', fn: (x) => x * x, a: 0, bEnd: 4, n: 4, method: 'L' },
      { fnLatex: 'x^2', fn: (x) => x * x, a: 0, bEnd: 4, n: 4, method: 'R' },
      { fnLatex: 'x^2', fn: (x) => x * x, a: 0, bEnd: 4, n: 4, method: 'M' },
      { fnLatex: 'x^2', fn: (x) => x * x, a: 0, bEnd: 4, n: 4, method: 'T' },
      { fnLatex: 'x^2 + 1', fn: (x) => x * x + 1, a: 0, bEnd: 6, n: 3, method: 'L' },
      { fnLatex: 'x^2 + 1', fn: (x) => x * x + 1, a: 0, bEnd: 6, n: 3, method: 'R' },
      { fnLatex: 'x^2 + 1', fn: (x) => x * x + 1, a: 0, bEnd: 6, n: 3, method: 'M' },
      { fnLatex: 'x^2 + 1', fn: (x) => x * x + 1, a: 0, bEnd: 6, n: 3, method: 'T' },
      { fnLatex: '2x + 3', fn: (x) => 2 * x + 3, a: 1, bEnd: 5, n: 4, method: 'L' },
      { fnLatex: '2x + 3', fn: (x) => 2 * x + 3, a: 1, bEnd: 5, n: 4, method: 'R' },
      { fnLatex: '2x + 3', fn: (x) => 2 * x + 3, a: 1, bEnd: 5, n: 4, method: 'M' },
      { fnLatex: 'x^3', fn: (x) => x * x * x, a: 0, bEnd: 2, n: 2, method: 'R' },
      { fnLatex: 'x^3', fn: (x) => x * x * x, a: 0, bEnd: 2, n: 2, method: 'M' },
      { fnLatex: 'x^3', fn: (x) => x * x * x, a: 0, bEnd: 2, n: 2, method: 'T' },
      { fnLatex: '\\frac{1}{x}', fn: (x) => 1 / x, a: 1, bEnd: 3, n: 2, method: 'L' },
      { fnLatex: '\\frac{1}{x}', fn: (x) => 1 / x, a: 1, bEnd: 3, n: 2, method: 'R' },
      { fnLatex: '\\frac{1}{x}', fn: (x) => 1 / x, a: 1, bEnd: 3, n: 2, method: 'T' },
      { fnLatex: '10 - x^2', fn: (x) => 10 - x * x, a: 0, bEnd: 3, n: 3, method: 'L' },
      { fnLatex: '10 - x^2', fn: (x) => 10 - x * x, a: 0, bEnd: 3, n: 3, method: 'R' },
      { fnLatex: '10 - x^2', fn: (x) => 10 - x * x, a: 0, bEnd: 3, n: 3, method: 'M' },
    ];

    const methodName: Record<'L' | 'R' | 'M' | 'T', string> = {
      L: 'Left Riemann Sum $L_n$',
      R: 'Right Riemann Sum $R_n$',
      M: 'Midpoint Sum $M_n$',
      T: 'Trapezoidal Sum $T_n$',
    };

    const fmtVal = (v: number): string =>
      Math.abs(v - 1 / 3) < 1e-9 ? '\\frac{1}{3}' : fmtDec(v, 3);

    for (const sp of riemannSpecs) {
      const dx = (sp.bEnd - sp.a) / sp.n;
      let sum = 0;
      const pts: number[] = [];
      const grid: number[] = [];
      for (let i = 0; i <= sp.n; i++) {
        grid.push(sp.a + i * dx);
      }
      const gridStr = grid.map((p) => fmtDec(p, 2)).join(', ');

      let steps: SolutionStep[];
      let takeaway: string;

      if (sp.method === 'L' || sp.method === 'R' || sp.method === 'M') {
        const evals: string[] = [];
        const valStrs: string[] = [];
        let heightSum = 0;
        for (let i = 0; i < sp.n; i++) {
          const x =
            sp.method === 'L'
              ? sp.a + i * dx
              : sp.method === 'R'
                ? sp.a + (i + 1) * dx
                : sp.a + (i + 0.5) * dx;
          pts.push(x);
          const fx = sp.fn(x);
          heightSum += fx;
          sum += dx * fx;
          evals.push(`f(${fmtDec(x, 2)}) = ${fmtVal(fx)}`);
          valStrs.push(fmtVal(fx));
        }
        const ptKind =
          sp.method === 'L'
            ? 'left endpoints'
            : sp.method === 'R'
              ? 'right endpoints'
              : 'midpoints';
        const formulaLabel = `${sp.method}_{${sp.n}}`;
        steps = [
          {
            label: 'Find subinterval width and sample points',
            content: `With $a = ${sp.a}$, $b = ${sp.bEnd}$, and $n = ${sp.n}$, the uniform width is $\\Delta x = \\frac{${sp.bEnd} - ${sp.a}}{${sp.n}} = ${fmtDec(dx, 2)}$, giving partition points $${gridStr}$. The ${ptKind} are $x = ${pts.map((p) => fmtDec(p, 2)).join(', ')}$.`,
          },
          {
            label: `Evaluate $f(x) = ${sp.fnLatex}$ at each sample point`,
            content: `Substituting each sample point into $f(x) = ${sp.fnLatex}$ gives $${evals.join(', \\; ')}$.`,
          },
          {
            label: `Compute $${formulaLabel}$`,
            content: `Multiply $\\Delta x = ${fmtDec(dx, 2)}$ by the sum of the heights: $$${formulaLabel} = ${fmtDec(dx, 2)}\\left(${valStrs.join(' + ')}\\right) = ${fmtDec(dx, 2)}(${fmtDec(heightSum, 3)}) = ${fmtDec(sum, 3)}.$$`,
          },
        ];
        takeaway =
          sp.method === 'M'
            ? 'For $M_n$, sample points are always shifted by $\\frac{\\Delta x}{2}$ from the left endpoints: $m_i = a + (i - \\frac{1}{2})\\Delta x$.'
            : sp.method === 'L'
              ? 'Left sums start at $x_0 = a$ and stop at $x_{n-1} = b - \\Delta x$—never include $f(b)$.'
              : 'Right sums start at $x_1 = a + \\Delta x$ and finish at $x_n = b$—never include $f(a)$.';
      } else {
        const evals: string[] = grid.map((x) => `f(${fmtDec(x, 2)}) = ${fmtVal(sp.fn(x))}`);
        const trapTerms: string[] = [];
        const trapVals: string[] = [];
        for (let i = 0; i < sp.n; i++) {
          const x0 = sp.a + i * dx;
          const x1 = sp.a + (i + 1) * dx;
          const area = 0.5 * dx * (sp.fn(x0) + sp.fn(x1));
          sum += area;
          trapTerms.push(`\\frac{${fmtVal(sp.fn(x0))} + ${fmtVal(sp.fn(x1))}}{2}(${fmtDec(dx, 2)})`);
          trapVals.push(fmtDec(area, 3));
        }
        steps = [
          {
            label: 'Find subinterval width and partition endpoints',
            content: `With $a = ${sp.a}$, $b = ${sp.bEnd}$, and $n = ${sp.n}$, the uniform width is $\\Delta x = \\frac{${sp.bEnd} - ${sp.a}}{${sp.n}} = ${fmtDec(dx, 2)}$, giving endpoints $x = ${gridStr}$.`,
          },
          {
            label: `Evaluate $f(x) = ${sp.fnLatex}$ at all ${sp.n + 1} endpoints`,
            content: `Computing the heights at every endpoint yields $${evals.join(', \\; ')}$.`,
          },
          {
            label: `Sum the ${sp.n} trapezoid areas`,
            content: `Applying $T_{${sp.n}} = \\sum_{i=0}^{${sp.n - 1}} \\frac{f(x_i) + f(x_{i+1})}{2}\\Delta x$: $$T_{${sp.n}} = ${trapTerms.join(' + ')} = ${trapVals.join(' + ')} = ${fmtDec(sum, 3)}.$$`,
          },
        ];
        takeaway = `Equivalently, $T_{${sp.n}} = \\frac{\\Delta x}{2}\\bigl(f(x_0) + 2f(x_1) + \\dots + 2f(x_{${sp.n - 1}}) + f(x_{${sp.n}})\\bigr) = \\frac{L_{${sp.n}} + R_{${sp.n}}}{2}$.`;
      }

      b.num({
        topic,
        sourceRef: 'HH §5.1, §5.2',
        difficulty: sp.method === 'M' || sp.method === 'T' ? 'Standard' : 'Core',
        prompt: `Approximate $\\int_{${sp.a}}^{${sp.bEnd}} (${sp.fnLatex})\\,dx$ using the **${methodName[sp.method]}** with $n = ${sp.n}$ equal subintervals.`,
        answer: sum,
        display: `$${fmtDec(sum, 3)}$`,
        tolerance: 0.02,
        hint: `$\\Delta x = \\frac{${sp.bEnd} - ${sp.a}}{${sp.n}} = ${fmtDec(dx, 2)}$. ${sp.method === 'M' ? `Evaluate $f$ at midpoints: ${pts.map((p) => fmtDec(p, 2)).join(', ')}.` : sp.method === 'T' ? 'Average $L_n$ and $R_n$.' : `Evaluate $f$ at ${pts.map((p) => fmtDec(p, 2)).join(', ')}.`}`,
        explanation: `With $\\Delta x = ${fmtDec(dx, 2)}$, the ${sp.method}_${sp.n} approximation evaluates to $${fmtDec(sum, 3)}$.`,
        solutionSteps: steps,
        takeaway,
      });
    }
  }

  // =========================================================================
  // TOPIC 3: Over/Underestimates & Error Bounds (16 problems)
  // =========================================================================
  {
    const topic = 'Over/Underestimates & Bounds';

    const estMcq: { p: string; c: string; d: string[]; h: string; e: string; steps: SolutionStep[]; takeaway: string }[] = [
      {
        p: 'If $f(x)$ is **strictly increasing** on $[a, b]$, how do $L_n$ and $R_n$ compare to $\\int_a^b f(x)\\,dx$?',
        c: '$L_n < \\int_a^b f(x)\\,dx < R_n$ (Left underestimates, Right overestimates)',
        d: [
          '$R_n < \\int_a^b f(x)\\,dx < L_n$',
          'Both $L_n$ and $R_n$ overestimate',
          'Depends on concavity, not increasing/decreasing',
        ],
        h: 'Draw an increasing curve: left rectangle sits under the curve, right rectangle pokes above it.',
        e: 'For increasing functions, left endpoints are the lowest values on each subinterval (underestimate) and right endpoints are the highest (overestimate).',
        steps: [
          {
            label: 'Compare $f(x)$ to endpoint values on a subinterval $[x_{i-1}, x_i]$',
            content: 'Because $f$ is strictly increasing on $[a, b]$, for every $x \\in (x_{i-1}, x_i)$ we have $f(x_{i-1}) < f(x) < f(x_i)$.',
          },
          {
            label: 'Integrate the inequality over $[x_{i-1}, x_i]$',
            content: 'Multiplying by the subinterval width $\\Delta x$ (integrating across $[x_{i-1}, x_i]$) gives $f(x_{i-1})\\Delta x < \\int_{x_{i-1}}^{x_i} f(x)\\,dx < f(x_i)\\Delta x$.',
          },
          {
            label: 'Sum over all $n$ subintervals',
            content: 'Summing from $i = 1$ to $n$ yields $$L_n < \\int_a^b f(x)\\,dx < R_n,$$ so the Left sum underestimates and the Right sum overestimates.',
          },
        ],
        takeaway: 'Left/Right over- or underestimation depends ONLY on monotonicity (increasing vs. decreasing), never on concavity.',
      },
      {
        p: 'If $f(x)$ is **strictly decreasing** on $[a, b]$, which Riemann sum is guaranteed to be an **overestimate**?',
        c: 'Left Riemann sum $L_n$',
        d: ['Right Riemann sum $R_n$', 'Midpoint sum $M_n$', 'Neither $L_n$ nor $R_n$'],
        h: 'On a decreasing curve, the left endpoint of each subinterval is the highest point!',
        e: 'For decreasing functions, $R_n < \\int_a^b f(x)\\,dx < L_n$.',
        steps: [
          {
            label: 'Locate the maximum height on each subinterval $[x_{i-1}, x_i]$',
            content: 'Because $f$ is strictly decreasing on $[a, b]$, every $x \\in (x_{i-1}, x_i)$ satisfies $f(x_i) < f(x) < f(x_{i-1})$.',
          },
          {
            label: 'Compare rectangle areas to exact subinterval integrals',
            content: 'Integrating over $[x_{i-1}, x_i]$ gives $f(x_i)\\Delta x < \\int_{x_{i-1}}^{x_i} f(x)\\,dx < f(x_{i-1})\\Delta x$.',
          },
          {
            label: 'Sum over all $n$ subintervals',
            content: 'Summing across all subintervals gives $R_n < \\int_a^b f(x)\\,dx < L_n$, so the **Left Riemann sum $L_n$** is guaranteed to overestimate.',
          },
        ],
        takeaway: 'On a decreasing function, Left = Largest (overestimate) and Right = smallest (underestimate).',
      },
      {
        p: 'If $f(x)$ is **concave UP** ($f\'\' > 0$) on $[a, b]$, how does the **Trapezoidal Sum** $T_n$ compare to the exact integral?',
        c: '$T_n$ is an **overestimate** (secant chords lie above a concave-up curve)',
        d: [
          '$T_n$ is an underestimate',
          '$T_n$ is always exact',
          'Depends on whether $f$ is increasing or decreasing',
        ],
        h: 'Draw a secant line segment connecting two points on a $\\cup$-shaped curve.',
        e: 'Chords sit **above** a concave-up curve, so trapezoids overestimate the area (while Midpoint tangent lines sit below, so $M_n$ underestimates!).',
        steps: [
          {
            label: 'Relate trapezoids to secant lines',
            content: 'Each trapezoid on $[x_{i-1}, x_i]$ is bounded on top by the secant line segment joining $(x_{i-1}, f(x_{i-1}))$ and $(x_i, f(x_i))$.',
          },
          {
            label: 'Apply the geometry of concave-up curves ($f\'\' > 0$)',
            content: 'When $f\'\'(x) > 0$, the graph bends upward ($\\cup$-shaped), so every secant chord lies strictly **above** the curve on $(x_{i-1}, x_i)$.',
          },
          {
            label: 'Conclude the comparison with $\\int_a^b f(x)\\,dx$',
            content: 'Because every trapezoid contains extra area above the curve, $T_n > \\int_a^b f(x)\\,dx$: **$T_n$ is an overestimate**.',
          },
        ],
        takeaway: 'Trapezoidal and Midpoint bias depend ONLY on concavity ($f\'\'$), never on whether $f$ increases or decreases.',
      },
      {
        p: 'If $f(x)$ is **concave DOWN** ($f\'\' < 0$) on $[a, b]$, how do $T_n$ and $M_n$ compare to $\\int_a^b f(x)\\,dx$?',
        c: '$T_n < \\int_a^b f(x)\\,dx < M_n$ (Trapezoid underestimates, Midpoint overestimates)',
        d: [
          '$M_n < \\int_a^b f(x)\\,dx < T_n$',
          'Both $T_n$ and $M_n$ overestimate',
          'Both $T_n$ and $M_n$ underestimate',
        ],
        h: 'On a $\\cap$-shaped arch, chords sit below the curve and midpoint tangent lines sit above it!',
        e: 'Concave down means chords lie under the curve ($T_n$ underestimates) and tangent rectangles lie over the curve ($M_n$ overestimates).',
        steps: [
          {
            label: 'Analyze the Trapezoidal Sum $T_n$ under $f\'\' < 0$',
            content: 'On a concave-down ($\\cap$-shaped) curve, the secant chord joining $(x_{i-1}, f(x_{i-1}))$ to $(x_i, f(x_i))$ sits **below** the curve, so $T_n < \\int_a^b f(x)\\,dx$.',
          },
          {
            label: 'Analyze the Midpoint Sum $M_n$ via midpoint tangent trapezoids',
            content: 'A midpoint rectangle of height $f(m_i)$ has the exact same area as the trapezoid bounded by the tangent line at the midpoint $m_i$. When $f\'\' < 0$, every tangent line lies **above** the curve, so $M_n > \\int_a^b f(x)\\,dx$.',
          },
          {
            label: 'Combine both inequalities',
            content: 'Putting the two bounds together gives $$T_n < \\int_a^b f(x)\\,dx < M_n.$$',
          },
        ],
        takeaway: 'Remember: Trapezoid follows secant chords, while Midpoint follows tangent lines—so $T_n$ and $M_n$ always lie on opposite sides of the true integral when concavity does not change.',
      },
      {
        p: 'For ANY linear function $f(x) = mx + b$, which approximations give the **EXACT** value of $\\int_a^b f(x)\\,dx$ for every $n \\ge 1$?',
        c: 'Both Midpoint $M_n$ and Trapezoidal $T_n$',
        d: ['Only $L_n$', 'Only $R_n$', 'None unless $n \\to \\infty$'],
        h: 'A linear function has $f\'\'(x) = 0$ (zero concavity), so trapezoids match the graph exactly!',
        e: 'Both $T_n$ and $M_n$ are exact for every linear function.',
        steps: [
          {
            label: 'Check the Trapezoidal Rule on a linear function',
            content: 'The graph of $f(x) = mx + b$ is itself a straight line, so the secant chord on every subinterval $[x_{i-1}, x_i]$ coincides identically with the graph; thus $T_n = \\int_a^b f(x)\\,dx$.',
          },
          {
            label: 'Check the Midpoint Rule on a linear function',
            content: 'For a linear function, $f(m_i) = f\\!\\left(\\frac{x_{i-1}+x_i}{2}\\right) = \\frac{f(x_{i-1}) + f(x_i)}{2}$, so each midpoint rectangle has area $f(m_i)\\Delta x = \\frac{f(x_{i-1})+f(x_i)}{2}\\Delta x$, which equals the exact trapezoid area.',
          },
          {
            label: 'Eliminate $L_n$ and $R_n$',
            content: 'Whenever $m \\ne 0$, $L_n$ and $R_n$ have nonzero error $|R_n - L_n| = |m|(b-a)^2/n > 0$. Thus **both Midpoint $M_n$ and Trapezoidal $T_n$** are exact for all $n \\ge 1$.',
          },
        ],
        takeaway: 'Because $f\'\'(x) = 0$ for every linear function, both $T_n$ and $M_n$ have zero error even with $n = 1$ subinterval.',
      },
      {
        p: 'For $f(x) = e^{-x}$ on $[0, 3]$ (decreasing and concave UP), rank $L_n, R_n, M_n, T_n$ and $I = \\int_0^3 e^{-x}\\,dx$:',
        c: '$R_n < M_n < I < T_n < L_n$',
        d: ['$L_n < T_n < I < M_n < R_n$', '$R_n < T_n < I < M_n < L_n$', '$L_n < M_n < I < T_n < R_n$'],
        h: 'Decreasing $\\implies R_n < I < L_n$; Concave up $\\implies M_n < I < T_n$.',
        e: 'Decreasing puts $R_n$ lowest and $L_n$ highest; concave up puts $M_n$ just below $I$ and $T_n$ just above $I$.',
        steps: [
          {
            label: 'Determine monotonicity and concavity of $f(x) = e^{-x}$',
            content: 'We have $f\'(x) = -e^{-x} < 0$ (strictly decreasing) and $f\'\'(x) = e^{-x} > 0$ (concave up) on $[0, 3]$.',
          },
          {
            label: 'Place $L_n, R_n$ and $M_n, T_n$ relative to $I$',
            content: 'Decreasing implies $R_n < I < L_n$. Concave up implies secants sit above the curve ($I < T_n$) and midpoint tangents sit below ($M_n < I$).',
          },
          {
            label: 'Order the outer and inner bounds',
            content: 'Because $T_n = \\frac{L_n + R_n}{2}$ lies strictly between $R_n$ and $L_n$, and $M_n$ is closer to $I$ than $R_n$ ($f(x_i) < f(m_i)$ on every subinterval), we obtain $$R_n < M_n < I < T_n < L_n.$$',
          },
        ],
        takeaway: '$L_n$ and $R_n$ always form the outermost pair for a monotonic function, while $M_n$ and $T_n$ tightly sandwich $I$ inside them.',
      },
      {
        p: 'For $f(x) = \\ln x$ on $[1, 5]$ (increasing and concave DOWN), rank $L_n, R_n, M_n, T_n$ and $I = \\int_1^5 \\ln x\\,dx$:',
        c: '$L_n < T_n < I < M_n < R_n$',
        d: ['$R_n < M_n < I < T_n < L_n$', '$L_n < M_n < I < T_n < R_n$', '$T_n < L_n < I < R_n < M_n$'],
        h: 'Increasing $\\implies L_n < I < R_n$; Concave down $\\implies T_n < I < M_n$.',
        e: 'Increasing puts $L_n$ below and $R_n$ above; concave down puts $T_n$ just below $I$ and $M_n$ just above $I$.',
        steps: [
          {
            label: 'Verify monotonicity and concavity of $f(x) = \\ln x$',
            content: 'On $[1, 5]$, $f\'(x) = \\frac{1}{x} > 0$ (strictly increasing) and $f\'\'(x) = -\\frac{1}{x^2} < 0$ (concave down).',
          },
          {
            label: 'Place each estimate relative to $I$',
            content: 'Increasing gives $L_n < I < R_n$. Concave down gives $T_n < I < M_n$ (secant chords lie below the curve; midpoint tangents lie above).',
          },
          {
            label: 'Combine into the full ranking',
            content: 'Since $L_n < T_n = \\frac{L_n + R_n}{2}$ and $f(m_i) < f(x_i)$ implies $M_n < R_n$, the complete order is $$L_n < T_n < I < M_n < R_n.$$',
          },
        ],
        takeaway: 'Check monotonicity first to assign the two outer extremes ($L_n, R_n$), then check concavity to place $M_n$ and $T_n$ on either side of $I$.',
      },
      {
        p: 'Which Riemann sum limit equals $\\int_2^5 x^3\\,dx$?',
        c: '$\\lim_{n\\to\\infty} \\sum_{i=1}^n \\left(2 + \\frac{3i}{n}\\right)^3 \\cdot \\frac{3}{n}$',
        d: [
          '$\\lim_{n\\to\\infty} \\sum_{i=1}^n \\left(2 + \\frac{5i}{n}\\right)^3 \\cdot \\frac{5}{n}$',
          '$\\lim_{n\\to\\infty} \\sum_{i=1}^n \\left(\\frac{3i}{n}\\right)^3 \\cdot \\frac{3}{n}$',
          '$\\lim_{n\\to\\infty} \\sum_{i=1}^n \\left(2 + \\frac{3i}{n}\\right)^3 \\cdot \\frac{1}{n}$',
        ],
        h: 'Here $a = 2$, $b = 5$, so $\\Delta x = \\frac{5 - 2}{n} = \\frac{3}{n}$ and $x_i = 2 + i\\Delta x$.',
        e: 'With $a=2$ and $\\Delta x = \\frac{3}{n}$, right-endpoint sample points are $x_i = 2 + \\frac{3i}{n}$.',
        steps: [
          {
            label: 'Compute $\\Delta x$ from the interval $[a, b] = [2, 5]$',
            content: 'Using $\\Delta x = \\frac{b - a}{n}$ with $a = 2$ and $b = 5$ gives $\\Delta x = \\frac{5 - 2}{n} = \\frac{3}{n}$.',
          },
          {
            label: 'Write the $i$-th right-endpoint sample point $x_i$',
            content: 'Starting from $a = 2$ and stepping by $i\\Delta x$ gives $x_i = a + i\\Delta x = 2 + \\frac{3i}{n}$.',
          },
          {
            label: 'Substitute $x_i$ and $\\Delta x$ into $\\lim_{n\\to\\infty} \\sum_{i=1}^n f(x_i)\\Delta x$',
            content: 'With $f(x) = x^3$, we get $$\\int_2^5 x^3\\,dx = \\lim_{n\\to\\infty} \\sum_{i=1}^n \\left(2 + \\frac{3i}{n}\\right)^3 \\cdot \\frac{3}{n}.$$',
          },
        ],
        takeaway: 'Always verify that the coefficient of $\\frac{i}{n}$ inside $x_i$ matches the width factor $\\Delta x = \\frac{b-a}{n}$ outside!',
      },
      {
        p: 'Recognize the definite integral represented by $\\lim_{n\\to\\infty} \\sum_{i=1}^n \\sin\\left(\\frac{\\pi i}{n}\\right) \\cdot \\frac{\\pi}{n}$.',
        c: '$\\int_0^\\pi \\sin(x)\\,dx$',
        d: ['$\\int_0^1 \\sin(x)\\,dx$', '$\\int_0^{2\\pi} \\sin(x)\\,dx$', '$\\int_1^\\pi \\sin(x)\\,dx$'],
        h: 'Identify $\\Delta x = \\frac{\\pi}{n} = \\frac{b - 0}{n}$ and $x_i = 0 + i\\Delta x$.',
        e: 'With $a = 0$, $b = \\pi$, and $f(x) = \\sin x$, this limit is $\\int_0^\\pi \\sin(x)\\,dx$.',
        steps: [
          {
            label: 'Match $\\Delta x$ and the interval length $b - a$',
            content: 'Comparing $\\sum_{i=1}^n f(x_i)\\Delta x$ to $\\sum_{i=1}^n \\sin\\left(\\frac{\\pi i}{n}\\right)\\cdot\\frac{\\pi}{n}$, we read off $\\Delta x = \\frac{\\pi}{n}$, so $b - a = \\pi$.',
          },
          {
            label: 'Identify the sample point $x_i$ and lower limit $a$',
            content: 'Inside $\\sin(\\cdot)$ we see $x_i = 0 + i\\cdot\\frac{\\pi}{n}$, so $a = 0$ and $b = a + \\pi = \\pi$, with $f(x) = \\sin(x)$.',
          },
          {
            label: 'Write the definite integral',
            content: 'Reassembling $\\int_a^b f(x)\\,dx$ gives $$\\lim_{n\\to\\infty} \\sum_{i=1}^n \\sin\\left(\\frac{\\pi i}{n}\\right) \\cdot \\frac{\\pi}{n} = \\int_0^\\pi \\sin(x)\\,dx.$$',
          },
        ],
        takeaway: 'Check the endpoints by testing $i = 0$ ($x_0 = 0$) and $i = n$ ($x_n = \\pi$): they immediately reveal $[a, b] = [0, \\pi]$.',
      },
      {
        p: 'If a monotonic function $f$ on $[a, b]$ is approximated with $n$ uniform subintervals, what is the EXACT difference $|R_n - L_n|$?',
        c: '$|f(b) - f(a)| \\cdot \\frac{b - a}{n}$',
        d: ['$|f(b) - f(a)| \\cdot n$', '$|f(b) + f(a)| \\cdot \\frac{b - a}{n}$', '$\\frac{b - a}{n}$'],
        h: 'All interior rectangles cancel when you subtract $R_n - L_n$!',
        e: '$R_n - L_n = (f(b) - f(a))\\Delta x = (f(b) - f(a))\\frac{b - a}{n}$.',
        steps: [
          {
            label: 'Write $R_n$ and $L_n$ explicitly',
            content: 'With $\\Delta x = \\frac{b - a}{n}$, we have $R_n = \\Delta x\\bigl[f(x_1) + f(x_2) + \\dots + f(x_{n-1}) + f(x_n)\\bigr]$ and $L_n = \\Delta x\\bigl[f(x_0) + f(x_1) + \\dots + f(x_{n-1})\\bigr]$.',
          },
          {
            label: 'Subtract $R_n - L_n$ and cancel interior terms',
            content: 'Every interior term $f(x_1), \\dots, f(x_{n-1})$ cancels identically, leaving $$R_n - L_n = \\Delta x\\bigl(f(x_n) - f(x_0)\\bigr) = \\bigl(f(b) - f(a)\\bigr)\\cdot\\frac{b - a}{n}.$$',
          },
          {
            label: 'Take absolute values',
            content: 'Taking absolute values gives $|R_n - L_n| = |f(b) - f(a)| \\cdot \\frac{b - a}{n}$, which also bounds the error of both $L_n$ and $R_n$ since the true integral lies between them.',
          },
        ],
        takeaway: 'This telescoping formula proves why $\\lim_{n\\to\\infty} |R_n - L_n| = 0$ for any bounded monotonic function—and lets you solve directly for the required $n$ given an error tolerance.',
      },
    ];
    for (const q of estMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §5.1, §5.2',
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

    // 6 numeric error-bound problems (HH §5.1 classic: how many subdivisions n make |R_n - L_n| <= eps?)
    const errCases: [number, number, number, number, number][] = [
      [0, 4, 2, 18, 0.5],  // |18-2| * 4/n <= 0.5 => 64/n <= 0.5 => n >= 128
      [0, 3, 0, 20, 1],    // 60/n <= 1 => n = 60
      [1, 5, 4, 16, 0.8],  // 12*4/n <= 0.8 => n = 60
      [0, 10, 5, 25, 2],   // 20*10/n <= 2 => n = 100
      [0, 6, 30, 6, 1.2],  // 24*6/n <= 1.2 => n = 120
      [2, 7, 10, 22, 0.5], // 12*5/n <= 0.5 => n = 120
    ];
    for (const [a, bEnd, fa, fb, tol] of errCases) {
      const df = Math.abs(fb - fa);
      const width = bEnd - a;
      const num = df * width;
      const nReq = Math.round(num / tol);
      b.num({
        topic,
        sourceRef: 'HH §5.1',
        difficulty: 'Challenge',
        prompt: `A monotonic function $f$ on $[${a}, ${bEnd}]$ has $f(${a}) = ${fa}$ and $f(${bEnd}) = ${fb}$. What is the **minimum number of equal subdivisions $n$** needed to guarantee $|R_n - L_n| \\le ${tol}$?`,
        answer: nReq,
        display: `$n = ${nReq}$`,
        hint: `Use $|R_n - L_n| = |f(${bEnd}) - f(${a})|\\cdot\\frac{${bEnd} - ${a}}{n} \\le ${tol}$ and solve for $n$.`,
        explanation: `$|${fb} - ${fa}|\\cdot\\frac{${width}}{n} = \\frac{${num}}{n} \\le ${tol} \\implies n \\ge ${nReq}$.`,
        solutionSteps: [
          {
            label: 'Recall the monotonic telescoping difference formula',
            content: `For a monotonic function on $[a, b]$ with $n$ uniform subintervals, $$|R_n - L_n| = |f(b) - f(a)|\\cdot\\frac{b - a}{n}.$$`,
          },
          {
            label: 'Substitute the given endpoint values and tolerance',
            content: `With $a = ${a}$, $b = ${bEnd}$, $f(${a}) = ${fa}$, and $f(${bEnd}) = ${fb}$, we have $|f(${bEnd}) - f(${a})| = |${fb} - ${fa}| = ${df}$ and $b - a = ${width}$. Setting $|R_n - L_n| \\le ${tol}$ gives $$\\frac{${df} \\cdot ${width}}{n} = \\frac{${num}}{n} \\le ${tol}.$$`,
          },
          {
            label: 'Solve the inequality for $n$',
            content: `Multiply both sides by $n > 0$ and divide by $${tol}$: $$n \\ge \\frac{${num}}{${tol}} = ${nReq}.$$ Thus the minimum number of subdivisions is $n = ${nReq}$.`,
          },
        ],
        takeaway: 'Remember to take the absolute value $|f(b) - f(a)|$—especially when $f$ is decreasing so $f(b) < f(a)$—and always round UP if the quotient is not an integer.',
      });
    }
  }

  // =========================================================================
  // TOPIC 4: Geometric Definite Integrals & Signed Area (20 problems)
  // =========================================================================
  {
    const topic = 'Geometric Integrals & Signed Area';

    // 4.1 Semicircle integrals: int_{-r}^{r} sqrt(r^2 - x^2) dx = (1/2) pi r^2 (Packet #28, HH §5.2) — 6 problems
    const semiCases: [number, 'full' | 'half' | 'lower' | 'shift'][] = [
      [2, 'full'],  // 2pi
      [3, 'full'],  // 4.5pi
      [4, 'half'],  // int_0^4 sqrt(16-x^2) = 4pi
      [6, 'half'],  // 9pi
      [2, 'lower'], // Packet #28(b): -2pi
      [4, 'shift'], // int_0^4 (3 + sqrt(16-x^2)) = 12 + 4pi
    ];
    for (const [r, mode] of semiCases) {
      if (mode === 'full') {
        const ans = 0.5 * Math.PI * r * r;
        b.num({
          topic,
          sourceRef: 'HH §5.2 • Packet #28',
          difficulty: 'Core',
          prompt: `Evaluate $\\int_{${-r}}^{${r}} \\sqrt{${r * r} - x^2}\\,dx$ using geometry.`,
          answer: ans,
          display: `$${fmtFrac(r * r, 2)}\\pi \\approx ${fmtDec(ans, 3)}$`,
          tolerance: 0.05,
          unitHint: 'Accepts expressions with pi (e.g. 2*pi)',
          hint: `$y = \\sqrt{${r * r} - x^2}$ is the upper semicircle of radius $r = ${r}$.`,
          explanation: `Area of an upper semicircle of radius $${r}$ is $\\frac{1}{2}\\pi(${r})^2 = ${fmtFrac(r * r, 2)}\\pi \\approx ${fmtDec(ans, 3)}$.`,
          solutionSteps: [
            {
              label: 'Identify the curve geometrically',
              content: `Set $y = \\sqrt{${r * r} - x^2} \\ge 0$. Squaring gives $x^2 + y^2 = ${r * r} = ${r}^2$, which is the **upper semicircle** centered at $(0, 0)$ with radius $r = ${r}$.`,
            },
            {
              label: 'Check the integration interval',
              content: `The limits $x \\in [${-r}, ${r}]$ span the full diameter of the semicircle above the $x$-axis, so the signed area is positive and equals half the area of a circle of radius $${r}$.`,
            },
            {
              label: 'Compute the semicircle area',
              content: `$$\\int_{${-r}}^{${r}} \\sqrt{${r * r} - x^2}\\,dx = \\frac{1}{2}\\pi r^2 = \\frac{1}{2}\\pi(${r})^2 = ${fmtFrac(r * r, 2)}\\pi \\approx ${fmtDec(ans, 3)}.$$`,
            },
          ],
          takeaway: 'Whenever you see $\\sqrt{r^2 - x^2}$ in an AP Calc AB integral, recognize a circle immediately—do not try power rule or $u$-substitution!',
        });
      } else if (mode === 'half') {
        const ans = 0.25 * Math.PI * r * r;
        b.num({
          topic,
          sourceRef: 'HH §5.2 • Packet #28',
          difficulty: 'Core',
          prompt: `Evaluate $\\int_{0}^{${r}} \\sqrt{${r * r} - x^2}\\,dx$ using geometry.`,
          answer: ans,
          display: `$${fmtFrac(r * r, 4)}\\pi \\approx ${fmtDec(ans, 3)}$`,
          tolerance: 0.05,
          hint: 'On $[0, ' + r + ']$, this is a **quarter-circle** of radius $' + r + '$.',
          explanation: `Quarter-circle area $= \\frac{1}{4}\\pi(${r})^2 = ${fmtFrac(r * r, 4)}\\pi \\approx ${fmtDec(ans, 3)}$.`,
          solutionSteps: [
            {
              label: 'Identify the circle equation',
              content: `Let $y = \\sqrt{${r * r} - x^2} \\ge 0$, so $x^2 + y^2 = ${r}^2$ represents the upper semicircle of radius $r = ${r}$ centered at the origin.`,
            },
            {
              label: 'Restrict to the integration interval $[0, ' + r + ']$',
              content: `Integrating only from $x = 0$ to $x = ${r}$ captures the first-quadrant **quarter-circle** (half of the upper semicircle).`,
            },
            {
              label: 'Compute the quarter-circle area',
              content: `$$\\int_0^{${r}} \\sqrt{${r * r} - x^2}\\,dx = \\frac{1}{4}\\pi r^2 = \\frac{1}{4}\\pi(${r})^2 = ${fmtFrac(r * r, 4)}\\pi \\approx ${fmtDec(ans, 3)}.$$`,
            },
          ],
          takeaway: 'Always check the limits of integration: $[-r, r]$ gives a semicircle ($\\frac{1}{2}\\pi r^2$), whereas $[0, r]$ or $[-r, 0]$ gives a quarter-circle ($\\frac{1}{4}\\pi r^2$).',
        });
      } else if (mode === 'lower') {
        const ans = -0.5 * Math.PI * r * r;
        b.num({
          topic,
          sourceRef: 'HH §5.2 • Packet #28(b)',
          difficulty: 'Core',
          prompt: `Evaluate $\\int_{2}^{6} \\bigl(-\\sqrt{4 - (x - 4)^2}\\bigr)\\,dx$ using signed geometric area.`,
          answer: ans,
          display: `$-2\\pi \\approx ${fmtDec(ans, 3)}$`,
          tolerance: 0.05,
          hint: 'This is a **lower** semicircle of radius $2$ below the $x$-axis, so signed area is negative!',
          explanation: `Signed area of lower semicircle ($r = 2$) is $-\\frac{1}{2}\\pi(2^2) = -2\\pi \\approx ${fmtDec(ans, 3)}$.`,
          solutionSteps: [
            {
              label: 'Rewrite to identify center, radius, and sign',
              content: 'Set $y = -\\sqrt{4 - (x - 4)^2} \\le 0$. Squaring yields $(x - 4)^2 + y^2 = 2^2$, which is the **lower semicircle** of radius $r = 2$ centered at $(4, 0)$.',
            },
            {
              label: 'Verify the endpoints of the diameter',
              content: 'The circle centered at $x = 4$ with radius $2$ spans $[4 - 2, 4 + 2] = [2, 6]$, matching the integration limits exactly.',
            },
            {
              label: 'Compute the signed area below the $x$-axis',
              content: `Because the region lies entirely below the $x$-axis, its definite integral is negative: $$\\int_2^6 \\bigl(-\\sqrt{4 - (x - 4)^2}\\bigr)\\,dx = -\\frac{1}{2}\\pi(2)^2 = -2\\pi \\approx ${fmtDec(ans, 3)}.$$`,
            },
          ],
          takeaway: 'A negative sign in front of $\\sqrt{r^2 - (x - h)^2}$ places the semicircle below the $x$-axis, contributing negative signed area to the definite integral.',
        });
      } else {
        const ans = 12 + 4 * Math.PI;
        b.num({
          topic,
          sourceRef: 'HH §5.2, §5.4',
          difficulty: 'Standard',
          prompt: `Evaluate $\\int_{0}^{4} \\bigl(3 + \\sqrt{16 - x^2}\\bigr)\\,dx$ using geometry.`,
          answer: ans,
          display: `$12 + 4\\pi \\approx ${fmtDec(ans, 3)}$`,
          tolerance: 0.05,
          hint: 'Split into a rectangle $\\int_0^4 3\\,dx$ plus a quarter-circle $\\int_0^4 \\sqrt{16 - x^2}\\,dx$.',
          explanation: `Rectangle area $3(4) = 12$ plus quarter-circle area $\\frac{1}{4}\\pi(4^2) = 4\\pi$, totaling $12 + 4\\pi \\approx ${fmtDec(ans, 3)}$.`,
          solutionSteps: [
            {
              label: 'Split the integral using linearity',
              content: 'Break the sum into two separate geometric integrals: $$\\int_0^4 \\bigl(3 + \\sqrt{16 - x^2}\\bigr)\\,dx = \\int_0^4 3\\,dx + \\int_0^4 \\sqrt{16 - x^2}\\,dx.$$',
            },
            {
              label: 'Evaluate the rectangular part',
              content: 'The constant function $y = 3$ on $[0, 4]$ forms a rectangle of width $4 - 0 = 4$ and height $3$, so $\\int_0^4 3\\,dx = 3(4) = 12$.',
            },
            {
              label: 'Evaluate the circular part and combine',
              content: `On $[0, 4]$, $y = \\sqrt{16 - x^2}$ is a first-quadrant quarter-circle of radius $r = 4$, with area $\\frac{1}{4}\\pi(4^2) = 4\\pi$. Adding both pieces gives $$12 + 4\\pi \\approx ${fmtDec(ans, 3)}.$$`,
            },
          ],
          takeaway: 'When a semicircle is shifted vertically by $+c$, split by linearity into a rectangle $c(b-a)$ plus the circular area.',
        });
      }
    }

    // 4.2 Linear & absolute-value geometric integrals — 8 problems
    const geomLin: {
      expr: string;
      lo: number;
      hi: number;
      ans: number;
      disp: string;
      h: string;
      e: string;
      steps: SolutionStep[];
      takeaway: string;
    }[] = [
      {
        expr: '|x - 2|',
        lo: 0,
        hi: 5,
        ans: 6.5,
        disp: '$\\frac{13}{2} = 6.5$',
        h: 'Two right triangles meeting at $x = 2$: one on $[0, 2]$ (base $2$, height $2$) and one on $[2, 5]$ (base $3$, height $3$).',
        e: '$\\frac{1}{2}(2)(2) + \\frac{1}{2}(3)(3) = 2 + 4.5 = 6.5$.',
        steps: [
          {
            label: 'Find the vertex where $|x - 2| = 0$',
            content: 'The V-shaped graph touches the $x$-axis at $x - 2 = 0 \\implies x = 2$, splitting $[0, 5]$ into $[0, 2]$ and $[2, 5]$. Because $|x - 2| \\ge 0$, both triangles lie above the $x$-axis.',
          },
          {
            label: 'Determine base and height of each triangle',
            content: 'At $x = 0$, $y = |0 - 2| = 2$, so the left triangle on $[0, 2]$ has base $2$ and height $2$. At $x = 5$, $y = |5 - 2| = 3$, so the right triangle on $[2, 5]$ has base $5 - 2 = 3$ and height $3$.',
          },
          {
            label: 'Sum the two positive triangle areas',
            content: '$$\\int_0^5 |x - 2|\\,dx = \\frac{1}{2}(2)(2) + \\frac{1}{2}(3)(3) = 2 + 4.5 = 6.5 = \\frac{13}{2}.$$',
          },
        ],
        takeaway: 'For any absolute-value integral $\\int_a^b |mx + k|\\,dx$, split at the root where $mx + k = 0$ and add two positive triangle areas.',
      },
      {
        expr: '|x + 1|',
        lo: -4,
        hi: 2,
        ans: 9,
        disp: '$9$',
        h: 'Two right triangles meeting at $x = -1$: both have base $3$ and height $3$.',
        e: '$\\frac{1}{2}(3)(3) + \\frac{1}{2}(3)(3) = 4.5 + 4.5 = 9$.',
        steps: [
          {
            label: 'Locate the corner point on $[-4, 2]$',
            content: 'Set $x + 1 = 0 \\implies x = -1$. The graph of $y = |x + 1|$ forms two non-negative right triangles on $[-4, -1]$ and $[-1, 2]$.',
          },
          {
            label: 'Find the dimensions of each triangle',
            content: 'Left triangle on $[-4, -1]$: base $(-1) - (-4) = 3$, height $|-4 + 1| = 3$. Right triangle on $[-1, 2]$: base $2 - (-1) = 3$, height $|2 + 1| = 3$.',
          },
          {
            label: 'Compute and add the areas',
            content: '$$\\int_{-4}^2 |x + 1|\\,dx = \\frac{1}{2}(3)(3) + \\frac{1}{2}(3)(3) = 4.5 + 4.5 = 9.$$',
          },
        ],
        takeaway: 'Notice the symmetry around the vertex $x = -1$: $[-4, 2]$ extends $3$ units to each side, doubling a single triangle of area $4.5$.',
      },
      {
        expr: '(2x - 4)',
        lo: 0,
        hi: 5,
        ans: 5,
        disp: '$5$',
        h: 'Signed area: negative triangle on $[0, 2]$ (height $-4$) plus positive triangle on $[2, 5]$ (height $6$).',
        e: '$-\\frac{1}{2}(2)(4) + \\frac{1}{2}(3)(6) = -4 + 9 = 5$.',
        steps: [
          {
            label: 'Find the $x$-intercept to separate negative and positive regions',
            content: 'Solve $2x - 4 = 0 \\implies x = 2$. On $[0, 2]$, $2x - 4 \\le 0$ (below the axis); on $[2, 5]$, $2x - 4 \\ge 0$ (above the axis).',
          },
          {
            label: 'Compute the signed area of each triangle',
            content: 'At $x = 0$, $y = -4$, giving a triangle below the axis with base $2$, height $4$, and signed area $-\\frac{1}{2}(2)(4) = -4$. At $x = 5$, $y = 6$, giving a triangle above the axis with base $3$, height $6$, and area $+\\frac{1}{2}(3)(6) = +9$.',
          },
          {
            label: 'Combine the signed areas',
            content: '$$\\int_0^5 (2x - 4)\\,dx = -4 + 9 = 5.$$',
          },
        ],
        takeaway: 'Unlike $|2x - 4|$, the definite integral of $2x - 4$ counts area below the $x$-axis as negative.',
      },
      {
        expr: '(6 - 2x)',
        lo: 0,
        hi: 5,
        ans: 5,
        disp: '$5$',
        h: 'Positive triangle on $[0, 3]$ minus negative triangle on $[3, 5]$.',
        e: '$\\frac{1}{2}(3)(6) - \\frac{1}{2}(2)(4) = 9 - 4 = 5$.',
        steps: [
          {
            label: 'Find where $y = 6 - 2x$ crosses the $x$-axis',
            content: 'Set $6 - 2x = 0 \\implies x = 3$. The line is above the axis on $[0, 3]$ and below the axis on $[3, 5]$.',
          },
          {
            label: 'Evaluate endpoint heights and triangle areas',
            content: 'At $x = 0$, $y = 6$, so the positive triangle on $[0, 3]$ has area $+\\frac{1}{2}(3)(6) = +9$. At $x = 5$, $y = 6 - 10 = -4$, so the negative triangle on $[3, 5]$ (base $2$, height $4$) has signed area $-\\frac{1}{2}(2)(4) = -4$.',
          },
          {
            label: 'Add the signed areas',
            content: '$$\\int_0^5 (6 - 2x)\\,dx = 9 - 4 = 5.$$',
          },
        ],
        takeaway: 'Quick check using the midpoint of a linear function: average height $f(2.5) = 6 - 5 = 1$ times width $5$ equals $5$.',
      },
      {
        expr: '(3x - 3)',
        lo: 0,
        hi: 4,
        ans: 12,
        disp: '$12$',
        h: 'Negative triangle on $[0, 1]$ plus positive triangle on $[1, 4]$.',
        e: '$-\\frac{1}{2}(1)(3) + \\frac{1}{2}(3)(9) = -1.5 + 13.5 = 12$.',
        steps: [
          {
            label: 'Find the $x$-intercept of $y = 3x - 3$',
            content: 'Solving $3x - 3 = 0$ gives $x = 1$. The line lies below the $x$-axis on $[0, 1]$ and above it on $[1, 4]$.',
          },
          {
            label: 'Compute each triangle\'s signed area',
            content: 'At $x = 0$, $y = -3$, so the region on $[0, 1]$ has signed area $-\\frac{1}{2}(1)(3) = -1.5$. At $x = 4$, $y = 9$, so the region on $[1, 4]$ (base $3$, height $9$) has area $+\\frac{1}{2}(3)(9) = +13.5$.',
          },
          {
            label: 'Combine to find the definite integral',
            content: '$$\\int_0^4 (3x - 3)\\,dx = -1.5 + 13.5 = 12.$$',
          },
        ],
        takeaway: 'When a linear graph crosses the $x$-axis inside $[a, b]$, always split at the root so you get the sign of each triangle right.',
      },
      {
        expr: '(4 - |x|)',
        lo: -4,
        hi: 4,
        ans: 16,
        disp: '$16$',
        h: 'Single triangle with base $8$ (from $-4$ to $4$) and peak height $4$ at $x = 0$.',
        e: '$\\frac{1}{2}(8)(4) = 16$.',
        steps: [
          {
            label: 'Sketch the graph of $y = 4 - |x|$ on $[-4, 4]$',
            content: 'At $x = -4$ and $x = 4$, $y = 4 - 4 = 0$; at $x = 0$, $y = 4$. Thus the graph is an inverted V forming a single triangle entirely above the $x$-axis.',
          },
          {
            label: 'Read off the triangle\'s base and height',
            content: 'The base runs from $x = -4$ to $x = 4$, so $\\text{base} = 4 - (-4) = 8$, and the apex height at $x = 0$ is $\\text{height} = 4$.',
          },
          {
            label: 'Compute the area',
            content: '$$\\int_{-4}^4 (4 - |x|)\\,dx = \\frac{1}{2}(8)(4) = 16.$$',
          },
        ],
        takeaway: 'Recognizing the full shape as a single triangle (base $8$, height $4$) is faster and less error-prone than splitting into two integrals.',
      },
      {
        expr: '(|2x - 6|)',
        lo: 1,
        hi: 6,
        ans: 13,
        disp: '$13$',
        h: 'Triangle on $[1, 3]$ (base $2$, height $4$) + triangle on $[3, 6]$ (base $3$, height $6$).',
        e: '$\\frac{1}{2}(2)(4) + \\frac{1}{2}(3)(6) = 4 + 9 = 13$.',
        steps: [
          {
            label: 'Find the corner point where $2x - 6 = 0$',
            content: 'Setting $2x - 6 = 0$ gives $x = 3$, splitting $[1, 6]$ into two non-negative right triangles on $[1, 3]$ and $[3, 6]$.',
          },
          {
            label: 'Calculate endpoint heights and bases',
            content: 'At $x = 1$, $|2(1) - 6| = 4$, giving base $3 - 1 = 2$ and height $4$. At $x = 6$, $|2(6) - 6| = 6$, giving base $6 - 3 = 3$ and height $6$.',
          },
          {
            label: 'Sum the two positive triangle areas',
            content: '$$\\int_1^6 |2x - 6|\\,dx = \\frac{1}{2}(2)(4) + \\frac{1}{2}(3)(6) = 4 + 9 = 13.$$',
          },
        ],
        takeaway: 'Don\'t forget the slope factor $2$ inside $|2x - 6|$: the height is $2\\times$ the horizontal distance from the vertex $x = 3$.',
      },
      {
        expr: '(x - 3)',
        lo: 0,
        hi: 6,
        ans: 0,
        disp: '$0$',
        h: 'Compare the negative triangle on $[0, 3]$ and positive triangle on $[3, 6]$.',
        e: 'Equal opposite triangles: $-4.5 + 4.5 = 0$.',
        steps: [
          {
            label: 'Locate the $x$-intercept on $[0, 6]$',
            content: 'The line $y = x - 3$ crosses the $x$-axis at $x = 3$, the exact midpoint of $[0, 6]$.',
          },
          {
            label: 'Compute the signed area of each congruent triangle',
            content: 'On $[0, 3]$, $y$ goes from $-3$ to $0$, giving signed area $-\\frac{1}{2}(3)(3) = -4.5$. On $[3, 6]$, $y$ goes from $0$ to $+3$, giving signed area $+\\frac{1}{2}(3)(3) = +4.5$.',
          },
          {
            label: 'Add the two signed areas',
            content: '$$\\int_0^6 (x - 3)\\,dx = -4.5 + 4.5 = 0.$$',
          },
        ],
        takeaway: 'Any linear function whose zero lies at the midpoint of $[a, b]$ has exact net signed area $0$ by point symmetry.',
      },
    ];
    for (const g of geomLin) {
      b.num({
        topic,
        sourceRef: 'HH §5.2 • Packet #28',
        difficulty: 'Core',
        prompt: `Evaluate $\\int_{${g.lo}}^{${g.hi}} ${g.expr}\\,dx$ using signed geometric areas (triangles/trapezoids).`,
        answer: g.ans,
        display: g.disp,
        hint: g.h,
        explanation: g.e,
        solutionSteps: g.steps,
        takeaway: g.takeaway,
      });
    }

    // 4.3 Packet #28 composite piecewise geometry — 6 problems
    const compGeom: { p: string; ans: number; disp: string; h: string; e: string; steps: SolutionStep[]; takeaway: string }[] = [
      {
        p: 'Let $g(x)$ consist of a line segment from $(0,4)$ to $(2,0)$, a lower semicircle of radius $2$ centered at $(4,0)$ on $[2,6]$, and a line segment from $(6,0)$ to $(7,1)$. Evaluate $\\int_0^7 g(x)\\,dx$.',
        ans: 4.5 - 2 * Math.PI,
        disp: '$4.5 - 2\\pi \\approx -1.783$',
        h: 'Sum: $+\\text{triangle}[0,2] - \\text{semicircle}[2,6] + \\text{triangle}[6,7]$.',
        e: '$\\frac{1}{2}(2)(4) - \\frac{1}{2}\\pi(2^2) + \\frac{1}{2}(1)(1) = 4 - 2\\pi + 0.5 = 4.5 - 2\\pi$.',
        steps: [
          {
            label: 'Decompose $[0, 7]$ into three geometric pieces',
            content: 'Split the integral at the junctions $x = 2$ and $x = 6$: $$\\int_0^7 g(x)\\,dx = \\int_0^2 g(x)\\,dx + \\int_2^6 g(x)\\,dx + \\int_6^7 g(x)\\,dx.$$',
          },
          {
            label: 'Compute each piece with its proper sign',
            content: 'On $[0, 2]$, the upper right triangle has area $+\\frac{1}{2}(2)(4) = +4$. On $[2, 6]$, the lower semicircle of radius $r = 2$ has signed area $-\\frac{1}{2}\\pi(2^2) = -2\\pi$. On $[6, 7]$, the upper right triangle has area $+\\frac{1}{2}(1)(1) = +0.5$.',
          },
          {
            label: 'Sum the signed areas',
            content: '$$\\int_0^7 g(x)\\,dx = 4 - 2\\pi + 0.5 = 4.5 - 2\\pi \\approx -1.783.$$',
          },
        ],
        takeaway: 'Leave exact $\\pi$ terms combined separately from rational terms ($4.5 - 2\\pi$) before approximating.',
      },
      {
        p: 'A piecewise linear graph $f$ connects $(0, 2) \\to (3, 2) \\to (5, -2) \\to (7, 0)$. Evaluate $\\int_0^7 f(x)\\,dx$.',
        ans: 5,
        disp: '$5$',
        h: 'Break at $x$-intercept $x = 4$: rectangle $[0,3]$ ($6$) + pos triangle $[3,4]$ ($1$) $-$ neg triangle $[4,5]$ ($-1$) $-$ neg triangle $[5,7]$ ($-2$)? Check $x$-intercept carefully!',
        e: 'From $(3,2)$ to $(5,-2)$, slope is $-2$, so it crosses $y=0$ at $x=4$. Areas: $[0,3] = 6$; $[3,4] = +1$; $[4,5] = -1$; $[5,7] = -\\frac{1}{2}(2)(2) = -2$... wait: $6 + 1 - 1 - 2 = 4$!',
        steps: [
          {
            label: 'Find where the segment from $(3, 2)$ to $(5, -2)$ crosses the $x$-axis',
            content: 'The segment has slope $m = \\frac{-2 - 2}{5 - 3} = -2$, so $y = 2 - 2(x - 3)$. Setting $y = 0$ gives $x = 4$.',
          },
          {
            label: 'Calculate the signed area on each subinterval',
            content: 'On $[0, 3]$, a rectangle of width $3$ and height $2$ gives $+6$. On $[3, 4]$, a triangle above the axis gives $+\\frac{1}{2}(1)(2) = +1$. On $[4, 5]$, a triangle below the axis gives $-\\frac{1}{2}(1)(2) = -1$. On $[5, 7]$, a triangle below the axis of base $2$ and depth $2$ gives $-\\frac{1}{2}(2)(2) = -2$.',
          },
          {
            label: 'Add all four signed areas',
            content: '$$\\int_0^7 f(x)\\,dx = 6 + 1 - 1 - 2 = 4.$$',
          },
        ],
        takeaway: 'Notice the symmetric triangles on $[3, 4]$ ($+1$) and $[4, 5]$ ($-1$) cancel completely, leaving just $6 - 2 = 4$.',
      },
    ];
    // Fix exact arithmetic on problem 2 right now before pushing!
    compGeom[1].ans = 4;
    compGeom[1].disp = '$4$';
    compGeom[1].h = 'Rectangle on $[0, 3]$ ($+6$), triangle on $[3, 4]$ ($+1$), triangle on $[4, 5]$ ($-1$), triangle on $[5, 7]$ ($-2$).';
    compGeom[1].e = 'Line from $(3,2)$ to $(5,-2)$ hits $0$ at $x=4$. Signed areas: $6 + 1 - 1 - 2 = 4$.';

    compGeom.push(
      {
        p: 'A piecewise linear graph $f$ connects $(0, 0) \\to (2, 4) \\to (6, 4) \\to (8, 0)$. Evaluate $\\int_0^8 f(x)\\,dx$.',
        ans: 24,
        disp: '$24$',
        h: 'This is a single trapezoid with top base $4$, bottom base $8$, and height $4$.',
        e: 'Trapezoid area $= \\frac{4 + 8}{2}(4) = 24$.',
        steps: [
          {
            label: 'Identify the geometric shape on $[0, 8]$',
            content: 'The graph stays at or above the $x$-axis and forms a single trapezoid (or two right triangles flanking a central rectangle).',
          },
          {
            label: 'Read off the bases and height',
            content: 'The bottom base on the $x$-axis runs from $x = 0$ to $x = 8$ ($b_1 = 8$), the horizontal top segment runs from $x = 2$ to $x = 6$ ($b_2 = 4$), and the height is $h = 4$.',
          },
          {
            label: 'Compute the trapezoid area',
            content: '$$\\int_0^8 f(x)\\,dx = \\frac{b_1 + b_2}{2}h = \\frac{8 + 4}{2}(4) = 6(4) = 24.$$ (Check by pieces: triangle $4$ + rectangle $16$ + triangle $4 = 24$.)',
          },
        ],
        takeaway: 'Cross-checking a trapezoid formula against triangle + rectangle + triangle takes 5 seconds and prevents arithmetic slips.',
      },
      {
        p: 'A graph $h$ has area $10$ above the $x$-axis on $[0, 4]$ and area $7$ below the $x$-axis on $[4, 9]$. Evaluate $\\int_0^9 h(x)\\,dx$.',
        ans: 3,
        disp: '$3$',
        h: 'Definite integral computes **signed** area: (above) $-$ (below).',
        e: '$\\int_0^9 h(x)\\,dx = 10 - 7 = 3$.',
        steps: [
          {
            label: 'Split the integral at $x = 4$',
            content: 'By interval additivity, $$\\int_0^9 h(x)\\,dx = \\int_0^4 h(x)\\,dx + \\int_4^9 h(x)\\,dx.$$',
          },
          {
            label: 'Assign signs based on position relative to the $x$-axis',
            content: 'Area above the axis contributes positively ($\\int_0^4 h(x)\\,dx = +10$), while area below the axis contributes negatively ($\\int_4^9 h(x)\\,dx = -7$).',
          },
          {
            label: 'Add the signed integrals',
            content: '$$\\int_0^9 h(x)\\,dx = 10 + (-7) = 3.$$',
          },
        ],
        takeaway: 'A definite integral $\\int_a^b h(x)\\,dx$ always measures **net signed area** $= A_{\\text{above}} - A_{\\text{below}}$.',
      },
      {
        p: 'Using the same graph $h$ (area $10$ above on $[0, 4]$ and area $7$ below on $[4, 9]$), evaluate $\\int_0^9 |h(x)|\\,dx$.',
        ans: 17,
        disp: '$17$',
        h: 'Taking $|h(x)|$ flips all regions below the axis to positive area!',
        e: '$\\int_0^9 |h(x)|\\,dx = 10 + 7 = 17$.',
        steps: [
          {
            label: 'Interpret $|h(x)|$ geometrically',
            content: 'Taking the absolute value reflects any portion of the graph below the $x$-axis across the $x$-axis, so $|h(x)| \\ge 0$ everywhere.',
          },
          {
            label: 'Split at $x = 4$ and assign positive areas',
            content: 'On $[0, 4]$, $\\int_0^4 |h(x)|\\,dx = 10$. On $[4, 9]$, $\\int_4^9 |h(x)|\\,dx = +7$ (the geometric area, now positive).',
          },
          {
            label: 'Add to get total unsigned area',
            content: '$$\\int_0^9 |h(x)|\\,dx = 10 + 7 = 17.$$',
          },
        ],
        takeaway: 'Compare directly: $\\int_0^9 h = 10 - 7 = 3$ (net signed area), while $\\int_0^9 |h| = 10 + 7 = 17$ (total geometric area / total distance).',
      },
      {
        p: 'A piecewise graph consists of an upper semicircle of radius $3$ on $[0, 6]$ and a lower triangle from $(6, 0)$ to $(8, -4)$ to $(10, 0)$. Evaluate $\\int_0^{10} f(x)\\,dx$.',
        ans: 4.5 * Math.PI - 8,
        disp: '$\\frac{9\\pi}{2} - 8 \\approx 6.137$',
        h: 'Upper semicircle area is $\\frac{9\\pi}{2}$; lower triangle has base $4$, height $4$ (area $-8$).',
        e: '$\\frac{1}{2}\\pi(3^2) - \\frac{1}{2}(4)(4) = \\frac{9\\pi}{2} - 8 \\approx 6.137$.',
        steps: [
          {
            label: 'Split into semicircle and triangle regions',
            content: 'Break at $x = 6$: $$\\int_0^{10} f(x)\\,dx = \\int_0^6 f(x)\\,dx + \\int_6^{10} f(x)\\,dx.$$',
          },
          {
            label: 'Evaluate the upper semicircle on $[0, 6]$',
            content: 'The upper semicircle has radius $r = 3$ (diameter $6$), so its positive area is $+\\frac{1}{2}\\pi(3)^2 = \\frac{9\\pi}{2}$.',
          },
          {
            label: 'Evaluate the lower triangle on $[6, 10]$ and combine',
            content: 'The triangle below the $x$-axis has base $10 - 6 = 4$ and depth $4$ (at $x = 8$), giving signed area $-\\frac{1}{2}(4)(4) = -8$. Combining both gives $$\\int_0^{10} f(x)\\,dx = \\frac{9\\pi}{2} - 8 \\approx 6.137.$$',
          },
        ],
        takeaway: 'Notice the semicircle has radius $3$ (half the interval width $6$), NOT radius $6$—a classic exam slip!',
      },
    );
    for (const cg of compGeom) {
      b.num({
        topic,
        sourceRef: 'HH §5.2 • Packet #28',
        difficulty: 'Standard',
        prompt: cg.p,
        answer: cg.ans,
        display: cg.disp,
        tolerance: 0.05,
        hint: cg.h,
        explanation: cg.e,
        solutionSteps: cg.steps,
        takeaway: cg.takeaway,
      });
    }
  }

  // =========================================================================
  // TOPIC 5: Properties of Definite Integrals (20 problems)
  // =========================================================================
  {
    const topic = 'Definite Integral Properties';

    // 5.1 Packet #27 additivity family: int_a^b + int_b^c + int_c^d = int_a^d — 8 problems
    const addCases: [number, number, number][] = [
      [2, -6, 1],   // Packet #27 exact: 2 + x + 1 = -6 => x = -9
      [5, 14, 3],   // x = 6
      [-4, 10, 2],  // x = 12
      [7, -3, -5],  // x = -5
      [3, 12, -4],  // x = 13
      [-2, -15, 6], // x = -19
      [9, 4, 8],    // x = -13
      [1, 11, 4],   // x = 6
    ];
    for (const [i1, iTot, i3] of addCases) {
      const ans = iTot - i1 - i3;
      const sumKnown = i1 + i3;
      b.num({
        topic,
        sourceRef: 'HH §5.4 • Packet #27',
        difficulty: 'Core',
        prompt: `Suppose $\\int_0^1 f(t)\\,dt = ${i1}$, $\\int_0^4 f(t)\\,dt = ${iTot}$, and $\\int_3^4 f(t)\\,dt = ${i3}$. Find $\\int_1^3 f(t)\\,dt$.`,
        answer: ans,
        display: `$${ans}$`,
        hint: 'Use interval additivity: $\\int_0^4 f = \\int_0^1 f + \\int_1^3 f + \\int_3^4 f$.',
        explanation: `$${iTot} = ${i1} + \\int_1^3 f(t)\\,dt + (${i3}) \\implies \\int_1^3 f(t)\\,dt = ${ans}$.`,
        solutionSteps: [
          {
            label: 'Apply interval additivity across $[0, 4]$',
            content: 'Split $[0, 4]$ at $t = 1$ and $t = 3$: $$\\int_0^4 f(t)\\,dt = \\int_0^1 f(t)\\,dt + \\int_1^3 f(t)\\,dt + \\int_3^4 f(t)\\,dt.$$',
          },
          {
            label: 'Substitute the given integral values',
            content: `Plugging in $\\int_0^4 f = ${iTot}$, $\\int_0^1 f = ${i1}$, and $\\int_3^4 f = ${i3}$ gives $$${iTot} = ${i1} + \\int_1^3 f(t)\\,dt + (${i3}) = ${sumKnown} + \\int_1^3 f(t)\\,dt.$$`,
          },
          {
            label: 'Solve for $\\int_1^3 f(t)\\,dt$ and check',
            content: `Isolating the unknown integral gives $$\\int_1^3 f(t)\\,dt = ${iTot} - (${sumKnown}) = ${ans}.$$ Quick check: $${i1} + (${ans}) + (${i3}) = ${iTot}$.`,
          },
        ],
        takeaway: 'Interval additivity works regardless of whether the individual integrals are positive or negative—keep strict track of minus signs when subtracting.',
      });
    }

    // 5.2 Linearity & reversed limits — 12 problems
    const linProps: [number, number, number, number, number, boolean][] = [
      [5, -2, 3, -4, 0, false],   // int_1^5 (3f - 4g) = 15 + 8 = 23
      [5, -2, 2, 1, 3, false],    // int_1^5 (2f + g + 3) = 10 - 2 + 12 = 20
      [5, -2, 1, 0, 0, true],     // int_5^1 f = -5
      [6, 4, 2, -3, 0, false],    // 12 - 12 = 0
      [6, 4, -1, 2, 5, false],    // -6 + 8 + 20 = 22
      [6, 4, 3, 1, -2, true],     // reversed int_5^1 (3f + g - 2) = -(18 + 4 - 8) = -14
      [-3, 7, 4, 2, 1, false],    // -12 + 14 + 4 = 6
      [-3, 7, 1, -1, 0, true],    // reversed int_5^1 (f - g) = -(-3 - 7) = 10
      [8, -5, 0.5, 2, 0, false],  // 4 - 10 = -6
      [8, -5, 2, -1, 4, false],   // 16 + 5 + 16 = 37
      [4, 9, 3, -2, 1, true],     // reversed int_5^1 (3f - 2g + 1) = -(12 - 18 + 4) = 2
      [10, 3, 1, 2, -5, false],   // 10 + 6 - 20 = -4
    ];
    for (const [F, G, cf, cg, k, rev] of linProps) {
      const forward = cf * F + cg * G + k * 4;
      const ans = rev ? -forward : forward;
      const terms: string[] = [];
      const splitParts: string[] = [];
      const subParts: string[] = [];
      const valParts: string[] = [];
      if (cf !== 0) {
        terms.push(cf === 1 ? 'f(x)' : cf === -1 ? '-f(x)' : `${cf}f(x)`);
        splitParts.push(
          cf === 1 ? '\\int_1^5 f(x)\\,dx' : cf === -1 ? '-\\int_1^5 f(x)\\,dx' : `${cf}\\int_1^5 f(x)\\,dx`,
        );
        subParts.push(`${cf}(${F})`);
        valParts.push(fmtDec(cf * F, 2));
      }
      if (cg !== 0) {
        const s = Math.abs(cg) === 1 ? 'g(x)' : `${Math.abs(cg)}g(x)`;
        terms.push(cg > 0 ? `+ ${s}` : `- ${s}`);
        const mag = Math.abs(cg) === 1 ? '' : `${Math.abs(cg)}`;
        splitParts.push(cg > 0 ? `+ ${mag}\\int_1^5 g(x)\\,dx` : `- ${mag}\\int_1^5 g(x)\\,dx`);
        subParts.push(cg > 0 ? `+ ${cg}(${G})` : `- ${Math.abs(cg)}(${G})`);
        const gTerm = cg * G;
        valParts.push(gTerm >= 0 ? `+ ${fmtDec(gTerm, 2)}` : `- ${fmtDec(Math.abs(gTerm), 2)}`);
      }
      if (k !== 0) {
        terms.push(k > 0 ? `+ ${k}` : `- ${Math.abs(k)}`);
        splitParts.push(k > 0 ? `+ \\int_1^5 ${k}\\,dx` : `- \\int_1^5 ${Math.abs(k)}\\,dx`);
        subParts.push(k > 0 ? `+ ${k}(5 - 1)` : `- ${Math.abs(k)}(5 - 1)`);
        const kTerm = k * 4;
        valParts.push(kTerm >= 0 ? `+ ${fmtDec(kTerm, 2)}` : `- ${fmtDec(Math.abs(kTerm), 2)}`);
      }
      const integrand = terms.join(' ');
      const lo = rev ? 5 : 1;
      const hi = rev ? 1 : 5;
      const splitExpr = splitParts.join(' ');
      const subExpr = subParts.join(' ');
      const valExpr = valParts.join(' ');

      const steps: SolutionStep[] = rev
        ? [
            {
              label: 'Reverse the limits of integration first',
              content: `Because the lower limit exceeds the upper limit, use $\\int_b^a = -\\int_a^b$: $$\\int_5^1 (${integrand})\\,dx = -\\int_1^5 (${integrand})\\,dx.$$`,
            },
            {
              label: 'Apply linearity on $[1, 5]$ and substitute values',
              content: `Splitting the forward integral gives $$\\int_1^5 (${integrand})\\,dx = ${splitExpr} = ${subExpr}${valParts.length > 1 ? ` = ${valExpr}` : ''} = ${fmtDec(forward, 2)}.$$${k !== 0 ? ' (Here $\\int_1^5 c\\,dx = c(5 - 1) = 4c$.)' : ''}`,
            },
            {
              label: 'Apply the leading minus sign',
              content: `Negating the forward integral yields $$\\int_5^1 (${integrand})\\,dx = -(${fmtDec(forward, 2)}) = ${fmtDec(ans, 2)}.$$`,
            },
          ]
        : [
            {
              label: 'Split the integral using linearity',
              content: `Separate sums/differences and factor out constants: $$\\int_1^5 (${integrand})\\,dx = ${splitExpr}.$$`,
            },
            {
              label: 'Substitute the given integrals and constant term',
              content: `Using $\\int_1^5 f(x)\\,dx = ${F}$, $\\int_1^5 g(x)\\,dx = ${G}$${k !== 0 ? `, and $\\int_1^5 ${Math.abs(k)}\\,dx = ${Math.abs(k)}(5 - 1) = ${Math.abs(k) * 4}$` : ''}: $$= ${subExpr} = ${valExpr}.$$`,
            },
            {
              label: 'Combine to find the exact value',
              content: `Simplifying the sum gives $$\\int_1^5 (${integrand})\\,dx = ${fmtDec(ans, 2)}.$$`,
            },
          ];

      b.num({
        topic,
        sourceRef: 'HH §5.4',
        difficulty: rev ? 'Standard' : 'Core',
        prompt: `Given $\\int_1^5 f(x)\\,dx = ${F}$ and $\\int_1^5 g(x)\\,dx = ${G}$, evaluate $\\int_{${lo}}^{${hi}} (${integrand})\\,dx$.`,
        answer: ans,
        display: `$${fmtDec(ans, 2)}$`,
        hint: `${rev ? 'First flip the limits of integration (putting a minus sign in front), then apply linearity!' : 'Split by linearity and remember $\\int_1^5 c\\,dx = c(5 - 1) = 4c$!'}`,
        explanation: `Forward integral on $[1, 5]$ is $${cf}(${F}) ${cg >= 0 ? `+ ${cg}` : `- ${Math.abs(cg)}`}(${G}) ${k !== 0 ? `${k > 0 ? '+' : '-'} ${Math.abs(k)}(5 - 1)` : ''} = ${fmtDec(forward, 2)}$. ${rev ? `Reversing limits flips the sign to $${fmtDec(ans, 2)}$.` : ''}`,
        solutionSteps: steps,
        takeaway: rev
          ? 'Flip reversed limits FIRST before substituting so the negative sign applies to the entire integral, including any constant term.'
          : k !== 0
            ? 'Classic AP trap: integrating a constant $c$ over $[a, b]$ adds $c(b - a)$, NOT just $c$!'
            : 'Definite integrals are linear: constants pull out and sums/differences split cleanly.',
      });
    }
  }

  // =========================================================================
  // TOPIC 6: Symmetry (Even/Odd), Shifts & Comparison Bounds (16 problems)
  // =========================================================================
  {
    const topic = 'Symmetry, Shifts & Bounds';

    // 6.1 Even & odd symmetric integrals (HH §5.4) — 8 problems
    const symInt: { p: string; ans: number; disp: string; h: string; e: string; steps: SolutionStep[]; takeaway: string }[] = [
      {
        p: 'Suppose $f$ is an **even** function with $\\int_0^4 f(x)\\,dx = 7$. Evaluate $\\int_{-4}^4 f(x)\\,dx$.',
        ans: 14,
        disp: '$14$',
        h: 'For even functions, $\\int_{-a}^a f(x)\\,dx = 2\\int_0^a f(x)\\,dx$.',
        e: '$\\int_{-4}^4 f(x)\\,dx = 2(7) = 14$.',
        steps: [
          {
            label: 'Recall even-function symmetry',
            content: 'An even function satisfies $f(-x) = f(x)$, so its graph is symmetric about the $y$-axis and $\\int_{-4}^0 f(x)\\,dx = \\int_0^4 f(x)\\,dx$.',
          },
          {
            label: 'Apply the symmetric-interval identity',
            content: 'On the symmetric interval $[-4, 4]$, $$\\int_{-4}^4 f(x)\\,dx = 2\\int_0^4 f(x)\\,dx.$$',
          },
          {
            label: 'Substitute the given value',
            content: 'Plugging in $\\int_0^4 f(x)\\,dx = 7$ gives $$\\int_{-4}^4 f(x)\\,dx = 2(7) = 14.$$',
          },
        ],
        takeaway: 'Symmetry rules only apply on intervals centered at $0$, i.e. $[-a, a]$. For an even function, double the half-interval integral.',
      },
      {
        p: 'Suppose $g$ is an **odd** function with $\\int_0^6 g(x)\\,dx = 11$. Evaluate $\\int_{-6}^6 g(x)\\,dx$.',
        ans: 0,
        disp: '$0$',
        h: 'For ANY integrable odd function on $[-a, a]$, left and right signed areas cancel completely!',
        e: '$\\int_{-6}^6 g(x)\\,dx = 0$.',
        steps: [
          {
            label: 'Recall odd-function symmetry',
            content: 'An odd function satisfies $g(-x) = -g(x)$, meaning its signed area on $[-6, 0]$ is the exact opposite of its signed area on $[0, 6]$: $\\int_{-6}^0 g(x)\\,dx = -\\int_0^6 g(x)\\,dx$.',
          },
          {
            label: 'Split the integral at $x = 0$',
            content: '$$\\int_{-6}^6 g(x)\\,dx = \\int_{-6}^0 g(x)\\,dx + \\int_0^6 g(x)\\,dx = -11 + 11.$$',
          },
          {
            label: 'Conclude the exact cancellation',
            content: 'The two halves cancel completely, giving $$\\int_{-6}^6 g(x)\\,dx = 0.$$',
          },
        ],
        takeaway: 'Any integrable odd function integrated over $[-a, a]$ equals $0$—regardless of the value of $\\int_0^a g(x)\\,dx$.',
      },
      {
        p: 'Evaluate $\\int_{-5}^5 (x^7 \\cos x + 3x^3 - 4\\sin x)\\,dx$.',
        ans: 0,
        disp: '$0$',
        h: 'Check whether every term in the integrand is an **odd** function!',
        e: 'Every term ($x^7\\cos x$, $3x^3$, $-4\\sin x$) is odd on the symmetric interval $[-5, 5]$, so the integral is $0$.',
        steps: [
          {
            label: 'Check symmetry of the interval and test $f(-x)$',
            content: 'The interval $[-5, 5]$ is symmetric about $0$. Let $f(x) = x^7\\cos x + 3x^3 - 4\\sin x$ and test $f(-x)$.',
          },
          {
            label: 'Verify every term is odd',
            content: 'Using $(-x)^7 = -x^7$, $\\cos(-x) = \\cos x$, $(-x)^3 = -x^3$, and $\\sin(-x) = -\\sin x$: $$f(-x) = (-x^7)(\\cos x) + 3(-x^3) - 4(-\\sin x) = -(x^7\\cos x + 3x^3 - 4\\sin x) = -f(x).$$',
          },
          {
            label: 'Apply the odd-function theorem',
            content: 'Because $f$ is continuous and odd on $[-5, 5]$, $$\\int_{-5}^5 (x^7\\cos x + 3x^3 - 4\\sin x)\\,dx = 0.$$',
          },
        ],
        takeaway: 'Whenever you see an intimidating integrand on $[-a, a]$, test $f(-x)$ FIRST! Remember: $(\\text{odd}) \\times (\\text{even}) = \\text{odd}$.',
      },
      {
        p: 'Evaluate $\\int_{-3}^3 (x^5 + 2x + 4)\\,dx$.',
        ans: 24,
        disp: '$24$',
        h: 'The odd terms ($x^5 + 2x$) integrate to $0$ on $[-3, 3]$! Only the constant $4$ survives.',
        e: '$\\int_{-3}^3 (x^5 + 2x)\\,dx = 0$, leaving $\\int_{-3}^3 4\\,dx = 4(6) = 24$.',
        steps: [
          {
            label: 'Separate odd and even parts on $[-3, 3]$',
            content: 'Split by linearity: $$\\int_{-3}^3 (x^5 + 2x + 4)\\,dx = \\int_{-3}^3 (x^5 + 2x)\\,dx + \\int_{-3}^3 4\\,dx.$$',
          },
          {
            label: 'Zero out the odd polynomial part',
            content: 'Because $x^5 + 2x$ contains only odd powers of $x$, it is odd on $[-3, 3]$, so $\\int_{-3}^3 (x^5 + 2x)\\,dx = 0$.',
          },
          {
            label: 'Integrate the remaining constant (even) term',
            content: 'The constant $4$ forms a rectangle of width $3 - (-3) = 6$ and height $4$: $$\\int_{-3}^3 4\\,dx = 4\\bigl(3 - (-3)\\bigr) = 4(6) = 24.$$',
          },
        ],
        takeaway: 'On any symmetric interval $[-a, a]$, drop all odd-power terms immediately and integrate only the even-power and constant terms.',
      },
      {
        p: 'Suppose $f$ is **even** with $\\int_{-3}^3 f(x)\\,dx = 20$ and $\\int_0^1 f(x)\\,dx = 3$. Find $\\int_1^3 f(x)\\,dx$.',
        ans: 7,
        disp: '$7$',
        h: 'Even symmetry gives $\\int_0^3 f = \\frac{1}{2}(20) = 10$.',
        e: '$\\int_0^3 f = 10$, so $\\int_1^3 f = 10 - \\int_0^1 f = 10 - 3 = 7$.',
        steps: [
          {
            label: 'Use even symmetry to find $\\int_0^3 f(x)\\,dx$',
            content: 'Since $f$ is even, $\\int_{-3}^3 f(x)\\,dx = 2\\int_0^3 f(x)\\,dx = 20$, so $$\\int_0^3 f(x)\\,dx = \\frac{20}{2} = 10.$$',
          },
          {
            label: 'Apply interval additivity on $[0, 3]$',
            content: 'Split $[0, 3]$ at $x = 1$: $$\\int_0^3 f(x)\\,dx = \\int_0^1 f(x)\\,dx + \\int_1^3 f(x)\\,dx.$$',
          },
          {
            label: 'Solve for $\\int_1^3 f(x)\\,dx$',
            content: 'Substituting $\\int_0^3 f = 10$ and $\\int_0^1 f = 3$ yields $$\\int_1^3 f(x)\\,dx = 10 - 3 = 7.$$',
          },
        ],
        takeaway: 'Combine even symmetry ($\\int_{-a}^a = 2\\int_0^a$) with interval additivity whenever the target interval is a subinterval of $[0, a]$.',
      },
      {
        p: 'Suppose $g$ is **odd** with $\\int_0^5 g(x)\\,dx = 9$ and $\\int_0^2 g(x)\\,dx = 4$. Find $\\int_{-2}^5 g(x)\\,dx$.',
        ans: 5,
        disp: '$5$',
        h: 'Since $g$ is odd, $\\int_{-2}^2 g(x)\\,dx = 0$, leaving ONLY $\\int_2^5 g(x)\\,dx$!',
        e: '$\\int_{-2}^5 g = \\int_{-2}^2 g + \\int_2^5 g = 0 + (9 - 4) = 5$.',
        steps: [
          {
            label: 'Peel off the symmetric interval $[-2, 2]$',
            content: 'Split $[-2, 5]$ at $x = 2$: $$\\int_{-2}^5 g(x)\\,dx = \\int_{-2}^2 g(x)\\,dx + \\int_2^5 g(x)\\,dx.$$',
          },
          {
            label: 'Apply odd symmetry to $\\int_{-2}^2 g(x)\\,dx$',
            content: 'Because $g$ is odd, the symmetric portion vanishes: $\\int_{-2}^2 g(x)\\,dx = 0$.',
          },
          {
            label: 'Evaluate the remaining tail $\\int_2^5 g(x)\\,dx$',
            content: 'By interval additivity, $\\int_0^5 g = \\int_0^2 g + \\int_2^5 g$, so $$\\int_2^5 g(x)\\,dx = 9 - 4 = 5.$$ Hence $\\int_{-2}^5 g(x)\\,dx = 0 + 5 = 5$.',
          },
        ],
        takeaway: 'For an odd function on an asymmetric interval $[-a, b]$ with $b > a > 0$, the $[-a, a]$ portion always cancels out, leaving just $\\int_a^b g(x)\\,dx$.',
      },
      {
        p: 'Given $\\int_2^6 f(x)\\,dx = 15$, evaluate the shifted integral $\\int_5^9 f(x - 3)\\,dx$.',
        ans: 15,
        disp: '$15$',
        h: 'Shifting both the graph and the interval right by $3$ units preserves the exact area!',
        e: 'Let $u = x - 3$: as $x$ goes $5 \\to 9$, $u$ goes $2 \\to 6$, so $\\int_5^9 f(x-3)\\,dx = \\int_2^6 f(u)\\,du = 15$.',
        steps: [
          {
            label: 'Set up the horizontal-shift substitution',
            content: 'Let $u = x - 3$. Differentiating gives $du = dx$.',
          },
          {
            label: 'Transform the limits of integration',
            content: 'When $x = 5$, $u = 5 - 3 = 2$. When $x = 9$, $u = 9 - 3 = 6$.',
          },
          {
            label: 'Evaluate the transformed integral',
            content: '$$\\int_5^9 f(x - 3)\\,dx = \\int_2^6 f(u)\\,du = 15.$$',
          },
        ],
        takeaway: 'Horizontal translation $f(x - c)$ shifts the graph right by $c$, so shifting both limits by $+c$ keeps the definite integral unchanged.',
      },
      {
        p: 'Given $\\int_0^4 f(x)\\,dx = 10$, evaluate $\\int_0^4 \\bigl(f(x) + 3\\bigr)\\,dx$.',
        ans: 22,
        disp: '$22$',
        h: 'Vertical shift by $+3$ over width $4$ adds a rectangle of area $3 \\times 4 = 12$.',
        e: '$\\int_0^4 f(x)\\,dx + \\int_0^4 3\\,dx = 10 + 12 = 22$.',
        steps: [
          {
            label: 'Split the integral using linearity',
            content: '$$\\int_0^4 \\bigl(f(x) + 3\\bigr)\\,dx = \\int_0^4 f(x)\\,dx + \\int_0^4 3\\,dx.$$',
          },
          {
            label: 'Evaluate the constant-shift rectangle',
            content: 'Integrating the constant $3$ across $[0, 4]$ yields $\\int_0^4 3\\,dx = 3(4 - 0) = 12$.',
          },
          {
            label: 'Add to the given integral',
            content: '$$\\int_0^4 \\bigl(f(x) + 3\\bigr)\\,dx = 10 + 12 = 22.$$',
          },
        ],
        takeaway: 'Shifting a graph UP by $c$ units adds $c(b - a)$—the area of a $c \\times (b-a)$ rectangle—not just $+c$.',
      },
    ];
    for (const q of symInt) {
      b.num({
        topic,
        sourceRef: 'HH §5.4',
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

    // 6.2 Comparison bounds & conceptual §5.4 theorems — 8 problems
    const bndCases: [number, number, number, number, 'min' | 'max'][] = [
      [1, 5, 2, 7, 'min'],
      [1, 5, 2, 7, 'max'],
      [0, 6, -3, 4, 'min'],
      [2, 8, 5, 11, 'max'],
    ];
    for (const [a, bEnd, m, M, mode] of bndCases) {
      const width = bEnd - a;
      const boundHeight = mode === 'min' ? m : M;
      const ans = boundHeight * width;
      const lowerAns = m * width;
      const upperAns = M * width;
      b.num({
        topic,
        sourceRef: 'HH §5.4',
        difficulty: 'Core',
        prompt: `Suppose $${m} \\le f(x) \\le ${M}$ for all $x \\in [${a}, ${bEnd}]$. What is the tightest guaranteed **${mode === 'min' ? 'lower bound' : 'upper bound'}** for $\\int_{${a}}^{${bEnd}} f(x)\\,dx$?`,
        answer: ans,
        display: `$${ans}$`,
        hint: `Comparison Property: $m(b - a) \\le \\int_a^b f(x)\\,dx \\le M(b - a)$.`,
        explanation: `Width is $${bEnd} - ${a} = ${width}$. The guaranteed ${mode === 'min' ? 'lower' : 'upper'} bound is $${boundHeight}(${width}) = ${ans}$.`,
        solutionSteps: [
          {
            label: 'State the Comparison (Max-Min) Inequality for definite integrals',
            content: `If $m \\le f(x) \\le M$ for all $x \\in [a, b]$, then $$m(b - a) \\le \\int_a^b f(x)\\,dx \\le M(b - a).$$`,
          },
          {
            label: 'Identify the interval width and bounding height',
            content: `Here $[a, b] = [${a}, ${bEnd}]$, so the width is $b - a = ${bEnd} - ${a} = ${width}$, with $m = ${m}$ and $M = ${M}$.`,
          },
          {
            label: `Compute the ${mode === 'min' ? 'lower' : 'upper'} bound`,
            content: `Multiplying gives $${lowerAns} \\le \\int_{${a}}^{${bEnd}} f(x)\\,dx \\le ${upperAns}$, so the tightest guaranteed **${mode === 'min' ? 'lower bound' : 'upper bound'}** is $${boundHeight}(${width}) = ${ans}$.`,
          },
        ],
        takeaway: 'Geometrically, $m(b-a)$ and $M(b-a)$ are the signed areas of the lowest and highest constant rectangles enclosing $f$ on $[a, b]$.',
      });
    }

    const compMcq: { p: string; c: string; d: string[]; h: string; e: string; steps: SolutionStep[]; takeaway: string }[] = [
      {
        p: 'Compare $\\int_0^1 x^2\\,dx$ and $\\int_0^1 x^3\\,dx$ WITHOUT integrating.',
        c: '$\\int_0^1 x^2\\,dx > \\int_0^1 x^3\\,dx$, because $x^2 > x^3$ for all $x \\in (0, 1)$',
        d: [
          '$\\int_0^1 x^3\\,dx > \\int_0^1 x^2\\,dx$, because $3 > 2$',
          'They are equal',
          'Cannot be compared without antiderivatives',
        ],
        h: 'Test $x = 0.5$: $(0.5)^2 = 0.25$ vs. $(0.5)^3 = 0.125$.',
        e: 'On $(0, 1)$, higher powers are smaller ($x^2 > x^3$), so by the Comparison Theorem $\\int_0^1 x^2\\,dx > \\int_0^1 x^3\\,dx$.',
        steps: [
          {
            label: 'Compare the integrands $x^2$ and $x^3$ on $(0, 1)$',
            content: 'Factor their difference: $x^2 - x^3 = x^2(1 - x)$. For every $x \\in (0, 1)$, both $x^2 > 0$ and $1 - x > 0$, so $x^2 > x^3$.',
          },
          {
            label: 'Apply the Comparison Theorem for integrals',
            content: 'If $f(x) > g(x)$ on $(a, b)$ with $a < b$, then $\\int_a^b f(x)\\,dx > \\int_a^b g(x)\\,dx$.',
          },
          {
            label: 'Conclude the inequality',
            content: 'Therefore $$\\int_0^1 x^2\\,dx > \\int_0^1 x^3\\,dx$$ (indeed $\\frac{1}{3} > \\frac{1}{4}$).',
          },
        ],
        takeaway: 'Between $0$ and $1$, raising a number to a higher power makes it SMALLER—the opposite of what happens for $x > 1$!',
      },
      {
        p: 'Which statement about $\\int_0^4 f(x)\\,dx$ is ALWAYS true?',
        c: '$\\int_a^b f(x)\\,dx = -\\int_b^a f(x)\\,dx$ and $\\int_a^a f(x)\\,dx = 0$',
        d: [
          '$\\int_a^b f(x)g(x)\\,dx = \\left(\\int_a^b f\\,dx\\right)\\left(\\int_a^b g\\,dx\\right)$',
          '$\\int_a^b \\frac{1}{f(x)}\\,dx = \\frac{1}{\\int_a^b f(x)\\,dx}$',
          '$\\int_a^b f(x)\\,dx$ is always positive',
        ],
        h: 'Careful: integrals NEVER split across products or quotients!',
        e: 'Reversing limits negates the integral, and a zero-width integral equals $0$. Products/quotients cannot be split.',
        steps: [
          {
            label: 'Test the product and reciprocal claims with counterexamples',
            content: 'For $f(x) = g(x) = x$ on $[0, 1]$, $\\int_0^1 x^2\\,dx = \\frac{1}{3}$, whereas $\\left(\\int_0^1 x\\,dx\\right)^2 = \\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4} \\ne \\frac{1}{3}$. Similarly, $\\int_0^2 1\\,dx = 2 \\ne \\frac{1}{2}$, disproving the reciprocal rule.',
          },
          {
            label: 'Test the positivity claim',
            content: 'Definite integrals measure signed area, so if $f(x) < 0$ on $[a, b]$ then $\\int_a^b f(x)\\,dx < 0$ (not always positive).',
          },
          {
            label: 'Verify the two fundamental limit identities',
            content: 'By definition of the definite integral, swapping limits flips the sign of $\\Delta x$ ($\\int_a^b f = -\\int_b^a f$), and a degenerate interval $[a, a]$ has width $0$ ($\\int_a^a f = 0$).',
          },
        ],
        takeaway: 'Linearity ONLY applies to sums, differences, and constant multiples—never split an integral across a product, quotient, or composition.',
      },
      {
        p: 'If $\\int_0^6 f(x)\\,dx = 12$, what is $\\int_0^3 f(2x)\\,dx$?',
        c: '$6$ (compressing horizontally by factor $2$ halves the area)',
        d: ['$24$', '$12$', '$3$'],
        h: 'Use $u = 2x \\implies dx = \\frac{1}{2}du$, with limits $0 \\to 6$.',
        e: '$\\int_0^3 f(2x)\\,dx = \\frac{1}{2}\\int_0^6 f(u)\\,du = \\frac{1}{2}(12) = 6$.',
        steps: [
          {
            label: 'Substitute $u = 2x$',
            content: 'Let $u = 2x$, so $du = 2\\,dx \\implies dx = \\frac{1}{2}\\,du$.',
          },
          {
            label: 'Update the limits of integration',
            content: 'When $x = 0$, $u = 2(0) = 0$. When $x = 3$, $u = 2(3) = 6$.',
          },
          {
            label: 'Evaluate the scaled integral',
            content: '$$\\int_0^3 f(2x)\\,dx = \\frac{1}{2}\\int_0^6 f(u)\\,du = \\frac{1}{2}(12) = 6.$$',
          },
        ],
        takeaway: 'Replacing $x$ by $kx$ compresses the graph horizontally by a factor of $k$, dividing the area by $k$ (matching $dx = \\frac{1}{k}du$).',
      },
      {
        p: 'Since $1 \\le \\sqrt{1 + x^3} \\le 3$ on $[0, 2]$, which bounds MUST contain $\\int_0^2 \\sqrt{1 + x^3}\\,dx$?',
        c: '$2 \\le \\int_0^2 \\sqrt{1 + x^3}\\,dx \\le 6$',
        d: ['$1 \\le I \\le 3$', '$0 \\le I \\le 3$', '$2 \\le I \\le 9$'],
        h: 'Multiply both bounds ($1$ and $3$) by the interval length $(2 - 0) = 2$.',
        e: '$1(2) \\le \\int_0^2 \\sqrt{1+x^3}\\,dx \\le 3(2) \\implies 2 \\le I \\le 6$.',
        steps: [
          {
            label: 'Identify $m$, $M$, and the interval width $b - a$',
            content: 'On $[0, 2]$, the integrand $f(x) = \\sqrt{1 + x^3}$ satisfies $m = 1 \\le f(x) \\le 3 = M$, and the interval width is $b - a = 2 - 0 = 2$.',
          },
          {
            label: 'Apply the Comparison Property $m(b - a) \\le \\int_a^b f(x)\\,dx \\le M(b - a)$',
            content: 'Multiply both the lower bound $m = 1$ and upper bound $M = 3$ by the width $2$: $$1(2 - 0) \\le \\int_0^2 \\sqrt{1 + x^3}\\,dx \\le 3(2 - 0).$$',
          },
          {
            label: 'Simplify the resulting bounds',
            content: '$$2 \\le \\int_0^2 \\sqrt{1 + x^3}\\,dx \\le 6.$$',
          },
        ],
        takeaway: 'Notice $\\sqrt{1 + x^3}$ has no elementary antiderivative—bounding by constant rectangles lets you estimate its definite integral without FTC!',
      },
    ];
    for (const q of compMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §5.4',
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
  // TOPIC 7: FTC Part 1 — Evaluation & Net Change (20 problems)
  // =========================================================================
  {
    const topic = 'FTC Evaluation & Net Change';

    // 7.1 Exact definite integrals via FTC (HH §5.3) — 14 problems
    const ftcCases: {
      expr: string;
      lo: string;
      hi: string;
      ans: number;
      disp: string;
      h: string;
      e: string;
      steps: SolutionStep[];
      takeaway: string;
    }[] = [
      {
        expr: '3x^2 + 2x',
        lo: '1',
        hi: '3',
        ans: 34,
        disp: '$34$',
        h: 'Antiderivative is $x^3 + x^2$.',
        e: '$[x^3 + x^2]_1^3 = (27 + 9) - (1 + 1) = 36 - 2 = 34$.',
        steps: [
          {
            label: 'Find an antiderivative $F(x)$ using the Power Rule',
            content: 'Integrate term by term: $\\int (3x^2 + 2x)\\,dx = 3\\cdot\\frac{x^3}{3} + 2\\cdot\\frac{x^2}{2} = x^3 + x^2$, so take $F(x) = x^3 + x^2$.',
          },
          {
            label: 'Evaluate $F(x)$ at the upper and lower limits',
            content: 'At $x = 3$: $F(3) = 3^3 + 3^2 = 27 + 9 = 36$. At $x = 1$: $F(1) = 1^3 + 1^2 = 1 + 1 = 2$.',
          },
          {
            label: 'Apply FTC: $F(3) - F(1)$',
            content: '$$\\int_1^3 (3x^2 + 2x)\\,dx = \\bigl[x^3 + x^2\\bigr]_1^3 = 36 - 2 = 34.$$',
          },
        ],
        takeaway: 'Always differentiate your antiderivative mentally—$\\frac{d}{dx}(x^3 + x^2) = 3x^2 + 2x$—before plugging in the limits.',
      },
      {
        expr: '4x^3 - 6x',
        lo: '0',
        hi: '2',
        ans: 4,
        disp: '$4$',
        h: 'Antiderivative is $x^4 - 3x^2$.',
        e: '$[x^4 - 3x^2]_0^2 = (16 - 12) - 0 = 4$.',
        steps: [
          {
            label: 'Find an antiderivative $F(x)$',
            content: 'Using the Power Rule on each term: $F(x) = 4\\cdot\\frac{x^4}{4} - 6\\cdot\\frac{x^2}{2} = x^4 - 3x^2$.',
          },
          {
            label: 'Evaluate $F(2)$ and $F(0)$',
            content: 'At $x = 2$: $F(2) = 2^4 - 3(2^2) = 16 - 12 = 4$. At $x = 0$: $F(0) = 0^4 - 3(0^2) = 0$.',
          },
          {
            label: 'Subtract $F(2) - F(0)$',
            content: '$$\\int_0^2 (4x^3 - 6x)\\,dx = \\bigl[x^4 - 3x^2\\bigr]_0^2 = 4 - 0 = 4.$$',
          },
        ],
        takeaway: 'Notice $4x^3 - 6x$ is negative on $(0, \\sqrt{1.5})$ and positive on $(\\sqrt{1.5}, 2)$; the positive region outweighs the negative by $4$.',
      },
      {
        expr: '(x^2 - 1)',
        lo: '0',
        hi: '3',
        ans: 6,
        disp: '$6$',
        h: 'Antiderivative is $\\frac{1}{3}x^3 - x$.',
        e: '$[\\frac{1}{3}x^3 - x]_0^3 = (9 - 3) - 0 = 6$.',
        steps: [
          {
            label: 'Find an antiderivative $F(x)$',
            content: 'Integrate term by term: $F(x) = \\frac{1}{3}x^3 - x$.',
          },
          {
            label: 'Evaluate $F(3)$ and $F(0)$',
            content: 'At $x = 3$: $F(3) = \\frac{1}{3}(3^3) - 3 = \\frac{27}{3} - 3 = 9 - 3 = 6$. At $x = 0$: $F(0) = 0$.',
          },
          {
            label: 'Apply FTC to finish',
            content: '$$\\int_0^3 (x^2 - 1)\\,dx = \\left[\\frac{1}{3}x^3 - x\\right]_0^3 = 6 - 0 = 6.$$',
          },
        ],
        takeaway: 'Don\'t drop the constant term when integrating: $\\int (-1)\\,dx = -x$, not $0$!',
      },
      {
        expr: '\\sqrt{x}',
        lo: '0',
        hi: '9',
        ans: 18,
        disp: '$18$',
        h: 'Antiderivative of $x^{1/2}$ is $\\frac{2}{3}x^{3/2}$.',
        e: '$[\\frac{2}{3}x^{3/2}]_0^9 = \\frac{2}{3}(27) - 0 = 18$.',
        steps: [
          {
            label: 'Rewrite the radical as a fractional power',
            content: 'Write $\\sqrt{x} = x^{1/2}$ so we can apply the Power Rule $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$.',
          },
          {
            label: 'Find the antiderivative $F(x)$',
            content: 'Increasing the exponent by $1$ gives $\\frac{1}{2} + 1 = \\frac{3}{2}$, and dividing by $\\frac{3}{2}$ multiplies by $\\frac{2}{3}$: $$F(x) = \\frac{2}{3}x^{3/2} = \\frac{2}{3}(\\sqrt{x})^3.$$',
          },
          {
            label: 'Evaluate $F(9) - F(0)$',
            content: 'Since $9^{3/2} = (\\sqrt{9})^3 = 3^3 = 27$ and $0^{3/2} = 0$: $$\\int_0^9 \\sqrt{x}\\,dx = \\frac{2}{3}(27) - 0 = 18.$$',
          },
        ],
        takeaway: 'Evaluate $x^{3/2}$ as $(\\sqrt{x})^3$ first so you work with small numbers ($3^3 = 27$) instead of $\\sqrt{729}$.',
      },
      {
        expr: '\\frac{1}{\\sqrt{x}}',
        lo: '1',
        hi: '9',
        ans: 4,
        disp: '$4$',
        h: 'Antiderivative of $x^{-1/2}$ is $2\\sqrt{x}$.',
        e: '$[2\\sqrt{x}]_1^9 = 2(3) - 2(1) = 4$.',
        steps: [
          {
            label: 'Rewrite using a negative fractional exponent',
            content: 'Express $\\frac{1}{\\sqrt{x}} = x^{-1/2}$.',
          },
          {
            label: 'Find the antiderivative $F(x)$',
            content: 'Adding $1$ to $-\\frac{1}{2}$ gives $+\\frac{1}{2}$, and dividing by $\\frac{1}{2}$ multiplies by $2$: $$F(x) = \\frac{x^{1/2}}{1/2} = 2\\sqrt{x}.$$',
          },
          {
            label: 'Evaluate $F(9) - F(1)$',
            content: '$$\\int_1^9 \\frac{1}{\\sqrt{x}}\\,dx = \\bigl[2\\sqrt{x}\\bigr]_1^9 = 2\\sqrt{9} - 2\\sqrt{1} = 2(3) - 2(1) = 6 - 2 = 4.$$',
          },
        ],
        takeaway: 'Since the lower limit is $x = 1$ (not $0$), be sure to subtract $F(1) = 2$!',
      },
      {
        expr: '\\frac{1}{x^2}',
        lo: '1',
        hi: '4',
        ans: 0.75,
        disp: '$\\frac{3}{4}$',
        h: 'Antiderivative of $x^{-2}$ is $-\\frac{1}{x}$.',
        e: '$[-\\frac{1}{x}]_1^4 = -\\frac{1}{4} - (-1) = \\frac{3}{4}$.',
        steps: [
          {
            label: 'Rewrite as a power of $x$',
            content: 'Write $\\frac{1}{x^2} = x^{-2}$ (noting the integrand is continuous on $[1, 4]$ since $0 \\notin [1, 4]$).',
          },
          {
            label: 'Apply the Power Rule',
            content: 'Increasing the exponent from $-2$ to $-1$ gives $$F(x) = \\frac{x^{-1}}{-1} = -\\frac{1}{x}.$$',
          },
          {
            label: 'Evaluate $F(4) - F(1)$ carefully with signs',
            content: '$$\\int_1^4 \\frac{1}{x^2}\\,dx = \\left[-\\frac{1}{x}\\right]_1^4 = \\left(-\\frac{1}{4}\\right) - \\left(-\\frac{1}{1}\\right) = -\\frac{1}{4} + 1 = \\frac{3}{4}.$$',
          },
        ],
        takeaway: 'Sign check: $\\frac{1}{x^2} > 0$ on $[1, 4]$, so the definite integral MUST be positive—double negatives turn $-(-1)$ into $+1$.',
      },
      {
        expr: '\\frac{1}{x}',
        lo: '1',
        hi: 'e^3',
        ans: 3,
        disp: '$3$',
        h: 'Antiderivative of $1/x$ is $\\ln|x|$.',
        e: '$[\\ln x]_1^{e^3} = \\ln(e^3) - \\ln(1) = 3 - 0 = 3$.',
        steps: [
          {
            label: 'Recognize the logarithmic antiderivative',
            content: 'The Power Rule fails for $x^{-1}$; instead $\\int \\frac{1}{x}\\,dx = \\ln|x| + C$. On $[1, e^3]$ we have $x > 0$, so $F(x) = \\ln(x)$.',
          },
          {
            label: 'Evaluate $F(e^3)$ and $F(1)$',
            content: 'Using inverse log/exponential rules: $F(e^3) = \\ln(e^3) = 3$ and $F(1) = \\ln(1) = 0$.',
          },
          {
            label: 'Subtract $F(e^3) - F(1)$',
            content: '$$\\int_1^{e^3} \\frac{1}{x}\\,dx = \\bigl[\\ln x\\bigr]_1^{e^3} = 3 - 0 = 3.$$',
          },
        ],
        takeaway: 'In general, $\\int_1^{e^k} \\frac{1}{x}\\,dx = k$ because $\\ln(e^k) = k$ and $\\ln(1) = 0$.',
      },
      {
        expr: 'e^x',
        lo: '0',
        hi: '\\ln 5',
        ans: 4,
        disp: '$4$',
        h: 'Antiderivative is $e^x$, and $e^{\\ln 5} = 5$.',
        e: '$[e^x]_0^{\\ln 5} = 5 - 1 = 4$.',
        steps: [
          {
            label: 'Find the antiderivative of $e^x$',
            content: 'The exponential function is its own antiderivative: $F(x) = e^x$.',
          },
          {
            label: 'Evaluate at the upper and lower limits',
            content: 'At $x = \\ln 5$: $F(\\ln 5) = e^{\\ln 5} = 5$. At $x = 0$: $F(0) = e^0 = 1$.',
          },
          {
            label: 'Subtract $F(\\ln 5) - F(0)$',
            content: '$$\\int_0^{\\ln 5} e^x\\,dx = \\bigl[e^x\\bigr]_0^{\\ln 5} = 5 - 1 = 4.$$',
          },
        ],
        takeaway: 'Classic AP trap: $e^0 = 1$, NOT $0$! Never assume a lower limit of $0$ contributes zero to an exponential or cosine antiderivative.',
      },
      {
        expr: '2e^{2x}',
        lo: '0',
        hi: '\\ln 3',
        ans: 8,
        disp: '$8$',
        h: 'Antiderivative is $e^{2x}$, and $e^{2\\ln 3} = 3^2 = 9$.',
        e: '$[e^{2x}]_0^{\\ln 3} = 9 - 1 = 8$.',
        steps: [
          {
            label: 'Find an antiderivative by reverse Chain Rule',
            content: 'Since $\\frac{d}{dx}(e^{2x}) = 2e^{2x}$, an exact antiderivative is $F(x) = e^{2x}$.',
          },
          {
            label: 'Evaluate $F(\\ln 3)$ and $F(0)$',
            content: 'Rewrite $2\\ln 3 = \\ln(3^2) = \\ln 9$, so $F(\\ln 3) = e^{2\\ln 3} = e^{\\ln 9} = 9$. At $x = 0$, $F(0) = e^0 = 1$.',
          },
          {
            label: 'Compute $F(\\ln 3) - F(0)$',
            content: '$$\\int_0^{\\ln 3} 2e^{2x}\\,dx = \\bigl[e^{2x}\\bigr]_0^{\\ln 3} = 9 - 1 = 8.$$',
          },
        ],
        takeaway: 'Use $e^{k\\ln a} = (e^{\\ln a})^k = a^k$—do NOT confuse $e^{2\\ln 3}$ with $2 \\cdot 3 = 6$!',
      },
      {
        expr: '\\sin x',
        lo: '0',
        hi: '\\pi',
        ans: 2,
        disp: '$2$',
        h: 'Antiderivative is $-\\cos x$.',
        e: '$[-\\cos x]_0^\\pi = -(-1) - (-1) = 2$.',
        steps: [
          {
            label: 'Find the antiderivative of $\\sin x$',
            content: 'Because $\\frac{d}{dx}(-\\cos x) = \\sin x$, take $F(x) = -\\cos x$.',
          },
          {
            label: 'Evaluate $F(\\pi)$ and $F(0)$ carefully',
            content: 'At $x = \\pi$: $F(\\pi) = -\\cos(\\pi) = -(-1) = 1$. At $x = 0$: $F(0) = -\\cos(0) = -(1) = -1$.',
          },
          {
            label: 'Subtract $F(\\pi) - F(0)$',
            content: '$$\\int_0^\\pi \\sin x\\,dx = \\bigl[-\\cos x\\bigr]_0^\\pi = 1 - (-1) = 2.$$',
          },
        ],
        takeaway: 'Memorize this benchmark: the area of one full positive arch of $\\sin x$ on $[0, \\pi]$ is exactly $2$.',
      },
      {
        expr: '\\cos x',
        lo: '0',
        hi: '\\pi/2',
        ans: 1,
        disp: '$1$',
        h: 'Antiderivative is $\\sin x$.',
        e: '$[\\sin x]_0^{\\pi/2} = 1 - 0 = 1$.',
        steps: [
          {
            label: 'Find the antiderivative of $\\cos x$',
            content: 'Because $\\frac{d}{dx}(\\sin x) = \\cos x$, take $F(x) = \\sin x$.',
          },
          {
            label: 'Evaluate at $x = \\pi/2$ and $x = 0$',
            content: 'We have $F(\\pi/2) = \\sin(\\pi/2) = 1$ and $F(0) = \\sin(0) = 0$.',
          },
          {
            label: 'Compute $F(\\pi/2) - F(0)$',
            content: '$$\\int_0^{\\pi/2} \\cos x\\,dx = \\bigl[\\sin x\\bigr]_0^{\\pi/2} = 1 - 0 = 1.$$',
          },
        ],
        takeaway: 'Every quarter-wave of $\\sin x$ or $\\cos x$ above the axis has exact area $1$!',
      },
      {
        expr: '\\sec^2 x',
        lo: '0',
        hi: '\\pi/4',
        ans: 1,
        disp: '$1$',
        h: 'Antiderivative of $\\sec^2 x$ is $\\tan x$.',
        e: '$[\\tan x]_0^{\\pi/4} = 1 - 0 = 1$.',
        steps: [
          {
            label: 'Recognize the trigonometric derivative',
            content: 'Recall $\\frac{d}{dx}(\\tan x) = \\sec^2 x$, so $F(x) = \\tan x$ is continuous on $[0, \\pi/4]$.',
          },
          {
            label: 'Evaluate $F(\\pi/4)$ and $F(0)$',
            content: 'We have $F(\\pi/4) = \\tan(\\pi/4) = 1$ and $F(0) = \\tan(0) = 0$.',
          },
          {
            label: 'Subtract $F(\\pi/4) - F(0)$',
            content: '$$\\int_0^{\\pi/4} \\sec^2 x\\,dx = \\bigl[\\tan x\\bigr]_0^{\\pi/4} = 1 - 0 = 1.$$',
          },
        ],
        takeaway: 'Keep the 6 basic trig antiderivatives automatic—recognizing $\\sec^2 x = (\\tan x)\'$ turns this into a 2-line calculation.',
      },
      {
        expr: '\\frac{1}{1 + x^2}',
        lo: '0',
        hi: '1',
        ans: Math.PI / 4,
        disp: '$\\frac{\\pi}{4}$',
        h: 'Recognize the derivative of $\\arctan x$!',
        e: '$[\\arctan x]_0^1 = \\frac{\\pi}{4} - 0 = \\frac{\\pi}{4}$.',
        steps: [
          {
            label: 'Identify the inverse-trig antiderivative',
            content: 'Recall $\\frac{d}{dx}(\\arctan x) = \\frac{1}{1 + x^2}$, so take $F(x) = \\arctan x$.',
          },
          {
            label: 'Evaluate $F(1)$ and $F(0)$ in radians',
            content: 'Since $\\tan(\\pi/4) = 1$ and $\\tan(0) = 0$, we get $F(1) = \\arctan(1) = \\frac{\\pi}{4}$ and $F(0) = \\arctan(0) = 0$.',
          },
          {
            label: 'Apply FTC',
            content: '$$\\int_0^1 \\frac{1}{1 + x^2}\\,dx = \\bigl[\\arctan x\\bigr]_0^1 = \\frac{\\pi}{4} - 0 = \\frac{\\pi}{4}.$$',
          },
        ],
        takeaway: 'Do NOT attempt $\\ln(1 + x^2)$ for $\\frac{1}{1 + x^2}$ (there is no $2x$ in the numerator); $\\frac{1}{1 + x^2}$ is always $\\arctan x$!',
      },
      {
        expr: '(6x^2 - 4x + 5)',
        lo: '1',
        hi: '2',
        ans: 13,
        disp: '$13$',
        h: 'Antiderivative is $2x^3 - 2x^2 + 5x$.',
        e: '$[2x^3 - 2x^2 + 5x]_1^2 = (16 - 8 + 10) - (2 - 2 + 5) = 18 - 5 = 13$.',
        steps: [
          {
            label: 'Find the polynomial antiderivative $F(x)$',
            content: 'Integrate term by term: $F(x) = 6\\cdot\\frac{x^3}{3} - 4\\cdot\\frac{x^2}{2} + 5x = 2x^3 - 2x^2 + 5x$.',
          },
          {
            label: 'Evaluate $F(2)$ and $F(1)$ separately',
            content: 'At $x = 2$: $F(2) = 2(8) - 2(4) + 5(2) = 16 - 8 + 10 = 18$. At $x = 1$: $F(1) = 2(1) - 2(1) + 5(1) = 2 - 2 + 5 = 5$.',
          },
          {
            label: 'Subtract $F(2) - F(1)$',
            content: '$$\\int_1^2 (6x^2 - 4x + 5)\\,dx = 18 - 5 = 13.$$',
          },
        ],
        takeaway: 'Always wrap $F(a)$ in parentheses before subtracting so the minus sign distributes to every term of $F(a)$.',
      },
    ];
    for (const fc of ftcCases) {
      b.num({
        topic,
        sourceRef: 'HH §5.3',
        difficulty: 'Core',
        prompt: `Evaluate $\\int_{${fc.lo}}^{${fc.hi}} ${fc.expr}\\,dx$ using the Fundamental Theorem of Calculus.`,
        answer: fc.ans,
        display: fc.disp,
        tolerance: 0.02,
        hint: fc.h,
        explanation: fc.e,
        solutionSteps: fc.steps,
        takeaway: fc.takeaway,
      });
    }

    // 7.2 Net Change Theorem: F(b) = F(a) + int_a^b F'(t) dt (HH §5.3) — 6 problems
    const netCases: [number, number, number, string][] = [
      [12, 18, 30, 'water tank volume (gal)'],
      [50, -14, 36, 'battery charge (mAh)'],
      [4, 21, 25, 'particle position $s(t)$ (m)'],
      [100, -35, 65, 'snowpack depth (cm)'],
      [-8, 19, 11, 'position $x(t)$ (ft)'],
      [250, 75, 325, 'town population'],
    ];
    for (const [initVal, change, finalVal, ctx] of netCases) {
      const dirWord = change >= 0 ? `increased by $${change}$` : `decreased by $${Math.abs(change)}$`;
      b.num({
        topic,
        sourceRef: 'HH §5.3',
        difficulty: 'Core',
        prompt: `The ${ctx} is $F(2) = ${initVal}$ at $t = 2$, and the net rate integral is $\\int_2^7 F'(t)\\,dt = ${change}$. Find $F(7)$.`,
        answer: finalVal,
        display: `$${finalVal}$`,
        hint: 'Fundamental Theorem of Calculus (Net Change): $F(7) = F(2) + \\int_2^7 F\'(t)\\,dt$.',
        explanation: `$F(7) = ${initVal} + (${change}) = ${finalVal}$.`,
        solutionSteps: [
          {
            label: 'Write the Net Change Theorem (FTC) on $[2, 7]$',
            content: 'By the Fundamental Theorem of Calculus, $$\\int_2^7 F\'(t)\\,dt = F(7) - F(2) \\implies F(7) = F(2) + \\int_2^7 F\'(t)\\,dt.$$',
          },
          {
            label: 'Substitute the initial value and net change',
            content: `Plug in $F(2) = ${initVal}$ and $\\int_2^7 F'(t)\\,dt = ${change}$: $$F(7) = ${initVal} + (${change}).$$`,
          },
          {
            label: 'Compute $F(7)$ and interpret in context',
            content: `Simplifying gives $F(7) = ${finalVal}$: over $[2, 7]$, the ${ctx} ${dirWord} from $${initVal}$ to $${finalVal}$.`,
          },
        ],
        takeaway: 'Think "Final = Initial + Net Change": $\\int_a^b F\'(t)\\,dt$ alone is ONLY the change, never the final value—always add $F(a)$!',
      });
    }
  }

  // =========================================================================
  // TOPIC 8: FTC Part 2 (Accumulation) & Interpretation (14 problems)
  // =========================================================================
  {
    const topic = 'Accumulation & Interpretation';

    const accMcq: { p: string; c: string; d: string[]; h: string; e: string; steps: SolutionStep[]; takeaway: string }[] = [
      {
        p: 'Let $g(x) = \\int_2^x \\sqrt{t^3 + 1}\\,dt$. What is $g\'(x)$?',
        c: '$\\sqrt{x^3 + 1}$',
        d: ['$\\sqrt{x^3 + 1} - 3$', '$\\frac{3x^2}{2\\sqrt{x^3 + 1}}$', '$\\sqrt{x^3 + 1} + C$'],
        h: 'By FTC Part 2, $\\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x)$ — the lower constant $2$ disappears!',
        e: 'Directly by FTC Part 2, $g\'(x) = \\sqrt{x^3 + 1}$.',
        steps: [
          {
            label: 'Recall FTC Part 2 (differentiating an accumulation function)',
            content: 'If $f$ is continuous and $a$ is a constant, then $$\\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x).$$',
          },
          {
            label: 'Identify the integrand and limits',
            content: 'Here the lower limit is the constant $a = 2$, the upper limit is simply $x$, and the integrand is $f(t) = \\sqrt{t^3 + 1}$.',
          },
          {
            label: 'Replace the dummy variable $t$ with $x$',
            content: 'Differentiating eliminates the integral sign and the lower constant $2$ (whose derivative is $0$), yielding $$g\'(x) = \\sqrt{x^3 + 1}.$$',
          },
        ],
        takeaway: 'Never try to find an antiderivative of $\\sqrt{t^3 + 1}$ (none exists in elementary form!) and do NOT subtract $f(2) = 3$.',
      },
      {
        p: 'Let $g(x) = \\int_1^{x^3} \\cos(t)\\,dt$. What is $g\'(x)$?',
        c: '$3x^2 \\cos(x^3)$',
        d: ['$\\cos(x^3)$', '$-3x^2 \\sin(x^3)$', '$\\sin(x^3)$'],
        h: 'Combine FTC Part 2 with the Chain Rule: $f(u(x)) \\cdot u\'(x)$.',
        e: '$g\'(x) = \\cos(x^3) \\cdot \\frac{d}{dx}(x^3) = 3x^2\\cos(x^3)$.',
        steps: [
          {
            label: 'Express $g(x)$ as a composition for the Chain Rule',
            content: 'Let $H(u) = \\int_1^u \\cos(t)\\,dt$ and $u(x) = x^3$, so $g(x) = H(u(x))$.',
          },
          {
            label: 'Apply FTC Part 2 and the Chain Rule',
            content: 'By FTC Part 2, $H\'(u) = \\cos(u)$. By the Chain Rule, $$g\'(x) = H\'(u(x))\\cdot u\'(x) = \\cos(x^3) \\cdot \\frac{d}{dx}(x^3).$$',
          },
          {
            label: 'Simplify the product',
            content: 'Since $\\frac{d}{dx}(x^3) = 3x^2$, we obtain $$g\'(x) = 3x^2\\cos(x^3).$$',
          },
        ],
        takeaway: 'Do NOT differentiate the integrand $\\cos(t)$ into $-\\sin(t)$! FTC substitutes $u(x)$ into $f(t)$ unchanged, then multiplies by $u\'(x)$.',
      },
      {
        p: 'Let $h(x) = \\int_x^5 e^{t^2}\\,dt$. What is $h\'(x)$?',
        c: '$-e^{x^2}$',
        d: ['$e^{x^2}$', '$e^{25} - e^{x^2}$', '$-2x e^{x^2}$'],
        h: 'Flip the limits FIRST: $\\int_x^5 = -\\int_5^x$!',
        e: '$h(x) = -\\int_5^x e^{t^2}\\,dt \\implies h\'(x) = -e^{x^2}$.',
        steps: [
          {
            label: 'Reverse the limits so the variable $x$ is on top',
            content: 'Use $\\int_a^b = -\\int_b^a$ to rewrite $h(x)$ in standard FTC Part 2 form: $$h(x) = -\\int_5^x e^{t^2}\\,dt.$$',
          },
          {
            label: 'Apply FTC Part 2',
            content: 'Differentiating $\\int_5^x e^{t^2}\\,dt$ with respect to $x$ gives $e^{x^2}$ (the constant limit $5$ vanishes).',
          },
          {
            label: 'Keep the leading minus sign',
            content: 'Multiplying by $-1$ gives $$h\'(x) = -e^{x^2}.$$',
          },
        ],
        takeaway: 'Whenever the variable $x$ sits in the LOWER limit, flipping the limits puts a negative sign in front of the derivative.',
      },
      {
        p: 'Let $A(x) = \\int_0^x f(t)\\,dt$, where $f(t) > 0$ on $(0, 3)$ and $f(t) < 0$ on $(3, 7)$. Where does $A(x)$ attain its **local maximum**?',
        c: '$x = 3$',
        d: ['$x = 0$', '$x = 7$', 'Where $f\'(t) = 0$'],
        h: 'Remember $A\'(x) = f(x)$, so $A$ has a local max where $f$ changes from $+$ to $-$!',
        e: 'Since $A\'(x) = f(x)$ changes sign from positive to negative at $x = 3$, $A(x)$ reaches a local maximum at $x = 3$.',
        steps: [
          {
            label: 'Differentiate $A(x)$ using FTC Part 2',
            content: 'By FTC Part 2, the derivative of the accumulation function is $A\'(x) = f(x)$.',
          },
          {
            label: 'Analyze the sign of $A\'(x) = f(x)$',
            content: 'On $(0, 3)$, $A\'(x) = f(x) > 0$, so $A(x)$ is strictly increasing (accumulating positive area). On $(3, 7)$, $A\'(x) = f(x) < 0$, so $A(x)$ is strictly decreasing (accumulating negative area).',
          },
          {
            label: 'Apply the First Derivative Test',
            content: 'Because $A\'(x) = f(x)$ changes sign from $+$ to $-$ at $x = 3$, $A(x)$ attains its **local maximum at $x = 3$**.',
          },
        ],
        takeaway: 'For $A(x) = \\int_a^x f(t)\\,dt$, treat the graph of $f$ as the graph of $A\'$: zeros of $f$ give extrema of $A$, while extrema of $f$ give inflection points of $A$.',
      },
      {
        p: 'If $r(t)$ is the rate at which water flows into a tank in **gallons per minute** ($t$ in minutes), what are the units and meaning of $\\int_0^{10} r(t)\\,dt = 85$?',
        c: 'Total **85 gallons** of water flowed into the tank during the first $10$ minutes',
        d: [
          'The flow rate at $t = 10$ minutes is $85\\text{ gal/min}$',
          'The average flow rate was $85\\text{ gal/min}$',
          'Water volume increased at $85\\text{ gal/min}^2$',
        ],
        h: 'Integral units = (integrand units) $\\times$ (differential $dt$ units).',
        e: '$(\\text{gal/min}) \\times \\text{min} = \\text{gallons}$; the definite integral gives total net accumulation on $[0, 10]$.',
        steps: [
          {
            label: 'Determine the units of the definite integral',
            content: 'Each Riemann rectangle multiplies $r(t)$ by $\\Delta t$, so the units are $$\\frac{\\text{gal}}{\\text{min}} \\times \\text{min} = \\text{gallons}.$$',
          },
          {
            label: 'Apply the Net Change Theorem to the rate $r(t)$',
            content: 'Integrating an inflow rate $r(t)$ over $[0, 10]$ gives the total amount of water that entered the tank from $t = 0$ to $t = 10$ minutes.',
          },
          {
            label: 'State the contextual interpretation with limits and units',
            content: 'Thus $\\int_0^{10} r(t)\\,dt = 85$ means **85 gallons of water flowed into the tank during the first $10$ minutes**.',
          },
        ],
        takeaway: 'Every AP FRQ integral interpretation needs three ingredients: **what** changed, **how much (with units)**, and **over what time interval** ($t = 0$ to $t = 10$ min).',
      },
      {
        p: 'For a particle with velocity $v(t)$, what is the difference between $\\int_a^b v(t)\\,dt$ and $\\int_a^b |v(t)|\\,dt$?',
        c: '$\\int_a^b v(t)\\,dt$ is **net displacement**; $\\int_a^b |v(t)|\\,dt$ is **total distance traveled**',
        d: [
          'They are always equal',
          '$\\int_a^b v(t)\\,dt$ is total distance; $\\int_a^b |v(t)|\\,dt$ is acceleration',
          '$\\int_a^b v(t)\\,dt$ is average velocity',
        ],
        h: 'Velocity can be negative (backward motion), which cancels in displacement but adds in total distance.',
        e: 'Signed area under $v(t)$ gives net change in position (displacement); integrating speed $|v(t)|$ gives total distance.',
        steps: [
          {
            label: 'Interpret $\\int_a^b v(t)\\,dt$ via the Net Change Theorem',
            content: 'Since $v(t) = s\'(t)$, FTC gives $\\int_a^b v(t)\\,dt = s(b) - s(a)$, which is the **net displacement** (backward motion where $v < 0$ cancels forward motion where $v > 0$).',
          },
          {
            label: 'Interpret $\\int_a^b |v(t)|\\,dt$ using speed',
            content: 'Speed is $|v(t)| \\ge 0$, so every increment $|v(t)|\\,dt$ counts motion positively regardless of direction, giving **total distance traveled** on $[a, b]$.',
          },
          {
            label: 'Compare the two integrals',
            content: 'In general $\\left|\\int_a^b v(t)\\,dt\\right| \\le \\int_a^b |v(t)|\\,dt$, with equality only if the particle never changes direction on $[a, b]$.',
          },
        ],
        takeaway: 'Displacement = $\\int_a^b v(t)\\,dt$; Total distance = $\\int_a^b |v(t)|\\,dt$ (split at zeros of $v(t)$ if evaluating by hand).',
      },
      {
        p: 'Let $g(x) = \\int_3^x (t^2 - 4)\\,dt$. On which interval is $g(x)$ **concave UP**?',
        c: '$(0, \\infty)$',
        d: ['$(-2, 2)$', '$(2, \\infty)$', '$(-\\infty, -2) \\cup (2, \\infty)$'],
        h: '$g\'(x) = x^2 - 4$, so compute $g\'\'(x) = 2x$ and solve $g\'\'(x) > 0$!',
        e: '$g\'\'(x) = 2x > 0 \\iff x > 0$, so $g$ is concave up on $(0, \\infty)$.',
        steps: [
          {
            label: 'Compute $g\'(x)$ via FTC Part 2',
            content: 'Differentiating $g(x) = \\int_3^x (t^2 - 4)\\,dt$ directly yields $g\'(x) = x^2 - 4$.',
          },
          {
            label: 'Differentiate once more to find $g\'\'(x)$',
            content: 'Taking the derivative of $g\'(x) = x^2 - 4$ gives $g\'\'(x) = 2x$.',
          },
          {
            label: 'Solve $g\'\'(x) > 0$ for concave up',
            content: 'We have $g\'\'(x) = 2x > 0 \\iff x > 0$, so $g(x)$ is concave up on $(0, \\infty)$.',
          },
        ],
        takeaway: 'Don\'t confuse increasing ($g\' > 0$, i.e. $x^2 - 4 > 0$) with concave up ($g\'\' > 0$, i.e. $2x > 0$)!',
      },
      {
        p: 'Let $F(x) = \\int_{x}^{2x} \\ln(t)\\,dt$ ($x > 0$). What is $F\'(x)$?',
        c: '$2\\ln(2x) - \\ln(x)$',
        d: ['$\\ln(2x) - \\ln(x)$', '$\\frac{2}{2x} - \\frac{1}{x}$', '$2\\ln(2x)$'],
        h: 'Split at a constant $c$: $F(x) = \\int_c^{2x} \\ln t\\,dt - \\int_c^x \\ln t\\,dt$, then differentiate using Chain Rule.',
        e: '$F\'(x) = \\ln(2x)\\cdot 2 - \\ln(x)\\cdot 1 = 2\\ln(2x) - \\ln(x)$.',
        steps: [
          {
            label: 'Split the integral at a constant $c > 0$',
            content: 'Using interval additivity and limit reversal, $$F(x) = \\int_x^c \\ln(t)\\,dt + \\int_c^{2x} \\ln(t)\\,dt = \\int_c^{2x} \\ln(t)\\,dt - \\int_c^x \\ln(t)\\,dt.$$',
          },
          {
            label: 'Differentiate each integral using FTC Part 2 + Chain Rule',
            content: 'For the first term, $\\frac{d}{dx}\\int_c^{2x} \\ln(t)\\,dt = \\ln(2x)\\cdot\\frac{d}{dx}(2x) = 2\\ln(2x)$. For the second term, $\\frac{d}{dx}\\int_c^x \\ln(t)\\,dt = \\ln(x)\\cdot 1 = \\ln(x)$.',
          },
          {
            label: 'Subtract to obtain $F\'(x)$',
            content: '$$F\'(x) = 2\\ln(2x) - \\ln(x).$$',
          },
        ],
        takeaway: 'General Leibniz FTC rule: $\\frac{d}{dx}\\int_{u(x)}^{v(x)} f(t)\\,dt = f(v(x))v\'(x) - f(u(x))u\'(x)$.',
      },
    ];
    for (const q of accMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §5.3',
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

    // 6 numeric FTC-2 evaluations at a point
    const ftc2Num: { p: string; ans: number; disp: string; h: string; e: string; steps: SolutionStep[]; takeaway: string }[] = [
      {
        p: 'Let $g(x) = \\int_1^x (t^2 + 5)\\,dt$. Evaluate $g\'(3)$.',
        ans: 14,
        disp: '$14$',
        h: '$g\'(x) = x^2 + 5$.',
        e: '$g\'(3) = 3^2 + 5 = 14$.',
        steps: [
          {
            label: 'Apply FTC Part 2 to find $g\'(x)$',
            content: 'Because the lower limit is the constant $1$ and the upper limit is $x$, FTC Part 2 immediately gives $g\'(x) = x^2 + 5$.',
          },
          {
            label: 'Substitute $x = 3$',
            content: 'Evaluate $g\'(3) = 3^2 + 5 = 9 + 5$.',
          },
          {
            label: 'Simplify to the final value',
            content: '$$g\'(3) = 14.$$',
          },
        ],
        takeaway: 'When asked for $g\'(c)$, differentiate with FTC Part 2 FIRST—never waste time integrating and differentiating back!',
      },
      {
        p: 'Let $g(x) = \\int_4^x (t^2 + 5)\\,dt$. Evaluate $g(4)$.',
        ans: 0,
        disp: '$0$',
        h: 'Any definite integral from $4$ to $4$ has zero width!',
        e: '$g(4) = \\int_4^4 (t^2 + 5)\\,dt = 0$.',
        steps: [
          {
            label: 'Read the question carefully: $g(4)$, not $g\'(4)$',
            content: 'We are evaluating the accumulation function itself at $x = 4$: $$g(4) = \\int_4^4 (t^2 + 5)\\,dt.$$',
          },
          {
            label: 'Apply the zero-width integral property',
            content: 'For any integrable function $f$, $\\int_a^a f(t)\\,dt = 0$ because the interval $[4, 4]$ has width $0$.',
          },
          {
            label: 'State the result',
            content: '$$g(4) = 0.$$',
          },
        ],
        takeaway: 'Always check whether the prompt asks for $g(a)$ (equals $0$), $g\'(a)$ (equals $f(a)$), or $g\'\'(a)$ (equals $f\'(a)$)!',
      },
      {
        p: 'Let $g(x) = \\int_0^{x^2} (t + 1)\\,dt$. Evaluate $g\'(2)$.',
        ans: 20,
        disp: '$20$',
        h: '$g\'(x) = (x^2 + 1) \\cdot 2x$.',
        e: '$g\'(2) = (2^2 + 1)(2\\cdot 2) = 5 \\cdot 4 = 20$.',
        steps: [
          {
            label: 'Differentiate using FTC Part 2 and the Chain Rule',
            content: 'With $f(t) = t + 1$ and upper limit $u(x) = x^2$, $$g\'(x) = f(u(x))\\cdot u\'(x) = (x^2 + 1)\\cdot\\frac{d}{dx}(x^2) = (x^2 + 1)(2x).$$',
          },
          {
            label: 'Substitute $x = 2$',
            content: 'Plug $x = 2$ into both factors: $g\'(2) = (2^2 + 1)(2\\cdot 2) = (4 + 1)(4) = 5 \\cdot 4$.',
          },
          {
            label: 'Multiply to get the final answer',
            content: '$$g\'(2) = 20.$$',
          },
        ],
        takeaway: 'Watch for the missing Chain Rule factor $u\'(2) = 4$: without it, you would mistakenly get $5$ instead of $20$.',
      },
      {
        p: 'Let $g(x) = \\int_x^2 (3t + 1)\\,dt$. Evaluate $g\'(4)$.',
        ans: -13,
        disp: '$-13$',
        h: 'Flip limits: $g\'(x) = -(3x + 1)$.',
        e: '$g\'(4) = -(3(4) + 1) = -13$.',
        steps: [
          {
            label: 'Flip the limits of integration first',
            content: 'Rewrite $g(x) = \\int_x^2 (3t + 1)\\,dt = -\\int_2^x (3t + 1)\\,dt$.',
          },
          {
            label: 'Apply FTC Part 2 to find $g\'(x)$',
            content: 'Differentiating with respect to $x$ yields $g\'(x) = -(3x + 1)$.',
          },
          {
            label: 'Evaluate at $x = 4$',
            content: '$$g\'(4) = -(3(4) + 1) = -(12 + 1) = -13.$$',
          },
        ],
        takeaway: 'Having $x$ in the lower limit negates the derivative—even when $x = 4 > 2$!',
      },
      {
        p: 'Let $g(x) = \\int_1^x \\sqrt{t^2 + 9}\\,dt$. Evaluate $g\'(4)$.',
        ans: 5,
        disp: '$5$',
        h: '$g\'(x) = \\sqrt{x^2 + 9}$.',
        e: '$g\'(4) = \\sqrt{16 + 9} = 5$.',
        steps: [
          {
            label: 'Apply FTC Part 2',
            content: 'Because the lower limit is the constant $1$ and the upper limit is $x$, $g\'(x) = \\sqrt{x^2 + 9}$.',
          },
          {
            label: 'Substitute $x = 4$',
            content: 'Evaluating under the radical gives $g\'(4) = \\sqrt{4^2 + 9} = \\sqrt{16 + 9} = \\sqrt{25}$.',
          },
          {
            label: 'Simplify the square root',
            content: '$$g\'(4) = 5.$$',
          },
        ],
        takeaway: 'Notice $3$-$4$-$5$ right-triangle arithmetic makes $\\sqrt{4^2 + 9} = 5$ clean and exact without any antiderivative needed.',
      },
      {
        p: 'Let $g(x) = \\int_0^x (t^3 - 6t)\\,dt$. Evaluate $g\'\'(3)$.',
        ans: 21,
        disp: '$21$',
        h: '$g\'(x) = x^3 - 6x$, so differentiate once more to get $g\'\'(x) = 3x^2 - 6$.',
        e: '$g\'\'(3) = 3(9) - 6 = 21$.',
        steps: [
          {
            label: 'Find the first derivative $g\'(x)$ via FTC Part 2',
            content: 'By FTC Part 2, $g\'(x) = x^3 - 6x$.',
          },
          {
            label: 'Differentiate a second time to get $g\'\'(x)$',
            content: 'Applying the Power Rule to $g\'(x)$ yields $g\'\'(x) = 3x^2 - 6$.',
          },
          {
            label: 'Evaluate $g\'\'(3)$',
            content: '$$g\'\'(3) = 3(3^2) - 6 = 3(9) - 6 = 27 - 6 = 21.$$',
          },
        ],
        takeaway: 'For $g(x) = \\int_a^x f(t)\\,dt$, remember the ladder: $g\'(x) = f(x)$ and $g\'\'(x) = f\'(x)$.',
      },
    ];
    for (const q of ftc2Num) {
      b.num({
        topic,
        sourceRef: 'HH §5.3',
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
  // TOPIC 9: Average Value & Area Between Curves (12 problems)
  // =========================================================================
  {
    const topic = 'Average Value & Area Between Curves';

    // 9.1 Average value f_avg = 1/(b-a) int_a^b f(x) dx (HH §5.4) — 6 problems
    const avgCases: {
      expr: string;
      lo: number;
      hi: number;
      ans: number;
      disp: string;
      h: string;
      e: string;
      steps: SolutionStep[];
      takeaway: string;
    }[] = [
      {
        expr: 'x^2',
        lo: 0,
        hi: 3,
        ans: 3,
        disp: '$3$',
        h: '$f_{\\text{avg}} = \\frac{1}{3 - 0}\\int_0^3 x^2\\,dx$.',
        e: '$\\frac{1}{3}[\\frac{1}{3}x^3]_0^3 = \\frac{1}{3}(9) = 3$.',
        steps: [
          {
            label: 'Set up the average value formula on $[0, 3]$',
            content: 'Using $f_{\\text{avg}} = \\frac{1}{b - a}\\int_a^b f(x)\\,dx$ with $a = 0$ and $b = 3$: $$f_{\\text{avg}} = \\frac{1}{3 - 0}\\int_0^3 x^2\\,dx = \\frac{1}{3}\\int_0^3 x^2\\,dx.$$',
          },
          {
            label: 'Evaluate the definite integral via FTC',
            content: 'An antiderivative of $x^2$ is $F(x) = \\frac{1}{3}x^3$, so $$\\int_0^3 x^2\\,dx = \\left[\\frac{1}{3}x^3\\right]_0^3 = \\frac{27}{3} - 0 = 9.$$',
          },
          {
            label: 'Divide by the interval width $b - a = 3$',
            content: '$$f_{\\text{avg}} = \\frac{1}{3}(9) = 3.$$ (Sanity check: $0 \\le 3 \\le 9$, lying strictly between $f(0) = 0$ and $f(3) = 9$.)',
          },
        ],
        takeaway: 'Never forget the $\\frac{1}{b - a}$ factor in front! Check that $f_{\\text{avg}}$ lies between $\\min f$ and $\\max f$ on $[a, b]$.',
      },
      {
        expr: '3x^2 + 1',
        lo: 0,
        hi: 2,
        ans: 5,
        disp: '$5$',
        h: '$\\frac{1}{2}\\int_0^2 (3x^2 + 1)\\,dx$.',
        e: '$\\frac{1}{2}[x^3 + x]_0^2 = \\frac{1}{2}(10) = 5$.',
        steps: [
          {
            label: 'Set up $f_{\\text{avg}}$ on $[0, 2]$',
            content: 'With $b - a = 2 - 0 = 2$, $$f_{\\text{avg}} = \\frac{1}{2}\\int_0^2 (3x^2 + 1)\\,dx.$$',
          },
          {
            label: 'Find the antiderivative and evaluate the integral',
            content: 'Taking $F(x) = x^3 + x$: $$\\int_0^2 (3x^2 + 1)\\,dx = \\bigl[x^3 + x\\bigr]_0^2 = (2^3 + 2) - 0 = 8 + 2 = 10.$$',
          },
          {
            label: 'Divide by the width $2$',
            content: '$$f_{\\text{avg}} = \\frac{1}{2}(10) = 5.$$',
          },
        ],
        takeaway: 'Compare with the naive endpoint average $\\frac{f(0)+f(2)}{2} = \\frac{1+13}{2} = 7$: because $3x^2+1$ is concave up, the true average ($5$) is smaller than $7$.',
      },
      {
        expr: '4x^3',
        lo: 1,
        hi: 3,
        ans: 40,
        disp: '$40$',
        h: '$\\frac{1}{3 - 1}\\int_1^3 4x^3\\,dx$.',
        e: '$\\frac{1}{2}[x^4]_1^3 = \\frac{1}{2}(81 - 1) = 40$.',
        steps: [
          {
            label: 'Set up the average value formula on $[1, 3]$',
            content: 'The interval width is $b - a = 3 - 1 = 2$, so $$f_{\\text{avg}} = \\frac{1}{3 - 1}\\int_1^3 4x^3\\,dx = \\frac{1}{2}\\int_1^3 4x^3\\,dx.$$',
          },
          {
            label: 'Integrate using FTC',
            content: 'An antiderivative of $4x^3$ is $F(x) = x^4$, giving $$\\int_1^3 4x^3\\,dx = \\bigl[x^4\\bigr]_1^3 = 3^4 - 1^4 = 81 - 1 = 80.$$',
          },
          {
            label: 'Divide by $b - a = 2$',
            content: '$$f_{\\text{avg}} = \\frac{80}{2} = 40.$$',
          },
        ],
        takeaway: 'Watch the lower limit $a = 1$: subtract $1^4 = 1$, and divide by $3 - 1 = 2$ (not by $3$!).',
      },
      {
        expr: '2x + 5',
        lo: 1,
        hi: 5,
        ans: 11,
        disp: '$11$',
        h: 'For a linear function, average value equals its midpoint height $f(3)$!',
        e: '$\\frac{1}{4}[x^2 + 5x]_1^5 = \\frac{1}{4}(50 - 6) = 11$.',
        steps: [
          {
            label: 'Set up the average value integral on $[1, 5]$',
            content: 'With width $b - a = 5 - 1 = 4$: $$f_{\\text{avg}} = \\frac{1}{4}\\int_1^5 (2x + 5)\\,dx.$$',
          },
          {
            label: 'Evaluate $\\int_1^5 (2x + 5)\\,dx$ via FTC',
            content: 'Using $F(x) = x^2 + 5x$: $F(5) = 25 + 25 = 50$ and $F(1) = 1 + 5 = 6$, so $\\int_1^5 (2x + 5)\\,dx = 50 - 6 = 44$.',
          },
          {
            label: 'Divide by $4$ and cross-check by linearity',
            content: '$$f_{\\text{avg}} = \\frac{44}{4} = 11.$$ Check: for a linear function, $f_{\\text{avg}} = f\\!\\left(\\frac{1+5}{2}\\right) = f(3) = 2(3) + 5 = 11$.',
          },
        ],
        takeaway: 'For ANY linear function on $[a, b]$, $f_{\\text{avg}} = \\frac{f(a) + f(b)}{2} = f\\!\\left(\\frac{a+b}{2}\\right)$—an instant sanity check!',
      },
      {
        expr: '\\sqrt{x}',
        lo: 0,
        hi: 4,
        ans: 4 / 3,
        disp: '$\\frac{4}{3}$',
        h: '$\\frac{1}{4}[\\frac{2}{3}x^{3/2}]_0^4$.',
        e: '$\\frac{1}{4}\\cdot\\frac{2}{3}(8) = \\frac{4}{3}$.',
        steps: [
          {
            label: 'Set up $f_{\\text{avg}}$ on $[0, 4]$',
            content: 'With width $4 - 0 = 4$ and $\\sqrt{x} = x^{1/2}$: $$f_{\\text{avg}} = \\frac{1}{4}\\int_0^4 x^{1/2}\\,dx.$$',
          },
          {
            label: 'Compute the definite integral',
            content: 'An antiderivative is $F(x) = \\frac{2}{3}x^{3/2}$. Since $4^{3/2} = (\\sqrt{4})^3 = 2^3 = 8$: $$\\int_0^4 x^{1/2}\\,dx = \\frac{2}{3}(8) - 0 = \\frac{16}{3}.$$',
          },
          {
            label: 'Divide by the interval width $4$',
            content: '$$f_{\\text{avg}} = \\frac{1}{4}\\cdot\\frac{16}{3} = \\frac{4}{3}.$$',
          },
        ],
        takeaway: 'Geometrically, a rectangle of width $4$ and height $\\frac{4}{3}$ has area $\\frac{16}{3}$, matching the exact area under $y = \\sqrt{x}$ on $[0, 4]$.',
      },
      {
        expr: '\\sin x',
        lo: 0,
        hi: Math.PI,
        ans: 2 / Math.PI,
        disp: '$\\frac{2}{\\pi}$',
        h: '$\\frac{1}{\\pi}\\int_0^\\pi \\sin x\\,dx = \\frac{2}{\\pi}$.',
        e: '$\\frac{1}{\\pi}[-\\cos x]_0^\\pi = \\frac{2}{\\pi} \\approx 0.637$.',
        steps: [
          {
            label: 'Set up the average value formula on $[0, \\pi]$',
            content: 'The interval length is $\\pi - 0 = \\pi$, so $$f_{\\text{avg}} = \\frac{1}{\\pi}\\int_0^\\pi \\sin x\\,dx.$$',
          },
          {
            label: 'Evaluate $\\int_0^\\pi \\sin x\\,dx$',
            content: 'With $F(x) = -\\cos x$: $$\\int_0^\\pi \\sin x\\,dx = \\bigl[-\\cos x\\bigr]_0^\\pi = (-\\cos\\pi) - (-\\cos 0) = 1 - (-1) = 2.$$',
          },
          {
            label: 'Divide by $\\pi$',
            content: '$$f_{\\text{avg}} = \\frac{2}{\\pi} \\approx 0.637.$$',
          },
        ],
        takeaway: 'Notice $\\frac{2}{\\pi} \\approx 0.637$ lies between $0$ and $1$ and is higher than $0.5$ because $\\sin x$ is concave down on $[0, \\pi]$.',
      },
    ];
    for (const ac of avgCases) {
      const hiStr = ac.hi === Math.PI ? '\\pi' : String(ac.hi);
      b.num({
        topic,
        sourceRef: 'HH §5.4',
        difficulty: 'Core',
        prompt: `Find the **average value** of $f(x) = ${ac.expr}$ on $[${ac.lo}, ${hiStr}]$.`,
        answer: ac.ans,
        display: ac.disp,
        tolerance: 0.02,
        hint: ac.h,
        explanation: ac.e,
        solutionSteps: ac.steps,
        takeaway: ac.takeaway,
      });
    }

    // 9.2 Area between two curves (HH §5.4) — 6 problems
    const areaBetween: { p: string; ans: number; disp: string; h: string; e: string; steps: SolutionStep[]; takeaway: string }[] = [
      {
        p: 'Find the area enclosed between $y = x$ and $y = x^2$ on $[0, 1]$.',
        ans: 1 / 6,
        disp: '$\\frac{1}{6}$',
        h: 'On $[0, 1]$, $x \\ge x^2$, so integrate $\\int_0^1 (x - x^2)\\,dx$.',
        e: '$\\left[\\frac{1}{2}x^2 - \\frac{1}{3}x^3\\right]_0^1 = \\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}$.',
        steps: [
          {
            label: 'Determine which curve is on top on $[0, 1]$',
            content: 'Check the intersection points $x = x^2 \\implies x(x - 1) = 0 \\implies x = 0, 1$. At the test point $x = \\frac{1}{2}$, $y = \\frac{1}{2} > \\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$, so $y = x$ is the upper curve and $y = x^2$ is the lower curve.',
          },
          {
            label: 'Set up the area integral $\\int_a^b (\\text{top} - \\text{bottom})\\,dx$',
            content: '$$A = \\int_0^1 (x - x^2)\\,dx.$$',
          },
          {
            label: 'Find the antiderivative and evaluate at $1$ and $0$',
            content: '$$A = \\left[\\frac{1}{2}x^2 - \\frac{1}{3}x^3\\right]_0^1 = \\left(\\frac{1}{2} - \\frac{1}{3}\\right) - 0 = \\frac{3 - 2}{6} = \\frac{1}{6}.$$',
          },
        ],
        takeaway: 'Always test an interior point to confirm top vs. bottom—for $0 < x < 1$, linear $x$ lies ABOVE quadratic $x^2$!',
      },
      {
        p: 'Find the area enclosed between $y = 4 - x^2$ and $y = 0$ on $[-2, 2]$.',
        ans: 32 / 3,
        disp: '$\\frac{32}{3}$',
        h: 'Use even symmetry: $2\\int_0^2 (4 - x^2)\\,dx$.',
        e: '$2\\left[4x - \\frac{1}{3}x^3\\right]_0^2 = 2\\left(8 - \\frac{8}{3}\\right) = \\frac{32}{3}$.',
        steps: [
          {
            label: 'Verify the top/bottom curves and symmetry on $[-2, 2]$',
            content: 'On $[-2, 2]$, $4 - x^2 \\ge 0$, so $y = 4 - x^2$ lies above $y = 0$. Since $4 - x^2$ is even on the symmetric interval $[-2, 2]$, $$A = \\int_{-2}^2 (4 - x^2)\\,dx = 2\\int_0^2 (4 - x^2)\\,dx.$$',
          },
          {
            label: 'Find the antiderivative $F(x)$',
            content: 'Integrating term by term gives $F(x) = 4x - \\frac{1}{3}x^3$.',
          },
          {
            label: 'Evaluate $2[F(2) - F(0)]$ and simplify',
            content: '$$A = 2\\left[4x - \\frac{1}{3}x^3\\right]_0^2 = 2\\left(8 - \\frac{8}{3} - 0\\right) = 2\\left(\\frac{16}{3}\\right) = \\frac{32}{3}.$$',
          },
        ],
        takeaway: 'Using even symmetry ($2\\int_0^2$) turns the lower limit into $0$, cutting sign errors in half!',
      },
      {
        p: 'Find the area enclosed between $y = 2x$ and $y = x^2$ (between their intersection points).',
        ans: 4 / 3,
        disp: '$\\frac{4}{3}$',
        h: 'Intersections: $x^2 = 2x \\implies x = 0, 2$. Integrate $\\int_0^2 (2x - x^2)\\,dx$.',
        e: '$\\left[x^2 - \\frac{1}{3}x^3\\right]_0^2 = 4 - \\frac{8}{3} = \\frac{4}{3}$.',
        steps: [
          {
            label: 'Find the points of intersection',
            content: 'Set the curves equal: $x^2 = 2x \\implies x^2 - 2x = 0 \\implies x(x - 2) = 0$, giving limits $x = 0$ and $x = 2$.',
          },
          {
            label: 'Identify top vs. bottom curve on $[0, 2]$',
            content: 'Test $x = 1$: the line gives $2(1) = 2$ and the parabola gives $1^2 = 1$, so $y = 2x$ is on top: $$A = \\int_0^2 (2x - x^2)\\,dx.$$',
          },
          {
            label: 'Antidifferentiate and evaluate via FTC',
            content: '$$A = \\left[x^2 - \\frac{1}{3}x^3\\right]_0^2 = \\left(4 - \\frac{8}{3}\\right) - 0 = \\frac{12 - 8}{3} = \\frac{4}{3}.$$',
          },
        ],
        takeaway: 'When limits aren\'t stated explicitly, solve $f(x) = g(x)$ first to find the exact intersection bounds.',
      },
      {
        p: 'Find the area enclosed between $y = 6 - x^2$ and $y = 2$.',
        ans: 32 / 3,
        disp: '$\\frac{32}{3}$',
        h: 'Intersections: $6 - x^2 = 2 \\implies x = \\pm 2$. Integrate $\\int_{-2}^2 ((6 - x^2) - 2)\\,dx$.',
        e: '$2\\int_0^2 (4 - x^2)\\,dx = \\frac{32}{3}$.',
        steps: [
          {
            label: 'Find the intersection points of $y = 6 - x^2$ and $y = 2$',
            content: 'Set $6 - x^2 = 2 \\implies x^2 = 4 \\implies x = -2$ and $x = 2$.',
          },
          {
            label: 'Set up top minus bottom and apply even symmetry',
            content: 'At $x = 0$, $6 - 0^2 = 6 > 2$, so $y = 6 - x^2$ is the upper curve. Simplifying the integrand gives $(6 - x^2) - 2 = 4 - x^2$, which is even: $$A = \\int_{-2}^2 (4 - x^2)\\,dx = 2\\int_0^2 (4 - x^2)\\,dx.$$',
          },
          {
            label: 'Evaluate using FTC',
            content: '$$A = 2\\left[4x - \\frac{1}{3}x^3\\right]_0^2 = 2\\left(8 - \\frac{8}{3}\\right) = 2\\left(\\frac{16}{3}\\right) = \\frac{32}{3}.$$',
          },
        ],
        takeaway: 'Shifting both curves down by $2$ leaves the enclosed area identical to the region between $y = 4 - x^2$ and $y = 0$.',
      },
      {
        p: 'Find the area between $y = \\sqrt{x}$ and $y = x$ on $[0, 1]$.',
        ans: 1 / 6,
        disp: '$\\frac{1}{6}$',
        h: 'On $[0, 1]$, $\\sqrt{x} \\ge x$, so compute $\\int_0^1 (x^{1/2} - x)\\,dx$.',
        e: '$\\left[\\frac{2}{3}x^{3/2} - \\frac{1}{2}x^2\\right]_0^1 = \\frac{2}{3} - \\frac{1}{2} = \\frac{1}{6}$.',
        steps: [
          {
            label: 'Check which curve is on top on $[0, 1]$',
            content: 'At $x = \\frac{1}{4}$, $\\sqrt{\\frac{1}{4}} = \\frac{1}{2} > \\frac{1}{4}$, so $y = \\sqrt{x} = x^{1/2}$ lies above $y = x$ on $[0, 1]$.',
          },
          {
            label: 'Set up the integral and find an antiderivative',
            content: '$$A = \\int_0^1 (x^{1/2} - x)\\,dx, \\qquad F(x) = \\frac{2}{3}x^{3/2} - \\frac{1}{2}x^2.$$',
          },
          {
            label: 'Evaluate $F(1) - F(0)$',
            content: '$$A = \\left(\\frac{2}{3}(1) - \\frac{1}{2}(1)\\right) - 0 = \\frac{4 - 3}{6} = \\frac{1}{6}.$$',
          },
        ],
        takeaway: 'Notice $y = \\sqrt{x}$ is the reflection of $y = x^2$ across the line $y = x$, so this region is congruent to the one between $y = x$ and $y = x^2$ (both have area $\\frac{1}{6}$)!',
      },
      {
        p: 'Find the area bounded by $y = 3x^2$ and $y = 12$ on $[-2, 2]$.',
        ans: 32,
        disp: '$32$',
        h: 'Top curve is $y = 12$, bottom is $y = 3x^2$. Integrate $2\\int_0^2 (12 - 3x^2)\\,dx$.',
        e: '$2\\left[12x - x^3\\right]_0^2 = 2(24 - 8) = 32$.',
        steps: [
          {
            label: 'Verify intersections and top/bottom curves on $[-2, 2]$',
            content: 'At $x = \\pm 2$, $3(\\pm 2)^2 = 12$, matching $y = 12$. At $x = 0$, $12 > 0$, so $y = 12$ is on top and $y = 3x^2$ is on bottom.',
          },
          {
            label: 'Set up the integral using even symmetry',
            content: 'Because $12 - 3x^2$ is even on $[-2, 2]$, $$A = \\int_{-2}^2 (12 - 3x^2)\\,dx = 2\\int_0^2 (12 - 3x^2)\\,dx.$$',
          },
          {
            label: 'Antidifferentiate and evaluate via FTC',
            content: 'With $F(x) = 12x - x^3$: $$A = 2\\bigl[12x - x^3\\bigr]_0^2 = 2\\bigl((24 - 8) - 0\\bigr) = 2(16) = 32.$$',
          },
        ],
        takeaway: 'Area must always be positive—if you ever get a negative result when finding area between curves, you reversed top and bottom!',
      },
    ];
    for (const ab of areaBetween) {
      b.num({
        topic,
        sourceRef: 'HH §5.4',
        difficulty: 'Standard',
        prompt: ab.p,
        answer: ab.ans,
        display: ab.disp,
        tolerance: 0.02,
        hint: ab.h,
        explanation: ab.e,
        solutionSteps: ab.steps,
        takeaway: ab.takeaway,
      });
    }
  }

  return b.build();
}
