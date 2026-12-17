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
  const [mode, setMode] = useState<'pendulum' | 'drag'>('pendulum');
  // Pendulum params (Parts a-c)
  const [m, setM] = useState(0.05); // kg dart
  const [M0, setM0] = useState(0.95); // kg block
  const [ell, setEll] = useState(1.2); // m cord
  const [v0, setV0] = useState(50); // m/s dart speed
  // Fixed-block linear drag params (Part d)
  const [mDrag, setMDrag] = useState(0.2);
  const [v0Drag, setV0Drag] = useState(20);
  const [bDrag, setBDrag] = useState(1.2);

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
  const dragRef = useRef({
    t: 0,
    x: 0,
    v: 20,
    history: [] as { x: number; v: number; t: number }[],
  });

  const V = (m / (m + M0)) * v0;
  const cosMax = Math.max(-1, 1 - (V * V) / (2 * G * ell));
  const thetaMaxRad = Math.acos(cosMax);
  const thetaMaxDeg = (thetaMaxRad * 180) / Math.PI;
  const Tbottom = (m + M0) * G * (3 - 2 * cosMax);
  const Kinitial = 0.5 * m * v0 * v0;
  const Kpost = 0.5 * (m + M0) * V * V;
  const Lstop = (mDrag * v0Drag) / bDrag;

  const reset = useCallback(() => {
    stateRef.current = {
      phase: 'approach',
      t: 0,
      dartX: -1.4,
      theta: 0,
      omega: 0,
      history: [],
    };
    dragRef.current = {
      t: 0,
      x: 0,
      v: v0Drag,
      history: [{ x: 0, v: v0Drag, t: 0 }],
    };
  }, [v0Drag]);

  useEffect(() => {
    reset();
  }, [m, M0, ell, v0, mDrag, v0Drag, bDrag, mode, reset]);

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
      const dt = realDt * speed;

      if (running) {
        if (mode === 'pendulum') {
          const st = stateRef.current;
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
        } else {
          const st = dragRef.current;
          const sub = 6;
          const h = dt / sub;
          const k = bDrag / mDrag;
          for (let i = 0; i < sub; i++) {
            const k1v = -k * st.v;
            const k1x = st.v;
            const k2v = -k * (st.v + 0.5 * h * k1v);
            const k2x = st.v + 0.5 * h * k1v;
            const k3v = -k * (st.v + 0.5 * h * k2v);
            const k3x = st.v + 0.5 * h * k2v;
            const k4v = -k * (st.v + h * k3v);
            const k4x = st.v + h * k3v;
            st.v += (h / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
            st.x += (h / 6) * (k1x + 2 * k2x + 2 * k3x + k4x);
            st.t += h;
          }
          st.history.push({ x: st.x, v: st.v, t: st.t });
          if (st.v < v0Drag * 0.015 || st.t > 5) {
            st.t = 0;
            st.x = 0;
            st.v = v0Drag;
            st.history = [{ x: 0, v: v0Drag, t: 0 }];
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

          if (mode === 'pendulum') {
            const st = stateRef.current;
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
              ctx.fillStyle = c.rose;
              ctx.fillRect(-30, -3, 14, 6);
            }
            ctx.restore();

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
              const Tcurr = (m + M0) * (G * Math.cos(st.theta) + ell * st.omega * st.omega);
              const tLen = Math.min(70, (Tcurr / Math.max(Tbottom, 1)) * 60);
              const ux = (pivX - bobX) / cordPx;
              const uy = (pivY - bobY) / cordPx;
              drawArrow(ctx, bobX, bobY, bobX + ux * tLen, bobY + uy * tLen, c.sky, 2.6, 'T', [5, 0]);
            }

            // Energy comparison bar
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

            // Right plots: θ(t) and T(t)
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
          } else {
            // Part (d): Fixed Wooden Block linear drag F = -bv
            const st = dragRef.current;
            const blockX = 72;
            const blockY = 88;
            const blockW = 240;
            const blockH = 120;
            ctx.fillStyle = isDark ? '#3b281c' : '#fde68a';
            ctx.strokeStyle = c.amber;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(blockX, blockY, blockW, blockH, 8);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = c.text;
            ctx.font = '600 12px Inter, sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText('Part (d): Fixed Block (F = −bv)', blockX + 12, blockY - 10);

            const maxVisL = Math.max(Lstop * 1.15, 0.5);
            const dartPx = blockX + (st.x / maxVisL) * (blockW - 24);
            const stopPx = blockX + (Lstop / maxVisL) * (blockW - 24);

            ctx.setLineDash([4, 4]);
            ctx.strokeStyle = c.emerald;
            ctx.beginPath();
            ctx.moveTo(stopPx, blockY);
            ctx.lineTo(stopPx, blockY + blockH + 22);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = c.emerald;
            ctx.font = '600 11px JetBrains Mono, monospace';
            ctx.fillText(`x_max = mv₀/b = ${Lstop.toFixed(2)} m`, Math.min(stopPx - 30, 165), blockY + blockH + 36);

            ctx.fillStyle = c.bg;
            ctx.fillRect(blockX, blockY + blockH / 2 - 5, Math.max(0, dartPx - blockX), 10);

            ctx.fillStyle = c.rose;
            ctx.beginPath();
            ctx.moveTo(dartPx + 14, blockY + blockH / 2);
            ctx.lineTo(dartPx - 8, blockY + blockH / 2 - 6);
            ctx.lineTo(dartPx - 8, blockY + blockH / 2 + 6);
            ctx.closePath();
            ctx.fill();

            const dragLen = (st.v / Math.max(v0Drag, 1)) * 55;
            drawArrow(ctx, dartPx, blockY + blockH / 2 - 22, dartPx - dragLen, blockY + blockH / 2 - 22, c.sky, 2.4, 'F=−bv', [-38, -6]);

            const pVx: PlotBox = {
              x: 410,
              y: 36,
              w: 325,
              h: 222,
              xMin: 0,
              xMax: maxVisL,
              yMin: 0,
              yMax: v0Drag * 1.15,
              title: 'Speed vs. Depth v(x) — Constant Slope Δv/Δx = −b/m',
              xLabel: 'Penetration Depth x (m)',
              yLabel: 'Speed v (m/s)',
            };
            drawPlotAxes(ctx, pVx, c);

            const [ax0, ay0] = mapPoint(pVx, 0, v0Drag);
            const [ax1, ay1] = mapPoint(pVx, Lstop, 0);
            ctx.setLineDash([5, 4]);
            ctx.strokeStyle = c.grid;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(ax0, ay0);
            ctx.lineTo(ax1, ay1);
            ctx.stroke();
            ctx.setLineDash([]);

            if (st.history.length > 1) {
              ctx.strokeStyle = c.indigo;
              ctx.lineWidth = 3;
              ctx.beginPath();
              st.history.forEach((pt, idx) => {
                const [sx, sy] = mapPoint(pVx, pt.x, pt.v);
                if (idx === 0) ctx.moveTo(sx, sy);
                else ctx.lineTo(sx, sy);
              });
              ctx.stroke();

              const [cx, cy] = mapPoint(pVx, st.x, st.v);
              ctx.fillStyle = c.rose;
              ctx.beginPath();
              ctx.arc(cx, cy, 5, 0, Math.PI * 2);
              ctx.fill();
            }

            ctx.fillStyle = c.emerald;
            ctx.font = '600 11px JetBrains Mono, monospace';
            ctx.fillText(`Slope Δv/Δx = −${(bDrag / mDrag).toFixed(2)} s⁻¹`, pVx.x + 125, pVx.y + 24);
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [running, speed, mode, m, M0, ell, v0, V, Tbottom, thetaMaxDeg, thetaMaxRad, Kinitial, Kpost, mDrag, v0Drag, bDrag, Lstop, isDark]);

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
              type="button"
              onClick={() => setMode('pendulum')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition cursor-pointer ${
                mode === 'pendulum'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Parts (a)–(c): Pendulum
            </button>
            <button
              type="button"
              onClick={() => setMode('drag')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition cursor-pointer ${
                mode === 'drag'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Part (d): Fixed Block F = −bv
            </button>
          </div>
        }
      />

      {mode === 'pendulum' ? (
        <TelemetryStrip
          items={[
            { label: 'Post-Collision Speed v_f', value: `${V.toFixed(2)} m/s`, accent: 'indigo' },
            { label: 'Max Swing Angle θ_max', value: `${thetaMaxDeg.toFixed(1)}°`, accent: 'amber' },
            { label: 'Lowest-Point Tension T', value: `${Tbottom.toFixed(2)} N`, accent: 'sky' },
            { label: 'Rise h = ℓ(1−cos θ)', value: `${(ell * (1 - cosMax)).toFixed(3)} m`, accent: 'emerald' },
          ]}
        />
      ) : (
        <TelemetryStrip
          items={[
            { label: 'Stopping Depth x_max = mv₀/b', value: `${Lstop.toFixed(2)} m`, accent: 'emerald' },
            { label: 'Spatial Slope Δv/Δx = −b/m', value: `${(-bDrag / mDrag).toFixed(2)} s⁻¹`, accent: 'indigo' },
            { label: 'Time Constant τ = m/b', value: `${(mDrag / bDrag).toFixed(3)} s`, accent: 'sky' },
            { label: 'Initial Drag |F₀| = bv₀', value: `${(bDrag * v0Drag).toFixed(1)} N`, accent: 'rose' },
          ]}
        />
      )}

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-950">
        <canvas ref={canvasRef} className="w-full h-auto block" style={{ aspectRatio: '760 / 310' }} />
      </div>

      {mode === 'pendulum' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-3.5">
          <ParamSlider label="Dart Mass m" value={m} min={0.01} max={0.2} step={0.01} unit="kg" onChange={setM} />
          <ParamSlider label="Block Mass M₀" value={M0} min={0.3} max={2.0} step={0.05} unit="kg" onChange={setM0} />
          <ParamSlider label="Cord Length ℓ" value={ell} min={0.6} max={2.2} step={0.1} unit="m" precision={1} onChange={setEll} />
          <ParamSlider label="Dart Speed v₀" value={v0} min={10} max={90} step={1} unit="m/s" precision={0} onChange={setV0} />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-3.5">
          <ParamSlider label="Dart Mass m" value={mDrag} min={0.05} max={1.0} step={0.05} unit="kg" onChange={setMDrag} />
          <ParamSlider label="Entry Speed v₀" value={v0Drag} min={5} max={50} step={1} unit="m/s" precision={0} onChange={setV0Drag} />
          <ParamSlider label="Drag Constant b" value={bDrag} min={0.3} max={4.0} step={0.1} unit="kg/s" precision={1} onChange={setBDrag} />
        </div>
      )}
    </div>
  );
};
