import type { PracticeBankProblem, SolutionStep } from '../../types/study';
import { BankBuilder, fmtDec, fmtFrac } from './helpers';

export function buildModule5Bank(): PracticeBankProblem[] {
  const b = new BankBuilder('module-5', 'm5-b');

  // =========================================================================
  // TOPIC 1: Open-Top & Closed Boxes (20 problems)
  // =========================================================================
  {
    const topic = 'Open-Top & Closed Boxes';

    // 1.1 Packet #25 family: Open-top square-base box, fixed V => x = cbrt(2V), h = x/2 — 8 problems
    // Choose x0 even so V = x0^3 / 2 is an exact integer!
    const openBoxCases: [number, 'x' | 'h' | 'S'][] = [
      [40, 'x'],  // V = 32,000 (Packet #25 exact!) => x = 40
      [40, 'h'],  // h = 20
      [40, 'S'],  // S = 40^2 + 4(40)(20) = 4800
      [10, 'x'],  // V = 500 => x = 10
      [10, 'h'],  // h = 5
      [6, 'x'],   // V = 108 => x = 6
      [8, 'S'],   // V = 256 => x = 8, h = 4, S = 192
      [20, 'x'],  // V = 4000 => x = 20
    ];
    for (const [x0, ask] of openBoxCases) {
      const V = (x0 * x0 * x0) / 2;
      const h0 = x0 / 2;
      const S0 = 3 * x0 * x0;
      const ans = ask === 'x' ? x0 : ask === 'h' ? h0 : S0;
      const askText =
        ask === 'x'
          ? 'the optimal **base side length** $x$ (in cm)'
          : ask === 'h'
            ? 'the optimal **height** $h$ (in cm)'
            : 'the **minimum surface area** $S$ (in $\\text{cm}^2$)';
      b.num({
        topic,
        sourceRef: 'HH §4.3 • Packet #25',
        difficulty: ask === 'S' ? 'Standard' : 'Core',
        prompt: `An open-top box with a square base ($x \\times x$) must hold a volume of $${V.toLocaleString('en-US')}\\text{ cm}^3$. Find ${askText} that minimizes the total material (surface area).`,
        answer: ans,
        display: `$${ans}$`,
        hint: `Substitute $h = \\frac{${V}}{x^2}$ into $S(x) = x^2 + 4xh = x^2 + \\frac{${4 * V}}{x}$ and set $S'(x) = 0$.`,
        explanation: `$S'(x) = 2x - \\frac{${4 * V}}{x^2} = 0 \\implies x^3 = ${2 * V} \\implies x = ${x0}\\text{ cm}$, $h = ${h0}\\text{ cm}$, and $S_{\\min} = ${x0}^2 + 4(${x0})(${h0}) = ${S0}\\text{ cm}^2$.`,
        solutionSteps: [
          {
            label: 'Write objective & constraint',
            content: `Let $x > 0$ be the square base side and $h > 0$ the height. The open-top surface area (1 base + 4 sides) is $S = x^2 + 4xh$, subject to the volume constraint $x^2 h = ${V.toLocaleString('en-US')}$.`,
          },
          {
            label: 'Reduce to one variable',
            content: `Solve the constraint for $h = \\frac{${V}}{x^2}$ and substitute into $S$: $$S(x) = x^2 + 4x\\left(\\frac{${V}}{x^2}\\right) = x^2 + \\frac{${4 * V}}{x}, \\quad x > 0.$$`,
          },
          {
            label: 'Differentiate & find critical point',
            content: `Set $S'(x) = 0$: $$S'(x) = 2x - \\frac{${4 * V}}{x^2} = 0 \\implies 2x^3 = ${4 * V} \\implies x^3 = ${2 * V} \\implies x = ${x0}\\text{ cm}.$$`,
          },
          {
            label: 'Verify minimum & evaluate',
            content: `Since $S''(x) = 2 + \\frac{${8 * V}}{x^3} > 0$ for all $x > 0$, $S$ is strictly concave up on $(0, \\infty)$, so $x = ${x0}\\text{ cm}$ gives the global minimum. Then $h = \\frac{${V}}{${x0}^2} = ${h0}\\text{ cm}$ and $S_{\\min} = ${x0}^2 + 4(${x0})(${h0}) = ${S0}\\text{ cm}^2$, so the requested value is $${ans}$.`,
          },
        ],
        takeaway: 'Every fixed-volume open-top square-base box minimizes surface area when $h = \\frac{1}{2}x$ (half as tall as it is wide).',
      });
    }

    // 1.2 Closed square-base box: V fixed => optimal is a cube x = h = cbrt(V) — 4 problems
    for (const x0 of [3, 4, 5, 10]) {
      const V = x0 * x0 * x0;
      const S0 = 6 * x0 * x0;
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Core',
        prompt: `A **closed** rectangular box with a square base must hold a volume of $${V}\\text{ m}^3$. Find the **minimum surface area** (in $\\text{m}^2$) of the box.`,
        answer: S0,
        display: `$${S0}\\text{ m}^2$`,
        hint: `Minimize $S(x) = 2x^2 + 4xh = 2x^2 + \\frac{${4 * V}}{x}$. (Hint: a closed box minimizes area when it is a cube!)`,
        explanation: `$S'(x) = 4x - \\frac{${4 * V}}{x^2} = 0 \\implies x^3 = ${V} \\implies x = h = ${x0}\\text{ m}$. Minimum surface area $= 6(${x0})^2 = ${S0}\\text{ m}^2$.`,
        solutionSteps: [
          {
            label: 'Write objective & constraint',
            content: `A closed square-base box has bottom, top, and 4 side faces, so $S = 2x^2 + 4xh$, subject to $x^2 h = ${V}$ ($x > 0$).`,
          },
          {
            label: 'Eliminate $h$',
            content: `Substitute $h = \\frac{${V}}{x^2}$ into $S$: $$S(x) = 2x^2 + 4x\\left(\\frac{${V}}{x^2}\\right) = 2x^2 + \\frac{${4 * V}}{x}, \\quad x > 0.$$`,
          },
          {
            label: 'Solve $S\'(x) = 0$',
            content: `$$S'(x) = 4x - \\frac{${4 * V}}{x^2} = 0 \\implies 4x^3 = ${4 * V} \\implies x^3 = ${V} \\implies x = ${x0}\\text{ m}.$$`,
          },
          {
            label: 'Verify global minimum & compute $S_{\\min}$',
            content: `Because $S''(x) = 4 + \\frac{${8 * V}}{x^3} > 0$ on $(0, \\infty)$, $x = ${x0}\\text{ m}$ yields the absolute minimum. With $h = \\frac{${V}}{${x0}^2} = ${x0}\\text{ m}$ (a cube), $S_{\\min} = 2(${x0})^2 + 4(${x0})(${x0}) = 6(${x0})^2 = ${S0}\\text{ m}^2$.`,
          },
        ],
        takeaway: 'Among all closed rectangular boxes of fixed volume, the cube ($x = h = \\sqrt[3]{V}$) always minimizes surface area.',
      });
    }

    // 1.3 Open box with different costs for base ($c_b) vs. sides ($c_s) — 4 problems
    // C(x) = c_b x^2 + 4 c_s (V / x) => C'(x) = 2 c_b x - 4 c_s V / x^2 = 0 => x^3 = (2 c_s V) / c_b
    const costBoxCases: [number, number, number][] = [
      [4, 2, 8],   // c_b=4, c_s=2, x0=2 => V = c_b x^3 / (2 c_s) = 4*8/4 = 8 -> x=2
      [6, 3, 27],  // x=3
      [8, 2, 64],  // x^3 = 4*64/8 = 32? Wait: let's compute V directly from x0!
      [10, 5, 125],
    ];
    for (const [cb, cs, x0] of [[4, 2, 2], [6, 3, 3], [8, 2, 4], [10, 5, 5]] as [number, number, number][]) {
      // x0^3 = 2 cs V / cb => V = cb * x0^3 / (2 * cs)
      const V = (cb * x0 * x0 * x0) / (2 * cs);
      const h0 = V / (x0 * x0);
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Challenge',
        prompt: `An open-top square-base box must have volume $${V}\\text{ ft}^3$. Base material costs $\\$${cb}/\\text{ft}^2$ and side material costs $\\$${cs}/\\text{ft}^2$. Find the base side length $x$ (in ft) that minimizes total cost.`,
        answer: x0,
        display: `$x = ${x0}\\text{ ft}$`,
        hint: `Write $C(x) = ${cb}x^2 + ${4 * cs}xh = ${cb}x^2 + \\frac{${4 * cs * V}}{x}$ and solve $C'(x) = 0$.`,
        explanation: `$C'(x) = ${2 * cb}x - \\frac{${4 * cs * V}}{x^2} = 0 \\implies x^3 = ${x0 * x0 * x0} \\implies x = ${x0}\\text{ ft}$ (with $h = ${fmtDec(h0, 2)}\\text{ ft}$).`,
        solutionSteps: [
          {
            label: 'Set up cost objective & constraint',
            content: `Base area is $x^2$ (at $\\$${cb}/\\text{ft}^2$) and total side area is $4xh$ (at $\\$${cs}/\\text{ft}^2$), so $C = ${cb}x^2 + ${cs}(4xh) = ${cb}x^2 + ${4 * cs}xh$, subject to $x^2 h = ${V}$ ($x > 0$).`,
          },
          {
            label: 'Express $C$ in terms of $x$',
            content: `Substitute $h = \\frac{${V}}{x^2}$: $$C(x) = ${cb}x^2 + ${4 * cs}x\\left(\\frac{${V}}{x^2}\\right) = ${cb}x^2 + \\frac{${4 * cs * V}}{x}.$$`,
          },
          {
            label: 'Differentiate & solve $C\'(x) = 0$',
            content: `$$C'(x) = ${2 * cb}x - \\frac{${4 * cs * V}}{x^2} = 0 \\implies ${2 * cb}x^3 = ${4 * cs * V} \\implies x^3 = ${x0 * x0 * x0} \\implies x = ${x0}\\text{ ft}.$$`,
          },
          {
            label: 'Verify global minimum',
            content: `Since $C''(x) = ${2 * cb} + \\frac{${8 * cs * V}}{x^3} > 0$ for all $x > 0$, $C$ is strictly concave up on $(0, \\infty)$. Thus $x = ${x0}\\text{ ft}$ (with $h = \\frac{${V}}{${x0 * x0}} = ${fmtDec(h0, 2)}\\text{ ft}$) uniquely minimizes total cost.`,
          },
        ],
        takeaway: 'When the base costs more per unit area than the sides, the optimal box becomes taller and narrower to shrink the expensive base.',
      });
    }
    void costBoxCases;

    // 1.4 Cut-corners square cardboard sheet (side L, cut x from each corner) => x = L/6 — 4 problems
    for (const L of [6, 12, 18, 24]) {
      const xOpt = L / 6;
      const maxV = xOpt * (L - 2 * xOpt) * (L - 2 * xOpt);
      b.num({
        topic,
        sourceRef: 'HH §4.2, §4.3',
        difficulty: 'Standard',
        prompt: `An open-top box is made by cutting equal $x \\times x$ squares from the four corners of a $${L}\\text{ in} \\times ${L}\\text{ in}$ cardboard square and folding up the sides. What cut size $x$ (in inches) maximizes the volume?`,
        answer: xOpt,
        display: `$x = ${xOpt}\\text{ in}$`,
        hint: `Maximize $V(x) = x(${L} - 2x)^2$ on $(0, ${L / 2})$.`,
        explanation: `$V'(x) = (${L} - 2x)^2 + x \\cdot 2(${L} - 2x)(-2) = (${L} - 2x)(${L} - 6x) = 0$. On $(0, ${L / 2})$, $x = \\frac{${L}}{6} = ${xOpt}\\text{ in}$ (yielding $V_{\\max} = ${maxV}\\text{ in}^3$).`,
        solutionSteps: [
          {
            label: 'Formulate volume & feasible domain',
            content: `Cutting an $x \\times x$ square from each corner leaves base dimensions $(${L} - 2x) \\times (${L} - 2x)$ and height $x$. For positive dimensions, $0 < x < ${L / 2}$, with $$V(x) = x(${L} - 2x)^2 = ${L * L}x - ${4 * L}x^2 + 4x^3.$$`,
          },
          {
            label: 'Differentiate & factor',
            content: `$$V'(x) = ${L * L} - ${8 * L}x + 12x^2 = (${L} - 2x)(${L} - 6x).$$`,
          },
          {
            label: 'Find interior critical point',
            content: `Setting $V'(x) = 0$ gives $x = ${L / 2}$ (degenerate endpoint where $V = 0$) or $x = \\frac{${L}}{6} = ${xOpt}\\text{ in}$, which lies inside $(0, ${L / 2})$.`,
          },
          {
            label: 'Verify global maximum',
            content: `Check $V''(x) = 24x - ${8 * L}$: at $x = ${xOpt}$, $V''(${xOpt}) = ${24 * xOpt - 8 * L} < 0$. Also $V(0) = V(${L / 2}) = 0$, while $V(${xOpt}) = ${xOpt}(${L - 2 * xOpt})^2 = ${maxV}\\text{ in}^3$, confirming the global maximum at $x = ${xOpt}\\text{ in}$.`,
          },
        ],
        takeaway: 'For any $L \\times L$ square sheet, cutting $x = L/6$ from each corner always maximizes volume — and always reject the $x = L/2$ root because it flattens the base to zero.',
      });
    }
  }

  // =========================================================================
  // TOPIC 2: Printed Posters, Pages & Margins (18 problems)
  // =========================================================================
  {
    const topic = 'Posters, Pages & Margins';

    // 2.1 Packet #26 family: Fixed total area A, side margins m_s (total 2m_s), top+bottom margins m_v
    // Printed area P(w) = (w - 2m_s)(A/w - m_v) => w = sqrt(2 m_s A / m_v) — 10 problems
    const posterCases: [number, number, number, 'w' | 'h'][] = [
      [180, 2, 3, 'w'],  // Packet #26 exact: w = sqrt(120) = 2 sqrt(30)
      [180, 2, 3, 'h'],  // Packet #26 exact: h = 3 sqrt(30)
      [200, 2, 4, 'w'],  // w = sqrt(100) = 10
      [200, 2, 4, 'h'],  // h = 20
      [300, 2, 6, 'w'],  // w = sqrt(100) = 10
      [288, 2, 4, 'w'],  // w = sqrt(144) = 12
      [288, 2, 4, 'h'],  // h = 24
      [150, 2, 3, 'w'],  // w = sqrt(100) = 10
      [432, 3, 4, 'w'],  // w = sqrt(324) = 18
      [432, 3, 4, 'h'],  // h = 24
    ];
    for (const [A, mx, my, ask] of posterCases) {
      const w2 = (mx * A) / my;
      const wOpt = Math.sqrt(w2);
      const hOpt = A / wOpt;
      const ans = ask === 'w' ? wOpt : hOpt;
      const sideM = mx / 2;
      const wUpper = A / my;
      const wExact = Number.isInteger(wOpt) ? `${wOpt}` : `\\sqrt{${w2}} \\approx ${fmtDec(wOpt, 3)}`;
      const hExact = Number.isInteger(hOpt) ? `${hOpt}` : `\\frac{${A}}{\\sqrt{${w2}}} \\approx ${fmtDec(hOpt, 3)}`;
      b.num({
        topic,
        sourceRef: 'HH §4.3 • Packet #26',
        difficulty: Number.isInteger(wOpt) ? 'Standard' : 'Challenge',
        prompt: `A rectangular poster has a fixed total area of $${A}\\text{ in}^2$. The left and right margins are each $${sideM}\\text{ in}$ (total horizontal margin $${mx}\\text{ in}$), and the top and bottom margins total $${my}\\text{ in}$. Find the overall poster **${ask === 'w' ? 'width $w$' : 'height $h$'}** (in inches) that maximizes the printed area.`,
        answer: ans,
        display: `$${fmtDec(ans, 3)}\\text{ in}$`,
        tolerance: 0.03,
        hint: `Maximize $P(w) = (w - ${mx})\\left(\\frac{${A}}{w} - ${my}\\right)$ by setting $P'(w) = -${my} + \\frac{${mx * A}}{w^2} = 0$.`,
        explanation: `$P'(w) = -${my} + \\frac{${mx * A}}{w^2} = 0 \\implies w^2 = ${w2} \\implies w = ${fmtDec(wOpt, 3)}\\text{ in}$, $h = \\frac{${A}}{w} = ${fmtDec(hOpt, 3)}\\text{ in}$.`,
        solutionSteps: [
          {
            label: 'Write objective, constraint & domain',
            content: `Let $w$ and $h$ be the overall poster width and height, so $wh = ${A} \\implies h = \\frac{${A}}{w}$. Printed area is $P = (w - ${mx})(h - ${my})$, requiring $w - ${mx} > 0$ and $\\frac{${A}}{w} - ${my} > 0$, i.e. $${mx} < w < ${wUpper}$.`,
          },
          {
            label: 'Substitute & expand $P(w)$',
            content: `$$P(w) = (w - ${mx})\\left(\\frac{${A}}{w} - ${my}\\right) = ${A + mx * my} - ${my}w - \\frac{${mx * A}}{w}.$$`,
          },
          {
            label: 'Solve $P\'(w) = 0$',
            content: `$$P'(w) = -${my} + \\frac{${mx * A}}{w^2} = 0 \\implies ${my}w^2 = ${mx * A} \\implies w^2 = ${w2} \\implies w = ${wExact}\\text{ in}.$$`,
          },
          {
            label: 'Verify global maximum & find requested dimension',
            content: `Since $P''(w) = -\\frac{${2 * mx * A}}{w^3} < 0$ for all $w > 0$, $P$ is strictly concave down on $(${mx}, ${wUpper})$, proving a global maximum. Thus $w = ${fmtDec(wOpt, 3)}\\text{ in}$ and $h = ${hExact}\\text{ in}$, giving $${ask === 'w' ? `w = ${fmtDec(wOpt, 3)}` : `h = ${fmtDec(hOpt, 3)}`}\\text{ in}$.`,
          },
        ],
        takeaway: `At the optimum, the ratio of overall dimensions matches the margin ratio: $\\frac{w}{h} = \\frac{${mx}}{${my}}$.`,
      });
    }

    // 2.2 Reverse poster problem: fixed PRINTED area P_0, minimize TOTAL paper area!
    // Total A(x) = (x + mx)(P0/x + my) => x = sqrt(mx * P0 / my), total width w = x + mx — 8 problems
    const revPoster: [number, number, number, 'w' | 'A'][] = [
      [50, 2, 4, 'w'],   // x = sqrt(25) = 5, w = 7, y = 10, h = 14, A = 98
      [50, 2, 4, 'A'],   // A = 98
      [72, 2, 4, 'w'],   // x = 6, w = 8, y = 12, h = 16, A = 128
      [72, 2, 4, 'A'],   // A = 128
      [96, 2, 3, 'w'],   // x = 8, w = 10, y = 12, h = 15, A = 150
      [96, 2, 3, 'A'],   // A = 150
      [24, 2, 3, 'w'],   // x = 4, w = 6, y = 6, h = 9, A = 54
      [24, 2, 3, 'A'],   // A = 54
    ];
    for (const [P0, mx, my, ask] of revPoster) {
      const xOpt = Math.sqrt((mx * P0) / my);
      const yOpt = P0 / xOpt;
      const wTot = xOpt + mx;
      const hTot = yOpt + my;
      const aTot = wTot * hTot;
      const ans = ask === 'w' ? wTot : aTot;
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Standard',
        prompt: `A page must contain $${P0}\\text{ in}^2$ of **printed** text, with total horizontal margins of $${mx}\\text{ in}$ and total vertical margins of $${my}\\text{ in}$. Find the ${ask === 'w' ? 'optimal overall **page width** (in inches)' : '**minimum total page area** (in $\\text{in}^2$)'}.`,
        answer: ans,
        display: `$${fmtDec(ans, 2)}$`,
        hint: `Let $x, y$ be the printed dimensions ($xy = ${P0}$). Minimize total area $A(x) = (x + ${mx})\\left(\\frac{${P0}}{x} + ${my}\\right)$.`,
        explanation: `$A'(x) = ${my} - \\frac{${mx * P0}}{x^2} = 0 \\implies x = ${xOpt}$, $y = ${yOpt}$. Overall page is $${wTot} \\times ${hTot}$ with minimum total area $${aTot}\\text{ in}^2$.`,
        solutionSteps: [
          {
            label: 'Define printed dimensions & constraint',
            content: `Let $x > 0$ and $y > 0$ be the width and height of the **printed** region, so $xy = ${P0} \\implies y = \\frac{${P0}}{x}$. Overall page dimensions are $(x + ${mx})$ by $(y + ${my})$.`,
          },
          {
            label: 'Write total paper area $A(x)$',
            content: `$$A(x) = (x + ${mx})\\left(\\frac{${P0}}{x} + ${my}\\right) = ${P0 + mx * my} + ${my}x + \\frac{${mx * P0}}{x}, \\quad x > 0.$$`,
          },
          {
            label: 'Differentiate & solve $A\'(x) = 0$',
            content: `$$A'(x) = ${my} - \\frac{${mx * P0}}{x^2} = 0 \\implies ${my}x^2 = ${mx * P0} \\implies x^2 = ${(mx * P0) / my} \\implies x = ${xOpt}\\text{ in}.$$`,
          },
          {
            label: 'Verify minimum & add margins back',
            content: `Since $A''(x) = \\frac{${2 * mx * P0}}{x^3} > 0$ for all $x > 0$, $x = ${xOpt}$ gives the global minimum. Then $y = \\frac{${P0}}{${xOpt}} = ${yOpt}\\text{ in}$, overall width is $w = ${xOpt} + ${mx} = ${wTot}\\text{ in}$, overall height is $h = ${yOpt} + ${my} = ${hTot}\\text{ in}$, and $A_{\\min} = ${wTot} \\cdot ${hTot} = ${aTot}\\text{ in}^2$. ${ask === 'w' ? `Thus the optimal overall page width is $${wTot}\\text{ in}$.` : `Thus the minimum total page area is $${aTot}\\text{ in}^2$.`}`,
          },
        ],
        takeaway: 'Don\'t stop at the printed width $x$! Always re-read whether the prompt asks for printed dimensions or **overall** page dimensions (which include margins).',
      });
    }
  }

  // =========================================================================
  // TOPIC 3: Fencing, Pens & Rectangular Enclosures (20 problems)
  // =========================================================================
  {
    const topic = 'Fencing & Enclosures';

    // 3.1 3-sided pen against a barn/river: 2x + y = P => x = P/4, y = P/2, max A = P^2/8 — 6 problems
    const barnCases: [number, 'A' | 'x'][] = [
      [200, 'A'],
      [400, 'A'],
      [120, 'x'],
      [320, 'A'],
      [600, 'x'],
      [80, 'A'],
    ];
    for (const [P, ask] of barnCases) {
      const xOpt = P / 4;
      const yOpt = P / 2;
      const aMax = xOpt * yOpt;
      const ans = ask === 'A' ? aMax : xOpt;
      b.num({
        topic,
        sourceRef: 'HH §4.2, §4.3',
        difficulty: 'Core',
        prompt: `A farmer has $${P}\\text{ ft}$ of fencing to enclose a rectangular pasture bordering a straight river (no fence needed along the river). Find the ${ask === 'A' ? '**maximum enclosed area** (in $\\text{ft}^2$)' : 'length of each **perpendicular side $x$** (in ft) that maximizes area'}.`,
        answer: ans,
        display: `$${ans}$`,
        hint: `Constraint: $2x + y = ${P} \\implies y = ${P} - 2x$. Maximize $A(x) = x(${P} - 2x)$.`,
        explanation: `$A'(x) = ${P} - 4x = 0 \\implies x = ${xOpt}\\text{ ft}$, $y = ${yOpt}\\text{ ft}$, giving $A_{\\max} = ${aMax}\\text{ ft}^2$.`,
        solutionSteps: [
          {
            label: 'Set up constraint & area objective',
            content: `Let $x$ be each side perpendicular to the river and $y$ the side parallel to the river. Only 3 sides need fencing, so $2x + y = ${P} \\implies y = ${P} - 2x$ on $0 < x < ${P / 2}$.`,
          },
          {
            label: 'Write $A(x)$ as a single-variable function',
            content: `$$A(x) = xy = x(${P} - 2x) = ${P}x - 2x^2.$$`,
          },
          {
            label: 'Differentiate & solve $A\'(x) = 0$',
            content: `$$A'(x) = ${P} - 4x = 0 \\implies x = \\frac{${P}}{4} = ${xOpt}\\text{ ft}.$$`,
          },
          {
            label: 'Verify global maximum & evaluate',
            content: `Since $A''(x) = -4 < 0$ everywhere, $A$ is strictly concave down and $x = ${xOpt}\\text{ ft}$ gives the global maximum. Then $y = ${P} - 2(${xOpt}) = ${yOpt}\\text{ ft}$ and $A_{\\max} = (${xOpt})(${yOpt}) = ${aMax}\\text{ ft}^2$. ${ask === 'A' ? `Maximum enclosed area is $${aMax}\\text{ ft}^2$.` : `Optimal perpendicular side is $x = ${xOpt}\\text{ ft}$.`}`,
          },
        ],
        takeaway: 'For any 3-sided rectangular pen against a straight boundary, use half the fence parallel to the river ($y = P/2$) and split the other half between the two sides ($x = P/4$).',
      });
    }

    // 3.2 Multi-stall pen with k internal dividers: (k+2)x + 2y = P => x = P/(2(k+2)), y = P/4, A = P^2/(8(k+2)) — 8 problems
    const stallCases: [number, number, 'A' | 'y'][] = [
      [2, 240, 'A'], // 3x + 2y = 240 => x=40, y=60, A=2400
      [2, 600, 'A'], // 3x + 2y = 600 => x=100, y=150, A=15000
      [3, 400, 'A'], // 4x + 2y = 400 => x=50, y=100, A=5000
      [3, 800, 'y'], // y = 200
      [4, 500, 'A'], // 5x + 2y = 500 => x=50, y=125, A=6250
      [2, 360, 'y'], // y = 90
      [3, 1200, 'A'], // x=150, y=300, A=45000
      [5, 600, 'A'], // 6x + 2y = 600 => x=50, y=150, A=7500
    ];
    for (const [pens, P, ask] of stallCases) {
      const dividers = pens + 1; // total parallel sides of length x
      const xOpt = P / (2 * dividers);
      const yOpt = P / 4;
      const aMax = xOpt * yOpt;
      const ans = ask === 'A' ? aMax : yOpt;
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Standard',
        prompt: `A rancher uses $${P}\\text{ ft}$ of fencing to build a rectangular corral divided into **${pens} equal parallel pens** (using ${pens - 1} interior fence${pens - 1 === 1 ? '' : 's'} parallel to the ends $x$). Find the ${ask === 'A' ? '**maximum total area** (in $\\text{ft}^2$)' : 'optimal **overall length $y$** (in ft)'}.`,
        answer: ans,
        display: `$${ans}$`,
        hint: `Constraint: $${dividers}x + 2y = ${P}$. Express $y$ in terms of $x$ and maximize $A = xy$.`,
        explanation: `$y = \\frac{${P} - ${dividers}x}{2} \\implies A(x) = \\frac{${P}}{2}x - \\frac{${dividers}}{2}x^2$. Setting $A'(x) = 0$ gives $x = ${xOpt}\\text{ ft}$, $y = ${yOpt}\\text{ ft}$, and $A_{\\max} = ${aMax}\\text{ ft}^2$.`,
        solutionSteps: [
          {
            label: 'Count fence segments & write constraint',
            content: `Dividing the corral into ${pens} pens uses 2 outer ends plus ${pens - 1} interior divider${pens - 1 === 1 ? '' : 's'} (${dividers} total segments of length $x$) and 2 long sides of length $y$: $$${dividers}x + 2y = ${P} \\implies y = \\frac{${P} - ${dividers}x}{2}, \\quad 0 < x < ${fmtDec(P / dividers, 2)}.$$`,
          },
          {
            label: 'Express total area $A(x)$',
            content: `$$A(x) = xy = x\\left(\\frac{${P} - ${dividers}x}{2}\\right) = ${P / 2}x - \\frac{${dividers}}{2}x^2.$$`,
          },
          {
            label: 'Differentiate & solve $A\'(x) = 0$',
            content: `$$A'(x) = ${P / 2} - ${dividers}x = 0 \\implies x = \\frac{${P / 2}}{${dividers}} = ${xOpt}\\text{ ft}.$$`,
          },
          {
            label: 'Verify global maximum & compute answer',
            content: `Since $A''(x) = -${dividers} < 0$ everywhere, $x = ${xOpt}\\text{ ft}$ produces the absolute maximum. Then $y = \\frac{${P} - ${dividers}(${xOpt})}{2} = ${yOpt}\\text{ ft}$ and $A_{\\max} = (${xOpt})(${yOpt}) = ${aMax}\\text{ ft}^2$. ${ask === 'A' ? `Maximum total area is $${aMax}\\text{ ft}^2$.` : `Optimal overall length is $y = ${yOpt}\\text{ ft}$.`}`,
          },
        ],
        takeaway: `Notice the universal equal-budget rule: optimal fencing always devotes half the total fence ($${P / 2}\\text{ ft}$) to the $x$-direction segments and half ($${P / 2}\\text{ ft}$) to the $y$-direction sides!`,
      });
    }

    // 3.3 Fixed area, minimize fencing (3-sided against barn or 4-sided with different costs) — 6 problems
    // 3-sided: xy = A, F(x) = 2x + A/x => x = sqrt(A/2), F_min = 4x
    for (const x0 of [10, 15, 20, 25, 30, 50]) {
      const A = 2 * x0 * x0;
      const Fmin = 4 * x0;
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Standard',
        prompt: `A rectangular garden along a straight brick wall (3 fenced sides) must enclose an area of $${A}\\text{ ft}^2$. What is the **minimum total length of fencing** required (in ft)?`,
        answer: Fmin,
        display: `$${Fmin}\\text{ ft}$`,
        hint: `Minimize $F(x) = 2x + \\frac{${A}}{x}$ where $x$ is each side perpendicular to the wall.`,
        explanation: `$F'(x) = 2 - \\frac{${A}}{x^2} = 0 \\implies x^2 = ${A / 2} \\implies x = ${x0}\\text{ ft}$, $y = ${2 * x0}\\text{ ft}$, so $F_{\\min} = 2(${x0}) + ${2 * x0} = ${Fmin}\\text{ ft}$.`,
        solutionSteps: [
          {
            label: 'Write objective & area constraint',
            content: `Let $x > 0$ be each side perpendicular to the wall and $y > 0$ the side parallel to the wall. We minimize total fence $F = 2x + y$ subject to $xy = ${A}$.`,
          },
          {
            label: 'Reduce $F$ to one variable',
            content: `Substitute $y = \\frac{${A}}{x}$ into $F$: $$F(x) = 2x + \\frac{${A}}{x}, \\quad x > 0.$$`,
          },
          {
            label: 'Solve $F\'(x) = 0$',
            content: `$$F'(x) = 2 - \\frac{${A}}{x^2} = 0 \\implies 2x^2 = ${A} \\implies x^2 = ${A / 2} \\implies x = ${x0}\\text{ ft}.$$`,
          },
          {
            label: 'Verify global minimum & compute $F_{\\min}$',
            content: `Since $F''(x) = \\frac{${2 * A}}{x^3} > 0$ for all $x > 0$, $x = ${x0}\\text{ ft}$ gives the global minimum. Then $y = \\frac{${A}}{${x0}} = ${2 * x0}\\text{ ft}$ and $F_{\\min} = 2(${x0}) + ${2 * x0} = ${Fmin}\\text{ ft}$.`,
          },
        ],
        takeaway: 'Just like maximizing area for a fixed fence, minimizing fence for a fixed 3-sided area always yields $y = 2x$.',
      });
    }
  }

  // =========================================================================
  // TOPIC 4: Cylinders, Cans & Packaging (16 problems)
  // =========================================================================
  {
    const topic = 'Cylinders & Packaging';

    // 4.1 Closed cylindrical can: V = pi r^2 h fixed, S = 2 pi r^2 + 2V/r => r = cbrt(V/(2pi)), h = 2r — 6 problems
    // Pick V = 2 pi r0^3 so r0 is an exact integer!
    for (const [r0, ask] of [[2, 'r'], [3, 'h'], [4, 'r'], [5, 'h'], [2, 'S'], [3, 'S']] as [number, 'r' | 'h' | 'S'][]) {
      const vCoeff = 2 * r0 * r0 * r0;
      const h0 = 2 * r0;
      const sCoeff = 6 * r0 * r0;
      const ans = ask === 'r' ? r0 : ask === 'h' ? h0 : sCoeff * Math.PI;
      const askTxt =
        ask === 'r'
          ? 'the optimal **radius $r$** (in cm)'
          : ask === 'h'
            ? 'the optimal **height $h$** (in cm)'
            : 'the **minimum surface area** (in $\\text{cm}^2$)';
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Standard',
        prompt: `A closed cylindrical tin can must hold a volume of $${vCoeff}\\pi\\text{ cm}^3$. Find ${askTxt} that minimizes the total metal surface area $S = 2\\pi r^2 + 2\\pi rh$.`,
        answer: ans,
        display: ask === 'S' ? `$${sCoeff}\\pi \\approx ${fmtDec(ans, 2)}$` : `$${ans}\\text{ cm}$`,
        tolerance: ask === 'S' ? 0.1 : 0.02,
        unitHint: ask === 'S' ? 'Accepts expressions like 24*pi or decimals' : 'Value in cm',
        hint: `Substitute $h = \\frac{${vCoeff}}{r^2}$ into $S(r) = 2\\pi r^2 + \\frac{${2 * vCoeff}\\pi}{r}$ and set $S'(r) = 0$. (Remember: optimal closed can has $h = 2r$!)`,
        explanation: `$S'(r) = 4\\pi r - \\frac{${2 * vCoeff}\\pi}{r^2} = 0 \\implies r^3 = ${r0 * r0 * r0} \\implies r = ${r0}\\text{ cm}$, $h = 2r = ${h0}\\text{ cm}$, $S_{\\min} = ${sCoeff}\\pi\\text{ cm}^2$.`,
        solutionSteps: [
          {
            label: 'Write objective & volume constraint',
            content: `A closed cylinder has top, bottom, and lateral wall: $S = 2\\pi r^2 + 2\\pi rh$, subject to $\\pi r^2 h = ${vCoeff}\\pi \\implies h = \\frac{${vCoeff}}{r^2}$ for $r > 0$.`,
          },
          {
            label: 'Reduce $S$ to a function of $r$',
            content: `$$S(r) = 2\\pi r^2 + 2\\pi r\\left(\\frac{${vCoeff}}{r^2}\\right) = 2\\pi r^2 + \\frac{${2 * vCoeff}\\pi}{r}, \\quad r > 0.$$`,
          },
          {
            label: 'Differentiate & solve $S\'(r) = 0$',
            content: `$$S'(r) = 4\\pi r - \\frac{${2 * vCoeff}\\pi}{r^2} = 0 \\implies 4\\pi r^3 = ${2 * vCoeff}\\pi \\implies r^3 = ${r0 * r0 * r0} \\implies r = ${r0}\\text{ cm}.$$`,
          },
          {
            label: 'Verify global minimum & evaluate',
            content: `Since $S''(r) = 4\\pi + \\frac{${4 * vCoeff}\\pi}{r^3} > 0$ for all $r > 0$, $r = ${r0}\\text{ cm}$ gives the global minimum. Then $h = \\frac{${vCoeff}}{${r0}^2} = ${h0}\\text{ cm}$ and $S_{\\min} = 2\\pi(${r0})^2 + 2\\pi(${r0})(${h0}) = ${sCoeff}\\pi \\approx ${fmtDec(sCoeff * Math.PI, 2)}\\text{ cm}^2$. ${ask === 'r' ? `Thus $r = ${r0}\\text{ cm}$.` : ask === 'h' ? `Thus $h = ${h0}\\text{ cm}$.` : `Thus $S_{\\min} = ${sCoeff}\\pi \\approx ${fmtDec(ans, 2)}\\text{ cm}^2$.`}`,
          },
        ],
        takeaway: 'Every minimum-area closed cylinder has height equal to its diameter ($h = 2r$), giving a square cross-section.',
      });
    }

    // 4.2 Open-top cylinder: V = pi r^2 h fixed, S = pi r^2 + 2V/r => r = cbrt(V/pi), h = r — 6 problems
    for (const [r0, ask] of [[2, 'r'], [3, 'r'], [4, 'h'], [5, 'r'], [6, 'h'], [3, 'S']] as [number, 'r' | 'h' | 'S'][]) {
      const vCoeff = r0 * r0 * r0;
      const sCoeff = 3 * r0 * r0;
      const ans = ask === 'S' ? sCoeff * Math.PI : r0;
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Standard',
        prompt: `An **open-top** cylindrical mug must hold a volume of $${vCoeff}\\pi\\text{ cm}^3$. Find ${ask === 'r' ? 'the optimal **radius $r$** (cm)' : ask === 'h' ? 'the optimal **height $h$** (cm)' : 'the **minimum surface area** ($\\text{cm}^2$)'} that minimizes material.`,
        answer: ans,
        display: ask === 'S' ? `$${sCoeff}\\pi \\approx ${fmtDec(ans, 2)}$` : `$${ans}\\text{ cm}$`,
        tolerance: ask === 'S' ? 0.1 : 0.02,
        hint: `Minimize $S(r) = \\pi r^2 + \\frac{${2 * vCoeff}\\pi}{r}$. (Optimal open-top cylinder has $h = r$!)`,
        explanation: `$S'(r) = 2\\pi r - \\frac{${2 * vCoeff}\\pi}{r^2} = 0 \\implies r^3 = ${vCoeff} \\implies r = h = ${r0}\\text{ cm}$, $S_{\\min} = 3\\pi r^2 = ${sCoeff}\\pi\\text{ cm}^2$.`,
        solutionSteps: [
          {
            label: 'Write objective & constraint',
            content: `With no lid, surface area is 1 base plus the lateral wall: $S = \\pi r^2 + 2\\pi rh$, subject to $\\pi r^2 h = ${vCoeff}\\pi \\implies h = \\frac{${vCoeff}}{r^2}$ ($r > 0$).`,
          },
          {
            label: 'Reduce $S$ to one variable',
            content: `$$S(r) = \\pi r^2 + 2\\pi r\\left(\\frac{${vCoeff}}{r^2}\\right) = \\pi r^2 + \\frac{${2 * vCoeff}\\pi}{r}, \\quad r > 0.$$`,
          },
          {
            label: 'Solve $S\'(r) = 0$',
            content: `$$S'(r) = 2\\pi r - \\frac{${2 * vCoeff}\\pi}{r^2} = 0 \\implies 2\\pi r^3 = ${2 * vCoeff}\\pi \\implies r^3 = ${vCoeff} \\implies r = ${r0}\\text{ cm}.$$`,
          },
          {
            label: 'Verify global minimum & evaluate',
            content: `Because $S''(r) = 2\\pi + \\frac{${4 * vCoeff}\\pi}{r^3} > 0$ for all $r > 0$, $r = ${r0}\\text{ cm}$ gives the global minimum. Then $h = \\frac{${vCoeff}}{${r0}^2} = ${r0}\\text{ cm}$ and $S_{\\min} = \\pi(${r0})^2 + 2\\pi(${r0})(${r0}) = ${sCoeff}\\pi \\approx ${fmtDec(sCoeff * Math.PI, 2)}\\text{ cm}^2$. ${ask === 'r' ? `Optimal radius is $r = ${r0}\\text{ cm}$.` : ask === 'h' ? `Optimal height is $h = ${r0}\\text{ cm}$.` : `Minimum surface area is $${sCoeff}\\pi \\approx ${fmtDec(ans, 2)}\\text{ cm}^2$.`}`,
          },
        ],
        takeaway: 'Removing the top lid cuts the optimal height-to-radius ratio in half: from $h = 2r$ (closed can) to $h = r$ (open mug).',
      });
    }

    // 4.3 Conceptual cylinder ratios — 4 problems
    const cylMcq: { p: string; c: string; d: string[]; h: string; e: string; steps: SolutionStep[]; takeaway: string }[] = [
      {
        p: 'For ANY closed cylindrical can of fixed volume $V$, what ratio $h/r$ minimizes total surface area?',
        c: '$h = 2r$ (height equals diameter)',
        d: ['$h = r$', '$h = \\pi r$', '$h = 4r$'],
        h: 'Solve $S\'(r) = 4\\pi r - \\frac{2V}{r^2} = 0$ and substitute $V = \\pi r^2 h$.',
        e: '$4\\pi r^3 = 2V = 2\\pi r^2 h \\implies h = 2r$.',
        steps: [
          {
            label: 'Express $S$ in terms of $r$ using fixed $V$',
            content: 'From $V = \\pi r^2 h$, write $h = \\frac{V}{\\pi r^2}$ and substitute into $S = 2\\pi r^2 + 2\\pi rh$: $$S(r) = 2\\pi r^2 + \\frac{2V}{r}, \\quad r > 0.$$',
          },
          {
            label: 'Differentiate & set $S\'(r) = 0$',
            content: '$$S\'(r) = 4\\pi r - \\frac{2V}{r^2} = 0 \\implies 4\\pi r^3 = 2V.$$',
          },
          {
            label: 'Substitute $V = \\pi r^2 h$ & verify minimum',
            content: 'Replacing $V$ gives $4\\pi r^3 = 2(\\pi r^2 h) \\implies 2r = h$. Since $S\'\'(r) = 4\\pi + \\frac{4V}{r^3} > 0$ for all $r > 0$, $h = 2r$ uniquely minimizes $S$.',
          },
        ],
        takeaway: 'Replacing $V$ back with $\\pi r^2 h$ after setting $S\'(r) = 0$ instantly reveals the universal shape ratio without ever taking cube roots.',
      },
      {
        p: 'For ANY open-top cylindrical cup of fixed volume $V$, what ratio $h/r$ minimizes total surface area?',
        c: '$h = r$ (height equals radius)',
        d: ['$h = 2r$', '$h = \\frac{1}{2}r$', '$h = \\pi r$'],
        h: 'Solve $S\'(r) = 2\\pi r - \\frac{2V}{r^2} = 0$ with $V = \\pi r^2 h$.',
        e: '$2\\pi r^3 = 2V = 2\\pi r^2 h \\implies h = r$.',
        steps: [
          {
            label: 'Set up open-top surface area',
            content: 'With only one circular base, $S = \\pi r^2 + 2\\pi rh$. Substituting $h = \\frac{V}{\\pi r^2}$ gives $$S(r) = \\pi r^2 + \\frac{2V}{r}, \\quad r > 0.$$',
          },
          {
            label: 'Solve $S\'(r) = 0$',
            content: '$$S\'(r) = 2\\pi r - \\frac{2V}{r^2} = 0 \\implies 2\\pi r^3 = 2V.$$',
          },
          {
            label: 'Substitute $V = \\pi r^2 h$ & verify',
            content: 'We obtain $2\\pi r^3 = 2\\pi r^2 h \\implies h = r$. Since $S\'\'(r) = 2\\pi + \\frac{4V}{r^3} > 0$ for all $r > 0$, $h = r$ gives the global minimum.',
          },
        ],
        takeaway: 'In both closed and open cylinders, the minimum occurs when the total base/lid area equals half the lateral area.',
      },
      {
        p: 'A closed cylindrical can has fixed total surface area $S = 24\\pi$. What radius $r$ maximizes its volume?',
        c: '$r = 2$',
        d: ['$r = 4$', '$r = \\sqrt{6}$', '$r = 3$'],
        h: 'Solve $h = \\frac{12 - r^2}{r}$, then maximize $V(r) = \\pi(12r - r^3)$.',
        e: '$V\'(r) = \\pi(12 - 3r^2) = 0 \\implies r^2 = 4 \\implies r = 2$.',
        steps: [
          {
            label: 'Solve surface area constraint for $h$',
            content: 'From $2\\pi r^2 + 2\\pi rh = 24\\pi$, divide by $2\\pi$: $r^2 + rh = 12 \\implies h = \\frac{12 - r^2}{r}$, with feasible domain $0 < r < \\sqrt{12}$.',
          },
          {
            label: 'Write volume $V(r)$',
            content: '$$V(r) = \\pi r^2 h = \\pi r^2\\left(\\frac{12 - r^2}{r}\\right) = \\pi(12r - r^3).$$',
          },
          {
            label: 'Solve $V\'(r) = 0$ & verify maximum',
            content: '$$V\'(r) = \\pi(12 - 3r^2) = 0 \\implies r^2 = 4 \\implies r = 2.$$ Since $V\'\'(r) = -6\\pi r < 0$ for all $r > 0$, $r = 2$ yields the global maximum volume (and $h = 4 = 2r$).',
          },
        ],
        takeaway: 'Duality in action: maximizing volume for fixed surface area produces the exact same optimal proportion ($h = 2r$) as minimizing surface area for fixed volume!',
      },
      {
        p: 'If the top and bottom of a closed cylindrical can cost **twice as much per $\\text{cm}^2$** as the curved side, how does the optimal height-to-radius ratio change?',
        c: '$h = 4r$ (the can becomes taller and skinnier to reduce expensive top/bottom area)',
        d: ['$h = r$ (shorter and wider)', '$h = 2r$ (unchanged)', '$h = 8r$'],
        h: 'Minimize $C(r) = 4\\pi r^2 + \\frac{2V}{r}$ and substitute $V = \\pi r^2 h$.',
        e: '$C\'(r) = 8\\pi r - \\frac{2V}{r^2} = 0 \\implies 8\\pi r^3 = 2\\pi r^2 h \\implies h = 4r$.',
        steps: [
          {
            label: 'Write cost function with unit side cost $k$',
            content: 'Let the curved side cost $k$ per $\\text{cm}^2$ and the top & bottom cost $2k$ per $\\text{cm}^2$. Then $C = 2k(2\\pi r^2) + k(2\\pi rh) = k\\left(4\\pi r^2 + 2\\pi rh\\right)$.',
          },
          {
            label: 'Substitute $h = \\frac{V}{\\pi r^2}$ & differentiate',
            content: '$$C(r) = k\\left(4\\pi r^2 + \\frac{2V}{r}\\right) \\implies C\'(r) = k\\left(8\\pi r - \\frac{2V}{r^2}\\right) = 0.$$',
          },
          {
            label: 'Solve for $h/r$ & verify minimum',
            content: 'From $8\\pi r^3 = 2V = 2\\pi r^2 h$, we get $h = 4r$. Since $C\'\'(r) = k\\left(8\\pi + \\frac{4V}{r^3}\\right) > 0$ for all $r > 0$, $h = 4r$ minimizes cost.',
          },
        ],
        takeaway: 'Doubling the unit cost of the ends doubles the optimal aspect ratio $h/r$ from $2$ to $4$ — always build taller to shrink expensive ends.',
      },
    ];
    for (const q of cylMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §4.3',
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
  // TOPIC 5: Inscribed Geometric Shapes (18 problems)
  // =========================================================================
  {
    const topic = 'Inscribed Geometric Shapes';

    // 5.1 Rectangle under parabola y = k - a x^2: A(x) = 2x(k - a x^2) => x = sqrt(k/(3a)) — 8 problems
    // Pick k = 3 a x0^2 so x0 is a clean integer!
    const parabRect: [number, number, 'x' | 'A'][] = [
      [1, 2, 'A'],  // y = 12 - x^2 => x=2, y=8, A = 32
      [1, 2, 'x'],  // x = 2
      [1, 3, 'A'],  // y = 27 - x^2 => x=3, y=18, A = 108
      [2, 2, 'A'],  // y = 24 - 2x^2 => x=2, y=16, A = 64
      [3, 1, 'A'],  // y = 9 - 3x^2 => x=1, y=6, A = 12
      [1, 4, 'A'],  // y = 48 - x^2 => x=4, y=32, A = 256
      [2, 3, 'x'],  // y = 54 - 2x^2 => x=3
      [1, 1, 'A'],  // y = 3 - x^2 => x=1, y=2, A = 4
    ];
    for (const [a, x0, ask] of parabRect) {
      const k = 3 * a * x0 * x0;
      const y0 = k - a * x0 * x0;
      const aMax = 2 * x0 * y0;
      const ans = ask === 'x' ? x0 : aMax;
      const aStr = a === 1 ? '' : `${a}`;
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Standard',
        prompt: `A rectangle sits with its base on the $x$-axis and its upper two corners on the parabola $y = ${k} - ${a === 1 ? '' : a}x^2$. Find the ${ask === 'x' ? 'optimal corner coordinate $x > 0$' : '**maximum possible area** of the rectangle'}.`,
        answer: ans,
        display: `$${ans}$`,
        hint: `Width is $2x$ and height is $y = ${k} - ${a === 1 ? '' : a}x^2$, so maximize $A(x) = 2x(${k} - ${a === 1 ? '' : a}x^2)$.`,
        explanation: `$A'(x) = ${2 * k} - ${6 * a}x^2 = 0 \\implies x^2 = ${x0 * x0} \\implies x = ${x0}$, $y = ${y0}$, so $A_{\\max} = 2(${x0})(${y0}) = ${aMax}$.`,
        solutionSteps: [
          {
            label: 'Identify dimensions & feasible domain',
            content: `By symmetry across the $y$-axis, the upper corners are $(\\pm x, y)$ with $x > 0$, giving total base width $2x$ and height $y = ${k} - ${aStr}x^2$. For $y > 0$, we need $0 < x < \\sqrt{${k / a}}$.`,
          },
          {
            label: 'Write area $A(x)$',
            content: `$$A(x) = 2xy = 2x(${k} - ${aStr}x^2) = ${2 * k}x - ${2 * a}x^3.$$`,
          },
          {
            label: 'Differentiate & solve $A\'(x) = 0$',
            content: `$$A'(x) = ${2 * k} - ${6 * a}x^2 = 0 \\implies x^2 = \\frac{${2 * k}}{${6 * a}} = ${x0 * x0} \\implies x = ${x0} \\quad (x > 0).$$`,
          },
          {
            label: 'Verify global maximum & evaluate',
            content: `Since $A''(x) = -${12 * a}x < 0$ for all $x > 0$, $A$ is strictly concave down on $(0, \\sqrt{${k / a}})$, confirming the global maximum at $x = ${x0}$. Then $y = ${k} - ${aStr}(${x0})^2 = ${y0}$ and $A_{\\max} = 2(${x0})(${y0}) = ${aMax}$. ${ask === 'x' ? `Thus $x = ${x0}$.` : `Thus $A_{\\max} = ${aMax}$.`}`,
          },
        ],
        takeaway: 'Don\'t forget the factor of $2$ in the width! Because the rectangle extends from $-x$ to $+x$, its width is $2x$, not $x$.',
      });
    }

    // 5.2 Rectangle inscribed in upper semicircle y = sqrt(R^2 - x^2): A_max = R^2 — 5 problems
    for (const R of [2, 4, 5, 6, 10]) {
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Challenge',
        prompt: `A rectangle has its base on the $x$-axis and its upper two vertices on the semicircle $y = \\sqrt{${R * R} - x^2}$. Find the **maximum area** of the rectangle.`,
        answer: R * R,
        display: `$${R * R}$`,
        hint: `Maximize $A(x) = 2x\\sqrt{${R * R} - x^2}$ (or maximize $[A(x)]^2 = 4x^2(${R * R} - x^2)$ for cleaner algebra!).`,
        explanation: `Setting $\\frac{d}{dx}[4(${R * R}x^2 - x^4)] = 0 \\implies x^2 = \\frac{${R * R}}{2} \\implies x = y = \\frac{${R}}{\\sqrt{2}}$. Thus $A_{\\max} = 2\\left(\\frac{${R}}{\\sqrt{2}}\\right)^2 = ${R * R}$.`,
        solutionSteps: [
          {
            label: 'Set up area function & domain',
            content: `With upper vertices $(\\pm x, \\sqrt{${R * R} - x^2})$, width is $2x$ and height is $y = \\sqrt{${R * R} - x^2}$ on $[0, ${R}]$, so $$A(x) = 2x\\sqrt{${R * R} - x^2}.$$`,
          },
          {
            label: 'Square to avoid radical differentiation',
            content: `Since $A(x) \\ge 0$, maximizing $A(x)$ occurs at the same $x$ as maximizing $$f(x) = [A(x)]^2 = 4x^2(${R * R} - x^2) = ${4 * R * R}x^2 - 4x^4.$$`,
          },
          {
            label: 'Differentiate & find critical point',
            content: `$$f'(x) = ${8 * R * R}x - 16x^3 = 8x(${R * R} - 2x^2) = 0.$$ On $(0, ${R})$, $2x^2 = ${R * R} \\implies x^2 = \\frac{${R * R}}{2} \\implies x = \\frac{${R}}{\\sqrt{2}}$.`,
          },
          {
            label: 'Verify maximum & compute $A_{\\max}$',
            content: `Endpoints give $A(0) = A(${R}) = 0$, while at $x = \\frac{${R}}{\\sqrt{2}}$ we have $f''\\!\\left(\\frac{${R}}{\\sqrt{2}}\\right) = ${8 * R * R} - 48\\left(\\frac{${R * R}}{2}\\right) = -${16 * R * R} < 0$. Then $y = \\sqrt{${R * R} - \\frac{${R * R}}{2}} = \\frac{${R}}{\\sqrt{2}}$ and $A_{\\max} = 2\\left(\\frac{${R}}{\\sqrt{2}}\\right)\\left(\\frac{${R}}{\\sqrt{2}}\\right) = ${R * R}$.`,
          },
        ],
        takeaway: 'The largest rectangle inscribed in a semicircle of radius $R$ always has aspect ratio $2:1$ (two side-by-side squares) and exact area $R^2$.',
      });
    }

    // 5.3 Rectangle in first quadrant under line x/a + y/b = 1: max area = ab/4 — 5 problems
    for (const [a, bb] of [[6, 8], [10, 4], [12, 6], [8, 10], [14, 8]]) {
      const aMax = (a * bb) / 4;
      b.num({
        topic,
        sourceRef: 'HH §4.2, §4.3',
        difficulty: 'Core',
        prompt: `A rectangle in the first quadrant has one corner at $(0, 0)$ and the opposite corner $(x, y)$ on the line connecting $(${a}, 0)$ and $(0, ${bb})$. Find the **maximum area** of the rectangle.`,
        answer: aMax,
        display: `$${aMax}$`,
        hint: `Line equation is $y = ${bb}\\left(1 - \\frac{x}{${a}}\\right)$. Maximize $A(x) = xy$.`,
        explanation: `$A(x) = ${bb}x - \\frac{${bb}}{${a}}x^2 \\implies A'(x) = ${bb} - \\frac{${2 * bb}}{${a}}x = 0 \\implies x = ${a / 2}, y = ${bb / 2}$, giving $A_{\\max} = ${aMax}$ (exactly half the triangle's area!).`,
        solutionSteps: [
          {
            label: 'Find line constraint & domain',
            content: `The line through $(0, ${bb})$ and $(${a}, 0)$ has slope $-\\frac{${bb}}{${a}}$, so $y = ${bb} - \\frac{${bb}}{${a}}x$ with feasible domain $0 \\le x \\le ${a}$.`,
          },
          {
            label: 'Express area $A(x)$',
            content: `$$A(x) = xy = x\\left(${bb} - \\frac{${bb}}{${a}}x\\right) = ${bb}x - \\frac{${bb}}{${a}}x^2.$$`,
          },
          {
            label: 'Solve $A\'(x) = 0$',
            content: `$$A'(x) = ${bb} - \\frac{${2 * bb}}{${a}}x = 0 \\implies \\frac{${2 * bb}}{${a}}x = ${bb} \\implies x = \\frac{${a}}{2} = ${a / 2}.$$`,
          },
          {
            label: 'Verify global maximum & evaluate',
            content: `Since $A''(x) = -\\frac{${2 * bb}}{${a}} < 0$ everywhere (and $A(0) = A(${a}) = 0$), $x = ${a / 2}$ gives the global maximum. Then $y = ${bb} - \\frac{${bb}}{${a}}(${a / 2}) = ${bb / 2}$, so $A_{\\max} = (${a / 2})(${bb / 2}) = ${aMax}$.`,
          },
        ],
        takeaway: 'The largest axis-aligned rectangle inside any right triangle always touches the midpoint of the hypotenuse and covers exactly half the triangle\'s area ($\\frac{ab}{4}$).',
      });
    }
  }

  // =========================================================================
  // TOPIC 6: Number Pairs & Algebraic Optimization (16 problems)
  // =========================================================================
  {
    const topic = 'Number Pairs & Algebraic Opt.';

    // 6.1 Two positive numbers with fixed product P minimizing ax + by: ax = by => x = sqrt(bP/a) — 6 problems
    const prodPair: [number, number, number][] = [
      [1, 1, 36],  // min x+y = 12
      [1, 1, 100], // min x+y = 20
      [1, 4, 16],  // x + 4y, xy=16 => x=8, y=2, min=16
      [2, 8, 9],   // 2x + 8y, xy=9 => x=6, y=1.5, min=24
      [1, 9, 4],   // x + 9y, xy=4 => x=6, y=2/3, min=12
      [3, 12, 16], // 3x + 12y, xy=16 => x=8, y=2, min=48
    ];
    for (const [a, bb, P] of prodPair) {
      const xOpt = Math.sqrt((bb * P) / a);
      const yOpt = P / xOpt;
      const minVal = a * xOpt + bb * yOpt;
      const aStr = a === 1 ? '' : `${a}`;
      const bStr = bb === 1 ? '' : `${bb}`;
      const yDisp = fmtFrac(P, xOpt);
      b.num({
        topic,
        sourceRef: 'HH §4.2',
        difficulty: 'Core',
        prompt: `Find the **minimum possible value** of $${a === 1 ? '' : a}x + ${bb === 1 ? '' : bb}y$ given that $x > 0$, $y > 0$, and $xy = ${P}$.`,
        answer: minVal,
        display: `$${fmtDec(minVal, 2)}$`,
        hint: `Substitute $y = \\frac{${P}}{x}$ and differentiate $f(x) = ${a === 1 ? '' : a}x + \\frac{${bb * P}}{x}$.`,
        explanation: `$f'(x) = ${a} - \\frac{${bb * P}}{x^2} = 0 \\implies x = ${fmtDec(xOpt, 2)}, y = ${fmtDec(yOpt, 2)}$, giving minimum value $${fmtDec(minVal, 2)}$.`,
        solutionSteps: [
          {
            label: 'Eliminate $y$ using the product constraint',
            content: `From $xy = ${P}$ ($x > 0$), solve $y = \\frac{${P}}{x}$ and substitute into the objective $${aStr}x + ${bStr}y$: $$f(x) = ${aStr}x + ${bStr}\\left(\\frac{${P}}{x}\\right) = ${aStr}x + \\frac{${bb * P}}{x}, \\quad x > 0.$$`,
          },
          {
            label: 'Differentiate & solve $f\'(x) = 0$',
            content: `$$f'(x) = ${a} - \\frac{${bb * P}}{x^2} = 0 \\implies ${a}x^2 = ${bb * P} \\implies x^2 = ${(bb * P) / a} \\implies x = ${xOpt}.$$`,
          },
          {
            label: 'Verify global minimum via $f\'\'(x)$',
            content: `Since $f''(x) = \\frac{${2 * bb * P}}{x^3} > 0$ for all $x > 0$, $f$ is strictly concave up on $(0, \\infty)$, so $x = ${xOpt}$ gives the absolute minimum.`,
          },
          {
            label: 'Evaluate the minimum value',
            content: `With $x = ${xOpt}$ and $y = \\frac{${P}}{${xOpt}} = ${yDisp}$, the minimum value is $${a}(${xOpt}) + ${bb}\\left(${yDisp}\\right) = ${a * xOpt} + ${fmtDec(bb * yOpt, 2)} = ${fmtDec(minVal, 2)}$.`,
          },
        ],
        takeaway: 'Notice the AM-GM symmetry: at the minimum of $ax + by$ with fixed $xy = P$, the two terms are always equal ($ax = by = \\sqrt{abP}$)!',
      });
    }

    // 6.2 Two positive numbers with fixed sum S maximizing x^2 y: x = 2S/3, y = S/3 — 5 problems
    for (const S of [9, 12, 15, 18, 30]) {
      const xOpt = (2 * S) / 3;
      const yOpt = S / 3;
      const maxVal = xOpt * xOpt * yOpt;
      b.num({
        topic,
        sourceRef: 'HH §4.2',
        difficulty: 'Standard',
        prompt: `Two positive numbers $x$ and $y$ sum to $x + y = ${S}$. Find the **maximum value** of the product $x^2 y$.`,
        answer: maxVal,
        display: `$${maxVal}$`,
        hint: `Substitute $y = ${S} - x$ into $P(x) = x^2(${S} - x) = ${S}x^2 - x^3$.`,
        explanation: `$P'(x) = ${2 * S}x - 3x^2 = x(${2 * S} - 3x) = 0 \\implies x = ${xOpt}, y = ${yOpt}$, so $P_{\\max} = (${xOpt})^2(${yOpt}) = ${maxVal}$.`,
        solutionSteps: [
          {
            label: 'Substitute constraint & state domain',
            content: `Since $x > 0$, $y > 0$, and $x + y = ${S}$, we have $y = ${S} - x$ on $0 < x < ${S}$, giving $$P(x) = x^2(${S} - x) = ${S}x^2 - x^3.$$`,
          },
          {
            label: 'Differentiate & solve $P\'(x) = 0$',
            content: `$$P'(x) = ${2 * S}x - 3x^2 = x(${2 * S} - 3x) = 0 \\implies x = 0 \\text{ or } x = \\frac{${2 * S}}{3} = ${xOpt}.$$`,
          },
          {
            label: 'Verify global maximum',
            content: `On $(0, ${S})$, the unique critical point is $x = ${xOpt}$. Since $P''(x) = ${2 * S} - 6x$, we get $P''(${xOpt}) = ${2 * S - 6 * xOpt} < 0$ (and $P(0) = P(${S}) = 0$), confirming the global maximum.`,
          },
          {
            label: 'Evaluate $P_{\\max}$',
            content: `With $x = ${xOpt}$ and $y = ${S} - ${xOpt} = ${yOpt}$, the maximum product is $P_{\\max} = (${xOpt})^2(${yOpt}) = ${maxVal}$.`,
          },
        ],
        takeaway: 'To maximize $x^p y^q$ with fixed sum $x + y = S$, split $S$ in proportion to the exponents: $x = \\frac{p}{p+q}S$ and $y = \\frac{q}{p+q}S$.',
      });
    }

    // 6.3 Two numbers with fixed sum S minimizing x^2 + y^2 (always x = y = S/2) — 5 problems
    for (const S of [10, 14, 20, 26, 40]) {
      const half = S / 2;
      const minSq = 2 * half * half;
      b.num({
        topic,
        sourceRef: 'HH §4.2',
        difficulty: 'Core',
        prompt: `Two numbers satisfy $x + y = ${S}$. What is the **minimum possible value** of $x^2 + y^2$?`,
        answer: minSq,
        display: `$${minSq}$`,
        hint: `Substitute $y = ${S} - x$ into $f(x) = x^2 + (${S} - x)^2$.`,
        explanation: `$f'(x) = 2x - 2(${S} - x) = 4x - ${2 * S} = 0 \\implies x = y = ${half}$, giving minimum $x^2 + y^2 = ${minSq}$.`,
        solutionSteps: [
          {
            label: 'Eliminate $y$',
            content: `From $x + y = ${S}$, substitute $y = ${S} - x$ into the sum of squares: $$f(x) = x^2 + (${S} - x)^2 = 2x^2 - ${2 * S}x + ${S * S}, \\quad x \\in \\mathbb{R}.$$`,
          },
          {
            label: 'Differentiate & solve $f\'(x) = 0$',
            content: `$$f'(x) = 4x - ${2 * S} = 0 \\implies x = \\frac{${2 * S}}{4} = ${half}.$$`,
          },
          {
            label: 'Verify global minimum & evaluate',
            content: `Since $f''(x) = 4 > 0$ for all $x$, $f$ is strictly concave up everywhere, so $x = ${half}$ (and $y = ${S} - ${half} = ${half}$) gives the global minimum: $${half}^2 + ${half}^2 = ${minSq}$.`,
          },
        ],
        takeaway: 'For any fixed sum $x + y = S$, the sum of squares $x^2 + y^2$ is always minimized when the two numbers are equal ($x = y = S/2$).',
      });
    }
  }

  // =========================================================================
  // TOPIC 7: Closest Point & Distance Minimization (16 problems)
  // =========================================================================
  {
    const topic = 'Closest Point & Distance';

    // 7.1 Closest point on y = sqrt(x) to (a, 0): D^2 = (x - a)^2 + x => 2(x - a) + 1 = 0 => x = a - 0.5 — 6 problems
    for (const a of [2, 3, 4, 5, 6, 8]) {
      const xOpt = a - 0.5;
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Standard',
        prompt: `Find the **$x$-coordinate** of the point on the curve $y = \\sqrt{x}$ that is closest to the point $(${a}, 0)$.`,
        answer: xOpt,
        display: `$x = ${fmtDec(xOpt, 2)}$`,
        hint: 'Minimize squared distance $D^2(x) = (x - ' + a + ')^2 + (\\sqrt{x})^2 = (x - ' + a + ')^2 + x$.',
        explanation: `$\\frac{d}{dx}(D^2) = 2(x - ${a}) + 1 = 0 \\implies x = ${a} - \\frac{1}{2} = ${fmtDec(xOpt, 2)}$.`,
        solutionSteps: [
          {
            label: 'Write distance & squared distance',
            content: `A general point on $y = \\sqrt{x}$ is $(x, \\sqrt{x})$ with domain $x \\ge 0$. Its distance to $(${a}, 0)$ is $D(x) = \\sqrt{(x - ${a})^2 + (\\sqrt{x} - 0)^2}$. Since $D \\ge 0$, minimize $$f(x) = D^2(x) = (x - ${a})^2 + x, \\quad x \\ge 0.$$`,
          },
          {
            label: 'Differentiate & solve $f\'(x) = 0$',
            content: `$$f'(x) = 2(x - ${a}) + 1 = 2x - ${2 * a - 1} = 0 \\implies x = \\frac{${2 * a - 1}}{2} = ${fmtDec(xOpt, 2)}.$$`,
          },
          {
            label: 'Verify global minimum on $[0, \\infty)$',
            content: `Since $x = ${fmtDec(xOpt, 2)} > 0$ lies in the domain and $f''(x) = 2 > 0$ everywhere, $f$ is strictly concave up on $[0, \\infty)$. Therefore $x = ${fmtDec(xOpt, 2)}$ uniquely minimizes the distance.`,
          },
        ],
        takeaway: 'Always minimize $D^2(x)$ instead of $D(x)$ to avoid messy square-root derivatives — and check that your critical point satisfies $x \\ge 0$ (if $a \\le \\frac{1}{2}$, the endpoint $x = 0$ wins!).',
      });
    }

    // 7.2 Closest point on parabola y = x^2 to (0, k) (for k > 1/2): D^2 = x^2 + (x^2 - k)^2 => x^2 = k - 1/2 — 5 problems
    // Pick k = n^2 + 0.5 so x = n is an integer!
    for (const n of [1, 2, 3, 4, 5]) {
      const k = n * n + 0.5;
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Challenge',
        prompt: `Find the positive **$x$-coordinate** of the point on the parabola $y = x^2$ that is closest to $(0, ${k})$.`,
        answer: n,
        display: `$x = ${n}$`,
        hint: `Minimize $D^2(x) = x^2 + (x^2 - ${k})^2$ by setting $\\frac{d}{dx}(D^2) = 2x + 4x(x^2 - ${k}) = 0$.`,
        explanation: `$2x\\bigl(1 + 2(x^2 - ${k})\\bigr) = 0 \\implies 2x^2 = ${2 * k - 1} \\implies x^2 = ${n * n} \\implies x = ${n}$.`,
        solutionSteps: [
          {
            label: 'Set up squared distance $f(x) = D^2(x)$',
            content: `A point on $y = x^2$ has coordinates $(x, x^2)$ for $x \\in \\mathbb{R}$. Its squared distance to $(0, ${k})$ is $$f(x) = (x - 0)^2 + (x^2 - ${k})^2 = x^2 + (x^2 - ${k})^2.$$`,
          },
          {
            label: 'Differentiate & factor',
            content: `Using the Chain Rule: $$f'(x) = 2x + 2(x^2 - ${k})(2x) = 2x\\bigl(1 + 2x^2 - ${2 * k}\\bigr) = 2x(2x^2 - ${2 * k - 1}).$$`,
          },
          {
            label: 'Find all critical points',
            content: `Setting $f'(x) = 0$ gives $x = 0$ or $2x^2 = ${2 * k - 1} \\implies x^2 = ${n * n} \\implies x = \\pm ${n}$.`,
          },
          {
            label: 'Classify critical points & conclude',
            content: `Compute $f''(x) = 12x^2 - ${4 * k - 2}$. At $x = 0$, $f''(0) = -${4 * k - 2} < 0$ (local max!), whereas at $x = \\pm ${n}$, $f''(\\pm ${n}) = ${12 * n * n - (4 * k - 2)} > 0$. Comparing values: $f(0) = ${fmtDec(k * k, 2)}$ vs. $f(\\pm ${n}) = ${fmtDec(n * n + 0.25, 2)}$ (and $f(x) \\to \\infty$ as $|x| \\to \\infty$), so the positive closest $x$-coordinate is $x = ${n}$.`,
          },
        ],
        takeaway: 'Never blindly divide by $x$ when solving $2x(2x^2 - c) = 0$: always keep $x = 0$ as a candidate and test whether it is a max or min!',
      });
    }

    // 7.3 Closest point on line y = mx + b to origin — 5 problems
    const lineDist: [number, number][] = [
      [1, 4],   // y = x + 4 => D^2 = x^2 + (x+4)^2 => 4x+8=0 => x=-2
      [2, 5],   // y = 2x + 5 => D^2 = x^2 + (2x+5)^2 => 10x+20=0 => x=-2
      [-1, 6],  // y = -x + 6 => x=3
      [3, -10], // y = 3x - 10 => 20x - 60 = 0 => x=3
      [-2, 10], // y = -2x + 10 => 10x - 40 = 0 => x=4
    ];
    for (const [m, b0] of lineDist) {
      const xOpt = (-m * b0) / (1 + m * m);
      const lineExpr = `${m === 1 ? '' : m === -1 ? '-' : m}x ${b0 > 0 ? `+ ${b0}` : `- ${Math.abs(b0)}`}`;
      const c2 = 2 * (1 + m * m);
      const c1 = 2 * m * b0;
      const twoMSign = 2 * m > 0 ? `+ ${2 * m}` : `- ${Math.abs(2 * m)}`;
      const c1Sign = c1 >= 0 ? `+ ${c1}` : `- ${Math.abs(c1)}`;
      b.num({
        topic,
        sourceRef: 'HH §4.3',
        difficulty: 'Core',
        prompt: `Find the **$x$-coordinate** of the point on the line $y = ${m === 1 ? '' : m === -1 ? '-' : m}x ${b0 > 0 ? `+ ${b0}` : `- ${Math.abs(b0)}`}$ that is closest to the origin $(0, 0)$.`,
        answer: xOpt,
        display: `$x = ${xOpt}$`,
        hint: 'Minimize $D^2(x) = x^2 + y^2$ by setting $\\frac{d}{dx}(D^2) = 0$.',
        explanation: `$D^2(x) = x^2 + (${m}x ${b0 > 0 ? `+ ${b0}` : `- ${Math.abs(b0)}`})^2$. Differentiating: $2x + ${2 * m}(${m}x ${b0 > 0 ? `+ ${b0}` : `- ${Math.abs(b0)}`}) = 0 \\implies x = ${xOpt}$.`,
        solutionSteps: [
          {
            label: 'Write squared distance to the origin',
            content: `Substitute the line constraint $y = ${lineExpr}$ into $D^2 = x^2 + y^2$: $$f(x) = x^2 + (${lineExpr})^2, \\quad x \\in \\mathbb{R}.$$`,
          },
          {
            label: 'Differentiate using the Chain Rule',
            content: `$$f'(x) = 2x + 2(${lineExpr})(${m}) = 2x ${twoMSign}(${lineExpr}) = ${c2}x ${c1Sign}.$$`,
          },
          {
            label: 'Solve $f\'(x) = 0$ & verify global minimum',
            content: `$$${c2}x ${c1Sign} = 0 \\implies ${c2}x = ${-c1} \\implies x = \\frac{${-c1}}{${c2}} = ${xOpt}.$$ Since $f''(x) = ${c2} > 0$ everywhere, $f$ is strictly concave up on $\\mathbb{R}$, confirming $x = ${xOpt}$ gives the global minimum distance.`,
          },
        ],
        takeaway: 'Geometric sanity check: the segment from $(0,0)$ to the closest point on a line is always perpendicular to that line (slope $-\\frac{1}{m}$).',
      });
    }
  }

  // =========================================================================
  // TOPIC 8: Economics — Revenue, Cost & Profit (HH §4.5) (16 problems)
  // =========================================================================
  {
    const topic = 'Economics & Marginality (HH §4.5)';

    // 8.1 Maximize revenue R(q) = q(a - b q) => q = a / (2b) — 6 problems
    const revCases: [number, number, 'q' | 'R'][] = [
      [100, 0.5, 'q'],  // q = 100
      [100, 0.5, 'R'],  // R = 5000
      [80, 0.2, 'q'],   // q = 200
      [60, 0.25, 'R'],  // q = 120, R = 3600
      [200, 2, 'q'],    // q = 50
      [120, 1.5, 'R'],  // q = 40, R = 2400
    ];
    for (const [a, bb, ask] of revCases) {
      const qOpt = a / (2 * bb);
      const rMax = qOpt * (a - bb * qOpt);
      const ans = ask === 'q' ? qOpt : rMax;
      const pOpt = a - bb * qOpt;
      b.num({
        topic,
        sourceRef: 'HH §4.5',
        difficulty: 'Core',
        prompt: `A product has demand price $p(q) = ${a} - ${bb}q$ dollars when $q$ units are sold. Find the ${ask === 'q' ? 'quantity $q$ that maximizes total revenue $R(q) = q\\cdot p(q)$' : '**maximum total revenue** (in dollars)'}.`,
        answer: ans,
        display: ask === 'R' ? `$\\$${ans}$` : `$q = ${ans}$`,
        hint: `Write $R(q) = ${a}q - ${bb}q^2$ and solve $R'(q) = 0$.`,
        explanation: `$R'(q) = ${a} - ${fmtDec(2 * bb, 3)}q = 0 \\implies q = ${qOpt}$, giving $R_{\\max} = \\$${rMax}$.`,
        solutionSteps: [
          {
            label: 'Build revenue function & domain',
            content: `Revenue is price times quantity: $$R(q) = q \\cdot p(q) = q(${a} - ${bb}q) = ${a}q - ${bb}q^2,$$ on feasible domain $0 \\le q \\le ${a / bb}$ (where $p(q) \\ge 0$).`,
          },
          {
            label: 'Set marginal revenue $MR(q) = R\'(q) = 0$',
            content: `$$R'(q) = ${a} - ${fmtDec(2 * bb, 3)}q = 0 \\implies q = \\frac{${a}}{${fmtDec(2 * bb, 3)}} = ${qOpt}\\text{ units}.$$`,
          },
          {
            label: 'Verify global maximum & evaluate',
            content: `Since $R''(q) = -${fmtDec(2 * bb, 3)} < 0$ everywhere, $R$ is concave down and $q = ${qOpt}$ yields the global maximum. At $q = ${qOpt}$, price is $p = ${a} - ${bb}(${qOpt}) = \\$${pOpt}$ and $R_{\\max} = (${qOpt})(\\$${pOpt}) = \\$${rMax}$. ${ask === 'q' ? `Thus $q = ${qOpt}$.` : `Thus maximum revenue is $\\$${rMax}$.`}`,
          },
        ],
        takeaway: 'For any linear demand curve $p = a - bq$, maximum revenue always occurs halfway to the $q$-intercept ($q = \\frac{a}{2b}$) and halfway down the price ($p = \\frac{a}{2}$).',
      });
    }

    // 8.2 Minimize average cost AC(q) = C(q)/q = F/q + b + c q => q = sqrt(F/c) — 6 problems
    const acCases: [number, number, number][] = [
      [400, 10, 1],   // q = 20, AC_min = 50
      [900, 15, 1],   // q = 30
      [1600, 20, 4],  // q = 20
      [2500, 30, 1],  // q = 50
      [1000, 12, 0.1], // q = 100
      [3600, 25, 4],  // q = 30
    ];
    for (const [F, b0, c] of acCases) {
      const qOpt = Math.sqrt(F / c);
      const acMin = F / qOpt + b0 + c * qOpt;
      b.num({
        topic,
        sourceRef: 'HH §4.5',
        difficulty: 'Standard',
        prompt: `Total production cost is $C(q) = ${F} + ${b0}q + ${c}q^2$ dollars ($q > 0$). Find the quantity $q$ that **minimizes average cost** $a(q) = \\frac{C(q)}{q}$.`,
        answer: qOpt,
        display: `$q = ${qOpt}$`,
        hint: `Write $a(q) = \\frac{${F}}{q} + ${b0} + ${c}q$ and solve $a'(q) = 0$ (equivalently $MC = AC$).`,
        explanation: `$a'(q) = -\\frac{${F}}{q^2} + ${c} = 0 \\implies q^2 = ${F / c} \\implies q = ${qOpt}$ units.`,
        solutionSteps: [
          {
            label: 'Formulate average cost $a(q)$',
            content: `Divide total cost by $q > 0$: $$a(q) = \\frac{C(q)}{q} = \\frac{${F} + ${b0}q + ${c}q^2}{q} = \\frac{${F}}{q} + ${b0} + ${c}q.$$`,
          },
          {
            label: 'Differentiate & solve $a\'(q) = 0$',
            content: `$$a'(q) = -\\frac{${F}}{q^2} + ${c} = 0 \\implies ${c}q^2 = ${F} \\implies q^2 = ${F / c} \\implies q = ${qOpt}\\text{ units} \\quad (q > 0).$$`,
          },
          {
            label: 'Verify global minimum & check $MC = AC$',
            content: `Since $a''(q) = \\frac{${2 * F}}{q^3} > 0$ for all $q > 0$, $a(q)$ is strictly concave up on $(0, \\infty)$, proving $q = ${qOpt}$ gives the global minimum average cost ($a(${qOpt}) = MC(${qOpt}) = \\$${fmtDec(acMin, 2)}/\\text{unit}$).`,
          },
        ],
        takeaway: `Notice the linear term $${b0}q$ disappears from $a'(q)$! Average cost is minimized precisely where the falling fixed-cost-per-unit ($\\frac{F}{q}$) balances the rising variable slope ($cq$).`,
      });
    }

    // 8.3 Conceptual economics optimization (HH §4.5) — 4 problems
    const econMcq: { p: string; c: string; d: string[]; h: string; e: string; steps: SolutionStep[]; takeaway: string }[] = [
      {
        p: 'At the production level $q^*$ that maximizes profit $\\pi(q) = R(q) - C(q)$ (interior maximum), which condition MUST hold?',
        c: 'Marginal Revenue equals Marginal Cost ($MR(q^*) = MC(q^*)$)',
        d: [
          'Total Revenue equals Total Cost ($R(q^*) = C(q^*)$)',
          'Marginal Cost equals $0$',
          'Average Cost equals $0$',
        ],
        h: 'Set $\\pi\'(q) = R\'(q) - C\'(q) = 0$.',
        e: '$\\pi\'(q^*) = 0 \\iff R\'(q^*) = C\'(q^*) \\iff MR = MC$.',
        steps: [
          {
            label: 'Write the profit objective',
            content: 'Profit is total revenue minus total cost: $\\pi(q) = R(q) - C(q)$.',
          },
          {
            label: 'Differentiate & set $\\pi\'(q^*) = 0$',
            content: 'At any differentiable interior maximum $q^*$, Fermat\'s Theorem requires $$\\pi\'(q^*) = R\'(q^*) - C\'(q^*) = 0 \\implies R\'(q^*) = C\'(q^*).$$',
          },
          {
            label: 'Translate derivatives into economic terms',
            content: 'Since $R\'(q) = MR(q)$ and $C\'(q) = MC(q)$, maximum profit requires $MR(q^*) = MC(q^*)$ (whereas $R = C$ gives zero profit, the break-even point!).',
          },
        ],
        takeaway: 'Never confuse $R = C$ (break-even, $\\pi = 0$) with $MR = MC$ (maximum profit, $\\pi\' = 0$).',
      },
      {
        p: 'At the quantity $q^*$ that minimizes **average cost** $a(q) = C(q)/q$, what famous relationship holds between marginal cost $MC$ and average cost $AC$?',
        c: '$MC(q^*) = AC(q^*)$',
        d: ['$MC(q^*) = 0$', '$MC(q^*) = 2 \\cdot AC(q^*)$', '$C(q^*) = 0$'],
        h: 'Differentiate $a(q) = \\frac{C(q)}{q}$ with the Quotient Rule and set $a\'(q) = 0$.',
        e: '$a\'(q) = \\frac{q C\'(q) - C(q)}{q^2} = 0 \\implies C\'(q) = \\frac{C(q)}{q} \\implies MC = AC$.',
        steps: [
          {
            label: 'Apply the Quotient Rule to $a(q) = C(q)/q$',
            content: 'For $q > 0$: $$a\'(q) = \\frac{q \\cdot C\'(q) - C(q) \\cdot 1}{q^2}.$$',
          },
          {
            label: 'Set $a\'(q^*) = 0$ & simplify',
            content: 'Since $q^* > 0$, the numerator must vanish: $$q^* C\'(q^*) - C(q^*) = 0 \\implies C\'(q^*) = \\frac{C(q^*)}{q^*}.$$',
          },
          {
            label: 'Interpret economically',
            content: 'Because $C\'(q^*) = MC(q^*)$ and $\\frac{C(q^*)}{q^*} = AC(q^*)$, average cost hits its minimum exactly where the marginal cost curve intersects it: $MC(q^*) = AC(q^*)$.',
          },
        ],
        takeaway: 'Intuition: if the next unit costs less than the current average ($MC < AC$), it pulls the average down; once $MC > AC$, it pulls the average up — so the minimum sits right at $MC = AC$.',
      },
      {
        p: 'Suppose $MR(q^*) = MC(q^*)$, and at $q^*$ the slope of $MR$ is $-2$ while the slope of $MC$ is $+3$. Is $q^*$ a local maximum or minimum of profit?',
        c: 'Local maximum of profit, because $\\pi\'\'(q^*) = MR\'(q^*) - MC\'(q^*) = -2 - 3 = -5 < 0$',
        d: [
          'Local minimum of profit',
          'Inflection point of profit',
          'Break-even point with zero profit',
        ],
        h: 'Apply the Second Derivative Test to $\\pi(q) = R(q) - C(q)$.',
        e: '$\\pi\'\'(q^*) = R\'\'(q^*) - C\'\'(q^*) = -2 - 3 = -5 < 0$, confirming a local maximum.',
        steps: [
          {
            label: 'Verify the critical point condition',
            content: 'Since $\\pi\'(q) = MR(q) - MC(q)$ and $MR(q^*) = MC(q^*)$, we have $\\pi\'(q^*) = 0$.',
          },
          {
            label: 'Compute $\\pi\'\'(q^*)$ from the given slopes',
            content: 'Differentiate $\\pi\'(q)$ once more: $$\\pi\'\'(q^*) = MR\'(q^*) - MC\'(q^*) = (-2) - (+3) = -5.$$',
          },
          {
            label: 'Apply the Second Derivative Test',
            content: 'Since $\\pi\'(q^*) = 0$ and $\\pi\'\'(q^*) = -5 < 0$, profit is concave down at $q^*$, confirming a **local maximum** of profit.',
          },
        ],
        takeaway: 'For $q^*$ to maximize profit (rather than minimize it), $MC$ must cross $MR$ from **below to above** ($MC\'(q^*) > MR\'(q^*)$).',
      },
      {
        p: 'If $C(q)$ is fixed at $C(q) = 500 + 10q$ and $R(q) = 50q - 0.5q^2$, what quantity $q$ maximizes profit?',
        c: '$q = 40$',
        d: ['$q = 50$', '$q = 20$', '$q = 80$'],
        h: 'Set $MR = 50 - q$ equal to $MC = 10$.',
        e: '$50 - q = 10 \\implies q = 40$.',
        steps: [
          {
            label: 'Compute marginal revenue & marginal cost',
            content: 'Differentiate $R(q)$ and $C(q)$: $$MR(q) = R\'(q) = 50 - q, \\qquad MC(q) = C\'(q) = 10.$$',
          },
          {
            label: 'Solve $MR(q) = MC(q)$',
            content: '$$50 - q = 10 \\implies q = 40.$$',
          },
          {
            label: 'Verify global maximum',
            content: 'Profit is $\\pi(q) = -0.5q^2 + 40q - 500$, so $\\pi\'\'(q) = -1 < 0$ everywhere. Thus $q = 40$ uniquely maximizes profit (giving $\\pi(40) = \\$300$).',
          },
        ],
        takeaway: 'Notice the fixed cost $\\$500$ vanishes upon differentiation — fixed costs affect total profit, never the profit-maximizing quantity (as long as operating is worthwhile).',
      },
    ];
    for (const q of econMcq) {
      b.mcq({
        topic,
        sourceRef: 'HH §4.5',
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
  // TOPIC 9: Optimization Setup, Domains & Verification (16 problems)
  // =========================================================================
  {
    const topic = 'Setup, Domains & Verification';

    const optConcept: { p: string; c: string; d: string[]; h: string; e: string; steps: SolutionStep[]; takeaway: string }[] = [
      {
        p: 'In Packet #25 (open-top square-base box with $S(x) = x^2 + \\frac{128{,}000}{x}$ on $x > 0$), why does $S\'\'(x) = 2 + \\frac{256{,}000}{x^3} > 0$ prove $x = 40$ is the **absolute** (not just local) minimum?',
        c: 'Because $S\'\'(x) > 0$ for ALL $x > 0$, making $S$ concave up on its entire open domain with a single critical point',
        d: [
          'Because $x = 40$ is an endpoint of the domain',
          'Because $S(40) > 0$',
          'Because the Extreme Value Theorem applies to $(0, \\infty)$',
        ],
        h: 'On an open interval $(0, \\infty)$, global concavity or a single global sign change of $S\'$ upgrades a local extremum to global!',
        e: 'Since $S\'\'(x) > 0$ everywhere on $(0, \\infty)$, $S$ is strictly concave up on the entire domain, so its unique critical point $x = 40$ MUST be the global minimum.',
        steps: [
          {
            label: 'Identify why EVT does not apply directly',
            content: 'The feasible domain $(0, \\infty)$ is open and unbounded, so you cannot simply invoke the closed-interval Extreme Value Theorem.',
          },
          {
            label: 'Check the sign of $S\'\'(x)$ on the entire domain',
            content: 'For EVERY $x > 0$, both terms of $S\'\'(x) = 2 + \\frac{256{,}000}{x^3}$ are strictly positive, so $S\'\'(x) > 0$ everywhere on $(0, \\infty)$.',
          },
          {
            label: 'Upgrade local to absolute minimum',
            content: 'Because $S\'(x)$ is strictly increasing on $(0, \\infty)$ and $S\'(40) = 0$, we have $S\'(x) < 0$ for all $0 < x < 40$ and $S\'(x) > 0$ for all $x > 40$. Thus $S$ decreases to $x = 40$ and increases forever after, proving $x = 40$ is the **absolute** minimum.',
          },
        ],
        takeaway: 'Checking $S\'\'(40) > 0$ at one point only proves a *local* minimum; stating "$S\'\'(x) > 0$ for ALL $x > 0$" is what earns full AP justification credit for an *absolute* minimum!',
      },
      {
        p: 'In Packet #26 (printed poster with $A(w) = 186 - 3w - \\frac{360}{w}$ on $w > 0$), what is the feasible domain for the overall poster width $w$ if side margins total $2\\text{ in}$, top+bottom total $3\\text{ in}$, and $wh = 180$?',
        c: '$2 < w < 60$ (so both printed width $w - 2 > 0$ and printed height $\\frac{180}{w} - 3 > 0$)',
        d: ['$0 < w < 180$', '$w > 0$', '$3 < w < 90$'],
        h: 'Both printed dimensions $(w - 2)$ and $(\\frac{180}{w} - 3)$ must be strictly positive!',
        e: '$w - 2 > 0 \\implies w > 2$ and $\\frac{180}{w} - 3 > 0 \\implies w < 60$, so the feasible domain is $(2, 60)$.',
        steps: [
          {
            label: 'Enforce positive printed width',
            content: 'Removing the $2\\text{ in}$ total side margins leaves printed width $w - 2 > 0 \\implies w > 2$.',
          },
          {
            label: 'Enforce positive printed height',
            content: 'Since $h = \\frac{180}{w}$, removing the $3\\text{ in}$ total vertical margins leaves printed height $$\\frac{180}{w} - 3 > 0 \\implies \\frac{180}{w} > 3 \\implies w < \\frac{180}{3} = 60.$$',
          },
          {
            label: 'Combine both inequalities',
            content: 'Both printed dimensions are positive precisely when $2 < w < 60$, so the feasible domain is $(2, 60)$ (and the optimal $w = \\sqrt{120} \\approx 10.95$ lies safely inside).',
          },
        ],
        takeaway: 'Feasible domains come from setting EVERY physical dimension (including inner printed lengths after subtracting margins) strictly greater than $0$.',
      },
      {
        p: 'Why is it valid to minimize $D^2 = (x - a)^2 + (y - b)^2$ instead of $D = \\sqrt{(x - a)^2 + (y - b)^2}$ in closest-point problems?',
        c: 'Because $D \\ge 0$ and $f(u) = u^2$ is strictly increasing for $u \\ge 0$, so $D$ and $D^2$ achieve their minimum at the exact same $x$',
        d: [
          'Because $\\frac{d}{dx}(D) = \\frac{d}{dx}(D^2)$',
          'Because squaring removes all critical points',
          'Only when the curve is a straight line',
        ],
        h: 'Since $D \\ge 0$, making $D$ as small as possible is identical to making $D^2$ as small as possible.',
        e: 'Squaring a nonnegative function preserves the location of its minima while eliminating messy square roots.',
        steps: [
          {
            label: 'Check sign & monotonicity',
            content: 'Distance satisfies $D(x) \\ge 0$. On $[0, \\infty)$, the squaring map $u \\mapsto u^2$ is strictly increasing ($0 \\le u_1 < u_2 \\iff u_1^2 < u_2^2$).',
          },
          {
            label: 'Compare derivatives via Chain Rule',
            content: 'By the Chain Rule, $\\frac{d}{dx}(D^2) = 2D \\cdot \\frac{dD}{dx}$. Whenever $D > 0$, $\\frac{d}{dx}(D^2)$ and $\\frac{dD}{dx}$ have the exact same sign and the exact same zeros.',
          },
          {
            label: 'Conclude equivalence of minimizers',
            content: 'Thus $D(x)$ and $D^2(x)$ are minimized at the exact same $x$-value, while differentiating $D^2$ avoids square roots completely (just remember to take $\\sqrt{\\cdot}$ at the end if the problem asks for the actual minimum distance!).',
          },
        ],
        takeaway: 'Squaring preserves the *location* $x^*$ of the minimum, NOT the minimum value itself — take the square root at the end if asked for $D_{\\min}$.',
      },
      {
        p: 'When optimizing a continuous function on a **closed** feasible domain $[a, b]$ (like cutting a wire of length $L$ into a square and a circle), where can the **maximum** area occur?',
        c: 'At an endpoint $x = a$ or $x = b$ (e.g., using ALL the wire for the circle!)',
        d: [
          'ONLY at an interior critical point where $A\'(x) = 0$',
          'Never at an endpoint',
          'Always at $x = L/2$',
        ],
        h: 'For the wire problem, $A(x)$ is concave UP, so the critical point is the MINIMUM and an endpoint gives the MAXIMUM!',
        e: 'Always check BOTH interior critical points AND closed-interval endpoints! For a wire bent into a square + circle, using 100% of the wire for the circle maximizes area.',
        steps: [
          {
            label: 'Set up the wire-cutting area function on $[0, L]$',
            content: 'If length $x \\in [0, L]$ forms the square (side $x/4$) and $L - x$ forms the circle (radius $\\frac{L - x}{2\\pi}$), total area is $$A(x) = \\frac{x^2}{16} + \\frac{(L - x)^2}{4\\pi}.$$',
          },
          {
            label: 'Check concavity via $A\'\'(x)$',
            content: '$$A\'\'(x) = \\frac{1}{8} + \\frac{1}{2\\pi} > 0 \\quad \\text{for all } x.$$ Because $A$ is strictly concave UP, the interior critical point where $A\'(x) = 0$ is the **minimum**, NOT the maximum!',
          },
          {
            label: 'Apply the Candidates Test at endpoints',
            content: 'Compare the closed-interval endpoints: $A(0) = \\frac{L^2}{4\\pi} \\approx 0.0796L^2$ (all circle) vs. $A(L) = \\frac{L^2}{16} = 0.0625L^2$ (all square). The absolute maximum occurs at the endpoint $x = 0$ (all wire for the circle).',
          },
        ],
        takeaway: 'Classic AP exam trap: on a closed domain $[a, b]$, NEVER assume $f\'(c) = 0$ gives the max — always run the Candidates Test comparing endpoints and critical points!',
      },
      {
        p: 'A Norman window consists of a rectangle of width $w$ and height $h$ topped by a semicircle of diameter $w$. Which equation correctly gives its total perimeter $P$?',
        c: '$P = w + 2h + \\frac{\\pi}{2}w$',
        d: ['$P = 2w + 2h + \\pi w$', '$P = w + 2h + \\pi w$', '$P = 2w + 2h + \\frac{\\pi}{2}w$'],
        h: 'Remember: the top of the rectangle is INSIDE the window (not on the perimeter!), and semicircle arc length is $\\pi r = \\frac{\\pi}{2}w$.',
        e: 'Outer perimeter consists of the bottom ($w$), two vertical sides ($2h$), and the semicircular arc ($\\pi(w/2)$).',
        steps: [
          {
            label: 'Identify the outer rectangular edges',
            content: 'The bottom horizontal edge has length $w$ and the two vertical sides contribute $2h$. Do **not** include the top edge of the rectangle because it is an interior seam beneath the semicircle.',
          },
          {
            label: 'Compute the semicircular arc length',
            content: 'A semicircle of diameter $w$ has radius $r = \\frac{w}{2}$, so its curved outer arc has length $$\\frac{1}{2}(2\\pi r) = \\pi r = \\frac{\\pi}{2}w.$$',
          },
          {
            label: 'Sum all outer boundary pieces',
            content: 'Adding bottom + two sides + semicircular arc gives $$P = w + 2h + \\frac{\\pi}{2}w.$$',
          },
        ],
        takeaway: 'In composite shapes like Norman windows, always trace ONLY the outer boundary (omit shared interior edges) and watch diameter $w$ vs. radius $r = w/2$.',
      },
      {
        p: 'A box with a square base $x \\times x$ and height $h$ has a total of $12$ edges (4 bottom, 4 top, 4 vertical). If the total edge length is $120\\text{ cm}$, what is the constraint equation?',
        c: '$8x + 4h = 120$',
        d: ['$4x + 4h = 120$', '$2x^2 + 4xh = 120$', '$x^2 h = 120$'],
        h: 'Count the edges: $4$ of length $x$ on the bottom, $4$ of length $x$ on the top, and $4$ vertical edges of length $h$.',
        e: '$4x + 4x + 4h = 8x + 4h = 120$.',
        steps: [
          {
            label: 'Count horizontal edges',
            content: 'The square bottom face has $4$ edges of length $x$, and the identical square top face has another $4$ edges of length $x$, contributing $4x + 4x = 8x$.',
          },
          {
            label: 'Count vertical edges',
            content: 'Four vertical edges connect the base corners to the top corners, contributing $4h$.',
          },
          {
            label: 'Set total edge length equal to $120$',
            content: 'Summing all $12$ edges gives the linear constraint $$8x + 4h = 120 \\quad (\\text{or } 2x + h = 30).$$',
          },
        ],
        takeaway: 'Check units to catch formula mix-ups: edge length is 1D ($\\text{cm}$, linear in $x, h$), surface area is 2D ($\\text{cm}^2$, quadratic), and volume is 3D ($\\text{cm}^3$, cubic).',
      },
      {
        p: 'You want to minimize the surface area of a cylindrical can of volume $500\\text{ mL}$. Which is the **constraint** and which is the **objective**?',
        c: 'Constraint: $\\pi r^2 h = 500$; Objective: minimize $S = 2\\pi r^2 + 2\\pi rh$',
        d: [
          'Constraint: $S = 2\\pi r^2 + 2\\pi rh$; Objective: maximize $V = 500$',
          'Constraint: $h = 2r$; Objective: minimize $V$',
          'Constraint: $r + h = 500$; Objective: minimize $S$',
        ],
        h: 'The fixed number ($500\\text{ mL}$) is always the constraint; the word "minimize/maximize" identifies the objective.',
        e: 'Use the fixed volume constraint $\\pi r^2 h = 500$ to eliminate $h$ from the objective function $S$.',
        steps: [
          {
            label: 'Locate the fixed quantity (Constraint)',
            content: 'The volume is fixed at $500\\text{ mL} = 500\\text{ cm}^3$, giving the constraint equation $\\pi r^2 h = 500$.',
          },
          {
            label: 'Locate the quantity to optimize (Objective)',
            content: 'The phrase "**minimize** the surface area" identifies the objective function: $S = 2\\pi r^2 + 2\\pi rh$.',
          },
          {
            label: 'Outline the reduction step',
            content: 'Always solve the constraint for the easier variable ($h = \\frac{500}{\\pi r^2}$) and substitute into the objective $S(r)$ before differentiating.',
          },
        ],
        takeaway: 'Golden rule of optimization setup: "given / fixed number" = constraint equation; "minimize / maximize / largest / smallest / closest" = objective function.',
      },
      {
        p: 'On AP Calculus free-response optimization problems, why is finding $f\'(c) = 0$ ALONE NOT enough for full credit?',
        c: 'You must justify that $c$ gives a **global** maximum or minimum (via Candidates Test on $[a,b]$, global First Derivative sign change, or global $f\'\'$ concavity)',
        d: [
          'Because you must also compute $f\'\'\'(c)$',
          'Because critical points are never extrema',
          'Because you must use L\'Hôpital\'s Rule',
        ],
        h: 'A point with $f\'(c) = 0$ could be a local min, local max, or neither!',
        e: 'AP rubrics require an explicit justification proving the critical point is the absolute max/min on the entire domain.',
        steps: [
          {
            label: 'Why $f\'(c) = 0$ is ambiguous',
            content: 'A stationary point where $f\'(c) = 0$ could be a local maximum, a local minimum, or a horizontal inflection point (like $f(x) = x^3$ at $x = 0$) — and even a local extremum might lose to an endpoint.',
          },
          {
            label: 'Closed interval $[a, b]$ justification',
            content: 'Run the **Candidates Test**: evaluate $f$ at all interior critical points AND at both endpoints $a$ and $b$, then compare values explicitly.',
          },
          {
            label: 'Open interval $(a, b)$ justification',
            content: 'Prove global behavior across the ENTIRE domain: either show $f\'(x)$ changes sign once on $(a, b)$ (e.g., $f\' > 0$ for all $x < c$ and $f\' < 0$ for all $x > c$) or show $f\'\'(x) < 0$ (or $> 0$) for ALL $x$ in the domain.',
          },
        ],
        takeaway: 'Never end an AP FRQ at "$f\'(c) = 0$": always write one explicit justification sentence proving **absolute** (global) optimality!',
      },
    ];
    for (const q of optConcept) {
      b.mcq({
        topic,
        sourceRef: 'HH §4.2, §4.3 • Packet #25–#26',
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

    // 8 quick numeric optimization warmups (wire, triangles, cones, shipping boxes)
    const quickOpt: { p: string; ans: number; disp: string; h: string; e: string; steps: SolutionStep[]; takeaway: string }[] = [
      {
        p: 'A box with a square base ($x \\times x$) and height $h$ has total edge length $8x + 4h = 120\\text{ cm}$. What base side $x$ maximizes its volume $V = x^2 h$?',
        ans: 10,
        disp: '$x = 10\\text{ cm}$',
        h: 'Substitute $h = 30 - 2x$ into $V(x) = 30x^2 - 2x^3$ and solve $V\'(x) = 0$.',
        e: '$V\'(x) = 60x - 6x^2 = 0 \\implies x = 10\\text{ cm}$ (a $10 \\times 10 \\times 10$ cube!).',
        steps: [
          {
            label: 'Solve edge-length constraint & state domain',
            content: 'From $8x + 4h = 120$, divide by $4$: $2x + h = 30 \\implies h = 30 - 2x$, requiring $0 < x < 15$.',
          },
          {
            label: 'Write volume $V(x)$',
            content: '$$V(x) = x^2(30 - 2x) = 30x^2 - 2x^3.$$',
          },
          {
            label: 'Differentiate & solve $V\'(x) = 0$',
            content: '$$V\'(x) = 60x - 6x^2 = 6x(10 - x) = 0 \\implies x = 0 \\text{ or } x = 10\\text{ cm}.$$',
          },
          {
            label: 'Verify global maximum',
            content: 'On $(0, 15)$, $V\'(x) > 0$ for $0 < x < 10$ and $V\'(x) < 0$ for $10 < x < 15$ (also $V\'\'(10) = 60 - 12(10) = -60 < 0$). Thus $x = 10\\text{ cm}$ (with $h = 10\\text{ cm}$, a cube) maximizes volume.',
          },
        ],
        takeaway: 'Fixed total edge length also produces a cube ($x = h = 10\\text{ cm}$) as the maximum-volume box!',
      },
      {
        p: 'A parcel has a square cross-section ($x \\times x$) and length $L$ subject to the postal limit $4x + L = 108\\text{ in}$. Find $x$ (in inches) that maximizes volume $V = x^2 L$.',
        ans: 18,
        disp: '$x = 18\\text{ in}$',
        h: 'Maximize $V(x) = x^2(108 - 4x) = 108x^2 - 4x^3$.',
        e: '$V\'(x) = 216x - 12x^2 = 0 \\implies x = 18\\text{ in}$ (with $L = 36\\text{ in}$).',
        steps: [
          {
            label: 'Eliminate $L$ & find domain',
            content: 'From $4x + L = 108$, solve $L = 108 - 4x$, with feasible domain $0 < x < 27$.',
          },
          {
            label: 'Write volume $V(x)$',
            content: '$$V(x) = x^2(108 - 4x) = 108x^2 - 4x^3.$$',
          },
          {
            label: 'Solve $V\'(x) = 0$',
            content: '$$V\'(x) = 216x - 12x^2 = 12x(18 - x) = 0 \\implies x = 0 \\text{ or } x = 18\\text{ in}.$$',
          },
          {
            label: 'Verify global maximum',
            content: 'On $(0, 27)$, $V\'(x) > 0$ for $0 < x < 18$ and $V\'(x) < 0$ for $18 < x < 27$ (and $V\'\'(18) = 216 - 24(18) = -216 < 0$). Hence $x = 18\\text{ in}$ (with $L = 36\\text{ in}$) maximizes volume.',
          },
        ],
        takeaway: 'For the classic USPS girth-plus-length rule $4x + L = K$, the optimal package always uses $\\frac{2}{3}K$ for girth ($4x$) and $\\frac{1}{3}K$ for length ($L$).',
      },
      {
        p: 'A right triangle has legs $x > 0$ and $y > 0$ with $x + y = 16$. What is its **maximum possible area**?',
        ans: 32,
        disp: '$32$',
        h: 'Maximize $A(x) = \\frac{1}{2}x(16 - x)$.',
        e: '$A\'(x) = 8 - x = 0 \\implies x = y = 8$, giving $A_{\\max} = \\frac{1}{2}(8)(8) = 32$.',
        steps: [
          {
            label: 'Write area $A(x)$ using constraint',
            content: 'Substitute $y = 16 - x$ ($0 < x < 16$) into $A = \\frac{1}{2}xy$: $$A(x) = \\frac{1}{2}x(16 - x) = 8x - \\frac{1}{2}x^2.$$',
          },
          {
            label: 'Differentiate & solve $A\'(x) = 0$',
            content: '$$A\'(x) = 8 - x = 0 \\implies x = 8.$$',
          },
          {
            label: 'Verify global maximum & evaluate',
            content: 'Since $A\'\'(x) = -1 < 0$ everywhere, $x = 8$ (and $y = 16 - 8 = 8$) gives the global maximum area: $A_{\\max} = \\frac{1}{2}(8)(8) = 32$.',
          },
        ],
        takeaway: 'Symmetry check: when the sum of two legs is fixed, the isosceles right triangle ($x = y$) always maximizes area.',
      },
      {
        p: 'A right triangle has hypotenuse $10$. What is its **maximum possible area**?',
        ans: 25,
        disp: '$25$',
        h: 'Maximize $A^2 = \\frac{1}{4}x^2(100 - x^2)$.',
        e: '$\\frac{d}{dx}(100x^2 - x^4) = 0 \\implies x^2 = 50 \\implies x = y = 5\\sqrt{2}$, giving $A_{\\max} = \\frac{1}{2}(50) = 25$.',
        steps: [
          {
            label: 'Set up constraint & area function',
            content: 'By the Pythagorean Theorem, $x^2 + y^2 = 100 \\implies y = \\sqrt{100 - x^2}$ on $0 < x < 10$, so $A(x) = \\frac{1}{2}x\\sqrt{100 - x^2}$.',
          },
          {
            label: 'Maximize $f(x) = [A(x)]^2$ to avoid radicals',
            content: 'Since $A(x) > 0$, maximize $f(x) = \\frac{1}{4}x^2(100 - x^2) = 25x^2 - \\frac{1}{4}x^4$.',
          },
          {
            label: 'Solve $f\'(x) = 0$',
            content: '$$f\'(x) = 50x - x^3 = x(50 - x^2) = 0 \\implies x^2 = 50 \\implies x = 5\\sqrt{2} \\quad (x > 0).$$',
          },
          {
            label: 'Verify maximum & evaluate $A_{\\max}$',
            content: 'Since $f\'\'(5\\sqrt{2}) = 50 - 3(50) = -100 < 0$ and $A(0) = A(10) = 0$, $x = y = 5\\sqrt{2}$ gives the global maximum: $A_{\\max} = \\frac{1}{2}(5\\sqrt{2})(5\\sqrt{2}) = 25$.',
          },
        ],
        takeaway: 'For any fixed hypotenuse $c$, the maximum-area right triangle is isosceles ($45^\\circ\\text{-}45^\\circ\\text{-}90^\\circ$) with area $\\frac{c^2}{4}$.',
      },
      {
        p: 'A rectangle has perimeter $60\\text{ m}$. What is its **maximum possible area** (in $\\text{m}^2$)?',
        ans: 225,
        disp: '$225\\text{ m}^2$',
        h: 'Constraint $2x + 2y = 60 \\implies y = 30 - x$. Maximize $x(30 - x)$.',
        e: '$A\'(x) = 30 - 2x = 0 \\implies x = y = 15\\text{ m}$, giving $A_{\\max} = 225\\text{ m}^2$.',
        steps: [
          {
            label: 'Eliminate $y$ using perimeter constraint',
            content: 'From $2x + 2y = 60$, we get $y = 30 - x$ on $0 < x < 30$, so $$A(x) = x(30 - x) = 30x - x^2.$$',
          },
          {
            label: 'Solve $A\'(x) = 0$',
            content: '$$A\'(x) = 30 - 2x = 0 \\implies x = 15\\text{ m}.$$',
          },
          {
            label: 'Verify global maximum & evaluate',
            content: 'Because $A\'\'(x) = -2 < 0$ everywhere, $x = 15\\text{ m}$ (and $y = 30 - 15 = 15\\text{ m}$, a square) yields the global maximum area $A_{\\max} = 15 \\times 15 = 225\\text{ m}^2$.',
          },
        ],
        takeaway: 'Among all rectangles with a given perimeter $P$, the square ($x = y = P/4$) always encloses the maximum area.',
      },
      {
        p: 'A rectangle has fixed area $64\\text{ m}^2$. What is its **minimum possible perimeter** (in m)?',
        ans: 32,
        disp: '$32\\text{ m}$',
        h: 'Minimize $P(x) = 2x + \\frac{128}{x}$.',
        e: '$P\'(x) = 2 - \\frac{128}{x^2} = 0 \\implies x = y = 8\\text{ m}$, giving $P_{\\min} = 32\\text{ m}$.',
        steps: [
          {
            label: 'Write perimeter in terms of $x$',
            content: 'From $xy = 64$ ($x > 0$), substitute $y = \\frac{64}{x}$ into $P = 2x + 2y$: $$P(x) = 2x + \\frac{128}{x}, \\quad x > 0.$$',
          },
          {
            label: 'Differentiate & solve $P\'(x) = 0$',
            content: '$$P\'(x) = 2 - \\frac{128}{x^2} = 0 \\implies x^2 = 64 \\implies x = 8\\text{ m}.$$',
          },
          {
            label: 'Verify global minimum & compute $P_{\\min}$',
            content: 'Since $P\'\'(x) = \\frac{256}{x^3} > 0$ for all $x > 0$, $x = 8\\text{ m}$ (with $y = \\frac{64}{8} = 8\\text{ m}$) gives the global minimum perimeter $P_{\\min} = 2(8) + 2(8) = 32\\text{ m}$.',
          },
        ],
        takeaway: 'Dual of the fixed-perimeter problem: among all rectangles of fixed area $A$, the square ($x = y = \\sqrt{A}$) minimizes perimeter.',
      },
      {
        p: 'Find the maximum value of $f(x) = x - x^2$ on $[0, 1]$.',
        ans: 0.25,
        disp: '$\\frac{1}{4}$',
        h: 'Solve $f\'(x) = 1 - 2x = 0$.',
        e: 'Critical point $x = \\frac{1}{2}$ gives $f(1/2) = \\frac{1}{2} - \\frac{1}{4} = \\frac{1}{4}$.',
        steps: [
          {
            label: 'Find interior critical points',
            content: 'Differentiate $f(x) = x - x^2$: $$f\'(x) = 1 - 2x = 0 \\implies x = \\frac{1}{2} \\in (0, 1).$$',
          },
          {
            label: 'Apply the Candidates Test on $[0, 1]$',
            content: 'Evaluate $f$ at both endpoints and the critical point: $f(0) = 0$, $f(1) = 0$, and $f\\!\\left(\\frac{1}{2}\\right) = \\frac{1}{2} - \\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$.',
          },
          {
            label: 'Conclude the global maximum',
            content: 'Comparing candidates (and confirming $f\'\'(x) = -2 < 0$), the absolute maximum value on $[0, 1]$ is $\\frac{1}{4}$ ($0.25$), achieved at $x = \\frac{1}{2}$.',
          },
        ],
        takeaway: 'Any number $x \\in [0, 1]$ exceeds its square by at most $\\frac{1}{4}$, achieved right at $x = \\frac{1}{2}$.',
      },
      {
        p: 'A beam\'s strength is proportional to $w h^2$, where $w^2 + h^2 = 12$ (cut from a log of diameter $\\sqrt{12}$). Find $w$ that maximizes strength $S(w) = w(12 - w^2)$.',
        ans: 2,
        disp: '$w = 2$',
        h: 'Differentiate $S(w) = 12w - w^3$ and set $S\'(w) = 0$.',
        e: '$S\'(w) = 12 - 3w^2 = 0 \\implies w^2 = 4 \\implies w = 2$.',
        steps: [
          {
            label: 'Substitute constraint & state domain',
            content: 'From $w^2 + h^2 = 12$, write $h^2 = 12 - w^2$ with feasible domain $0 < w < \\sqrt{12}$. Thus $$S(w) = w(12 - w^2) = 12w - w^3.$$',
          },
          {
            label: 'Differentiate & solve $S\'(w) = 0$',
            content: '$$S\'(w) = 12 - 3w^2 = 0 \\implies w^2 = 4 \\implies w = 2 \\quad (w > 0).$$',
          },
          {
            label: 'Verify global maximum',
            content: 'Since $S\'\'(w) = -6w < 0$ for all $w > 0$, $S$ is strictly concave down on $(0, \\sqrt{12})$, proving $w = 2$ (with $h = \\sqrt{12 - 4} = 2\\sqrt{2}$) uniquely maximizes strength.',
          },
        ],
        takeaway: 'Notice you never had to solve for $h = \\sqrt{12 - w^2}$ — substituting $h^2 = 12 - w^2$ directly kept $S(w)$ a clean cubic polynomial!',
      },
    ];
    for (const q of quickOpt) {
      b.num({
        topic,
        sourceRef: 'HH §4.2, §4.3',
        difficulty: 'Core',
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

  return b.build();
}
