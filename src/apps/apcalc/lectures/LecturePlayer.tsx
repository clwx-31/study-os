import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  ListVideo,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Subtitles,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import {
  estimateBeatSeconds,
  estimateSceneSeconds,
  formatTimestamp,
  type LectureDefinition,
} from './types';
import { LectureVisualCanvas } from './LectureVisualCanvas';
import { MathBlock, MathText } from '../components/MathText';

interface LecturePlayerProps {
  lecture: LectureDefinition;
  watchedSceneIds: string[];
  initialSceneIndex?: number;
  onSceneWatched: (sceneId: string) => void;
  onSceneChange: (idx: number) => void;
}

const SPEEDS = [0.75, 1, 1.25, 1.5, 1.75, 2] as const;

function pickBestEnglishVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const english = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  if (english.length === 0) return voices[0] ?? null;
  const preferredNames = ['samantha', 'ava', 'allison', 'alex', 'daniel', 'siri', 'google us english', 'natural'];
  for (const pref of preferredNames) {
    const match = english.find((v) => v.name.toLowerCase().includes(pref));
    if (match) return match;
  }
  return english[0];
}

export const LecturePlayer: React.FC<LecturePlayerProps> = ({
  lecture,
  watchedSceneIds,
  initialSceneIndex = 0,
  onSceneWatched,
  onSceneChange,
}) => {
  const [sceneIdx, setSceneIdx] = useState<number>(
    Math.min(initialSceneIndex, Math.max(0, lecture.scenes.length - 1)),
  );
  const [beatIdx, setBeatIdx] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(false);
  const [showCaptions, setShowCaptions] = useState<boolean>(true);
  const [speed, setSpeed] = useState<number>(1);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>('');
  const [sideTab, setSideTab] = useState<'chapters' | 'transcript'>('chapters');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [checkpointPick, setCheckpointPick] = useState<number | null>(null);
  const [checkpointShowSol, setCheckpointShowSol] = useState<boolean>(false);
  const [beatElapsed, setBeatElapsed] = useState<number>(0);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const speechTokenRef = useRef<number>(0);

  // Reset when switching lectures
  useEffect(() => {
    cancelSpeech();
    const safeIdx = Math.min(initialSceneIndex, Math.max(0, lecture.scenes.length - 1));
    setSceneIdx(safeIdx);
    setBeatIdx(0);
    setPlaying(false);
    setCheckpointPick(null);
    setCheckpointShowSol(false);
    setBeatElapsed(0);
  }, [lecture.id]);

  // Load browser TTS voices
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const load = () => {
      const list = window.speechSynthesis.getVoices();
      const eng = list.filter((v) => v.lang.toLowerCase().startsWith('en'));
      setVoices(eng.length > 0 ? eng : list);
      if (!selectedVoiceURI && list.length > 0) {
        const best = pickBestEnglishVoice(list);
        if (best) setSelectedVoiceURI(best.voiceURI);
      }
    };
    load();
    window.speechSynthesis.onvoiceschanged = load;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, [selectedVoiceURI]);

  // Compute timeline start timestamps for each scene and total lecture duration
  const timeline = useMemo(() => {
    let cursor = 0;
    const sceneStarts: number[] = [];
    const sceneDurations: number[] = [];
    for (const s of lecture.scenes) {
      sceneStarts.push(cursor);
      const dur = estimateSceneSeconds(s);
      sceneDurations.push(dur);
      cursor += dur;
    }
    return { sceneStarts, sceneDurations, totalSec: Math.max(1, cursor) };
  }, [lecture]);

  const currentScene = lecture.scenes[sceneIdx] ?? lecture.scenes[0];
  const currentBeat = currentScene.beats[beatIdx] ?? currentScene.beats[0];
  const currentBeatDur = estimateBeatSeconds(currentBeat);

  // Compute exact current playback timestamp
  const currentTimeSec = useMemo(() => {
    let t = timeline.sceneStarts[sceneIdx] ?? 0;
    for (let i = 0; i < beatIdx; i++) {
      t += estimateBeatSeconds(currentScene.beats[i]);
    }
    return Math.min(timeline.totalSec, t + Math.min(beatElapsed, currentBeatDur));
  }, [timeline, sceneIdx, beatIdx, currentScene, beatElapsed, currentBeatDur]);

  const cancelSpeech = () => {
    speechTokenRef.current += 1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  };

  // Cleanup speech on unmount
  useEffect(() => {
    return () => cancelSpeech();
  }, []);

  const advanceBeat = useCallback(() => {
    setBeatElapsed(0);
    if (beatIdx < currentScene.beats.length - 1) {
      setBeatIdx((b) => b + 1);
    } else {
      onSceneWatched(currentScene.id);
      if (sceneIdx < lecture.scenes.length - 1) {
        const nextIdx = sceneIdx + 1;
        setSceneIdx(nextIdx);
        setBeatIdx(0);
        setCheckpointPick(null);
        setCheckpointShowSol(false);
        onSceneChange(nextIdx);
      } else {
        setPlaying(false);
      }
    }
  }, [beatIdx, currentScene, sceneIdx, lecture.scenes.length, onSceneWatched, onSceneChange]);

  const prevBeat = useCallback(() => {
    cancelSpeech();
    setBeatElapsed(0);
    if (beatIdx > 0) {
      setBeatIdx((b) => b - 1);
    } else if (sceneIdx > 0) {
      const prevIdx = sceneIdx - 1;
      setSceneIdx(prevIdx);
      setBeatIdx(0);
      setCheckpointPick(null);
      setCheckpointShowSol(false);
      onSceneChange(prevIdx);
    }
  }, [beatIdx, sceneIdx, onSceneChange]);

  const jumpToScene = (idx: number, bIdx = 0) => {
    cancelSpeech();
    setSceneIdx(idx);
    setBeatIdx(bIdx);
    setBeatElapsed(0);
    setCheckpointPick(null);
    setCheckpointShowSol(false);
    onSceneChange(idx);
  };

  // Drive playback: Speech Synthesis when unmuted, or smooth timer when muted / unsupported
  useEffect(() => {
    cancelSpeech();
    setBeatElapsed(0);
    if (!playing) return;

    const myToken = speechTokenRef.current;
    const targetDurationMs = Math.max(2500, (currentBeatDur * 1000) / speed);

    // Smooth visual progress clock inside the current beat
    const tickInterval = window.setInterval(() => {
      setBeatElapsed((prev) => Math.min(currentBeatDur, prev + 0.25 * speed));
    }, 250);

    const canSpeak =
      !muted && typeof window !== 'undefined' && 'speechSynthesis' in window;

    let fallbackTimer: number | null = null;

    if (canSpeak) {
      const utter = new SpeechSynthesisUtterance(currentBeat.narration);
      utter.rate = speed;
      const pickedVoice = voices.find((v) => v.voiceURI === selectedVoiceURI);
      if (pickedVoice) utter.voice = pickedVoice;

      utter.onend = () => {
        if (speechTokenRef.current !== myToken) return;
        fallbackTimer = window.setTimeout(() => {
          if (speechTokenRef.current === myToken) advanceBeat();
        }, 550);
      };
      utter.onerror = () => {
        if (speechTokenRef.current !== myToken) return;
        // Fallback to timed advance if browser blocks speech synthesis
        fallbackTimer = window.setTimeout(() => {
          if (speechTokenRef.current === myToken) advanceBeat();
        }, targetDurationMs);
      };

      try {
        window.speechSynthesis.speak(utter);
      } catch {
        fallbackTimer = window.setTimeout(() => {
          if (speechTokenRef.current === myToken) advanceBeat();
        }, targetDurationMs);
      }
    } else {
      fallbackTimer = window.setTimeout(() => {
        if (speechTokenRef.current === myToken) advanceBeat();
      }, targetDurationMs);
    }

    return () => {
      window.clearInterval(tickInterval);
      if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
    };
  }, [playing, muted, speed, sceneIdx, beatIdx, selectedVoiceURI, currentBeat, currentBeatDur, voices, advanceBeat]);

  // Keyboard shortcuts (Space, Left, Right, M, C)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'SELECT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setPlaying((p) => !p);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        cancelSpeech();
        advanceBeat();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevBeat();
      } else if (e.key.toLowerCase() === 'm') {
        setMuted((m) => !m);
      } else if (e.key.toLowerCase() === 'c') {
        setShowCaptions((c) => !c);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [advanceBeat, prevBeat]);

  // Fullscreen sync
  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const toggleFullscreen = () => {
    if (!stageRef.current) return;
    if (!document.fullscreenElement) {
      stageRef.current.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  // Scrubber click handler: jump straight to exact scene & beat matching fraction
  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const targetSec = frac * timeline.totalSec;
    for (let s = 0; s < lecture.scenes.length; s++) {
      const start = timeline.sceneStarts[s];
      const dur = timeline.sceneDurations[s];
      if (targetSec <= start + dur || s === lecture.scenes.length - 1) {
        let local = targetSec - start;
        let b = 0;
        for (let i = 0; i < lecture.scenes[s].beats.length; i++) {
          const bd = estimateBeatSeconds(lecture.scenes[s].beats[i]);
          if (local <= bd || i === lecture.scenes[s].beats.length - 1) {
            b = i;
            break;
          }
          local -= bd;
        }
        jumpToScene(s, b);
        break;
      }
    }
  };

  const progressPct = Math.min(100, (currentTimeSec / timeline.totalSec) * 100);

  return (
    <div className="space-y-5">
      {/* CINEMA 16:9 STAGE + CONTROLS */}
      <div
        ref={stageRef}
        className="overflow-hidden rounded-3xl border border-slate-200/90 bg-[#07090f] text-slate-100 shadow-lg dark:border-white/[0.10]"
      >
        {/* Top Stage Overlay Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] bg-white/[0.02] px-5 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-blue-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-blue-300 ring-1 ring-blue-400/25">
              {currentScene.tag}
            </span>
            <span className="text-xs font-semibold text-white">
              Ch. {sceneIdx + 1}/{lecture.scenes.length}: {currentScene.title}
            </span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
            {currentBeat.callout && (
              <span className="hidden rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300 ring-1 ring-amber-400/25 sm:inline">
                {currentBeat.callout}
              </span>
            )}
            <span>
              Beat {beatIdx + 1}/{currentScene.beats.length}
            </span>
          </div>
        </div>

        {/* Main Presentation Canvas */}
        <div className="relative grid min-h-[380px] gap-5 p-5 sm:p-7 lg:grid-cols-12 lg:items-center">
          {/* Left / Equations & Key Takeaways (7 cols) */}
          <div className="space-y-4 lg:col-span-7">
            <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {currentScene.headline}
            </h2>

            {/* Progressive KaTeX Equations */}
            <div className="space-y-2.5">
              {currentScene.equations.map((eq, eqIdx) => {
                const visible = beatIdx >= eq.revealAtBeat;
                const highlighted = currentBeat.highlightEq === eqIdx;
                if (!visible) return null;
                return (
                  <div
                    key={eqIdx}
                    className={`rounded-2xl border px-4 py-2.5 transition-all duration-500 ${
                      highlighted
                        ? 'border-blue-400/60 bg-blue-500/[0.12] shadow-[0_0_24px_rgba(59,130,246,0.16)]'
                        : 'border-white/[0.09] bg-white/[0.03]'
                    }`}
                  >
                    {eq.label && (
                      <div className="mb-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-300/90">
                        {eq.label}
                      </div>
                    )}
                    <div className="text-sm text-white sm:text-base">
                      <MathBlock math={eq.latex} />
                    </div>
                  </div>
                );
              })}
            </div>

            {currentScene.keyPoints && currentScene.keyPoints.length > 0 && (
              <ul className="space-y-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {currentScene.keyPoints.map((kp, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                    <span>{kp}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Optional Pause-and-Check Quiz at End of Scene */}
            {currentScene.checkpoint && beatIdx === currentScene.beats.length - 1 && (
              <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/[0.08] p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                    Quick Video Checkpoint
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPlaying(false);
                      setCheckpointShowSol((s) => !s);
                    }}
                    className="cursor-pointer rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
                  >
                    {checkpointShowSol || checkpointPick !== null ? 'Solution Shown' : 'Show Solution'}
                  </button>
                </div>
                <div className="mt-1 text-xs font-medium text-white sm:text-sm">
                  <MathText text={currentScene.checkpoint.question} />
                </div>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {currentScene.checkpoint.choices.map((ch, cIdx) => {
                    const picked = checkpointPick === cIdx;
                    const isRight = cIdx === currentScene.checkpoint?.correctIndex;
                    let cls = 'border-white/15 bg-white/[0.04] hover:border-white/35 text-slate-100';
                    if (checkpointPick !== null) {
                      if (isRight) cls = 'border-emerald-400 bg-emerald-500/25 text-white';
                      else if (picked) cls = 'border-rose-400 bg-rose-500/25 text-white';
                      else cls = 'border-white/10 opacity-45';
                    }
                    return (
                      <button
                        key={cIdx}
                        type="button"
                        onClick={() => {
                          setPlaying(false);
                          setCheckpointPick(cIdx);
                        }}
                        className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs transition ${cls}`}
                      >
                        <span className="font-mono font-bold">
                          {String.fromCharCode(65 + cIdx)}.
                        </span>
                        <MathText text={ch} />
                      </button>
                    );
                  })}
                </div>
                {(checkpointPick !== null || checkpointShowSol) && (
                  <div className="mt-2.5 space-y-1 rounded-xl border border-white/10 bg-black/30 p-3 text-xs leading-relaxed text-slate-200">
                    <div className="flex items-start gap-2">
                      {checkpointPick === null ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      ) : checkpointPick === currentScene.checkpoint.correctIndex ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      ) : (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                      )}
                      <div>
                        <div className="font-semibold text-emerald-300">
                          Correct Answer ({String.fromCharCode(65 + currentScene.checkpoint.correctIndex)}):{' '}
                          <MathText text={currentScene.checkpoint.choices[currentScene.checkpoint.correctIndex]} />
                        </div>
                        <div className="mt-1">
                          <MathText text={currentScene.checkpoint.explanation} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right / Animated 3Blue1Brown-Style SVG Visual (5 cols) */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0b101d] p-2">
              <div className="aspect-[5/3] w-full">
                <LectureVisualCanvas
                  kind={currentScene.visual}
                  beatIndex={beatIdx}
                  totalBeats={currentScene.beats.length}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Live Closed Caption Banner */}
        {showCaptions && (
          <div className="border-t border-white/[0.06] bg-black/55 px-5 py-3 text-center text-xs leading-relaxed text-slate-100 sm:text-sm">
            <MathText text={currentBeat.caption} />
          </div>
        )}

        {/* Video Scrubber + Transport Controls */}
        <div className="space-y-3 border-t border-white/[0.08] bg-[#0a0d16] px-4 py-3.5 sm:px-5">
          {/* Interactive Chapter-Ticked Scrubber */}
          <div className="space-y-1">
            <div
              role="slider"
              aria-label="Video timeline"
              aria-valuemin={0}
              aria-valuemax={timeline.totalSec}
              aria-valuenow={Math.round(currentTimeSec)}
              tabIndex={0}
              onClick={handleScrub}
              className="group relative h-2.5 w-full cursor-pointer rounded-full bg-white/[0.12]"
            >
              <div
                className="h-full rounded-full bg-blue-500 transition-[width] duration-200"
                style={{ width: `${progressPct}%` }}
              />
              {/* Chapter tick marks */}
              {timeline.sceneStarts.slice(1).map((st, idx) => (
                <div
                  key={idx}
                  title={`Ch. ${idx + 2}: ${lecture.scenes[idx + 1]?.title} (${formatTimestamp(st)})`}
                  className="absolute top-0 h-full w-0.5 bg-[#0a0d16]"
                  style={{ left: `${(st / timeline.totalSec) * 100}%` }}
                />
              ))}
            </div>
            <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
              <span>
                {formatTimestamp(currentTimeSec)} / {formatTimestamp(timeline.totalSec)}
              </span>
              <span className="hidden sm:inline">
                Space Play/Pause • ←/→ Step Beat • M Mute • C Captions
              </span>
            </div>
          </div>

          {/* Controls Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-slate-200"
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {playing ? 'Pause' : 'Play Lecture'}
              </button>

              <button
                type="button"
                onClick={prevBeat}
                title="Previous beat (←)"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-200 hover:bg-white/[0.1]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  cancelSpeech();
                  advanceBeat();
                }}
                title="Next beat (→)"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-200 hover:bg-white/[0.1]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => jumpToScene(0, 0)}
                title="Restart lecture"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-300 hover:bg-white/[0.1]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {/* Mute */}
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                title={muted ? 'Unmute narration (M)' : 'Mute narration (M)'}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                  muted
                    ? 'border-amber-400/40 bg-amber-500/15 text-amber-200'
                    : 'border-white/15 bg-white/[0.04] text-slate-200 hover:bg-white/[0.1]'
                }`}
              >
                {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                <span className="hidden sm:inline">{muted ? 'Silent Auto' : 'Voice On'}</span>
              </button>

              {/* Captions */}
              <button
                type="button"
                onClick={() => setShowCaptions((c) => !c)}
                title="Toggle closed captions (C)"
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                  showCaptions
                    ? 'border-blue-400/40 bg-blue-500/15 text-blue-200'
                    : 'border-white/15 bg-white/[0.04] text-slate-400'
                }`}
              >
                <Subtitles className="h-3.5 w-3.5" />
                CC
              </button>

              {/* Speed */}
              <select
                aria-label="Playback speed"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="cursor-pointer rounded-full border border-white/15 bg-[#121725] px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-100 focus:outline-none"
              >
                {SPEEDS.map((sp) => (
                  <option key={sp} value={sp}>
                    {sp}x
                  </option>
                ))}
              </select>

              {/* Voice selector if available */}
              {voices.length > 0 && !muted && (
                <select
                  aria-label="Narrator voice"
                  value={selectedVoiceURI}
                  onChange={(e) => setSelectedVoiceURI(e.target.value)}
                  className="hidden max-w-[140px] cursor-pointer truncate rounded-full border border-white/15 bg-[#121725] px-2.5 py-1 text-[11px] text-slate-200 focus:outline-none md:inline-block"
                >
                  {voices.slice(0, 15).map((v) => (
                    <option key={v.voiceURI} value={v.voiceURI}>
                      {v.name}
                    </option>
                  ))}
                </select>
              )}

              {/* Fullscreen */}
              <button
                type="button"
                onClick={toggleFullscreen}
                title="Toggle fullscreen"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-200 hover:bg-white/[0.1]"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-3.5 w-3.5" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* BELOW STAGE: CHAPTERS & SYNCED TRANSCRIPT */}
      <div className="rounded-3xl border border-slate-200/90 bg-white/90 p-5 dark:border-white/[0.08] dark:bg-[#0d1017]/90">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-3 dark:border-white/[0.07]">
          <div className="inline-flex rounded-xl border border-slate-200/80 bg-slate-100/80 p-0.5 dark:border-white/[0.08] dark:bg-white/[0.04]">
            <button
              type="button"
              onClick={() => setSideTab('chapters')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition ${
                sideTab === 'chapters'
                  ? 'bg-white text-slate-950 shadow-2xs dark:bg-white dark:text-slate-950'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <ListVideo className="h-3.5 w-3.5" />
              Chapters ({lecture.scenes.length})
            </button>
            <button
              type="button"
              onClick={() => setSideTab('transcript')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition ${
                sideTab === 'transcript'
                  ? 'bg-white text-slate-950 shadow-2xs dark:bg-white dark:text-slate-950'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              Synced Transcript
            </button>
          </div>

          <span className="font-mono text-[11px] text-slate-400">
            {watchedSceneIds.length}/{lecture.scenes.length} chapters completed
          </span>
        </div>

        {sideTab === 'chapters' && (
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {lecture.scenes.map((sc, idx) => {
              const active = idx === sceneIdx;
              const watched = watchedSceneIds.includes(sc.id);
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => jumpToScene(idx, 0)}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition ${
                    active
                      ? 'border-blue-500/60 bg-blue-500/[0.08] text-slate-950 dark:text-white'
                      : 'border-slate-200/70 bg-slate-50/50 text-slate-700 hover:border-slate-300 dark:border-white/[0.07] dark:bg-white/[0.02] dark:text-slate-300 dark:hover:border-white/[0.15]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="font-mono text-[11px] font-bold text-blue-600 dark:text-blue-400">
                      {formatTimestamp(timeline.sceneStarts[idx])}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold">{sc.title}</div>
                      <div className="font-mono text-[10px] text-slate-400">
                        {sc.tag} • {formatTimestamp(timeline.sceneDurations[idx])}
                      </div>
                    </div>
                  </div>
                  {watched && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />}
                </button>
              );
            })}
          </div>
        )}

        {sideTab === 'transcript' && (
          <div className="mt-4 max-h-80 space-y-2.5 overflow-y-auto pr-1">
            {currentScene.beats.map((b, idx) => {
              const active = idx === beatIdx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => jumpToScene(sceneIdx, idx)}
                  className={`block w-full cursor-pointer rounded-2xl border p-3.5 text-left text-xs leading-relaxed transition sm:text-sm ${
                    active
                      ? 'border-blue-500/50 bg-blue-500/[0.08] text-slate-950 dark:text-white'
                      : 'border-slate-200/70 bg-slate-50/40 text-slate-600 hover:border-slate-300 dark:border-white/[0.06] dark:bg-white/[0.02] dark:text-slate-400'
                  }`}
                >
                  <div className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    Beat {idx + 1} {active ? '• Speaking now' : ''}
                  </div>
                  <p>{b.narration}</p>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
