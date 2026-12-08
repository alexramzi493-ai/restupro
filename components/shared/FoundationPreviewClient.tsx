'use client';

import React, { useState } from 'react';
import { DietaryDot } from '@/components/shared/DietaryDot';
import { LazyVideo, type LazyVideoPlaybackState } from '@/components/shared/LazyVideo';
import { ProgressiveDishImage } from '@/components/shared/ProgressiveDishImage';
import { MEDIA_MANIFEST } from '@/data/mediaManifest';
import { COMBO_MEALS, DISHES, OPENING_HOURS } from '@/data/wokData';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { formatInrFromPaise, getOpeningStatus } from '@/lib/formatters';
import { OrderProvider, useOrderActions, useOrderState } from '@/stores/orderStore';
import styles from './FoundationPreview.module.css';

const SAMPLE_DISH_IDS = [
  'truffle-xiao-long-bao',
  'red-oil-wontons',
  'kung-pao-prawns',
] as const;

const SAMPLE_COMBO_ID = 'combo-dim-sum-party-box';

function subscribeMinuteTick(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const id = window.setInterval(callback, 60_000);
  return () => window.clearInterval(id);
}

function getOpeningLabelSnapshot(): string {
  return getOpeningStatus(new Date(), OPENING_HOURS).label;
}

function getOpeningLabelServerSnapshot(): string {
  return 'OPENING HOURS CONFIGURED';
}

function OrderAndMediaWorkbench() {
  const { lines, itemCount, totalPaise, bookingHandoff, getQuantity } = useOrderState();
  const { addDish, addCombo, incrementItem, decrementItem, clearOrder } = useOrderActions();
  const prefersReducedMotion = useReducedMotion();

  const [videoState, setVideoState] = useState<LazyVideoPlaybackState>('idle');
  const openingLabel = React.useSyncExternalStore(
    subscribeMinuteTick,
    getOpeningLabelSnapshot,
    getOpeningLabelServerSnapshot,
  );

  const sampleDishes = DISHES.filter((d) =>
    (SAMPLE_DISH_IDS as readonly string[]).includes(d.id),
  );
  const sampleCombo = COMBO_MEALS.find((c) => c.id === SAMPLE_COMBO_ID);
  const kitchenVideoAsset = MEDIA_MANIFEST['video-kitchen-line'];
  const xlbAsset = MEDIA_MANIFEST['food-xlb'];

  return (
    <>
      <section className={styles.section} aria-labelledby="order-workbench-heading">
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.sectionEyebrow}>SHARED REACT CONTEXT STORE</p>
            <h2 id="order-workbench-heading" className={`${styles.sectionHeading} type-condensed`}>
              CANONICAL ORDER &amp; BOOKING HANDOFF
            </h2>
          </div>
          <span className={styles.typeMeta} data-testid="live-opening-status">
            {openingLabel}
          </span>
        </div>

        <div className={styles.orderGrid}>
          <div className={styles.catalogList}>
            {sampleDishes.map((dish) => {
              const qty = getQuantity('dish', dish.id);
              return (
                <div key={dish.id} className={styles.catalogRow}>
                  <div className={styles.catalogMeta}>
                    <DietaryDot type={dish.dietary} />
                    <div>
                      <p className={styles.catalogName}>{dish.name}</p>
                      <p className={styles.catalogSub}>
                        {dish.categoryLabel} · In order: {qty}
                      </p>
                    </div>
                  </div>
                  <div className={styles.catalogActions}>
                    <span className={styles.priceTag}>
                      {formatInrFromPaise(dish.pricePaise)}
                    </span>
                    <button
                      type="button"
                      className={styles.btnPrimary}
                      onClick={() => addDish(dish.id, 1)}
                    >
                      Add {dish.name}
                    </button>
                  </div>
                </div>
              );
            })}

            {sampleCombo ? (
              <div className={styles.catalogRow}>
                <div className={styles.catalogMeta}>
                  <div>
                    <p className={styles.catalogName}>{sampleCombo.name}</p>
                    <p className={styles.catalogSub}>
                      Combo · {sampleCombo.summary} · In order:{' '}
                      {getQuantity('combo', sampleCombo.id)}
                    </p>
                  </div>
                </div>
                <div className={styles.catalogActions}>
                  <span className={styles.priceTag}>
                    {formatInrFromPaise(sampleCombo.pricePaise)}
                  </span>
                  <button
                    type="button"
                    className={styles.btnPrimary}
                    onClick={() => addCombo(sampleCombo.id, 1)}
                  >
                    Add {sampleCombo.name}
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          <aside className={styles.ticketCard} aria-label="Shared order ticket preview">
            <div className={styles.ticketHead}>
              <div>
                <p className={styles.sectionEyebrow} style={{ color: 'var(--color-sun-yellow-bright)' }}>
                  — <span data-testid="order-item-count">{itemCount}</span> ITEMS
                </p>
                <h3 className={`${styles.ticketTitle} type-condensed`}>YOUR TABLE</h3>
              </div>
              <button
                type="button"
                className={styles.ticketClear}
                onClick={clearOrder}
                disabled={itemCount === 0}
              >
                Clear order
              </button>
            </div>

            <div className={styles.ticketBody}>
              {lines.length === 0 ? (
                <p className={styles.typeMeta}>
                  Add a signature dish or combo on the left to verify canonical paise pricing and booking handoff.
                </p>
              ) : (
                lines.map((line) => (
                  <div key={line.key} className={styles.ticketLine}>
                    <span>
                      <strong>{line.quantity}×</strong> {line.name}
                    </span>
                    <span className={styles.catalogActions}>
                      <strong>{formatInrFromPaise(line.lineTotalPaise)}</strong>
                      <button
                        type="button"
                        className={styles.btnSmall}
                        aria-label={`Decrement ${line.name}`}
                        onClick={() => decrementItem(line.kind, line.id)}
                      >
                        −
                      </button>
                      <button
                        type="button"
                        className={styles.btnSmall}
                        aria-label={`Increment ${line.name}`}
                        onClick={() => incrementItem(line.kind, line.id)}
                      >
                        +
                      </button>
                    </span>
                  </div>
                ))
              )}
            </div>

            <div className={styles.ticketFooter}>
              <div className={styles.ticketTotalRow}>
                <span className={styles.typeMeta}>CANONICAL TOTAL</span>
                <span className={styles.ticketTotalAmount} data-testid="order-total">
                  {formatInrFromPaise(totalPaise)}
                </span>
              </div>
              <div className={styles.handoffBanner} data-testid="booking-handoff">
                {bookingHandoff.summaryText || 'Booking handoff: no items selected yet.'}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="media-primitives-heading">
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.sectionEyebrow}>SHARED PERFORMANCE PRIMITIVES</p>
            <h2 id="media-primitives-heading" className={`${styles.sectionHeading} type-condensed`}>
              LAZY VIDEO &amp; PROGRESSIVE DISH IMAGE
            </h2>
          </div>
          <span className={styles.typeMeta}>
            Reduced Motion: {prefersReducedMotion ? 'ON' : 'OFF'}
          </span>
        </div>

        <div className={styles.mediaGrid}>
          <div className={styles.mediaCard}>
            <div className={styles.dishPreviewBox}>
              <ProgressiveDishImage
                smallSrc={xlbAsset.smallSrc ?? xlbAsset.desktopSrc}
                largeSrc={xlbAsset.desktopSrc}
                alt="Truffle Xiao Long Bao"
                width={320}
                height={320}
                assetAvailable={xlbAsset.generationStatus === 'ready'}
              />
            </div>
            <ul className={styles.statusList}>
              <li>Asset ID: <code>{xlbAsset.id}</code></li>
              <li>Status: <code>{xlbAsset.generationStatus}</code> (stable 1:1 zero-CLS slot)</li>
              <li>Alpha preserved: Yes (transparent container)</li>
            </ul>
          </div>

          <div className={styles.mediaCard}>
            <LazyVideo
              desktopSrc={kitchenVideoAsset.desktopSrc}
              mobileSrc={kitchenVideoAsset.mobileSrc}
              posterSrc={kitchenVideoAsset.posterSrc}
              ariaLabel="The Kitchen wok station looping video"
              preloadMarginPx={600}
              assetAvailable={kitchenVideoAsset.generationStatus === 'ready'}
              onPlaybackStateChange={setVideoState}
            />
            <ul className={styles.statusList}>
              <li>Asset ID: <code>{kitchenVideoAsset.id}</code></li>
              <li>Observer state: <code data-testid="lazy-video-state">{videoState}</code></li>
              <li>Preload threshold: 600px (desktop 1080p / mobile 540p)</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

export function FoundationPreviewClient() {
  return (
    <OrderProvider>
      <OrderAndMediaWorkbench />
    </OrderProvider>
  );
}
