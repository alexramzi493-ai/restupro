import React from 'react';
import type { DietaryType } from '@/types/restaurant';
import styles from './DietaryDot.module.css';

export interface DietaryDotProps {
  type: DietaryType;
  className?: string;
}

/** Standard FSSAI vegetarian (green) / non-vegetarian (crimson-red) square-dot marker. */
export function DietaryDot({ type, className }: DietaryDotProps) {
  const isVeg = type === 'veg';
  const toneClass = isVeg ? styles.veg : styles.nonVeg;
  const label = isVeg ? 'Vegetarian' : 'Non-vegetarian';

  return (
    <span
      className={className ? `${styles.badge} ${toneClass} ${className}` : `${styles.badge} ${toneClass}`}
      role="img"
      aria-label={label}
      title={label}
    >
      <span className={styles.dot} aria-hidden="true" />
    </span>
  );
}
