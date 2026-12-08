'use client';

import { useEffect, useRef } from 'react';

export type AnimationFrameCallback = (dtMs: number, elapsedMs: number) => boolean | void;

/**
 * Managed `requestAnimationFrame` hook with automatic off-screen / idle pausing.
 *
 * - Runs ONLY while `enabled` is `true`.
 * - Callback may return `false` to signal it has settled and stop the loop cleanly
 *   until `enabled` or `wakeKey` changes.
 * - Clamps `dtMs` to `[0, 100]` to prevent large jumps after tab backgrounding.
 * - Stores callback in a ref so parent re-renders never tear down the rAF loop.
 */
export function useAnimationFrame(
  callback: AnimationFrameCallback,
  enabled: boolean,
  wakeKey?: number | string,
): void {
  const callbackRef = useRef<AnimationFrameCallback>(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      return;
    }

    let rafId: number | null = null;
    let lastTimestamp: number | null = null;
    let startTimestamp: number | null = null;
    let active = true;

    const tick = (timestamp: number) => {
      if (!active) return;

      if (startTimestamp === null) {
        startTimestamp = timestamp;
      }
      const rawDt = lastTimestamp === null ? 16.667 : timestamp - lastTimestamp;
      const dtMs = Math.min(100, Math.max(0, rawDt));
      lastTimestamp = timestamp;

      const shouldContinue = callbackRef.current(dtMs, timestamp - startTimestamp);
      if (active && shouldContinue !== false) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      active = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [enabled, wakeKey]);
}
