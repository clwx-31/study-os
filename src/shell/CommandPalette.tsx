import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Atom,
  BookOpen,
  Briefcase,
  GraduationCap,
  Home,
  Search,
  Sigma,
  X,
} from 'lucide-react';
import type { OsRoute } from './routes';

interface PaletteItem {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  keywords: string;
  icon: 'home' | 'school' | 'final' | 'calc' | 'phys' | 'biz';
  route: OsRoute;
}

const ITEMS: PaletteItem[] = [
  {
    id: 'home',
    group: 'Workspaces',
    title: 'Home — StudyOS Landing',
    subtitle: 'Overview, live telemetry, and quick launch',
    keywords: 'home landing dashboard start',
    icon: 'home',
    route: { section: 'home', course: 'overview', subRoute: '' },
  },
  {
    id: 'final-hub',
    group: 'Workspaces',
    title: 'Final Prep Hub',
    subtitle: 'Combined Semester 1 Final command center',
    keywords: 'final exam hub overview',
    icon: 'final',
    route: { section: 'final', course: 'overview', subRoute: '' },
  },
  {
    id: 'school-hub',
    group: 'Workspaces',
    title: 'School Hub',
    subtitle: 'Ongoing coursework for AP Calc AB & IB Physics SL',
    keywords: 'school classwork notes homework',
    icon: 'school',
    route: { section: 'school', course: 'overview', subRoute: '' },
  },
  {
    id: 'school-calc',
    group: 'School',
    title: 'School → AP Calculus AB',
    subtitle: 'Ongoing unit workspace (ready for updates)',
    keywords: 'school ap calc calculus math',
    icon: 'calc',
    route: { section: 'school', course: 'apcalc', subRoute: '' },
  },
  {
    id: 'school-phys',
    group: 'School',
    title: 'School → IB Physics SL',
    subtitle: 'Ongoing unit & lab workspace (ready for updates)',
    keywords: 'school ib physics sl mechanics',
    icon: 'phys',
    route: { section: 'school', course: 'physics', subRoute: '' },
  },
  {
    id: 'final-calc',
    group: 'Final — AP Calculus AB',
    title: 'AP Calculus AB — Final Study Dashboard',
    subtitle: '6 Modules • 936 Practice Bank Qs • Timed Unit Tests',
    keywords: 'final ap calc dashboard overview',
    icon: 'calc',
    route: { section: 'final', course: 'apcalc', subRoute: 'overview' },
  },
  {
    id: 'final-calc-lectures',
    group: 'Final — AP Calculus AB',
    title: 'AP Calc — 6 Narrated Concept Videos (15–20 min each)',
    subtitle: 'Units 1–5 full concept walkthroughs + 6th Cumulative Final Review video',
    keywords: 'video lecture videos narrated watch lessons review',
    icon: 'calc',
    route: { section: 'final', course: 'apcalc', subRoute: 'lectures' },
  },
  {
    id: 'final-calc-exam',
    group: 'Final — AP Calculus AB',
    title: 'AP Calc — Cumulative Semester Practice Exam (30–45 min)',
    subtitle: '15–20 random questions across all 6 units',
    keywords: 'final exam practice test timed cumulative 30 45',
    icon: 'calc',
    route: { section: 'final', course: 'apcalc', subRoute: 'final-exam' },
  },
  {
    id: 'final-calc-m1',
    group: 'Final — AP Calculus AB',
    title: 'AP Calc Module 1: Limits & Continuity',
    subtitle: '156 practice problems + timed unit test + visualizers',
    keywords: 'limits continuity lhopital squeeze ivt module 1',
    icon: 'calc',
    route: { section: 'final', course: 'apcalc', subRoute: 'module-1' },
  },
  {
    id: 'final-calc-m2',
    group: 'Final — AP Calculus AB',
    title: 'AP Calc Module 2: Differentiation Rules',
    subtitle: 'Chain, implicit, log diff • 156 problems + timed test',
    keywords: 'derivatives chain product quotient implicit module 2',
    icon: 'calc',
    route: { section: 'final', course: 'apcalc', subRoute: 'module-2' },
  },
  {
    id: 'final-calc-m3',
    group: 'Final — AP Calculus AB',
    title: 'AP Calc Module 3: Motion & Related Rates',
    subtitle: 'Kinematics, shadows, ships, ladders • 156 problems + timed test',
    keywords: 'motion velocity acceleration related rates module 3',
    icon: 'calc',
    route: { section: 'final', course: 'apcalc', subRoute: 'module-3' },
  },
  {
    id: 'final-calc-m4',
    group: 'Final — AP Calculus AB',
    title: 'AP Calc Module 4: Extrema, Concavity & MVT',
    subtitle: 'Candidates test, inflection points, MVT • 156 problems + timed test',
    keywords: 'extrema concavity inflection mvt rolle module 4',
    icon: 'calc',
    route: { section: 'final', course: 'apcalc', subRoute: 'module-4' },
  },
  {
    id: 'final-calc-m5',
    group: 'Final — AP Calculus AB',
    title: 'AP Calc Module 5: Applied Optimization',
    subtitle: 'Boxes, posters, fencing, cylinders • 156 problems + timed test',
    keywords: 'optimization box poster cylinder fencing module 5',
    icon: 'calc',
    route: { section: 'final', course: 'apcalc', subRoute: 'module-5' },
  },
  {
    id: 'final-calc-m6',
    group: 'Final — AP Calculus AB',
    title: 'AP Calc Module 6: Integration & Riemann Sums',
    subtitle: 'Riemann sums, FTC, signed area, average value • 156 problems',
    keywords: 'integration riemann ftc definite integral area module 6',
    icon: 'calc',
    route: { section: 'final', course: 'apcalc', subRoute: 'module-6' },
  },
  {
    id: 'final-calc-packet',
    group: 'Final — AP Calculus AB',
    title: 'AP Calc — Review Packet Companion (29 Problems)',
    subtitle: 'All 29 PDF problems with progressive hints & solutions',
    keywords: 'review packet pdf 29 problems',
    icon: 'calc',
    route: { section: 'final', course: 'apcalc', subRoute: 'review-packet' },
  },
  {
    id: 'final-calc-comp',
    group: 'Final — AP Calculus AB',
    title: 'AP Calc — Computer-Only Mode (No Paper)',
    subtitle: 'All-electronic drills + built-in calculator & scratchpad',
    keywords: 'computer only electronic no paper calculator',
    icon: 'calc',
    route: { section: 'final', course: 'apcalc', subRoute: 'computer-only' },
  },
  {
    id: 'final-phys',
    group: 'Final — IB Physics SL',
    title: 'IB Physics SL — Calculus Mechanics Lab Hub',
    subtitle: 'All 10 calculus-based mechanics problems & 60fps simulations',
    keywords: 'physics ib sl hub mechanics zero suvat labs',
    icon: 'phys',
    route: { section: 'final', course: 'physics', subRoute: '' },
  },
  ...[
    [1, 'Ballistic Pendulum & Momentum Conservation'],
    [2, 'Velocity-Dependent Drag & Planet Tunnel SHM'],
    [3, 'Quadratic Air Drag & Terminal Velocity'],
    [4, 'Cart Collision Force-Time Sensor Impulse'],
    [5, 'Rolling Cart & Spring Energy Lab'],
    [6, 'Block on Moving Slab with Friction'],
    [7, 'Nonlinear Spring Potential Energy (Ax^2)'],
    [8, 'Hoop Ramp & Projectile Launch'],
    [9, 'Angled Pull, Friction & Liftoff Threshold'],
    [10, 'Mars Global Surveyor Orbital Mechanics'],
  ].map(([num, title]) => ({
    id: `phys-p${num}`,
    group: 'Final — IB Physics SL',
    title: `IB Physics Problem ${num}: ${title}`,
    subtitle: 'Interactive simulation + calculus walkthrough + worksheet',
    keywords: `physics problem ${num} ${String(title).toLowerCase()}`,
    icon: 'phys' as const,
    route: { section: 'final' as const, course: 'physics' as const, subRoute: `problem-${num}` },
  })),
  {
    id: 'final-biz-game',
    group: 'Final — IB Business SL',
    title: 'IB Business SL — Break-Even Review Arcade',
    subtitle: 'Break-Even Blitz, CEO Margin Rush & Cost Conveyor Sort',
    keywords: 'business management ib sl breakeven game blitz ceo dan electro units 3.1 3.3',
    icon: 'biz',
    route: { section: 'final', course: 'business', subRoute: 'game' },
  },
  {
    id: 'final-biz-chart',
    group: 'Final — IB Business SL',
    title: 'IB Business SL — Interactive Break-Even Chart Lab',
    subtitle: 'Dan Electro live sliders, FC/TC/TR graph, data table & checklist',
    keywords: 'business breakeven chart graph sliders dan electro',
    icon: 'biz',
    route: { section: 'final', course: 'business', subRoute: 'chart' },
  },
  {
    id: 'final-biz-drill',
    group: 'Final — IB Business SL',
    title: 'IB Business SL — 8-Part Walkthrough & Randomizer',
    subtitle: 'Contribution, BEQ, BER, TPO, Target Profit & Target Price drills',
    keywords: 'business walkthrough practice random numbers beq ber tpo target price',
    icon: 'biz',
    route: { section: 'final', course: 'business', subRoute: 'drill' },
  },
  {
    id: 'final-biz-ref',
    group: 'Final — IB Business SL',
    title: 'IB Business SL — Costs, 12 Formulas & Evaluation',
    subtitle: 'VC/FC, Direct/Indirect, LaTeX formula sheet & Dan Electro limitations',
    keywords: 'business formulas variable fixed direct indirect limitations evaluation',
    icon: 'biz',
    route: { section: 'final', course: 'business', subRoute: 'reference' },
  },
];

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: OsRoute) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ITEMS.slice(0, 14);
    return ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keywords.includes(q),
    );
  }, [query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => Math.min(filtered.length - 1, i + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault();
        onNavigate(filtered[activeIdx].route);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, activeIdx, onNavigate, onClose]);

  if (!open) return null;

  const renderIcon = (kind: PaletteItem['icon']) => {
    switch (kind) {
      case 'home':
        return <Home className="h-4 w-4 text-slate-400" />;
      case 'school':
        return <BookOpen className="h-4 w-4 text-amber-400" />;
      case 'final':
        return <GraduationCap className="h-4 w-4 text-emerald-400" />;
      case 'calc':
        return <Sigma className="h-4 w-4 text-blue-400" />;
      case 'phys':
        return <Atom className="h-4 w-4 text-violet-400" />;
      case 'biz':
        return <Briefcase className="h-4 w-4 text-amber-400" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-4 pt-[12vh] backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 shadow-2xl dark:border-white/[0.12] dark:bg-[#101218]/95"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200/80 px-4 py-3 dark:border-white/[0.08]">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a unit, practice exam, physics simulation, or workspace..."
            className="flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/[0.08] dark:hover:text-white"
            aria-label="Close quick jump"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-500">
              No matching modules or simulations.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    onNavigate(item.route);
                    onClose();
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                    active
                      ? 'bg-slate-900 text-white dark:bg-white/[0.10] dark:text-white'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50 dark:border-white/[0.08] dark:bg-white/[0.04]">
                      {renderIcon(item.icon)}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium">{item.title}</div>
                      <div
                        className={`truncate text-xs ${
                          active ? 'text-slate-300 dark:text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-50" />
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200/80 bg-slate-50/70 px-4 py-2 font-mono text-[10px] text-slate-500 dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-slate-400">
          <span>↑↓ Navigate • ↵ Open • ESC Close</span>
          <span>StudyOS Spotlight</span>
        </div>
      </div>
    </div>
  );
};
