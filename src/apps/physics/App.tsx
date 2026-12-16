import React, { useEffect, useState } from 'react';
import { Atom, BookOpen, Home, Layers } from 'lucide-react';
import { PROBLEMS, getProblemById } from './data/problems';
import type { ProgressState } from './types';
import { HubView } from './components/HubView';
import { ProblemView } from './components/ProblemView';
import { ReinforcementView } from './components/ReinforcementView';
import { FormulaDrawer } from './components/FormulaDrawer';

const PROGRESS_KEY = 'ib_phys_sl_calc_progress_v1';

const DEFAULT_PROGRESS: ProgressState = {
  completedProblems: [],
  revealedSteps: {},
  quizAnswers: {},
  masteredFlashcards: [],
  masteredReinforcement: [],
};

export interface PhysicsLabAppProps {
  subRoute?: string;
  onSubRouteChange?: (subRoute: string) => void;
  dark: boolean;
}

function parseSubRoute(sub?: string): {
  mode: 'core' | 'practice';
  problemId: number | null;
  practiceParent: number | null;
} {
  if (!sub) return { mode: 'core', problemId: null, practiceParent: null };
  if (sub === 'practice') {
    return { mode: 'practice', problemId: null, practiceParent: null };
  }
  const pMatch = sub.match(/^practice\/p(\d+)$/);
  if (pMatch) {
    const n = parseInt(pMatch[1], 10);
    return {
      mode: 'practice',
      problemId: null,
      practiceParent: n >= 1 && n <= 10 ? n : null,
    };
  }
  const m = sub.match(/^problem-(\d+)$/);
  if (m) {
    const n = parseInt(m[1], 10);
    return {
      mode: 'core',
      problemId: n >= 1 && n <= 10 ? n : null,
      practiceParent: null,
    };
  }
  return { mode: 'core', problemId: null, practiceParent: null };
}

export const PhysicsLabApp: React.FC<PhysicsLabAppProps> = ({
  subRoute = '',
  onSubRouteChange,
  dark,
}) => {
  const parsed = parseSubRoute(subRoute);
  const [mode, setMode] = useState<'core' | 'practice'>(parsed.mode);
  const [activeProblemId, setActiveProblemId] = useState<number | null>(parsed.problemId);
  const [practiceParent, setPracticeParent] = useState<number | null>(parsed.practiceParent);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const next = parseSubRoute(subRoute);
    setMode(next.mode);
    setActiveProblemId(next.problemId);
    setPracticeParent(next.practiceParent);
  }, [subRoute]);

  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return DEFAULT_PROGRESS;
      const saved = JSON.parse(raw);
      return {
        completedProblems: Array.isArray(saved.completedProblems) ? saved.completedProblems : [],
        revealedSteps: saved.revealedSteps || {},
        quizAnswers: saved.quizAnswers || {},
        masteredFlashcards: Array.isArray(saved.masteredFlashcards)
          ? saved.masteredFlashcards
          : [],
        masteredReinforcement: Array.isArray(saved.masteredReinforcement)
          ? saved.masteredReinforcement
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
    setMode('core');
    setActiveProblemId(id);
    setPracticeParent(null);
    onSubRouteChange?.(id ? `problem-${id}` : '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToPractice = (parentId: number | null = null) => {
    setMode('practice');
    setActiveProblemId(null);
    setPracticeParent(parentId);
    onSubRouteChange?.(parentId ? `practice/p${parentId}` : 'practice');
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

  const toggleReinforcementMastered = (id: string) => {
    setProgress((prev) => {
      const curr = prev.masteredReinforcement || [];
      const exists = curr.includes(id);
      return {
        ...prev,
        masteredReinforcement: exists ? curr.filter((c) => c !== id) : [...curr, id],
      };
    });
  };

  const resetProgress = () => {
    if (
      window.confirm(
        'Reset all completed problems, revealed steps, quiz scores, flashcards, and reinforcement checkmarks?',
      )
    ) {
      setProgress(DEFAULT_PROGRESS);
    }
  };

  const activeProblem = activeProblemId ? getProblemById(activeProblemId) : undefined;
  const masteredReinforcement = progress.masteredReinforcement || [];

  return (
    <div className="os-dot-grid min-h-[calc(100vh-3.25rem)] bg-[#fbfbfd] text-slate-900 transition-colors duration-200 dark:bg-[#07080b] dark:text-slate-100">
      {/* Clean Sub-Toolbar below StudyOS bar */}
      <header className="os-glass sticky top-13 z-20 border-b border-slate-200/80 dark:border-white/[0.08]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2.5 px-4 py-2 sm:px-6">
          {/* Left: Brand + Core 10 vs 20 Reinforcement Tab Switcher */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigateToProblem(null)}
              className="group flex cursor-pointer items-center gap-2 text-left"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-500/15 text-violet-600 ring-1 ring-violet-500/25 transition dark:text-violet-400">
                <Atom className="h-4 w-4" />
              </div>
              <span className="hidden text-xs font-semibold tracking-tight text-slate-900 sm:inline dark:text-white">
                IB Physics SL
              </span>
            </button>

            <div className="inline-flex items-center rounded-xl border border-slate-200/90 bg-slate-100/80 p-0.5 dark:border-white/[0.08] dark:bg-white/[0.04]">
              <button
                type="button"
                onClick={() => navigateToProblem(null)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  mode === 'core'
                    ? 'bg-white text-slate-950 shadow-2xs dark:bg-white dark:text-slate-950'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Home className="h-3.5 w-3.5" />
                Core 10
              </button>
              <button
                type="button"
                onClick={() => navigateToPractice(null)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  mode === 'practice'
                    ? 'bg-violet-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>20 Practice Variants</span>
                <span
                  className={`rounded px-1 font-mono text-[10px] ${
                    mode === 'practice'
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-200/80 text-slate-600 dark:bg-white/10 dark:text-slate-300'
                  }`}
                >
                  {masteredReinforcement.length}/20
                </span>
              </button>
            </div>
          </div>

          {/* Center: Compact 1–10 Quick Switcher (only in Core mode on desktop) */}
          {mode === 'core' && (
            <div className="hidden items-center gap-1 rounded-xl border border-slate-200/90 bg-slate-100/80 p-0.5 xl:flex dark:border-white/[0.08] dark:bg-white/[0.04]">
              {PROBLEMS.map((p) => {
                const done = progress.completedProblems.includes(p.id);
                const isCurr = activeProblemId === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => navigateToProblem(p.id)}
                    title={`Problem ${p.id}`}
                    className={`h-7 w-7 cursor-pointer rounded-lg font-mono text-xs font-semibold transition ${
                      isCurr
                        ? 'bg-violet-600 text-white shadow-2xs'
                        : done
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'text-slate-500 hover:bg-white hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.08] dark:hover:text-white'
                    }`}
                  >
                    {p.id}
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-violet-400/60 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-200"
          >
            <BookOpen className="h-3.5 w-3.5 text-violet-500" />
            <span>Formula Sheet</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {mode === 'practice' ? (
          <ReinforcementView
            initialParentFilter={practiceParent}
            masteredIds={masteredReinforcement}
            onToggleMastered={toggleReinforcementMastered}
            onOpenParentProblem={(parentId) => navigateToProblem(parentId)}
          />
        ) : activeProblem ? (
          <ProblemView
            problem={activeProblem}
            progress={progress}
            isDark={dark}
            onBack={() => navigateToProblem(null)}
            onNavigate={(id) => navigateToProblem(id)}
            onOpenPracticeForParent={(id) => navigateToPractice(id)}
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
