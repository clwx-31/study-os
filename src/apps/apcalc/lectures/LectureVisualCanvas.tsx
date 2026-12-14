import React from 'react';
import type { LectureVisualKind } from './types';

interface LectureVisualCanvasProps {
  kind: LectureVisualKind;
  beatIndex: number;
  totalBeats: number;
}

/**
 * 3Blue1Brown-inspired crisp dark-slate mathematical vector visuals
 * that progress smoothly as `beatIndex` advances through a lecture scene.
 */
export const LectureVisualCanvas: React.FC<LectureVisualCanvasProps> = ({
  kind,
  beatIndex,
  totalBeats,
}) => {
  const p = totalBeats > 1 ? Math.min(1, beatIndex / (totalBeats - 1)) : 1;

  const gridBg = (
    <g opacity="0.16" stroke="#94a3b8" strokeWidth="0.7">
      {[40, 80, 120, 160, 200, 240, 280, 320, 360].map((x) => (
        <line key={`vx-${x}`} x1={x} y1={16} x2={x} y2={224} />
      ))}
      {[40, 80, 120, 160, 200].map((y) => (
        <line key={`hy-${y}`} x1={16} y1={y} x2={384} y2={y} />
      ))}
    </g>
  );

  const axes = (
    <g stroke="#64748b" strokeWidth="1.4">
      <line x1="28" y1="190" x2="375" y2="190" />
      <line x1="60" y1="22" x2="60" y2="215" />
      <polygon points="375,190 368,186 368,194" fill="#64748b" />
      <polygon points="60,22 56,29 64,29" fill="#64748b" />
    </g>
  );

  switch (kind) {
    case 'secant-tangent': {
      // Curve y = 0.002*(x-60)^2 inverted; P at x=150, Q slides toward P as p increases
      const xP = 150;
      const yOf = (x: number) => 185 - 0.0022 * (x - 60) * (x - 60);
      const yP = yOf(xP);
      const xQ = 300 - p * 140; // slides 300 -> 160
      const yQ = yOf(xQ);
      const slope = (yQ - yP) / Math.max(1, xQ - xP);
      const x1 = 75;
      const y1 = yP + slope * (x1 - xP);
      const x2 = 345;
      const y2 = yP + slope * (x2 - xP);
      const curvePts = Array.from({ length: 45 }, (_, i) => {
        const x = 60 + i * 6.8;
        return `${x.toFixed(1)},${yOf(x).toFixed(1)}`;
      }).join(' ');
      return (
        <svg viewBox="0 0 400 240" className="h-full w-full">
          {gridBg}
          {axes}
          <polyline fill="none" stroke="#60a5fa" strokeWidth="2.8" points={curvePts} />
          <line
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={p > 0.75 ? '#34d399' : '#f59e0b'}
            strokeWidth="2.2"
            strokeDasharray={p > 0.75 ? undefined : '5 4'}
            className="transition-all duration-700"
          />
          <circle cx={xP} cy={yP} r="5.5" fill="#38bdf8" stroke="#0f172a" strokeWidth="2" />
          <circle
            cx={xQ}
            cy={yQ}
            r="5"
            fill={p > 0.75 ? '#34d399' : '#f59e0b'}
            stroke="#0f172a"
            strokeWidth="2"
            className="transition-all duration-700"
          />
          <text x={xP - 12} y={yP - 12} fill="#e2e8f0" fontSize="11" fontFamily="monospace">
            P(a, f(a))
          </text>
          <text x={xQ + 8} y={yQ - 10} fill="#fbbf24" fontSize="11" fontFamily="monospace">
            {p > 0.75 ? 'Q → P (Tangent!)' : 'Q(a+h, f(a+h))'}
          </text>
          <text x="220" y="218" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            {p > 0.75 ? 'h → 0 : Instantaneous Rate' : 'Secant Slope = Δy / Δx'}
          </text>
        </svg>
      );
    }

    case 'limit-discontinuities': {
      // Three mini-panels: Removable Hole, Jump, Infinite VA
      return (
        <svg viewBox="0 0 400 240" className="h-full w-full">
          {gridBg}
          {/* Panel 1: Hole */}
          <g opacity={beatIndex >= 0 ? 1 : 0.3} className="transition-opacity duration-500">
            <rect x="14" y="26" width="116" height="184" rx="10" fill="#0f172a" stroke={beatIndex === 0 ? '#60a5fa' : '#334155'} strokeWidth="1.5" />
            <text x="72" y="46" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="700" fontFamily="monospace">REMOVABLE</text>
            <line x1="28" y1="155" x2="116" y2="85" stroke="#60a5fa" strokeWidth="2.5" />
            <circle cx="72" cy="120" r="5" fill="#0f172a" stroke="#60a5fa" strokeWidth="2.5" />
            <circle cx="72" cy="82" r="4.5" fill="#f59e0b" />
            <text x="72" y="196" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">L⁻ = L⁺ ≠ f(c)</text>
          </g>
          {/* Panel 2: Jump */}
          <g opacity={beatIndex >= 1 ? 1 : 0.35} className="transition-opacity duration-500">
            <rect x="142" y="26" width="116" height="184" rx="10" fill="#0f172a" stroke={beatIndex === 1 ? '#f59e0b' : '#334155'} strokeWidth="1.5" />
            <text x="200" y="46" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700" fontFamily="monospace">JUMP</text>
            <line x1="156" y1="152" x2="200" y2="142" stroke="#f59e0b" strokeWidth="2.5" />
            <circle cx="200" cy="142" r="4.5" fill="#f59e0b" />
            <line x1="200" y1="92" x2="244" y2="80" stroke="#f59e0b" strokeWidth="2.5" />
            <circle cx="200" cy="92" r="4.5" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.5" />
            <text x="200" y="196" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">L⁻ ≠ L⁺ (DNE)</text>
          </g>
          {/* Panel 3: Infinite VA */}
          <g opacity={beatIndex >= 2 ? 1 : 0.35} className="transition-opacity duration-500">
            <rect x="270" y="26" width="116" height="184" rx="10" fill="#0f172a" stroke={beatIndex >= 2 ? '#f43f5e' : '#334155'} strokeWidth="1.5" />
            <text x="328" y="46" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700" fontFamily="monospace">INFINITE (VA)</text>
            <line x1="328" y1="56" x2="328" y2="180" stroke="#f43f5e" strokeWidth="1.2" strokeDasharray="4 3" />
            <path d="M 280 125 Q 320 125 324 176" fill="none" stroke="#fb7185" strokeWidth="2.4" />
            <path d="M 332 62 Q 336 115 376 115" fill="none" stroke="#fb7185" strokeWidth="2.4" />
            <text x="328" y="196" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">→ ±∞ at x = c</text>
          </g>
        </svg>
      );
    }

    case 'algebraic-cancel': {
      return (
        <svg viewBox="0 0 400 240" className="h-full w-full">
          {gridBg}
          <rect x="30" y="34" width="340" height="46" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="200" y="61" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontFamily="monospace">
            Step 1: Direct Sub → 0 / 0 (Indeterminate)
          </text>
          <line x1="200" y1="80" x2="200" y2="100" stroke="#64748b" strokeWidth="1.8" />
          <g opacity={beatIndex >= 1 ? 1 : 0.3} className="transition-opacity duration-500">
            <rect x="30" y="100" width="340" height="48" rx="10" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.4" />
            <text x="200" y="128" textAnchor="middle" fill="#fde68a" fontSize="12.5" fontFamily="monospace">
              Step 2: Factor / Conjugate / Clear Fractions
            </text>
          </g>
          <line x1="200" y1="148" x2="200" y2="168" stroke="#64748b" strokeWidth="1.8" />
          <g opacity={beatIndex >= 2 ? 1 : 0.3} className="transition-opacity duration-500">
            <rect x="30" y="168" width="340" height="46" rx="10" fill="#064e3b" stroke="#34d399" strokeWidth="1.6" />
            <text x="200" y="196" textAnchor="middle" fill="#a7f3d0" fontSize="13" fontFamily="monospace">
              Step 3: Cancel (x − c) &amp; Substitute!
            </text>
          </g>
        </svg>
      );
    }

    case 'infinity-asymptotes': {
      // Curve approaching y = 1/4 on right and y = -1/4 on left
      return (
        <svg viewBox="0 0 400 240" className="h-full w-full">
          {gridBg}
          <line x1="20" y1="120" x2="380" y2="120" stroke="#64748b" strokeWidth="1.3" />
          <line x1="200" y1="20" x2="200" y2="220" stroke="#64748b" strokeWidth="1.3" />
          {/* Horizontal asymptotes */}
          <line x1="20" y1="72" x2="380" y2="72" stroke="#34d399" strokeWidth="1.3" strokeDasharray="5 4" />
          <line x1="20" y1="168" x2="380" y2="168" stroke="#f43f5e" strokeWidth="1.3" strokeDasharray="5 4" />
          <path d="M 24 164 Q 140 162 190 120 Q 250 76 376 75" fill="none" stroke="#60a5fa" strokeWidth="2.8" />
          <text x="295" y="64" fill="#6ee7b7" fontSize="10.5" fontFamily="monospace">x → +∞ : y → +1/4</text>
          <text x="28" y="185" fill="#fda4af" fontSize="10.5" fontFamily="monospace">x → −∞ : √x² = −x → −1/4</text>
        </svg>
      );
    }

    case 'derivative-slope': {
      const fPts = Array.from({ length: 60 }, (_, i) => {
        const x = 40 + i * 5.4;
        const u = (x - 200) / 70;
        const y = 125 - 42 * (u * u * u - 1.4 * u);
        return `${x.toFixed(1)},${Math.max(24, Math.min(216, y)).toFixed(1)}`;
      }).join(' ');
      const fpPts = Array.from({ length: 60 }, (_, i) => {
        const x = 40 + i * 5.4;
        const u = (x - 200) / 70;
        const y = 145 - 26 * (3 * u * u - 1.4);
        return `${x.toFixed(1)},${Math.max(24, Math.min(216, y)).toFixed(1)}`;
      }).join(' ');
      return (
        <svg viewBox="0 0 400 240" className="h-full w-full">
          {gridBg}
          <line x1="30" y1="145" x2="375" y2="145" stroke="#64748b" strokeWidth="1.2" />
          <line x1="200" y1="20" x2="200" y2="220" stroke="#64748b" strokeWidth="1.2" />
          <polyline fill="none" stroke="#60a5fa" strokeWidth="2.8" points={fPts} />
          <polyline
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2.4"
            strokeDasharray="6 3"
            opacity={beatIndex >= 1 ? 1 : 0.25}
            points={fpPts}
          />
          <text x="48" y="42" fill="#93c5fd" fontSize="11" fontFamily="monospace">f(x) — position / height</text>
          <text x="48" y="60" fill="#fcd34d" fontSize="11" fontFamily="monospace">f′(x) — instantaneous slope</text>
        </svg>
      );
    }

    case 'chain-layers': {
      return (
        <svg viewBox="0 0 400 240" className="h-full w-full">
          {gridBg}
          <rect x="35" y="28" width="330" height="184" rx="22" fill="#1e3a8a" fillOpacity="0.28" stroke="#60a5fa" strokeWidth="2" />
          <text x="54" y="52" fill="#93c5fd" fontSize="11" fontFamily="monospace">OUTER LAYER: f( • )  →  f′(g(h(x)))</text>
          <g opacity={beatIndex >= 1 ? 1 : 0.35} className="transition-opacity duration-500">
            <rect x="68" y="68" width="264" height="122" rx="18" fill="#5b21b6" fillOpacity="0.32" stroke="#a78bfa" strokeWidth="2" />
            <text x="86" y="92" fill="#ddd6fe" fontSize="11" fontFamily="monospace">MIDDLE LAYER: g( • )  →  · g′(h(x))</text>
          </g>
          <g opacity={beatIndex >= 2 ? 1 : 0.35} className="transition-opacity duration-500">
            <rect x="108" y="110" width="184" height="62" rx="14" fill="#065f46" fillOpacity="0.45" stroke="#34d399" strokeWidth="2" />
            <text x="200" y="146" textAnchor="middle" fill="#a7f3d0" fontSize="12" fontFamily="monospace">
              INNER: h(x) → · h′(x)
            </text>
          </g>
        </svg>
      );
    }

    case 'implicit-curve': {
      // Circle / Folium style closed curve with tangent line at a point
      const angle = -0.7 + p * 0.5;
      const cx = 200;
      const cy = 122;
      const rx = 95;
      const ry = 66;
      const px = cx + rx * Math.cos(angle);
      const py = cy + ry * Math.sin(angle);
      const dx = -rx * Math.sin(angle);
      const dy = ry * Math.cos(angle);
      const len = Math.hypot(dx, dy);
      const ux = (dx / len) * 70;
      const uy = (dy / len) * 70;
      return (
        <svg viewBox="0 0 400 240" className="h-full w-full">
          {gridBg}
          <line x1="30" y1="122" x2="370" y2="122" stroke="#64748b" strokeWidth="1.2" />
          <line x1="200" y1="20" x2="200" y2="220" stroke="#64748b" strokeWidth="1.2" />
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#a78bfa" strokeWidth="2.8" />
          <line x1={px - ux} y1={py - uy} x2={px + ux} y2={py + uy} stroke="#34d399" strokeWidth="2.4" />
          <circle cx={px} cy={py} r="5.5" fill="#34d399" stroke="#0f172a" strokeWidth="2" />
          <text x="34" y="38" fill="#ddd6fe" fontSize="11" fontFamily="monospace">F(x, y) = k  (y = y(x))</text>
          <text x="34" y="56" fill="#6ee7b7" fontSize="11" fontFamily="monospace">Attach dy/dx whenever d/dx hits y</text>
        </svg>
      );
    }

    case 'particle-motion': {
      const pos = 75 + p * 230;
      const movingRight = beatIndex !== 1;
      return (
        <svg viewBox="0 0 400 240" className="h-full w-full">
          {gridBg}
          {/* Number line */}
          <line x1="36" y1="122" x2="364" y2="122" stroke="#94a3b8" strokeWidth="2.4" />
          {[60, 130, 200, 270, 340].map((x, idx) => (
            <g key={x}>
              <line x1={x} y1="116" x2={x} y2="128" stroke="#94a3b8" strokeWidth="1.6" />
              <text x={x} y="144" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                {idx * 2}
              </text>
            </g>
          ))}
          <circle cx={pos} cy="122" r="9" fill="#38bdf8" stroke="#0f172a" strokeWidth="2.5" className="transition-all duration-700" />
          {/* Velocity vector */}
          <line
            x1={pos}
            y1="92"
            x2={pos + (movingRight ? 54 : -54)}
            y2="92"
            stroke="#34d399"
            strokeWidth="3"
          />
          <text x={pos} y="82" textAnchor="middle" fill="#6ee7b7" fontSize="10.5" fontFamily="monospace">
            v(t) {movingRight ? '> 0' : '< 0'}
          </text>
          {/* Acceleration vector */}
          <line
            x1={pos}
            y1="168"
            x2={pos + (beatIndex >= 2 ? 44 : -44)}
            y2="168"
            stroke="#f59e0b"
            strokeWidth="3"
          />
          <text x={pos} y="186" textAnchor="middle" fill="#fcd34d" fontSize="10.5" fontFamily="monospace">
            a(t) {beatIndex >= 2 ? '> 0' : '< 0'}
          </text>
          <text x="200" y="38" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontFamily="monospace">
            Same sign (v·a &gt; 0) ⇒ Speeding Up | Opposite ⇒ Slowing Down
          </text>
        </svg>
      );
    }

    case 'shadow-triangles': {
      const xPerson = 150 + p * 80;
      const xTip = xPerson + (xPerson - 56) * 0.67;
      return (
        <svg viewBox="0 0 400 240" className="h-full w-full">
          {gridBg}
          <line x1="24" y1="196" x2="380" y2="196" stroke="#94a3b8" strokeWidth="2" />
          {/* Lamppost */}
          <line x1="56" y1="196" x2="56" y2="42" stroke="#cbd5e1" strokeWidth="4" />
          <circle cx="56" cy="40" r="7" fill="#fbbf24" />
          {/* Person */}
          <line x1={xPerson} y1="196" x2={xPerson} y2="134" stroke="#38bdf8" strokeWidth="4" className="transition-all duration-700" />
          {/* Light ray */}
          <line x1="56" y1="42" x2={Math.min(378, xTip)} y2="196" stroke="#fde68a" strokeWidth="1.8" strokeDasharray="5 3" />
          {/* Shadow segment */}
          <line x1={xPerson} y1="196" x2={Math.min(378, xTip)} y2="196" stroke="#f43f5e" strokeWidth="5" />
          <text x="64" y="122" fill="#cbd5e1" fontSize="10.5" fontFamily="monospace">15 ft</text>
          <text x={xPerson - 24} y="168" fill="#7dd3fc" fontSize="10.5" fontFamily="monospace">6 ft</text>
          <text x={(56 + xPerson) / 2} y="214" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">x</text>
          <text x={(xPerson + Math.min(378, xTip)) / 2} y="214" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontFamily="monospace">shadow s</text>
        </svg>
      );
    }

    case 'ships-pythagoras': {
      const shipAx = 80 + p * 90;
      const shipBy = 186 - p * 115;
      return (
        <svg viewBox="0 0 400 240" className="h-full w-full">
          {gridBg}
          <line x1="60" y1="186" x2="290" y2="186" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="260" y1="186" x2="260" y2="36" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* Triangle */}
          <polygon
            points={`${shipAx},186 260,186 260,${shipBy}`}
            fill="#38bdf8"
            fillOpacity="0.12"
            stroke="#38bdf8"
            strokeWidth="2.4"
          />
          <circle cx={shipAx} cy="186" r="6" fill="#f59e0b" />
          <circle cx="260" cy={shipBy} r="6" fill="#34d399" />
          <text x={shipAx - 10} y="206" fill="#fcd34d" fontSize="10.5" fontFamily="monospace">Ship A → (dx/dt &lt; 0)</text>
          <text x="272" y={shipBy + 4} fill="#6ee7b7" fontSize="10.5" fontFamily="monospace">Ship B ↑</text>
          <text x={(shipAx + 260) / 2 - 22} y={(186 + shipBy) / 2 - 8} fill="#7dd3fc" fontSize="11.5" fontFamily="monospace">D(t)</text>
        </svg>
      );
    }

    case 'triple-sign-chart': {
      return (
        <svg viewBox="0 0 400 240" className="h-full w-full">
          {gridBg}
          {/* f' sign line */}
          <text x="24" y="64" fill="#93c5fd" fontSize="11" fontWeight="700" fontFamily="monospace">f′(x)</text>
          <line x1="68" y1="60" x2="368" y2="60" stroke="#64748b" strokeWidth="2" />
          <circle cx="155" cy="60" r="4.5" fill="#60a5fa" />
          <circle cx="285" cy="60" r="4.5" fill="#60a5fa" />
          <text x="110" y="48" fill="#34d399" fontSize="13" fontWeight="700" fontFamily="monospace">+ (↗)</text>
          <text x="210" y="48" fill="#fb7185" fontSize="13" fontWeight="700" fontFamily="monospace">− (↘)</text>
          <text x="315" y="48" fill="#34d399" fontSize="13" fontWeight="700" fontFamily="monospace">+ (↗)</text>
          <text x="155" y="82" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">Local Max</text>
          <text x="285" y="82" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">Local Min</text>

          {/* f'' sign line */}
          <g opacity={beatIndex >= 1 ? 1 : 0.3} className="transition-opacity duration-500">
            <text x="24" y="152" fill="#fcd34d" fontSize="11" fontWeight="700" fontFamily="monospace">f″(x)</text>
            <line x1="68" y1="148" x2="368" y2="148" stroke="#64748b" strokeWidth="2" />
            <circle cx="220" cy="148" r="5" fill="#f59e0b" />
            <text x="135" y="136" fill="#fb7185" fontSize="12" fontWeight="700" fontFamily="monospace">− (Concave Down ∩)</text>
            <text x="295" y="136" fill="#34d399" fontSize="12" fontWeight="700" fontFamily="monospace">+ (Concave Up ∪)</text>
            <text x="220" y="172" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontFamily="monospace">Inflection Point</text>
          </g>
        </svg>
      );
    }

    case 'mvt-parallel': {
      // Smooth arch with secant AB and parallel tangent at c
      const xA = 75;
      const yA = 165;
      const xB = 325;
      const yB = 85;
      const shift = p * 44;
      return (
        <svg viewBox="0 0 400 240" className="h-full w-full">
          {gridBg}
          {axes}
          <path d="M 75 165 Q 190 25 325 85" fill="none" stroke="#60a5fa" strokeWidth="2.8" />
          {/* Secant */}
          <line x1={xA} y1={yA} x2={xB} y2={yB} stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 4" />
          {/* Parallel tangent sliding up */}
          <line
            x1={xA + 15}
            y1={yA - shift}
            x2={xB - 15}
            y2={yB - shift}
            stroke="#34d399"
            strokeWidth="2.4"
            className="transition-all duration-700"
          />
          <circle cx={xA} cy={yA} r="4.5" fill="#f59e0b" />
          <circle cx={xB} cy={yB} r="4.5" fill="#f59e0b" />
          <circle cx="198" cy="83" r="5" fill="#34d399" opacity={p > 0.5 ? 1 : 0.3} />
          <text x="215" y="42" fill="#6ee7b7" fontSize="11" fontFamily="monospace">f′(c) = [f(b)−f(a)] / (b−a)</text>
        </svg>
      );
    }

    case 'box-optimization': {
      // Isometric open-top box
      return (
        <svg viewBox="0 0 400 240" className="h-full w-full">
          {gridBg}
          <g transform="translate(95, 36)">
            {/* Back walls */}
            <polygon points="30,65 110,30 190,65 110,100" fill="#1e293b" stroke="#60a5fa" strokeWidth="2" />
            {/* Left front face */}
            <polygon points="30,65 110,100 110,162 30,127" fill="#1d4ed8" fillOpacity="0.35" stroke="#60a5fa" strokeWidth="2" />
            {/* Right front face */}
            <polygon points="110,100 190,65 190,127 110,162" fill="#3b82f6" fillOpacity="0.22" stroke="#60a5fa" strokeWidth="2" />
            <text x="58" y="160" fill="#93c5fd" fontSize="11" fontFamily="monospace">x</text>
            <text x="155" y="160" fill="#93c5fd" fontSize="11" fontFamily="monospace">x</text>
            <text x="198" y="102" fill="#fcd34d" fontSize="11" fontFamily="monospace">h = V/x²</text>
          </g>
          <text x="200" y="220" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontFamily="monospace">
            Minimize S(x) = x² + 4V/x  ⇒  x = 2h
          </text>
        </svg>
      );
    }

    case 'poster-margins': {
      return (
        <svg viewBox="0 0 400 240" className="h-full w-full">
          {gridBg}
          <rect x="115" y="26" width="170" height="186" rx="6" fill="#1e293b" stroke="#94a3b8" strokeWidth="2" />
          <rect x="137" y="64" width="126" height="126" rx="4" fill="#3b82f6" fillOpacity="0.25" stroke="#60a5fa" strokeWidth="2" />
          <text x="200" y="50" textAnchor="middle" fill="#fcd34d" fontSize="10" fontFamily="monospace">top margin (2 in)</text>
          <text x="200" y="132" textAnchor="middle" fill="#bfdbfe" fontSize="11.5" fontFamily="monospace">Printed Area</text>
          <text x="200" y="148" textAnchor="middle" fill="#93c5fd" fontSize="10" fontFamily="monospace">(w − 2)(h − 3)</text>
          <text x="200" y="205" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontFamily="monospace">bottom (1 in)</text>
          <text x="302" y="122" fill="#cbd5e1" fontSize="10.5" fontFamily="monospace">h</text>
          <text x="200" y="228" textAnchor="middle" fill="#cbd5e1" fontSize="10.5" fontFamily="monospace">overall width w</text>
        </svg>
      );
    }

    case 'riemann-refinement': {
      const n = beatIndex === 0 ? 4 : beatIndex === 1 ? 8 : 16;
      const xStart = 60;
      const xEnd = 340;
      const w = (xEnd - xStart) / n;
      const yFn = (x: number) => 185 - 0.0018 * (x - 50) * (x - 50);
      const curvePts = Array.from({ length: 50 }, (_, i) => {
        const x = xStart + (i / 49) * (xEnd - xStart);
        return `${x.toFixed(1)},${yFn(x).toFixed(1)}`;
      }).join(' ');
      return (
        <svg viewBox="0 0 400 240" className="h-full w-full">
          {gridBg}
          {axes}
          {Array.from({ length: n }, (_, i) => {
            const x = xStart + i * w;
            const y = yFn(x);
            return (
              <rect
                key={i}
                x={x}
                y={y}
                width={w}
                height={190 - y}
                fill="#38bdf8"
                fillOpacity="0.28"
                stroke="#38bdf8"
                strokeWidth="1.2"
              />
            );
          })}
          <polyline fill="none" stroke="#f59e0b" strokeWidth="2.8" points={curvePts} />
          <text x="85" y="42" fill="#7dd3fc" fontSize="11.5" fontFamily="monospace">
            n = {n} rectangles  →  as n → ∞, Sum → ∫ f(x) dx
          </text>
        </svg>
      );
    }

    case 'signed-area': {
      return (
        <svg viewBox="0 0 400 240" className="h-full w-full">
          {gridBg}
          <line x1="28" y1="126" x2="372" y2="126" stroke="#94a3b8" strokeWidth="1.8" />
          {/* Positive triangle */}
          <polygon points="50,126 50,48 130,126" fill="#34d399" fillOpacity="0.32" stroke="#34d399" strokeWidth="2.2" />
          <text x="76" y="106" fill="#6ee7b7" fontSize="12" fontWeight="700" fontFamily="monospace">+4</text>
          {/* Lower semicircle */}
          <path d="M 130 126 A 70 70 0 0 0 270 126 Z" fill="#f43f5e" fillOpacity="0.30" stroke="#fb7185" strokeWidth="2.2" />
          <text x="200" y="168" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily="monospace">−2π</text>
          {/* Small positive triangle */}
          <polygon points="270,126 330,126 330,86" fill="#34d399" fillOpacity="0.32" stroke="#34d399" strokeWidth="2.2" />
          <text x="310" y="118" fill="#6ee7b7" fontSize="11" fontWeight="700" fontFamily="monospace">+0.5</text>
          <text x="200" y="34" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontFamily="monospace">
            Signed Area = (Above Axis) − (Below Axis)
          </text>
        </svg>
      );
    }

    case 'ftc-accumulation': {
      const sweepX = 110 + p * 200;
      const yFn = (x: number) => 115 - 38 * Math.sin((x - 60) / 55);
      const polyPts = [
        `60,190`,
        ...Array.from({ length: 40 }, (_, i) => {
          const x = 60 + (i / 39) * (sweepX - 60);
          return `${x.toFixed(1)},${yFn(x).toFixed(1)}`;
        }),
        `${sweepX.toFixed(1)},190`,
      ].join(' ');
      const fullPts = Array.from({ length: 60 }, (_, i) => {
        const x = 60 + (i / 59) * 290;
        return `${x.toFixed(1)},${yFn(x).toFixed(1)}`;
      }).join(' ');
      return (
        <svg viewBox="0 0 400 240" className="h-full w-full">
          {gridBg}
          {axes}
          <polygon points={polyPts} fill="#818cf8" fillOpacity="0.30" />
          <polyline fill="none" stroke="#60a5fa" strokeWidth="2.8" points={fullPts} />
          <line x1={sweepX} y1={yFn(sweepX)} x2={sweepX} y2="190" stroke="#34d399" strokeWidth="2.5" />
          <circle cx={sweepX} cy={yFn(sweepX)} r="5" fill="#34d399" />
          <text x={sweepX + 6} y="182" fill="#6ee7b7" fontSize="11" fontFamily="monospace">x</text>
          <text x="200" y="36" textAnchor="middle" fill="#c7d2fe" fontSize="11.5" fontFamily="monospace">
            A(x) = ∫ₐˣ f(t) dt   ⇒   A′(x) = f(x)
          </text>
        </svg>
      );
    }

    case 'final-roadmap':
    case 'title-wave':
    default: {
      const boxes = [
        { x: 24, y: 44, label: 'U1 Limits', col: '#60a5fa' },
        { x: 146, y: 44, label: 'U2 Deriv Rules', col: '#818cf8' },
        { x: 268, y: 44, label: 'U3 Motion/RR', col: '#a78bfa' },
        { x: 82, y: 132, label: 'U4 Extrema/Opt', col: '#34d399' },
        { x: 214, y: 132, label: 'U5 Integrals', col: '#fbbf24' },
      ];
      return (
        <svg viewBox="0 0 400 240" className="h-full w-full">
          {gridBg}
          {boxes.map((bx, i) => (
            <g key={bx.label} opacity={beatIndex >= i % 3 ? 1 : 0.45}>
              <rect
                x={bx.x}
                y={bx.y}
                width="108"
                height="48"
                rx="12"
                fill="#0f172a"
                stroke={bx.col}
                strokeWidth="1.8"
              />
              <text
                x={bx.x + 54}
                y={bx.y + 28}
                textAnchor="middle"
                fill="#f8fafc"
                fontSize="11"
                fontWeight="600"
                fontFamily="monospace"
              >
                {bx.label}
              </text>
            </g>
          ))}
          <text x="200" y="216" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">
            AP Calculus AB • Semester 1 Complete Mental Map
          </text>
        </svg>
      );
    }
  }
};
