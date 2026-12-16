import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Eye,
  EyeOff,
  Sparkles,
} from 'lucide-react';
import { ProblemData, ProblemPart, StepPhase } from '../types';
import { MathBlock, MathInline, RichMathText } from './MathText';
import { StepDiagram } from './StepDiagrams';
import { StepVisual } from './StepVisuals';

interface Props {
  problem: ProblemData;
  p8RollingMode: boolean;
  onToggleP8RollingMode: () => void;
  revealedSteps: Record<string, number>;
  onUpdateRevealed: (key: string, count: number) => void;
  selectedPartId?: string;
  onSelectPartId?: (id: string) => void;
}

const PHASE_STYLES: Record<StepPhase, string> = {
  Principle:
    'bg-violet-500/10 text-violet-700 border-violet-500/25 dark:text-violet-300',
  Substitution:
    'bg-sky-500/10 text-sky-700 border-sky-500/25 dark:text-sky-300',
  'Integral Setup':
    'bg-indigo-500/10 text-indigo-700 border-indigo-500/25 dark:text-indigo-300',
  Evaluation:
    'bg-amber-500/10 text-amber-700 border-amber-500/25 dark:text-amber-300',
  Result:
    'bg-emerald-500/10 text-emerald-700 border-emerald-500/25 dark:text-emerald-300',
  Concept:
    'bg-teal-500/10 text-teal-700 border-teal-500/25 dark:text-teal-300',
  Diagram:
    'bg-rose-500/10 text-rose-700 border-rose-500/25 dark:text-rose-300',
};

export const WalkthroughSection: React.FC<Props> = ({
  problem,
  p8RollingMode,
  onToggleP8RollingMode,
  revealedSteps,
  onUpdateRevealed,
  selectedPartId = 'ALL',
  onSelectPartId,
}) => {
  const modeKey = problem.id === 8 && p8RollingMode ? 'roll' : 'std';
  const activeParts: ProblemPart[] =
    problem.id === 8 && p8RollingMode && problem.rollingExtensionParts
      ? problem.rollingExtensionParts
      : problem.parts;

  const visibleParts =
    selectedPartId === 'ALL'
      ? activeParts
      : activeParts.filter((p) => p.id === selectedPartId);
  const partsToRender = visibleParts.length > 0 ? visibleParts : activeParts;

  const getKey = (partId: string) => `${problem.id}-${modeKey}-${partId}`;

  const revealAllParts = () => {
    partsToRender.forEach((p) => onUpdateRevealed(getKey(p.id), p.steps.length));
  };

  const hideAllParts = () => {
    partsToRender.forEach((p) => onUpdateRevealed(getKey(p.id), 0));
  };

  return (
    <div className="space-y-4">
      {/* Clean Filter & Reveal Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onSelectPartId?.('ALL')}
            className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition ${
              selectedPartId === 'ALL'
                ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                : 'border border-slate-200/90 bg-white text-slate-600 hover:border-slate-300 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300'
            }`}
          >
            All Parts ({activeParts.length})
          </button>
          {activeParts.map((part) => (
            <button
              key={part.id}
              type="button"
              onClick={() => onSelectPartId?.(part.id)}
              className={`cursor-pointer rounded-full px-3 py-1 font-mono text-xs font-semibold transition ${
                selectedPartId === part.id
                  ? 'bg-violet-600 text-white'
                  : 'border border-slate-200/90 bg-white text-slate-600 hover:border-violet-400/50 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300'
              }`}
            >
              Part {part.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={revealAllParts}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-violet-500/35 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-700 transition hover:bg-violet-500/15 dark:text-violet-300"
          >
            <Eye className="h-3.5 w-3.5" />
            Show All Steps
          </button>
          <button
            type="button"
            onClick={hideAllParts}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-slate-300 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-300"
          >
            <EyeOff className="h-3.5 w-3.5" />
            Hide All
          </button>
        </div>
      </div>

      {/* Problem 8 Rolling Toggle */}
      {problem.id === 8 && problem.rollingExtensionParts && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/[0.07] px-4 py-3 text-xs text-amber-950 dark:text-amber-200">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 shrink-0 text-amber-500" />
            <span>
              Mode: <strong>{p8RollingMode ? 'AP C / HL Rolling Hoop' : 'IB SL Non-Rotating Default'}</strong>{' '}
              (<MathInline tex="I = MR^2" />)
            </span>
          </div>
          <button
            type="button"
            onClick={onToggleP8RollingMode}
            className="cursor-pointer rounded-xl bg-amber-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-amber-400"
          >
            {p8RollingMode ? 'Switch to IB SL Non-Rotating' : 'Compare Rolling Hoop'}
          </button>
        </div>
      )}

      {/* Parts List */}
      <div className="space-y-4">
        {partsToRender.map((part) => {
          const key = getKey(part.id);
          const count = revealedSteps[key] ?? 0;
          const total = part.steps.length;
          const allShown = count >= total;

          return (
            <article
              key={`${modeKey}-${part.id}`}
              className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xs dark:border-white/[0.09] dark:bg-[#0d1017]/90"
            >
              {/* Part Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-4 dark:border-white/[0.07] dark:bg-white/[0.02]">
                <div className="flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-slate-950 px-2 py-0.5 font-mono text-xs font-bold text-white dark:bg-white/15">
                      Part {part.label}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {count}/{total} steps
                    </span>
                  </div>
                  <p className="text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                    <RichMathText text={part.prompt} />
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {!allShown && (
                    <button
                      type="button"
                      onClick={() => onUpdateRevealed(key, Math.min(total, count + 1))}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-violet-500"
                    >
                      Next Step
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onUpdateRevealed(key, allShown ? 0 : total)}
                    className="cursor-pointer rounded-xl border border-slate-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-200"
                  >
                    {allShown ? 'Hide' : 'Show All'}
                  </button>
                </div>
              </div>

              {/* Steps */}
              <div className="space-y-4 p-5">
                {count === 0 ? (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-slate-200 bg-slate-50/50 px-4 py-4 dark:border-white/[0.1] dark:bg-white/[0.02]">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Try setting up the IB Physics SL equation first, then reveal the LaTeX steps.
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateRevealed(key, 1)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-violet-500"
                    >
                      Reveal Step 1 of {total}
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <>
                    <ol className="space-y-5">
                      {part.steps.slice(0, count).map((step, idx) => (
                        <li
                          key={step.id}
                          className="border-l-2 border-violet-500/50 pl-4"
                        >
                          <div className="mb-1.5 flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-bold text-violet-600 dark:text-violet-400">
                              Step {idx + 1}
                            </span>
                            <span
                              className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${PHASE_STYLES[step.phase]}`}
                            >
                              {step.phase}
                            </span>
                            <h4 className="text-sm font-semibold text-slate-950 dark:text-white">
                              <RichMathText text={step.title} />
                            </h4>
                          </div>

                          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                            <RichMathText text={step.explanation} />
                          </p>

                          {step.formula && (
                            <MathBlock
                              tex={step.formula}
                              label="Formula Used (Before Substituting)"
                              className="border-violet-300/80! bg-violet-50/70! dark:border-violet-500/35! dark:bg-violet-950/35!"
                            />
                          )}

                          {step.visual && <StepVisual kind={step.visual} />}

                          {step.equations?.map((eq, eqIdx) => (
                            <MathBlock key={eqIdx} tex={eq} />
                          ))}

                          {step.diagramType && <StepDiagram type={step.diagramType} />}

                          {step.note && (
                            <div className="mt-2 flex items-start gap-2 rounded-xl bg-slate-100/80 px-3 py-2 text-xs text-slate-600 dark:bg-white/[0.04] dark:text-slate-300">
                              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-500" />
                              <RichMathText text={step.note} />
                            </div>
                          )}
                        </li>
                      ))}
                    </ol>

                    {!allShown ? (
                      <div className="flex items-center justify-between border-t border-slate-100 pt-3 dark:border-white/[0.06]">
                        <span className="font-mono text-xs text-slate-400">
                          {total - count} step{total - count > 1 ? 's' : ''} remaining
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateRevealed(key, Math.min(total, count + 1))}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-violet-500"
                        >
                          Reveal Step {count + 1} of {total}
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/[0.07] p-4">
                        <div className="mb-1 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Final Result — Part {part.label}
                        </div>
                        <MathBlock
                          tex={part.finalAnswer}
                          className="my-1! border-emerald-500/25! bg-white/90! dark:bg-[#080a0f]!"
                        />
                      </div>
                    )}
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
