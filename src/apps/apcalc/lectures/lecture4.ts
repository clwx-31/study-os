import type { LectureDefinition } from './types';

export const LECTURE_4: LectureDefinition = {
  id: 'lecture-4-extrema-opt',
  number: 4,
  shortLabel: 'Unit 4',
  title: 'Unit 4: Curve Sketching, Extrema, MVT & Applied Optimization',
  subtitle:
    'Even/odd symmetry, critical numbers, First & Second Derivative Tests, concavity & inflection points, reading f′ graphs, Candidates Test (EVT), MVT & Rolle’s Theorem, and complete Applied Optimization.',
  sourceCoverage: 'Hughes-Hallett §1.3, §3.10, §4.1–4.5 • Review Packet #1, #22, #23, #25, #26',
  relatedModules: ['module-4', 'module-5'],
  accent: 'emerald',
  scenes: [
    {
      id: 'l4-s1',
      title: 'Symmetry, Parity & Critical Numbers',
      tag: 'CORE RULE',
      headline: 'Where Extrema Are Allowed to Hide',
      visual: 'triple-sign-chart',
      equations: [
        { latex: '\\text{Odd: } f(-x) = -f(x) \\text{ (origin sym.)}, \\qquad \\text{Even: } f(-x) = f(x) \\text{ (}y\\text{-axis sym.)}', label: 'Symmetry (Packet #1)', revealAtBeat: 0 },
        { latex: 'c \\text{ is a critical number of } f \\iff c \\in \\text{Domain}(f) \\text{ and } \\bigl(f\'(c) = 0 \\text{ or } f\'(c)\\text{ DNE}\\bigr)', label: 'Critical Number Definition', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Welcome to Unit 4: Curve Sketching, Extrema, the Mean Value Theorem, and Applied Optimization—one of the highest-weight clusters on your Semester 1 Final! Let us start with function symmetry from Review Packet Problem 1. An odd function satisfies f of negative x equals negative f of x, meaning 180-degree rotational symmetry about the origin; if f of 2 is 2.8, then f of negative 2 is automatically negative 2.8, and increasing on 0 to 4 mirrors to increasing on negative 4 to 0! An even function satisfies f of negative x equals f of x, reflecting across the y-axis.',
          caption: 'Packet #1: Odd ($f(-x)=-f(x)$, origin symmetry) preserves slope signs; Even ($f(-x)=f(x)$) reverses them.',
          highlightEq: 0,
        },
        {
          narration:
            'Now let us hunt for peaks and valleys of ANY curve f. Fermat’s Theorem tells us that a local maximum or minimum inside an interval can ONLY happen where the curve flattens out horizontally OR forms a sharp corner or cusp. Those special candidate locations are called critical numbers.',
          caption: 'Local extrema can ONLY occur at critical numbers (or closed-interval endpoints).',
        },
        {
          narration:
            'Read the exact definition of a critical number carefully, because two traps live inside it! First, c MUST be in the domain of f—so a vertical asymptote like x equals 0 for 1 over x is NOT a critical number! Second, you MUST check BOTH where f prime of c equals zero AND where f prime of c does not exist, like the cusp at x equals 5 for x minus 5 to the two-thirds power!',
          caption: 'Critical number check: MUST be in Domain$(f)$, and either $f\'(c)=0$ OR $f\'(c)$ DNE.',
          highlightEq: 1,
          callout: 'Don’t Forget f′ DNE!',
        },
        {
          narration:
            'In the next eighteen minutes, we will lock down the First and Second Derivative Tests, inflection point traps, reading f prime graphs, the Closed-Interval Candidates Test, the Mean Value Theorem, Hughes-Hallett function families, and all major Applied Optimization problems—boxes, posters, fencing, cans, inscribed shapes, closest points, and economics.',
          caption: 'Unit 4 roadmap: Curve Sketching, EVT, MVT & full Applied Optimization mastery.',
        },
      ],
    },
    {
      id: 'l4-s2',
      title: 'First & Second Derivative Tests, Concavity & Inflection Points',
      tag: 'CORE RULE',
      headline: 'Sign Changes Tell Everything—Zero Alone Proves Nothing',
      visual: 'triple-sign-chart',
      equations: [
        { latex: "f'\\text{ changes } + \\to - \\implies \\text{Local Max}; \\qquad f'\\text{ changes } - \\to + \\implies \\text{Local Min}", label: 'First Derivative Test', revealAtBeat: 0 },
        { latex: "f'(c)=0 \\land f''(c)<0 \\implies \\text{Local Max}; \\qquad f'(c)=0 \\land f''(c)>0 \\implies \\text{Local Min}", label: 'Second Derivative Test', revealAtBeat: 1 },
        { latex: "\\text{Inflection Point at } c \\iff f''(x)\\text{ CHANGES SIGN at } c \\quad (\\text{Watch } f(x)=x^4!)", label: 'Inflection Point Trap', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Finding f prime of c equals zero does NOT automatically give you a maximum or minimum—just look at f of x equals x cubed at zero, which flattens out and keeps right on rising! To classify a critical point with the First Derivative Test, build a sign chart of f prime: a sign change from positive to negative means f switches from rising to falling, creating a local maximum. Negative to positive creates a local minimum. No sign change means neither!',
          caption: '1st Deriv Test: $+ \\to -$ is Local Max, $- \\to +$ is Local Min, no sign change is neither.',
          highlightEq: 0,
        },
        {
          narration:
            'Alternatively, when f double prime is easy to compute, the Second Derivative Test is lightning fast: if f prime of c equals zero and f double prime of c is NEGATIVE, the graph bends concave down like a frown, so c is a local maximum. If f double prime of c is POSITIVE, it bends concave up like a cup, so c is a local minimum. Warning: if f double prime of c equals ZERO, the Second Derivative Test is INCONCLUSIVE—you must fall back to the First Derivative Test!',
          caption: '2nd Deriv Test: $f\'(c)=0$ & $f\'\'(c)<0 \\implies$ Max; $f\'\'(c)>0 \\implies$ Min; $f\'\'(c)=0 \\implies$ Inconclusive!',
          highlightEq: 1,
        },
        {
          narration:
            'Now watch the exact same trap for inflection points! An inflection point is where concavity actually switches—meaning f double prime CHANGES SIGN from positive to negative or negative to positive. Test f of x equals x to the fourth: f double prime is 12 x squared, which equals zero at x equals zero, yet 12 x squared is positive on BOTH sides of zero! So x to the fourth has ZERO inflection points.',
          caption: 'Inflection Trap: $f\'\'(c)=0$ is NOT enough—$f\'\'$ MUST change sign ($x^4$ has NO inflection point!).',
          highlightEq: 2,
          callout: 'The x⁴ Inflection Trap',
        },
        {
          narration:
            'Also check Hughes-Hallett Section 4.4 on Families of Functions like surge curves C of t equals a t e to the negative b t or polynomials x cubed minus a x. Differentiating symbolically shows you how a parameter controls peak location: for t e to the negative b t, setting C prime equal to zero always places the peak at t equals 1 over b and the inflection point at t equals 2 over b!',
          caption: 'HH §4.4 surge curve $t e^{-bt}$: local max always at $t = 1/b$, inflection point at $t = 2/b$.',
        },
      ],
    },
    {
      id: 'l4-s3',
      title: 'Reading the Graph of f′(x) Without Falling for Visual Illusions',
      tag: 'AP TRAP',
      headline: 'The Graph on Screen Is f′, NOT f—Translate Every Feature!',
      visual: 'derivative-slope',
      equations: [
        { latex: "f\\text{ increasing} \\iff f' > 0\\text{ (above }x\\text{-axis)}; \\qquad f\\text{ concave up} \\iff f'\\text{ is RISING } (f'' > 0)", label: 'f′ Graph Translation', revealAtBeat: 1 },
        { latex: "f\\text{ local ext.} \\iff f'\\text{ CROSSES }x\\text{-axis}; \\qquad f\\text{ inflection pt} \\iff f'\\text{ has a PEAK or VALLEY}", label: 'Key Landmark Map', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Almost every AP Calculus exam includes a graph explicitly labeled "Graph of f prime"—and students lose easy points because their eyes treat it like the graph of f! Stop and recalibrate your eyes whenever you see a derivative graph: the HEIGHT of the curve tells you the SLOPE of f, and the SLOPE of the curve tells you the CONCAVITY of f!',
          caption: 'When viewing the graph of $f\'$: HEIGHT = slope of $f$; SLOPE = concavity ($f\'\'$) of $f$!',
        },
        {
          narration:
            'Run this translation table cleanly. Where is f increasing? Wherever the graph of f prime sits ABOVE the x-axis. Where is f decreasing? Wherever f prime sits BELOW the x-axis. Where is f concave up? Wherever the graph of f prime is RISING upward, regardless of whether it is above or below the x-axis! Where is f concave down? Wherever f prime is FALLING downward.',
          caption: 'Above axis ($f\'>0$) $\\implies f$ increasing. Rising ($f\'\'>0$) $\\implies f$ concave up.',
          highlightEq: 0,
        },
        {
          narration:
            'Now check the two most swapped landmarks. Local extrema of f occur ONLY where f prime CROSSES the x-axis—from above to below for a local max, from below to above for a local min. Meanwhile, a PEAK or VALLEY on the graph of f prime is NOT a peak or valley of f—it is an INFLECTION POINT of f, because that is where the slope of f prime (meaning f double prime) switches sign!',
          caption: 'Crosses $x$-axis $\\implies$ local extremum of $f$. Peak/valley of $f\'$ $\\implies$ inflection point of $f$!',
          highlightEq: 1,
          callout: '#1 AP Graph Illusion',
        },
        {
          narration:
            'And remember the triple-linked polynomial degree rule: if f is a cubic, f prime is a parabola, and f double prime is a straight line. Every horizontal tangent of f aligns vertically with an x-intercept of f prime, and every inflection point of f aligns vertically with the vertex of f prime and the x-intercept of f double prime!',
          caption: 'Vertical alignment: extrema of $f$ $\\leftrightarrow$ zeros of $f\'$; inflections of $f$ $\\leftrightarrow$ extrema of $f\'$ $\\leftrightarrow$ zeros of $f\'\'$.',
        },
      ],
    },
    {
      id: 'l4-s4',
      title: 'Absolute Extrema & The Candidates Test (Packet #22)',
      tag: 'WORKED EXAMPLE',
      headline: 'Extreme Value Theorem on Closed Intervals [a, b]',
      visual: 'triple-sign-chart',
      equations: [
        { latex: 'f(x) = x^3 - 3x + 1 \\text{ on } [0, 3] \\implies f\'(x) = 3(x-1)(x+1) = 0 \\implies x = 1 \\in [0, 3]', label: 'Step 1: Critical Points in [a,b]', revealAtBeat: 1 },
        { latex: 'f(0) = 1, \\quad f(1) = -1, \\quad f(3) = 19 \\implies \\text{Abs Max} = 19,\\; \\text{Abs Min} = -1', label: 'Step 2: Candidates Table (Packet #22)', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'The Extreme Value Theorem guarantees that EVERY continuous function on a CLOSED bounded interval from a to b attains both an absolute maximum and an absolute minimum. And the Candidates Test gives you a foolproof recipe to find them: the global winner and global loser can ONLY live at interior critical points inside the interval OR at the two endpoints a and b!',
          caption: 'EVT + Candidates Test: continuous on $[a, b] \\implies$ global max & min live at interior critical points or endpoints.',
        },
        {
          narration:
            'Walk through Review Packet Problem 22: find the absolute maximum and minimum values of f of x equals x cubed minus 3x plus 1 on the closed interval 0 to 3. Differentiate: f prime is 3 x squared minus 3 equals 3 times x minus 1 times x plus 1, giving critical numbers x equals 1 and x equals negative 1. IMMEDIATELY discard x equals negative 1 because it lies outside 0 to 3!',
          caption: 'Packet #22: discard $x = -1$ because it is outside $[0, 3]$! Keep only $x = 1$.',
          highlightEq: 0,
        },
        {
          narration:
            'Now plug ALL surviving candidates—0, 1, and 3—back into the ORIGINAL function f (never into f prime!). f of 0 equals 1; f of 1 equals 1 minus 3 plus 1 equals negative 1; f of 3 equals 27 minus 9 plus 1 equals 19. The absolute maximum VALUE is 19 (achieved at x equals 3), and the absolute minimum VALUE is negative 1 (achieved at x equals 1).',
          caption: 'Evaluate ORIGINAL $f(x)$ at all candidates: $f(0)=1$, $f(1)=-1$ (min), $f(3)=19$ (max).',
          highlightEq: 1,
        },
        {
          narration:
            'One tiny wording check that saves points on multiple choice: when a question asks for the maximum VALUE of f, it wants the y-value (19), NOT the x-value (3). When it asks WHERE the maximum occurs, it wants the x-value (3). Always read the last five words of the question twice!',
          caption: '“Maximum VALUE” = $y$-coordinate ($19$); “WHERE it occurs” = $x$-coordinate ($3$).',
          callout: 'Read x vs. y Carefully',
        },
      ],
    },
    {
      id: 'l4-s5',
      title: "The Mean Value Theorem & Rolle's Theorem (Packet #23)",
      tag: 'WORKED EXAMPLE',
      headline: 'Somewhere on the Trip, Instantaneous Speed Equals Average Speed',
      visual: 'mvt-parallel',
      equations: [
        { latex: 'f \\text{ continuous on } [a,b] \\text{ and differentiable on } (a,b) \\implies \\exists\\, c \\in (a,b):\\; f\'(c) = \\frac{f(b)-f(a)}{b-a}', label: 'MVT Hypotheses & Conclusion', revealAtBeat: 0 },
        { latex: 'f(x) = x^3 + x - 1 \\text{ on } [0, 2]: \\quad \\frac{f(2)-f(0)}{2-0} = \\frac{9-(-1)}{2} = 5', label: 'Secant Slope (Packet #23)', revealAtBeat: 1 },
        { latex: 'f\'(c) = 3c^2 + 1 = 5 \\implies c^2 = \\frac{4}{3} \\implies c = \\frac{2\\sqrt{3}}{3} \\approx 1.155 \\in (0, 2)', label: 'Solve for c ∈ (0, 2)', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'The Mean Value Theorem from Hughes-Hallett Section 3.10 is the geometric heart of differential calculus. Look at the visual on screen: if f is continuous on the closed interval a to b AND differentiable on the open interval a to b, then sliding the secant chord from a to b parallel to itself MUST kiss the curve tangentially at least once at some interior point c! In other words, f prime of c equals the average rate of change f of b minus f of a over b minus a. When f of a equals f of b, the secant is flat (slope zero), which is Rolle’s Theorem!',
          caption: 'MVT: continuous on $[a,b]$ & differentiable on $(a,b) \\implies \\exists\\, c\\in(a,b)$ with $f\'(c)=\\text{AROC}$.',
          highlightEq: 0,
        },
        {
          narration:
            'Let us solve Review Packet Problem 23 cleanly. Verify MVT for f of x equals x cubed plus x minus 1 on 0 to 2, then find c. Step 1—never skip stating the hypotheses! Write: "Since f is a polynomial, it is continuous on closed 0 to 2 and differentiable on open 0 to 2, so MVT applies." Step 2—compute the secant slope: f of 2 is 9, f of 0 is negative 1, so 9 minus negative 1 divided by 2 minus 0 equals 10 over 2 equals 5.',
          caption: 'Packet #23: state hypotheses first, then compute $\\frac{f(2)-f(0)}{2-0} = 5$.',
          highlightEq: 1,
        },
        {
          narration:
            'Step 3—differentiate and solve f prime of c equals 5: 3 c squared plus 1 equals 5 gives 3 c squared equals 4, so c equals plus or minus 2 over root 3. Keep ONLY the value inside open 0 to 2: c equals positive 2 root 3 over 3, roughly 1.155!',
          caption: '$3c^2 + 1 = 5 \\implies c = \\frac{2\\sqrt{3}}{3} \\approx 1.155$ (reject $-\\frac{2\\sqrt{3}}{3}$ outside $(0,2)$).',
          highlightEq: 2,
        },
        {
          narration:
            'Watch two classic MVT traps! Trap one: MVT FAILS for absolute value of x minus 2 on 0 to 4 (corner at 2) and for 1 over x minus 1 on 0 to 3 (asymptote at 1). Trap two: MVT DOES apply to square root of x on 0 to 4 even though f prime of zero is undefined, because differentiability is ONLY required on the OPEN interval 0 to 4! And MVT also proves bounds: if f of 1 equals 4 and f prime is at least 3 everywhere, then f of 5 is at least 4 plus 3 times 4 equals 16.',
          caption: 'Trap check: $|x-2|$ fails at corner; $\\sqrt{x}$ SUCCEEDS on $[0,4]$ since $(0,4)$ is open!',
          callout: 'Open vs. Closed Brackets',
        },
      ],
      checkpoint: {
        question: 'For $f(x) = x^2 - 4x + 7$ on $[1, 5]$, what value $c \\in (1, 5)$ satisfies the MVT?',
        choices: ['$c = 3$', '$c = 2$', '$c = 4$', '$c = 2.5$'],
        correctIndex: 0,
        explanation: 'AROC $= \\frac{12-4}{4} = 2$, and $f\'(c) = 2c - 4 = 2 \\implies c = 3$ (always the exact midpoint for any quadratic!).',
      },
    },
    {
      id: 'l4-s6',
      title: 'Applied Optimization Blueprint & Open-Top Boxes (Packet #25)',
      tag: 'WORKED EXAMPLE',
      headline: 'Objective + Constraint → Single Variable → Derivative + Justification',
      visual: 'box-optimization',
      equations: [
        { latex: '\\text{Constraint: } x^2 h = 32{,}000 \\implies h = \\frac{32{,}000}{x^2}', label: 'Eliminate h', revealAtBeat: 1 },
        { latex: 'S(x) = x^2 + 4xh = x^2 + \\frac{128{,}000}{x} \\implies S\'(x) = 2x - \\frac{128{,}000}{x^2} = 0', label: 'Objective & Derivative (Packet #25)', revealAtBeat: 2 },
        { latex: 'x^3 = 64{,}000 \\implies x = 40\\text{ cm},\\; h = 20\\text{ cm}; \\quad S\'\'(x) = 2 + \\frac{256{,}000}{x^3} > 0\\text{ (Global Min!)}', label: 'Solve & Justify!', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'Now we bridge directly into Applied Optimization from Hughes-Hallett Sections 4.2 and 4.3, covering Review Packet Problems 25 and 26. Every single optimization word problem follows one clean five-step recipe: one, draw and label variables; two, write the OBJECTIVE function you want to maximize or minimize; three, use the given fixed-number CONSTRAINT to eliminate one variable; four, state the feasible domain and solve derivative equals zero; five, JUSTIFY that your critical point is the GLOBAL optimum!',
          caption: '5-Step Optimization: Sketch $\\to$ Objective $\\to$ Constraint substitution $\\to$ Solve $f\'=0$ $\\to$ Global Justification.',
        },
        {
          narration:
            'Let us walk through Review Packet Problem 25: an open-top box with a square base x by x must hold a fixed volume of 32,000 cubic centimeters. Find the dimensions that minimize surface area. The fixed volume is our constraint: x squared times h equals 32,000, so h equals 32,000 over x squared. Because the box has an OPEN top, the surface area has ONE base (x squared) plus FOUR sides (4xh), NOT two bases!',
          caption: 'Packet #25: open-top means ONE base ($x^2 + 4xh$), constrained by $h = 32{,}000/x^2$.',
          highlightEq: 0,
        },
        {
          narration:
            'Substitute h into S: S of x equals x squared plus 128,000 over x, on the open domain x greater than zero. Differentiate: S prime of x equals 2x minus 128,000 over x squared. Setting S prime equal to zero gives 2 x cubed equals 128,000, so x cubed equals 64,000, giving x equals 40 centimeters! Plug back into h equals 32,000 over 1,600 to get h equals 20 centimeters. Notice the gorgeous universal pattern: for ANY open-top square box of fixed volume, the optimal base is always TWICE the height!',
          caption: '$x^3 = 64{,}000 \\implies x = 40\\text{ cm},\\; h = 20\\text{ cm}$ (always $x = 2h$ for open-top square boxes!).',
          highlightEq: 1,
        },
        {
          narration:
            'Never stop at x equals 40 without Step 5—the AP justification! Compute S double prime of x equals 2 plus 256,000 over x cubed. Because S double prime is strictly POSITIVE for ALL x greater than zero, the curve is globally concave up across its entire domain, which proves x equals 40 is the ABSOLUTE minimum! Also note: for a CLOSED box with fixed volume, the optimal shape is always a cube x equals h.',
          caption: 'Global Justification: $S\'\'(x) = 2 + \\frac{256{,}000}{x^3} > 0$ for ALL $x > 0 \\implies$ absolute minimum!',
          highlightEq: 2,
          callout: 'Always Justify Global Min/Max',
        },
      ],
    },
    {
      id: 'l4-s7',
      title: 'Printed Posters & Margin Optimization (Packet #26)',
      tag: 'WORKED EXAMPLE',
      headline: 'Maximizing Printed Area Inside Fixed Overall Margins',
      visual: 'poster-margins',
      equations: [
        { latex: 'w h = 180 \\implies h = \\frac{180}{w}; \\qquad A(w) = (w - 2)\\left(\\frac{180}{w} - 3\\right) = 186 - 3w - \\frac{360}{w}', label: 'Expand Before Differentiating! (Packet #26)', revealAtBeat: 1 },
        { latex: 'A\'(w) = -3 + \\frac{360}{w^2} = 0 \\implies w^2 = 120 \\implies w = 2\\sqrt{30} \\approx 10.95\\text{ in}', label: 'Solve for Overall Width', revealAtBeat: 2 },
        { latex: 'h = \\frac{180}{2\\sqrt{30}} = 3\\sqrt{30} \\approx 16.43\\text{ in}; \\qquad A\'\'(w) = -\\frac{720}{w^3} < 0 \\text{ (Global Max!)}', label: 'Overall Height & Justification', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'Now let us conquer Review Packet Problem 26, the classic printed poster problem. A rectangular poster has a fixed total area of 180 square inches, with 1-inch margins on the bottom and BOTH sides, and a 2-inch margin at the top. Find the overall poster dimensions that maximize the printed area.',
          caption: 'Packet #26: total area $wh = 180$, horizontal margins $= 1+1 = 2\\text{ in}$, vertical margins $= 2+1 = 3\\text{ in}$.',
        },
        {
          narration:
            'Count the margins with laser precision! Left plus right equals 1 plus 1 equals 2 inches, so printed width is w minus 2. Top plus bottom equals 2 plus 1 equals 3 inches, so printed height is h minus 3. Replace h with 180 over w, and ALWAYS FOIL IT OUT before differentiating! Multiplying w minus 2 times 180 over w minus 3 gives 180 minus 3w minus 360 over w plus 6, which simplifies to 186 minus 3w minus 360 over w on the feasible domain 2 less than w less than 60.',
          caption: 'FOIL first: $A(w) = 186 - 3w - \\frac{360}{w}$ on feasible domain $2 < w < 60$.',
          highlightEq: 0,
          callout: 'FOIL Saves Product Rule',
        },
        {
          narration:
            'Now differentiate effortlessly without any Product Rule: A prime of w equals negative 3 plus 360 over w squared. Set equal to zero: 3 w squared equals 360, so w squared equals 120, giving w equals square root of 120 equals 2 root 30, roughly 10.95 inches. Divide 180 by 2 root 30 to get h equals 3 root 30, roughly 16.43 inches!',
          caption: '$A\'(w) = -3 + \\frac{360}{w^2} = 0 \\implies w = 2\\sqrt{30} \\approx 10.95\\text{ in},\\; h = 3\\sqrt{30} \\approx 16.43\\text{ in}$.',
          highlightEq: 1,
        },
        {
          narration:
            'Verify global max: A double prime of w equals negative 720 over w cubed, which is strictly negative for all w greater than zero! And watch out for the REVERSE variation of this problem: if the PRINTED area P naught is fixed and you want to MINIMIZE total paper area, let x and y be the printed dimensions and minimize x plus 2 times P naught over x plus 3—exact same FOIL trick!',
          caption: '$A\'\'(w) = -\\frac{720}{w^3} < 0$ everywhere $\\implies$ global maximum!',
          highlightEq: 2,
        },
      ],
    },
    {
      id: 'l4-s8',
      title: 'Fencing, Cylinders, Inscribed Shapes & Closest Points',
      tag: 'CORE RULE',
      headline: 'Four More High-Frequency Optimization Archetypes',
      visual: 'box-optimization',
      equations: [
        { latex: '\\text{3-Sided Pen: } 2x + y = P \\implies x = \\frac{P}{4},\\; y = \\frac{P}{2} \\quad (\\text{Multi-stall: } (k+1)x + 2y = P)', label: 'Fencing Enclosures', revealAtBeat: 0 },
        { latex: '\\text{Closed Can: } h = 2r; \\qquad \\text{Open-Top Cylinder: } h = r', label: 'Optimal Cylinder Ratios', revealAtBeat: 1 },
        { latex: '\\text{Closest Point: minimize } D^2 = (x - a)^2 + (f(x) - b)^2 \\quad (\\text{Skip the } \\sqrt{\\cdot}!)', label: 'Squared-Distance Shortcut', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Let us survey the other four classic optimization patterns from Hughes-Hallett Sections 4.2, 4.3, and 4.5 so nothing can surprise you. Pattern one is rectangular fencing: for a 3-sided pen against a river with 2x plus y equals P, maximize x times P minus 2x to get x equals P over 4 and y equals P over 2. If there are interior divider walls making k parallel pens, simply count EVERY wall segment carefully: k plus 1 vertical segments of length x plus 2 horizontal segments of length y equals P!',
          caption: 'Fencing: count every wall segment in your constraint—$2x+y=P$ (river) or $(k+1)x+2y=P$ ($k$ stalls).',
          highlightEq: 0,
        },
        {
          narration:
            'Pattern two is cylindrical cans of fixed volume V equals pi r squared h. Substitute h equals V over pi r squared into surface area and set S prime equal to zero. Two awesome sanity checks to memorize: a CLOSED cylindrical can minimizes metal when height equals diameter (h equals 2r), whereas an OPEN-TOP cylindrical cup minimizes material when height equals radius (h equals r)!',
          caption: 'Sanity checks: optimal closed can has $h = 2r$; optimal open-top cup has $h = r$.',
          highlightEq: 1,
        },
        {
          narration:
            'Pattern three is inscribed shapes—like a rectangle under a parabola y equals k minus a x squared, where width is 2x (NOT x!) so you maximize A of x equals 2x times k minus a x squared. Pattern four is closest-point distance problems: NEVER differentiate the ugly square root in the distance formula! Because distance D is nonnegative, minimizing D squared equals x minus a squared plus f of x minus b squared lands on the EXACT same optimal x with zero chain-rule radicals!',
          caption: 'Inscribed under symmetric parabola: width = $2x$! Closest point: minimize $D^2$, never $\\sqrt{D^2}$!',
          highlightEq: 2,
          callout: 'Minimize D², Not D!',
        },
        {
          narration:
            'And remember Hughes-Hallett Section 4.5 economics optimization: maximize revenue R equals q times price p of q by setting R prime equal to zero; maximize profit when marginal revenue equals marginal cost; and minimize average cost C of q over q right where marginal cost equals average cost!',
          caption: 'Economics: max profit at $MR = MC$; min average cost at $MC = AC$.',
        },
      ],
    },
    {
      id: 'l4-s9',
      title: 'Unit 4 Theorem Synthesis & Final Checklist',
      tag: 'EXAM PLAYBOOK',
      headline: 'Distinguishing IVT, EVT, Rolle’s & MVT in Two Seconds',
      visual: 'mvt-parallel',
      equations: [
        { latex: '\\text{IVT: } f(c)=k \\;\\text{(cont.)} \\quad|\\quad \\text{EVT: global max/min} \\;\\text{(cont. on }[a,b]\\text{)} \\quad|\\quad \\text{MVT: } f\'(c)=\\text{AROC} \\;\\text{(cont. + diff.)}', label: 'The Big Three Theorems', revealAtBeat: 0 },
      ],
      beats: [
        {
          narration:
            'Let us finish Unit 4 with the clean three-theorem table every AP student needs memorized cold. Need to prove f of c equals some target y-value (like a root f of c equals zero)? That is IVT—only needs continuity on closed a to b. Need to guarantee an absolute maximum and minimum exist? That is EVT—needs continuity on a CLOSED interval a to b. Need to prove f prime of c equals a specific slope (or zero for Rolle’s)? That is MVT—needs continuity on closed a to b AND differentiability on open a to b!',
          caption: 'IVT $\\to f(c)=k$; EVT $\\to$ global max/min; MVT $\\to f\'(c) = \\text{AROC}$ (requires differentiability on $(a,b)$!).',
          highlightEq: 0,
        },
        {
          narration:
            'When you tackle optimization on the exam, always double-check two final details: first, did you answer the EXACT quantity asked (overall width versus printed width, or dimensions versus minimum area)? Second, did you include a one-line global justification (Candidates Test on a closed domain, or global concavity / single global sign change of f prime on an open domain)?',
          caption: 'Final optimization check: answer exact quantity requested + include 1-line global justification!',
        },
        {
          narration:
            'Practice both Unit 4 (Extrema & MVT) and Unit 5 (Applied Optimization) in the 156-problem Practice Banks and Timed Tests, and then press play on Lecture 5 for Integration, Riemann Sums, and the Fundamental Theorem of Calculus!',
          caption: 'Unit 4 Complete! Next up: Lecture 5 — Integration, Riemann Sums & FTC.',
          callout: 'Unit 4 Complete',
        },
      ],
    },
  ],
};
