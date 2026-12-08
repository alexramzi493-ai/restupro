'use client';

import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

export interface CachedLayoutRect {
  /** Document-relative top coordinate (px) */
  documentTop: number;
  /** Document-relative left coordinate (px) */
  documentLeft: number;
  width: number;
  height: number;
  viewportWidth: number;
  viewportHeight: number;
  isMeasured: boolean;
}

const EMPTY_RECT: CachedLayoutRect = {
  documentTop: 0,
  documentLeft: 0,
  width: 0,
  height: 0,
  viewportWidth: 0,
  viewportHeight: 0,
  isMeasured: false,
};

/**
 * Caches an element's document coordinates and dimensions once, re-measuring
 * ONLY when ResizeObserver or window resize detects a real layout change.
 *
 * Prevents forced synchronous layout reflows inside scroll or rAF loops.
 * Returns both reactive state and a synchronous ref (`rectRef`) for rAF callbacks.
 */
export function useCachedRect<T extends HTMLElement>(
  ref: RefObject<T | null>,
): {
  rect: CachedLayoutRect;
  rectRef: RefObject<CachedLayoutRect>;
  remeasure: () => void;
} {
  const [rect, setRect] = useState<CachedLayoutRect>(EMPTY_RECT);
  const rectRef = useRef<CachedLayoutRect>(EMPTY_RECT);

  const measure = useCallback(() => {
    if (typeof window === 'undefined') return;
    const el = ref.current;
    if (!el) return;

    const box = el.getBoundingClientRect();
    const next: CachedLayoutRect = {
      documentTop: Math.round(box.top + window.scrollY),
      documentLeft: Math.round(box.left + window.scrollX),
      width: Math.round(box.width),
      height: Math.round(box.height),
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      isMeasured: true,
    };

    const prev = rectRef.current;
    if (
      prev.isMeasured &&
      prev.documentTop === next.documentTop &&
      prev.documentLeft === next.documentLeft &&
      prev.width === next.width &&
      prev.height === next.height &&
      prev.viewportWidth === next.viewportWidth &&
      prev.viewportHeight === next.viewportHeight
    ) {
      return;
    }

    rectRef.current = next;
    setRect(next);
  }, [ref]);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;

    measure();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        measure();
      });
      resizeObserver.observe(el);
      if (document.body) {
        resizeObserver.observe(document.body);
      }
    }

    window.addEventListener('resize', measure, { passive: true });
    window.addEventListener('orientationchange', measure, { passive: true });

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('orientationchange', measure);
    };
  }, [ref, measure]);

  return { rect, rectRef, remeasure: measure };
}
