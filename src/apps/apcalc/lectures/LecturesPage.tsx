import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Film, PlayCircle } from 'lucide-react';
import type { RouteId } from '../types/study';
import { ALL_LECTURES } from './index';
import { estimateLectureSeconds, formatTimestamp } from './types';
import { useLectureProgress } from './useLectureProgress';
import { LecturePlayer } from './LecturePlayer';

interface LecturesPageProps {
  initialLectureId?: string;
  onNavigate: (route: RouteId) => void;
}

export const LecturesPage: React.FC<LecturesPageProps> = ({
  initialLectureId,
  onNavigate,
}) => {
  const [selectedId, setSelectedId] = useState<string>(
    initialLectureId && ALL_LECTURES.some((l) => l.id === initialLectureId)
      ? initialLectureId
      : ALL_LECTURES[0].id,
  );

  useEffect(() => {
    if (initialLectureId && ALL_LECTURES.some((l) => l.id === initialLectureId)) {
      setSelectedId(initialLectureId);
    }
  }, [initialLectureId]);

  const { lectureState, markSceneWatched, setLastScene } = useLectureProgress();
  const activeLecture = ALL_LECTURES.find((l) => l.id === selectedId) ?? ALL_LECTURES[0];
  const activeWatched = lectureState.watchedScenes[activeLecture.id] ?? [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-3 py-0.5 font-mono text-[11px] font-semibold text-blue-700 ring-1 ring-blue-500/20 dark:text-blue-300">
          <Film className="h-3.5 w-3.5" />
          VIDEO LECTURE SERIES • 6 FULL LESSONS (15–20 MIN EACH)
        </span>
        <h1 className="text-2xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-3xl dark:text-white">
          AP Calculus AB — Narrated Concept Videos
        </h1>
        <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-400">
          Five deep unit walkthroughs covering every concept, formula, and Review Packet problem
          plus a 6th cumulative Final Review video—with animated SVG visuals, progressive KaTeX
          equations, voice narration, closed captions, and synced transcripts.
        </p>
      </header>

      {/* 6-Video Selector Strip */}
      <section className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {ALL_LECTURES.map((lec) => {
          const active = lec.id === activeLecture.id;
          const durSec = estimateLectureSeconds(lec);
          const watched = lectureState.watchedScenes[lec.id] ?? [];
          const done = watched.length >= lec.scenes.length && lec.scenes.length > 0;
          return (
            <button
              key={lec.id}
              type="button"
              onClick={() => setSelectedId(lec.id)}
              className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-3.5 text-left transition ${
                active
                  ? 'border-slate-950 bg-slate-950 text-white shadow-xs dark:border-white dark:bg-white dark:text-slate-950'
                  : 'border-slate-200/80 bg-white/85 text-slate-900 hover:border-slate-300 dark:border-white/[0.08] dark:bg-[#0d1017]/85 dark:text-slate-100 dark:hover:border-white/[0.18]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase ${
                    active ? 'opacity-75' : 'text-blue-600 dark:text-blue-400'
                  }`}
                >
                  <PlayCircle className="h-3.5 w-3.5" />
                  Video 0{lec.number} • {lec.shortLabel}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] opacity-80">
                  {done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                  <Clock className="h-3 w-3" />
                  {formatTimestamp(durSec)}
                </span>
              </div>
              <div className="mt-1.5 line-clamp-1 text-xs font-semibold">
                {lec.title.replace(/^Unit \d+: |^Lecture 6: /, '')}
              </div>
              <div className="mt-1 font-mono text-[10px] opacity-65">
                {watched.length}/{lec.scenes.length} chapters watched
              </div>
            </button>
          );
        })}
      </section>

      {/* Active Lecture Info + Quick Practice Action */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/85 px-5 py-3.5 dark:border-white/[0.08] dark:bg-[#0d1017]/85">
        <div>
          <div className="text-sm font-semibold text-slate-950 dark:text-white">
            {activeLecture.title}
          </div>
          <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
            {activeLecture.sourceCoverage}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {activeLecture.number < 6 ? (
            <button
              type="button"
              onClick={() => onNavigate(activeLecture.relatedModules[0])}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-slate-950 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
            >
              Practice This Unit (156 Qs)
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('final-exam')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-slate-950 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
            >
              Take 30–45m Semester Exam
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Interactive Video Player */}
      <LecturePlayer
        lecture={activeLecture}
        watchedSceneIds={activeWatched}
        initialSceneIndex={lectureState.lastSceneIndex[activeLecture.id] ?? 0}
        onSceneWatched={(scId) => markSceneWatched(activeLecture.id, scId)}
        onSceneChange={(idx) => setLastScene(activeLecture.id, idx)}
      />
    </div>
  );
};
