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

export const Sim6BlockOnSlab: React.FC<Props> = ({ isDark }) => {
  // Exact worksheet defaults
  const [mB, setMB] = useState(0.5);
  const [mS, setMS] = useState(3.0);
  const [v0, setV0] = useState(4.0);
  const [muK, setMuK] = useState(0.2);
  const [running, setRunning] = useState(true);
  const [speed, setSpeed] = useState(1);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stRef = useRef({
    t: 0,
    xB: 0,
    xS: 0,
    vB: 4.0,
    vS: 0,
    locked: false,
    history: [{ t: 0, vB: 4.0, vS: 0, xS: 0 }],
  });

  const vf = (mB * v0) / (mB + mS);
  const fk = muK * mB * G;
  const aS = fk / mS;
  const aB = -fk / mB;
  const xSStop = (vf * vf) / (2 * aS);
  const tLock = vf / aS;
  const WfSlab = fk * xSStop;

  const reset = useCallback(() => {
    stRef.current = {
      t: 0,
      xB: 0,
      xS: 0,
      vB: v0,
      vS: 0,
      locked: false,
      history: [{ t: 0, vB: v0, vS: 0, xS: 0 }],
    };
  }, [v0]);

  useEffect(() => {
    reset();
  }, [mB, mS, v0, muK, reset]);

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
        for (let i = 0; i < sub; i++) {
          if (!st.locked) {
            st.vB += aB * h;
            st.vS += aS * h;
            if (st.vB <= st.vS) {
              st.vB = vf;
              st.vS = vf;
              st.locked = true;
            }
          }
          st.xB += st.vB * h;
          st.xS += st.vS * h;
          st.t += h;
        }
        st.history.push({ t: st.t, vB: st.vB, vS: st.vS, xS: st.xS });
        if (st.t > Math.max(tLock + 1.4, 2.8)) {
          reset();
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

          // Top scene: Frictionless floor, long slab, sliding block with LIVE friction arrows
          const floorY = 122;
          ctx.strokeStyle = c.axis;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(28, floorY);
          ctx.lineTo(732, floorY);
          ctx.stroke();

          ctx.fillStyle = c.subtext;
          ctx.font = '500 10.5px Inter, sans-serif';
          ctx.fillText('Frictionless Horizontal Floor', 34, floorY + 15);

          const scaleX = 95;
          const slabBaseX = 60 + Math.min(340, st.xS * scaleX);
          const slabW = 310;
          const slabH = 26;
          // Slab
          ctx.fillStyle = isDark ? '#334155' : '#94a3b8';
          ctx.strokeStyle = c.text;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.roundRect(slabBaseX, floorY - slabH, slabW, slabH, 4);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.font = '700 11px Inter, sans-serif';
          ctx.fillText(`Slab M_S = ${mS.toFixed(1)} kg`, slabBaseX + 10, floorY - 9);

          // Block on slab
          const relSlide = Math.min(slabW - 55, (st.xB - st.xS) * scaleX);
          const blockX = slabBaseX + 10 + relSlide;
          const blockW = 46;
          const blockH = 28;
          ctx.fillStyle = c.indigo;
          ctx.beginPath();
          ctx.roundRect(blockX, floorY - slabH - blockH, blockW, blockH, 4);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '700 11px Inter, sans-serif';
          ctx.fillText('M_B', blockX + 12, floorY - slabH - 10);

          // Live Newton's 3rd Law friction arrows while slipping
          if (!st.locked) {
            drawArrow(ctx, blockX, floorY - slabH - 14, blockX - 42, floorY - slabH - 14, c.amber, 2.5, 'f_k', [-22, -6]);
            drawArrow(ctx, slabBaseX + slabW, floorY - 13, slabBaseX + slabW + 42, floorY - 13, c.amber, 2.5, 'f_k (+W)', [4, -4]);
          } else {
            ctx.fillStyle = c.emerald;
            ctx.font = '700 11.5px Inter, sans-serif';
            ctx.fillText(`Locked together at v_f = ${vf.toFixed(3)} m/s (f_k = 0)`, blockX - 10, floorY - slabH - blockH - 12);
          }

          // Bottom Left Plot: v_B(t) & v_S(t) converging to v_f
          const tPlotMax = Math.max(tLock * 1.45, 2.4);
          const pV: PlotBox = {
            x: 52,
            y: 168,
            w: 315,
            h: 112,
            xMin: 0,
            xMax: tPlotMax,
            yMin: 0,
            yMax: v0 * 1.15,
            title: 'Velocities v_B(t) & v_S(t) Converging to v_f',
            xLabel: 'Time t (s)',
            yLabel: 'v (m/s)',
          };
          drawPlotAxes(ctx, pV, c);

          // Dashed v_f line
          const [, yVf] = mapPoint(pV, 0, vf);
          ctx.setLineDash([4, 3]);
          ctx.strokeStyle = c.emerald;
          ctx.beginPath();
          ctx.moveTo(pV.x, yVf);
          ctx.lineTo(pV.x + pV.w, yVf);
          ctx.stroke();
          ctx.setLineDash([]);

          if (st.history.length > 1) {
            // Shaded area under v_S(t) = slab displacement x_S!
            ctx.fillStyle = isDark ? 'rgba(52, 211, 153, 0.18)' : 'rgba(16, 185, 129, 0.14)';
            ctx.beginPath();
            const [s0x, s0y] = mapPoint(pV, 0, 0);
            ctx.moveTo(s0x, s0y);
            st.history.forEach((pt) => {
              const [sx, sy] = mapPoint(pV, Math.min(tPlotMax, pt.t), pt.vS);
              ctx.lineTo(sx, sy);
            });
            const last = st.history[st.history.length - 1];
            const [slx] = mapPoint(pV, Math.min(tPlotMax, last.t), 0);
            ctx.lineTo(slx, s0y);
            ctx.closePath();
            ctx.fill();

            // v_B(t)
            ctx.strokeStyle = c.indigo;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            st.history.forEach((pt, idx) => {
              const [sx, sy] = mapPoint(pV, Math.min(tPlotMax, pt.t), pt.vB);
              if (idx === 0) ctx.moveTo(sx, sy);
              else ctx.lineTo(sx, sy);
            });
            ctx.stroke();

            // v_S(t)
            ctx.strokeStyle = c.emerald;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            st.history.forEach((pt, idx) => {
              const [sx, sy] = mapPoint(pV, Math.min(tPlotMax, pt.t), pt.vS);
              if (idx === 0) ctx.moveTo(sx, sy);
              else ctx.lineTo(sx, sy);
            });
            ctx.stroke();
          }

          // Bottom Right Plot: Force f_k vs Slab Displacement x_S (Shaded Work Area W_f = f_k x_S)
          const pW: PlotBox = {
            x: 428,
            y: 168,
            w: 308,
            h: 112,
            xMin: 0,
            xMax: Math.max(0.8, xSStop * 1.35),
            yMin: 0,
            yMax: Math.max(1.5, fk * 1.5),
            title: 'Work on Slab: W_f = f_k · x_S (Area)',
            xLabel: 'Slab Displacement x_S (m)',
            yLabel: 'f_k (N)',
          };
          drawPlotAxes(ctx, pW, c);

          const xActive = Math.min(st.xS, xSStop);
          const [wx0, wy0] = mapPoint(pW, 0, 0);
          const [wx1, wyF] = mapPoint(pW, xActive, fk);
          ctx.fillStyle = isDark ? 'rgba(251, 191, 36, 0.28)' : 'rgba(217, 119, 6, 0.22)';
          ctx.fillRect(wx0, wyF, wx1 - wx0, wy0 - wyF);
          ctx.strokeStyle = c.amber;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(wx0, wyF);
          ctx.lineTo(wx1, wyF);
          ctx.stroke();

          ctx.fillStyle = c.amber;
          ctx.font = '600 10.5px JetBrains Mono, monospace';
          ctx.fillText(`W_f = f_k·x_S = ${(fk * xActive).toFixed(3)} J (max ${WfSlab.toFixed(3)} J)`, pW.x + 8, pW.y + 18);
        }
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [running, speed, mB, mS, v0, muK, vf, fk, aS, aB, xSStop, tLock, WfSlab, reset, isDark]);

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
          { label: 'Common Speed v_f', value: `${vf.toFixed(3)} m/s`, accent: 'emerald' },
          { label: 'Friction Force f_k', value: `${fk.toFixed(2)} N`, accent: 'amber' },
          { label: 'Slab Distance x_S', value: `${xSStop.toFixed(3)} m`, accent: 'indigo' },
          { label: 'Work W_f = f_k · x_S', value: `${WfSlab.toFixed(3)} J`, accent: 'sky' },
        ]}
      />
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-950">
        <canvas ref={canvasRef} className="w-full h-auto block" style={{ aspectRatio: '760 / 310' }} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-3.5">
        <ParamSlider label="Block Mass M_B" value={mB} min={0.2} max={2.0} step={0.1} unit="kg" precision={1} onChange={setMB} />
        <ParamSlider label="Slab Mass M_S" value={mS} min={1.0} max={6.0} step={0.2} unit="kg" precision={1} onChange={setMS} />
        <ParamSlider label="Initial Block v₀" value={v0} min={1.5} max={8.0} step={0.5} unit="m/s" precision={1} onChange={setV0} />
        <ParamSlider label="Friction μ_k" value={muK} min={0.05} max={0.5} step={0.05} unit="" onChange={setMuK} />
      </div>
    </div>
  );
};
