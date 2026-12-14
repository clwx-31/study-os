import type { LectureDefinition } from './types';

export const LECTURE_1: LectureDefinition = {
  id: 'lecture-1-limits',
  number: 1,
  shortLabel: 'Unit 1',
  title: 'Unit 1: Limits, Continuity & Rates of Change',
  subtitle:
    'From secant slopes and difference quotients to one-sided limits, algebraic cancellation, continuity, IVT, limits at infinity, Squeeze Theorem, and L’Hôpital’s Rule.',
  sourceCoverage: 'Hughes-Hallett §1.1–1.8, §2.1, §4.7 • Review Packet #2–#7, #10, #24',
  relatedModules: ['module-1'],
  accent: 'blue',
  scenes: [
    {
      id: 'l1-s1',
      title: 'Why Limits Invent Calculus',
      tag: 'OVERVIEW',
      headline: 'The Bridge From Average Change to Instantaneous Change',
      visual: 'secant-tangent',
      equations: [
        { latex: '\\text{Average Rate} = \\frac{f(b) - f(a)}{b - a}', label: 'Secant Slope', revealAtBeat: 1 },
        { latex: '\\text{Instantaneous Rate} = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h}', label: 'Tangent Slope', revealAtBeat: 2 },
      ],
      keyPoints: [
        'Algebra needs two distinct points to compute slope',
        'Shrinking the interval width h toward zero gives instantaneous velocity',
        'A limit asks where the output is heading, not what happens at zero division',
      ],
      beats: [
        {
          narration:
            'Welcome to Unit 1 of our AP Calculus AB Semester 1 Final video series. Every single idea we study this semester, whether it is derivatives, optimization, or definite integrals, rests on one foundation: the limit. Before calculus, algebra only let you compute the slope of a line between two distinct points. If you tried to find the exact speed of a rocket at one single instant, both the change in height and the change in time became zero, leaving you stuck at zero divided by zero.',
          caption: 'Calculus solves the $0/0$ barrier of instantaneous slope by taking a limit as $h \\to 0$.',
          callout: 'Unit 1 Roadmap',
        },
        {
          narration:
            'Watch the secant line on screen connecting point P and point Q. Its slope is the average rate of change, f of b minus f of a all divided by b minus a. Geometrically, that slope measures how steep the chord connecting those two points is. In physics, if the function measures position in meters against time in seconds, this fraction gives the average velocity across the time interval from a to b.',
          caption: 'Average rate of change = slope of the secant line connecting $(a, f(a))$ and $(b, f(b))$.',
          highlightEq: 0,
        },
        {
          narration:
            'Now slide point Q closer and closer to point P so that the horizontal gap h shrinks toward zero without ever equaling zero. Even though we are never allowed to plug in h equals zero directly, the sequence of secant slopes settles toward one crystal-clear target number. That target number is the instantaneous rate of change, and geometrically it is the exact slope of the tangent line touching the curve at P.',
          caption: 'As $Q \\to P$ ($h \\to 0$), secant slopes converge to the exact tangent slope.',
          highlightEq: 1,
        },
        {
          narration:
            'In the next sixteen minutes, we are going to master every single Unit 1 tool you will face on the Semester 1 Final: tabular velocity estimates, limit laws, factoring and conjugates, complex fractions, one-sided piecewise limits, the three-part continuity test, the Intermediate Value Theorem, horizontal asymptotes with negative-infinity radical traps, L’Hôpital’s Rule, and the Squeeze Theorem. Let us dive straight into our first worked packet problem.',
          caption: 'Full Unit 1 mastery: Rates, Limit Laws, Algebra, Continuity, IVT, Infinity & L’Hôpital.',
        },
      ],
    },
    {
      id: 'l1-s2',
      title: 'Average vs. Instantaneous Velocity',
      tag: 'WORKED EXAMPLE',
      headline: 'Lunar Projectile & Tabular Symmetric Difference Quotients',
      visual: 'secant-tangent',
      equations: [
        { latex: 'h(t) = 58t - 0.83t^2 \\implies \\frac{h(1+\\Delta t) - h(1)}{\\Delta t} = 56.34 - 0.83\\Delta t', label: 'Packet #2 Shortcut', revealAtBeat: 1 },
        { latex: 'v(2) \\approx \\frac{s(3) - s(1)}{3 - 1} = \\frac{70 - 10}{2} = 30\\text{ ft/s}', label: 'Symmetric Difference (Packet #3)', revealAtBeat: 2 },
        { latex: '\\text{Units Check: } \\frac{\\Delta P\\text{ (thousands)}}{\\Delta t\\text{ (years)}} \\times 1{,}000 = \\text{people/yr}', label: 'Packet #10 Units Trap', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'Review Packet problems 2, 3, and 10 all test your fluency moving between average rates and instantaneous rates. In Problem 2, a lunar projectile has height h of t equals 58 t minus 0.83 t squared, and you are asked for the average velocity over five shrinking intervals starting at t equals 1: from 1 to 2, 1 to 1.5, 1 to 1.1, 1 to 1.01, and 1 to 1.001.',
          caption: 'Packet #2: $h(t) = 58t - 0.83t^2$ over shrinking intervals $[1, 1+\\Delta t]$.',
        },
        {
          narration:
            'Here is a huge time-saving algebra trick for the exam. Instead of punching h of 1 plus delta t into your calculator ten separate times, simplify the difference quotient symbolically first! For any quadratic A t minus B t squared, the average rate from 1 to 1 plus delta t simplifies cleanly to 56.34 minus 0.83 times delta t. Plug in delta t equals 1, 0.5, 0.1, 0.01, and 0.001, and you watch the values lock straight onto 56.34 meters per second.',
          caption: 'Symbolic simplification turns five tedious calculations into $56.34 - 0.83\\Delta t \\to 56.34\\text{ m/s}$.',
          highlightEq: 0,
        },
        {
          narration:
            'When you only have a data table—like Problem 3 with distance s at integer seconds—you cannot take a symbolic limit. To estimate instantaneous velocity at an interior point like t equals 2, the gold-standard AP method is the symmetric difference quotient using the points immediately before and after: s of 3 minus s of 1 divided by 3 minus 1, which gives 70 minus 10 over 2, or 30 feet per second. Notice that averaging the left slope on 1 to 2 and the right slope on 2 to 3 produces the exact same number when the spacing is equal.',
          caption: 'From a table, estimate $f\'(a)$ using the symmetric difference quotient $\\frac{f(a+h)-f(a-h)}{2h}$.',
          highlightEq: 1,
        },
        {
          narration:
            'Finally, watch out for the classic units trap in Review Packet Problem 10 and Hughes-Hallett Section 1.1. If a table lists population P in thousands, your raw slope 13.5 means 13.5 thousand people per year, which is 13,500 people per year. Always read table headers twice and include output units divided by input units in every rate answer.',
          caption: 'Always include units: (output units)/(input units), watching scaling like “in thousands”.',
          highlightEq: 2,
          callout: 'AP Units Check',
        },
      ],
    },
    {
      id: 'l1-s3',
      title: 'Two-Sided Limits & Limit Laws',
      tag: 'CORE RULE',
      headline: 'Neighborhood Behavior & Combining Known Limits',
      visual: 'limit-discontinuities',
      equations: [
        { latex: '\\lim_{x \\to c} f(x) = L \\iff \\lim_{x \\to c^-} f(x) = L \\text{ and } \\lim_{x \\to c^+} f(x) = L', label: 'Existence Criterion', revealAtBeat: 0 },
        { latex: '\\lim_{x\\to 2} x^3 f(x) = 2^3 \\cdot 2 = 16, \\qquad \\lim_{x\\to 1}\\sqrt{3 + f(x)} = \\sqrt{3 + 1} = 2', label: 'Packet #4 Examples', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Let us nail the exact meaning of the limit of f of x as x approaches c equals L. A two-sided limit exists and equals a finite number L if and only if BOTH one-sided limits exist and agree on the exact same finite number L. Crucially, the limit completely ignores what happens AT x equals c itself! Even if there is a hole at x equals c, or a dot moved ten units upward, the limit only cares about the neighborhood around c.',
          caption: '$\\lim_{x\\to c} f(x) = L$ depends ONLY on values near $c$ from both sides—never on $f(c)$.',
          highlightEq: 0,
        },
        {
          narration:
            'There are three classic ways a limit can fail to exist, shown on screen right now. First, a jump failure where the left-hand limit and right-hand limit are both finite numbers, but they disagree. Second, an infinite failure at a vertical asymptote where the graph shoots to positive or negative infinity. Third, an oscillating failure like sine of 1 over x near zero, where the curve bounces endlessly between negative one and positive one without ever settling.',
          caption: '3 ways a limit fails: Jump ($L^- \\neq L^+$), Infinite VA ($\\pm\\infty$), or Oscillation.',
        },
        {
          narration:
            'When constituent limits DO exist, the Limit Laws let you break any complicated expression into bite-sized pieces: limits distribute cleanly across sums, differences, constant multiples, products, powers, roots, and quotients—as long as the denominator limit is not zero. Look at Packet Problem 4: if the limit of f as x goes to 2 is 2, then the limit of x cubed times f of x is simply 2 cubed times 2, which is 16.',
          caption: 'Limit Laws distribute over $+, -, \\times, \\div$ (denom $\\neq 0$), powers, and roots.',
          highlightEq: 1,
        },
        {
          narration:
            'One golden rule before you ever attempt fancy algebra: ALWAYS try direct substitution first! Polynomials, sine, cosine, exponentials, absolute value functions like the absolute value of x plus 4, and rational functions away from zero denominators are all continuous, so direct substitution hands you the exact answer in two seconds flat.',
          caption: 'Step 0 for EVERY limit: Try direct substitution first!',
          callout: 'Direct Sub First',
        },
      ],
    },
    {
      id: 'l1-s4',
      title: 'Algebraic 0/0 Limits: Factoring & Conjugates',
      tag: 'WORKED EXAMPLE',
      headline: 'Eliminating the Common Zero Factor (x − c)',
      visual: 'algebraic-cancel',
      equations: [
        { latex: '\\lim_{x\\to -3} \\frac{x^2 - x - 12}{x + 3} = \\lim_{x\\to -3} \\frac{(x - 4)(x + 3)}{x + 3} = -3 - 4 = -7', label: 'Factor & Cancel (Packet #5c)', revealAtBeat: 1 },
        { latex: '\\lim_{t\\to 9} \\frac{9 - t}{3 - \\sqrt{t}} = \\lim_{t\\to 9} \\frac{(3 - \\sqrt{t})(3 + \\sqrt{t})}{3 - \\sqrt{t}} = 3 + 3 = 6', label: 'Radical Conjugate (Packet #5a)', revealAtBeat: 2 },
        { latex: '\\lim_{x\\to 2} \\frac{\\frac{1}{x} - \\frac{1}{2}}{x - 2} = \\lim_{x\\to 2} \\frac{2 - x}{2x(x - 2)} = \\lim_{x\\to 2} \\left(-\\frac{1}{2x}\\right) = -\\frac{1}{4}', label: 'Complex Fraction (Packet #5b)', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'When direct substitution produces zero over zero, do NOT say the limit does not exist! Zero over zero is an indeterminate form, which means there is a hidden common factor of x minus c causing both numerator and denominator to vanish simultaneously. Your mission is to reveal that factor, cancel it for x not equal to c, and substitute again.',
          caption: '$0/0$ is indeterminate—NOT DNE! Reveal and cancel the common $(x - c)$ factor.',
        },
        {
          narration:
            'Our first algebraic weapon is factoring, like Packet Problem 5 part c: the limit as x approaches negative 3 of x squared minus x minus 12 over x plus 3. Direct substitution gives 9 plus 3 minus 12 over zero, which is zero over zero. Factor the numerator into x minus 4 times x plus 3, cancel x plus 3, and substitute negative 3 into x minus 4 to get negative 7.',
          caption: 'Polynomial $0/0$? Factor out $(x - c)$, cancel, and re-substitute.',
          highlightEq: 0,
        },
        {
          narration:
            'Our second weapon is rationalizing conjugates for square roots, like Packet Problem 5 part a: the limit as t approaches 9 of 9 minus t over 3 minus square root of t. You can either multiply top and bottom by the conjugate 3 plus square root of t, or recognize 9 minus t directly as a difference of squares: 3 minus root t times 3 plus root t. Cancel 3 minus root t, plug in t equals 9, and you get 3 plus 3 equals 6.',
          caption: 'Radical $0/0$? Multiply by the conjugate (or factor as a difference of squares).',
          highlightEq: 1,
        },
        {
          narration:
            'Our third weapon clears complex fractions, like Packet Problem 5 part b: one over x minus one half, all divided by x minus 2 as x approaches 2. Multiply the entire numerator and denominator by the common denominator 2x. The top becomes 2 minus x, which is the exact negative of x minus 2! Cancel x minus 2—remembering that crucial minus sign—leaving negative 1 over 2x, which approaches negative one fourth.',
          caption: 'Complex fraction $0/0$? Clear denominators and watch for the $(a - x)/(x - a) = -1$ flip!',
          highlightEq: 2,
          callout: 'Watch the Sign Flip',
        },
      ],
      checkpoint: {
        question: 'Evaluate $\\lim_{x\\to 4} \\frac{\\sqrt{x} - 2}{x - 4}$ using factoring or conjugates.',
        choices: ['$\\frac{1}{4}$', '$4$', '$0$', 'DNE'],
        correctIndex: 0,
        explanation: 'Factor $x - 4 = (\\sqrt{x} - 2)(\\sqrt{x} + 2)$, cancel $(\\sqrt{x}-2)$, leaving $\\frac{1}{\\sqrt{x}+2} \\to \\frac{1}{2+2} = \\frac{1}{4}$.',
      },
    },
    {
      id: 'l1-s5',
      title: 'Absolute Value & Piecewise One-Sided Limits',
      tag: 'WORKED EXAMPLE',
      headline: 'Always Check Both Sides at Boundary Junctions',
      visual: 'limit-discontinuities',
      equations: [
        { latex: '\\frac{|x - 2|}{x - 2} = \\begin{cases} +1 & x > 2 \\\\ -1 & x < 2 \\end{cases} \\implies \\lim_{x\\to 2}\\frac{|x-2|}{x-2} \\text{ DNE}', label: 'Absolute Value Split (Packet #5e)', revealAtBeat: 1 },
        { latex: 'h(x) = \\begin{cases} x & x < 0 \\\\ x^2 & 0 < x \\le 2 \\\\ 8 - x & x > 2 \\end{cases}', label: 'Piecewise Function (Packet #6)', revealAtBeat: 2 },
        { latex: '\\lim_{x\\to 0^-} h = 0 = \\lim_{x\\to 0^+} h \\implies \\lim_{x\\to 0} h = 0; \\qquad \\lim_{x\\to 2^-} h = 4 \\neq 6 = \\lim_{x\\to 2^+} h', label: 'Compare L⁻ and L⁺', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'Any time you see absolute value bars or a curly-brace piecewise function, your brain should immediately flash a warning light: split into left-hand and right-hand limits! Why? Because the formula itself changes depending on which side of the boundary point you are standing on.',
          caption: 'Piecewise or $|x - a|$ at a boundary? Always evaluate $L^-$ and $L^+$ separately.',
        },
        {
          narration:
            'Look at Packet Problem 5 part e: the limit as x approaches 2 of the absolute value of x minus 2 divided by x minus 2. To the right of 2, x minus 2 is positive, so the absolute value bars drop off and the ratio equals positive 1. To the left of 2, x minus 2 is negative, so the absolute value adds a minus sign and the ratio equals negative 1. Because positive 1 does not equal negative 1, the two-sided limit does not exist.',
          caption: '$|x-2|/(x-2)$ jumps from $-1$ on the left to $+1$ on the right $\\implies$ two-sided limit DNE.',
          highlightEq: 0,
        },
        {
          narration:
            'Now examine Packet Problem 6 with three branches: x for x less than zero, x squared for zero less than x less than or equal to 2, and 8 minus x for x greater than 2. Notice that h of zero is not even defined! Does that stop the limit at zero from existing? Absolutely not! From the left of zero we follow x, which approaches zero. From the right of zero we follow x squared, which also approaches zero. Since both sides meet at zero, the limit as x approaches zero equals zero.',
          caption: 'At $x = 0$: $h(0)$ is undefined, yet $L^- = 0$ and $L^+ = 0$, so $\\lim_{x\\to 0} h(x) = 0$!',
          highlightEq: 1,
        },
        {
          narration:
            'At the second junction x equals 2, the story changes. Approaching 2 from the left uses the middle branch x squared, giving 2 squared equals 4. Approaching 2 from the right uses the bottom branch 8 minus x, giving 8 minus 2 equals 6. Since 4 does not equal 6, there is a jump at x equals 2 and the two-sided limit does not exist. Meanwhile, at any interior point like x equals 1, you just plug directly into the branch covering 1.',
          caption: 'At $x = 2$: $L^- = 4$ and $L^+ = 6 \\implies \\lim_{x\\to 2} h(x)$ DNE.',
          highlightEq: 2,
        },
      ],
    },
    {
      id: 'l1-s6',
      title: 'The 3-Part Continuity Test & Parameter Matching',
      tag: 'CORE RULE',
      headline: 'Connecting the Limit to the Actual Function Value',
      visual: 'limit-discontinuities',
      equations: [
        { latex: 'f \\text{ continuous at } c \\iff \\text{(1) } f(c)\\text{ exists, (2) } \\lim_{x\\to c}f(x)\\text{ exists, (3) } \\lim_{x\\to c}f(x) = f(c)', label: '3-Part Definition', revealAtBeat: 0 },
        { latex: 'f(x) = \\begin{cases} 2x+1 & x \\le -1 \\\\ 3x & -1 < x < 1 \\\\ 2x-1 & x \\ge 1 \\end{cases} \\implies x=-1\\text{ (left-cont.)},\\; x=1\\text{ (right-cont.)}', label: 'Packet #7 Classification', revealAtBeat: 2 },
        { latex: 'kx + 3 = x^2 + 2 \\text{ at } x = 2 \\implies 2k + 3 = 6 \\implies k = \\frac{3}{2}', label: 'Parameter Matching', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'Continuity takes the limit one step further: it demands that the graph has no holes, no jumps, and no vertical asymptotes at x equals c. On an AP free-response question, you MUST explicitly verify all three parts of the definition: first, f of c is defined; second, the two-sided limit as x approaches c exists; and third, that limit actually equals f of c.',
          caption: 'AP FRQ rule: state all 3 conditions—$f(c)$ defined, $\\lim_{x\\to c}f(x)$ exists, and $\\lim = f(c)$.',
          highlightEq: 0,
        },
        {
          narration:
            'When continuity fails at a jump, we can still classify one-sided continuity. If the filled dot sits on the left branch—meaning the left-hand limit equals f of c—we call the function continuous from the left. If the filled dot sits on the right branch—meaning the right-hand limit equals f of c—we call it continuous from the right.',
          caption: 'Left-continuous: $L^- = f(c)$. Right-continuous: $L^+ = f(c)$.',
        },
        {
          narration:
            'Let us test this on Packet Problem 7. At x equals negative 1, the top branch 2x plus 1 includes the equals sign, giving both the left limit negative 1 and f of negative 1 equals negative 1, while the middle branch 3x gives right limit negative 3. That is a jump discontinuity that is left-continuous. At x equals positive 1, the middle branch gives left limit 3 while the bottom branch 2x minus 1 gives both right limit 1 and f of 1 equals 1—a jump that is right-continuous.',
          caption: 'Packet #7: jump at $x=-1$ (left-continuous) and jump at $x=1$ (right-continuous).',
          highlightEq: 1,
        },
        {
          narration:
            'Another favorite exam variation gives you an unknown constant k inside a piecewise function and asks you to make it continuous at a boundary x equals c. All you do is evaluate the left branch at c, evaluate the right branch at c, set them equal, and solve for k! Because polynomial pieces are already continuous everywhere else, matching their meeting point seals the seam completely.',
          caption: 'To make a piecewise function continuous, set $L^-(c) = L^+(c)$ and solve for $k$.',
          highlightEq: 2,
          callout: 'Classic Exam Problem',
        },
      ],
    },
    {
      id: 'l1-s7',
      title: 'The Intermediate Value Theorem (IVT)',
      tag: 'INTUITION',
      headline: 'You Cannot Cross a River Without Getting Wet',
      visual: 'secant-tangent',
      equations: [
        { latex: 'f \\text{ continuous on } [a, b],\\; k \\text{ between } f(a) \\text{ and } f(b) \\implies \\exists\\, c \\in (a, b)\\text{ with } f(c) = k', label: 'IVT Statement', revealAtBeat: 0 },
        { latex: 'f(x) = x^3 + x - 5: \\quad f(1) = -3 < 0 < 5 = f(2) \\implies \\text{root in } (1, 2)', label: 'Root Existence', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Section 1.7 of Hughes-Hallett introduces one of the three big existence theorems of Semester 1: the Intermediate Value Theorem, or IVT. Suppose a function f is continuous on a closed interval from a to b. If you pick any target height k strictly between f of a and f of b, the graph MUST pass through height k at least once at some input c inside the open interval from a to b.',
          caption: 'IVT guarantees every intermediate $y$-value between $f(a)$ and $f(b)$ is hit—IF $f$ is continuous on $[a,b]$.',
          highlightEq: 0,
        },
        {
          narration:
            'Think about why continuity on the entire closed interval is non-negotiable. Look at f of x equals 1 over x minus 1 on the interval from 0 to 2. At zero, f is negative 1. At two, f is positive 1. Yet the function NEVER equals zero! Why does that not break IVT? Because there is a vertical asymptote at x equals 1 right inside the interval, allowing the curve to teleport from negative to positive without crossing the x-axis.',
          caption: 'Discontinuity trap: $1/(x-1)$ changes sign on $[0, 2]$ without hitting $0$ because it is discontinuous at $x=1$.',
        },
        {
          narration:
            'The number-one use of IVT is proving that an ugly equation has a root. For example, show x cubed plus x minus 5 equals zero has a solution on 1 to 2. Step one: state explicitly that f is a polynomial, therefore continuous on the closed interval 1 to 2. Step two: compute f of 1 equals negative 3 and f of 2 equals positive 5. Step three: since negative 3 is less than zero is less than 5, IVT guarantees a root c in the open interval 1 to 2.',
          caption: 'AP IVT 3-step proof: (1) state continuity on $[a,b]$, (2) evaluate $f(a), f(b)$, (3) show $k$ lies between them.',
          highlightEq: 1,
        },
        {
          narration:
            'Watch one crucial distinction before moving on: IVT ONLY guarantees function outputs f of c equals k. It NEVER tells you the exact location of c, it NEVER guarantees a specific slope f prime of c—that belongs to the Mean Value Theorem in Unit 4—and it NEVER requires differentiability. Continuity alone is enough for IVT.',
          caption: 'IVT guarantees $f(c) = k$ (outputs), NOT $f\'(c)$ (slopes), and requires continuity ONLY.',
          callout: 'IVT vs. MVT Distinction',
        },
      ],
    },
    {
      id: 'l1-s8',
      title: 'Limits at Infinity & The Negative-Infinity Radical Trap',
      tag: 'AP TRAP',
      headline: 'End Behavior, Dominance & Why √x² = −x for x < 0',
      visual: 'infinity-asymptotes',
      equations: [
        { latex: '\\lim_{x\\to\\infty} \\frac{x^4 - x^2 + 1}{x^5 + x^3 - x} = 0 \\qquad (\\text{denom deg } 5 > \\text{num deg } 4)', label: 'Degree Comparison (Packet #24a)', revealAtBeat: 0 },
        { latex: '\\lim_{x\\to -\\infty} \\frac{\\sqrt{x^2 + 4x}}{4x + 1} = \\lim_{x\\to -\\infty} \\frac{-x\\sqrt{1 + 4/x}}{x(4 + 1/x)} = -\\frac{1}{4}', label: 'Negative-Infinity Trap (Packet #24b)', revealAtBeat: 2 },
        { latex: '(\\ln x)^p \\ll x^q \\ll b^x \\quad (p, q > 0,\\; b > 1) \\quad \\text{as } x \\to \\infty', label: 'Growth Dominance (HH §4.7)', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'Now let us zoom all the way out to positive and negative infinity, which determines horizontal asymptotes. For any rational function—a polynomial divided by a polynomial—only the highest-degree terms survive at infinity. If the denominator has a higher degree, like Packet Problem 24 part a with degree 4 over degree 5, the fraction collapses to zero. If the degrees tie, you take the ratio of leading coefficients.',
          caption: 'Rational limits at $\\pm\\infty$: denom degree higher $\\to 0$; tied degrees $\\to$ leading-coeff ratio.',
          highlightEq: 0,
        },
        {
          narration:
            'Now stop and stare closely at Review Packet Problem 24 part b, because this is one of the highest-miss traps in all of AP Calculus: the limit as x goes to NEGATIVE infinity of the square root of x squared plus 4x, all over 4x plus 1. Why do half of all students miss the sign here? Because they instinctively write the square root of x squared equals x!',
          caption: 'TRAP ALERT: $\\sqrt{x^2} = |x|$, which equals $-x$ whenever $x < 0$!',
        },
        {
          narration:
            'Remember the true identity: the square root of x squared is ALWAYS the absolute value of x. When x is heading toward negative infinity, x is negative, so to make the square root positive we MUST write absolute value of x equals NEGATIVE x! Look at the numerator: it stays positive, while the denominator 4x plus 1 is negative. Dividing top and bottom by x flips the sign and gives negative one fourth as the left horizontal asymptote, while positive infinity gives positive one fourth!',
          caption: 'As $x \\to -\\infty$: $\\frac{\\sqrt{x^2+4x}}{4x+1} = \\frac{-x\\sqrt{1+4/x}}{x(4+1/x)} \\to -\\frac{1}{4}$.',
          highlightEq: 1,
          callout: 'Packet #24(b) Trap',
        },
        {
          narration:
            'Also memorize Hughes-Hallett Section 4.7 on Growth Dominance: as x approaches positive infinity, every growing exponential like e to the 0.01 x eventually crushes every polynomial like x to the 100th power, and every positive power of x crushes every logarithm like natural log of x. And for functions with e to the x, always check BOTH infinities: as x goes to negative infinity, e to the x vanishes to zero, often creating a second distinct horizontal asymptote!',
          caption: 'Dominance as $x \\to \\infty$: Logs $\\ll$ Powers $\\ll$ Exponentials. Always check both $\\pm\\infty$ for $e^x$!',
          highlightEq: 2,
        },
      ],
    },
    {
      id: 'l1-s9',
      title: "L'Hôpital's Rule & The Squeeze Theorem",
      tag: 'WORKED EXAMPLE',
      headline: 'Resolving Stubborn 0/0, ∞/∞ & Bounded Oscillation',
      visual: 'infinity-asymptotes',
      equations: [
        { latex: '\\lim_{x\\to \\pi}\\frac{\\sin x}{x^2 - \\pi^2} \\stackrel{\\text{L\'H}}{=} \\lim_{x\\to \\pi}\\frac{\\cos x}{2x} = \\frac{-1}{2\\pi}', label: "L'Hôpital (Packet #24c)", revealAtBeat: 1 },
        { latex: '-e^{-x} \\le e^{-x}\\sin x \\le e^{-x} \\xrightarrow{x\\to\\infty} 0 \\implies \\lim_{x\\to\\infty} e^{-x}\\sin x = 0', label: 'Squeeze Theorem (Packet #24d)', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'When factoring and conjugates cannot touch a limit—especially with trig, logs, or exponentials—we unleash L’Hôpital’s Rule from Hughes-Hallett Section 4.7. IF a quotient approaches either zero over zero OR infinity over infinity, then you may differentiate the numerator separately and differentiate the denominator separately—NOT Quotient Rule!—and take the limit again.',
          caption: 'L’Hôpital’s Rule (ONLY for $0/0$ or $\\infty/\\infty$): differentiate top & bottom separately.',
        },
        {
          narration:
            'Look at Packet Problem 24 part c: the limit as x approaches pi of sine of x divided by x squared minus pi squared. First check the form separately: sine of pi equals zero, and pi squared minus pi squared equals zero. Zero over zero confirmed! Now differentiate top and bottom: the derivative of sine x is cosine x, and the derivative of x squared minus pi squared is 2x. Plug in x equals pi: cosine of pi is negative 1 over 2 pi, giving negative 1 over 2 pi.',
          caption: 'Packet #24(c): $\\lim_{x\\to\\pi}\\sin x = 0$ & $\\lim_{x\\to\\pi}(x^2-\\pi^2)=0 \\implies \\frac{\\cos\\pi}{2\\pi} = -\\frac{1}{2\\pi}$.',
          highlightEq: 0,
        },
        {
          narration:
            'Two massive AP grading warnings on L’Hôpital’s Rule. Warning one: NEVER write equals zero over zero in a chain of equalities on a free-response question; College Board deducts a linkage point for that! Write the limit of the numerator equals zero and the limit of the denominator equals zero separately. Warning two: NEVER apply L’Hôpital to a limit that is NOT indeterminate, like cosine x over x plus 1 at zero—direct substitution already gives 1!',
          caption: 'AP FRQ rule: state $\\lim(\\text{num})=0$ and $\\lim(\\text{den})=0$ separately; never write $= 0/0$!',
          callout: 'Zero-Over-Zero Linkage Trap',
        },
        {
          narration:
            'Finally, look at Packet Problem 24 part d: the limit as x goes to infinity of e to the negative x times sine of x. Because sine x oscillates forever between negative 1 and positive 1, L’Hôpital does not work here. Instead, trap the function with the Squeeze Theorem: negative e to the negative x is less than or equal to e to the negative x sine x, which is less than or equal to positive e to the negative x. Both outer walls collapse to zero, squeezing the limit cleanly to zero.',
          caption: 'Oscillating factor $\\times$ decaying factor? Trap with $-1 \\le \\sin(\\cdot) \\le 1$ and Squeeze Theorem!',
          highlightEq: 1,
        },
      ],
      checkpoint: {
        question: 'What is $\\lim_{x\\to 0} \\frac{\\cos x}{x + 1}$? Watch for the L’Hôpital trap!',
        choices: ['$1$', '$0$', '$-1$', 'DNE'],
        correctIndex: 0,
        explanation: 'Direct substitution gives $\\frac{\\cos 0}{0+1} = \\frac{1}{1} = 1$. It is NOT $0/0$, so L’Hôpital’s Rule is invalid here!',
      },
    },
    {
      id: 'l1-s10',
      title: 'Unit 1 Exam Checklist & Rapid Strategy',
      tag: 'EXAM PLAYBOOK',
      headline: 'Your 5-Step Limit Decision Tree for Final Day',
      visual: 'algebraic-cancel',
      equations: [
        { latex: '\\text{1. Direct Sub} \\to \\text{2. } \\frac{0}{0}\\text{: Factor / Conjugate / L\'H} \\to \\text{3. } \\frac{\\neq 0}{0}\\text{: VA (}\\pm\\infty\\text{)}', label: 'Finite-Point Decision Tree', revealAtBeat: 1 },
        { latex: '\\text{Continuity: } f(c)\\text{ exists} \\;\\land\\; L^- = L^+ = f(c)', label: 'Continuity Checklist', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Let us lock in everything from Unit 1 into one rock-solid mental checklist before you move to the practice bank and timed unit test. Whenever you see ANY limit on the final exam, run this exact five-step decision tree without hesitation.',
          caption: 'Unit 1 Summary: Run the 5-step Limit Decision Tree on every problem.',
        },
        {
          narration:
            'Step one: try direct substitution. If you get a clean number, stop—you are done. Step two: if you get a nonzero number over zero, it is a vertical asymptote—check signs on the left and right for positive or negative infinity or DNE. Step three: if you get zero over zero, factor polynomials, multiply radicals by conjugates, clear complex fractions, or apply L’Hôpital’s Rule.',
          caption: 'Direct sub $\\to$ nonzero/0 (VA) $\\to$ $0/0$ (algebra or L’Hôpital).',
          highlightEq: 0,
        },
        {
          narration:
            'Step four: if you see absolute values or a piecewise boundary, ALWAYS compute left-hand and right-hand limits separately, and compare them with f of c whenever asked about continuity. Step five: at positive or negative infinity, compare degrees or exponential dominance, use the Squeeze Theorem for bounded oscillations, and ALWAYS remember that the square root of x squared equals negative x when x approaches negative infinity!',
          caption: 'Piecewise $\\implies$ check $L^-, L^+, f(c)$. At $-\\infty$ $\\implies$ $\\sqrt{x^2} = -x$!',
          highlightEq: 1,
        },
        {
          narration:
            'You now have the complete conceptual and procedural toolkit for Unit 1. Head into Unit 1’s 156-problem Practice Bank to turn these steps into pure reflex, take a 15-minute timed Unit 1 test, and whenever you are ready, press play on Lecture 2 for Differentiation Rules and Techniques!',
          caption: 'Unit 1 Complete! Next up: Lecture 2 — Differentiation Rules & Techniques.',
          callout: 'Unit 1 Complete',
        },
      ],
    },
  ],
};
