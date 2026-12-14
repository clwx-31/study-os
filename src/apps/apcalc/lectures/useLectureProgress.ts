import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'ap-calc-sem1-lectures-v1';

export interface LectureProgressState {
  /** lectureId -> array of completed scene IDs */
  watchedScenes: Record<string, string[]>;
  /** lectureId -> last scene index viewed */
  lastSceneIndex: Record<string, number>;
}

const DEFAULT_STATE: LectureProgressState = {
  watchedScenes: {},
  lastSceneIndex: {},
};

function loadState(): LectureProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<LectureProgressState>;
    return {
      watchedScenes: parsed.watchedScenes ?? {},
      lastSceneIndex: parsed.lastSceneIndex ?? {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useLectureProgress() {
  const [state, setState] = useState<LectureProgressState>(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const markSceneWatched = useCallback((lectureId: string, sceneId: string) => {
    setState((prev) => {
      const existing = prev.watchedScenes[lectureId] ?? [];
      if (existing.includes(sceneId)) return prev;
      return {
        ...prev,
        watchedScenes: {
          ...prev.watchedScenes,
          [lectureId]: [...existing, sceneId],
        },
      };
    });
  }, []);

  const setLastScene = useCallback((lectureId: string, idx: number) => {
    setState((prev) => ({
      ...prev,
      lastSceneIndex: {
        ...prev.lastSceneIndex,
        [lectureId]: idx,
      },
    }));
  }, []);

  return {
    lectureState: state,
    markSceneWatched,
    setLastScene,
  };
}
