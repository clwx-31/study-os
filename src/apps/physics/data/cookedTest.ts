import type { IBTopicId } from '../types';

export interface CookedQuestion {
  id: string;
  number: number;
  parentId: number;
  parentShort: string;
  ibTopic: IBTopicId;
  conceptTag: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  takeaway: string;
}

export const COOKED_QUESTIONS: CookedQuestion[] = [
  // =========================================================================
  // P1: BALLISTIC PENDULUM & LINEAR DRAG (Q1–Q2)
  // =========================================================================
  {
    id: 'C01',
    number: 1,
    parentId: 1,
    parentShort: 'P1: Ballistic Pendulum',
    ibTopic: 'A.2',
    conceptTag: 'Momentum vs. Energy Across Impact',
    question:
      'A dart embeds into a hanging wooden block, and the block swings up to maximum angle $\\theta_{\\max}$. Why is it **wrong** to set the dart’s initial kinetic energy $\\frac{1}{2}m v_0^2$ directly equal to the final gravitational potential energy $(m+M_0)gh$?',
    options: [
      'Because gravity does zero work during a circular swing.',
      'Because mechanical energy is lost to heat and deformation during the inelastic impact, whereas horizontal momentum IS conserved across the impact.',
      'Because momentum is not conserved when two objects stick together.',
      'Because cord tension adds extra kinetic energy to the block during the swing.',
    ],
    correctIndex: 1,
    explanation:
      'Embedding is a completely inelastic collision: a large fraction of the dart’s kinetic energy turns into heat and sound inside the wood. You must use **conservation of momentum** across the collision, and only apply **conservation of mechanical energy** afterward during the smooth swing.',
    takeaway: 'Collision = Momentum; Swing after collision = Mechanical Energy.',
  },
  {
    id: 'C02',
    number: 2,
    parentId: 1,
    parentShort: 'P1: Ballistic Pendulum',
    ibTopic: 'A.2',
    conceptTag: 'Circular Motion Tension at Bottom',
    question:
      'As the swinging pendulum bob passes through the **lowest point** of its arc at speed $v$, how does the upward cord tension $T$ compare to its downward weight $W = (m+M_0)g$?',
    options: [
      '$T = W$, because the bob is moving horizontally and not accelerating vertically.',
      '$T < W$, because downward gravity supplies the centripetal force.',
      '$T > W$, because the net upward force $T - W$ must provide the inward centripetal force toward the pivot.',
      '$T = 0$, because the bob is momentarily in free fall.',
    ],
    correctIndex: 2,
    explanation:
      'Even though the bob moves horizontally at the bottom, its velocity vector is curving **upward** toward the pivot above it. Centripetal acceleration points upward, so $T - W = F_c > 0 \\implies T > W$.',
    takeaway: 'At the bottom of a vertical circle, inward net force is $T - mg = mv^2/r$, so $T > mg$.',
  },

  // =========================================================================
  // P2: UNIFORM PLANET TUNNEL & GRAVITY (Q3–Q4)
  // =========================================================================
  {
    id: 'C03',
    number: 3,
    parentId: 2,
    parentShort: 'P2: Planet Tunnel',
    ibTopic: 'D.1',
    conceptTag: 'Shell Theorem Inside a Planet',
    question:
      'A probe drops down a frictionless tunnel drilled straight to the center of a uniform-density spherical planet of radius $R$. As distance $r$ from the center decreases from $R$ to $0$, how does the gravitational force on the probe change?',
    options: [
      'It increases rapidly as $1/r^2$ toward infinity at the center.',
      'It stays constant at $mg_0$ all the way to the center.',
      'It decreases linearly with $r$ all the way down to zero at the center.',
      'It immediately drops to zero the moment the probe passes below the surface.',
    ],
    correctIndex: 2,
    explanation:
      'Inside a uniform sphere, all outer shells above radius $r$ cancel out completely. Only the enclosed inner sphere pulls inward, and since $M_{\\text{enc}} \\propto r^3$ while gravity drops as $1/r^2$, the force scales linearly as $F \\propto r^3 / r^2 = r$, reaching $0$ at the center.',
    takeaway: 'Outside a sphere: $g \\propto 1/r^2$. Inside a uniform sphere: $g \\propto r$ (zero at center).',
  },
  {
    id: 'C04',
    number: 4,
    parentId: 2,
    parentShort: 'P2: Planet Tunnel',
    ibTopic: 'D.1',
    conceptTag: 'Center of Planet Tunnel',
    question:
      'A probe dropped from rest at one end of a straight tunnel through a uniform planet passes right through the **exact center** ($r = 0$). At that instant, what is true about its acceleration and speed?',
    options: [
      'Both acceleration and speed are zero.',
      'Acceleration is at its maximum, and speed is zero.',
      'Acceleration is zero, and speed is at its maximum.',
      'Both acceleration and speed are at their maximum.',
    ],
    correctIndex: 2,
    explanation:
      'At $r = 0$, the planet pulls equally in all directions so $F_{\\text{net}} = 0$ and $a = 0$. Because gravity pulled the probe inward during the entire fall from $r = R$ to $r = 0$, it has gained its maximum kinetic energy and reaches peak speed right at the center!',
    takeaway: 'Just like SHM at equilibrium: $F = 0, a = 0$, and $v = v_{\\max}$ at the center.',
  },

  // =========================================================================
  // P3: QUADRATIC AIR DRAG & TERMINAL SPEED (Q5–Q6)
  // =========================================================================
  {
    id: 'C05',
    number: 5,
    parentId: 3,
    parentShort: 'P3: Air Drag',
    ibTopic: 'A.2',
    conceptTag: 'Falling With Air Resistance',
    question:
      'A rubber ball is dropped from rest off a very tall cliff with upward air drag $F_d = bv^2$. Before it reaches terminal speed, how do its downward speed $v$ and the magnitude of its acceleration $a$ change?',
    options: [
      'Speed increases while acceleration stays constant at $g$.',
      'Speed increases while acceleration decreases smoothly from $g$ toward zero.',
      'Speed decreases while acceleration increases toward $g$.',
      'Both speed and acceleration increase until hitting the ground.',
    ],
    correctIndex: 1,
    explanation:
      'From Newton’s 2nd Law, $ma = mg - bv^2$. As the ball speeds up, upward drag $bv^2$ grows larger while weight $mg$ stays constant, shrinking the net downward force and reducing $a$ smoothly toward $0$ at terminal speed.',
    takeaway: 'With air drag: $v$ rises toward $v_t$ while $a$ drops from $g$ to $0$.',
  },
  {
    id: 'C06',
    number: 6,
    parentId: 3,
    parentShort: 'P3: Air Drag',
    ibTopic: 'A.2',
    conceptTag: 'Mass & Terminal Speed',
    question:
      'Two smooth spheres have the **exact same radius** (so identical drag constant $b$), but Sphere B has twice the mass of Sphere A. Both are dropped from a high tower. Which reaches a higher terminal speed?',
    options: [
      'Both reach the exact same terminal speed because gravity accelerates all masses equally.',
      'Sphere A (lighter) reaches a higher terminal speed because it has less inertia.',
      'Sphere B (heavier) reaches a higher terminal speed because it needs a larger drag force to balance its greater weight.',
      'Neither sphere can reach terminal speed without changing shape.',
    ],
    correctIndex: 2,
    explanation:
      'Terminal speed occurs when upward drag balances downward weight: $bv_t^2 = mg \\implies v_t = \\sqrt{mg/b}$. With the same size ($b$), the heavier sphere has larger weight $mg$, so it must fall faster before air drag grows large enough to balance it.',
    takeaway: 'Same size, heavier mass $\\implies$ higher terminal speed ($v_t \\propto \\sqrt{m}$).',
  },

  // =========================================================================
  // P4: IMPULSE & FORCE-TIME GRAPHS (Q7–Q8)
  // =========================================================================
  {
    id: 'C07',
    number: 7,
    parentId: 4,
    parentShort: 'P4: Impulse & F–t',
    ibTopic: 'A.2',
    conceptTag: 'Rebound vs. Stick Impulse',
    question:
      'Two identical carts roll rightward at the same speed $v$ into a wall. Cart A hits putty and **stops dead**; Cart B hits a spring and **rebounds leftward** at speed $v$. Which cart receives the larger impulse magnitude from the wall?',
    options: [
      'Cart A, because all its kinetic energy was absorbed by the putty.',
      'Cart B, because reversing velocity produces twice the change in momentum.',
      'Both receive the exact same impulse because both had the same initial momentum.',
      'It is impossible to compare without knowing the collision duration $\\Delta t$.',
    ],
    correctIndex: 1,
    explanation:
      'Momentum is a **vector**! Stopping dead changes momentum from $+mv$ to $0$ ($|\\Delta p| = mv$). Rebounding changes momentum from $+mv$ to $-mv$, giving $|\\Delta p| = |-mv - mv| = 2mv$—twice the impulse!',
    takeaway: 'Always keep vector signs: rebounding reverses velocity and DOUBLES $|\\Delta p|$ compared to stopping.',
  },
  {
    id: 'C08',
    number: 8,
    parentId: 4,
    parentShort: 'P4: Impulse & F–t',
    ibTopic: 'A.2',
    conceptTag: 'Reading Force–Time Graphs',
    question:
      'A force sensor records a symmetric **triangular** collision force pulse $F(t)$ against time $t$. What physical quantity equals the area under the $F$–$t$ graph, and how does the peak force $F_{\\max}$ compare to the average force $F_{\\text{avg}}$?',
    options: [
      'Area equals work done; $F_{\\max} = F_{\\text{avg}}$.',
      'Area equals impulse ($\\Delta p$); $F_{\\max} = 2 F_{\\text{avg}}$.',
      'Area equals acceleration; $F_{\\max} = \\frac{1}{2} F_{\\text{avg}}$.',
      'Area equals kinetic energy change; $F_{\\max} = 4 F_{\\text{avg}}$.',
    ],
    correctIndex: 1,
    explanation:
      'The area under any $F$–$t$ graph equals impulse $J = \\Delta p$. For a triangle of base $\\Delta t$ and height $F_{\\max}$, the area is $\\frac{1}{2}F_{\\max}\\Delta t$. Setting that equal to $F_{\\text{avg}}\\Delta t$ gives $F_{\\max} = 2 F_{\\text{avg}}$.',
    takeaway: 'Area under $F$–$t$ = Impulse $\\Delta p$. For a triangle pulse, peak force is ALWAYS $2\\times$ average force.',
  },

  // =========================================================================
  // P5: ROLLING ENERGY & SPRINGS (Q9–Q10)
  // =========================================================================
  {
    id: 'C09',
    number: 9,
    parentId: 5,
    parentShort: 'P5: Rolling & Spring',
    ibTopic: 'A.3',
    conceptTag: 'Sliding vs. Rolling Speed',
    question:
      'A frictionless sliding ice block and a rolling cart with spinning wheels are released from rest from the **same vertical height $h$**. Which reaches the bottom of the ramp with the greater linear speed?',
    options: [
      'The rolling cart, because static friction pushes it forward down the ramp.',
      'The sliding ice block, because none of its gravitational potential energy is diverted into rotational kinetic energy.',
      'Both reach the exact same linear speed because mass cancels in $mgh = \\frac{1}{2}mv^2$.',
      'Whichever object has the larger total mass.',
    ],
    correctIndex: 1,
    explanation:
      'All of the ice block’s $mgh$ converts into translational kinetic energy $\\frac{1}{2}mv^2$. The rolling cart must split $mgh$ between translational ($\\frac{1}{2}mv^2$) **and** rotational ($\\frac{1}{2}I\\omega^2$) kinetic energy, leaving less energy for forward speed.',
    takeaway: 'Diverting energy into spinning wheels ALWAYS slows linear speed down a ramp.',
  },
  {
    id: 'C10',
    number: 10,
    parentId: 5,
    parentShort: 'P5: Rolling & Spring',
    ibTopic: 'A.3',
    conceptTag: 'Rolling Cart Into Spring Stop',
    question:
      'A rolling cart starts from rest at height $h$, rolls down a ramp without slipping, and compresses a horizontal spring until the cart stops completely ($v = 0, \\omega = 0$). If you replace its wheels with higher-inertia wheels (keeping total mass $M_{\\text{tot}}$ identical), how does the **maximum spring compression $x_{\\max}$** change?',
    options: [
      'It decreases, because the cart arrives at the spring moving slower.',
      'It increases, because spinning wheels carry extra rotational energy.',
      'It stays exactly the same, because ALL initial gravitational energy $M_{\\text{tot}}gh$ still converts into spring energy $\\frac{1}{2}kx_{\\max}^2$ at full stop.',
      'It drops to zero because rotational energy cannot compress a spring.',
    ],
    correctIndex: 2,
    explanation:
      'Compare only the start (rest at height $h$: $E = M_{\\text{tot}}gh$) and maximum compression (full stop $v = 0$ and $\\omega = 0$: $E = \\frac{1}{2}kx_{\\max}^2$). Even though heavier-rim wheels make the cart arrive slower, their rotational energy ALSO empties into the spring—leaving $x_{\\max}$ completely unchanged!',
    takeaway: 'Endpoint energy conservation: at full stop ($v = \\omega = 0$), wheel shape $I$ cancels out completely!',
  },

  // =========================================================================
  // P6: BLOCK ON SLAB WITH FRICTION (Q11–Q12)
  // =========================================================================
  {
    id: 'C11',
    number: 11,
    parentId: 6,
    parentShort: 'P6: Block on Slab',
    ibTopic: 'A.2',
    conceptTag: 'Action–Reaction Friction on Slab',
    question:
      'A block slides **rightward** onto the rough top of a stationary slab resting on a **frictionless** floor. While the block is slipping, which direction does friction act on the slab, and is total horizontal momentum of the block–slab system conserved?',
    options: [
      'Friction pushes the slab LEFTWARD; total momentum is NOT conserved because friction is present.',
      'Friction pushes the slab RIGHTWARD; total momentum IS conserved because friction is an internal action–reaction pair.',
      'Friction pushes the slab RIGHTWARD; total momentum is NOT conserved because kinetic energy is lost.',
      'No horizontal force acts on the slab because the floor beneath it is frictionless.',
    ],
    correctIndex: 1,
    explanation:
      'Friction opposes relative slipping: it pushes the top block leftward (slowing it down) and by Newton’s 3rd Law pushes the bottom slab **rightward** (speeding it up). Since the floor is frictionless, no external horizontal force acts—so total momentum IS conserved!',
    takeaway: 'Internal friction removes kinetic energy, NOT total system momentum.',
  },
  {
    id: 'C12',
    number: 12,
    parentId: 6,
    parentShort: 'P6: Block on Slab',
    ibTopic: 'A.3',
    conceptTag: 'Energy Loss When Locking Together',
    question:
      'In the block-on-slab system above, the block slides until both move together at common speed $v_f$. Compare the system’s total kinetic energy **after** locking together to its initial kinetic energy **before** the block entered the slab.',
    options: [
      'Total kinetic energy is strictly LESS, because sliding friction dissipated mechanical energy into heat.',
      'Total kinetic energy is strictly EQUAL, because the floor is frictionless.',
      'Total kinetic energy is GREATER, because the slab gained kinetic energy.',
      'Total kinetic energy is ZERO, because slipping stopped.',
    ],
    correctIndex: 0,
    explanation:
      'When two objects end up moving at a single common velocity $v_f$ via friction or sticking, the process is completely inelastic. The negative work friction does on the faster block exceeds the positive work it does on the slower slab, converting the difference into thermal energy.',
    takeaway: 'Whenever two bodies lock together at a common velocity, mechanical energy is ALWAYS lost to heat.',
  },

  // =========================================================================
  // P7: NONLINEAR SPRING & LINEARIZATION (Q13–Q14)
  // =========================================================================
  {
    id: 'C13',
    number: 13,
    parentId: 7,
    parentShort: 'P7: Nonlinear Spring',
    ibTopic: 'A.3',
    conceptTag: 'IB Lab Data Linearization',
    question:
      'A nonlinear spring obeys $F = A x^2$, and you collect experimental $(x, F)$ lab measurements. Which graph produces a **straight line through the origin** whose gradient directly equals the constant $A$?',
    options: [
      'Plot $F$ on the vertical axis vs. $x$ on the horizontal axis.',
      'Plot $F$ on the vertical axis vs. $x^2$ on the horizontal axis.',
      'Plot $F^2$ on the vertical axis vs. $x$ on the horizontal axis.',
      'Plot $1/F$ on the vertical axis vs. $x^2$ on the horizontal axis.',
    ],
    correctIndex: 1,
    explanation:
      'Match $F = A(x^2) + 0$ directly to the straight-line form $y = m X + c$. Putting $y = F$ on the vertical axis and $X = x^2$ on the horizontal axis gives a straight line with gradient $m = A$ and $y$-intercept $0$.',
    takeaway: 'Linearize by mapping the nonlinear expression onto $y = mX + c$ so the gradient is your unknown constant.',
  },
  {
    id: 'C14',
    number: 14,
    parentId: 7,
    parentShort: 'P7: Nonlinear Spring',
    ibTopic: 'A.3',
    conceptTag: 'Curved vs. Linear F–x Area',
    question:
      'A linear Hooke’s-law spring ($F = kx$) and a parabolic nonlinear spring ($F = Ax^2$) are both compressed by the exact same distance $x_{\\max}$, and at $x_{\\max}$ both happen to push back with the **exact same peak force $F_{\\max}$**. Which spring stores MORE elastic energy?',
    options: [
      'The nonlinear spring ($F = Ax^2$), because $x^2$ grows faster than $x$.',
      'Both store the exact same energy $\\frac{1}{2}F_{\\max}x_{\\max}$ because they share the same endpoints.',
      'The linear spring ($F = kx$), because the parabola $Ax^2$ sags underneath the straight line and encloses less area.',
      'It depends on the mass of the cart compressing them.',
    ],
    correctIndex: 2,
    explanation:
      'Work stored equals the **area under the $F$–$x$ graph**. Between $(0,0)$ and $(x_{\\max}, F_{\\max})$, the linear triangle fills $\\frac{1}{2}$ of the bounding rectangle ($\\frac{1}{2}F_{\\max}x_{\\max}$), while the upward-curving parabola $Ax^2$ sits **below** that straight line and fills only $\\frac{1}{3}$ of the rectangle ($\\frac{1}{3}F_{\\max}x_{\\max}$).',
    takeaway: 'Never use $\\frac{1}{2}Fx$ for a curved $F$–$x$ graph! A parabola $Ax^2$ stores $\\frac{1}{3}F_{\\max}x$, not $\\frac{1}{2}F_{\\max}x$.',
  },

  // =========================================================================
  // P8: RAMP LAUNCH & HORIZONTAL PROJECTILES (Q15–Q16)
  // =========================================================================
  {
    id: 'C15',
    number: 15,
    parentId: 8,
    parentShort: 'P8: Ramp Projectile',
    ibTopic: 'A.1',
    conceptTag: 'Independence of Horizontal & Vertical Motion',
    question:
      'Two steel spheres roll off the edge of the **same horizontal table** at the exact same instant—Sphere 1 at horizontal speed $v$, and Sphere 2 at horizontal speed $2v$ (ignore air resistance). Which sphere hits the floor first?',
    options: [
      'Sphere 1 (slower), because it travels a shorter total path through the air.',
      'Sphere 2 (faster), because its greater speed pulls it downward faster.',
      'Both hit the floor at the EXACT SAME TIME, because vertical free fall depends only on height $H$ and $g$.',
      'Whichever sphere has the greater mass.',
    ],
    correctIndex: 2,
    explanation:
      'Horizontal and vertical motions are completely independent. Both spheres start with $v_y(0) = 0$ and accelerate downward at $a_y = g$ through the same vertical drop $H$, so both take the exact same time $t = \\sqrt{2H/g}$ to hit the floor (Sphere 2 just lands twice as far away!).',
    takeaway: 'Horizontal launch speed NEVER changes vertical fall time—only height $H$ and $g$ do.',
  },
  {
    id: 'C16',
    number: 16,
    parentId: 8,
    parentShort: 'P8: Ramp Projectile',
    ibTopic: 'A.1',
    conceptTag: 'Gravity Cancellation in Ramp Launch',
    question:
      'A frictionless block slides from rest down a ramp on a table and flies horizontally off the edge onto the floor. If you move the identical ramp-and-table setup to the **Moon** (where $g$ is $6\\times$ weaker), what happens to the horizontal landing distance $x$?',
    options: [
      'It increases $6\\times$, because the block stays in the air much longer.',
      'It decreases $6\\times$, because the block slides down the ramp much more slowly.',
      'It stays EXACTLY THE SAME, because weaker gravity slows the ramp exit speed and lengthens the fall time by offsetting factors.',
      'It drops to zero because there is no air on the Moon.',
    ],
    correctIndex: 2,
    explanation:
      'Ramp energy gives launch speed $v = \\sqrt{2gL\\sin\\theta} \\propto \\sqrt{g}$, while vertical fall gives air time $t = \\sqrt{2H/g} \\propto 1/\\sqrt{g}$. Multiplying $x = v\\,t$ cancels $g$ completely: $x = 2\\sqrt{HL\\sin\\theta}$, completely independent of gravity!',
    takeaway: 'Watch for cancelling variables: $v \\propto \\sqrt{g}$ and $t \\propto 1/\\sqrt{g}$ cancel identically in $x = vt$.',
  },

  // =========================================================================
  // P9: ANGLED PULL, LIFTOFF & MOTION GRAPHS (Q17–Q18)
  // =========================================================================
  {
    id: 'C17',
    number: 17,
    parentId: 9,
    parentShort: 'P9: Angled Pull & Graphs',
    ibTopic: 'A.2',
    conceptTag: 'Pulling Up vs. Pushing Down Friction',
    question:
      'Why does **pulling upward** on a heavy crate at $30^\\circ$ require LESS force to slide it across a rough floor at constant velocity than **pushing downward** at $30^\\circ$?',
    options: [
      'Because pulling upward has a larger horizontal component $\\cos 30^\\circ$ than pushing downward.',
      'Because pulling upward reduces the normal force $N = mg - F\\sin\\theta$, which shrinks kinetic friction $F_f = \\mu_k N$.',
      'Because kinetic friction reverses direction when you push instead of pull.',
      'Because the crate’s mass effectively decreases when you pull upward.',
    ],
    correctIndex: 1,
    explanation:
      'Both angles give the exact same horizontal component $F\\cos 30^\\circ$, but vertical balance differs dramatically: pulling upward lifts slightly ($N = mg - F\\sin\\theta$, LESS friction), whereas pushing downward presses the crate harder into the floor ($N = mg + F\\sin\\theta$, MORE friction).',
    takeaway: 'Never blindly write $N = mg$! Always solve vertical equilibrium first when a force is angled.',
  },
  {
    id: 'C18',
    number: 18,
    parentId: 9,
    parentShort: 'P9: Angled Pull & Graphs',
    ibTopic: 'A.1',
    conceptTag: 'Reading Position–Time Graph Curvature',
    question:
      'A cart’s position–time ($x$–$t$) graph rises upward to the right, but curves **flatter and flatter** (concave down) over time. What are the signs of the cart’s velocity $v$ and acceleration $a$?',
    options: [
      'Velocity is positive ($v > 0$) and acceleration is positive ($a > 0$).',
      'Velocity is positive ($v > 0$) and acceleration is negative ($a < 0$).',
      'Velocity is negative ($v < 0$) and acceleration is positive ($a > 0$).',
      'Velocity is negative ($v < 0$) and acceleration is negative ($a < 0$).',
    ],
    correctIndex: 1,
    explanation:
      'Velocity is the **gradient (slope)** of the $x$–$t$ graph. Because the curve rises to the right, its slope is positive ($v > 0$, moving forward). Because the curve gets flatter, that positive slope $v$ is **decreasing**—meaning acceleration is negative ($a < 0$, slowing down).',
    takeaway: 'Rising $x$–$t$ = positive $v$; curving flatter (concave down) = negative $a$ (slowing down).',
  },

  // =========================================================================
  // P10: CIRCULAR & ELLIPTICAL ORBITS (Q19–Q20)
  // =========================================================================
  {
    id: 'C19',
    number: 19,
    parentId: 10,
    parentShort: 'P10: Mars Orbits',
    ibTopic: 'D.1',
    conceptTag: 'Orbital Radius vs. Speed & Period',
    question:
      'Satellite B orbits Mars in a circular orbit with a **larger radius** than Satellite A ($r_B > r_A$). How do Satellite B’s orbital speed and orbital period compare to Satellite A’s?',
    options: [
      'Higher orbital speed and shorter orbital period.',
      'Higher orbital speed and longer orbital period.',
      'Lower orbital speed and longer orbital period.',
      'Same orbital speed, but longer orbital period because the circle is bigger.',
    ],
    correctIndex: 2,
    explanation:
      'Setting gravity equal to centripetal force ($\\frac{GMm}{r^2} = \\frac{mv^2}{r}$) yields $v = \\sqrt{GM/r}$: a larger radius means weaker gravity and a **lower** orbital speed. Traveling slower around a bigger circumference also makes the orbital period $T$ much **longer** ($T^2 \\propto r^3$).',
    takeaway: 'Higher circular orbit = SLOWER speed ($v \\propto 1/\\sqrt{r}$) and LONGER period ($T \\propto r^{3/2}$).',
  },
  {
    id: 'C20',
    number: 20,
    parentId: 10,
    parentShort: 'P10: Mars Orbits',
    ibTopic: 'D.1',
    conceptTag: 'Orbital Drag Paradox & Total Energy',
    question:
      'A satellite in a bound circular orbit has negative total energy ($E_{\\text{tot}} = -\\frac{GMm}{2r} < 0$). If faint upper-atmosphere drag slowly removes total mechanical energy from the satellite, what happens to its **orbital radius** and **orbital speed**?',
    options: [
      'Its radius decreases AND its orbital speed decreases.',
      'Its radius decreases AND its orbital speed INCREASES.',
      'Its radius increases AND its orbital speed decreases.',
      'Its radius stays constant while its orbital speed drops to zero.',
    ],
    correctIndex: 1,
    explanation:
      'Losing mechanical energy makes $E_{\\text{tot}} = -\\frac{GMm}{2r}$ **more negative**, which forces orbital radius $r$ to **shrink**! As the satellite drops into a lower orbit, $v = \\sqrt{GM/r}$ **increases**—falling deeper into the gravity well converts more gravitational potential energy into kinetic energy than drag takes away!',
    takeaway: 'The Orbital Drag Paradox: losing total energy drops you to a LOWER orbit where you move FASTER!',
  },
];

export interface CookedVerdict {
  tier: string;
  headline: string;
  subline: string;
  cookedPct: number;
  badgeClass: string;
  barClass: string;
  ringClass: string;
}

export function getCookedVerdict(score: number, total: number): CookedVerdict {
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  const cookedPct = 100 - pct;

  if (score >= 18) {
    return {
      tier: 'UNCOOKED — CERTIFIED CHEF',
      headline: 'Not cooked at all. You are ready to cook the exam.',
      subline:
        'Your core IB Physics SL intuition is rock solid across nearly every topic. Patch any single miss below and walk into the final calm.',
      cookedPct,
      badgeClass:
        'bg-emerald-500/15 text-emerald-700 border-emerald-500/30 dark:text-emerald-300',
      barClass: 'from-emerald-400 to-teal-500',
      ringClass: 'border-emerald-400/50 dark:border-emerald-500/40',
    };
  }
  if (score >= 15) {
    return {
      tier: 'LIGHTLY TOASTED — STRONG SHAPE',
      headline: 'Barely toasted — a quick touch-up locks in a top score.',
      subline:
        'You clearly understand the main laws, with just a few subtle exam traps slipping past you. Review the amber/red topics below and you are set.',
      cookedPct,
      badgeClass: 'bg-sky-500/15 text-sky-700 border-sky-500/30 dark:text-sky-300',
      barClass: 'from-sky-400 to-indigo-500',
      ringClass: 'border-sky-400/50 dark:border-sky-500/40',
    };
  }
  if (score >= 11) {
    return {
      tier: 'MEDIUM RARE — FIXABLE',
      headline: 'Getting warm — exam traps are still catching you.',
      subline:
        'You know the big ideas, but sign conventions, graph areas, or energy-vs-momentum traps cost you points. Target your missed topics in the heatmap below.',
      cookedPct,
      badgeClass: 'bg-amber-500/15 text-amber-800 border-amber-500/35 dark:text-amber-300',
      barClass: 'from-amber-400 to-orange-500',
      ringClass: 'border-amber-400/50 dark:border-amber-500/40',
    };
  }
  if (score >= 7) {
    return {
      tier: 'WELL DONE — LOCK IN TONIGHT',
      headline: 'Pretty cooked right now — but totally recoverable.',
      subline:
        'Several classic IB Physics SL misconceptions tripped you up. Read every missed explanation below, then hit the Setup Drills on your red topics.',
      cookedPct,
      badgeClass: 'bg-orange-500/15 text-orange-800 border-orange-500/35 dark:text-orange-300',
      barClass: 'from-orange-500 to-rose-500',
      ringClass: 'border-orange-400/50 dark:border-orange-500/40',
    };
  }
  return {
    tier: 'CHARCOAL — EMERGENCY MODE',
    headline: 'Fully cooked right now — do NOT wing the final.',
    subline:
      'Start with the Formula Sheet and walk through Problems 1–10 step by step (focus on why each law applies), then retake this 20-question check.',
    cookedPct,
    badgeClass: 'bg-rose-500/15 text-rose-700 border-rose-500/35 dark:text-rose-300',
    barClass: 'from-rose-500 to-red-600',
    ringClass: 'border-rose-400/50 dark:border-rose-500/40',
  };
}
