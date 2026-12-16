import { fmtInt, fmtMoney, fmtTexInt, fmtTexMoney } from './math';

export const BUSINESS_PROGRESS_KEY = 'ib_business_u3_progress_v1';

export interface BusinessProgress {
  blitzBestScore: number;
  blitzBestStreak: number;
  ceoBestCash: number;
  conveyorBestScore: number;
  solvedDefault: string[];
  masteredEvals: string[];
  checklist: string[];
}

export const DEFAULT_BUSINESS_PROGRESS: BusinessProgress = {
  blitzBestScore: 0,
  blitzBestStreak: 0,
  ceoBestCash: 0,
  conveyorBestScore: 0,
  solvedDefault: [],
  masteredEvals: [],
  checklist: [],
};

export function loadBusinessProgress(): BusinessProgress {
  try {
    const raw = localStorage.getItem(BUSINESS_PROGRESS_KEY);
    if (!raw) return DEFAULT_BUSINESS_PROGRESS;
    const p = JSON.parse(raw) as Partial<BusinessProgress>;
    return {
      blitzBestScore: typeof p.blitzBestScore === 'number' ? p.blitzBestScore : 0,
      blitzBestStreak: typeof p.blitzBestStreak === 'number' ? p.blitzBestStreak : 0,
      ceoBestCash: typeof p.ceoBestCash === 'number' ? p.ceoBestCash : 0,
      conveyorBestScore: typeof p.conveyorBestScore === 'number' ? p.conveyorBestScore : 0,
      solvedDefault: Array.isArray(p.solvedDefault) ? p.solvedDefault : [],
      masteredEvals: Array.isArray(p.masteredEvals) ? p.masteredEvals : [],
      checklist: Array.isArray(p.checklist) ? p.checklist : [],
    };
  } catch {
    return DEFAULT_BUSINESS_PROGRESS;
  }
}

export function saveBusinessProgress(p: BusinessProgress): void {
  try {
    localStorage.setItem(BUSINESS_PROGRESS_KEY, JSON.stringify(p));
  } catch {
    // ignore quota errors
  }
}

export interface CostItem {
  id: string;
  name: string;
  sub: string;
  vf: 'VC' | 'FC';
  di: 'Direct' | 'Indirect';
  whyVF: string;
  whyDI: string;
}

export const COST_ITEMS: CostItem[] = [
  {
    id: 'lenses',
    name: 'Optical camera lenses & glass elements',
    sub: 'Installed in every camera assembled',
    vf: 'VC',
    di: 'Direct',
    whyVF: 'Every extra camera built requires another lens unit, so total cost rises directly with output.',
    whyDI: 'Physically built into each camera and directly traceable to camera production.',
  },
  {
    id: 'rent',
    name: 'Factory building rent ($14,000 / quarter)',
    sub: 'Fixed 2-year commercial lease',
    vf: 'FC',
    di: 'Indirect',
    whyVF: 'Lease payment stays constant in the short run whether Dan Electro makes 0 or 1,200 cameras.',
    whyDI: 'Supports general operations and storage—cannot be traced to a single camera unit.',
  },
  {
    id: 'sensors',
    name: 'CMOS image sensors',
    sub: 'One sensor chip per camera body',
    vf: 'VC',
    di: 'Direct',
    whyVF: 'Zero output means $0 sensor spend; doubling output doubles total sensor cost.',
    whyDI: 'Core component directly attributable to each camera unit produced.',
  },
  {
    id: 'mgmt',
    name: 'Management & finance salaries',
    sub: 'Fixed monthly contracts for managers',
    vf: 'FC',
    di: 'Indirect',
    whyVF: 'Salaried managers receive the same pay in the short run regardless of output volume.',
    whyDI: 'Oversees the whole company rather than directly assembling an individual camera.',
  },
  {
    id: 'packaging',
    name: 'Branded retail camera boxes & foam',
    sub: 'One custom box and manual per camera',
    vf: 'VC',
    di: 'Direct',
    whyVF: 'Packaging spend scales directly with the number of finished cameras.',
    whyDI: 'Clearly and directly attributable to each camera unit sold.',
  },
  {
    id: 'insurance',
    name: 'Annual business liability & fire insurance',
    sub: 'Flat policy premium for premises',
    vf: 'FC',
    di: 'Indirect',
    whyVF: 'Insurance premiums stay unchanged in the short run as output fluctuates.',
    whyDI: 'Shared overhead protecting the entire firm, not linked to a single unit.',
  },
  {
    id: 'shipping',
    name: 'Per-unit courier shipping fee',
    sub: 'Paid to carrier for each camera shipped',
    vf: 'VC',
    di: 'Direct',
    whyVF: 'Every camera sold triggers one extra delivery fee, varying directly with sales.',
    whyDI: 'Directly tied to delivering an individual camera unit to a buyer.',
  },
  {
    id: 'legal',
    name: 'Legal, accounting & admin retainer',
    sub: 'Corporate bookkeeping & compliance fees',
    vf: 'FC',
    di: 'Indirect',
    whyVF: 'Retainers do not change with short-run production output.',
    whyDI: 'Classic administrative overhead that cannot be linked to one camera.',
  },
  {
    id: 'lease',
    name: 'Dedicated camera calibration machine lease',
    sub: 'Fixed monthly lease used solely for cameras',
    vf: 'FC',
    di: 'Direct',
    whyVF: 'The monthly equipment lease stays constant in the short run regardless of output.',
    whyDI: 'IB nuance: because it is dedicated exclusively to the camera line, it is Fixed & Direct!',
  },
  {
    id: 'marketing',
    name: 'Brand awareness & social media ad budget',
    sub: 'Quarterly brand campaign for Dan Electro',
    vf: 'FC',
    di: 'Indirect',
    whyVF: 'Committed as a fixed quarterly budget rather than changing per unit made.',
    whyDI: 'General brand marketing is an overhead not directly linked to a single unit.',
  },
  {
    id: 'batteries',
    name: 'Rechargeable lithium camera batteries',
    sub: 'One battery packed into every camera kit',
    vf: 'VC',
    di: 'Direct',
    whyVF: 'Total battery spend moves in direct proportion to camera output.',
    whyDI: 'Directly attributable raw component inside each finished camera.',
  },
  {
    id: 'utilities',
    name: 'General office heating & lighting bill',
    sub: 'Shared electricity across HQ and admin',
    vf: 'FC',
    di: 'Indirect',
    whyVF: 'Base facility heating/lighting behaves as a fixed overhead in the short run.',
    whyDI: 'Shared utility overhead that cannot be traced cleanly to one camera unit.',
  },
];

export interface FormulaCardItem {
  num: string;
  cat: 'core' | 'contrib' | 'bep' | 'target';
  catLabel: string;
  name: string;
  tex: string;
  danCheck: string;
}

export const FORMULAS: FormulaCardItem[] = [
  {
    num: '01',
    cat: 'core',
    catLabel: 'Costs & Revenue',
    name: 'Variable Cost per Unit',
    tex: '\\text{VC} = \\frac{\\text{Total Variable Cost}}{\\text{Quantity}}',
    danCheck: 'Dan Electro: $1,600 ÷ 8 cameras = $200/camera',
  },
  {
    num: '02',
    cat: 'core',
    catLabel: 'Costs & Revenue',
    name: 'Total Cost',
    tex: '\\text{TC} = \\text{TFC} + (\\text{VC} \\times Q)',
    danCheck: 'Starts at TFC ($30,000) on the y-axis when Q = 0',
  },
  {
    num: '03',
    cat: 'core',
    catLabel: 'Costs & Revenue',
    name: 'Total Revenue',
    tex: '\\text{TR} = P \\times Q',
    danCheck: 'Starts at the origin (0, 0) with slope P ($250)',
  },
  {
    num: '04',
    cat: 'contrib',
    catLabel: 'Contribution',
    name: 'Contribution per Unit',
    tex: '\\text{Contribution per Unit} = P - \\text{VC}',
    danCheck: 'Dan Electro: $250 − $200 = $50/camera toward TFC',
  },
  {
    num: '05',
    cat: 'contrib',
    catLabel: 'Contribution',
    name: 'Total Contribution',
    tex: '\\text{Total Contribution} = (P - \\text{VC}) \\times Q',
    danCheck: 'At 700 units: $50 × 700 = $35,000',
  },
  {
    num: '06',
    cat: 'contrib',
    catLabel: 'Contribution',
    name: 'Profit (via Contribution)',
    tex: '\\text{Profit} = \\text{Total Contribution} - \\text{TFC}',
    danCheck: 'At 700 units: $35,000 − $30,000 = $5,000 profit',
  },
  {
    num: '07',
    cat: 'bep',
    catLabel: 'Break-Even',
    name: 'Break-Even Quantity (BEQ)',
    tex: '\\text{BEQ} = \\frac{\\text{TFC}}{P - \\text{VC}}',
    danCheck: '$30,000 ÷ $50 = 600 units (always round UP if decimal)',
  },
  {
    num: '08',
    cat: 'bep',
    catLabel: 'Break-Even',
    name: 'Break-Even Revenue (BER)',
    tex: '\\text{BER} = \\text{BEQ} \\times P',
    danCheck: '600 × $250 = $150,000 (y-value at BEP)',
  },
  {
    num: '09',
    cat: 'target',
    catLabel: 'Targets & Safety',
    name: 'Target Profit Output (TPO)',
    tex: '\\text{TPO} = \\frac{\\text{TFC} + \\text{Target Profit}}{P - \\text{VC}}',
    danCheck: 'For $10,000 profit: ($30,000 + $10,000) ÷ $50 = 800 units',
  },
  {
    num: '10',
    cat: 'target',
    catLabel: 'Targets & Safety',
    name: 'Target Profit',
    tex: '\\text{Target Profit} = \\bigl(\\text{Output} \\times (P - \\text{VC})\\bigr) - \\text{TFC}',
    danCheck: 'At 850 units: (850 × $50) − $30,000 = $12,500',
  },
  {
    num: '11',
    cat: 'target',
    catLabel: 'Targets & Safety',
    name: 'Target Price',
    tex: 'P = \\frac{\\text{TFC} + \\text{Target Profit}}{\\text{Target Output}} + \\text{VC}',
    danCheck: 'For 700 units & $10k profit: ($40,000 ÷ 700) + $200 = $257.14',
  },
  {
    num: '12',
    cat: 'target',
    catLabel: 'Targets & Safety',
    name: 'Margin of Safety (MoS)',
    tex: '\\text{MoS} = \\text{Actual/Target Output} - \\text{BEQ}',
    danCheck: 'At 700 units: 700 − 600 = +100 cameras buffer above BEP',
  },
];

export interface LimitationCard {
  id: string;
  num: string;
  title: string;
  summary: string;
  generic: string;
  context: string;
  model: string;
}

export const LIMITATIONS: LimitationCard[] = [
  {
    id: 'lim-sold',
    num: '01',
    title: 'Assumes All Output Is Sold',
    summary: 'Ignores unsold inventory, demand swings, or shipping/tariff disruptions.',
    generic:
      'Break-even analysis assumes output equals sales (zero unsold stock). If units remain unsold, variable production costs are still paid without receiving revenue.',
    context:
      'Dan Electro may build 700 cameras expecting $5,000 profit, yet smartphone upgrades, seasonal slumps, or tariff/shipping delays could leave 150 cameras sitting in storage—incurring warehousing fees and turning forecast profit into a cash-flow crunch.',
    model:
      '"Although Dan Electro’s chart predicts $5,000 profit at 700 cameras, BEA assumes every camera produced is immediately sold; shipping or tariff disruptions could leave Dan Electro paying $200/unit VC on unsold stock without earning $250 revenue."',
  },
  {
    id: 'lim-linear',
    num: '02',
    title: 'Assumes Linear Cost & Revenue Lines',
    summary: 'Ignores bulk-buying economies of scale, tariffs, or volume price discounts.',
    generic:
      'Standard BEA plots TC and TR as straight lines, assuming VC per unit and selling price stay identical at every output level.',
    context:
      'At 1,200 cameras, Dan Electro could negotiate bulk discounts on optical lenses and sensors (purchasing economies of scale), dropping VC below $200 and bending TC downward. Conversely, component tariffs raise VC, while wholesale retailer discounts bend TR downward.',
    model:
      '"Dan Electro’s straight TC line assumes lenses and sensors stay at $200/camera even at 1,200 units, ignoring bulk-buying economies of scale—or conversely, wholesale price discounts below $250 that curve TR and shift BEP away from 600 cameras."',
  },
  {
    id: 'lim-static',
    num: '03',
    title: 'Static Model (Ceteris Paribus)',
    summary: 'Assumes TFC, VC, and selling price remain constant over time.',
    generic:
      'A break-even chart is a snapshot frozen at one moment. Real markets experience inflation, supplier shifts, and competitor price wars.',
    context:
      'Dan Electro’s 600-unit BEQ only holds while TFC = $30,000, VC = $200, and P = $250. If factory rent rises by $10,000 or competitors force a price cut to $230, contribution drops to $30 and BEQ surges to 1,000 cameras.',
    model:
      '"Because BEA is static, Dan Electro’s 600-camera BEQ becomes outdated as soon as costs or prices change; a $20 competitive price cut shrinks contribution from $50 to $30 and forces Dan Electro to sell 1,000 cameras just to break even."',
  },
  {
    id: 'lim-single',
    num: '04',
    title: 'Single-Product Assumption',
    summary: 'Hard to apply when a business sells multiple models with different margins.',
    generic:
      'Standard break-even charts only model one uniform product. Multi-product firms face differing contribution margins and shared fixed overheads.',
    context:
      'If Dan Electro expands from its $250 camera into budget action cams, pro mirrorless bodies, lenses, and tripods, allocating $30,000 in shared fixed overheads across lines becomes arbitrary and BEQ shifts whenever the sales mix changes.',
    model:
      '"While BEA fits Dan Electro’s single $250 camera, expanding into lenses and pro bodies with different margins makes a single BEQ misleading without assuming a constant product sales mix."',
  },
];

export interface ScenarioData {
  isDefault: boolean;
  name: string;
  product: string;
  products: string;
  tfc: number;
  batchQty: number;
  batchCost: number;
  vc: number;
  p: number;
  q1: number;
  targetProfit1: number;
  q2: number;
  q3: number;
  targetProfit2: number;
}

export const DAN_ELECTRO_SCENARIO: ScenarioData = {
  isDefault: true,
  name: 'Dan Electro Camera Business',
  product: 'camera',
  products: 'cameras',
  tfc: 30000,
  batchQty: 8,
  batchCost: 1600,
  vc: 200,
  p: 250,
  q1: 700,
  targetProfit1: 10000,
  q2: 850,
  q3: 700,
  targetProfit2: 10000,
};

const RANDOM_BUSINESSES = [
  { name: 'Dan Electro Action Optics', product: 'action camera', products: 'action cameras' },
  { name: 'Dan Electro Lens Works', product: 'prime lens', products: 'prime lenses' },
  { name: 'Dan Electro Drone Studio', product: 'camera drone', products: 'camera drones' },
  { name: 'Dan Electro Pro Audio', product: 'studio mic', products: 'studio mics' },
  { name: 'Dan Electro Field Lighting', product: 'LED rig', products: 'LED rigs' },
];

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateRandomScenario(): ScenarioData {
  const biz = pick(RANDOM_BUSINESSES);
  const contrib = pick([30, 40, 50, 60, 75, 80, 100]);
  const vc = pick([80, 100, 120, 140, 150, 160, 180, 200, 220, 240]);
  const p = vc + contrib;
  const batchQty = pick([5, 6, 8, 10, 12]);
  const batchCost = vc * batchQty;
  const beq = pick([300, 400, 500, 600, 700, 800]);
  const tfc = beq * contrib;
  const tpoDelta = pick([100, 150, 200, 250, 300]);
  const targetProfit1 = tpoDelta * contrib;
  const q1 = beq + pick([100, 150, 200]);
  const q2 = beq + pick([200, 250, 300, 350]);
  const q3 = beq + pick([50, 100, 150]);
  const targetProfit2 = pick([8000, 10000, 12000, 15000, 18000, 20000]);

  return {
    isDefault: false,
    name: biz.name,
    product: biz.product,
    products: biz.products,
    tfc,
    batchQty,
    batchCost,
    vc,
    p,
    q1,
    targetProfit1,
    q2,
    q3,
    targetProfit2,
  };
}

export interface WalkthroughStep {
  text: string;
  tex: string;
}

export interface WalkthroughProblem {
  id: string;
  num: string;
  title: string;
  formulaHint: string;
  prompt: string;
  prefix: string;
  suffix: string;
  answer: number;
  tolerance: number;
  displayAnswer: string;
  steps: WalkthroughStep[];
  note: string;
}

export function buildWalkthroughProblems(s: ScenarioData): WalkthroughProblem[] {
  const contrib = s.p - s.vc;
  const totalContribQ1 = contrib * s.q1;
  const profitQ1 = totalContribQ1 - s.tfc;
  const beq = s.tfc / contrib;
  const ber = beq * s.p;
  const tpo = (s.tfc + s.targetProfit1) / contrib;
  const totalContribQ2 = s.q2 * contrib;
  const targetProfitQ2 = totalContribQ2 - s.tfc;
  const reqContribQ3 = (s.tfc + s.targetProfit2) / s.q3;
  const targetPrice = Math.round((reqContribQ3 + s.vc) * 100) / 100;

  return [
    {
      id: 'p1',
      num: '01',
      title: 'Contribution per Unit',
      formulaHint: 'P − VC',
      prompt: `Find the variable cost per ${s.product} (${fmtMoney(s.batchCost)} for ${s.batchQty} ${s.products}) and calculate the contribution per unit at P = ${fmtMoney(s.p)}.`,
      prefix: '$',
      suffix: `/ ${s.product}`,
      answer: contrib,
      tolerance: 0.01,
      displayAnswer: `${fmtMoney(contrib)} / ${s.product}`,
      steps: [
        {
          text: 'Convert batch variable cost to VC per unit:',
          tex: `\\text{VC} = \\frac{${fmtTexMoney(s.batchCost)}}{${s.batchQty}} = ${fmtTexMoney(s.vc)}\\text{ per ${s.product}}`,
        },
        {
          text: 'Apply Contribution per Unit formula:',
          tex: '\\text{Contribution per Unit} = P - \\text{VC}',
        },
        {
          text: 'Substitute and subtract:',
          tex: `${fmtTexMoney(s.p)} - ${fmtTexMoney(s.vc)} = ${fmtTexMoney(contrib)}`,
        },
      ],
      note: `Every ${s.product} sold contributes ${fmtMoney(contrib)} toward paying off ${fmtMoney(s.tfc)} in fixed costs.`,
    },
    {
      id: 'p2',
      num: '02',
      title: `Total Contribution at ${fmtInt(s.q1)} Units`,
      formulaHint: '(P − VC) × Q',
      prompt: `Calculate total contribution if ${s.name} produces and sells ${fmtInt(s.q1)} ${s.products}.`,
      prefix: '$',
      suffix: '',
      answer: totalContribQ1,
      tolerance: 0.5,
      displayAnswer: fmtMoney(totalContribQ1),
      steps: [
        {
          text: 'Write Total Contribution formula:',
          tex: '\\text{Total Contribution} = (P - \\text{VC}) \\times Q',
        },
        {
          text: `Substitute contribution per unit = ${fmtMoney(contrib)} and Q = ${fmtInt(s.q1)}:`,
          tex: `\\text{Total Contribution} = ${fmtTexMoney(contrib)} \\times ${fmtTexInt(s.q1)} = ${fmtTexMoney(totalContribQ1)}`,
        },
      ],
      note: `Equivalent check: TR − TVC = ${fmtMoney(s.p * s.q1)} − ${fmtMoney(s.vc * s.q1)} = ${fmtMoney(totalContribQ1)}.`,
    },
    {
      id: 'p3',
      num: '03',
      title: `Profit at ${fmtInt(s.q1)} Units`,
      formulaHint: 'Total Contribution − TFC',
      prompt: `Using total contribution at ${fmtInt(s.q1)} units and TFC = ${fmtMoney(s.tfc)}, calculate profit.`,
      prefix: '$',
      suffix: '',
      answer: profitQ1,
      tolerance: 0.5,
      displayAnswer: fmtMoney(profitQ1),
      steps: [
        {
          text: 'Write Profit via Contribution formula:',
          tex: '\\text{Profit} = \\text{Total Contribution} - \\text{TFC}',
        },
        {
          text: 'Substitute values and subtract:',
          tex: `\\text{Profit} = ${fmtTexMoney(totalContribQ1)} - ${fmtTexMoney(s.tfc)} = ${fmtTexMoney(profitQ1)}`,
        },
      ],
      note: `Shortcut check: Margin of Safety (${fmtInt(s.q1 - beq)} units) × ${fmtMoney(contrib)} = ${fmtMoney(profitQ1)}.`,
    },
    {
      id: 'p4',
      num: '04',
      title: 'Break-Even Quantity (BEQ)',
      formulaHint: 'TFC ÷ (P − VC)',
      prompt: `Calculate the Break-Even Quantity (number of ${s.products} needed to cover all costs).`,
      prefix: '',
      suffix: 'units',
      answer: beq,
      tolerance: 0.01,
      displayAnswer: `${fmtInt(beq)} units`,
      steps: [
        {
          text: 'Write the Break-Even Quantity formula:',
          tex: '\\text{BEQ} = \\frac{\\text{TFC}}{P - \\text{VC}}',
        },
        {
          text: 'Substitute TFC, P, and VC:',
          tex: `\\text{BEQ} = \\frac{${fmtTexMoney(s.tfc)}}{${fmtTexMoney(s.p)} - ${fmtTexMoney(s.vc)}} = \\frac{${fmtTexMoney(s.tfc)}}{${fmtTexMoney(contrib)}}`,
        },
        {
          text: 'Divide to find BEQ:',
          tex: `\\text{BEQ} = ${fmtTexInt(beq)}\\text{ units}`,
        },
      ],
      note: `At ${fmtInt(beq)} units, TR = TC = ${fmtMoney(ber)}, so profit is $0.`,
    },
    {
      id: 'p5',
      num: '05',
      title: 'Break-Even Revenue (BER)',
      formulaHint: 'BEQ × P',
      prompt: `Calculate the Break-Even Revenue at the break-even output.`,
      prefix: '$',
      suffix: '',
      answer: ber,
      tolerance: 0.5,
      displayAnswer: fmtMoney(ber),
      steps: [
        {
          text: 'Write the Break-Even Revenue formula:',
          tex: '\\text{BER} = \\text{BEQ} \\times P',
        },
        {
          text: 'Substitute BEQ and selling price P:',
          tex: `\\text{BER} = ${fmtTexInt(beq)} \\times ${fmtTexMoney(s.p)} = ${fmtTexMoney(ber)}`,
        },
      ],
      note: `Matches TC at BEQ: ${fmtMoney(s.tfc)} + (${fmtMoney(s.vc)} × ${fmtInt(beq)}) = ${fmtMoney(ber)}.`,
    },
    {
      id: 'p6',
      num: '06',
      title: `Target Profit Output for ${fmtMoney(s.targetProfit1)}`,
      formulaHint: '(TFC + Target Profit) ÷ (P − VC)',
      prompt: `How many ${s.products} must ${s.name} sell to earn a target profit of ${fmtMoney(s.targetProfit1)}?`,
      prefix: '',
      suffix: 'units',
      answer: tpo,
      tolerance: 0.01,
      displayAnswer: `${fmtInt(tpo)} units`,
      steps: [
        {
          text: 'Write the Target Profit Output formula:',
          tex: '\\text{TPO} = \\frac{\\text{TFC} + \\text{Target Profit}}{P - \\text{VC}}',
        },
        {
          text: 'Substitute TFC, Target Profit, and Contribution per Unit:',
          tex: `\\text{TPO} = \\frac{${fmtTexMoney(s.tfc)} + ${fmtTexMoney(s.targetProfit1)}}{${fmtTexMoney(contrib)}}`,
        },
        {
          text: 'Simplify the numerator, then divide:',
          tex: `\\text{TPO} = \\frac{${fmtTexMoney(s.tfc + s.targetProfit1)}}{${fmtTexMoney(contrib)}} = ${fmtTexInt(tpo)}\\text{ units}`,
        },
      ],
      note: `TPO is ${fmtInt(tpo - beq)} units above BEQ—those extra units earn exactly ${fmtMoney(s.targetProfit1)}.`,
    },
    {
      id: 'p7',
      num: '07',
      title: `Target Profit at ${fmtInt(s.q2)} Units`,
      formulaHint: '(Output × (P − VC)) − TFC',
      prompt: `Calculate the profit earned when selling ${fmtInt(s.q2)} ${s.products} at P = ${fmtMoney(s.p)}.`,
      prefix: '$',
      suffix: '',
      answer: targetProfitQ2,
      tolerance: 0.5,
      displayAnswer: fmtMoney(targetProfitQ2),
      steps: [
        {
          text: 'Write the Target Profit formula:',
          tex: '\\text{Target Profit} = \\bigl(\\text{Output} \\times (P - \\text{VC})\\bigr) - \\text{TFC}',
        },
        {
          text: 'Compute Total Contribution first:',
          tex: `(${fmtTexInt(s.q2)} \\times ${fmtTexMoney(contrib)}) - ${fmtTexMoney(s.tfc)} = ${fmtTexMoney(totalContribQ2)} - ${fmtTexMoney(s.tfc)}`,
        },
        {
          text: 'Subtract TFC:',
          tex: `\\text{Target Profit} = ${fmtTexMoney(targetProfitQ2)}`,
        },
      ],
      note: 'Always multiply output by contribution per unit before subtracting fixed costs.',
    },
    {
      id: 'p8',
      num: '08',
      title: `Target Price for ${fmtInt(s.q3)} Units & ${fmtMoney(s.targetProfit2)} Profit`,
      formulaHint: '((TFC + Target Profit) ÷ Q) + VC',
      prompt: `What selling price is required to earn ${fmtMoney(s.targetProfit2)} profit when selling ${fmtInt(s.q3)} ${s.products}? (Round to 2 decimals.)`,
      prefix: '$',
      suffix: `/ ${s.product}`,
      answer: targetPrice,
      tolerance: 0.02,
      displayAnswer: fmtMoney(targetPrice, 2),
      steps: [
        {
          text: 'Write the Target Price formula:',
          tex: 'P = \\frac{\\text{TFC} + \\text{Target Profit}}{\\text{Target Output}} + \\text{VC}',
        },
        {
          text: 'Substitute all values and sum the numerator:',
          tex: `P = \\frac{${fmtTexMoney(s.tfc)} + ${fmtTexMoney(s.targetProfit2)}}{${fmtTexInt(s.q3)}} + ${fmtTexMoney(s.vc)} = \\frac{${fmtTexMoney(s.tfc + s.targetProfit2)}}{${fmtTexInt(s.q3)}} + ${fmtTexMoney(s.vc)}`,
        },
        {
          text: 'Divide to get required contribution/unit, then add VC:',
          tex: `P \\approx ${fmtTexMoney(reqContribQ3, 4)} + ${fmtTexMoney(s.vc)} = ${fmtTexMoney(targetPrice, 2)}`,
        },
      ],
      note: 'Keep extra decimals during intermediate division and round to 2 decimal places only at the end.',
    },
  ];
}

// ============================================================================
// Blitz Arcade Question Generator (Rapid-Fire Fun Study Game!)
// ============================================================================
export interface BlitzQuestion {
  id: string;
  category: 'Cost Sort' | 'Formula Sprint' | 'Quick Calc' | 'Exam Trap';
  prompt: string;
  options: { label: string; isTex?: boolean }[];
  correctIdx: number;
  explanation: string;
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function makeNumericOptions(correct: number, deltas: number[], format: (v: number) => string): {
  options: { label: string }[];
  correctIdx: number;
} {
  const vals = new Set<number>([correct]);
  for (const d of shuffle(deltas)) {
    const candidate = correct + d;
    if (candidate > 0 && !vals.has(candidate)) {
      vals.add(candidate);
    }
    if (vals.size === 4) break;
  }
  let bump = Math.max(10, Math.round(Math.abs(correct) * 0.25));
  while (vals.size < 4) {
    vals.add(correct + bump);
    bump += Math.max(10, Math.round(Math.abs(correct) * 0.15));
  }
  const ordered = shuffle([...vals]);
  return {
    options: ordered.map((v) => ({ label: format(v) })),
    correctIdx: ordered.indexOf(correct),
  };
}

export function generateBlitzQuestion(index: number): BlitzQuestion {
  const kind = index % 4;

  // 1. Quick Calc (mental-math friendly Dan Electro / Business variants)
  if (kind === 0) {
    const subtype = Math.floor(Math.random() * 6);
    const contrib = pick([20, 25, 40, 50, 60, 80, 100]);
    const vc = pick([80, 100, 120, 150, 180, 200]);
    const p = vc + contrib;
    const beq = pick([200, 300, 400, 500, 600, 800]);
    const tfc = beq * contrib;

    if (subtype === 0) {
      // Contribution per unit
      const { options, correctIdx } = makeNumericOptions(
        contrib,
        [-20, -10, 10, 20, 30, vc - contrib],
        (v) => fmtMoney(v),
      );
      return {
        id: `q-${index}-${Math.random()}`,
        category: 'Quick Calc',
        prompt: `Selling price P = ${fmtMoney(p)}, Variable Cost VC = ${fmtMoney(vc)}. What is Contribution per Unit?`,
        options,
        correctIdx,
        explanation: `Contribution per Unit = P − VC = ${fmtMoney(p)} − ${fmtMoney(vc)} = ${fmtMoney(contrib)}.`,
      };
    }
    if (subtype === 1) {
      // BEQ
      const { options, correctIdx } = makeNumericOptions(
        beq,
        [-200, -100, 100, 200, 300],
        (v) => `${fmtInt(v)} units`,
      );
      return {
        id: `q-${index}-${Math.random()}`,
        category: 'Quick Calc',
        prompt: `TFC = ${fmtMoney(tfc)}, P = ${fmtMoney(p)}, VC = ${fmtMoney(vc)}. Find Break-Even Quantity (BEQ).`,
        options,
        correctIdx,
        explanation: `BEQ = TFC ÷ (P − VC) = ${fmtMoney(tfc)} ÷ ${fmtMoney(contrib)} = ${fmtInt(beq)} units.`,
      };
    }
    if (subtype === 2) {
      // BER
      const ber = beq * p;
      const { options, correctIdx } = makeNumericOptions(
        ber,
        [-p * 100, p * 100, -vc * 100, p * 200],
        (v) => fmtMoney(v),
      );
      return {
        id: `q-${index}-${Math.random()}`,
        category: 'Quick Calc',
        prompt: `BEQ = ${fmtInt(beq)} cameras and Selling Price P = ${fmtMoney(p)}. What is Break-Even Revenue (BER)?`,
        options,
        correctIdx,
        explanation: `BER = BEQ × P = ${fmtInt(beq)} × ${fmtMoney(p)} = ${fmtMoney(ber)}.`,
      };
    }
    if (subtype === 3) {
      // TPO
      const extraUnits = pick([100, 200, 300]);
      const targetProfit = extraUnits * contrib;
      const tpo = beq + extraUnits;
      const { options, correctIdx } = makeNumericOptions(
        tpo,
        [-200, -100, 100, 200, -extraUnits],
        (v) => `${fmtInt(v)} units`,
      );
      return {
        id: `q-${index}-${Math.random()}`,
        category: 'Quick Calc',
        prompt: `TFC = ${fmtMoney(tfc)}, Contribution/unit = ${fmtMoney(contrib)}. Output needed for ${fmtMoney(targetProfit)} target profit?`,
        options,
        correctIdx,
        explanation: `TPO = (${fmtMoney(tfc)} + ${fmtMoney(targetProfit)}) ÷ ${fmtMoney(contrib)} = ${fmtInt(tpo)} units.`,
      };
    }
    if (subtype === 4) {
      // Profit via contribution
      const mos = pick([100, 150, 200]);
      const q = beq + mos;
      const profit = mos * contrib;
      const { options, correctIdx } = makeNumericOptions(
        profit,
        [-contrib * 50, contrib * 50, contrib * 100, tfc],
        (v) => fmtMoney(v),
      );
      return {
        id: `q-${index}-${Math.random()}`,
        category: 'Quick Calc',
        prompt: `At ${fmtInt(q)} units, Total Contribution is ${fmtMoney(q * contrib)} and TFC is ${fmtMoney(tfc)}. What is Profit?`,
        options,
        correctIdx,
        explanation: `Profit = Total Contribution − TFC = ${fmtMoney(q * contrib)} − ${fmtMoney(tfc)} = ${fmtMoney(profit)}.`,
      };
    }
    // Margin of Safety
    const mos = pick([50, 100, 150, 250]);
    const actualQ = beq + mos;
    const { options, correctIdx } = makeNumericOptions(
      mos,
      [-50, 50, 100, beq - mos],
      (v) => `${fmtInt(v)} units`,
    );
    return {
      id: `q-${index}-${Math.random()}`,
      category: 'Quick Calc',
      prompt: `Dan Electro sells ${fmtInt(actualQ)} cameras and its BEQ is ${fmtInt(beq)} cameras. What is the Margin of Safety?`,
      options,
      correctIdx,
      explanation: `Margin of Safety = Actual Output − BEQ = ${fmtInt(actualQ)} − ${fmtInt(beq)} = ${fmtInt(mos)} units.`,
    };
  }

  // 2. Cost Classification Sprint
  if (kind === 1) {
    const item = pick(COST_ITEMS);
    const askVF = Math.random() < 0.5;
    if (askVF) {
      const opts = [
        { label: 'Variable Cost (VC)' },
        { label: 'Fixed Cost (FC)' },
      ];
      const correctIdx = item.vf === 'VC' ? 0 : 1;
      return {
        id: `q-${index}-${Math.random()}`,
        category: 'Cost Sort',
        prompt: `Output behavior: "${item.name}" (${item.sub}) is a...`,
        options: opts,
        correctIdx,
        explanation: item.whyVF,
      };
    }
    const opts = [
      { label: 'Direct Cost' },
      { label: 'Indirect Cost (Overhead)' },
    ];
    const correctIdx = item.di === 'Direct' ? 0 : 1;
    return {
      id: `q-${index}-${Math.random()}`,
      category: 'Cost Sort',
      prompt: `Product traceability: "${item.name}" (${item.sub}) is a...`,
      options: opts,
      correctIdx,
      explanation: item.whyDI,
    };
  }

  // 3. Formula Matching
  if (kind === 2) {
    const target = pick(FORMULAS);
    const distractors = shuffle(FORMULAS.filter((f) => f.num !== target.num)).slice(0, 3);
    const all = shuffle([target, ...distractors]);
    return {
      id: `q-${index}-${Math.random()}`,
      category: 'Formula Sprint',
      prompt: `Pick the exact IB formula for: ${target.name}`,
      options: all.map((f) => ({ label: f.tex, isTex: true })),
      correctIdx: all.findIndex((f) => f.num === target.num),
      explanation: `${target.name} — ${target.danCheck}.`,
    };
  }

  // 4. IB Exam Traps & Evaluation
  const traps: Omit<BlitzQuestion, 'id'>[] = [
    {
      category: 'Exam Trap',
      prompt: 'On a break-even chart, where MUST the Total Cost (TC) line start on the Y-axis?',
      options: [
        { label: 'At the Fixed Costs (TFC) intercept (0, TFC)' },
        { label: 'At the origin (0, 0)' },
        { label: 'At the Break-Even Revenue (0, BER)' },
        { label: 'At Variable Cost per unit (0, VC)' },
      ],
      correctIdx: 0,
      explanation: 'When Q = 0, TVC = $0, so TC = TFC + 0 = TFC. TR starts at (0, 0), whereas TC starts at TFC!',
    },
    {
      category: 'Exam Trap',
      prompt: 'If your BEQ formula gives 600.2 cameras, what must you write on an IB exam?',
      options: [
        { label: '601 cameras (always round UP)' },
        { label: '600 cameras (round to nearest integer)' },
        { label: '600.2 cameras (leave decimal)' },
        { label: '610 cameras (round to nearest 10)' },
      ],
      correctIdx: 0,
      explanation: 'At 600 units you would still be slightly in loss. Always round BEQ and TPO UP to the next whole unit!',
    },
    {
      category: 'Exam Trap',
      prompt: 'Dan Electro negotiates bulk lens discounts at high volumes. Which BEA assumption is violated?',
      options: [
        { label: 'Linear cost & revenue lines' },
        { label: 'Single-product assumption' },
        { label: 'Assumes all output is sold' },
        { label: 'Zero fixed costs in the short run' },
      ],
      correctIdx: 0,
      explanation: 'Bulk-buying economies of scale lower VC per unit at higher volumes, curving the TC line downward.',
    },
    {
      category: 'Exam Trap',
      prompt: 'If Dan Electro cuts selling price from $250 to $230 (TFC = $30k, VC = $200), what happens to BEQ?',
      options: [
        { label: 'BEQ jumps from 600 to 1,000 units' },
        { label: 'BEQ drops from 600 to 500 units' },
        { label: 'BEQ stays at 600 units' },
        { label: 'BEQ rises to 750 units' },
      ],
      correctIdx: 0,
      explanation: 'Contribution shrinks from $50 to $30, so BEQ = $30,000 ÷ $30 = 1,000 units!',
    },
    {
      category: 'Exam Trap',
      prompt: 'What happens if a business sets Selling Price P lower than Variable Cost VC?',
      options: [
        { label: 'Negative contribution — it can NEVER break even' },
        { label: 'BEQ is 0 units' },
        { label: 'Fixed costs drop to zero' },
        { label: 'Margin of Safety increases' },
      ],
      correctIdx: 0,
      explanation: 'When P < VC, every additional unit sold loses money, so TR and TC diverge and never intersect.',
    },
    {
      category: 'Exam Trap',
      prompt: 'On an IB break-even chart, which area represents the Profit Region?',
      options: [
        { label: 'To the right of BEP, between TR (above) and TC (below)' },
        { label: 'To the left of BEP, between TC and TR' },
        { label: 'Below the Fixed Cost (FC) horizontal line' },
        { label: 'To the left of the Margin of Safety' },
      ],
      correctIdx: 0,
      explanation: 'Past BEQ, Total Revenue exceeds Total Cost (TR > TC), creating the Profit Region.',
    },
    {
      category: 'Exam Trap',
      prompt: 'Dan Electro launches pro mirrorless bodies & tripods alongside its $250 camera. Which limitation applies?',
      options: [
        { label: 'Single-product assumption' },
        { label: 'Assumes all output is sold' },
        { label: 'Assumes linear costs' },
        { label: 'Ignores fixed costs' },
      ],
      correctIdx: 0,
      explanation: 'Standard BEA only models one uniform product; multiple products with different margins require sales-mix assumptions.',
    },
    {
      category: 'Exam Trap',
      prompt: 'Which two labels are mandatory on the X and Y axes of an IB Break-Even Chart?',
      options: [
        { label: 'Y: Costs / Revenue ($) and X: Output / Quantity (units)' },
        { label: 'Y: Price ($) and X: Time (months)' },
        { label: 'Y: Profit ($) and X: Fixed Costs ($)' },
        { label: 'Y: Units Sold and X: Total Revenue ($)' },
      ],
      correctIdx: 0,
      explanation: 'IB markschemes check for Costs / Revenue ($) on the Y-axis and Output / Quantity (units) on the X-axis.',
    },
  ];

  const chosen = pick(traps);
  const indexedOpts = chosen.options.map((opt, idx) => ({ opt, isCorrect: idx === chosen.correctIdx }));
  const shuffled = shuffle(indexedOpts);
  return {
    id: `q-${index}-${Math.random()}`,
    category: chosen.category,
    prompt: chosen.prompt,
    options: shuffled.map((x) => x.opt),
    correctIdx: shuffled.findIndex((x) => x.isCorrect),
    explanation: chosen.explanation,
  };
}
