import React from 'react';
import { Sim1Ballistic } from './Sim1Ballistic';
import { Sim2DragAndPlanet } from './Sim2DragAndPlanet';
import { Sim3QuadraticDrag } from './Sim3QuadraticDrag';
import { Sim4CartCollision } from './Sim4CartCollision';
import { Sim5RollingCartSpring } from './Sim5RollingCartSpring';
import { Sim6BlockOnSlab } from './Sim6BlockOnSlab';
import { Sim7NonlinearSpring } from './Sim7NonlinearSpring';
import { Sim8RampProjectile } from './Sim8RampProjectile';
import { Sim9AngledPull } from './Sim9AngledPull';
import { Sim10MarsOrbit } from './Sim10MarsOrbit';

interface Props {
  problemId: number;
  isDark: boolean;
  p8RollingMode: boolean;
  onToggleP8RollingMode: () => void;
}

export const SimulationRouter: React.FC<Props> = ({
  problemId,
  isDark,
  p8RollingMode,
  onToggleP8RollingMode,
}) => {
  switch (problemId) {
    case 1:
      return <Sim1Ballistic isDark={isDark} />;
    case 2:
      return <Sim2DragAndPlanet isDark={isDark} />;
    case 3:
      return <Sim3QuadraticDrag isDark={isDark} />;
    case 4:
      return <Sim4CartCollision isDark={isDark} />;
    case 5:
      return <Sim5RollingCartSpring isDark={isDark} />;
    case 6:
      return <Sim6BlockOnSlab isDark={isDark} />;
    case 7:
      return <Sim7NonlinearSpring isDark={isDark} />;
    case 8:
      return (
        <Sim8RampProjectile
          isDark={isDark}
          rollingMode={p8RollingMode}
          onToggleRollingMode={onToggleP8RollingMode}
        />
      );
    case 9:
      return <Sim9AngledPull isDark={isDark} />;
    case 10:
      return <Sim10MarsOrbit isDark={isDark} />;
    default:
      return null;
  }
};
