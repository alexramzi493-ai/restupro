/**
 * Pure spring-chain wave physics for the Cocktail Reel interactive SVG Jelly Ribbon.
 *
 * Models a horizontal chain of spring nodes that sway softly in an ambient sine wave
 * and deform tactilely toward/away from a crossing pointer before damping smoothly back.
 */

import { clamp } from '@/animations/bookMath';

export interface JellyNode {
  x: number;
  baseY: number;
  offsetY: number;
  velocityY: number;
}

export interface JellyPointer {
  x: number;
  y: number;
  velocityY: number;
  active: boolean;
}

export interface JellyConfig {
  nodeCount: number;
  width: number;
  centerY: number;
  ambientAmplitude: number;
  ambientFrequency: number;
  ambientSpeed: number;
  stiffness: number;
  damping: number;
  pointerRadius: number;
  pointerStrength: number;
  maxDisplacement: number;
}

export const DEFAULT_JELLY_CONFIG: JellyConfig = {
  nodeCount: 14,
  width: 1440,
  centerY: 44,
  ambientAmplitude: 7,
  ambientFrequency: 2.2,
  ambientSpeed: 1.6,
  stiffness: 180,
  damping: 11,
  pointerRadius: 210,
  pointerStrength: 0.42,
  maxDisplacement: 28,
};

/** Creates an initialized horizontal chain of spring nodes across `[0, width]`. */
export function createJellyNodes(
  width: number,
  centerY: number,
  nodeCount = DEFAULT_JELLY_CONFIG.nodeCount,
): JellyNode[] {
  const safeWidth = Number.isFinite(width) && width > 0 ? width : 0;
  const safeY = Number.isFinite(centerY) ? centerY : 0;
  const count = Math.max(3, Math.floor(Number.isFinite(nodeCount) ? nodeCount : 14));

  const nodes: JellyNode[] = [];
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    nodes.push({
      x: t * safeWidth,
      baseY: safeY,
      offsetY: 0,
      velocityY: 0,
    });
  }
  return nodes;
}

/**
 * Steps the spring-chain forward by `dtSec` seconds.
 * Endpoints stay anchored to ambient wave so ribbon edges remain flush to the viewport.
 */
export function stepJellyNodes(
  nodes: readonly JellyNode[],
  timeSec: number,
  dtSec: number,
  pointer: JellyPointer | null,
  config: Partial<JellyConfig> = {},
  reducedMotion = false,
): { nodes: JellyNode[]; isIdle: boolean } {
  if (nodes.length === 0) {
    return { nodes: [], isIdle: true };
  }

  const cfg: JellyConfig = { ...DEFAULT_JELLY_CONFIG, ...config };
  const safeDt = clamp(Number.isFinite(dtSec) ? dtSec : 0, 0, 0.05);
  const safeTime = Number.isFinite(timeSec) ? timeSec : 0;

  let maxEnergy = 0;
  const nextNodes = nodes.map((node, index) => {
    const isEdge = index === 0 || index === nodes.length - 1;
    const ratio = nodes.length > 1 ? index / (nodes.length - 1) : 0;

    const ambientY = reducedMotion
      ? 0
      : Math.sin(ratio * Math.PI * cfg.ambientFrequency + safeTime * cfg.ambientSpeed) *
        cfg.ambientAmplitude;

    if (reducedMotion || isEdge) {
      return {
        ...node,
        offsetY: ambientY,
        velocityY: 0,
      };
    }

    let targetOffset = ambientY;

    if (pointer && pointer.active && cfg.pointerRadius > 0) {
      const dx = pointer.x - node.x;
      const dy = pointer.y - (node.baseY + node.offsetY);
      const dist = Math.hypot(dx, dy);
      if (dist < cfg.pointerRadius) {
        const influence = Math.pow(1 - dist / cfg.pointerRadius, 2);
        const pull = (pointer.y - node.baseY) * cfg.pointerStrength + pointer.velocityY * 0.08;
        targetOffset += clamp(pull * influence, -cfg.maxDisplacement, cfg.maxDisplacement);
      }
    }

    // Damped spring integration toward targetOffset
    const displacement = targetOffset - node.offsetY;
    const accel = displacement * cfg.stiffness - node.velocityY * cfg.damping;
    const nextVel = node.velocityY + accel * safeDt;
    const nextOffset = clamp(
      node.offsetY + nextVel * safeDt,
      -cfg.maxDisplacement,
      cfg.maxDisplacement,
    );

    const energy = Math.abs(nextVel) + Math.abs(displacement);
    if (energy > maxEnergy) {
      maxEnergy = energy;
    }

    return {
      ...node,
      offsetY: nextOffset,
      velocityY: nextVel,
    };
  });

  // Idle only when reducedMotion is active or spring energy has settled with no ambient motion.
  const hasAmbient = !reducedMotion && cfg.ambientAmplitude > 0;
  const isIdle = reducedMotion || (!hasAmbient && maxEnergy < 0.05);

  return { nodes: nextNodes, isIdle };
}

/**
 * Generates a smooth quadratic SVG path string (`M ... Q ...`) passing through the jelly nodes.
 */
export function buildJellySvgPath(nodes: readonly JellyNode[]): string {
  if (nodes.length < 2) return '';

  const pts = nodes.map((n) => ({
    x: Number(n.x.toFixed(2)),
    y: Number((n.baseY + n.offsetY).toFixed(2)),
  }));

  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const midX = Number(((pts[i].x + pts[i + 1].x) / 2).toFixed(2));
    const midY = Number(((pts[i].y + pts[i + 1].y) / 2).toFixed(2));
    d += ` Q ${pts[i].x} ${pts[i].y} ${midX} ${midY}`;
  }

  const last = pts[pts.length - 1];
  d += ` L ${last.x} ${last.y}`;
  return d;
}
