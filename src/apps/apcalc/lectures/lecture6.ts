import type { LectureDefinition } from './types';

export const LECTURE_6: LectureDefinition = {
  id: 'lecture-6-final-review',
  number: 6,
  shortLabel: 'Final Review',
  title: 'Lecture 6: Full Semester 1 Cumulative Final Review & Exam Playbook',
  subtitle:
    'A complete end-to-end synthesis of all 5 units, rapid pattern-recognition drills, the 12 deadliest AP Calculus traps, full Review Packet #1–#29 map, and your 45-minute exam execution strategy.',
  sourceCoverage: 'Complete Semester 1 Synthesis • All 29 Review Packet Problems • HH Chapters 1–5',
  relatedModules: ['module-1', 'module-2', 'module-3', 'module-4', 'module-5', 'module-6'],
  accent: 'cyan',
  scenes: [
    {
      id: 'l6-s1',
      title: 'The Big Picture: One Unified Story of Calculus',
      tag: 'OVERVIEW',
      headline: 'Every Single Semester 1 Topic Connects Into One Loop',
      visual: 'final-roadmap',
      equations: [
        { latex: '\\text{Limit } (\\text{U1}) \\xrightarrow{\\Delta x \\to 0} \\text{Derivative } f\'(x)\\;(\\text{U2}) \\xrightarrow{\\text{Apps}} \\text{Motion/RR/Extrema/Opt } (\\text{U3–U4})', label: 'Differential Half', revealAtBeat: 1 },
        { latex: '\\text{Riemann Sum } \\sum f\\,\\Delta x \\xrightarrow{n\\to\\infty} \\text{Definite Integral } \\int_a^b f\\,dx\\;(\\text{U5}) \\xleftrightarrow{\\text{FTC}} f\'(x)', label: 'Integral Half & FTC Bridge', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Welcome to Lecture 6: your complete Semester 1 Cumulative Final Review! Instead of cramming fifty disconnected formulas the night before the test, let us step back and see the single unified architecture of AP Calculus AB Semester 1. Everything you learned across five months is actually ONE coherent story driven by the limit.',
          caption: 'Semester 1 is ONE connected story: Limits $\\to$ Derivatives $\\to$ Applications $\\to$ Integrals $\\leftrightarrow$ FTC.',
        },
        {
          narration:
            'Take a limit of a secant slope as h shrinks to zero, and you get the derivative—instantaneous rate of change (Unit 1 into Unit 2). Once you can differentiate any function with Power, Product, Quotient, Chain, Implicit, and Logarithmic rules, you can analyze moving particles and linked geometry rates (Unit 3), map every hill, valley, inflection point, and MVT guarantee on a curve, and optimize boxes, posters, fences, and cans (Unit 4)!',
          caption: 'Limits power Derivatives; Derivatives power Motion, Related Rates, Curve Sketching, MVT & Optimization.',
          highlightEq: 0,
        },
        {
          narration:
            'Then in Unit 5, we take a limit of a sum of thin rectangles as n goes to infinity, and out pops the definite integral—net signed accumulation. And the Fundamental Theorem of Calculus snaps both halves of the semester into one closed loop: differentiating an accumulation integral hands you back the integrand, and integrating a derivative hands you back the net change!',
          caption: 'The FTC locks Differential Calculus and Integral Calculus together as exact inverses.',
          highlightEq: 1,
        },
        {
          narration:
            'Over the next eighteen minutes, we are going to run a rapid-fire tour through every single unit’s highest-yield exam archetypes, dissect the twelve deadliest AP traps that cost students A-grades, rehearse exact free-response wording that earns every justification point, and walk through your pacing strategy for exam day.',
          caption: 'Final Review Agenda: Rapid 5-Unit Synthesis, Top 12 Traps, FRQ Wording & Pacing Strategy.',
        },
      ],
    },
    {
      id: 'l6-s2',
      title: 'Rapid Synthesis: Unit 1 Limits & Continuity',
      tag: 'EXAM PLAYBOOK',
      headline: 'Spotting Every Limit Type in Under 3 Seconds',
      visual: 'infinity-asymptotes',
      equations: [
        { latex: '\\frac{0}{0}:\\; \\text{Factor / Conjugate / Clear Frac / L\'Hôpital} \\qquad|\\qquad \\frac{\\neq 0}{0}:\\; \\text{VA }(\\pm\\infty\\text{ or DNE})', label: 'Finite Limits', revealAtBeat: 0 },
        { latex: 'x \\to -\\infty:\\; \\sqrt{x^2} = -x; \\qquad \\text{Continuity: } f(c)\\text{ exists} \\land L^- = L^+ = f(c)', label: 'Infinity & Continuity', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Let us speed-review Unit 1—Packet Problems 2 through 7, 10, and 24. Whenever you face a limit, try direct substitution FIRST. If it lands cleanly on a number, take the free points and move on! If you get nonzero over zero, it is a vertical asymptote. If you get zero over zero, either factor, multiply by a radical conjugate, clear a complex fraction, or invoke L’Hôpital’s Rule—making sure you state numerator limit equals zero and denominator limit equals zero separately!',
          caption: 'Unit 1 reflex: Direct Sub $\\to$ $\\neq 0/0$ (VA) $\\to$ $0/0$ (Factor, Conjugate, Complex Frac, or L’Hôpital).',
          highlightEq: 0,
        },
        {
          narration:
            'Spot piecewise functions and absolute values instantly: split into left-hand and right-hand limits! Remember that a limit at c NEVER depends on f of c—only continuity does! For continuity, verify all three parts: f of c defined, limit exists, and limit equals f of c. If asked to solve for a parameter k to make a piecewise function continuous, set the left branch equal to the right branch at the junction.',
          caption: 'Piecewise boundary: check $L^-$ and $L^+$ separately; match them to solve for continuity constant $k$.',
        },
        {
          narration:
            'At positive or negative infinity, compare degrees for rational functions, recall exponential dominance e to the kx crushes powers crushes logs, and ALWAYS pause at negative infinity with a square root of x squared because square root of x squared equals NEGATIVE x when x is negative! Finally, when sine or cosine multiplies a decaying factor like e to the negative x, trap it with negative 1 to positive 1 and invoke the Squeeze Theorem.',
          caption: 'At $-\\infty$: $\\sqrt{x^2} = -x$! Bounded trig $\\times$ decay $\\implies$ Squeeze Theorem!',
          highlightEq: 1,
        },
        {
          narration:
            'And for tabular velocity or population data: average rate on a to b is simply delta y over delta x; instantaneous rate at an interior point uses the symmetric difference quotient across neighboring points; and ALWAYS check whether the table units say "in thousands" before writing your final answer!',
          caption: 'Tabular rates: symmetric difference quotient for IROC + verify table scaling units!',
        },
      ],
    },
    {
      id: 'l6-s3',
      title: 'Rapid Synthesis: Unit 2 Differentiation Rules',
      tag: 'EXAM PLAYBOOK',
      headline: 'Zero-Hesitation Fluency Across All Derivative Techniques',
      visual: 'chain-layers',
      equations: [
        { latex: '\\text{Rewrite First!} \\quad x\\sqrt{x} = x^{3/2}, \\quad \\ln(x^2 e^x) = 2\\ln x + x, \\quad \\frac{x^2}{x+1} = x - 1 + (x+1)^{-1}', label: '3 Exam-Day Rewrite Shortcuts', revealAtBeat: 0 },
        { latex: 'f(x)^{g(x)} \\implies \\ln y = g(x)\\ln f(x); \\qquad F(x,y)=k \\implies \\text{attach } y\'\\text{ to every }y\\text{-deriv}', label: 'Log & Implicit Diff', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Now speed-review Unit 2—Packet Problems 8, 11, 12, and 14 through 17. Your number-one speed edge is rewriting BEFORE differentiating: convert roots and single-term denominators to fractional/negative powers, expand logs of products and quotients with log laws, and divide top-heavy rationals like x squared over x plus 1 before taking second derivatives!',
          caption: 'Rewrite before differentiating: powers, log laws, and polynomial division cut errors in half!',
          highlightEq: 0,
        },
        {
          narration:
            'Check your four core rules: Product Rule u prime v plus u v prime; Quotient Rule low d-high minus high d-low over low squared; Chain Rule outside-in while leaving the inside untouched (especially on table compositions like f prime of g of 1 times g prime of 1!); and all transcendental rules—remembering co-functions get minus signs, b to the u gets natural log of b, arcsin has root 1 minus u squared, and arctan has 1 plus u squared.',
          caption: 'Watch co-function minus signs, $\\ln b$ on $b^u$, and looking up $f\'(g(a))$ on tables!',
        },
        {
          narration:
            'When x and y are mixed implicitly, differentiate term-by-term attaching y prime whenever you differentiate y, use Product Rule on xy terms, differentiate constants on the right side to ZERO, and plug in your point x naught comma y naught immediately if you only need a numerical slope! When x is in BOTH base and exponent like x to the cosine x, take natural log of both sides, differentiate implicitly, and remember to multiply by y at the end!',
          caption: 'Implicit: watch $xy$ products & $\\frac{d}{dx}(C)=0$. Variable exponent $f^g$: take $\\ln$ of both sides!',
          highlightEq: 1,
        },
        {
          narration:
            'Finally, recall the differentiability and linearization checks: differentiability implies continuity (converse false—watch corners, cusps, vertical tangents); piecewise differentiability requires BOTH matching values AND matching one-sided slopes; and tangent-line approximations overestimate on concave-down curves and underestimate on concave-up curves!',
          caption: 'Linearization $L(x)$: concave down $\\implies$ overestimate; concave up $\\implies$ underestimate.',
        },
      ],
    },
    {
      id: 'l6-s4',
      title: 'Rapid Synthesis: Unit 3 Motion & Related Rates',
      tag: 'EXAM PLAYBOOK',
      headline: 'Sign Charts for Motion & The 5-Step Related Rates Engine',
      visual: 'shadow-triangles',
      equations: [
        { latex: 'v = s\',\\; a = v\',\\; \\text{Speeding Up} \\iff v\\cdot a > 0; \\qquad \\text{Total Dist} = \\sum |\\Delta s_i|', label: 'Motion Essentials', revealAtBeat: 0 },
        { latex: 'S=\\pi D^2 \\;\\Big|\\; \\frac{s}{h}=\\frac{x+s}{H} \\;\\Big|\\; D^2=x^2+y^2 \\;\\Big|\\; V=\\frac{1}{3}\\pi\\left(\\frac{R}{H}h\\right)^2 h \\;\\Big|\\; \\tan\\theta=\\frac{h}{d}', label: 'The 5 Related Rates Equations', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Now speed-review Unit 3—Packet Problems 9, 13, and 18 through 21. In projectile motion, max height occurs when v equals zero, ground impact occurs when s equals zero for positive t, and equal heights going up and down have exact opposite velocities. In rectilinear motion, stack the sign charts of v and a on the same axis: same sign means speeding up, opposite signs mean slowing down! And for total distance, always split at sign-change zeros of v.',
          caption: 'Motion: max height ($v=0$), speeding up ($v$ & $a$ same sign), total distance (split at turning points).',
          highlightEq: 0,
        },
        {
          narration:
            'In Related Rates, obey the Golden Law without exception: keep changing quantities as variables until AFTER taking d over dt! Assign negative signs immediately to every melting, draining, shrinking, or approaching rate—like melting snowball dS dt equals negative 1 or Ship A sailing east toward the intersection with dx dt equals negative 35!',
          caption: 'Related Rates Golden Law: differentiate FIRST, plug snapshot SECOND, sign every shrinking rate NEGATIVE!',
        },
        {
          narration:
            'Scan the five static geometry equations on screen right now—95 percent of all AP Related Rates problems come from these five! Spheres and cubes use volume or surface area formulas; shadows and conical tanks use similar triangles to eliminate extra variables before differentiating; ships, cars, and ladders use Pythagoras; and tracking cameras use tangent theta equals h over d with cosine squared theta read straight from the snapshot triangle.',
          caption: 'Master these 5 static relations and you can crack virtually any Related Rates problem!',
          highlightEq: 1,
        },
        {
          narration:
            'Watch the one-word traps: in shadows, check "shadow length" ds dt versus "tip of shadow" dx dt plus ds dt. In cones, eliminate r before differentiating. In cylinders, remember the radius R is constant! And always finish with proper rate units—feet per second, centimeters per minute, or radians per second.',
          caption: 'Shadow length vs. tip speed; eliminate $r$ in cones; constant $R$ in cylinders; include units!',
        },
      ],
    },
    {
      id: 'l6-s5',
      title: 'Rapid Synthesis: Unit 4 Extrema, MVT & Optimization',
      tag: 'EXAM PLAYBOOK',
      headline: 'Sign Changes, Theorem Hypotheses & Global Optimization Proofs',
      visual: 'triple-sign-chart',
      equations: [
        { latex: '\\text{Closed }[a,b]:\\; \\text{Candidates Test (crit pts + endpoints)} \\quad|\\quad \\text{Open }(0,\\infty):\\; \\text{Global }f\'\\text{ or }f\'\'\\text{ sign}', label: 'Global Justification Rule', revealAtBeat: 1 },
        { latex: '\\text{Open Box: } x = 2h \\quad|\\quad \\text{Closed Box: } x = h \\quad|\\quad \\text{Closed Can: } h = 2r \\quad|\\quad \\text{Open Can: } h = r', label: 'Optimization Sanity Checks', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'Now speed-review Unit 4—Packet Problems 1, 22, 23, 25, and 26. For curve sketching: critical numbers live inside the domain where f prime is zero OR undefined. First Derivative Test looks for sign changes of f prime; Second Derivative Test checks the sign of f double prime at a horizontal tangent (and is inconclusive when f double prime equals zero!). Inflection points require f double prime to CHANGE SIGN—never forget the x to the fourth counterexample!',
          caption: 'Critical numbers need Domain$(f)$ + ($f\'=0$ or DNE). Inflection points need $f\'\'$ SIGN CHANGE.',
        },
        {
          narration:
            'For absolute extrema on a closed interval a to b, run the Candidates Test: keep ONLY critical numbers inside a to b, evaluate the ORIGINAL function f at all interior critical points AND both endpoints, and pick the largest and smallest y-values. For MVT, state continuity on closed a to b AND differentiability on open a to b first, then solve f prime of c equals average rate of change and keep only solutions inside open a to b.',
          caption: 'Candidates Test: original $f(x)$ at interior critical pts + endpoints. MVT: state hypotheses first!',
          highlightEq: 0,
        },
        {
          narration:
            'When handed the graph of f prime: above the x-axis means f increases; crossing the x-axis gives local extrema of f; rising means f is concave up; and peaks or valleys of f prime give inflection points of f! And know your three theorem signatures cold: IVT proves f of c equals k; EVT guarantees global max and min on closed a to b; MVT proves f prime of c equals secant slope.',
          caption: 'Graph of $f\'$: crosses axis $\\to$ extrema of $f$; peaks/valleys $\\to$ inflections of $f$.',
        },
        {
          narration:
            'In Applied Optimization: write Objective, substitute Constraint, FOIL posters before differentiating, minimize D squared instead of square root D for closest points, and ALWAYS include a 1-line global justification! Keep those four golden sanity checks in your back pocket: open square box gives x equals 2h, closed cube gives x equals h, closed can gives h equals 2r, open cup gives h equals r!',
          caption: 'Optimization: Objective + Constraint + Global Justification! Use geometric ratios to sanity-check!',
          highlightEq: 1,
        },
      ],
    },
    {
      id: 'l6-s6',
      title: 'Rapid Synthesis: Unit 5 Integration & FTC',
      tag: 'EXAM PLAYBOOK',
      headline: 'Riemann Sums, Signed Area, Properties & Both FTCs',
      visual: 'ftc-accumulation',
      equations: [
        { latex: '\\text{Inc: } L < I < R;\\; \\text{Dec: } R < I < L \\quad|\\quad \\text{CU: } M < I < T;\\; \\text{CD: } T < I < M', label: 'All 4 Over/Under Rules', revealAtBeat: 0 },
        { latex: 'F(b) = F(a) + \\int_a^b F\'(t)\\,dt; \\qquad \\frac{d}{dx}\\int_a^{u(x)} f(t)\\,dt = f(u(x))\\cdot u\'(x); \\qquad f_{\\text{avg}} = \\frac{1}{b-a}\\int_a^b f', label: 'FTC 1, FTC 2 & Average Value', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Finally, speed-review Unit 5—Packet Problems 27, 28, and 29 plus Hughes-Hallett Chapter 5. On tabular Riemann sums, check immediately whether time steps are equal or unequal! Remember Trapezoidal sum always equals Left plus Right over 2. For overestimates and underestimates: increasing versus decreasing controls Left and Right, while concave up versus concave down controls Midpoint and Trapezoid!',
          caption: 'Check equal vs. unequal $\\Delta t$! Monotonicity $\\to L/R$; Concavity $\\to M/T$; always $T = (L+R)/2$.',
          highlightEq: 0,
        },
        {
          narration:
            'On geometric integrals, signed area means above the axis minus below the axis—watch lower semicircles like Packet Problem 28 giving negative 2 pi! On integral properties, use interval additivity (Packet Problem 27), flip signs when reversing limits, multiply constants by the interval width b minus a, and exploit symmetric intervals negative a to positive a where odd terms vanish instantly to zero!',
          caption: 'Signed area = above $-$ below. On $[-a, a]$: odd $\\to 0$, even $\\to 2\\int_0^a$. Constants get $\\times(b-a)$!',
        },
        {
          narration:
            'On FTC Part 1, evaluate exact antiderivatives at top minus bottom—and never forget the starting value F of a in Net Change problems! On FTC Part 2, differentiating the integral from a to u of x of f of t dt gives f of u of x times u prime of x, flipping sign if x sits on the bottom! And keep Average Value (1 over b minus a times the integral of f) completely separate from Average Rate of Change (slope of f)!',
          caption: 'FTC 1: End = Start + $\\int$ rate. FTC 2: $f(u(x))u\'(x)$. Area between curves: $\\int (\\text{Top} - \\text{Bottom})$.',
          highlightEq: 1,
        },
        {
          narration:
            'Now let us run through the Top 12 Deadliest Semester 1 Traps—just avoiding these twelve mistakes alone can jump a B-plus exam straight to a 98 percent!',
          caption: 'Next: The 12 Deadliest Semester 1 Traps to Dodge on Exam Day.',
        },
      ],
    },
    {
      id: 'l6-s7',
      title: 'The 12 Deadliest AP Calculus Semester 1 Traps (Part 1: #1–#6)',
      tag: 'AP TRAP',
      headline: 'Six Classic Errors That Cost Easy Points in Units 1–3',
      visual: 'algebraic-cancel',
      equations: [
        { latex: '\\text{1) } \\sqrt{x^2} = -x\\;(x<0) \\quad|\\quad \\text{2) Don\'t L\'Hôpital non-}\\frac{0}{0} \\quad|\\quad \\text{3) Never write } = \\frac{0}{0}', label: 'Unit 1 Traps (#1–#3)', revealAtBeat: 0 },
        { latex: '\\text{4) } (uv)\' \\neq u\'v\' \\quad|\\quad \\text{5) } (b^x)\' = (\\ln b)b^x \\quad|\\quad \\text{6) Speeding Up} \\iff v\\cdot a > 0', label: 'Unit 2–3 Traps (#4–#6)', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Here are Traps 1 through 3 from Unit 1. Trap 1: writing square root of x squared equals positive x as x approaches negative infinity—it is NEGATIVE x! Trap 2: applying L’Hôpital’s Rule without checking direct substitution first—if a limit is not zero over zero or infinity over infinity, L’Hôpital produces complete nonsense! Trap 3: writing equals zero over zero in an AP free-response chain—always write numerator limit equals zero and denominator limit equals zero separately!',
          caption: 'Traps #1–#3: $\\sqrt{x^2}=-x$ at $-\\infty$; verify $0/0$ before L’Hôpital; never write $= 0/0$ on FRQ!',
          highlightEq: 0,
        },
        {
          narration:
            'Traps 4 and 5 live in Unit 2. Trap 4: differentiating a product or quotient piece by piece without Product or Quotient Rule, OR forgetting Product Rule on an implicit xy term, OR forgetting to differentiate the constant on the right side of an implicit equation to zero! Trap 5: using Power Rule on an exponential like 2 to the x (forgetting natural log of 2!) or dropping the inner Chain Rule derivative u prime.',
          caption: 'Traps #4–#5: Product Rule on $xy$; $\\frac{d}{dx}(C)=0$; $\\ln b$ on $b^u$; never drop Chain Rule $u\'$!',
        },
        {
          narration:
            'Trap 6 is the #1 Unit 3 killer: claiming a particle is slowing down just because acceleration a of t is negative—ALWAYS check BOTH v and a! And its twin trap in Related Rates: plugging in a changing snapshot value like r equals 10 or D equals 10 BEFORE differentiating, or forgetting the minus sign on a shrinking/approaching rate!',
          caption: 'Trap #6: check BOTH $v$ and $a$ for speeding up; NEVER plug snapshot numbers before $\\frac{d}{dt}$!',
          highlightEq: 1,
          callout: 'Save 15+ Exam Points!',
        },
        {
          narration:
            'Every single one of these six traps takes less than two seconds to check once you know to look for it. Now let us expose Traps 7 through 12 from Units 4 and 5!',
          caption: 'Next: Traps #7–#12 covering Extrema, Graphs, Optimization & Integrals.',
        },
      ],
    },
    {
      id: 'l6-s8',
      title: 'The 12 Deadliest AP Calculus Semester 1 Traps (Part 2: #7–#12)',
      tag: 'AP TRAP',
      headline: 'Six Classic Errors That Cost Easy Points in Units 4–5',
      visual: 'signed-area',
      equations: [
        { latex: '\\text{7) } f\'\'(c)=0 \\not\\implies \\text{Inflection} \\quad|\\quad \\text{8) Read } f\'\\text{ graph carefully} \\quad|\\quad \\text{9) Justify global opt.}', label: 'Unit 4 Traps (#7–#9)', revealAtBeat: 0 },
        { latex: '\\text{10) Unequal }\\Delta t \\quad|\\quad \\text{11) } \\int_a^b k\\,dx = k(b-a) \\quad|\\quad \\text{12) Avg Value }\\neq\\text{ AROC}', label: 'Unit 5 Traps (#10–#12)', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Here are Traps 7 through 9 from Unit 4. Trap 7: claiming every point where f double prime equals zero is an inflection point—always verify a SIGN CHANGE of f double prime (remember x to the fourth!). Trap 8: misreading a graph of f prime as if it were f—peaks of f prime are inflection points of f, while x-intercepts where f prime crosses are local extrema of f! Trap 9: finding f prime of c equals zero in an optimization problem and stopping without proving it is a GLOBAL maximum or minimum!',
          caption: 'Traps #7–#9: verify $f\'\'$ sign change; translate $f\'$ graphs properly; always justify global max/min!',
          highlightEq: 0,
        },
        {
          narration:
            'Now check Traps 10 through 12 from Unit 5. Trap 10: assuming subintervals in a table have equal width delta t when they do NOT—always subtract adjacent t-values one by one! Trap 11: integrating a constant k inside a sum like the integral from 1 to 5 of f of x plus 3 and adding 3 instead of 3 times the interval width 4 equals 12!',
          caption: 'Traps #10–#11: compute unequal $\\Delta t_i$ individually; constants integrate to $k(b - a)$!',
        },
        {
          narration:
            'And Trap 12: confusing Average Value (1 over b minus a times the integral of f) with Average Rate of Change (f of b minus f of a divided by b minus a), OR forgetting the starting value F of a when computing F of b equals F of a plus the integral of F prime! Dodge all twelve traps and your algebra accuracy will skyrocket.',
          caption: 'Trap #12: separate Avg Value ($\\frac{1}{b-a}\\int f$) from AROC ($\\frac{f(b)-f(a)}{b-a}$); include $F(a)$ in Net Change!',
          highlightEq: 1,
          callout: 'All 12 Traps Neutralized',
        },
        {
          narration:
            'Let us test your reflexes with one quick cumulative checkpoint spanning multiple units before we close with your 45-minute exam execution game plan!',
          caption: 'Quick Cumulative Checkpoint coming up!',
        },
      ],
      checkpoint: {
        question: 'Suppose $g(x) = \\int_0^x f(t)\\,dt$ where $f$ is continuous, $f(t) > 0$ on $(0, 3)$, $f(3) = 0$, and $f(t) < 0$ on $(3, 6)$. What occurs for $g(x)$ at $x = 3$?',
        choices: ['Local maximum of $g$', 'Local minimum of $g$', 'Inflection point of $g$', 'Discontinuity of $g$'],
        correctIndex: 0,
        explanation: 'By FTC Part 2, $g\'(x) = f(x)$. Since $g\'$ changes sign from $+$ to $-$ at $x = 3$, $g$ attains a **local maximum** at $x = 3$!',
      },
    },
    {
      id: 'l6-s9',
      title: 'Exam-Day Execution Plan & How to Use StudyOS Tonight',
      tag: 'EXAM PLAYBOOK',
      headline: 'Your 3-Pass Test Strategy & Final Prep Loop',
      visual: 'final-roadmap',
      equations: [
        { latex: '\\text{Pass 1 (Easy Wins)} \\to \\text{Pass 2 (Multi-Step Work)} \\to \\text{Pass 3 (Check Signs, Units \\& Justifications)}', label: '3-Pass Exam Strategy', revealAtBeat: 1 },
      ],
      beats: [
        {
          narration:
            'Let us finish with a battle-tested game plan for both the actual final exam and your remaining study time right here in StudyOS. On exam day, NEVER get bogged down spending eight minutes wrestling with question number 4 while easy points sit untouched at the back of the packet.',
          caption: 'Don’t stall early—run a disciplined 3-Pass Exam Strategy to capture every point.',
        },
        {
          narration:
            'Use the Three-Pass Method. Pass 1: sweep cleanly through every straightforward limit, derivative rule, table value, geometric integral, and integral property—flag any heavy related-rates or optimization word problem if it does not click in twenty seconds. Pass 2: return calmly to the multi-step word problems with your confidence high and execute your 5-step blueprints. Pass 3: spend your final five minutes checking signs, units, 3-decimal rounding, and one-sentence theorem justifications!',
          caption: 'Pass 1: quick wins. Pass 2: multi-step word problems. Pass 3: signs, units & AP justifications.',
          highlightEq: 0,
        },
        {
          narration:
            'Here is how to turn StudyOS into an unstoppable final prep loop right now. First, take one timed 30-to-45-minute Cumulative Semester Exam under the Semester Exam tab to get an instant module-by-module diagnostic score. Second, click your two lowest-scoring units and hammer their missed sub-topics in the 156-problem Practice Bank or Keyboard Rapid-Fire Computer-Only Mode until your streak climbs. Third, take a 15-minute Timed Unit Test on each weak unit until you break 85 percent, then run one more fresh randomized Semester Exam!',
          caption: 'StudyOS Loop: Cumulative Exam $\\to$ Drill weak sub-topics in 936-Q Bank $\\to$ Timed Unit Tests $\\to$ Fresh Final!',
        },
        {
          narration:
            'You have put in the work, you know the geometry behind every formula, and you know every trap to avoid. Stay calm, read carefully, show clear steps, and trust your preparation. You are going to crush this AP Calculus AB Semester 1 Final—good luck!',
          caption: 'You are ready! Go crush your AP Calculus AB Semester 1 Final!',
          callout: 'Final Review Complete',
        },
      ],
    },
  ],
};
