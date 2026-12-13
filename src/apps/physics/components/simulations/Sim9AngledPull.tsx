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

const G = 9.8;

export const Sim9AngledPull: React.FC<Props> = ({ isDark }) => {
  const [m, setM] = useState(2.0);
  const [F1, setF1] = useState(18);
  const [thetaDeg, setThetaDeg] = useState(35);
  const [muK, setMuK] = useState(0.25);
  const [running, setRunning] = useState(true);
  const [speed, setSpeed] = useState(1);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stRef = useRef({ t: 0, x: 0, v: 0, yLift: 0, vy: 0 });

  const theta = (thetaDeg * Math.PI) / 180;
  const mg = m * G;
  const Fy = F1 * Math.sin(theta);
  const Fx = F1 * Math.cos(theta);
  const rawN = mg - Fy;
  const liftedOff = rawN <= 0;
  const N = Math.max(0, rawN);
  const fk = muK * N;
  const a1 = liftedOff ? Fx / m : Math.max(0, (Fx - fk) / m);
  const ayLift = liftedOff ? (Fy - mg) / m : 0;
  const F1Max = mg / Math.sin(theta);
  const aMax = G / Math.tan(theta);

  const reset = useCallback(() => {
    stRef.current = { t: 0, x: 0, v: 0, yLift: 0, vy: 0 };
  }, []);

  useEffect(() => {
    reset();
  }, [m, F1, thetaDeg, muK, reset]);

  useEffect(() => {
    let raf = 0;
    let lastTs = performance.now();

    const draw = (ts: number) => {
      const realDt = Math.min(0.04, (ts - lastTs) / 1000);
      lastTs = ts;
      const st = stRef.current;

      if (running) {
        const dt = realDt * speed;
        st.t += dt;
        st.v = a1 * st.t;
        st.x = 0.5 * a1 * st.t * st.t;
        if (liftedOff) {
          st.vy = ayLift * st.t;
          st.yLift = 0.5 * ayLift * st.t * st.t;
        }
        if (st.t > 3.2) reset();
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

          // Top scene: Rough surface, block with LIVE FBD arrows & liftoff warning
          const floorY = 128;
          ctx.strokeStyle = c.axis;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(28, floorY);
          ctx.lineTo(732, floorY);
          ctx.stroke();

          // Rough surface hatch marks
          ctx.strokeStyle = c.grid;
          ctx.lineWidth = 1.4;
          for (let hx = 36; hx < 728; hx += 18) {
            ctx.beginPath();
            ctx.moveTo(hx, floorY);
            ctx.lineTo(hx - 8, floorY + 9);
            ctx.stroke();
          }

          const bx = Math.min(620, 110 + st.x * 24);
          const by = Math.max(46, floorY - 22 - st.yLift * 28);

          // Block
          ctx.fillStyle = liftedOff ? c.rose : c.indigo;
          ctx.beginPath();
          ctx.roundRect(bx - 24, by - 20, 48, 40, 6);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '700 12px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('m', bx, by + 4);

          // Dynamic FBD vectors scaled to mg
          const vecScale = 46 / Math.max(mg, 5);
          // mg down
          drawArrow(ctx, bx, by + 20, bx, by + 20 + Math.min(54, mg * vecScale), c.rose, 2.5, 'mg', [6, 0]);
          // N up
          if (N > 0.2) {
            drawArrow(ctx, bx, by - 20, bx, by - 20 - Math.min(54, N * vecScale), c.sky, 2.5, 'N', [6, 4]);
          }
          // f_k left
          if (fk > 0.2) {
            drawArrow(ctx, bx - 24, by, bx - 24 - Math.min(65, fk * vecScale), by, c.amber, 2.5, 'f_k', [-22, -6]);
          }
          // F_1 at angle theta
          const fLen = Math.min(82, F1 * vecScale);
          drawArrow(
            ctx,
            bx + 20,
            by - 12,
            bx + 20 + fLen * Math.cos(theta),
            by - 12 - fLen * Math.sin(theta),
            c.emerald,
            2.8,
            'F₁',
            [6, 0]
          );

          // Liftoff alert banner on canvas
          if (liftedOff) {
            ctx.fillStyle = c.rose;
            ctx.font = '700 12px Inter, sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText(
              `LIFTOFF! F₁sinθ (${Fy.toFixed(1)} N) ≥ mg (${mg.toFixed(1)} N) ⇒ N = 0, f_k = 0`,
              36,
              28
            );
          } else {
            ctx.fillStyle = c.subtext;
            ctx.font = '600 11px JetBrains Mono, monospace';
            ctx.textAlign = 'left';
            ctx.fillText(
              `Contact Maintained: N = ${N.toFixed(1)} N   |   Liftoff Threshold F₁,max = ${F1Max.toFixed(1)} N`,
              36,
              28
            );
          }

          // Bottom Left Plot: v(t) = ∫a1 dt = a1 t (Shaded area = x(t))
          const tMax = 3.2;
          const vMax = Math.max(8, a1 * tMax * 1.15);
          const pV: PlotBox = {
            x: 52,
            y: 170,
            w: 312,
            h: 110,
            xMin: 0,
            xMax: tMax,
            yMin: 0,
            yMax: vMax,
            title: 'v(t) = ∫₀ᵗ a₁ dt′ = a₁t (Shaded Area = x)',
            xLabel: 'Time t (s)',
            yLabel: 'v (m/s)',
          };
          drawPlotAxes(ctx, pV, c);

          const [vx0, vy0] = mapPoint(pV, 0, 0);
          const [vxNow, vyNow] = mapPoint(pV, st.t, st.v);
          ctx.fillStyle = isDark ? 'rgba(129, 140, 248, 0.25)' : 'rgba(79, 70, 229, 0.18)';
          ctx.beginPath();
          ctx.moveTo(vx0, vy0);
          ctx.lineTo(vxNow, vyNow);
          ctx.lineTo(vxNow, vy0);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = c.indigo;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(vx0, vy0);
          ctx.lineTo(vxNow, vyNow);
          ctx.stroke();

          // Bottom Right Plot: x(t) = ∫v(t)dt = ½a1 t² with LIVE TANGENT SLOPE = v(t)
          const xMaxPlot = Math.max(12, 0.5 * a1 * tMax * tMax * 1.15);
          const pX: PlotBox = {
            x: 428,
            y: 170,
            w: 308,
            h: 110,
            xMin: 0,
            xMax: tMax,
            yMin: 0,
            yMax: xMaxPlot,
            title: 'x(t) = ∫₀ᵗ v(t′) dt′ = ½a₁t² (Tangent Slope = v)',
            xLabel: 'Time t (s)',
            yLabel: 'x (m)',
          };
          drawPlotAxes(ctx, pX, c);

          ctx.strokeStyle = c.emerald;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          for (let i = 0; i <= 50; i++) {
            const tt = (st.t * i) / 50;
            const [px, py] = mapPoint(pX, tt, 0.5 * a1 * tt * tt);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();

          // Tangent slope at st.t
          if (st.t > 0.1) {
            const dtVis = 0.45;
            const [tx1, ty1] = mapPoint(pX, Math.max(0, st.t - dtVis), Math.max(0, st.x - st.v * dtVis));
            const [tx2, ty2] = mapPoint(pX, Math.min(tMax, st.t + dtVis), Math.min(xMaxPlot, st.x + st.v * dtVis));
            ctx.strokeStyle = c.amber;
            ctx.lineWidth = 1.9;
            ctx.beginPath();
            ctx.moveTo(tx1, ty1);
            ctx.lineTo(tx2, ty2);
            ctx.stroke();
            const [cx, cy] = mapPoint(pX, st.t, st.x);
            ctx.fillStyle = c.amber;
            ctx.beginPath();
            ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [running, speed, m, F1, theta, muK, mg, Fy, N, fk, a1, ayLift, liftedOff, F1Max, reset, isDark]);

  return (
    <div className="space-y-3">
      <SimToolbar
        running={running}
        onToggleRun={() => setRunning((r) => !r)}
        onReset={reset}
        speed={speed}
        onSpeedChange={setSpeed}
      />
      <TelemetryStrip
        items={[
          { label: 'Normal Force N', value: liftedOff ? '0.0 N (LIFTOFF!)' : `${N.toFixed(2)} N`, accent: liftedOff ? 'rose' : 'sky' },
          { label: 'Acceleration a₁', value: `${a1.toFixed(2)} m/s²`, accent: 'indigo' },
          { label: 'Liftoff Force mg/sinθ', value: `${F1Max.toFixed(1)} N`, accent: 'amber' },
          { label: 'Max Contact Accel g cotθ', value: `${aMax.toFixed(2)} m/s²`, accent: 'emerald' },
        ]}
      />
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-950">
        <canvas ref={canvasRef} className="w-full h-auto block" style={{ aspectRatio: '760 / 315' }} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-3.5">
        <ParamSlider label="Block Mass m" value={m} min={0.5} max={5.0} step={0.1} unit="kg" precision={1} onChange={setM} />
        <ParamSlider label="Pull Force F₁" value={F1} min={4} max={55} step={1} unit="N" precision={0} onChange={setF1} />
        <ParamSlider label="Pull Angle θ" value={thetaDeg} min={10} max={70} step={1} unit="°" precision={0} onChange={setThetaDeg} />
        <ParamSlider label="Friction μ_k" value={muK} min={0.05} max={0.6} step={0.05} unit="" onChange={setMuK} />
      </div>
    </div>
  );
};
