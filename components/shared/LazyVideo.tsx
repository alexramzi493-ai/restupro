'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useInViewport } from '@/hooks/useInViewport';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './LazyVideo.module.css';

export interface LazyVideoProps {
  desktopSrc: string;
  mobileSrc?: string;
  posterSrc?: string;
  ariaLabel: string;
  aspectRatio?: string;
  /** Proximity margin in px before `src` is attached. Default 600px per PERFORMANCE_PLAN.md. */
  preloadMarginPx?: number;
  /** Minimum visible intersection ratio required to call `play()`. Default 0.15. */
  playThreshold?: number;
  /** When false (e.g., pending Phase 2 video generation), skips network fetch while preserving observer telemetry. */
  assetAvailable?: boolean;
  className?: string;
  onPlaybackStateChange?: (state: LazyVideoPlaybackState) => void;
}

export type LazyVideoPlaybackState =
  | 'idle'
  | 'awaiting-asset'
  | 'loading'
  | 'playing'
  | 'paused'
  | 'reduced-motion-paused'
  | 'autoplay-blocked'
  | 'error';

interface NavigatorConnectionLike {
  saveData?: boolean;
}

const MOBILE_QUERY = '(max-width: 767px)';

function subscribeMobileVideoPref(callback: () => void): () => void {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {};
  }
  const mql = window.matchMedia(MOBILE_QUERY);
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getPreferMobileVideoSnapshot(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  const isNarrowScreen = window.matchMedia(MOBILE_QUERY).matches;
  const nav = navigator as Navigator & { connection?: NavigatorConnectionLike };
  const isDataSaver = Boolean(nav.connection?.saveData);
  return isNarrowScreen || isDataSaver;
}

function getPreferMobileVideoServerSnapshot(): boolean {
  return false;
}

/**
 * Viewport-gated dual-resolution lazy video primitive.
 *
 * - Never attaches `src` on initial mount unless already within `preloadMarginPx`.
 * - Picks 540p `mobileSrc` on narrow viewports or Data Saver connections.
 * - Plays only while `>= playThreshold` visible and `prefers-reduced-motion` is false.
 * - Pauses immediately when scrolled off-screen and handles autoplay rejections safely.
 */
export function LazyVideo({
  desktopSrc,
  mobileSrc,
  posterSrc,
  ariaLabel,
  aspectRatio = '16 / 9',
  preloadMarginPx = 600,
  playThreshold = 0.15,
  assetAvailable = true,
  className,
  onPlaybackStateChange,
}: LazyVideoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const preferMobile = useSyncExternalStore(
    subscribeMobileVideoPref,
    getPreferMobileVideoSnapshot,
    getPreferMobileVideoServerSnapshot,
  );

  const clampedMargin = Math.max(0, Math.round(preloadMarginPx));
  const isNearViewport = useInViewport(containerRef, {
    rootMargin: `${clampedMargin}px 0px`,
    threshold: 0,
    once: true,
  });

  const isVisible = useInViewport(containerRef, {
    rootMargin: '0px',
    threshold: playThreshold,
    once: false,
  });

  const [runtimePlayback, setRuntimePlayback] = useState<
    'playing' | 'autoplay-blocked' | 'error' | null
  >(null);

  const resolvedSrc =
    isNearViewport && assetAvailable
      ? preferMobile && mobileSrc
        ? mobileSrc
        : desktopSrc
      : null;

  // Derive deterministic playback state without cascading synchronous effect setState.
  let playbackState: LazyVideoPlaybackState = 'idle';
  if (!isNearViewport) {
    playbackState = 'idle';
  } else if (!assetAvailable) {
    playbackState = 'awaiting-asset';
  } else if (runtimePlayback === 'error') {
    playbackState = 'error';
  } else if (prefersReducedMotion) {
    playbackState = 'reduced-motion-paused';
  } else if (!isVisible) {
    playbackState = resolvedSrc ? 'paused' : 'loading';
  } else if (runtimePlayback === 'playing' || runtimePlayback === 'autoplay-blocked') {
    playbackState = runtimePlayback;
  } else {
    playbackState = 'loading';
  }

  useEffect(() => {
    onPlaybackStateChange?.(playbackState);
  }, [playbackState, onPlaybackStateChange]);

  // Synchronize HTMLVideoElement imperative play/pause with derived visibility state.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !resolvedSrc || runtimePlayback === 'error') return;

    if (prefersReducedMotion || !isVisible) {
      video.pause();
      return;
    }

    let cancelled = false;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          if (!cancelled) setRuntimePlayback('playing');
        })
        .catch(() => {
          if (!cancelled) setRuntimePlayback('autoplay-blocked');
        });
    }

    return () => {
      cancelled = true;
      video.pause();
    };
  }, [isVisible, resolvedSrc, prefersReducedMotion, runtimePlayback]);

  const showFallback = !assetAvailable || runtimePlayback === 'error';

  return (
    <div
      ref={containerRef}
      className={className ? `${styles.wrapper} ${className}` : styles.wrapper}
      style={{ aspectRatio }}
      data-lazy-video-state={playbackState}
      data-lazy-video-attached={resolvedSrc ? 'true' : 'false'}
    >
      {!showFallback ? (
        <video
          ref={videoRef}
          className={styles.video}
          src={resolvedSrc ?? undefined}
          poster={posterSrc}
          aria-label={ariaLabel}
          muted
          loop
          playsInline
          preload="none"
          onError={() => {
            setRuntimePlayback('error');
          }}
        />
      ) : (
        <div className={styles.fallback} role="img" aria-label={ariaLabel}>
          <span className={styles.fallbackTitle}>
            {runtimePlayback === 'error' ? 'Video unavailable' : 'Phase 2 Video Slot'}
          </span>
          <span>{ariaLabel}</span>
        </div>
      )}
    </div>
  );
}
