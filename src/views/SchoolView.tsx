import React from 'react';
import {
  ArrowRight,
  Atom,
  BookOpen,
  FileCode2,
  FlaskConical,
  FolderOpen,
  GraduationCap,
  Layers,
  NotebookPen,
  Sigma,
} from 'lucide-react';
import type { CourseSlug, OsRoute } from '../shell/routes';

interface SchoolViewProps {
  course: CourseSlug;
  onNavigate: (route: OsRoute) => void;
}

const PHYSICS_SLOTS = [
  {
    title: 'Topic Notes & Derivations',
    tag: 'topics/',
    desc: 'First-principles derivations and IB SL syllabus notes for upcoming topics (Thermal Physics, Waves, Electricity & Magnetism, Atomic/Nuclear).',
    icon: NotebookPen,
  },
  {
    title: 'Interactive Physics Labs & IA',
    tag: 'labs/',
    desc: '60fps simulations, data-analysis tools, uncertainty calculators, and IB Internal Assessment workspace.',
    icon: FlaskConical,
  },
  {
    title: 'Problem Sets & Past Papers',
    tag: 'worksheets/',
    desc: 'IB Paper 1 & Paper 2 style questions with progressive hints and mark-scheme style walkthroughs.',
    icon: FileCode2,
  },
  {
    title: 'Data Booklet & Constants',
    tag: 'reference/',
    desc: 'Searchable IB Physics Data Booklet equations, constants, and unit checks.',
    icon: FolderOpen,
  },
];

export const SchoolView: React.FC<SchoolViewProps> = ({ course, onNavigate }) => {
  // SCHOOL OVERVIEW HUB
  if (course === 'overview') {
    return (
      <div className="os-dot-grid min-h-[calc(100vh-3.25rem)]">
        <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 sm:py-12">
          <header className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-200/80 px-3 py-0.5 font-mono text-[11px] font-semibold text-slate-600 dark:bg-white/[0.08] dark:text-slate-300">
              <BookOpen className="h-3.5 w-3.5" />
              SCHOOL • COURSEWORK WORKSPACES
            </div>
            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-4xl dark:text-white">
              School Courses
            </h1>
            <p className="max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
              Dedicated everyday study spaces for your classes, including the full AP Calculus AB
              Overview &amp; Unit Study Guide and your IB Physics SL workspace.
            </p>
          </header>

          <div className="grid gap-6 md:grid-cols-2">
            <button
              type="button"
              onClick={() =>
                onNavigate({ section: 'school', course: 'apcalc', subRoute: 'overview' })
              }
              className="group flex cursor-pointer flex-col justify-between rounded-3xl border border-slate-200/90 bg-white/90 p-6 text-left shadow-xs backdrop-blur-xl transition hover:border-blue-400/60 dark:border-white/[0.09] dark:bg-[#0d1017]/90 dark:hover:border-blue-400/40"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 ring-1 ring-blue-500/20 dark:text-blue-400">
                    <Sigma className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs text-slate-400">/school/apcalc</span>
                </div>

                <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
                  AP Calculus AB
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Full course overview and study guide: all 6 unit modules, concept lectures,
                  visualizers, practice banks, and formula sheet.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-200/70 pt-4 text-xs font-semibold text-slate-700 dark:border-white/[0.08] dark:text-slate-200">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-blue-600 dark:text-blue-400">
                  <Layers className="h-3.5 w-3.5" />
                  Overview &amp; 6 Unit Guides
                </span>
                <span className="inline-flex items-center gap-1 transition group-hover:translate-x-0.5">
                  Open Study Guide
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate({ section: 'school', course: 'physics', subRoute: '' })}
              className="group flex cursor-pointer flex-col justify-between rounded-3xl border border-slate-200/90 bg-white/90 p-6 text-left shadow-xs backdrop-blur-xl transition hover:border-violet-400/60 dark:border-white/[0.09] dark:bg-[#0d1017]/90 dark:hover:border-violet-400/40"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-600 ring-1 ring-violet-500/20 dark:text-violet-400">
                    <Atom className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs text-slate-400">/school/physics</span>
                </div>

                <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
                  IB Physics SL
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Space for upcoming IB topics, lab simulations, Internal Assessment prep, and
                  problem sets.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-200/70 pt-4 text-xs font-semibold text-slate-700 dark:border-white/[0.08] dark:text-slate-200">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                  <Layers className="h-3.5 w-3.5" />
                  4 modular slots ready
                </span>
                <span className="inline-flex items-center gap-1 transition group-hover:translate-x-0.5">
                  Open Workspace
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // IB PHYSICS SL SCHOOL WORKSPACE
  return (
    <div className="os-dot-grid min-h-[calc(100vh-3.25rem)]">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 sm:py-12">
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/80 pb-6 dark:border-white/[0.08]">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/10 px-3 py-0.5 font-mono text-[11px] font-semibold text-violet-700 ring-1 ring-violet-500/20 dark:text-violet-300">
                <Atom className="h-3.5 w-3.5" />
                SCHOOL • IB PHYSICS SL
              </span>
              <span className="font-mono text-xs text-slate-400">/school/physics</span>
            </div>
            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-4xl dark:text-white">
              IB Physics SL — School Workspace
            </h1>
            <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Ongoing IB Topics, Interactive Labs, Internal Assessment &amp; Problem Sets
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate({ section: 'final', course: 'physics', subRoute: '' })}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            <GraduationCap className="h-4 w-4" />
            Switch to IB Physics SL Final Prep
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </header>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/75 px-5 py-4 backdrop-blur-md dark:border-white/[0.14] dark:bg-white/[0.03]">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.75)]" />
            <div className="text-sm text-slate-700 dark:text-slate-300">
              <strong className="font-semibold text-slate-950 dark:text-white">
                Workspace Initialized
              </strong>{' '}
              — Ready for you to drop in class notes, PDFs, homework units, and interactive labs
              whenever you start updating the School side.
            </div>
          </div>
          <span className="font-mono text-[11px] text-slate-400">STATUS: STANDBY</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {PHYSICS_SLOTS.map((slot) => {
            const Icon = slot.icon;
            return (
              <div
                key={slot.tag}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/85 p-5 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#0d1017]/85"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-500 dark:bg-white/[0.06] dark:text-slate-400">
                      {slot.tag}
                    </span>
                  </div>
                  <h2 className="mt-4 text-base font-semibold tracking-tight text-slate-900 dark:text-white">
                    {slot.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {slot.desc}
                  </p>
                </div>
                <div className="mt-4 border-t border-slate-100 pt-3 font-mono text-[10px] text-slate-400 dark:border-white/[0.06] dark:text-slate-500">
                  0 items yet • Ready for content
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
