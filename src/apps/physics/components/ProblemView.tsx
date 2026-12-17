import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Circle,
  FileText,
  FlaskConical,
  Info,
  Layers,
  Zap,
} from 'lucide-react';
import { ProblemData, ProgressState } from '../types';
import { IB_TOPICS } from '../data/formulaSheet';
import { MathInline, RichMathText } from './MathText';
import { InteractiveProblemDiagram } from './InteractiveProblemDiagram';
import { SimulationRouter } from './simulations/SimulationRouter';
import { WalkthroughSection } from './WalkthroughSection';
import { QuizAndFlashcards } from './QuizAndFlashcards';

type ProblemTab = 'overview' | 'solution' | 'sim' | 'quiz';

interface Props {
  problem: ProblemData;
  progress: ProgressState;
  isDark: boolean;
  onBack: () => void;
  onNavigate: (id: number) => void;
  onOpenPracticeForParent?: (id: number) => void;
  onOpenSetupForParent?: (id: number) => void;
  onToggleComplete: (id: number) => void;
  onUpdateRevealed: (key: string, count: number) => void;
  onAnswerQuiz: (key: string, optionIdx: number) => void;
  onToggleFlashcardMastered: (cardId: string) => void;
}

export const ProblemView: React.FC<Props> = ({
  problem,
  progress,
  isDark,
  onBack,
  onNavigate,
  onOpenPracticeForParent,
  onOpenSetupForParent,
  onToggleComplete,
  onUpdateRevealed,
  onAnswerQuiz,
  onToggleFlashcardMastered,
}) => {
  const [tab, setTab] = useState<ProblemTab>('overview');
  const [focusPartId, setFocusPartId] = useState<string>('ALL');
  // Default Problem 8 to IB SL Non-Rotating ("ignore rotating") per worksheet annotation
  const [p8RollingMode, setP8RollingMode] = useState(false);

  // Reset to Problem & Diagram tab cleanly when navigating between problems
  useEffect(() => {
    setTab('overview');
    setFocusPartId('ALL');
  }, [problem.id]);

  const isCompleted = progress.completedProblems.includes(problem.id);
  const activeParts =
    problem.id === 8 && p8RollingMode && problem.rollingExtensionParts
      ? problem.rollingExtensionParts
      : problem.parts;

  const tabs: {
    id: ProblemTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'overview', label: 'Problem & Diagram', icon: FileText },
    { id: 'solution', label: `LaTeX Solution (${activeParts.length})`, icon: Layers },
    { id: 'sim', label: 'RK4 Simulation', icon: FlaskConical },
    { id: 'quiz', label: 'Quiz & Cards', icon: Award },
  ];

  const openPartSolution = (partId: string) => {
    setFocusPartId(partId);
    setTab('solution');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Compact Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All 10 Problems
        </button>

        <div className="flex items-center gap-2">
          {onOpenPracticeForParent && (
            <button
              type="button"
              onClick={() => onOpenPracticeForParent(problem.id)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-violet-500/35 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-700 transition hover:bg-violet-500/20 dark:text-violet-300"
            >
              <Layers className="h-3.5 w-3.5" />
              Practice {problem.id}A &amp; {problem.id}B
            </button>
          )}
          {onOpenSetupForParent && (
            <button
              type="button"
              onClick={() => onOpenSetupForParent(problem.id)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
            >
              <Zap className="h-3.5 w-3.5" />
              20 Setups
            </button>
          )}
          <button
            type="button"
            onClick={() => onToggleComplete(problem.id)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              isCompleted
                ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                : 'border border-slate-200/90 bg-white text-slate-700 hover:border-emerald-500 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-200'
            }`}
          >
            {isCompleted ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
            {isCompleted ? 'Completed' : 'Mark Complete'}
          </button>

          <div className="inline-flex items-center gap-1">
            <button
              type="button"
              onClick={() => onNavigate(problem.id - 1)}
              disabled={problem.id <= 1}
              className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-slate-200/90 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 disabled:opacity-35 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Prev
            </button>
            <button
              type="button"
              onClick={() => onNavigate(problem.id + 1)}
              disabled={problem.id >= 10}
              className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-slate-200/90 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 disabled:opacity-35 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-200"
            >
              Next
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Neat Compact Problem Header + Segmented Tabs */}
      <header className="space-y-4 border-b border-slate-200/80 pb-5 dark:border-white/[0.08]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-slate-950 px-2 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-white/15">
            Problem {String(problem.id).padStart(2, '0')} / 10
          </span>
          {problem.ibTopics.map((tid) => (
            <span
              key={tid}
              className={`rounded-md border px-2 py-0.5 font-mono text-[10.5px] font-semibold ${IB_TOPICS[tid].badgeClass}`}
            >
              {IB_TOPICS[tid].shortTitle}
            </span>
          ))}
        </div>

        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-3xl dark:text-white">
            <RichMathText text={problem.title} />
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            <RichMathText text={problem.ibAlignmentSummary} />
          </p>
        </div>

        {problem.classNote && (
          <div className="flex items-start gap-2 rounded-xl border border-violet-500/25 bg-violet-500/[0.06] px-3.5 py-2.5 text-xs leading-relaxed text-violet-950 dark:text-violet-200">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-500" />
            <RichMathText text={problem.classNote} />
          </div>
        )}

        {/* 4-Tab Workspace Switcher */}
        <div className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-slate-200/90 bg-slate-100/80 p-1 dark:border-white/[0.08] dark:bg-white/[0.04]">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-white text-slate-950 shadow-2xs dark:bg-white dark:text-slate-950'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* TAB 1: LaTeX Problem Sheet + Interactive Workable SVG Diagram */}
      {tab === 'overview' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
            {/* Left: Typeset LaTeX Problem Statement & Givens */}
            <div className="space-y-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs lg:col-span-6 dark:border-white/[0.09] dark:bg-[#0d1017]/90">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                Problem Statement (LaTeX)
              </div>
              <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                <RichMathText text={problem.statement} />
              </p>

              {/* Optional Data Table rendered in LaTeX */}
              {problem.dataTable && (
                <div className="overflow-x-auto rounded-xl border border-slate-200/90 dark:border-white/[0.08]">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-700 dark:bg-white/[0.04] dark:text-slate-200">
                      <tr>
                        {problem.dataTable.headers.map((h, i) => (
                          <th key={i} className="px-3.5 py-2 font-semibold">
                            <RichMathText text={h} />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/70 dark:divide-white/[0.06]">
                      {problem.dataTable.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="px-3.5 py-2 text-slate-700 dark:text-slate-300">
                              <MathInline tex={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="space-y-1.5 rounded-xl border border-slate-200/70 bg-slate-50/70 p-4 dark:border-white/[0.07] dark:bg-white/[0.03]">
                <div className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                  Given Quantities
                </div>
                <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {problem.givenSummary.map((g, idx) => (
                    <li key={idx}>
                      <RichMathText text={g} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Workable Interactive Vector Diagram (Replaces Screenshot) */}
            <div className="lg:col-span-6">
              <InteractiveProblemDiagram
                problemId={problem.id}
                p8RollingMode={p8RollingMode}
                onToggleP8RollingMode={() => setP8RollingMode((v) => !v)}
              />
            </div>
          </div>

          {/* Clean Scannable Parts List (LaTeX Prompts + Direct Solution Jump) */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs dark:border-white/[0.09] dark:bg-[#0d1017]/90">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Questions to Solve ({activeParts.length} Parts)
              </div>
              <button
                type="button"
                onClick={() => openPartSolution('ALL')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-slate-950 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950"
              >
                Open Full LaTeX Walkthrough
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-white/[0.06]">
              {activeParts.map((part) => (
                <div
                  key={part.id}
                  className="flex flex-wrap items-start justify-between gap-3 py-3 first:pt-1 last:pb-0"
                >
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    <span className="mt-0.5 shrink-0 rounded-md bg-violet-500/12 px-2 py-0.5 font-mono text-xs font-bold text-violet-700 dark:text-violet-300">
                      {part.label}
                    </span>
                    <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                      <RichMathText text={part.prompt} />
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openPartSolution(part.id)}
                    className="shrink-0 cursor-pointer font-mono text-xs font-semibold text-violet-600 hover:underline dark:text-violet-400"
                  >
                    Solve →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Step-by-Step LaTeX Calculus Solution */}
      {tab === 'solution' && (
        <WalkthroughSection
          problem={problem}
          p8RollingMode={p8RollingMode}
          onToggleP8RollingMode={() => setP8RollingMode((v) => !v)}
          revealedSteps={progress.revealedSteps}
          onUpdateRevealed={onUpdateRevealed}
          selectedPartId={focusPartId}
          onSelectPartId={setFocusPartId}
        />
      )}

      {/* TAB 3: Dedicated 60fps RK4 Simulation Canvas */}
      {tab === 'sim' && (
        <section className="space-y-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs dark:border-white/[0.09] dark:bg-[#0d1017]/90">
          <div>
            <h2 className="text-base font-semibold text-slate-950 dark:text-white">
              Interactive RK4 Physics Simulation
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Adjust physical parameters and inspect live derivatives (tangent slopes) and definite
              integrals (shaded areas).
            </p>
          </div>
          <SimulationRouter
            problemId={problem.id}
            isDark={isDark}
            p8RollingMode={p8RollingMode}
            onToggleP8RollingMode={() => setP8RollingMode((v) => !v)}
          />
        </section>
      )}

      {/* TAB 4: Quiz & Flashcards */}
      {tab === 'quiz' && (
        <QuizAndFlashcards
          problem={problem}
          quizAnswers={progress.quizAnswers}
          masteredFlashcards={progress.masteredFlashcards}
          onAnswerQuiz={onAnswerQuiz}
          onToggleFlashcardMastered={onToggleFlashcardMastered}
        />
      )}

      {/* Clean Bottom Flow Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 dark:border-white/[0.08]">
        <button
          type="button"
          onClick={() => onNavigate(problem.id - 1)}
          disabled={problem.id <= 1}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300 disabled:opacity-35 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Previous Problem
        </button>

        <div className="flex items-center gap-2">
          {tab !== 'quiz' && (
            <button
              type="button"
              onClick={() => {
                const order: ProblemTab[] = ['overview', 'solution', 'sim', 'quiz'];
                setTab(order[order.indexOf(tab) + 1]);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-violet-500/35 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-700 transition hover:bg-violet-500/15 dark:text-violet-300"
            >
              Next Tab
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => onNavigate(problem.id + 1)}
            disabled={problem.id >= 10}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:opacity-35 dark:bg-white dark:text-slate-950"
          >
            Next Problem
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
