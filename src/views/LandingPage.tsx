import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Atom,
  BookOpen,
  Briefcase,
  Command,
  Cpu,
  FileText,
  Gamepad2,
  GraduationCap,
  Layers,
  Sigma,
  Timer,
} from 'lucide-react';
import type { OsRoute } from '../shell/routes';
import type { LiveTelemetry } from '../shell/telemetry';

interface LandingPageProps {
  telemetry: LiveTelemetry;
  onNavigate: (route: OsRoute) => void;
  onOpenPalette: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  telemetry,
  onNavigate,
  onOpenPalette,
}) => {
  const calcPct = Math.round((telemetry.calcBankMastered / telemetry.calcBankTotal) * 100);
  const physPct = Math.round((telemetry.physicsLabsDone / telemetry.physicsLabsTotal) * 100);
  const bizPct = Math.round((telemetry.businessMastered / telemetry.businessTotal) * 100);

  return (
    <div className="os-dot-grid relative min-h-[calc(100vh-3.25rem)] overflow-hidden">
      {/* Subtle Apple / Sentient OS atmospheric top glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[860px] -translate-x-1/2 rounded-full bg-gradient-to-b from-blue-500/[0.12] via-indigo-500/[0.06] to-transparent blur-3xl dark:from-blue-400/[0.13] dark:via-violet-500/[0.07]"
      />

      <div className="relative mx-auto max-w-6xl space-y-14 px-4 pt-12 pb-20 sm:px-6 sm:pt-16">
        {/* HERO */}
        <section className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/80 px-3.5 py-1 text-[11px] font-medium text-slate-600 shadow-2xs backdrop-blur-md dark:border-white/[0.10] dark:bg-white/[0.04] dark:text-slate-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            <span className="font-mono uppercase tracking-wider">
              StudyOS 1.0 • Local-First Workspace
            </span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-6xl sm:leading-[1.05] dark:text-white">
            Think from first principles.
            <span className="block bg-gradient-to-r from-slate-500 via-slate-700 to-slate-500 bg-clip-text text-transparent dark:from-slate-300 dark:via-white dark:to-slate-400">
              One OS for School &amp; Finals.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
            AP Calculus AB, IB Physics SL, and IB Business SL unified into one calm, inspectable
            workspace—with live simulations, review games, repetition drills, and timed exams synced
            directly on your device.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate({ section: 'final', course: 'overview', subRoute: '' })}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
            >
              <GraduationCap className="h-4 w-4" />
              Enter Final Prep
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate({ section: 'school', course: 'overview', subRoute: '' })}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-800 backdrop-blur-md transition hover:border-slate-400 hover:bg-white dark:border-white/[0.14] dark:bg-white/[0.04] dark:text-slate-100 dark:hover:border-white/25 dark:hover:bg-white/[0.08]"
            >
              <BookOpen className="h-4 w-4" />
              Open School Workspace
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenPalette}
            className="mt-5 inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-slate-400 transition hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-300"
          >
            <Command className="h-3 w-3" />
            <span>Press ⌘K anytime to jump to any unit, exam, or physics lab</span>
          </button>
        </section>

        {/* PRIMARY DUAL-MODE BENTO: FINAL vs. SCHOOL */}
        <section className="grid gap-5 lg:grid-cols-12">
          {/* FINAL WORKSPACE CARD (7 cols — active now) */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white/85 p-6 shadow-xs backdrop-blur-xl sm:p-7 lg:col-span-7 dark:border-white/[0.09] dark:bg-[#0d1017]/90">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-500/20 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  FINAL • READY NOW
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate({ section: 'final', course: 'overview', subRoute: '' })}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-slate-500 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                >
                  Open Hub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
                Final Exam Workspaces
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Both full Semester 1 interactive suites—ported intact with all simulations, practice
                banks, timed tests, and on-device mastery tracking.
              </p>

              {/* Three Course Launch Sub-Cards inside Final */}
              <div className="mt-6 grid gap-3.5 sm:grid-cols-3">
                {/* Final -> AP Calc AB */}
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ section: 'final', course: 'apcalc', subRoute: 'overview' })
                  }
                  className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 text-left transition hover:border-blue-400/70 hover:bg-white dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-blue-400/40 dark:hover:bg-white/[0.05]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 ring-1 ring-blue-500/20 dark:text-blue-400">
                        <Sigma className="h-4.5 w-4.5" />
                      </span>
                      <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-blue-500" />
                    </div>
                    <div className="mt-3 text-base font-semibold tracking-tight text-slate-950 dark:text-white">
                      AP Calculus AB
                    </div>
                    <div className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      6 Modules • 936 Practice Qs • Timed Unit Tests • 30–45m Semester Final
                    </div>
                  </div>

                  <div className="mt-4 space-y-1.5 border-t border-slate-200/70 pt-3 dark:border-white/[0.07]">
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-slate-500 dark:text-slate-400">Bank Mastery</span>
                      <span className="font-semibold text-blue-600 dark:text-blue-400">
                        {telemetry.calcBankMastered}/{telemetry.calcBankTotal} ({calcPct}%)
                      </span>
                    </div>
                    <div className="h-1 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/[0.08]">
                      <div
                        className="h-full rounded-full bg-blue-500 transition-all"
                        style={{ width: `${calcPct}%` }}
                      />
                    </div>
                  </div>
                </button>

                {/* Final -> IB Physics SL */}
                <button
                  type="button"
                  onClick={() => onNavigate({ section: 'final', course: 'physics', subRoute: '' })}
                  className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 text-left transition hover:border-violet-400/70 hover:bg-white dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-violet-400/40 dark:hover:bg-white/[0.05]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 ring-1 ring-violet-500/20 dark:text-violet-400">
                        <Atom className="h-4.5 w-4.5" />
                      </span>
                      <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-violet-500" />
                    </div>
                    <div className="mt-3 text-base font-semibold tracking-tight text-slate-950 dark:text-white">
                      IB Physics SL
                    </div>
                    <div className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      10 Calculus Mechanics Labs • 60fps Sims • Worksheets • Flashcards
                    </div>
                  </div>

                  <div className="mt-4 space-y-1.5 border-t border-slate-200/70 pt-3 dark:border-white/[0.07]">
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-slate-500 dark:text-slate-400">Labs Completed</span>
                      <span className="font-semibold text-violet-600 dark:text-violet-400">
                        {telemetry.physicsLabsDone}/{telemetry.physicsLabsTotal} ({physPct}%)
                      </span>
                    </div>
                    <div className="h-1 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/[0.08]">
                      <div
                        className="h-full rounded-full bg-violet-500 transition-all"
                        style={{ width: `${physPct}%` }}
                      />
                    </div>
                  </div>
                </button>

                {/* Final -> IB Business SL */}
                <button
                  type="button"
                  onClick={() => onNavigate({ section: 'final', course: 'business', subRoute: 'game' })}
                  className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 text-left transition hover:border-amber-400/70 hover:bg-white dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-amber-400/40 dark:hover:bg-white/[0.05]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 ring-1 ring-amber-500/20 dark:text-amber-400">
                        <Briefcase className="h-4.5 w-4.5" />
                      </span>
                      <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-amber-500" />
                    </div>
                    <div className="mt-3 text-base font-semibold tracking-tight text-slate-950 dark:text-white">
                      IB Business SL
                    </div>
                    <div className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      U3.1–3.3 Break-Even Arcade • Dan Electro Chart • Randomizer
                    </div>
                  </div>

                  <div className="mt-4 space-y-1.5 border-t border-slate-200/70 pt-3 dark:border-white/[0.07]">
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-slate-500 dark:text-slate-400">Review Progress</span>
                      <span className="font-semibold text-amber-600 dark:text-amber-400">
                        {telemetry.businessBestScore > 0
                          ? `${telemetry.businessBestScore} pts`
                          : `${bizPct}%`}
                      </span>
                    </div>
                    <div className="h-1 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/[0.08]">
                      <div
                        className="h-full rounded-full bg-amber-500 transition-all"
                        style={{ width: `${Math.max(bizPct, telemetry.businessBestScore > 0 ? 25 : 0)}%` }}
                      />
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* SCHOOL WORKSPACE CARD (5 cols — clean modular scaffold ready for updates) */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white/85 p-6 shadow-xs backdrop-blur-xl sm:p-7 lg:col-span-5 dark:border-white/[0.09] dark:bg-[#0d1017]/90">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-200/80 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-600 dark:bg-white/[0.07] dark:text-slate-300">
                  <Layers className="h-3 w-3" />
                  SCHOOL • ONGOING UNITS
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate({ section: 'school', course: 'overview', subRoute: '' })}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-slate-500 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                >
                  Open Hub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
                School Coursework
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Dedicated class workspaces for upcoming units, homework sets, notes, and lab
                write-ups. Structured and ready to populate next.
              </p>

              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate({ section: 'school', course: 'apcalc', subRoute: '' })}
                  className="group flex w-full cursor-pointer items-center justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 px-4 py-3.5 text-left transition hover:border-slate-300 hover:bg-white dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-white/[0.16] dark:hover:bg-white/[0.05]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                      <Sigma className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">
                        AP Calculus AB
                      </div>
                      <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        /school/apcalc • Ready for units &amp; notes
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-slate-900 dark:group-hover:text-white" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate({ section: 'school', course: 'physics', subRoute: '' })}
                  className="group flex w-full cursor-pointer items-center justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 px-4 py-3.5 text-left transition hover:border-slate-300 hover:bg-white dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-white/[0.16] dark:hover:bg-white/[0.05]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
                      <Atom className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">
                        IB Physics SL
                      </div>
                      <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        /school/physics • Ready for labs &amp; topics
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-slate-900 dark:group-hover:text-white" />
                </button>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-200/70 pt-3 font-mono text-[11px] text-slate-400 dark:border-white/[0.07] dark:text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5" />
                Modular slots initialized
              </span>
              <span>Update anytime</span>
            </div>
          </div>
        </section>

        {/* SENTIENT OS INSPECTABLE SYSTEM INDEX (Quick Launch Shortcuts) */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              System Index • Direct Launch
            </div>
            <div className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
              Packet: {telemetry.calcPacketDone}/{telemetry.calcPacketTotal} • Unit Tests:{' '}
              {telemetry.calcUnitTestsTaken} • Best Final:{' '}
              {telemetry.calcBestExam !== null ? `${telemetry.calcBestExam}%` : '—'}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                path: 'final/apcalc/final-exam',
                title: 'Semester Calc Exam',
                meta: '15–20 Qs • 30–45 min timed',
                icon: Timer,
                route: { section: 'final' as const, course: 'apcalc' as const, subRoute: 'final-exam' },
              },
              {
                path: 'final/apcalc/review-packet',
                title: 'Calc Review Packet',
                meta: `${telemetry.calcPacketDone}/29 PDF solutions`,
                icon: FileText,
                route: { section: 'final' as const, course: 'apcalc' as const, subRoute: 'review-packet' },
              },
              {
                path: 'final/physics',
                title: 'IB Physics 10 Labs',
                meta: `${telemetry.physicsLabsDone}/10 interactive sims`,
                icon: Atom,
                route: { section: 'final' as const, course: 'physics' as const, subRoute: '' },
              },
              {
                path: 'final/business/game',
                title: 'Break-Even Arcade',
                meta: 'Blitz • CEO Rush • Cost Sort',
                icon: Gamepad2,
                route: { section: 'final' as const, course: 'business' as const, subRoute: 'game' },
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200/80 bg-white/75 p-4 text-left backdrop-blur-md transition hover:border-slate-300 hover:bg-white dark:border-white/[0.08] dark:bg-[#0d1017]/75 dark:hover:border-white/[0.16] dark:hover:bg-[#121621]"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-4 w-4 text-slate-400 transition group-hover:text-slate-900 dark:group-hover:text-white" />
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 opacity-0 transition group-hover:opacity-100" />
                  </div>
                  <div className="mt-3">
                    <div className="font-mono text-[10px] text-slate-400 dark:text-slate-500">
                      /{item.path}
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {item.meta}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
