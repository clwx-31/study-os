import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  RotateCcw,
} from 'lucide-react';
import { IBTopicId, ProblemData, ProgressState } from '../types';
import { IB_TOPICS } from '../data/formulaSheet';
import { MathInline, RichMathText } from './MathText';

interface Props {
  problems: ProblemData[];
  progress: ProgressState;
  onSelectProblem: (id: number) => void;
  onOpenFormulaSheet: () => void;
  onOpenCookedTest: () => void;
  onResetProgress: () => void;
}

type FilterKey = 'ALL' | IBTopicId;

export const HubView: React.FC<Props> = ({
  problems,
  progress,
  onSelectProblem,
  onOpenFormulaSheet,
  onOpenCookedTest,
  onResetProgress,
}) => {
  const [filter, setFilter] = useState<FilterKey>('ALL');

  const totalQuiz = problems.reduce((acc, p) => acc + p.quiz.length, 0);
  const correctQuiz = problems.reduce(
    (acc, p) =>
      acc +
      p.quiz.filter((q) => progress.quizAnswers[`${p.id}-${q.id}`] === q.correctIndex).length,
    0,
  );
  const completedCount = progress.completedProblems.length;

  const filtered = problems.filter((p) =>
    filter === 'ALL' ? true : p.ibTopics.includes(filter),
  );

  return (
    <div className="space-y-6">
      {/* Clean Editorial Header */}
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200/80 pb-5 dark:border-white/[0.08]">
        <div className="space-y-1.5">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
            IB Physics SL • Mechanics &amp; Gravitation
          </div>
          <h1 className="text-2xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-3xl dark:text-white">
            Mechanics Study Guide &amp; Lab
          </h1>
          <p className="max-w-xl text-sm text-slate-500 dark:text-slate-400">
            All 10 problems solved the pure IB Physics SL way—zero SUVAT and zero calculus—with
            workable diagrams, full LaTeX steps, and interactive simulations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2 font-mono text-xs dark:border-white/[0.09] dark:bg-white/[0.03]">
            <span className="text-slate-600 dark:text-slate-300">
              <strong className="text-slate-950 dark:text-white">{completedCount}/10</strong> done
            </span>
            <span className="h-3 w-px bg-slate-200 dark:bg-white/10" />
            <span className="text-slate-600 dark:text-slate-300">
              <strong className="text-slate-950 dark:text-white">{correctQuiz}/{totalQuiz}</strong> quiz
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenFormulaSheet}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-violet-400/60 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-100"
          >
            <BookOpen className="h-3.5 w-3.5 text-violet-500" />
            Formula Sheet
          </button>

          {(completedCount > 0 || correctQuiz > 0) && (
            <button
              type="button"
              onClick={onResetProgress}
              title="Reset saved progress"
              className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-200/90 bg-white p-2 text-slate-400 transition hover:border-rose-300 hover:text-rose-500 dark:border-white/[0.09] dark:bg-white/[0.04]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </header>

      {/* Quick 20-Question Conceptual Diagnostic Banner */}
      <button
        type="button"
        onClick={onOpenCookedTest}
        className="group flex w-full cursor-pointer flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200/90 bg-gradient-to-r from-rose-50/90 via-orange-50/70 to-amber-50/70 px-5 py-3.5 text-left transition hover:border-rose-400/70 hover:shadow-xs dark:border-rose-500/25 dark:from-rose-500/[0.09] dark:via-orange-500/[0.07] dark:to-amber-500/[0.05] dark:hover:border-rose-400/50"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-600 ring-1 ring-rose-500/25 dark:text-rose-400">
            <Flame className="h-4.5 w-4.5" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-slate-950 dark:text-white">
                Am I Cooked? — 20-Question Conceptual Check
              </span>
              {progress.cookedStats && (
                <span className="rounded-full bg-rose-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-700 dark:text-rose-300">
                  Best: {progress.cookedStats.bestScore}/20
                </span>
              )}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Zero calculations, all on your computer — 2 core concepts per topic (P1–P10) to find your exact weak spots in 3 minutes.
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-3.5 py-2 text-xs font-semibold text-white transition group-hover:bg-rose-600 dark:bg-white dark:text-slate-950 dark:group-hover:bg-rose-500 dark:group-hover:text-white">
          Take 20-Q Test
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </button>

      {/* Compact Single-Row Topic Filter */}
      <div className="flex flex-wrap items-center gap-1.5">
        {(
          [
            { key: 'ALL', label: 'All 10 Problems' },
            { key: 'A.1', label: 'A.1 Kinematics' },
            { key: 'A.2', label: 'A.2 Forces & Momentum' },
            { key: 'A.3', label: 'A.3 Work & Energy' },
            { key: 'D.1', label: 'D.1 Gravitational Fields' },
          ] as { key: FilterKey; label: string }[]
        ).map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              filter === f.key
                ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                : 'border border-slate-200/90 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-white/20'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Neat 2-Column Problem Index */}
      <section className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {filtered.map((p) => {
          const isDone = progress.completedProblems.includes(p.id);
          const quizRight = p.quiz.filter(
            (q) => progress.quizAnswers[`${p.id}-${q.id}`] === q.correctIndex,
          ).length;

          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectProblem(p.id)}
              className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 text-left transition hover:border-violet-400/60 hover:shadow-xs dark:border-white/[0.08] dark:bg-[#0d1017]/90 dark:hover:border-violet-400/45"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex h-6 w-7 items-center justify-center rounded-md bg-slate-900 font-mono text-[11px] font-bold text-white dark:bg-white/12 dark:text-white">
                      {String(p.id).padStart(2, '0')}
                    </span>
                    {p.ibTopics.map((tid) => (
                      <span
                        key={tid}
                        className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${IB_TOPICS[tid].badgeClass}`}
                      >
                        {tid}
                      </span>
                    ))}
                  </div>
                  {isDone ? (
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Done
                    </span>
                  ) : (
                    <span className="font-mono text-[11px] text-slate-400">
                      {quizRight}/{p.quiz.length} quiz
                    </span>
                  )}
                </div>

                <div>
                  <h2 className="text-base font-semibold tracking-tight text-slate-950 transition group-hover:text-violet-600 dark:text-white dark:group-hover:text-violet-400">
                    <RichMathText text={p.title} />
                  </h2>
                  <p className="mt-0.5 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
                    <RichMathText text={p.subtitle} />
                  </p>
                </div>

                {/* Clean Single-Line LaTeX Governing Equation */}
                <div className="overflow-x-auto rounded-xl border border-slate-200/70 bg-slate-50/80 px-3 py-2 text-xs text-slate-800 dark:border-white/[0.06] dark:bg-white/[0.03] dark:text-slate-200">
                  <MathInline tex={p.calculusPreview} />
                </div>
              </div>

              <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs dark:border-white/[0.06]">
                <span className="font-mono text-[11px] text-slate-400">
                  {p.parts.length} parts • Diagram + Sim
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-violet-600 transition group-hover:translate-x-0.5 dark:text-violet-400">
                  Open
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
};
