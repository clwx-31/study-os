import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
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
import { MathBlock, RichMathText } from './MathText';

interface Props {
  initialParentFilter?: number | null;
  setupAnswers: Record<string, number>; // questionId -> original option index (0..3)
  onAnswerSetup: (questionId: string, originalOptionIndex: number) => void;
  onResetSetupAnswers: () => void;
  onOpenParentProblem: (parentId: number) => void;
}

type StatusFilter = 'ALL' | 'UNANSWERED' | 'MISSED';
type ViewMode = 'focus' | 'browse';

const LETTERS = ['A', 'B', 'C', 'D'] as const;

/**
 * Deterministically permutes [0, 1, 2, 3] based on question ID so the correct
 * setup lands evenly across A, B, C, D (~25% each) while keeping saved answer
 * indices completely stable across reloads.
 */
function getDisplayOrder(id: string): number[] {
  const num = parseInt(id.replace(/\D/g, ''), 10) || 1;
  const order = [0, 1, 2, 3];
  let seed = num * 2654435761;
  for (let i = 3; i > 0; i--) {
    seed = (seed ^ (seed >>> 13)) * 1274126177;
    const j = Math.abs(seed) % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

export const SetupDrillView: React.FC<Props> = ({
  initialParentFilter = null,
  setupAnswers,
  onAnswerSetup,
  onResetSetupAnswers,
  onOpenParentProblem,
}) => {
  const [parentFilter, setParentFilter] = useState<number | 'ALL'>(
    initialParentFilter ?? 'ALL',
  );
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
  const [viewMode, setViewMode] = useState<ViewMode>('focus');
  const [shuffledSeed, setShuffledSeed] = useState<number>(0);
  const [cursor, setCursor] = useState<number>(0);
  const [hintOpen, setHintOpen] = useState<boolean>(false);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);

  useEffect(() => {
    setParentFilter(initialParentFilter ?? 'ALL');
    setCursor(0);
    setHintOpen(false);
  }, [initialParentFilter]);

  const correctCount = useMemo(
    () => SETUP_DRILLS.filter((q) => setupAnswers[q.id] === q.correctIndex).length,
    [setupAnswers],
  );
  const answeredCount = useMemo(
    () => SETUP_DRILLS.filter((q) => setupAnswers[q.id] !== undefined).length,
    [setupAnswers],
  );
  const missedCount = answeredCount - correctCount;

  const parentStats = useMemo(() => {
    const map: Record<number, { correct: number; total: number }> = {};
    for (let i = 1; i <= 10; i++) map[i] = { correct: 0, total: 0 };
    SETUP_DRILLS.forEach((q) => {
      map[q.parentId].total += 1;
      if (setupAnswers[q.id] === q.correctIndex) map[q.parentId].correct += 1;
    });
    return map;
  }, [setupAnswers]);

  const filtered = useMemo(() => {
    const base = SETUP_DRILLS.filter((q) => {
      if (parentFilter !== 'ALL' && q.parentId !== parentFilter) return false;
      const ans = setupAnswers[q.id];
      if (statusFilter === 'UNANSWERED' && ans !== undefined) return false;
      if (statusFilter === 'MISSED' && (ans === undefined || ans === q.correctIndex)) return false;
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
  }, [parentFilter, statusFilter, setupAnswers, shuffledSeed]);

  // Clamp cursor safely when filter list shrinks
  const safeCursor = filtered.length === 0 ? 0 : Math.min(cursor, filtered.length - 1);
  const current: SetupQuestion | undefined = filtered[safeCursor];
  const displayOrder = useMemo(
    () => (current ? getDisplayOrder(current.id) : [0, 1, 2, 3]),
    [current],
  );

  const handleSelectOption = useCallback(
    (q: SetupQuestion, origIdx: number) => {
      const wasUnanswered = setupAnswers[q.id] === undefined;
      onAnswerSetup(q.id, origIdx);
      if (wasUnanswered) {
        if (origIdx === q.correctIndex) {
          setStreak((prev) => {
            const next = prev + 1;
            setBestStreak((b) => Math.max(b, next));
            return next;
          });
        } else {
          setStreak(0);
        }
      }
    },
    [onAnswerSetup, setupAnswers],
  );

  const goNext = useCallback(() => {
    if (filtered.length === 0) return;
    setCursor((c) => (c + 1 < filtered.length ? c + 1 : 0));
    setHintOpen(false);
  }, [filtered.length]);

  const goPrev = useCallback(() => {
    if (filtered.length === 0) return;
    setCursor((c) => (c > 0 ? c - 1 : filtered.length - 1));
    setHintOpen(false);
  }, [filtered.length]);

  // Keyboard shortcuts for fast no-paper computer drilling in Focus mode
  useEffect(() => {
    if (viewMode !== 'focus' || !current) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key >= '1' && e.key <= '4') {
        e.preventDefault();
        const dispPos = Number(e.key) - 1;
        const origIdx = displayOrder[dispPos];
        if (origIdx !== undefined) handleSelectOption(current, origIdx);
      } else if (e.key.toLowerCase() === 'h') {
        e.preventDefault();
        setHintOpen((v) => !v);
      } else if (e.key === 'ArrowRight' || (e.key === 'Enter' && setupAnswers[current.id] !== undefined)) {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, current, displayOrder, handleSelectOption, goNext, goPrev, setupAnswers]);

  const pct = Math.round((correctCount / SETUP_DRILLS.length) * 100);

  return (
    <div className="space-y-6 pb-10">
      {/* Clean Header */}
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200/80 pb-5 dark:border-white/[0.08]">
        <div className="space-y-1.5">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
            IB Physics SL • Pure Setup Mastery • No Paper Needed • Zero SUVAT
          </div>
          <h1 className="text-2xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-3xl dark:text-white">
            100 Exam Setup Drills
          </h1>
          <p className="max-w-2xl text-sm text-slate-500 dark:text-slate-400">
            10 exam-difficulty setup questions for every core problem (P1–P10). Drill pure equation
            setups, sign traps, force balances, energy splits, and integral limits right from your
            keyboard.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2 font-mono text-xs dark:border-white/[0.09] dark:bg-white/[0.03]">
            <span className="text-slate-600 dark:text-slate-300">
              <strong className="text-slate-950 dark:text-white">{correctCount}/100</strong> right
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
                if (window.confirm('Reset all 100 setup drill answers?')) {
                  onResetSetupAnswers();
                  setStreak(0);
                  setCursor(0);
                }
              }}
              title="Reset setup drill answers"
              className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-slate-200/90 bg-white px-2.5 py-2 text-xs font-semibold text-slate-500 transition hover:border-rose-300 hover:text-rose-500 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-400"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </header>

      {/* Filter & Mode Controls */}
      <div className="space-y-3">
        {/* Row 1: Parent P1–P10 Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setParentFilter('ALL');
                setCursor(0);
                setHintOpen(false);
              }}
              className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition ${
                parentFilter === 'ALL'
                  ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                  : 'border border-slate-200/90 bg-white text-slate-600 hover:border-slate-300 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300'
              }`}
            >
              All 100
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
                    setHintOpen(false);
                  }}
                  title={`P${num}: ${st?.correct ?? 0}/${st?.total ?? 10} correct`}
                  className={`cursor-pointer rounded-full px-2.5 py-1 font-mono text-xs font-semibold transition ${
                    active
                      ? 'bg-violet-600 text-white'
                      : allRight
                        ? 'border border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                        : 'border border-slate-200/90 bg-white text-slate-600 hover:border-violet-400/50 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300'
                  }`}
                >
                  P{num}
                  <span className="ml-1 opacity-65">{st?.correct ?? 0}/10</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 2: View Mode, Status Filter, Shuffle */}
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
                ['UNANSWERED', `Unanswered (${100 - answeredCount})`],
                ['MISSED', `Missed (${missedCount})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setStatusFilter(key);
                  setCursor(0);
                  setHintOpen(false);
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
                setHintOpen(false);
              }}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition ${
                shuffledSeed > 0
                  ? 'border border-violet-500/40 bg-violet-500/12 text-violet-700 dark:text-violet-300'
                  : 'border border-slate-200/90 bg-white text-slate-600 hover:border-violet-400 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300'
              }`}
            >
              <Shuffle className="h-3 w-3" />
              {shuffledSeed > 0 ? 'Reshuffle' : 'Shuffle Order'}
            </button>
          </div>

          {viewMode === 'focus' && (
            <div className="hidden items-center gap-1.5 font-mono text-[11px] text-slate-400 sm:inline-flex">
              <Keyboard className="h-3.5 w-3.5" />
              <span>Keys: 1–4 pick • H hint • ←/→ or Enter next</span>
            </div>
          )}
        </div>
      </div>

      {/* Empty Filter State */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.07] p-8 text-center space-y-3">
          <div className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
            {statusFilter === 'MISSED'
              ? 'Zero missed setups in this filter!'
              : 'All setup questions in this filter are completed!'}
          </div>
          <button
            type="button"
            onClick={() => {
              setStatusFilter('ALL');
              setParentFilter('ALL');
              setCursor(0);
            }}
            className="cursor-pointer rounded-xl bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
          >
            Show All 100 Setups
          </button>
        </div>
      ) : viewMode === 'focus' && current ? (
        /* FOCUS DRILL MODE — 1-AT-A-TIME COMPUTER DRILL */
        <article className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs dark:border-white/[0.09] dark:bg-[#0d1017]/95">
          {/* Top Card Meta */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/75 px-5 py-3 dark:border-white/[0.07] dark:bg-white/[0.02]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-slate-950 px-2 py-0.5 font-mono text-xs font-bold text-white dark:bg-white/15">
                {current.id}
              </span>
              <span className="font-mono text-xs text-slate-400">
                {safeCursor + 1} / {filtered.length}
              </span>
              <button
                type="button"
                onClick={() => onOpenParentProblem(current.parentId)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-violet-700 transition hover:bg-violet-500/20 dark:text-violet-300"
              >
                <span>
                  P{String(current.parentId).padStart(2, '0')}:{' '}
                  <RichMathText text={current.parentTitle} />
                </span>
                <ArrowUpRight className="h-3 w-3 shrink-0" />
              </button>
              <span className="rounded-full border border-slate-200/80 bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-slate-600 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-300">
                {current.skillTag}
              </span>
              {current.ibTopics.map((tid) => (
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
              onClick={() => setHintOpen((v) => !v)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-amber-400 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-200"
            >
              <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
              {hintOpen ? 'Hide Hint (H)' : 'Hint (H)'}
            </button>
          </div>

          {/* Prompt + Question + 4 LaTeX Options */}
          <div className="space-y-5 p-5 sm:p-6">
            <div className="space-y-2">
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <RichMathText text={current.prompt} />
              </p>
              <h2 className="text-base font-semibold leading-snug text-slate-950 sm:text-lg dark:text-white">
                <RichMathText text={current.question} />
              </h2>
            </div>

            {hintOpen && (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/[0.07] px-4 py-3 text-xs leading-relaxed text-amber-950 dark:text-amber-200">
                <strong>Setup Hint:</strong> <RichMathText text={current.hint} />
              </div>
            )}

            {/* 4 Setup Choices */}
            {(() => {
              const chosenOrig = setupAnswers[current.id];
              const hasAnswered = chosenOrig !== undefined;
              const isRight = chosenOrig === current.correctIndex;

              return (
                <>
                  <div className="grid grid-cols-1 gap-2.5">
                    {displayOrder.map((origIdx, dispPos) => {
                      const opt = current.options[origIdx];
                      const selected = chosenOrig === origIdx;
                      const correctChoice = origIdx === current.correctIndex;

                      let cls =
                        'border-slate-200/90 bg-slate-50/60 hover:border-violet-400/70 hover:bg-white dark:border-white/[0.09] dark:bg-white/[0.025] dark:hover:border-violet-400/50 dark:hover:bg-white/[0.05]';
                      if (hasAnswered) {
                        if (correctChoice) {
                          cls =
                            'border-emerald-500/70 bg-emerald-500/[0.1] ring-1 ring-emerald-500/35';
                        } else if (selected) {
                          cls = 'border-rose-500/70 bg-rose-500/[0.1] ring-1 ring-rose-500/35';
                        } else {
                          cls =
                            'border-slate-200/60 bg-slate-50/40 opacity-55 dark:border-white/[0.06] dark:bg-white/[0.015]';
                        }
                      }

                      return (
                        <button
                          key={origIdx}
                          type="button"
                          onClick={() => handleSelectOption(current, origIdx)}
                          className={`group flex w-full cursor-pointer items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left transition ${cls}`}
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

                  {/* Instant Teaching Feedback */}
                  {hasAnswered && (
                    <div
                      className={`space-y-3 rounded-2xl border p-4 ${
                        isRight
                          ? 'border-emerald-500/35 bg-emerald-500/[0.06]'
                          : 'border-rose-500/35 bg-rose-500/[0.06]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div
                          className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${
                            isRight
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-rose-700 dark:text-rose-400'
                          }`}
                        >
                          {isRight ? (
                            <>
                              <CheckCircle2 className="h-4 w-4" />
                              Locked In — Exact Exam Setup!
                            </>
                          ) : (
                            <>
                              <XCircle className="h-4 w-4" />
                              Check the Setup Below (You Can Still Click Another to Retry)
                            </>
                          )}
                        </div>
                        {bestStreak >= 3 && (
                          <span className="font-mono text-[11px] text-amber-600 dark:text-amber-400">
                            Best streak: {bestStreak}
                          </span>
                        )}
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
                </>
              );
            })()}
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
              Setup {safeCursor + 1} of {filtered.length}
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
        /* BROWSE ALL MODE — COMPACT SCANNABLE GRID */
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {filtered.map((q, idx) => {
            const ans = setupAnswers[q.id];
            const isRight = ans === q.correctIndex;
            const isWrong = ans !== undefined && !isRight;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setCursor(idx);
                  setHintOpen(false);
                  setViewMode('focus');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition ${
                  isRight
                    ? 'border-emerald-500/40 bg-emerald-500/[0.04] hover:border-emerald-500/70'
                    : isWrong
                      ? 'border-rose-500/40 bg-rose-500/[0.04] hover:border-rose-500/70'
                      : 'border-slate-200/90 bg-white hover:border-violet-400/60 dark:border-white/[0.08] dark:bg-[#0d1017]/90'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-md bg-slate-900 px-1.5 py-0.5 font-mono text-[10.5px] font-bold text-white dark:bg-white/15">
                        {q.id}
                      </span>
                      <span className="font-mono text-[10.5px] font-semibold text-violet-600 dark:text-violet-400">
                        P{String(q.parentId).padStart(2, '0')}
                      </span>
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        • {q.skillTag}
                      </span>
                    </div>
                    {isRight ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                    ) : isWrong ? (
                      <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                    ) : (
                      <span className="font-mono text-[10px] text-slate-400">Open →</span>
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
