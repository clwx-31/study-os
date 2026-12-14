import type { LectureDefinition } from './types';

export const LECTURE_5: LectureDefinition = {
  id: 'lecture-5-integration',
  number: 5,
  shortLabel: 'Unit 5',
  title: 'Unit 5: Integration, Riemann Sums & Fundamental Theorem of Calculus',
  subtitle:
    'Distance from velocity tables, Left/Right/Midpoint/Trapezoidal sums, over/underestimates, geometric signed area, integral properties, symmetry, FTC Parts 1 & 2, average value, and area between curves.',
  sourceCoverage: 'Hughes-Hallett Chapter 5 (§5.1–5.4) • Review Packet #27–#29',
  relatedModules: ['module-6'],
  accent: 'amber',
  scenes: [
    {
      id: 'l5-s1',
      title: 'From Velocity to Total Distance: Why Integrals Exist',
      tag: 'INTUITION',
      headline: 'Slicing Changing Rates Into Tiny Rectangles and Summing Them Up',
      visual: 'riemann-refinement',
      equations: [
        { latex: '\\text{Distance} = \\text{Velocity} \\times \\text{Time} \\implies \\text{Total} \\approx \\sum_{i=1}^n f(x_i^*)\\,\\Delta x', label: 'Riemann Sum', revealAtBeat: 1 },
        { latex: '\\int_a^b f(x)\\,dx = \\lim_{n\\to\\infty} \\sum_{i=1}^n f(x_i^*)\\,\\Delta x, \\qquad \\Delta x = \\frac{b - a}{n}', label: 'Definite Integral Definition', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Welcome to Unit 5: Integration, Riemann Sums, and the Fundamental Theorem of Calculus—covering all of Hughes-Hallett Chapter 5 and Review Packet Problems 27, 28, and 29! In Units 2 through 4, we always started with a total amount like position and differentiated to find the rate like velocity. Now we flip the camera completely in reverse: we know the changing rate—velocity, water flow, marginal cost—and we want to recover the total accumulated change!',
          caption: 'Integration reverses differentiation: given a changing rate $f(t)$, recover total net accumulation.',
        },
        {
          narration:
            'If a car drives at a constant 60 miles per hour for 3 hours, distance is just a single rectangle: 60 times 3 equals 180 miles. When speed changes every second, we slice the time interval from a to b into n narrow strips of width delta t, pretend the speed stays constant on each thin slice, and add up all n rectangle areas! That sum of rectangles is called a Riemann Sum.',
          caption: 'Slice $[a, b]$ into $n$ subintervals of width $\\Delta x$ and sum rectangle areas $f(x_i^*)\\Delta x$.',
          highlightEq: 0,
        },
        {
          narration:
            'Watch the animation on screen refine from n equals 4 rectangles, to 8, to 16! As n approaches infinity and every rectangle shrinks to razor-thin width dx, the jagged staircase melts seamlessly into the exact area under the curve. That exact limit is the definite integral from a to b of f of x dx—notice the elongated S integral sign literally stands for "Sum"!',
          caption: 'As $n \\to \\infty$, the Riemann sum converges to the exact definite integral $\\int_a^b f(x)\\,dx$.',
          highlightEq: 1,
        },
        {
          narration:
            'Over the next seventeen minutes, we will master all four Riemann approximations (Left, Right, Midpoint, Trapezoid) on both uniform and unequal tables, overestimates versus underestimates, error bounds, geometric signed area, integral properties and symmetry, both parts of the Fundamental Theorem of Calculus, average value of a function, and area between curves.',
          caption: 'Unit 5 roadmap: Riemann Sums, Signed Area, Properties, Symmetry, FTC 1 & 2, Avg Value.',
        },
      ],
    },
    {
      id: 'l5-s2',
      title: 'Tabular Riemann Sums: Uniform & Unequal Subintervals (Packet #29)',
      tag: 'WORKED EXAMPLE',
      headline: 'Lower vs. Upper Sums & Watching Unequal Widths Δt',
      visual: 'riemann-refinement',
      equations: [
        { latex: 'L_6 = 0.5(0 + 6.2 + 10.8 + 14.9 + 18.1 + 19.4) = 0.5(69.4) = 34.7\\text{ ft}', label: 'Lower / Left Sum (Packet #29)', revealAtBeat: 1 },
        { latex: 'R_6 = 0.5(6.2 + 10.8 + 14.9 + 18.1 + 19.4 + 20.2) = 0.5(89.6) = 44.8\\text{ ft}', label: 'Upper / Right Sum (Packet #29)', revealAtBeat: 2 },
        { latex: 'T_n = \\frac{L_n + R_n}{2} = \\sum_{i=0}^{n-1} \\frac{f(x_i) + f(x_{i+1})}{2}\\,\\Delta x_i', label: 'Trapezoidal Sum (Works for Unequal Δx!)', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'Look at Review Packet Problem 29, straight out of Hughes-Hallett Section 5.1: a runner accelerates steadily over 3 seconds with speeds recorded every half-second: 0, 6.2, 10.8, 14.9, 18.1, 19.4, and 20.2 feet per second. Notice there are 7 timestamps, which create 6 subintervals, each of uniform width delta t equals 0.5 seconds!',
          caption: 'Packet #29: 7 timestamps create $n = 6$ subintervals of uniform width $\\Delta t = 0.5\\text{ s}$.',
        },
        {
          narration:
            'Because the runner’s speed is strictly INCREASING, the left endpoint of every subinterval gives the LOWER estimate and the right endpoint gives the UPPER estimate! For the Left sum, drop the very last entry 20.2, add the first six speeds to get 69.4, and multiply by 0.5 to get 34.7 feet.',
          caption: 'Left (Lower) Sum: drop the last entry $\\implies 0.5(69.4) = 34.7\\text{ ft}$.',
          highlightEq: 0,
        },
        {
          narration:
            'For the Right sum, drop the very first entry 0, add the last six speeds to get 89.6, and multiply by 0.5 to get 44.8 feet. Notice a clean algebraic check from Hughes-Hallett Section 5.1: the difference between the Upper and Lower sums ALWAYS equals the end height minus the start height, times delta t—here 20.2 minus 0 times 0.5 equals 10.1 feet, which matches 44.8 minus 34.7!',
          caption: 'Right (Upper) Sum: drop the first entry $\\implies 0.5(89.6) = 44.8\\text{ ft}$. Check: $R - L = (20.2-0)(0.5) = 10.1$.',
          highlightEq: 1,
        },
        {
          narration:
            'Now watch the #1 AP Free-Response trap on tables: UNEQUAL subintervals! If a table lists times t equals 0, 1, 4, 6, 10, you CANNOT factor out a single delta t! Instead, compute each rectangle width individually—widths 1, 3, 2, and 4—multiply each width by its left height, right height, or average height for Trapezoids, and sum them up. And remember: for ANY table (uniform or unequal!), the Trapezoidal sum is ALWAYS the exact average of Left and Right: L plus R divided by 2!',
          caption: 'Unequal table widths? Multiply each $\\Delta t_i$ individually! And always: $T = \\frac{L + R}{2}$.',
          highlightEq: 2,
          callout: 'AP Unequal-Width Trap',
        },
      ],
    },
    {
      id: 'l5-s3',
      title: 'Overestimates vs. Underestimates & Riemann Limit Notation',
      tag: 'AP TRAP',
      headline: 'Monotonicity Controls Left/Right; Concavity Controls Midpoint/Trapezoid',
      visual: 'riemann-refinement',
      equations: [
        { latex: 'f\\text{ increasing} \\implies L_n < I < R_n; \\qquad f\\text{ decreasing} \\implies R_n < I < L_n', label: 'Left/Right Rule (Monotonicity)', revealAtBeat: 0 },
        { latex: 'f\\text{ concave UP } (f\'\'>0) \\implies M_n < I < T_n; \\qquad f\\text{ concave DOWN } (f\'\'<0) \\implies T_n < I < M_n', label: 'Midpoint/Trap Rule (Concavity)', revealAtBeat: 1 },
        { latex: '|R_n - L_n| = |f(b) - f(a)|\\cdot\\frac{b-a}{n} \\le \\varepsilon \\implies n \\ge \\frac{|f(b)-f(a)|(b-a)}{\\varepsilon}', label: 'Error Bound Formula (HH §5.1)', revealAtBeat: 2 },
        { latex: '\\lim_{n\\to\\infty}\\sum_{i=1}^n f\\!\\left(a + \\frac{b-a}{n}i\\right)\\frac{b-a}{n} = \\int_a^b f(x)\\,dx', label: 'Sigma-to-Integral Translation', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'Never guess whether a Riemann sum is an overestimate or underestimate—use two crystal-clear rules! Rule one: Left and Right sums depend ONLY on whether f is increasing or decreasing (concavity does not matter!). If f is increasing, Left sits below the curve (underestimate) and Right pokes above (overestimate). If f is decreasing, they swap: Right underestimates and Left overestimates!',
          caption: 'Increasing $\\implies L < I < R$. Decreasing $\\implies R < I < L$.',
          highlightEq: 0,
        },
        {
          narration:
            'Rule two: Trapezoidal and Midpoint sums depend ONLY on CONCAVITY (increasing/decreasing does not matter!). Picture a concave-up bowl: straight chords connecting endpoints sit ABOVE the bowl, so Trapezoid OVERESTIMATES, while tangent-line midpoint rectangles sit slightly BELOW, so Midpoint UNDERESTIMATES! Flip the arch concave down, and they swap: Trapezoid underestimates and Midpoint overestimates. And for ANY straight line, both Midpoint and Trapezoid are 100% exact!',
          caption: 'Concave UP ($\\cup$) $\\implies M < I < T$. Concave DOWN ($\\cap$) $\\implies T < I < M$.',
          highlightEq: 1,
          callout: 'Separate Slope vs. Concavity!',
        },
        {
          narration:
            'Hughes-Hallett Section 5.1 also loves asking how many equal subdivisions n guarantee that your Left and Right sums differ by at most some tolerance epsilon. Just plug into the exact telescoping gap formula: absolute value of f of b minus f of a, times b minus a over n, less than or equal to epsilon, and solve for n!',
          caption: 'Subdivisions needed for accuracy $\\varepsilon$: $|f(b)-f(a)|\\frac{b-a}{n} \\le \\varepsilon$.',
          highlightEq: 2,
        },
        {
          narration:
            'And know how to translate sigma limit notation straight into a definite integral on multiple choice! Spot delta x equals b minus a over n at the end of the sum, spot the starting point a inside a plus i delta x, and read off the outer function f! For example, the limit of the sum of sine of pi i over n times pi over n is immediately the integral from 0 to pi of sine x dx.',
          caption: 'Read $\\Delta x = \\frac{b-a}{n}$ and $x_i = a + i\\Delta x$ to convert $\\lim\\sum$ directly to $\\int_a^b f(x)\\,dx$.',
          highlightEq: 3,
        },
      ],
    },
    {
      id: 'l5-s4',
      title: 'Geometric Definite Integrals & Signed Area (Packet #28)',
      tag: 'WORKED EXAMPLE',
      headline: 'Above the Axis Is Positive; Below the Axis Is Negative!',
      visual: 'signed-area',
      equations: [
        { latex: '\\int_a^b f(x)\\,dx = (\\text{Area Above }x\\text{-axis}) - (\\text{Area Below }x\\text{-axis})', label: 'Signed Area Principle', revealAtBeat: 0 },
        { latex: '\\int_0^2 g = +\\frac{1}{2}(2)(4) = 4, \\quad \\int_2^6 g = -\\frac{1}{2}\\pi(2^2) = -2\\pi, \\quad \\int_6^7 g = +\\frac{1}{2}(1)(1) = 0.5', label: 'Packet #28 Breakdown', revealAtBeat: 2 },
        { latex: '\\int_0^7 g(x)\\,dx = 4 - 2\\pi + 0.5 = 4.5 - 2\\pi', label: 'Packet #28(c) Exact Answer', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'One of the biggest misconceptions in introductory calculus is thinking definite integrals always mean positive area. They do NOT! A definite integral computes NET SIGNED AREA: regions above the x-axis contribute positive values, while regions below the x-axis contribute NEGATIVE values! Only when you put absolute value bars inside the integral—the integral of absolute value of f—do negative regions flip upward to add as total geometric area.',
          caption: 'Definite integral = SIGNED area (above $-$ below). Total unsigned area = $\\int_a^b |f(x)|\\,dx$.',
          highlightEq: 0,
        },
        {
          narration:
            'Always recognize four instant geometric shapes on exam day: horizontal constants are rectangles; linear functions form triangles or trapezoids; absolute value functions like absolute value of x minus 2 form pairs of V-shaped right triangles meeting at the vertex; and square root of R squared minus x squared is a semicircle of radius R with area one-half pi R squared (or quarter-circle one-fourth pi R squared on 0 to R)!',
          caption: 'Spot $\\sqrt{R^2 - x^2}$ immediately as a semicircle of radius $R$ (area $\\frac{1}{2}\\pi R^2$)!',
        },
        {
          narration:
            'Now walk through Review Packet Problem 28 shown right in our animated graphic! The graph of g consists of a line segment from 0 comma 4 down to 2 comma 0, then a LOWER semicircle of radius 2 centered at 4 comma 0 from x equals 2 to 6, and finally a line segment from 6 comma 0 up to 7 comma 1. On 0 to 2, the triangle above the axis has area one-half times 2 times 4 equals positive 4. On 2 to 6, the semicircle dips BELOW the axis, so its signed area is NEGATIVE one-half pi times 2 squared equals negative 2 pi!',
          caption: 'Packet #28: triangle $[0,2]$ gives $+4$; lower semicircle $[2,6]$ gives $-2\\pi$; triangle $[6,7]$ gives $+0.5$.',
          highlightEq: 1,
        },
        {
          narration:
            'Adding the tiny positive triangle on 6 to 7 of area one-half times 1 times 1 equals 0.5 gives the exact total integral from 0 to 7: 4 minus 2 pi plus 0.5 equals 4.5 minus 2 pi! Leave pi exact unless a problem explicitly requests a 3-decimal approximation.',
          caption: 'Packet #28(c): $\\int_0^7 g(x)\\,dx = 4.5 - 2\\pi \\approx -1.783$.',
          highlightEq: 2,
          callout: 'Packet #28 Mastered',
        },
      ],
    },
    {
      id: 'l5-s5',
      title: 'Integral Properties, Symmetry & Comparison Bounds (Packet #27)',
      tag: 'WORKED EXAMPLE',
      headline: 'Manipulating Definite Integrals Without Knowing the Formula for f(x)',
      visual: 'signed-area',
      equations: [
        { latex: '\\int_0^4 f = \\int_0^1 f + \\int_1^3 f + \\int_3^4 f \\implies -6 = 2 + \\int_1^3 f + 1 \\implies \\int_1^3 f(t)\\,dt = -9', label: 'Additivity (Packet #27)', revealAtBeat: 1 },
        { latex: '\\int_b^a f = -\\int_a^b f, \\qquad \\int_a^a f = 0, \\qquad \\int_a^b (cf + dg + k) = c\\int_a^b f + d\\int_a^b g + k(b-a)', label: 'Reversal & Linearity', revealAtBeat: 2 },
        { latex: '\\text{Even on }[-a,a]:\\; 2\\int_0^a f; \\qquad \\text{Odd on }[-a,a]:\\; 0; \\qquad m(b-a) \\le \\int_a^b f \\le M(b-a)', label: 'Symmetry & Bounds (HH §5.4)', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'Hughes-Hallett Section 5.4 is packed with algebraic properties that let you evaluate integrals of mystery functions purely from given integral values. Let us hit EVERY single one of them cleanly so you never drop a minus sign or forget a constant width!',
          caption: 'HH §5.4 properties let you combine integrals without ever needing an explicit formula for $f(x)$.',
        },
        {
          narration:
            'First, Interval Additivity, tested directly in Review Packet Problem 27: given the integral from 0 to 1 is 2, the whole integral from 0 to 4 is negative 6, and the tail from 3 to 4 is 1, find the middle piece from 1 to 3. Draw a quick number line 0, 1, 3, 4: the whole equals the sum of its three pieces! Negative 6 equals 2 plus our unknown plus 1, so the integral from 1 to 3 equals negative 9!',
          caption: 'Packet #27: $-6 = 2 + \\int_1^3 f + 1 \\implies \\int_1^3 f(t)\\,dt = -9$.',
          highlightEq: 0,
        },
        {
          narration:
            'Second, watch Reversed Limits and Constant Terms! Reversing limits from b to a ALWAYS flips the sign to negative integral from a to b. Zero-width integrals from a to a ALWAYS equal zero. And when you integrate a constant k inside a linear combination like 2 f of x plus 3 on 1 to 5, do NOT just add 3—integrate 3 across the width 5 minus 1 equals 4 to add 3 times 4 equals 12! Also remember: you can NEVER split an integral across a product or quotient!',
          caption: 'Classic trap: $\\int_1^5 (f(x) + 3)\\,dx = \\int_1^5 f(x)\\,dx + 3(5-1) = \\int_1^5 f + 12$!',
          highlightEq: 1,
          callout: 'Don’t Forget Width (b − a)!',
        },
        {
          narration:
            'Third, Symmetry on a symmetric interval negative a to positive a is pure magic! Every ODD function like x to the 7th cosine x or sine x integrates instantly to ZERO on negative a to positive a because left and right areas cancel completely! Every EVEN function doubles the right half: 2 times integral from 0 to a. And by the Comparison Theorem, if f stays between m and M on a to b, the integral MUST stay between m times b minus a and M times b minus a!',
          caption: 'Symmetric $[-a, a]$: Odd $\\to 0$, Even $\\to 2\\int_0^a f$. Bounds: $m(b-a) \\le \\int_a^b f \\le M(b-a)$.',
          highlightEq: 2,
        },
      ],
      checkpoint: {
        question: 'Evaluate $\\int_{-3}^3 (x^5 + 2x + 4)\\,dx$ using odd/even symmetry.',
        choices: ['$24$', '$0$', '$12$', '$4$'],
        correctIndex: 0,
        explanation: 'Both $x^5$ and $2x$ are odd functions on $[-3, 3]$, so they integrate to $0$, leaving $\\int_{-3}^3 4\\,dx = 4(3 - (-3)) = 24$.',
      },
    },
    {
      id: 'l5-s6',
      title: 'Fundamental Theorem of Calculus Part 1: Evaluation & Net Change',
      tag: 'CORE RULE',
      headline: 'The Miracle Bridge Connecting Derivatives and Integrals',
      visual: 'ftc-accumulation',
      equations: [
        { latex: '\\int_a^b F\'(t)\\,dt = F(b) - F(a) \\qquad \\Longleftrightarrow \\qquad F(b) = F(a) + \\int_a^b F\'(t)\\,dt', label: 'FTC Part 1 & Net Change (HH §5.3)', revealAtBeat: 0 },
        { latex: '\\int_1^3 (3x^2 + 2x)\\,dx = \\bigl[x^3 + x^2\\bigr]_1^3 = (27 + 9) - (1 + 1) = 34', label: 'Exact Antiderivative Evaluation', revealAtBeat: 2 },
        { latex: '\\int_0^{\\ln 5} e^x\\,dx = 5 - 1 = 4, \\qquad \\int_0^\\pi \\sin x\\,dx = [-\\cos x]_0^\\pi = 2', label: 'Transcendental FTC Classics', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'Now we arrive at the crowning achievement of Semester 1: the Fundamental Theorem of Calculus from Hughes-Hallett Section 5.3! Part 1 states that the definite integral of a rate of change F prime of t from a to b equals the total net change F of b minus F of a. Rearranged into its most useful AP exam form: final amount F of b equals starting amount F of a, PLUS the integral of the rate from a to b!',
          caption: 'Net Change Form (AP Gold): $\\text{End} = \\text{Start} + \\int_{\\text{start}}^{\\text{end}} (\\text{rate})\\,dt$.',
          highlightEq: 0,
          callout: 'End = Start + ∫ Rate',
        },
        {
          narration:
            'Always keep track of units when interpreting a definite integral! Because an integral multiplies rate height by time width dt, its units are ALWAYS integrand units TIMES dt units: gallons per minute times minutes equals total GALLONS flowed into the tank during that time interval! Never say "rate" when interpreting a definite integral—say "total net change"!',
          caption: 'Integral units = (integrand units) $\\times$ ($dt$ units). Always interpret as TOTAL NET CHANGE, never a rate!',
        },
        {
          narration:
            'For exact computation, FTC Part 1 lets us ditch infinite Riemann sums completely: find ANY antiderivative F whose derivative is f, evaluate at the top limit b, and subtract its value at the bottom limit a! For the integral from 1 to 3 of 3 x squared plus 2x, an antiderivative is x cubed plus x squared. Plug in 3 to get 36, plug in 1 to get 2, subtract to get 34!',
          caption: 'Antiderivative checklist: $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$ ($n\\neq -1$), $\\int \\frac{1}{x}\\,dx = \\ln|x|$.',
          highlightEq: 1,
        },
        {
          narration:
            'Memorize your essential antiderivatives cold: x to the n reverses to x to the n plus 1 over n plus 1; 1 over x reverses to natural log of absolute value of x; e to the x stays e to the x; cosine x reverses to sine x; sine x reverses to NEGATIVE cosine x (watch that sign!); secant squared x reverses to tangent x; and 1 over 1 plus x squared reverses to arctan x!',
          caption: 'Watch the trig sign flip: $\\int \\sin x\\,dx = -\\cos x + C$, while $\\int \\cos x\\,dx = +\\sin x + C$!',
          highlightEq: 2,
        },
      ],
    },
    {
      id: 'l5-s7',
      title: 'FTC Part 2: Accumulation Functions g(x) = ∫ₐˣ f(t) dt',
      tag: 'CORE RULE',
      headline: 'Differentiating an Integral & The Chain-Rule Upper Limit',
      visual: 'ftc-accumulation',
      equations: [
        { latex: 'g(x) = \\int_a^x f(t)\\,dt \\implies g\'(x) = f(x) \\quad \\text{and} \\quad g\'\'(x) = f\'(x)', label: 'FTC Part 2', revealAtBeat: 0 },
        { latex: '\\frac{d}{dx}\\int_1^{x^3} \\cos(t)\\,dt = \\cos(x^3) \\cdot 3x^2, \\qquad \\frac{d}{dx}\\int_x^5 e^{t^2}\\,dt = -e^{x^2}', label: 'Chain Rule & Reversed Limits', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Watch the accumulation visual sweeping right on screen. Define a function g of x as the definite integral from a fixed constant a up to a variable x of f of t dt. As x slides slightly to the right, how fast is the shaded area growing? Exactly at the height of the right edge f of x! Therefore, FTC Part 2 tells us g prime of x equals f of x—and the constant lower limit a completely vanishes upon differentiation!',
          caption: 'FTC Part 2: if $g(x) = \\int_a^x f(t)\\,dt$, then $g\'(x) = f(x)$ and $g(a) = 0$.',
          highlightEq: 0,
        },
        {
          narration:
            'This is the exact bridge connecting Unit 4 curve sketching to Unit 5 integrals on AP Free-Response problems! When you are handed the graph of f and told g of x equals the integral from 0 to x of f of t dt, immediately write in big bold letters at the top of your page: "f IS g prime!" That means g has a local max where f crosses from positive to negative, g is concave up where f is rising, and g of 0 equals zero!',
          caption: 'When $g(x) = \\int_0^x f(t)\\,dt$: the graph of $f$ IS the graph of $g\'$!',
          callout: 'AP FRQ Favorite!',
        },
        {
          narration:
            'Watch two fast algebraic twists on FTC Part 2. Twist one: if the upper limit is a function u of x instead of plain x—like the integral from 1 to x cubed of cosine t dt—apply the Chain Rule! Plug x cubed in for t AND multiply by the derivative of x cubed, giving 3 x squared cosine of x cubed. Twist two: if x sits on the BOTTOM limit—like the integral from x to 5 of e to the t squared dt—flip the limits first with a minus sign, giving negative e to the x squared!',
          caption: 'Upper limit $u(x)$: $f(u(x))\\cdot u\'(x)$. Variable on bottom: flip limits and attach a minus sign!',
          highlightEq: 1,
        },
        {
          narration:
            'And if BOTH limits depend on x, like the integral from x to 2x of natural log of t dt, split at any constant c and differentiate both pieces to get f of upper times upper prime, minus f of lower times lower prime: 2 natural log of 2x minus natural log of x!',
          caption: 'Both limits variable: $\\frac{d}{dx}\\int_{v(x)}^{u(x)} f(t)\\,dt = f(u(x))u\'(x) - f(v(x))v\'(x)$.',
        },
      ],
    },
    {
      id: 'l5-s8',
      title: 'Average Value of a Function & Area Between Two Curves (HH §5.4)',
      tag: 'WORKED EXAMPLE',
      headline: 'Leveling a Curve Into a Flat Rectangle of Equal Area',
      visual: 'signed-area',
      equations: [
        { latex: 'f_{\\text{avg}} = \\frac{1}{b - a}\\int_a^b f(x)\\,dx \\qquad (\\text{Don\'t confuse with AROC } \\frac{f(b)-f(a)}{b-a}!)', label: 'Average Value Formula', revealAtBeat: 0 },
        { latex: '\\text{Area Between } f \\text{ and } g = \\int_a^b \\bigl(\\text{Top}(x) - \\text{Bottom}(x)\\bigr)\\,dx', label: 'Top Minus Bottom', revealAtBeat: 2 },
        { latex: 'y = 2x \\text{ and } y = x^2 \\text{ meet at } x=0, 2 \\implies A = \\int_0^2 (2x - x^2)\\,dx = \\left[x^2 - \\frac{1}{3}x^3\\right]_0^2 = \\frac{4}{3}', label: 'Area Between Curves Example', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'Two final gems from Hughes-Hallett Section 5.4 close out Unit 5. First, the Average Value of a continuous function f on a to b is 1 over b minus a times the definite integral from a to b of f of x dx. Geometrically, imagine melting the shaded region under f like wax until it flattens into a rectangle of the exact same width b minus a—the height of that leveled rectangle is f average!',
          caption: 'Average value = $\\frac{1}{b-a}\\int_a^b f(x)\\,dx$ (the leveled height of an equal-area rectangle).',
          highlightEq: 0,
        },
        {
          narration:
            'Stop and avoid the single biggest formula mix-up of the whole semester! Average VALUE of f uses an INTEGRAL: 1 over b minus a times the integral of f. Average RATE OF CHANGE of f uses a SLOPE: f of b minus f of a divided by b minus a! Notice by FTC that the average VALUE of f prime equals the average RATE OF CHANGE of f—so read carefully whether you are given f or f prime!',
          caption: 'Mix-up alert: Average VALUE of $f$ = $\\frac{1}{b-a}\\int_a^b f$; Average RATE of $f$ = $\\frac{f(b)-f(a)}{b-a}$!',
          callout: 'Avg Value vs. Avg Rate',
        },
        {
          narration:
            'Second, to find the geometric area enclosed between two curves y equals f of x and y equals g of x, set f of x equals g of x to find their intersection points a and b, test a midpoint to see which curve sits on TOP, and integrate Top minus Bottom from a to b! Notice this ALWAYS gives positive area—even if both curves dip below the x-axis!',
          caption: 'Area between curves: find intersections, check which is higher, integrate $\\int_a^b (\\text{Top} - \\text{Bottom})\\,dx$.',
          highlightEq: 1,
        },
        {
          narration:
            'Let us test it on y equals 2x and y equals x squared: setting x squared equals 2x gives intersections x equals 0 and x equals 2. Testing x equals 1 shows 2x equals 2 is above x squared equals 1. Integrating 2x minus x squared from 0 to 2 gives x squared minus one-third x cubed evaluated at 2, which is 4 minus 8 thirds equals 4 thirds! You have now mastered all of Unit 5—practice in Module 6’s 156-problem bank and timed test, then join me for Lecture 6: our Full Semester 1 Final Review!',
          caption: 'Unit 5 Complete! Next up: Lecture 6 — Full Semester 1 Cumulative Final Review.',
          highlightEq: 2,
          callout: 'Unit 5 Complete',
        },
      ],
    },
  ],
};
