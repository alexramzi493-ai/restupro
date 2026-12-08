# ASSET MANIFEST & GOOGLE NANO BANANA PRODUCTION PLAN

> **Status:** ANALYSIS & PLANNING ONLY. Zero images have been generated. No arbitrary stock photos will be used as substitutes for custom assets.
>
> Grounded in `PROMPTS_8fd57fd1.md` (Section: Image prompts), `HOW-WE-MADE_65a0fc9a.md` (Section 3), the 9 standalone desktop screenshots, and `TeZWAHCm5yS0aQ_f348c5b7.mp4`.

---

## 1. Visual Consistency Rules (Google Nano Banana)

`[DOCUMENTED IN REPOSITORY]` All food flat-lays, the linen cloth, and loose ingredient sprites **MUST** be generated in a **single continuous Nano Banana session** so camera geometry, stoneware speckle, light angle, and color grading match seamlessly:

- **Camera:** Strictly 90° straight-down overhead flat-lay. Zero perspective, zero tilt, zero focal distortion.
- **Lighting:** Soft warm editorial daylight from the **top-left (`~315°`)**, casting a soft, short grounding shadow toward the **bottom-right (`~135°`)**. Identical light temperature & shadow softness across every frame.
- **Tableware:** Round handmade matte off-white speckled ceramic stoneware with a thin dark-brown rim (same ceramic family across bowls/plates; bamboo steamer for XLB).
- **Framing:** Circular plate/bowl centered perfectly, filling **~90%** of a `1024×1024` square canvas (so radial alignment and CSS counter-rotation stay mathematically centered).
- **Alpha / Background:** True transparent background (PNG/WebP with clean alpha, including soft bottom-right drop shadow). Fallback if alpha unavailable: pure solid `#000000` background for clean extraction (never busy backdrops, hands, text, logos, or chopsticks crossing edges).
- **Dual-Resolution Delivery (`[DOCUMENTED IN REPOSITORY]`):** Every food dish exports two web derivatives:
  - `*-sm.webp` (`320×320`, ~12–20 KB) for instant first paint & Set Your Own Table thumbnails.
  - `*-lg.webp` (`1024×1024`, ~65–110 KB) decoded off-thread and swapped into the Hero table & Offers slider.

---

## 2. Complete Asset Inventory (10 Categories)

### Category 1: Food Photography (Overhead Flat-Lays)

| Filename (`public/media/food/`) | Purpose | Aspect | Dimensions (Desktop / Mobile) | Alpha | Priority | Production Method |
|---|---|---|---|---|---|---|
| `dish-xlb.webp` (`-sm`, `-lg`) | Hero #1, Table Builder, Offers #2 (Truffle Xiao Long Bao in bamboo steamer w/ cabbage leaf & truffle shavings) | 1:1 | 1024² / 320² | Yes | P0 | Nano Banana — Session 1 (Image 2) |
| `dish-wontons.webp` (`-sm`, `-lg`) | Hero #2, Table Builder (8 silky Red Oil Wontons in Sichuan chilli oil, peanuts, sesame, scallion) | 1:1 | 1024² / 320² | Yes | P0 | Nano Banana — Session 1 (Image 3) |
| `dish-kungpao.webp` (`-sm`, `-lg`) | Hero #3, Table Builder, Offers #1 (Kung Pao Prawns w/ dried chillies, cashews, Sichuan peppercorns) | 1:1 | 1024² / 320² | Yes | P0 | Nano Banana — Session 1 (Image 4) |
| `dish-greens.webp` (`-sm`, `-lg`) | Hero #4, Table Builder (Fire-Tossed Baby Pak Choi w/ wok-charred edges & crispy garlic) | 1:1 | 1024² / 320² | Yes | P0 | Nano Banana — Session 1 (Image 5) |
| `dish-duck.webp` (`-sm`, `-lg`) | Hero #5, Table Builder, Offers #3 (Sliced Cantonese Roast Duck fanned in arc w/ plum sauce, cucumber, scallion) | 1:1 | 1024² / 320² | Yes | P0 | Nano Banana — Session 1 (Image 6) |
| `dish-dandan.webp` (`-sm`, `-lg`) | Hero #6, Table Builder (Dan Dan Noodles in red chilli-sesame sauce, crispy minced chicken, peanuts, bok choy) | 1:1 | 1024² / 320² | Yes | P0 | Nano Banana — Session 1 (Image 7) |
| `dish-friedrice.webp` (`-sm`, `-lg`) | Hero #7, Table Builder (Prawn Wok Fried Rice w/ golden jasmine rice, egg, pink prawns, XO sauce) | 1:1 | 1024² / 320² | Yes | P0 | Nano Banana — Session 1 (Image 8) |
| `dish-mango.webp` (`-sm`, `-lg`) | Hero #8, Table Builder (Mango Pomelo Sago w/ mango cream, cubes, sago pearls, pomelo, mint) | 1:1 | 1024² / 320² | Yes | P0 | Nano Banana — Session 1 (Image 9) |
| `craving-categories-sheet` / 10 thumbnails (`craving-*.webp`) | Section 02b "Choose by Craving" (Dim Sum, Wok, Roast, Noodles, Rice, Cocktails, Gimlets, Mocktails, Tea, To Share) | 1:1 | 256² / 192² | Yes | P1 | Nano Banana — Session 2 (Cohesive studio cutouts on white/alpha; food items can reuse Session 1 renders) |

### Category 2: Individual Loose Ingredients

| Filename (`public/media/ingredients/`) | Purpose | Aspect | Dimensions | Alpha | Priority | Production Method |
|---|---|---|---|---|---|---|
| `props-grid.png` (source) -> 14 sliced PNG/WebP sprites (`ing-dried-chilli.webp`, `ing-fresh-chilli.webp`, `ing-star-anise.webp`, `ing-garlic.webp`, `ing-lime.webp`, `ing-ginger.webp`, `ing-scallion.webp`, `ing-coriander.webp`, `ing-bokchoy.webp`, `ing-peppercorns.webp`, `ing-cashews.webp`, `ing-lychee.webp`, `ing-mint.webp`, `ing-mango.webp`, plus `ing-truffle.webp`, `ing-peanuts.webp`, `ing-sesame.webp`) | Hero "View the Dish" radial flyouts + Special Offers floating accents | 1:1 | 256² per sprite (from 1024²–2048² 4×4 sheet) | Yes | P0 | Nano Banana — Session 1 (Image 10, plus 3 extra props observed in video: truffle, peanuts, sesame) |

### Category 3: Restaurant, Kitchen Combo & Dining Photography

| Filename (`public/media/dining/`) | Purpose | Aspect | Dimensions (Desktop / Mobile) | Alpha | Priority | Production Method |
|---|---|---|---|---|---|---|
| `combo-dimsum.webp`, `combo-roastduck.webp`, `combo-wokspritz.webp`, `combo-sunsettable.webp` | Section 03 Kitchen 4 combo cards | 16:10 | 800×500 / 560×350 | No | P1 | Nano Banana — Session 3 (Moody dark-lit editorial dining photography) |
| `strip-roastduck.webp`, `strip-dimsum.webp`, `strip-wokstation.webp`, `strip-handpulled.webp`, `strip-oolong.webp`, `strip-sichuan.webp`, `strip-dumplingbar.webp`, `strip-thebar.webp`, `strip-longtables.webp` | Section 04 Dining at The Wok 9 expanding strips (also reusable for Menu Book left spreads!) | 4:3 (desktop wide) / 16:9 (mobile) | 1200×900 / 780×520 | No | P1 | Nano Banana — Session 3 (Consistent warm amber/crimson restaurant photography) |
| `zone-bar.webp`, `zone-terrace.webp`, `zone-lounge.webp`, `zone-sunsetdeck.webp` | Section 06 Booking "WHERE" 4 seat zone thumbnails | 16:10 | 480×300 / 320×200 | No | P1 | Nano Banana — Session 4 (Architectural interior & beachfront terrace lighting) |
| `booking-slide-01.webp` .. `booking-slide-05.webp` | Section 06 Booking rotating editorial lifestyle photo panel | 3:4 (desktop) / 16:9 (mobile crop) | 900×1200 / 780×440 | No | P1 | Nano Banana — Session 4 (Warm nightlife / cocktail bar lifestyle photography) |
| `mood-01.webp` .. `mood-08.webp` | Section 09 Every Night Has a Mood cards (Sunset Sessions, After Work, Slow Sundays, Behind the Bar, Red Room, Sichuan Rita, Late Night, Neon Fridays) | 4:3 | 800×600 / 560×420 | No | P1 | Nano Banana — Session 4 (Vibrant red/amber flash nightlife photography) |

### Category 4: Cocktail Photography

| Filename (`public/media/cocktails/`) | Purpose | Aspect | Dimensions (Desktop / Mobile) | Alpha | Priority | Production Method |
|---|---|---|---|---|---|---|
| `cocktail-01-sichuan-rita.webp` through `cocktail-08-champagne-rain.webp` (8 cards: Sichuan Rita, Neon Sour, Jasmine Negroni, Oolong Fashioned, Yuzu Sunset, Lychee Spritz, Golden Coupe, Champagne Rain) | Section 07 Cocktail Reel pinned horizontal cards | 3:4 | 720×960 / 520×690 | No | P1 | Nano Banana — Session 5 (Cohesive flash-lit editorial bar cocktail series, warm tungsten/neon crimson highlights) |

### Category 5: Background Textures

| Filename (`public/media/textures/`) | Purpose | Aspect | Dimensions | Alpha | Priority | Production Method |
|---|---|---|---|---|---|---|
| `linen-tile.webp` | Seamless woven cream/beige linen tablecloth for Hero rotating table & Set Your Own Table | 1:1 (tileable) | 1024×1024 | No | P0 | Nano Banana — Session 1 (Image 1) |
| `paper-parchment.webp` (or pure CSS subtle noise + radial gradient) | Menu Book warm parchment texture | 1:1 | 512×512 (or SVG `feTurbulence` data URI) | No | P2 | Pure CSS/SVG noise preferred (0 KB network) or Session 6 subtle paper scan |
| `leather-grain.webp` (or CSS grain) | Menu Book dark leather cover | 1:1 | 512×512 | No | P2 | Pure CSS subtle micro-texture + gold SVG border |

### Category 6: Kitchen Videos (3 Clips × 2 Resolutions + Posters)

| Filename (`public/media/videos/`) | Purpose | Aspect | Desktop Variant | Mobile Variant | Poster | Priority | Production Method |
|---|---|---|---|---|---|---|---|
| `kitchen-line.mp4` (`-mobile.mp4`, `-poster.webp`) | Section 03 The Kitchen full-bleed background loop (chef tossing fiery wok) | 16:9 | 1080p H.264/MP4 (~2.0–3.0 MB, muted, 6–8s loop) | 540p H.264/MP4 (~0.9–1.4 MB, 35–55% smaller) | `kitchen-line-poster.webp` | P1 | Client footage / AI video (Veo) encoded with `ffmpeg -movflags +faststart`, stripped audio track |
| `station-fire.mp4` (`-mobile.mp4`, `-poster.webp`) | Section 10 Fire & Steam left comparison clip (`02 FIRE — Wok hei at 400°`) | 16:9 (desktop) / 9:16 crop-safe center | 1080p muted loop (~1.5–2.2 MB) | 540p muted loop (~0.7–1.1 MB) | `station-fire-poster.webp` | P1 | Same dual-encode pipeline |
| `station-steam.mp4` (`-mobile.mp4`, `-poster.webp`) | Section 10 Fire & Steam right comparison clip (`03 STEAM — Bamboo, slow & soft`) | 16:9 | 1080p muted loop (~1.5–2.2 MB) | 540p muted loop (~0.7–1.1 MB) | `station-steam-poster.webp` | P1 | Same dual-encode pipeline |

### Category 7: Brand Assets

| Filename (`public/media/brand/`) | Purpose | Aspect | Format | Alpha | Priority | Production Method |
|---|---|---|---|---|---|---|
| `logo-the-wok.svg` | Header, Intro Loader, Menu Book Cover, Offers, Footer (`THE WOK` where "O" is a stylized wok pan + handle + flickering flame) | ~1.8:1 | Clean hand-authored SVG (supports CSS flame animation!) | Yes | P0 | Custom SVG vector code (supports light/crimson/gold variants via `currentColor`) |
| `ember-sprite.png` (or offscreen Canvas) | Pre-blurred warm ember glow particle sprite (`HOW-WE-MADE.md`) | 1:1 | 64×64 generated on offscreen `<canvas>` once at boot | Yes | P1 | Procedural offscreen `<canvas>` (0 KB network!) |

### Category 8: Menu Book Assets

| Filename (`public/media/menu/`) | Purpose | Aspect | Dimensions | Alpha | Priority | Production Method |
|---|---|---|---|---|---|---|
| `menu-welcome-dimsum.webp`, `menu-wok-flame.webp`, `menu-roast-kitchen.webp`, `menu-noodles-lift.webp`, `menu-bar-lantern.webp` | Left-hand full-bleed / editorial photos on spreads 1–5 of Open the Book | 3:4 (full page) / 16:9 (Welcome) | 900×1200 / 600×800 | No | P1 | Reuse Dining Strips photos (`strip-dimsum`, `strip-wokstation`, `strip-roastduck`, `strip-handpulled`, `strip-thebar`) or produce dedicated vertical crops in Session 3 |

### Category 9: Decorative Graphics

- **Hero Painterly Orange Halo Ring:** Layered inline SVG brush-stroke concentric arcs (`#E85A14`) rotated gently via CSS (`@keyframes spin`). Zero raster overhead.
- **Hero Table Curved Typography (`BY THE SEA · FIRE & SMOKE · THE WOK`):** Inline SVG `<textPath>` along circular `<path>`.
- **Menu Book Gold Cover Border & Chinese Square Stamp Seals (`点`, `镬`, `烧`, `面`, `茶`), Wavy Divider Rule:** Inline crisp SVG vectors.
- **Receipt Ticket Serrated Edge & Barcode Stub (`YOUR TABLE`):** CSS `radial-gradient` / `clip-path` sawtooth + crisp inline SVG barcode.
- **Cocktail Jelly Ribbon:** Dynamic inline SVG `<path>` + `<textPath>`.
- **Offers Crimson Sunburst Rays & Dashed Starburst Seal:** Pure CSS `repeating-conic-gradient` + inline SVG dashed circle.

### Category 10: Icons & UI SVG Elements

- Standard UI icons (`ArrowLeft`, `ArrowRight`, `ArrowUpRight`, `Plus`, `Minus`, `Menu`, `X`, `Star`, `Sparkles`): imported cleanly from **`lucide-react`** (already installed).
- FSSAI Veg / Non-Veg square-dot indicators: minimal semantic CSS component (`12×12px` square border + centered `6px` dot).

---

## 3. Recommended Nano Banana Batch Sessions (Consistency Matrix)

To guarantee photographic unity across the entire site, generate custom imagery in **5 grouped sessions**:

1. **Session 1 — Core Table Flat-Lays (10 images, STRICTLY ONE CHAT):** `linen-tile` + all 8 signature overhead dishes + `props-grid` (14+ loose ingredients). *Highest fidelity impact on the entire site.*
2. **Session 2 — Craving Category Cutouts (5–6 drink/share icons):** `Cocktails`, `Gimlets`, `Mocktails`, `Tea`, `To Share` (food categories reuse Session 1 renders).
3. **Session 3 — Culinary & Kitchen Editorial (13 images):** 9 Dining Strips + 4 Kitchen Combo Cards (consistent moody dark-wood / tungsten / steam / wok flame color grade).
4. **Session 4 — Venue, Booking & Bar Nights (17 images):** 4 Seat Zones + 5 Booking Slideshow lifestyle shots + 8 "Every Night Has a Mood" party/bar cards (consistent seafront luxury nightlife tone).
5. **Session 5 — Signature Cocktails (8 images):** `01 Sichuan Rita` through `08 Champagne Rain` (consistent flash-lit portrait glassware framing with clean negative space at bottom for white typography).
