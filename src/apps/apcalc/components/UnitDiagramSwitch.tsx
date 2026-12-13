import React from 'react';
import type { ModuleId } from '../types/study';
import { SecantTangentDiagram } from '../diagrams/SecantTangentDiagram';
import { PiecewiseContinuityDiagram } from '../diagrams/PiecewiseContinuityDiagram';
import { FunctionDerivativeDiagram } from '../diagrams/FunctionDerivativeDiagram';
import { ParticleMotionDiagram } from '../diagrams/ParticleMotionDiagram';
import { RelatedRatesDiagram } from '../diagrams/RelatedRatesDiagram';
import { TripleLinkedDiagram } from '../diagrams/TripleLinkedDiagram';
import { MvtExplorerDiagram } from '../diagrams/MvtExplorerDiagram';
import { OptimizationDiagram } from '../diagrams/OptimizationDiagram';
import { RiemannSumDiagram } from '../diagrams/RiemannSumDiagram';

export const UnitDiagramSwitch: React.FC<{ moduleId: ModuleId }> = ({ moduleId }) => {
  switch (moduleId) {
    case 'module-1':
      return (
        <div className="space-y-6">
          <SecantTangentDiagram />
          <PiecewiseContinuityDiagram />
        </div>
      );
    case 'module-2':
      return <FunctionDerivativeDiagram />;
    case 'module-3':
      return (
        <div className="space-y-6">
          <ParticleMotionDiagram />
          <RelatedRatesDiagram />
        </div>
      );
    case 'module-4':
      return (
        <div className="space-y-6">
          <TripleLinkedDiagram />
          <MvtExplorerDiagram />
        </div>
      );
    case 'module-5':
      return <OptimizationDiagram />;
    case 'module-6':
      return <RiemannSumDiagram />;
  }
};
