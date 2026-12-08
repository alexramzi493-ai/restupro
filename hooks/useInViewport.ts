'use client';

import { useEffect, useState, type RefObject } from 'react';

export interface UseInViewportOptions {
  /** Root margin passed to IntersectionObserver (e.g. '600px 0px' for proximity preloading). */
  rootMargin?: string;
  /** Intersection ratio threshold(s) (e.g. 0.15 for video play/pause). */
  threshold?: number | number[];
  /** If true, stays `true` permanently after first intersection. */
  once?: boolean;
  /** Disables observation when false. */
  enabled?: boolean;
}

/**
 * Tracks whether a DOM element intersects the viewport (or an expanded proximity margin).
 * Handles React Strict Mode double-mount/unmount cycles cleanly with zero synchronous effect setState.
 */
export function useInViewport<T extends Element>(
  ref: RefObject<T | null>,
  options: UseInViewportOptions = {},
): boolean {
  const {
    rootMargin = '0px',
    threshold = 0,
    once = false,
    enabled = true,
  } = options;

  const [inView, setInView] = useState(false);
  const thresholdKey = Array.isArray(threshold) ? threshold.join(',') : String(threshold);

  useEffect(() => {
    if (!enabled) return;

    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === 'undefined') {
      const rafId = window.requestAnimationFrame(() => setInView(true));
      return () => window.cancelAnimationFrame(rafId);
    }

    const parsedThreshold = thresholdKey.includes(',')
      ? thresholdKey.split(',').map(Number)
      : Number(thresholdKey);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setInView(true);
          if (once) {
            observer.disconnect();
          }
        } else if (!once) {
          setInView(false);
        }
      },
      {
        rootMargin,
        threshold: parsedThreshold,
      },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [ref, rootMargin, thresholdKey, once, enabled]);

  return enabled ? inView : false;
}
