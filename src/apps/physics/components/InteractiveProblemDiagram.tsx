import React, { useState } from 'react';
import { Eye, Layers, Sliders } from 'lucide-react';
import { MathInline } from './MathText';

interface Props {
  problemId: number;
  p8RollingMode?: boolean;
  onToggleP8RollingMode?: () => void;
}

const P7_DATA = [
  { x: 0.05, f: 4 },
  { x: 0.1, f: 17 },
  { x: 0.15, f: 38 },
  { x: 0.2, f: 68 },
  { x: 0.25, f: 106 },
];

// ============================================================================
// P1: Ballistic Pendulum — Interactive Stage & Angle Schematic
// ============================================================================
const DiagramP1: React.FC = () => {
  const [phase, setPhase] = useState<'before' | 'embed' | 'swing'>('swing');
  const [thetaDeg, setThetaDeg] = useState(36);
  const [showFbd, setShowFbd] = useState(true);

  const pivX = 220;
  const pivY = 24;
  const L = 128;
  const rad = ((phase === 'swing' ? thetaDeg : 0) * Math.PI) / 180;
  const bx = pivX + L * Math.sin(rad);
  const by = pivY + L * Math.cos(rad);
  const yRest = pivY + L;
  const hFactor = +(1 - Math.cos((thetaDeg * Math.PI) / 180)).toFixed(3);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-[11px] font-semibold dark:border-white/10 dark:bg-white/[0.04]">
          {(
            [
              ['before', '1. Impact'],
              ['embed', '2. Embedded'],
              ['swing', '3. Max Height'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setPhase(id)}
              className={`cursor-pointer rounded-md px-2.5 py-1 transition ${
                phase === id
                  ? 'bg-white text-indigo-700 shadow-2xs dark:bg-white/12 dark:text-white'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setShowFbd((v) => !v)}
          className={`inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
            showFbd
              ? 'border-indigo-400/50 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300'
              : 'border-slate-200 text-slate-500 dark:border-white/10 dark:text-slate-400'
          }`}
        >
          <Eye className="h-3 w-3" />
          FBD
        </button>
      </div>

      <svg viewBox="0 0 420 215" className="h-auto w-full rounded-xl border border-slate-200/80 bg-slate-50/70 dark:border-white/[0.08] dark:bg-[#080a0f]">
        <defs>
          <marker id="arr-p1-blue" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="#6366f1" />
          </marker>
          <marker id="arr-p1-rose" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="#f43f5e" />
          </marker>
          <marker id="arr-p1-emerald" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="#10b981" />
          </marker>
        </defs>

        {/* Ceiling */}
        <line x1="140" y1={pivY} x2="300" y2={pivY} stroke="currentColor" strokeOpacity="0.35" strokeWidth="2.5" />
        <circle cx={pivX} cy={pivY} r="4" fill="#6366f1" />

        {/* Vertical Reference & Swing Arc */}
        <line x1={pivX} y1={pivY} x2={pivX} y2={yRest + 18} stroke="currentColor" strokeOpacity="0.2" strokeDasharray="4 4" />
        <path
          d={`M ${pivX} ${yRest} A ${L} ${L} 0 0 0 ${bx.toFixed(1)} ${by.toFixed(1)}`}
          fill="none"
          stroke="#6366f1"
          strokeOpacity="0.35"
          strokeDasharray="4 3"
          strokeWidth="1.5"
        />

        {/* Ghost resting block when swung */}
        {phase === 'swing' && (
          <rect
            x={pivX - 18}
            y={yRest - 12}
            width="36"
            height="24"
            rx="4"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeDasharray="3 3"
          />
        )}

        {/* Cord */}
        <line x1={pivX} y1={pivY} x2={bx} y2={by} stroke="currentColor" strokeOpacity="0.7" strokeWidth="2" />
        <text
          x={(pivX + bx) / 2 + (phase === 'swing' ? -14 : 10)}
          y={(pivY + by) / 2}
          fill="currentColor"
          fontSize="12"
          fontFamily="serif"
          fontStyle="italic"
        >
          ℓ
        </text>

        {/* Angle arc */}
        {phase === 'swing' && (
          <>
            <path
              d={`M ${pivX} ${pivY + 34} A 34 34 0 0 0 ${(pivX + 34 * Math.sin(rad)).toFixed(1)} ${(pivY + 34 * Math.cos(rad)).toFixed(1)}`}
              fill="none"
              stroke="#f59e0b"
              strokeWidth="1.8"
            />
            <text x={pivX + 14} y={pivY + 52} fill="#f59e0b" fontSize="11" fontWeight="600" fontFamily="monospace">
              θ = {thetaDeg}°
            </text>
          </>
        )}

        {/* Block */}
        <g transform={`translate(${bx}, ${by}) rotate(${-(phase === 'swing' ? thetaDeg : 0)})`}>
          <rect x="-20" y="-13" width="40" height="26" rx="4" fill="#6366f1" fillOpacity="0.2" stroke="#6366f1" strokeWidth="2" />
          <text x="0" y="4" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700" fontFamily="monospace">
            {phase === 'before' ? 'M₀' : 'm+M₀'}
          </text>
          {phase !== 'before' && <rect x="-24" y="-2.5" width="10" height="5" rx="1.5" fill="#f59e0b" />}
        </g>

        {/* Incoming Dart in Before phase */}
        {phase === 'before' && (
          <g>
            <line x1="60" y1={yRest} x2="145" y2={yRest} stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
            <polygon points="145,147 158,152 145,157" fill="#f59e0b" />
            <line x1="75" y1={yRest - 16} x2="140" y2={yRest - 16} stroke="#10b981" strokeWidth="1.8" markerEnd="url(#arr-p1-emerald)" />
            <text x="108" y={yRest - 22} textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700" fontFamily="monospace">
              m, v₀
            </text>
          </g>
        )}

        {/* Post-collision velocity in Embed phase */}
        {phase === 'embed' && (
          <g>
            <line x1={bx + 24} y1={by} x2={bx + 78} y2={by} stroke="#10b981" strokeWidth="2" markerEnd="url(#arr-p1-emerald)" />
            <text x={bx + 54} y={by - 8} textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700" fontFamily="monospace">
              v_f
            </text>
          </g>
        )}

        {/* Height rise dimension h */}
        {phase === 'swing' && (
          <g>
            <line x1={bx + 28} y1={by} x2={365} y2={by} stroke="#10b981" strokeOpacity="0.5" strokeDasharray="3 3" />
            <line x1={pivX + 24} y1={yRest} x2={365} y2={yRest} stroke="#10b981" strokeOpacity="0.5" strokeDasharray="3 3" />
            <line x1="355" y1={yRest} x2="355" y2={by} stroke="#10b981" strokeWidth="1.8" />
            <text x="364" y={(yRest + by) / 2 + 4} fill="#10b981" fontSize="11" fontWeight="700" fontFamily="monospace">
              h
            </text>
          </g>
        )}

        {/* FBD Vectors */}
        {showFbd && (
          <g>
            <line
              x1={bx}
              y1={by}
              x2={bx - 42 * Math.sin(rad)}
              y2={by - 42 * Math.cos(rad)}
              stroke="#6366f1"
              strokeWidth="2.2"
              markerEnd="url(#arr-p1-blue)"
            />
            <text x={bx - 48 * Math.sin(rad) - 10} y={by - 44 * Math.cos(rad)} fill="#6366f1" fontSize="11" fontWeight="700" fontFamily="monospace">
              T
            </text>
            <line x1={bx} y1={by + 13} x2={bx} y2={by + 48} stroke="#f43f5e" strokeWidth="2.2" markerEnd="url(#arr-p1-rose)" />
            <text x={bx + 8} y={by + 48} fill="#f43f5e" fontSize="10.5" fontWeight="700" fontFamily="monospace">
              (m+M₀)g
            </text>
          </g>
        )}
      </svg>

      {phase === 'swing' && (
        <div className="flex items-center gap-3 text-xs">
          <span className="font-mono text-slate-500 dark:text-slate-400">
            <MathInline tex="\theta_{\max}" />
          </span>
          <input
            type="range"
            min={10}
            max={65}
            value={thetaDeg}
            onChange={(e) => setThetaDeg(Number(e.target.value))}
            className="flex-1"
          />
          <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
            {thetaDeg}°
          </span>
        </div>
      )}

      <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-xs text-slate-700 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-slate-300">
        <MathInline
          tex={`h = \\ell(1 - \\cos ${thetaDeg}^\\circ) \\approx ${hFactor}\\,\\ell, \\qquad v_0 = \\frac{m + M_0}{m}\\sqrt{2g\\ell(1-\\cos\\theta_{\\max})}`}
        />
      </div>
    </div>
  );
};

// ============================================================================
// P2: Viscous Penetration & Planet Tunnel — Dual Interactive Diagram
// ============================================================================
const DiagramP2: React.FC = () => {
  const [sub, setSub] = useState<'drag' | 'tunnel'>('tunnel');
  const [frac, setFrac] = useState(0.55); // for drag: x/x_max in [0,1]; for tunnel: r/R in [-1,1]

  const rRatio = sub === 'tunnel' ? +(frac * 2 - 1).toFixed(2) : frac;

  return (
    <div className="space-y-3">
      <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-[11px] font-semibold dark:border-white/10 dark:bg-white/[0.04]">
        <button
          type="button"
          onClick={() => setSub('drag')}
          className={`cursor-pointer rounded-md px-2.5 py-1 transition ${
            sub === 'drag'
              ? 'bg-white text-indigo-700 shadow-2xs dark:bg-white/12 dark:text-white'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          Mech 1(d): Viscous Drag
        </button>
        <button
          type="button"
          onClick={() => setSub('tunnel')}
          className={`cursor-pointer rounded-md px-2.5 py-1 transition ${
            sub === 'tunnel'
              ? 'bg-white text-indigo-700 shadow-2xs dark:bg-white/12 dark:text-white'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          Mech 2: Planet Tunnel SHM
        </button>
      </div>

      {sub === 'drag' ? (
        <svg viewBox="0 0 420 200" className="h-auto w-full rounded-xl border border-slate-200/80 bg-slate-50/70 dark:border-white/[0.08] dark:bg-[#080a0f]">
          <defs>
            <marker id="arr-p2-r" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 Z" fill="#f43f5e" />
            </marker>
            <marker id="arr-p2-g" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 Z" fill="#10b981" />
            </marker>
          </defs>
          {/* Fixed Wood Block */}
          <rect x="130" y="42" width="245" height="116" rx="8" fill="#f59e0b" fillOpacity="0.14" stroke="#f59e0b" strokeWidth="2" />
          <text x="252" y="62" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="700" fontFamily="monospace">
            FIXED BLOCK (F = −bv)
          </text>
          {/* Stopping depth marker */}
          <line x1="335" y1="74" x2="335" y2="146" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="4 3" />
          <text x="335" y="168" textAnchor="middle" fill="currentColor" opacity="0.65" fontSize="10.5" fontFamily="monospace">
            x_max = mv₀/b
          </text>
          <text x="130" y="168" textAnchor="middle" fill="currentColor" opacity="0.65" fontSize="10.5" fontFamily="monospace">
            x = 0
          </text>

          {/* Dart at penetration fraction */}
          {(() => {
            const xDart = 130 + frac * 205;
            const vRatio = Math.max(0, 1 - frac);
            return (
              <g>
                <line x1="130" y1="100" x2={xDart} y2="100" stroke="#f59e0b" strokeOpacity="0.4" strokeWidth="6" />
                <polygon points={`${xDart - 18},95 ${xDart},100 ${xDart - 18},105`} fill="#6366f1" />
                {vRatio > 0.04 && (
                  <>
                    <line
                      x1={xDart + 4}
                      y1="100"
                      x2={xDart + 4 + vRatio * 55}
                      y2="100"
                      stroke="#10b981"
                      strokeWidth="2.2"
                      markerEnd="url(#arr-p2-g)"
                    />
                    <text x={xDart + 10 + vRatio * 30} y="90" fill="#10b981" fontSize="10.5" fontWeight="700" fontFamily="monospace">
                      v
                    </text>
                    <line
                      x1={xDart - 18}
                      y1="118"
                      x2={xDart - 18 - vRatio * 62}
                      y2="118"
                      stroke="#f43f5e"
                      strokeWidth="2.2"
                      markerEnd="url(#arr-p2-r)"
                    />
                    <text x={xDart - 22 - vRatio * 36} y="134" fill="#f43f5e" fontSize="10.5" fontWeight="700" fontFamily="monospace">
                      −bv
                    </text>
                  </>
                )}
              </g>
            );
          })()}
        </svg>
      ) : (
        <svg viewBox="0 0 420 215" className="h-auto w-full rounded-xl border border-slate-200/80 bg-slate-50/70 dark:border-white/[0.08] dark:bg-[#080a0f]">
          <defs>
            <marker id="arr-p2-force" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 Z" fill="#f43f5e" />
            </marker>
          </defs>
          {/* Planet Sphere */}
          <circle cx="210" cy="108" r="84" fill="#6366f1" fillOpacity="0.1" stroke="#6366f1" strokeWidth="2" />
          {/* Enclosed Sphere of radius |r| */}
          <circle
            cx="210"
            cy="108"
            r={Math.abs(rRatio) * 84}
            fill="#10b981"
            fillOpacity="0.18"
            stroke="#10b981"
            strokeDasharray="4 3"
            strokeWidth="1.6"
          />
          {/* Diametric Tunnel */}
          <rect x="200" y="24" width="20" height="168" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.3" />
          {/* Center dot */}
          <circle cx="210" cy="108" r="3" fill="currentColor" opacity="0.7" />
          {/* Radius label R */}
          <line x1="210" y1="108" x2="294" y2="108" stroke="#6366f1" strokeDasharray="3 3" />
          <text x="255" y="102" fill="#6366f1" fontSize="11.5" fontWeight="700" fontFamily="monospace">
            R (density ρ)
          </text>
          {/* Ball at position r */}
          {(() => {
            const by = 108 - rRatio * 78;
            const forceLen = Math.abs(rRatio) * 52;
            const forceDir = rRatio > 0 ? 1 : -1;
            return (
              <g>
                <circle cx="210" cy={by} r="7" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.5" />
                <text x="228" y={by + 4} fill="#f59e0b" fontSize="11" fontWeight="700" fontFamily="monospace">
                  m (r = {rRatio.toFixed(2)}R)
                </text>
                {Math.abs(rRatio) > 0.06 && (
                  <>
                    <line
                      x1="210"
                      y1={by}
                      x2="210"
                      y2={by + forceDir * forceLen}
                      stroke="#f43f5e"
                      strokeWidth="2.4"
                      markerEnd="url(#arr-p2-force)"
                    />
                    <text x="164" y={by + forceDir * (forceLen / 2) + 4} fill="#f43f5e" fontSize="10.5" fontWeight="700" fontFamily="monospace">
                      F_g ∝ −r
                    </text>
                  </>
                )}
              </g>
            );
          })()}
        </svg>
      )}

      <div className="flex items-center gap-3 text-xs">
        <span className="font-mono text-slate-500 dark:text-slate-400">
          {sub === 'drag' ? 'Penetration x / x_max' : 'Ball Position r / R'}
        </span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.02}
          value={frac}
          onChange={(e) => setFrac(Number(e.target.value))}
          className="flex-1"
        />
        <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
          {sub === 'drag' ? `${Math.round(frac * 100)}%` : `${rRatio.toFixed(2)}R`}
        </span>
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-xs text-slate-700 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-slate-300">
        {sub === 'drag' ? (
          <MathInline
            tex={`v(x) = v_0\\left(1 - \\frac{x}{x_{\\max}}\\right) = ${(1 - frac).toFixed(2)}\\,v_0, \\qquad x_{\\max} = \\frac{mv_0}{b}`}
          />
        ) : (
          <MathInline
            tex={`M_{\\text{enc}} = \\left|\\frac{r}{R}\\right|^3 M = ${Math.abs(rRatio ** 3).toFixed(3)}\\,M, \\qquad F_r = -\\frac{4}{3}\\pi G\\rho m r`}
          />
        )}
      </div>
    </div>
  );
};

// ============================================================================
// P3: Falling Ball with Quadratic Air Drag — Live FBD + Asymptotic v(t)
// ============================================================================
const DiagramP3: React.FC = () => {
  const [vRatio, setVRatio] = useState(0.6); // v / v_t in [0, 1]
  const dragRatio = vRatio * vRatio;
  const accelRatio = Math.max(0, 1 - dragRatio);

  // Build tanh curve points for v(t)/v_t = tanh(tau)
  const curvePts = Array.from({ length: 40 }, (_, i) => {
    const tau = (i / 39) * 3.2;
    const x = 225 + (tau / 3.2) * 165;
    const y = 165 - Math.tanh(tau) * 118;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  const tauNow = vRatio >= 0.995 ? 3.2 : Math.min(3.2, Math.atanh(vRatio));
  const dotX = 225 + (tauNow / 3.2) * 165;
  const dotY = 165 - vRatio * 118;

  return (
    <div className="space-y-3">
      <svg viewBox="0 0 420 205" className="h-auto w-full rounded-xl border border-slate-200/80 bg-slate-50/70 dark:border-white/[0.08] dark:bg-[#080a0f]">
        <defs>
          <marker id="arr-p3-rose" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="#f43f5e" />
          </marker>
          <marker id="arr-p3-sky" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="#0ea5e9" />
          </marker>
        </defs>

        {/* Left: Live FBD */}
        <text x="95" y="22" textAnchor="middle" fill="currentColor" opacity="0.65" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          LIVE FREE-BODY DIAGRAM
        </text>
        <circle cx="95" cy="105" r="14" fill="#6366f1" fillOpacity="0.2" stroke="#6366f1" strokeWidth="2.2" />
        <text x="95" y="109" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700" fontFamily="monospace">
          m
        </text>
        {/* Constant gravity mg */}
        <line x1="95" y1="119" x2="95" y2="177" stroke="#f43f5e" strokeWidth="2.6" markerEnd="url(#arr-p3-rose)" />
        <text x="108" y="168" fill="#f43f5e" fontSize="11.5" fontWeight="700" fontFamily="monospace">
          mg
        </text>
        {/* Quadratic drag bv^2 */}
        {dragRatio > 0.02 && (
          <>
            <line
              x1="95"
              y1="91"
              x2="95"
              y2={91 - dragRatio * 58}
              stroke="#0ea5e9"
              strokeWidth="2.6"
              markerEnd="url(#arr-p3-sky)"
            />
            <text x="108" y={Math.max(42, 86 - dragRatio * 46)} fill="#0ea5e9" fontSize="11" fontWeight="700" fontFamily="monospace">
              bv² = {dragRatio.toFixed(2)}mg
            </text>
          </>
        )}

        {/* Divider */}
        <line x1="196" y1="20" x2="196" y2="185" stroke="currentColor" strokeOpacity="0.12" />

        {/* Right: v(t) curve */}
        <text x="308" y="22" textAnchor="middle" fill="currentColor" opacity="0.65" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          v(t) APPROACHES v_t
        </text>
        <line x1="225" y1="36" x2="225" y2="168" stroke="currentColor" strokeOpacity="0.3" />
        <line x1="225" y1="165" x2="396" y2="165" stroke="currentColor" strokeOpacity="0.3" />
        <line x1="225" y1="47" x2="394" y2="47" stroke="#10b981" strokeDasharray="4 3" strokeWidth="1.4" />
        <text x="219" y="51" textAnchor="end" fill="#10b981" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          v_t
        </text>
        <polyline fill="none" stroke="#6366f1" strokeWidth="2.4" points={curvePts} />
        <circle cx={dotX} cy={dotY} r="5" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.5" />
        <text x="394" y="182" textAnchor="end" fill="currentColor" opacity="0.6" fontSize="10.5" fontFamily="monospace">
          t
        </text>
      </svg>

      <div className="flex items-center gap-3 text-xs">
        <span className="font-mono text-slate-500 dark:text-slate-400">
          Speed <MathInline tex="v / v_t" />
        </span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.02}
          value={vRatio}
          onChange={(e) => setVRatio(Number(e.target.value))}
          className="flex-1"
        />
        <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
          {Math.round(vRatio * 100)}% of <MathInline tex="v_t" />
        </span>
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-xs text-slate-700 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-slate-300">
        <MathInline
          tex={`a = g\\left(1 - \\left(\\frac{v}{v_t}\\right)^2\\right) = ${accelRatio.toFixed(2)}\\,g, \\qquad v_t = \\sqrt{\\frac{mg}{b}}`}
        />
      </div>
    </div>
  );
};

// ============================================================================
// P4: Cart Collision Sensor Graphs (Exact Vector Rebuild of v(t) & F(t))
// ============================================================================
const DiagramP4: React.FC = () => {
  const [t, setT] = useState(0.35);

  // Piece-wise sensor model matching worksheet: t1=0.33 to t2=0.37, Fmax=40N, v: +0.22 -> -0.18
  const forceAt = (time: number) => {
    if (time <= 0.33 || time >= 0.37) return 0;
    if (time <= 0.35) return 40 * ((time - 0.33) / 0.02);
    return 40 * ((0.37 - time) / 0.02);
  };
  const velAt = (time: number) => {
    if (time <= 0.33) return 0.22;
    if (time >= 0.37) return -0.18;
    // Integrate triangle pulse: impulse ratio in [0, 1]
    const u = (time - 0.33) / 0.04;
    const areaFrac = u <= 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u);
    return 0.22 - 0.4 * areaFrac;
  };

  const fNow = forceAt(t);
  const vNow = velAt(t);
  const mx = (time: number) => 54 + ((time - 0.3) / 0.1) * 336;
  const myV = (v: number) => 60 - (v / 0.3) * 38;
  const myF = (f: number) => 186 - (f / 45) * 64;

  const vCurve = Array.from({ length: 61 }, (_, i) => {
    const ti = 0.3 + (i / 60) * 0.1;
    return `${mx(ti).toFixed(1)},${myV(velAt(ti)).toFixed(1)}`;
  }).join(' ');

  return (
    <div className="space-y-3">
      <svg viewBox="0 0 420 218" className="h-auto w-full rounded-xl border border-slate-200/80 bg-slate-50/70 dark:border-white/[0.08] dark:bg-[#080a0f]">
        {/* Top Graph: v(t) */}
        <text x="54" y="16" fill="#6366f1" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          v(t) (m/s) — Motion Sensor
        </text>
        <line x1="54" y1="22" x2="54" y2="96" stroke="currentColor" strokeOpacity="0.3" />
        <line x1="54" y1={myV(0)} x2="394" y2={myV(0)} stroke="currentColor" strokeOpacity="0.3" />
        <text x="48" y={myV(0.22) + 3} textAnchor="end" fill="currentColor" opacity="0.6" fontSize="9.5" fontFamily="monospace">
          +0.22
        </text>
        <text x="48" y={myV(-0.18) + 3} textAnchor="end" fill="currentColor" opacity="0.6" fontSize="9.5" fontFamily="monospace">
          −0.18
        </text>
        <polyline fill="none" stroke="#6366f1" strokeWidth="2.3" points={vCurve} />
        <circle cx={mx(t)} cy={myV(vNow)} r="4.5" fill="#6366f1" />

        {/* Bottom Graph: F(t) */}
        <text x="54" y="114" fill="#f43f5e" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          F(t) (N) — Force Sensor (Shaded Impulse J)
        </text>
        <line x1="54" y1="120" x2="54" y2="188" stroke="currentColor" strokeOpacity="0.3" />
        <line x1="54" y1="186" x2="394" y2="186" stroke="currentColor" strokeOpacity="0.3" />
        <polygon
          points={`${mx(0.33)},186 ${mx(0.35)},${myF(40)} ${mx(0.37)},186`}
          fill="rgba(244,63,94,0.22)"
          stroke="#f43f5e"
          strokeWidth="2.2"
        />
        <text x="48" y={myF(40) + 3} textAnchor="end" fill="currentColor" opacity="0.6" fontSize="9.5" fontFamily="monospace">
          40
        </text>
        <text x="48" y="189" textAnchor="end" fill="currentColor" opacity="0.6" fontSize="9.5" fontFamily="monospace">
          0
        </text>
        <circle cx={mx(t)} cy={myF(fNow)} r="4.5" fill="#f43f5e" />

        {/* Vertical Time Scrub Line */}
        <line x1={mx(t)} y1="20" x2={mx(t)} y2="188" stroke="#f59e0b" strokeDasharray="3 3" strokeWidth="1.5" />

        {/* Shared Time Ticks */}
        {[0.3, 0.33, 0.35, 0.37, 0.4].map((tk) => (
          <text key={tk} x={mx(tk)} y="204" textAnchor="middle" fill="currentColor" opacity="0.6" fontSize="9.5" fontFamily="monospace">
            {tk.toFixed(2)}s
          </text>
        ))}
      </svg>

      <div className="flex items-center gap-3 text-xs">
        <span className="font-mono text-slate-500 dark:text-slate-400">Scrub time t</span>
        <input
          type="range"
          min={0.3}
          max={0.4}
          step={0.002}
          value={t}
          onChange={(e) => setT(Number(e.target.value))}
          className="flex-1"
        />
        <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
          {t.toFixed(3)} s
        </span>
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-xs text-slate-700 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-slate-300">
        <MathInline
          tex={`v(${t.toFixed(3)}) = ${vNow >= 0 ? '+' : ''}${vNow.toFixed(2)}\\text{ m s}^{-1}, \\quad F = ${fNow.toFixed(1)}\\text{ N}, \\quad |J| = \\int_{0.33}^{0.37} F\\,dt = 0.80\\text{ N s}`}
        />
      </div>
    </div>
  );
};

// ============================================================================
// P5: Rolling Cart (4 Disk Tires) + Spring Bumper — Track Stage Scrubber
// ============================================================================
const DiagramP5: React.FC = () => {
  const [stage, setStage] = useState<'top' | 'flat' | 'spring'>('flat');

  const cartPos =
    stage === 'top'
      ? { x: 82, y: 60, rot: 28, springW: 72 }
      : stage === 'flat'
        ? { x: 220, y: 146, rot: 0, springW: 72 }
        : { x: 318, y: 146, rot: 0, springW: 34 };

  const energy =
    stage === 'top'
      ? { ug: 100, kt: 0, kr: 0, us: 0 }
      : stage === 'flat'
        ? { ug: 0, kt: 80, kr: 20, us: 0 }
        : { ug: 0, kt: 0, kr: 0, us: 100 };

  return (
    <div className="space-y-3">
      <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-[11px] font-semibold dark:border-white/10 dark:bg-white/[0.04]">
        {(
          [
            ['top', '1. Top of Ramp'],
            ['flat', '2. Rolling Flat'],
            ['spring', '3. Max Compression'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setStage(id)}
            className={`cursor-pointer rounded-md px-2.5 py-1 transition ${
              stage === id
                ? 'bg-white text-indigo-700 shadow-2xs dark:bg-white/12 dark:text-white'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 420 190" className="h-auto w-full rounded-xl border border-slate-200/80 bg-slate-50/70 dark:border-white/[0.08] dark:bg-[#080a0f]">
        {/* Ramp & Floor */}
        <polyline points="24,48 168,162 396,162" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="2.5" />
        {/* Height h guide */}
        <line x1="42" y1="48" x2="42" y2="162" stroke="#10b981" strokeDasharray="3 3" strokeWidth="1.5" />
        <text x="50" y="110" fill="#10b981" fontSize="12" fontWeight="700" fontFamily="serif" fontStyle="italic">
          h
        </text>
        {/* Wall & Spring */}
        <line x1="396" y1="112" x2="396" y2="164" stroke="currentColor" strokeOpacity="0.6" strokeWidth="4" />
        {(() => {
          const xStart = 396 - cartPos.springW;
          const coils = 6;
          const step = cartPos.springW / coils;
          const pts = [`396,146`];
          for (let i = 0; i < coils; i++) {
            const xMid = 396 - (i + 0.5) * step;
            const yOff = i % 2 === 0 ? 136 : 156;
            pts.push(`${xMid.toFixed(1)},${yOff}`);
          }
          pts.push(`${xStart.toFixed(1)},146`);
          return (
            <g>
              <polyline fill="none" stroke="#f59e0b" strokeWidth="2.2" points={pts.join(' ')} />
              <text x={(396 + xStart) / 2} y="128" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="700" fontFamily="monospace">
                k
              </text>
            </g>
          );
        })()}

        {/* Cart with 4 solid disk tires */}
        <g transform={`translate(${cartPos.x}, ${cartPos.y}) rotate(${cartPos.rot})`}>
          <rect x="-28" y="-16" width="56" height="22" rx="4" fill="#6366f1" fillOpacity="0.22" stroke="#6366f1" strokeWidth="2" />
          <text x="0" y="-2" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700" fontFamily="monospace">
            body m
          </text>
          <circle cx="-18" cy="9" r="7" fill="#0ea5e9" fillOpacity="0.3" stroke="#0ea5e9" strokeWidth="2" />
          <circle cx="18" cy="9" r="7" fill="#0ea5e9" fillOpacity="0.3" stroke="#0ea5e9" strokeWidth="2" />
        </g>
      </svg>

      {/* Live Energy Partition Bar */}
      <div className="space-y-1.5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 text-xs dark:border-white/[0.07] dark:bg-white/[0.03]">
        <div className="flex justify-between font-mono text-[10.5px] text-slate-500 dark:text-slate-400">
          <span>ENERGY PARTITION (<MathInline tex="M_{\text{tot}} = 2m" />)</span>
          <span>
            {stage === 'top'
              ? '100% Ug'
              : stage === 'flat'
                ? '80% K_trans + 20% K_rot'
                : '100% Us'}
          </span>
        </div>
        <div className="flex h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
          <div className="bg-emerald-500 transition-all" style={{ width: `${energy.ug}%` }} />
          <div className="bg-indigo-500 transition-all" style={{ width: `${energy.kt}%` }} />
          <div className="bg-sky-400 transition-all" style={{ width: `${energy.kr}%` }} />
          <div className="bg-amber-500 transition-all" style={{ width: `${energy.us}%` }} />
        </div>
        <div className="pt-1 text-slate-700 dark:text-slate-300">
          <MathInline tex="K_{\text{tot}} = \frac{1}{2}(2m)v^2 + 4\left(\frac{1}{4}\cdot\frac{m}{4}v^2\right) = \frac{5}{4}mv^2 \implies v = \sqrt{\frac{8}{5}gh}" />
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// P6: Block Sliding on Long Slab — Interactive Action-Reaction FBD & Slip
// ============================================================================
const DiagramP6: React.FC = () => {
  const [frac, setFrac] = useState(0.45);
  const [showFbd, setShowFbd] = useState(true);

  const v0 = 4.0;
  const vf = (0.5 * v0) / 3.5; // 0.571 m/s
  const vB = v0 - frac * (v0 - vf);
  const vS = frac * vf;
  const slabX = 95 + frac * 65;
  const blockX = slabX + 26 + frac * 110;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          Frictionless Floor • Internal Friction <MathInline tex="\mu_k = 0.20" />
        </span>
        <button
          type="button"
          onClick={() => setShowFbd((v) => !v)}
          className={`inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
            showFbd
              ? 'border-indigo-400/50 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300'
              : 'border-slate-200 text-slate-500 dark:border-white/10'
          }`}
        >
          <Eye className="h-3 w-3" />
          Action-Reaction FBD
        </button>
      </div>

      <svg viewBox="0 0 420 195" className="h-auto w-full rounded-xl border border-slate-200/80 bg-slate-50/70 dark:border-white/[0.08] dark:bg-[#080a0f]">
        <defs>
          <marker id="arr-p6-r" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="#f43f5e" />
          </marker>
          <marker id="arr-p6-g" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="#10b981" />
          </marker>
        </defs>

        {/* Frictionless Floor */}
        <line x1="20" y1="154" x2="400" y2="154" stroke="currentColor" strokeOpacity="0.4" strokeWidth="2" />
        <text x="210" y="174" textAnchor="middle" fill="currentColor" opacity="0.55" fontSize="10.5" fontFamily="monospace">
          FRICTIONLESS HORIZONTAL FLOOR (p_x conserved)
        </text>

        {/* Slab M_S */}
        <rect x={slabX} y="122" width="190" height="30" rx="4" fill="#0ea5e9" fillOpacity="0.18" stroke="#0ea5e9" strokeWidth="2" />
        <text x={slabX + 95} y="141" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700" fontFamily="monospace">
          Slab M_S = 3.0 kg
        </text>

        {/* Block M_B */}
        <rect x={blockX} y="88" width="44" height="32" rx="4" fill="#6366f1" fillOpacity="0.24" stroke="#6366f1" strokeWidth="2" />
        <text x={blockX + 22} y="108" textAnchor="middle" fill="currentColor" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          M_B
        </text>

        {/* Velocities */}
        <line
          x1={blockX + 22}
          y1="74"
          x2={blockX + 22 + vB * 14}
          y2="74"
          stroke="#10b981"
          strokeWidth="2.2"
          markerEnd="url(#arr-p6-g)"
        />
        <text x={blockX + 22 + vB * 7} y="65" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="700" fontFamily="monospace">
          v_B={vB.toFixed(2)}
        </text>

        {/* Action-Reaction Friction Pair while slipping */}
        {showFbd && frac < 0.99 && (
          <g>
            <line x1={blockX + 8} y1="116" x2={blockX - 38} y2="116" stroke="#f43f5e" strokeWidth="2.2" markerEnd="url(#arr-p6-r)" />
            <text x={blockX - 44} y="114" textAnchor="end" fill="#f43f5e" fontSize="10" fontWeight="700" fontFamily="monospace">
              −f_k
            </text>
            <line x1={blockX + 22} y1="126" x2={blockX + 68} y2="126" stroke="#f43f5e" strokeWidth="2.2" markerEnd="url(#arr-p6-r)" />
            <text x={blockX + 74} y="130" fill="#f43f5e" fontSize="10" fontWeight="700" fontFamily="monospace">
              +f_k
            </text>
          </g>
        )}
      </svg>

      <div className="flex items-center gap-3 text-xs">
        <span className="font-mono text-slate-500 dark:text-slate-400">Slip Progress</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.02}
          value={frac}
          onChange={(e) => setFrac(Number(e.target.value))}
          className="flex-1"
        />
        <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
          {frac >= 0.99 ? 'Locked Together' : `${Math.round(frac * 100)}%`}
        </span>
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-xs text-slate-700 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-slate-300">
        <MathInline
          tex={`v_B = ${vB.toFixed(2)}\\text{ m s}^{-1}, \\quad v_S = ${vS.toFixed(2)}\\text{ m s}^{-1} \\longrightarrow v_f = \\frac{M_B v_0}{M_B + M_S} = 0.57\\text{ m s}^{-1}`}
        />
      </div>
    </div>
  );
};

// ============================================================================
// P7: Nonlinear Spring F(x) = Ax^2 — Live Curve + Area Integral + Cart
// ============================================================================
const DiagramP7: React.FC = () => {
  const [xMax, setXMax] = useState(0.1);
  const A = 1700;
  const work = (A * xMax ** 3) / 3;

  const mx = (x: number) => 52 + (x / 0.26) * 338;
  const my = (f: number) => 166 - (f / 115) * 136;

  const curvePts = Array.from({ length: 41 }, (_, i) => {
    const xi = (i / 40) * 0.25;
    return `${mx(xi).toFixed(1)},${my(A * xi * xi).toFixed(1)}`;
  }).join(' ');

  const areaPts = [
    `${mx(0)},166`,
    ...Array.from({ length: 25 }, (_, i) => {
      const xi = (i / 24) * xMax;
      return `${mx(xi).toFixed(1)},${my(A * xi * xi).toFixed(1)}`;
    }),
    `${mx(xMax).toFixed(1)},166`,
  ].join(' ');

  return (
    <div className="space-y-3">
      <svg viewBox="0 0 420 198" className="h-auto w-full rounded-xl border border-slate-200/80 bg-slate-50/70 dark:border-white/[0.08] dark:bg-[#080a0f]">
        <line x1="52" y1="22" x2="52" y2="168" stroke="currentColor" strokeOpacity="0.35" />
        <line x1="52" y1="166" x2="396" y2="166" stroke="currentColor" strokeOpacity="0.35" />

        {/* Shaded cubic work integral */}
        <polygon points={areaPts} fill="rgba(99,102,241,0.22)" />
        {/* Curve F = 1700 x^2 */}
        <polyline fill="none" stroke="#6366f1" strokeWidth="2.4" points={curvePts} />
        {/* 5 Experimental Data Points */}
        {P7_DATA.map((pt) => (
          <circle key={pt.x} cx={mx(pt.x)} cy={my(pt.f)} r="4" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.2" />
        ))}
        {/* Vertical compression marker */}
        <line x1={mx(xMax)} y1={my(A * xMax * xMax)} x2={mx(xMax)} y2="166" stroke="#10b981" strokeDasharray="3 3" strokeWidth="1.8" />
        {[0, 0.05, 0.1, 0.15, 0.2, 0.25].map((xv) => (
          <text key={xv} x={mx(xv)} y="182" textAnchor="middle" fill="currentColor" opacity="0.6" fontSize="9.5" fontFamily="monospace">
            {xv.toFixed(2)}
          </text>
        ))}
        <text x="225" y="195" textAnchor="middle" fill="currentColor" opacity="0.7" fontSize="10" fontWeight="600" fontFamily="monospace">
          Compression x (m)
        </text>
        <text x="16" y="95" transform="rotate(-90 16 95)" textAnchor="middle" fill="currentColor" opacity="0.7" fontSize="10" fontWeight="600" fontFamily="monospace">
          Force F (N)
        </text>
        <text x="388" y="34" textAnchor="end" fill="#f59e0b" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          5 Lab Points • A ≈ 1700 N/m²
        </text>
      </svg>

      <div className="flex items-center gap-3 text-xs">
        <span className="font-mono text-slate-500 dark:text-slate-400">
          Integrate to <MathInline tex="x_{\max}" />
        </span>
        <input
          type="range"
          min={0.05}
          max={0.25}
          step={0.01}
          value={xMax}
          onChange={(e) => setXMax(Number(e.target.value))}
          className="flex-1"
        />
        <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
          {xMax.toFixed(2)} m
        </span>
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-xs text-slate-700 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-slate-300">
        <MathInline
          tex={`U(${xMax.toFixed(2)}) = \\int_0^{${xMax.toFixed(2)}} Ax^2\\,dx = \\frac{1}{3}A x^3 \\approx ${work.toFixed(2)}\\text{ J}`}
        />
      </div>
    </div>
  );
};

// ============================================================================
// P8: Ramp to Table Edge Projectile — Interactive Angle & Rolling Mode
// ============================================================================
const DiagramP8: React.FC<{
  rolling: boolean;
  onToggleRolling?: () => void;
}> = ({ rolling, onToggleRolling }) => {
  const [theta, setTheta] = useState(30);
  const rad = (theta * Math.PI) / 180;
  const rampLen = 112;
  const baseX = 162;
  const tableY = 104;
  const topX = baseX - rampLen * Math.cos(rad);
  const topY = tableY - rampLen * Math.sin(rad);
  const edgeX = 232;
  const floorY = 178;
  const rangePx = rolling ? 102 : 144;

  // Parabolic trajectory from (edgeX, tableY) to (edgeX + rangePx, floorY)
  const traj = Array.from({ length: 24 }, (_, i) => {
    const u = i / 23;
    const x = edgeX + u * rangePx;
    const y = tableY + u * u * (floorY - tableY);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          Mode: {rolling ? 'Rolling Hoop (I = MR²)' : 'IB SL Non-Rotating'}
        </span>
        {onToggleRolling && (
          <button
            type="button"
            onClick={onToggleRolling}
            className="cursor-pointer rounded-lg border border-amber-400/50 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:text-amber-300"
          >
            Toggle {rolling ? 'IB SL Sliding' : 'Rolling Extension'}
          </button>
        )}
      </div>

      <svg viewBox="0 0 420 202" className="h-auto w-full rounded-xl border border-slate-200/80 bg-slate-50/70 dark:border-white/[0.08] dark:bg-[#080a0f]">
        {/* Ramp + Table + Leg + Floor */}
        <line x1={topX} y1={topY} x2={baseX} y2={tableY} stroke="#6366f1" strokeWidth="2.8" />
        <line x1={baseX} y1={tableY} x2={edgeX} y2={tableY} stroke="currentColor" strokeOpacity="0.6" strokeWidth="3" />
        <line x1={edgeX} y1={tableY} x2={edgeX} y2={floorY} stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
        <line x1="20" y1={floorY} x2="405" y2={floorY} stroke="currentColor" strokeOpacity="0.45" strokeWidth="2" />

        {/* Object at top of ramp */}
        <circle cx={topX + 6} cy={topY - 7} r="8" fill={rolling ? 'none' : '#f59e0b'} stroke="#f59e0b" strokeWidth="2.6" />

        {/* Labels L, theta, H, X */}
        <text x={(topX + baseX) / 2 - 12} y={(topY + tableY) / 2 - 8} fill="#6366f1" fontSize="11.5" fontWeight="700" fontFamily="serif" fontStyle="italic">
          L
        </text>
        <text x={baseX - 38} y={tableY - 6} fill="#f59e0b" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          θ={theta}°
        </text>
        <text x={edgeX - 16} y={(tableY + floorY) / 2 + 4} fill="currentColor" opacity="0.7" fontSize="11.5" fontWeight="700" fontFamily="serif" fontStyle="italic">
          H
        </text>

        {/* Trajectory */}
        <polyline fill="none" stroke="#10b981" strokeWidth="2.2" strokeDasharray="5 3" points={traj} />
        <circle cx={edgeX + rangePx} cy={floorY} r="4.5" fill="#10b981" />
        <text x={edgeX + rangePx / 2} y={floorY + 15} textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700" fontFamily="monospace">
          Range X ({rolling ? '÷√2 shorter' : 'max'})
        </text>
      </svg>

      <div className="flex items-center gap-3 text-xs">
        <span className="font-mono text-slate-500 dark:text-slate-400">
          Ramp Angle <MathInline tex="\theta" />
        </span>
        <input
          type="range"
          min={15}
          max={55}
          value={theta}
          onChange={(e) => setTheta(Number(e.target.value))}
          className="flex-1"
        />
        <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
          {theta}°
        </span>
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-xs text-slate-700 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-slate-300">
        <MathInline
          tex={
            rolling
              ? 'v = \\sqrt{gL\\sin\\theta}, \\qquad X = \\sqrt{2HL\\sin\\theta}'
              : 'v = \\sqrt{2gL\\sin\\theta}, \\qquad X = 2\\sqrt{HL\\sin\\theta}'
          }
        />
      </div>
    </div>
  );
};

// ============================================================================
// P9: Block Pulled at Angle θ & Liftoff — Live Vector Decomposition FBD
// ============================================================================
const DiagramP9: React.FC = () => {
  const [theta, setTheta] = useState(32);
  const [fRatio, setFRatio] = useState(0.85); // F1 / mg
  const rad = (theta * Math.PI) / 180;
  const fx = fRatio * Math.cos(rad);
  const fy = fRatio * Math.sin(rad);
  const nRatio = Math.max(0, 1 - fy);
  const liftoff = fy >= 1;

  const cx = 185;
  const cy = 122;
  const scale = 68;

  return (
    <div className="space-y-3">
      <svg viewBox="0 0 420 202" className="h-auto w-full rounded-xl border border-slate-200/80 bg-slate-50/70 dark:border-white/[0.08] dark:bg-[#080a0f]">
        <defs>
          <marker id="arr-p9-b" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="#6366f1" />
          </marker>
          <marker id="arr-p9-r" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="#f43f5e" />
          </marker>
          <marker id="arr-p9-g" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="#10b981" />
          </marker>
          <marker id="arr-p9-a" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="#f59e0b" />
          </marker>
        </defs>

        {/* Rough surface */}
        <line x1="24" y1="146" x2="396" y2="146" stroke="currentColor" strokeOpacity="0.4" strokeWidth="2" />

        {/* Block */}
        <rect
          x={cx - 30}
          y={liftoff ? cy - 28 : cy - 16}
          width="60"
          height="40"
          rx="5"
          fill="#6366f1"
          fillOpacity="0.2"
          stroke={liftoff ? '#f59e0b' : '#6366f1'}
          strokeWidth="2.2"
        />
        <text x={cx} y={liftoff ? cy - 4 : cy + 8} textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="700" fontFamily="monospace">
          m
        </text>

        {/* Weight mg */}
        <line x1={cx} y1={cy + 24} x2={cx} y2={cy + 24 + 46} stroke="#f43f5e" strokeWidth="2.4" markerEnd="url(#arr-p9-r)" />
        <text x={cx + 8} y={cy + 68} fill="#f43f5e" fontSize="11" fontWeight="700" fontFamily="monospace">
          mg
        </text>

        {/* Normal Force N */}
        {!liftoff && nRatio > 0.04 && (
          <>
            <line x1={cx - 10} y1={cy - 16} x2={cx - 10} y2={cy - 16 - nRatio * 56} stroke="#10b981" strokeWidth="2.4" markerEnd="url(#arr-p9-g)" />
            <text x={cx - 22} y={cy - 18 - nRatio * 46} textAnchor="end" fill="#10b981" fontSize="11" fontWeight="700" fontFamily="monospace">
              N={nRatio.toFixed(2)}mg
            </text>
          </>
        )}

        {/* Kinetic Friction f_k */}
        {!liftoff && nRatio > 0.04 && (
          <>
            <line x1={cx - 30} y1={cy + 14} x2={cx - 30 - nRatio * 56} y2={cy + 14} stroke="#f59e0b" strokeWidth="2.2" markerEnd="url(#arr-p9-a)" />
            <text x={cx - 36 - nRatio * 56} y={cy + 18} textAnchor="end" fill="#f59e0b" fontSize="11" fontWeight="700" fontFamily="monospace">
              f_k
            </text>
          </>
        )}

        {/* Applied Force F1 + Components */}
        <line
          x1={cx + 20}
          y1={cy}
          x2={cx + 20 + fx * scale}
          y2={cy - fy * scale}
          stroke="#6366f1"
          strokeWidth="2.6"
          markerEnd="url(#arr-p9-b)"
        />
        <line x1={cx + 20} y1={cy} x2={cx + 20 + fx * scale} y2={cy} stroke="#6366f1" strokeOpacity="0.45" strokeDasharray="3 3" />
        <line x1={cx + 20 + fx * scale} y1={cy} x2={cx + 20 + fx * scale} y2={cy - fy * scale} stroke="#6366f1" strokeOpacity="0.45" strokeDasharray="3 3" />
        <text x={cx + 28 + fx * scale} y={cy - fy * scale} fill="#6366f1" fontSize="11" fontWeight="700" fontFamily="monospace">
          F₁ ({theta}°)
        </text>

        {liftoff && (
          <text x="210" y="24" textAnchor="middle" fill="#f59e0b" fontSize="11.5" fontWeight="700" fontFamily="monospace">
            LIFTOFF! F₁ sinθ ≥ mg → N = 0
          </text>
        )}
      </svg>

      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="space-y-1">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-500">Angle θ</span>
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">{theta}°</span>
          </div>
          <input type="range" min={10} max={75} value={theta} onChange={(e) => setTheta(Number(e.target.value))} className="w-full" />
        </div>
        <div className="space-y-1">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-500">Pull F₁ / mg</span>
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">{fRatio.toFixed(2)}</span>
          </div>
          <input type="range" min={0.2} max={1.8} step={0.05} value={fRatio} onChange={(e) => setFRatio(Number(e.target.value))} className="w-full" />
        </div>
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-xs text-slate-700 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-slate-300">
        <MathInline
          tex={`N = mg - F_1\\sin\\theta = ${nRatio.toFixed(2)}\\,mg, \\qquad F_{\\max} = \\frac{mg}{\\sin\\theta} = ${(1 / Math.sin(rad)).toFixed(2)}\\,mg`}
        />
      </div>
    </div>
  );
};

// ============================================================================
// P10: Mars Global Surveyor Orbits — Circular vs Elliptical Anomaly Scrubber
// ============================================================================
const DiagramP10: React.FC = () => {
  const [orbit, setOrbit] = useState<'circular' | 'elliptical'>('elliptical');
  const [angleDeg, setAngleDeg] = useState(35);

  const rad = (angleDeg * Math.PI) / 180;
  const cx = orbit === 'circular' ? 210 : 185;
  const cy = 104;
  const rx = orbit === 'circular' ? 76 : 108;
  const ry = orbit === 'circular' ? 76 : 74;
  const focusOffset = orbit === 'circular' ? 0 : 34;
  const marsX = cx - focusOffset;

  const sx = cx + rx * Math.cos(rad);
  const sy = cy - ry * Math.sin(rad);

  // Tangent unit vector (counterclockwise)
  const txRaw = -rx * Math.sin(rad);
  const tyRaw = -ry * Math.cos(rad);
  const tNorm = Math.hypot(txRaw, tyRaw) || 1;
  const tx = (txRaw / tNorm) * 34;
  const ty = (tyRaw / tNorm) * 34;

  // Radial unit vector toward Mars
  const gxRaw = marsX - sx;
  const gyRaw = cy - sy;
  const gNorm = Math.hypot(gxRaw, gyRaw) || 1;
  const gx = (gxRaw / gNorm) * 32;
  const gy = (gyRaw / gNorm) * 32;

  const rp = 3.43e6 + 3.71e5; // 3.801e6 m
  const ra = 3.43e6 + 4.36e5; // 3.866e6 m
  const vp = 3400;
  const va = (rp * vp) / ra;

  return (
    <div className="space-y-3">
      <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-[11px] font-semibold dark:border-white/10 dark:bg-white/[0.04]">
        <button
          type="button"
          onClick={() => setOrbit('circular')}
          className={`cursor-pointer rounded-md px-2.5 py-1 transition ${
            orbit === 'circular'
              ? 'bg-white text-indigo-700 shadow-2xs dark:bg-white/12 dark:text-white'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          Parts (a)–(d): Circular Orbit
        </button>
        <button
          type="button"
          onClick={() => setOrbit('elliptical')}
          className={`cursor-pointer rounded-md px-2.5 py-1 transition ${
            orbit === 'elliptical'
              ? 'bg-white text-indigo-700 shadow-2xs dark:bg-white/12 dark:text-white'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          Part (e): Elliptical Orbit
        </button>
      </div>

      <svg viewBox="0 0 420 206" className="h-auto w-full rounded-xl border border-slate-200/80 bg-slate-50/70 dark:border-white/[0.08] dark:bg-[#080a0f]">
        <defs>
          <marker id="arr-p10-g" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="#10b981" />
          </marker>
          <marker id="arr-p10-r" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="#f43f5e" />
          </marker>
        </defs>

        {/* Orbit path */}
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#6366f1" strokeDasharray="5 4" strokeWidth="1.8" />
        {/* Mars */}
        <circle cx={marsX} cy={cy} r="28" fill="#ea580c" fillOpacity="0.28" stroke="#ea580c" strokeWidth="2.2" />
        <text x={marsX} y={cy + 4} textAnchor="middle" fill="currentColor" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          Mars
        </text>
        {/* Radius line */}
        <line x1={marsX} y1={cy} x2={sx} y2={sy} stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 3" />

        {/* Spacecraft + Vectors */}
        <line x1={sx} y1={sy} x2={sx + tx} y2={sy + ty} stroke="#10b981" strokeWidth="2.2" markerEnd="url(#arr-p10-g)" />
        <line x1={sx} y1={sy} x2={sx + gx} y2={sy + gy} stroke="#f43f5e" strokeWidth="2.2" markerEnd="url(#arr-p10-r)" />
        <circle cx={sx} cy={sy} r="5.5" fill="#6366f1" stroke="#ffffff" strokeWidth="1.5" />

        {orbit === 'elliptical' && (
          <>
            <text x={cx - rx - 8} y={cy + 4} textAnchor="end" fill="#10b981" fontSize="9.5" fontWeight="700" fontFamily="monospace">
              Perigee (r_p)
            </text>
            <text x={cx + rx + 8} y={cy + 4} fill="#f59e0b" fontSize="9.5" fontWeight="700" fontFamily="monospace">
              Apogee (r_a)
            </text>
          </>
        )}
      </svg>

      <div className="flex items-center gap-3 text-xs">
        <span className="font-mono text-slate-500 dark:text-slate-400">Orbital Angle</span>
        <input type="range" min={0} max={360} value={angleDeg} onChange={(e) => setAngleDeg(Number(e.target.value))} className="flex-1" />
        <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">{angleDeg}°</span>
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-xs text-slate-700 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-slate-300">
        {orbit === 'circular' ? (
          <MathInline tex="r = \frac{vT}{2\pi} = 3.83\times 10^6\text{ m}, \qquad M_{\text{Mars}} = \frac{v^2 r}{G} = 6.64\times 10^{23}\text{ kg}" />
        ) : (
          <MathInline
            tex={`r_p v_p = r_a v_a \\implies v_a = ${Math.round(va).toLocaleString('en-US')}\\text{ m s}^{-1}\\;(3.34\\times 10^3\\text{ m s}^{-1})`}
          />
        )}
      </div>
    </div>
  );
};

// ============================================================================
// Router Wrapper
// ============================================================================
export const InteractiveProblemDiagram: React.FC<Props> = ({
  problemId,
  p8RollingMode = false,
  onToggleP8RollingMode,
}) => {
  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs dark:border-white/[0.09] dark:bg-[#0d1017]/90">
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-white/[0.07]">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-100">
          <Sliders className="h-3.5 w-3.5 text-indigo-500" />
          <span>Interactive Schematic Diagram</span>
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
          <Layers className="h-3 w-3" />
          Vector • Workable
        </span>
      </div>

      {problemId === 1 && <DiagramP1 />}
      {problemId === 2 && <DiagramP2 />}
      {problemId === 3 && <DiagramP3 />}
      {problemId === 4 && <DiagramP4 />}
      {problemId === 5 && <DiagramP5 />}
      {problemId === 6 && <DiagramP6 />}
      {problemId === 7 && <DiagramP7 />}
      {problemId === 8 && (
        <DiagramP8 rolling={p8RollingMode} onToggleRolling={onToggleP8RollingMode} />
      )}
      {problemId === 9 && <DiagramP9 />}
      {problemId === 10 && <DiagramP10 />}
    </div>
  );
};
