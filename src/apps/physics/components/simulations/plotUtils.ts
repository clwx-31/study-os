export interface ThemeColors {
  bg: string;
  panelBg: string;
  grid: string;
  axis: string;
  text: string;
  subtext: string;
  indigo: string;
  emerald: string;
  amber: string;
  rose: string;
  sky: string;
  violet: string;
}

export function getSimColors(isDark: boolean): ThemeColors {
  return isDark
    ? {
        bg: '#0b1120',
        panelBg: '#0f172a',
        grid: 'rgba(148, 163, 184, 0.14)',
        axis: '#64748b',
        text: '#e2e8f0',
        subtext: '#94a3b8',
        indigo: '#818cf8',
        emerald: '#34d399',
        amber: '#fbbf24',
        rose: '#fb7185',
        sky: '#38bdf8',
        violet: '#c084fc',
      }
    : {
        bg: '#f8fafc',
        panelBg: '#ffffff',
        grid: 'rgba(100, 116, 139, 0.16)',
        axis: '#64748b',
        text: '#0f172a',
        subtext: '#475569',
        indigo: '#4f46e5',
        emerald: '#059669',
        amber: '#d97706',
        rose: '#e11d48',
        sky: '#0284c7',
        violet: '#7c3aed',
      };
}

export function prepHiDPICanvas(
  canvas: HTMLCanvasElement,
  logicalW: number,
  logicalH: number
): CanvasRenderingContext2D | null {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas.width !== Math.round(logicalW * dpr) || canvas.height !== Math.round(logicalH * dpr)) {
    canvas.width = Math.round(logicalW * dpr);
    canvas.height = Math.round(logicalH * dpr);
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

export function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  lineWidth = 2.5,
  label?: string,
  labelOffset: [number, number] = [6, -6]
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2) return;
  const angle = Math.atan2(dy, dx);
  const head = Math.min(9, len * 0.45);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(angle - Math.PI / 6), y2 - head * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(x2 - head * Math.cos(angle + Math.PI / 6), y2 - head * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fill();

  if (label) {
    ctx.font = '600 11px Inter, sans-serif';
    ctx.fillText(label, x2 + labelOffset[0], y2 + labelOffset[1]);
  }
  ctx.restore();
}

export function drawSpring(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  coils: number,
  amplitude: number,
  color: string,
  lineWidth = 2.2
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 4) return;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const lead = Math.min(10, len * 0.12);
  const bodyLen = Math.max(4, len - 2 * lead);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x1 + ux * lead, y1 + uy * lead);
  const steps = coils * 2;
  for (let i = 1; i <= steps; i++) {
    const frac = i / (steps + 1);
    const side = i % 2 === 1 ? 1 : -1;
    const px = x1 + ux * (lead + frac * bodyLen) + nx * side * amplitude;
    const py = y1 + uy * (lead + frac * bodyLen) + ny * side * amplitude;
    ctx.lineTo(px, py);
  }
  ctx.lineTo(x2 - ux * lead, y2 - uy * lead);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

export interface PlotBox {
  x: number;
  y: number;
  w: number;
  h: number;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  title: string;
  xLabel: string;
  yLabel: string;
}

export function drawPlotAxes(
  ctx: CanvasRenderingContext2D,
  box: PlotBox,
  c: ThemeColors
) {
  const { x, y, w, h, xMin, xMax, yMin, yMax, title, xLabel, yLabel } = box;
  ctx.save();
  // Panel background
  ctx.fillStyle = c.panelBg;
  ctx.strokeStyle = c.grid;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(x - 36, y - 22, w + 48, h + 46, 10);
  ctx.fill();
  ctx.stroke();

  // Title
  ctx.fillStyle = c.text;
  ctx.font = '600 11.5px Inter, sans-serif';
  ctx.fillText(title, x, y - 8);

  // Grid lines
  ctx.strokeStyle = c.grid;
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const gx = x + (i / 4) * w;
    const gy = y + (i / 4) * h;
    ctx.beginPath();
    ctx.moveTo(gx, y);
    ctx.lineTo(gx, y + h);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, gy);
    ctx.lineTo(x + w, gy);
    ctx.stroke();
  }

  // Zero axis if inside range
  if (yMin < 0 && yMax > 0) {
    const y0 = y + h - ((0 - yMin) / (yMax - yMin)) * h;
    ctx.strokeStyle = c.axis;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x, y0);
    ctx.lineTo(x + w, y0);
    ctx.stroke();
  }

  // Outer axes
  ctx.strokeStyle = c.axis;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y + h);
  ctx.lineTo(x + w, y + h);
  ctx.stroke();

  // Ticks
  ctx.fillStyle = c.subtext;
  ctx.font = '10px JetBrains Mono, monospace';
  ctx.textAlign = 'right';
  ctx.fillText(yMax.toFixed(Math.abs(yMax) >= 10 ? 0 : 1), x - 4, y + 8);
  ctx.fillText(yMin.toFixed(Math.abs(yMin) >= 10 ? 0 : 1), x - 4, y + h);
  ctx.textAlign = 'center';
  ctx.fillText(xMin.toFixed(1), x, y + h + 13);
  ctx.fillText(xMax.toFixed(1), x + w, y + h + 13);

  ctx.font = '500 10px Inter, sans-serif';
  ctx.fillText(xLabel, x + w / 2, y + h + 18);
  ctx.save();
  ctx.translate(x - 26, y + h / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText(yLabel, 0, 0);
  ctx.restore();
  ctx.restore();
}

export function mapPoint(box: PlotBox, px: number, py: number): [number, number] {
  const sx = box.x + ((px - box.xMin) / (box.xMax - box.xMin || 1)) * box.w;
  const sy = box.y + box.h - ((py - box.yMin) / (box.yMax - box.yMin || 1)) * box.h;
  return [sx, sy];
}
