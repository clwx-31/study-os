import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Sparkles,
  FlaskConical,
  Award,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { IBTopicId, ProblemData, ProgressState } from '../types';
import { IB_TOPICS } from '../data/formulaSheet';
import { MathInline, RichMathText } from './MathText';

interface Props {
  problems: ProblemData[];
  progress: ProgressState;
  onSelectProblem: (id: number) => void;
  onOpenFormulaSheet: () => void;
  onResetProgress: () => void;
}

type FilterKey = 'ALL' | IBTopicId | 'SL_CORE' | 'EXT';

export const HubView: React.FC<Props> = ({
  problems,
  progress,
  onSelectProblem,
  onOpenFormulaSheet,
  onResetProgress,
}) => {
  const [filter, setFilter] = useState<FilterKey>('ALL');

  const totalQuiz = problems.reduce((acc, p) => acc + p.quiz.length, 0);
  const correctQuiz = problems.reduce(
    (acc, p) =>
      acc +
      p.quiz.filter((q) => progress.quizAnswers[`${p.id}-${q.id}`] === q.correctIndex).length,
    0
  );
  const totalStepsRevealed = Object.values(progress.revealedSteps).reduce((a, b) => a + b, 0);
  const completedCount = progress.completedProblems.length;

  const filtered = problems.filter((p) => {
    if (filter === 'ALL') return true;
    if (filter === 'SL_CORE') return !p.extensionBadge || p.id === 5 || p.id === 8;
    if (filter === 'EXT') return Boolean(p.extensionBadge);
    return p.ibTopics.includes(filter);
  });

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-indigo-50 via-white to-sky-50 dark:from-slate-900 dark:via-slate-950 dark:to-indigo-950/60 p-6 sm:p-8 shadow-sm">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-300 dark:border-indigo-500/40 bg-indigo-100/80 dark:bg-indigo-500/15 px-3 py-1 text-xs font-bold text-indigo-800 dark:text-indigo-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              IB Physics SL Mechanics • Strictly Calculus (Zero SUVAT)
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300 dark:border-emerald-500/35 bg-emerald-100/80 dark:bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              10 Worksheets • 10 RK4 Simulations • 30 Concept Checks
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Interactive IB Physics SL Mechanics Study Lab
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Master all 10 mechanics worksheets aligned with the <strong>IB Physics SL syllabus</strong>{' '}
            (Theme A: Space, Time &amp; Motion; Theme D: Gravitational Fields) using first-principles
            differential &amp; integral calculus—with zero skipped steps, zoomable original
            worksheets, live RK4 simulations, and interactive concept checks.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={() => onSelectProblem(1)}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition cursor-pointer"
            >
              Start Problem 1: Ballistic Pendulum
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={onOpenFormulaSheet}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 transition cursor-pointer"
            >
              <BookOpen className="h-4 w-4 text-indigo-500" />
              Open IB SL Calculus Formula Sheet
            </button>
          </div>
        </div>
      </section>

      {/* Progress Dashboard */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Problems Completed</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white">
              {completedCount}/10
            </span>
            <span className="text-xs text-slate-500">({Math.round((completedCount / 10) * 100)}%)</span>
          </div>
          <div className="mt-2.5 h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${(completedCount / 10) * 100}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Quiz Mastery</span>
            <Award className="h-4 w-4 text-indigo-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white">
              {correctQuiz}/{totalQuiz}
            </span>
            <span className="text-xs text-slate-500">
              ({Math.round((correctQuiz / Math.max(1, totalQuiz)) * 100)}%)
            </span>
          </div>
          <div className="mt-2.5 h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-indigo-500 transition-all duration-300"
              style={{ width: `${(correctQuiz / Math.max(1, totalQuiz)) * 100}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Walkthrough Steps Explored</span>
            <FlaskConical className="h-4 w-4 text-sky-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white">
              {totalStepsRevealed}
            </span>
            <span className="text-xs text-slate-500">steps revealed</span>
          </div>
          <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
            Saved automatically in browser storage
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Flashcards Mastered</span>
            <Sparkles className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white">
              {progress.masteredFlashcards.length}/20
            </span>
            <span className="text-xs text-slate-500">cards</span>
          </div>
          <button
            onClick={onResetProgress}
            className="mt-2 inline-flex items-center gap-1 self-start text-[11px] font-medium text-slate-500 hover:text-rose-500 transition cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Reset Study Progress
          </button>
        </div>
      </section>

      {/* IB Physics SL Syllabus Topic Map */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              IB Physics SL Syllabus Topic Map
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Click any syllabus theme or filter pill below to focus on specific exam topics.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {(['A.1', 'A.2', 'A.3', 'D.1'] as IBTopicId[]).map((tid) => {
            const meta = IB_TOPICS[tid];
            const count = problems.filter((p) => p.ibTopics.includes(tid)).length;
            const active = filter === tid;
            return (
              <button
                key={tid}
                onClick={() => setFilter(active ? 'ALL' : tid)}
                className={`text-left rounded-2xl border p-4 transition cursor-pointer ${
                  active
                    ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-500/15 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-indigo-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${meta.badgeClass}`}
                  >
                    {meta.code}
                  </span>
                  <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
                    {count} problems
                  </span>
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {meta.shortTitle}
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {meta.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {(
            [
              { key: 'ALL', label: 'All 10 Worksheets' },
              { key: 'A.1', label: 'A.1 Kinematics' },
              { key: 'A.2', label: 'A.2 Forces & Momentum' },
              { key: 'A.3', label: 'A.3 Work & Energy' },
              { key: 'D.1', label: 'D.1 Gravitational Fields' },
              { key: 'EXT', label: 'Includes HL / AP C Extension' },
            ] as { key: FilterKey; label: string }[]
          ).map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                filter === f.key
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {/* 10 Problem Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((p) => {
          const isDone = progress.completedProblems.includes(p.id);
          const quizRight = p.quiz.filter(
            (q) => progress.quizAnswers[`${p.id}-${q.id}`] === q.correctIndex
          ).length;

          return (
            <div
              key={p.id}
              onClick={() => onSelectProblem(p.id)}
              className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-5 shadow-xs hover:border-indigo-400 dark:hover:border-indigo-500/60 hover:shadow-md transition cursor-pointer"
            >
              <div className="space-y-3">
                {/* Top row: Problem number, IB badges, completion */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-xs font-extrabold text-white font-mono">
                      {String(p.id).padStart(2, '0')}
                    </span>
                    {p.ibTopics.map((tid) => (
                      <span
                        key={tid}
                        className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${IB_TOPICS[tid].badgeClass}`}
                      >
                        {tid}
                      </span>
                    ))}
                  </div>
                  {isDone ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 dark:bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Completed
                    </span>
                  ) : (
                    <span className="text-[11px] font-mono text-slate-400">
                      Quiz {quizRight}/{p.quiz.length}
                    </span>
                  )}
                </div>

                {/* Title & Subtitle */}
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                    <RichMathText text={p.title} />
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    <RichMathText text={p.subtitle} />
                  </p>
                </div>

                {/* HL/AP C Extension badge if applicable */}
                {p.extensionBadge && (
                  <div className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300/80 dark:border-amber-500/35 bg-amber-50/90 dark:bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                    <Sparkles className="h-3 w-3 shrink-0" />
                    <RichMathText text={p.extensionBadge} />
                  </div>
                )}

                {/* Calculus Preview Strip */}
                <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/70 px-3 py-2 text-xs text-slate-800 dark:text-slate-200 overflow-x-auto">
                  <MathInline tex={p.calculusPreview} />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
                <span className="text-slate-500 dark:text-slate-400 font-medium">
                  {p.parts.length} parts • RK4 Simulation + Walkthrough
                </span>
                <span className="inline-flex items-center gap-1 font-bold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-0.5 transition">
                  Open Lab
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
};
