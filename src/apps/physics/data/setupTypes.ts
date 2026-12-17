import type { IBTopicId } from '../types';

export type SetupDifficulty = 'Easy' | 'Medium' | 'Hard';

export type SetupInteractionKind =
  | 'fill-blank'
  | 'sign-toggle'
  | 'equation-builder'
  | 'stage-order'
  | 'mcq';

interface SetupQuestionBase {
  id: string; // 'S001'..'S200'
  round: 1 | 2;
  parentId: number; // 1..10
  parentTitle: string;
  ibTopics: IBTopicId[];
  difficulty: SetupDifficulty;
  skillTag: string;
  /** Full, completely self-contained exam problem statement (all givens included). */
  prompt: string;
  /** Clear task instruction (no scratch paper / calculator needed). */
  question: string;
  hint: string;
  /** Complete general symbolic formula shown after checking (raw KaTeX, no $ delimiters). */
  formulaUsed: string;
  explanation: string;
  trapNote: string;
}

export interface McqSetupQuestion extends SetupQuestionBase {
  kind: 'mcq';
  /** 4 RichMathText / LaTeX setup options (reserved strictly for Hard questions). */
  options: string[];
  correctIndex: number;
}

export interface FillBlankSlot {
  label: string;
  /** Compact KaTeX choices (raw KaTeX without $ delimiters). */
  choices: string[];
  correctIndex: number;
}

export interface FillBlankSetupQuestion extends SetupQuestionBase {
  kind: 'fill-blank';
  /**
   * Raw KaTeX segments interleaved with blanks.
   * Must have length === blanks.length + 1.
   * Rendered as: segments[0] [blank 0] segments[1] ([blank 1] segments[2])
   */
  segments: string[];
  blanks: FillBlankSlot[];
}

export interface ToggleSlot {
  label: string;
  /** 2 or 3 raw KaTeX values the student toggles between (no $ delimiters). */
  choices: string[];
  correctIndex: number;
}

export interface SignToggleSetupQuestion extends SetupQuestionBase {
  kind: 'sign-toggle';
  /**
   * Raw KaTeX segments interleaved with live toggle switches.
   * Must have length === toggles.length + 1.
   */
  segments: string[];
  toggles: ToggleSlot[];
}

export interface EquationBuilderSetupQuestion extends SetupQuestionBase {
  kind: 'equation-builder';
  /** Raw KaTeX tile bank (includes needed tiles + 2–3 distractor tiles). */
  tiles: string[];
  /** Number of tiles in the target equation (usually 3–5). */
  slotCount: number;
  /**
   * One or more valid ordered index arrays into `tiles` (supports LHS = RHS symmetry).
   * Example: [[0, 1, 2], [2, 1, 0]]
   */
  validSequences: number[][];
}

export interface StageOrderSetupQuestion extends SetupQuestionBase {
  kind: 'stage-order';
  /** 4–5 RichMathText strategy/stage cards (includes 1–2 trap cards to leave out). */
  cards: string[];
  /** Exact ordered indices into `cards` representing the required multi-stage solution plan. */
  correctOrder: number[];
}

export type SetupQuestion =
  | McqSetupQuestion
  | FillBlankSetupQuestion
  | SignToggleSetupQuestion
  | EquationBuilderSetupQuestion
  | StageOrderSetupQuestion;
