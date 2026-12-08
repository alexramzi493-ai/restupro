# THE WOK — Phase 1 Report: Engineering Foundation

**Status:** Phase 1 Complete (Awaiting Explicit Authorization for Phase 2)  
**Scope:** Engineering foundation only — design tokens, typography, typed domain data, media manifest contract, shared order store, pure animation math modules, performance primitives, editable SVG brand mark, minimal foundation preview, and automated verification.  
**Preserved Artifacts:** All 14 uploaded reference files in `/public/assets/aistudio/` and all 9 governing Phase 0 specification documents in `/docs/reference-analysis/` remain unmodified.

---

## 1. Files Created & Modified

### Modified Existing Files
| Path | Purpose |
|---|---|
| `/metadata.json` | Named the applet `"The Wok — Chinese Kitchen & Cocktail Bar"` with matching description while keeping required capabilities intact. |
| `/app/layout.tsx` | Configured self-hosted Google Fonts (`Archivo` variable with `wdth` axis, `Anton` 400, `Inter` variable) via `next/font/google`, exposed CSS font variables on `<html>`, and synced `<title>`, `<meta name="description">`, OpenGraph, Twitter metadata, and viewport export. |
| `/app/globals.css` | Defined the complete `:root` CSS Custom Properties design system (palette, 8 hero dish accent themes, typography, spacing, radii, shadows, z-index layers, motion durations/easings, safe-area insets), `.type-expanded` / `.type-condensed` utility classes, and `prefers-reduced-motion` safety rules. Preserved `@import "tailwindcss";` to avoid breaking existing PostCSS config. |
| `/hooks/use-mobile.ts` | Updated the starter hook to an SSR-safe `useSyncExternalStore` implementation to eliminate a pre-existing React 19 ESLint `react-hooks/set-state-in-effect` error so repository-wide linting passes cleanly. |

### Created Files
| Category | Path | Purpose |
|---|---|---|
| **Types & Data** | `/types/restaurant.ts` | Strict TypeScript interfaces for all entities (`Dish`, `FlavourMeter`, `DishIngredient`, `MenuCategory`, `CravingCategory`, `MenuChapter`, `ComboMeal`, `CocktailItem`, `DiningStripItem`, `SpecialOffer`, `WeeklyBarEvent`, `SeatingZone`, `DailyOpeningRule`, `MediaAssetEntry`, `BookingHandoffPayload`) with `ProvenanceTag` (`'observed' \| 'documented' \| 'provisional'`) and integer `pricePaise`. |
| **Types & Data** | `/data/mediaManifest.ts` | Typed 67-entry Media Asset Contract (`MEDIA_MANIFEST`) mapping every Phase 2 image, texture, cocktail, venue photo, video (desktop/mobile/poster), and SVG brand asset. Zero stock images or reference screenshots. |
| **Types & Data** | `/data/wokData.ts` | Single source of truth for all site content (25 dishes including 8 signature hero dishes, 5 categories, 10 cravings, 4 combos, 9 dining strips, 7 menu chapters sharing canonical dish prices, 8 cocktails, 4 offers, 8 bar events, 4 seating zones, 7 daily opening rules, contact info) plus `validateWokData()` referential integrity checker. |
| **Utilities** | `/lib/formatters.ts` | INR currency formatter from integer paise (`formatInrFromPaise`), 24h-to-12h clock formatting (`formatClock24`), live opening-hours evaluator (`getOpeningStatus` handling past-midnight spillover and closed weekdays), and upcoming booking date generator (`getUpcomingBookingDates`). |
| **Shared Order Store** | `/stores/orderReducer.ts` | Pure state reducer (`ADD_ITEM`, `INCREMENT_ITEM`, `DECREMENT_ITEM`, `REMOVE_ITEM`, `CLEAR_ORDER`, `HYDRATE_ORDER`), non-negative floor, invalid ID rejection, table slot assignment (`MAX_TABLE_SLOTS = 8`), and canonical derived selectors (`resolveOrderLines`, `selectItemCount`, `selectTotalPaise`, `buildBookingHandoff`). |
| **Shared Order Store** | `/stores/orderStore.tsx` | Split React Context (`OrderStateContext` + `OrderActionsContext`) to prevent unnecessary subscriber re-renders, plus SSR-safe `sessionStorage` persistence (`the-wok-order-v1`). |
| **Animation Modules** | `/animations/angleMath.ts` | Hero rotating circular table geometry, pointer-to-angle conversion, shortest-arc snapping, wrap-around dish indexing, and upright counter-rotation math. |
| **Animation Modules** | `/animations/bookMath.ts` | 3D Menu Book scroll-progress mapping, lerp settling, ease-in-out page turn curves, integer-snapped book centering, top-of-pile resting-leaf visibility, and zero-depth (`useFlat2D: true`) crispness guarantees. |
| **Animation Modules** | `/animations/reelMath.ts` | Sticky Cocktail Reel section height, horizontal translation target, dt-based lerp + clamped card wobble, and `0n / 08` active index calculation. |
| **Animation Modules** | `/animations/jellyPhysics.ts` | Spring-damper control-point simulation for the footer wave boundary, SVG path builder, idle detection, and reduced-motion bypass. |
| **Animation Modules** | `/animations/emberCanvas.ts` | DPR clamping (`<= 1.5`), pooled ember particle spawning/stepping, and single pre-blurred offscreen glow sprite generator for canvas rendering without per-frame shadow blur. |
| **Hooks** | `/hooks/useReducedMotion.ts` | SSR-safe `useSyncExternalStore` hook for `prefers-reduced-motion: reduce`. |
| **Hooks** | `/hooks/useInViewport.ts` | `IntersectionObserver` wrapper supporting custom `rootMargin`, `threshold`, and React Strict Mode safe cleanup. |
| **Hooks** | `/hooks/useCachedRect.ts` | `ResizeObserver`-backed cached element rect reader to avoid layout thrashing during scroll/pointer frames. |
| **Hooks** | `/hooks/useAnimationFrame.ts` | Pausable, idle-stopping `requestAnimationFrame` loop with `dt` clamping. |
| **Shared Components** | `/components/shared/LazyVideo.tsx` + `LazyVideo.module.css` | Progressive viewport-gated video component (600px preload margin, desktop 1080p vs mobile 540p/`saveData` switching, visibility play/pause gating, autoplay rejection handling, reduced-motion pause, safe `assetAvailable={false}` Phase 2 fallback). |
| **Shared Components** | `/components/shared/ProgressiveDishImage.tsx` + `ProgressiveDishImage.module.css` | Two-stage image loader preserving aspect ratio and alpha transparency, using off-thread `img.decode()` before swapping preview-to-full assets, with graceful fallback while Phase 2 assets are pending. |
| **Shared Components** | `/components/shared/DietaryDot.tsx` + `DietaryDot.module.css` | Accessible FSSAI-style Vegetarian / Non-Vegetarian square indicator. |
| **Layout / Brand** | `/components/layout/BrandLogo.tsx` + `/public/media/brand/logo-the-wok.svg` | Editable vector SVG brand mark (`THE WOK — CHINESE KITCHEN BY THE SEA`) with configurable color and subtitle visibility. |
| **Foundation Preview** | `/app/page.tsx`, `/components/shared/FoundationPreviewClient.tsx`, `/components/shared/FoundationPreview.module.css` | Minimal Server-Component-first Phase 1 preview validating typography, design tokens, editable brand SVG, data counts, live opening hours, shared order store interactions, `LazyVideo`, and `ProgressiveDishImage`. |
| **Testing Config** | `/playwright.config.mjs` | Zero-dependency Playwright configuration defining all 5 required viewport profiles (`desktop-1600`, `mobile-390-touch`, `small-mobile-320`, `tablet-768`, `large-desktop-1920`). |
| **Unit Tests** | `/tests/angleMath.test.ts`, `/tests/bookMath.test.ts`, `/tests/reelMath.test.ts`, `/tests/jellyAndEmber.test.ts`, `/tests/orderStore.test.ts`, `/tests/wokDataAndHours.test.ts` | 6 unit test suites (27 assertions/test cases total) using Node's built-in `node:test` and `node:assert/strict`. |

*Note on Section Subdirectories:* Under `/components/`, `layout/` and `shared/` are populated in Phase 1. Section-specific directories (`hero/`, `table-builder/`, `craving-strip/`, `kitchen/`, `dining-gallery/`, `menu-book/`, `cocktail-reel/`, `offers/`, `events/`, `booking/`, `footer/`) are intentionally deferred to Phase 3 so no empty placeholder modules or dead files are introduced prematurely.

---

## 2. Architectural Decisions

1. **Server Components by Default:** `/app/layout.tsx` and `/app/page.tsx` remain pure React Server Components. Only genuinely interactive leaves (`FoundationPreviewClient`, `OrderProvider`, `LazyVideo`, `ProgressiveDishImage`) declare `'use client'`.
2. **Zero Additional Runtime Packages:** Built strictly with Next.js App Router, React 19, TypeScript (`strict: true`), CSS Modules, CSS Custom Properties, native Pointer Events, `requestAnimationFrame`, `IntersectionObserver`, `ResizeObserver`, and SVG. Did **not** install GSAP, Three.js, Framer Motion, carousel libraries, or external state managers.
3. **Split React Context Order Store:** Separated `OrderStateContext` from `OrderActionsContext` so trigger buttons that only dispatch actions do not re-render whenever quantities change. Totals and item counts are always derived from canonical `wokData` prices—never stored redundantly in state.
4. **Integer Paise Currency Representation:** Every dish, combo, and cocktail price is stored as an integer in paise (`pricePaise = rupees * 100`) to guarantee zero floating-point rounding drift in subtotal calculations.
5. **Pure Animation Math Decoupling:** All five animation engines (`angleMath`, `bookMath`, `reelMath`, `jellyPhysics`, `emberCanvas`) are decoupled from React so they are deterministically unit-testable in Node and reusable across Phase 3 components.
6. **Strict Asset Provenance Separation:** Every media entry in `MEDIA_MANIFEST` specifies explicit dimensions, aspect ratio, alpha channel expectation, desktop/mobile paths, and `generationStatus: 'pending-phase-2'` (except the authored brand SVG). Neither reference screenshots nor generic stock photos are wired into runtime components.

---

## 3. Dependency Changes

- **Installed / Added:** None (`0` packages added).
- **Removed / Modified:** None (`package.json` was not modified).
- **Starter Template Note:** The existing starter `package.json` still includes pre-installed `motion` and `tailwindcss` packages; Phase 1 components do not import `motion` and rely on CSS Modules + CSS Custom Properties (`globals.css` retains `@import "tailwindcss";` solely for compatibility with the existing PostCSS pipeline).

---

## 4. Resolved Open Questions (Separate from Observed Reference Behavior)

The following approved Phase 1 product decisions are implemented explicitly in code and tagged separately from observed reference content (`provenance: 'provisional'` vs `'observed'` / `'documented'`):

| Topic | Approved Phase 1 Resolution | Implementation Location |
|---|---|---|
| **Food, Ingredient, Cocktail & Venue Photography** | Generate original assets using Google Nano Banana in Phase 2 (not Phase 1). | `/data/mediaManifest.ts` (`pending-phase-2`) |
| **Kitchen Videos** | Generate via Veo or use appropriately licensed footage in Phase 2. | `/data/mediaManifest.ts` (`veo-kitchen-videos`) |
| **Brand Assets** | Editable SVG assets created in-repo, subject to brand usage rights. | `/components/layout/BrandLogo.tsx`, `/public/media/brand/logo-the-wok.svg` |
| **Language & Currency** | English copy matching reference; INR (`₹`) stored in integer paise. | `/data/wokData.ts`, `/lib/formatters.ts` |
| **Unknown Prices & Flavour Scores** | Explicitly documented provisional data tagged `provenance: 'provisional'`. | `/data/wokData.ts` |
| **Opening Hours** | Single configurable source of truth with provisional schedule (`Mon Closed`, `Tue–Thu 6:30 PM – 1 AM`, `Fri–Sat 6:30 PM – 2 AM`, `Sun 5 PM – 1 AM`). | `OPENING_HOURS` in `/data/wokData.ts` + `getOpeningStatus()` in `/lib/formatters.ts` |
| **Choose by Craving CTA** | Will navigate to and select the matching menu category (Phase 3 UI wiring). | `CRAVING_CATEGORIES[*].targetCategoryId` in `/data/wokData.ts` |
| **Explore the Venue CTA** | Will navigate to the Dining section (`#dining`). | Documented for Phase 3 hero/nav wiring |
| **Book in 3D CTA** | Preserve visual control in Phase 3, but explicitly mark 3D booking unavailable / out of scope. | Documented for Phase 3 header/booking wiring |
| **Mobile Navigation** | Implement reference-consistent accessible navigation in Phase 3. | Documented for Phase 3 navbar wiring |
| **Reservations, Auth, Payments, DB** | Out of scope for frontend reconstruction; never present a simulated reservation as a real confirmed booking. | `BookingHandoffPayload` carries only explicit `preOrderSummary` text; no backend/DB/Firebase added. |

---

## 5. Data Schema Summary

- **Canonical Catalog (`/data/wokData.ts`):**
  - `DISHES`: **25** total dishes (`8` signature Hero dishes with per-dish accent theme, 3-axis flavour scores, 3 flyout ingredient cutouts, and story copy; plus `17` additional category dishes covering Starters, Wok, Roast, Noodles & Rice, and Sweets).
  - `MENU_CATEGORIES`: **5** table-builder tabs (`To Start`, `From the Wok`, `From the Roast`, `Noodles & Rice`, `Something Sweet`).
  - `CRAVING_CATEGORIES`: **10** visual craving items mapped cleanly to `targetCategoryId` or `'bar'`.
  - `COMBO_MEALS`: **4** Kitchen combo cards (`Dim Sum Party Box`, `Roast Duck Feast`, `Wok & Spritz for Two`, `Sunset Table for Six`) with observed prices and savings.
  - `DINING_STRIPS`: **9** accordion strips with vertical labels and editorial descriptions.
  - `MENU_CHAPTERS`: **7** menu book spreads (`Cover` through `Tasting`), sharing canonical dish pricing via `dishPrice()` so prices never diverge between the Menu Book and Set Your Own Table.
  - `COCKTAILS`: **8** signature bar cocktails (`01`–`08`).
  - `SPECIAL_OFFERS`: **4** promotional banners (`Wok Wednesday`, `Dim Sum Brunch Feast`, `Roast Duck Supper`, `Sunset Cocktails`).
  - `WEEKLY_BAR_EVENTS`: **8** mood/nightlife cards for *Every Night Has a Mood*.
  - `SEATING_ZONES`: **4** booking seating zone cards (`Bar Counter`, `Terrace`, `Lounge`, `Sunset Deck`).
  - `OPENING_HOURS`: **7** daily rules with explicit past-midnight `closesNextDay` flag.
- **Provenance Tracking:** Observed reference prices/descriptions (e.g., `Truffle Xiao Long Bao ₹595`, `Red Oil Wontons ₹475`, `Kung Pao Prawns ₹895`, `Dan Dan Noodles ₹545`, `Mango Pomelo Sago ₹395`, `Dim Sum Party Box ₹1,690`, etc.) are tagged `'observed'`; non-visible menu prices, flavour scores not shown in reference frames, and opening hours are tagged `'provisional'`.
- **Integrity Guard:** `validateWokData()` verifies unique IDs, positive integer paise pricing, valid `mediaId` references into `MEDIA_MANIFEST`, and valid cross-references between chapters, categories, cravings, and dishes.

---

## 6. Shared Store Implementation Summary

- **Location:** `/stores/orderReducer.ts` + `/stores/orderStore.tsx`
- **Supported Actions:** `ADD_ITEM`, `INCREMENT_ITEM`, `DECREMENT_ITEM`, `REMOVE_ITEM`, `CLEAR_ORDER`, `HYDRATE_ORDER`.
- **Safeguards:**
  - Rejects unknown dish/combo IDs safely without corrupting state.
  - Floors quantities at `0` and automatically removes line items when decremented to `0`.
  - Assigns deterministic visual slots (`0..7`, `MAX_TABLE_SLOTS = 8`) for the Set Your Own Table platter, reusing freed slots when items are removed.
  - Recomputes `itemCount`, `totalPaise`, formatted INR totals, and `BookingHandoffPayload` purely via selectors against `ORDERABLE_CATALOG`.
  - Persists items to `sessionStorage` (`the-wok-order-v1`) on the client without hydration mismatch.

---

## 7. Animation Modules Summary

| Module | Responsibilities | Key Guarantees |
|---|---|---|
| `/animations/angleMath.ts` | Circular table item coordinates, pointer drag-to-rotation delta, shortest-arc snap, dish upright counter-rotation, wrap-around indexing. | Normalized `[0, 360)` output with `-0` guarded to `+0`; shortest angular delta bounded to `[-180, 180]`. |
| `/animations/bookMath.ts` | Scroll progress mapping, dt-clamped lerp, smooth page-turn easing, resting-leaf visibility culling, integer-snapped centering, chapter jump offsets. | Enforces `useFlat2D: true` on non-turning resting leaves (preventing blurred subpixel 3D text) and hides buried stack leaves. |
| `/animations/reelMath.ts` | Sticky reel height, normalized scroll progress, horizontal track `translateX`, dt-based lerp + velocity-clamped tilt wobble, `0n / 08` label formatter. | Safe single-card/zero-overflow behavior and bounded wobble angle. |
| `/animations/jellyPhysics.ts` | 1D vertical spring-damper wave nodes, SVG cubic/quadratic curve builder, velocity/displacement idle detection. | Stops rAF automatically when settled; snaps cleanly to flat rest state when `reducedMotion: true`. |
| `/animations/emberCanvas.ts` | Canvas DPR clamping (`<= 1.5`), particle pool lifecycle, pre-blurred offscreen radial glow sprite factory. | Eliminates per-frame `ctx.shadowBlur` GPU stalls. |

---

## 8. Performance Primitives Summary

- **`useReducedMotion`**: SSR-safe subscription to `(prefers-reduced-motion: reduce)`.
- **`useInViewport`**: `IntersectionObserver` visibility detector with Strict Mode safe disconnect.
- **`useCachedRect`**: `ResizeObserver`-cached `DOMRect` hook preventing synchronous layout reflow inside rAF/scroll callbacks.
- **`useAnimationFrame`**: Frame loop with `enabled` gate and max `dt` clamp (`<= 50ms`) to prevent physics explosions after background tab switches.
- **`LazyVideo`**: Mounts `<source>` only within `preloadMarginPx` (default `600px`), chooses desktop 1080p vs mobile 540p/`navigator.connection.saveData`, plays only when visible and not reduced-motion, handles autoplay promise rejections silently, and renders a clean static fallback when `assetAvailable={false}`.
- **`ProgressiveDishImage`**: Enforces aspect ratio and transparent alpha layout, preloads and decodes (`img.decode()`) the high-res image off the main thread before fading over the low-res preview, and renders a clean placeholder surface while Phase 2 media is pending.
- **`DietaryDot`**: Semantic veg/non-veg FSSAI marker with accessible `aria-label`.

---

## 9. Actual Verification & Test Results

All checks below were executed against the final Phase 1 codebase:

| Verification Check | Command / Tool | Status | Exact Result |
|---|---|---|---|
| **Unit Tests** | `npx --yes tsx --test tests/*.test.ts` | **PASS** | **27 / 27 tests passed, 0 failed** across 6 suites (`angleMath`, `bookMath`, `reelMath`, `jellyAndEmber`, `orderStore`, `wokDataAndHours`). |
| **TypeScript Strict Check** | `npx tsc --noEmit` | **PASS** | Exit code `0` (`0` errors). |
| **Production Build** | `compile_applet` (`next build`) | **PASS** | Production bundle compiled cleanly (`0` build errors). |
| **ESLint** | `lint_applet` (`eslint .`) | **PASS** | `0` errors, `0` warnings. |
| **Desktop Browser Smoke, Hydration & Order Flow** | `playwright-cli` at `1600×900` on `http://localhost:3000` | **PASS** | Zero console errors, zero console warnings, zero hydration mismatches; `scrollWidth (1600) === innerWidth (1600)` (no horizontal overflow); `Archivo` & `Anton` loaded; verified `BrandLogo` SVG unclipped after initial sizing fix; verified Order Store add (`2× XLB + 1× Party Box = 3 items / ₹2,880`), decrement (`2 items / ₹2,285`), clear (`0 items / ₹0`), and booking handoff string; verified `LazyVideo` awaiting-asset fallback with zero 404 network errors. |
| **Mobile Browser Smoke Check** | `playwright-cli` at `390×844` on `http://localhost:3000` | **PASS** | `scrollWidth (390) === innerWidth (390)` (no horizontal overflow); clean single-column responsive layout. |
| **5-Viewport Playwright Test Runner (`npx playwright test`)** | `/playwright.config.mjs` | **NOT RUN** | `@playwright/test` is intentionally not installed as an npm package in Phase 1 (the container provides global `playwright-cli` instead). `320px`, `768px`, and `1920×1080` captures are deferred to Phase 3 when the full multi-section layout exists. |

---

## 10. Known Limitations & Remaining Risks

### Known Limitations
1. **Phase 2 Media Assets Pending:** 66 of 67 `MEDIA_MANIFEST` entries are marked `'pending-phase-2'` and do not exist in `/public/media/` yet; UI primitives currently render safe fallback states without broken images or network 404s.
2. **Typography Fallbacks:** CJK characters (`镬气`, `点心`, `菜单`, etc.) use zero-download system CJK stacks (`--font-cjk`) rather than shipping multi-megabyte CJK webfonts. An editorial cursive/brush script accent font (seen on phrases like *"Hand-folded"* in the offers reference) is not bundled yet and can be evaluated in Phase 3.
3. **Out-of-Scope Features:** 3D seat selection (`Book in 3D`), real reservation submission backend, authentication, payments, and database persistence are intentionally excluded.
4. **No Full Homepage Sections Yet:** `/app/page.tsx` currently renders only the Phase 1 Foundation Preview; the 13 full visual sections belong to Phase 3.

### Remaining Risks
1. **Visual Cohesion of Phase 2 Assets:** Hero rotating flat-lays and ingredient cutouts require uniform overhead lighting, matched scale, and clean alpha channels so dishes align naturally on the linen turntable.
2. **Video Payload & Decoding Budgets:** The three Phase 2 kitchen videos (`kitchen-line`, `station-fire`, `station-steam`) must be encoded cleanly into both 1080p desktop and 540p mobile MP4 variants with lightweight WebP posters to respect mobile bandwidth budgets.
3. **Scroll-Linked Performance on Mobile Touch:** Sticky scroll-scrubbed sections (Menu Book and Cocktail Reel) will require dedicated `390×844` and `320×568` visual/interaction testing once built in Phase 3.

---

## 11. Phase 2 Asset Requirements Summary

Phase 2 will populate the **66 pending entries** in `/data/mediaManifest.ts` across six focused production batches:

| Batch / Session | Count | Target Directory | Asset Notes |
|---|---|---|---|
| **Nano Banana Session 1 — Food Flat-Lays, Ingredients & Linen** | 23 (`8` hero dishes in `-lg`/`-sm`, `14` ingredient cutouts, `1` seamless linen tile) | `/public/media/food/`, `/public/media/ingredients/`, `/public/media/textures/` | True overhead `90°` flat-lays, transparent WebP alpha for dishes & ingredients, seamless tileable warm linen texture. |
| **Nano Banana Session 2 — Craving Cutouts** | 4 (`cocktails`, `gimlets`, `mocktails`, `tea`) | `/public/media/food/` | `256×256` transparent studio cutouts matching the food flat-lay lighting. |
| **Nano Banana Session 3 — Culinary & Dining Photography** | 13 (`4` combo cards + `9` dining strips, desktop & mobile sizes) | `/public/media/dining/` | Cohesive moody warm dining editorial photography; strips double as Menu Book spread photography. |
| **Nano Banana Session 4 — Coherent Fictional Venue & Nightlife** | 15 (`4` seating zones, `3` booking editorial slides, `8` *Every Night Has a Mood* cards) | `/public/media/dining/` | Single coherent coastal Chinese kitchen & cocktail bar architectural identity. |
| **Nano Banana Session 5 — Cocktail Reel** | 8 (`cocktail-01` through `cocktail-08`, desktop & mobile sizes) | `/public/media/cocktails/` | `3:4` vertical moody bar glassware photography with warm amber/crimson rim lighting. |
| **Veo / Licensed Kitchen Videos** | 3 (`kitchen-line`, `station-fire`, `station-steam` — each with desktop 1080p MP4, mobile 540p MP4, and WebP poster) | `/public/media/videos/` | Seamless 6–10s muted looping clips of wok flames and bamboo dim sum steam. |

*(1 additional entry — `brand-logo-wok` — is already completed as an editable SVG at `/public/media/brand/logo-the-wok.svg`.)*

---

## 12. Recommended Next Actions

1. Review this Phase 1 Foundation Report and confirm sign-off on the data contracts, provisional values, and engineering architecture.
2. Authorize **Phase 2 (Visual Asset Production)** to generate, optimize, and verify the 66 pending media assets into `/public/media/*` and update their status in `/data/mediaManifest.ts` to `'ready'`.
3. Only after Phase 2 assets are verified, authorize **Phase 3 (Full Homepage Section Reconstruction & Visual Verification)** across all desktop and mobile viewports.
