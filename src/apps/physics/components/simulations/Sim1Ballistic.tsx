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

export const Sim1Ballistic: React.FC<Props> = ({ isDark }) => {
  const [m, setM] = useState(0.05); // kg dart
  const [M0, setM0] = useState(0.95); // kg block
  const [ell, setEll] = useState(1.2); // m cord
  const [v0, setV0] = useState(50); // m/s dart speed
  const [running, setRunning] = useState(true);
  const [speed, setSpeed] = useState(1);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef({
    phase: 'approach' as 'approach' | 'swing',
    t: 0,
    dartX: -1.4,
    theta: 0,
    omega: 0,
    history: [] as { t: number; thetaDeg: number; T: number }[],
  });

  const V = (m / (m + M0)) * v0;
  const cosMax = Math.max(-1, 1 - (V * V) / (2 * G * ell));
  const thetaMaxRad = Math.acos(cosMax);
  const thetaMaxDeg = (thetaMaxRad * 180) / Math.PI;
  const Tbottom = (m + M0) * G * (3 - 2 * cosMax);
  const Kinitial = 0.5 * m * v0 * v0;
  const Kpost = 0.5 * (m + M0) * V * V;

  const reset = useCallback(() => {
    stateRef.current = {
      phase: 'approach',
      t: 0,
      dartX: -1.4,
      theta: 0,
      omega: 0,
      history: [],
    };
  }, []);

  useEffect(() => {
    reset();
  }, [m, M0, ell, v0, reset]);

  useEffect(() => {
    let raf = 0;
    let lastTs = performance.now();

    const rk4Step = (theta: number, omega: number, dt: number) => {
      const f = (th: number) => -(G / ell) * Math.sin(th);
      const k1t = omega;
      const k1w = f(theta);
      const k2t = omega + 0.5 * dt * k1w;
      const k2w = f(theta + 0.5 * dt * k1t);
      const k3t = omega + 0.5 * dt * k2w;
      const k3w = f(theta + 0.5 * dt * k2t);
      const k4t = omega + dt * k3w;
      const k4w = f(theta + dt * k3t);
      return {
        theta: theta + (dt / 6) * (k1t + 2 * k2t + 2 * k3t + k4t),
        omega: omega + (dt / 6) * (k1w + 2 * k2w + 2 * k3w + k4w),
      };
    };

    const draw = (ts: number) => {
      const realDt = Math.min(0.04, (ts - lastTs) / 1000);
      lastTs = ts;
      const st = stateRef.current;

      if (running) {
        const dt = realDt * speed;
        if (st.phase === 'approach') {
          st.dartX += 2.6 * dt;
          if (st.dartX >= 0) {
            st.phase = 'swing';
            st.t = 0;
            st.theta = 0;
            st.omega = V / ell;
            st.history = [{ t: 0, thetaDeg: 0, T: Tbottom }];
          }
        } else {
          const sub = 6;
          const h = dt / sub;
          for (let i = 0; i < sub; i++) {
            const next = rk4Step(st.theta, st.omega, h);
            st.theta = next.theta;
            st.omega = next.omega;
            st.t += h;
          }
          const Tcurr = (m + M0) * (G * Math.cos(st.theta) + ell * st.omega * st.omega);
          st.history.push({ t: st.t, thetaDeg: (st.theta * 180) / Math.PI, T: Tcurr });
          if (st.t > 6) {
            st.t = 0;
            st.theta = 0;
            st.omega = V / ell;
            st.history = [{ t: 0, thetaDeg: 0, T: Tbottom }];
          }
        }
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const W = 760;
        const H = 310;
        const ctx = prepHiDPICanvas(canvas, W, H);
        if (ctx) {
          const c = getSimColors(isDark);
          ctx.fillStyle = c.bg;
          ctx.fillRect(0, 0, W, H);

          // Left scene: Pendulum
          const pivX = 185;
          const pivY = 36;
          const scale = 145 / Math.max(ell, 0.8);
          const cordPx = ell * scale;
          const bobX = pivX + cordPx * Math.sin(st.theta);
          const bobY = pivY + cordPx * Math.cos(st.theta);

          // Ceiling bar
          ctx.strokeStyle = c.axis;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(pivX - 65, pivY);
          ctx.lineTo(pivX + 65, pivY);
          ctx.stroke();

          // Vertical dashed reference + max angle ghost
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = c.grid;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(pivX, pivY);
          ctx.lineTo(pivX, pivY + cordPx + 20);
          ctx.stroke();

          const maxX = pivX + cordPx * Math.sin(thetaMaxRad);
          const maxY = pivY + cordPx * Math.cos(thetaMaxRad);
          ctx.strokeStyle = c.amber;
          ctx.beginPath();
          ctx.moveTo(pivX, pivY);
          ctx.lineTo(maxX, maxY);
          ctx.stroke();
          ctx.setLineDash([]);

          // Angle arc
          if (thetaMaxRad > 0.05) {
            ctx.strokeStyle = c.amber;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(pivX, pivY, 38, Math.PI / 2 - thetaMaxRad, Math.PI / 2);
            ctx.stroke();
            ctx.fillStyle = c.amber;
            ctx.font = '600 11px JetBrains Mono, monospace';
            ctx.fillText(`θmax=${thetaMaxDeg.toFixed(1)}°`, pivX + 44, pivY + 34);
          }

          // Height rise guide
          ctx.strokeStyle = c.emerald;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(maxX, maxY);
          ctx.lineTo(maxX, pivY + cordPx);
          ctx.stroke();
          ctx.setLineDash([]);

          // Cord
          ctx.strokeStyle = c.text;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(pivX, pivY);
          ctx.lineTo(bobX, bobY);
          ctx.stroke();

          // Block
          ctx.save();
          ctx.translate(bobX, bobY);
          ctx.rotate(-st.theta);
          ctx.fillStyle = c.indigo;
          ctx.beginPath();
          ctx.roundRect(-20, -16, 40, 32, 6);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '700 11px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('M₀', 0, 4);
          if (st.phase === 'swing') {
            // Embedded dart tail
            ctx.fillStyle = c.rose;
            ctx.fillRect(-30, -3, 14, 6);
          }
          ctx.restore();

          // Approaching dart
          if (st.phase === 'approach') {
            const dx = pivX + st.dartX * 105;
            const dy = pivY + cordPx;
            ctx.fillStyle = c.rose;
            ctx.beginPath();
            ctx.moveTo(dx + 14, dy);
            ctx.lineTo(dx - 8, dy - 5);
            ctx.lineTo(dx - 8, dy + 5);
            ctx.closePath();
            ctx.fill();
            drawArrow(ctx, dx + 16, dy - 16, dx + 46, dy - 16, c.rose, 2, `v₀=${v0} m/s`, [4, 3]);
          } else {
            // Live Tension vector along cord toward pivot
            const Tcurr = (m + M0) * (G * Math.cos(st.theta) + ell * st.omega * st.omega);
            const tLen = Math.min(70, (Tcurr / Math.max(Tbottom, 1)) * 60);
            const ux = (pivX - bobX) / cordPx;
            const uy = (pivY - bobY) / cordPx;
            drawArrow(ctx, bobX, bobY, bobX + ux * tLen, bobY + uy * tLen, c.sky, 2.6, 'T', [5, 0]);
          }

          // Energy comparison bar at bottom-left
          const barX = 24;
          const barY = 264;
          const barW = 290;
          ctx.fillStyle = c.subtext;
          ctx.font = '600 10.5px Inter, sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(
            `Collision Energy: K_post / K_dart = ${((Kpost / Kinitial) * 100).toFixed(1)}% (${(100 - (Kpost / Kinitial) * 100).toFixed(1)}% dissipated)`,
            barX,
            barY - 6
          );
          ctx.fillStyle = c.grid;
          ctx.fillRect(barX, barY, barW, 12);
          ctx.fillStyle = c.emerald;
          ctx.fillRect(barX, barY, barW * (Kpost / Kinitial), 12);
          ctx.fillStyle = c.rose;
          ctx.fillRect(barX + barW * (Kpost / Kinitial), barY, barW * (1 - Kpost / Kinitial), 12);
          ctx.font = '10px Inter, sans-serif';
          ctx.fillStyle = c.emerald;
          ctx.fillText('Mechanical K_post', barX, barY + 25);
          ctx.fillStyle = c.rose;
          ctx.fillText('Inelastic Heat Loss', barX + 125, barY + 25);

          // Right side: Two live plots — θ(t) and T(t)
          const pTheta: PlotBox = {
            x: 410,
            y: 32,
            w: 325,
            h: 105,
            xMin: 0,
            xMax: 6,
            yMin: -Math.max(20, thetaMaxDeg * 1.25),
            yMax: Math.max(20, thetaMaxDeg * 1.25),
            title: 'Pendulum Angle θ(t) & Tangent Slope dθ/dt',
            xLabel: 'Time t (s)',
            yLabel: 'θ (deg)',
          };
          drawPlotAxes(ctx, pTheta, c);

          if (st.history.length > 1) {
            ctx.strokeStyle = c.indigo;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            st.history.forEach((pt, idx) => {
              const [sx, sy] = mapPoint(pTheta, pt.t, pt.thetaDeg);
              if (idx === 0) ctx.moveTo(sx, sy);
              else ctx.lineTo(sx, sy);
            });
            ctx.stroke();

            // Live point & tangent slope line
            const last = st.history[st.history.length - 1];
            const [lx, ly] = mapPoint(pTheta, last.t, last.thetaDeg);
            const omegaDeg = (st.omega * 180) / Math.PI;
            const dtVis = 0.4;
            const [tx1, ty1] = mapPoint(pTheta, Math.max(0, last.t - dtVis), last.thetaDeg - omegaDeg * dtVis);
            const [tx2, ty2] = mapPoint(pTheta, Math.min(6, last.t + dtVis), last.thetaDeg + omegaDeg * dtVis);
            ctx.strokeStyle = c.amber;
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(tx1, ty1);
            ctx.lineTo(tx2, ty2);
            ctx.stroke();

            ctx.fillStyle = c.amber;
            ctx.beginPath();
            ctx.arc(lx, ly, 4, 0, Math.PI * 2);
            ctx.fill();
          }

          const pT: PlotBox = {
            x: 410,
            y: 178,
            w: 325,
            h: 98,
            xMin: 0,
            xMax: 6,
            yMin: 0,
            yMax: Math.max(15, Tbottom * 1.25),
            title: 'Cord Tension T(t) — Peaks at Lowest Point',
            xLabel: 'Time t (s)',
            yLabel: 'T (N)',
          };
          drawPlotAxes(ctx, pT, c);

          // Reference T_bottom dashed line
          const [, yTmax] = mapPoint(pT, 0, Tbottom);
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = c.rose;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(pT.x, yTmax);
          ctx.lineTo(pT.x + pT.w, yTmax);
          ctx.stroke();
          ctx.setLineDash([]);

          if (st.history.length > 1) {
            ctx.strokeStyle = c.sky;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            st.history.forEach((pt, idx) => {
              const [sx, sy] = mapPoint(pT, pt.t, pt.T);
              if (idx === 0) ctx.moveTo(sx, sy);
              else ctx.lineTo(sx, sy);
            });
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [running, speed, m, M0, ell, v0, V, Tbottom, thetaMaxDeg, thetaMaxRad, Kinitial, Kpost, isDark]);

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
          { label: 'Post-Collision Speed V', value: `${V.toFixed(2)} m/s`, accent: 'indigo' },
          { label: 'Max Swing Angle θ_max', value: `${thetaMaxDeg.toFixed(1)}°`, accent: 'amber' },
          { label: 'Lowest-Point Tension T', value: `${Tbottom.toFixed(2)} N`, accent: 'sky' },
          { label: 'Rise y_f = ℓ(1−cos θ)', value: `${(ell * (1 - cosMax)).toFixed(3)} m`, accent: 'emerald' },
        ]}
      />
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-950">
        <canvas ref={canvasRef} className="w-full h-auto block" style={{ aspectRatio: '760 / 310' }} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-3.5">
        <ParamSlider label="Dart Mass m" value={m} min={0.01} max={0.2} step={0.01} unit="kg" onChange={setM} />
        <ParamSlider label="Block Mass M₀" value={M0} min={0.3} max={2.0} step={0.05} unit="kg" onChange={setM0} />
        <ParamSlider label="Cord Length ℓ" value={ell} min={0.6} max={2.2} step={0.1} unit="m" precision={1} onChange={setEll} />
        <ParamSlider label="Dart Speed v₀" value={v0} min={10} max={90} step={1} unit="m/s" precision={0} onChange={setV0} />
      </div>
    </div>
  );
};
