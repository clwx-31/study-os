import React from 'react';
import {
  ArrowRight,
  Atom,
  BookOpen,
  Briefcase,
  CalendarClock,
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

const COURSE_SLOTS = {
  apcalc: {
    name: 'AP Calculus AB',
    subtitle: 'Ongoing Classwork, Semester 2 Units, Homework Sets & Study Notes',
    path: '/school/apcalc',
    accent: 'blue',
    finalRoute: { section: 'final' as const, course: 'apcalc' as const, subRoute: 'overview' },
    slots: [
      {
        title: 'Unit Notes & Concept Guides',
        tag: 'units/',
        desc: 'Structured class notes, theorem summaries, and interactive visualizers for upcoming units (Integration Techniques, Differential Equations, Area & Volume).',
        icon: NotebookPen,
      },
      {
        title: 'Homework & Practice Sets',
        tag: 'problem-sets/',
        desc: 'Weekly problem sets and repetition drills aligned to class assignments and Hughes-Hallett chapters.',
        icon: FileCode2,
      },
      {
        title: 'Quizzes & Chapter Tests',
        tag: 'assessments/',
        desc: 'Timed chapter practice tests and diagnostic checks before each unit exam.',
        icon: CalendarClock,
      },
      {
        title: 'Reference & Formula Vault',
        tag: 'reference/',
        desc: 'Quick-access PDFs, worksheets, and formula summaries for everyday classwork.',
        icon: FolderOpen,
      },
    ],
  },
  physics: {
    name: 'IB Physics SL',
    subtitle: 'Ongoing IB Topics, Interactive Labs, Internal Assessment & Problem Sets',
    path: '/school/physics',
    accent: 'violet',
    finalRoute: { section: 'final' as const, course: 'physics' as const, subRoute: '' },
    slots: [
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
    ],
  },
  business: {
    name: 'IB Business SL',
    subtitle: 'Ongoing IB Business Management Units, Case Studies, Calculations & IA Workspace',
    path: '/school/business',
    accent: 'amber',
    finalRoute: { section: 'final' as const, course: 'business' as const, subRoute: 'game' },
    slots: [
      {
        title: 'Unit 3 Finance & Accounts Notes',
        tag: 'units/',
        desc: 'Costs, revenues, break-even analysis, cash flow, and final accounts guides.',
        icon: NotebookPen,
      },
      {
        title: 'Case Studies & Practice Sets',
        tag: 'cases/',
        desc: 'Dan Electro and IB Paper 1 / Paper 2 quantitative calculation drills.',
        icon: FileCode2,
      },
      {
        title: 'Unit Tests & Quizzes',
        tag: 'assessments/',
        desc: 'Timed review games, formula recall checks, and evaluation prompts.',
        icon: CalendarClock,
      },
      {
        title: 'Formula & Command Term Vault',
        tag: 'reference/',
        desc: 'Quick-access IB Business Management formulas and AO3/AO4 evaluation stems.',
        icon: FolderOpen,
      },
    ],
  },
};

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
              Dedicated everyday study spaces for your classes. Each course workspace is scaffolded
              and ready for ongoing units, homework, notes, and labs whenever you want to add them.
            </p>
          </header>

          <div className="grid gap-6 md:grid-cols-3">
            {(
              [
                {
                  slug: 'apcalc' as const,
                  icon: Sigma,
                  color: 'blue',
                  title: 'AP Calculus AB',
                  desc: 'Space for upcoming class units, weekly homework sets, chapter reviews, and class notes.',
                  path: '/school/apcalc',
                },
                {
                  slug: 'physics' as const,
                  icon: Atom,
                  color: 'violet',
                  title: 'IB Physics SL',
                  desc: 'Space for upcoming IB topics, lab simulations, Internal Assessment prep, and problem sets.',
                  path: '/school/physics',
                },
                {
                  slug: 'business' as const,
                  icon: Briefcase,
                  color: 'amber',
                  title: 'IB Business SL',
                  desc: 'Units 3.1–3.3 break-even case studies, cost classifications, formulas, and evaluation.',
                  path: '/school/business',
                },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const toneCls =
                item.color === 'blue'
                  ? 'bg-blue-500/10 text-blue-600 ring-blue-500/20 dark:text-blue-400'
                  : item.color === 'violet'
                    ? 'bg-violet-500/10 text-violet-600 ring-violet-500/20 dark:text-violet-400'
                    : 'bg-amber-500/10 text-amber-600 ring-amber-500/20 dark:text-amber-400';
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => onNavigate({ section: 'school', course: item.slug, subRoute: '' })}
                  className="group flex cursor-pointer flex-col justify-between rounded-3xl border border-slate-200/90 bg-white/90 p-6 text-left shadow-xs backdrop-blur-xl transition hover:border-slate-300 dark:border-white/[0.09] dark:bg-[#0d1017]/90 dark:hover:border-white/[0.18]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl ring-1 ${toneCls}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs text-slate-400">{item.path}</span>
                    </div>

                    <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.desc}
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
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // SPECIFIC SCHOOL COURSE WORKSPACE (AP CALC AB, IB PHYSICS SL, OR IB BUSINESS SL)
  const spec = COURSE_SLOTS[course];
  const badgeTone =
    spec.accent === 'blue'
      ? 'bg-blue-500/10 text-blue-700 ring-blue-500/20 dark:text-blue-300'
      : spec.accent === 'violet'
        ? 'bg-violet-500/10 text-violet-700 ring-violet-500/20 dark:text-violet-300'
        : 'bg-amber-500/10 text-amber-700 ring-amber-500/20 dark:text-amber-300';
  const CourseIcon =
    spec.accent === 'blue' ? Sigma : spec.accent === 'violet' ? Atom : Briefcase;

  return (
    <div className="os-dot-grid min-h-[calc(100vh-3.25rem)]">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 sm:py-12">
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/80 pb-6 dark:border-white/[0.08]">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 font-mono text-[11px] font-semibold ring-1 ${badgeTone}`}
              >
                <CourseIcon className="h-3.5 w-3.5" />
                SCHOOL • {spec.name.toUpperCase()}
              </span>
              <span className="font-mono text-xs text-slate-400">{spec.path}</span>
            </div>
            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-4xl dark:text-white">
              {spec.name} — School Workspace
            </h1>
            <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">{spec.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate(spec.finalRoute)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            <GraduationCap className="h-4 w-4" />
            Switch to {spec.name} Final Prep
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </header>

        {/* Status Banner */}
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

        {/* Modular Ready-to-Populate Slots */}
        <div className="grid gap-4 sm:grid-cols-2">
          {spec.slots.map((slot) => {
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
