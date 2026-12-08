import React from 'react';
import { BrandLogo } from '@/components/layout/BrandLogo';
import { FoundationPreviewClient } from '@/components/shared/FoundationPreviewClient';
import styles from '@/components/shared/FoundationPreview.module.css';
import { getManifestSummary } from '@/data/mediaManifest';
import {
  COCKTAILS,
  COMBO_MEALS,
  DINING_STRIPS,
  DISHES,
  MENU_CHAPTERS,
  SIGNATURE_HERO_DISHES,
  validateWokData,
} from '@/data/wokData';

const PALETTE_SWATCHES = [
  { name: 'Brand Crimson', token: '--color-crimson', hex: '#B5133C' },
  { name: 'Sun Yellow', token: '--color-sun-yellow', hex: '#F6B800' },
  { name: 'Vermilion Halo', token: '--color-vermilion', hex: '#E8401C' },
  { name: 'Maroon Deep', token: '--color-maroon-deep', hex: '#5C1222' },
  { name: 'Espresso Dark', token: '--color-espresso-dark', hex: '#230B08' },
  { name: 'Warm Cream Linen', token: '--color-cream-linen', hex: '#E5D8C5' },
  { name: 'Menu Parchment', token: '--color-parchment', hex: '#F3ECDC' },
  { name: 'Ticket Paper', token: '--color-ticket-paper', hex: '#FDF7EE' },
  { name: 'Table Wood Rim', token: '--color-wood-rim', hex: '#5B331B' },
] as const;

export default function Phase1FoundationPreviewPage() {
  const manifestSummary = getManifestSummary();
  const dataValidationErrors = validateWokData();

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.headerCard}>
          <div className={styles.headerTop}>
            <BrandLogo subtitle="CHINESE KITCHEN BY THE SEA" width={148} />
            <div className={styles.statusBadge}>
              <span className={styles.statusDot} aria-hidden="true" />
              <span>Phase 1 · Engineering Foundation Preview</span>
            </div>
          </div>

          <h1 className={`${styles.headerTitle} type-expanded`}>
            THE WOK <span className={styles.headerTitleAccent}>FOUNDATION</span>
          </h1>
          <p className={styles.headerCopy}>
            Internal development preview validating design tokens, self-hosted Archivo Expanded /
            Anton / Inter typography, centralized data integrity, shared React Context order state,
            and performance-gated media primitives. Visual homepage sections and Phase 2 media
            generation remain intentionally deferred until approved.
          </p>

          <div>
            <span className={styles.unavailableNote} aria-disabled="true">
              Book in 3D · Visual control preserved (3D booking out of scope)
            </span>
          </div>
        </header>

        <section className={styles.section} aria-labelledby="typography-heading">
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>TYPOGRAPHY HIERARCHY</p>
              <h2 id="typography-heading" className={`${styles.sectionHeading} type-condensed`}>
                DISPLAY &amp; EDITORIAL TYPE SCALE
              </h2>
            </div>
            <span className={styles.typeMeta}>
              Archivo (wdth 125) · Anton · Inter
            </span>
          </div>

          <div className={styles.typeStack}>
            <div className={styles.typeCard}>
              <span className={`${styles.typeSampleExpanded} type-expanded`}>
                EVERY NIGHT HAS A MOOD.
              </span>
              <p className={styles.typeMeta}>
                Archivo Variable Expanded (<code>wdth: 125, wght: 900</code>) — major headings &amp;
                eyebrows
              </p>
            </div>
            <div className={styles.typeCard}>
              <span className={`${styles.typeSampleCondensed} type-condensed`}>
                KUNG PAO PRAWNS
              </span>
              <p className={styles.typeMeta}>
                Anton Condensed (<code>400</code>) — signature dish titles, menu chapters &amp;
                cocktail numbers
              </p>
            </div>
            <div className={styles.typeCard}>
              <p style={{ margin: 0, fontSize: 'var(--text-body-lg)', lineHeight: 1.55 }}>
                Tiger prawns tossed at full flame with dried chillies, cashews and numbing Sichuan
                pepper.
              </p>
              <p className={styles.typeMeta}>
                Inter Variable — crisp descriptions, prices, form labels &amp; ticket metadata
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="tokens-heading">
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>EXTRACTED COLOR SYSTEM</p>
              <h2 id="tokens-heading" className={`${styles.sectionHeading} type-condensed`}>
                REFERENCE PALETTE TOKENS
              </h2>
            </div>
            <span className={styles.typeMeta}>
              Data integrity: {dataValidationErrors.length === 0 ? '0 errors' : `${dataValidationErrors.length} issues`} ·
              Catalog: {DISHES.length} dishes ({SIGNATURE_HERO_DISHES.length} hero), {COMBO_MEALS.length} combos,{' '}
              {DINING_STRIPS.length} strips, {MENU_CHAPTERS.length} chapters, {COCKTAILS.length} cocktails ·
              Media manifest: {manifestSummary.total} entries
            </span>
          </div>

          <div className={styles.swatchGrid}>
            {PALETTE_SWATCHES.map((swatch) => (
              <div key={swatch.token} className={styles.swatchCard}>
                <div
                  className={styles.swatchColor}
                  style={{ backgroundColor: `var(${swatch.token})` }}
                />
                <div className={styles.swatchInfo}>
                  <span className={styles.swatchName}>{swatch.name}</span>
                  <span className={styles.swatchHex}>{swatch.hex}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <FoundationPreviewClient />
      </div>
    </main>
  );
}
