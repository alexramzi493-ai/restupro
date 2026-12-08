# TECHNICAL ARCHITECTURE — THE WOK (NEXT.JS APP ROUTER)

> **Stack Policy:** Next.js 15+ (App Router), React 19, TypeScript, CSS Modules (`*.module.css`), CSS Custom Properties, inline SVG, CSS 2D/3D Transforms, Pointer Events, `requestAnimationFrame`, `IntersectionObserver`, and `ResizeObserver`.
>
> **Zero Unnecessary Libraries:** GSAP, Three.js, Framer Motion (`motion`), and external carousel/flipbook libraries are **NOT** introduced. Every motion system in the original vanilla JS website is reconstructed natively with clean TypeScript hooks and CSS Modules for maximum FPS, minimal bundle weight, and deterministic control. *(Note: `motion` exists in starter `package.json` but will not be imported unless a specific future need justifies it.)*

---

## 1. Directory & Module Structure

```text
app/
  layout.tsx                    # Root layout, Google Fonts (Archivo, Anton, Inter), metadata
  page.tsx                      # Server Component assembling all 12 sections + structured data
  globals.css                   # Design tokens (:root custom properties), resets, typography helpers

components/
  layout/
    IntroLoader.tsx             # Section 00: Flame logo, canvas ember sprites, iris clip-path exit
    IntroLoader.module.css
    FloatingNav.tsx             # Desktop glass pill nav + active scroll-spy + Mobile slide drawer
    FloatingNav.module.css
    BottomTicker.tsx            # Fixed bottom seamless crimson announcement ticker
    BottomTicker.module.css
    BrandLogo.tsx               # Reusable animated SVG "THE WOK" flame wordmark

  hero/
    HeroTableSection.tsx        # Section 01: Container, dynamic dish theme bg, keyboard/aria state
    RotatingTable.tsx           # Circular 8-dish platter, pointer drag + snap, counter-rotation
    DishInfoPanel.tsx           # Default title/price/arrows vs expanded Flavour Meter & pairings
    IngredientFlyout.tsx        # Radial loose ingredient sprites + dark callout pills
    OpenStatusPill.tsx          # Live opening hours indicator
    Hero.module.css

  table-builder/
    SetYourOwnTable.tsx         # Section 02: 3-column desktop / stacked mobile orchestrator
    InteractivePlatter.tsx      # Wooden-rimmed linen table, drop-bounce slot positioning, ×n badges
    DishCategoryList.tsx        # Filter tabs + dish rows (desktop) / snap cards (mobile)
    OrderTicket.tsx             # Tilted receipt card w/ serrated edge, live INR math, barcode stub
    CravingStrip.tsx            # Section 02b: "CHOOSE BY craving" 10-category quick-jump bar
    TableBuilder.module.css

  kitchen/
    KitchenSection.tsx          # Section 03: Lazy kitchen video hero + 4 overlapping combo cards
    ComboCard.tsx               # Reusable combo card w/ rating, savings pill, Add-to-booking CTA
    Kitchen.module.css

  dining-gallery/
    DiningStrips.tsx            # Section 04: 9 expanding vertical strips (desktop hover / mobile tap+scroll)
    DiningStrips.module.css

  menu-book/
    MenuBookSection.tsx         # Section 05: Pinned scroll container + chapter chips bar
    BookStage.tsx               # 3D CSS rotateY leaf stack, flat-layer sharpness optimization
    BookLeaf.tsx                # Front/back faces (photo left, dish list + veg icons + leaders right)
    MobileSingleBook.tsx        # Mobile single-page width mode + bottom CJK icon chips
    MenuBook.module.css

  booking/
    BookingSection.tsx          # Section 06: Dark rounded card, slideshow, date/time/zone form
    LiveBookingTicket.tsx       # Desktop floating white boarding pass + "REQUESTED" stamp
    Booking.module.css

  cocktail-reel/
    CocktailReelSection.tsx     # Section 07: Pinned scroll-to-horizontal track + velocity wobble
    TypewriterHeading.tsx       # Cycling "SERIOUSLY / DANGEROUSLY / MUCH TOO / WILDLY" + DELICIOUS.
    JellyRibbon.tsx             # Interactive SVG wavy ribbon with pointer spring physics
    CocktailReel.module.css

  offers/
    OffersCarousel.tsx          # Section 08: Crimson sunburst slider w/ diagonal wipe transition
    Offers.module.css

  mood-gallery/
    MoodGallerySection.tsx      # Section 09: Infinite auto-scrolling tilted bar-night cards + expand drawer
    MoodCard.tsx
    MoodGallery.module.css

  fire-steam/
    FireSteamSection.tsx        # Section 10: Dual lazy videos, clip-path wiper, auto-sweep, outlined marquees
    FireSteam.module.css

  footer/
    Footer.tsx                  # Section 11: Rounded crimson footer (4-col desktop / stacked mobile)
    Footer.module.css

  shared/
    LazyVideo.tsx               # Viewport-gated dual-resolution (desktop/540p mobile) video component
    ProgressiveDishImage.tsx    # Small-first -> decode()-gated high-res image swap component
    DietaryDot.tsx              # Veg (green) / Non-veg (crimson) FSSAI indicator

animations/
  rafLoop.ts                    # Shared pausable rAF controller with idle threshold detection
  angleMath.ts                  # Pure functions: angle wrap, shortest-arc delta, nearest-slot snap
  bookMath.ts                   # Pure functions: scroll progress -> leaf t, lift, shadow, centering px
  reelMath.ts                   # Pure functions: vertical scroll -> horizontal x, velocity wobble, active index
  jellyPhysics.ts               # Pure spring-chain solver for SVG Bézier ribbon points
  emberCanvas.ts                # Pre-blurred sprite ember emitter for IntroLoader

hooks/
  useCachedRect.ts              # Measures element top/height once; updates only via ResizeObserver
  useInViewport.ts              # IntersectionObserver hook (supports rootMargin & threshold)
  useReducedMotion.ts           # Reactive prefers-reduced-motion media query hook
  useViewportMode.ts            # Breakpoint detection (mobile < 768px, tablet, desktop)
  useActiveSection.ts           # Scroll-spy for FloatingNav active yellow pill

stores/
  orderStore.tsx                # Shared React Context + useReducer for Table Builder + Hero + Combos -> Booking pre-order

data/
  wokData.ts                    # Single source of truth: dishes, ingredients, combos, dining strips, menu chapters, cocktails, offers, bar nights, hours, venue info
  types.ts                      # Strict TypeScript interfaces for every domain entity

lib/
  formatters.ts                 # INR currency formatter (₹5,385), live opening-hours calculator, next-N-days date generator

tests/
  angleMath.test.ts             # node:test unit tests for Hero table wrap/snap math
  bookMath.test.ts              # node:test unit tests for Menu Book leaf transforms & flat-snap logic
  reelMath.test.ts              # node:test unit tests for Cocktail Reel clamping & wobble
  orderStore.test.ts            # node:test unit tests for totals, duplicate badges, pre-order summary
  openingHours.test.ts          # node:test unit tests for live Open/Closed status & closed weekdays
```

---

## 2. Core Data Models (`data/types.ts`)

Single source of truth matching `HOW-WE-MADE.md` ("Every dish, price, cocktail, bar night, opening hour and offer lives in one data file"):

```ts
export type DietaryType = 'veg' | 'non-veg';
export type TableCategoryId =
  | 'to-start'
  | 'from-the-wok'
  | 'from-the-roast'
  | 'noodles-and-rice'
  | 'something-sweet';

export interface FlavourProfile {
  tagline: string;          // e.g. "Fiery, tangy, nutty"
  heat: number;             // 0..5
  umami: number;            // 0..5
  sweet: number;            // 0..5
  tang: number;             // 0..5
  smoke: number;            // 0..5
}

export interface IngredientCallout {
  id: string;
  label: string;            // e.g. "Red chilli"
  note: string;             // e.g. "SLOW HEAT"
  spriteSrc: string;
  angleDeg: number;         // radial flyout vector
  distancePct: number;
}

export interface Dish {
  id: string;
  name: string;
  titleLine1: string;       // e.g. "KUNG PAO"
  titleLine2: string;       // e.g. "PRAWNS"
  category: TableCategoryId;
  categoryLabel: string;    // e.g. "FROM THE WOK"
  description: string;
  priceInr: number;
  dietary: DietaryType;
  imageSm: string;
  imageLg: string;
  isSignatureHero?: boolean;
  heroTheme?: { bgInner: string; bgOuter: string; haloColor: string };
  flavour?: FlavourProfile;
  onThePlate?: string[];
  allergens?: string[];
  pairing?: string;
  ingredients?: IngredientCallout[];
}

export interface OrderLine {
  id: string;               // dishId or comboId
  kind: 'dish' | 'combo';
  name: string;
  unitPriceInr: number;
  quantity: number;
  imageSm?: string;
  slotIndex?: number;       // deterministic table slot (0..7)
}
```

---

## 3. Server vs. Client Boundary Strategy

- **`app/page.tsx`** remains a **Server Component** importing static `wokData.ts` and passing serializable props down to leaf interactive Client Components (`'use client'`).
- **Static Server Components:** `Footer`, `CravingStrip` shell, section typography headers, and semantic landmarks ship minimal client JS.
- **Client Leaf Components:** Only interactive shells (`HeroTableSection`, `SetYourOwnTable`, `LazyVideo`, `DiningStrips`, `MenuBookSection`, `BookingSection`, `CocktailReelSection`, `OffersCarousel`, `MoodGallerySection`, `FireSteamSection`, `FloatingNav`, `IntroLoader`) carry `'use client'`.
- **No Fake Backend:** Reservation submission validates locally, stamps the live ticket `"REQUESTED"`, and presents a clear client-side booking request confirmation without fabricating network endpoints or database claims.

---

## 4. Animation Lifecycle, Cleanup & Accessibility

1. **Zero Layout Thrashing:** All scroll-driven components (`MenuBookSection`, `CocktailReelSection`, `FloatingNav`, `DiningStrips`) measure DOM offsets **once** via `useCachedRect` and re-measure solely on `ResizeObserver` callbacks.
2. **Off-Screen Hibernation:** Every `requestAnimationFrame` loop (`MenuBook`, `CocktailReel`, `JellyRibbon`, `FireSteam` auto-sweep, `IntroLoader` embers) subscribes to `useInViewport` and cancels `cancelAnimationFrame` immediately when off-screen or converged.
3. **Listener Hygiene:** Every `pointermove`, `pointerup`, `scroll`, `keydown`, `ResizeObserver`, and `IntersectionObserver` listener returns an explicit cleanup function inside `useEffect`.
4. **Reduced Motion (`prefers-reduced-motion: reduce`):**
   - Disables intro iris wipe, auto-sweeping Fire/Steam handle, jelly ripple, typewriter cycling (shows static `"SERIOUSLY DELICIOUS."`), card wobble, and continuous CSS marquee scrolling (allowing horizontal scroll/swipe instead).
5. **Keyboard & Screen Reader Accessibility:**
   - Hero table: `aria-roledescription="carousel"`, arrow buttons + keyboard Left/Right.
   - Menu book: chapter buttons act as accessible tab/anchor controls; semantic heading & dish list markup readable by screen readers.
   - Fire & Steam wiper: `role="slider"`, `aria-label="Compare Fire and Steam kitchen stations"`, `aria-valuemin={8}`, `aria-valuemax={92}`, `aria-valuenow={splitPct}`.
   - Booking form: explicit `<label>` associations, `aria-disabled` on closed days, `aria-live="polite"` confirmation region.
