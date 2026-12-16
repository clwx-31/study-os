import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Flame,
  Gamepad2,
  Heart,
  Layers,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Timer,
  TrendingUp,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  COST_ITEMS,
  generateBlitzQuestion,
  type BlitzQuestion,
  type BusinessProgress,
  type CostItem,
} from './data';
import { fmtInt, fmtMoney, MathTex } from './math';

interface BreakEvenGameProps {
  progress: BusinessProgress;
  onUpdateProgress: (updater: (prev: BusinessProgress) => BusinessProgress) => void;
}

type GameMode = 'blitz' | 'ceo' | 'conveyor';

function getRank(score: number): { title: string; badge: string } {
  if (score >= 2200) return { title: 'Dan Electro Tycoon', badge: 'S-RANK' };
  if (score >= 1500) return { title: 'Chief Financial Officer', badge: 'A-RANK' };
  if (score >= 900) return { title: 'Operations Director', badge: 'B-RANK' };
  if (score >= 450) return { title: 'Junior Analyst', badge: 'C-RANK' };
  return { title: 'Camera Intern', badge: 'ROOKIE' };
}

// ============================================================================
// Game 1: Break-Even Blitz (60s Arcade Quiz)
// ============================================================================
interface MissedItem {
  prompt: string;
  chosen: string;
  correct: string;
  explanation: string;
}

const BlitzArcade: React.FC<BreakEvenGameProps> = ({ progress, onUpdateProgress }) => {
  const [phase, setPhase] = useState<'ready' | 'playing' | 'over'>('ready');
  const [timeLeft, setTimeLeft] = useState(60);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestRunStreak, setBestRunStreak] = useState(0);
  const [qIndex, setQIndex] = useState(0);
  const [question, setQuestion] = useState<BlitzQuestion>(() => generateBlitzQuestion(0));
  const [feedback, setFeedback] = useState<{
    correct: boolean;
    pickedIdx: number;
    points: number;
    bonusTime: boolean;
  } | null>(null);
  const [eliminated, setEliminated] = useState<number[]>([]);
  const [lifelineUsed, setLifelineUsed] = useState(false);
  const [missed, setMissed] = useState<MissedItem[]>([]);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);

  const finishGame = useCallback(
    (finalScore: number, finalStreak: number) => {
      setPhase('over');
      onUpdateProgress((prev) => ({
        ...prev,
        blitzBestScore: Math.max(prev.blitzBestScore, finalScore),
        blitzBestStreak: Math.max(prev.blitzBestStreak, finalStreak),
      }));
    },
    [onUpdateProgress],
  );

  const startGame = () => {
    setPhase('playing');
    setTimeLeft(60);
    setLives(3);
    setScore(0);
    setStreak(0);
    setBestRunStreak(0);
    setQIndex(0);
    setQuestion(generateBlitzQuestion(0));
    setFeedback(null);
    setEliminated([]);
    setLifelineUsed(false);
    setMissed([]);
    setAnsweredCount(0);
    setCorrectCount(0);
  };

  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase === 'playing' && timeLeft === 0) {
      finishGame(score, bestRunStreak);
    }
  }, [phase, timeLeft, score, bestRunStreak, finishGame]);

  const handlePick = useCallback(
    (idx: number) => {
      if (phase !== 'playing' || feedback !== null || eliminated.includes(idx)) return;

      const isRight = idx === question.correctIdx;
      setAnsweredCount((c) => c + 1);

      if (isRight) {
        const nextStreak = streak + 1;
        const mult = Math.min(4, 1 + Math.floor(streak / 3));
        const pts = 100 * mult;
        const nextScore = score + pts;
        const bonusTime = nextStreak > 0 && nextStreak % 3 === 0;
        const nextBest = Math.max(bestRunStreak, nextStreak);

        setStreak(nextStreak);
        setBestRunStreak(nextBest);
        setScore(nextScore);
        setCorrectCount((c) => c + 1);
        if (bonusTime) setTimeLeft((t) => Math.min(75, t + 3));
        setFeedback({ correct: true, pickedIdx: idx, points: pts, bonusTime });

        window.setTimeout(() => {
          const nextIdx = qIndex + 1;
          setQIndex(nextIdx);
          setQuestion(generateBlitzQuestion(nextIdx));
          setFeedback(null);
          setEliminated([]);
        }, 720);
      } else {
        const nextLives = lives - 1;
        setLives(nextLives);
        setStreak(0);
        setFeedback({ correct: false, pickedIdx: idx, points: 0, bonusTime: false });
        setMissed((prev) => [
          ...prev,
          {
            prompt: question.prompt,
            chosen: question.options[idx]?.label || '',
            correct: question.options[question.correctIdx]?.label || '',
            explanation: question.explanation,
          },
        ]);

        window.setTimeout(() => {
          if (nextLives <= 0) {
            finishGame(score, bestRunStreak);
          } else {
            const nextIdx = qIndex + 1;
            setQIndex(nextIdx);
            setQuestion(generateBlitzQuestion(nextIdx));
            setFeedback(null);
            setEliminated([]);
          }
        }, 1250);
      }
    },
    [phase, feedback, eliminated, question, streak, score, bestRunStreak, qIndex, lives, finishGame],
  );

  useEffect(() => {
    if (phase !== 'playing') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= question.options.length) {
        handlePick(num - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, question.options.length, handlePick]);

  const useLifeline = () => {
    if (lifelineUsed || feedback !== null || question.options.length <= 2) return;
    const wrongs = question.options
      .map((_, i) => i)
      .filter((i) => i !== question.correctIdx);
    const toEliminate = wrongs.slice(0, 2);
    setEliminated(toEliminate);
    setLifelineUsed(true);
  };

  const multiplier = Math.min(4, 1 + Math.floor(streak / 3));

  if (phase === 'ready') {
    return (
      <div className="rounded-3xl border border-slate-200/90 bg-white/90 p-6 shadow-xs backdrop-blur-xl sm:p-8 dark:border-white/[0.09] dark:bg-[#0d1017]/90">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/12 px-3 py-1 font-mono text-xs font-semibold text-amber-700 ring-1 ring-amber-500/25 dark:text-amber-300">
            <Zap className="h-3.5 w-3.5" />
            60-SECOND STREAK ARCADE
          </span>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            Break-Even Blitz
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Rapid-fire Dan Electro calculations, cost sorting, LaTeX formula sprints, and IB exam
            traps. Hit 3-streaks for <strong className="text-slate-900 dark:text-white">+3s bonus time</strong> and up to{' '}
            <strong className="text-slate-900 dark:text-white">4× combo points</strong>. Use keys{' '}
            <kbd className="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:border-white/15 dark:bg-white/10">1</kbd>–
            <kbd className="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:border-white/15 dark:bg-white/10">4</kbd>{' '}
            for speed!
          </p>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-white/[0.08] dark:bg-white/[0.03]">
              <div className="font-mono text-lg font-bold text-amber-600 dark:text-amber-400">
                {fmtInt(progress.blitzBestScore)}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">High Score</div>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-white/[0.08] dark:bg-white/[0.03]">
              <div className="font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">
                {progress.blitzBestStreak}🔥
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Best Streak</div>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-white/[0.08] dark:bg-white/[0.03]">
              <div className="font-mono text-lg font-bold text-slate-900 dark:text-white">3 ♥</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Lives + 50/50</div>
            </div>
          </div>

          <button
            type="button"
            onClick={startGame}
            className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full bg-amber-500 px-7 py-3 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-amber-400"
          >
            <Play className="h-4 w-4 fill-current" />
            Start 60s Blitz
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'over') {
    const rank = getRank(score);
    const acc = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
    return (
      <div className="space-y-5 rounded-3xl border border-slate-200/90 bg-white/90 p-6 shadow-xs backdrop-blur-xl sm:p-8 dark:border-white/[0.09] dark:bg-[#0d1017]/90">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-5 dark:border-white/[0.08]">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-0.5 font-mono text-xs font-bold text-amber-700 dark:text-amber-300">
              <Trophy className="h-3.5 w-3.5" />
              {rank.badge} • {rank.title}
            </span>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
              Final Score: {fmtInt(score)} pts
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {correctCount}/{answeredCount} correct ({acc}%) • Best Streak: {bestRunStreak}🔥
            </p>
          </div>
          <button
            type="button"
            onClick={startGame}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-400"
          >
            <RotateCcw className="h-4 w-4" />
            Play Again
          </button>
        </div>

        {missed.length > 0 ? (
          <div className="space-y-3">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              Review Your {missed.length} Missed Question{missed.length > 1 ? 's' : ''}
            </div>
            {missed.map((m, i) => (
              <div
                key={i}
                className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 text-sm"
              >
                <div className="font-medium text-slate-900 dark:text-white">{m.prompt}</div>
                <div className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                  <strong className="text-emerald-600 dark:text-emerald-400">Answer:</strong>{' '}
                  {m.correct.includes('\\') ? <MathTex tex={m.correct} /> : m.correct}
                </div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {m.explanation}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-4 text-sm font-medium text-emerald-700 dark:text-emerald-300">
            Flawless run — zero misses! You are exam-ready on Units 3.1–3.3.
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5 rounded-3xl border border-slate-200/90 bg-white/90 p-5 shadow-xs backdrop-blur-xl sm:p-7 dark:border-white/[0.09] dark:bg-[#0d1017]/90">
      {/* HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-white/[0.08]">
        <div className="flex items-center gap-3">
          <div
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-sm font-bold ${
              timeLeft <= 10
                ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                : 'bg-slate-100 text-slate-900 dark:bg-white/[0.08] dark:text-white'
            }`}
          >
            <Timer className="h-4 w-4" />
            {timeLeft}s
          </div>
          <div className="flex items-center gap-1" aria-label={`${lives} lives left`}>
            {[0, 1, 2].map((i) => (
              <Heart
                key={i}
                className={`h-4.5 w-4.5 transition ${
                  i < lives
                    ? 'fill-rose-500 text-rose-500'
                    : 'text-slate-300 dark:text-slate-700'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1 rounded-xl bg-amber-500/12 px-2.5 py-1 font-mono text-xs font-bold text-amber-700 dark:text-amber-300">
            <Flame className="h-3.5 w-3.5" />
            {streak} streak ({multiplier}×)
          </span>
          <span className="rounded-xl bg-slate-900 px-3 py-1 font-mono text-sm font-bold text-white dark:bg-white dark:text-slate-950">
            {fmtInt(score)} pts
          </span>
          <button
            type="button"
            disabled={lifelineUsed || question.options.length <= 2}
            onClick={useLifeline}
            className="cursor-pointer rounded-xl border border-slate-200 px-2.5 py-1 font-mono text-xs font-semibold text-slate-700 transition hover:border-amber-400 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:text-slate-200"
            title="Eliminate 2 wrong choices (once per game)"
          >
            50/50
          </button>
        </div>
      </div>

      {/* Question Card */}
      <div>
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-blue-700 dark:text-blue-300">
            {question.category}
          </span>
          <span className="font-mono text-xs text-slate-400">Q#{qIndex + 1}</span>
        </div>

        <h4 className="mt-3 text-lg font-semibold leading-snug text-slate-950 sm:text-xl dark:text-white">
          {question.prompt}
        </h4>

        <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
          {question.options.map((opt, idx) => {
            const isElim = eliminated.includes(idx);
            const showState = feedback !== null;
            const isCorrect = idx === question.correctIdx;
            const isPicked = feedback?.pickedIdx === idx;

            let cls =
              'border-slate-200/90 bg-slate-50/70 hover:border-amber-400/70 hover:bg-white dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-amber-400/50';
            if (isElim) {
              cls = 'opacity-25 pointer-events-none border-slate-200/50 dark:border-white/[0.04]';
            } else if (showState && isCorrect) {
              cls =
                'border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
            } else if (showState && isPicked && !isCorrect) {
              cls = 'border-rose-500 bg-rose-500/15 text-rose-900 dark:text-rose-200';
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handlePick(idx)}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 text-left text-sm font-medium transition ${cls}`}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-200/80 font-mono text-xs font-bold text-slate-700 dark:bg-white/[0.08] dark:text-slate-300">
                  {idx + 1}
                </span>
                <span className="min-w-0 flex-1 overflow-x-auto">
                  {opt.isTex ? <MathTex tex={opt.label} /> : opt.label}
                </span>
              </button>
            );
          })}
        </div>

        {feedback && (
          <div
            className={`mt-4 flex items-start gap-2.5 rounded-2xl border p-3.5 text-sm ${
              feedback.correct
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
                : 'border-rose-500/30 bg-rose-500/10 text-rose-800 dark:text-rose-200'
            }`}
          >
            {feedback.correct ? (
              <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0" />
            ) : (
              <XCircle className="mt-0.5 h-4.5 w-4.5 shrink-0" />
            )}
            <div>
              <div className="font-semibold">
                {feedback.correct
                  ? `+${feedback.points} pts!${feedback.bonusTime ? ' +3s Streak Bonus!' : ''}`
                  : 'Not quite — life lost!'}
              </div>
              <div className="mt-0.5 text-xs opacity-90">{question.explanation}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// Game 2: CEO Margin Rush (6-Quarter Dan Electro Boardroom Simulator)
// ============================================================================
interface QuarterChallenge {
  quarter: string;
  headline: string;
  story: string;
  tfc: number;
  vc: number;
  fixedQ: number;
  maxPrice: number;
  minPrice: number;
  defaultPrice: number;
  goalType: 'profit' | 'beq';
  goalValue: number;
  goalLabel: string;
  examLesson: string;
}

const CEO_QUARTERS: QuarterChallenge[] = [
  {
    quarter: 'Q1',
    headline: 'Dan Electro Launch Baseline',
    story:
      'Your factory rent, salaries & insurance total $30,000 TFC, and lenses + sensors cost $200/camera. Retail orders are locked at 700 cameras.',
    tfc: 30000,
    vc: 200,
    fixedQ: 700,
    minPrice: 210,
    maxPrice: 320,
    defaultPrice: 235,
    goalType: 'profit',
    goalValue: 5000,
    goalLabel: 'Earn at least $5,000 profit at 700 cameras (without exceeding $260/camera)',
    examLesson:
      'At P = $250, Contribution = $50/unit → Total Contribution = $35,000 → Profit = $35,000 − $30,000 = $5,000!',
  },
  {
    quarter: 'Q2',
    headline: 'Landlord Rent Hike (+$10,000 TFC)',
    story:
      'Factory rent jumps! TFC rises from $30,000 to $40,000 while VC stays $200/camera. Demand is 800 cameras—set a price that keeps BEQ ≤ 500 units!',
    tfc: 40000,
    vc: 200,
    fixedQ: 800,
    minPrice: 220,
    maxPrice: 320,
    defaultPrice: 250,
    goalType: 'beq',
    goalValue: 500,
    goalLabel: 'Bring Break-Even Quantity down to 500 units or fewer',
    examLesson:
      'To get BEQ ≤ 500 when TFC = $40,000, you need Contribution ≥ $40,000 ÷ 500 = $80 → Price ≥ $280!',
  },
  {
    quarter: 'Q3',
    headline: 'Bulk Optical Lens Deal (VC Drops to $170!)',
    story:
      'Purchasing economies of scale cut VC from $200 to $170/camera! TFC is back to $30,000. Retailers will buy 750 cameras if you keep price competitive.',
    tfc: 30000,
    vc: 170,
    fixedQ: 750,
    minPrice: 190,
    maxPrice: 270,
    defaultPrice: 210,
    goalType: 'profit',
    goalValue: 15000,
    goalLabel: 'Hit at least $15,000 profit at 750 cameras',
    examLesson:
      'Target Price = (($30,000 + $15,000) ÷ 750) + $170 = $60 + $170 = $230/camera!',
  },
  {
    quarter: 'Q4',
    headline: 'Import Tariff Shock (+$25 VC)',
    story:
      'New tariffs on imported CMOS sensors push VC up to $225/camera (TFC = $30,000). Set the lowest price that still delivers at least $10,000 profit at 800 cameras!',
    tfc: 30000,
    vc: 225,
    fixedQ: 800,
    minPrice: 230,
    maxPrice: 310,
    defaultPrice: 250,
    goalType: 'profit',
    goalValue: 10000,
    goalLabel: 'Hit at least $10,000 profit at 800 cameras despite $225 VC',
    examLesson:
      'Target Price = (($30,000 + $10,000) ÷ 800) + $225 = $50 + $225 = $275/camera!',
  },
  {
    quarter: 'Q5',
    headline: 'Holiday Marketing Blitz (+$15k TFC)',
    story:
      'You invest $15,000 in holiday ads (TFC = $45,000, VC = $200). Pre-orders surge to 1,000 cameras—keep BEQ at 600 units or lower!',
    tfc: 45000,
    vc: 200,
    fixedQ: 1000,
    minPrice: 220,
    maxPrice: 320,
    defaultPrice: 250,
    goalType: 'beq',
    goalValue: 600,
    goalLabel: 'Keep BEQ ≤ 600 cameras even with $45,000 TFC',
    examLesson:
      'Need Contribution ≥ $45,000 ÷ 600 = $75/unit → Selling Price ≥ $275!',
  },
  {
    quarter: 'Q6',
    headline: 'Boardroom Finale: Dan Electro Target Price',
    story:
      'Classic Dan Electro exam challenge! TFC = $30,000, VC = $200/camera, Target Output = 700 cameras. Hit at least $10,000 profit!',
    tfc: 30000,
    vc: 200,
    fixedQ: 700,
    minPrice: 220,
    maxPrice: 300,
    defaultPrice: 245,
    goalType: 'profit',
    goalValue: 10000,
    goalLabel: 'Achieve at least $10,000 profit at 700 cameras',
    examLesson:
      'Exact Target Price = ($40,000 ÷ 700) + $200 = $257.14 → setting P ≥ $258 guarantees ≥ $10,000 profit!',
  },
];

const CeoMarginRush: React.FC<BreakEvenGameProps> = ({ progress, onUpdateProgress }) => {
  const [qIdx, setQIdx] = useState(0);
  const [price, setPrice] = useState(CEO_QUARTERS[0].defaultPrice);
  const [locked, setLocked] = useState(false);
  const [totalCash, setTotalCash] = useState(0);
  const [goalsHit, setGoalsHit] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = CEO_QUARTERS[qIdx];
  const contrib = price - q.vc;
  const beq = contrib > 0 ? q.tfc / contrib : Infinity;
  const profit = contrib * q.fixedQ - q.tfc;
  const metGoal =
    q.goalType === 'profit' ? profit >= q.goalValue : beq <= q.goalValue;

  const lockQuarter = () => {
    if (locked) return;
    setLocked(true);
    const nextCash = totalCash + Math.max(0, Math.round(profit)) + (metGoal ? 5000 : 0);
    setTotalCash(nextCash);
    if (metGoal) setGoalsHit((g) => g + 1);
    if (qIdx === CEO_QUARTERS.length - 1) {
      onUpdateProgress((prev) => ({
        ...prev,
        ceoBestCash: Math.max(prev.ceoBestCash, nextCash),
      }));
    }
  };

  const nextQuarter = () => {
    if (qIdx + 1 >= CEO_QUARTERS.length) {
      setFinished(true);
      return;
    }
    const next = qIdx + 1;
    setQIdx(next);
    setPrice(CEO_QUARTERS[next].defaultPrice);
    setLocked(false);
  };

  const resetSim = () => {
    setQIdx(0);
    setPrice(CEO_QUARTERS[0].defaultPrice);
    setLocked(false);
    setTotalCash(0);
    setGoalsHit(0);
    setFinished(false);
  };

  // Mini live SVG chart
  const maxQ = 1200;
  const maxY = Math.max(price * maxQ, q.tfc + q.vc * maxQ, 320000);
  const mx = (units: number) => 42 + (units / maxQ) * 320;
  const my = (val: number) => 148 - (val / maxY) * 124;
  const bepInView = Number.isFinite(beq) && beq >= 0 && beq <= maxQ;

  if (finished) {
    return (
      <div className="rounded-3xl border border-slate-200/90 bg-white/90 p-6 text-center shadow-xs backdrop-blur-xl sm:p-8 dark:border-white/[0.09] dark:bg-[#0d1017]/90">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300">
          <Award className="h-3.5 w-3.5" />
          BOARDROOM COMPLETE
        </span>
        <h3 className="mt-3 text-2xl font-semibold text-slate-950 dark:text-white">
          Dan Electro Cumulative Score: {fmtMoney(totalCash)}
        </h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          You hit {goalsHit} / {CEO_QUARTERS.length} board targets • All-time best:{' '}
          {fmtMoney(Math.max(progress.ceoBestCash, totalCash))}
        </p>
        <button
          type="button"
          onClick={resetSim}
          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-amber-500 px-6 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-400"
        >
          <RotateCcw className="h-4 w-4" />
          Replay 6 Quarters
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5 rounded-3xl border border-slate-200/90 bg-white/90 p-5 shadow-xs backdrop-blur-xl sm:p-7 dark:border-white/[0.09] dark:bg-[#0d1017]/90">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-white/[0.08]">
        <div>
          <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-700 dark:text-amber-300">
            {q.quarter} OF 6 • CEO MARGIN RUSH
          </span>
          <h3 className="mt-1.5 text-xl font-semibold text-slate-950 dark:text-white">
            {q.headline}
          </h3>
        </div>
        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="rounded-xl bg-slate-100 px-3 py-1.5 font-bold text-slate-800 dark:bg-white/[0.08] dark:text-white">
            Cash: {fmtMoney(totalCash)}
          </span>
          <span className="rounded-xl bg-emerald-500/12 px-3 py-1.5 font-bold text-emerald-700 dark:text-emerald-300">
            Goals: {goalsHit}/{qIdx + (locked ? 1 : 0)}
          </span>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{q.story}</p>

      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/[0.07] px-4 py-3 text-sm font-medium text-amber-900 dark:text-amber-200">
        <strong>Board Goal:</strong> {q.goalLabel}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Controls */}
        <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-white/[0.08] dark:bg-white/[0.03]">
          <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
            <div className="rounded-xl bg-white p-2.5 dark:bg-white/[0.04]">
              <div className="text-[10px] text-slate-400">TFC</div>
              <div className="font-bold text-slate-900 dark:text-white">{fmtMoney(q.tfc)}</div>
            </div>
            <div className="rounded-xl bg-white p-2.5 dark:bg-white/[0.04]">
              <div className="text-[10px] text-slate-400">VC / unit</div>
              <div className="font-bold text-slate-900 dark:text-white">{fmtMoney(q.vc)}</div>
            </div>
            <div className="rounded-xl bg-white p-2.5 dark:bg-white/[0.04]">
              <div className="text-[10px] text-slate-400">Orders (Q)</div>
              <div className="font-bold text-slate-900 dark:text-white">{fmtInt(q.fixedQ)}</div>
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-baseline justify-between">
              <label htmlFor="ceo-price" className="text-sm font-semibold text-slate-900 dark:text-white">
                Set Selling Price (P)
              </label>
              <span className="font-mono text-lg font-bold text-amber-600 dark:text-amber-400">
                {fmtMoney(price)} / camera
              </span>
            </div>
            <input
              id="ceo-price"
              type="range"
              min={q.minPrice}
              max={q.maxPrice}
              step={1}
              disabled={locked}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full"
            />
            <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-400">
              <span>{fmtMoney(q.minPrice)}</span>
              <span>Contribution: {fmtMoney(contrib)}/unit</span>
              <span>{fmtMoney(q.maxPrice)}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
            <div
              className={`rounded-xl border p-3 ${
                q.goalType === 'beq' && metGoal
                  ? 'border-emerald-500/40 bg-emerald-500/10'
                  : 'border-slate-200/80 bg-white dark:border-white/[0.07] dark:bg-white/[0.03]'
              }`}
            >
              <div className="text-[10px] text-slate-400">LIVE BEQ</div>
              <div className="mt-0.5 text-base font-bold text-slate-900 dark:text-white">
                {Number.isFinite(beq) ? `${Math.ceil(beq)} units` : 'Never'}
              </div>
            </div>
            <div
              className={`rounded-xl border p-3 ${
                profit >= 0
                  ? 'border-emerald-500/40 bg-emerald-500/10'
                  : 'border-rose-500/40 bg-rose-500/10'
              }`}
            >
              <div className="text-[10px] text-slate-400">LIVE PROFIT AT Q={q.fixedQ}</div>
              <div className="mt-0.5 text-base font-bold text-slate-900 dark:text-white">
                {fmtMoney(profit)}
              </div>
            </div>
          </div>
        </div>

        {/* Live Mini Break-Even Graph */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-white/[0.08] dark:bg-white/[0.03]">
          <div className="mb-1 flex items-center justify-between font-mono text-[11px] text-slate-400">
            <span>LIVE BREAK-EVEN PREVIEW</span>
            <span>TR (green) vs TC (rose)</span>
          </div>
          <svg viewBox="0 0 385 170" className="h-auto w-full">
            <line x1="42" y1="20" x2="42" y2="148" stroke="currentColor" strokeOpacity="0.2" />
            <line x1="42" y1="148" x2="365" y2="148" stroke="currentColor" strokeOpacity="0.2" />
            {/* FC */}
            <line
              x1={mx(0)}
              y1={my(q.tfc)}
              x2={mx(maxQ)}
              y2={my(q.tfc)}
              stroke="#60a5fa"
              strokeWidth="1.6"
              strokeDasharray="4 4"
            />
            {/* TC */}
            <line
              x1={mx(0)}
              y1={my(q.tfc)}
              x2={mx(maxQ)}
              y2={my(q.tfc + q.vc * maxQ)}
              stroke="#f43f5e"
              strokeWidth="2.2"
            />
            {/* TR */}
            <line
              x1={mx(0)}
              y1={my(0)}
              x2={mx(maxQ)}
              y2={my(price * maxQ)}
              stroke="#10b981"
              strokeWidth="2.2"
            />
            {/* Actual Q line */}
            <line
              x1={mx(q.fixedQ)}
              y1="22"
              x2={mx(q.fixedQ)}
              y2="148"
              stroke="#f59e0b"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            {bepInView && (
              <>
                <line
                  x1={mx(beq)}
                  y1={my(beq * price)}
                  x2={mx(beq)}
                  y2="148"
                  stroke="#f59e0b"
                  strokeDasharray="3 3"
                />
                <circle
                  cx={mx(beq)}
                  cy={my(beq * price)}
                  r="5"
                  fill="#f59e0b"
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
              </>
            )}
            <text x="200" y="164" textAnchor="middle" fill="currentColor" opacity="0.55" fontSize="10" fontFamily="monospace">
              Output (0 → 1,200 units)
            </text>
          </svg>
        </div>
      </div>

      {!locked ? (
        <button
          type="button"
          onClick={lockQuarter}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-400"
        >
          <ShieldCheck className="h-4 w-4" />
          Lock In {q.quarter} Price ({fmtMoney(price)})
        </button>
      ) : (
        <div className="space-y-3">
          <div
            className={`rounded-2xl border p-4 text-sm ${
              metGoal
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
                : 'border-rose-500/30 bg-rose-500/10 text-rose-800 dark:text-rose-200'
            }`}
          >
            <div className="font-semibold">
              {metGoal
                ? `Target Achieved! +$5,000 Board Bonus + ${fmtMoney(Math.max(0, profit))} Profit!`
                : 'Board Target Missed — check the exact formula below:'}
            </div>
            <div className="mt-1 text-xs opacity-90">{q.examLesson}</div>
          </div>
          <button
            type="button"
            onClick={nextQuarter}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            {qIdx + 1 >= CEO_QUARTERS.length ? 'Finish Boardroom Report' : `Advance to ${CEO_QUARTERS[qIdx + 1].quarter}`}
          </button>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// Game 3: Cost Conveyor Sort (Speed Classification Arcade)
// ============================================================================
const CostConveyorGame: React.FC<BreakEvenGameProps> = ({ progress, onUpdateProgress }) => {
  const [axis, setAxis] = useState<'vf' | 'di'>('vf');
  const [deck, setDeck] = useState<CostItem[]>(() => [...COST_ITEMS]);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lastMsg, setLastMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [done, setDone] = useState(false);

  const startDeck = (nextAxis: 'vf' | 'di') => {
    setAxis(nextAxis);
    const shuffled = [...COST_ITEMS].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setIdx(0);
    setScore(0);
    setStreak(0);
    setLastMsg(null);
    setDone(false);
  };

  const current = deck[idx];

  const sortCurrent = useCallback(
    (choice: string) => {
      if (done || !current) return;
      const correct = axis === 'vf' ? current.vf : current.di;
      const ok = choice === correct;
      const nextStreak = ok ? streak + 1 : 0;
      const nextScore = ok ? score + 100 + streak * 25 : score;

      setStreak(nextStreak);
      setScore(nextScore);
      setLastMsg({
        ok,
        text: ok
          ? `Spot on! ${axis === 'vf' ? current.whyVF : current.whyDI}`
          : `Actually ${correct}. ${axis === 'vf' ? current.whyVF : current.whyDI}`,
      });

      if (idx + 1 >= deck.length) {
        setDone(true);
        onUpdateProgress((prev) => ({
          ...prev,
          conveyorBestScore: Math.max(prev.conveyorBestScore, nextScore),
        }));
      } else {
        setIdx(idx + 1);
      }
    },
    [done, current, axis, streak, score, idx, deck.length, onUpdateProgress],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      const k = e.key.toLowerCase();
      if (k === '1' || k === 'a' || k === 'arrowleft') {
        sortCurrent(axis === 'vf' ? 'VC' : 'Direct');
      } else if (k === '2' || k === 'd' || k === 'arrowright') {
        sortCurrent(axis === 'vf' ? 'FC' : 'Indirect');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [axis, sortCurrent]);

  const leftOpt = axis === 'vf' ? { val: 'VC', label: 'Variable Cost (VC)' } : { val: 'Direct', label: 'Direct Cost' };
  const rightOpt = axis === 'vf' ? { val: 'FC', label: 'Fixed Cost (FC)' } : { val: 'Indirect', label: 'Indirect (Overhead)' };

  return (
    <div className="space-y-5 rounded-3xl border border-slate-200/90 bg-white/90 p-5 shadow-xs backdrop-blur-xl sm:p-7 dark:border-white/[0.09] dark:bg-[#0d1017]/90">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-white/[0.08]">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => startDeck('vf')}
            className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              axis === 'vf'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                : 'bg-slate-100 text-slate-600 dark:bg-white/[0.06] dark:text-slate-300'
            }`}
          >
            Variable vs. Fixed
          </button>
          <button
            type="button"
            onClick={() => startDeck('di')}
            className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              axis === 'di'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                : 'bg-slate-100 text-slate-600 dark:bg-white/[0.06] dark:text-slate-300'
            }`}
          >
            Direct vs. Indirect
          </button>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="text-slate-500">
            Card {Math.min(idx + 1, deck.length)}/{deck.length}
          </span>
          <span className="rounded-lg bg-amber-500/15 px-2.5 py-1 font-bold text-amber-700 dark:text-amber-300">
            {fmtInt(score)} pts (Best: {fmtInt(progress.conveyorBestScore)})
          </span>
        </div>
      </div>

      {done ? (
        <div className="py-6 text-center">
          <div className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            ALL 12 EXPENSES SORTED
          </div>
          <h3 className="mt-2 text-2xl font-semibold text-slate-950 dark:text-white">
            Score: {fmtInt(score)} pts
          </h3>
          <button
            type="button"
            onClick={() => startDeck(axis)}
            className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-amber-500 px-6 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-400"
          >
            <RotateCcw className="h-4 w-4" />
            Shuffle &amp; Sort Again
          </button>
        </div>
      ) : (
        <div className="mx-auto max-w-xl space-y-5 py-2 text-center">
          <div className="rounded-3xl border border-slate-200 bg-slate-50/90 p-6 shadow-xs dark:border-white/[0.1] dark:bg-white/[0.04]">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
              Dan Electro Expense Invoice
            </div>
            <div className="mt-2 text-xl font-semibold text-slate-950 dark:text-white">
              {current.name}
            </div>
            <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">{current.sub}</div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => sortCurrent(leftOpt.val)}
              className="cursor-pointer rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm font-semibold text-slate-900 shadow-2xs transition hover:border-amber-400 hover:bg-amber-500/10 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-white"
            >
              <div>{leftOpt.label}</div>
              <div className="mt-1 font-mono text-[10px] text-slate-400">Press A or 1</div>
            </button>
            <button
              type="button"
              onClick={() => sortCurrent(rightOpt.val)}
              className="cursor-pointer rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm font-semibold text-slate-900 shadow-2xs transition hover:border-blue-400 hover:bg-blue-500/10 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-white"
            >
              <div>{rightOpt.label}</div>
              <div className="mt-1 font-mono text-[10px] text-slate-400">Press D or 2</div>
            </button>
          </div>
        </div>
      )}

      {lastMsg && (
        <div
          className={`rounded-2xl border p-3.5 text-xs ${
            lastMsg.ok
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
              : 'border-rose-500/30 bg-rose-500/10 text-rose-800 dark:text-rose-200'
          }`}
        >
          {lastMsg.text}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// Game Mode Selector Shell
// ============================================================================
export const BreakEvenGame: React.FC<BreakEvenGameProps> = ({ progress, onUpdateProgress }) => {
  const [mode, setMode] = useState<GameMode>('blitz');

  const modes = useMemo(
    () =>
      [
        {
          id: 'blitz' as const,
          title: 'Break-Even Blitz',
          desc: '60s speed arcade • formulas, calcs & IB traps',
          badge: `Best ${fmtInt(progress.blitzBestScore)}`,
          icon: Zap,
        },
        {
          id: 'ceo' as const,
          title: 'CEO Margin Rush',
          desc: '6-quarter Dan Electro boardroom simulator',
          badge: `Best ${fmtMoney(progress.ceoBestCash)}`,
          icon: TrendingUp,
        },
        {
          id: 'conveyor' as const,
          title: 'Cost Conveyor Sort',
          desc: 'Rapid-fire VC/FC & Direct/Indirect sorter',
          badge: `Best ${fmtInt(progress.conveyorBestScore)}`,
          icon: Layers,
        },
      ] as const,
    [progress.blitzBestScore, progress.ceoBestCash, progress.conveyorBestScore],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            <Gamepad2 className="h-3.5 w-3.5" />
            Dan Electro Review Arcade
          </div>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
            Play to Master Units 3.1–3.3
          </h2>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
          <Sparkles className="h-3.5 w-3.5 text-amber-500" />
          3 Interactive Modes
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {modes.map((m) => {
          const Icon = m.icon;
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition ${
                active
                  ? 'border-amber-500/70 bg-amber-500/[0.09] shadow-xs'
                  : 'border-slate-200/90 bg-white/85 hover:border-slate-300 dark:border-white/[0.08] dark:bg-[#0d1017]/80 dark:hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                    active
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-100 text-slate-600 dark:bg-white/[0.07] dark:text-slate-300'
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <span className="font-mono text-[10.5px] font-semibold text-amber-700 dark:text-amber-300">
                  {m.badge}
                </span>
              </div>
              <div className="mt-3">
                <div className="text-sm font-semibold text-slate-950 dark:text-white">{m.title}</div>
                <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{m.desc}</div>
              </div>
            </button>
          );
        })}
      </div>

      {mode === 'blitz' && (
        <BlitzArcade progress={progress} onUpdateProgress={onUpdateProgress} />
      )}
      {mode === 'ceo' && (
        <CeoMarginRush progress={progress} onUpdateProgress={onUpdateProgress} />
      )}
      {mode === 'conveyor' && (
        <CostConveyorGame progress={progress} onUpdateProgress={onUpdateProgress} />
      )}
    </div>
  );
};
