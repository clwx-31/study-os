import type { LectureDefinition } from './types';

export const LECTURE_3: LectureDefinition = {
  id: 'lecture-3-motion-rr',
  number: 3,
  shortLabel: 'Unit 3',
  title: 'Unit 3: Motion & Related Rates',
  subtitle:
    'Position, velocity, acceleration, projectile kinematics, speeding up vs. slowing down, total distance, derivative units/marginality, and the complete 5-step Related Rates method.',
  sourceCoverage: 'Hughes-Hallett §2.1, §2.4–2.5, §4.5–4.6 • Review Packet #9, #13, #18–#21',
  relatedModules: ['module-3'],
  accent: 'violet',
  scenes: [
    {
      id: 'l3-s1',
      title: 'Position, Velocity, Speed & Acceleration',
      tag: 'INTUITION',
      headline: 'Translating English Motion Words Into Calculus Equations',
      visual: 'particle-motion',
      equations: [
        { latex: 'v(t) = s\'(t), \\qquad \\text{Speed} = |v(t)|, \\qquad a(t) = v\'(t) = s\'\'(t)', label: 'Kinematics Triad', revealAtBeat: 0 },
        { latex: '\\text{Displacement} = s(b) - s(a), \\qquad \\text{Total Distance} = \\sum |\\Delta s_i| = \\int_a^b |v(t)|\\,dt', label: 'Displacement vs. Distance', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Welcome to Unit 3: Rectilinear Motion and Related Rates. Everything in this unit is about how changing quantities in the real world connect through time derivatives d over dt. Let us start with linear motion along an axis. Position s of t tells you WHERE the particle is. Velocity v of t equals s prime of t tells you how fast AND in which direction it is moving. Acceleration a of t equals v prime of t equals s double prime of t tells you how fast the velocity itself is changing.',
          caption: '$s(t)$ = position, $v(t) = s\'(t)$ = signed velocity, $|v(t)|$ = speed, $a(t) = v\'(t)$ = acceleration.',
          highlightEq: 0,
        },
        {
          narration:
            'Know the exact English-to-math dictionary cold for exam day. "Initially" means t equals zero. "At the origin" or "hits the ground" means s of t equals zero. "At rest" or "maximum height" means v of t equals zero. "Moving right or upward" means v of t is positive; "moving left or downward" means v of t is negative. And "changes direction" requires v of t to actually CHANGE SIGN—not merely touch zero like t minus 4 squared!',
          caption: 'Direction change requires $v(t)$ to CHANGE SIGN—touching $0$ with even multiplicity does not reverse motion!',
        },
        {
          narration:
            'Also separate displacement from total distance traveled. Displacement on the interval from a to b is simply final position minus initial position, s of b minus s of a—backward motion cancels forward motion. Total distance traveled NEVER cancels! You MUST find every time t inside the interval where v of t equals zero and changes sign, split the trip at those turning points, and add the absolute value of each leg.',
          caption: 'Total distance: find sign-change zeros of $v(t)$, split the interval, and sum $|\\Delta s|$ on each leg!',
          highlightEq: 1,
          callout: 'AP Classic Distinction',
        },
        {
          narration:
            'In this seventeen-minute lecture, we will work through vertical projectile motion from Packet Problems 9 and 13, speeding up versus slowing down in Packet Problem 18, contextual units and marginality from Hughes-Hallett Section 2.4 and 4.5, and EVERY major Related Rates archetype: spheres, shadows, moving ships, sliding ladders, conical tanks, and camera elevation angles.',
          caption: 'Unit 3 roadmap: Kinematics, Speeding Up/Slowing Down, Units/Marginality & Related Rates.',
        },
      ],
    },
    {
      id: 'l3-s2',
      title: 'Vertical Projectile Motion (Packet #9 & #13)',
      tag: 'WORKED EXAMPLE',
      headline: 'Peak Height, Turning Times & Symmetric Up/Down Velocities',
      visual: 'particle-motion',
      equations: [
        { latex: 's(t) = 80t - 16t^2 \\implies v(t) = 80 - 32t = 0 \\implies t = 2.5\\text{ s},\\; s(2.5) = 100\\text{ ft}', label: 'Max Height (Packet #13a)', revealAtBeat: 1 },
        { latex: '80t - 16t^2 = 96 \\implies (t-2)(t-3) = 0 \\implies v(2) = +16\\text{ ft/s},\\; v(3) = -16\\text{ ft/s}', label: 'Height 96 ft (Packet #13b)', revealAtBeat: 2 },
        { latex: 'H(t) = 58t - 0.83t^2 = 0 \\implies t = \\frac{58}{0.83} \\approx 69.88\\text{ s}, \\quad v(t_{\\text{hit}}) = -58\\text{ m/s}', label: 'Lunar Impact (Packet #9b)', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'Let us solve Review Packet Problems 13 and 9 back-to-back because they capture every vertical projectile variation you can face. In Problem 13, a ball is launched straight up from the ground at 80 feet per second, with height s of t equals 80 t minus 16 t squared. Part a asks for the time of maximum height and the maximum height itself.',
          caption: 'Packet #13: $s(t) = 80t - 16t^2$. Peak height occurs at the instant $v(t) = 0$.',
        },
        {
          narration:
            'At the very top of its arc, the ball pauses for an instant before falling back down, so velocity equals zero! Differentiate to get v of t equals 80 minus 32 t. Setting 80 minus 32 t equal to zero gives t equals 2.5 seconds. Now plug 2.5 back into the POSITION function s—not v!—to get 80 times 2.5 minus 16 times 6.25, which is 200 minus 100 equals 100 feet.',
          caption: '$v(t) = 80 - 32t = 0 \\implies t = 2.5\\text{ s} \\implies s(2.5) = 100\\text{ ft}$.',
          highlightEq: 0,
        },
        {
          narration:
            'Part b asks for the ball’s velocity when it is 96 feet above the ground on the way up AND on the way down. Set position s of t equal to 96: 16 t squared minus 80 t plus 96 equals zero. Divide everything by 16 to get t squared minus 5t plus 6 equals zero, which factors cleanly into t minus 2 times t minus 3 equals zero! At t equals 2 seconds (on the way up), v of 2 equals positive 16 feet per second. At t equals 3 seconds (on the way down), v of 3 equals negative 16 feet per second—equal and opposite by gravitational symmetry!',
          caption: 'Same height on the way up and down $\\implies$ exact opposite velocities ($+16$ and $-16\\text{ ft/s}$)!',
          highlightEq: 1,
        },
        {
          narration:
            'That exact same symmetry shines in Packet Problem 9 for the lunar projectile H of t equals 58 t minus 0.83 t squared. Factor out t to find when it returns to ground: t equals 58 divided by 0.83, roughly 69.88 seconds. Plug that impact time into v of t equals 58 minus 1.66 t, and notice 1.66 is literally 2 times 0.83, so the 0.83 cancels cleanly leaving 58 minus 2 times 58 equals negative 58 meters per second—exact negative of the launch speed!',
          caption: 'Packet #9(b): impact time $t = 58/0.83 \\approx 69.88\\text{ s}$, impact velocity $= -58\\text{ m/s}$.',
          highlightEq: 2,
          callout: 'Symmetry Sanity Check',
        },
      ],
    },
    {
      id: 'l3-s3',
      title: 'Speeding Up vs. Slowing Down (Packet #18)',
      tag: 'AP TRAP',
      headline: 'Negative Acceleration Does NOT Automatically Mean Slowing Down!',
      visual: 'particle-motion',
      equations: [
        { latex: '\\text{Speeding Up} \\iff v(t)\\text{ and }a(t)\\text{ have the SAME sign } (v\\cdot a > 0)', label: 'Same Sign = Speeding Up', revealAtBeat: 0 },
        { latex: 's(t) = t^3 - 12t^2 + 36t \\implies v(t) = 3(t-2)(t-6), \\quad a(t) = 6(t-4)', label: 'Factor v(t) & a(t) (Packet #18)', revealAtBeat: 1 },
        { latex: '\\text{Speeding up: } (2, 4) \\cup (6, \\infty); \\qquad \\text{Slowing down: } (0, 2) \\cup (4, 6)', label: 'Aligned Sign Chart Result', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Here is the single biggest physics-meets-calculus trap on the entire Semester 1 exam: students assume positive acceleration means speeding up and negative acceleration means slowing down. That is FALSE! Think about backing up your car in reverse—your velocity is negative. If you press the gas harder in reverse, your acceleration is ALSO negative, and your speedometer climbs faster and faster! Speed increases if and only if velocity and acceleration share the SAME sign.',
          caption: 'NEVER check $a(t)$ alone! Speed increases iff $v(t)$ and $a(t)$ have the SAME sign.',
          highlightEq: 0,
        },
        {
          narration:
            'Let us run the aligned sign-chart method on Review Packet Problem 18: s of t equals t cubed minus 12 t squared plus 36 t for t greater than or equal to zero. Differentiate once and factor: v of t equals 3 t squared minus 24 t plus 36 equals 3 times t minus 2 times t minus 6, with zeros at t equals 2 and t equals 6. Differentiate again: a of t equals 6 t minus 24 equals 6 times t minus 4, with a zero at t equals 4.',
          caption: 'Stack the sign charts of $v(t) = 3(t-2)(t-6)$ and $a(t) = 6(t-4)$ on the same timeline.',
          highlightEq: 1,
        },
        {
          narration:
            'Now stack both sign charts vertically using ALL three cut points—2, 4, and 6—giving four subintervals: 0 to 2, 2 to 4, 4 to 6, and 6 to infinity. On 0 to 2, v is positive while a is negative: opposite signs, slowing down. On 2 to 4, BOTH v and a are negative: same sign, speeding up! On 4 to 6, v is negative while a is positive: opposite signs, slowing down. On 6 to infinity, BOTH v and a are positive: same sign, speeding up!',
          caption: 'Packet #18: Speeding up on $(2, 4) \\cup (6, \\infty)$; slowing down on $(0, 2) \\cup (4, 6)$.',
          highlightEq: 2,
          callout: 'Stack Both Sign Charts',
        },
        {
          narration:
            'On an AP free-response justification, write the exact phrasing graders love: "At t equals 3, the particle is speeding up because v of 3 equals negative 9 is less than zero and a of 3 equals negative 6 is less than zero, so velocity and acceleration have the same sign." Never write "because it is negative"—always name both v and a explicitly!',
          caption: 'AP FRQ phrasing: state the signs of BOTH $v(t_0)$ and $a(t_0)$ explicitly.',
        },
      ],
      checkpoint: {
        question: 'If a particle has $v(5) = -4\\text{ m/s}$ and $a(5) = -2\\text{ m/s}^2$, how is it moving at $t = 5$?',
        choices: ['Moving left and speeding up', 'Moving left and slowing down', 'Moving right and slowing down', 'Moving right and speeding up'],
        correctIndex: 0,
        explanation: '$v(5) < 0$ means moving left, and since $v(5)$ and $a(5)$ are BOTH negative (same sign), its speed $|v|$ is increasing!',
      },
    },
    {
      id: 'l3-s4',
      title: 'Contextual Derivatives, Units & Marginality (HH §2.4, §4.5)',
      tag: 'INTUITION',
      headline: 'Reading Derivatives in Real-World Contexts & Economics',
      visual: 'derivative-slope',
      equations: [
        { latex: '\\text{Units of } f\'(x) = \\frac{\\text{output units}}{\\text{input units}}, \\qquad f(a+1) \\approx f(a) + f\'(a)', label: 'Units & Marginal Change', revealAtBeat: 0 },
        { latex: '\\text{Profit } \\pi(q) = R(q) - C(q) \\implies \\pi\'(q) = MR(q) - MC(q)', label: 'Marginality (HH §4.5)', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Hughes-Hallett Section 2.4 emphasizes interpreting derivatives outside of pure physics. Whenever a problem gives you a function like coffee temperature T of t in degrees Fahrenheit after t minutes, and tells you T prime of 5 equals negative 3.2, translate it with three parts: the specific moment (at t equals 5 minutes), the direction (cooling or decreasing), and the exact rate with units (at 3.2 degrees Fahrenheit per minute).',
          caption: '3-part interpretation: (1) At input $a$, (2) output is increasing/decreasing, (3) at rate $|f\'(a)|$ with units.',
          highlightEq: 0,
        },
        {
          narration:
            'Remember what the SECOND derivative means in context too! If a town’s population P has P prime positive and P double prime negative, the population is still GROWING, just at a slower and slower rate—like tapping the brakes while still rolling forward. And the units of the second derivative simply divide by one more factor of the input unit, such as liters per hour squared.',
          caption: '$P\' > 0$ & $P\'\' < 0$: still growing, just at a decreasing rate.',
        },
        {
          narration:
            'In Hughes-Hallett Section 4.5 on Marginality in Economics, marginal cost C prime of q estimates the dollar cost of producing one extra item beyond q items, and marginal revenue R prime of q estimates the extra revenue from selling one more item. Whenever marginal revenue exceeds marginal cost, profit prime is positive, so increasing production boosts total profit. Profit peaks right where marginal revenue equals marginal cost!',
          caption: '$MR > MC \\implies$ produce more; maximum profit occurs when $MR = MC$.',
          highlightEq: 1,
        },
        {
          narration:
            'With contextual rates locked in, we are ready for the centerpiece of Unit 3: Related Rates from Hughes-Hallett Section 4.6 and Review Packet Problems 19, 20, and 21. Let us master the 5-step blueprint that turns every word problem into mechanical algebra.',
          caption: 'Next: The universal 5-Step Related Rates Blueprint.',
        },
      ],
    },
    {
      id: 'l3-s5',
      title: 'The 5-Step Related Rates Method & Melting Spheres (Packet #19)',
      tag: 'CORE RULE',
      headline: 'Golden Law: NEVER Plug In Changing Numbers Before Differentiating!',
      visual: 'implicit-curve',
      equations: [
        { latex: '1.\\text{ Sketch} \\to 2.\\text{ Known/Wanted Rates} \\to 3.\\text{ Static Equation} \\to 4.\\;\\frac{d}{dt} \\to 5.\\text{ Plug Snapshot}', label: '5-Step Related Rates Blueprint', revealAtBeat: 0 },
        { latex: 'S = \\pi D^2 \\implies \\frac{dS}{dt} = 2\\pi D\\frac{dD}{dt}', label: 'Differentiate w.r.t. t (Packet #19)', revealAtBeat: 2 },
        { latex: '-1 = 2\\pi(10)\\frac{dD}{dt} \\implies \\frac{dD}{dt} = \\frac{-1}{20\\pi}\\text{ cm/min}', label: 'Substitute Snapshot D = 10', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'Every single Related Rates problem—no matter whether it involves snowballs, shadows, ships, ladders, or water cones—yields to the exact same five-step blueprint. Step 1: draw a picture and label changing quantities with variables, and TRUE constants (like a 10-foot ladder length) with numbers. Step 2: list your known rate and your target rate, attaching a MINUS sign to any decreasing quantity! Step 3: write a static geometry equation linking the variables. Step 4: differentiate BOTH sides with respect to time t using the Chain Rule. Step 5: ONLY NOW plug in your snapshot values and solve.',
          caption: 'Golden Law: ONLY substitute snapshot values AFTER taking $\\frac{d}{dt}$!',
          highlightEq: 0,
          callout: 'Differentiate First, Plug Second',
        },
        {
          narration:
            'Why is Step 5 so sacred? Because if a sphere’s diameter is D equals 10 centimeters right now, and you plug 10 into S equals pi D squared BEFORE differentiating, you get S equals 100 pi, whose derivative is zero—wiping out the entire problem! A changing quantity must remain a letter until after d over dt has finished its job.',
          caption: 'Plugging in $D = 10$ before $\\frac{d}{dt}$ freezes a moving variable into a constant!',
        },
        {
          narration:
            'Let us execute all five steps on Review Packet Problem 19: a spherical snowball melts so its surface area S equals pi D squared decreases at 1 square centimeter per minute. Find the rate at which the diameter D decreases when D equals 10 centimeters. Because the snowball is MELTING, dS dt is NEGATIVE 1. Differentiate S equals pi D squared with respect to t: dS dt equals 2 pi D times dD dt.',
          caption: 'Packet #19: “melts” $\\implies \\frac{dS}{dt} = -1$. Differentiate $S = \\pi D^2 \\implies \\frac{dS}{dt} = 2\\pi D\\frac{dD}{dt}$.',
          highlightEq: 1,
        },
        {
          narration:
            'Now—and only now—plug in dS dt equals negative 1 and D equals 10: negative 1 equals 2 pi times 10 times dD dt, so dD dt equals negative 1 over 20 pi centimeters per minute. Notice the phrasing nuance: dD dt is negative 1 over 20 pi, which means the diameter is DECREASING at positive 1 over 20 pi centimeters per minute! Same exact steps work for spherical balloons V equals four-thirds pi r cubed and expanding cubes V equals s cubed.',
          caption: 'Answer: $\\frac{dD}{dt} = -\\frac{1}{20\\pi}\\text{ cm/min}$ (decreasing at $\\frac{1}{20\\pi}\\text{ cm/min}$).',
          highlightEq: 2,
        },
      ],
    },
    {
      id: 'l3-s6',
      title: 'Similar Triangles: Shadows & Conical Tanks (Packet #20)',
      tag: 'WORKED EXAMPLE',
      headline: 'Eliminating Extra Variables With Proportions Before d/dt',
      visual: 'shadow-triangles',
      equations: [
        { latex: '\\frac{s}{6} = \\frac{x + s}{15} \\implies 15s = 6x + 6s \\implies s = \\frac{2}{3}x \\implies \\frac{ds}{dt} = \\frac{2}{3}(5) = \\frac{10}{3}\\text{ ft/s}', label: 'Shadow Length (Packet #20)', revealAtBeat: 1 },
        { latex: '\\text{Tip of Shadow Speed} = \\frac{d(x + s)}{dt} = \\frac{dx}{dt} + \\frac{ds}{dt} = 5 + \\frac{10}{3} = \\frac{25}{3}\\text{ ft/s}', label: 'Tip vs. Length Distinction!', revealAtBeat: 2 },
        { latex: '\\text{Cone: } \\frac{r}{h} = \\frac{R}{H} \\implies V = \\frac{1}{3}\\pi\\left(\\frac{R}{H}h\\right)^2 h = \\frac{\\pi R^2}{3H^2}h^3', label: 'Eliminate r First in Cones', revealAtBeat: 3 },
      ],
      beats: [
        {
          narration:
            'Whenever a Related Rates problem features a lamppost casting a shadow OR water filling an inverted cone, your secret geometry weapon is Similar Triangles! Let us walk through Review Packet Problem 20: a light sits atop a 15-foot pole, and a 6-foot person walks away from the pole at 5 feet per second. How fast is the length of their shadow changing when they are 40 feet from the pole?',
          caption: 'Packet #20: $15\\text{-ft}$ pole, $6\\text{-ft}$ person walking away at $\\frac{dx}{dt} = 5\\text{ ft/s}$.',
        },
        {
          narration:
            'Label x as the person’s distance from the pole and s as the length of the shadow. Notice the two nested right triangles: the small triangle has height 6 and base s, while the big triangle has height 15 and total base x plus s! Similar triangles give s over 6 equals x plus s over 15. Cross-multiply: 15s equals 6x plus 6s, so 9s equals 6x, meaning s equals two-thirds x! Differentiate with respect to t: ds dt equals two-thirds dx dt equals two-thirds times 5 equals 10 thirds feet per second. Notice the 40 feet completely vanished—shadow growth speed is constant!',
          caption: 'Packet #20: $s = \\frac{2}{3}x \\implies \\frac{ds}{dt} = \\frac{10}{3}\\text{ ft/s}$ (completely independent of the $40\\text{ ft}$!).',
          highlightEq: 0,
        },
        {
          narration:
            'Now watch the famous AP twist on shadow problems! Carefully check whether the question asks how fast the LENGTH of the shadow is growing—that is ds dt equals 10 thirds—OR how fast the TIP of the shadow is moving away from the pole—that is d over dt of x plus s, which equals 5 plus 10 thirds equals 25 thirds feet per second! One single word—"length" versus "tip"—changes the answer completely.',
          caption: 'Read carefully: “shadow length” $= \\frac{ds}{dt}$; “tip of shadow” $= \\frac{dx}{dt} + \\frac{ds}{dt}$!',
          highlightEq: 1,
          callout: 'Length vs. Tip Trap',
        },
        {
          narration:
            'Exact same similar-triangle superpower cracks conical water tank problems. The volume of a cone V equals one-third pi r squared h has TWO changing variables r and h, which would trigger an ugly Product Rule if you differentiated immediately. Instead, use the fixed tank ratio r over h equals R over H to replace r in terms of h FIRST! That turns V into a clean constant times h cubed, so differentiating gives a one-line formula for dh dt.',
          caption: 'Conical tanks: ALWAYS substitute $r = \\frac{R}{H}h$ into $V = \\frac{1}{3}\\pi r^2 h$ BEFORE differentiating!',
          highlightEq: 2,
        },
      ],
    },
    {
      id: 'l3-s7',
      title: 'Pythagorean Related Rates: Ships & Sliding Ladders (Packet #21)',
      tag: 'WORKED EXAMPLE',
      headline: 'Right Triangles, Negative Rates & Clock-Time Snapshots',
      visual: 'ships-pythagoras',
      equations: [
        { latex: 'D^2 = x^2 + y^2 \\implies 2D\\frac{dD}{dt} = 2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} \\implies \\frac{dD}{dt} = \\frac{x\\frac{dx}{dt} + y\\frac{dy}{dt}}{D}', label: 'Pythagorean Rate Formula', revealAtBeat: 0 },
        { latex: 't = 4\\text{ hr}:\\; x = 150 - 35(4) = 10,\\; \\frac{dx}{dt} = -35,\\; y = 100,\\; \\frac{dy}{dt} = 25', label: '4:00 PM Snapshot (Packet #21)', revealAtBeat: 1 },
        { latex: '\\frac{dD}{dt} = \\frac{10(-35) + 100(25)}{\\sqrt{10^2 + 100^2}} = \\frac{2150}{\\sqrt{10100}} \\approx 21.393\\text{ km/h}', label: 'Exact Answer (Packet #21)', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Whenever two objects travel along perpendicular paths—or a ladder slides down a vertical wall—Pythagoras gives you the static equation D squared equals x squared plus y squared. Differentiating with respect to t and canceling the 2 from every term yields one of the cleanest formulas in calculus: D times dD dt equals x times dx dt plus y times dy dt.',
          caption: 'Differentiate $D^2 = x^2 + y^2$ and cancel $2$: $D\\frac{dD}{dt} = x\\frac{dx}{dt} + y\\frac{dy}{dt}$.',
          highlightEq: 0,
        },
        {
          narration:
            'Let us walk carefully through Review Packet Problem 21, because it has a sneaky sign trap! At noon, Ship A is 150 kilometers due west of Ship B. Ship A sails EAST at 35 kilometers per hour while Ship B sails NORTH at 25 kilometers per hour. How fast is the distance between them changing at 4 PM? At 4 PM, t equals 4 hours. Ship A started 150 km west and traveled 140 km east, so its horizontal gap x from the starting intersection has SHRUNK to 10 km! Because x is shrinking, dx dt is NEGATIVE 35!',
          caption: 'Packet #21 sign trap: Ship A moves TOWARD the intersection, so $x = 10$ and $\\frac{dx}{dt} = -35$!',
          highlightEq: 1,
          callout: 'Watch Approaching Signs!',
        },
        {
          narration:
            'Meanwhile, Ship B sailed north for 4 hours at 25, so y equals 100 km and dy dt equals positive 25. Compute the hypotenuse D equals square root of 10 squared plus 100 squared equals square root of 10,100. Now substitute into our formula: 10 times negative 35 plus 100 times 25, all over root 10,100, which equals 2,150 over root 10,100, or about 21.393 kilometers per hour.',
          caption: 'Packet #21: $\\frac{dD}{dt} = \\frac{-350 + 2500}{\\sqrt{10100}} \\approx 21.393\\text{ km/h}$.',
          highlightEq: 2,
        },
        {
          narration:
            'Now check sliding ladders: a 10-foot ladder leans against a wall, and its base slides out at 2 feet per second. Because the ladder’s length is CONSTANT, x squared plus y squared equals 100 differentiates to 2x dx dt plus 2y dy dt equals ZERO! Solving gives dy dt equals negative x over y times dx dt—always negative since the top slides down. And if asked for the rate of change of the triangle’s area A equals one-half xy, apply Product Rule: one-half times x dy dt plus y dx dt!',
          caption: 'Sliding ladder ($L$ constant): $\\frac{dy}{dt} = -\\frac{x}{y}\\frac{dx}{dt}$, and $\\frac{dA}{dt} = \\frac{1}{2}(x\\frac{dy}{dt} + y\\frac{dx}{dt})$.',
        },
      ],
    },
    {
      id: 'l3-s8',
      title: 'Trig Angle-of-Elevation & Curve Related Rates',
      tag: 'WORKED EXAMPLE',
      headline: 'Cameras Tracking Rockets & Particles on Curves',
      visual: 'ships-pythagoras',
      equations: [
        { latex: '\\tan\\theta = \\frac{h}{d} \\implies \\sec^2\\theta\\frac{d\\theta}{dt} = \\frac{1}{d}\\frac{dh}{dt} \\implies \\frac{d\\theta}{dt} = \\frac{\\cos^2\\theta}{d}\\frac{dh}{dt}', label: 'Camera Angle Rate', revealAtBeat: 1 },
        { latex: '\\cos\\theta = \\frac{d}{\\sqrt{d^2 + h^2}} \\implies \\frac{d\\theta}{dt} = \\frac{d}{d^2 + h^2}\\frac{dh}{dt}\\text{ rad/s}', label: 'No Inverse Trig Needed!', revealAtBeat: 2 },
      ],
      beats: [
        {
          narration:
            'Our final Related Rates archetype from Hughes-Hallett Section 4.6 involves an angle theta—such as a camera sitting a fixed horizontal distance d from a launchpad tracking a rocket rising vertically at rate dh dt. Students often panic thinking they need a calculator to find theta in radians. You do NOT!',
          caption: 'Angle related rates never need a calculator for $\\theta$—read $\\cos\\theta$ directly from the snapshot triangle!',
        },
        {
          narration:
            'Pick the trig ratio connecting your known constant side d and your changing side h: tangent theta equals opposite over adjacent, h over d. Differentiate both sides with respect to t: secant squared theta times d-theta dt equals 1 over d times dh dt. Divide both sides by secant squared theta—which is the exact same as multiplying by cosine squared theta!',
          caption: '$\\tan\\theta = \\frac{h}{d} \\implies \\frac{d\\theta}{dt} = \\frac{\\cos^2\\theta}{d}\\frac{dh}{dt}$.',
          highlightEq: 0,
        },
        {
          narration:
            'Now read cosine theta straight off the snapshot right triangle! Adjacent is d and hypotenuse is square root of d squared plus h squared, so cosine squared theta is cleanly d squared over d squared plus h squared! For example, if d equals 300 feet, h equals 400 feet, and dh dt equals 100 feet per second, it is a 3-4-5 triangle with cosine theta equals 3 fifths, giving d-theta dt equals 9 over 25 times 100 over 300 equals 0.12 radians per second. Always express angular rates in radians per second!',
          caption: '3-4-5 triangle shortcut: $\\cos\\theta = 3/5 \\implies \\frac{d\\theta}{dt} = \\frac{9}{25}\\cdot\\frac{100}{300} = 0.12\\text{ rad/s}$.',
          highlightEq: 1,
          callout: 'Always Radians/Time',
        },
        {
          narration:
            'And for curve problems like a particle sliding along y equals x squared or xy equals 12, simply differentiate implicitly with respect to t—getting dy dt equals 2x dx dt or x dy dt plus y dx dt equals zero—and plug in the snapshot coordinates and given rate.',
          caption: 'Particles on curves: differentiate implicitly w.r.t. $t$, then plug in snapshot $(x, y)$ and rate.',
        },
      ],
    },
    {
      id: 'l3-s9',
      title: 'Unit 3 Exam Checklist & Sign-Verification Protocol',
      tag: 'EXAM PLAYBOOK',
      headline: 'How to Guarantee 100% on Motion & Related Rates',
      visual: 'particle-motion',
      equations: [
        { latex: '\\text{Motion: } v(t)=s\'(t),\\; a(t)=v\'(t),\\; \\text{Speeding Up} \\iff v\\cdot a > 0', label: 'Motion Checklist', revealAtBeat: 0 },
        { latex: '\\text{Related Rates: } \\text{Static Eq} \\xrightarrow{d/dt} \\text{Check } \\pm \\text{ Signs} \\xrightarrow{\\text{Snapshot}} \\text{Units!}', label: 'Related Rates Checklist', revealAtBeat: 1 },
      ],
      beats: [
        {
          narration:
            'Let us recap Unit 3 into a fast final-exam sanity check. On every rectilinear motion question, immediately factor v of t and a of t, draw stacked sign charts, and verify whether the prompt asks for velocity or speed, displacement or total distance, and speeding up or positive acceleration.',
          caption: 'Motion check: velocity vs. speed, displacement vs. total distance, $v\\cdot a > 0$ vs. $a > 0$.',
          highlightEq: 0,
        },
        {
          narration:
            'On every Related Rates question, check three things before boxing your answer. One: did you keep all changing variables as letters until AFTER differentiating with respect to t? Two: did you attach negative signs to every shrinking or melting or approaching quantity? Three: does the sign and unit of your final answer make physical sense—for instance, a melting snowball MUST have negative dD dt in centimeters per minute, and a rising water level MUST have positive dh dt!',
          caption: '3 final checks on every Related Rates problem: differentiate first, check $\\pm$ signs, verify units!',
          highlightEq: 1,
        },
        {
          narration:
            'Jump into Unit 3’s 156-problem Practice Bank—it has dedicated filter pills for Projectiles, Speeding Up, Spheres, Shadows, Ships & Ladders, Cones, and Angles—take a 15-minute Unit 3 test, and then continue to Lecture 4 where we conquer Curve Sketching, Extrema, Mean Value Theorem, and Applied Optimization!',
          caption: 'Unit 3 Complete! Next up: Lecture 4 — Extrema, MVT & Applied Optimization.',
          callout: 'Unit 3 Complete',
        },
      ],
    },
  ],
};
