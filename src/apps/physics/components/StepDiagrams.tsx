import React from 'react';
import { StepDiagramType } from '../types';

interface Props {
  type: StepDiagramType;
}

export const StepDiagram: React.FC<Props> = ({ type }) => {
  switch (type) {
    case 'fbd-p3':
      return (
        <div className="my-3 flex flex-col items-center rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900/80 p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Free-Body Diagram (Before Terminal Speed, v &lt; vₜ)
          </div>
          <svg viewBox="0 0 260 210" className="w-full max-w-[260px] h-auto">
            <defs>
              <marker id="arr-sky" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#0ea5e9" />
              </marker>
              <marker id="arr-rose" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#f43f5e" />
              </marker>
            </defs>
            {/* Upward drag arrow (shorter) */}
            <line x1="130" y1="88" x2="130" y2="38" stroke="#0ea5e9" strokeWidth="3.5" markerEnd="url(#arr-sky)" />
            <text x="145" y="54" className="fill-sky-600 dark:fill-sky-400 text-[13px] font-semibold">
              F_d = bv² (shorter)
            </text>
            {/* Ball dot */}
            <circle cx="130" cy="96" r="9" className="fill-slate-800 dark:fill-slate-100" />
            <text x="145" y="100" className="fill-slate-500 dark:fill-slate-400 text-[11px]">
              mass m
            </text>
            {/* Downward gravity arrow (longer) */}
            <line x1="130" y1="105" x2="130" y2="190" stroke="#f43f5e" strokeWidth="3.5" markerEnd="url(#arr-rose)" />
            <text x="145" y="168" className="fill-rose-600 dark:fill-rose-400 text-[13px] font-semibold">
              F_g = mg (longer)
            </text>
            <text x="14" y="198" className="fill-slate-500 dark:fill-slate-400 text-[11px]">
              Net force downward ⇒ a &gt; 0
            </text>
          </svg>
        </div>
      );

    case 'fbd-p6':
      return (
        <div className="my-3 flex flex-col items-center rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900/80 p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Coupled Free-Body Diagrams (Newton’s 3rd Law Pairs Highlighted)
          </div>
          <svg viewBox="0 0 520 220" className="w-full max-w-[520px] h-auto">
            <defs>
              <marker id="arr-p6-emerald" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#10b981" />
              </marker>
              <marker id="arr-p6-amber" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#f59e0b" />
              </marker>
              <marker id="arr-p6-rose" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#f43f5e" />
              </marker>
              <marker id="arr-p6-indigo" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#6366f1" />
              </marker>
            </defs>

            {/* Left: Block */}
            <text x="130" y="22" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[13px] font-bold">
              Block (M_B = 0.50 kg)
            </text>
            <circle cx="130" cy="110" r="8" className="fill-slate-800 dark:fill-slate-100" />
            {/* N_B up */}
            <line x1="130" y1="102" x2="130" y2="48" stroke="#6366f1" strokeWidth="3" markerEnd="url(#arr-p6-indigo)" />
            <text x="140" y="64" className="fill-indigo-600 dark:fill-indigo-400 text-[12px] font-semibold">N_B</text>
            {/* M_B g down */}
            <line x1="130" y1="118" x2="130" y2="172" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#arr-p6-rose)" />
            <text x="140" y="168" className="fill-rose-600 dark:fill-rose-400 text-[12px] font-semibold">M_B g</text>
            {/* f_k left */}
            <line x1="122" y1="110" x2="54" y2="110" stroke="#f59e0b" strokeWidth="3" markerEnd="url(#arr-p6-amber)" />
            <text x="54" y="98" className="fill-amber-600 dark:fill-amber-400 text-[12px] font-semibold">f_k (left)</text>

            {/* Divider */}
            <line x1="255" y1="20" x2="255" y2="200" stroke="currentColor" strokeDasharray="4 4" className="text-slate-300 dark:text-slate-700" />

            {/* Right: Slab */}
            <text x="385" y="22" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[13px] font-bold">
              Slab (M_S = 3.0 kg)
            </text>
            <circle cx="385" cy="110" r="8" className="fill-slate-800 dark:fill-slate-100" />
            {/* N_floor up */}
            <line x1="385" y1="102" x2="385" y2="34" stroke="#10b981" strokeWidth="3" markerEnd="url(#arr-p6-emerald)" />
            <text x="396" y="50" className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-semibold">N_floor</text>
            {/* M_S g down */}
            <line x1="378" y1="118" x2="378" y2="192" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#arr-p6-rose)" />
            <text x="316" y="188" className="fill-rose-600 dark:fill-rose-400 text-[12px] font-semibold">M_S g</text>
            {/* N_B down */}
            <line x1="392" y1="118" x2="392" y2="162" stroke="#6366f1" strokeWidth="3" markerEnd="url(#arr-p6-indigo)" />
            <text x="402" y="160" className="fill-indigo-600 dark:fill-indigo-400 text-[12px] font-semibold">N_B (3rd Law)</text>
            {/* f_k right */}
            <line x1="393" y1="110" x2="462" y2="110" stroke="#f59e0b" strokeWidth="3" markerEnd="url(#arr-p6-amber)" />
            <text x="412" y="98" className="fill-amber-600 dark:fill-amber-400 text-[12px] font-semibold">f_k (right)</text>
          </svg>
        </div>
      );

    case 'fbd-p9':
      return (
        <div className="my-3 flex flex-col items-center rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900/80 p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Free-Body Diagram — Block Pulled at Angle θ
          </div>
          <svg viewBox="0 0 320 215" className="w-full max-w-[320px] h-auto">
            <defs>
              <marker id="arr-p9-ind" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#6366f1" />
              </marker>
              <marker id="arr-p9-rose" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#f43f5e" />
              </marker>
              <marker id="arr-p9-amb" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#f59e0b" />
              </marker>
              <marker id="arr-p9-em" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#10b981" />
              </marker>
            </defs>
            {/* Dashed horizontal reference */}
            <line x1="160" y1="110" x2="265" y2="110" stroke="currentColor" strokeDasharray="4 4" className="text-slate-400" />
            {/* Angle arc */}
            <path d="M 205 110 A 45 45 0 0 0 194 82" fill="none" stroke="#10b981" strokeWidth="1.8" />
            <text x="210" y="99" className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-semibold">θ</text>
            {/* Block */}
            <rect x="142" y="94" width="36" height="32" rx="4" className="fill-slate-200 dark:fill-slate-800 stroke-slate-600 dark:stroke-slate-400" strokeWidth="2" />
            <circle cx="160" cy="110" r="4" className="fill-slate-800 dark:fill-slate-100" />
            {/* N up */}
            <line x1="160" y1="94" x2="160" y2="38" stroke="#6366f1" strokeWidth="3" markerEnd="url(#arr-p9-ind)" />
            <text x="170" y="48" className="fill-indigo-600 dark:fill-indigo-400 text-[13px] font-semibold">N</text>
            {/* mg down */}
            <line x1="160" y1="126" x2="160" y2="195" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#arr-p9-rose)" />
            <text x="170" y="188" className="fill-rose-600 dark:fill-rose-400 text-[13px] font-semibold">mg</text>
            {/* f_k left */}
            <line x1="142" y1="110" x2="64" y2="110" stroke="#f59e0b" strokeWidth="3" markerEnd="url(#arr-p9-amb)" />
            <text x="58" y="98" className="fill-amber-600 dark:fill-amber-400 text-[12px] font-semibold">f_k = μ_k N</text>
            {/* F_1 angled */}
            <line x1="176" y1="98" x2="252" y2="42" stroke="#10b981" strokeWidth="3.2" markerEnd="url(#arr-p9-em)" />
            <text x="256" y="44" className="fill-emerald-600 dark:fill-emerald-400 text-[13px] font-bold">F₁</text>
          </svg>
        </div>
      );

    case 'sketch-p2': {
      // F(r) from 0 to 5R
      const originX = 50;
      const originY = 45;
      const stepR = 72;
      const depthFR = 140; // y = originY + depthFR is -F_R
      const pts: string[] = [];
      // Linear inside 0..R
      pts.push(`${originX},${originY}`);
      pts.push(`${originX + stepR},${originY + depthFR}`);
      // Inverse square outside R..5R
      for (let i = 1; i <= 80; i++) {
        const rRatio = 1 + (4 * i) / 80;
        const x = originX + rRatio * stepR;
        const y = originY + depthFR / (rRatio * rRatio);
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      const keyPoints = [
        { r: 1, label: '−F_R', frac: 1 },
        { r: 2, label: '−F_R/4', frac: 1 / 4 },
        { r: 3, label: '−F_R/9', frac: 1 / 9 },
        { r: 4, label: '−F_R/16', frac: 1 / 16 },
        { r: 5, label: '−F_R/25', frac: 1 / 25 },
      ];
      return (
        <div className="my-3 flex flex-col items-center rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900/80 p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Gravitational Force F(r) vs. Distance r (0 to 5R)
          </div>
          <svg viewBox="0 0 460 220" className="w-full max-w-[460px] h-auto">
            {/* Shaded interior region */}
            <rect x={originX} y={originY} width={stepR} height={depthFR + 15} className="fill-indigo-500/10" />
            <text x={originX + stepR / 2} y={208} textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[10px] font-semibold">
              Interior (r &lt; R)
            </text>
            {/* Axes */}
            <line x1={originX} y1="18" x2={originX} y2="205" stroke="currentColor" strokeWidth="1.8" className="text-slate-600 dark:text-slate-400" />
            <line x1={originX - 10} y1={originY} x2="438" y2={originY} stroke="currentColor" strokeWidth="1.8" className="text-slate-600 dark:text-slate-400" />
            <text x={originX - 16} y="24" className="fill-slate-700 dark:fill-slate-300 text-[12px] font-bold">F</text>
            <text x="442" y={originY + 4} className="fill-slate-700 dark:fill-slate-300 text-[12px] font-bold">r</text>
            <text x={originX - 16} y={originY + 4} className="fill-slate-500 text-[11px]">0</text>
            {/* R..5R ticks */}
            {[1, 2, 3, 4, 5].map((n) => (
              <g key={n}>
                <line
                  x1={originX + n * stepR}
                  y1={originY - 4}
                  x2={originX + n * stepR}
                  y2={originY + 4}
                  stroke="currentColor"
                  className="text-slate-500"
                />
                <text
                  x={originX + n * stepR}
                  y={originY - 10}
                  textAnchor="middle"
                  className="fill-slate-600 dark:fill-slate-300 text-[11px] font-semibold"
                >
                  {n === 1 ? 'R' : `${n}R`}
                </text>
              </g>
            ))}
            {/* Curve */}
            <polyline fill="none" stroke="#6366f1" strokeWidth="3" points={pts.join(' ')} />
            {/* Key markers */}
            {keyPoints.map((pt) => {
              const cx = originX + pt.r * stepR;
              const cy = originY + depthFR * pt.frac;
              return (
                <g key={pt.r}>
                  <circle cx={cx} cy={cy} r="4" fill="#f59e0b" />
                  <text
                    x={cx + (pt.r === 1 ? 6 : 0)}
                    y={cy + (pt.r === 1 ? 14 : 16)}
                    textAnchor={pt.r === 1 ? 'start' : 'middle'}
                    className="fill-amber-600 dark:fill-amber-400 text-[10px] font-semibold"
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })}
            <text x="275" y="135" className="fill-indigo-600 dark:fill-indigo-300 text-[11px] font-medium">
              Outside: F(r) = −F_R (R/r)²
            </text>
          </svg>
        </div>
      );
    }

    case 'sketch-p7': {
      const data = [
        { x2: 0.0025, F: 4 },
        { x2: 0.01, F: 17 },
        { x2: 0.0225, F: 38 },
        { x2: 0.04, F: 68 },
        { x2: 0.0625, F: 106 },
      ];
      const mapX = (v: number) => 56 + (v / 0.07) * 340;
      const mapY = (v: number) => 185 - (v / 120) * 155;
      return (
        <div className="my-3 flex flex-col items-center rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900/80 p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Linearized Lab Plot: F (N) vs. x² (m²) — Slope A ≈ 1.70 × 10³ N m⁻²
          </div>
          <svg viewBox="0 0 430 220" className="w-full max-w-[430px] h-auto">
            {/* Grid */}
            {[20, 40, 60, 80, 100, 120].map((f) => (
              <g key={f}>
                <line x1="56" y1={mapY(f)} x2="405" y2={mapY(f)} stroke="currentColor" strokeDasharray="2 3" className="text-slate-200 dark:text-slate-800" />
                <text x="48" y={mapY(f) + 4} textAnchor="end" className="fill-slate-500 text-[10px]">{f}</text>
              </g>
            ))}
            {[0.01, 0.02, 0.03, 0.04, 0.05, 0.06].map((x2) => (
              <g key={x2}>
                <line x1={mapX(x2)} y1="25" x2={mapX(x2)} y2="185" stroke="currentColor" strokeDasharray="2 3" className="text-slate-200 dark:text-slate-800" />
                <text x={mapX(x2)} y="200" textAnchor="middle" className="fill-slate-500 text-[10px]">{x2.toFixed(2)}</text>
              </g>
            ))}
            {/* Axes */}
            <line x1="56" y1="20" x2="56" y2="185" stroke="currentColor" strokeWidth="1.8" className="text-slate-600 dark:text-slate-400" />
            <line x1="56" y1="185" x2="408" y2="185" stroke="currentColor" strokeWidth="1.8" className="text-slate-600 dark:text-slate-400" />
            <text x="16" y="108" transform="rotate(-90 16 108)" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-bold">
              Force F (N)
            </text>
            <text x="230" y="216" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-bold">
              x² (m²)
            </text>
            {/* Best fit line */}
            <line x1={mapX(0)} y1={mapY(0)} x2={mapX(0.066)} y2={mapY(1696 * 0.066)} stroke="#10b981" strokeWidth="2.5" />
            {/* Data points */}
            {data.map((d, i) => (
              <circle key={i} cx={mapX(d.x2)} cy={mapY(d.F)} r="4.5" fill="#6366f1" stroke="#fff" strokeWidth="1.5" />
            ))}
            <text x="210" y="75" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-semibold">
              Best-fit line: F = (1700 N/m²) x²
            </text>
          </svg>
        </div>
      );
    }

    case 'sketch-p9': {
      const parabolaPts: string[] = [];
      for (let i = 0; i <= 40; i++) {
        const u = i / 40;
        const x = 270 + u * 160;
        const y = 165 - u * u * 125;
        parabolaPts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      return (
        <div className="my-3 flex flex-col items-center rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900/80 p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            IB SL Motion Graphs from Rest (v(0) = 0, x(0) = 0)
          </div>
          <svg viewBox="0 0 460 195" className="w-full max-w-[460px] h-auto">
            {/* Left: v(t) */}
            <line x1="40" y1="25" x2="40" y2="165" stroke="currentColor" strokeWidth="1.8" className="text-slate-600 dark:text-slate-400" />
            <line x1="40" y1="165" x2="205" y2="165" stroke="currentColor" strokeWidth="1.8" className="text-slate-600 dark:text-slate-400" />
            <polygon points="40,165 185,45 185,165" className="fill-indigo-500/15" />
            <line x1="40" y1="165" x2="185" y2="45" stroke="#6366f1" strokeWidth="3" />
            <text x="28" y="30" className="fill-slate-700 dark:fill-slate-300 text-[12px] font-bold">v</text>
            <text x="208" y="169" className="fill-slate-700 dark:fill-slate-300 text-[12px] font-bold">t</text>
            <text x="115" y="148" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-300 text-[10px] font-semibold">
              Triangle Area = ½a₁t² = x(t)
            </text>
            <text x="90" y="74" className="fill-indigo-600 dark:fill-indigo-400 text-[11px] font-semibold">
              v(t) = a₁t (slope a₁)
            </text>

            {/* Right: x(t) */}
            <line x1="270" y1="25" x2="270" y2="165" stroke="currentColor" strokeWidth="1.8" className="text-slate-600 dark:text-slate-400" />
            <line x1="270" y1="165" x2="440" y2="165" stroke="currentColor" strokeWidth="1.8" className="text-slate-600 dark:text-slate-400" />
            <polyline fill="none" stroke="#10b981" strokeWidth="3" points={parabolaPts.join(' ')} />
            <text x="258" y="30" className="fill-slate-700 dark:fill-slate-300 text-[12px] font-bold">x</text>
            <text x="443" y="169" className="fill-slate-700 dark:fill-slate-300 text-[12px] font-bold">t</text>
            <text x="305" y="65" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-semibold">
              x(t) = ½ a₁ t²
            </text>
            <text x="300" y="156" className="fill-slate-500 dark:fill-slate-400 text-[10px]">
              slope = 0 at t = 0
            </text>
          </svg>
        </div>
      );
    }
  }
};
