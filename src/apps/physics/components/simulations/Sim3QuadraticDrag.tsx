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

export const Sim3QuadraticDrag: React.FC<Props> = ({ isDark }) => {
  const [m, setM] = useState(0.5);
  const [b, setB] = useState(0.025);
  const [h, setH] = useState(120);
  const [running, setRunning] = useState(true);
  const [speed, setSpeed] = useState(1);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef({
    t: 0,
    y: 0,
    v: 0,
    a: G,
    history: [{ t: 0, v: 0, a: G }],
  });

  const vt = Math.sqrt((m * G) / b);
  const Wg = m * G * h;
  const Kterm = 0.5 * m * vt * vt;
  const Ediss = Math.max(0, Wg - Kterm);

  const reset = useCallback(() => {
    stateRef.current = { t: 0, y: 0, v: 0, a: G, history: [{ t: 0, v: 0, a: G }] };
  }, []);

  useEffect(() => {
    reset();
  }, [m, b, h, reset]);

  useEffect(() => {
    let raf = 0;
    let lastTs = performance.now();

    const draw = (ts: number) => {
      const realDt = Math.min(0.04, (ts - lastTs) / 1000);
      lastTs = ts;
      const st = stateRef.current;

      if (running) {
        const dt = realDt * speed;
        const sub = 6;
        const step = dt / sub;
        const acc = (vel: number) => G - (b / m) * vel * vel;
        for (let i = 0; i < sub; i++) {
          if (st.y < h) {
            const k1v = acc(st.v);
            const k1y = st.v;
            const k2v = acc(st.v + 0.5 * step * k1v);
            const k2y = st.v + 0.5 * step * k1v;
            const k3v = acc(st.v + 0.5 * step * k2v);
            const k3y = st.v + 0.5 * step * k2v;
            const k4v = acc(st.v + step * k3v);
            const k4y = st.v + step * k3v;
            st.v += (step / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
            st.y += (step / 6) * (k1y + 2 * k2y + 2 * k3y + k4y);
            st.a = acc(st.v);
            st.t += step;
          }
        }
        st.history.push({ t: st.t, v: st.v, a: st.a });
        if (st.y >= h) {
          // Pause briefly then auto-loop after reaching bottom
          if (st.t > (h / vt) + 2.5) reset();
          else st.t += dt;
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

          // Left scene: Cliff & falling ball with LIVE FBD arrows
          const topY = 38;
          const botY = 270;
          const ballX = 140;
          const ballY = topY + Math.min(1, st.y / h) * (botY - topY);

          // Cliff edge
          ctx.fillStyle = isDark ? '#1e293b' : '#cbd5e1';
          ctx.fillRect(18, topY, 72, botY - topY);
          // Ground
          ctx.fillStyle = isDark ? '#334155' : '#94a3b8';
          ctx.fillRect(18, botY, 260, 12);

          // Height indicator
          ctx.fillStyle = c.subtext;
          ctx.font = '600 11px JetBrains Mono, monospace';
          ctx.fillText(`h = ${h} m`, 26, topY + 20);
          ctx.fillText(`y = ${Math.min(h, st.y).toFixed(1)} m`, 26, topY + 38);

          // Ball
          ctx.fillStyle = c.indigo;
          ctx.beginPath();
          ctx.arc(ballX, ballY, 10, 0, Math.PI * 2);
          ctx.fill();

          // Live FBD arrows: mg (down, fixed length 55px) and bv^2 (up, proportional)
          const mgLen = 56;
          const dragFrac = Math.min(1, (b * st.v * st.v) / (m * G));
          const fdLen = dragFrac * mgLen;
          drawArrow(ctx, ballX, ballY + 10, ballX, ballY + 10 + mgLen, c.rose, 2.8, 'mg', [8, 0]);
          if (fdLen > 3) {
            drawArrow(ctx, ballX, ballY - 10, ballX, ballY - 10 - fdLen, c.sky, 2.8, 'bv²', [8, 4]);
          }

          // Live energy stacked bar at middle-left
          const ex = 235;
          const ey = 54;
          const eh = 190;
          const currK = 0.5 * m * st.v * st.v;
          const currWg = m * G * Math.min(h, st.y);
          const currDiss = Math.max(0, currWg - currK);
          const totE = m * G * h;
          const hU = ((totE - currWg) / totE) * eh;
          const hK = (currK / totE) * eh;
          const hD = (currDiss / totE) * eh;

          ctx.fillStyle = c.panelBg;
          ctx.strokeStyle = c.grid;
          ctx.fillRect(ex, ey, 34, eh);
          ctx.strokeRect(ex, ey, 34, eh);
          ctx.fillStyle = c.indigo;
          ctx.fillRect(ex, ey + eh - hU, 34, hU);
          ctx.fillStyle = c.emerald;
          ctx.fillRect(ex, ey + eh - hU - hK, 34, hK);
          ctx.fillStyle = c.rose;
          ctx.fillRect(ex, ey + eh - hU - hK - hD, 34, hD);

          ctx.font = '600 10px Inter, sans-serif';
          ctx.fillStyle = c.subtext;
          ctx.fillText('Energy', ex - 2, ey - 8);
          ctx.fillStyle = c.rose;
          ctx.fillText('Diss', ex + 40, ey + 14);
          ctx.fillStyle = c.emerald;
          ctx.fillText('K', ex + 40, ey + 30);
          ctx.fillStyle = c.indigo;
          ctx.fillText('U_g', ex + 40, ey + 46);

          // Right plots: v(t) with asymptote v_t + tangent slope, and a(t)
          const tMax = Math.max(6, Math.ceil((h / vt) * 1.4));
          const pV: PlotBox = {
            x: 380,
            y: 32,
            w: 355,
            h: 105,
            xMin: 0,
            xMax: tMax,
            yMin: 0,
            yMax: vt * 1.2,
            title: 'Speed v(t) → Asymptote v_t (Tangent Slope = dv/dt = a)',
            xLabel: 'Time t (s)',
            yLabel: 'v (m/s)',
          };
          drawPlotAxes(ctx, pV, c);

          // Asymptote line v_t
          const [, yVt] = mapPoint(pV, 0, vt);
          ctx.setLineDash([5, 4]);
          ctx.strokeStyle = c.amber;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(pV.x, yVt);
          ctx.lineTo(pV.x + pV.w, yVt);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = c.amber;
          ctx.font = '600 10px JetBrains Mono, monospace';
          ctx.fillText(`v_t = ${vt.toFixed(1)} m/s`, pV.x + pV.w - 88, yVt - 4);

          if (st.history.length > 1) {
            // Shaded displacement integral ∫v dt
            ctx.fillStyle = isDark ? 'rgba(129, 140, 248, 0.14)' : 'rgba(79, 70, 229, 0.1)';
            ctx.beginPath();
            const [s0x, s0y] = mapPoint(pV, 0, 0);
            ctx.moveTo(s0x, s0y);
            st.history.forEach((pt) => {
              const [sx, sy] = mapPoint(pV, Math.min(tMax, pt.t), pt.v);
              ctx.lineTo(sx, sy);
            });
            const last = st.history[st.history.length - 1];
            const [slx] = mapPoint(pV, Math.min(tMax, last.t), 0);
            ctx.lineTo(slx, s0y);
            ctx.closePath();
            ctx.fill();

            ctx.strokeStyle = c.indigo;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            st.history.forEach((pt, idx) => {
              const [sx, sy] = mapPoint(pV, Math.min(tMax, pt.t), pt.v);
              if (idx === 0) ctx.moveTo(sx, sy);
              else ctx.lineTo(sx, sy);
            });
            ctx.stroke();

            // Live tangent slope line
            const tNow = Math.min(tMax, last.t);
            const dtVis = tMax * 0.08;
            const [tx1, ty1] = mapPoint(pV, Math.max(0, tNow - dtVis), Math.max(0, last.v - last.a * dtVis));
            const [tx2, ty2] = mapPoint(pV, Math.min(tMax, tNow + dtVis), Math.min(vt * 1.2, last.v + last.a * dtVis));
            ctx.strokeStyle = c.emerald;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(tx1, ty1);
            ctx.lineTo(tx2, ty2);
            ctx.stroke();
          }

          const pA: PlotBox = {
            x: 380,
            y: 178,
            w: 355,
            h: 98,
            xMin: 0,
            xMax: tMax,
            yMin: 0,
            yMax: 11,
            title: 'Acceleration a(t) = g − (b/m)v² (Decreases to 0)',
            xLabel: 'Time t (s)',
            yLabel: 'a (m/s²)',
          };
          drawPlotAxes(ctx, pA, c);
          if (st.history.length > 1) {
            ctx.strokeStyle = c.rose;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            st.history.forEach((pt, idx) => {
              const [sx, sy] = mapPoint(pA, Math.min(tMax, pt.t), pt.a);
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
  }, [running, speed, m, b, h, vt, reset, isDark]);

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
          { label: 'Terminal Speed v_t = √(mg/b)', value: `${vt.toFixed(2)} m/s`, accent: 'amber' },
          { label: 'Gravitational Work mgh', value: `${Wg.toFixed(1)} J`, accent: 'indigo' },
          { label: 'Terminal K = m²g/(2b)', value: `${Kterm.toFixed(1)} J`, accent: 'emerald' },
          { label: 'Energy Dissipated E_diss', value: `${Ediss.toFixed(1)} J`, accent: 'rose' },
        ]}
      />
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-950">
        <canvas ref={canvasRef} className="w-full h-auto block" style={{ aspectRatio: '760 / 310' }} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-3.5">
        <ParamSlider label="Ball Mass m" value={m} min={0.1} max={2.0} step={0.05} unit="kg" onChange={setM} />
        <ParamSlider label="Drag Coefficient b" value={b} min={0.005} max={0.1} step={0.005} unit="kg/m" precision={3} onChange={setB} />
        <ParamSlider label="Drop Height h" value={h} min={40} max={250} step={10} unit="m" precision={0} onChange={setH} />
      </div>
    </div>
  );
};
