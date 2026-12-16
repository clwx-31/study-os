import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { TopBar } from './shell/TopBar';
import { CommandPalette } from './shell/CommandPalette';
import {
  buildOsHash,
  parseOsHash,
  parsePhysicsProblemId,
  type OsRoute,
} from './shell/routes';
import { readLiveTelemetry, type LiveTelemetry } from './shell/telemetry';
import { LandingPage } from './views/LandingPage';
import { FinalHubView } from './views/FinalHubView';
import { SchoolView } from './views/SchoolView';

const ApCalcApp = lazy(() => import('./apps/apcalc/App'));
const PhysicsLabApp = lazy(() => import('./apps/physics/App'));
const BusinessSuiteApp = lazy(() => import('./apps/business/App'));

const THEME_KEY = 'study-os-theme-v1';

const LoadingWorkspace: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 px-4">
    <div className="h-6 w-6 animate-spin rounded-full border-2 border-slate-300 border-t-slate-900 dark:border-white/20 dark:border-t-white" />
    <div className="font-mono text-xs text-slate-500 dark:text-slate-400">Loading {label}...</div>
  </div>
);

export const App: React.FC = () => {
  const [route, setRoute] = useState<OsRoute>(() => parseOsHash(window.location.hash));
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [telemetry, setTelemetry] = useState<LiveTelemetry>(() => readLiveTelemetry());

  const [dark, setDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light') return false;
      if (saved === 'dark') return true;
      return true; // Default to Sentient OS obsidian dark mode
    } catch {
      return true;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [dark]);

  // Listen to browser hash back/forward
  useEffect(() => {
    const onHash = () => {
      setRoute(parseOsHash(window.location.hash));
      setTelemetry(readLiveTelemetry());
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Global ⌘K / Ctrl+K Spotlight shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navigate = useCallback((next: OsRoute) => {
    setRoute(next);
    const nextHash = buildOsHash(next);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setTelemetry(readLiveTelemetry());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleTheme = useCallback(() => setDark((d) => !d), []);

  return (
    <div className="min-h-screen bg-[#fbfbfd] text-slate-900 transition-colors duration-200 dark:bg-[#07080b] dark:text-slate-100">
      <TopBar
        route={route}
        dark={dark}
        onToggleTheme={toggleTheme}
        onNavigate={navigate}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      {route.section === 'home' && (
        <LandingPage
          telemetry={telemetry}
          onNavigate={navigate}
          onOpenPalette={() => setPaletteOpen(true)}
        />
      )}

      {route.section === 'school' && (
        <SchoolView course={route.course} onNavigate={navigate} />
      )}

      {route.section === 'final' && route.course === 'overview' && (
        <FinalHubView telemetry={telemetry} onNavigate={navigate} />
      )}

      {route.section === 'final' && route.course === 'apcalc' && (
        <Suspense fallback={<LoadingWorkspace label="AP Calculus AB Final Suite" />}>
          <ApCalcApp
            subRoute={route.subRoute || 'overview'}
            onSubRouteChange={(sub) =>
              navigate({ section: 'final', course: 'apcalc', subRoute: sub })
            }
            dark={dark}
            onToggleTheme={toggleTheme}
          />
        </Suspense>
      )}

      {route.section === 'final' && route.course === 'physics' && (
        <Suspense fallback={<LoadingWorkspace label="IB Physics SL Calculus Lab" />}>
          <PhysicsLabApp
            problemId={parsePhysicsProblemId(route.subRoute)}
            onProblemChange={(id) =>
              navigate({
                section: 'final',
                course: 'physics',
                subRoute: id ? `problem-${id}` : '',
              })
            }
            dark={dark}
          />
        </Suspense>
      )}

      {route.section === 'final' && route.course === 'business' && (
        <Suspense fallback={<LoadingWorkspace label="IB Business SL Break-Even Studio" />}>
          <BusinessSuiteApp
            subRoute={route.subRoute || 'game'}
            onSubRouteChange={(sub) =>
              navigate({ section: 'final', course: 'business', subRoute: sub })
            }
          />
        </Suspense>
      )}

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
};

export default App;
