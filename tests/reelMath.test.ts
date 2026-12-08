import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateReelActiveIndex,
  calculateReelProgress,
  calculateReelSectionHeight,
  calculateReelTargetX,
  stepReelFrame,
} from '../animations/reelMath';

test('calculateReelProgress respects leading and trailing hold buffers and clamps to [0, 1]', () => {
  const reelHeight = calculateReelSectionHeight(3200, 1600, 900, 200);
  assert.equal(reelHeight, 900 + 1600 + 400);

  const metrics = {
    reelTop: 2000,
    reelHeight,
    viewportWidth: 1600,
    viewportHeight: 900,
    trackWidth: 3200,
    holdPx: 200,
  };

  // Within leading hold -> 0
  assert.equal(calculateReelProgress(2100, metrics), 0);
  // Halfway through active horizontal travel -> 0.5
  assert.ok(Math.abs(calculateReelProgress(2000 + 200 + 800, metrics) - 0.5) < 1e-6);
  // Past trailing hold -> 1
  assert.equal(calculateReelProgress(5000, metrics), 1);

  // Zero active span returns 0 safely
  assert.equal(
    calculateReelProgress(2500, { ...metrics, reelHeight: 900 }),
    0,
  );
});

test('calculateReelTargetX maps [0, 1] onto [0, -(trackWidth - viewportWidth)]', () => {
  assert.equal(calculateReelTargetX(0, 3200, 1600), 0);
  assert.equal(calculateReelTargetX(0.5, 3200, 1600), -800);
  assert.equal(calculateReelTargetX(1, 3200, 1600), -1600);
  // Track narrower than viewport never shifts right
  assert.equal(calculateReelTargetX(1, 1200, 1600), 0);
});

test('stepReelFrame computes eased horizontal translation, clamped wobble, and 0n / 08 label', () => {
  const frame = stepReelFrame(0, -1000, 0.5, 8, 16.667);
  assert.equal(frame.isSettled, false);
  assert.ok(frame.currentX < 0 && frame.currentX > -1000);
  assert.ok(frame.wobbleDeg >= -5.5 && frame.wobbleDeg <= 5.5);
  assert.equal(frame.activeLabel, '05 / 08');

  const settled = stepReelFrame(-1000, -1000, 1, 8, 16.667);
  assert.equal(settled.isSettled, true);
  assert.equal(settled.wobbleDeg, 0);
  assert.equal(settled.activeIndex, 7);
  assert.equal(settled.activeLabel, '08 / 08');
});

test('calculateReelActiveIndex handles edge inputs safely', () => {
  assert.equal(calculateReelActiveIndex(0, 8), 0);
  assert.equal(calculateReelActiveIndex(1, 8), 7);
  assert.equal(calculateReelActiveIndex(-2, 8), 0);
  assert.equal(calculateReelActiveIndex(5, 8), 7);
  assert.equal(calculateReelActiveIndex(0.5, 0), 0);
});
