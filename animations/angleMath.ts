/**
 * Pure circular rotation and pointer-drag mathematics for Section 01:
 * Hero Rotating Food Table (8-dish arrangement at 45° intervals).
 *
 * Framework-independent and DOM-free.
 */

export interface Point2D {
  x: number;
  y: number;
}

export interface CircularDishPosition {
  index: number;
  angleDeg: number;
  x: number;
  y: number;
}

export interface SnapResult {
  dishIndex: number;
  targetAngleDeg: number;
}

/** Normalizes any finite angle in degrees into [0, 360). Returns 0 for NaN/Infinity. */
export function normalizeAngle(angleDeg: number): number {
  if (!Number.isFinite(angleDeg)) return 0;
  const mod = angleDeg % 360;
  const normalized = mod < 0 ? mod + 360 : mod;
  return Object.is(normalized, -0) ? 0 : normalized;
}

/** Computes the signed shortest angular delta from `fromDeg` to `toDeg` in (-180, 180]. */
export function shortestAngleDelta(fromDeg: number, toDeg: number): number {
  if (!Number.isFinite(fromDeg) || !Number.isFinite(toDeg)) return 0;
  const diff = normalizeAngle(toDeg - fromDeg);
  return diff > 180 ? diff - 360 : diff;
}

/** Wraps an integer index safely into [0, count - 1]. Returns 0 if count <= 0. */
export function wrapDishIndex(index: number, count: number): number {
  if (!Number.isFinite(index) || !Number.isFinite(count) || count <= 0) {
    return 0;
  }
  const safeCount = Math.floor(count);
  const safeIdx = Math.trunc(index);
  return ((safeIdx % safeCount) + safeCount) % safeCount;
}

/**
 * Calculates circular `(x, y)` coordinates around `(0, 0)` for `count` dishes.
 * `anchorAngleDeg` sets where dish `0` starts (e.g. 180° = 9-o'clock desktop, 270° = 12-o'clock mobile).
 */
export function calculateCircularPositions(
  count: number,
  radius: number,
  anchorAngleDeg = 180,
): CircularDishPosition[] {
  if (!Number.isFinite(count) || count <= 0 || !Number.isFinite(radius) || radius < 0) {
    return [];
  }
  const safeCount = Math.floor(count);
  const stepDeg = 360 / safeCount;
  const anchor = Number.isFinite(anchorAngleDeg) ? anchorAngleDeg : 0;

  const positions: CircularDishPosition[] = [];
  for (let i = 0; i < safeCount; i++) {
    const angleDeg = normalizeAngle(anchor + i * stepDeg);
    const rad = (angleDeg * Math.PI) / 180;
    positions.push({
      index: i,
      angleDeg,
      x: Math.cos(rad) * radius,
      y: Math.sin(rad) * radius,
    });
  }
  return positions;
}

/**
 * Computes the angle (degrees) of a pointer relative to the table center.
 * Returns null if pointer coincides with center or inputs are invalid.
 */
export function pointerToAngleDeg(center: Point2D, pointer: Point2D): number | null {
  if (
    !Number.isFinite(center.x) ||
    !Number.isFinite(center.y) ||
    !Number.isFinite(pointer.x) ||
    !Number.isFinite(pointer.y)
  ) {
    return null;
  }
  const dx = pointer.x - center.x;
  const dy = pointer.y - center.y;
  if (dx === 0 && dy === 0) return null;
  return (Math.atan2(dy, dx) * 180) / Math.PI;
}

/**
 * Converts a pointer drag movement from `prevPointer` to `nextPointer` around `center`
 * into an unwrapped incremental rotation delta in degrees.
 */
export function pointerMotionToRotationDelta(
  center: Point2D,
  prevPointer: Point2D,
  nextPointer: Point2D,
): number {
  const prevAngle = pointerToAngleDeg(center, prevPointer);
  const nextAngle = pointerToAngleDeg(center, nextPointer);
  if (prevAngle === null || nextAngle === null) return 0;
  return shortestAngleDelta(prevAngle, nextAngle);
}

/**
 * Computes the unwrapped target table rotation when navigating to `targetIndex`
 * from `currentTableAngleDeg`, always taking the shortest rotational arc.
 */
export function computeTargetAngleForDish(
  currentTableAngleDeg: number,
  targetIndex: number,
  count: number,
): number {
  if (!Number.isFinite(currentTableAngleDeg) || !Number.isFinite(count) || count <= 0) {
    return 0;
  }
  const safeCount = Math.floor(count);
  const stepDeg = 360 / safeCount;
  const wrapped = wrapDishIndex(targetIndex, safeCount);
  const canonicalTarget = -wrapped * stepDeg;
  const delta = shortestAngleDelta(currentTableAngleDeg, canonicalTarget);
  return currentTableAngleDeg + delta;
}

/**
 * Given a free-rotated table angle and optional angular velocity (deg/s),
 * snaps cleanly to the nearest dish slot while preserving continuous unwrapped rotation.
 */
export function calculateNearestSnap(
  currentTableAngleDeg: number,
  count: number,
  velocityDegPerSec = 0,
  momentumSeconds = 0.14,
): SnapResult {
  if (!Number.isFinite(currentTableAngleDeg) || !Number.isFinite(count) || count <= 0) {
    return { dishIndex: 0, targetAngleDeg: 0 };
  }
  const safeCount = Math.floor(count);
  const stepDeg = 360 / safeCount;
  const safeVel = Number.isFinite(velocityDegPerSec) ? velocityDegPerSec : 0;
  const safeMomentum = Number.isFinite(momentumSeconds) ? Math.max(0, momentumSeconds) : 0;

  const projectedAngle = currentTableAngleDeg + safeVel * safeMomentum;
  const nearestStep = Math.round(-projectedAngle / stepDeg);
  const dishIndex = wrapDishIndex(nearestStep, safeCount);
  const targetAngleDeg = -nearestStep * stepDeg;

  return {
    dishIndex,
    targetAngleDeg: Object.is(targetAngleDeg, -0) ? 0 : targetAngleDeg,
  };
}

/**
 * Counter-rotates every dish wrapper by `-tableAngleDeg` so plates, top-left lighting,
 * and drop shadows stay strictly upright regardless of table rotation.
 */
export function calculateDishCounterRotation(tableAngleDeg: number): number {
  if (!Number.isFinite(tableAngleDeg)) return 0;
  const counter = -tableAngleDeg;
  return Object.is(counter, -0) ? 0 : counter;
}
