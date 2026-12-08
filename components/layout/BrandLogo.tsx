import React from 'react';

export interface BrandLogoProps {
  subtitle?: string;
  width?: number;
  className?: string;
}

/**
 * Editable vector SVG reconstruction of THE WOK brand mark
 * (stacked THE / WOK with stylized wok pan replacing "O", handle, and rising flame).
 * Subject to brand usage rights; cleanly customizable via currentColor.
 */
export function BrandLogo({
  subtitle,
  width = 128,
  className,
}: BrandLogoProps) {
  const height = Math.round(width * (subtitle ? 0.62 : 0.48));

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={subtitle ? '0 0 260 160' : '0 0 260 124'}
      width={width}
      height={height}
      className={className}
      role="img"
      aria-label={subtitle ? `The Wok — ${subtitle}` : 'The Wok'}
    >
      <defs>
        <linearGradient id="wokFlameGrad" x1="0%" y1="100%" x2="20%" y2="0%">
          <stop offset="0%" stopColor="#E8401C" />
          <stop offset="55%" stopColor="#F6B800" />
          <stop offset="100%" stopColor="#FFF0B8" />
        </linearGradient>
      </defs>

      {/* "THE" */}
      <text
        x="24"
        y="42"
        fill="currentColor"
        fontFamily="var(--font-display-expanded), Archivo, sans-serif"
        fontWeight="900"
        fontSize="26"
        letterSpacing="2"
      >
        THE
      </text>

      {/* "W" */}
      <text
        x="18"
        y="108"
        fill="currentColor"
        fontFamily="var(--font-display-expanded), Archivo, sans-serif"
        fontWeight="900"
        fontSize="64"
        letterSpacing="-2"
      >
        W
      </text>

      {/* Stylized Flame rising from the Wok pan */}
      <path
        d="M138 80 C123 72, 120 53, 132 38 C131 48, 137 51, 139 42 C143 29, 138 18, 145 10 C155 24, 163 38, 159 54 C164 50, 167 44, 166 37 C176 49, 174 71, 156 80 Z"
        fill="url(#wokFlameGrad)"
      />
      <circle cx="144" cy="18" r="2.2" fill="#FED34F" />
      <circle cx="158" cy="24" r="1.8" fill="#E85A14" />

      {/* Stylized Wok Pan Bowl + Long Handle forming "O" */}
      <path
        d="M108 74 C112 104, 174 104, 180 74 L173 74 C167 95, 121 95, 115 74 Z"
        fill="currentColor"
      />
      <path
        d="M174 75 L214 34"
        stroke="currentColor"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      {/* Left side loop ear handle */}
      <path
        d="M108 76 C100 76, 99 84, 107 85"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* "K" */}
      <text
        x="188"
        y="108"
        fill="currentColor"
        fontFamily="var(--font-display-expanded), Archivo, sans-serif"
        fontWeight="900"
        fontSize="64"
        letterSpacing="-2"
      >
        K
      </text>

      {subtitle ? (
        <text
          x="130"
          y="142"
          textAnchor="middle"
          fill="currentColor"
          opacity="0.86"
          fontFamily="var(--font-body), Inter, sans-serif"
          fontWeight="700"
          fontSize="9.2"
          letterSpacing="2.4"
        >
          {subtitle.toUpperCase()}
        </text>
      ) : null}
    </svg>
  );
}
