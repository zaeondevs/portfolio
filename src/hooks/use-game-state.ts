"use client";

import { useMemo, useState } from "react";

interface GameState {
  unlocked: Set<string>;
  score: number;
  unlock: (id: string, points?: number) => void;
  isUnlocked: (id: string) => boolean;
  progress: number;
}

/* Shared lightweight game progression state for interactive modules */
export function useGameState(totalTargets: number): GameState {
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set());
  const [score, setScore] = useState(0);

  const unlock = (id: string, points = 10) => {
    setUnlocked((current) => {
      if (current.has(id)) return current;
      const next = new Set(current);
      next.add(id);
      setScore((prev) => prev + points);
      return next;
    });
  };

  const isUnlocked = (id: string) => unlocked.has(id);

  const progress = useMemo(() => {
    if (totalTargets <= 0) return 0;
    return Math.min(100, Math.round((unlocked.size / totalTargets) * 100));
  }, [totalTargets, unlocked.size]);

  return { unlocked, score, unlock, isUnlocked, progress };
}
