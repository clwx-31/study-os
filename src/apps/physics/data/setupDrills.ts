import type { SetupQuestion } from './setupTypes';
import { SETUP_DRILLS_1_TO_5 } from './setupDrills1to5';
import { SETUP_DRILLS_6_TO_10 } from './setupDrills6to10';
import { SETUP_DRILLS_R2_1_TO_5 } from './setupDrillsR2_1to5';
import { SETUP_DRILLS_R2_6_TO_10 } from './setupDrillsR2_6to10';

export type { SetupQuestion };
export type { SetupDifficulty, SetupInteractionKind } from './setupTypes';

export const SETUP_DRILLS: SetupQuestion[] = [
  ...SETUP_DRILLS_1_TO_5,
  ...SETUP_DRILLS_6_TO_10,
  ...SETUP_DRILLS_R2_1_TO_5,
  ...SETUP_DRILLS_R2_6_TO_10,
];
