# REFERENCE AUDIT — THE WOK (CHINESE KITCHEN & COCKTAIL BAR)

> **Audit Scope:** Recursive verification of every uploaded reference file in `/public/assets/aistudio/`, full timeline inspection of the combined desktop/mobile video, individual inspection of all 9 desktop screenshots, and complete review of all 4 repository documentation files.
>
> **Evidence Classification Key:**
> - `[OBSERVED IN VIDEO]` — Directly verified from frame-by-frame inspection of `TeZWAHCm5yS0aQ_f348c5b7.mp4`
> - `[OBSERVED IN SCREENSHOT]` — Directly verified from the 9 standalone desktop PNG screenshots
> - `[DOCUMENTED IN REPOSITORY]` — Explicitly stated in `README`, `HOW-WE-MADE`, `PROMPTS`, or `PSEUDOCODE`
> - `[ENGINEERING INFERENCE]` — Deduced from observed visual/behavioral mechanics or standard web architecture
> - `[UNKNOWN / NOT VERIFIABLE]` — Missing from uploaded artifacts or illegible due to compression

---

## 1. Repository Nature & Completeness

- `[DOCUMENTED IN REPOSITORY]` As confirmed in `README_cf24cc3a.md`, the original `restaurant-premium` repository is a **case-study / making-of documentation repository**, NOT executable application source code ("The source code itself is private").
- `[DOCUMENTED IN REPOSITORY]` The original site was implemented as a static single-page application using **vanilla HTML, CSS, and JavaScript** with no build step and no frontend framework.
- All **14** uploaded reference files (4 Markdown docs, 9 desktop screenshots, 1 combined desktop+mobile MP4 video) are present, intact, and successfully inspected.

---

## 2. Complete File Inventory

| # | File Path | File Type | Size (Bytes) | Dimensions / Specs | Purpose | Inspected | Relevant |
|---|---|---|---|---|---|---|---|
| 1 | `/public/assets/aistudio/README_cf24cc3a.md` | Markdown (UTF-8) | 3,129 | 62 lines | Project overview, screenshot index, high-level stack summary | Yes | High |
| 2 | `/public/assets/aistudio/HOW-WE-MADE_65a0fc9a.md` | Markdown (UTF-8) | 3,703 | 49 lines | Content-first architecture, asset workflow, CSS motion overview, mobile approach, performance audit table | Yes | Critical |
| 3 | `/public/assets/aistudio/PROMPTS_8fd57fd1.md` | Markdown (UTF-8) | 9,201 | 124 lines | Section-by-section design/build prompts, follow-up fix logs, and full 10-image food flat-lay prompt spec | Yes | Critical |
| 4 | `/public/assets/aistudio/PSEUDOCODE_78e40477.md` | Markdown (UTF-8) | 4,489 | 123 lines | Plain-language behavioral pseudocode for 9 interactive subsystems | Yes | Critical |
| 5 | `/public/assets/aistudio/01-hero-rotating-table_faca6ddc.png` | PNG (RGBA 8-bit) | 2,388,521 | 1895 × 876 | Desktop screenshot: Hero rotating table (active dish: Kung Pao Prawns, 03/08) + floating nav + bottom ticker | Yes | Critical |
| 6 | `/public/assets/aistudio/02-set-your-own-table_8a8d671c.png` | PNG (RGBA 8-bit) | 1,641,313 | 1895 × 872 | Desktop screenshot: Set Your Own Table builder with 5 dishes placed, `×2`/`×3` badges, and `YOUR TABLE` ticket (₹5,385) | Yes | Critical |
| 7 | `/public/assets/aistudio/03-kitchen_b9f71e02.png` | PNG (RGBA 8-bit) | 1,465,984 | 1916 × 847 | Desktop screenshot: The Kitchen video banner + 4 overlapping combo cards | Yes | Critical |
| 8 | `/public/assets/aistudio/04-dining-strips_bb6bdefc.png` | PNG (RGBA 8-bit) | 1,306,278 | 1916 × 867 | Desktop screenshot: Dining at The Wok 9 expanding vertical photo strips (`Dim Sum` expanded) | Yes | Critical |
| 9 | `/public/assets/aistudio/05-cocktail-reel_b06d3bd0.png` | PNG (RGBA 8-bit) | 1,351,075 | 1917 × 867 | Desktop screenshot: Cocktail Reel pinned horizontal strip (`02`–`05` visible), jelly ribbon, progress `03 / 08` | Yes | Critical |
| 10 | `/public/assets/aistudio/06-offers_2de8d2be.png` | PNG (RGBA 8-bit) | 808,626 | 1906 × 767 | Desktop screenshot: Special Offers carousel (`Hand-folded DIM SUM BRUNCH FEAST`, Save 30% Off) | Yes | Critical |
| 11 | `/public/assets/aistudio/07-menu-book_ceba9fac.png` | PNG (RGBA 8-bit) | 743,742 | 1917 × 802 | Desktop screenshot: Interactive 3D Menu Book (`Welcome to The Wok` / `Chapter I: Dim Sum` spread, pages 02–03) | Yes | Critical |
| 12 | `/public/assets/aistudio/08-fire-and-steam_409ba9ec.png` | PNG (RGBA 8-bit) | 1,479,526 | 1890 × 872 | Desktop screenshot: Fire & Steam dual-video split wiper, outlined marquee, and 3D seat card | Yes | Critical |
| 13 | `/public/assets/aistudio/09-every-night-has-a-mood_e16465b6.png` | PNG (RGBA 8-bit) | 1,219,023 | 1917 × 837 | Desktop screenshot: Every Night Has a Mood crimson card track (`Sichuan Rita` lifted with expanded details panel) | Yes | Critical |
| 14 | `/public/assets/aistudio/TeZWAHCm5yS0aQ_f348c5b7.mp4` | MP4 (H.264 / HE-AAC) | 6,752,279 | 720 × 1280, 30 fps, 60.0s (1,800 frames) | Combined promotional showcase reel embedding **both** desktop (top, ~654×368 px within frame) and mobile (bottom, ~254×546 px within frame) walkthroughs simultaneously | Yes | Critical |

---

## 3. Video Frame Composition & Timeline Breakdown

`[OBSERVED IN VIDEO]` The uploaded MP4 is **not** two separate full-resolution recordings; it is a single vertical 9:16 social showcase reel (`720×1280`, 30 fps, 60.00s) containing:
- **Top embedded viewport:** Desktop walkthrough inside a rounded browser frame (`~654×368 px`, ~16:9 aspect ratio).
- **Bottom embedded viewport:** Mobile walkthrough inside a rounded phone frame (`~254×546 px`, ~9:19.3 aspect ratio).
- **Surrounding promotional chrome** (header pills `Full Stack / UI/UX / Backend / Live Site`, `@genz.webdeveloper`, `DESKTOP + MOBILE BUILD`, side callouts, `COMMENT "repo"` sticker) — **strictly NOT part of The Wok website** and must be excluded from reconstruction.

### Complete Video Timeline (`00:00` – `00:59`)

| Timestamp | Frames | Section Observed (Desktop & Mobile) | Key Visual & Behavioral Evidence `[OBSERVED IN VIDEO]` |
|---|---|---|---|
| `00:00 – 00:02` | `0 – 65` | **00. Intro Loader** | Dark espresso-crimson radial screen; "THE WOK" logo with animated rising flame + ember particles inside wok pan; `"CHINESE KITCHEN"` fades in; `"FIRING UP THE WOK..."` caption at bottom. At `~00:02.1` (frame 65), a dark circular iris shrinks toward the top-left logo while the 8 dishes pop/fade sequentially clockwise onto the centered linen table. |
| `00:02 – 00:10` | `66 – 300` | **01. Hero — Rotating Food Table** | Full 8-dish round linen table zooms & translates to right edge (desktop) / bottom edge (mobile). Active dish #1 `TRUFFLE XIAO LONG BAO` (`₹595`, deep crimson bg) -> rotates to #2 `RED OIL WONTONS` (`₹475`, maroon-brown bg) -> clicks `"VIEW THE DISH"` (`00:05–00:07`): dish zooms, 5 ingredient sprites + dark pill callout tags fly out (`Red chilli`, `Garlic`, `Peanuts`, `Scallion`, `Sesame`), left column switches to full dish detail view (`← BACK TO THE TABLE`, `FLAVOUR`, 5-bar meter `HEAT/UMAMI/SWEET/TANG/SMOKE`, `ON THE PLATE`, `ALLERGENS`, `WE POUR`, `- 2 +` stepper, `ADD TO YOUR TABLE`). Closes back to table -> rotates to #3 `KUNG PAO PRAWNS` (`₹895`, warm cinnamon-brown bg) -> opens `"VIEW THE DISH"` (`00:08–00:10`) with ingredient flyouts and closes. |
| `00:10 – 00:17` | `301 – 525` | **02. Set Your Own Table** | White canvas. Left: wooden-rimmed round linen table. Dishes added via `+` drop and bounce onto circular slots (`Truffle Xiao Long Bao`, `Red Oil Wontons` ×2, `Kung Pao Prawns`, `Fire-Tossed Pak Choi`, `Black Pepper Chicken`, etc.). Tabs switched sequentially across `TO START` -> `FROM THE WOK` -> `FROM THE ROAST` -> `NOODLES & RICE` -> `SOMETHING SWEET`. Right: floating receipt `YOUR TABLE` updates total live (`₹1,845` -> `₹2,340` -> `₹3,085` -> `₹3,830`). Mobile shows compact table on top, horizontal tabs, 3-up horizontal dish cards, and sticky yellow `ORDER WITH MY BOOKING` footer bar. |
| `00:17 – 00:19` | `526 – 575` | **02b. Choose by Craving Strip** *(Undocumented in README/PROMPTS!)* | Horizontal strip between Set Your Own Table and The Kitchen: left label `菜单` + `CHOOSE BY craving`, followed by 10 circular/cutout category thumbnails (`Dim Sum`, `From the Wok`, `Roast`, `Noodles`, `Rice`, `Cocktails`, `Gimlets`, `Mocktails`, `Tea`, `To Share`) with plate count & starting price. Mobile shows horizontal carousel with `01`, `02`, `03` top-right indices. |
| `00:19 – 00:21` | `576 – 640` | **03. The Kitchen & Combo Cards** | Rounded dark full-bleed wok flame video card (`THE KITCHEN`, `CLEAN FLAVOURS, FIERCE FIRE, HONEST INGREDIENTS`, `SEE THE MENU ->`, `01 FULL FLAME · LIVE FROM THE LINE`), overlapped on lower edge by 4 combo cards (`DIM SUM PARTY BOX`, `ROAST DUCK FEAST`, `WOK & SPRITZ FOR TWO`, `SUNSET TABLE FOR SIX`) with `Add to my booking` CTA buttons (visible below price row). Mobile scrolls combo cards horizontally. |
| `00:21 – 00:24` | `641 – 735` | **04. Dining at The Wok** | `— FOOD & DRINKS —` / `DINING AT THE WOK` + subtitle. 9 vertical photo panels (`Roast Duck`, `Dim Sum`, `Wok Station`, `Hand-Pulled`, `Oolong Service`, `Sichuan Pantry`, `Dumpling Bar`, `The Bar`, `Long Tables`). Cursor sweeps left-to-right expanding panels (`Wok Station`, `Oolong Service`, `The Bar`, `Long Tables`). Mobile stacks strips vertically, expanding as user scrolls. |
| `00:24 – 00:33` | `736 – 990` | **05. The Menu — Open the Book** | `— THE MENU —` / `OPEN THE BOOK`. Closed leather cover (`THE WOK / The Menu / 菜单`) with giant pale watermark `菜单` behind it. Scroll/chapter clicks flip 3D pages one by one with subtle curl, spine shadow, and staggered text reveal: Cover -> Welcome / Dim Sum (02–03) -> From the Wok (04–05) -> Roast (06–07) -> Noodles & Rice (08–09) -> Bar & Tea (10–11) -> The Fire Tasting / Thank You (12–13). Mobile shows single-page width with bottom compact Chinese character chips (`书`, `点`, `镬`, `烧`, `面`, `茶`, `宴`). |
| `00:33 – 00:37` | `991 – 1110` | **06. Book a Table** | Rounded dark burgundy-espresso card. Desktop: left rotating photo slideshow (dots indicator + floating white `YOUR TABLE` boarding stub), right form (`DATE` chips with `CLOSED` state, `TIME` pills, `WHERE` 4 photo zone cards, `GUESTS` stepper, `NAME`, `PHONE`, carried-over `Pre-order · ₹3,085 · ...` banner, yellow `REQUEST MY TABLE ↗` + outlined `BOOK IN 3D VIEW →`). Mobile: single-column card with rotating photo as short cover header + overlaid title. |
| `00:37 – 00:44` | `1111 – 1335` | **07. Cocktail Reel** | Wavy maroon **Jelly Ribbon** above section. Eyebrow `THE COCKTAIL BAR OF THE WOK`, giant animated typewriter headline (`SERIOUSLY` / `DANGEROUSLY` / `MUCH TOO` / `WILDLY` / `SERIOUSLY` + `DELICIOUS.`). Pinned horizontal scroll across 8 tilted cocktail cards (`01 SICHUAN RITA` through `08 CHAMPAGNE RAIN`) with scroll-velocity wobble and bottom-right `SCROLL → [bar] 0n / 08` indicator. |
| `00:45 – 00:47` | `1336 – 1435` | **08. Special Offers Carousel** | Rounded crimson sunburst slider card with diagonal yellow/white wipe transition, arrows, and 4 pagination dots. Observed slides: `Today's SPECIAL` (wok bowl), `Hand-folded DIM SUM BRUNCH FEAST` (bamboo steamer, Save 30% Off), `Carved for you ROAST DUCK` (roast duck plate). Mobile switches to tall portrait card with dish centered below headline. |
| `00:48 – 00:52` | `1436 – 1570` | **09. Every Night Has a Mood** | Rounded crimson container (`AT THE BAR THIS WEEK` / `EVERY NIGHT HAS A MOOD.`). Auto-scrolling tilted bar-night photo cards (`SUNSET SESSIONS`, `AFTER WORK`, `SLOW SUNDAYS`, `BEHIND THE BAR`, `RED ROOM`, `SICHUAN RITA`, `LATE NIGHT`, `NEON FRIDAYS`, etc.). Mobile shows single centered card with lift/expand. |
| `00:53 – 00:57` | `1571 – 1720` | **10. Fire & Steam Comparison** | Giant diagonal/slanted red/outlined marquees above (`STEAM · WOK HEI · DIM SUM · FIRE & STEAM`) and below (`MADE TO ORDER ✦ SINCE THE FIRST FLAME`). Rounded 16:9 split-video player with `02 FIRE` (left) and `03 STEAM` (right), circular white `← →` drag handle auto-sweeping smoothly, top-center `TWO STATIONS. ONE KITCHEN.` + `BOOK A RESERVATION →`, top-right `Pick your seat in 3D` card (desktop). Mobile uses tall vertical split frame. |
| `00:57 – 00:59` | `1721 – 1800` | **11. Footer** | Rounded crimson container: `Let's Raise a Glass Together.` + `THE WOK BAR & KITCHEN` logo, 4-column info grid (`EXPLORE`, `RESERVATIONS`, `FIND US`, opening hours), copyright line `© 2026 The Wok · Bar & Kitchen. All rights reserved.` + `Please drink responsibly.` |

---

## 4. Explicit Source Discrepancies

Every conflict found across the repository docs, screenshots, and video is logged below:

1. **Section Order Discrepancy (`[OBSERVED IN VIDEO]` vs `[DOCUMENTED IN REPOSITORY]`):**
   - `README.md` / `PROMPTS.md` number sections as: `Hero -> Set Your Own Table -> Kitchen -> Dining Strips -> Cocktail Reel -> Offers -> Menu Book -> Fire & Steam -> Every Night Has a Mood -> Booking`.
   - **Actual live DOM order `[OBSERVED IN VIDEO]`:**
     `Intro Loader -> Hero -> Set Your Own Table -> Choose by Craving Strip -> Kitchen & Combos -> Dining Strips -> Menu Book -> Book a Table -> Cocktail Reel -> Special Offers -> Every Night Has a Mood -> Fire & Steam -> Footer`.
   - **Resolution:** Follow the **actual live website order observed in the video** (and verify in `06-offers.png`, where the bottom of the Cocktail Reel progress bar `08 / 08` is visibly sitting directly above Offers, and in `09-every-night-has-a-mood.png`, where the slanted Fire & Steam marquee is visibly sitting directly underneath Every Night Has a Mood—confirming the video's exact ordering!).
   - *Sub-note on `09-every-night-has-a-mood.png`:* At the very top edge of `09-every-night-has-a-mood.png`, Menu Book chapter chips appear briefly behind the nav—indicating the README screenshots were captured across slightly different iterations, whereas the video captures the final cohesive build.
2. **Undocumented Section & Sub-Features Found Only in Video:**
   - **Choose by Craving** 10-category strip between Set Your Own Table and The Kitchen (`[OBSERVED IN VIDEO]` at `00:17–00:19`; absent from `README.md` and `PROMPTS.md`).
   - **Intro Loader** with flame logo + circular iris reveal (`[OBSERVED IN VIDEO]` at `00:00–00:02`; absent from docs/screenshots).
   - **Hero "View the Dish" Expanded Profile Card** with 5-axis Flavour Meter (`HEAT`, `UMAMI`, `SWEET`, `TANG`, `SMOKE`), `ON THE PLATE`, `ALLERGENS`, `WE POUR`, and direct `ADD TO YOUR TABLE` quantity stepper (`[OBSERVED IN VIDEO]` at `00:05–00:10`; only ingredient flyout was mentioned in `PROMPTS.md`).
   - **Fixed Bottom Announcement Ticker Bar** (`[OBSERVED IN VIDEO]` & `[OBSERVED IN SCREENSHOT]` across all 9 screenshots; mentioned briefly in `HOW-WE-MADE.md` performance table as "bottom ticker").
   - **"Book in 3D" / "Explore the Venue" CTA** appears in Nav, Booking card, Fire & Steam card, and Footer (`[OBSERVED IN SCREENSHOT]` & `[OBSERVED IN VIDEO]`), but no 3D venue view modal/page is shown in the video or documented in `PSEUDOCODE.md`.
3. **Price & Opening Hours Minor Variations:**
   - Hero pill says `OPEN NOW · UNTIL 23:30` (`[OBSERVED IN SCREENSHOT]` `01-hero-rotating-table.png`), while Footer hours say `Mon · Closed`, `Tue–Thu · 6:30 PM – 1 AM`, `Fri–Sat · 6:30 PM – 2 AM`, `Sun · 5 PM – 1 AM` (`[OBSERVED IN VIDEO]` `00:58`).
   - Prawn Har Gow is `₹495` in `02-set-your-own-table.png` (`PRAWN HAR GOW`) and `₹545` in `07-menu-book.png` (`Crystal Prawn Har Gow`).
4. **Menu Book & Offers Missing Standalone Screenshots:**
   - **No standalone desktop screenshots** exist for: `Intro Loader`, `Choose by Craving`, `Book a Table`, `Footer`, or `Hero View-the-Dish` expanded state. All five were reverse-engineered via zoomed frame extraction from `TeZWAHCm5yS0aQ_f348c5b7.mp4`.
   - **No standalone mobile screenshots** exist; all mobile specifications are derived from the bottom mobile viewport in `TeZWAHCm5yS0aQ_f348c5b7.mp4` plus `HOW-WE-MADE.md` / `PROMPTS.md`.

---

## 5. Missing / Unavailable Original Assets

The uploaded archive contains **only documentation, screenshots, and the walkthrough video**. None of the production media files are included in the repository:
- 0 of 10 food flat-lay transparent PNGs & linen texture
- 0 of 14 loose ingredient sprite cutouts
- 0 venue/dining/cocktail/bar-night WebP photos (~30+ distinct images)
- 0 of 3 kitchen videos (desktop + 540p mobile variants + poster frames)
- 0 brand logo vector/PNG files (`THE WOK` flame wordmark in dark/light/footer variants)
- 0 custom font files (though Google Fonts `Archivo`, `Anton`, and body/editorial sans can be loaded cleanly)
- Original `data.js` JSON/JS content file (partial dish/cocktail/menu items have been reconstructed from screenshots & video; missing items are explicitly listed in `OPEN_QUESTIONS.md`).
