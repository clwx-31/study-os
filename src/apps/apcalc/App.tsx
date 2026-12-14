import React, { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { ElectronicToolkit } from './components/ElectronicToolkit';
import { ALL_QUIZ_QUESTIONS, MODULES } from './data/modules';
import { useStudyProgress } from './hooks/useStudyProgress';
import { useElectronicProgress } from './hooks/useElectronicProgress';
import { usePracticeBankProgress } from './hooks/usePracticeBankProgress';
import { useUnitTestProgress } from './hooks/useUnitTestProgress';
import type { ModuleId, RouteId } from './types/study';
import { OverviewPage } from './views/OverviewPage';
import { ModulePage } from './views/ModulePage';
import { ReviewPacketPage } from './views/ReviewPacketPage';
import { FormulaModal, FormulaSheetContent } from './views/FormulaSheetView';
import { FinalExamPage } from './views/FinalExamPage';
import { ComputerOnlyPage } from './views/ComputerOnlyPage';
import { Unit5TestPrepPage } from './unit5/Unit5TestPrepPage';
import { LecturesPage } from './lectures/LecturesPage';

const VALID_ROUTES: RouteId[] = [
  'overview',
  'lectures',
  'computer-only',
  'unit-5-prep',
  'module-1',
  'module-2',
  'module-3',
  'module-4',
  'module-5',
  'module-6',
  'review-packet',
  'formula-sheet',
  'final-exam',
];

function sanitizeRoute(raw?: string): RouteId {
  if (!raw) return 'overview';
  const base = raw.split('/')[0];
  if (VALID_ROUTES.includes(base as RouteId)) return base as RouteId;
  return 'overview';
}

function extractLectureId(raw?: string): string | undefined {
  if (!raw || !raw.startsWith('lectures/')) return undefined;
  return raw.slice('lectures/'.length);
}

export interface ApCalcAppProps {
  subRoute?: string;
  onSubRouteChange?: (route: RouteId) => void;
  dark: boolean;
  onToggleTheme: () => void;
}

export const ApCalcApp: React.FC<ApCalcAppProps> = ({
  subRoute,
  onSubRouteChange,
  dark,
  onToggleTheme,
}) => {
  const [activeRoute, setActiveRoute] = useState<RouteId>(() => sanitizeRoute(subRoute));
  const [formulaModalOpen, setFormulaModalOpen] = useState(false);
  const [toolkitOpen, setToolkitOpen] = useState(false);
  const [toolkitTab, setToolkitTab] = useState<'calc' | 'scratchpad'>('calc');

  useEffect(() => {
    setActiveRoute(sanitizeRoute(subRoute));
  }, [subRoute]);

  const {
    completedIds: electronicCompletedIds,
    markDrillComplete,
    resetElectronicProgress,
    getUnitElectronicCount,
  } = useElectronicProgress();
  const { bankState, recordBankAnswer, resetModuleBank } = usePracticeBankProgress();
  const { recordUnitTestResult, getUnitTestStats } = useUnitTestProgress();

  const openToolkit = (tab: 'calc' | 'scratchpad' = 'calc') => {
    setToolkitTab(tab);
    setToolkitOpen(true);
  };

  const {
    progress,
    recordAnswer,
    togglePacketProblem,
    recordExamResult,
    resetProgress,
    getModuleMastery,
  } = useStudyProgress();

  const navigate = (route: RouteId) => {
    setActiveRoute(route);
    onSubRouteChange?.(route);
  };

  const getMasteryPercent = (id: ModuleId) =>
    getModuleMastery(id, ALL_QUIZ_QUESTIONS).percent;

  const activeModule = MODULES.find((m) => m.id === activeRoute);

  return (
    <Layout
      activeRoute={activeRoute}
      onNavigate={navigate}
      modules={MODULES}
      getMasteryPercent={getMasteryPercent}
      packetCompletedCount={progress.completedPacket.length}
      dark={dark}
      onToggleTheme={onToggleTheme}
      onOpenFormulaModal={() => setFormulaModalOpen(true)}
      onOpenToolkit={openToolkit}
    >
      {activeRoute === 'overview' && (
        <OverviewPage
          modules={MODULES}
          progress={progress}
          bankResults={bankState.results}
          getMasteryPercent={getMasteryPercent}
          onNavigate={navigate}
          onResetProgress={resetProgress}
        />
      )}

      {activeRoute === 'lectures' && (
        <LecturesPage
          initialLectureId={extractLectureId(subRoute)}
          onNavigate={navigate}
        />
      )}

      {activeRoute === 'computer-only' && (
        <ComputerOnlyPage
          modules={MODULES}
          completedIds={electronicCompletedIds}
          onCompleteDrill={markDrillComplete}
          onResetElectronic={resetElectronicProgress}
          getUnitCount={getUnitElectronicCount}
          bankResults={bankState.results}
          bankStreak={bankState.streak}
          onRecordBankAnswer={recordBankAnswer}
          onOpenToolkit={openToolkit}
          onNavigate={navigate}
        />
      )}

      {activeRoute === 'unit-5-prep' && <Unit5TestPrepPage />}

      {activeModule && (
        <ModulePage
          module={activeModule}
          allModules={MODULES}
          savedResults={progress.quizResults}
          onRecordAnswer={recordAnswer}
          electronicCompletedIds={electronicCompletedIds}
          onCompleteElectronicDrill={markDrillComplete}
          bankResults={bankState.results}
          bankStreak={bankState.streak}
          bankBestStreak={bankState.bestStreak}
          onRecordBankAnswer={recordBankAnswer}
          onResetModuleBank={resetModuleBank}
          unitTestStats={getUnitTestStats(activeModule.id)}
          onRecordUnitTest={recordUnitTestResult}
          onOpenToolkit={openToolkit}
          onNavigate={navigate}
        />
      )}

      {activeRoute === 'review-packet' && (
        <ReviewPacketPage
          completedPacket={progress.completedPacket}
          onToggleProblem={togglePacketProblem}
          onNavigate={navigate}
        />
      )}

      {activeRoute === 'formula-sheet' && <FormulaSheetContent />}

      {activeRoute === 'final-exam' && (
        <FinalExamPage
          bestScore={progress.bestExamScore}
          examsCompleted={progress.examsCompleted}
          onRecordAnswer={recordAnswer}
          onRecordBankAnswer={recordBankAnswer}
          onRecordExamResult={recordExamResult}
          onOpenToolkit={openToolkit}
          onNavigate={navigate}
        />
      )}

      <FormulaModal
        open={formulaModalOpen}
        onClose={() => setFormulaModalOpen(false)}
      />

      <ElectronicToolkit
        open={toolkitOpen}
        onClose={() => setToolkitOpen(false)}
        defaultTab={toolkitTab}
      />
    </Layout>
  );
};

export default ApCalcApp;
