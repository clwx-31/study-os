import React, { useState } from 'react';
import { BookOpen, CheckCircle2, ChevronRight, Eye, Sparkles } from 'lucide-react';
import type { SolutionStep } from '../types/study';
import { MathText } from './MathText';

interface WorkedSolutionPanelProps {
  steps?: SolutionStep[];
  explanation?: string;
  finalAnswer?: string;
  takeaway?: string;
  /** Optional custom heading */
  title?: string;
  /** If true, starts collapsed to step 1 so student can reveal step-by-step */
  startProgressive?: boolean;
  /** Compact density for test/exam review cards */
  compact?: boolean;
}

export const WorkedSolutionPanel: React.FC<WorkedSolutionPanelProps> = ({
  steps,
  explanation,
  finalAnswer,
  takeaway,
  title = 'Full Worked Solution',
  startProgressive = false,
  compact = false,
}) => {
  const effectiveSteps: SolutionStep[] =
    steps && steps.length > 0
      ? steps
      : explanation
        ? [{ label: 'Worked Derivation', content: explanation }]
        : [];

  const [revealedCount, setRevealedCount] = useState<number>(
    startProgressive ? Math.min(1, effectiveSteps.length) : effectiveSteps.length,
  );

  if (effectiveSteps.length === 0 && !finalAnswer) return null;

  const allShown = revealedCount >= effectiveSteps.length;
  const visibleSteps = effectiveSteps.slice(0, revealedCount);

  return (
    <div
      className={`rounded-2xl border border-slate-200/90 bg-slate-50/85 dark:border-white/[0.09] dark:bg-[#0b101b]/90 ${
        compact ? 'p-3.5 space-y-2.5' : 'p-4 space-y-3'
      }`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
          <BookOpen className="h-3.5 w-3.5" />
          <span>{title}</span>
          {effectiveSteps.length > 1 && (
            <span className="font-normal text-slate-400">
              • {visibleSteps.length}/{effectiveSteps.length} steps
            </span>
          )}
        </div>

        {effectiveSteps.length > 1 && (
          <div className="flex items-center gap-1.5">
            {!allShown ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setRevealedCount((c) => Math.min(effectiveSteps.length, c + 1))
                  }
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-blue-500"
                >
                  Next Step
                  <ChevronRight className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  onClick={() => setRevealedCount(effectiveSteps.length)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-slate-200"
                >
                  <Eye className="h-3 w-3" />
                  Show All
                </button>
              </>
            ) : (
              startProgressive && (
                <button
                  type="button"
                  onClick={() => setRevealedCount(1)}
                  className="cursor-pointer rounded-lg border border-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-500 hover:text-slate-800 dark:border-white/[0.08] dark:text-slate-400 dark:hover:text-slate-200"
                >
                  Step-by-Step
                </button>
              )
            )}
          </div>
        )}
      </div>

      {/* Numbered Steps */}
      <ol className={compact ? 'space-y-2' : 'space-y-2.5'}>
        {visibleSteps.map((step, idx) => (
          <li
            key={idx}
            className="rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 dark:border-white/[0.07] dark:bg-white/[0.03]"
          >
            <div className="flex items-center gap-2">
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-md bg-blue-500/12 px-1.5 font-mono text-[10px] font-bold text-blue-700 dark:bg-blue-400/15 dark:text-blue-300">
                {idx + 1}
              </span>
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                <MathText text={step.label} />
              </span>
            </div>
            <div className="mt-1.5 pl-7 text-xs leading-relaxed text-slate-700 sm:text-[13px] dark:text-slate-300">
              <MathText text={step.content} />
            </div>
          </li>
        ))}
      </ol>

      {/* Final Answer */}
      {allShown && finalAnswer && (
        <div className="flex items-start gap-2 rounded-xl border border-emerald-200/90 bg-emerald-50/75 px-3.5 py-2.5 text-xs text-emerald-950 sm:text-[13px] dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-100">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <div>
            <span className="font-bold">Final Answer: </span>
            <MathText text={finalAnswer} />
          </div>
        </div>
      )}

      {/* Optional Takeaway */}
      {allShown && takeaway && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-200/80 bg-amber-50/65 px-3.5 py-2 text-xs leading-relaxed text-amber-950 dark:border-amber-500/25 dark:bg-amber-500/[0.08] dark:text-amber-100">
          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
          <div>
            <span className="font-bold">Key Takeaway: </span>
            <MathText text={takeaway} />
          </div>
        </div>
      )}
    </div>
  );
};
