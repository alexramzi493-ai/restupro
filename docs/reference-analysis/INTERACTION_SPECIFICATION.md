# INTERACTION & ANIMATION SPECIFICATION — THE WOK

> Grounded directly in `PSEUDOCODE_78e40477.md`, `HOW-WE-MADE_65a0fc9a.md`, `PROMPTS_8fd57fd1.md`, and frame-by-frame motion analysis of `TeZWAHCm5yS0aQ_f348c5b7.mp4`.
>
> **Core Engineering Principle (`[DOCUMENTED IN REPOSITORY]`):** Zero 3D engines (no Three.js) and zero heavy animation frameworks required. All choreography uses **CSS 2D/3D Transforms**, **CSS Custom Properties**, **Pointer Events**, **IntersectionObserver**, **ResizeObserver**, **SVG Paths**, and **requestAnimationFrame (rAF)** loops that idle automatically when off-screen or settled.

---

## 1. Section 00: Intro Loader & Hero Reveal

| Phase | Behavior & Implementation Mechanism |
|---|---|
| **Initial State** | Full-screen fixed overlay (`z-index: 100`) displaying `THE WOK` logo with animated SVG/CSS flame flicker + Canvas/pre-blurred sprite rising embers (`HOW-WE-MADE.md`: single pre-blurred glow sprite stamped multiple times—never per-particle `ctx.shadowBlur`). `[OBSERVED IN VIDEO]` `[DOCUMENTED IN REPOSITORY]` |
| **Transition Trigger** | Fires automatically once critical Hero small dish thumbnails & linen texture have decoded (or after minimum `~1.4s` brand beat, capped at `2.2s`). `[ENGINEERING INFERENCE]` |
| **Exit Choreography** | Circular `clip-path: circle(120% at 50% 50%)` animates to `circle(0% at 22% 5%)` (`~650ms cubic-bezier(0.76, 0, 0.24, 1)`), simultaneously unmounting/hiding loader and triggering clockwise staggered fade-scale (`40ms` per dish) on the 8 hero plates, followed by the table zooming & translating to its resting side/bottom focal anchor. `[OBSERVED IN VIDEO]` |
| **Reduced Motion** | Instant opacity cross-fade (`200ms`), skips iris wipe and starts hero table directly in resting position. |

---

## 2. Section 01: Rotating Hero Food Table

`[DOCUMENTED IN REPOSITORY]` `[OBSERVED IN VIDEO]` `[OBSERVED IN SCREENSHOT]`

### 2.1 Circular Geometry & Counter-Rotation
- **Dish Arrangement:** 8 signature dishes (`DATA.signatureDishes`) placed equidistantly at angular step `Δθ = 360° / 8 = 45°` along table radius `R`.
  - Dish `i` base angle: `θ_i = i * 45°`.
  - Table container rotates by `tableAngle = -current * 45°` (continuously unwrapped so going from index `7 -> 0` rotates `-45°`, never spinning backward `+315°`).
  - **Counter-Rotation:** Each dish wrapper receives `transform: rotate(calc(-1 * var(--table-angle)))` so every plate, lighting highlight, and top-left shadow stays strictly upright (`0°` world orientation) at all times.
- **Active Dish Focal Point:**
  - **Desktop:** Active slot sits at `180°` (9-o'clock, facing the left typography column).
  - **Mobile:** Active slot sits at `270°` (12-o'clock, facing the top typography block).
- **Dynamic Background Hue:** Container smoothly transitions (`700ms ease`) radial background CSS variables (`--hero-bg-inner`, `--hero-bg-outer`) per active dish.

### 2.2 Controls, Pointer Drag & Snap Physics
- **Arrow Buttons & Progress Dashes:** Clicking `←`/`→` or any of the 8 dashes calls `goTo(current ± 1)` with smooth spring/ease rotation (`650ms cubic-bezier(0.22, 1, 0.36, 1)`). Keyboard `ArrowLeft`/`ArrowRight` supported when focused.
- **Pointer Dragging (`Pointer Events`):**
  1. `pointerdown` on table captures pointer (`setPointerCapture`), records initial angle `atan2(y - cy, x - cx)` relative to table center, and pauses CSS transition.
  2. `pointermove` computes angular delta `Δα` and updates `--table-angle` directly via rAF (1:1 tactile rotation + counter-rotation). Distinguishes tap (`movement < 8px`) from drag.
  3. `pointerup` / `pointercancel`: projects slight angular velocity momentum, rounds to nearest `45°` multiple (`Math.round(-angle / 45)`), snaps cleanly to nearest dish, and updates active dish state.
- **Mobile Swipe:** Horizontal swipe across table arc rotates seamlessly via the same unified Pointer Events math (with `touch-action: pan-y` so vertical page scrolling never gets trapped).

### 2.3 "View the Dish" Inspection Mode & Ingredient Flyout
- **Trigger:** Clicking `"VIEW THE DISH →"` button OR tapping the currently active dish plate.
- **Forward Animation:**
  1. Table locks rotation and scales up (`scale(1.22)` desktop / `1.12` mobile), dimming/fading non-active plates (`opacity: 0.12`).
  2. Rotating orange painterly aura intensifies behind active plate.
  3. 4–5 dish-specific ingredient sprites (cropped from the `props` 4×4 sprite sheet or individual transparent PNGs) fly outward along pre-tuned radial vectors `(tx, ty, rot)` with staggered `60ms` spring transitions, each revealing a dark floating label pill (`Title` + micro subtitle).
  4. Left/top copy panel cross-fades to the **Dish Detail View** (`← BACK TO THE TABLE`, Flavour tagline, animated 5-bar Flavour Meter `HEAT / UMAMI / SWEET / TANG / SMOKE`, `ON THE PLATE`, `ALLERGENS`, `WE POUR`, `- qty +` stepper, `ADD TO YOUR TABLE · ₹price`).
- **Reverse Behavior:** Clicking `← BACK TO THE TABLE`, pressing `Escape`, or clicking outside collapses ingredient sprites back behind the plate (`250ms`), restores neighboring plates, un-zooms table, and restores default dish navigation.
- **Order Store Link:** Clicking `ADD TO YOUR TABLE` increments the shared order store (`useOrderStore`), immediately reflecting on Section 02's table and Section 06's booking pre-order pill.

### 2.4 Progressive Image Decode-Swap (`[DOCUMENTED IN REPOSITORY]`)
- Initial paint renders small dish WebP/PNG (`~256–320px`).
- High-resolution asset (`1024px`) is preloaded in background via `new Image()`; `img.decode()` is awaited **before** swapping `src` so the browser never flashes a blank frame or janks during rotation.

### 2.5 Live Open Status Pill (`[DOCUMENTED IN REPOSITORY]`)
- Reads structured opening hours from central data module (`Mon: Closed`, `Tue–Thu: 18:30–01:00`, etc.) and dynamically renders `OPEN NOW · UNTIL ...` (pulsing gold dot) or `CLOSED · OPENS ...`.

---

## 3. Section 02: Set Your Own Table & Choose by Craving

`[DOCUMENTED IN REPOSITORY]` `[OBSERVED IN VIDEO]` `[OBSERVED IN SCREENSHOT]`

- **Shared Order State:** `order: Record<DishId, number>` stored in lightweight React Context / external store (synced to `sessionStorage` for navigation resilience; no backend needed).
- **Tab Filtering:** Switching among `TO START`, `FROM THE WOK`, `FROM THE ROAST`, `NOODLES & RICE`, `SOMETHING SWEET` filters the visible dish list immediately (and clicking any category in **Choose by Craving** below smoothly scrolls to either Set Your Own Table tab or corresponding Menu Book chapter).
- **Plate Drop & Bounce Animation:**
  1. Clicking `+` on dish `d` increments `order[d]`.
  2. If `order[d] === 1`, assigns the next open radial slot `(x%, y%)` on the wooden-rimmed linen table (up to 6–8 arranged circular coordinates; beyond capacity, distributes cleanly in inner/outer ring) and triggers a CSS keyframe drop animation (`scale(1.35) translateY(-28px) opacity(0)` -> `scale(0.95) translateY(3px)` -> `scale(1) translateY(0)` over `420ms`).
  3. If `order[d] > 1`, pulses the existing plate slightly (`scale(1.06) -> 1`) and displays/updates the dark circular `×n` badge at the bottom of that plate.
- **Ticket Live Math & Decrement:**
  - Right-hand sticky receipt `YOUR TABLE` renders each ordered line (`qty × Dish Name`, line subtotal, `-` remove button), live item count (`— N ITEMS`), and `TOTAL = Σ(price * qty)` formatted in INR (`₹5,385`).
  - `CLEAR TABLE` empties the order and smoothly fades/scales plates off the linen table.
- **Booking Handoff:** Clicking `ORDER WITH MY BOOKING →` preserves order state and smooth-scrolls to `#booking`, where the live `Pre-order · ₹total · items...` pill automatically highlights.
- **Mobile Adaptation:** Table renders at top, dishes swipe horizontally in a snap row, and a sticky compact bottom summary bar replaces the floating right receipt.

---

## 4. Section 03: The Kitchen & Combo Cards

- **Viewport-Gated Video Playback (`[DOCUMENTED IN REPOSITORY]`):**
  - Background kitchen video has `data-src` (no eager `src` on initial load) + static WebP poster.
  - `IntersectionObserver` (`rootMargin: '600px'`) injects mobile (`540p`) or desktop (`1080p`) `src` when scrolled near.
  - Second `IntersectionObserver` (`threshold: 0.15`) calls `video.play()` when visible and `video.pause()` immediately when scrolled out of view.
- **Combo Card Actions:** Hover lifts card subtly (`translateY(-4px)` desktop); clicking `Add to my booking` adds the combo to the shared pre-order store and provides tactile button feedback (`Added ✓`).

---

## 5. Section 04: Dining at The Wok — Expanding Photo Strips

`[DOCUMENTED IN REPOSITORY]` `[OBSERVED IN VIDEO]` `[OBSERVED IN SCREENSHOT]`

- **Mechanism:** Pure CSS Flexbox (`flex-grow` / `flex-basis` transition `520ms cubic-bezier(0.22, 1, 0.36, 1)`) on desktop; `height` or CSS grid-template-rows transition on mobile. Exactly 1 of the 9 strips holds `isActive = true` at any time (default: index `1` `Dim Sum` or `0` `Roast Duck`).
- **Desktop:** `pointerenter` (hover) or keyboard `focus` immediately sets `activeIndex = i`. Active strip widens (`flex: 5.5` vs `flex: 0.75`), vertical label fades out (`150ms`), horizontal `THE WOK / Title` lockup fades & slides up (`250ms` with `120ms` delay).
- **Mobile Scroll-vs-Tap Priority (`[DOCUMENTED IN REPOSITORY]` `PSEUDOCODE.md`):**
  1. **Scroll Automation:** On scroll (throttled via rAF), checks which vertically stacked strip spans `55%` of the viewport height (`rect.top <= vh * 0.55 && rect.bottom >= vh * 0.55`) and sets it active.
  2. **Tap Override Lock:** When user taps a strip directly, sets `activeIndex = tappedIndex` and records `tapLockScrollY = window.scrollY`.
  3. While `Math.abs(window.scrollY - tapLockScrollY) < window.innerHeight * 0.33`, scroll-driven expansion is **suppressed** so the tapped panel never jumps back unexpectedly. Once the user scrolls `> 1/3` viewport height, scroll automation resumes seamlessly.

---

## 6. Section 05: Interactive 3D Menu Book

`[DOCUMENTED IN REPOSITORY]` `[OBSERVED IN VIDEO]` `[OBSERVED IN SCREENSHOT]`

### 6.1 Scroll-Pinned Stage & Smooth Lerp
- Outer scroll container height: `sectionHeight = viewportHeight * (1 + totalLeaves * 0.8)`. Inner stage is `position: sticky; top: 0; height: 100vh`.
- Layout measurements (`sectionTop`, `sectionHeight`, `viewportHeight`) are cached once and recomputed **only** on `ResizeObserver` events—never inside the rAF loop.
- While section is near viewport (gated by `IntersectionObserver`):
  - `targetProgress = clamp((scrollY - sectionTop) / (sectionHeight - viewportHeight), 0, totalLeaves)`
  - `p += (targetProgress - p) * 0.09` (exponential lerp for tactile paper inertia).
  - **Idle Skip Optimization:** If `Math.abs(targetProgress - p) < 0.0005` and no hover-peek change occurred, skip DOM writes completely.

### 6.2 Leaf-by-Leaf CSS 3D Flip & Pixel-Sharp Text Rendering
- The book comprises `N = 6` physical double-sided leaves (each leaf has a `.front` right-hand face and `.back` left-hand face with `backface-visibility: hidden` and `transform-style: preserve-3d`, `transform-origin: left center`).
- For each leaf `i`:
  - Local normalized flip progress: `t = easeInOut(clamp((p - i - 0.1) / 0.8, 0, 1))`.
  - **CRITICAL SHARPNESS FIX (`[DOCUMENTED IN REPOSITORY]` `HOW-WE-MADE.md` & `PSEUDOCODE.md`):**
    - When `t === 0` (resting flat on right pile) or `t === 1` (resting flat on left pile): apply **zero 3D depth** (`translateZ(0px)` / 2D flat transform only, snapped to whole pixels via `Math.round`), and **render (`visibility: visible`) ONLY the top visible leaf of each pile**! This prevents perspective sub-pixel blurring of menu typography.
    - When `0 < t < 1` (actively turning): apply `rotateY(${-180 * t}deg)`, subtle arc lift `lift = Math.sin(Math.PI * t)`, slight perspective skew/bend illusion, and dynamic shadow opacity proportional to `lift` across the turning page and spine.
- **Book Horizontal Centering:** Interpolates container `translateX` smoothly from closed-cover centered (`-25%` offset compensated) to open-spread centered (`0`), rounded to integer pixels (`Math.round`).
- **Page Text Stagger (`[OBSERVED IN VIDEO]`):** As a new spread settles (`t > 0.7`), dish rows subtly reveal via opacity/clip transition.
- **Chapter Chips & Arrows:** Clicking any chapter pill (`COVER`..`TASTING`) or `←`/`→` smoothly scrolls `window` to the exact `scrollY` mapped to that spread (`sectionTop + spreadIndex * stepPx`).
- **Mobile Single-Page Mode (`[DOCUMENTED IN REPOSITORY]`):** Shows one full page width with bigger readable font sizes, compact Chinese character chips (`书 点 镬 烧 面 茶 宴`), and pulls the following section up cleanly when the sticky pin releases so zero blank whitespace lingers below the book.

---

## 7. Section 06: Book a Table

`[DOCUMENTED IN REPOSITORY]` `[OBSERVED IN VIDEO]`

- **Rotating Venue Slideshow:** Cross-fades among 4–5 venue photos every `4.5s` (paused when off-screen via `IntersectionObserver`), synced to top-left progress indicator dots.
- **Date Generation:** Dynamically builds next 10 days from today; Mondays (or days marked closed in `DATA.openingHours`) render disabled with `CLOSED` label.
- **Live Ticket Mirroring:** Selecting a Date chip, Time slot, Seat Zone (`Bar counter`, `Terrace`, `Lounge`, `Sunset deck`), or incrementing Guests (`1..20`) updates the floating white `YOUR TABLE` ticket instantly on desktop.
- **Pre-Order Integration:** Automatically reads shared order store; if items exist, displays `Pre-order · ₹total · summary...` inside the booking card.
- **Submission Flow:** Client-side validation (name + phone required) -> stamps a crisp crimson `"REQUESTED"` confirmation badge onto the live ticket + shows accessible confirmation message (no fake backend API claim).

---

## 8. Section 07: Cocktail Reel & Jelly Ribbon

`[DOCUMENTED IN REPOSITORY]` `[OBSERVED IN VIDEO]` `[OBSERVED IN SCREENSHOT]`

### 8.1 Typewriter Rotating Headline
- Cycles Line 1 words (`SERIOUSLY`, `DANGEROUSLY`, `MUCH TOO`, `WILDLY`) with crisp typing/deleting cadence (`~70ms/char` type, `1.6s` hold, `~40ms/char` delete) while Line 2 (`DELICIOUS.`) stays anchored. Pauses when section is off-screen.

### 8.2 Pinned Vertical-to-Horizontal Scroll + Velocity Wobble
- Runway height: `reelHeight = viewportHeight + maxX + 2 * holdPadding` (`maxX = trackScrollWidth - viewportWidth`). Cached on mount & `ResizeObserver`.
- While in viewport (rAF loop):
  - `p = clamp((scrollY - reelTop - hold) / (reelSpan - 2 * hold), 0, 1)`
  - `targetX = -p * maxX`
  - `x += (targetX - x) * 0.1`
  - `velocity = targetX - x`
  - `wobbleDeg = clamp(velocity * 0.012, -5.5, 5.5)` -> written to `--card-wobble` CSS variable so cards lean subtly with scroll momentum and settle gently back to their base tilts.
  - Updates progress bar width and `0n / 08` counter **only** when `p` or active index changes.
  - Skips frames completely when off-screen and settled (`Math.abs(velocity) < 0.1`).

### 8.3 Interactive SVG Jelly Ribbon
- Full-width `<svg>` featuring a dynamic cubic Bézier center spine composed of `~14` spring-mass points.
- Ambient gentle sine wave travels continuously along points; `<textPath>` continuously scrolls cocktail names horizontally.
- Pointer proximity (`pointermove`) applies localized spring attraction/repulsion to nearby spline nodes, creating a tactile "jelly" bow-wave as the cursor crosses the ribbon.
- Strictly pauses rAF whenever ribbon is outside viewport (`IntersectionObserver`). Keeps ribbon attached to this section on both desktop and mobile (`[DOCUMENTED IN REPOSITORY]` `PROMPTS.md`).

---

## 9. Section 08: Special Offers Carousel

`[OBSERVED IN VIDEO]` `[OBSERVED IN SCREENSHOT]`
- 4 slides (`Today's Special`, `Hand-folded Dim Sum Brunch Feast`, `Carved for you Roast Duck`, `Happy Hour` / 4th slide).
- **Slide Wipe Transition (`[OBSERVED IN VIDEO]` `00:45–00:47`):** Diagonal crimson/yellow/white skewed shutter bars sweep across the card (`~550ms`) while swapping slide content underneath.
- Controls: Prev/Next circular arrows, clickable bottom indicator dots, keyboard left/right support, touch swipe on mobile, and optional auto-advance (`5.5s`) paused on hover/focus/off-screen.

---

## 10. Section 09: Every Night Has a Mood

`[DOCUMENTED IN REPOSITORY]` `[OBSERVED IN VIDEO]` `[OBSERVED IN SCREENSHOT]`
- **Seamless Infinite Track:** List of bar nights + venue mood cards rendered **twice** side-by-side inside a flex track animated with pure CSS `@keyframes marquee { to { transform: translate3d(-50%, 0, 0); } }` (GPU composited, zero JS per frame).
- **Active Card Expansion:**
  - **Desktop:** Hover (`pointerenter`) or focus on a card pauses track (`animation-play-state: paused`), straightens card (`rotate(0deg)`), lifts card (`translateY(-14px)`), fills circular arrow crimson, and smoothly opens the details drawer (`grid-template-rows: 0fr -> 1fr`, `280ms`) showing `When: <badge>` and description. `pointerleave` closes drawer and resumes scroll.
  - **Mobile:** Tapping a card toggles it open (closing any previously open card) and pauses the marquee; tapping it again or tapping outside closes it and resumes scroll.

---

## 11. Section 10: Fire & Steam Video Comparison

`[DOCUMENTED IN REPOSITORY]` `[OBSERVED IN VIDEO]` `[OBSERVED IN SCREENSHOT]`
- **Dual Lazy Videos:** Both Fire (`02`) and Steam (`03`) `<video>` elements use `IntersectionObserver` lazy loading (540p mobile / full desktop) and play **only** while ≥15% visible.
- **Wipe Masking:** Top video (`Fire`) sits directly over bottom video (`Steam`) and is masked via `clip-path: inset(0 calc(100% - var(--split-pct)) 0 0)` — zero layout reflow, pure compositor path!
- **Ambient Auto-Sweep (Pre-Interaction):** Before the user first touches/drags the handle (and while visible), a gentle rAF sine sweep oscillates `--split-pct` smoothly between `~30%` and `~70%` (`[DOCUMENTED IN REPOSITORY]` `PROMPTS.md`, `[OBSERVED IN VIDEO]` `00:53–00:56`).
- **Pointer / Touch Drag:** `pointerdown` anywhere on the frame or handle immediately stops auto-sweep permanently for the session, captures pointer, and maps horizontal pointer position `(clientX - rect.left) / rect.width` clamped to `[8%, 92%]`. Keyboard `ArrowLeft`/`ArrowRight` on handle (`role="slider"`, `aria-valuenow`) shifts split in `5%` increments.
- **Background Outlined Marquees:** Pure CSS `translate3d` continuous ticker stripes above and below the frame; paused when off-screen or under `prefers-reduced-motion`.
