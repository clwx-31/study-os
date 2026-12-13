import React, { useEffect, useRef, useState, useCallback } from 'react';
import { SimToolbar, ParamSlider, TelemetryStrip } from './SimControls';
import {
  getSimColors,
  prepHiDPICanvas,
  drawArrow,
  drawPlotAxes,
  mapPoint,
  PlotBox,
} from './plotUtils';

interface Props {
  isDark: boolean;
}

const G_CONST = 6.67e-11;
const M_MARS = 6.64e23; // kg from Problem 10(b)
const R_MARS = 3.43e6; // m
const M_SAT = 930; // kg

export const Sim10MarsOrbit: React.FC<Props> = ({ isDark }) => {
  const [orbitMode, setOrbitMode] = useState<'circular' | 'elliptical'>('circular');
  const [altKm, setAltKm] = useState(400); // circular altitude above Mars surface (default ~400 km -> r = 3.83e6 m)
  const [eccVis, setEccVis] = useState(0.32); // visual eccentricity for elliptical exploration (with real GS telemetry also shown!)
  const [running, setRunning] = useState(true);
  const [speed, setSpeed] = useState(1);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  // Dimensionless RK4 orbit state (GM = 1, Mars radius scaled visually)
  const stRef = useRef({
    x: 1.0,
    y: 0,
    vx: 0,
    vy: 1.0,
    trail: [] as { x: number; y: number }[],
  });

  // Real physical values for circular mode
  const rCirc = R_MARS + altKm * 1e3;
  const vCirc = Math.sqrt((G_CONST * M_MARS) / rCirc);
  const TCirc = (2 * Math.PI * rCirc) / vCirc;
  const ECirc = -0.5 * M_SAT * vCirc * vCirc;

  // Real physical values for Mars GS elliptical orbit (part e)
  const rpReal = R_MARS + 3.71e5;
  const raReal = R_MARS + 4.36e5;
  const vpReal = 3.4e3;
  const vaReal = vpReal * (rpReal / raReal);

  const reset = useCallback(() => {
    if (orbitMode === 'circular') {
      const rNorm = rCirc / 3.83e6;
      const vNorm = Math.sqrt(1 / rNorm);
      stRef.current = { x: rNorm, y: 0, vx: 0, vy: vNorm, trail: [{ x: rNorm, y: 0 }] };
    } else {
      // Periapsis on right at r_p = a(1-e) with a = 1.25
      const a = 1.25;
      const rp = a * (1 - eccVis);
      const vp = Math.sqrt((1 + eccVis) / (a * (1 - eccVis)));
      stRef.current = { x: rp, y: 0, vx: 0, vy: vp, trail: [{ x: rp, y: 0 }] };
    }
  }, [orbitMode, rCirc, eccVis]);

  useEffect(() => {
    reset();
  }, [reset]);

  useEffect(() => {
    let raf = 0;
    let lastTs = performance.now();

    const draw = (ts: number) => {
      const realDt = Math.min(0.04, (ts - lastTs) / 1000);
      lastTs = ts;
      const st = stRef.current;

      if (running) {
        const dt = realDt * speed * 1.15;
        const sub = 8;
        const h = dt / sub;
        // 2D RK4 for a = -r / |r|^3
        const accel = (xx: number, yy: number): [number, number] => {
          const r2 = xx * xx + yy * yy;
          const invR3 = 1 / Math.pow(Math.max(0.05, r2), 1.5);
          return [-xx * invR3, -yy * invR3];
        };
        for (let i = 0; i < sub; i++) {
          const [a1x, a1y] = accel(st.x, st.y);
          const k1x = st.vx, k1y = st.vy, k1vx = a1x, k1vy = a1y;

          const [a2x, a2y] = accel(st.x + 0.5 * h * k1x, st.y + 0.5 * h * k1y);
          const k2x = st.vx + 0.5 * h * k1vx, k2y = st.vy + 0.5 * h * k1vy, k2vx = a2x, k2vy = a2y;

          const [a3x, a3y] = accel(st.x + 0.5 * h * k2x, st.y + 0.5 * h * k2y);
          const k3x = st.vx + 0.5 * h * k2vx, k3y = st.vy + 0.5 * h * k2vy, k3vx = a3x, k3vy = a3y;

          const [a4x, a4y] = accel(st.x + h * k3x, st.y + h * k3y);
          const k4x = st.vx + h * k3vx, k4y = st.vy + h * k3vy, k4vx = a4x, k4vy = a4y;

          st.x += (h / 6) * (k1x + 2 * k2x + 2 * k3x + k4x);
          st.y += (h / 6) * (k1y + 2 * k2y + 2 * k3y + k4y);
          st.vx += (h / 6) * (k1vx + 2 * k2vx + 2 * k3vx + k4vx);
          st.vy += (h / 6) * (k1vy + 2 * k2vy + 2 * k3vy + k4vy);
        }
        st.trail.push({ x: st.x, y: st.y });
        if (st.trail.length > 260) st.trail.shift();
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const W = 760;
        const H = 315;
        const ctx = prepHiDPICanvas(canvas, W, H);
        if (ctx) {
          const c = getSimColors(isDark);
          ctx.fillStyle = c.bg;
          ctx.fillRect(0, 0, W, H);

          // Left scene: Mars + Orbiting Surveyor
          const cx = 195;
          const cy = 158;
          const pxPerUnit = 74;
          const marsRpx = 38;

          // Subtle space backdrop circle
          ctx.fillStyle = isDark ? '#020617' : '#0f172a';
          ctx.beginPath();
          ctx.roundRect(16, 16, 358, 282, 12);
          ctx.fill();

          // Orbit trail
          if (st.trail.length > 1) {
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            st.trail.forEach((pt, idx) => {
              const px = cx + pt.x * pxPerUnit;
              const py = cy - pt.y * pxPerUnit;
              if (idx === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            });
            ctx.stroke();
          }

          // Mars planet
          const grad = ctx.createRadialGradient(cx - 10, cy - 10, 6, cx, cy, marsRpx);
          grad.addColorStop(0, '#fb923c');
          grad.addColorStop(0.7, '#ea580c');
          grad.addColorStop(1, '#9a3412');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(cx, cy, marsRpx, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fff7ed';
          ctx.font = '700 11px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('Mars', cx, cy + 4);

          // Spacecraft position & vectors
          const sx = cx + st.x * pxPerUnit;
          const sy = cy - st.y * pxPerUnit;
          const rMag = Math.hypot(st.x, st.y);
          const vMag = Math.hypot(st.vx, st.vy);
          const Lval = Math.abs(st.x * st.vy - st.y * st.vx);

          // Radial line r
          ctx.setLineDash([3, 3]);
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(sx, sy);
          ctx.stroke();
          ctx.setLineDash([]);

          // Gravity force vector F_g (always radial inward -> zero torque!)
          const fgLen = Math.min(46, 26 / (rMag * rMag));
          drawArrow(ctx, sx, sy, sx - (st.x / rMag) * fgLen, sy + (st.y / rMag) * fgLen, '#fb7185', 2.2, 'F_g', [4, 2]);
          // Velocity vector v
          const vLen = vMag * 28;
          drawArrow(ctx, sx, sy, sx + (st.vx / vMag) * vLen, sy - (st.vy / vMag) * vLen, '#34d399', 2.4, 'v', [5, -4]);

          // Spacecraft dot
          ctx.fillStyle = '#f8fafc';
          ctx.beginPath();
          ctx.arc(sx, sy, 5.5, 0, Math.PI * 2);
          ctx.fill();

          // Live conserved angular momentum badge
          ctx.fillStyle = '#e2e8f0';
          ctx.font = '600 10.5px JetBrains Mono, monospace';
          ctx.textAlign = 'left';
          ctx.fillText(`τ = r × F_g = 0  ⇒  L = |r × v| = ${Lval.toFixed(3)} (const)`, 28, 36);
          ctx.fillStyle = '#94a3b8';
          ctx.fillText(
            orbitMode === 'circular'
              ? `Circular: r = ${(rCirc / 1e6).toFixed(2)}×10⁶ m, T = ${(TCirc / 1e3).toFixed(2)}×10³ s`
              : `GS Real Apsides: v_p = 3.40 km/s → v_a = ${(vaReal / 1e3).toFixed(2)} km/s`,
            28,
            286
          );

          // Right plot: Gravitational Potential Well U(r) = −∫_∞^r F dr = −GMm/r
          const pU: PlotBox = {
            x: 432,
            y: 38,
            w: 306,
            h: 222,
            xMin: 0.5,
            xMax: 3.0,
            yMin: -2.2,
            yMax: 0.4,
            title: 'Gravitational Well U(r) = −GMm/r & Bound Energy E < 0',
            xLabel: 'Orbital Radius r / r₀',
            yLabel: 'Energy (norm.)',
          };
          drawPlotAxes(ctx, pU, c);

          // U(r) = -1/r curve
          ctx.strokeStyle = c.indigo;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          for (let i = 0; i <= 80; i++) {
            const rr = 0.52 + (2.48 * i) / 80;
            const uu = -1 / rr;
            const [px, py] = mapPoint(pU, rr, uu);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();

          // Live energy horizontal line E = K + U = 0.5 v^2 - 1/r
          const currU = -1 / rMag;
          const currK = 0.5 * vMag * vMag;
          const currE = currK + currU;

          const [, yE] = mapPoint(pU, 0.5, currE);
          ctx.setLineDash([5, 4]);
          ctx.strokeStyle = c.amber;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(pU.x, yE);
          ctx.lineTo(pU.x + pU.w, yE);
          ctx.stroke();
          ctx.setLineDash([]);

          // Vertical K arrow between U(r) and E at live radius rMag
          const [rx, ryU] = mapPoint(pU, Math.min(2.95, Math.max(0.55, rMag)), currU);
          drawArrow(ctx, rx, ryU, rx, yE, c.emerald, 2.5, 'K', [6, 4]);
          ctx.fillStyle = c.rose;
          ctx.beginPath();
          ctx.arc(rx, ryU, 5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = c.amber;
          ctx.font = '600 10.5px JetBrains Mono, monospace';
          ctx.fillText(`Total E = K + U < 0 (Bound)`, pU.x + 110, yE - 6);
        }
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [running, speed, orbitMode, rCirc, TCirc, vaReal, isDark]);

  return (
    <div className="space-y-3">
      <SimToolbar
        running={running}
        onToggleRun={() => setRunning((r) => !r)}
        onReset={reset}
        speed={speed}
        onSpeedChange={setSpeed}
        extraRight={
          <div className="inline-flex rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-0.5">
            <button
              onClick={() => setOrbitMode('circular')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition cursor-pointer ${
                orbitMode === 'circular'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Circular Orbit (a–d)
            </button>
            <button
              onClick={() => setOrbitMode('elliptical')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition cursor-pointer ${
                orbitMode === 'elliptical'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Elliptical Orbit (e)
            </button>
          </div>
        }
      />

      {orbitMode === 'circular' ? (
        <TelemetryStrip
          items={[
            { label: 'Orbit Radius r = R_M + h', value: `${(rCirc / 1e6).toFixed(2)} × 10⁶ m`, accent: 'indigo' },
            { label: 'Orbital Speed v', value: `${(vCirc / 1e3).toFixed(2)} km/s`, accent: 'emerald' },
            { label: 'Period T ∝ r^(3/2)', value: `${(TCirc / 1e3).toFixed(2)} × 10³ s`, accent: 'sky' },
            { label: 'Total Energy E = −½mv²', value: `${(ECirc / 1e9).toFixed(2)} × 10⁹ J`, accent: 'amber' },
          ]}
        />
      ) : (
        <TelemetryStrip
          items={[
            { label: 'GS Periapsis r_p', value: '3.801 × 10⁶ m', accent: 'indigo' },
            { label: 'GS Apoapsis r_a', value: '3.866 × 10⁶ m', accent: 'sky' },
            { label: 'Speed v_p → v_a', value: `3.40 → ${(vaReal / 1e3).toFixed(2)} km/s`, accent: 'emerald' },
            { label: 'Angular Momentum L', value: 'Conserved (τ = 0)', accent: 'amber' },
          ]}
        />
      )}

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-950">
        <canvas ref={canvasRef} className="w-full h-auto block" style={{ aspectRatio: '760 / 315' }} />
      </div>

      {orbitMode === 'circular' ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-3.5">
          <ParamSlider
            label="Circular Orbit Altitude Above Mars Surface (Default GS = 400 km; lower it to verify part d!)"
            value={altKm}
            min={150}
            max={2800}
            step={25}
            unit="km"
            precision={0}
            onChange={setAltKm}
          />
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-3.5">
          <ParamSlider
            label="Visual Orbital Eccentricity e (Exaggerated to highlight r_p v_p = r_a v_a and U(r) energy exchange)"
            value={eccVis}
            min={0.05}
            max={0.55}
            step={0.02}
            unit=""
            onChange={setEccVis}
          />
        </div>
      )}
    </div>
  );
};
