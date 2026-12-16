import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Eye,
  EyeOff,
  LineChart,
  RefreshCw,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import {
  buildWalkthroughProblems,
  COST_ITEMS,
  DAN_ELECTRO_SCENARIO,
  FORMULAS,
  generateRandomScenario,
  LIMITATIONS,
  type BusinessProgress,
  type ScenarioData,
} from './data';
import { fmtInt, fmtMoney, MathTex } from './math';

// ============================================================================
// Interactive Break-Even Chart Lab + Data Table + IB Exam Checklist
// ============================================================================
const TABLE_QS = [0, 200, 400, 600, 800, 1000, 1200];
const MAX_Q = 1200;

const EXAM_CHECKLIST = [
  {
    id: 'axes',
    text: 'Label Y-axis as Costs / Revenue ($) and X-axis as Output / Quantity (units) with an even ruler-drawn scale.',
  },
  {
    id: 'lines',
    text: 'Draw and label all 3 lines: FC (horizontal), TC (starts at TFC on the y-axis, never 0), and TR (starts at origin (0, 0)).',
  },
  {
    id: 'bep',
    text: 'Mark and label the Break-Even Point (BEP) where TR = TC, with dotted guide lines to both axes.',
  },
  {
    id: 'regions',
    text: 'Label the Loss Region (left of BEP, TC > TR) and Profit Region (right of BEP, TR > TC).',
  },
  {
    id: 'title',
    text: 'Add a clear chart title naming Dan Electro and mark Margin of Safety if actual output is provided.',
  },
];

function niceCeiling(maxVal: number): { yMax: number; yStep: number } {
  const raw = Math.max(maxVal, 40000);
  const candidates = [10000, 20000, 25000, 50000, 75000, 100000, 150000, 200000];
  for (const step of candidates) {
    const ticks = Math.ceil(raw / step);
    if (ticks <= 6) return { yMax: Math.max(ticks, 4) * step, yStep: step };
  }
  const fallback = Math.ceil(raw / 6 / 50000) * 50000;
  return { yMax: fallback * 6, yStep: fallback };
}

export interface ChartParams {
  tfc: number;
  vc: number;
  p: number;
  actualQ: number;
}

interface BreakEvenLabProps {
  params: ChartParams;
  onChangeParams: React.Dispatch<React.SetStateAction<ChartParams>>;
  progress: BusinessProgress;
  onUpdateProgress: (updater: (prev: BusinessProgress) => BusinessProgress) => void;
}

export const BreakEvenLab: React.FC<BreakEvenLabProps> = ({
  params,
  onChangeParams,
  progress,
  onUpdateProgress,
}) => {
  const [showMos, setShowMos] = useState(true);
  const [hoverQ, setHoverQ] = useState<number | null>(null);

  const { tfc, vc, p, actualQ } = params;
  const contrib = p - vc;
  const hasBEP = contrib > 0;
  const beqExact = hasBEP ? tfc / contrib : null;
  const berExact = hasBEP && beqExact !== null ? beqExact * p : null;
  const bepInRange = hasBEP && beqExact !== null && beqExact >= 0 && beqExact <= MAX_Q;
  const profitAtQ = p * actualQ - (tfc + vc * actualQ);

  const inspectQ = hoverQ !== null ? hoverQ : bepInRange && beqExact !== null ? Math.round(beqExact) : actualQ;
  const inspectTvc = vc * inspectQ;
  const inspectTc = tfc + inspectTvc;
  const inspectTr = p * inspectQ;
  const inspectProfit = inspectTr - inspectTc;

  // SVG Layout
  const W = 760;
  const H = 430;
  const padL = 86;
  const padR = 56;
  const padT = 30;
  const padB = 60;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const { yMax, yStep } = niceCeiling(Math.max(p * MAX_Q, tfc + vc * MAX_Q, tfc * 1.35));

  const xOf = (q: number) => padL + (q / MAX_Q) * plotW;
  const yOf = (val: number) => padT + plotH - (val / yMax) * plotH;

  const y0 = yOf(0);
  const tc0 = yOf(tfc);
  const tcEnd = yOf(tfc + vc * MAX_Q);
  const trEnd = yOf(p * MAX_Q);
  const fcY = yOf(tfc);

  const bx = bepInRange && beqExact !== null ? xOf(beqExact) : 0;
  const by = bepInRange && berExact !== null ? yOf(berExact) : 0;

  const yTicks: number[] = [];
  for (let v = 0; v <= yMax + 1; v += yStep) yTicks.push(v);

  const endLabels = [
    { key: 'TR', y: trEnd, color: '#10b981' },
    { key: 'TC', y: tcEnd, color: '#f43f5e' },
    { key: 'FC', y: fcY, color: '#60a5fa' },
  ].sort((a, b) => a.y - b.y);
  for (let i = 1; i < endLabels.length; i++) {
    if (endLabels[i].y - endLabels[i - 1].y < 16) {
      endLabels[i].y = endLabels[i - 1].y + 16;
    }
  }

  const toggleCheck = (id: string) => {
    onUpdateProgress((prev) => {
      const exists = prev.checklist.includes(id);
      return {
        ...prev,
        checklist: exists ? prev.checklist.filter((x) => x !== id) : [...prev.checklist, id],
      };
    });
  };

  return (
    <div className="space-y-6">
      {/* Controls & Chart Card */}
      <div className="space-y-5 rounded-3xl border border-slate-200/90 bg-white/90 p-5 shadow-xs backdrop-blur-xl sm:p-7 dark:border-white/[0.09] dark:bg-[#0d1017]/90">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-4 dark:border-white/[0.08]">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { label: 'Dan Electro Default', next: { tfc: 30000, vc: 200, p: 250, actualQ: 700 }, primary: true },
              { label: 'Rent Hike ($40k)', next: { tfc: 40000, vc: 200, p: 250, actualQ: 700 } },
              { label: 'Bulk Lens Deal ($180 VC)', next: { tfc: 30000, vc: 180, p: 250, actualQ: 700 } },
              { label: 'Price Cut ($230 P)', next: { tfc: 30000, vc: 200, p: 230, actualQ: 700 } },
            ].map((pr) => (
              <button
                key={pr.label}
                type="button"
                onClick={() => onChangeParams(pr.next)}
                className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  pr.primary
                    ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-400 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-200'
                }`}
              >
                {pr.label}
              </button>
            ))}
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-300">
            <input
              type="checkbox"
              checked={showMos}
              onChange={(e) => setShowMos(e.target.checked)}
              className="accent-amber-500"
            />
            Show Margin of Safety
          </label>
        </div>

        {/* Sliders */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Total Fixed Costs (TFC)', val: fmtMoney(tfc), min: 5000, max: 80000, step: 1000, num: tfc, key: 'tfc' as const },
            { label: 'Variable Cost / Unit (VC)', val: fmtMoney(vc), min: 50, max: 380, step: 5, num: vc, key: 'vc' as const },
            { label: 'Selling Price (P)', val: fmtMoney(p), min: 100, max: 500, step: 5, num: p, key: 'p' as const },
            { label: 'Actual Output (Q)', val: `${fmtInt(actualQ)} units`, min: 0, max: 1200, step: 50, num: actualQ, key: 'actualQ' as const },
          ].map((sl) => (
            <div
              key={sl.key}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-white/[0.08] dark:bg-white/[0.03]"
            >
              <div className="mb-1.5 flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {sl.label}
                </span>
                <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400">
                  {sl.val}
                </span>
              </div>
              <input
                type="range"
                min={sl.min}
                max={sl.max}
                step={sl.step}
                value={sl.num}
                onChange={(e) =>
                  onChangeParams((prev) => ({ ...prev, [sl.key]: Number(e.target.value) }))
                }
                className="w-full"
              />
            </div>
          ))}
        </div>

        {(!hasBEP || (beqExact !== null && beqExact > MAX_Q)) && (
          <div className="flex items-start gap-2.5 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs text-rose-800 dark:text-rose-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {!hasBEP
                ? `No break-even possible: Selling Price (${fmtMoney(p)}) is not greater than Variable Cost (${fmtMoney(vc)}). Contribution per unit is ${fmtMoney(contrib)}.`
                : `BEQ (${Math.ceil(beqExact!)} units) exceeds the 0–1,200 camera chart window. Raise P or lower TFC/VC to bring BEP inside 1,200 units.`}
            </span>
          </div>
        )}

        {/* KPIs */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-white/[0.07] dark:bg-white/[0.03]">
            <div className="font-mono text-[10px] text-slate-400">CONTRIB / UNIT</div>
            <div className="mt-0.5 font-mono text-base font-bold text-slate-950 dark:text-white">
              {fmtMoney(contrib)}
            </div>
          </div>
          <div className="rounded-2xl border border-amber-500/35 bg-amber-500/[0.07] p-3">
            <div className="font-mono text-[10px] text-amber-700 dark:text-amber-300">BEQ</div>
            <div className="mt-0.5 font-mono text-base font-bold text-slate-950 dark:text-white">
              {hasBEP && beqExact !== null ? `${Math.ceil(beqExact)} units` : 'No BEP'}
            </div>
          </div>
          <div className="rounded-2xl border border-amber-500/35 bg-amber-500/[0.07] p-3">
            <div className="font-mono text-[10px] text-amber-700 dark:text-amber-300">BER</div>
            <div className="mt-0.5 font-mono text-base font-bold text-slate-950 dark:text-white">
              {hasBEP && berExact !== null ? fmtMoney(Math.round(berExact)) : '—'}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-white/[0.07] dark:bg-white/[0.03]">
            <div className="font-mono text-[10px] text-slate-400">MARGIN OF SAFETY</div>
            <div className="mt-0.5 font-mono text-base font-bold text-slate-950 dark:text-white">
              {hasBEP && beqExact !== null
                ? `${actualQ - beqExact >= 0 ? '+' : ''}${Math.round(actualQ - beqExact)} u`
                : '—'}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-white/[0.07] dark:bg-white/[0.03]">
            <div className="font-mono text-[10px] text-slate-400">PROFIT AT Q={actualQ}</div>
            <div
              className={`mt-0.5 font-mono text-base font-bold ${
                profitAtQ > 0
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : profitAtQ < 0
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-slate-950 dark:text-white'
              }`}
            >
              {profitAtQ > 0 ? `+${fmtMoney(profitAtQ)}` : fmtMoney(profitAtQ)}
            </div>
          </div>
        </div>

        {/* SVG Break-Even Chart */}
        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-white/[0.08] dark:bg-[#080a0f]">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full select-none"
            onMouseLeave={() => setHoverQ(null)}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const svgX = ((e.clientX - rect.left) / rect.width) * W;
              const rawQ = ((svgX - padL) / plotW) * MAX_Q;
              if (rawQ >= 0 && rawQ <= MAX_Q) {
                setHoverQ(Math.round(rawQ / 10) * 10);
              }
            }}
          >
            {/* Gridlines */}
            {yTicks.map((v) => {
              const yy = yOf(v);
              return (
                <g key={v}>
                  <line
                    x1={padL}
                    y1={yy}
                    x2={W - padR}
                    y2={yy}
                    stroke="currentColor"
                    strokeOpacity="0.11"
                  />
                  <text
                    x={padL - 10}
                    y={yy + 4}
                    textAnchor="end"
                    fill="currentColor"
                    opacity="0.55"
                    fontSize="11"
                    fontFamily="monospace"
                  >
                    {v === 0 ? '$0' : `$${Math.round(v / 1000)}k`}
                  </text>
                </g>
              );
            })}

            {TABLE_QS.map((q) => {
              const xx = xOf(q);
              return (
                <g key={q}>
                  <line
                    x1={xx}
                    y1={padT}
                    x2={xx}
                    y2={y0}
                    stroke="currentColor"
                    strokeOpacity="0.09"
                    strokeDasharray="2 4"
                  />
                  <text
                    x={xx}
                    y={y0 + 19}
                    textAnchor="middle"
                    fill="currentColor"
                    opacity="0.55"
                    fontSize="11"
                    fontFamily="monospace"
                  >
                    {q}
                  </text>
                </g>
              );
            })}

            {/* Shaded Loss & Profit Regions */}
            {bepInRange && beqExact !== null ? (
              <>
                <polygon
                  points={`${xOf(0)},${y0} ${xOf(0)},${tc0} ${bx},${by}`}
                  fill="rgba(244,63,94,0.13)"
                />
                <polygon
                  points={`${bx},${by} ${xOf(MAX_Q)},${trEnd} ${xOf(MAX_Q)},${tcEnd}`}
                  fill="rgba(16,185,129,0.14)"
                />
                {beqExact >= 180 && (
                  <text
                    x={xOf(beqExact * 0.32)}
                    y={yOf((tfc + (tfc + vc * beqExact * 0.32) + p * beqExact * 0.32) / 3)}
                    textAnchor="middle"
                    fill="#f43f5e"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    LOSS
                  </text>
                )}
                {MAX_Q - beqExact >= 180 && (
                  <text
                    x={xOf(beqExact + (MAX_Q - beqExact) * 0.68)}
                    y={yOf(
                      (tfc +
                        vc * (beqExact + (MAX_Q - beqExact) * 0.68) +
                        p * (beqExact + (MAX_Q - beqExact) * 0.68)) /
                        2,
                    )}
                    textAnchor="middle"
                    fill="#10b981"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    PROFIT
                  </text>
                )}
              </>
            ) : (
              <polygon
                points={`${xOf(0)},${y0} ${xOf(0)},${tc0} ${xOf(MAX_Q)},${tcEnd} ${xOf(MAX_Q)},${trEnd}`}
                fill="rgba(244,63,94,0.13)"
              />
            )}

            {/* Axes */}
            <line x1={padL} y1={padT - 4} x2={padL} y2={y0} stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
            <line x1={padL} y1={y0} x2={W - padR + 4} y2={y0} stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />

            {/* FC, TC, TR Lines */}
            <line x1={xOf(0)} y1={fcY} x2={xOf(MAX_Q)} y2={fcY} stroke="#60a5fa" strokeWidth="2" strokeDasharray="6 4" />
            <line x1={xOf(0)} y1={tc0} x2={xOf(MAX_Q)} y2={tcEnd} stroke="#f43f5e" strokeWidth="2.5" />
            <line x1={xOf(0)} y1={y0} x2={xOf(MAX_Q)} y2={trEnd} stroke="#10b981" strokeWidth="2.5" />

            {/* Margin of Safety */}
            {showMos && bepInRange && beqExact !== null && Math.round(beqExact) !== actualQ && (
              <g>
                <line
                  x1={xOf(actualQ)}
                  y1={padT}
                  x2={xOf(actualQ)}
                  y2={y0}
                  stroke={actualQ > beqExact ? '#10b981' : '#f43f5e'}
                  strokeDasharray="3 3"
                  opacity="0.7"
                />
                <line
                  x1={bx}
                  y1={y0 - 14}
                  x2={xOf(actualQ)}
                  y2={y0 - 14}
                  stroke={actualQ > beqExact ? '#10b981' : '#f43f5e'}
                  strokeWidth="2.4"
                />
                <text
                  x={(bx + xOf(actualQ)) / 2}
                  y={y0 - 20}
                  textAnchor="middle"
                  fill={actualQ > beqExact ? '#10b981' : '#f43f5e'}
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  MoS {actualQ > beqExact ? '+' : ''}
                  {Math.round(actualQ - beqExact)}
                </text>
              </g>
            )}

            {/* BEP Dotted Guides & Badge */}
            {bepInRange && beqExact !== null && berExact !== null && (
              <g>
                <line x1={bx} y1={by} x2={bx} y2={y0} stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1={padL} y1={by} x2={bx} y2={by} stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 4" />
                <circle cx={bx} cy={by} r="6.5" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.5" />
                <circle cx={bx} cy={by} r="2.5" fill="#f59e0b" />
                <rect
                  x={bx < W - padR - 175 ? bx + 10 : bx - 168}
                  y={Math.max(padT + 4, Math.min(by - 32, y0 - 44))}
                  width="158"
                  height="24"
                  rx="6"
                  fill="#0f172a"
                  stroke="#f59e0b"
                />
                <text
                  x={(bx < W - padR - 175 ? bx + 10 : bx - 168) + 79}
                  y={Math.max(padT + 4, Math.min(by - 32, y0 - 44)) + 15.5}
                  textAnchor="middle"
                  fill="#fde68a"
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  BEP ({Math.round(beqExact)}, {fmtMoney(Math.round(berExact))})
                </text>
              </g>
            )}

            {/* Hover crosshair */}
            {hoverQ !== null && (
              <line
                x1={xOf(hoverQ)}
                y1={padT}
                x2={xOf(hoverQ)}
                y2={y0}
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeDasharray="2 3"
              />
            )}

            {/* Line end labels */}
            {endLabels.map((lbl) => (
              <text
                key={lbl.key}
                x={W - padR + 8}
                y={lbl.y + 4}
                fill={lbl.color}
                fontSize="11.5"
                fontWeight="700"
                fontFamily="monospace"
              >
                {lbl.key}
              </text>
            ))}

            {/* Axis Titles */}
            <text x={padL + plotW / 2} y={H - 12} textAnchor="middle" fill="currentColor" opacity="0.8" fontSize="11.5" fontWeight="600" fontFamily="monospace">
              Output / Quantity (units)
            </text>
            <text transform={`translate(20, ${padT + plotH / 2}) rotate(-90)`} textAnchor="middle" fill="currentColor" opacity="0.8" fontSize="11.5" fontWeight="600" fontFamily="monospace">
              Costs / Revenue ($)
            </text>
          </svg>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/70 bg-white/90 px-3.5 py-2 font-mono text-xs text-slate-600 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-slate-300">
            <span>Q = <strong>{fmtInt(inspectQ)}</strong></span>
            <span>FC: <strong>{fmtMoney(tfc)}</strong></span>
            <span>TVC: <strong>{fmtMoney(inspectTvc)}</strong></span>
            <span>TC: <strong>{fmtMoney(inspectTc)}</strong></span>
            <span>TR: <strong>{fmtMoney(inspectTr)}</strong></span>
            <span className={inspectProfit > 0 ? 'text-emerald-600 dark:text-emerald-400' : inspectProfit < 0 ? 'text-rose-600 dark:text-rose-400' : 'text-amber-500'}>
              Profit: <strong>{inspectProfit > 0 ? `+${fmtMoney(inspectProfit)}` : fmtMoney(inspectProfit)}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Auto-updating Data Table */}
      <div className="overflow-x-auto rounded-3xl border border-slate-200/90 bg-white/90 shadow-xs dark:border-white/[0.09] dark:bg-[#0d1017]/90">
        <table className="w-full min-w-[540px] border-collapse font-mono text-xs">
          <thead>
            <tr className="border-b border-slate-200/80 bg-slate-50/80 text-right text-[10.5px] uppercase tracking-wider text-slate-500 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-400">
              <th className="px-4 py-3 text-left">Output (Q)</th>
              <th className="px-4 py-3">FC</th>
              <th className="px-4 py-3">VC × Q</th>
              <th className="px-4 py-3">TC</th>
              <th className="px-4 py-3">TR</th>
              <th className="px-4 py-3">Profit / Loss</th>
            </tr>
          </thead>
          <tbody>
            {TABLE_QS.map((q) => {
              const tvc = vc * q;
              const tc = tfc + tvc;
              const tr = p * q;
              const prof = tr - tc;
              const isBep = hasBEP && beqExact !== null && Math.abs(q - beqExact) < 0.001;
              return (
                <tr
                  key={q}
                  className={`border-b border-slate-200/60 last:border-0 dark:border-white/[0.06] ${
                    isBep ? 'bg-amber-500/12 font-bold text-slate-950 dark:text-white' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <td className="px-4 py-2.5 text-left">
                    {fmtInt(q)} units
                    {isBep && (
                      <span className="ml-2 rounded-full bg-amber-500 px-2 py-0.5 text-[9.5px] font-bold text-slate-950">
                        BEP
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2.5 text-right">{fmtMoney(tfc)}</td>
                  <td className="px-4 py-2.5 text-right">{fmtMoney(tvc)}</td>
                  <td className="px-4 py-2.5 text-right">{fmtMoney(tc)}</td>
                  <td className="px-4 py-2.5 text-right">{fmtMoney(tr)}</td>
                  <td
                    className={`px-4 py-2.5 text-right ${
                      prof > 0
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : prof < 0
                          ? 'text-rose-600 dark:text-rose-400'
                          : ''
                    }`}
                  >
                    {prof > 0 ? `+${fmtMoney(prof)}` : fmtMoney(prof)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* IB Exam Chart Checklist */}
      <div className="rounded-3xl border border-amber-500/35 bg-white/90 p-5 shadow-xs sm:p-6 dark:bg-[#0d1017]/90">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Never Lose Easy Paper Marks
            </div>
            <h3 className="text-base font-semibold text-slate-950 dark:text-white">
              IB Exam Chart Checklist
            </h3>
          </div>
          <span className="font-mono text-xs text-slate-400">
            {progress.checklist.length}/{EXAM_CHECKLIST.length} checked
          </span>
        </div>
        <div className="space-y-2">
          {EXAM_CHECKLIST.map((item) => {
            const on = progress.checklist.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleCheck(item.id)}
                className={`flex w-full cursor-pointer items-start gap-3 rounded-2xl border p-3 text-left text-xs transition ${
                  on
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200'
                    : 'border-slate-200/80 bg-slate-50/70 text-slate-600 hover:border-slate-300 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-slate-300'
                }`}
              >
                <CheckCircle2
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    on ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-600'
                  }`}
                />
                <span>{item.text}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 8-Part Walkthrough & Randomized Practice Generator
// ============================================================================
interface WalkthroughDrillProps {
  progress: BusinessProgress;
  onUpdateProgress: (updater: (prev: BusinessProgress) => BusinessProgress) => void;
  onPlotScenario: (params: ChartParams) => void;
}

export const WalkthroughDrill: React.FC<WalkthroughDrillProps> = ({
  progress,
  onUpdateProgress,
  onPlotScenario,
}) => {
  const [scenario, setScenario] = useState<ScenarioData>(DAN_ELECTRO_SCENARIO);
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Record<string, 'right' | 'wrong'>>({});
  const [openSols, setOpenSols] = useState<Record<string, boolean>>({});

  const problems = useMemo(() => buildWalkthroughProblems(scenario), [scenario]);

  const checkAnswer = (probId: string, answer: number, tolerance: number) => {
    const raw = (inputs[probId] || '').trim();
    const cleaned = raw.replace(/[$,\s]/g, '').replace(/units?$/i, '');
    const num = Number(cleaned);
    if (!cleaned || Number.isNaN(num) || Math.abs(num - answer) > tolerance) {
      setStatus((prev) => ({ ...prev, [probId]: 'wrong' }));
    } else {
      setStatus((prev) => ({ ...prev, [probId]: 'right' }));
      setOpenSols((prev) => ({ ...prev, [probId]: true }));
      if (scenario.isDefault && !progress.solvedDefault.includes(probId)) {
        onUpdateProgress((prev) => ({
          ...prev,
          solvedDefault: [...prev.solvedDefault, probId],
        }));
      }
    }
  };

  const loadScenario = (next: ScenarioData) => {
    setScenario(next);
    setInputs({});
    setStatus({});
    setOpenSols({});
  };

  const allOpen = problems.every((p) => openSols[p.id]);

  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-slate-200/90 bg-white/90 p-5 shadow-xs dark:border-white/[0.09] dark:bg-[#0d1017]/90">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              {scenario.isDefault ? 'Default Worksheet Preset' : 'Randomized Practice Set'}
            </div>
            <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
              {scenario.name}
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => loadScenario(generateRandomScenario())}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-amber-400"
            >
              <Shuffle className="h-3.5 w-3.5" />
              New Random Numbers
            </button>
            <button
              type="button"
              onClick={() => loadScenario(DAN_ELECTRO_SCENARIO)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-slate-300 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Dan Electro
            </button>
            <button
              type="button"
              onClick={() =>
                onPlotScenario({
                  tfc: scenario.tfc,
                  vc: scenario.vc,
                  p: scenario.p,
                  actualQ: Math.min(1200, scenario.q1),
                })
              }
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-amber-400 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
            >
              <LineChart className="h-3.5 w-3.5" />
              Plot in Chart
            </button>
            <button
              type="button"
              onClick={() => {
                const next: Record<string, boolean> = {};
                problems.forEach((p) => {
                  next[p.id] = !allOpen;
                });
                setOpenSols(next);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              {allOpen ? 'Hide All Steps' : 'Show All Steps'}
            </button>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700 dark:bg-white/[0.06] dark:text-slate-200">
            TFC = <strong>{fmtMoney(scenario.tfc)}</strong>
          </span>
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700 dark:bg-white/[0.06] dark:text-slate-200">
            VC Batch = <strong>{fmtMoney(scenario.batchCost)} for {scenario.batchQty} {scenario.products}</strong>
          </span>
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700 dark:bg-white/[0.06] dark:text-slate-200">
            Price P = <strong>{fmtMoney(scenario.p)}</strong>
          </span>
        </div>
      </div>

      {problems.map((prob) => {
        const st = status[prob.id];
        const open = Boolean(openSols[prob.id]);
        return (
          <div
            key={prob.id}
            className={`rounded-3xl border bg-white/90 p-5 shadow-xs transition dark:bg-[#0d1017]/90 ${
              st === 'right'
                ? 'border-emerald-500/50'
                : st === 'wrong'
                  ? 'border-rose-500/50'
                  : 'border-slate-200/90 dark:border-white/[0.09]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                Problem {prob.num} • {prob.title}
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                Formula: {prob.formulaHint}
              </span>
            </div>

            <p className="mt-2 text-sm font-medium text-slate-900 dark:text-white">{prob.prompt}</p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/[0.04]">
                {prob.prefix && (
                  <span className="px-2.5 font-mono text-xs text-slate-400">{prob.prefix}</span>
                )}
                <input
                  type="text"
                  inputMode="decimal"
                  value={inputs[prob.id] || ''}
                  onChange={(e) => setInputs((prev) => ({ ...prev, [prob.id]: e.target.value }))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') checkAnswer(prob.id, prob.answer, prob.tolerance);
                  }}
                  placeholder="Answer"
                  className="w-32 bg-transparent px-2.5 py-1.5 font-mono text-sm text-slate-900 outline-none dark:text-white"
                />
                {prob.suffix && (
                  <span className="px-2.5 font-mono text-xs text-slate-400">{prob.suffix}</span>
                )}
              </div>

              <button
                type="button"
                onClick={() => checkAnswer(prob.id, prob.answer, prob.tolerance)}
                className="cursor-pointer rounded-xl bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950"
              >
                Check
              </button>

              <button
                type="button"
                onClick={() => setOpenSols((prev) => ({ ...prev, [prob.id]: !open }))}
                className="cursor-pointer font-mono text-xs font-semibold text-amber-600 underline underline-offset-4 dark:text-amber-400"
              >
                {open ? 'Hide steps' : 'Show worked steps'}
              </button>

              {st === 'right' && (
                <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  ✓ Correct ({prob.displayAnswer})
                </span>
              )}
              {st === 'wrong' && (
                <span className="font-mono text-xs font-semibold text-rose-600 dark:text-rose-400">
                  Try again or open worked steps
                </span>
              )}
            </div>

            {open && (
              <div className="mt-4 space-y-2.5 rounded-2xl border-l-2 border-amber-500 bg-slate-50/90 p-4 dark:bg-white/[0.03]">
                {prob.steps.map((step, idx) => (
                  <div key={idx} className="grid gap-1 sm:grid-cols-[64px_1fr] sm:items-baseline">
                    <span className="font-mono text-[10.5px] font-bold uppercase text-amber-600 dark:text-amber-400">
                      Step {idx + 1}
                    </span>
                    <div>
                      <div className="text-xs text-slate-600 dark:text-slate-300">{step.text}</div>
                      <MathTex tex={step.tex} display />
                    </div>
                  </div>
                ))}
                <div className="border-t border-slate-200/80 pt-2 text-xs text-slate-500 dark:border-white/[0.07] dark:text-slate-400">
                  {prob.note}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

// ============================================================================
// Costs, Formulas (12) & Evaluation Flashcards (4) Reference Tab
// ============================================================================
interface ReferenceSuiteProps {
  progress: BusinessProgress;
  onUpdateProgress: (updater: (prev: BusinessProgress) => BusinessProgress) => void;
}

export const ReferenceSuite: React.FC<ReferenceSuiteProps> = ({ progress, onUpdateProgress }) => {
  const [maskFormulas, setMaskFormulas] = useState(false);
  const [peeked, setPeeked] = useState<Record<string, boolean>>({});
  const [openEval, setOpenEval] = useState<Record<string, boolean>>({ 'lim-sold': true });

  const toggleEvalMaster = (id: string) => {
    onUpdateProgress((prev) => {
      const exists = prev.masteredEvals.includes(id);
      return {
        ...prev,
        masteredEvals: exists
          ? prev.masteredEvals.filter((x) => x !== id)
          : [...prev.masteredEvals, id],
      };
    });
  };

  return (
    <div className="space-y-8">
      {/* 4 Cost Classification Cards */}
      <section className="space-y-3">
        <h3 className="text-xl font-semibold text-slate-950 dark:text-white">
          1. Cost Classifications (Unit 3.1)
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            {
              title: 'Variable Costs (VC)',
              tag: 'Output-Linked',
              def: 'Costs that change directly with the level of output produced (TVC = $0 when Q = 0).',
              ex: 'Camera lenses, CMOS sensors, retail packaging, per-unit courier shipping.',
            },
            {
              title: 'Fixed Costs (FC)',
              tag: 'Short-Run Constant',
              def: 'Costs that do not change with output in the short run—paid even at zero output.',
              ex: 'Factory rent, business insurance, management salaries, equipment leases.',
            },
            {
              title: 'Direct Costs',
              tag: 'Product-Traceable',
              def: 'Costs clearly and directly attributable to producing a specific good or service.',
              ex: 'Raw optical components, camera boxes, dedicated camera calibration machine lease.',
            },
            {
              title: 'Indirect Costs (Overheads)',
              tag: 'Shared Overheads',
              def: 'Costs that cannot be directly linked to a single unit of output.',
              ex: 'Rent, utilities, legal/accounting retainers, brand marketing campaigns.',
            },
          ].map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-slate-200/90 bg-white/90 p-5 dark:border-white/[0.09] dark:bg-[#0d1017]/90"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-semibold text-slate-950 dark:text-white">{c.title}</h4>
                <span className="rounded-full bg-amber-500/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                  {c.tag}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {c.def}
              </p>
              <p className="mt-2.5 border-t border-slate-200/70 pt-2 text-xs text-slate-500 dark:border-white/[0.07] dark:text-slate-400">
                <strong className="text-slate-700 dark:text-slate-200">Dan Electro:</strong> {c.ex}
              </p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 text-xs text-slate-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300">
          Want to drill all {COST_ITEMS.length} Dan Electro cost items fast? Switch to{' '}
          <strong className="text-slate-900 dark:text-white">Review Games → Cost Conveyor Sort</strong>!
        </div>
      </section>

      {/* 12 Formula Cards */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xl font-semibold text-slate-950 dark:text-white">
            2. All 12 Exam Formulas
          </h3>
          <button
            type="button"
            onClick={() => {
              setMaskFormulas((m) => !m);
              setPeeked({});
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-amber-400 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
          >
            {maskFormulas ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            {maskFormulas ? 'Reveal All Formulas' : 'Hide Formulas (Recall Mode)'}
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FORMULAS.map((f) => {
            const hidden = maskFormulas && !peeked[f.num];
            return (
              <div
                key={f.num}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/90 p-4 dark:border-white/[0.09] dark:bg-[#0d1017]/90"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="font-bold text-amber-600 dark:text-amber-400">#{f.num}</span>
                    <span className="text-slate-400">{f.catLabel}</span>
                  </div>
                  <h4 className="mt-1 text-sm font-semibold text-slate-950 dark:text-white">
                    {f.name}
                  </h4>
                  <button
                    type="button"
                    onClick={() =>
                      maskFormulas && setPeeked((p) => ({ ...p, [f.num]: !p[f.num] }))
                    }
                    className="relative mt-2.5 flex min-h-[58px] w-full cursor-pointer items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/80 px-2 py-2 dark:border-white/[0.07] dark:bg-white/[0.03]"
                  >
                    <div className={hidden ? 'opacity-10 blur-sm select-none' : ''}>
                      <MathTex tex={f.tex} display />
                    </div>
                    {hidden && (
                      <span className="absolute font-mono text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                        Click to peek
                      </span>
                    )}
                  </button>
                </div>
                <p className="mt-2.5 text-[11.5px] text-slate-500 dark:text-slate-400">
                  {f.danCheck}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Evaluation Flashcards */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xl font-semibold text-slate-950 dark:text-white">
            3. Limitations of Break-Even Analysis (AO3/AO4)
          </h3>
          <span className="font-mono text-xs text-slate-400">
            {progress.masteredEvals.length}/{LIMITATIONS.length} mastered
          </span>
        </div>

        <div className="space-y-2.5">
          {LIMITATIONS.map((lim) => {
            const isOpen = Boolean(openEval[lim.id]);
            const mastered = progress.masteredEvals.includes(lim.id);
            return (
              <div
                key={lim.id}
                className={`overflow-hidden rounded-2xl border bg-white/90 dark:bg-[#0d1017]/90 ${
                  mastered
                    ? 'border-emerald-500/45'
                    : 'border-slate-200/90 dark:border-white/[0.09]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenEval((p) => ({ ...p, [lim.id]: !isOpen }))}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left hover:bg-slate-50/70 dark:hover:bg-white/[0.03]"
                >
                  <div>
                    <div className="font-mono text-[10px] font-bold uppercase text-amber-600 dark:text-amber-400">
                      Limitation {lim.num} {mastered ? '• ✓ Mastered' : ''}
                    </div>
                    <div className="text-sm font-semibold text-slate-950 dark:text-white">
                      {lim.title}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{lim.summary}</div>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-400 transition ${isOpen ? 'rotate-180 text-amber-500' : ''}`}
                  />
                </button>

                {isOpen && (
                  <div className="space-y-3 border-t border-slate-200/70 px-5 py-4 dark:border-white/[0.07]">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-xs text-slate-600 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-slate-300">
                        <div className="mb-1 font-mono text-[10px] font-bold uppercase text-slate-400">
                          Generic Textbook Point
                        </div>
                        {lim.generic}
                      </div>
                      <div className="rounded-xl border border-amber-500/35 bg-amber-500/[0.06] p-3.5 text-xs text-slate-700 dark:text-slate-200">
                        <div className="mb-1 font-mono text-[10px] font-bold uppercase text-amber-600 dark:text-amber-400">
                          Dan Electro Application (Full Marks)
                        </div>
                        {lim.context}
                      </div>
                    </div>
                    <div className="rounded-xl border-l-2 border-emerald-500 bg-emerald-500/10 p-3 text-xs text-emerald-900 dark:text-emerald-200">
                      <strong>Model IB Sentence:</strong> {lim.model}
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => toggleEvalMaster(lim.id)}
                        className={`cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                          mastered
                            ? 'bg-emerald-500 text-slate-950'
                            : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200'
                        }`}
                      >
                        {mastered ? '✓ Mastered' : 'Mark as Mastered'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
