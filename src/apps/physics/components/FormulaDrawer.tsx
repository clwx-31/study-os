import React, { useState } from 'react';
import { X, BookOpen, ShieldAlert, Search } from 'lucide-react';
import { FORMULA_SECTIONS } from '../data/formulaSheet';
import { MathBlock, RichMathText, MathInline } from './MathText';

interface Props {
  open: boolean;
  onClose: () => void;
}

export const FormulaDrawer: React.FC<Props> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<string>('ALL');

  if (!open) return null;

  const filteredSections = FORMULA_SECTIONS.filter(
    (s) => activeTab === 'ALL' || s.id === activeTab
  )
    .map((sec) => ({
      ...sec,
      entries: sec.entries.filter(
        (e) =>
          !query.trim() ||
          e.name.toLowerCase().includes(query.toLowerCase()) ||
          e.ibNote.toLowerCase().includes(query.toLowerCase())
      ),
    }))
    .filter((sec) => sec.entries.length > 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />
      <aside className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-white dark:bg-slate-950 border-l border-slate-200 dark:border-slate-800 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                IB Physics SL Formula Sheet
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                IB Data Booklet Equations + Gentle Calculus Reference
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close formula sheet"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* IB SL Approach Banner */}
        <div className="border-b border-slate-200 dark:border-slate-800 bg-violet-50/80 dark:bg-violet-500/10 px-5 py-2.5 flex items-center gap-2.5 text-xs text-violet-900 dark:text-violet-200">
          <ShieldAlert className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
          <span>
            <strong>IB Physics SL + First-Principles Method (Zero SUVAT):</strong> Solutions use Conservation of Energy, Work–Energy (<MathInline tex="W_{\text{net}} = \Delta E_k" />), Impulse–Momentum (<MathInline tex="J = \Delta p" />), Forces, Orbits, and simple graph-area integrals (<MathInline tex="\int a\,dt" />, <MathInline tex="\int v\,dt" />)—never memorized SUVAT shortcuts.
          </span>
        </div>

        {/* Search & Filter Tabs */}
        <div className="border-b border-slate-200 dark:border-slate-800 px-5 py-3 space-y-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search formulas (e.g., impulse, work, shell, orbit, drag)..."
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 pl-9 pr-3 py-1.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['ALL', 'A.1', 'A.2', 'A.3', 'D.1', 'EXT'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                  activeTab === tab
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {tab === 'ALL' ? 'All Topics' : tab === 'EXT' ? 'HL/AP C & Lab' : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6">
          {filteredSections.map((sec) => (
            <section key={sec.id} className="space-y-3">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {sec.subtitle}
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{sec.title}</h3>
              </div>
              <div className="space-y-3">
                {sec.entries.map((entry, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="text-sm font-semibold text-slate-900 dark:text-white">
                        {entry.name}
                      </span>
                      {entry.isExtension && (
                        <span className="rounded-full bg-amber-100 dark:bg-amber-500/15 border border-amber-300 dark:border-amber-500/30 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300">
                          HL / AP C Extension
                        </span>
                      )}
                    </div>
                    <MathBlock tex={entry.tex} className="my-2!" />
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
                      <span className="leading-relaxed">
                        <RichMathText text={entry.ibNote} />
                      </span>
                      <span className="shrink-0 rounded-md bg-slate-200/70 dark:bg-slate-800 px-2 py-0.5 text-[11px] text-slate-700 dark:text-slate-300">
                        <MathInline tex={entry.units} />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </aside>
    </div>
  );
};
