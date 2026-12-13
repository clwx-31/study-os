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

const G = 9.8;

export const Sim5RollingCartSpring: React.FC<Props> = ({ isDark }) => {
  const [m, setM] = useState(1.0); // block mass (total mass = 2m)
  const [h, setH] = useState(1.2);
  const [k, setK] = useState(160);
  const [massiveBumper, setMassiveBumper] = useState(false);
  const [running, setRunning] = useState(true);
  const [speed, setSpeed] = useState(1);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stRef = useRef({
    phase: 'ramp' as 'ramp' | 'flat' | 'spring',
    s: 0, // along ramp 0..L
    xFlat: 0, // flat travel 0..flatLen
    xComp: 0,
    v: 0,
    wheelAngle: 0,
    maxCompReached: 0,
  });

  const rampLen = 2.6;
  const sinTh = Math.min(0.85, h / rampLen);
  const vBottom = Math.sqrt((8 / 5) * G * h);
  const xmIdeal = 2 * Math.sqrt((m * G * h) / k);
  const xmActual = massiveBumper ? 0.9 * xmIdeal : xmIdeal;

  const reset = useCallback(() => {
    stRef.current = {
      phase: 'ramp',
      s: 0,
      xFlat: 0,
      xComp: 0,
      v: 0,
      wheelAngle: 0,
      maxCompReached: 0,
    };
  }, []);

  useEffect(() => {
    reset();
  }, [m, h, k, massiveBumper, reset]);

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
        const step = dt / sub;
        // Effective inertia mass M_eff = 2m + I_tot/r^2 = 2m + 0.5m = 2.5m
        const mEff = 2.5 * m;
        const aRamp = (2 * m * G * sinTh) / mEff; // = (4/5) g sinθ
        const flatLen = 1.4;

        for (let i = 0; i < sub; i++) {
          if (st.phase === 'ramp') {
            st.v += aRamp * step;
            st.s += st.v * step;
            st.wheelAngle += (st.v * step) / 0.14;
            if (st.s >= rampLen) {
              st.s = rampLen;
              st.v = vBottom;
              st.phase = 'flat';
              st.xFlat = 0;
            }
          } else if (st.phase === 'flat') {
            st.xFlat += st.v * step;
            st.wheelAngle += (st.v * step) / 0.14;
            if (st.xFlat >= flatLen) {
              st.xFlat = flatLen;
              st.phase = 'spring';
              st.xComp = 0;
              // If massive bumper, inelastic impact reduces speed to 0.90 * vBottom so compression is 90%
              if (massiveBumper) {
                st.v = 0.9 * vBottom;
              }
            }
          } else {
            // Spring compression RK4: mEff * d²x/dt² = -k x
            const acc = (xc: number) => -(k / mEff) * xc;
            const k1x = st.v;
            const k1v = acc(st.xComp);
            const k2x = st.v + 0.5 * step * k1v;
            const k2v = acc(st.xComp + 0.5 * step * k1x);
            const k3x = st.v + 0.5 * step * k2v;
            const k3v = acc(st.xComp + 0.5 * step * k2x);
            const k4x = st.v + step * k3v;
            const k4v = acc(st.xComp + step * k3x);
            st.xComp += (step / 6) * (k1x + 2 * k2x + 2 * k3x + k4x);
            st.v += (step / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
            st.wheelAngle += (st.v * step) / 0.14;
            if (st.xComp > st.maxCompReached) st.maxCompReached = st.xComp;
            if (st.xComp < 0) {
              reset();
              break;
            }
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

          // Left scene: Incline + Horizontal track + Spring bumper
          const floorY = 232;
          const rampBotX = 210;
          const rampTopX = 48;
          const rampTopY = floorY - Math.min(130, h * 70);
          const wallX = 420;
          const restBumperX = 335;

          // Ramp wedge
          ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
          ctx.strokeStyle = c.axis;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(rampTopX, floorY);
          ctx.lineTo(rampTopX, rampTopY);
          ctx.lineTo(rampBotX, floorY);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Flat track + right wall
          ctx.beginPath();
          ctx.moveTo(rampBotX, floorY);
          ctx.lineTo(wallX, floorY);
          ctx.stroke();
          ctx.fillStyle = isDark ? '#334155' : '#94a3b8';
          ctx.fillRect(wallX, floorY - 75, 12, 75);

          // Spring + Bumper
          const compPx = Math.min(68, (st.xComp / Math.max(xmIdeal, 0.2)) * 58);
          const bumperX = restBumperX + compPx;
          drawSpring(ctx, bumperX + 4, floorY - 22, wallX, floorY - 22, 8, 9, c.emerald, 2.3);
          ctx.fillStyle = massiveBumper ? c.rose : c.amber;
          ctx.fillRect(bumperX - (massiveBumper ? 8 : 3), floorY - 40, massiveBumper ? 12 : 6, 36);

          // Cart position & rotation
          let cartX = rampTopX;
          let cartY = rampTopY;
          let slopeAng = Math.atan2(floorY - rampTopY, rampBotX - rampTopX);
          if (st.phase === 'ramp') {
            const frac = st.s / rampLen;
            cartX = rampTopX + frac * (rampBotX - rampTopX);
            cartY = rampTopY + frac * (floorY - rampTopY);
          } else if (st.phase === 'flat') {
            slopeAng = 0;
            const frac = st.xFlat / 1.4;
            cartX = rampBotX + frac * (restBumperX - 24 - rampBotX);
            cartY = floorY;
          } else {
            slopeAng = 0;
            cartX = bumperX - 24;
            cartY = floorY;
          }

          // Draw Cart + Spoked Disk Tires
          ctx.save();
          ctx.translate(cartX, cartY);
          ctx.rotate(slopeAng);
          ctx.fillStyle = c.indigo;
          ctx.beginPath();
          ctx.roundRect(-22, -26, 44, 16, 4);
          ctx.fill();
          // Two visible side wheels (representing 4 disk tires)
          [-13, 13].forEach((wx) => {
            ctx.save();
            ctx.translate(wx, -8);
            ctx.rotate(st.wheelAngle);
            ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
            ctx.beginPath();
            ctx.arc(0, 0, 8, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = c.amber;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(-7, 0);
            ctx.lineTo(7, 0);
            ctx.moveTo(0, -7);
            ctx.lineTo(0, 7);
            ctx.stroke();
            ctx.restore();
          });
          ctx.restore();

          // Energy bar legend below track
          const totE = 2 * m * G * h;
          const currH = st.phase === 'ramp' ? h * (1 - st.s / rampLen) : 0;
          const Ug = 2 * m * G * currH;
          const Ktrans = m * st.v * st.v;
          const Krot = 0.25 * m * st.v * st.v;
          const Us = 0.5 * k * st.xComp * st.xComp;
          const bars = [
            { lbl: 'U_g', val: Ug, col: c.sky },
            { lbl: 'K_tr', val: Ktrans, col: c.indigo },
            { lbl: 'K_rot', val: Krot, col: c.violet },
            { lbl: 'U_s', val: Us, col: c.emerald },
          ];
          bars.forEach((bar, i) => {
            const bx = 46 + i * 95;
            const by = 266;
            ctx.fillStyle = c.grid;
            ctx.fillRect(bx, by, 78, 10);
            ctx.fillStyle = bar.col;
            ctx.fillRect(bx, by, 78 * Math.min(1, bar.val / Math.max(totE, 0.1)), 10);
            ctx.fillStyle = c.subtext;
            ctx.font = '600 10px JetBrains Mono, monospace';
            ctx.fillText(`${bar.lbl}: ${bar.val.toFixed(1)}J`, bx, by - 5);
          });

          // Right plot: F_s(x) = kx with shaded work integral ∫kx dx = 1/2 k x^2
          const pS: PlotBox = {
            x: 472,
            y: 36,
            w: 262,
            h: 215,
            xMin: 0,
            xMax: Math.max(0.5, xmIdeal * 1.15),
            yMin: 0,
            yMax: Math.max(50, k * xmIdeal * 1.15),
            title: 'Spring Work ∫kx dx = ½kx²',
            xLabel: 'Compression x (m)',
            yLabel: '|F_s| (N)',
          };
          drawPlotAxes(ctx, pS, c);

          // Full Hooke line
          const [hx0, hy0] = mapPoint(pS, 0, 0);
          const [hx1, hy1] = mapPoint(pS, xmIdeal, k * xmIdeal);
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = c.grid;
          ctx.beginPath();
          ctx.moveTo(hx0, hy0);
          ctx.lineTo(hx1, hy1);
          ctx.stroke();
          ctx.setLineDash([]);

          // Shaded live compression triangle
          if (st.xComp > 0.001) {
            const [cx, cy] = mapPoint(pS, st.xComp, k * st.xComp);
            ctx.fillStyle = isDark ? 'rgba(52, 211, 153, 0.30)' : 'rgba(16, 185, 129, 0.24)';
            ctx.beginPath();
            ctx.moveTo(hx0, hy0);
            ctx.lineTo(cx, cy);
            ctx.lineTo(cx, hy0);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = c.emerald;
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(hx0, hy0);
            ctx.lineTo(cx, cy);
            ctx.stroke();
          }

          ctx.fillStyle = c.emerald;
          ctx.font = '600 10.5px JetBrains Mono, monospace';
          ctx.fillText(`x_m = ${xmActual.toFixed(3)} m`, pS.x + 12, pS.y + 20);
          if (massiveBumper) {
            ctx.fillStyle = c.rose;
            ctx.fillText('Massive bumper: 90% x_m', pS.x + 12, pS.y + 36);
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [running, speed, m, h, k, massiveBumper, sinTh, vBottom, xmIdeal, xmActual, reset, isDark]);

  return (
    <div className="space-y-3">
      <SimToolbar
        running={running}
        onToggleRun={() => setRunning((r) => !r)}
        onReset={reset}
        speed={speed}
        onSpeedChange={setSpeed}
        extraRight={
          <button
            onClick={() => setMassiveBumper((v) => !v)}
            className={`px-3 py-1 text-xs font-semibold rounded-lg border transition cursor-pointer ${
              massiveBumper
                ? 'bg-rose-600 text-white border-rose-500'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700'
            }`}
          >
            {massiveBumper ? 'Massive Bumper (90% x_m)' : 'Ideal Massless Bumper'}
          </button>
        }
      />
      <TelemetryStrip
        items={[
          { label: 'Total Mass M_tot = 2m', value: `${(2 * m).toFixed(2)} kg`, accent: 'indigo' },
          { label: 'Bottom Speed √(8gh/5)', value: `${vBottom.toFixed(2)} m/s`, accent: 'sky' },
          { label: 'Max Compression x_m', value: `${xmActual.toFixed(3)} m`, accent: 'emerald' },
          { label: 'K_rot / K_total Share', value: '20.0% (¼ / ⁵⁄₄)', accent: 'amber' },
        ]}
      />
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-950">
        <canvas ref={canvasRef} className="w-full h-auto block" style={{ aspectRatio: '760 / 310' }} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-3.5">
        <ParamSlider label="Block Mass m" value={m} min={0.4} max={3.0} step={0.1} unit="kg" precision={1} onChange={setM} />
        <ParamSlider label="Incline Height h" value={h} min={0.4} max={2.0} step={0.1} unit="m" precision={1} onChange={setH} />
        <ParamSlider label="Spring Constant k" value={k} min={60} max={400} step={10} unit="N/m" precision={0} onChange={setK} />
      </div>
    </div>
  );
};
