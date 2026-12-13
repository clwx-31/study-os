import { ProblemData } from '../types';
import { PROBLEMS_1_TO_5 } from './problems1to5';
import { PROBLEMS_6_TO_10 } from './problems6to10';

export const PROBLEMS: ProblemData[] = [...PROBLEMS_1_TO_5, ...PROBLEMS_6_TO_10];

export function getProblemById(id: number): ProblemData | undefined {
  return PROBLEMS.find((p) => p.id === id);
}
