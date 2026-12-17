import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  LayoutGrid,
  LayoutList,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import { COOKED_QUESTIONS, getCookedVerdict, type CookedQuestion } from '../data/cookedTest';
import { IB_TOPICS } from '../data/formulaSheet';
import { RichMathText } from './MathText';

interface Props {
  cookedStats?: {
    bestScore: number;
    lastScore: number;
    attempts: number;
  };
  onCompleteTest: (score: number) => void;
  onOpenProblem: (problemId: number) => void;
  onOpenSetupForParent: (parentId: number) => void;
}

interface PreparedQuestion {
  q: CookedQuestion;
  displayOptions: string[];
  correctDisplayIdx: number;
}

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const out = [...arr];
  let s = seed >>> 0;
  for (let i = out.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function prepareQuestions(attemptSeed: number, shuffleOrder: boolean): PreparedQuestion[] {
  const base = shuffleOrder
    ? seededShuffle(COOKED_QUESTIONS, attemptSeed * 7919 + 17)
    : COOKED_QUESTIONS;

  return base.map((q, idx) => {
    const order = seededShuffle([0, 1, 2, 3], attemptSeed * 997 + idx * 131 + q.number * 37);
    const displayOptions = order.map((origIdx) => q.options[origIdx]);
    const correctDisplayIdx = order.indexOf(q.correctIndex);
    return { q, displayOptions, correctDisplayIdx };
  });
}

function formatTime(secs: number): string {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const CookedTestView: React.FC<Props> = ({
  cookedStats,
  onCompleteTest,
  onOpenProblem,
  onOpenSetupForParent,
}) => {
  const [attemptSeed, setAttemptSeed] = useState(1);
  const [shuffleQuestions, setShuffleQuestions] = useState(false);
  const [layout, setLayout] = useState<'focus' | 'all'>('focus');
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [activeIdx, setActiveIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'missed'>('all');
  const [elapsed, setElapsed] = useState(0);

  const items = useMemo(
    () => prepareQuestions(attemptSeed, shuffleQuestions),
    [attemptSeed, shuffleQuestions],
  );

  // Count-up timer while taking the test
  useEffect(() => {
    if (submitted) return;
    const id = window.setInterval(() => setElapsed((t) => t + 1), 1000);
    return () => window.clearInterval(id);
  }, [submitted]);

  const answeredCount = Object.keys(answers).length;
  const totalCount = items.length;
  const allAnswered = answeredCount === totalCount;

  const currentItem = items[activeIdx] ?? items[0];

  const handleSelectOption = (qId: string, displayIdx: number, indexInList: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: displayIdx }));
    if (layout === 'focus' && autoAdvance && indexInList < totalCount - 1) {
      window.setTimeout(() => {
        setActiveIdx((curr) => (curr === indexInList ? Math.min(totalCount - 1, curr + 1) : curr));
      }, 190);
    }
  };

  const handleSubmit = () => {
    if (submitted) return;
    const score = items.reduce(
      (acc, item) => acc + (answers[item.q.id] === item.correctDisplayIdx ? 1 : 0),
      0,
    );
    setSubmitted(true);
    setReviewFilter(score === totalCount ? 'all' : 'missed');
    onCompleteTest(score);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetake = (shuffled: boolean) => {
    setShuffleQuestions(shuffled);
    setAttemptSeed((s) => s + 1);
    setAnswers({});
    setActiveIdx(0);
    setSubmitted(false);
    setElapsed(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Keyboard shortcuts in Focus Mode
  useEffect(() => {
    if (submitted || layout !== 'focus') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const key = e.key.toLowerCase();
      if (key === 'arrowright') {
        e.preventDefault();
        setActiveIdx((i) => Math.min(totalCount - 1, i + 1));
      } else if (key === 'arrowleft') {
        e.preventDefault();
        setActiveIdx((i) => Math.max(0, i - 1));
      } else if (['1', '2', '3', '4'].includes(key)) {
        e.preventDefault();
        handleSelectOption(currentItem.q.id, Number(key) - 1, activeIdx);
      } else if (['a', 'b', 'c', 'd'].includes(key)) {
        e.preventDefault();
        handleSelectOption(currentItem.q.id, key.charCodeAt(0) - 97, activeIdx);
      } else if (key === 'enter' && allAnswered) {
        e.preventDefault();
        handleSubmit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [submitted, layout, activeIdx, currentItem, allAnswered, totalCount, autoAdvance]);

  // Compute score & per-topic breakdown when submitted
  const score = useMemo(() => {
    if (!submitted) return 0;
    return items.reduce(
      (acc, item) => acc + (answers[item.q.id] === item.correctDisplayIdx ? 1 : 0),
      0,
    );
  }, [submitted, items, answers]);

  const verdict = useMemo(() => getCookedVerdict(score, totalCount), [score, totalCount]);

  const topicBreakdown = useMemo(() => {
    const map = new Map<
      number,
      { parentId: number; parentShort: string; right: number; total: number }
    >();
    for (const item of items) {
      const pid = item.q.parentId;
      const existing = map.get(pid) || {
        parentId: pid,
        parentShort: item.q.parentShort,
        right: 0,
        total: 0,
      };
      existing.total += 1;
      if (answers[item.q.id] === item.correctDisplayIdx) existing.right += 1;
      map.set(pid, existing);
    }
    return Array.from(map.values()).sort((a, b) => a.parentId - b.parentId);
  }, [items, answers]);

  const missedItems = useMemo(
    () => items.filter((item) => answers[item.q.id] !== item.correctDisplayIdx),
    [items, answers],
  );

  // =========================================================================
  // RESULTS SCREEN: COOKED-O-METER
  // =========================================================================
  if (submitted) {
    const pct = Math.round((score / totalCount) * 100);
    const reviewList = reviewFilter === 'missed' ? missedItems : items;
    const weakTopics = topicBreakdown.filter((t) => t.right < t.total);

    return (
      <div className="space-y-6 pb-10">
        {/* Verdict Hero Card */}
        <section
          className={`rounded-3xl border bg-white p-6 shadow-xs sm:p-8 dark:bg-[#0d1017]/95 ${verdict.ringClass}`}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2.5 max-w-2xl">
              <div
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${verdict.badgeClass}`}
              >
                <Flame className="h-3.5 w-3.5" />
                {verdict.tier}
              </div>
              <h1 className="text-2xl font-bold tracking-[-0.03em] text-slate-950 sm:text-3xl dark:text-white">
                {verdict.headline}
              </h1>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {verdict.subline}
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-slate-50/80 px-5 py-3.5 dark:border-white/[0.08] dark:bg-white/[0.03]">
              <div className="text-center">
                <div className="font-mono text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                  {score}
                  <span className="text-base font-semibold text-slate-400">/{totalCount}</span>
                </div>
                <div className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {pct}% Correct
                </div>
              </div>
              <div className="h-10 w-px bg-slate-200 dark:bg-white/10" />
              <div className="space-y-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-slate-400" />
                  <span>{formatTime(elapsed)}</span>
                </div>
                {cookedStats && (
                  <div className="flex items-center gap-1.5">
                    <Trophy className="h-3.5 w-3.5 text-amber-500" />
                    <span>Best: {Math.max(cookedStats.bestScore, score)}/20</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Cooked-O-Meter Bar */}
          <div className="mt-6 space-y-2 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-white/[0.07] dark:bg-white/[0.025]">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Cooked-O-Meter
              </span>
              <span className="font-bold text-slate-900 dark:text-white">
                {verdict.cookedPct}% Cooked
              </span>
            </div>
            <div className="relative h-3.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
              <div
                className={`h-full rounded-full bg-gradient-to-r transition-all duration-700 ${verdict.barClass}`}
                style={{ width: `${Math.max(5, pct)}%` }}
              />
            </div>
            <div className="flex justify-between font-mono text-[10px] text-slate-400">
              <span>0 — Charcoal 💀</span>
              <span>10 — Well Done</span>
              <span>14 — Medium Rare</span>
              <span>20 — Uncooked 🔥</span>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleRetake(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Retake Test (Shuffled)
            </button>
            {weakTopics.length > 0 && (
              <button
                type="button"
                onClick={() => onOpenSetupForParent(weakTopics[0].parentId)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
              >
                <Zap className="h-3.5 w-3.5" />
                Drill Weakest Topic ({weakTopics[0].parentShort})
              </button>
            )}
          </div>
        </section>

        {/* Per-Topic Heatmap (P1–P10) */}
        <section className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-white/[0.08] dark:bg-[#0d1017]/90">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-base font-bold text-slate-950 dark:text-white">
                Topic-by-Topic Breakdown (P1–P10)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Every core exam topic was tested with 2 conceptual questions. Jump straight into any
                amber or red topic to patch it fast.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {topicBreakdown.map((t) => {
              const status =
                t.right === t.total ? 'solid' : t.right === 0 ? 'cooked' : 'shaky';
              const tone =
                status === 'solid'
                  ? 'border-emerald-200/90 bg-emerald-50/60 dark:border-emerald-500/25 dark:bg-emerald-500/[0.07]'
                  : status === 'shaky'
                    ? 'border-amber-200/90 bg-amber-50/60 dark:border-amber-500/25 dark:bg-amber-500/[0.07]'
                    : 'border-rose-200/90 bg-rose-50/70 dark:border-rose-500/30 dark:bg-rose-500/[0.09]';
              const scoreCls =
                status === 'solid'
                  ? 'text-emerald-700 dark:text-emerald-300'
                  : status === 'shaky'
                    ? 'text-amber-700 dark:text-amber-300'
                    : 'text-rose-700 dark:text-rose-300';

              return (
                <div
                  key={t.parentId}
                  className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 ${tone}`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`font-mono text-xs font-extrabold ${scoreCls}`}>
                        {t.right}/{t.total}
                      </span>
                      <span className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                        {t.parentShort}
                      </span>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onOpenProblem(t.parentId)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200/90 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-violet-400 hover:text-violet-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200"
                    >
                      <BookOpen className="h-3 w-3" />
                      Guide
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenSetupForParent(t.parentId)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200/90 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200"
                    >
                      <Zap className="h-3 w-3" />
                      Setups
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Question-by-Question Review */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-bold text-slate-950 dark:text-white">
              Conceptual Answer Key &amp; Takeaways
            </h2>
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 dark:border-white/10 dark:bg-white/[0.04]">
              <button
                type="button"
                onClick={() => setReviewFilter('missed')}
                className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold transition ${
                  reviewFilter === 'missed'
                    ? 'bg-rose-600 text-white'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Missed Only ({missedItems.length})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('all')}
                className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold transition ${
                  reviewFilter === 'all'
                    ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                All 20 Questions
              </button>
            </div>
          </div>

          {reviewList.length === 0 ? (
            <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-6 text-center text-sm font-semibold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200">
              Zero missed questions — 20/20 clean sweep!
            </div>
          ) : (
            <div className="space-y-3.5">
              {reviewList.map((item) => {
                const chosen = answers[item.q.id];
                const isRight = chosen === item.correctDisplayIdx;
                return (
                  <article
                    key={item.q.id}
                    className={`rounded-2xl border bg-white p-5 space-y-3 dark:bg-[#0d1017]/90 ${
                      isRight
                        ? 'border-emerald-200/90 dark:border-emerald-500/25'
                        : 'border-rose-200/90 dark:border-rose-500/30'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-2 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-white/15">
                          Q{item.q.number}
                        </span>
                        <span
                          className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${IB_TOPICS[item.q.ibTopic].badgeClass}`}
                        >
                          {item.q.ibTopic}
                        </span>
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-white/[0.06] dark:text-slate-300">
                          {item.q.parentShort} • {item.q.conceptTag}
                        </span>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 font-mono text-xs font-bold ${
                          isRight
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {isRight ? (
                          <>
                            <CheckCircle2 className="h-4 w-4" />
                            Correct
                          </>
                        ) : (
                          <>
                            <XCircle className="h-4 w-4" />
                            {chosen === undefined ? 'Unanswered' : 'Missed'}
                          </>
                        )}
                      </span>
                    </div>

                    <p className="text-sm font-semibold leading-relaxed text-slate-900 dark:text-white">
                      <RichMathText text={item.q.question} />
                    </p>

                    <div className="grid grid-cols-1 gap-1.5">
                      {item.displayOptions.map((opt, idx) => {
                        const isCorrectOpt = idx === item.correctDisplayIdx;
                        const isPicked = idx === chosen;
                        let cls =
                          'border-slate-200/80 bg-slate-50/50 text-slate-500 dark:border-white/[0.06] dark:bg-white/[0.02] dark:text-slate-500';
                        if (isCorrectOpt) {
                          cls =
                            'border-emerald-400 bg-emerald-50 text-emerald-950 font-medium dark:border-emerald-500/60 dark:bg-emerald-500/15 dark:text-emerald-100';
                        } else if (isPicked && !isCorrectOpt) {
                          cls =
                            'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-500/60 dark:bg-rose-500/15 dark:text-rose-100';
                        }
                        return (
                          <div
                            key={idx}
                            className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs sm:text-sm ${cls}`}
                          >
                            <span>
                              <span className="mr-2 font-mono text-[11px] font-bold opacity-70">
                                {String.fromCharCode(65 + idx)}.
                              </span>
                              <RichMathText text={opt} />
                            </span>
                            {isCorrectOpt && (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                            )}
                            {isPicked && !isCorrectOpt && (
                              <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 text-xs leading-relaxed text-slate-700 space-y-1.5 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-slate-300">
                      <p>
                        <strong className="text-slate-900 dark:text-white">Why: </strong>
                        <RichMathText text={item.q.explanation} />
                      </p>
                      <p className="flex items-start gap-1.5 text-indigo-700 dark:text-indigo-300 font-semibold">
                        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>
                          Exam Rule: <RichMathText text={item.q.takeaway} />
                        </span>
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    );
  }

  // =========================================================================
  // ACTIVE TEST SCREEN
  // =========================================================================
  const progressPct = Math.round((answeredCount / totalCount) * 100);

  return (
    <div className="space-y-5 pb-10">
      {/* Header */}
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200/80 pb-5 dark:border-white/[0.08]">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
            <Flame className="h-3.5 w-3.5" />
            IB Physics SL • 20 Conceptual Questions • Zero Calculations • Zero SUVAT
          </div>
          <h1 className="text-2xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-3xl dark:text-white">
            Am I Cooked? — 20-Question Conceptual Check
          </h1>
          <p className="max-w-2xl text-sm text-slate-500 dark:text-slate-400">
            2 pure-concept questions for every single exam topic (P1–P10). No calculator, no paper—just
            click or press <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] dark:bg-white/10">1</kbd>–
            <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] dark:bg-white/10">4</kbd> and get your Cooked-O-Meter verdict.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2 font-mono text-xs dark:border-white/[0.09] dark:bg-white/[0.03]">
            <span className="text-slate-600 dark:text-slate-300">
              <strong className="text-slate-950 dark:text-white">{answeredCount}/20</strong> answered
            </span>
            <span className="h-3 w-px bg-slate-200 dark:bg-white/10" />
            <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
              <Clock className="h-3.5 w-3.5" />
              {formatTime(elapsed)}
            </span>
            {cookedStats && cookedStats.attempts > 0 && (
              <>
                <span className="h-3 w-px bg-slate-200 dark:bg-white/10" />
                <span className="text-amber-600 dark:text-amber-400 font-semibold">
                  Best {cookedStats.bestScore}/20
                </span>
              </>
            )}
          </div>

          <div className="inline-flex rounded-xl border border-slate-200/90 bg-slate-100/80 p-0.5 dark:border-white/[0.08] dark:bg-white/[0.04]">
            <button
              type="button"
              onClick={() => setLayout('focus')}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                layout === 'focus'
                  ? 'bg-white text-slate-950 shadow-2xs dark:bg-white dark:text-slate-950'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Focus
            </button>
            <button
              type="button"
              onClick={() => setLayout('all')}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                layout === 'all'
                  ? 'bg-white text-slate-950 shadow-2xs dark:bg-white dark:text-slate-950'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <LayoutList className="h-3.5 w-3.5" />
              All 20
            </button>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/[0.08]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-rose-500 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* 1-20 Quick Jump Strip (Focus Mode) */}
        {layout === 'focus' && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1">
              {items.map((item, idx) => {
                const isCurr = idx === activeIdx;
                const isAnswered = answers[item.q.id] !== undefined;
                return (
                  <button
                    key={item.q.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`h-7 w-7 cursor-pointer rounded-lg font-mono text-[11px] font-bold transition ${
                      isCurr
                        ? 'bg-slate-950 text-white ring-2 ring-violet-500/50 dark:bg-white dark:text-slate-950'
                        : isAnswered
                          ? 'bg-violet-500/15 text-violet-700 border border-violet-500/30 dark:text-violet-300'
                          : 'border border-slate-200/90 bg-white text-slate-500 hover:border-slate-300 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-400'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <input
                type="checkbox"
                checked={autoAdvance}
                onChange={(e) => setAutoAdvance(e.target.checked)}
                className="rounded border-slate-300 text-violet-600 focus:ring-violet-500"
              />
              Auto-next on click
            </label>
          </div>
        )}
      </div>

      {/* Questions Body */}
      {layout === 'focus' ? (
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-7 space-y-5 dark:border-white/[0.09] dark:bg-[#0d1017]/95">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-lg bg-slate-950 px-2.5 py-1 font-mono text-xs font-bold text-white dark:bg-white dark:text-slate-950">
                Question {activeIdx + 1} / {totalCount}
              </span>
              <span
                className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold ${IB_TOPICS[currentItem.q.ibTopic].badgeClass}`}
              >
                {currentItem.q.ibTopic}
              </span>
              <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600 dark:bg-white/[0.06] dark:text-slate-300">
                {currentItem.q.parentShort}
              </span>
            </div>
            <span className="font-mono text-[11px] text-slate-400">
              Keys: 1–4 pick • ←/→ move
            </span>
          </div>

          <h2 className="text-base sm:text-lg font-semibold leading-relaxed text-slate-950 dark:text-white">
            <RichMathText text={currentItem.q.question} />
          </h2>

          <div className="grid grid-cols-1 gap-2.5">
            {currentItem.displayOptions.map((opt, optIdx) => {
              const selected = answers[currentItem.q.id] === optIdx;
              return (
                <button
                  key={optIdx}
                  type="button"
                  onClick={() => handleSelectOption(currentItem.q.id, optIdx, activeIdx)}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm leading-relaxed transition ${
                    selected
                      ? 'border-violet-500 bg-violet-50 text-violet-950 ring-1 ring-violet-500/30 dark:border-violet-400 dark:bg-violet-500/15 dark:text-white'
                      : 'border-slate-200/90 bg-slate-50/60 text-slate-800 hover:border-violet-400/70 hover:bg-white dark:border-white/[0.08] dark:bg-white/[0.025] dark:text-slate-200 dark:hover:border-violet-400/50'
                  }`}
                >
                  <span
                    className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                      selected
                        ? 'bg-violet-600 text-white'
                        : 'bg-slate-200/80 text-slate-600 dark:bg-white/10 dark:text-slate-300'
                    }`}
                  >
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  <span className="flex-1">
                    <RichMathText text={opt} />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Footer Nav */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 dark:border-white/[0.08]">
            <button
              type="button"
              disabled={activeIdx === 0}
              onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Previous
            </button>

            <div className="flex items-center gap-2">
              {activeIdx < totalCount - 1 && (
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => Math.min(totalCount - 1, i + 1))}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-200"
                >
                  Next
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}

              <button
                type="button"
                disabled={answeredCount === 0}
                onClick={handleSubmit}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-40 ${
                  allAnswered
                    ? 'bg-gradient-to-r from-rose-600 to-orange-500 text-white shadow-sm hover:brightness-110'
                    : 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950'
                }`}
              >
                <Flame className="h-3.5 w-3.5" />
                {allAnswered
                  ? 'Grade Me — How Cooked Am I?'
                  : `Grade Now (${answeredCount}/20)`}
              </button>
            </div>
          </div>
        </section>
      ) : (
        <div className="space-y-4">
          {items.map((item, idx) => (
            <section
              key={item.q.id}
              className="rounded-2xl border border-slate-200/90 bg-white p-5 space-y-3.5 dark:border-white/[0.08] dark:bg-[#0d1017]/90"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-md bg-slate-900 px-2 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-white/15">
                  Q{idx + 1}
                </span>
                <span
                  className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${IB_TOPICS[item.q.ibTopic].badgeClass}`}
                >
                  {item.q.ibTopic}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {item.q.parentShort}
                </span>
              </div>
              <p className="text-sm sm:text-[15px] font-semibold leading-relaxed text-slate-950 dark:text-white">
                <RichMathText text={item.q.question} />
              </p>
              <div className="grid grid-cols-1 gap-2">
                {item.displayOptions.map((opt, optIdx) => {
                  const selected = answers[item.q.id] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleSelectOption(item.q.id, optIdx, idx)}
                      className={`flex cursor-pointer items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm leading-relaxed transition ${
                        selected
                          ? 'border-violet-500 bg-violet-50 text-violet-950 dark:border-violet-400 dark:bg-violet-500/15 dark:text-white'
                          : 'border-slate-200/80 bg-slate-50/60 text-slate-800 hover:border-violet-400/70 dark:border-white/[0.08] dark:bg-white/[0.025] dark:text-slate-200'
                      }`}
                    >
                      <span
                        className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono text-[11px] font-bold ${
                          selected
                            ? 'bg-violet-600 text-white'
                            : 'bg-slate-200/80 text-slate-600 dark:bg-white/10 dark:text-slate-300'
                        }`}
                      >
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span>
                        <RichMathText text={opt} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}

          <div className="sticky bottom-4 flex justify-center">
            <button
              type="button"
              disabled={answeredCount === 0}
              onClick={handleSubmit}
              className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-gradient-to-r from-rose-600 to-orange-500 px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Flame className="h-4 w-4" />
              {allAnswered
                ? 'Grade Me — How Cooked Am I? (20/20)'
                : `Grade Me Now (${answeredCount}/20 Answered)`}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
