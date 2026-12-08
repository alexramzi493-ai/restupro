'use client';

import React, { useEffect, useState } from 'react';
import styles from './ProgressiveDishImage.module.css';

export interface ProgressiveDishImageProps {
  smallSrc: string;
  largeSrc: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  /** When false (Phase 1 pre-asset generation), renders a stable neutral stoneware silhouette without firing 404 requests. */
  assetAvailable?: boolean;
  className?: string;
}

export type ProgressiveImageTier = 'pending-asset' | 'small' | 'large' | 'fallback';

/**
 * Progressive small-to-large dish image primitive.
 *
 * - Reserves deterministic square/explicit dimensions to guarantee CLS = 0.
 * - Preserves transparent alpha (no opaque card background).
 * - Decodes `largeSrc` off-thread (`img.decode()`) BEFORE replacing `smallSrc`
 *   so rotating dishes never flash blank or stutter on large screens.
 */
export function ProgressiveDishImage({
  smallSrc,
  largeSrc,
  alt,
  width = 320,
  height = 320,
  priority = false,
  assetAvailable = true,
  className,
}: ProgressiveDishImageProps) {
  const [decodedLargeSrc, setDecodedLargeSrc] = useState<string | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  useEffect(() => {
    if (!assetAvailable || !largeSrc || largeSrc === smallSrc || typeof window === 'undefined') {
      return;
    }

    let cancelled = false;
    const preloader = new window.Image();
    preloader.decoding = 'async';
    preloader.src = largeSrc;

    const promoteWhenReady = async () => {
      try {
        if (typeof preloader.decode === 'function') {
          await preloader.decode();
        }
        if (!cancelled) {
          setDecodedLargeSrc(largeSrc);
        }
      } catch {
        // Keep smallSrc active if largeSrc decode fails; never clear image.
      }
    };

    if (preloader.complete && preloader.naturalWidth > 0) {
      void promoteWhenReady();
    } else {
      preloader.onload = () => {
        void promoteWhenReady();
      };
    }

    return () => {
      cancelled = true;
      preloader.onload = null;
    };
  }, [smallSrc, largeSrc, assetAvailable]);

  const isLargeReady = Boolean(assetAvailable && largeSrc && decodedLargeSrc === largeSrc);
  const activeSrc = isLargeReady ? largeSrc : smallSrc;

  let tier: ProgressiveImageTier;
  if (!assetAvailable) {
    tier = 'pending-asset';
  } else if (failedSrc === activeSrc) {
    tier = 'fallback';
  } else if (isLargeReady) {
    tier = 'large';
  } else {
    tier = 'small';
  }

  const aspectRatio = width > 0 && height > 0 ? `${width} / ${height}` : '1 / 1';

  return (
    <span
      className={className ? `${styles.frame} ${className}` : styles.frame}
      style={{ aspectRatio }}
      data-image-tier={tier}
    >
      {tier === 'pending-asset' || tier === 'fallback' ? (
        <span className={styles.fallback} role="img" aria-label={alt}>
          <span className={styles.fallbackLabel}>{alt}</span>
          <span className={styles.fallbackSub}>
            {tier === 'pending-asset' ? 'Phase 2 Flat-Lay' : 'Image Unavailable'}
          </span>
        </span>
      ) : (
        // Native <img> is intentional for transparent progressive decode-swap control
        // without Next.js image proxy re-encoding alpha PNG/WebP sprites during rotation.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={activeSrc}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          className={styles.img}
          onError={() => {
            setFailedSrc(activeSrc);
          }}
        />
      )}
    </span>
  );
}
