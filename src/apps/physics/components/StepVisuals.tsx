import React from 'react';

export type StepVisualKind =
  | 'p1-collision'
  | 'p1-passthrough'
  | 'p1-swing-geometry'
  | 'p1-bottom-fbd'
  | 'p2-linear-drag'
  | 'p2-shell-sphere'
  | 'p2-twin-gravity'
  | 'p3-fbd-falling'
  | 'p3-parachute-shock'
  | 'p3-energy-bar'
  | 'p4-triangle-impulse'
  | 'p4-trapezoid-impulse'
  | 'p4-rebound-vectors'
  | 'p5-rolling-energy'
  | 'p6-slip-fbd'
  | 'p7-nonlinear-area'
  | 'p8-ramp-fbd'
  | 'p8-projectile-split'
  | 'p9-pull-vs-push'
  | 'p9-motion-graphs'
  | 'p10-circular-orbit'
  | 'p10-elliptical-apsides';

const Frame: React.FC<{ caption: string; children: React.ReactNode }> = ({ caption, children }) => (
  <figure className="my-3 overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 dark:border-white/[0.08] dark:bg-[#080a0f]">
    {children}
    <figcaption className="mt-2 border-t border-slate-200/70 pt-1.5 font-mono text-[10.5px] text-slate-500 dark:border-white/[0.07] dark:text-slate-400">
      {caption}
    </figcaption>
  </figure>
);

export const StepVisual: React.FC<{ kind: StepVisualKind }> = ({ kind }) => {
  switch (kind) {
    case 'p1-collision':
      return (
        <Frame caption="Stage 1 (Collision): Horizontal momentum is conserved (p_before = p_after), while kinetic energy is lost to heat as the dart embeds.">
          <svg viewBox="0 0 460 120" className="mx-auto h-auto w-full max-w-md">
            <defs>
              <marker id="sv-g" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#10b981" />
              </marker>
            </defs>
            <text x="100" y="18" textAnchor="middle" fill="currentColor" opacity="0.6" fontSize="10" fontWeight="700" fontFamily="monospace">BEFORE IMPACT</text>
            <line x1="32" y1="68" x2="90" y2="68" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
            <polygon points="90,63 102,68 90,73" fill="#f59e0b" />
            <line x1="40" y1="50" x2="94" y2="50" stroke="#10b981" strokeWidth="2" markerEnd="url(#sv-g)" />
            <text x="67" y="42" textAnchor="middle" fill="#10b981" fontSize="10.5" fontWeight="700" fontFamily="monospace">m, v₀</text>
            <line x1="150" y1="26" x2="150" y2="52" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.8" />
            <rect x="130" y="52" width="40" height="32" rx="4" fill="#6366f1" fillOpacity="0.2" stroke="#6366f1" strokeWidth="2" />
            <text x="150" y="72" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700" fontFamily="monospace">M₀</text>
            <text x="150" y="102" textAnchor="middle" fill="currentColor" opacity="0.55" fontSize="9.5" fontFamily="monospace">u = 0</text>

            <text x="230" y="72" textAnchor="middle" fill="#f59e0b" fontSize="18" fontWeight="700">→</text>
            <text x="230" y="92" textAnchor="middle" fill="#f43f5e" fontSize="9" fontWeight="700" fontFamily="monospace">heat lost!</text>

            <text x="355" y="18" textAnchor="middle" fill="currentColor" opacity="0.6" fontSize="10" fontWeight="700" fontFamily="monospace">JUST AFTER IMPACT</text>
            <line x1="340" y1="26" x2="340" y2="52" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.8" />
            <rect x="318" y="52" width="46" height="32" rx="4" fill="#6366f1" fillOpacity="0.24" stroke="#6366f1" strokeWidth="2" />
            <rect x="312" y="65" width="12" height="5" rx="1.5" fill="#f59e0b" />
            <text x="342" y="72" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700" fontFamily="monospace">m+M₀</text>
            <line x1="370" y1="68" x2="424" y2="68" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#sv-g)" />
            <text x="398" y="58" textAnchor="middle" fill="#10b981" fontSize="10.5" fontWeight="700" fontFamily="monospace">v_f</text>
          </svg>
        </Frame>
      );

    case 'p1-passthrough':
      return (
        <Frame caption="Pass-Through Collision: Bullet exits with momentum m·v_b, so only the block (mass M) swings with speed v_block.">
          <svg viewBox="0 0 460 120" className="mx-auto h-auto w-full max-w-md">
            <defs>
              <marker id="sv-pt" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#10b981" />
              </marker>
            </defs>
            <text x="95" y="18" textAnchor="middle" fill="currentColor" opacity="0.6" fontSize="10" fontWeight="700" fontFamily="monospace">BEFORE</text>
            <circle cx="52" cy="68" r="4.5" fill="#f59e0b" />
            <line x1="60" y1="68" x2="108" y2="68" stroke="#10b981" strokeWidth="2" markerEnd="url(#sv-pt)" />
            <text x="82" y="56" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="700" fontFamily="monospace">m, u_b</text>
            <line x1="146" y1="26" x2="146" y2="52" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.8" />
            <rect x="128" y="52" width="36" height="32" rx="4" fill="#6366f1" fillOpacity="0.2" stroke="#6366f1" strokeWidth="2" />
            <text x="146" y="72" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700" fontFamily="monospace">M</text>

            <text x="215" y="72" textAnchor="middle" fill="#f59e0b" fontSize="18" fontWeight="700">→</text>

            <text x="345" y="18" textAnchor="middle" fill="currentColor" opacity="0.6" fontSize="10" fontWeight="700" fontFamily="monospace">AFTER PASS-THROUGH</text>
            <line x1="286" y1="26" x2="286" y2="52" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.8" />
            <rect x="268" y="52" width="36" height="32" rx="4" fill="#6366f1" fillOpacity="0.2" stroke="#6366f1" strokeWidth="2" />
            <text x="286" y="72" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700" fontFamily="monospace">M</text>
            <line x1="308" y1="78" x2="346" y2="78" stroke="#6366f1" strokeWidth="2" markerEnd="url(#sv-pt)" />
            <text x="328" y="96" textAnchor="middle" fill="#6366f1" fontSize="9.5" fontWeight="700" fontFamily="monospace">v_block</text>

            <circle cx="378" cy="64" r="4.5" fill="#f59e0b" />
            <line x1="386" y1="64" x2="436" y2="64" stroke="#10b981" strokeWidth="2" markerEnd="url(#sv-pt)" />
            <text x="412" y="54" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="700" fontFamily="monospace">m, v_b</text>
          </svg>
        </Frame>
      );

    case 'p1-swing-geometry':
      return (
        <Frame caption="Right-Triangle Geometry of a Pendulum Swing: Adjacent side = ℓ cos θ_max, so vertical rise is h = ℓ − ℓ cos θ_max = ℓ(1 − cos θ_max).">
          <svg viewBox="0 0 420 155" className="mx-auto h-auto w-full max-w-sm">
            <line x1="90" y1="16" x2="270" y2="16" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
            <circle cx="150" cy="16" r="3.5" fill="#6366f1" />
            {/* Vertical full length */}
            <line x1="150" y1="16" x2="150" y2="136" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="4 3" strokeWidth="1.6" />
            {/* Swung cord */}
            <line x1="150" y1="16" x2="232" y2="104" stroke="#6366f1" strokeWidth="2.4" />
            {/* Horizontal projection */}
            <line x1="150" y1="104" x2="232" y2="104" stroke="#f59e0b" strokeDasharray="3 3" strokeWidth="1.6" />
            {/* Vertical rise h highlight */}
            <line x1="150" y1="104" x2="150" y2="136" stroke="#10b981" strokeWidth="3.2" />
            <line x1="150" y1="136" x2="255" y2="136" stroke="#10b981" strokeOpacity="0.4" strokeDasharray="3 3" />
            <line x1="232" y1="104" x2="255" y2="104" stroke="#10b981" strokeOpacity="0.4" strokeDasharray="3 3" />
            <text x="142" y="66" textAnchor="end" fill="#f59e0b" fontSize="11" fontWeight="700" fontFamily="monospace">ℓ cos θ</text>
            <text x="142" y="124" textAnchor="end" fill="#10b981" fontSize="11" fontWeight="700" fontFamily="monospace">h</text>
            <text x="200" y="58" fill="#6366f1" fontSize="12" fontWeight="700" fontFamily="serif" fontStyle="italic">ℓ</text>
            <text x="166" y="48" fill="#f59e0b" fontSize="10.5" fontWeight="700" fontFamily="monospace">θ_max</text>
            <circle cx="232" cy="104" r="7" fill="#6366f1" />
            <circle cx="150" cy="136" r="6" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="2 2" />
            <text x="266" y="124" fill="#10b981" fontSize="11" fontWeight="700" fontFamily="monospace">h = ℓ(1 − cos θ)</text>
          </svg>
        </Frame>
      );

    case 'p1-bottom-fbd':
      return (
        <Frame caption="Bottom-of-Swing Circular Motion FBD: Net upward force provides centripetal force, so T − mg_tot = m_tot v² / ℓ (T > mg_tot).">
          <svg viewBox="0 0 420 155" className="mx-auto h-auto w-full max-w-sm">
            <defs>
              <marker id="sv-b" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#6366f1" />
              </marker>
              <marker id="sv-r" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#f43f5e" />
              </marker>
              <marker id="sv-g2" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#10b981" />
              </marker>
            </defs>
            <rect x="145" y="70" width="46" height="28" rx="5" fill="#6366f1" fillOpacity="0.2" stroke="#6366f1" strokeWidth="2" />
            <text x="168" y="88" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700" fontFamily="monospace">m_tot</text>
            {/* Long upward Tension */}
            <line x1="168" y1="70" x2="168" y2="14" stroke="#6366f1" strokeWidth="2.8" markerEnd="url(#sv-b)" />
            <text x="178" y="28" fill="#6366f1" fontSize="11.5" fontWeight="700" fontFamily="monospace">T (longer!)</text>
            {/* Shorter downward Weight */}
            <line x1="168" y1="98" x2="168" y2="140" stroke="#f43f5e" strokeWidth="2.4" markerEnd="url(#sv-r)" />
            <text x="178" y="138" fill="#f43f5e" fontSize="11.5" fontWeight="700" fontFamily="monospace">m_tot·g</text>
            {/* Net centripetal arrow on right */}
            <line x1="300" y1="100" x2="300" y2="54" stroke="#10b981" strokeWidth="2.4" markerEnd="url(#sv-g2)" />
            <text x="312" y="74" fill="#10b981" fontSize="10.5" fontWeight="700" fontFamily="monospace">F_net = F_c</text>
            <text x="312" y="90" fill="#10b981" fontSize="10.5" fontWeight="700" fontFamily="monospace">= m_tot·v²/ℓ</text>
          </svg>
        </Frame>
      );

    case 'p2-linear-drag':
      return (
        <Frame caption="Linear Drag (F = −bv): Velocity decreases linearly with distance x! Δx = (m/b)(v₁ − v₂) for any interval.">
          <svg viewBox="0 0 440 135" className="mx-auto h-auto w-full max-w-md">
            <line x1="48" y1="18" x2="48" y2="108" stroke="currentColor" strokeOpacity="0.35" />
            <line x1="48" y1="108" x2="395" y2="108" stroke="currentColor" strokeOpacity="0.35" />
            <line x1="48" y1="26" x2="355" y2="108" stroke="#6366f1" strokeWidth="2.5" />
            {/* Partial interval highlight */}
            <line x1="48" y1="26" x2="252" y2="81" stroke="#10b981" strokeWidth="3.5" />
            <line x1="252" y1="81" x2="252" y2="108" stroke="#10b981" strokeDasharray="3 3" />
            <line x1="48" y1="81" x2="252" y2="81" stroke="#10b981" strokeDasharray="3 3" />
            <circle cx="48" cy="26" r="4" fill="#10b981" />
            <circle cx="252" cy="81" r="4" fill="#10b981" />
            <circle cx="355" cy="108" r="4" fill="#f43f5e" />
            <text x="42" y="30" textAnchor="end" fill="currentColor" fontSize="10.5" fontFamily="monospace">v₀</text>
            <text x="42" y="85" textAnchor="end" fill="#10b981" fontSize="10.5" fontFamily="monospace">v₂</text>
            <text x="252" y="122" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="700" fontFamily="monospace">Δx = m(v₀−v₂)/b</text>
            <text x="355" y="122" textAnchor="middle" fill="#f43f5e" fontSize="10" fontWeight="700" fontFamily="monospace">x_max = mv₀/b</text>
            <text x="220" y="42" fill="#6366f1" fontSize="10.5" fontWeight="700" fontFamily="monospace">slope dv/dx = −b/m</text>
          </svg>
        </Frame>
      );

    case 'p2-shell-sphere':
      return (
        <Frame caption="Uniform Sphere Shell Result: Outer shells cancel out; only enclosed mass M_enc = (4/3)πρr³ pulls inward. Watch depth d vs. radius r = R − d!">
          <svg viewBox="0 0 420 155" className="mx-auto h-auto w-full max-w-sm">
            <circle cx="150" cy="78" r="64" fill="#6366f1" fillOpacity="0.08" stroke="#6366f1" strokeWidth="1.8" strokeDasharray="4 3" />
            <circle cx="150" cy="78" r="42" fill="#10b981" fillOpacity="0.2" stroke="#10b981" strokeWidth="2.2" />
            <circle cx="150" cy="78" r="3" fill="currentColor" />
            <line x1="150" y1="78" x2="192" y2="78" stroke="#10b981" strokeWidth="2" />
            <line x1="192" y1="78" x2="214" y2="78" stroke="#f59e0b" strokeWidth="2.2" />
            <circle cx="192" cy="78" r="5" fill="#f59e0b" />
            <text x="171" y="70" textAnchor="middle" fill="#10b981" fontSize="10.5" fontWeight="700" fontFamily="monospace">r</text>
            <text x="203" y="70" textAnchor="middle" fill="#f59e0b" fontSize="10.5" fontWeight="700" fontFamily="monospace">d</text>
            <text x="242" y="54" fill="#10b981" fontSize="10.5" fontWeight="700" fontFamily="monospace">Inner pulling sphere:</text>
            <text x="242" y="70" fill="currentColor" fontSize="10.5" fontFamily="monospace">M_enc = (4/3)πρr³</text>
            <text x="242" y="92" fill="#f59e0b" fontSize="10.5" fontWeight="700" fontFamily="monospace">Depth d below surface:</text>
            <text x="242" y="108" fill="currentColor" fontSize="10.5" fontFamily="monospace">r = R − d</text>
          </svg>
        </Frame>
      );

    case 'p2-twin-gravity':
      return (
        <Frame caption="Why Any Gravity Value Below g₀ Occurs TWICE: Once inside the linear region (r₁ < R) and once outside on the 1/r² tail (r₂ > R).">
          <svg viewBox="0 0 440 140" className="mx-auto h-auto w-full max-w-md">
            <line x1="48" y1="18" x2="48" y2="112" stroke="currentColor" strokeOpacity="0.35" />
            <line x1="48" y1="112" x2="405" y2="112" stroke="currentColor" strokeOpacity="0.35" />
            {/* Linear inside (48,112) to (140,26) */}
            <line x1="48" y1="112" x2="140" y2="26" stroke="#6366f1" strokeWidth="2.4" />
            {/* 1/r^2 outside */}
            <path d="M 140 26 Q 190 88 395 106" fill="none" stroke="#6366f1" strokeWidth="2.4" />
            {/* Horizontal target g = 0.25 g0 */}
            <line x1="48" y1="90" x2="395" y2="90" stroke="#f59e0b" strokeDasharray="4 3" strokeWidth="1.6" />
            <circle cx="71" cy="90" r="4.5" fill="#10b981" />
            <circle cx="232" cy="90" r="4.5" fill="#f43f5e" />
            <line x1="140" y1="26" x2="140" y2="112" stroke="currentColor" strokeOpacity="0.2" strokeDasharray="3 3" />
            <text x="42" y="30" textAnchor="end" fill="currentColor" fontSize="10" fontFamily="monospace">g₀</text>
            <text x="42" y="94" textAnchor="end" fill="#f59e0b" fontSize="9.5" fontWeight="700" fontFamily="monospace">¼g₀</text>
            <text x="71" y="126" textAnchor="middle" fill="#10b981" fontSize="9.5" fontWeight="700" fontFamily="monospace">r₁=0.25R</text>
            <text x="140" y="126" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="monospace">R</text>
            <text x="232" y="126" textAnchor="middle" fill="#f43f5e" fontSize="9.5" fontWeight="700" fontFamily="monospace">r₂=2.0R</text>
          </svg>
        </Frame>
      );

    case 'p3-fbd-falling':
      return (
        <Frame caption="Drag FBD Evolution: Before terminal speed, weight mg > bv² (accelerating down); at terminal speed, mg = bv_t² so net force = 0.">
          <svg viewBox="0 0 440 135" className="mx-auto h-auto w-full max-w-md">
            <defs>
              <marker id="sv-p3r" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#f43f5e" />
              </marker>
              <marker id="sv-p3s" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#0ea5e9" />
              </marker>
            </defs>
            {/* Left: Accelerating */}
            <text x="110" y="16" textAnchor="middle" fill="currentColor" opacity="0.65" fontSize="10" fontWeight="700" fontFamily="monospace">v &lt; v_t (a &gt; 0 down)</text>
            <circle cx="110" cy="68" r="11" fill="#6366f1" fillOpacity="0.22" stroke="#6366f1" strokeWidth="2" />
            <line x1="110" y1="79" x2="110" y2="124" stroke="#f43f5e" strokeWidth="2.6" markerEnd="url(#sv-p3r)" />
            <text x="122" y="118" fill="#f43f5e" fontSize="10.5" fontWeight="700" fontFamily="monospace">mg</text>
            <line x1="110" y1="57" x2="110" y2="34" stroke="#0ea5e9" strokeWidth="2.4" markerEnd="url(#sv-p3s)" />
            <text x="122" y="42" fill="#0ea5e9" fontSize="10.5" fontWeight="700" fontFamily="monospace">bv²</text>

            {/* Right: Terminal */}
            <text x="320" y="16" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="700" fontFamily="monospace">v = v_t (a = 0)</text>
            <circle cx="320" cy="68" r="11" fill="#10b981" fillOpacity="0.22" stroke="#10b981" strokeWidth="2" />
            <line x1="320" y1="79" x2="320" y2="124" stroke="#f43f5e" strokeWidth="2.6" markerEnd="url(#sv-p3r)" />
            <text x="332" y="118" fill="#f43f5e" fontSize="10.5" fontWeight="700" fontFamily="monospace">mg</text>
            <line x1="320" y1="57" x2="320" y2="12" stroke="#0ea5e9" strokeWidth="2.6" markerEnd="url(#sv-p3s)" />
            <text x="332" y="30" fill="#0ea5e9" fontSize="10.5" fontWeight="700" fontFamily="monospace">bv_t² = mg</text>
          </svg>
        </Frame>
      );

    case 'p3-parachute-shock':
      return (
        <Frame caption="Parachute Opening Instant (v > v_t2): Drag jumps to 9mg upward while weight stays mg downward → huge UPWARD deceleration (a = 8g up)!">
          <svg viewBox="0 0 420 140" className="mx-auto h-auto w-full max-w-sm">
            <defs>
              <marker id="sv-ps1" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#0ea5e9" />
              </marker>
              <marker id="sv-ps2" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#f43f5e" />
              </marker>
            </defs>
            <circle cx="155" cy="96" r="11" fill="#6366f1" fillOpacity="0.24" stroke="#6366f1" strokeWidth="2" />
            {/* Massive upward drag */}
            <line x1="155" y1="85" x2="155" y2="14" stroke="#0ea5e9" strokeWidth="3.2" markerEnd="url(#sv-ps1)" />
            <text x="170" y="34" fill="#0ea5e9" fontSize="11" fontWeight="700" fontFamily="monospace">F_drag = 9mg (UP)</text>
            {/* Small downward weight */}
            <line x1="155" y1="107" x2="155" y2="130" stroke="#f43f5e" strokeWidth="2.2" markerEnd="url(#sv-ps2)" />
            <text x="170" y="128" fill="#f43f5e" fontSize="11" fontWeight="700" fontFamily="monospace">mg (DOWN)</text>
            <text x="170" y="72" fill="#10b981" fontSize="10.5" fontWeight="700" fontFamily="monospace">F_net = 8mg UPWARD</text>
          </svg>
        </Frame>
      );

    case 'p3-energy-bar':
      return (
        <Frame caption="Energy Conservation Bypasses Drag Integration: Initial gravitational potential energy (mgh) splits into final kinetic energy (½mv_t²) + heat dissipated.">
          <svg viewBox="0 0 440 82" className="mx-auto h-auto w-full max-w-md">
            <rect x="20" y="14" width="400" height="22" rx="6" fill="#10b981" fillOpacity="0.25" stroke="#10b981" strokeWidth="1.6" />
            <text x="220" y="29" textAnchor="middle" fill="currentColor" fontSize="10.5" fontWeight="700" fontFamily="monospace">Initial Energy: E_p = mgh (100%)</text>

            <rect x="20" y="48" width="90" height="22" rx="6" fill="#6366f1" fillOpacity="0.3" stroke="#6366f1" strokeWidth="1.6" />
            <text x="65" y="63" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="700" fontFamily="monospace">E_k = ½mv_t²</text>

            <rect x="114" y="48" width="306" height="22" rx="6" fill="#f43f5e" fillOpacity="0.24" stroke="#f43f5e" strokeWidth="1.6" />
            <text x="267" y="63" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700" fontFamily="monospace">Thermal Energy Lost: E_diss = mgh − ½mv_t²</text>
          </svg>
        </Frame>
      );

    case 'p4-triangle-impulse':
      return (
        <Frame caption="Triangular Force Pulse: Area = Impulse J = ½ F_max Δt, which means Peak Force F_max = 2 F_avg!">
          <svg viewBox="0 0 440 130" className="mx-auto h-auto w-full max-w-md">
            <line x1="48" y1="16" x2="48" y2="104" stroke="currentColor" strokeOpacity="0.35" />
            <line x1="48" y1="104" x2="396" y2="104" stroke="currentColor" strokeOpacity="0.35" />
            <polygon points="105,104 215,24 325,104" fill="rgba(244,63,94,0.22)" stroke="#f43f5e" strokeWidth="2.4" />
            <line x1="105" y1="64" x2="325" y2="64" stroke="#10b981" strokeDasharray="5 3" strokeWidth="1.8" />
            <text x="215" y="18" textAnchor="middle" fill="#f43f5e" fontSize="10.5" fontWeight="700" fontFamily="monospace">F_max = 2 F_avg</text>
            <text x="334" y="68" fill="#10b981" fontSize="10" fontWeight="700" fontFamily="monospace">F_avg</text>
            <text x="215" y="88" textAnchor="middle" fill="currentColor" fontSize="10.5" fontWeight="700" fontFamily="monospace">Area = J = ½ F_max Δt</text>
            <text x="215" y="120" textAnchor="middle" fill="currentColor" opacity="0.7" fontSize="10" fontFamily="monospace">Base = Δt</text>
          </svg>
        </Frame>
      );

    case 'p4-trapezoid-impulse':
      return (
        <Frame caption="Trapezoidal Force Pulse Decomposition: Split into Left Triangle (0.30) + Center Rectangle (1.20) + Right Triangle (0.30) = 1.80 N·s.">
          <svg viewBox="0 0 440 135" className="mx-auto h-auto w-full max-w-md">
            <line x1="48" y1="18" x2="48" y2="104" stroke="currentColor" strokeOpacity="0.35" />
            <line x1="48" y1="104" x2="396" y2="104" stroke="currentColor" strokeOpacity="0.35" />
            <polygon points="88,104 152,32 152,104" fill="rgba(99,102,241,0.22)" />
            <rect x="152" y="32" width="128" height="72" fill="rgba(16,185,129,0.22)" />
            <polygon points="280,32 344,104 280,104" fill="rgba(99,102,241,0.22)" />
            <polyline points="88,104 152,32 280,32 344,104" fill="none" stroke="#f43f5e" strokeWidth="2.4" />
            <line x1="152" y1="32" x2="152" y2="104" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 3" />
            <line x1="280" y1="32" x2="280" y2="104" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 3" />
            <text x="42" y="36" textAnchor="end" fill="currentColor" fontSize="10" fontFamily="monospace">30 N</text>
            <text x="128" y="88" textAnchor="middle" fill="#6366f1" fontSize="9.5" fontWeight="700" fontFamily="monospace">0.30</text>
            <text x="216" y="72" textAnchor="middle" fill="#10b981" fontSize="10.5" fontWeight="700" fontFamily="monospace">1.20 N·s</text>
            <text x="304" y="88" textAnchor="middle" fill="#6366f1" fontSize="9.5" fontWeight="700" fontFamily="monospace">0.30</text>
            <text x="120" y="120" textAnchor="middle" fill="currentColor" opacity="0.65" fontSize="9.5" fontFamily="monospace">0.02s</text>
            <text x="216" y="120" textAnchor="middle" fill="currentColor" opacity="0.65" fontSize="9.5" fontFamily="monospace">0.04s</text>
            <text x="312" y="120" textAnchor="middle" fill="currentColor" opacity="0.65" fontSize="9.5" fontFamily="monospace">0.02s</text>
          </svg>
        </Frame>
      );

    case 'p4-rebound-vectors':
      return (
        <Frame caption="Sign Convention for Rebounds: Define + right. Rebounding reverses velocity, so Δv = v − u adds the two speeds in magnitude!">
          <svg viewBox="0 0 440 100" className="mx-auto h-auto w-full max-w-md">
            <defs>
              <marker id="sv-rv1" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#10b981" />
              </marker>
              <marker id="sv-rv2" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#f43f5e" />
              </marker>
            </defs>
            <rect x="360" y="18" width="12" height="64" rx="2" fill="currentColor" opacity="0.35" />
            <text x="394" y="54" fill="currentColor" opacity="0.65" fontSize="9.5" fontFamily="monospace">Sensor</text>
            <line x1="100" y1="34" x2="290" y2="34" stroke="#10b981" strokeWidth="2.4" markerEnd="url(#sv-rv1)" />
            <text x="195" y="24" textAnchor="middle" fill="#10b981" fontSize="10.5" fontWeight="700" fontFamily="monospace">Before: u = +0.22 m/s (→)</text>
            <line x1="290" y1="68" x2="135" y2="68" stroke="#f43f5e" strokeWidth="2.4" markerEnd="url(#sv-rv2)" />
            <text x="212" y="88" textAnchor="middle" fill="#f43f5e" fontSize="10.5" fontWeight="700" fontFamily="monospace">After: v = −0.18 m/s (←) ⇒ Δv = −0.40</text>
          </svg>
        </Frame>
      );

    case 'p5-rolling-energy':
      return (
        <Frame caption="Rolling Energy Conversion: At bottom of ramp, rotational inertia slows translation (E_p → E_k,trans + E_k,rot), yet at full spring stop ALL initial E_p becomes ½kx_m²!">
          <svg viewBox="0 0 440 94" className="mx-auto h-auto w-full max-w-md">
            {/* Stage 1 */}
            <rect x="14" y="16" width="115" height="58" rx="8" fill="#10b981" fillOpacity="0.18" stroke="#10b981" strokeWidth="1.6" />
            <text x="71" y="38" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="700" fontFamily="monospace">TOP OF RAMP</text>
            <text x="71" y="56" textAnchor="middle" fill="currentColor" fontSize="10.5" fontFamily="monospace">E_p = M_tot·gh</text>

            <text x="147" y="49" textAnchor="middle" fill="currentColor" opacity="0.55" fontSize="16">→</text>

            {/* Stage 2 */}
            <rect x="164" y="16" width="126" height="58" rx="8" fill="#6366f1" fillOpacity="0.18" stroke="#6366f1" strokeWidth="1.6" />
            <text x="227" y="36" textAnchor="middle" fill="#6366f1" fontSize="10" fontWeight="700" fontFamily="monospace">ROLLING FLAT</text>
            <text x="227" y="52" textAnchor="middle" fill="currentColor" fontSize="9.5" fontFamily="monospace">½Mv² + ½I(v/r)²</text>
            <text x="227" y="66" textAnchor="middle" fill="#0ea5e9" fontSize="9" fontFamily="monospace">(split depends on I)</text>

            <text x="307" y="49" textAnchor="middle" fill="currentColor" opacity="0.55" fontSize="16">→</text>

            {/* Stage 3 */}
            <rect x="324" y="16" width="102" height="58" rx="8" fill="#f59e0b" fillOpacity="0.18" stroke="#f59e0b" strokeWidth="1.6" />
            <text x="375" y="36" textAnchor="middle" fill="#f59e0b" fontSize="10" fontWeight="700" fontFamily="monospace">SPRING STOP</text>
            <text x="375" y="54" textAnchor="middle" fill="currentColor" fontSize="10.5" fontFamily="monospace">E_H = ½kx_m²</text>
            <text x="375" y="67" textAnchor="middle" fill="#10b981" fontSize="9" fontFamily="monospace">(v = ω = 0!)</text>
          </svg>
        </Frame>
      );

    case 'p6-slip-fbd':
      return (
        <Frame caption="Block-on-Slab Displacements: Both move right while slipping, but the block travels farther (x_B > x_S). Minimum slab length L_min = x_B − x_S!">
          <svg viewBox="0 0 440 125" className="mx-auto h-auto w-full max-w-md">
            <line x1="20" y1="88" x2="420" y2="88" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
            {/* Initial ghost slab */}
            <rect x="44" y="64" width="140" height="22" rx="3" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 3" />
            {/* Final slab */}
            <rect x="135" y="64" width="180" height="22" rx="3" fill="#0ea5e9" fillOpacity="0.2" stroke="#0ea5e9" strokeWidth="2" />
            {/* Final block near right edge */}
            <rect x="268" y="38" width="38" height="24" rx="3" fill="#6366f1" fillOpacity="0.25" stroke="#6366f1" strokeWidth="2" />
            <text x="287" y="54" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700" fontFamily="monospace">M_B</text>
            {/* Dimension bars */}
            <line x1="44" y1="104" x2="135" y2="104" stroke="#0ea5e9" strokeWidth="2.2" />
            <text x="89" y="118" textAnchor="middle" fill="#0ea5e9" fontSize="10" fontWeight="700" fontFamily="monospace">x_S</text>
            <line x1="135" y1="104" x2="268" y2="104" stroke="#f59e0b" strokeWidth="2.2" />
            <text x="201" y="118" textAnchor="middle" fill="#f59e0b" fontSize="10" fontWeight="700" fontFamily="monospace">L_min = x_B − x_S</text>
            <line x1="44" y1="22" x2="268" y2="22" stroke="#6366f1" strokeWidth="2" />
            <text x="156" y="16" textAnchor="middle" fill="#6366f1" fontSize="10" fontWeight="700" fontFamily="monospace">Block ground displacement x_B</text>
          </svg>
        </Frame>
      );

    case 'p7-nonlinear-area':
      return (
        <Frame caption="Why Nonlinear Springs Need Integration: Curved F(x) = Axⁿ sits BELOW the straight triangle ½Fx, so work = shaded integral ∫ F(x) dx!">
          <svg viewBox="0 0 440 135" className="mx-auto h-auto w-full max-w-md">
            <line x1="48" y1="16" x2="48" y2="108" stroke="currentColor" strokeOpacity="0.35" />
            <line x1="48" y1="108" x2="396" y2="108" stroke="currentColor" strokeOpacity="0.35" />
            {/* Straight triangle reference */}
            <line x1="48" y1="108" x2="340" y2="24" stroke="#f43f5e" strokeDasharray="4 3" strokeWidth="1.5" />
            {/* Curved shaded area */}
            <path d="M 48 108 Q 210 104 340 24 L 340 108 Z" fill="rgba(99,102,241,0.22)" />
            <path d="M 48 108 Q 210 104 340 24" fill="none" stroke="#6366f1" strokeWidth="2.5" />
            {/* Non-zero strip highlight */}
            <line x1="210" y1="86" x2="210" y2="108" stroke="#10b981" strokeDasharray="3 3" strokeWidth="1.6" />
            <text x="190" y="54" fill="#f43f5e" fontSize="9.5" fontWeight="700" fontFamily="monospace">Linear ½Fx (overestimates!)</text>
            <text x="278" y="96" textAnchor="middle" fill="#6366f1" fontSize="10.5" fontWeight="700" fontFamily="monospace">W = ∫ F(x) dx</text>
            <text x="210" y="122" textAnchor="middle" fill="#10b981" fontSize="9.5" fontFamily="monospace">x₁</text>
            <text x="340" y="122" textAnchor="middle" fill="currentColor" fontSize="9.5" fontFamily="monospace">x₂</text>
          </svg>
        </Frame>
      );

    case 'p8-ramp-fbd':
      return (
        <Frame caption="Inclined Plane Force Decomposition: Weight splits into mg sin θ (parallel, down ramp) and mg cos θ (perpendicular, balanced by Normal N).">
          <svg viewBox="0 0 420 150" className="mx-auto h-auto w-full max-w-sm">
            <defs>
              <marker id="sv-r8b" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#6366f1" />
              </marker>
              <marker id="sv-r8g" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#10b981" />
              </marker>
              <marker id="sv-r8a" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#f59e0b" />
              </marker>
            </defs>
            {/* Ramp */}
            <polygon points="70,130 330,130 70,38" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.8" />
            <text x="285" y="124" fill="currentColor" opacity="0.7" fontSize="10.5" fontFamily="monospace">θ</text>
            {/* Block on slope */}
            <g transform="translate(188,78) rotate(19.5)">
              <rect x="-20" y="-22" width="40" height="22" rx="3" fill="#6366f1" fillOpacity="0.24" stroke="#6366f1" strokeWidth="2" />
              {/* Normal N */}
              <line x1="0" y1="-22" x2="0" y2="-62" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#sv-r8g)" />
              <text x="8" y="-52" fill="#10b981" fontSize="10" fontWeight="700" fontFamily="monospace">N = mg cos θ</text>
              {/* Down ramp mg sin theta */}
              <line x1="20" y1="-11" x2="72" y2="-11" stroke="#6366f1" strokeWidth="2.2" markerEnd="url(#sv-r8b)" />
              <text x="58" y="-20" fill="#6366f1" fontSize="10" fontWeight="700" fontFamily="monospace">mg sin θ</text>
              {/* Friction up ramp */}
              <line x1="-20" y1="-11" x2="-58" y2="-11" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#sv-r8a)" />
              <text x="-60" y="-20" textAnchor="end" fill="#f59e0b" fontSize="9.5" fontWeight="700" fontFamily="monospace">f_k (if rough)</text>
            </g>
          </svg>
        </Frame>
      );

    case 'p8-projectile-split':
      return (
        <Frame caption="Independent Horizontal & Vertical Motion (Zero SUVAT): Integrating a_y = g gives v_y = gt, and the v_y–t triangle area gives H = ∫₀ᵗ gτ dτ = ½gt²; horizontally, x = ∫₀ᵗ v dτ = v·t.">
          <svg viewBox="0 0 440 132" className="mx-auto h-auto w-full max-w-md">
            <line x1="24" y1="36" x2="140" y2="36" stroke="currentColor" strokeOpacity="0.55" strokeWidth="3" />
            <line x1="140" y1="36" x2="140" y2="110" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" />
            <line x1="24" y1="110" x2="410" y2="110" stroke="currentColor" strokeOpacity="0.4" strokeWidth="2" />
            <path d="M 140 36 Q 245 36 335 110" fill="none" stroke="#10b981" strokeWidth="2.4" strokeDasharray="5 3" />
            <circle cx="140" cy="36" r="5" fill="#f59e0b" />
            <circle cx="335" cy="110" r="5" fill="#10b981" />
            <text x="128" y="76" textAnchor="end" fill="#f43f5e" fontSize="10.5" fontWeight="700" fontFamily="monospace">H = ∫₀ᵗ gτ dτ</text>
            <text x="236" y="125" textAnchor="middle" fill="#10b981" fontSize="10.5" fontWeight="700" fontFamily="monospace">x = v·t (a_x = 0)</text>
            <text x="242" y="28" fill="#6366f1" fontSize="10.5" fontWeight="700" fontFamily="monospace">v_x = v, v_y(0) = 0</text>
          </svg>
        </Frame>
      );

    case 'p9-pull-vs-push':
      return (
        <Frame caption="Pull Upward vs. Push Downward: Pulling reduces N (= mg − F sin θ) and friction; pushing INCREASES N (= mg + F sin θ) so liftoff is impossible.">
          <svg viewBox="0 0 440 135" className="mx-auto h-auto w-full max-w-md">
            <defs>
              <marker id="sv-p9b" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#6366f1" />
              </marker>
              <marker id="sv-p9g" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#10b981" />
              </marker>
              <marker id="sv-p9r" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#f43f5e" />
              </marker>
            </defs>
            {/* Left: Pull Up */}
            <text x="108" y="16" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="700" fontFamily="monospace">PULL UP: N = mg − F sin θ</text>
            <line x1="25" y1="102" x2="195" y2="102" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.8" />
            <rect x="82" y="72" width="44" height="30" rx="4" fill="#6366f1" fillOpacity="0.2" stroke="#6366f1" strokeWidth="2" />
            <line x1="126" y1="84" x2="174" y2="54" stroke="#6366f1" strokeWidth="2.4" markerEnd="url(#sv-p9b)" />
            <line x1="104" y1="72" x2="104" y2="44" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#sv-p9g)" />
            <text x="96" y="54" textAnchor="end" fill="#10b981" fontSize="9.5" fontWeight="700" fontFamily="monospace">N (smaller)</text>
            <line x1="104" y1="102" x2="104" y2="130" stroke="#f43f5e" strokeWidth="2.2" markerEnd="url(#sv-p9r)" />

            {/* Right: Push Down */}
            <text x="330" y="16" textAnchor="middle" fill="#f43f5e" fontSize="10" fontWeight="700" fontFamily="monospace">PUSH DOWN: N = mg + F sin θ</text>
            <line x1="245" y1="102" x2="415" y2="102" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.8" />
            <rect x="308" y="72" width="44" height="30" rx="4" fill="#6366f1" fillOpacity="0.2" stroke="#6366f1" strokeWidth="2" />
            <line x1="256" y1="48" x2="306" y2="78" stroke="#6366f1" strokeWidth="2.4" markerEnd="url(#sv-p9b)" />
            <line x1="330" y1="72" x2="330" y2="26" stroke="#10b981" strokeWidth="2.6" markerEnd="url(#sv-p9g)" />
            <text x="342" y="42" fill="#10b981" fontSize="9.5" fontWeight="700" fontFamily="monospace">N (BIGGER!)</text>
            <line x1="330" y1="102" x2="330" y2="130" stroke="#f43f5e" strokeWidth="2.2" markerEnd="url(#sv-p9r)" />
          </svg>
        </Frame>
      );

    case 'p9-motion-graphs':
      return (
        <Frame caption="Integrating Constant Acceleration from Rest: v(t) = ∫₀ᵗ a₁ dτ = a₁t is linear (triangle area = displacement x), and x(t) = ∫₀ᵗ a₁τ dτ = ½a₁t² is an upward parabola starting flat (slope = 0).">
          <svg viewBox="0 0 440 128" className="mx-auto h-auto w-full max-w-md">
            {/* v(t) */}
            <line x1="40" y1="18" x2="40" y2="102" stroke="currentColor" strokeOpacity="0.35" />
            <line x1="40" y1="102" x2="195" y2="102" stroke="currentColor" strokeOpacity="0.35" />
            <polygon points="40,102 180,26 180,102" fill="rgba(99,102,241,0.16)" />
            <line x1="40" y1="102" x2="180" y2="26" stroke="#6366f1" strokeWidth="2.4" />
            <text x="115" y="16" textAnchor="middle" fill="#6366f1" fontSize="10" fontWeight="700" fontFamily="monospace">v(t) = a₁t</text>
            <text x="136" y="88" textAnchor="middle" fill="#6366f1" fontSize="9.5" fontFamily="monospace">Area = ½a₁t²</text>
            {/* x(t) */}
            <line x1="250" y1="18" x2="250" y2="102" stroke="currentColor" strokeOpacity="0.35" />
            <line x1="250" y1="102" x2="405" y2="102" stroke="currentColor" strokeOpacity="0.35" />
            <path d="M 250 102 Q 325 102 390 24" fill="none" stroke="#10b981" strokeWidth="2.4" />
            <text x="325" y="16" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="700" fontFamily="monospace">x(t) = ½a₁t²</text>
            <text x="315" y="92" fill="#10b981" fontSize="9.5" fontFamily="monospace">flat at t=0 (u=0)</text>
          </svg>
        </Frame>
      );

    case 'p10-circular-orbit':
      return (
        <Frame caption="Circular Orbit Physics: Gravity F_g provides centripetal force F_c inward; orbital radius r = R + h is always measured from planet center.">
          <svg viewBox="0 0 440 148" className="mx-auto h-auto w-full max-w-md">
            <defs>
              <marker id="sv-o1" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#f43f5e" />
              </marker>
              <marker id="sv-o2" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#10b981" />
              </marker>
            </defs>
            <circle cx="145" cy="74" r="56" fill="none" stroke="#6366f1" strokeDasharray="5 4" strokeWidth="1.8" />
            <circle cx="145" cy="74" r="24" fill="#ea580c" fillOpacity="0.26" stroke="#ea580c" strokeWidth="2" />
            <text x="145" y="78" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="700" fontFamily="monospace">Planet</text>
            {/* Satellite at right */}
            <circle cx="201" cy="74" r="5.5" fill="#6366f1" />
            <line x1="201" y1="74" x2="173" y2="74" stroke="#f43f5e" strokeWidth="2.2" markerEnd="url(#sv-o1)" />
            <line x1="201" y1="74" x2="201" y2="34" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#sv-o2)" />
            <text x="210" y="42" fill="#10b981" fontSize="10" fontWeight="700" fontFamily="monospace">v = 2πr/T</text>
            <text x="234" y="64" fill="#f43f5e" fontSize="10" fontWeight="700" fontFamily="monospace">F_g = F_c: GMm/r² = mv²/r</text>
            <text x="234" y="84" fill="currentColor" fontSize="10" fontFamily="monospace">r = R_planet + h_altitude</text>
            <text x="234" y="104" fill="#6366f1" fontSize="10" fontWeight="700" fontFamily="monospace">E = E_k + E_p = −½mv² &lt; 0</text>
          </svg>
        </Frame>
      );

    case 'p10-elliptical-apsides':
      return (
        <Frame caption="Elliptical & Transfer Orbits: Measure r_p = R + h_p and r_a = R + h_a from planet center; at both apsides v ⊥ r so r_p·v_p = r_a·v_a.">
          <svg viewBox="0 0 440 140" className="mx-auto h-auto w-full max-w-md">
            <defs>
              <marker id="sv-e1" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#10b981" />
              </marker>
              <marker id="sv-e2" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 Z" fill="#f59e0b" />
              </marker>
            </defs>
            <ellipse cx="220" cy="70" rx="124" ry="52" fill="none" stroke="#6366f1" strokeDasharray="5 4" strokeWidth="1.8" />
            <circle cx="164" cy="70" r="22" fill="#ea580c" fillOpacity="0.28" stroke="#ea580c" strokeWidth="2" />
            <text x="164" y="74" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="700" fontFamily="monospace">M</text>
            {/* Perigee (left) */}
            <circle cx="96" cy="70" r="5" fill="#10b981" />
            <line x1="96" y1="70" x2="96" y2="112" stroke="#10b981" strokeWidth="2.4" markerEnd="url(#sv-e1)" />
            <text x="86" y="102" textAnchor="end" fill="#10b981" fontSize="9.5" fontWeight="700" fontFamily="monospace">v_p (faster)</text>
            <line x1="96" y1="70" x2="142" y2="70" stroke="#10b981" strokeWidth="1.6" />
            <text x="119" y="62" textAnchor="middle" fill="#10b981" fontSize="9.5" fontWeight="700" fontFamily="monospace">r_p</text>
            {/* Apogee (right) */}
            <circle cx="344" cy="70" r="5" fill="#f59e0b" />
            <line x1="344" y1="70" x2="344" y2="42" stroke="#f59e0b" strokeWidth="2.2" markerEnd="url(#sv-e2)" />
            <text x="354" y="48" fill="#f59e0b" fontSize="9.5" fontWeight="700" fontFamily="monospace">v_a (slower)</text>
            <line x1="186" y1="70" x2="344" y2="70" stroke="#f59e0b" strokeWidth="1.6" />
            <text x="265" y="62" textAnchor="middle" fill="#f59e0b" fontSize="9.5" fontWeight="700" fontFamily="monospace">r_a = R + h_a</text>
          </svg>
        </Frame>
      );
  }
};
