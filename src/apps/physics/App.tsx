import React, { useEffect, useState } from 'react';
import { Atom, BookOpen, Home } from 'lucide-react';
import { PROBLEMS, getProblemById } from './data/problems';
import type { ProgressState } from './types';
import { HubView } from './components/HubView';
import { ProblemView } from './components/ProblemView';
import { FormulaDrawer } from './components/FormulaDrawer';

const PROGRESS_KEY = 'ib_phys_sl_calc_progress_v1';

const DEFAULT_PROGRESS: ProgressState = {
  completedProblems: [],
  revealedSteps: {},
  quizAnswers: {},
  masteredFlashcards: [],
};

export interface PhysicsLabAppProps {
  problemId?: number | null;
  onProblemChange?: (id: number | null) => void;
  dark: boolean;
}

export const PhysicsLabApp: React.FC<PhysicsLabAppProps> = ({
  problemId = null,
  onProblemChange,
  dark,
}) => {
  const [activeProblemId, setActiveProblemId] = useState<number | null>(problemId);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setActiveProblemId(problemId);
  }, [problemId]);

  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return DEFAULT_PROGRESS;
      const parsed = JSON.parse(raw);
      return {
        completedProblems: Array.isArray(parsed.completedProblems) ? parsed.completedProblems : [],
        revealedSteps: parsed.revealedSteps || {},
        quizAnswers: parsed.quizAnswers || {},
        masteredFlashcards: Array.isArray(parsed.masteredFlashcards)
          ? parsed.masteredFlashcards
          : [],
      };
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // ignore quota errors
    }
  }, [progress]);

  const navigateToProblem = (id: number | null) => {
    setActiveProblemId(id);
    onProblemChange?.(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleComplete = (id: number) => {
    setProgress((prev) => {
      const exists = prev.completedProblems.includes(id);
      return {
        ...prev,
        completedProblems: exists
          ? prev.completedProblems.filter((x) => x !== id)
          : [...prev.completedProblems, id],
      };
    });
  };

  const updateRevealed = (key: string, count: number) => {
    setProgress((prev) => ({
      ...prev,
      revealedSteps: { ...prev.revealedSteps, [key]: count },
    }));
  };

  const answerQuiz = (key: string, optionIdx: number) => {
    setProgress((prev) => ({
      ...prev,
      quizAnswers: { ...prev.quizAnswers, [key]: optionIdx },
    }));
  };

  const toggleFlashcardMastered = (cardId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredFlashcards.includes(cardId);
      return {
        ...prev,
        masteredFlashcards: exists
          ? prev.masteredFlashcards.filter((c) => c !== cardId)
          : [...prev.masteredFlashcards, cardId],
      };
    });
  };

  const resetProgress = () => {
    if (
      window.confirm('Reset all completed problems, revealed steps, quiz scores, and flashcards?')
    ) {
      setProgress(DEFAULT_PROGRESS);
    }
  };

  const activeProblem = activeProblemId ? getProblemById(activeProblemId) : undefined;

  return (
    <div className="min-h-[calc(100vh-3.25rem)] bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      {/* Sub-App Sticky Toolbar below StudyOS bar */}
      <header className="sticky top-13 z-20 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <button
            type="button"
            onClick={() => navigateToProblem(null)}
            className="group flex cursor-pointer items-center gap-2.5 text-left"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs transition group-hover:bg-indigo-500">
              <Atom className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-extrabold leading-none tracking-tight text-slate-900 dark:text-white">
                IB Physics SL Calculus Lab
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Zero SUVAT • First-Principles Mechanics
              </div>
            </div>
          </button>

          {/* Compact Problem Quick Switcher on Desktop */}
          <div className="hidden items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1 lg:flex dark:border-slate-800 dark:bg-slate-900/80">
            <button
              type="button"
              onClick={() => navigateToProblem(null)}
              title="IB Physics SL Hub"
              className={`cursor-pointer rounded-lg px-2 py-1 text-xs font-semibold transition ${
                activeProblemId === null
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:bg-white dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              <Home className="h-3.5 w-3.5" />
            </button>
            {PROBLEMS.map((p) => {
              const done = progress.completedProblems.includes(p.id);
              const isCurr = activeProblemId === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => navigateToProblem(p.id)}
                  title={`Problem ${p.id}: ${p.title}`}
                  className={`relative h-7 w-7 cursor-pointer rounded-lg font-mono text-xs font-bold transition ${
                    isCurr
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : done
                        ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-300 dark:hover:bg-emerald-500/30'
                        : 'text-slate-600 hover:bg-white dark:text-slate-400 dark:hover:bg-slate-800'
                  }`}
                >
                  {p.id}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-indigo-300 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-500/40 dark:bg-indigo-500/15 dark:text-indigo-300 dark:hover:bg-indigo-500/25"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Formula Sheet</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {activeProblem ? (
          <ProblemView
            problem={activeProblem}
            progress={progress}
            isDark={dark}
            onBack={() => navigateToProblem(null)}
            onNavigate={(id) => navigateToProblem(id)}
            onToggleComplete={toggleComplete}
            onUpdateRevealed={updateRevealed}
            onAnswerQuiz={answerQuiz}
            onToggleFlashcardMastered={toggleFlashcardMastered}
          />
        ) : (
          <HubView
            problems={PROBLEMS}
            progress={progress}
            onSelectProblem={(id) => navigateToProblem(id)}
            onOpenFormulaSheet={() => setDrawerOpen(true)}
            onResetProgress={resetProgress}
          />
        )}
      </main>

      <FormulaDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  );
};

export default PhysicsLabApp;
