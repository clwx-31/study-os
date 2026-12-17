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
  rollingMode: boolean;
  onToggleRollingMode?: () => void;
}

const G = 9.8;

export const Sim8RampProjectile: React.FC<Props> = ({
  isDark,
  rollingMode,
  onToggleRollingMode,
}) => {
  const [L, setL] = useState(1.6);
  const [thetaDeg, setThetaDeg] = useState(30);
  const [H, setH] = useState(1.2);
  const [running, setRunning] = useState(true);
  const [speed, setSpeed] = useState(1);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stRef = useRef({
    phase: 'ramp' as 'ramp' | 'table' | 'air' | 'landed',
    s: 0,
    xTab: 0,
    xAir: 0,
    yAir: 1.2,
    vx: 0,
    vy: 0,
    spin: 0,
    trail: [] as { x: number; y: number }[],
    pauseT: 0,
  });

  const theta = (thetaDeg * Math.PI) / 180;
  const factor = rollingMode ? 0.5 : 1.0; // a = factor * g sinθ
  const aRamp = factor * G * Math.sin(theta);
  const vBot = Math.sqrt(2 * aRamp * L);
  const tFall = Math.sqrt((2 * H) / G);
  const xLand = vBot * tFall;
  const xLandSlide = 2 * Math.sqrt(H * L * Math.sin(theta));
  const xLandRoll = Math.sqrt(2 * H * L * Math.sin(theta));

  const reset = useCallback(() => {
    stRef.current = {
      phase: 'ramp',
      s: 0,
      xTab: 0,
      xAir: 0,
      yAir: H,
      vx: 0,
      vy: 0,
      spin: 0,
      trail: [],
      pauseT: 0,
    };
  }, [H]);

  useEffect(() => {
    reset();
  }, [L, thetaDeg, H, rollingMode, reset]);

  useEffect(() => {
    let raf = 0;
    let lastTs = performance.now();

    const draw = (ts: number) => {
      const realDt = Math.min(0.04, (ts - lastTs) / 1000);
      lastTs = ts;
      const st = stRef.current;

      if (running) {
        const dt = realDt * speed;
        const sub = 6;
        const h = dt / sub;
        const tableFlat = 0.55;
        for (let i = 0; i < sub; i++) {
          if (st.phase === 'ramp') {
            st.vx += aRamp * h;
            st.s += st.vx * h;
            if (rollingMode) st.spin += (st.vx * h) / 0.14;
            if (st.s >= L) {
              st.s = L;
              st.vx = vBot;
              st.phase = 'table';
              st.xTab = 0;
            }
          } else if (st.phase === 'table') {
            st.xTab += st.vx * h;
            if (rollingMode) st.spin += (st.vx * h) / 0.14;
            if (st.xTab >= tableFlat) {
              st.phase = 'air';
              st.xAir = 0;
              st.yAir = H;
              st.vy = 0;
              st.trail = [{ x: 0, y: H }];
            }
          } else if (st.phase === 'air') {
            // Exact parabolic vertical fall y(t) = H - 0.5*g*t^2 and v_y = -g*t
            st.vy -= G * h;
            st.yAir += st.vy * h;
            st.xAir += st.vx * h;
            if (rollingMode) st.spin += (st.vx * h) / 0.14;
            st.trail.push({ x: st.xAir, y: Math.max(0, st.yAir) });
            if (st.yAir <= 0) {
              st.yAir = 0;
              st.xAir = xLand;
              st.phase = 'landed';
              st.pauseT = 0;
            }
          } else {
            st.pauseT += h;
            if (st.pauseT > 1.2) {
              reset();
              break;
            }
          }
        }
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const W = 760;
        const Hc = 310;
        const ctx = prepHiDPICanvas(canvas, W, Hc);
        if (ctx) {
          const c = getSimColors(isDark);
          ctx.fillStyle = c.bg;
          ctx.fillRect(0, 0, W, Hc);

          // Left-to-center physics world scene
          const floorY = 266;
          const ppm = 74; // pixels per meter
          const tableHpx = H * ppm;
          const tableY = floorY - tableHpx;
          const tableEdgeX = 235;
          const rampBotX = tableEdgeX - 42;
          const rampTopX = rampBotX - L * Math.cos(theta) * ppm;
          const rampTopY = tableY - L * Math.sin(theta) * ppm;

          // Floor
          ctx.strokeStyle = c.axis;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(20, floorY);
          ctx.lineTo(485, floorY);
          ctx.stroke();

          // Table
          ctx.fillStyle = isDark ? '#1e293b' : '#cbd5e1';
          ctx.strokeStyle = c.axis;
          ctx.lineWidth = 1.8;
          ctx.fillRect(rampTopX - 10, tableY, tableEdgeX - (rampTopX - 10), 12);
          ctx.strokeRect(rampTopX - 10, tableY, tableEdgeX - (rampTopX - 10), 12);
          ctx.fillRect(tableEdgeX - 14, tableY + 12, 14, tableHpx - 12);
          ctx.fillRect(rampTopX - 6, tableY + 12, 12, tableHpx - 12);

          // Ramp
          ctx.fillStyle = isDark ? 'rgba(99, 102, 241, 0.20)' : 'rgba(99, 102, 241, 0.14)';
          ctx.beginPath();
          ctx.moveTo(rampTopX, tableY);
          ctx.lineTo(rampTopX, rampTopY);
          ctx.lineTo(rampBotX, tableY);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = c.indigo;
          ctx.lineWidth = 2.2;
          ctx.stroke();

          // Ghost comparison trajectories (Sliding vs Rolling!)
          const drawGhostArc = (rangeX: number, col: string, dash: number[]) => {
            ctx.save();
            ctx.setLineDash(dash);
            ctx.strokeStyle = col;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            for (let i = 0; i <= 40; i++) {
              const frac = i / 40;
              const xx = frac * rangeX;
              const yy = H * (1 - frac * frac);
              const px = tableEdgeX + xx * ppm;
              const py = floorY - yy * ppm;
              if (i === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.stroke();
            ctx.restore();
          };
          drawGhostArc(xLandSlide, c.emerald, [4, 4]);
          drawGhostArc(xLandRoll, c.amber, [2, 3]);

          // Landing markers
          const pxSlide = tableEdgeX + xLandSlide * ppm;
          const pxRoll = tableEdgeX + xLandRoll * ppm;
          ctx.fillStyle = c.emerald;
          ctx.font = '600 10px JetBrains Mono, monospace';
          ctx.fillText(`SL Slide: ${xLandSlide.toFixed(2)}m`, Math.min(pxSlide - 35, 390), floorY + 16);
          ctx.fillStyle = c.amber;
          ctx.fillText(`Roll: ${xLandRoll.toFixed(2)}m`, Math.min(pxRoll - 24, 340), floorY + 29);

          // Active trail
          if (st.trail.length > 1) {
            ctx.strokeStyle = rollingMode ? c.amber : c.emerald;
            ctx.lineWidth = 2.8;
            ctx.beginPath();
            st.trail.forEach((pt, idx) => {
              const px = tableEdgeX + pt.x * ppm;
              const py = floorY - pt.y * ppm;
              if (idx === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            });
            ctx.stroke();
          }

          // Compute object pixel position
          let objX = rampTopX;
          let objY = rampTopY - 10;
          if (st.phase === 'ramp') {
            const frac = st.s / L;
            objX = rampTopX + frac * (rampBotX - rampTopX);
            objY = rampTopY + frac * (tableY - rampTopY) - 10;
          } else if (st.phase === 'table') {
            const frac = st.xTab / 0.55;
            objX = rampBotX + frac * (tableEdgeX - rampBotX);
            objY = tableY - 10;
          } else {
            objX = tableEdgeX + st.xAir * ppm;
            objY = floorY - st.yAir * ppm - 10;
          }

          // Draw sliding block (IB SL default) OR rolling hoop (HL/AP C toggle)
          ctx.save();
          ctx.translate(objX, objY);
          if (rollingMode) {
            ctx.rotate(st.spin);
            ctx.strokeStyle = c.amber;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(0, 0, 10, 0, Math.PI * 2);
            ctx.stroke();
            ctx.strokeStyle = c.text;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(-8, 0);
            ctx.lineTo(8, 0);
            ctx.stroke();
          } else {
            if (st.phase === 'ramp') ctx.rotate(theta);
            ctx.fillStyle = c.emerald;
            ctx.beginPath();
            ctx.roundRect(-10, -8, 20, 16, 4);
            ctx.fill();
          }
          ctx.restore();

          // Live velocity components while in air
          if (st.phase === 'air') {
            drawArrow(ctx, objX, objY, objX + st.vx * 12, objY, c.sky, 2, 'v_x', [4, 3]);
            drawArrow(ctx, objX, objY, objX, objY - st.vy * 12, c.rose, 2, 'v_y', [6, 2]);
          }

          // Right plot: Vertical Projectile Fall y(t) = H − ½gt²
          const pY: PlotBox = {
            x: 525,
            y: 38,
            w: 215,
            h: 215,
            xMin: 0,
            xMax: Math.max(0.8, tFall * 1.15),
            yMin: 0,
            yMax: Math.max(1.8, H * 1.15),
            title: 'Vertical Fall y(t) = H − ½gt² (v_y–t Triangle Area)',
            xLabel: 'Air Time t (s)',
            yLabel: 'Height y (m)',
          };
          drawPlotAxes(ctx, pY, c);

          ctx.strokeStyle = c.indigo;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let i = 0; i <= 50; i++) {
            const tt = (tFall * i) / 50;
            const yy = Math.max(0, H - 0.5 * G * tt * tt);
            const [px, py] = mapPoint(pY, tt, yy);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();

          if (st.phase === 'air') {
            const tNow = st.xAir / Math.max(vBot, 0.01);
            const [cx, cy] = mapPoint(pY, Math.min(tFall, tNow), st.yAir);
            ctx.fillStyle = c.rose;
            ctx.beginPath();
            ctx.arc(cx, cy, 5, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = c.subtext;
          ctx.font = '600 10.5px JetBrains Mono, monospace';
          ctx.fillText(`t_f = √(2H/g) = ${tFall.toFixed(2)} s`, pY.x + 12, pY.y + 20);
        }
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [running, speed, L, theta, H, rollingMode, aRamp, vBot, tFall, xLand, xLandSlide, xLandRoll, reset, isDark]);

  return (
    <div className="space-y-3">
      <SimToolbar
        running={running}
        onToggleRun={() => setRunning((r) => !r)}
        onReset={reset}
        speed={speed}
        onSpeedChange={setSpeed}
        extraRight={
          onToggleRollingMode && (
            <button
              onClick={onToggleRollingMode}
              className={`px-3 py-1 text-xs font-semibold rounded-lg border transition cursor-pointer ${
                rollingMode
                  ? 'bg-amber-500 text-slate-950 border-amber-400'
                  : 'bg-emerald-600 text-white border-emerald-500'
              }`}
            >
              {rollingMode ? 'AP C / HL Rolling Hoop (I=MR²)' : 'IB SL Default: Ignore Rotating'}
            </button>
          )
        }
      />
      <TelemetryStrip
        items={[
          { label: 'Ramp Accel a', value: `${aRamp.toFixed(2)} m/s²`, accent: 'indigo' },
          { label: 'Bottom Speed v', value: `${vBot.toFixed(2)} m/s`, accent: 'sky' },
          { label: 'Flight Time √(2H/g)', value: `${tFall.toFixed(2)} s`, accent: 'rose' },
          { label: rollingMode ? 'Rolling Range √(2HLsinθ)' : 'SL Range 2√(HLsinθ)', value: `${xLand.toFixed(2)} m`, accent: rollingMode ? 'amber' : 'emerald' },
        ]}
      />
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-950">
        <canvas ref={canvasRef} className="w-full h-auto block" style={{ aspectRatio: '760 / 310' }} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-3.5">
        <ParamSlider label="Ramp Length L" value={L} min={0.6} max={2.4} step={0.1} unit="m" precision={1} onChange={setL} />
        <ParamSlider label="Ramp Angle θ" value={thetaDeg} min={15} max={50} step={1} unit="°" precision={0} onChange={setThetaDeg} />
        <ParamSlider label="Table Height H" value={H} min={0.5} max={1.8} step={0.1} unit="m" precision={1} onChange={setH} />
      </div>
    </div>
  );
};
