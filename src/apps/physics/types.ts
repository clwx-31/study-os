import type { StepVisualKind } from './components/StepVisuals';

export type IBTopicId = 'A.1' | 'A.2' | 'A.3' | 'D.1';

export type StepPhase =
  | 'Principle'
  | 'Substitution'
  | 'Graph Area'
  | 'Evaluation'
  | 'Result'
  | 'Concept'
  | 'Diagram';

export type StepDiagramType =
  | 'fbd-p3'
  | 'fbd-p6'
  | 'fbd-p9'
  | 'sketch-p2'
  | 'sketch-p7'
  | 'sketch-p9';

export interface WalkthroughStep {
  id: string;
  phase: StepPhase;
  title: string;
  explanation: string;
  formula?: string;
  equations?: string[];
  visual?: StepVisualKind;
  diagramType?: StepDiagramType;
  note?: string;
}

export interface ProblemPart {
  id: string;
  label: string;
  prompt: string;
  extensionBadge?: string;
  steps: WalkthroughStep[];
  finalAnswer: string;
}

export interface QuizSolutionStep {
  label: string;
  content: string;
  equation?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  steps?: QuizSolutionStep[];
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  equation?: string;
}

export interface ProblemData {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  worksheetTag: string;
  ibTopics: IBTopicId[];
  ibAlignmentSummary: string;
  extensionBadge?: string;
  classNote?: string;
  calculusPreview: string;
  statement: string;
  givenSummary: string[];
  dataTable?: {
    headers: string[];
    rows: string[][];
  };
  parts: ProblemPart[];
  rollingExtensionParts?: ProblemPart[];
  quiz: QuizQuestion[];
  flashcards: Flashcard[];
}

export interface ProgressState {
  completedProblems: number[];
  revealedSteps: Record<string, number>; // key: `${problemId}-${mode}-${partId}` -> count revealed
  quizAnswers: Record<string, number>; // key: `${problemId}-${questionId}` -> selected option index
  masteredFlashcards: string[];
  masteredReinforcement?: string[]; // e.g. ['1A', '1B', ...]
  setupAnswers?: Record<string, number>; // legacy MCQ storage
  setupResults?: Record<string, 'correct' | 'missed'>; // key: 'S001'..'S200' -> mastery status
  cookedStats?: {
    bestScore: number;
    lastScore: number;
    attempts: number;
  };
}
