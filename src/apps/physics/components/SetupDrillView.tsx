import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Delete,
  Flame,
  Keyboard,
  LayoutGrid,
  Lightbulb,
  List,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { IB_TOPICS } from '../data/formulaSheet';
import { SETUP_DRILLS, type SetupQuestion } from '../data/setupDrills';
import type { SetupDifficulty, SetupInteractionKind } from '../data/setupTypes';
import { MathBlock, MathInline, RichMathText } from './MathText';

interface Props {
  initialParentFilter?: number | null;
  setupResults: Record<string, 'correct' | 'missed'>;
  onRecordSetupResult: (questionId: string, result: 'correct' | 'missed') => void;
  onResetSetupResults: () => void;
  onOpenParentProblem: (parentId: number) => void;
}

type StatusFilter = 'ALL' | 'UNANSWERED' | 'MISSED';
type ViewMode = 'focus' | 'browse';
type RoundFilter = 'ALL' | 1 | 2;

const LETTERS = ['A', 'B', 'C', 'D'] as const;

const MODE_LABELS: Record<SetupInteractionKind, string> = {
  'fill-blank': 'Fill-Blank',
  'sign-toggle': 'Sign/Term Switch',
  'equation-builder': 'Eq Builder',
  'stage-order': 'Stage Order',
  mcq: 'Hard MCQ',
};

const DIFFICULTY_STYLES: Record<SetupDifficulty, string> = {
  Easy: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  Medium: 'border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  Hard: 'border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-300',
};

function getDisplayOrder(id: string, len: number): number[] {
  const num = parseInt(id.replace(/\D/g, ''), 10) || 1;
  const order = Array.from({ length: len }, (_, i) => i);
  let seed = num * 2654435761;
  for (let i = len - 1; i > 0; i--) {
    seed = (seed ^ (seed >>> 13)) * 1274126177;
    const j = Math.abs(seed) % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

export const SetupDrillView: React.FC<Props> = ({
  initialParentFilter = null,
  setupResults,
  onRecordSetupResult,
  onResetSetupResults,
  onOpenParentProblem,
}) => {
  const [parentFilter, setParentFilter] = useState<number | 'ALL'>(
    initialParentFilter ?? 'ALL',
  );
  const [roundFilter, setRoundFilter] = useState<RoundFilter>('ALL');
  const [diffFilter, setDiffFilter] = useState<SetupDifficulty | 'ALL'>('ALL');
  const [kindFilter, setKindFilter] = useState<SetupInteractionKind | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
  const [viewMode, setViewMode] = useState<ViewMode>('focus');
  const [shuffledSeed, setShuffledSeed] = useState<number>(0);
  const [cursor, setCursor] = useState<number>(0);
  const [hintOpen, setHintOpen] = useState<boolean>(false);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);

  // Per-question live working state (cleared when moving to another question or retrying)
  const [mcqChoice, setMcqChoice] = useState<number | null>(null);
  const [blankChoices, setBlankChoices] = useState<(number | null)[]>([]);
  const [toggleChoices, setToggleChoices] = useState<number[]>([]);
  const [builderSeq, setBuilderSeq] = useState<number[]>([]);
  const [stageSeq, setStageSeq] = useState<number[]>([]);
  const [submittedState, setSubmittedState] = useState<'idle' | 'correct' | 'missed'>('idle');

  useEffect(() => {
    setParentFilter(initialParentFilter ?? 'ALL');
    setCursor(0);
    setHintOpen(false);
  }, [initialParentFilter]);

  const totalCount = SETUP_DRILLS.length;
  const correctCount = useMemo(
    () => SETUP_DRILLS.filter((q) => setupResults[q.id] === 'correct').length,
    [setupResults],
  );
  const answeredCount = useMemo(
    () => SETUP_DRILLS.filter((q) => setupResults[q.id] !== undefined).length,
    [setupResults],
  );
  const missedCount = useMemo(
    () => SETUP_DRILLS.filter((q) => setupResults[q.id] === 'missed').length,
    [setupResults],
  );

  const parentStats = useMemo(() => {
    const map: Record<number, { correct: number; total: number }> = {};
    for (let i = 1; i <= 10; i++) map[i] = { correct: 0, total: 0 };
    SETUP_DRILLS.forEach((q) => {
      map[q.parentId].total += 1;
      if (setupResults[q.id] === 'correct') map[q.parentId].correct += 1;
    });
    return map;
  }, [setupResults]);

  const filtered = useMemo(() => {
    const base = SETUP_DRILLS.filter((q) => {
      if (parentFilter !== 'ALL' && q.parentId !== parentFilter) return false;
      if (roundFilter !== 'ALL' && q.round !== roundFilter) return false;
      if (diffFilter !== 'ALL' && q.difficulty !== diffFilter) return false;
      if (kindFilter !== 'ALL' && q.kind !== kindFilter) return false;
      const res = setupResults[q.id];
      if (statusFilter === 'UNANSWERED' && res !== undefined) return false;
      if (statusFilter === 'MISSED' && res !== 'missed') return false;
      return true;
    });
    if (shuffledSeed === 0) return base;
    const arr = [...base];
    let s = shuffledSeed * 1664525 + 1013904223;
    for (let i = arr.length - 1; i > 0; i--) {
      s = (s * 1664525 + 1013904223) >>> 0;
      const j = s % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [parentFilter, roundFilter, diffFilter, kindFilter, statusFilter, setupResults, shuffledSeed]);

  const safeCursor = filtered.length === 0 ? 0 : Math.min(cursor, filtered.length - 1);
  const current: SetupQuestion | undefined = filtered[safeCursor];

  // Reset per-question interaction buffer whenever the active question changes
  const resetDraftFor = useCallback((q?: SetupQuestion) => {
    setMcqChoice(null);
    setBlankChoices(q && q.kind === 'fill-blank' ? q.blanks.map(() => null) : []);
    // Start toggles deterministically off-correct when possible or at 0
    setToggleChoices(q && q.kind === 'sign-toggle' ? q.toggles.map(() => 0) : []);
    setBuilderSeq([]);
    setStageSeq([]);
    setSubmittedState('idle');
    setHintOpen(false);
  }, []);

  useEffect(() => {
    resetDraftFor(current);
  }, [current?.id, resetDraftFor]);

  const mcqDisplayOrder = useMemo(
    () => (current && current.kind === 'mcq' ? getDisplayOrder(current.id, current.options.length) : []),
    [current],
  );
  const tileDisplayOrder = useMemo(
    () =>
      current && current.kind === 'equation-builder'
        ? getDisplayOrder(current.id, current.tiles.length)
        : [],
    [current],
  );
  const stageDisplayOrder = useMemo(
    () =>
      current && current.kind === 'stage-order'
        ? getDisplayOrder(current.id, current.cards.length)
        : [],
    [current],
  );

  const commitResult = useCallback(
    (q: SetupQuestion, ok: boolean) => {
      const result: 'correct' | 'missed' = ok ? 'correct' : 'missed';
      setSubmittedState(result);
      onRecordSetupResult(q.id, result);
      if (ok) {
        setStreak((prev) => {
          const next = prev + 1;
          setBestStreak((b) => Math.max(b, next));
          return next;
        });
      } else {
        setStreak(0);
      }
    },
    [onRecordSetupResult],
  );

  const checkCurrentNonMcq = useCallback(() => {
    if (!current || current.kind === 'mcq') return;
    if (current.kind === 'fill-blank') {
      if (blankChoices.some((c) => c === null)) return;
      const ok = current.blanks.every((b, idx) => blankChoices[idx] === b.correctIndex);
      commitResult(current, ok);
    } else if (current.kind === 'sign-toggle') {
      const ok = current.toggles.every((t, idx) => toggleChoices[idx] === t.correctIndex);
      commitResult(current, ok);
    } else if (current.kind === 'equation-builder') {
      if (builderSeq.length !== current.slotCount) return;
      const ok = current.validSequences.some(
        (seq) => seq.length === builderSeq.length && seq.every((v, idx) => v === builderSeq[idx]),
      );
      commitResult(current, ok);
    } else if (current.kind === 'stage-order') {
      if (stageSeq.length !== current.correctOrder.length) return;
      const ok = current.correctOrder.every((v, idx) => v === stageSeq[idx]);
      commitResult(current, ok);
    }
  }, [current, blankChoices, toggleChoices, builderSeq, stageSeq, commitResult]);

  const canCheckNonMcq = useMemo(() => {
    if (!current || current.kind === 'mcq') return false;
    if (current.kind === 'fill-blank') return blankChoices.length === current.blanks.length && blankChoices.every((c) => c !== null);
    if (current.kind === 'sign-toggle') return toggleChoices.length === current.toggles.length;
    if (current.kind === 'equation-builder') return builderSeq.length === current.slotCount;
    if (current.kind === 'stage-order') return stageSeq.length === current.correctOrder.length;
    return false;
  }, [current, blankChoices, toggleChoices, builderSeq, stageSeq]);

  const goNext = useCallback(() => {
    if (filtered.length === 0) return;
    setCursor((c) => (c + 1 < filtered.length ? c + 1 : 0));
  }, [filtered.length]);

  const goPrev = useCallback(() => {
    if (filtered.length === 0) return;
    setCursor((c) => (c > 0 ? c - 1 : filtered.length - 1));
  }, [filtered.length]);

  // Keyboard shortcuts tailored to each interaction mode!
  useEffect(() => {
    if (viewMode !== 'focus' || !current) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key.toLowerCase() === 'h') {
        e.preventDefault();
        setHintOpen((v) => !v);
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        if (submittedState !== 'idle') {
          goNext();
        } else if (current.kind !== 'mcq' && canCheckNonMcq) {
          checkCurrentNonMcq();
        }
        return;
      }
      if (e.key === 'Backspace' && submittedState === 'idle') {
        if (current.kind === 'equation-builder' && builderSeq.length > 0) {
          e.preventDefault();
          setBuilderSeq((prev) => prev.slice(0, -1));
        } else if (current.kind === 'stage-order' && stageSeq.length > 0) {
          e.preventDefault();
          setStageSeq((prev) => prev.slice(0, -1));
        }
        return;
      }

      const digit = Number(e.key);
      if (digit >= 1 && digit <= 9 && submittedState === 'idle') {
        if (current.kind === 'mcq' && digit <= mcqDisplayOrder.length) {
          e.preventDefault();
          const orig = mcqDisplayOrder[digit - 1];
          setMcqChoice(orig);
          commitResult(current, orig === current.correctIndex);
        } else if (current.kind === 'fill-blank') {
          // Fill first empty blank (or blank 0 if single-blank)
          const targetBlank =
            current.blanks.length === 1
              ? 0
              : blankChoices.findIndex((c) => c === null);
          if (targetBlank >= 0 && digit <= current.blanks[targetBlank].choices.length) {
            e.preventDefault();
            setBlankChoices((prev) => {
              const next = [...prev];
              next[targetBlank] = digit - 1;
              return next;
            });
          }
        } else if (current.kind === 'sign-toggle' && digit <= current.toggles.length) {
          e.preventDefault();
          const tIdx = digit - 1;
          setToggleChoices((prev) => {
            const next = [...prev];
            const len = current.toggles[tIdx].choices.length;
            next[tIdx] = ((next[tIdx] ?? 0) + 1) % len;
            return next;
          });
        } else if (current.kind === 'equation-builder' && digit <= tileDisplayOrder.length) {
          e.preventDefault();
          const origTile = tileDisplayOrder[digit - 1];
          if (!builderSeq.includes(origTile) && builderSeq.length < current.slotCount) {
            setBuilderSeq((prev) => [...prev, origTile]);
          }
        } else if (current.kind === 'stage-order' && digit <= stageDisplayOrder.length) {
          e.preventDefault();
          const origCard = stageDisplayOrder[digit - 1];
          setStageSeq((prev) => {
            if (prev.includes(origCard)) return prev.filter((x) => x !== origCard);
            if (prev.length >= current.correctOrder.length) return prev;
            return [...prev, origCard];
          });
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    viewMode,
    current,
    submittedState,
    canCheckNonMcq,
    checkCurrentNonMcq,
    commitResult,
    goNext,
    goPrev,
    mcqDisplayOrder,
    tileDisplayOrder,
    stageDisplayOrder,
    blankChoices,
    builderSeq,
    stageSeq,
  ]);

  const pct = Math.round((correctCount / totalCount) * 100);

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200/80 pb-5 dark:border-white/[0.08]">
        <div className="space-y-1.5">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
            IB Physics SL • 200 Full Standalone Problems • 5 Interactive Modes • Zero SUVAT &amp; Zero Calculus
          </div>
          <h1 className="text-2xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-3xl dark:text-white">
            200 Exam Setup Drills
          </h1>
          <p className="max-w-2xl text-sm text-slate-500 dark:text-slate-400">
            20 complete, self-contained exam problems for every core topic (P1–P10). Easy &amp;
            Medium problems use interactive Equation Builders, Fill-in-Blanks, Sign/Term Switches,
            and Stage Sequencers—with Multiple Choice reserved strictly for Hard problems.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2 font-mono text-xs dark:border-white/[0.09] dark:bg-white/[0.03]">
            <span className="text-slate-600 dark:text-slate-300">
              <strong className="text-slate-950 dark:text-white">
                {correctCount}/{totalCount}
              </strong>{' '}
              mastered
            </span>
            <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
            {streak > 0 && (
              <span className="inline-flex items-center gap-1 font-semibold text-amber-600 dark:text-amber-400">
                <Flame className="h-3.5 w-3.5" />
                {streak}
              </span>
            )}
          </div>

          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Reset all 200 setup drill results?')) {
                  onResetSetupResults();
                  setStreak(0);
                  setCursor(0);
                  resetDraftFor(current);
                }
              }}
              title="Reset setup drill results"
              className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-slate-200/90 bg-white px-2.5 py-2 text-xs font-semibold text-slate-500 transition hover:border-rose-300 hover:text-rose-500 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-400"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </header>

      {/* Filter & Mode Controls */}
      <div className="space-y-2.5">
        {/* Row 1: Parent P1–P10 Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setParentFilter('ALL');
              setCursor(0);
            }}
            className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition ${
              parentFilter === 'ALL'
                ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                : 'border border-slate-200/90 bg-white text-slate-600 hover:border-slate-300 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300'
            }`}
          >
            All {totalCount}
          </button>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
            const st = parentStats[num];
            const allRight = st && st.correct === st.total && st.total > 0;
            const active = parentFilter === num;
            return (
              <button
                key={num}
                type="button"
                onClick={() => {
                  setParentFilter(num);
                  setCursor(0);
                }}
                title={`P${num}: ${st?.correct ?? 0}/${st?.total ?? 20} mastered`}
                className={`cursor-pointer rounded-full px-2.5 py-1 font-mono text-xs font-semibold transition ${
                  active
                    ? 'bg-violet-600 text-white'
                    : allRight
                      ? 'border border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                      : 'border border-slate-200/90 bg-white text-slate-600 hover:border-violet-400/50 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300'
                }`}
              >
                P{num}
                <span className="ml-1 opacity-65">
                  {st?.correct ?? 0}/{st?.total ?? 20}
                </span>
              </button>
            );
          })}
        </div>

        {/* Row 2: Round, Difficulty & Interaction Mode Filters */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ['ALL', 'Both Rounds'],
              [1, 'Round 1 (1–100)'],
              [2, 'Round 2 (101–200)'],
            ] as const
          ).map(([rKey, label]) => (
            <button
              key={String(rKey)}
              type="button"
              onClick={() => {
                setRoundFilter(rKey);
                setCursor(0);
              }}
              className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                roundFilter === rKey
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                  : 'border border-slate-200/90 bg-white text-slate-600 hover:border-slate-300 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}

          <span className="mx-0.5 h-4 w-px bg-slate-200 dark:bg-white/10" />

          {(['ALL', 'Easy', 'Medium', 'Hard'] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => {
                setDiffFilter(d);
                setCursor(0);
              }}
              className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                diffFilter === d
                  ? 'bg-violet-600 text-white'
                  : 'border border-slate-200/90 bg-white text-slate-600 hover:border-violet-400/50 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300'
              }`}
            >
              {d === 'ALL' ? 'All Levels' : d}
            </button>
          ))}

          <span className="mx-0.5 h-4 w-px bg-slate-200 dark:bg-white/10" />

          {(
            [
              ['ALL', 'All Modes'],
              ['fill-blank', 'Fill-Blank'],
              ['sign-toggle', 'Switchboard'],
              ['equation-builder', 'Eq Builder'],
              ['stage-order', 'Stage Order'],
              ['mcq', 'Hard MCQ'],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setKindFilter(k);
                setCursor(0);
              }}
              className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                kindFilter === k
                  ? 'bg-emerald-600 text-white'
                  : 'border border-slate-200/90 bg-white text-slate-600 hover:border-emerald-400/50 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Row 3: View Mode, Status Filter, Shuffle, Keyboard Help */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <div className="inline-flex rounded-xl border border-slate-200/90 bg-slate-100/80 p-0.5 dark:border-white/[0.08] dark:bg-white/[0.04]">
              <button
                type="button"
                onClick={() => setViewMode('focus')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  viewMode === 'focus'
                    ? 'bg-white text-slate-950 shadow-2xs dark:bg-white dark:text-slate-950'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-400'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                Focus Drill
              </button>
              <button
                type="button"
                onClick={() => setViewMode('browse')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  viewMode === 'browse'
                    ? 'bg-white text-slate-950 shadow-2xs dark:bg-white dark:text-slate-950'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-400'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                Browse ({filtered.length})
              </button>
            </div>

            {(
              [
                ['ALL', 'All'],
                ['UNANSWERED', `Unanswered (${totalCount - answeredCount})`],
                ['MISSED', `Missed (${missedCount})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setStatusFilter(key);
                  setCursor(0);
                }}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition ${
                  statusFilter === key
                    ? 'bg-amber-500 text-slate-950'
                    : 'border border-slate-200/90 bg-white text-slate-600 hover:border-slate-300 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => {
                setShuffledSeed((s) => (s === 0 ? Math.floor(Date.now() % 100000) + 1 : s + 1));
                setCursor(0);
              }}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition ${
                shuffledSeed > 0
                  ? 'border border-violet-500/40 bg-violet-500/12 text-violet-700 dark:text-violet-300'
                  : 'border border-slate-200/90 bg-white text-slate-600 hover:border-violet-400 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300'
              }`}
            >
              <Shuffle className="h-3 w-3" />
              {shuffledSeed > 0 ? 'Reshuffle' : 'Shuffle'}
            </button>
          </div>

          {viewMode === 'focus' && (
            <div className="hidden items-center gap-1.5 font-mono text-[11px] text-slate-400 lg:inline-flex">
              <Keyboard className="h-3.5 w-3.5" />
              <span>1–7 pick/toggle • Backspace undo • H hint • Enter check/next • ←/→ nav</span>
            </div>
          )}
        </div>
      </div>

      {/* Empty Filter State */}
      {filtered.length === 0 ? (
        <div className="space-y-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.07] p-8 text-center">
          <div className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
            No setup drills match your current filter combination.
          </div>
          <button
            type="button"
            onClick={() => {
              setParentFilter('ALL');
              setRoundFilter('ALL');
              setDiffFilter('ALL');
              setKindFilter('ALL');
              setStatusFilter('ALL');
              setCursor(0);
            }}
            className="cursor-pointer rounded-xl bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
          >
            Reset Filters (Show All {totalCount})
          </button>
        </div>
      ) : viewMode === 'focus' && current ? (
        /* FOCUS DRILL MODE */
        <article className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs dark:border-white/[0.09] dark:bg-[#0d1017]/95">
          {/* Card Header Meta */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/75 px-5 py-3 dark:border-white/[0.07] dark:bg-white/[0.02]">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded-md bg-slate-950 px-2 py-0.5 font-mono text-xs font-bold text-white dark:bg-white/15">
                {current.id}
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                R{current.round} • {safeCursor + 1}/{filtered.length}
              </span>
              <span
                className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${DIFFICULTY_STYLES[current.difficulty]}`}
              >
                {current.difficulty}
              </span>
              <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-700 dark:text-indigo-300">
                {MODE_LABELS[current.kind]}
              </span>
              <button
                type="button"
                onClick={() => onOpenParentProblem(current.parentId)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-violet-700 transition hover:bg-violet-500/20 dark:text-violet-300"
              >
                <span>
                  P{String(current.parentId).padStart(2, '0')}
                </span>
                <ArrowUpRight className="h-3 w-3 shrink-0" />
              </button>
              <span className="rounded-full border border-slate-200/80 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-300">
                {current.skillTag}
              </span>
              {current.ibTopics.map((tid) => (
                <span
                  key={tid}
                  className={`rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${IB_TOPICS[tid].badgeClass}`}
                >
                  {tid}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setHintOpen((v) => !v)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-amber-400 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-200"
            >
              <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
              {hintOpen ? 'Hide Hint (H)' : 'Hint (H)'}
            </button>
          </div>

          {/* Card Body */}
          <div className="space-y-5 p-5 sm:p-6">
            {/* Full Standalone Exam Problem Statement */}
            <div className="space-y-2.5">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/75 px-4 py-3.5 text-sm leading-relaxed text-slate-800 dark:border-white/[0.07] dark:bg-white/[0.025] dark:text-slate-200">
                <RichMathText text={current.prompt} />
              </div>
              <h2 className="text-base font-semibold leading-snug text-slate-950 dark:text-white">
                <RichMathText text={current.question} />
              </h2>
            </div>

            {hintOpen && (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/[0.07] px-4 py-3 text-xs leading-relaxed text-amber-950 dark:text-amber-200">
                <strong>Setup Hint:</strong> <RichMathText text={current.hint} />
              </div>
            )}

            {/* ============================================================ */}
            {/* MODE 1: FILL-IN-THE-BLANK (Easy / Medium)                    */}
            {/* ============================================================ */}
            {current.kind === 'fill-blank' && (() => {
              const assembledTex = current.segments
                .map((seg, sIdx) => {
                  const blank = current.blanks[sIdx];
                  if (!blank) return seg;
                  const picked = blankChoices[sIdx];
                  const isBlankCorrect = picked === blank.correctIndex;
                  const color =
                    submittedState !== 'idle'
                      ? isBlankCorrect
                        ? '#10b981'
                        : '#f43f5e'
                      : '#7c3aed';
                  const inner =
                    picked !== null && picked !== undefined
                      ? blank.choices[picked]
                      : `\\text{?}_{${sIdx + 1}}`;
                  return `${seg}{\\color{${color}}\\boxed{${inner}}}`;
                })
                .join('');

              return (
                <div className="space-y-4">
                  <MathBlock
                    tex={assembledTex}
                    label="Live Equation Setup (Fill Highlighted Box)"
                    className="my-0! border-indigo-200/80! bg-indigo-50/50! text-center dark:border-indigo-500/25! dark:bg-slate-900/90!"
                  />

                  <div className="space-y-3">
                    {current.blanks.map((blank, bIdx) => (
                      <div key={bIdx} className="space-y-1.5">
                        <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {current.blanks.length > 1 ? `Blank ${bIdx + 1}: ` : ''}
                          {blank.label}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {blank.choices.map((ch, cIdx) => {
                            const selected = blankChoices[bIdx] === cIdx;
                            const isRight = cIdx === blank.correctIndex;
                            let cls =
                              'border-slate-200/90 bg-white hover:border-violet-400 dark:border-white/[0.09] dark:bg-white/[0.04] dark:hover:border-violet-400';
                            if (submittedState !== 'idle') {
                              if (isRight) cls = 'border-emerald-500 bg-emerald-500/15 ring-1 ring-emerald-500/40';
                              else if (selected) cls = 'border-rose-500 bg-rose-500/15';
                              else cls = 'border-slate-200/50 opacity-50 dark:border-white/[0.05]';
                            } else if (selected) {
                              cls = 'border-violet-600 bg-violet-500/15 ring-1 ring-violet-500/40';
                            }
                            return (
                              <button
                                key={cIdx}
                                type="button"
                                disabled={submittedState !== 'idle'}
                                onClick={() =>
                                  setBlankChoices((prev) => {
                                    const next = [...prev];
                                    next[bIdx] = cIdx;
                                    return next;
                                  })
                                }
                                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-sm text-slate-900 transition disabled:cursor-default dark:text-slate-100 ${cls}`}
                              >
                                {current.blanks.length === 1 && (
                                  <span className="font-mono text-[10px] font-bold text-slate-400">
                                    {cIdx + 1}
                                  </span>
                                )}
                                <MathInline tex={ch} />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}

            {/* ============================================================ */}
            {/* MODE 2: SIGN & TERM SWITCHBOARD (Easy / Medium)              */}
            {/* ============================================================ */}
            {current.kind === 'sign-toggle' && (() => {
              const assembledTex = current.segments
                .map((seg, sIdx) => {
                  const tog = current.toggles[sIdx];
                  if (!tog) return seg;
                  const picked = toggleChoices[sIdx] ?? 0;
                  const isRight = picked === tog.correctIndex;
                  const color =
                    submittedState !== 'idle'
                      ? isRight
                        ? '#10b981'
                        : '#f43f5e'
                      : '#7c3aed';
                  return `${seg}{\\color{${color}}\\boxed{${tog.choices[picked]}}}`;
                })
                .join('');

              return (
                <div className="space-y-4">
                  <MathBlock
                    tex={assembledTex}
                    label="Live Equation Switchboard (Flip Switches Below or Press 1–3)"
                    className="my-0! border-indigo-200/80! bg-indigo-50/50! text-center dark:border-indigo-500/25! dark:bg-slate-900/90!"
                  />

                  {/* Direct 1-click toggle selectors below */}
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {current.toggles.map((tog, tIdx) => (
                      <div
                        key={tIdx}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5 dark:border-white/[0.07] dark:bg-white/[0.025]"
                      >
                        <span className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                          Switch {tIdx + 1}: {tog.label}
                        </span>
                        <div className="inline-flex gap-1">
                          {tog.choices.map((ch, cIdx) => {
                            const active = (toggleChoices[tIdx] ?? 0) === cIdx;
                            const right = cIdx === tog.correctIndex;
                            let cls =
                              'border-slate-200 bg-white text-slate-700 hover:border-violet-400 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200';
                            if (submittedState !== 'idle') {
                              if (right) cls = 'border-emerald-500 bg-emerald-600 text-white';
                              else if (active) cls = 'border-rose-500 bg-rose-600 text-white';
                              else cls = 'border-slate-200/50 opacity-45 dark:border-white/[0.05]';
                            } else if (active) {
                              cls = 'border-violet-600 bg-violet-600 text-white';
                            }
                            return (
                              <button
                                key={cIdx}
                                type="button"
                                disabled={submittedState !== 'idle'}
                                onClick={() =>
                                  setToggleChoices((prev) => {
                                    const next = [...prev];
                                    next[tIdx] = cIdx;
                                    return next;
                                  })
                                }
                                className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-semibold transition disabled:cursor-default ${cls}`}
                              >
                                <MathInline tex={ch} />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}

            {/* ============================================================ */}
            {/* MODE 3: EQUATION BUILDER (Medium)                            */}
            {/* ============================================================ */}
            {current.kind === 'equation-builder' && (
              <div className="space-y-4">
                {/* Target Equation Tray */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Build the Setup Equation ({builderSeq.length}/{current.slotCount} tiles placed)
                    </span>
                    {builderSeq.length > 0 && submittedState === 'idle' && (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setBuilderSeq((prev) => prev.slice(0, -1))}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-600 hover:border-slate-300 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                        >
                          <Delete className="h-3 w-3" />
                          Undo
                        </button>
                        <button
                          type="button"
                          onClick={() => setBuilderSeq([])}
                          className="cursor-pointer rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-600 hover:border-rose-300 hover:text-rose-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                        >
                          Clear
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex min-h-[4.25rem] flex-wrap items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-violet-400/50 bg-violet-50/40 px-4 py-3 dark:border-violet-500/35 dark:bg-violet-950/20">
                    {Array.from({ length: current.slotCount }).map((_, slotIdx) => {
                      const tileOrigIdx = builderSeq[slotIdx];
                      const hasTile = tileOrigIdx !== undefined;
                      return (
                        <button
                          key={slotIdx}
                          type="button"
                          disabled={!hasTile || submittedState !== 'idle'}
                          onClick={() =>
                            setBuilderSeq((prev) => prev.filter((_, i) => i !== slotIdx))
                          }
                          className={`inline-flex min-w-[3.2rem] items-center justify-center rounded-xl border px-3 py-2 text-sm transition ${
                            hasTile
                              ? submittedState === 'correct'
                                ? 'border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200'
                                : submittedState === 'missed'
                                  ? 'border-rose-500 bg-rose-500/15 text-rose-900 dark:text-rose-200'
                                  : 'cursor-pointer border-violet-500 bg-white text-slate-900 shadow-2xs hover:border-rose-400 dark:bg-slate-900 dark:text-white'
                              : 'border-dashed border-slate-300 bg-white/50 text-slate-400 dark:border-white/15 dark:bg-white/[0.02]'
                          }`}
                        >
                          {hasTile ? (
                            <MathInline tex={current.tiles[tileOrigIdx]} />
                          ) : (
                            <span className="font-mono text-xs">{slotIdx + 1}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Clickable Tile Bank */}
                <div className="space-y-1.5">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    LaTeX Tile Bank (Click or Press 1–{tileDisplayOrder.length})
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {tileDisplayOrder.map((origTileIdx, dispPos) => {
                      const used = builderSeq.includes(origTileIdx);
                      return (
                        <button
                          key={origTileIdx}
                          type="button"
                          disabled={
                            used ||
                            submittedState !== 'idle' ||
                            builderSeq.length >= current.slotCount
                          }
                          onClick={() => setBuilderSeq((prev) => [...prev, origTileIdx])}
                          className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-sm transition ${
                            used
                              ? 'cursor-default border-slate-200/60 bg-slate-100/70 opacity-35 dark:border-white/[0.06] dark:bg-white/[0.02]'
                              : 'border-slate-200/90 bg-white text-slate-900 hover:border-violet-500 hover:bg-violet-50/50 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-100 dark:hover:border-violet-400'
                          }`}
                        >
                          <span className="font-mono text-[10px] font-bold text-slate-400">
                            {dispPos + 1}
                          </span>
                          <MathInline tex={current.tiles[origTileIdx]} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* MODE 4: STAGE SEQUENCER (Medium)                             */}
            {/* ============================================================ */}
            {current.kind === 'stage-order' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Select &amp; Order Exactly {current.correctOrder.length} Valid Stages (Leave Out
                    Trap Cards!) — {stageSeq.length}/{current.correctOrder.length} picked
                  </span>
                  {stageSeq.length > 0 && submittedState === 'idle' && (
                    <button
                      type="button"
                      onClick={() => setStageSeq([])}
                      className="cursor-pointer rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:border-rose-300 hover:text-rose-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                    >
                      Clear Order
                    </button>
                  )}
                </div>

                <div className="space-y-2">
                  {stageDisplayOrder.map((origCardIdx, dispPos) => {
                    const orderPos = stageSeq.indexOf(origCardIdx);
                    const picked = orderPos !== -1;
                    const expectedPos = current.correctOrder.indexOf(origCardIdx);
                    const isPartOfSolution = expectedPos !== -1;

                    let cls =
                      'border-slate-200/90 bg-slate-50/60 hover:border-violet-400 dark:border-white/[0.09] dark:bg-white/[0.025]';
                    if (submittedState !== 'idle') {
                      if (isPartOfSolution && orderPos === expectedPos) {
                        cls = 'border-emerald-500/70 bg-emerald-500/[0.1]';
                      } else if (picked && !isPartOfSolution) {
                        cls = 'border-rose-500/70 bg-rose-500/[0.1]';
                      } else if (isPartOfSolution) {
                        cls = 'border-amber-500/70 bg-amber-500/[0.08]';
                      } else {
                        cls = 'border-slate-200/50 opacity-45 dark:border-white/[0.05]';
                      }
                    } else if (picked) {
                      cls = 'border-violet-500 bg-violet-500/12 ring-1 ring-violet-500/35';
                    }

                    return (
                      <button
                        key={origCardIdx}
                        type="button"
                        disabled={submittedState !== 'idle'}
                        onClick={() =>
                          setStageSeq((prev) => {
                            if (prev.includes(origCardIdx)) {
                              return prev.filter((x) => x !== origCardIdx);
                            }
                            if (prev.length >= current.correctOrder.length) return prev;
                            return [...prev, origCardIdx];
                          })
                        }
                        className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-left transition disabled:cursor-default ${cls}`}
                      >
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                            picked
                              ? 'bg-violet-600 text-white'
                              : 'bg-slate-200/80 text-slate-600 dark:bg-white/10 dark:text-slate-300'
                          }`}
                        >
                          {picked ? `#${orderPos + 1}` : dispPos + 1}
                        </span>
                        <span className="min-w-0 flex-1 text-sm leading-relaxed text-slate-900 dark:text-slate-100">
                          <RichMathText text={current.cards[origCardIdx]} />
                        </span>
                        {submittedState !== 'idle' && (
                          <span className="shrink-0 font-mono text-[10.5px] font-bold">
                            {isPartOfSolution ? (
                              <span className="text-emerald-600 dark:text-emerald-400">
                                Step {expectedPos + 1}
                              </span>
                            ) : (
                              <span className="text-rose-500">Trap</span>
                            )}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* MODE 5: HARD MCQ (Hard ONLY)                                 */}
            {/* ============================================================ */}
            {current.kind === 'mcq' && (
              <div className="grid grid-cols-1 gap-2.5">
                {mcqDisplayOrder.map((origIdx, dispPos) => {
                  const opt = current.options[origIdx];
                  const selected = mcqChoice === origIdx;
                  const correctChoice = origIdx === current.correctIndex;
                  const hasAnswered = submittedState !== 'idle';

                  let cls =
                    'border-slate-200/90 bg-slate-50/60 hover:border-violet-400/70 hover:bg-white dark:border-white/[0.09] dark:bg-white/[0.025] dark:hover:border-violet-400/50 dark:hover:bg-white/[0.05]';
                  if (hasAnswered) {
                    if (correctChoice) {
                      cls = 'border-emerald-500/70 bg-emerald-500/[0.1] ring-1 ring-emerald-500/35';
                    } else if (selected) {
                      cls = 'border-rose-500/70 bg-rose-500/[0.1] ring-1 ring-rose-500/35';
                    } else {
                      cls = 'border-slate-200/60 bg-slate-50/40 opacity-55 dark:border-white/[0.06]';
                    }
                  }

                  return (
                    <button
                      key={origIdx}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => {
                        setMcqChoice(origIdx);
                        commitResult(current, origIdx === current.correctIndex);
                      }}
                      className={`group flex w-full cursor-pointer items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left transition disabled:cursor-default ${cls}`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                          hasAnswered && correctChoice
                            ? 'bg-emerald-600 text-white'
                            : hasAnswered && selected
                              ? 'bg-rose-600 text-white'
                              : 'bg-slate-200/80 text-slate-700 group-hover:bg-violet-600 group-hover:text-white dark:bg-white/10 dark:text-slate-200'
                        }`}
                      >
                        {dispPos + 1}
                      </span>
                      <span className="min-w-0 flex-1 overflow-x-auto text-sm leading-relaxed text-slate-900 dark:text-slate-100">
                        <RichMathText text={opt} />
                      </span>
                      <span className="shrink-0 font-mono text-[11px] font-semibold text-slate-400">
                        {hasAnswered && correctChoice ? (
                          <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500" />
                        ) : hasAnswered && selected ? (
                          <XCircle className="h-4.5 w-4.5 text-rose-500" />
                        ) : (
                          LETTERS[dispPos]
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Check Action Button for Non-MCQ Modes */}
            {current.kind !== 'mcq' && submittedState === 'idle' && (
              <div className="flex items-center justify-end">
                <button
                  type="button"
                  disabled={!canCheckNonMcq}
                  onClick={checkCurrentNonMcq}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-slate-950 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-35 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                >
                  <Check className="h-3.5 w-3.5" />
                  Check Setup (Enter)
                </button>
              </div>
            )}

            {/* Instant Feedback & Full Formula */}
            {submittedState !== 'idle' && (
              <div
                className={`space-y-3 rounded-2xl border p-4 ${
                  submittedState === 'correct'
                    ? 'border-emerald-500/35 bg-emerald-500/[0.06]'
                    : 'border-rose-500/35 bg-rose-500/[0.06]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div
                    className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${
                      submittedState === 'correct'
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {submittedState === 'correct' ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Locked In — Exact Exam Setup!
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" />
                        Not Quite — Inspect the Exact Setup Below
                      </>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {bestStreak >= 3 && (
                      <span className="font-mono text-[11px] text-amber-600 dark:text-amber-400">
                        Best streak: {bestStreak}
                      </span>
                    )}
                    {submittedState === 'missed' && (
                      <button
                        type="button"
                        onClick={() => resetDraftFor(current)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-violet-400 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200"
                      >
                        <RotateCcw className="h-3 w-3" />
                        Retry Setup
                      </button>
                    )}
                  </div>
                </div>

                <MathBlock
                  tex={current.formulaUsed}
                  label="Full General Formula / Setup"
                  className="my-2! border-violet-300/80! bg-white/90! dark:border-violet-500/35! dark:bg-[#080a0f]!"
                />

                <p className="text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                  <strong>Why it works:</strong> <RichMathText text={current.explanation} />
                </p>

                <div className="flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/[0.08] px-3 py-2 text-xs leading-relaxed text-amber-950 dark:text-amber-200">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                  <span>
                    <strong>Exam Trap:</strong> <RichMathText text={current.trapNote} />
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Prev / Next Bar */}
          <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/60 px-5 py-3 dark:border-white/[0.07] dark:bg-white/[0.02]">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Prev
            </button>

            <span className="font-mono text-xs text-slate-400">
              {current.id} • {safeCursor + 1} of {filtered.length}
            </span>

            <button
              type="button"
              onClick={goNext}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-violet-500"
            >
              Next Setup
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </article>
      ) : (
        /* BROWSE ALL MODE */
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {filtered.map((q, idx) => {
            const res = setupResults[q.id];
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setCursor(idx);
                  setViewMode('focus');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition ${
                  res === 'correct'
                    ? 'border-emerald-500/40 bg-emerald-500/[0.04] hover:border-emerald-500/70'
                    : res === 'missed'
                      ? 'border-rose-500/40 bg-rose-500/[0.04] hover:border-rose-500/70'
                      : 'border-slate-200/90 bg-white hover:border-violet-400/60 dark:border-white/[0.08] dark:bg-[#0d1017]/90'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-md bg-slate-900 px-1.5 py-0.5 font-mono text-[10.5px] font-bold text-white dark:bg-white/15">
                        {q.id}
                      </span>
                      <span className="font-mono text-[10.5px] font-semibold text-violet-600 dark:text-violet-400">
                        P{String(q.parentId).padStart(2, '0')}
                      </span>
                      <span
                        className={`rounded-full border px-1.5 py-0.5 font-mono text-[9.5px] font-bold uppercase ${DIFFICULTY_STYLES[q.difficulty]}`}
                      >
                        {q.difficulty}
                      </span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[9.5px] text-slate-600 dark:bg-white/[0.07] dark:text-slate-300">
                        {MODE_LABELS[q.kind]}
                      </span>
                    </div>
                    {res === 'correct' ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                    ) : res === 'missed' ? (
                      <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                    ) : (
                      <span className="font-mono text-[10px] text-slate-400">Drill →</span>
                    )}
                  </div>
                  <p className="line-clamp-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    <RichMathText text={q.prompt} />
                  </p>
                </div>
                <div className="mt-2.5 border-t border-slate-100 pt-2 text-xs font-semibold text-slate-900 group-hover:text-violet-600 dark:border-white/[0.06] dark:text-white dark:group-hover:text-violet-400">
                  <RichMathText text={q.question} />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
