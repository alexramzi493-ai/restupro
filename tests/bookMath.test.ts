import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAllBookLeaves,
  calculateBookCenterOffsetPx,
  calculateBookScrollProgress,
  calculateBookSectionHeight,
  calculateLeafTurnProgress,
  resolveActiveChapterIndex,
  resolveChapterScrollTarget,
  stepBookProgress,
} from '../animations/bookMath';

test('calculateBookScrollProgress clamps cleanly at boundaries and handles zero-span containers', () => {
  const height = calculateBookSectionHeight(900, 6, 0.8);
  assert.equal(height, Math.round(900 * (1 + 4.8)));

  // Before section top -> 0
  assert.equal(calculateBookScrollProgress(100, 500, height, 900, 6), 0);
  // Past section end -> totalLeaves (6)
  assert.equal(calculateBookScrollProgress(99999, 500, height, 900, 6), 6);
  // Halfway -> 3
  const midScroll = 500 + (height - 900) / 2;
  assert.ok(Math.abs(calculateBookScrollProgress(midScroll, 500, height, 900, 6) - 3) < 1e-6);
  // Degenerate zero-height container -> 0
  assert.equal(calculateBookScrollProgress(500, 500, 900, 900, 6), 0);
});

test('flat resting pages enforce zero 3D depth and draw only top leaf of each pile', () => {
  // At progress 0 (closed cover): all 6 leaves have t === 0; ONLY leaf 0 (cover) is visible.
  const closed = calculateAllBookLeaves(0, 6);
  assert.equal(closed.length, 6);
  assert.equal(closed[0].useFlat2D, true);
  assert.equal(closed[0].isVisible, true);
  assert.equal(closed[0].rotateYDeg, 0);
  for (let i = 1; i < 6; i++) {
    assert.equal(closed[i].useFlat2D, true);
    assert.equal(closed[i].isVisible, false);
  }

  // At progress 3 (open cleanly between leaf 2 on left and leaf 3 on right):
  // Leaves 0,1,2 are turned (t === 1), leaves 3,4,5 are un-turned (t === 0).
  // ONLY leaf 2 (top of left pile) and leaf 3 (top of right pile) should be visible and flat 2D!
  const spread3 = calculateAllBookLeaves(3, 6);
  assert.equal(spread3[0].isVisible, false);
  assert.equal(spread3[1].isVisible, false);
  assert.equal(spread3[2].isVisible, true);
  assert.equal(spread3[2].useFlat2D, true);
  assert.equal(spread3[2].rotateYDeg, -180);
  assert.equal(spread3[3].isVisible, true);
  assert.equal(spread3[3].useFlat2D, true);
  assert.equal(spread3[3].rotateYDeg, 0);
  assert.equal(spread3[4].isVisible, false);
  assert.equal(spread3[5].isVisible, false);
});

test('mid-turn leaf activates 3D rotation, arc lift, and shadow while resting neighbors stay crisp', () => {
  // At progress 1.5 -> leaf 1 is halfway through turning (t = 0.5)
  assert.equal(calculateLeafTurnProgress(1.5, 1), 0.5);
  const midTurn = calculateAllBookLeaves(1.5, 6);

  assert.equal(midTurn[0].isVisible, true);
  assert.equal(midTurn[0].useFlat2D, true);

  assert.equal(midTurn[1].isVisible, true);
  assert.equal(midTurn[1].useFlat2D, false);
  assert.equal(midTurn[1].rotateYDeg, -90);
  assert.ok(Math.abs(midTurn[1].lift - 1) < 1e-6);
  assert.ok(midTurn[1].shadowOpacity > 0.25);

  assert.equal(midTurn[2].isVisible, true);
  assert.equal(midTurn[2].useFlat2D, true);
  assert.equal(midTurn[3].isVisible, false);
});

test('book horizontal centering snaps to integer pixels and chapter targets round-trip accurately', () => {
  assert.equal(calculateBookCenterOffsetPx(0, 400), -200);
  assert.equal(calculateBookCenterOffsetPx(1, 400), 0);
  assert.equal(Number.isInteger(calculateBookCenterOffsetPx(0.37, 401)), true);

  const height = calculateBookSectionHeight(900, 6, 0.8);
  const targetY = resolveChapterScrollTarget(4, 6, 1200, height, 900);
  const roundTripped = calculateBookScrollProgress(targetY, 1200, height, 900, 6);
  assert.equal(resolveActiveChapterIndex(roundTripped, 6), 4);
});

test('stepBookProgress settles deterministically when within epsilon', () => {
  const settled = stepBookProgress(2.0001, 2, 16.67);
  assert.equal(settled.isSettled, true);
  assert.equal(settled.value, 2);

  const moving = stepBookProgress(0, 2, 16.67);
  assert.equal(moving.isSettled, false);
  assert.ok(moving.value > 0 && moving.value < 2);
});
