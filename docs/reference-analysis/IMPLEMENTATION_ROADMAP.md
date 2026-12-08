# IMPLEMENTATION ROADMAP — THE WOK

> Dependency-aware, vertical-slice implementation schedule. Each phase defines concrete deliverables, complexity ratings, unit tests, and desktop (`1600×900`) + mobile (`390×844`) visual verification gates.
>
> **Gate Reminder:** Implementation does **NOT** begin until user explicitly approves this architecture and clarifies open asset/content questions.

---

## Phase 1: Design System, Data Layer & Shared Primitives *(Complexity: Medium)*
- **Dependencies:** Approval of `OPEN_QUESTIONS.md` (notably asset strategy & menu copy completion).
- **Deliverables:**
  - `app/globals.css` (`:root` color, spacing, radius, and shadow tokens), `next/font/google` (`Archivo`, `Anton`, `Inter`) in `app/layout.tsx`.
  - `data/types.ts` and single-source-of-truth `data/wokData.ts`.
  - `stores/orderStore.tsx` (shared cart/pre-order state across Hero, Set Your Own Table, Combos, and Booking).
  - Pure math modules & `node:test` suites (`angleMath.ts`, `bookMath.ts`, `reelMath.ts`, `formatters.ts`).
  - Shared primitives (`LazyVideo`, `ProgressiveDishImage`, `DietaryDot`, `BrandLogo`, `useCachedRect`, `useInViewport`, `useReducedMotion`).
- **Acceptance Gate:** `node --test` passes 100%; fonts load in a single clean batch; order store correctly computes totals and formats pre-order strings.

## Phase 2: Asset Production & Media Pipeline *(Complexity: High — Creative/External)*
- **Dependencies:** Phase 1 data manifest finalized.
- **Deliverables:**
  - Google Nano Banana Session 1 (linen + 8 transparent overhead dishes + 4×4 loose ingredient sprite sheet) processed into `*-sm.webp` (`320px`) & `*-lg.webp` (`1024px`).
  - Sessions 2–5 (craving cutouts, dining/combo/booking/mood editorial photos, 8 cocktail cards) converted to WebP desktop + mobile widths.
  - 3 kitchen videos (`kitchen-line`, `station-fire`, `station-steam`) encoded into desktop 1080p + mobile 540p muted H.264 MP4s with WebP poster frames.
- **Acceptance Gate:** Zero missing/broken local asset paths; every food flat-lay matches top-left lighting & stoneware framing; every video has both desktop/mobile encodes and poster.

## Phase 3: Global Chrome, Intro Loader & Hero Rotating Table *(Complexity: Very High)*
- **Dependencies:** Phase 1 + Phase 2 Session 1 food assets.
- **Deliverables:**
  - `FloatingNav` (desktop glass pill + scroll-spy + mobile hamburger drawer) and `BottomTicker`.
  - `IntroLoader` (flame SVG + pre-blurred canvas ember sprite + circular iris reveal).
  - `HeroTableSection`: 8-dish rotating table, counter-rotation, pointer drag + momentum snap, dynamic per-dish background hue, live `OpenStatusPill`, progressive decode-swap, and `"VIEW THE DISH"` zoom + ingredient flyouts + 5-axis Flavour Meter + `ADD TO YOUR TABLE`.
- **Acceptance Gate:** Visual parity check against `01-hero-rotating-table.png` & video `00:00–00:10` on `1600×900` and `390×844`; smooth 60fps pointer drag and crisp dish zoom.

## Phase 4: Set Your Own Table, Choose by Craving & Kitchen Combos *(Complexity: High)*
- **Dependencies:** Phase 1 (`orderStore`, `LazyVideo`) + Phase 2 Session 1–3 assets.
- **Deliverables:**
  - `SetYourOwnTable` (wooden-rimmed table with drop-bounce animations & `×n` badges, 5 category tabs, tilted serrated `YOUR TABLE` receipt ticket, mobile horizontal card row + sticky summary bar).
  - `CravingStrip` (10-category quick jump strip).
  - `KitchenSection` (lazy full-bleed wok video card + 4 overlapping combo cards with ratings, savings pills, and `Add to my booking`).
- **Acceptance Gate:** Visual parity check against `02-set-your-own-table.png`, `03-kitchen.png`, and video `00:10–00:21`; adding dishes/combos updates ticket live and persists to Booking.

## Phase 5: Dining Strips & Interactive 3D Menu Book *(Complexity: Very High)*
- **Dependencies:** Phase 1 (`bookMath`, `useCachedRect`) + Phase 2 Session 3 assets.
- **Deliverables:**
  - `DiningStrips` (9 expanding vertical panels on desktop hover; vertical stack with scroll-opening + tap-override lock on mobile).
  - `MenuBookSection` (closed leather cover + 6 double-sided CSS 3D turning leaves, zero-depth flat-page text sharpness fix, whole-pixel centering, chapter chips, mobile single-page mode with CJK chips and zero dead-space exit).
- **Acceptance Gate:** Visual parity check against `04-dining-strips.png`, `07-menu-book.png`, and video `00:21–00:33`; text on resting book pages is razor sharp on both laptop and phone; mobile strip tap is never overridden until >1/3 viewport scroll.

## Phase 6: Book a Table, Cocktail Reel & Special Offers *(Complexity: Very High)*
- **Dependencies:** Phase 1 (`orderStore`, `reelMath`, `jellyPhysics`) + Phase 2 Session 4–5 assets.
- **Deliverables:**
  - `BookingSection` (dark rounded card, rotating venue photo panel, live white `YOUR TABLE` ticket, disabled closed dates, seat zone cards, carried-over pre-order banner, `"REQUESTED"` confirmation stamp, mobile cover-header layout).
  - `CocktailReelSection` (interactive SVG `JellyRibbon`, typewriter `"WILDLY/SERIOUSLY DELICIOUS."` heading, pinned vertical-to-horizontal scroll across 8 tilted cocktail cards with scroll-velocity wobble + `0n / 08` bar).
  - `OffersCarousel` (rounded crimson sunburst promo slider with diagonal wipe transition, arrows, 4 dots, portrait mobile layout).
- **Acceptance Gate:** Visual parity check against `05-cocktail-reel.png`, `06-offers.png`, and video `00:33–00:47`; pre-order flows seamlessly from Section 02 to Section 06; jelly ribbon stays bound to Cocktail Reel on both desktop & mobile.

## Phase 7: Every Night Has a Mood, Fire & Steam & Footer *(Complexity: High)*
- **Dependencies:** Phase 1 (`LazyVideo`) + Phase 2 Session 4 & videos.
- **Deliverables:**
  - `MoodGallerySection` (crimson rounded section, CSS infinite marquee of tilted bar-night cards, hover/tap lift + details drawer + pause on open).
  - `FireSteamSection` (slanted/outlined background marquees, dual lazy video `clip-path` comparison wiper, ambient auto-sweep until touched, pointer/touch/keyboard drag handle, 3D seat mini-card, vertical mobile layout).
  - `Footer` (rounded crimson footer with 4-col desktop / stacked mobile layout).
- **Acceptance Gate:** Visual parity check against `08-fire-and-steam.png`, `09-every-night-has-a-mood.png`, and video `00:48–00:59`.

## Phase 8: Full-Site Performance Pass, QA Automation & Polish *(Complexity: Medium)*
- **Dependencies:** Phases 1–7 complete.
- **Deliverables:**
  - Automated Playwright visual + interaction suite (`1600×900` & `390×844` touch profile).
  - Network/FPS audit verifying zero video downloads on initial load, 540p mobile video selection, zero console/404 errors, `prefers-reduced-motion` support, and keyboard accessibility.
  - Final side-by-side visual diff refinement against all 9 screenshots and video timestamps.

---

## Complexity Summary by Section

| Section | Estimated Complexity | Primary Engineering Drivers |
|---|---|---|
| 00. Intro Loader | Medium | Canvas pre-blurred ember sprite + circular iris `clip-path` reveal |
| 01. Hero — Rotating Food Table | **Very High** | Circular drag/snap physics, counter-rotation, decode-swap images, ingredient flyouts, 5-axis Flavour Meter |
| 02. Set Your Own Table + Craving Strip | High | Shared order store, radial slot drop-bounce, duplicate badges, serrated receipt, mobile horizontal adaptation |
| 03. The Kitchen & Combo Cards | Medium | Viewport-gated dual-res video, overlapping responsive 4-card grid / mobile carousel |
| 04. Dining at The Wok | Medium-High | Smooth 9-panel desktop accordion + mobile scroll-vs-tap lock state machine |
| 05. Interactive 3D Menu Book | **Very High** | Scroll-pinned 3D leaf flips, zero-depth text sharpness optimization, mobile single-page + exit pull-up |
| 06. Book a Table | High | Dynamic closed-day calendar, live ticket mirroring, slideshow, pre-order handoff, distinct mobile cover layout |
| 07. Cocktail Reel + Jelly Ribbon | **Very High** | Pinned vertical-to-horizontal lerp + scroll-velocity card wobble + interactive SVG spring-chain Jelly Ribbon |
| 08. Special Offers Carousel | Medium | Sunburst composition, floating ingredients, diagonal wipe transition, responsive portrait card |
| 09. Every Night Has a Mood | Medium-High | Seamless CSS marquee + hover/tap card straighten/lift/expand drawer with clean pause/resume |
| 10. Fire & Steam Comparison | High | Dual lazy synced videos, compositor `clip-path` wipe, auto-sweep -> pointer/touch handoff, outlined marquees |
| 11. Footer & Persistent Chrome | Low-Medium | Glass floating scroll-spy nav, mobile drawer, seamless bottom ticker, crimson rounded footer |
