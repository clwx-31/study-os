import React, { useEffect, useRef, useState, useCallback } from 'react';
import { SimToolbar, ParamSlider, TelemetryStrip } from './SimControls';
import {
  getSimColors,
  prepHiDPICanvas,
  drawSpring,
  drawPlotAxes,
  mapPoint,
  PlotBox,
} from './plotUtils';

interface Props {
  isDark: boolean;
}

const LAB_POINTS = [
  { x: 0.05, F: 4 },
  { x: 0.10, F: 17 },
  { x: 0.15, F: 38 },
  { x: 0.20, F: 68 },
  { x: 0.25, F: 106 },
];

export const Sim7NonlinearSpring: React.FC<Props> = ({ isDark }) => {
  const [A, setA] = useState(1700); // N/m^2
  const [m, setM] = useState(0.5); // kg
  const [v0, setV0] = useState(1.51); // m/s (exact worksheet value for x_max = 0.10 m)
  const [running, setRunning] = useState(true);
  const [speed, setSpeed] = useState(1);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stRef = useRef({
    phase: 'approach' as 'approach' | 'compress',
    xCart: -0.14, // negative = approaching spring from left; positive = compression x >= 0
    v: 1.51,
  });

  const K0 = 0.5 * m * v0 * v0;
  // W = (1/3) A x_max^3 = K0 => x_max = (3 K0 / A)^(1/3)
  const xMax = Math.cbrt((3 * K0) / A);
  const workAtMax = (A / 3) * xMax ** 3;

  const reset = useCallback(() => {
    stRef.current = { phase: 'approach', xCart: -0.14, v: v0 };
  }, [v0]);

  useEffect(() => {
    reset();
  }, [A, m, v0, reset]);

  useEffect(() => {
    let raf = 0;
    let lastTs = performance.now();

    const draw = (ts: number) => {
      const realDt = Math.min(0.04, (ts - lastTs) / 1000);
      lastTs = ts;
      const st = stRef.current;

      if (running) {
        // Slow down visually by 0.28x because real spring compression takes ~0.12 s
        const dt = realDt * speed * 0.28;
        const sub = 10;
        const h = dt / sub;
        for (let i = 0; i < sub; i++) {
          if (st.phase === 'approach') {
            st.xCart += st.v * h;
            if (st.xCart >= 0) {
              st.xCart = 0;
              st.phase = 'compress';
            }
          } else {
            // RK4 for nonlinear spring: m d²x/dt² = -A x^2 (for x >= 0)
            const acc = (xc: number) => -(A / m) * Math.max(0, xc) * Math.max(0, xc);
            const k1x = st.v;
            const k1v = acc(st.xCart);
            const k2x = st.v + 0.5 * h * k1v;
            const k2v = acc(st.xCart + 0.5 * h * k1x);
            const k3x = st.v + 0.5 * h * k2v;
            const k3v = acc(st.xCart + 0.5 * h * k2x);
            const k4x = st.v + h * k3v;
            const k4v = acc(st.xCart + h * k3x);
            st.xCart += (h / 6) * (k1x + 2 * k2x + 2 * k3x + k4x);
            st.v += (h / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
            if (st.xCart < -0.14 && st.v < 0) {
              reset();
              break;
            }
            if (st.xCart < 0 && st.v < 0) {
              // Released from spring, coast left briefly
              st.xCart += st.v * h;
            }
          }
        }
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

          // Top scene: Cart colliding with horizontal nonlinear spring fixed to right wall
          const floorY = 92;
          const wallX = 695;
          const eqX = 435;
          const comp = Math.max(0, st.xCart);
          const scalePx = 1100;
          const cartFrontX = Math.min(wallX - 24, eqX + st.xCart * scalePx);
          const springLeftX = Math.max(eqX, cartFrontX);

          ctx.strokeStyle = c.axis;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(45, floorY);
          ctx.lineTo(wallX, floorY);
          ctx.stroke();

          // Wall
          ctx.fillStyle = isDark ? '#334155' : '#94a3b8';
          ctx.fillRect(wallX, floorY - 62, 14, 62);

          // Equilibrium line
          ctx.setLineDash([4, 3]);
          ctx.strokeStyle = c.amber;
          ctx.beginPath();
          ctx.moveTo(eqX, floorY - 58);
          ctx.lineTo(eqX, floorY + 12);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = c.amber;
          ctx.font = '600 10px JetBrains Mono, monospace';
          ctx.fillText('x = 0', eqX - 14, floorY + 24);

          // Spring
          drawSpring(ctx, springLeftX, floorY - 22, wallX, floorY - 22, 10, 11, c.emerald, 2.5);

          // Cart
          ctx.fillStyle = c.indigo;
          ctx.beginPath();
          ctx.roundRect(cartFrontX - 58, floorY - 38, 58, 30, 6);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '700 11px Inter, sans-serif';
          ctx.fillText(`${m.toFixed(2)} kg`, cartFrontX - 48, floorY - 19);
          ctx.fillStyle = c.text;
          ctx.beginPath();
          ctx.arc(cartFrontX - 44, floorY - 5, 5, 0, Math.PI * 2);
          ctx.arc(cartFrontX - 14, floorY - 5, 5, 0, Math.PI * 2);
          ctx.fill();

          // Bottom Left Plot: F(x) = Ax^2 curve with LIVE SHADED CUBIC INTEGRAL W = ∫Ax^2 dx
          const xPlotMax = Math.max(0.26, xMax * 1.2);
          const fPlotMax = Math.max(120, A * xPlotMax * xPlotMax * 1.1);
          const pFx: PlotBox = {
            x: 52,
            y: 138,
            w: 310,
            h: 140,
            xMin: 0,
            xMax: xPlotMax,
            yMin: 0,
            yMax: fPlotMax,
            title: 'Nonlinear Force F(x) = Ax² (Shaded Area = ∫Ax² dx)',
            xLabel: 'Compression x (m)',
            yLabel: 'F (N)',
          };
          drawPlotAxes(ctx, pFx, c);

          // Shaded integral up to live compression
          if (comp > 0.0005) {
            const [bx0, by0] = mapPoint(pFx, 0, 0);
            ctx.fillStyle = isDark ? 'rgba(52, 211, 153, 0.30)' : 'rgba(16, 185, 129, 0.24)';
            ctx.beginPath();
            ctx.moveTo(bx0, by0);
            for (let i = 0; i <= 50; i++) {
              const xx = (comp * i) / 50;
              const [px, py] = mapPoint(pFx, xx, A * xx * xx);
              ctx.lineTo(px, py);
            }
            const [bx1] = mapPoint(pFx, comp, 0);
            ctx.lineTo(bx1, by0);
            ctx.closePath();
            ctx.fill();
          }

          // Parabola curve F(x) = A x^2
          ctx.strokeStyle = c.indigo;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          for (let i = 0; i <= 80; i++) {
            const xx = (xPlotMax * i) / 80;
            const [px, py] = mapPoint(pFx, xx, A * xx * xx);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();

          // Lab points overlaid when A is near 1700
          LAB_POINTS.forEach((pt) => {
            if (pt.x <= xPlotMax && pt.F <= fPlotMax) {
              const [px, py] = mapPoint(pFx, pt.x, pt.F);
              ctx.fillStyle = c.amber;
              ctx.beginPath();
              ctx.arc(px, py, 3.5, 0, Math.PI * 2);
              ctx.fill();
            }
          });

          ctx.fillStyle = c.emerald;
          ctx.font = '600 10.5px JetBrains Mono, monospace';
          ctx.fillText(`W = ⅓Ax³ = ${((A / 3) * comp ** 3).toFixed(3)} J`, pFx.x + 8, pFx.y + 18);

          // Bottom Right Plot: IB Linearized Graph F vs x^2 (Slope = A)
          const pLin: PlotBox = {
            x: 428,
            y: 138,
            w: 308,
            h: 140,
            xMin: 0,
            xMax: 0.07,
            yMin: 0,
            yMax: Math.max(125, A * 0.07 * 1.05),
            title: 'IB Linearization: F vs. x² (Slope = A)',
            xLabel: 'x² (m²)',
            yLabel: 'F (N)',
          };
          drawPlotAxes(ctx, pLin, c);

          // Best-fit line with slope A
          const [lx0, ly0] = mapPoint(pLin, 0, 0);
          const [lx1, ly1] = mapPoint(pLin, 0.068, A * 0.068);
          ctx.strokeStyle = c.emerald;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(lx0, ly0);
          ctx.lineTo(lx1, ly1);
          ctx.stroke();

          // Exact 5 worksheet data points
          LAB_POINTS.forEach((pt) => {
            const [px, py] = mapPoint(pLin, pt.x * pt.x, pt.F);
            ctx.fillStyle = c.indigo;
            ctx.beginPath();
            ctx.arc(px, py, 4.5, 0, Math.PI * 2);
            ctx.fill();
          });

          ctx.fillStyle = c.emerald;
          ctx.font = '600 10.5px JetBrains Mono, monospace';
          ctx.fillText(`Slope A = ${A.toFixed(0)} N/m²`, pLin.x + 10, pLin.y + 18);
        }
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [running, speed, A, m, v0, xMax, reset, isDark]);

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
          { label: 'Constant A (Slope)', value: `${A} N/m²`, accent: 'emerald' },
          { label: 'Max Compression x_max', value: `${xMax.toFixed(3)} m`, accent: 'indigo' },
          { label: 'Work W = ⅓Ax_max³', value: `${workAtMax.toFixed(3)} J`, accent: 'amber' },
          { label: 'Incoming Kinetic K₀', value: `${K0.toFixed(3)} J`, accent: 'sky' },
        ]}
      />
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-950">
        <canvas ref={canvasRef} className="w-full h-auto block" style={{ aspectRatio: '760 / 315' }} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-3.5">
        <ParamSlider label="Spring Constant A" value={A} min={800} max={2800} step={50} unit="N/m²" precision={0} onChange={setA} />
        <ParamSlider label="Cart Mass m" value={m} min={0.2} max={1.5} step={0.05} unit="kg" onChange={setM} />
        <ParamSlider label="Cart Speed v₀" value={v0} min={0.5} max={3.5} step={0.01} unit="m/s" onChange={setV0} />
      </div>
    </div>
  );
};
