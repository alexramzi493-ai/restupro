import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCircularPositions,
  calculateDishCounterRotation,
  calculateNearestSnap,
  computeTargetAngleForDish,
  normalizeAngle,
  pointerMotionToRotationDelta,
  shortestAngleDelta,
  wrapDishIndex,
} from '../animations/angleMath';

test('normalizeAngle maps positive, negative, and invalid angles into [0, 360)', () => {
  assert.equal(normalizeAngle(0), 0);
  assert.equal(normalizeAngle(360), 0);
  assert.equal(normalizeAngle(405), 45);
  assert.equal(normalizeAngle(-45), 315);
  assert.equal(normalizeAngle(-720), 0);
  assert.equal(normalizeAngle(Number.NaN), 0);
  assert.equal(normalizeAngle(Number.POSITIVE_INFINITY), 0);
});

test('shortestAngleDelta always picks the shortest rotational arc', () => {
  assert.equal(shortestAngleDelta(350, 10), 20);
  assert.equal(shortestAngleDelta(10, 350), -20);
  assert.equal(shortestAngleDelta(0, 180), 180);
});

test('wrapDishIndex handles negative, overflow, and invalid counts safely', () => {
  assert.equal(wrapDishIndex(0, 8), 0);
  assert.equal(wrapDishIndex(8, 8), 0);
  assert.equal(wrapDishIndex(9, 8), 1);
  assert.equal(wrapDishIndex(-1, 8), 7);
  assert.equal(wrapDishIndex(-9, 8), 7);
  assert.equal(wrapDishIndex(3, 0), 0);
  assert.equal(wrapDishIndex(Number.NaN, 8), 0);
});

test('calculateCircularPositions places 8 dishes evenly every 45 degrees', () => {
  const positions = calculateCircularPositions(8, 200, 180);
  assert.equal(positions.length, 8);
  assert.equal(positions[0].angleDeg, 180);
  assert.ok(Math.abs(positions[0].x - -200) < 1e-6);
  assert.ok(Math.abs(positions[0].y) < 1e-6);
  assert.equal(positions[2].angleDeg, 270);
  assert.ok(Math.abs(positions[2].y - -200) < 1e-6);
  assert.deepEqual(calculateCircularPositions(0, 200), []);
  assert.deepEqual(calculateCircularPositions(8, -10), []);
});

test('pointerMotionToRotationDelta converts circular pointer sweep to signed degrees', () => {
  const center = { x: 100, y: 100 };
  // Moving from 3-o'clock (200, 100) to 6-o'clock (100, 200) is +90 deg clockwise in screen coords
  const delta = pointerMotionToRotationDelta(center, { x: 200, y: 100 }, { x: 100, y: 200 });
  assert.ok(Math.abs(delta - 90) < 1e-6);

  // Zero-distance pointer coinciding with center returns 0 safely
  assert.equal(pointerMotionToRotationDelta(center, center, { x: 150, y: 100 }), 0);
});

test('computeTargetAngleForDish wraps from dish 7 to dish 0 without spinning 315 degrees backward', () => {
  // Currently at dish 7 => table angle = -315 deg
  const nextAngle = computeTargetAngleForDish(-315, 0, 8);
  assert.equal(nextAngle, -360);
});

test('calculateNearestSnap snaps free rotation and momentum to nearest 45-degree dish', () => {
  const snap1 = calculateNearestSnap(-42, 8);
  assert.equal(snap1.dishIndex, 1);
  assert.equal(snap1.targetAngleDeg, -45);

  const snap2 = calculateNearestSnap(-68, 8);
  assert.equal(snap2.dishIndex, 2);
  assert.equal(snap2.targetAngleDeg, -90);

  // With negative velocity momentum pushing past midpoint into dish 3 (-135)
  const snapMomentum = calculateNearestSnap(-105, 8, -200, 0.14);
  assert.equal(snapMomentum.dishIndex, 3);
  assert.equal(snapMomentum.targetAngleDeg, -135);
});

test('calculateDishCounterRotation strictly negates table rotation to keep dishes upright', () => {
  assert.equal(calculateDishCounterRotation(0), 0);
  assert.equal(calculateDishCounterRotation(-45), 45);
  assert.equal(calculateDishCounterRotation(-360), 360);
  assert.equal(calculateDishCounterRotation(135), -135);
  assert.equal(calculateDishCounterRotation(Number.NaN), 0);
});
