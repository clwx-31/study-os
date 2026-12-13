import React from 'react';
import {
  ChevronRight,
  Eye,
  EyeOff,
  CheckCircle2,
  Sparkles,
  Layers,
  AlertCircle,
} from 'lucide-react';
import { ProblemData, ProblemPart, StepPhase } from '../types';
import { MathBlock, RichMathText } from './MathText';
import { StepDiagram } from './StepDiagrams';

interface Props {
  problem: ProblemData;
  p8RollingMode: boolean;
  onToggleP8RollingMode: () => void;
  revealedSteps: Record<string, number>;
  onUpdateRevealed: (key: string, count: number) => void;
}

const PHASE_STYLES: Record<StepPhase, string> = {
  Principle:
    'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30',
  Substitution:
    'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30',
  'Integral Setup':
    'bg-violet-100 text-violet-800 border-violet-200 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-500/30',
  Evaluation:
    'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
  Result:
    'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
  Concept:
    'bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-500/30',
  Diagram:
    'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
};

export const WalkthroughSection: React.FC<Props> = ({
  problem,
  p8RollingMode,
  onToggleP8RollingMode,
  revealedSteps,
  onUpdateRevealed,
}) => {
  const modeKey = problem.id === 8 && p8RollingMode ? 'roll' : 'std';
  const activeParts: ProblemPart[] =
    problem.id === 8 && p8RollingMode && problem.rollingExtensionParts
      ? problem.rollingExtensionParts
      : problem.parts;

  const getKey = (partId: string) => `${problem.id}-${modeKey}-${partId}`;

  const revealAllParts = () => {
    activeParts.forEach((p) => onUpdateRevealed(getKey(p.id), p.steps.length));
  };

  const hideAllParts = () => {
    activeParts.forEach((p) => onUpdateRevealed(getKey(p.id), 0));
  };

  return (
    <div className="space-y-4">
      {/* Section Header & Global Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="h-5 w-5 text-indigo-500" />
            Step-by-Step Calculus Walkthrough (Zero SUVAT)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Test yourself first, then click <strong>Reveal Next Step</strong> to uncover each line of the derivation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={revealAllParts}
            className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-300 dark:border-indigo-500/40 bg-indigo-50 dark:bg-indigo-500/15 px-3 py-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-500/25 transition cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" />
            Show All Steps
          </button>
          <button
            onClick={hideAllParts}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
          >
            <EyeOff className="h-3.5 w-3.5" />
            Hide All
          </button>
        </div>
      </div>

      {/* Problem 8 Class-Specific Rolling Toggle Banner */}
      {problem.id === 8 && problem.rollingExtensionParts && (
        <div className="rounded-xl border border-amber-300/80 dark:border-amber-500/35 bg-amber-50/80 dark:bg-amber-500/10 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 max-w-2xl">
            <Sparkles className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-amber-950 dark:text-amber-200 leading-relaxed">
              <strong>Worksheet Annotation Active:</strong> Defaulting to the{' '}
              <strong>IB SL Non-Rotating (&ldquo;ignore rotating&rdquo;)</strong> calculus solution (part (d) crossed out). Switch to compare the full AP Physics C / HL Rolling Hoop (<RichMathText text="$I = MR^2$" />) derivation!
            </div>
          </div>
          <button
            onClick={onToggleP8RollingMode}
            className={`shrink-0 rounded-xl px-4 py-2 text-xs font-bold shadow-xs transition cursor-pointer ${
              p8RollingMode
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
            }`}
          >
            {p8RollingMode
              ? 'Switch Back to IB SL Non-Rotating Default'
              : 'Show AP C / HL Rolling Extension (I = MR²)'}
          </button>
        </div>
      )}

      {/* Parts Accordion / Stepper */}
      <div className="space-y-4">
        {activeParts.map((part) => {
          const key = getKey(part.id);
          const count = revealedSteps[key] ?? 0;
          const total = part.steps.length;
          const allShown = count >= total;

          return (
            <div
              key={`${modeKey}-${part.id}`}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 overflow-hidden shadow-xs"
            >
              {/* Part Header */}
              <div className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900 px-5 py-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-lg bg-indigo-600 px-2.5 py-0.5 text-xs font-bold text-white">
                        Part {part.label}
                      </span>
                      {part.extensionBadge && (
                        <span className="inline-flex items-center rounded-full border border-amber-300 dark:border-amber-500/35 bg-amber-100/80 dark:bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                          <RichMathText text={part.extensionBadge} />
                        </span>
                      )}
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {count}/{total} steps revealed
                      </span>
                    </div>
                    <p className="text-sm sm:text-[15px] font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                      <RichMathText text={part.prompt} />
                    </p>
                  </div>

                  {/* Stepper Controls */}
                  <div className="flex items-center gap-2 shrink-0">
                    {!allShown && (
                      <button
                        onClick={() => onUpdateRevealed(key, Math.min(total, count + 1))}
                        className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition cursor-pointer"
                      >
                        Reveal Next Step
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <button
                      onClick={() => onUpdateRevealed(key, allShown ? 0 : total)}
                      className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 transition cursor-pointer"
                    >
                      {allShown ? 'Hide Steps' : 'Show All'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Revealed Steps */}
              <div className="p-5 space-y-4">
                {count === 0 ? (
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-950/50 px-4 py-5 text-center sm:text-left">
                    <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      Try writing down the governing calculus principle and integral limits on paper first, then reveal Step 1!
                    </div>
                    <button
                      onClick={() => onUpdateRevealed(key, 1)}
                      className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 px-4 py-2 text-xs font-semibold text-white transition cursor-pointer"
                    >
                      Reveal Step 1 of {total}
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <>
                    <ol className="space-y-4">
                      {part.steps.slice(0, count).map((step, idx) => (
                        <li
                          key={step.id}
                          className="relative pl-4 border-l-2 border-indigo-400/70 dark:border-indigo-500/60"
                        >
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                              Step {idx + 1}
                            </span>
                            <span
                              className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${PHASE_STYLES[step.phase]}`}
                            >
                              {step.phase}
                            </span>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                              <RichMathText text={step.title} />
                            </h4>
                          </div>

                          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                            <RichMathText text={step.explanation} />
                          </p>

                          {step.equations &&
                            step.equations.map((eq, eqIdx) => (
                              <MathBlock key={eqIdx} tex={eq} />
                            ))}

                          {step.diagramType && <StepDiagram type={step.diagramType} />}

                          {step.note && (
                            <div className="mt-2 flex items-start gap-2 rounded-lg bg-slate-100 dark:bg-slate-800/80 px-3 py-2 text-xs text-slate-600 dark:text-slate-300">
                              <AlertCircle className="h-4 w-4 shrink-0 text-indigo-500 mt-0.5" />
                              <span>
                                <RichMathText text={step.note} />
                              </span>
                            </div>
                          )}
                        </li>
                      ))}
                    </ol>

                    {/* Next step prompt OR final boxed result */}
                    {!allShown ? (
                      <div className="pt-2 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {total - count} step{total - count > 1 ? 's' : ''} remaining in Part {part.label}
                        </span>
                        <button
                          onClick={() => onUpdateRevealed(key, Math.min(total, count + 1))}
                          className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 px-3.5 py-1.5 text-xs font-semibold text-white transition cursor-pointer"
                        >
                          Reveal Step {count + 1} of {total}
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="mt-4 rounded-xl border border-emerald-300 dark:border-emerald-500/35 bg-emerald-50/70 dark:bg-emerald-500/10 p-3.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1">
                          <CheckCircle2 className="h-4 w-4" />
                          Verified Final Result — Part {part.label}
                        </div>
                        <MathBlock
                          tex={part.finalAnswer}
                          className="my-1! border-emerald-300/70! dark:border-emerald-500/30! bg-white/90! dark:bg-slate-900!"
                        />
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
