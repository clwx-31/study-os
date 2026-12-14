import type { ModuleId } from '../types/study';

export type LectureVisualKind =
  | 'title-wave'
  | 'secant-tangent'
  | 'limit-discontinuities'
  | 'algebraic-cancel'
  | 'infinity-asymptotes'
  | 'derivative-slope'
  | 'chain-layers'
  | 'implicit-curve'
  | 'particle-motion'
  | 'shadow-triangles'
  | 'ships-pythagoras'
  | 'triple-sign-chart'
  | 'mvt-parallel'
  | 'box-optimization'
  | 'poster-margins'
  | 'riemann-refinement'
  | 'signed-area'
  | 'ftc-accumulation'
  | 'final-roadmap';

export type SceneTag =
  | 'OVERVIEW'
  | 'INTUITION'
  | 'CORE RULE'
  | 'WORKED EXAMPLE'
  | 'VISUAL LAB'
  | 'AP TRAP'
  | 'EXAM PLAYBOOK';

export interface LectureBeat {
  /** Spoken voiceover script (plain English, natural pronunciation for TTS) */
  narration: string;
  /** Concise on-screen closed caption (supports KaTeX $...$) */
  caption: string;
  /** Optional index of equation to highlight during this beat */
  highlightEq?: number;
  /** Optional concise takeaway pill shown on stage */
  callout?: string;
}

export interface LectureCheckpoint {
  question: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
}

export interface LectureScene {
  id: string;
  title: string;
  tag: SceneTag;
  headline: string;
  visual: LectureVisualKind;
  /** LaTeX display equations (without $$) revealed progressively */
  equations: {
    latex: string;
    label?: string;
    revealAtBeat: number;
  }[];
  /** Key bullet points displayed alongside visual */
  keyPoints?: string[];
  beats: LectureBeat[];
  checkpoint?: LectureCheckpoint;
}

export interface LectureDefinition {
  id: string;
  number: number;
  shortLabel: string;
  title: string;
  subtitle: string;
  sourceCoverage: string;
  relatedModules: ModuleId[];
  accent: 'blue' | 'indigo' | 'violet' | 'emerald' | 'amber' | 'cyan';
  scenes: LectureScene[];
}

/** Estimates realistic spoken duration in seconds for a single beat (~156 wpm + 1.2s visual pause) */
export function estimateBeatSeconds(beat: LectureBeat): number {
  const words = beat.narration.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(5, Math.round((words / 156) * 60 + 1.2));
}

export function estimateSceneSeconds(scene: LectureScene): number {
  return scene.beats.reduce((sum, b) => sum + estimateBeatSeconds(b), 0);
}

export function estimateLectureSeconds(lecture: LectureDefinition): number {
  return lecture.scenes.reduce((sum, s) => sum + estimateSceneSeconds(s), 0);
}

export function formatTimestamp(totalSec: number): string {
  const sec = Math.max(0, Math.floor(totalSec));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
