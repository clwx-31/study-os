import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  FlaskConical,
  FileText,
  Layers,
  Award,
  Sparkles,
  Info,
} from 'lucide-react';
import { ProblemData, ProgressState } from '../types';
import { IB_TOPICS } from '../data/formulaSheet';
import { RichMathText } from './MathText';
import { WorksheetViewer } from './WorksheetViewer';
import { SimulationRouter } from './simulations/SimulationRouter';
import { WalkthroughSection } from './WalkthroughSection';
import { QuizAndFlashcards } from './QuizAndFlashcards';

interface Props {
  problem: ProblemData;
  progress: ProgressState;
  isDark: boolean;
  onBack: () => void;
  onNavigate: (id: number) => void;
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
  onToggleComplete,
  onUpdateRevealed,
  onAnswerQuiz,
  onToggleFlashcardMastered,
}) => {
  // Default Problem 8 to IB SL Non-Rotating ("ignore rotating") per worksheet annotation!
  const [p8RollingMode, setP8RollingMode] = useState(false);

  const isCompleted = progress.completedProblems.includes(problem.id);

  const jumpTo = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-7 pb-12">
      {/* Top Breadcrumb & Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 transition cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to IB SL Hub
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onToggleComplete(problem.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
              isCompleted
                ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                : 'border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-emerald-500'
            }`}
          >
            {isCompleted ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
            {isCompleted ? 'Completed' : 'Mark Complete'}
          </button>

          <div className="inline-flex items-center gap-1">
            <button
              onClick={() => onNavigate(problem.id - 1)}
              disabled={problem.id <= 1}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Prev
            </button>
            <button
              onClick={() => onNavigate(problem.id + 1)}
              disabled={problem.id >= 10}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
            >
              Next
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Problem Header Card */}
      <header className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-6 space-y-3 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-extrabold text-white font-mono">
            Problem {String(problem.id).padStart(2, '0')} / 10
          </span>
          <span className="rounded-lg bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
            {problem.worksheetTag}
          </span>
          {problem.ibTopics.map((tid) => (
            <span
              key={tid}
              className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${IB_TOPICS[tid].badgeClass}`}
            >
              {IB_TOPICS[tid].shortTitle}
            </span>
          ))}
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          <RichMathText text={problem.title} />
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          <RichMathText text={problem.ibAlignmentSummary} />
        </p>

        {problem.extensionBadge && (
          <div className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 dark:border-amber-500/35 bg-amber-50 dark:bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <RichMathText text={problem.extensionBadge} />
          </div>
        )}

        {problem.classNote && (
          <div className="flex items-start gap-2.5 rounded-xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/70 dark:bg-indigo-500/10 p-3.5 text-xs sm:text-sm text-indigo-950 dark:text-indigo-200 leading-relaxed">
            <Info className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400 mt-0.5" />
            <RichMathText text={problem.classNote} />
          </div>
        )}

        {/* Section Quick-Jump Bar */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          {[
            { id: 'sec-statement', label: '1. Worksheet & Statement', icon: FileText },
            { id: 'sec-sim', label: '2. Interactive Simulation Lab', icon: FlaskConical },
            { id: 'sec-walkthrough', label: '3. Calculus Walkthrough', icon: Layers },
            { id: 'sec-quiz', label: '4. Quiz & Flashcards', icon: Award },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => jumpTo(item.id)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-indigo-700 dark:hover:text-indigo-300 transition cursor-pointer"
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Section 1: Typeset Statement + Zoomable Original Worksheet Photo */}
      <section id="sec-statement" className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <FileText className="h-4 w-4" />
            Typeset Problem Statement
          </div>
          <p className="text-sm sm:text-[15px] text-slate-800 dark:text-slate-200 leading-relaxed">
            <RichMathText text={problem.statement} />
          </p>

          {/* Optional Data Table (Problem 7) */}
          {problem.dataTable && (
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200">
                  <tr>
                    {problem.dataTable.headers.map((h, i) => (
                      <th key={i} className="px-3.5 py-2 font-semibold">
                        <RichMathText text={h} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-mono">
                  {problem.dataTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="bg-white dark:bg-slate-900/60">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-3.5 py-2 text-slate-700 dark:text-slate-300">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 p-4 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Given Quantities &amp; Assumptions
            </div>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              {problem.givenSummary.map((g, idx) => (
                <li key={idx} className="leading-relaxed">
                  <RichMathText text={g} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5">
          <WorksheetViewer imagePath={problem.imagePath} title={problem.title} />
        </div>
      </section>

      {/* Section 2: Interactive Physics Simulation Lab */}
      <section
        id="sec-sim"
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-5 space-y-4 shadow-xs"
      >
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FlaskConical className="h-5 w-5 text-indigo-500" />
            Interactive Physics Simulation Lab (RK4 Integration)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Adjust physical parameters below and observe synchronized derivatives (tangent slopes) and definite integrals (shaded areas) in real time.
          </p>
        </div>

        <SimulationRouter
          problemId={problem.id}
          isDark={isDark}
          p8RollingMode={p8RollingMode}
          onToggleP8RollingMode={() => setP8RollingMode((v) => !v)}
        />
      </section>

      {/* Section 3: Step-by-Step Calculus Walkthrough */}
      <section id="sec-walkthrough">
        <WalkthroughSection
          problem={problem}
          p8RollingMode={p8RollingMode}
          onToggleP8RollingMode={() => setP8RollingMode((v) => !v)}
          revealedSteps={progress.revealedSteps}
          onUpdateRevealed={onUpdateRevealed}
        />
      </section>

      {/* Section 4: Interactive Self-Check Quiz & Flashcard Drill */}
      <section id="sec-quiz">
        <QuizAndFlashcards
          problem={problem}
          quizAnswers={progress.quizAnswers}
          masteredFlashcards={progress.masteredFlashcards}
          onAnswerQuiz={onAnswerQuiz}
          onToggleFlashcardMastered={onToggleFlashcardMastered}
        />
      </section>

      {/* Bottom Prev / Next Bar */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
        <button
          onClick={() => onNavigate(problem.id - 1)}
          disabled={problem.id <= 1}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Previous Problem
        </button>
        <button
          onClick={() => onNavigate(problem.id + 1)}
          disabled={problem.id >= 10}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-40 cursor-pointer"
        >
          Next Problem
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
