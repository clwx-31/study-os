import React from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Download,
  FileText,
  Film,
  FunctionSquare,
  Laptop,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type { ModuleId, ModuleMeta, RouteId, StudyProgress } from '../types/study';
import type { ProblemStatus } from '../hooks/usePracticeBankProgress';
import { ALL_QUIZ_QUESTIONS } from '../data/modules';
import {
  getPracticeBankForModule,
  MODULE_BANK_COUNTS,
  TOTAL_PRACTICE_BANK_COUNT,
} from '../data/practiceBank';

interface OverviewPageProps {
  modules: ModuleMeta[];
  progress: StudyProgress;
  bankResults: Record<string, ProblemStatus>;
  getMasteryPercent: (id: ModuleId) => number;
  onNavigate: (route: RouteId) => void;
  onResetProgress: () => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({
  modules,
  progress,
  bankResults,
  getMasteryPercent,
  onNavigate,
  onResetProgress,
}) => {
  const totalQuiz = ALL_QUIZ_QUESTIONS.length;
  const totalMastered = ALL_QUIZ_QUESTIONS.filter(
    (q) => progress.quizResults[q.id] === true,
  ).length;
  const overallPercent = totalQuiz > 0 ? Math.round((totalMastered / totalQuiz) * 100) : 0;
  const totalBankMastered = Object.values(bankResults).filter((s) => s === 'correct').length;
  const packetCount = progress.completedPacket.length;
  const pdfUrl = `${import.meta.env.BASE_URL}AP-Calculus-Semester-1-Review-Packet.pdf`;

  return (
    <div className="space-y-8">
      {/* Clean Apple x Sentient OS Editorial Header */}
      <section className="rounded-3xl border border-slate-200/90 bg-white/90 p-6 shadow-2xs backdrop-blur-xl sm:p-8 dark:border-white/[0.08] dark:bg-[#0d1017]/90">
        <div className="grid gap-6 md:grid-cols-12 md:items-center">
          <div className="space-y-3 md:col-span-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-3 py-0.5 font-mono text-[11px] font-semibold text-blue-700 ring-1 ring-blue-500/20 dark:text-blue-300">
              FINAL • AP CALCULUS AB • SEMESTER 1
            </span>
            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-4xl dark:text-white">
              Semester 1 Study Suite
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              All 6 units, <strong>{TOTAL_PRACTICE_BANK_COUNT}</strong> repetition problems,
              15–20 min unit tests, 30–45 min semester exams, and a full{' '}
              <strong>Computer-Only Mode</strong> across every unit.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('lectures')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
              >
                <Film className="h-3.5 w-3.5" />
                Watch 6 Concept Videos (15–20m)
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('computer-only')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-slate-400 dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-slate-100 dark:hover:bg-white/[0.08]"
              >
                <Laptop className="h-3.5 w-3.5" />
                Computer-Only Mode
              </button>
              <button
                type="button"
                onClick={() => onNavigate('final-exam')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-slate-400 dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-slate-100 dark:hover:bg-white/[0.08]"
              >
                <Award className="h-3.5 w-3.5" />
                Semester Exam (30–45m)
              </button>
              <a
                href={pdfUrl}
                download="AP-Calculus-Semester-1-Review-Packet.pdf"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-900 dark:border-white/[0.08] dark:text-slate-400 dark:hover:text-white"
              >
                <Download className="h-3.5 w-3.5" />
                Packet PDF
              </a>
            </div>
          </div>

          {/* Clean Monochrome Telemetry Card */}
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 md:col-span-4 dark:border-white/[0.07] dark:bg-white/[0.03]">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400">
              On-Device Readiness
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="font-mono text-3xl font-bold tabular-nums text-slate-950 dark:text-white">
                {overallPercent}%
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">core mastery</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/[0.08]">
              <div
                className="h-full rounded-full bg-blue-500 transition-all duration-300"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-200/80 pt-3 text-xs dark:border-white/[0.07]">
              <div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">Packet</div>
                <div className="font-mono font-bold tabular-nums">{packetCount}/29</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">Bank</div>
                <div className="font-mono font-bold tabular-nums">
                  {totalBankMastered}/{TOTAL_PRACTICE_BANK_COUNT}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">Best Exam</div>
                <div className="font-mono font-bold tabular-nums">
                  {progress.bestExamScore !== null ? `${progress.bestExamScore}%` : '—'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Study Modes Row */}
      <section className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            route: 'computer-only' as RouteId,
            icon: Laptop,
            title: 'Computer-Only Mode',
            desc: 'Study all 6 units on screen: concepts, flashcards, 60fps visuals, drills & rapid MCQ.',
            meta: 'All 6 units • Zero paper',
          },
          {
            route: 'final-exam' as RouteId,
            icon: Award,
            title: 'Semester Practice Exam',
            desc: 'Timed 30–45 min combined test (15–20 random Qs across all 6 units).',
            meta: `${progress.examsCompleted} completed`,
          },
          {
            route: 'review-packet' as RouteId,
            icon: FileText,
            title: 'Review Packet (29)',
            desc: 'Every Semester 1 PDF problem with hints and KaTeX step reveals.',
            meta: `${packetCount}/29 checked`,
          },
          {
            route: 'unit-5-prep' as RouteId,
            icon: Sparkles,
            title: 'Unit 5 Deep Prep',
            desc: 'Dedicated Chapter 5 Definite Integrals lab, SAT runner & mock test.',
            meta: 'Ch. 5 Spotlight',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.route}
              type="button"
              onClick={() => onNavigate(card.route)}
              className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200/80 bg-white/85 p-4 text-left transition hover:border-slate-300 hover:bg-white dark:border-white/[0.08] dark:bg-[#0d1017]/85 dark:hover:border-white/[0.16] dark:hover:bg-[#121621]"
            >
              <div>
                <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-200">
                  <Icon className="h-4 w-4" />
                </div>
                <h2 className="text-sm font-semibold tracking-tight text-slate-950 dark:text-white">
                  {card.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {card.desc}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-2.5 font-mono text-[11px] text-slate-500 dark:border-white/[0.06] dark:text-slate-400">
                <span>{card.meta}</span>
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </div>
            </button>
          );
        })}
      </section>

      {/* 6 Curriculum Units Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
              6 Curriculum Units
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Each unit includes Concepts &amp; Visuals, Computer-Only Study, a 156-problem
              Practice Bank, and a Timed Unit Test.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('formula-sheet')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-900 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-300"
            >
              <FunctionSquare className="h-3.5 w-3.5" />
              Formula Sheet
            </button>
            {(totalMastered > 0 || packetCount > 0) && (
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Reset all saved quiz mastery and packet checkmarks?')) {
                    onResetProgress();
                  }
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-500 hover:border-rose-300 hover:text-rose-600 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-400"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="grid gap-3.5 md:grid-cols-2">
          {modules.map((mod) => {
            const pct = getMasteryPercent(mod.id);
            const modBank = getPracticeBankForModule(mod.id);
            const modBankMastered = modBank.filter((p) => bankResults[p.id] === 'correct').length;
            const modBankTotal = MODULE_BANK_COUNTS[mod.id];
            const bankPct = modBankTotal > 0 ? Math.round((modBankMastered / modBankTotal) * 100) : 0;

            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200/80 bg-white/90 p-5 text-left transition hover:border-slate-300 hover:bg-white dark:border-white/[0.08] dark:bg-[#0d1017]/90 dark:hover:border-white/[0.16] dark:hover:bg-[#121621]"
              >
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                      UNIT 0{mod.number}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
                      {mod.packetProblems}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold tracking-tight text-slate-950 transition group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                    {mod.shortTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {mod.subtitle}
                  </p>
                </div>

                <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 dark:border-white/[0.06]">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="inline-flex items-center gap-1 font-medium text-slate-500 dark:text-slate-400">
                      {pct === 100 && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                      Practice Bank ({modBankMastered}/{modBankTotal})
                    </span>
                    <span className="font-mono font-semibold tabular-nums text-slate-700 dark:text-slate-300">
                      {bankPct}%
                    </span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/[0.08]">
                    <div
                      className="h-full rounded-full bg-blue-500 transition-all duration-300"
                      style={{ width: `${bankPct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
