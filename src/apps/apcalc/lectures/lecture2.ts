import type { LectureDefinition } from './types';

export const LECTURE_2: LectureDefinition = {
  id: 'lecture-2-derivatives',
  number: 2,
  shortLabel: 'Unit 2',
  title: 'Unit 2: Differentiation Rules & Techniques',
  subtitle:
    'Derivative definition, differentiability vs. continuity, Power/Product/Quotient/Chain rules, trig/exp/log/inverse-trig, implicit & logarithmic differentiation, higher-order derivatives, and local linearization.',
  sourceCoverage: 'Hughes-Hallett §2.2–2.6, §3.1–3.9 • Review Packet #8, #11, #12, #14–#17',
  relatedModules: ['module-2'],
  accent: 'indigo',
  scenes: [
    {
      id: 'l2-s1',
      title: 'The Derivative Function & Recognizing Limit Definitions',
      tag: 'INTUITION',
      headline: 'Turning Slopes at Every Point Into a Brand-New Function f′(x)',
      visual: 'derivative-slope',
      equations: [
        { latex: "f'(x) = \\lim_{h\\to 0}\\frac{f(x+h) - f(x)}{h}, \\qquad f'(a) = \\lim_{x\\to a}\\frac{f(x) - f(a)}{x - a}", label: 'Two Limit Definitions', revealAtBeat: 1 },
        { latex: '\\lim_{h\\to 0}\\frac{(3+h)^4 - 81}{h} = \\left.\\frac{d}{dx}(x^4)\\right|_{x=3} = 4(3)^3 = 108', label: 'AP Disguised Derivative', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Welcome to Unit 2: Differentiation Rules and Techniques. In Unit 1, we used limits to compute the tangent slope at one single point. Now we upgrade that idea into a slope-generating machine called the derivative function, f prime of x. Plug any x-value into f prime of x, and it instantly outputs the exact steepness of the original curve f at that location.',
          caption: '$f\'(x)$ is a function whose output at $x$ equals the exact tangent slope of $f$ at $x$.',
        },
        {
          narration:
            'Memorize BOTH forms of the limit definition of the derivative on screen: the h-approaches-zero form and the alternate x-approaches-a form. On the AP exam and your Semester 1 final, you will almost certainly see a scary-looking limit that is actually a derivative in disguise! Do NOT expand a fourth or fifth power by hand.',
          caption: 'Memorize both limit definitions to spot disguised derivatives immediately.',
          highlightEq: 0,
        },
        {
          narration:
            'Look at the classic example: the limit as h approaches zero of 3 plus h to the fourth minus 81, all over h. Spot the blueprint: 81 is 3 to the fourth, so this is literally f prime of 3 for the function f of x equals x to the fourth! Using the Power Rule, f prime of x is 4 x cubed, so plugging in 3 immediately yields 4 times 27 equals 108 in five seconds flat.',
          caption: 'Spot $f(x)=x^4$ and $a=3 \\implies f\'(3) = 4(3)^3 = 108$ without expanding!',
          highlightEq: 1,
          callout: '5-Second AP Shortcut',
        },
        {
          narration:
            'Over the next seventeen minutes, we will sharpen every differentiation weapon you need: differentiability versus continuity, rewriting radicals before Power Rule, Product and Quotient rules, tangent lines and local linearization, nested Chain Rule and table compositions, all trig, inverse trig, exponential, and log rules, implicit and logarithmic differentiation, and higher-order derivatives.',
          caption: 'Unit 2 roadmap: Complete symbolic, tabular, implicit & logarithmic fluency.',
        },
      ],
    },
    {
      id: 'l2-s2',
      title: 'Differentiability vs. Continuity & Piecewise Smoothness',
      tag: 'CORE RULE',
      headline: 'Smooth Means Matching Values AND Matching Slopes',
      visual: 'limit-discontinuities',
      equations: [
        { latex: '\\text{Differentiable at } c \\implies \\text{Continuous at } c \\qquad (\\text{Converse is FALSE!})', label: 'One-Way Implication', revealAtBeat: 0 },
        { latex: 'f(x) = \\begin{cases} 2 - x & x \\le 1 \\\\ x^2 - 2x + 2 & x > 1 \\end{cases} \\implies f(1)=1,\\; f\'_-(1)=-1 \\neq 0 = f\'_+(1)', label: 'Packet #12 Corner', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Here is one of the most tested conceptual laws from Hughes-Hallett Section 2.6: differentiability ALWAYS implies continuity, but continuity does NOT imply differentiability! If a curve is smooth enough to have a unique non-vertical tangent line at c, it cannot possibly be broken there. However, a completely unbroken curve can still fail to be differentiable in three distinct ways.',
          caption: 'Differentiable $\\implies$ Continuous. Continuous $\\not\\implies$ Differentiable!',
          highlightEq: 0,
        },
        {
          narration:
            'Know all four ways a derivative can fail to exist at x equals c: first, any discontinuity (hole, jump, or vertical asymptote); second, a sharp corner where the left and right slopes are finite but unequal, like absolute value of x at zero; third, a cusp where the slopes blow up to negative infinity on one side and positive infinity on the other, like x to the two-thirds; and fourth, a vertical tangent line like cube root of x at zero.',
          caption: '4 ways $f\'(c)$ DNE: Discontinuity, Corner, Cusp ($x^{2/3}$), or Vertical Tangent ($x^{1/3}$).',
        },
        {
          narration:
            'Let us walk through Review Packet Problem 12. We have 2 minus x for x less than or equal to 1, and x squared minus 2x plus 2 for x greater than 1. Step one—always check continuity first! Plugging x equals 1 into both pieces gives 2 minus 1 equals 1, and 1 minus 2 plus 2 equals 1. So f IS continuous at x equals 1. Step two—compare one-sided derivatives! On the left, f prime is negative 1. On the right, f prime is 2x minus 2, which at x equals 1 equals zero. Because negative 1 does not equal zero, there is a sharp corner, so f is continuous but NOT differentiable at x equals 1.',
          caption: 'Packet #12: Continuous ($1=1$), NOT differentiable ($f\'_-(1) = -1 \\neq 0 = f\'_+(1)$).',
          highlightEq: 1,
          callout: 'Packet #12 Walkthrough',
        },
        {
          narration:
            'And if a problem asks you to find TWO constants a and b that make a piecewise function differentiable at x equals c, set up two equations: match the derivatives first to solve for the slope constant a, then match the function values at c to solve for the intercept constant b. Two conditions, two equations, guaranteed exact answer.',
          caption: 'Solving for $(a, b)$ for differentiability: match slopes first ($f\'_- = f\'_+$), then match $y$-values!',
        },
      ],
    },
    {
      id: 'l2-s3',
      title: 'Power Rule, Rewrite Shortcuts, Product & Quotient Rules',
      tag: 'WORKED EXAMPLE',
      headline: 'Algebraic Rewrite First Saves Half Your Work',
      visual: 'derivative-slope',
      equations: [
        { latex: 'v(x) = x\\sqrt{x} + \\frac{1}{x^2\\sqrt{x}} = x^{3/2} + x^{-5/2} \\implies v\'(x) = \\frac{3}{2}x^{1/2} - \\frac{5}{2}x^{-7/2}', label: 'Rewrite First (Packet #11c)', revealAtBeat: 0 },
        { latex: "(uv)' = u'v + uv', \\qquad \\left(\\frac{u}{v}\\right)' = \\frac{v u' - u v'}{v^2}", label: 'Product & Quotient Rules', revealAtBeat: 1 },
        { latex: "h(x) = \\frac{x+2}{x-1} \\implies h'(x) = \\frac{1(x-1) - (x+2)(1)}{(x-1)^2} = \\frac{-3}{(x-1)^2}", label: 'Packet #11b', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Before you grab the Product or Quotient Rule, pause for two seconds and ask: can I rewrite this as simple powers of x? Look at Review Packet Problem 11 part c: x times square root of x plus 1 over x squared times square root of x. Rewrite that immediately as x to the three halves plus x to the negative five halves! Now the Power Rule gives three halves x to the one half minus five halves x to the negative seven halves in one clean line, zero Quotient Rule needed.',
          caption: 'Rewrite radicals and monomial denominators as $x^p$ BEFORE differentiating!',
          highlightEq: 0,
        },
        {
          narration:
            'When factors genuinely cannot be combined, we use the Product Rule and Quotient Rule from Hughes-Hallett Section 3.3. Never make the deadly rookie mistake of differentiating a product by multiplying the derivatives! Product Rule says u prime v plus u v prime. Quotient Rule says low d-high minus high d-low, all over low squared—and notice the minus sign makes the order in the numerator sacred.',
          caption: 'Never differentiate a product as $u\'v\'$! Use $u\'v + uv\'$ and $\\frac{vu\' - uv\'}{v^2}$.',
          highlightEq: 1,
        },
        {
          narration:
            'Let us check Packet Problem 11 part b: h of x equals x plus 2 over x minus 1. Low is x minus 1, d-high is 1, minus high which is x plus 2 times d-low which is 1, all over x minus 1 squared. Distribute the negative sign carefully: x minus 1 minus x minus 2 equals negative 3 over x minus 1 squared. Notice how clean that stays when you leave the denominator factored!',
          caption: 'Packet #11(b): Keep the denominator factored as $(x-1)^2$—never expand it unnecessarily.',
          highlightEq: 2,
        },
        {
          narration:
            'And for Packet Problem 11 part a—G of s equals s squared plus s plus 1 times s squared plus 2—you can use Product Rule to get 2s plus 1 times s squared plus 2, plus s squared plus s plus 1 times 2s, which collects to 4 s cubed plus 3 s squared plus 6 s plus 2. If you only need a numerical slope like G prime of 1, plug s equals 1 directly into the unsimplified Product Rule to dodge expansion errors!',
          caption: 'Pro tip: for numerical $f\'(a)$, plug $a$ in right after applying Product/Quotient Rule!',
          callout: 'Skip Messy Expansion',
        },
      ],
    },
    {
      id: 'l2-s4',
      title: 'Tangent Lines, Normal Lines & Local Linearization',
      tag: 'WORKED EXAMPLE',
      headline: 'Zooming In Until Every Smooth Curve Looks Like a Line',
      visual: 'secant-tangent',
      equations: [
        { latex: 'y - y_0 = f\'(x_0)(x - x_0) \\qquad \\Longleftrightarrow \\qquad L(x) = f(a) + f\'(a)(x - a)', label: 'Tangent Line / Linearization (HH §3.9)', revealAtBeat: 0 },
        { latex: 'y = \\frac{\\sqrt{x}}{x+1} \\text{ at } (4, 0.4): \\quad m = \\frac{\\frac{1}{4}(5) - 2}{25} = -\\frac{3}{100} \\implies y = -\\frac{3}{100}x + \\frac{13}{25}', label: 'Packet #8c', revealAtBeat: 1 },
        { latex: 'f\'\' > 0 \\text{ (concave up)} \\implies L(x) \\text{ UNDERESTIMATES } f(x); \\quad f\'\' < 0 \\implies \\text{OVERESTIMATES}', label: 'Concavity Error Rule', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'Writing a tangent line equation requires exactly two ingredients: a point x naught, y naught, and a slope m equals f prime of x naught. Put them straight into point-slope form: y minus y naught equals m times x minus x naught. On the AP exam, leaving a tangent line in point-slope form is completely accepted unless the question specifically asks for slope-intercept form or a y-intercept.',
          caption: 'Two ingredients for every tangent line: point $(x_0, y_0)$ and slope $m = f\'(x_0)$.',
          highlightEq: 0,
        },
        {
          narration:
            'Look at Review Packet Problem 8 part c: find the tangent line to y equals root x over x plus 1 at 4 comma 0.4. Quotient Rule gives one over 2 root x times x plus 1, minus root x times 1, all over x plus 1 squared. Plug in x equals 4 right away: one fourth times 5 is five fourths, minus 2 is negative three fourths, divided by 25 equals negative 3 over 100. Point-slope form then simplifies to y equals negative 3 over 100 x plus 13 over 25.',
          caption: 'Packet #8(c): plug $x = 4$ into $y\'$ immediately $\\implies m = -\\frac{3}{100}$.',
          highlightEq: 1,
        },
        {
          narration:
            'If a question asks for the NORMAL line instead of the tangent line, it simply means the line perpendicular to the tangent line at the same point—so flip the slope and change its sign to negative 1 over m. And if it asks where a curve has a horizontal tangent line, like Packet Problem 8 part b with 1 minus x cubed at zero, set f prime of x equal to zero!',
          caption: 'Normal slope = $-1/m_{\\text{tan}}$. Horizontal tangent $\\iff f\'(x) = 0$.',
        },
        {
          narration:
            'Hughes-Hallett Section 3.9 calls the tangent line the Local Linearization L of x, because near x equals a, a smooth curve hugs its tangent line tightly. For instance, near a equals 4, square root of 4.1 is approximately 2 plus one fourth times 0.1, which is 2.025. And here is the favorite AP follow-up question: is that an overestimate or underestimate? Look at concavity! Since square root of x is concave down, its tangent line sits ABOVE the curve, so L of x is an overestimate. For concave-up curves, the tangent sits below, giving an underestimate.',
          caption: 'Concave down ($f\'\'<0$) $\\implies$ tangent sits above $\\implies$ overestimate. Concave up $\\implies$ underestimate!',
          highlightEq: 2,
          callout: 'AP Concavity Trap',
        },
      ],
    },
    {
      id: 'l2-s5',
      title: 'The Chain Rule: Peeling Nested Layers & Table Compositions',
      tag: 'CORE RULE',
      headline: 'Differentiate the Outside, Keep the Inside, Multiply by Inside′',
      visual: 'chain-layers',
      equations: [
        { latex: '\\frac{d}{dx}\\bigl[f(g(x))\\bigr] = f\'(g(x)) \\cdot g\'(x)', label: 'Chain Rule', revealAtBeat: 0 },
        { latex: 'y = \\tan^2(x^3) \\implies y\' = 2\\tan(x^3) \\cdot \\sec^2(x^3) \\cdot 3x^2 = 6x^2\\tan(x^3)\\sec^2(x^3)', label: '3-Layer Nesting (Packet #14d)', revealAtBeat: 1 },
        { latex: "h(x) = f(g(x)) \\implies h'(1) = f'(g(1)) \\cdot g'(1) = f'(2) \\cdot 6 = 5 \\cdot 6 = 30", label: 'Table Chain Rule (Packet #15)', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'The Chain Rule from Hughes-Hallett Section 3.4 is the single most used differentiation rule in all of calculus. Think of nested functions like Russian nesting dolls or layers of an onion. You peel strictly from the outermost layer inward: differentiate the outer shell while leaving the inside completely untouched, then multiply by the derivative of the next layer in, repeating until you hit plain x.',
          caption: 'Peel strictly outside-in: $f\'(\\text{inside}) \\cdot (\\text{inside})\'$. Never touch the inside during the outer step!',
          highlightEq: 0,
        },
        {
          narration:
            'Look at Review Packet Problem 14 part d: y equals tangent squared of x cubed. Rewrite it mentally as brackets tangent of x cubed closed squared so you clearly see THREE layers: squaring on the outside, tangent in the middle, and x cubed at the core. Peel layer one: 2 times tangent of x cubed. Multiply by layer two: secant squared of x cubed. Multiply by layer three: 3 x squared. Combine the coefficients to get 6 x squared tangent of x cubed secant squared of x cubed.',
          caption: 'Packet #14(d) has 3 layers: $(\\cdot)^2 \\to \\tan(\\cdot) \\to x^3 \\implies 6x^2\\tan(x^3)\\sec^2(x^3)$.',
          highlightEq: 1,
        },
        {
          narration:
            'Similarly, in Packet Problem 14 part c—y minus 6 over y plus 7 all cubed—combine the Power Chain Rule on the outside with the Quotient Rule on the inside! The outer layer brings down the 3 and lowers the exponent to 2, while the inner Quotient Rule produces 13 over y plus 7 squared. Multiplying gives 39 times y minus 6 squared all over y plus 7 to the fourth power.',
          caption: 'Packet #14(c): Power Chain Rule outside $\\times$ Quotient Rule inside $= \\frac{39(y-6)^2}{(y+7)^4}$.',
        },
        {
          narration:
            'Now check Packet Problem 15, the classic AP table composition problem. You are given a small table of values for f, g, f prime, and g prime at x equals 1, 2, and 3, and asked for h prime of 1 where h is f of g of x. Write the Chain Rule skeleton first: f prime of g of 1, times g prime of 1. Look up g of 1—that is 2! So you need f prime of 2, NOT f prime of 1! From row 2, f prime of 2 is 5, times g prime of 1 which is 6, giving 30. Never evaluate the outer derivative at the original x!',
          caption: 'Table Chain Rule trap: look up $g(1)$ first, then jump to row $x = g(1)$ to read $f\'(g(1))$!',
          highlightEq: 2,
          callout: 'Packet #15 Table Trap',
        },
      ],
      checkpoint: {
        question: 'Differentiate $y = \\cos^3(4x)$. Watch both the minus sign and inner constant!',
        choices: ['$-12\\cos^2(4x)\\sin(4x)$', '$12\\cos^2(4x)\\sin(4x)$', '$-3\\cos^2(4x)\\sin(4x)$', '$-12\\sin^2(4x)$'],
        correctIndex: 0,
        explanation: 'Three layers: $3\\cos^2(4x) \\cdot (-\\sin(4x)) \\cdot 4 = -12\\cos^2(4x)\\sin(4x)$.',
      },
    },
    {
      id: 'l2-s6',
      title: 'Trig, Exponential, Logarithmic & Inverse Trig Mastery',
      tag: 'CORE RULE',
      headline: 'Every Transcendental Derivative Pattern in One Place',
      visual: 'chain-layers',
      equations: [
        { latex: '(\\sin u)\' = \\cos u\\,u\',\\; (\\tan u)\' = \\sec^2 u\\,u\',\\; (\\sec u)\' = \\sec u\\tan u\\,u\' \\quad (\\text{co-funcs get } -)', label: 'All 6 Trig Rules', revealAtBeat: 0 },
        { latex: '(e^u)\' = e^u u\', \\qquad (b^u)\' = (\\ln b)\\,b^u u\', \\qquad (\\ln u)\' = \\frac{u\'}{u}', label: 'Exp & Log Rules (Packet #14h, j)', revealAtBeat: 1 },
        { latex: '(\\arcsin u)\' = \\frac{u\'}{\\sqrt{1-u^2}}, \\qquad (\\arctan u)\' = \\frac{u\'}{1+u^2}', label: 'Inverse Trig (Packet #14g)', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Let us lock down every single transcendental derivative from Hughes-Hallett Sections 3.2, 3.5, and 3.6 so you never hesitate on exam day. For the six trig functions, use the co-function minus rule: every trig function starting with the letter c—cosine, cotangent, and cosecant—ALWAYS gets a negative sign in its derivative! Sine goes to cosine, tangent goes to secant squared, secant goes to secant tangent, and their three co-partners mirror them with minus signs.',
          caption: 'Co-function rule: $(\\cos)\'$, $(\\cot)\'$, and $(\\csc)\'$ ALWAYS carry a minus sign!',
          highlightEq: 0,
        },
        {
          narration:
            'For exponentials and logarithms, e to the u is its own derivative times u prime. When the base is ANY other positive number b—like Packet Problem 14 part j, 2 to the negative t squared—you MUST multiply by natural log of the base! So 2 to the negative t squared differentiates to natural log of 2, times 2 to the negative t squared, times negative 2t. Never apply the Power Rule to an exponential where the variable sits in the exponent!',
          caption: 'Packet #14(j): $(2^{-t^2})\' = (\\ln 2)\\cdot 2^{-t^2}\\cdot (-2t)$. Never use Power Rule on $b^x$!',
          highlightEq: 1,
        },
        {
          narration:
            'For logarithms, always expand using log laws BEFORE differentiating! Look at Packet Problem 14 part h: natural log of x squared times e to the x. Instead of a messy Product Rule inside a fraction, split it immediately into 2 natural log of x plus x! Now the derivative is simply 2 over x plus 1. And for inverse trig—like Packet Problem 14 part g, arcsin of e to the x—use u prime over the square root of 1 minus u squared, giving e to the x over the square root of 1 minus e to the 2x.',
          caption: 'Expand $\\ln(x^2 e^x) = 2\\ln x + x \\implies \\frac{2}{x} + 1$. For $\\arcsin(e^x)$, note $(e^x)^2 = e^{2x}$!',
          highlightEq: 2,
          callout: 'Log Laws Save Minutes',
        },
        {
          narration:
            'Quick memory trick for the two must-know inverse trig formulas: arcsin has a square root and a minus sign—1 over square root of 1 minus u squared—while arctan has NO square root and a PLUS sign—1 over 1 plus u squared. And arccos is just negative arcsin! Know those three cold because they reappear in reverse during Integration in Unit 5.',
          caption: '$\\arcsin$: root & minus ($\\frac{u\'}{\\sqrt{1-u^2}}$). $\\arctan$: no root & plus ($\\frac{u\'}{1+u^2}$).',
        },
      ],
    },
    {
      id: 'l2-s7',
      title: 'Implicit Differentiation',
      tag: 'WORKED EXAMPLE',
      headline: 'Finding dy/dx When You Cannot Solve for y Explicitly',
      visual: 'implicit-curve',
      equations: [
        { latex: 'x^3 + x^2 y + 4y^2 = 6 \\implies 3x^2 + (2xy + x^2 y\') + 8y y\' = 0', label: 'Differentiate Term-by-Term (Packet #16a)', revealAtBeat: 1 },
        { latex: "y'(x^2 + 8y) = -3x^2 - 2xy \\implies \\frac{dy}{dx} = \\frac{-3x^2 - 2xy}{x^2 + 8y}", label: 'Collect & Factor y′', revealAtBeat: 2 },
        { latex: '4\\cos x\\sin y = 1 \\implies -4\\sin x\\sin y + 4\\cos x\\cos y\\,y\' = 0 \\implies y\' = \\tan x\\tan y', label: 'Trig Implicit (Packet #16c)', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'Sometimes x and y are tangled together in an equation like a circle or Review Packet Problem 16, where solving explicitly for y is impossible or ugly. Implicit differentiation from Hughes-Hallett Section 3.7 solves this effortlessly using one single mindset: treat y as a hidden function y of x, so by the Chain Rule, EVERY time you differentiate a term containing y, multiply by dy dx!',
          caption: 'Implicit rule: differentiate w.r.t. $x$, attaching $\\frac{dy}{dx}$ every time you differentiate $y$.',
        },
        {
          narration:
            'Walk through Packet Problem 16 part a: x cubed plus x squared y plus 4 y squared equals 6. Watch two common traps right here! First, x squared times y is a PRODUCT of two functions of x, so you MUST use Product Rule: 2xy plus x squared y prime. Second, the derivative of the constant 6 on the right-hand side is ZERO—never forget to differentiate the right side!',
          caption: 'Watch BOTH traps: Product Rule on $x^2 y$, and $\\frac{d}{dx}(6) = 0$!',
          highlightEq: 0,
        },
        {
          narration:
            'Now run the three-step algebra finish: keep every term containing y prime on the left, move all non-y-prime terms to the right, factor out y prime, and divide! That gives y prime equals negative 3 x squared minus 2xy, all over x squared plus 8y. And notice: if a question ONLY asks for the numerical slope at a point like 1 comma 1, plug x equals 1 and y equals 1 in IMMEDIATELY after differentiating—it saves a whole line of algebra!',
          caption: 'Need numerical slope at $(x_0, y_0)$? Plug in $(x_0, y_0)$ right after differentiating!',
          highlightEq: 1,
        },
        {
          narration:
            'Look at Packet Problem 16 part c as well: 4 cosine x sine y equals 1. Apply Product Rule to cosine x times sine y: negative 4 sine x sine y plus 4 cosine x cosine y times y prime equals zero. Solving for y prime gives sine x sine y over cosine x cosine y, which simplifies miraculously to tangent x times tangent y! Also remember: horizontal tangents occur where the numerator of dy dx is zero, while vertical tangents occur where the denominator of dy dx is zero.',
          caption: 'Packet #16(c): $y\' = \\frac{\\sin x\\sin y}{\\cos x\\cos y} = \\tan x\\tan y$.',
          highlightEq: 2,
          callout: 'Horizontal vs. Vertical Tangents',
        },
      ],
    },
    {
      id: 'l2-s8',
      title: 'Logarithmic Differentiation: Variable Base & Variable Exponent',
      tag: 'WORKED EXAMPLE',
      headline: 'Taming Functions Like xᶜᵒˢ ˣ and xˣ',
      visual: 'implicit-curve',
      equations: [
        { latex: 'y = x^{\\cos x} \\implies \\ln y = \\cos x \\cdot \\ln x', label: 'Step 1: Take ln of Both Sides', revealAtBeat: 1 },
        { latex: "\\frac{1}{y}\\frac{dy}{dx} = (-\\sin x)\\ln x + \\cos x \\cdot \\frac{1}{x}", label: 'Step 2: Implicit + Product Rule', revealAtBeat: 2 },
        { latex: "\\frac{dy}{dx} = x^{\\cos x}\\left(\\frac{\\cos x}{x} - \\sin x\\ln x\\right)", label: 'Step 3: Multiply by y (Packet #14i)', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'What do you do when the variable x sits in BOTH the base AND the exponent, like y equals x to the cosine x in Review Packet Problem 14 part i? You CANNOT use Power Rule because the exponent is not constant. You CANNOT use the exponential rule b to the u because the base is not constant. The only clean weapon is Logarithmic Differentiation!',
          caption: 'Variable in BOTH base and exponent ($f(x)^{g(x)}$)? Neither Power nor Exponential rule works—use $\\ln$!',
        },
        {
          narration:
            'Step one: take the natural logarithm of both sides. By the power property of logs, the exponent drops down in front as a clean product: natural log of y equals cosine x times natural log of x. That single move converts an illegal variable-exponent tower into an ordinary Product Rule!',
          caption: 'Step 1: $\\ln y = g(x)\\ln(f(x))$ pulls the exponent down into a product.',
          highlightEq: 0,
        },
        {
          narration:
            'Step two: differentiate both sides implicitly with respect to x. The left-hand side is ALWAYS 1 over y times dy dx. On the right-hand side, apply Product Rule to cosine x times natural log of x: derivative of cosine is negative sine x times natural log of x, plus cosine x times 1 over x.',
          caption: 'Step 2: Left side becomes $\\frac{y\'}{y}$; differentiate right side with Product Rule.',
          highlightEq: 1,
        },
        {
          narration:
            'Step three—the step students most frequently forget—multiply BOTH sides by y, and replace y with the original formula x to the cosine x! That gives your exact final answer: x to the cosine x times parentheses cosine x over x minus sine x natural log of x. Test the same three steps on y equals x to the x and you instantly get x to the x times natural log of x plus 1.',
          caption: 'Step 3: Multiply by $y$ and substitute the original $f(x)^{g(x)}$ back in!',
          highlightEq: 2,
          callout: 'Packet #14(i) Mastered',
        },
      ],
    },
    {
      id: 'l2-s9',
      title: 'Higher-Order Derivatives & Cyclic Shortcuts',
      tag: 'WORKED EXAMPLE',
      headline: 'Computing f″(x) Cleanly Without Quotient-Rule Explosions',
      visual: 'derivative-slope',
      equations: [
        { latex: 'y = \\frac{x^2}{x+1} = x - 1 + \\frac{1}{x+1} \\implies y\' = 1 - (x+1)^{-2} \\implies y\'\' = \\frac{2}{(x+1)^3}', label: 'Long-Division Shortcut (Packet #17a)', revealAtBeat: 1 },
        { latex: 'y = \\theta\\sin\\theta \\implies y\' = \\theta\\cos\\theta + \\sin\\theta \\implies y\'\' = -\\theta\\sin\\theta + 2\\cos\\theta', label: 'Product Rule Twice (Packet #17b)', revealAtBeat: 2 },
        { latex: '(\\sin x)^{(n)} \\text{ cycles every } 4: \\; \\sin x \\to \\cos x \\to -\\sin x \\to -\\cos x \\to \\sin x', label: 'Modulo-4 Trig Cycle', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'Higher-order derivatives simply mean differentiating again: f double prime is the derivative of f prime, which we will use heavily in Unit 3 as acceleration and in Unit 4 as concavity. The secret to clean second derivatives is simplifying f prime BEFORE differentiating a second time!',
          caption: 'Always simplify $f\'(x)$ before computing $f\'\'(x)$!',
        },
        {
          narration:
            'Look at Review Packet Problem 17 part a: find y prime and y double prime for y equals x squared over x plus 1. If you use Quotient Rule twice blindly, you drown in fourth powers. Instead, use polynomial division—or write x squared as x squared minus 1 plus 1—to rewrite y as x minus 1 plus 1 over x plus 1! Now differentiate effortlessly: y prime is 1 minus x plus 1 to the negative 2, and y double prime is positive 2 over x plus 1 cubed!',
          caption: 'Packet #17(a) shortcut: $y = x - 1 + (x+1)^{-1} \\implies y\'\' = \\frac{2}{(x+1)^3}$ in 2 lines!',
          highlightEq: 0,
          callout: 'Packet #17(a) Shortcut',
        },
        {
          narration:
            'In Packet Problem 17 part b, y equals theta sine theta. One Product Rule gives y prime equals theta cosine theta plus sine theta. Differentiate again: Product Rule on theta cosine theta gives cosine theta minus theta sine theta, plus the derivative of sine theta which is another cosine theta! Combine the two cosine terms to get negative theta sine theta plus 2 cosine theta.',
          caption: 'Packet #17(b): combine like terms to get $y\'\' = -\\theta\\sin\\theta + 2\\cos\\theta$.',
          highlightEq: 1,
        },
        {
          narration:
            'Finally, watch for high-order cycle questions like the 27th derivative of sine x or the 4th derivative of e to the negative 2x. Sine and cosine repeat every four derivatives, so divide the order by 4 and look at the remainder: 27 mod 4 is 3, so the 27th derivative of sine x matches the 3rd derivative, which is negative cosine x. For e to the k x, the nth derivative simply multiplies by k to the n!',
          caption: 'For high trig derivatives, compute $n \\bmod 4$. For $(e^{kx})^{(n)}$, get $k^n e^{kx}$.',
          highlightEq: 2,
        },
      ],
    },
    {
      id: 'l2-s10',
      title: 'Unit 2 Differentiation Playbook',
      tag: 'EXAM PLAYBOOK',
      headline: 'Choosing the Fastest Clean Rule on Sight',
      visual: 'chain-layers',
      equations: [
        { latex: '\\text{1. Rewrite/Expand} \\to \\text{2. Match Structure (Prod / Quot / Chain)} \\to \\text{3. Implicit / Log Diff}', label: 'Unit 2 Rule Selector', revealAtBeat: 1 },
      ],
      beats: [
        {
          narration:
            'Before you leave Unit 2, take thirty seconds to review your differentiation instinct check. Accuracy on the calculus final comes down to recognizing the outer structure of a function in the first two seconds before your pen even moves.',
          caption: 'Identify outer structure FIRST before taking a single derivative.',
        },
        {
          narration:
            'Ask three rapid questions in order. First: can I simplify first with exponent laws, fraction splitting, or log laws? Second: what is the outermost operation—a product, a quotient, or a nested composite needing the Chain Rule? Third: is y mixed implicitly with x, or is x sitting in both base and exponent requiring logarithmic differentiation?',
          caption: 'Simplify first $\\to$ spot outer rule $\\to$ check implicit or variable-exponent $\\ln$ diff.',
          highlightEq: 0,
        },
        {
          narration:
            'Double-check the four signs and constants students drop most often under time pressure: the minus sign on co-functions cosine, cotangent, and cosecant; the natural log of b factor on non-e exponentials; the Chain Rule inner derivative u prime; and differentiating the constant on the right side of an implicit equation to zero.',
          caption: 'Top 4 sign/factor checks: co-function minus, $\\ln b$ on $b^u$, inner $u\'$, and $\\frac{d}{dx}(C)=0$.',
        },
        {
          narration:
            'Head into Unit 2’s 156-problem Practice Bank or Computer-Only Rapid-Fire Trainer to drill these rules until they are automatic, and then meet me in Lecture 3 where we put derivatives into motion with Kinematics and Related Rates!',
          caption: 'Unit 2 Complete! Next up: Lecture 3 — Motion & Related Rates.',
          callout: 'Unit 2 Complete',
        },
      ],
    },
  ],
};
