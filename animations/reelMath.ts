/**
 * Pure vertical-scroll-to-horizontal-track mathematics for Section 07:
 * Cocktail Reel (8 cards with velocity-based wobble and 0n / 08 progress).
 */

import { clamp } from '@/animations/bookMath';

export interface ReelLayoutMetrics {
  reelTop: number;
  reelHeight: number;
  viewportWidth: number;
  viewportHeight: number;
  trackWidth: number;
  holdPx: number;
}

export interface ReelFrameState {
  progress: number;
  targetX: number;
  currentX: number;
  wobbleDeg: number;
  activeIndex: number;
  activeLabel: string;
  isSettled: boolean;
}

/** Computes total pinned vertical scroll height needed to traverse `trackWidth` horizontally. */
export function calculateReelSectionHeight(
  trackWidth: number,
  viewportWidth: number,
  viewportHeight: number,
  holdPx = 160,
): number {
  if (!Number.isFinite(viewportHeight) || viewportHeight <= 0) return 0;
  const maxX = Math.max(
    0,
    (Number.isFinite(trackWidth) ? trackWidth : 0) -
      (Number.isFinite(viewportWidth) ? viewportWidth : 0),
  );
  const safeHold = Number.isFinite(holdPx) ? Math.max(0, holdPx) : 0;
  return Math.round(viewportHeight + maxX + safeHold * 2);
}

/**
 * Converts vertical `scrollY` into normalized horizontal reel progress in `[0, 1]`
 * honoring leading/trailing hold buffers.
 */
export function calculateReelProgress(
  scrollY: number,
  metrics: ReelLayoutMetrics,
): number {
  if (!Number.isFinite(scrollY)) return 0;
  const span = metrics.reelHeight - metrics.viewportHeight;
  const safeHold = Math.max(0, metrics.holdPx);
  const activeSpan = span - 2 * safeHold;

  if (!Number.isFinite(activeSpan) || activeSpan <= 0) {
    return 0;
  }

  return clamp((scrollY - metrics.reelTop - safeHold) / activeSpan, 0, 1);
}

/** Converts normalized progress `[0, 1]` into horizontal track `translateX` (`<= 0`). */
export function calculateReelTargetX(
  progress: number,
  trackWidth: number,
  viewportWidth: number,
): number {
  const maxX = Math.max(
    0,
    (Number.isFinite(trackWidth) ? trackWidth : 0) -
      (Number.isFinite(viewportWidth) ? viewportWidth : 0),
  );
  const target = -clamp(progress, 0, 1) * maxX;
  return Object.is(target, -0) ? 0 : target;
}

/**
 * Steps eased horizontal `currentX` toward `targetX` using frame-rate-independent lerp
 * and computes clamped scroll-velocity card wobble in degrees.
 */
export function stepReelFrame(
  currentX: number,
  targetX: number,
  progress: number,
  totalCards: number,
  dtMs: number,
  options?: {
    lerpFactorAt60Fps?: number;
    wobbleFactor?: number;
    maxWobbleDeg?: number;
    settleEpsilonPx?: number;
  },
): ReelFrameState {
  const safeCurrent = Number.isFinite(currentX) ? currentX : 0;
  const safeTarget = Number.isFinite(targetX) ? targetX : 0;
  const safeProgress = clamp(progress, 0, 1);
  const count = Number.isFinite(totalCards) && totalCards > 0 ? Math.floor(totalCards) : 1;

  const lerpBase = options?.lerpFactorAt60Fps ?? 0.1;
  const wobbleFactor = options?.wobbleFactor ?? 0.012;
  const maxWobble = options?.maxWobbleDeg ?? 5.5;
  const epsilon = options?.settleEpsilonPx ?? 0.15;

  const delta = safeTarget - safeCurrent;
  const isAlreadySettled = Math.abs(delta) <= epsilon;

  let nextX = safeTarget;
  let wobbleDeg = 0;

  if (!isAlreadySettled) {
    const safeDt = clamp(dtMs, 0, 100);
    const alpha = 1 - Math.pow(1 - clamp(lerpBase, 0.01, 0.99), safeDt / 16.667);
    nextX = safeCurrent + delta * alpha;
    if (Math.abs(safeTarget - nextX) <= epsilon) {
      nextX = safeTarget;
      wobbleDeg = 0;
    } else {
      wobbleDeg = clamp((safeTarget - nextX) * wobbleFactor, -maxWobble, maxWobble);
    }
  }

  const activeIndex = calculateReelActiveIndex(safeProgress, count);
  const activeLabel = `${String(activeIndex + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}`;

  return {
    progress: safeProgress,
    targetX: safeTarget,
    currentX: Object.is(nextX, -0) ? 0 : nextX,
    wobbleDeg: Object.is(wobbleDeg, -0) ? 0 : wobbleDeg,
    activeIndex,
    activeLabel,
    isSettled: nextX === safeTarget && wobbleDeg === 0,
  };
}

/** Maps normalized progress `[0, 1]` to zero-based card index `0 .. totalCards - 1`. */
export function calculateReelActiveIndex(progress: number, totalCards: number): number {
  if (!Number.isFinite(totalCards) || totalCards <= 0) return 0;
  const count = Math.floor(totalCards);
  return clamp(Math.round(clamp(progress, 0, 1) * (count - 1)), 0, count - 1);
}
