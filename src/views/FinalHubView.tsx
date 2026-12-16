import React from 'react';
import {
  ArrowRight,
  Atom,
  BookOpen,
  Briefcase,
  Calculator,
  ClipboardCheck,
  Dumbbell,
  FileText,
  Gamepad2,
  GraduationCap,
  LineChart,
  Sigma,
  Sparkles,
  Timer,
} from 'lucide-react';
import type { OsRoute } from '../shell/routes';
import type { LiveTelemetry } from '../shell/telemetry';

interface FinalHubViewProps {
  telemetry: LiveTelemetry;
  onNavigate: (route: OsRoute) => void;
}

export const FinalHubView: React.FC<FinalHubViewProps> = ({ telemetry, onNavigate }) => {
  const calcPct = Math.round((telemetry.calcBankMastered / telemetry.calcBankTotal) * 100);
  const physPct = Math.round((telemetry.physicsLabsDone / telemetry.physicsLabsTotal) * 100);
  const bizPct = Math.round((telemetry.businessMastered / telemetry.businessTotal) * 100);

  return (
    <div className="os-dot-grid min-h-[calc(100vh-3.25rem)]">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 sm:py-12">
        <header className="space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-500/20 dark:text-emerald-300">
            <GraduationCap className="h-3.5 w-3.5" />
            FINAL • SEMESTER 1 COMMAND CENTER
          </div>
          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-4xl dark:text-white">
            Final Exam Study Suites
          </h1>
          <p className="max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
            Select a course below to open its full interactive final prep studio. All mastery
            checkmarks, quiz scores, and simulations save locally on your device.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* AP CALCULUS AB FINAL CARD */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white/90 p-6 shadow-xs backdrop-blur-xl sm:p-7 dark:border-white/[0.09] dark:bg-[#0d1017]/90">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 ring-1 ring-blue-500/20 dark:text-blue-400">
                  <Sigma className="h-5 w-5" />
                </span>
                <span className="font-mono text-xs text-slate-400">/final/apcalc</span>
              </div>

              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
                AP Calculus AB
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Complete Semester 1 interactive study suite aligned to your Review Packet (#1–#29)
                and Hughes-Hallett Calculus (6th Ed.).
              </p>

              {/* Live Stats */}
              <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-white/[0.07] dark:bg-white/[0.03]">
                  <div className="font-mono text-base font-bold text-slate-950 dark:text-white">
                    {telemetry.calcBankMastered}/{telemetry.calcBankTotal}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Practice Bank ({calcPct}%)
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-white/[0.07] dark:bg-white/[0.03]">
                  <div className="font-mono text-base font-bold text-slate-950 dark:text-white">
                    {telemetry.calcPacketDone}/29
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Review Packet
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-white/[0.07] dark:bg-white/[0.03]">
                  <div className="font-mono text-base font-bold text-slate-950 dark:text-white">
                    {telemetry.calcBestExam !== null ? `${telemetry.calcBestExam}%` : '—'}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Best Final</div>
                </div>
              </div>

              {/* Direct Sub-Section Links */}
              <div className="mt-5 grid grid-cols-2 gap-2">
                {[
                  { label: '6 Unit Modules', sub: 'module-1', icon: BookOpen },
                  { label: '30–45m Final Exam', sub: 'final-exam', icon: Timer },
                  { label: 'Review Packet (29)', sub: 'review-packet', icon: FileText },
                  { label: 'Unit 5 Test Prep', sub: 'unit-5-prep', icon: Sparkles },
                ].map((link) => {
                  const Icon = link.icon;
                  return (
                    <button
                      key={link.sub}
                      type="button"
                      onClick={() =>
                        onNavigate({ section: 'final', course: 'apcalc', subRoute: link.sub })
                      }
                      className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-blue-400/60 hover:text-blue-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-blue-400/40 dark:hover:text-blue-300"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-blue-500" />
                      <span className="truncate">{link.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onNavigate({ section: 'final', course: 'apcalc', subRoute: 'overview' })
              }
              className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
            >
              Launch AP Calculus AB Final Suite
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* IB PHYSICS SL FINAL CARD */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white/90 p-6 shadow-xs backdrop-blur-xl sm:p-7 dark:border-white/[0.09] dark:bg-[#0d1017]/90">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-600 ring-1 ring-violet-500/20 dark:text-violet-400">
                  <Atom className="h-5 w-5" />
                </span>
                <span className="font-mono text-xs text-slate-400">/final/physics</span>
              </div>

              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
                IB Physics SL
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                First-Principles Calculus Mechanics Lab (Zero SUVAT) covering all 10 final review
                worksheets with live 60fps physics simulations and step diagrams.
              </p>

              {/* Live Stats */}
              <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-white/[0.07] dark:bg-white/[0.03]">
                  <div className="font-mono text-base font-bold text-slate-950 dark:text-white">
                    {telemetry.physicsLabsDone}/{telemetry.physicsLabsTotal}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Labs Done ({physPct}%)
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-white/[0.07] dark:bg-white/[0.03]">
                  <div className="font-mono text-base font-bold text-slate-950 dark:text-white">
                    10
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    60fps Simulations
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-white/[0.07] dark:bg-white/[0.03]">
                  <div className="font-mono text-base font-bold text-slate-950 dark:text-white">
                    {telemetry.physicsFlashcardsMastered}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Cards Mastered
                  </div>
                </div>
              </div>

              {/* Direct Simulation Quick Links */}
              <div className="mt-5 grid grid-cols-2 gap-2">
                {[
                  { label: 'P1: Ballistic Pendulum', sub: 'problem-1', icon: Dumbbell },
                  { label: 'P3: Quadratic Air Drag', sub: 'problem-3', icon: ClipboardCheck },
                  { label: 'P7: Nonlinear Spring', sub: 'problem-7', icon: Sparkles },
                  { label: 'P10: Mars Orbits', sub: 'problem-10', icon: Atom },
                ].map((link) => {
                  const Icon = link.icon;
                  return (
                    <button
                      key={link.sub}
                      type="button"
                      onClick={() =>
                        onNavigate({ section: 'final', course: 'physics', subRoute: link.sub })
                      }
                      className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-violet-400/60 hover:text-violet-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-violet-400/40 dark:hover:text-violet-300"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-violet-500" />
                      <span className="truncate">{link.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ section: 'final', course: 'physics', subRoute: '' })}
              className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
            >
              Launch IB Physics SL Calculus Lab
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* IB BUSINESS MANAGEMENT SL FINAL CARD */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white/90 p-6 shadow-xs backdrop-blur-xl sm:p-7 dark:border-white/[0.09] dark:bg-[#0d1017]/90">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 ring-1 ring-amber-500/20 dark:text-amber-400">
                  <Briefcase className="h-5 w-5" />
                </span>
                <span className="font-mono text-xs text-slate-400">/final/business</span>
              </div>

              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
                IB Business SL
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Units 3.1–3.3 Costs, Revenues &amp; Break-Even Review Studio modeled on Dan
                Electro—featuring 3 review arcade games, live BEP chart &amp; randomizer.
              </p>

              {/* Live Stats */}
              <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-white/[0.07] dark:bg-white/[0.03]">
                  <div className="font-mono text-base font-bold text-slate-950 dark:text-white">
                    {telemetry.businessBestScore > 0 ? telemetry.businessBestScore : '—'}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Blitz Best
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-white/[0.07] dark:bg-white/[0.03]">
                  <div className="font-mono text-base font-bold text-slate-950 dark:text-white">
                    {telemetry.businessBestStreak > 0 ? `${telemetry.businessBestStreak}🔥` : '—'}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Best Streak
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-white/[0.07] dark:bg-white/[0.03]">
                  <div className="font-mono text-base font-bold text-slate-950 dark:text-white">
                    {bizPct}%
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Mastery ({telemetry.businessMastered}/{telemetry.businessTotal})
                  </div>
                </div>
              </div>

              {/* Direct Sub-Section Links */}
              <div className="mt-5 grid grid-cols-2 gap-2">
                {[
                  { label: 'Break-Even Games', sub: 'game', icon: Gamepad2 },
                  { label: 'Live BEP Chart', sub: 'chart', icon: LineChart },
                  { label: '8-Part Randomizer', sub: 'drill', icon: Calculator },
                  { label: 'Formulas & Eval', sub: 'reference', icon: BookOpen },
                ].map((link) => {
                  const Icon = link.icon;
                  return (
                    <button
                      key={link.sub}
                      type="button"
                      onClick={() =>
                        onNavigate({ section: 'final', course: 'business', subRoute: link.sub })
                      }
                      className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-amber-400/60 hover:text-amber-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-amber-400/40 dark:hover:text-amber-300"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                      <span className="truncate">{link.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onNavigate({ section: 'final', course: 'business', subRoute: 'game' })
              }
              className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-400"
            >
              Play IB Business Review Studio
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
