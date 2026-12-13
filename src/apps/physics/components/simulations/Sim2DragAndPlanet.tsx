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

export const Sim2DragAndPlanet: React.FC<Props> = ({ isDark }) => {
  const [mode, setMode] = useState<'drag' | 'planet'>('drag');
  // Drag params
  const [m, setM] = useState(0.2);
  const [v0, setV0] = useState(20);
  const [b, setB] = useState(1.2);
  // Planet params
  const [probeRatio, setProbeRatio] = useState(0.6); // r/R for interactive probe
  const [running, setRunning] = useState(true);
  const [speed, setSpeed] = useState(1);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dragRef = useRef({ t: 0, x: 0, v: 20, history: [] as { x: number; v: number; t: number }[] });
  const planetRef = useRef({ t: 0, r: 1.0, vr: 0 }); // normalized R = 1, omega = 1.6 rad/s

  const Lstop = (m * v0) / b;

  const reset = useCallback(() => {
    dragRef.current = { t: 0, x: 0, v: v0, history: [{ x: 0, v: v0, t: 0 }] };
    planetRef.current = { t: 0, r: 1.0, vr: 0 };
  }, [v0]);

  useEffect(() => {
    reset();
  }, [m, v0, b, mode, reset]);

  useEffect(() => {
    let raf = 0;
    let lastTs = performance.now();

    const draw = (ts: number) => {
      const realDt = Math.min(0.04, (ts - lastTs) / 1000);
      lastTs = ts;
      const dt = realDt * speed;

      if (running) {
        if (mode === 'drag') {
          const st = dragRef.current;
          // RK4 for dv/dt = -(b/m)v, dx/dt = v
          const sub = 6;
          const h = dt / sub;
          const k = b / m;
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
          if (st.v < v0 * 0.015 || st.t > 5) {
            st.t = 0;
            st.x = 0;
            st.v = v0;
            st.history = [{ x: 0, v: v0, t: 0 }];
          }
        } else {
          // Planet tunnel SHM inside r < R: d²r/dt² = -omega² r
          const pst = planetRef.current;
          const omega = 1.6;
          const sub = 6;
          const h = dt / sub;
          for (let i = 0; i < sub; i++) {
            const k1r = pst.vr;
            const k1v = -omega * omega * pst.r;
            const k2r = pst.vr + 0.5 * h * k1v;
            const k2v = -omega * omega * (pst.r + 0.5 * h * k1r);
            const k3r = pst.vr + 0.5 * h * k2v;
            const k3v = -omega * omega * (pst.r + 0.5 * h * k2r);
            const k4r = pst.vr + h * k3v;
            const k4v = -omega * omega * (pst.r + h * k3r);
            pst.r += (h / 6) * (k1r + 2 * k2r + 2 * k3r + k4r);
            pst.vr += (h / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
            pst.t += h;
          }
        }
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const W = 760;
        const H = 300;
        const ctx = prepHiDPICanvas(canvas, W, H);
        if (ctx) {
          const c = getSimColors(isDark);
          ctx.fillStyle = c.bg;
          ctx.fillRect(0, 0, W, H);

          if (mode === 'drag') {
            const st = dragRef.current;
            // Fixed wooden block scene on left
            const blockX = 72;
            const blockY = 85;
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
            ctx.fillText('Fixed Wooden Block (F = −bv)', blockX + 12, blockY - 10);

            const maxVisL = Math.max(Lstop * 1.15, 0.5);
            const dartPx = blockX + (st.x / maxVisL) * (blockW - 24);
            const stopPx = blockX + (Lstop / maxVisL) * (blockW - 24);

            // Stopping depth marker L
            ctx.setLineDash([4, 4]);
            ctx.strokeStyle = c.emerald;
            ctx.beginPath();
            ctx.moveTo(stopPx, blockY);
            ctx.lineTo(stopPx, blockY + blockH + 22);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = c.emerald;
            ctx.font = '600 11px JetBrains Mono, monospace';
            ctx.fillText(`L = mv₀/b = ${Lstop.toFixed(2)} m`, Math.min(stopPx - 30, 175), blockY + blockH + 36);

            // Carved channel
            ctx.fillStyle = c.bg;
            ctx.fillRect(blockX, blockY + blockH / 2 - 5, Math.max(0, dartPx - blockX), 10);

            // Dart
            ctx.fillStyle = c.rose;
            ctx.beginPath();
            ctx.moveTo(dartPx + 14, blockY + blockH / 2);
            ctx.lineTo(dartPx - 8, blockY + blockH / 2 - 6);
            ctx.lineTo(dartPx - 8, blockY + blockH / 2 + 6);
            ctx.closePath();
            ctx.fill();

            // Drag force vector opposing motion
            const dragLen = (st.v / Math.max(v0, 1)) * 55;
            drawArrow(ctx, dartPx, blockY + blockH / 2 - 22, dartPx - dragLen, blockY + blockH / 2 - 22, c.sky, 2.4, 'F=−bv', [-38, -6]);

            // Right plot: v(x) linear graph! (dv/dx = -b/m)
            const pVx: PlotBox = {
              x: 410,
              y: 36,
              w: 325,
              h: 215,
              xMin: 0,
              xMax: maxVisL,
              yMin: 0,
              yMax: v0 * 1.15,
              title: 'Phase Space v(x) — Constant Slope dv/dx = −b/m',
              xLabel: 'Penetration Depth x (m)',
              yLabel: 'Speed v (m/s)',
            };
            drawPlotAxes(ctx, pVx, c);

            // Exact analytical line v(x) = v0 - (b/m)x
            const [ax0, ay0] = mapPoint(pVx, 0, v0);
            const [ax1, ay1] = mapPoint(pVx, Lstop, 0);
            ctx.setLineDash([5, 4]);
            ctx.strokeStyle = c.grid;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(ax0, ay0);
            ctx.lineTo(ax1, ay1);
            ctx.stroke();
            ctx.setLineDash([]);

            // Shaded integral area & traced RK4 curve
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
            ctx.fillText(`Slope dv/dx = −${(b / m).toFixed(2)} s⁻¹`, pVx.x + 125, pVx.y + 24);
          } else {
            // Planet tunnel mode
            const pst = planetRef.current;
            const cx = 170;
            const cy = 152;
            const Rpx = 96;

            // Planet sphere
            ctx.fillStyle = isDark ? 'rgba(99, 102, 241, 0.16)' : 'rgba(99, 102, 241, 0.12)';
            ctx.strokeStyle = c.indigo;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.arc(cx, cy, Rpx, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Enclosed mass sphere highlight for probeRatio <= 1
            const encR = Math.min(1, probeRatio) * Rpx;
            ctx.fillStyle = isDark ? 'rgba(52, 211, 153, 0.25)' : 'rgba(16, 185, 129, 0.22)';
            ctx.strokeStyle = c.emerald;
            ctx.lineWidth = 1.5;
            ctx.setLineDash([4, 3]);
            ctx.beginPath();
            ctx.arc(cx, cy, encR, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.setLineDash([]);

            // Diametric tunnel
            ctx.fillStyle = c.bg;
            ctx.fillRect(cx - Rpx - 2, cy - 8, 2 * Rpx + 4, 16);
            ctx.strokeStyle = c.axis;
            ctx.lineWidth = 1.2;
            ctx.strokeRect(cx - Rpx, cy - 8, 2 * Rpx, 16);

            // Animated SHM ball inside tunnel
            const bx = cx + pst.r * Rpx;
            ctx.fillStyle = c.amber;
            ctx.beginPath();
            ctx.arc(bx, cy, 6.5, 0, Math.PI * 2);
            ctx.fill();
            drawArrow(ctx, bx, cy - 16, bx - pst.r * 42, cy - 16, c.rose, 2.2, 'F=−Cr', [-18, -6]);

            ctx.fillStyle = c.subtext;
            ctx.font = '600 11px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('Uniform Planet (Radius R, Density ρ)', cx, 272);
            ctx.fillStyle = c.emerald;
            ctx.fillText(`Enclosed Mass M_enc(r) = ${(Math.min(1, probeRatio) ** 3 * 100).toFixed(1)}% of M`, cx, 288);

            // Right plot: F(r) vs r from 0 to 5R
            const pFr: PlotBox = {
              x: 395,
              y: 36,
              w: 340,
              h: 215,
              xMin: 0,
              xMax: 5,
              yMin: -1.15,
              yMax: 0.15,
              title: 'Gravitational Force F(r) / F_R from 0 to 5R',
              xLabel: 'Distance r / R',
              yLabel: 'F(r) / F_R',
            };
            drawPlotAxes(ctx, pFr, c);

            // Shaded interior zone 0..R
            const [x0, yTop] = mapPoint(pFr, 0, 0.15);
            const [xR, yBot] = mapPoint(pFr, 1, -1.15);
            ctx.fillStyle = isDark ? 'rgba(99, 102, 241, 0.12)' : 'rgba(99, 102, 241, 0.08)';
            ctx.fillRect(x0, yTop, xR - x0, yBot - yTop);

            // Plot exact piecewise curve
            ctx.strokeStyle = c.indigo;
            ctx.lineWidth = 2.8;
            ctx.beginPath();
            for (let i = 0; i <= 120; i++) {
              const rr = (5 * i) / 120;
              const ff = rr <= 1 ? -rr : -1 / (rr * rr);
              const [sx, sy] = mapPoint(pFr, rr, ff);
              if (i === 0) ctx.moveTo(sx, sy);
              else ctx.lineTo(sx, sy);
            }
            ctx.stroke();

            // Key points R..5R
            [1, 2, 3, 4, 5].forEach((n) => {
              const ff = -1 / (n * n);
              const [sx, sy] = mapPoint(pFr, n, ff);
              ctx.fillStyle = c.subtext;
              ctx.beginPath();
              ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
              ctx.fill();
            });

            // Interactive probe marker
            const probeF = probeRatio <= 1 ? -probeRatio : -1 / (probeRatio * probeRatio);
            const [px, py] = mapPoint(pFr, probeRatio, probeF);
            ctx.fillStyle = c.amber;
            ctx.beginPath();
            ctx.arc(px, py, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = c.amber;
            ctx.font = '600 11px JetBrains Mono, monospace';
            ctx.textAlign = 'left';
            ctx.fillText(`r=${probeRatio.toFixed(2)}R, F=${probeF.toFixed(3)}F_R`, Math.min(px + 8, pFr.x + pFr.w - 150), Math.max(py - 8, pFr.y + 18));
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [running, speed, mode, m, v0, b, Lstop, probeRatio, isDark]);

  const probeF = probeRatio <= 1 ? -probeRatio : -1 / (probeRatio * probeRatio);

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
              onClick={() => setMode('drag')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition cursor-pointer ${
                mode === 'drag'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Mech 1(d): F = −bv
            </button>
            <button
              onClick={() => setMode('planet')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition cursor-pointer ${
                mode === 'planet'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Mech 2: Planet Tunnel
            </button>
          </div>
        }
      />

      {mode === 'drag' ? (
        <TelemetryStrip
          items={[
            { label: 'Stopping Depth L = mv₀/b', value: `${Lstop.toFixed(2)} m`, accent: 'emerald' },
            { label: 'Spatial Slope dv/dx = −b/m', value: `${(-b / m).toFixed(2)} s⁻¹`, accent: 'indigo' },
            { label: 'Time Constant τ = m/b', value: `${(m / b).toFixed(3)} s`, accent: 'sky' },
            { label: 'Initial Drag |F₀| = bv₀', value: `${(b * v0).toFixed(1)} N`, accent: 'rose' },
          ]}
        />
      ) : (
        <TelemetryStrip
          items={[
            { label: 'Probe Radius r', value: `${probeRatio.toFixed(2)} R`, accent: 'indigo' },
            { label: 'Force F(r) / F_R', value: `${probeF.toFixed(3)} F_R`, accent: 'amber' },
            { label: 'Enclosed Mass M_enc / M', value: `${(Math.min(1, probeRatio) ** 3 * 100).toFixed(1)}%`, accent: 'emerald' },
            { label: 'Regime', value: probeRatio <= 1 ? 'Linear (−Cr)' : 'Inverse-Sq (−1/r²)', accent: 'sky' },
          ]}
        />
      )}

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-950">
        <canvas ref={canvasRef} className="w-full h-auto block" style={{ aspectRatio: '760 / 300' }} />
      </div>

      {mode === 'drag' ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-3.5">
          <ParamSlider label="Dart Mass m" value={m} min={0.05} max={1.0} step={0.05} unit="kg" onChange={setM} />
          <ParamSlider label="Entry Speed v₀" value={v0} min={5} max={50} step={1} unit="m/s" precision={0} onChange={setV0} />
          <ParamSlider label="Drag Constant b" value={b} min={0.3} max={4.0} step={0.1} unit="kg/s" precision={1} onChange={setB} />
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-3.5">
          <ParamSlider
            label="Interactive Radial Probe Position r (0 to 5R)"
            value={probeRatio}
            min={0}
            max={5}
            step={0.05}
            unit="R"
            onChange={setProbeRatio}
          />
        </div>
      )}
    </div>
  );
};
