import React, { useState } from 'react';
import {
  Award,
  Calculator,
  Compass,
  Download,
  FileText,
  Film,
  FunctionSquare,
  Laptop,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  X,
} from 'lucide-react';
import type { ModuleId, ModuleMeta, RouteId } from '../types/study';

interface LayoutProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  modules: ModuleMeta[];
  getMasteryPercent: (id: ModuleId) => number;
  packetCompletedCount: number;
  dark: boolean;
  onToggleTheme: () => void;
  onOpenFormulaModal: () => void;
  onOpenToolkit: (tab?: 'calc' | 'scratchpad') => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  activeRoute,
  onNavigate,
  modules,
  getMasteryPercent,
  packetCompletedCount,
  onOpenFormulaModal,
  onOpenToolkit,
  children,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [railCollapsed, setRailCollapsed] = useState(false);

  const pdfUrl = `${import.meta.env.BASE_URL}AP-Calculus-Semester-1-Review-Packet.pdf`;

  const go = (route: RouteId) => {
    onNavigate(route);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItemClass = (active: boolean) =>
    `flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-[13px] font-medium transition ${
      active
        ? 'bg-slate-900 text-white dark:bg-white/[0.12] dark:text-white'
        : 'text-slate-600 hover:bg-slate-900/[0.04] hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/[0.05] dark:hover:text-white'
    }`;

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Rail Header */}
      <div className="flex items-center justify-between border-b border-slate-200/70 px-4 py-3 dark:border-white/[0.07]">
        <button
          type="button"
          onClick={() => go('overview')}
          className="flex cursor-pointer items-center gap-2 text-left"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-500/15 font-serif text-sm font-bold text-blue-600 ring-1 ring-blue-500/25 dark:text-blue-400">
            ∫
          </span>
          <span className="text-xs font-semibold tracking-tight text-slate-900 dark:text-white">
            AP Calculus AB
          </span>
        </button>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setRailCollapsed(true)}
            className="hidden cursor-pointer rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 lg:inline-flex dark:hover:bg-white/[0.06] dark:hover:text-white"
            title="Collapse sidebar"
            aria-label="Collapse sidebar"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 lg:hidden dark:hover:bg-white/[0.06]"
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-3.5">
        <div className="space-y-0.5">
          <button
            type="button"
            onClick={() => go('overview')}
            className={navItemClass(activeRoute === 'overview')}
          >
            <span className="flex items-center gap-2">
              <Compass className="h-3.5 w-3.5 opacity-75" />
              Overview
            </span>
          </button>

          <button
            type="button"
            onClick={() => go('lectures')}
            className={navItemClass(activeRoute === 'lectures')}
          >
            <span className="flex items-center gap-2">
              <Film className="h-3.5 w-3.5 opacity-75" />
              Video Lectures
            </span>
            <span
              className={`rounded px-1.5 py-0.2 font-mono text-[9px] font-semibold uppercase ${
                activeRoute === 'lectures'
                  ? 'bg-white/20 text-white'
                  : 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
              }`}
            >
              6 vids
            </span>
          </button>

          <button
            type="button"
            onClick={() => go('computer-only')}
            className={navItemClass(activeRoute === 'computer-only')}
          >
            <span className="flex items-center gap-2">
              <Laptop className="h-3.5 w-3.5 opacity-75" />
              Computer-Only Mode
            </span>
            <span
              className={`rounded px-1.5 py-0.2 font-mono text-[9px] font-semibold uppercase ${
                activeRoute === 'computer-only'
                  ? 'bg-white/20 text-white'
                  : 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
              }`}
            >
              All 6
            </span>
          </button>

          <button
            type="button"
            onClick={() => go('final-exam')}
            className={navItemClass(activeRoute === 'final-exam')}
          >
            <span className="flex items-center gap-2">
              <Award className="h-3.5 w-3.5 opacity-75" />
              Semester Exam
            </span>
            <span
              className={`font-mono text-[10px] ${
                activeRoute === 'final-exam' ? 'text-white/75' : 'text-slate-400'
              }`}
            >
              30–45m
            </span>
          </button>
        </div>

        {/* 6 Units */}
        <div>
          <div className="mb-1.5 px-2.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Units
          </div>
          <div className="space-y-0.5">
            {modules.map((mod) => {
              const pct = getMasteryPercent(mod.id);
              const active = activeRoute === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => go(mod.id)}
                  className={navItemClass(active)}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      className={`font-mono text-[10px] ${
                        active ? 'text-white/70' : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      0{mod.number}
                    </span>
                    <span className="truncate">{mod.shortTitle}</span>
                  </span>
                  {pct > 0 && (
                    <span
                      className={`shrink-0 font-mono text-[10px] tabular-nums ${
                        active ? 'text-white/75' : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {pct}%
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Reference & Extra Prep */}
        <div>
          <div className="mb-1.5 px-2.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Reference
          </div>
          <div className="space-y-0.5">
            <button
              type="button"
              onClick={() => go('review-packet')}
              className={navItemClass(activeRoute === 'review-packet')}
            >
              <span className="flex items-center gap-2">
                <FileText className="h-3.5 w-3.5 opacity-75" />
                Review Packet
              </span>
              <span
                className={`font-mono text-[10px] tabular-nums ${
                  activeRoute === 'review-packet' ? 'text-white/75' : 'text-slate-400'
                }`}
              >
                {packetCompletedCount}/29
              </span>
            </button>

            <button
              type="button"
              onClick={() => go('unit-5-prep')}
              className={navItemClass(activeRoute === 'unit-5-prep')}
            >
              <span className="flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 opacity-75" />
                Unit 5 Deep Prep
              </span>
            </button>

            <button
              type="button"
              onClick={() => go('formula-sheet')}
              className={navItemClass(activeRoute === 'formula-sheet')}
            >
              <span className="flex items-center gap-2">
                <FunctionSquare className="h-3.5 w-3.5 opacity-75" />
                Formula Sheet
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Compact Utility Dock */}
      <div className="space-y-1.5 border-t border-slate-200/70 p-3 dark:border-white/[0.07]">
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => onOpenToolkit('calc')}
            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:border-slate-300 hover:text-slate-950 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.08]"
          >
            <Calculator className="h-3.5 w-3.5 text-blue-500" />
            Calc &amp; Pad
          </button>
          <button
            type="button"
            onClick={onOpenFormulaModal}
            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:border-slate-300 hover:text-slate-950 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.08]"
          >
            <FunctionSquare className="h-3.5 w-3.5 text-slate-400" />
            Formulas
          </button>
        </div>
        <a
          href={pdfUrl}
          download="AP-Calculus-Semester-1-Review-Packet.pdf"
          className="flex items-center justify-center gap-1.5 rounded-xl px-2 py-1 text-[11px] font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.05] dark:hover:text-white"
        >
          <Download className="h-3 w-3" />
          Download Review Packet PDF
        </a>
      </div>
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-3.25rem)] bg-[#fbfbfd] text-slate-900 dark:bg-[#07080b] dark:text-slate-100">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-x-0 top-13 bottom-0 z-30 bg-black/50 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sleek Collapsible Left Rail */}
      <aside
        className={`fixed top-13 bottom-0 left-0 z-30 w-60 border-r border-slate-200/80 bg-white/95 backdrop-blur-xl transition-transform duration-200 print:hidden dark:border-white/[0.07] dark:bg-[#0a0c12]/95 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        } ${railCollapsed ? 'lg:-translate-x-full' : 'lg:translate-x-0'}`}
      >
        {sidebarContent}
      </aside>

      {/* Main Content Area — No Duplicate Header! */}
      <div
        className={`flex min-h-[calc(100vh-3.25rem)] flex-col transition-[padding] duration-200 print:pl-0 ${
          railCollapsed ? 'lg:pl-0' : 'lg:pl-60'
        }`}
      >
        {/* Minimal Utility Strip (only shows rail reopen + quick tools) */}
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-2 px-4 pt-4 sm:px-6 lg:px-8 print:hidden">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-2xs transition hover:border-slate-300 lg:hidden dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-200"
            >
              <Menu className="h-3.5 w-3.5" />
              AP Calc Menu
            </button>

            {railCollapsed && (
              <button
                type="button"
                onClick={() => setRailCollapsed(false)}
                className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-2xs transition hover:border-slate-300 hover:text-slate-950 lg:inline-flex dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-white"
              >
                <PanelLeftOpen className="h-3.5 w-3.5" />
                Show Sidebar
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onOpenToolkit('calc')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-2xs transition hover:border-slate-300 hover:text-slate-950 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.08]"
            >
              <Calculator className="h-3.5 w-3.5 text-blue-500" />
              <span>Calc &amp; Pad</span>
            </button>
            <button
              type="button"
              onClick={onOpenFormulaModal}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-2xs transition hover:border-slate-300 hover:text-slate-950 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.08]"
            >
              <FunctionSquare className="h-3.5 w-3.5 text-slate-400" />
              <span className="hidden sm:inline">Formulas</span>
            </button>
          </div>
        </div>

        {/* Clean Centered Reading/Study Container */}
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-5 pb-14 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
};
