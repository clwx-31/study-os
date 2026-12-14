import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  ClipboardCheck,
  Dumbbell,
  Film,
  Laptop,
  Lightbulb,
} from 'lucide-react';
import type { ModuleId, ModuleMeta, RouteId } from '../types/study';
import type { ProblemStatus } from '../hooks/usePracticeBankProgress';
import type { UnitTestAttempt, UnitTestModuleStats } from '../hooks/useUnitTestProgress';
import { MODULE_BANK_COUNTS } from '../data/practiceBank';
import { MathBlock, MathText } from '../components/MathText';
import { StepReveal } from '../components/StepReveal';
import { QuizEngine } from '../components/QuizEngine';
import { ElectronicUnitSection } from '../components/ElectronicUnitSection';
import { PracticeBankSection } from '../components/PracticeBankSection';
import { UnitPracticeTestSection } from '../components/UnitPracticeTestSection';
import { UnitDiagramSwitch } from '../components/UnitDiagramSwitch';

type UnitTab = 'learn' | 'computer-only' | 'practice-bank' | 'unit-test';

interface ModulePageProps {
  module: ModuleMeta;
  allModules: ModuleMeta[];
  savedResults: Record<string, boolean>;
  onRecordAnswer: (questionId: string, correct: boolean) => void;
  electronicCompletedIds: string[];
  onCompleteElectronicDrill: (id: string) => void;
  bankResults: Record<string, ProblemStatus>;
  bankStreak: number;
  bankBestStreak: number;
  onRecordBankAnswer: (problemId: string, correct: boolean) => void;
  onResetModuleBank: (problemIds: string[]) => void;
  unitTestStats: UnitTestModuleStats;
  onRecordUnitTest: (moduleId: ModuleId, attempt: Omit<UnitTestAttempt, 'timestamp'>) => void;
  onOpenToolkit: (tab: 'calc' | 'scratchpad') => void;
  onNavigate: (route: RouteId) => void;
}

export const ModulePage: React.FC<ModulePageProps> = ({
  module,
  allModules,
  savedResults,
  onRecordAnswer,
  electronicCompletedIds,
  onCompleteElectronicDrill,
  bankResults,
  bankStreak,
  bankBestStreak,
  onRecordBankAnswer,
  onResetModuleBank,
  unitTestStats,
  onRecordUnitTest,
  onOpenToolkit,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<UnitTab>('learn');

  useEffect(() => {
    setActiveTab('learn');
  }, [module.id]);

  const idx = allModules.findIndex((m) => m.id === module.id);
  const prevMod = idx > 0 ? allModules[idx - 1] : null;
  const nextMod = idx < allModules.length - 1 ? allModules[idx + 1] : null;
  const bankTotal = MODULE_BANK_COUNTS[module.id];

  return (
    <div className="space-y-7">
      {/* Clean Editorial Header */}
      <header className="space-y-3 border-b border-slate-200/80 pb-5 dark:border-white/[0.08]">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <span className="rounded-full bg-blue-500/10 px-2.5 py-0.5 font-semibold text-blue-700 ring-1 ring-blue-500/20 dark:text-blue-300">
            UNIT 0{module.number}
          </span>
          <span className="text-slate-400 dark:text-slate-500">{module.packetProblems}</span>
        </div>
        <h1 className="text-2xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-3xl dark:text-white">
          {module.shortTitle}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {module.subtitle}
        </p>

        {/* Sleek Apple Segmented Sub-Tab Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
          <div className="inline-flex flex-wrap gap-1 rounded-2xl border border-slate-200/90 bg-slate-100/80 p-1 dark:border-white/[0.08] dark:bg-white/[0.04]">
            {(
              [
                { id: 'learn', label: 'Concepts & Visuals', icon: BookOpenCheck },
                { id: 'computer-only', label: 'Computer-Only', icon: Laptop },
                { id: 'practice-bank', label: `Practice Bank (${bankTotal})`, icon: Dumbbell },
                { id: 'unit-test', label: 'Timed Test (15–20m)', icon: ClipboardCheck },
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
            onClick={() => onNavigate('lectures')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-blue-500/25 bg-blue-500/[0.08] px-3.5 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-500/15 dark:text-blue-300"
          >
            <Film className="h-3.5 w-3.5" />
            Watch Concept Videos
          </button>
        </div>
      </header>

      {/* TAB 1: CONCEPTS, VISUAL LAB, EXAMPLES & SELF-CHECK */}
      {activeTab === 'learn' && (
        <div className="space-y-9">
          {/* Concept Reference Cards */}
          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-slate-950 dark:text-white">
              Core Concepts &amp; Intuition
            </h2>
            <div className="grid gap-4">
              {module.concepts.map((c, cIdx) => (
                <article
                  key={cIdx}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-white/[0.08] dark:bg-[#0d1017]"
                >
                  <h3 className="text-base font-semibold tracking-tight text-slate-950 dark:text-white">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    <MathText text={c.summary} />
                  </p>

                  {c.keyFormulas && c.keyFormulas.length > 0 && (
                    <div className="mt-3 rounded-xl border border-slate-200/80 bg-slate-50/80 px-4 py-2 dark:border-white/[0.07] dark:bg-white/[0.03]">
                      {c.keyFormulas.map((f, fIdx) => (
                        <MathBlock key={fIdx} math={f} />
                      ))}
                    </div>
                  )}

                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {c.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                        <span>
                          <MathText text={b} />
                        </span>
                      </li>
                    ))}
                  </ul>

                  {c.apTip && (
                    <div className="mt-4 flex gap-2.5 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] px-4 py-3 text-xs leading-relaxed text-amber-950 dark:text-amber-200">
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                      <div>
                        <span className="font-mono font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">
                          AP Tip:{' '}
                        </span>
                        <MathText text={c.apTip} />
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          {/* Interactive Diagrams */}
          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-slate-950 dark:text-white">
              Interactive Visual Lab
            </h2>
            <UnitDiagramSwitch moduleId={module.id} />
          </section>

          {/* Worked Step-by-Step Examples */}
          <section className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-slate-950 dark:text-white">
                Worked Step-by-Step Examples
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Reveal one step at a time to check your algebra and reasoning.
              </p>
            </div>
            <div className="space-y-3.5">
              {module.examples.map((ex) => (
                <StepReveal
                  key={ex.id}
                  title={ex.title}
                  packetRef={ex.packetRef}
                  prompt={ex.prompt}
                  hint={ex.hint}
                  steps={ex.steps}
                  finalAnswer={ex.finalAnswer}
                />
              ))}
            </div>
          </section>

          {/* Quick Module Self-Check */}
          <QuizEngine
            title={`Unit ${module.number} Quick Check`}
            questions={module.quiz}
            savedResults={savedResults}
            onRecordAnswer={onRecordAnswer}
          />
        </div>
      )}

      {/* TAB 2: COMPUTER-ONLY MODE FOR THIS UNIT */}
      {activeTab === 'computer-only' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-5 py-3.5 text-xs dark:border-white/[0.08] dark:bg-[#0d1017]">
            <span className="text-slate-600 dark:text-slate-300">
              Want flashcards, interactive visuals, rapid MCQ trainer, and all 6 units in one
              dedicated workspace?
            </span>
            <button
              type="button"
              onClick={() => onNavigate('computer-only')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-slate-950 px-3.5 py-1.5 font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
            >
              Open Full Computer-Only Studio
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <ElectronicUnitSection
            moduleId={module.id}
            unitLabel={`Unit ${module.number}: ${module.shortTitle}`}
            completedIds={electronicCompletedIds}
            onCompleteDrill={onCompleteElectronicDrill}
            onOpenToolkit={onOpenToolkit}
          />
        </div>
      )}

      {/* TAB 3: HIGH-REPETITION PRACTICE BANK (156 Qs) */}
      {activeTab === 'practice-bank' && (
        <PracticeBankSection
          moduleId={module.id}
          moduleNumber={module.number}
          unitShortTitle={module.shortTitle}
          results={bankResults}
          streak={bankStreak}
          bestStreak={bankBestStreak}
          onRecordAnswer={onRecordBankAnswer}
          onResetModule={onResetModuleBank}
          onOpenToolkit={onOpenToolkit}
        />
      )}

      {/* TAB 4: TIMED UNIT PRACTICE TEST (6–10 Qs, 15–20 min) */}
      {activeTab === 'unit-test' && (
        <UnitPracticeTestSection
          moduleId={module.id}
          moduleNumber={module.number}
          unitShortTitle={module.shortTitle}
          stats={unitTestStats}
          onRecordResult={onRecordUnitTest}
          onRecordBankAnswer={onRecordBankAnswer}
          onOpenToolkit={onOpenToolkit}
        />
      )}

      {/* Footer Prev / Next Navigation */}
      <nav className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-6 dark:border-white/[0.08]">
        {prevMod ? (
          <button
            type="button"
            onClick={() => onNavigate(prevMod.id)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300 dark:border-white/[0.10] dark:bg-white/[0.04] dark:text-slate-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Unit {prevMod.number}: {prevMod.shortTitle}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300 dark:border-white/[0.10] dark:bg-white/[0.04] dark:text-slate-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Overview
          </button>
        )}

        {nextMod ? (
          <button
            type="button"
            onClick={() => onNavigate(nextMod.id)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            Unit {nextMod.number}: {nextMod.shortTitle}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('final-exam')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            Take Semester Exam (30–45m)
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </nav>
    </div>
  );
};
