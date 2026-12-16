import React, { useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  Briefcase,
  Calculator,
  Gamepad2,
  LineChart,
} from 'lucide-react';
import {
  loadBusinessProgress,
  saveBusinessProgress,
  type BusinessProgress,
} from './data';
import { BreakEvenGame } from './BreakEvenGame';
import { BreakEvenLab, ReferenceSuite, WalkthroughDrill, type ChartParams } from './StudyModules';

export type BusinessTab = 'game' | 'chart' | 'drill' | 'reference';

export interface BusinessSuiteAppProps {
  subRoute?: string;
  onSubRouteChange?: (sub: BusinessTab) => void;
}

function normalizeTab(sub?: string): BusinessTab {
  if (sub === 'chart' || sub === 'drill' || sub === 'reference' || sub === 'game') return sub;
  return 'game';
}

export const BusinessSuiteApp: React.FC<BusinessSuiteAppProps> = ({
  subRoute,
  onSubRouteChange,
}) => {
  const [tab, setTab] = useState<BusinessTab>(() => normalizeTab(subRoute));
  const [progress, setProgress] = useState<BusinessProgress>(() => loadBusinessProgress());
  const [chartParams, setChartParams] = useState<ChartParams>({
    tfc: 30000,
    vc: 200,
    p: 250,
    actualQ: 700,
  });

  useEffect(() => {
    setTab(normalizeTab(subRoute));
  }, [subRoute]);

  const updateProgress = useCallback(
    (updater: (prev: BusinessProgress) => BusinessProgress) => {
      setProgress((prev) => {
        const next = updater(prev);
        saveBusinessProgress(next);
        return next;
      });
    },
    [],
  );

  const switchTab = (next: BusinessTab) => {
    setTab(next);
    onSubRouteChange?.(next);
  };

  const tabs: { id: BusinessTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'game', label: 'Review Games', icon: Gamepad2 },
    { id: 'chart', label: 'Break-Even Chart', icon: LineChart },
    { id: 'drill', label: '8-Part Walkthrough', icon: Calculator },
    { id: 'reference', label: 'Costs, Formulas & Eval', icon: BookOpen },
  ];

  return (
    <div className="os-dot-grid min-h-[calc(100vh-3.25rem)]">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
        {/* Header */}
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200/80 pb-6 dark:border-white/[0.08]">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/12 px-3 py-0.5 font-mono text-[11px] font-semibold text-amber-700 ring-1 ring-amber-500/25 dark:text-amber-300">
              <Briefcase className="h-3.5 w-3.5" />
              IB SL BUSINESS MANAGEMENT • UNITS 3.1–3.3
            </div>
            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-4xl dark:text-white">
              Dan Electro Break-Even Studio
            </h1>
            <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Play Break-Even Blitz &amp; CEO Margin Rush, manipulate Dan Electro’s live cost/revenue
              chart, drill unlimited randomized 8-step calculations, and lock in AO3/AO4 evaluation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200/90 bg-white/85 p-1.5 shadow-2xs dark:border-white/[0.09] dark:bg-[#0d1017]/90">
            {tabs.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => switchTab(t.id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-amber-500 text-slate-950 shadow-2xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </header>

        {tab === 'game' && (
          <BreakEvenGame progress={progress} onUpdateProgress={updateProgress} />
        )}
        {tab === 'chart' && (
          <BreakEvenLab
            params={chartParams}
            onChangeParams={setChartParams}
            progress={progress}
            onUpdateProgress={updateProgress}
          />
        )}
        {tab === 'drill' && (
          <WalkthroughDrill
            progress={progress}
            onUpdateProgress={updateProgress}
            onPlotScenario={(next) => {
              setChartParams(next);
              switchTab('chart');
            }}
          />
        )}
        {tab === 'reference' && (
          <ReferenceSuite progress={progress} onUpdateProgress={updateProgress} />
        )}
      </div>
    </div>
  );
};

export default BusinessSuiteApp;
