import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Circle,
  Eye,
  EyeOff,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { IB_TOPICS } from '../data/formulaSheet';
import {
  REINFORCEMENT_PROBLEMS,
  type ReinforcementProblem,
} from '../data/reinforcementProblems';
import { MathBlock, RichMathText } from './MathText';
import { StepVisual } from './StepVisuals';

interface Props {
  initialParentFilter?: number | null;
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
  onOpenParentProblem: (parentId: number) => void;
}

export const ReinforcementView: React.FC<Props> = ({
  initialParentFilter = null,
  masteredIds,
  onToggleMastered,
  onOpenParentProblem,
}) => {
  const [parentFilter, setParentFilter] = useState<number | 'ALL'>(
    initialParentFilter ?? 'ALL',
  );
  const [unsolvedOnly, setUnsolvedOnly] = useState(false);
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [revealedCount, setRevealedCount] = useState<Record<string, number>>({});

  // Sync if user jumped from a specific parent problem
  React.useEffect(() => {
    setParentFilter(initialParentFilter ?? 'ALL');
  }, [initialParentFilter]);

  const filtered = useMemo(() => {
    return REINFORCEMENT_PROBLEMS.filter((p) => {
      if (parentFilter !== 'ALL' && p.parentId !== parentFilter) return false;
      if (unsolvedOnly && masteredIds.includes(p.id)) return false;
      return true;
    });
  }, [parentFilter, unsolvedOnly, masteredIds]);

  const masteredTotal = masteredIds.length;

  const setCount = (id: string, n: number) => {
    setRevealedCount((prev) => ({ ...prev, [id]: n }));
  };

  return (
    <div className="space-y-6">
      {/* Clean Header */}
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200/80 pb-5 dark:border-white/[0.08]">
        <div className="space-y-1.5">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
            IB Physics SL • 20 Correlated Practice Variants (2 per Parent)
          </div>
          <h1 className="text-2xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-3xl dark:text-white">
            Reinforcement Problem Set
          </h1>
          <p className="max-w-2xl text-sm text-slate-500 dark:text-slate-400">
            Two fresh, twist-based problems for every core problem (P1–P10). Same IB SL physics
            principles, different scenarios so you have to think rather than copy-paste.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-white px-4 py-2 font-mono text-xs dark:border-white/[0.09] dark:bg-white/[0.03]">
          <span className="text-slate-600 dark:text-slate-300">
            <strong className="text-slate-950 dark:text-white">{masteredTotal}/20</strong> mastered
          </span>
          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all"
              style={{ width: `${Math.round((masteredTotal / 20) * 100)}%` }}
            />
          </div>
        </div>
      </header>

      {/* Parent Problem Filter Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setParentFilter('ALL')}
            className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition ${
              parentFilter === 'ALL'
                ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                : 'border border-slate-200/90 bg-white text-slate-600 hover:border-slate-300 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300'
            }`}
          >
            All 20
          </button>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
            const pairDone =
              masteredIds.includes(`${num}A`) && masteredIds.includes(`${num}B`);
            const active = parentFilter === num;
            return (
              <button
                key={num}
                type="button"
                onClick={() => setParentFilter(num)}
                className={`cursor-pointer rounded-full px-2.5 py-1 font-mono text-xs font-semibold transition ${
                  active
                    ? 'bg-violet-600 text-white'
                    : pairDone
                      ? 'border border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                      : 'border border-slate-200/90 bg-white text-slate-600 hover:border-violet-400/50 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300'
                }`}
              >
                P{num}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setUnsolvedOnly((v) => !v)}
          className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition ${
            unsolvedOnly
              ? 'bg-amber-500 text-slate-950'
              : 'border border-slate-200/90 bg-white text-slate-600 hover:border-slate-300 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300'
          }`}
        >
          {unsolvedOnly ? 'Showing Unsolved Only' : 'Unsolved Only'}
        </button>
      </div>

      {/* Problem Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.07] p-8 text-center text-sm font-medium text-emerald-700 dark:text-emerald-300">
          All problems in this filter are mastered! Switch back to All 20 or uncheck Unsolved Only to review.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((prob: ReinforcementProblem) => {
            const mastered = masteredIds.includes(prob.id);
            const hintOpen = Boolean(openHints[prob.id]);
            const count = revealedCount[prob.id] ?? 0;
            const totalSteps = prob.steps.length;
            const allShown = count >= totalSteps;

            return (
              <article
                key={prob.id}
                className={`overflow-hidden rounded-2xl border bg-white shadow-2xs transition dark:bg-[#0d1017]/90 ${
                  mastered
                    ? 'border-emerald-500/45'
                    : 'border-slate-200/90 dark:border-white/[0.09]'
                }`}
              >
                {/* Card Top Meta Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-5 py-3 dark:border-white/[0.07] dark:bg-white/[0.02]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-slate-950 px-2 py-0.5 font-mono text-xs font-bold text-white dark:bg-white/15">
                      {prob.id}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenParentProblem(prob.parentId)}
                      title={`Jump to Parent Problem ${prob.parentId}`}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-violet-700 transition hover:bg-violet-500/20 dark:text-violet-300"
                    >
                      <span>
                        Parent P{String(prob.parentId).padStart(2, '0')}:{' '}
                        <RichMathText text={prob.parentTitle} />
                      </span>
                      <ArrowUpRight className="h-3 w-3 shrink-0" />
                    </button>
                    {prob.ibTopics.map((tid) => (
                      <span
                        key={tid}
                        className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${IB_TOPICS[tid].badgeClass}`}
                      >
                        {tid}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleMastered(prob.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1 text-xs font-semibold transition ${
                      mastered
                        ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                        : 'border border-slate-200/90 bg-white text-slate-600 hover:border-emerald-500 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-300'
                    }`}
                  >
                    {mastered ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <Circle className="h-3.5 w-3.5" />
                    )}
                    {mastered ? 'Mastered' : 'Mark Mastered'}
                  </button>
                </div>

                {/* Card Body */}
                <div className="space-y-4 p-5">
                  <div>
                    <h2 className="text-lg font-semibold tracking-tight text-slate-950 dark:text-white">
                      <RichMathText text={prob.title} />
                    </h2>
                    <div className="mt-2 flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/[0.07] px-3.5 py-2 text-xs leading-relaxed text-amber-950 dark:text-amber-200">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                      <span>
                        <strong>New Twist:</strong> <RichMathText text={prob.whatsDifferent} />
                      </span>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                    <RichMathText text={prob.statement} />
                  </p>

                  {/* Given Quantities */}
                  <div className="rounded-xl border border-slate-200/70 bg-slate-50/70 px-4 py-3 dark:border-white/[0.07] dark:bg-white/[0.03]">
                    <div className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Given
                    </div>
                    <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {prob.given.map((g, idx) => (
                        <li key={idx}>
                          <RichMathText text={g} />
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Sub-questions */}
                  <div className="space-y-1.5">
                    {prob.questions.map((q, idx) => (
                      <div
                        key={idx}
                        className="text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100"
                      >
                        <RichMathText text={q} />
                      </div>
                    ))}
                  </div>

                  {/* Interactive Action Bar */}
                  <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 dark:border-white/[0.07]">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenHints((prev) => ({ ...prev, [prob.id]: !hintOpen }))
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-amber-400 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-200"
                    >
                      <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                      {hintOpen ? 'Hide Hint' : 'Strategy Hint'}
                    </button>

                    {!allShown && (
                      <button
                        type="button"
                        onClick={() => setCount(prob.id, Math.min(totalSteps, count + 1))}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-violet-500"
                      >
                        {count === 0
                          ? `Reveal Step 1 of ${totalSteps}`
                          : `Reveal Step ${count + 1} of ${totalSteps}`}
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setCount(prob.id, allShown ? 0 : totalSteps)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-violet-500/35 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-700 transition hover:bg-violet-500/15 dark:text-violet-300"
                    >
                      {allShown ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                      {allShown ? 'Hide Solution' : 'Show Full Solution'}
                    </button>
                  </div>

                  {/* Collapsible Hint */}
                  {hintOpen && (
                    <div className="rounded-xl border border-amber-500/30 bg-amber-500/[0.06] px-4 py-3 text-xs leading-relaxed text-amber-950 dark:text-amber-200">
                      <strong>Hint:</strong> <RichMathText text={prob.hint} />
                    </div>
                  )}

                  {/* Progressive LaTeX Worked Solution */}
                  {count > 0 && (
                    <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-white/[0.07] dark:bg-white/[0.02]">
                      <ol className="space-y-4">
                        {prob.steps.slice(0, count).map((step, sIdx) => (
                          <li key={sIdx} className="border-l-2 border-violet-500/50 pl-3.5">
                            <div className="mb-1 flex items-center gap-2">
                              <span className="font-mono text-[11px] font-bold text-violet-600 dark:text-violet-400">
                                Step {sIdx + 1}
                              </span>
                              <span className="text-xs font-semibold text-slate-900 dark:text-white">
                                <RichMathText text={step.title} />
                              </span>
                            </div>
                            <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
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
                            {step.equation && <MathBlock tex={step.equation} />}
                            {step.equations?.map((eq, eqIdx) => (
                              <MathBlock key={eqIdx} tex={eq} />
                            ))}
                          </li>
                        ))}
                      </ol>

                      {allShown && (
                        <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/[0.07] p-3.5">
                          <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Verified Final Answers — {prob.id}
                          </div>
                          <div className="space-y-1">
                            {prob.finalAnswers.map((ans, aIdx) => (
                              <MathBlock
                                key={aIdx}
                                tex={ans}
                                className="my-1! border-emerald-500/25! bg-white/90! dark:bg-[#080a0f]!"
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
