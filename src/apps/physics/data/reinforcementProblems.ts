import { REINFORCEMENT_1_TO_5, ReinforcementProblem } from './reinforcement1to5';
import { REINFORCEMENT_6_TO_10 } from './reinforcement6to10';

export type { ReinforcementProblem, ReinforcementStep } from './reinforcement1to5';

export const REINFORCEMENT_PROBLEMS: ReinforcementProblem[] = [
  ...REINFORCEMENT_1_TO_5,
  ...REINFORCEMENT_6_TO_10,
];
