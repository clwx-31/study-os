import React from 'react';
import { Play, Pause, RotateCcw, Gauge } from 'lucide-react';

interface SimToolbarProps {
  running: boolean;
  onToggleRun: () => void;
  onReset: () => void;
  speed: number;
  onSpeedChange: (s: number) => void;
  extraRight?: React.ReactNode;
}

export const SimToolbar: React.FC<SimToolbarProps> = ({
  running,
  onToggleRun,
  onReset,
  speed,
  onSpeedChange,
  extraRight,
}) => {
  const speeds = [0.25, 0.5, 1, 2];
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80 px-3.5 py-2.5">
      <div className="flex items-center gap-2">
        <button
          onClick={onToggleRun}
          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 px-3.5 py-1.5 text-sm font-semibold text-white shadow-xs transition cursor-pointer"
        >
          {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {running ? 'Pause' : 'Play'}
        </button>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 px-3 py-1.5 text-sm font-medium text-slate-700 dark:text-slate-200 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
          <Gauge className="w-3.5 h-3.5" />
          <span className="font-medium">Time Scale:</span>
          <div className="inline-flex rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-0.5">
            {speeds.map((s) => (
              <button
                key={s}
                onClick={() => onSpeedChange(s)}
                className={`px-2 py-0.5 text-xs font-mono font-semibold rounded-md transition cursor-pointer ${
                  speed === s
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>
        {extraRight}
      </div>
    </div>
  );
};

interface ParamSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  precision?: number;
  onChange: (val: number) => void;
}

export const ParamSlider: React.FC<ParamSliderProps> = ({
  label,
  value,
  min,
  max,
  step,
  unit = '',
  precision = 2,
  onChange,
}) => (
  <div className="flex flex-col gap-1">
    <div className="flex items-center justify-between text-xs">
      <span className="font-medium text-slate-700 dark:text-slate-300">{label}</span>
      <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
        {value.toFixed(precision)} {unit}
      </span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
    />
  </div>
);

interface TelemetryItem {
  label: string;
  value: string;
  accent?: 'indigo' | 'emerald' | 'amber' | 'rose' | 'sky';
}

export const TelemetryStrip: React.FC<{ items: TelemetryItem[] }> = ({ items }) => {
  const accentMap = {
    indigo: 'text-indigo-600 dark:text-indigo-400',
    emerald: 'text-emerald-600 dark:text-emerald-400',
    amber: 'text-amber-600 dark:text-amber-400',
    rose: 'text-rose-600 dark:text-rose-400',
    sky: 'text-sky-600 dark:text-sky-400',
  };
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
      {items.map((item, idx) => (
        <div
          key={idx}
          className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 px-3 py-2"
        >
          <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
            {item.label}
          </div>
          <div
            className={`mt-0.5 text-sm font-mono font-bold truncate ${
              accentMap[item.accent || 'indigo']
            }`}
          >
            {item.value}
          </div>
        </div>
      ))}
    </div>
  );
};
