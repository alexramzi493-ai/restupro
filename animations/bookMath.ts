/**
 * Pure scroll-driven 3D Menu Book mathematics for Section 05: Open the Book.
 *
 * Enforces the documented crispness rule (HOW-WE-MADE.md / PSEUDOCODE.md):
 * - Resting flat pages (t === 0 or t === 1) carry ZERO 3D depth (useFlat2D = true)
 *   so menu typography renders pixel-sharp without perspective softness.
 * - Only the top resting leaf of the right pile and the top turned leaf of the left
 *   pile are drawn when flat; buried flat leaves are hidden.
 * - Horizontal book centering snaps to whole integer pixels.
 */

export interface BookLeafTransform {
  leafIndex: number;
  /** Raw eased turn progress in [0, 1]; 0 = right pile, 1 = turned left pile */
  turnProgress: number;
  /** Degrees in [-180, 0] */
  rotateYDeg: number;
  /** Normalized arc lift sin(pi * t) in [0, 1] */
  lift: number;
  /** Subtle page bend / skew factor during active flip */
  bendDeg: number;
  /** Dynamic page darkening shadow opacity in [0, 0.35] */
  shadowOpacity: number;
  /** True when leaf is flat on either pile -> must strip 3D depth for crisp text */
  useFlat2D: boolean;
  /** True if leaf should be visible (turning leaf, top of right pile, or top of left pile) */
  isVisible: boolean;
  /** Stacking order so turning leaves pass cleanly over resting piles */
  zIndex: number;
}

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  if (min > max) return min;
  return Math.min(max, Math.max(min, value));
}

/** Cubic ease-in-out curve for tactile paper page turn. */
export function easePageTurn(t: number): number {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/**
 * Computes required outer scroll container height:
 * `sectionHeight = viewportHeight * (1 + totalLeaves * scrollFactorPerLeaf)`.
 */
export function calculateBookSectionHeight(
  viewportHeight: number,
  totalLeaves: number,
  scrollFactorPerLeaf = 0.8,
): number {
  if (!Number.isFinite(viewportHeight) || viewportHeight <= 0) return 0;
  if (!Number.isFinite(totalLeaves) || totalLeaves <= 0) return viewportHeight;
  const factor = Number.isFinite(scrollFactorPerLeaf) && scrollFactorPerLeaf > 0 ? scrollFactorPerLeaf : 0.8;
  return Math.round(viewportHeight * (1 + Math.floor(totalLeaves) * factor));
}

/**
 * Maps current `scrollY` to clamped book progress in `[0, totalLeaves]`.
 * Handles zero-span or invalid container heights safely.
 */
export function calculateBookScrollProgress(
  scrollY: number,
  sectionTop: number,
  sectionHeight: number,
  viewportHeight: number,
  totalLeaves: number,
): number {
  if (
    !Number.isFinite(scrollY) ||
    !Number.isFinite(sectionTop) ||
    !Number.isFinite(sectionHeight) ||
    !Number.isFinite(viewportHeight) ||
    !Number.isFinite(totalLeaves) ||
    totalLeaves <= 0
  ) {
    return 0;
  }
  const scrollableSpan = sectionHeight - viewportHeight;
  if (scrollableSpan <= 0) {
    return 0;
  }
  const normalized = clamp((scrollY - sectionTop) / scrollableSpan, 0, 1);
  return normalized * totalLeaves;
}

/**
 * Frame-rate-independent exponential smoothing matching the original `0.09` per-60fps-frame feel.
 */
export function stepBookProgress(
  current: number,
  target: number,
  dtMs: number,
  baseFactorAt60Fps = 0.09,
  snapEpsilon = 0.0005,
): { value: number; isSettled: boolean } {
  if (!Number.isFinite(current) || !Number.isFinite(target)) {
    return { value: 0, isSettled: true };
  }
  if (Math.abs(target - current) <= snapEpsilon) {
    return { value: target, isSettled: true };
  }
  const safeDt = clamp(dtMs, 0, 100);
  const alpha = 1 - Math.pow(1 - clamp(baseFactorAt60Fps, 0.01, 0.99), safeDt / 16.667);
  const next = current + (target - current) * alpha;
  if (Math.abs(target - next) <= snapEpsilon) {
    return { value: target, isSettled: true };
  }
  return { value: next, isSettled: false };
}

/**
 * Computes normalized eased turn progress `t ∈ [0, 1]` for leaf `leafIndex`.
 * Matches PSEUDOCODE.md: `t = ease(clamp((p - i - 0.1) / 0.8, 0, 1))`.
 */
export function calculateLeafTurnProgress(bookProgress: number, leafIndex: number): number {
  if (!Number.isFinite(bookProgress) || !Number.isFinite(leafIndex)) return 0;
  const raw = clamp((bookProgress - leafIndex - 0.1) / 0.8, 0, 1);
  if (raw <= 0) return 0;
  if (raw >= 1) return 1;
  return easePageTurn(raw);
}

/**
 * Computes complete 3D/2D transform and visibility flags for every leaf in the stack.
 */
export function calculateAllBookLeaves(
  bookProgress: number,
  totalLeaves: number,
): BookLeafTransform[] {
  if (!Number.isFinite(totalLeaves) || totalLeaves <= 0) return [];
  const count = Math.floor(totalLeaves);
  const clampedP = clamp(bookProgress, 0, count);

  const turns: number[] = [];
  for (let i = 0; i < count; i++) {
    turns.push(calculateLeafTurnProgress(clampedP, i));
  }

  // Determine top flat leaf of left pile (highest index with t === 1)
  // and top flat leaf of right pile (lowest index with t === 0).
  let topLeftFlatIndex = -1;
  let topRightFlatIndex = -1;

  for (let i = 0; i < count; i++) {
    if (turns[i] === 1) {
      topLeftFlatIndex = i;
    } else if (turns[i] === 0 && topRightFlatIndex === -1) {
      topRightFlatIndex = i;
    }
  }

  return turns.map((t, i) => {
    const isFlat = t === 0 || t === 1;
    const lift = isFlat ? 0 : Math.sin(Math.PI * t);
    const rotateYDeg = t === 0 ? 0 : t === 1 ? -180 : -180 * t;
    const bendDeg = isFlat ? 0 : lift * 4.5;
    const shadowOpacity = isFlat ? 0 : Number((lift * 0.32).toFixed(4));

    const isVisible = !isFlat || i === topLeftFlatIndex || i === topRightFlatIndex;

    let zIndex: number;
    if (!isFlat) {
      zIndex = count * 2 + (t < 0.5 ? count - i : i);
    } else if (t === 1) {
      zIndex = i + 1;
    } else {
      zIndex = count - i;
    }

    return {
      leafIndex: i,
      turnProgress: t,
      rotateYDeg: Object.is(rotateYDeg, -0) ? 0 : rotateYDeg,
      lift,
      bendDeg,
      shadowOpacity,
      useFlat2D: isFlat,
      isVisible,
      zIndex,
    };
  });
}

/**
 * Computes integer-snapped horizontal offset (`px`) to keep the closed cover centered
 * and smoothly slide the open 2-page spread into center as leaf 0 opens.
 */
export function calculateBookCenterOffsetPx(
  bookProgress: number,
  singlePageWidthPx: number,
): number {
  if (!Number.isFinite(singlePageWidthPx) || singlePageWidthPx <= 0) return 0;
  const openRatio = easePageTurn(clamp(bookProgress, 0, 1));
  const closedOffset = -singlePageWidthPx * 0.5;
  const rounded = Math.round(closedOffset * (1 - openRatio));
  return Object.is(rounded, -0) ? 0 : rounded;
}

/**
 * Resolves the exact `window.scrollY` position corresponding to a chapter spread index (`0..totalLeaves`).
 */
export function resolveChapterScrollTarget(
  chapterIndex: number,
  totalLeaves: number,
  sectionTop: number,
  sectionHeight: number,
  viewportHeight: number,
): number {
  if (
    !Number.isFinite(chapterIndex) ||
    !Number.isFinite(totalLeaves) ||
    totalLeaves <= 0 ||
    !Number.isFinite(sectionTop) ||
    !Number.isFinite(sectionHeight) ||
    !Number.isFinite(viewportHeight)
  ) {
    return 0;
  }
  const scrollableSpan = Math.max(0, sectionHeight - viewportHeight);
  const clampedChapter = clamp(chapterIndex, 0, totalLeaves);
  const ratio = clampedChapter / totalLeaves;
  return Math.round(sectionTop + ratio * scrollableSpan);
}

/** Resolves the active chapter index (`0..totalLeaves`) from current book progress. */
export function resolveActiveChapterIndex(bookProgress: number, totalLeaves: number): number {
  if (!Number.isFinite(totalLeaves) || totalLeaves <= 0) return 0;
  return Math.round(clamp(bookProgress, 0, totalLeaves));
}
