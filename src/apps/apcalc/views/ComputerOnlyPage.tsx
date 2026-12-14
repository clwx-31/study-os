import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Eye,
  Flame,
  Keyboard,
  Laptop,
  Layers,
  Lightbulb,
  PenTool,
  RotateCcw,
  Shuffle,
  Sliders,
  XCircle,
  Zap,
} from 'lucide-react';
import type { ModuleId, ModuleMeta, PracticeBankProblem, RouteId, SolutionStep } from '../types/study';
import type { ProblemStatus } from '../hooks/usePracticeBankProgress';
import { ELECTRONIC_DRILLS } from '../data/electronicDrills';
import { getPracticeBankForModule } from '../data/practiceBank';
import { ElectronicUnitSection } from '../components/ElectronicUnitSection';
import { UnitDiagramSwitch } from '../components/UnitDiagramSwitch';
import { MathBlock, MathText } from '../components/MathText';
import { parseNumericExpression } from '../components/QuizEngine';
import { WorkedSolutionPanel } from '../components/WorkedSolutionPanel';

type ComputerModeTab = 'flashcards' | 'visuals' | 'drills' | 'rapid-fire';

interface Flashcard {
  id: string;
  tag: string;
  front: string;
  back: string;
  formula?: string;
  steps?: SolutionStep[];
  finalAnswer?: string;
}

function buildFlashcardsForModule(mod: ModuleMeta): Flashcard[] {
  const cards: Flashcard[] = [];
  mod.concepts.forEach((c, idx) => {
    cards.push({
      id: `${mod.id}-fc-c-${idx}`,
      tag: 'Core Concept',
      front: `Explain the core rule & setup for: **${c.title}**`,
      back: `${c.summary}\n\n${c.bullets.map((b) => `• ${b}`).join('\n')}`,
      formula: c.keyFormulas?.[0],
    });
    if (c.apTip) {
      cards.push({
        id: `${mod.id}-fc-tip-${idx}`,
        tag: 'AP Exam Trap',
        front: `What is the #1 AP exam pitfall or rule to remember for **${c.title}**?`,
        back: c.apTip,
      });
    }
  });
  mod.examples.forEach((ex, idx) => {
    cards.push({
      id: `${mod.id}-fc-ex-${idx}`,
      tag: ex.packetRef ? `Worked Example • ${ex.packetRef}` : 'Worked Example',
      front: `${ex.title}\n\n${ex.prompt}`,
      back: `**Strategy Hint:** ${ex.hint}`,
      steps: ex.steps,
      finalAnswer: ex.finalAnswer,
    });
  });
  return cards;
}

interface ComputerOnlyPageProps {
  modules: ModuleMeta[];
  completedIds: string[];
  onCompleteDrill: (id: string) => void;
  onResetElectronic: () => void;
  getUnitCount: (id: ModuleId) => { done: number; total: number };
  bankResults: Record<string, ProblemStatus>;
  bankStreak: number;
  onRecordBankAnswer: (problemId: string, correct: boolean) => void;
  onOpenToolkit: (tab: 'calc' | 'scratchpad') => void;
  onNavigate: (route: RouteId) => void;
}

export const ComputerOnlyPage: React.FC<ComputerOnlyPageProps> = ({
  modules,
  completedIds,
  onCompleteDrill,
  onResetElectronic,
  getUnitCount,
  bankResults,
  bankStreak,
  onRecordBankAnswer,
  onOpenToolkit,
  onNavigate,
}) => {
  const [selectedUnit, setSelectedUnit] = useState<ModuleId>('module-1');
  const [activeTab, setActiveTab] = useState<ComputerModeTab>('rapid-fire');

  // Flashcard state
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Rapid-Fire Trainer state
  const [includeNumeric, setIncludeNumeric] = useState(false);
  const [rapidIdx, setRapidIdx] = useState(0);
  const [rapidPicked, setRapidPicked] = useState<number | null>(null);
  const [rapidNumInput, setRapidNumInput] = useState('');
  const [rapidSubmitted, setRapidSubmitted] = useState(false);
  const [rapidOk, setRapidOk] = useState(false);
  const [rapidHint, setRapidHint] = useState(false);
  const [rapidShowSol, setRapidShowSol] = useState(false);
  const [rapidOrder, setRapidOrder] = useState<string[] | null>(null);

  const activeModule = modules.find((m) => m.id === selectedUnit) ?? modules[0];
  const flashcards = useMemo(() => buildFlashcardsForModule(activeModule), [activeModule]);

  const unitBank = useMemo(() => getPracticeBankForModule(selectedUnit), [selectedUnit]);
  const rapidPool = useMemo(() => {
    const filtered = includeNumeric ? unitBank : unitBank.filter((p) => p.type === 'mcq');
    if (!rapidOrder) return filtered;
    const byId = new Map(filtered.map((p) => [p.id, p]));
    return rapidOrder
      .map((id) => byId.get(id))
      .filter((p): p is PracticeBankProblem => p !== undefined);
  }, [unitBank, includeNumeric, rapidOrder]);

  const currentRapid = rapidPool[rapidIdx] ?? rapidPool[0];
  const currentCard = flashcards[cardIdx] ?? flashcards[0];

  // Reset per-unit local indices when switching units
  useEffect(() => {
    setCardIdx(0);
    setFlipped(false);
    setRapidIdx(0);
    setRapidOrder(null);
    setRapidPicked(null);
    setRapidNumInput('');
    setRapidSubmitted(false);
    setRapidHint(false);
    setRapidShowSol(false);
  }, [selectedUnit, includeNumeric]);

  // Reset per-question state when rapid problem changes
  useEffect(() => {
    setRapidPicked(null);
    setRapidNumInput('');
    setRapidSubmitted(false);
    setRapidOk(false);
    setRapidHint(false);
    setRapidShowSol(false);
  }, [currentRapid?.id]);

  // Keyboard shortcuts for zero-mouse / fast computer-only studying
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (activeTab === 'flashcards') {
        if (e.code === 'Space') {
          e.preventDefault();
          setFlipped((f) => !f);
        } else if (e.key === 'ArrowRight') {
          setFlipped(false);
          setCardIdx((i) => Math.min(flashcards.length - 1, i + 1));
        } else if (e.key === 'ArrowLeft') {
          setFlipped(false);
          setCardIdx((i) => Math.max(0, i - 1));
        }
      } else if (activeTab === 'rapid-fire' && currentRapid) {
        const key = e.key.toLowerCase();
        if (currentRapid.type === 'mcq' && currentRapid.choices) {
          const map: Record<string, number> = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
          if (key in map && map[key] < currentRapid.choices.length) {
            e.preventDefault();
            const choiceIdx = map[key];
            setRapidPicked(choiceIdx);
            const ok = choiceIdx === currentRapid.correctIndex;
            setRapidSubmitted(true);
            setRapidShowSol(true);
            setRapidOk(ok);
            onRecordBankAnswer(currentRapid.id, ok);
          }
        }
        if (key === 'h') {
          setRapidHint((h) => !h);
        } else if (key === 's') {
          setRapidShowSol((s) => !s);
        } else if (e.key === 'ArrowRight' || (e.key === 'Enter' && rapidSubmitted)) {
          e.preventDefault();
          setRapidIdx((i) => (i + 1) % Math.max(1, rapidPool.length));
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setRapidIdx((i) => Math.max(0, i - 1));
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, flashcards.length, currentRapid, rapidSubmitted, rapidPool.length, onRecordBankAnswer]);

  const totalDrills = ELECTRONIC_DRILLS.length;
  const totalDone = ELECTRONIC_DRILLS.filter((d) => completedIds.includes(d.id)).length;
  const overallPct = totalDrills > 0 ? Math.round((totalDone / totalDrills) * 100) : 0;

  const rapidMasteredInUnit = rapidPool.filter((p) => bankResults[p.id] === 'correct').length;

  const handleShuffleRapid = () => {
    const ids = (includeNumeric ? unitBank : unitBank.filter((p) => p.type === 'mcq')).map(
      (p) => p.id,
    );
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setRapidOrder(ids);
    setRapidIdx(0);
  };

  const handleRapidNumericCheck = () => {
    if (!currentRapid) return;
    const parsed = parseNumericExpression(rapidNumInput);
    const tol = currentRapid.tolerance ?? 0.015;
    const ok =
      parsed !== null &&
      currentRapid.numericAnswer !== undefined &&
      Math.abs(parsed - currentRapid.numericAnswer) <= tol;
    setRapidSubmitted(true);
    setRapidShowSol(true);
    setRapidOk(ok);
    onRecordBankAnswer(currentRapid.id, ok);
  };

  return (
    <div className="space-y-6">
      {/* Clean Header */}
      <section className="rounded-3xl border border-slate-200/90 bg-white/90 p-6 shadow-2xs backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#0d1017]/90">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="max-w-2xl space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-3 py-0.5 font-mono text-[11px] font-semibold text-blue-700 ring-1 ring-blue-500/20 dark:text-blue-300">
                <Laptop className="h-3.5 w-3.5" />
                COMPUTER-ONLY MODE • ALL 6 UNITS
              </span>
              {bankStreak > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                  <Flame className="h-3 w-3" />
                  Streak {bankStreak}
                </span>
              )}
            </div>
            <h1 className="text-2xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-3xl dark:text-white">
              Zero-Paper Study Studio
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Study every single unit entirely on screen—switch freely between{' '}
              <strong>Keyboard Rapid-Fire MCQ</strong>, <strong>Interactive Tap Drills</strong>,{' '}
              <strong>60fps Visual Labs</strong>, and <strong>Active-Recall Flashcards</strong>,
              with a built-in Calculus Calculator &amp; Whiteboard always one click away.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => onOpenToolkit('calc')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-slate-950 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
              >
                <Calculator className="h-3.5 w-3.5" />
                Open Calculator
              </button>
              <button
                type="button"
                onClick={() => onOpenToolkit('scratchpad')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-slate-400 dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-slate-100"
              >
                <PenTool className="h-3.5 w-3.5" />
                Open Scratchpad
              </button>
              {totalDone > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('Reset all Computer-Only tap drill checkmarks?')) {
                      onResetElectronic();
                    }
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-slate-400 transition hover:text-rose-500"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset Drills
                </button>
              )}
            </div>
          </div>

          {/* Compact Progress Summary */}
          <div className="min-w-[200px] rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-white/[0.07] dark:bg-white/[0.03]">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400">
              All-Units Drill Progress
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-bold tabular-nums text-slate-950 dark:text-white">
                {overallPct}%
              </span>
              <span className="font-mono text-xs text-slate-500">
                {totalDone}/{totalDrills} drills
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/[0.08]">
              <div
                className="h-full rounded-full bg-blue-500 transition-all"
                style={{ width: `${overallPct}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6-Unit Selector Strip */}
      <section className="grid gap-2 sm:grid-cols-2 lg:grid-cols-6">
        {modules.map((mod) => {
          const { done, total } = getUnitCount(mod.id);
          const active = selectedUnit === mod.id;
          const complete = done === total && total > 0;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => setSelectedUnit(mod.id)}
              className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-3 text-left transition ${
                active
                  ? 'border-slate-950 bg-slate-950 text-white shadow-xs dark:border-white dark:bg-white dark:text-slate-950'
                  : 'border-slate-200/80 bg-white/85 text-slate-800 hover:border-slate-300 dark:border-white/[0.08] dark:bg-[#0d1017]/85 dark:text-slate-200 dark:hover:border-white/[0.18]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-[10px] font-bold ${
                    active ? 'opacity-70' : 'text-blue-600 dark:text-blue-400'
                  }`}
                >
                  U0{mod.number}
                </span>
                <span className="inline-flex items-center gap-0.5 font-mono text-[10px] opacity-80">
                  {complete && <CheckCircle2 className="h-3 w-3 text-emerald-500" />}
                  {done}/{total}
                </span>
              </div>
              <div className="mt-1.5 truncate text-xs font-semibold">{mod.shortTitle}</div>
            </button>
          );
        })}
      </section>

      {/* Active Unit Mode Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap gap-1 rounded-2xl border border-slate-200/90 bg-slate-100/80 p-1 dark:border-white/[0.08] dark:bg-white/[0.04]">
          {(
            [
              { id: 'rapid-fire', label: 'Rapid-Fire Practice', icon: Zap },
              { id: 'drills', label: 'Tap & Step Drills (5)', icon: Layers },
              { id: 'flashcards', label: `Flashcards (${flashcards.length})`, icon: BookOpen },
              { id: 'visuals', label: '60fps Visual Lab', icon: Sliders },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-white text-slate-950 shadow-xs dark:bg-white dark:text-slate-950'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onNavigate(activeModule.id)}
          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-slate-500 transition hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
        >
          Open full Unit {activeModule.number} page
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* MODE 1: KEYBOARD RAPID-FIRE TRAINER */}
      {activeTab === 'rapid-fire' && currentRapid && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 dark:border-white/[0.08] dark:bg-[#0d1017]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-semibold text-slate-900 dark:text-white">
                Unit {activeModule.number}: {rapidMasteredInUnit}/{rapidPool.length} mastered
              </span>
              <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                <input
                  type="checkbox"
                  checked={includeNumeric}
                  onChange={(e) => setIncludeNumeric(e.target.checked)}
                  className="h-3.5 w-3.5 accent-blue-600"
                />
                Include Numeric Entry (all {unitBank.length} Qs)
              </label>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="hidden items-center gap-1 font-mono text-[10px] text-slate-400 sm:inline-flex">
                <Keyboard className="h-3 w-3" />
                Keys: A–D / 1–4 pick • H hint • S solution • → next
              </span>
              <button
                type="button"
                onClick={handleShuffleRapid}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 hover:border-slate-300 dark:border-white/[0.10] dark:text-slate-200"
              >
                <Shuffle className="h-3 w-3" />
                Shuffle
              </button>
            </div>
          </div>

          <article className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-2xs dark:border-white/[0.08] dark:bg-[#0d1017]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-slate-950 px-2.5 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-white dark:text-slate-950">
                  #{rapidIdx + 1} / {rapidPool.length}
                </span>
                <span className="rounded-md bg-blue-500/10 px-2 py-0.5 text-xs font-medium text-blue-700 dark:text-blue-300">
                  {currentRapid.topic}
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  {currentRapid.sourceRef}
                </span>
              </div>
              {bankResults[currentRapid.id] === 'correct' && (
                <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Mastered
                </span>
              )}
            </div>

            <div className="mt-4 text-base leading-relaxed text-slate-900 dark:text-slate-100">
              <MathText text={currentRapid.prompt} />
            </div>

            {currentRapid.table && (
              <div className="mt-3 overflow-x-auto">
                <table className="w-full max-w-lg border-collapse text-center text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-300 bg-slate-50 dark:border-white/[0.10] dark:bg-white/[0.03]">
                      {currentRapid.table.headers.map((h, i) => (
                        <th key={i} className="px-3 py-1.5 font-semibold">
                          <MathText text={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {currentRapid.table.rows.map((r, ri) => (
                      <tr key={ri} className="border-b border-slate-200 dark:border-white/[0.06]">
                        {r.map((c, ci) => (
                          <td key={ci} className="px-3 py-1.5 font-mono tabular-nums">
                            <MathText text={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setRapidHint((h) => !h)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-amber-500/25 bg-amber-500/[0.06] px-3 py-1 text-xs font-medium text-amber-800 dark:text-amber-300"
              >
                <Lightbulb className="h-3.5 w-3.5" />
                {rapidHint ? 'Hide Hint' : 'Hint (H)'}
              </button>
              <button
                type="button"
                onClick={() => setRapidShowSol((s) => !s)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-blue-500/25 bg-blue-500/[0.07] px-3 py-1 text-xs font-semibold text-blue-700 transition hover:bg-blue-500/[0.13] dark:text-blue-300"
              >
                <Eye className="h-3.5 w-3.5" />
                {rapidShowSol ? 'Hide Worked Solution' : 'Full Worked Solution (S)'}
              </button>
            </div>
            {rapidHint && (
              <div className="mt-2 rounded-xl border border-amber-500/20 bg-amber-500/[0.05] px-3.5 py-2.5 text-xs text-amber-950 dark:text-amber-100">
                <MathText text={currentRapid.hint} />
              </div>
            )}

            {currentRapid.type === 'mcq' && currentRapid.choices && (
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {currentRapid.choices.map((ch, idx) => {
                  const picked = rapidPicked === idx;
                  const isRight = idx === currentRapid.correctIndex;
                  let cls =
                    'border-slate-200/90 bg-slate-50/50 hover:border-slate-400 dark:border-white/[0.09] dark:bg-white/[0.02] dark:hover:border-white/25';
                  if (rapidSubmitted) {
                    if (isRight) {
                      cls =
                        'border-emerald-500 bg-emerald-500/10 text-emerald-950 dark:text-emerald-100';
                    } else if (picked) {
                      cls = 'border-rose-500 bg-rose-500/10 text-rose-950 dark:text-rose-100';
                    } else {
                      cls = 'border-slate-200/60 opacity-50 dark:border-white/[0.05]';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setRapidPicked(idx);
                        const ok = idx === currentRapid.correctIndex;
                        setRapidSubmitted(true);
                        setRapidShowSol(true);
                        setRapidOk(ok);
                        onRecordBankAnswer(currentRapid.id, ok);
                      }}
                      className={`flex cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition ${cls}`}
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-current/25 font-mono text-xs font-bold">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <MathText text={ch} />
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {currentRapid.type === 'numeric' && (
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <input
                  type="text"
                  value={rapidNumInput}
                  onChange={(e) => setRapidNumInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleRapidNumericCheck();
                  }}
                  placeholder={currentRapid.unitHint ?? 'Enter fraction, decimal, pi, e, sqrt(), ln()'}
                  className="w-72 rounded-xl border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-white"
                />
                <button
                  type="button"
                  onClick={handleRapidNumericCheck}
                  className="cursor-pointer rounded-xl bg-slate-950 px-4 py-2 text-xs font-semibold text-white dark:bg-white dark:text-slate-950"
                >
                  Check
                </button>
              </div>
            )}

            {rapidSubmitted && (
              <div
                className={`mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold ${
                  rapidOk
                    ? 'border-emerald-500/30 bg-emerald-500/[0.07] text-emerald-950 dark:text-emerald-100'
                    : 'border-rose-500/30 bg-rose-500/[0.07] text-rose-950 dark:text-rose-100'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  {rapidOk ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <XCircle className="h-4 w-4 text-rose-500" />
                  )}
                  {rapidOk ? 'Correct!' : 'Not quite — study the full worked solution below'}
                  {!rapidOk && currentRapid.type === 'numeric' && currentRapid.numericDisplay && (
                    <span className="font-normal">
                      — Expected: <MathText text={currentRapid.numericDisplay} />
                    </span>
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => setRapidIdx((i) => (i + 1) % rapidPool.length)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-slate-950 px-3.5 py-1 text-xs font-semibold text-white dark:bg-white dark:text-slate-950"
                >
                  Next
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {rapidShowSol && (
              <div className="mt-3">
                <WorkedSolutionPanel
                  key={currentRapid.id}
                  steps={currentRapid.solutionSteps}
                  explanation={currentRapid.explanation}
                  finalAnswer={
                    currentRapid.type === 'mcq' &&
                    currentRapid.choices &&
                    currentRapid.correctIndex !== undefined
                      ? currentRapid.choices[currentRapid.correctIndex]
                      : currentRapid.numericDisplay
                  }
                  takeaway={currentRapid.takeaway}
                />
              </div>
            )}

            {/* Bottom Nav */}
            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-white/[0.06]">
              <button
                type="button"
                disabled={rapidIdx === 0}
                onClick={() => setRapidIdx((i) => Math.max(0, i - 1))}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-700 disabled:opacity-35 dark:border-white/[0.10] dark:text-slate-200"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Prev
              </button>
              <button
                type="button"
                onClick={() => setRapidIdx((i) => (i + 1) % rapidPool.length)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-slate-950 px-4 py-1.5 text-xs font-semibold text-white dark:bg-white dark:text-slate-950"
              >
                Next Problem
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        </section>
      )}

      {/* MODE 2: INTERACTIVE TAP & STEP DRILLS */}
      {activeTab === 'drills' && (
        <ElectronicUnitSection
          moduleId={activeModule.id}
          unitLabel={`Unit ${activeModule.number}: ${activeModule.shortTitle}`}
          completedIds={completedIds}
          onCompleteDrill={onCompleteDrill}
          onOpenToolkit={onOpenToolkit}
        />
      )}

      {/* MODE 3: ACTIVE-RECALL FLASHCARDS & CHEAT SHEET */}
      {activeTab === 'flashcards' && currentCard && (
        <section className="space-y-5">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-2xs dark:border-white/[0.08] dark:bg-[#0d1017]">
            <div className="flex items-center justify-between text-xs">
              <span className="rounded-full bg-blue-500/10 px-2.5 py-0.5 font-mono font-semibold text-blue-700 dark:text-blue-300">
                {currentCard.tag}
              </span>
              <span className="font-mono text-slate-400">
                Card {cardIdx + 1} / {flashcards.length} • Press Space to flip
              </span>
            </div>

            <div
              role="button"
              tabIndex={0}
              onClick={() => setFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
              className="mt-4 flex min-h-[220px] cursor-pointer flex-col justify-center rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 transition hover:border-slate-300 dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-white/[0.16]"
            >
              {!flipped ? (
                <div className="space-y-3 text-center">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                    Question / Prompt — Click to reveal
                  </div>
                  <div className="text-base leading-relaxed text-slate-900 dark:text-white">
                    <MathText text={currentCard.front} />
                  </div>
                </div>
              ) : (
                <div className="space-y-3 text-left">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                    {currentCard.steps ? 'Full Step-by-Step Worked Solution' : 'Answer & Key Formula'}
                  </div>
                  {currentCard.formula && (
                    <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 dark:border-white/[0.08] dark:bg-black/30">
                      <MathBlock math={currentCard.formula} />
                    </div>
                  )}
                  <div className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    <MathText text={currentCard.back} />
                  </div>
                  {currentCard.steps && currentCard.steps.length > 0 && (
                    <div onClick={(e) => e.stopPropagation()}>
                      <WorkedSolutionPanel
                        key={currentCard.id}
                        steps={currentCard.steps}
                        finalAnswer={currentCard.finalAnswer}
                        title="Worked Derivation"
                        compact
                      />
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                disabled={cardIdx === 0}
                onClick={() => {
                  setFlipped(false);
                  setCardIdx((i) => Math.max(0, i - 1));
                }}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-700 disabled:opacity-35 dark:border-white/[0.10] dark:text-slate-200"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Prev
              </button>
              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-800 dark:border-white/[0.12] dark:text-slate-100"
              >
                <Eye className="h-3.5 w-3.5" />
                {flipped ? 'Show Prompt' : 'Flip Card'}
              </button>
              <button
                type="button"
                disabled={cardIdx >= flashcards.length - 1}
                onClick={() => {
                  setFlipped(false);
                  setCardIdx((i) => Math.min(flashcards.length - 1, i + 1));
                }}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-slate-950 px-3.5 py-1.5 text-xs font-semibold text-white disabled:opacity-35 dark:bg-white dark:text-slate-950"
              >
                Next
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* MODE 4: INTERACTIVE 60FPS VISUAL LAB */}
      {activeTab === 'visuals' && (
        <section className="space-y-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Manipulate sliders and controls directly on screen to build geometric intuition for{' '}
            <strong className="text-slate-800 dark:text-slate-200">
              Unit {activeModule.number}: {activeModule.shortTitle}
            </strong>
            .
          </div>
          <UnitDiagramSwitch moduleId={activeModule.id} />
        </section>
      )}
    </div>
  );
};
