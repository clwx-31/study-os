import React from 'react';
import {
  Atom,
  BookOpen,
  Briefcase,
  Command,
  GraduationCap,
  Home,
  Moon,
  Search,
  Sigma,
  Sparkles,
  Sun,
} from 'lucide-react';
import type { CourseSlug, MainSection, OsRoute } from './routes';

interface TopBarProps {
  route: OsRoute;
  dark: boolean;
  onToggleTheme: () => void;
  onNavigate: (next: OsRoute) => void;
  onOpenPalette: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  route,
  dark,
  onToggleTheme,
  onNavigate,
  onOpenPalette,
}) => {
  const goSection = (section: MainSection) => {
    if (section === 'home') {
      onNavigate({ section: 'home', course: 'overview', subRoute: '' });
    } else {
      onNavigate({ section, course: 'overview', subRoute: '' });
    }
  };

  const goCourse = (course: CourseSlug) => {
    const targetSection: MainSection = route.section === 'home' ? 'final' : route.section;
    onNavigate({ section: targetSection, course, subRoute: '' });
  };

  return (
    <header className="os-glass sticky top-0 z-40 h-13 border-b border-slate-200/80 print:hidden dark:border-white/[0.08]">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-5">
        {/* Left: Brand + Active Course Sub-Switcher */}
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => goSection('home')}
            className="group flex shrink-0 cursor-pointer items-center gap-2 rounded-xl px-1.5 py-1 text-left transition hover:bg-slate-900/5 dark:hover:bg-white/[0.06]"
          >
            <span className="relative flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-white shadow-xs dark:bg-white dark:text-slate-950">
              <Command className="h-3.5 w-3.5" />
              <span className="absolute -right-0.5 -bottom-0.5 h-2 w-2 rounded-full border border-white bg-emerald-400 dark:border-slate-950" />
            </span>
            <div className="hidden sm:block">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
                  StudyOS
                </span>
                <span className="rounded bg-slate-200/80 px-1 py-0.2 font-mono text-[9px] font-semibold text-slate-600 dark:bg-white/[0.08] dark:text-slate-400">
                  1.0
                </span>
              </div>
            </div>
          </button>

          {/* Contextual Course Pill Switcher when inside School or Final */}
          {route.section !== 'home' && (
            <div className="hidden items-center gap-1 border-l border-slate-200/80 pl-2.5 md:flex dark:border-white/[0.08]">
              <button
                type="button"
                onClick={() => goCourse('overview')}
                className={`cursor-pointer rounded-lg px-2 py-1 text-xs font-medium transition ${
                  route.course === 'overview'
                    ? 'bg-slate-900/10 text-slate-950 dark:bg-white/[0.12] dark:text-white'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                Hub
              </button>
              <button
                type="button"
                onClick={() => goCourse('apcalc')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  route.course === 'apcalc'
                    ? 'bg-blue-600/15 text-blue-700 ring-1 ring-blue-500/30 dark:bg-blue-500/20 dark:text-blue-300'
                    : 'text-slate-500 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-white'
                }`}
              >
                <Sigma className="h-3.5 w-3.5" />
                AP Calc AB
              </button>
              <button
                type="button"
                onClick={() => goCourse('physics')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  route.course === 'physics'
                    ? 'bg-violet-600/15 text-violet-700 ring-1 ring-violet-500/30 dark:bg-violet-500/20 dark:text-violet-300'
                    : 'text-slate-500 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-white'
                }`}
              >
                <Atom className="h-3.5 w-3.5" />
                IB Physics SL
              </button>
              <button
                type="button"
                onClick={() => goCourse('business')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  route.course === 'business'
                    ? 'bg-amber-500/15 text-amber-700 ring-1 ring-amber-500/30 dark:bg-amber-500/20 dark:text-amber-300'
                    : 'text-slate-500 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-white'
                }`}
              >
                <Briefcase className="h-3.5 w-3.5" />
                IB Business SL
              </button>
            </div>
          )}
        </div>

        {/* Center: Apple-Style Segmented Pill Navigation (Home | School | Final) */}
        <nav
          aria-label="Primary Workspace"
          className="flex items-center rounded-full border border-slate-200/90 bg-slate-100/80 p-0.5 dark:border-white/[0.09] dark:bg-white/[0.05]"
        >
          {(
            [
              { id: 'home', label: 'Home', icon: Home },
              { id: 'school', label: 'School', icon: BookOpen },
              { id: 'final', label: 'Final', icon: GraduationCap },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = route.section === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => goSection(tab.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all sm:px-3.5 ${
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
        </nav>

        {/* Right: Spotlight ⌘K + Theme Toggle */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200/90 bg-white/80 px-2.5 py-1 text-xs text-slate-500 transition hover:border-slate-300 hover:text-slate-900 sm:px-3 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-400 dark:hover:border-white/20 dark:hover:text-white"
            title="Quick Jump (⌘K)"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Jump to...</span>
            <kbd className="hidden rounded bg-slate-100 px-1.5 py-0.2 font-mono text-[10px] font-semibold text-slate-500 sm:inline dark:bg-white/[0.08] dark:text-slate-300">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            title={dark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200/90 bg-white/80 text-slate-700 transition hover:border-slate-300 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-white/20"
          >
            {dark ? <Sun className="h-3.5 w-3.5 text-amber-300" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Course Switcher Strip when inside School or Final */}
      {route.section !== 'home' && (
        <div className="flex items-center justify-center gap-1.5 border-t border-slate-200/60 bg-white/90 px-3 py-1.5 md:hidden dark:border-white/[0.06] dark:bg-[#0b0d12]/90">
          <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            <Sparkles className="h-2.5 w-2.5" />
            {route.section}:
          </span>
          {(
            [
              ['overview', 'Hub'],
              ['apcalc', 'AP Calc'],
              ['physics', 'Physics'],
              ['business', 'Business'],
            ] as const
          ).map(([slug, label]) => (
            <button
              key={slug}
              type="button"
              onClick={() => goCourse(slug)}
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition ${
                route.course === slug
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
