# PERFORMANCE ENGINEERING PLAN — THE WOK

> Built directly from the empirical bottlenecks and fixes documented in `HOW-WE-MADE_65a0fc9a.md` (Section 6: Performance Pass) and tailored for Next.js App Router on both desktop (`1600×900`) and mid-tier mobile (`390×844`, Slow 4G, 4× CPU throttle).

---

## 1. Performance Budget Targets

*(These are engineering **targets** to verify post-implementation, NOT achieved measurements.)*

| Metric | Desktop Target (`1600×900`) | Mobile Target (`390×844`, 4× CPU / Fast 3G–Slow 4G) | Measurement Method |
|---|---|---|---|
| **LCP (Largest Contentful Paint)** | ≤ 1.8 s | ≤ 2.5 s | Lighthouse / Playwright PerformanceObserver |
| **INP (Interaction to Next Paint)** | ≤ 100 ms | ≤ 180 ms | Playwright synthetic pointer/tap interactions |
| **CLS (Cumulative Layout Shift)** | ≤ 0.02 | ≤ 0.05 | Explicit `width`/`height` & `aspect-ratio` on all media |
| **Scroll FPS (Pinned & Marquee Sections)** | Steady 60 fps | Steady 48–60 fps (zero <30 fps stalls) | Chrome DevTools / rAF frame-delta telemetry during scroll |
| **Initial JS Payload (Hydration)** | ≤ 110 KB gzip | ≤ 110 KB gzip | Next.js build route analysis (zero GSAP/Three/Motion bloat) |
| **Initial Above-the-Fold Media** | ≤ 450 KB | ≤ 300 KB | Only Hero small dish thumbnails + linen tile + logo load eagerly |
| **Total Full-Page Media (All Scrolled)** | ≤ 10 MB | ≤ 5.5 MB | 540p mobile videos + responsive WebP sizing |
| **Video Bytes Downloaded at Page Open** | **0 KB** | **0 KB** | Strict `data-src` lazy attachment via `IntersectionObserver` |

---

## 2. Mandatory Optimizations (Mapped to Original Findings)

| Original Bottleneck (`[DOCUMENTED IN REPOSITORY]`) | Concrete Next.js / CSS / JS Implementation Strategy |
|---|---|
| **1. Heavy 3.5 MB kitchen video downloading at page load on phones** | `LazyVideo` component keeps `src` unset on initial render and displays an explicit WebP `poster`. `IntersectionObserver` (`rootMargin: '600px 0px'`) injects `src` only when scrolled near. A second observer (`threshold: 0.15`) calls `play()` only while visible and `pause()` immediately off-screen. |
| **2. Desktop-resolution videos served to phones** | `LazyVideo` inspects `window.matchMedia('(max-width: 767px)')` AND `navigator.connection?.saveData`. If either is true, selects the **540p mobile MP4 variant** (`35–55%` smaller, stripped audio, `-movflags +faststart`). Desktop retains 1080p quality. |
| **3. Hidden animated ribbon under bottom ticker redrawing shadows every frame** | Strictly prohibited. Only the single visible Cocktail Reel Jelly Ribbon animates, and it uses flat SVG `<path>` fill with **zero** animated `box-shadow` / `drop-shadow` filters per frame. Bottom ticker uses a pure GPU `transform: translate3d()` marquee with `will-change: transform`. |
| **4. Scroll scripts forcing layout reflow every frame (`getBoundingClientRect` / `offsetTop`)** | All scroll-coupled modules (`MenuBook`, `CocktailReel`, `FloatingNav`, `DiningStrips`) read geometry **once** inside `useCachedRect` and refresh **only** when `ResizeObserver` fires. Scroll handlers read solely `window.scrollY`. rAF loops immediately early-return when `|target - current| < ε` and no state changed. |
| **5. Canvas ember particles running `ctx.shadowBlur` per particle** | `emberCanvas.ts` renders **one** `64×64` radial-gradient glow sprite onto an offscreen canvas once at startup, then stamps it with `ctx.drawImage()` and `globalAlpha` per particle (`O(1)` blur cost instead of `O(N)` per frame). Unmounts completely after loader exits. |
| **6. Unused font families & fragmented font requests** | Load **only** the required families (`Archivo` Expanded/Black, `Anton`, `Inter`) via `next/font/google` with `display: 'swap'` and subset `'latin'`, eliminating render-blocking external CSS chains and extra unused families. CJK characters rely on zero-download system CJK fallbacks or small subset glyphs. |
| **7. Blurry / soft Menu Book text under 3D perspective** | Flat resting leaves (`t === 0` or `t === 1`) strip `rotateY` and `translateZ` to exact 2D zero-depth (`transform: none`), hide buried leaves (`visibility: hidden`), and snap the book container horizontal translation to integer pixels (`Math.round(offsetX)`). |
| **8. Soft dish photos on large desktop displays vs slow mobile paint** | `ProgressiveDishImage` renders the small WebP (`320px`, ~15 KB) immediately with `decoding="async"`, then creates `new Image()` for the `1024px` WebP, awaits `img.decode()`, and swaps atomically—guaranteeing sharp retina dishes with zero blank-frame flicker. |

---

## 3. Additional Mobile CPU & Paint Safeguards

- **GPU-Only Properties:** Animations animate exclusively `transform`, `opacity`, and `clip-path`. Never animate `width`, `height`, `top`, `left`, or `filter: blur()` on scroll. *(Exception: Dining Strips flex/height transition happens strictly on discrete user hover/tap, not continuous scroll.)*
- **Compositor Layer Discipline:** Apply `will-change: transform` sparingly (active turning book leaf, cocktail track, mood marquee track, rotating table) and remove or keep layer count low to avoid mobile GPU memory exhaustion.
- **Image Sizing & Stability:** Every `<img>` / `<Image>` declares explicit `width`/`height` or container `aspect-ratio` and uses `loading="lazy"` for all sections below Hero (Section 02–11).
- **Preconnect & Priority Hints:** Only the active Hero dish #1 (`dish-xlb-sm.webp`) and `linen-tile.webp` receive `fetchPriority="high"`.

---

## 4. Verification & Test Procedures

Before signing off implementation, run automated headless browser checks (`playwright-cli` / Chromium) under **two profiles**:
1. **Desktop Profile:** `1600×900`, unthrottled network, DPR `1` & `2`.
2. **Mobile Profile:** `390×844`, touch enabled (`hasTouch: true`), Slow 4G (`1.6 Mbps`, `150ms` RTT), `4×` CPU slowdown.

### Audit Checklist Scripted in Verification
- **Network Waterfall Audit at `t = load`:** Assert `0` `.mp4` requests fired before scrolling; list top 10 largest downloaded assets and confirm no unexpected >300 KB image leaked above the fold.
- **Scroll-Through Network Audit:** Scroll full page and verify mobile profile exclusively requests `*-mobile.mp4` variants while desktop requests full variants.
- **FPS Sampling:** Measure `requestAnimationFrame` frame intervals while scrolling through Menu Book, Cocktail Reel, and Fire & Steam; flag any frame drop > 50 ms (`<20 fps`) or sustained average `< 45 fps` on throttled mobile.
- **Layout Shift Audit:** Record `layout-shift` entries across full load + scroll; assert cumulative CLS `≤ 0.05`.
- **Console & Error Audit:** Zero uncaught page errors, zero 404 media requests, zero failed video decodes.
