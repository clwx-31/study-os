import React, { useEffect, useRef, useState, useCallback } from 'react';
import { SimToolbar, ParamSlider, TelemetryStrip } from './SimControls';
import {
  getSimColors,
  prepHiDPICanvas,
  drawPlotAxes,
  mapPoint,
  PlotBox,
} from './plotUtils';

interface Props {
  isDark: boolean;
}

export const Sim4CartCollision: React.FC<Props> = ({ isDark }) => {
  // Default to exact worksheet sensor readings!
  const [vi, setVi] = useState(0.22);
  const [vfMag, setVfMag] = useState(0.18);
  const [fMax, setFMax] = useState(40);
  const [dtCol, setDtCol] = useState(0.04);
  const [running, setRunning] = useState(true);
  const [speed, setSpeed] = useState(1);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const timeRef = useRef(0.30);

  const t1 = 0.35 - dtCol / 2;
  const t2 = 0.35 + dtCol / 2;
  const vf = -vfMag;
  const aAvg = (vf - vi) / dtCol;
  const impulse = 0.5 * dtCol * fMax; // ∫F(t)dt for triangular pulse
  const mass = impulse / Math.abs(vf - vi);
  const eLost = Math.max(0, 0.5 * mass * (vi * vi - vf * vf));

  const forceAt = useCallback(
    (t: number) => {
      if (t <= t1 || t >= t2) return 0;
      const mid = 0.5 * (t1 + t2);
      return t <= mid
        ? fMax * ((t - t1) / (mid - t1))
        : fMax * ((t2 - t) / (t2 - mid));
    },
    [t1, t2, fMax]
  );

  // Integral of triangular F(t) divided by mass gives exact v(t)
  const velAt = useCallback(
    (t: number) => {
      if (t <= t1) return vi;
      if (t >= t2) return vf;
      const mid = 0.5 * (t1 + t2);
      const half = mid - t1;
      let area = 0;
      if (t <= mid) {
        const u = t - t1;
        area = 0.5 * u * (fMax * (u / half));
      } else {
        const rem = t2 - t;
        area = impulse - 0.5 * rem * (fMax * (rem / half));
      }
      return vi - area / mass;
    },
    [t1, t2, vi, vf, fMax, impulse, mass]
  );

  const reset = useCallback(() => {
    timeRef.current = 0.30;
  }, []);

  useEffect(() => {
    reset();
  }, [vi, vfMag, fMax, dtCol, reset]);

  useEffect(() => {
    let raf = 0;
    let lastTs = performance.now();

    const draw = (ts: number) => {
      const realDt = Math.min(0.04, (ts - lastTs) / 1000);
      lastTs = ts;

      if (running) {
        // Map 0.10 s of real sensor window over ~3.5 seconds visually
        timeRef.current += realDt * speed * 0.028;
        if (timeRef.current > 0.405) timeRef.current = 0.30;
      }
      const tCurr = Math.min(0.40, timeRef.current);

      const canvas = canvasRef.current;
      if (canvas) {
        const W = 760;
        const H = 315;
        const ctx = prepHiDPICanvas(canvas, W, H);
        if (ctx) {
          const c = getSimColors(isDark);
          ctx.fillStyle = c.bg;
          ctx.fillRect(0, 0, W, H);

          // Top track animation strip
          const trackY = 66;
          ctx.strokeStyle = c.axis;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(55, trackY);
          ctx.lineTo(705, trackY);
          ctx.stroke();

          // Motion sensor (left) & Force sensor (right)
          ctx.fillStyle = c.sky;
          ctx.beginPath();
          ctx.roundRect(45, trackY - 36, 36, 34, 5);
          ctx.fill();
          ctx.fillStyle = c.text;
          ctx.font = '600 10.5px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('Motion Sensor', 68, trackY - 42);

          ctx.fillStyle = c.rose;
          ctx.beginPath();
          ctx.roundRect(675, trackY - 36, 36, 34, 5);
          ctx.fill();
          ctx.fillStyle = c.text;
          ctx.fillText('Force Sensor', 688, trackY - 42);

          // Cart position by integrating velAt from 0.30 to tCurr
          let xRel = 0;
          const steps = 60;
          const hStep = (tCurr - 0.30) / steps;
          for (let i = 0; i < steps; i++) {
            xRel += velAt(0.30 + (i + 0.5) * hStep) * hStep;
          }
          // Peak xRel occurs near t = 0.352
          let xPeak = 0;
          for (let i = 0; i < 60; i++) {
            const tt = 0.30 + (i / 60) * 0.055;
            if (velAt(tt) > 0) xPeak += velAt(tt) * (0.055 / 60);
          }
          const cartX = 635 - (xPeak - xRel) * 16500;
          const clampedCartX = Math.max(105, Math.min(640, cartX));

          // Cart body
          ctx.fillStyle = c.indigo;
          ctx.beginPath();
          ctx.roundRect(clampedCartX - 28, trackY - 26, 56, 20, 5);
          ctx.fill();
          // Wheels
          ctx.fillStyle = c.text;
          ctx.beginPath();
          ctx.arc(clampedCartX - 16, trackY - 4, 5, 0, Math.PI * 2);
          ctx.arc(clampedCartX + 16, trackY - 4, 5, 0, Math.PI * 2);
          ctx.fill();

          // Live sensor timestamp pill
          ctx.fillStyle = c.amber;
          ctx.font = '700 11px JetBrains Mono, monospace';
          ctx.fillText(`t = ${tCurr.toFixed(3)} s   v = ${velAt(tCurr).toFixed(2)} m/s   F = ${forceAt(tCurr).toFixed(1)} N`, 380, 22);

          // Bottom Left Plot: v(t) with secant a_avg
          const pV: PlotBox = {
            x: 52,
            y: 118,
            w: 315,
            h: 155,
            xMin: 0.30,
            xMax: 0.40,
            yMin: -0.35,
            yMax: 0.35,
            title: 'Motion Sensor v(t) — Secant Slope = a_avg',
            xLabel: 'Time t (s)',
            yLabel: 'v (m/s)',
          };
          drawPlotAxes(ctx, pV, c);

          // Secant line from t1 to t2
          const [sx1, sy1] = mapPoint(pV, t1, vi);
          const [sx2, sy2] = mapPoint(pV, t2, vf);
          ctx.setLineDash([4, 3]);
          ctx.strokeStyle = c.amber;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(sx1, sy1);
          ctx.lineTo(sx2, sy2);
          ctx.stroke();
          ctx.setLineDash([]);

          // Full v(t) curve (faint) + live traced curve
          ctx.strokeStyle = c.grid;
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let i = 0; i <= 100; i++) {
            const tt = 0.30 + 0.10 * (i / 100);
            const [px, py] = mapPoint(pV, tt, velAt(tt));
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();

          ctx.strokeStyle = c.indigo;
          ctx.lineWidth = 2.8;
          ctx.beginPath();
          for (let i = 0; i <= 100; i++) {
            const tt = 0.30 + (tCurr - 0.30) * (i / 100);
            const [px, py] = mapPoint(pV, tt, velAt(tt));
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();

          const [vcx, vcy] = mapPoint(pV, tCurr, velAt(tCurr));
          ctx.fillStyle = c.amber;
          ctx.beginPath();
          ctx.arc(vcx, vcy, 4.5, 0, Math.PI * 2);
          ctx.fill();

          // Bottom Right Plot: F(t) with LIVE SHADED IMPULSE INTEGRAL ∫F(t)dt
          const pF: PlotBox = {
            x: 425,
            y: 118,
            w: 315,
            h: 155,
            xMin: 0.30,
            xMax: 0.40,
            yMin: 0,
            yMax: Math.max(50, fMax * 1.25),
            title: 'Force Sensor F(t) — Shaded Area = ∫F(t)dt = |Δp|',
            xLabel: 'Time t (s)',
            yLabel: 'F (N)',
          };
          drawPlotAxes(ctx, pF, c);

          // Shaded integral up to tCurr
          const [fxBase0, fyBase] = mapPoint(pF, 0.30, 0);
          ctx.fillStyle = isDark ? 'rgba(52, 211, 153, 0.28)' : 'rgba(16, 185, 129, 0.24)';
          ctx.beginPath();
          ctx.moveTo(fxBase0, fyBase);
          for (let i = 0; i <= 100; i++) {
            const tt = 0.30 + (tCurr - 0.30) * (i / 100);
            const [px, py] = mapPoint(pF, tt, forceAt(tt));
            ctx.lineTo(px, py);
          }
          const [fxNow] = mapPoint(pF, tCurr, 0);
          ctx.lineTo(fxNow, fyBase);
          ctx.closePath();
          ctx.fill();

          // Outline of full F(t) pulse
          ctx.strokeStyle = c.rose;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          for (let i = 0; i <= 100; i++) {
            const tt = 0.30 + 0.10 * (i / 100);
            const [px, py] = mapPoint(pF, tt, forceAt(tt));
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();

          ctx.fillStyle = c.emerald;
          ctx.font = '600 11px JetBrains Mono, monospace';
          ctx.textAlign = 'left';
          ctx.fillText(`∫F dt = ${impulse.toFixed(2)} N·s`, pF.x + 10, pF.y + 20);
        }
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [running, speed, vi, vf, fMax, dtCol, t1, t2, impulse, forceAt, velAt, isDark]);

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
          { label: 'Average Accel a_avg', value: `${aAvg.toFixed(1)} m/s²`, accent: 'amber' },
          { label: 'Impulse |Δp| = ∫F dt', value: `${impulse.toFixed(2)} N·s`, accent: 'emerald' },
          { label: 'Computed Mass m', value: `${mass.toFixed(2)} kg`, accent: 'indigo' },
          { label: 'Energy Lost |ΔK|', value: `${eLost.toFixed(4)} J`, accent: 'rose' },
        ]}
      />
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-950">
        <canvas ref={canvasRef} className="w-full h-auto block" style={{ aspectRatio: '760 / 315' }} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-3.5">
        <ParamSlider label="Incoming v_i" value={vi} min={0.10} max={0.35} step={0.01} unit="m/s" onChange={setVi} />
        <ParamSlider label="Rebound |v_f|" value={vfMag} min={0.05} max={0.30} step={0.01} unit="m/s" onChange={setVfMag} />
        <ParamSlider label="Peak Force F_max" value={fMax} min={15} max={70} step={1} unit="N" precision={0} onChange={setFMax} />
        <ParamSlider label="Pulse Width Δt" value={dtCol} min={0.02} max={0.06} step={0.005} unit="s" precision={3} onChange={setDtCol} />
      </div>
    </div>
  );
};
