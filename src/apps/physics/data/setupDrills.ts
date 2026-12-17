import { SETUP_DRILLS_1_TO_5, type SetupQuestion } from './setupDrills1to5';
import { SETUP_DRILLS_6_TO_10 } from './setupDrills6to10';

export type { SetupQuestion };

export const SETUP_DRILLS: SetupQuestion[] = [
  ...SETUP_DRILLS_1_TO_5,
  ...SETUP_DRILLS_6_TO_10,
];
