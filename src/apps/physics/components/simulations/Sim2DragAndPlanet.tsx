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
  const [probeRatio, setProbeRatio] = useState(0.6); // r/R for interactive probe
  const [running, setRunning] = useState(true);
  const [speed, setSpeed] = useState(1);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const planetRef = useRef({ t: 0, r: 1.0, vr: 0 }); // normalized R = 1, omega = 1.6 rad/s

  const reset = useCallback(() => {
    planetRef.current = { t: 0, r: 1.0, vr: 0 };
  }, []);

  useEffect(() => {
    let raf = 0;
    let lastTs = performance.now();

    const draw = (ts: number) => {
      const realDt = Math.min(0.04, (ts - lastTs) / 1000);
      lastTs = ts;
      const dt = realDt * speed;

      if (running) {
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

      const canvas = canvasRef.current;
      if (canvas) {
        const W = 760;
        const H = 300;
        const ctx = prepHiDPICanvas(canvas, W, H);
        if (ctx) {
          const c = getSimColors(isDark);
          ctx.fillStyle = c.bg;
          ctx.fillRect(0, 0, W, H);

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
          ctx.fillText(
            `r=${probeRatio.toFixed(2)}R, F=${probeF.toFixed(3)}F_R`,
            Math.min(px + 8, pFr.x + pFr.w - 150),
            Math.max(py - 8, pFr.y + 18)
          );
        }
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [running, speed, probeRatio, isDark]);

  const probeF = probeRatio <= 1 ? -probeRatio : -1 / (probeRatio * probeRatio);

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
          { label: 'Probe Radius r', value: `${probeRatio.toFixed(2)} R`, accent: 'indigo' },
          { label: 'Force F(r) / F_R', value: `${probeF.toFixed(3)} F_R`, accent: 'amber' },
          { label: 'Enclosed Mass M_enc / M', value: `${(Math.min(1, probeRatio) ** 3 * 100).toFixed(1)}%`, accent: 'emerald' },
          { label: 'Regime', value: probeRatio <= 1 ? 'Linear (−Cr)' : 'Inverse-Sq (−1/r²)', accent: 'sky' },
        ]}
      />

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-950">
        <canvas ref={canvasRef} className="w-full h-auto block" style={{ aspectRatio: '760 / 300' }} />
      </div>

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
    </div>
  );
};
