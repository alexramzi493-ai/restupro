# VISUAL & BEHAVIORAL ACCEPTANCE CRITERIA — THE WOK

> Objective pass/fail verification rubric for both **Desktop (`1600×900`)** and **Mobile (`390×844`, touch profile)**. No section passes sign-off until both its static visual match and dynamic interaction checks are verified in a real headless Chromium browser (`playwright-cli`).

---

## 1. Global & Cross-Cutting Criteria

- [ ] **Zero Horizontal Overflow:** `document.documentElement.scrollWidth <= window.innerWidth` across the entire page on `1600×900` and `390×844`.
- [ ] **Persistent Chrome:**
  - Desktop floating pill nav stays centered, translucent crimson with thin gold highlight, active yellow pill tracks scroll position cleanly across sections.
  - Mobile top bar stays crisp with logo left and working hamburger drawer right.
  - Bottom crimson announcement ticker runs seamlessly at `60 fps` with zero jump seam and zero overlap obstructing interactive footer links.
- [ ] **Typography & Color Fidelity:** `Archivo` wide display, `Anton` condensed poster titles, primary crimson (`#B5133C`), sun yellow (`#F6B800`), vermilion (`#E8401C`), cream linen, and parchment match reference screenshots.
- [ ] **Reduced Motion & A11y:** All interactive controls reachable via keyboard; `prefers-reduced-motion: reduce` halts auto-sweeps, marquees, typewriter loops, and heavy 3D flips cleanly without breaking usability.
- [ ] **Performance Gate:** Zero `.mp4` network requests at initial page load; mobile profile fetches only 540p videos; zero console errors or 404 assets.

---

## 2. Section-by-Section Acceptance Checks

### 00. Intro Loader
- [ ] **Desktop & Mobile:** Displays dark radial crimson-espresso backdrop, animated flame `THE WOK` logo + rising pre-blurred canvas embers, `"CHINESE KITCHEN"`, and `"FIRING UP THE WOK..."`.
- [ ] **Exit:** Circular iris wipe shrinks toward top-left logo without stalling main thread; unmounts cleanly so underlying Hero receives all pointer events.

### 01. Hero — Rotating Food Table
- [ ] **Desktop (`1600×900`):** Full 8-dish table intro smoothly transitions to right-anchored focal arc; active dish sits at 9-o'clock with glowing rotating orange halo; left column shows eyebrow (`镬气`), `0n / 08`, stacked 2-line `Anton` title (white + yellow), price, `VIEW THE DISH →`, arrows + 8 dashes; bottom-right live `OPEN NOW` pill.
- [ ] **Mobile (`390×844`):** Copy stacks cleanly in top ~46%, table arc rises from bottom centering active dish at 12-o'clock; no text clipped or overlapping nav/ticker.
- [ ] **Interaction:**
  - Clicking arrows, pressing Left/Right keys, or dragging/swiping rotates table smoothly and snaps to nearest 45° dish slot.
  - Every plate stays strictly upright (`0°` counter-rotation) throughout drag and snap.
  - Background warm radial gradient transitions per dish.
  - Clicking `VIEW THE DISH` or active plate zooms dish, flies out 4–5 loose ingredient sprites with dark callout pills, displays 5-bar Flavour Meter + `ON THE PLATE` + `ALLERGENS` + `WE POUR` + quantity stepper + `ADD TO YOUR TABLE`, and cleanly reverses on `← BACK TO THE TABLE` or `Escape`.
  - High-res dish swaps in only after `decode()` with zero white flicker.

### 02. Set Your Own Table & 02b. Choose by Craving
- [ ] **Desktop:** 3-column layout (wooden-rimmed round linen table left, `SET YOUR OWN TABLE` + 5 category tabs + scrollable dish list center, slightly tilted serrated `YOUR TABLE` receipt ticket with barcode right).
- [ ] **Mobile:** Compact wooden-rimmed table top, horizontal scrollable category pills, horizontal snap dish cards, sticky compact `TOTAL + ORDER WITH MY BOOKING →` bottom bar.
- [ ] **Interaction:**
  - Tapping `+` drops dish onto next table slot with bounce animation; adding a 2nd/3rd copy pulses plate and updates dark `×2`/`×3` badge.
  - Receipt updates item count, line subtotals, and `TOTAL` in INR instantaneously; `-` decrements and removes plate at `0`; `CLEAR TABLE` resets cleanly.
  - `ORDER WITH MY BOOKING →` scrolls smoothly to `#booking` with exact pre-order summary populated.
  - **Choose by Craving** renders 10 categories cleanly in one desktop row and horizontal numbered swipe strip on mobile.

### 03. The Kitchen & Combo Cards
- [ ] **Desktop:** Rounded dark wok-flame video banner (`CLEAN FLAVOURS, FIERCE FIRE, HONEST INGREDIENTS`) overlapped cleanly along its lower edge by 4 equal-width combo cards (`CHEF'S PICK`, `SIGNATURE`, `DATE NIGHT`, `GROUP`) with ratings, strikethrough old price, green `Save ₹...` pills, and `Add to my booking`.
- [ ] **Mobile:** Tall dark video banner overlapped by smooth horizontal snap-scrolling combo cards.
- [ ] **Behavior:** Video does not download until scrolled within 600px, plays only while visible, pauses when scrolled away. Clicking `Add to my booking` updates shared pre-order store.

### 04. Dining at The Wok — Expanding Photo Strips
- [ ] **Desktop:** 9 tall rounded strips in one row; hovering any strip widens it smoothly (`THE WOK / Title` appears horizontally) while the other 8 narrow cleanly with vertical rotated labels.
- [ ] **Mobile:** 9 strips stack vertically; scrolling automatically expands the strip crossing 55% viewport height; **tapping a strip immediately opens that strip and locks out scroll-override until user scrolls > 1/3 screen height**.

### 05. The Menu — Interactive 3D Menu Book
- [ ] **Desktop:** Closed leather cover (`THE WOK / The Menu / 菜单`) opens smoothly on scroll into centered 2-page parchment spreads (6 turning leaves across 7 chapters: Cover, Dim Sum, From the Wok, Roast, Noodles & Rice, Bar & Tea, Fire Tasting / Thank You) with red ribbon bookmark, chapter chips, and `←`/`→` arrows.
- [ ] **Sharpness Check:** Resting flat menu text (`t = 0` or `t = 1`) renders razor-sharp with zero 3D perspective blur or sub-pixel jitter.
- [ ] **Mobile:** Single-page width layout with legible large menu typography, single-row CJK chapter chips (`书 点 镬 烧 面 茶 宴`), and zero empty dead-space gap beneath the book when scrolling into Booking.

### 06. Book a Table
- [ ] **Desktop:** Dark rounded 2-column card with rotating venue photo slideshow + pagination dots + floating white `YOUR TABLE` ticket (left), and Date chips (closed weekdays disabled), Time slots, 4 photo Seat Zones, Guests stepper (`1..20`), Name/Phone inputs, live Pre-order pill, and `REQUEST MY TABLE ↗` + `BOOK IN 3D VIEW →` (right).
- [ ] **Mobile:** Single-column dark card with rotating photo as top cover header + overlaid title, horizontally scrollable Date/Time pills, 4-up compact zone thumbnails, stacked inputs & buttons.
- [ ] **Interaction:** Changing Date/Time/Guests/Zone updates the live ticket immediately; submitting valid form stamps `"REQUESTED"` onto the ticket cleanly.

### 07. Cocktail Reel & Jelly Ribbon
- [ ] **Desktop & Mobile:** Top maroon wavy **Jelly Ribbon** stays attached to this section, ripples smoothly on pointer crossing, and pauses when off-screen.
- [ ] **Headline:** Line 1 types/deletes (`SERIOUSLY` / `DANGEROUSLY` / `MUCH TOO` / `WILDLY`) smoothly above static `DELICIOUS.`.
- [ ] **Scroll Mapping:** Pinned vertical scroll converts smoothly into horizontal movement across all 8 tilted cocktail cards (`01 SICHUAN RITA` – `08 CHAMPAGNE RAIN`) with subtle velocity-coupled wobble and live `SCROLL → [bar] 0n / 08` indicator.

### 08. Special Offers Carousel
- [ ] **Desktop:** Centered crimson sunburst promo card with overhead dish cutout, dashed concentric rings, floating loose ingredients, `UP TO SAVE 30% OFF` starburst, `ORDER NOW`, flanking arrows, and 4 pagination dots.
- [ ] **Mobile:** Portrait rounded card with headline stacked above centered dish photo; swipeable + dot controls.
- [ ] **Transition:** Diagonal yellow/white wipe sweeps smoothly between all 4 slides.

### 09. Every Night Has a Mood
- [ ] **Desktop:** Rounded crimson container (`AT THE BAR THIS WEEK` / `EVERY NIGHT HAS A MOOD.`) with seamless infinite horizontal marquee of tilted white-framed photo cards. Hovering any card pauses track, straightens + lifts card, fills arrow crimson, and reveals details drawer (`When` + description).
- [ ] **Mobile:** Tapping a card lifts + expands details drawer and pauses track; tapping again or tapping outside collapses and resumes.

### 10. Fire & Steam Video Comparison
- [ ] **Desktop:** Giant slanted/outlined background marquees frame a rounded 16:9 dual-video comparison box (`02 FIRE` left / `03 STEAM` right), white vertical divider + circular `← →` handle, top-center `TWO STATIONS. ONE KITCHEN.` + `BOOK A RESERVATION →`, top-right `Pick your seat in 3D` glass card.
- [ ] **Mobile:** Tall vertical split comparison card with `BOOK A RESERVATION →` pinned bottom-center and touch-draggable handle.
- [ ] **Interaction:** Auto-sweeps gently while visible until first user drag/touch/keyboard input; thereafter follows pointer/touch smoothly via `clip-path` at 60fps; videos pause off-screen.

### 11. Footer
- [ ] **Desktop:** Rounded crimson footer matching Mood section width (`Let's Raise a Glass Together.` + logo top, 4 info columns middle, copyright + `Please drink responsibly.` bottom), clear of the fixed bottom ticker.
- [ ] **Mobile:** Clean 2-col (`EXPLORE` | `RESERVATIONS`) + stacked `FIND US`, hours, and copyright with comfortable tap targets.
