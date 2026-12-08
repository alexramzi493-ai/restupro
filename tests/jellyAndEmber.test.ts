import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildJellySvgPath,
  createJellyNodes,
  stepJellyNodes,
} from '../animations/jellyPhysics';
import {
  resolveCanvasDpr,
  stepEmberPool,
} from '../animations/emberCanvas';

test('jellyPhysics creates valid spring nodes, builds SVG paths, and obeys pointer & reducedMotion', () => {
  const nodes = createJellyNodes(1000, 40, 10);
  assert.equal(nodes.length, 10);
  assert.equal(nodes[0].x, 0);
  assert.equal(nodes[9].x, 1000);

  const stepped = stepJellyNodes(
    nodes,
    0.5,
    0.016,
    { x: 500, y: 80, velocityY: 40, active: true },
  );
  assert.equal(stepped.isIdle, false);
  assert.ok(Math.abs(stepped.nodes[5].offsetY) > 0);

  const path = buildJellySvgPath(stepped.nodes);
  assert.ok(path.startsWith('M 0 '));
  assert.ok(path.includes(' Q '));
  assert.ok(path.includes(' L 1000 '));

  const reduced = stepJellyNodes(nodes, 1.0, 0.016, null, {}, true);
  assert.equal(reduced.isIdle, true);
  assert.equal(reduced.nodes[5].offsetY, 0);
});

test('emberCanvas clamps DPR and enforces particle pool limits deterministically', () => {
  assert.equal(resolveCanvasDpr(1), 1);
  assert.equal(resolveCanvasDpr(3.5, 2), 2);
  assert.equal(resolveCanvasDpr(-1, 2), 1);
  assert.equal(resolveCanvasDpr(Number.NaN, 2), 1);

  const fixedRng = () => 0.5;
  let pool = stepEmberPool([], 0.016, 100, 120, 40, 5, fixedRng);
  assert.equal(pool.length, 2);

  for (let i = 0; i < 10; i++) {
    pool = stepEmberPool(pool, 0.016, 100, 120, 40, 5, fixedRng);
  }
  assert.ok(pool.length <= 5);
  assert.ok(pool.every((p) => p.y < 120));
});
