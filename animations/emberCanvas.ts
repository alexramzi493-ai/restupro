/**
 * Lightweight ember particle engine for Section 00: Intro Loader.
 *
 * Implements the performance rule from HOW-WE-MADE.md:
 * Never call `ctx.shadowBlur` per particle; stamp a single pre-blurred glow
 * sprite canvas repeatedly with `drawImage` and `globalAlpha`.
 */

import { clamp } from '@/animations/bookMath';

export interface EmberParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  ageSec: number;
  lifeSec: number;
  alpha: number;
  driftPhase: number;
}

export interface EmberEmitterConfig {
  maxParticles: number;
  maxDpr: number;
  spriteSizePx: number;
}

export const DEFAULT_EMBER_CONFIG: EmberEmitterConfig = {
  maxParticles: 36,
  maxDpr: 2,
  spriteSizePx: 48,
};

/** Clamps device pixel ratio to avoid GPU fill-rate blowups on 3x/4x mobile screens. */
export function resolveCanvasDpr(rawDpr: number, maxDpr = DEFAULT_EMBER_CONFIG.maxDpr): number {
  if (!Number.isFinite(rawDpr) || rawDpr <= 0) return 1;
  const safeMax = Number.isFinite(maxDpr) && maxDpr >= 1 ? maxDpr : 2;
  return clamp(rawDpr, 1, safeMax);
}

/** Deterministic pseudo-random helper so ember spawn behavior can be unit-tested. */
export function spawnEmberParticle(
  originX: number,
  originY: number,
  spreadWidth: number,
  rng: () => number = Math.random,
): EmberParticle {
  const safeOriginX = Number.isFinite(originX) ? originX : 0;
  const safeOriginY = Number.isFinite(originY) ? originY : 0;
  const safeSpread = Number.isFinite(spreadWidth) && spreadWidth >= 0 ? spreadWidth : 40;

  return {
    x: safeOriginX + (rng() - 0.5) * safeSpread,
    y: safeOriginY + (rng() - 0.5) * 10,
    vx: (rng() - 0.5) * 18,
    vy: -(34 + rng() * 52),
    radius: 3 + rng() * 5.5,
    ageSec: 0,
    lifeSec: 0.9 + rng() * 1.1,
    alpha: 0,
    driftPhase: rng() * Math.PI * 2,
  };
}

/**
 * Pure delta-time update for an ember particle pool, respecting `maxParticles` cap.
 */
export function stepEmberPool(
  particles: readonly EmberParticle[],
  dtSec: number,
  originX: number,
  originY: number,
  spreadWidth: number,
  maxParticles = DEFAULT_EMBER_CONFIG.maxParticles,
  rng: () => number = Math.random,
): EmberParticle[] {
  const safeDt = clamp(Number.isFinite(dtSec) ? dtSec : 0, 0, 0.05);
  const cap = Math.max(0, Math.min(80, Math.floor(Number.isFinite(maxParticles) ? maxParticles : 36)));
  if (cap === 0) return [];

  const alive: EmberParticle[] = [];

  for (const p of particles) {
    if (alive.length >= cap) break;
    const nextAge = p.ageSec + safeDt;
    if (nextAge >= p.lifeSec) continue;

    const lifeRatio = nextAge / p.lifeSec;
    const sway = Math.sin(p.driftPhase + nextAge * 4.2) * 14;
    const alpha =
      lifeRatio < 0.2
        ? lifeRatio / 0.2
        : Math.max(0, 1 - (lifeRatio - 0.2) / 0.8);

    alive.push({
      ...p,
      x: p.x + (p.vx + sway) * safeDt,
      y: p.y + p.vy * safeDt,
      ageSec: nextAge,
      alpha: Number(clamp(alpha, 0, 1).toFixed(4)),
    });
  }

  // Replenish gently up to cap (at most 2 per frame for smooth emission).
  let spawned = 0;
  while (alive.length < cap && spawned < 2) {
    alive.push(spawnEmberParticle(originX, originY, spreadWidth, rng));
    spawned++;
  }

  return alive;
}

/**
 * Creates one pre-blurred radial ember glow sprite on an offscreen canvas.
 * Call once on mount and reuse across all frames via `ctx.drawImage`.
 */
export function createPreblurredEmberSprite(
  sizePx = DEFAULT_EMBER_CONFIG.spriteSizePx,
): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const size = Math.max(16, Math.floor(sizePx));
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const ctx = sprite.getContext('2d');
  if (!ctx) return null;

  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, 'rgba(255, 244, 214, 1)');
  grad.addColorStop(0.28, 'rgba(246, 184, 0, 0.92)');
  grad.addColorStop(0.62, 'rgba(232, 64, 28, 0.45)');
  grad.addColorStop(1, 'rgba(232, 64, 28, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return sprite;
}
