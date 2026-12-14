import type { LectureDefinition } from './types';
import { LECTURE_1 } from './lecture1';
import { LECTURE_2 } from './lecture2';
import { LECTURE_3 } from './lecture3';
import { LECTURE_4 } from './lecture4';
import { LECTURE_5 } from './lecture5';
import { LECTURE_6 } from './lecture6';

export const ALL_LECTURES: LectureDefinition[] = [
  LECTURE_1,
  LECTURE_2,
  LECTURE_3,
  LECTURE_4,
  LECTURE_5,
  LECTURE_6,
];

export function getLectureById(id?: string): LectureDefinition {
  return ALL_LECTURES.find((l) => l.id === id) ?? ALL_LECTURES[0];
}
