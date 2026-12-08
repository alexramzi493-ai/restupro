# DESIGN SPECIFICATION — THE WOK (DESKTOP & MOBILE)

> Every visual token, layout structure, typographic scale, and breakpoint adaptation below is derived directly from the 9 standalone desktop PNGs (`~1900×850 px`), zoomed frame inspections of `TeZWAHCm5yS0aQ_f348c5b7.mp4` (desktop + mobile), and repository docs (`PROMPTS.md`, `HOW-WE-MADE.md`).

---

## 1. Extracted Design System

### 1.1 Color Palette

*Note: Exact hex values below were sampled directly from the uncompressed PNG screenshots (`[OBSERVED IN SCREENSHOT]`); semantic naming and roles align with `[DOCUMENTED IN REPOSITORY]` ("deep crimson, sun yellow, cream, white").*

| Token | Sampled Hex | Usage & Evidence |
|---|---|---|
| `--color-crimson` | `#B5133C` | Primary brand crimson: section headings (`SET YOUR OWN TABLE`, `DINING AT THE WOK`, `DELICIOUS.`, `OPEN THE`), Mood container bg, Footer container bg, active tab pills, progress bar `[OBSERVED IN SCREENSHOT]` |
| `--color-crimson-nav` | `#9E212B` / `#A02A25` | Floating glassmorphic navigation pill fill (translucent crimson-ruby over dark/light surfaces with thin gold highlight stroke) `[OBSERVED IN SCREENSHOT]` |
| `--color-maroon-deep` | `#5C1222` | Cocktail Jelly Ribbon fill, deep shadows, menu leather accents `[OBSERVED IN SCREENSHOT]` |
| `--color-espresso-dark` | `#230B08` / `#1A0807` | Intro loader dark edge, Booking card dark surface, Menu Book leather cover `[OBSERVED IN VIDEO]` |
| `--color-hero-bg-dynamic` | Per-dish radial gradient: `#6E0F24` (XLB), `#6B1D19` (Wontons), `#79391A` -> `#3A1508` (Kung Pao) | Hero canvas shifts warm dark background gradient per active signature dish `[OBSERVED IN VIDEO]` `[OBSERVED IN SCREENSHOT]` |
| `--color-sun-yellow` | `#F6B800` / `#F4BC19` / `#FED34F` | Primary accent: secondary headline words (`PRAWNS`, `HONEST`, `BOOK`, `TABLE.`, `Glass Together.`), primary CTA pills (`BOOK A TABLE`, `ORDER WITH MY BOOKING`, `REQUEST MY TABLE`), badges (`CHEF'S PICK`, `SIGNATURE`, `DAY PILLS`) `[OBSERVED IN SCREENSHOT]` |
| `--color-vermilion` | `#E8401C` / `#E85A14` | Active dish rotating painterly aura ring on Hero table, oversized cocktail index numbers (`01`–`08`), Chinese seal accents `[OBSERVED IN SCREENSHOT]` |
| `--color-cream-linen` | `#E5D8C5` / `#C7B299` | Round table woven linen texture surface `[OBSERVED IN SCREENSHOT]` |
| `--color-parchment` | `#F3ECDC` / `#E4CCC1` | Menu Book paper leaves (with warm spine shading gradient) `[OBSERVED IN SCREENSHOT]` |
| `--color-ticket-paper` | `#FDF7EE` / `#F7E7DB` | `YOUR TABLE` receipt body & total band `[OBSERVED IN SCREENSHOT]` |
| `--color-wood-rim` | `#5B331B` | Round wooden dining table rim in Set Your Own Table `[OBSERVED IN SCREENSHOT]` |
| `--color-page-bg` | `#FFFFFF` | Main page canvas for all non-hero sections `[OBSERVED IN SCREENSHOT]` |
| `--color-ink-dark` | `#1C1614` / `#2A201D` | Primary body text & dish prices on light surfaces `[OBSERVED IN SCREENSHOT]` |
| `--color-ink-muted` | `#6E635E` | Secondary descriptions & subtitles on light surfaces `[OBSERVED IN SCREENSHOT]` |
| `--color-save-green` | `#1B7A43` (text/border) / `#EAF7EF` (bg) | `Save ₹490` badge on Kitchen combo cards `[OBSERVED IN SCREENSHOT]` |
| `--color-veg-green` | `#1E8E3E` | Vegetarian square-dot icon `[OBSERVED IN SCREENSHOT]` |
| `--color-nonveg-red` | `#B83B1D` | Non-vegetarian square-dot icon `[OBSERVED IN SCREENSHOT]` |

### 1.2 Typography System

| Role | Font Family | Evidence & Characteristics |
|---|---|---|
| **Wide Heavy Display** | `Archivo` (Ultra-Expanded / Black 900 — documented as `Archivo Expanded`) | `[DOCUMENTED IN REPOSITORY]` (`PROMPTS.md` Brief). Used for wide punchy headlines: `EVERY NIGHT HAS A MOOD.`, `SERIOUSLY / WILDLY DELICIOUS.`, `BOOK A TABLE.`, `Let's Raise a Glass Together.`, `TWO STATIONS. ONE KITCHEN.`, nav items, eyebrows. |
| **Condensed Poster Display** | `Anton` (400, uppercase, tight leading ~0.92–0.96) | `[DOCUMENTED IN REPOSITORY]` (`PROMPTS.md` Brief). Used for dish names (`KUNG PAO PRAWNS`, `TRUFFLE XIAO LONG BAO`), section titles (`SET YOUR OWN TABLE`, `DINING AT THE WOK`, `OPEN THE BOOK`, `CLEAN FLAVOURS, FIERCE FIRE`), cocktail card titles & big numbers (`01`–`08`), combo card titles, menu chapter titles. |
| **Editorial / Script Accent** | Italic bold condensed/serif (`Playfair Display Italic` or `Anton Italic` / cursive brush for `Hand-folded`, `craving`, `The Menu`, `Dim Sum`, `FIRE`, `STEAM`) | `[ENGINEERING INFERENCE]` from `[OBSERVED IN SCREENSHOT]` (`04-dining-strips`, `06-offers`, `07-menu-book`, `08-fire-and-steam`). |
| **Body & UI Sans** | Clean geometric/grotesque sans (`Inter` or `Plus Jakarta Sans` / `DM Sans`) | `[ENGINEERING INFERENCE]` from `[OBSERVED IN SCREENSHOT]`. Crisp small descriptions, prices, form labels, metadata. |
| **CJK Accents** | System / Noto Serif SC / Noto Sans SC (`镬气`, `点心`, `菜单`, `谢谢`, `镬炒`, `烧味`, `面饭`, `茶酒`) | `[OBSERVED IN SCREENSHOT]` (`01`, `07`) & `[OBSERVED IN VIDEO]`. |

### 1.3 Global Persistent Chrome

1. **Floating Top Navigation Bar (`[OBSERVED IN SCREENSHOT]` `01`, `05`, `07`, `09`):**
   - **Desktop:** Fixed centered floating pill (`~62%` viewport width, max `~960px`, height `~56px`, `border-radius: 9999px`), translucent crimson fill (`rgba(150, 22, 34, 0.88)` + `backdrop-filter: blur(12px)`), subtle golden-amber 1px border shimmer, soft elevation shadow.
     - Left: `THE WOK` flame logo mark.
     - Center: `HOME`, `COCKTAILS`, `MENU`, `KITCHEN` uppercase bold links; active section highlighted in solid yellow pill (`#F6B800`, dark ink text).
     - Right: Outlined pill `BOOK IN 3D` + solid yellow pill `BOOK A TABLE` with circular crimson arrow icon (`→`).
   - **Mobile (`[OBSERVED IN VIDEO]`):** Full-width top sticky crimson bar (`height ~52px`), left `THE WOK` logo, right circular hamburger menu button (`≡`).
2. **Fixed Bottom Announcement Ticker (`[OBSERVED IN SCREENSHOT]` all 9 PNGs & `[OBSERVED IN VIDEO]`):**
   - Full-width `~28–32px` tall bright crimson bar pinned at bottom of viewport (`z-index` above page content).
   - Continuous seamless horizontal marquee in uppercase bold white small-caps separated by yellow 4-point star `✦`:
     `PRIVATE BEACH CABANAS FOR CELEBRATIONS ✦ TEA PAIRING MENU NOW POURING ✦ LIVE WOK STATION EVERY EVENING ✦ DIM SUM BRUNCH · SATURDAY & SUNDAY ✦ SUNSET TABLES OPEN FROM 5:45 PM ✦`

---

## 2. Section-by-Section Desktop & Mobile Specification

*(Ordered strictly by the live website flow `[OBSERVED IN VIDEO]`)*

### Section 00: Intro Loader `[OBSERVED IN VIDEO]`
- **Desktop (`00:00–00:02`):** Full-viewport (`100vw × 100dvh`) dark radial gradient (`#3B0B0A` center -> `#120403` edges). Centered `THE WOK` white custom logo with animated flame & rising ember particles inside the wok bowl; `CHINESE KITCHEN` tracked red-gold subtitle fades in beneath; tiny tracked uppercase `"FIRING UP THE WOK..."` near bottom center. Exit: circular iris clip-path shrinks up-left toward the navbar logo (`~600ms`), revealing the hero table underneath.
- **Mobile:** Identical centered composition scaled proportionally for narrow viewport (`390×844`), same circular iris exit.

### Section 01: Hero — Rotating Food Table `[OBSERVED IN SCREENSHOT]` `[OBSERVED IN VIDEO]`
- **Desktop (`1600×900` / `1895×876`):**
  - Full-viewport height (`100vh` minus ticker, `min-height: 760px`), overflow hidden, dynamic radial background color per dish.
  - **Initial Intro State (`00:02`):** Circular woven-linen table centered (`~68vh` diameter) showing all 8 round stoneware dishes in a ring; after ~0.8s, smoothly scales up and translates right so its left arc fills the right ~62% of the viewport (`center X ≈ 92%`, `center Y ≈ 62%`).
  - **Left Column (`~38%` width, left padding `~5%`):**
    - Eyebrow: horizontal rule + vertical Chinese `镬气` (red-orange) + `THE WOK · CHINESE KITCHEN BY THE SEA`.
    - Index & category: `03 / 08 ——— FROM THE WOK`.
    - Dish Title: 2-line stacked `Anton` (~96–116px, line-height `0.90`), Line 1 white (`KUNG PAO`), Line 2 sun yellow (`PRAWNS`).
    - Description: 2 lines muted warm-white (`~15–16px`, max-width `360px`).
    - Price & CTA row: Veg/Non-veg square icon + bold price (`₹895`, `32px`) + white pill CTA `VIEW THE DISH →` (crimson text).
    - Carousel Controls: Left circular ghost arrow (`←`), 8 thin horizontal dash indicators (active dash brighter/wider gold), Right circular ghost arrow (`→`).
    - Helper caption: circular icon + `DRAG THE TABLE · TAP THE DISH TO SEE WHAT'S INSIDE`.
  - **Right Table Area (`~62%` width):**
    - Large circular woven-linen platter with faint concentric inner guide ring + curved debossed/translucent typography along the inner track (`BY THE SEA · FIRE & SMOKE · THE WOK`).
    - 8 dishes positioned at `45°` intervals; active dish sits at the 9-o'clock / front-left focal position surrounded by a glowing rotating painterly orange/vermilion brush-stroke halo ring (`#E85A14`).
    - Bottom-right floating status badge: translucent dark olive-brown pill with glowing yellow status dot + `OPEN NOW · UNTIL 23:30`.
  - **"View the Dish" Expanded State (`[OBSERVED IN VIDEO]` `00:05–00:09`):**
    - Table zooms smoothly onto active dish; neighboring dishes fade/recede; 5 loose ingredient PNG sprites fly outward around the right side of the dish with dark rounded callout tags (Title + uppercase micro-subtitle, e.g., `Red chilli / SLOW HEAT`).
    - Left column swaps to detailed dish breakdown: `← BACK TO THE TABLE`, description, `FLAVOUR` label + italic tagline (`Fiery, tangy, nutty`), 5-attribute segmented bar meter (`HEAT`, `UMAMI`, `SWEET`, `TANG`, `SMOKE` — 5 bars each), `ON THE PLATE` bulleted ingredients, two-column `ALLERGENS` & `WE POUR` pairing, and bottom `- qty +` stepper + white pill `ADD TO YOUR TABLE · ₹475`.
- **Mobile (`390×844`, `[OBSERVED IN VIDEO]`):**
  - Top half (~46% height): Compact left-aligned dish header (`01 / 08 — TO START`, 2-line `Anton` title ~44px, concise description, price + `VIEW THE DISH` pill).
  - Bottom half (~54% height): Upper arc of the rotating linen table rises from the bottom edge, placing the active dish centered horizontally at 12-o'clock with the orange painterly halo; neighboring dishes peek on left and right edges.
  - In "View the Dish" mode: Top panel expands with `← BACK TO THE TABLE`, flavour tagline, 5-bar flavour meter, `- qty +` + `ADD TO YOUR TABLE · ₹950`; active dish sits below with 4–5 compact ingredient sprites + dark pill labels arranged along its lower arc.

### Section 02: Set Your Own Table `[OBSERVED IN SCREENSHOT]` `[OBSERVED IN VIDEO]`
- **Desktop (`1895×872`):**
  - Pure white `#FFFFFF` background, generous padding, 3-column grid (`~42%` Table | `~36%` Menu List | `~22%` Sticky Receipt Ticket).
  - **Left Column (Sticky):** Huge round dark-wood-rimmed (`#5B331B`, ~18px border with subtle bevel shadow) woven-linen table (`~680–740px` diameter). Added dishes drop into radial slots (up to 5–8 visible spots cleanly arranged without chaotic overlap); duplicate additions show a dark circular `×2` / `×3` pill badge overlapping the plate bottom.
  - **Center Column:**
    - Stacked `Anton` crimson heading `SET YOUR OWN / TABLE` (`~76px`, line-height `0.90`).
    - 2-row pill filter tabs: `TO START` (solid crimson active), `FROM THE WOK`, `FROM THE ROAST`, `NOODLES & RICE`, `SOMETHING SWEET` (light outline pills).
    - Vertical list of dishes separated by hairlines: circular dish thumbnail (`~68px`) with top-right crimson count badge if in cart, `Anton` dish title (crimson when selected, dark ink otherwise) + veg/non-veg dot, 2-line muted description, right-aligned bold price (`₹595`), and circular bordered `+` button (`36px`).
  - **Right Column (Sticky):**
    - Slightly tilted (`~1.5deg`) cream receipt card (`YOUR TABLE`) with serrated ticket bottom edge, side notches between line items and total, and a decorative barcode strip (`THE WOK · KEEP THIS STUB`) at bottom.
    - Top crimson diagonal-striped header (`— 9 ITEMS`, `YOUR TABLE`, underlined `CLEAR TABLE` action).
    - Item rows: `3× Truffle xiao long bao`, price `₹1,785`, subtle circular `-` decrement button.
    - Total band (`#F7E7DB`): `TOTAL` left, giant crimson `₹5,385` right, full-width sun-yellow pill button `ORDER WITH MY BOOKING` with circular crimson arrow.
- **Mobile (`390×844`, `[OBSERVED IN VIDEO]`):**
  - Stacked vertical flow:
    1. Centered round wooden-rimmed linen table (`~260px` diameter) at top displaying added dishes.
    2. `SET YOUR OWN TABLE` heading + horizontal scrollable category filter pills.
    3. Horizontal snap-scroll row of compact white bordered dish cards (thumbnail top, truncated dish name, price left + circular `+` right).
    4. Sticky compact bottom bar inside section: `TOTAL ₹3,085` on left + yellow pill `ORDER WITH MY BOOKING →` on right (replacing the full desktop receipt card).

### Section 02b: Choose by Craving Strip `[OBSERVED IN VIDEO]` *(Undocumented in README)*
- **Desktop (`00:17–00:19`):** Full-width white strip (`padding: ~32px 48px`) directly below Set Your Own Table. Left header lockup: red vertical `菜单` + uppercase tracked `CHOOSE BY` + italic crimson `craving`. To the right: single horizontal row of 10 minimal dish/drink category cutouts (`Dim Sum`, `From the Wok`, `Roast`, `Noodles`, `Rice`, `Cocktails`, `Gimlets`, `Mocktails`, `Tea`, `To Share`), each with bold dark title and micro-meta (`05 PLATES · ₹425`, `TASTING FOR TWO`).
- **Mobile (`00:18`):** Left-aligned `菜单 CHOOSE BY craving` header above a horizontal swipeable carousel showing ~2.5 large category cutouts at a time, each annotated with faint top-right index numbers (`01`, `02`, `03`...).

### Section 03: The Kitchen & Combo Cards `[OBSERVED IN SCREENSHOT]` `[OBSERVED IN VIDEO]`
- **Desktop (`1916×847`):**
  - Outer horizontal padding `~48px`; large rounded dark container (`border-radius: 24px`, height `~540px`) housing a full-bleed looping wok-flame kitchen video with dark left-to-right readability gradient overlay.
  - Upper-left content overlay: thin gold rule + `THE KITCHEN` eyebrow; 2-line `Anton` headline (`CLEAN FLAVOURS, FIERCE FIRE,` white / `HONEST` yellow `INGREDIENTS` white); short 2-line white subcopy; dark translucent pill button `SEE THE MENU →`; caption `01 FULL FLAME · LIVE FROM THE LINE`.
  - **Overlapping 4-Column Combo Card Grid:** Positioned with negative top margin (`~ -120px`) overlapping the lower portion of the video card (`grid-template-columns: repeat(4, 1fr)`, gap `20px`, horizontal inset `~28px`).
  - Each Combo Card (`border-radius: 18px`, white bottom panel, subtle shadow):
    - Top 16:10 photo with yellow top-left pill (`CHEF'S PICK`, `SIGNATURE`, `DATE NIGHT`, `GROUP`), dark bottom-left pill (`STEAMER`, `ROAST`, `WOK`, `SHARING`), white bottom-right rating pill (`4.9 ★ | 3.8K`).
    - Body: `Anton` title (`DIM SUM PARTY BOX`), crimson dot-separated summary (`4 baskets · 2 teas · for 2`), dashed divider, strikethrough old price (`₹2,180`) + bold price (`₹1,690`) + green outlined `Save ₹490` pill, and full-width subtle outlined button `Add to my booking` at bottom (`[OBSERVED IN VIDEO]` `00:20`).
- **Mobile (`390×844`, `[OBSERVED IN VIDEO]`):**
  - Rounded tall dark kitchen video card (`~480px` tall) with headline stacked top-left, overlapped at bottom by a horizontal snap-scrolling carousel of combo cards (~1.25 cards visible per viewport width so the next card peeks in).

### Section 04: Dining at The Wok — Expanding Photo Strips `[OBSERVED IN SCREENSHOT]` `[OBSERVED IN VIDEO]`
- **Desktop (`1916×867`):**
  - Centered section header: `— FOOD & DRINKS —` crimson tracked eyebrow, giant `Anton` crimson `DINING AT THE WOK` (`~78px`), muted single-line subtitle `"A concise kitchen menu: honest plates built around clean ingredients and careful fire."`
  - Horizontal flex container (`height: ~520px`, `gap: 10px`, horizontal margins `~48px`) containing **9** tall rounded (`border-radius: 18px`) photo strips:
    1. `Roast Duck` | 2. `Dim Sum` | 3. `Wok Station` | 4. `Hand-Pulled` | 5. `Oolong Service` | 6. `Sichuan Pantry` | 7. `Dumpling Bar` | 8. `The Bar` | 9. `Long Tables`.
  - **Expanded Strip:** `flex-grow` widens to `~42%` of container width; displays bottom-left `THE WOK` yellow tracked eyebrow + bold italic white display title (`Dim Sum`) over a subtle bottom dark vignette.
  - **Collapsed Strips:** Narrow vertical pillars (`~6.5%` width each) displaying bottom-aligned `writing-mode: vertical-rl; transform: rotate(180deg)` uppercase white label (`ROAST DUCK`, `WOK STATION`, etc.).
- **Mobile (`390×844`, `[OBSERVED IN VIDEO]`):**
  - Strips stack **vertically** (`flex-direction: column`, full width minus `16px` padding).
  - Collapsed strips are thin horizontal photo bars (`~52–60px` tall) with horizontal left-aligned white uppercase labels.
  - Active strip expands vertically (`~220–260px` tall) showing full photo + `THE WOK` / italic title lockup.

### Section 05: The Menu — Interactive 3D Menu Book `[OBSERVED IN SCREENSHOT]` `[OBSERVED IN VIDEO]`
- **Desktop (`1917×802`):**
  - Tall scroll-pinned white stage (`height = 100vh * (1 + pages * 0.8)`).
  - Centered sticky viewport: top eyebrow `— THE MENU —`, `Anton` headline `OPEN THE` (crimson) `BOOK` (yellow).
  - Subtle background graphic behind book: giant faint blush `菜单` watermark when closed; soft blush geometric block shapes behind open spreads.
  - **Book Geometry:** Closed cover centered (`width ~400px`, `height ~540px`, leather-brown `#2B140C` with gold corner ornaments, `THE WOK` logo, italic gold `The Menu`, red `菜单`, `CHINESE KITCHEN BY THE SEA`, red fabric ribbon peeking at bottom). Open spread shifts smoothly to center (`width ~800px`, `height ~540px`) with realistic central spine shadow gradient.
  - **Spreads (7 Chapter States):**
    1. `COVER`: Leather front cover
    2. `DIM SUM` (Pages 02–03): Left = photo + `镬气` + `WELCOME TO THE WOK` + wok hei intro + Table of Contents with page numbers (`03`–`11`); Right = `点心 / CHAPTER I / DIM SUM` + red square seal `点` + wavy red divider + italic tagline + 5 dishes with veg/non-veg icons, dotted leaders, and `₹` prices + legend `Veg · Non-veg · ₹, taxes extra`.
    3. `FROM THE WOK` (Pages 04–05): Left = full-bleed wok-flame photo + bottom-left `镬炒 / From the Wok`; Right = `CHAPTER II / FROM THE WOK` + seal `镬` + 4 dishes (`Kung Pao Prawns`, `Black Pepper Lamb`, `Fire-Tossed Greens`, `Sichuan Hot Pot Tofu`).
    4. `ROAST` (Pages 06–07): Left = full-bleed roast duck/chefs photo + `烧味 / Roast`; Right = `CHAPTER III / ROAST` + seal `烧` + roast dishes (`Cantonese Roast Duck`, `Char Siu`, `Carving Board for Two`).
    5. `NOODLES & RICE` (Pages 08–09): Left = full-bleed noodles photo + `面饭 / Noodles & Rice`; Right = `CHAPTER IV / NOODLES & RICE` + seal `面` + 4 dishes (`Dan Dan Noodles`, `Hand-Pulled Noodle Soup`, `Dry-Fried Ho Fun`, `Prawn Wok Fried Rice`).
    6. `BAR & TEA` (Pages 10–11): Left = full-bleed red-lantern bar photo + `茶酒 / Bar & Tea`; Right = `CHAPTER V / BAR & TEA` + seal `茶` + 6 drinks (`Smoked Lychee Old Fashioned ₹795`, `Five-Spice Negroni ₹750`, `Jasmine Gimlet ₹725`, `Sunset Highball ₹695`, `Blood Orange Hibiscus ₹445`, `Iron Goddess Oolong ₹345`).
    7. `TASTING` (Pages 12–13): Left = `镬气宴 / THE FIRE TASTING` 6-course tasting list (`₹2,950 PER GUEST · WHOLE TABLE` + crimson `RESERVE THE TASTING` pill); Right = `谢谢` + `THE WOK` logo + allergy note.
  - **Bottom Chapter Navigation Bar:** Left crimson arrow circle (`←`), pill container with 7 chapter buttons (`COVER`, `DIM SUM`, `FROM THE WOK`, `ROAST`, `NOODLES & RICE`, `BAR & TEA`, `TASTING` — active chip solid yellow), right crimson arrow circle (`→`).
- **Mobile (`390×844`, `[OBSERVED IN VIDEO]` `[DOCUMENTED IN REPOSITORY]`):**
  - Switches to **single-page width** mode (`~92vw`) with larger legible menu text (photo page or text page shown cleanly at full phone width; spreads can be navigated one page/chapter at a time).
  - Bottom chapter navigation switches to compact circular/pill Chinese character chips (`书`, `点`, `镬`, `烧`, `面`, `茶`, `宴`, active yellow) flanked by small arrows so all 7 fit on one row without wrapping.
  - When pin ends, eliminates dead vertical space under the book by pulling the next section cleanly up (`[DOCUMENTED IN REPOSITORY]` `HOW-WE-MADE.md`).

### Section 06: Book a Table `[OBSERVED IN VIDEO]` `[DOCUMENTED IN REPOSITORY]`
- **Desktop (`00:33–00:37`):**
  - Centered large dark rounded card (`max-width: ~1160px`, `border-radius: 24px`, dark burgundy-espresso `#230B09` with subtle warm border).
  - 2-column split (`~38%` Left Media | `~62%` Right Form):
    - **Left Panel:** Full-height rotating bar/dining photography slideshow (`object-fit: cover`), top-left pagination dots (`5` dots, active wider yellow pill), bottom floating white `YOUR TABLE` live booking ticket (`THE WOK / BY THE SEA`, 4 live fields `DATE`, `TIME`, `GUESTS`, `SEAT`, barcode graphic).
    - **Right Panel (`padding: ~28–36px`):**
      - Top header: `BOOK A` (white) `TABLE.` (yellow) in `Archivo Expanded` + right-aligned `RESERVATIONS` micro-label.
      - `DATE` row: 10 compact dark rounded day tiles (`7 DEC CLOSED` dimmed/disabled, `8 DEC TUE`, ..., `10 DEC THU` active solid yellow, ..., `MORE DATES`).
      - `TIME` row: Horizontal dark pill slots (`6:30 PM`, `7 PM`, `7:30 PM` active yellow, `8 PM`, `8:30 PM`, `9 PM`, `9:30 PM`, `10 PM`, `10:30 PM`, `11 PM`).
      - `WHERE` row: 4 photo-backed zone cards (`BAR COUNTER`, `TERRACE`, `LOUNGE`, `SUNSET DECK`) with bottom-left uppercase label; selected card gets bright yellow 2px border + subtle check/glow.
      - Inputs row: `GUESTS` stepper (`- 2 +`), `NAME` text input, `PHONE` input (`+91`).
      - Conditional Pre-order banner (populated from Set Your Own Table): subtle outlined dark pill `Pre-order · ₹3,085 · 2 × Red oil wontons, Kung pao prawns, Fire-tossed pak choi...`.
      - CTA row: Primary wide sun-yellow pill `REQUEST MY TABLE ↗` + secondary dark outlined pill `BOOK IN 3D VIEW →`.
- **Mobile (`390×844`, `[OBSERVED IN VIDEO]` `00:34–00:36`):**
  - Single-column rounded dark card (`margin: 0 12px`, `border-radius: 20px`).
  - Top rotating lifestyle photo as a short hero cover (`height ~170px`) with pagination dots top-left and `BOOK A TABLE. / RESERVATIONS` sitting over the bottom dark gradient fade.
  - Horizontal scrollable `DATE` chips and `TIME` pills.
  - 4-column compact photo grid for `WHERE` zones.
  - `GUESTS` stepper beside `NAME`, `PHONE` full-width below, Pre-order summary pill, and stacked full-width yellow `REQUEST MY TABLE ↗` + outlined `BOOK IN 3D VIEW →` buttons.

### Section 07: Cocktail Reel `[OBSERVED IN SCREENSHOT]` `[OBSERVED IN VIDEO]`
- **Desktop (`1917×867`):**
  - Full-width pinned white canvas (`overflow: clip` horizontally, tall vertical scroll runway).
  - **Top Jelly Ribbon:** Full-bleed wavy deep-maroon (`#5C1222`) SVG band spanning `100vw` with scrolling uppercase cream text (`JASMINE NEGRONI ◆ LYCHEE SPRITZ ◆ CHAMPAGNE NIGHTS ◆ SUNSET SESSIONS ◆ NEON FRIDAYS ◆ SICHUAN RITA ◆`).
  - **Background/Header Type:** Left-aligned crimson eyebrow `THE COCKTAIL BAR OF THE WOK`, giant 2-line `Archivo Expanded` crimson headline (`SERIOUSLY / DANGEROUSLY / MUCH TOO / WILDLY` typewriter-cycling on Line 1, static `DELICIOUS.` on Line 2 — partially tucked playfully behind the top of the cocktail cards).
  - **Horizontal Cocktail Track:** 8 vertical portrait photo cards (`width ~320px`, `height ~430px`, `border-radius: 20px`, alternating slight baseline offsets & subtle tilts) with giant vermilion-orange (`#E8401C`) `Anton` numbers (`01`–`08`) overlapping the top-right corner outside/across the frame, and bold white arched/slightly curved `Anton` cocktail names at the bottom (`SICHUAN RITA`, `NEON SOUR`, `JASMINE NEGRONI`, `OOLONG FASHIONED`, `YUZU SUNSET`, `LYCHEE SPRITZ`, `GOLDEN COUPE`, `CHAMPAGNE RAIN`).
  - **Bottom-Right Progress Pill:** Soft cream/blush pill (`SCROLL → [crimson progress bar] 03 / 08`).
- **Mobile (`390×844`, `[OBSERVED IN VIDEO]`):**
  - Keeps the top Jelly Ribbon, compact 2-line animated headline (`WILDLY / DELICIOUS.`), and horizontal card track sized so ~1.35 cards are visible across the phone screen (`width ~235px`, `height ~330px`) as vertical scroll drives them sideways.

### Section 08: Special Offers Carousel `[OBSERVED IN SCREENSHOT]` `[OBSERVED IN VIDEO]`
- **Desktop (`1906×767`):**
  - Centered rounded card (`max-width: ~1180px`, `height: ~480px`, `border-radius: 24px`, overflow hidden) on white page background.
  - Deep crimson sunburst/wood-slat textured background with subtle radial rays.
  - **Left (~52%):** Top-left `THE WOK / CHINESE KITCHEN` white/yellow wordmark; italic yellow brush accent (`Hand-folded` / `Today's` / `Carved for you`), giant stacked `Anton` white+yellow promo headline (`DIM SUM / BRUNCH FEAST`), slanted white underline script (`Saturday & Sunday`), bottom row with sun-yellow pill `ORDER NOW` + yellow/white badge `24/7 Home delivery`.
  - **Right (~48%):** Large overhead transparent dish photo (e.g., bamboo steamer of xiao long bao) framed by thin dashed golden concentric circles, floating loose ingredient cutouts (ginger, sesame, truffle, bok choy, spring onion), and circular dashed crimson+yellow starburst badge (`UP TO / SAVE 30% / OFF`), plus micro URL `WWW.THEWOK.EXAMPLE` bottom-right.
  - **Controls:** Circular cream left/right arrow buttons (`<`, `>`) straddling the left/right edges of the card; 4 pagination dots below (active dot elongated crimson pill).
- **Mobile (`390×844`, `[OBSERVED IN VIDEO]`):**
  - Tall rounded vertical promo card (`margin: 0 16px`, `aspect-ratio ~3:4.2`), typography stacked cleanly at top-left and round overhead dish photo centered in the lower half.

### Section 09: Every Night Has a Mood `[OBSERVED IN SCREENSHOT]` `[OBSERVED IN VIDEO]`
- **Desktop (`1917×837`):**
  - Large rounded crimson container (`#B5133C`, `border-radius: 28px`, horizontal margin `~48px`, `padding: 48px 0 64px`, `overflow: hidden`).
  - Top header row (`padding: 0 56px`): Left yellow uppercase eyebrow `AT THE BAR THIS WEEK`, right wide white `Archivo Expanded` headline `EVERY NIGHT HAS A MOOD.`
  - Seamless auto-scrolling horizontal card marquee (duplicated list for infinite loop).
  - Each Card (`width ~360px`, white frame, `border-radius: 18px`, subtle alternating `±2.5deg` tilt at rest):
    - Top photo (`aspect-ratio ~4:3`) with yellow bottom-left badge pill (`THE LOUNGE`, `SIGNATURE`, `WEEKENDS`, `FRIDAY`, `SUNSET SESSIONS`, `AFTER WORK`, `SLOW SUNDAYS`, `BEHIND THE BAR`).
    - Bottom white bar: left crimson `Anton` title (`RED ROOM`, `SICHUAN RITA`, `LATE NIGHT`, `NEON FRIDAYS`), right soft pink circular `↗` button.
    - **Active / Hovered State (`09-every-night-has-a-mood.png`):** Card rotates to `0deg`, lifts (`translateY(-14px)`), circular button turns solid crimson with white `↗`, and an expandable details drawer opens smoothly beneath a hairline divider (`When` left / `SIGNATURE` bold right + 1–2 line description `"Blood orange, chilli salt rim, a sprig of fire."`).
- **Mobile (`390×844`, `[OBSERVED IN VIDEO]`):**
  - Rounded crimson block with stacked eyebrow + 2-line heading (`EVERY NIGHT HAS A / MOOD.`).
  - Horizontal infinite strip sized to ~`270px` card width; tapping a card opens its details drawer and pauses the track.

### Section 10: Fire & Steam Video Comparison `[OBSERVED IN SCREENSHOT]` `[OBSERVED IN VIDEO]`
- **Desktop (`1890×872`):**
  - White background featuring two oversized kinetic slanted/horizontal typographic marquees behind/framing the video container:
    - Top edge: Bold filled crimson + yellow gradient + red outlined `FIRE & STEAM ✦ WOK HEI · DIM SUM`.
    - Bottom edge: Red outlined hollow `MADE TO ORDER ✦ SINCE THE FIRST FLAME`.
  - Centered rounded 16:9 split-video player (`max-width: ~1360px`, `height: ~600px`, `border-radius: 24px`, `overflow: hidden`).
    - Left layer (clipped dynamically via `clip-path: inset(0 calc(100% - var(--split)) 0 0)`): Fire wok-hei video + bottom-left `02` (yellow) / giant glowing orange-amber italic `FIRE` / `WOK HEI AT 400°`.
    - Right layer: Steam bamboo/dim-sum station video + bottom-right `03` (yellow) / giant glowing white italic `STEAM` / `BAMBOO, SLOW & SOFT`.
    - Center vertical 2px white divider line + circular white `48px` drag handle (`← →`).
    - Top-center overlay: `TWO STATIONS.` (white) / `ONE KITCHEN.` (yellow) + `"Watch both stations fire up from your table."` + sun-yellow pill `BOOK A RESERVATION →`.
    - Top-right dark glassmorphic mini-card (`TONIGHT · FROM 6 PM`, `Pick your seat in 3D`, white pill `EXPLORE THE VENUE →`).
- **Mobile (`390×844`, `[OBSERVED IN VIDEO]`):**
  - Oversized red outlined marquees above & below (`STEAM · WOK HEI`, `TO ORDER ✦ SINCE`).
  - Rounded tall vertical split-comparison card (`aspect-ratio ~3:4.2`, `margin: 0 14px`) with vertical wipe left (`02 FIRE`) vs right (`03 STEAM`), circular drag handle centered vertically, and `BOOK A RESERVATION →` pill pinned near bottom center (the top-right 3D glass card is hidden on mobile to keep the frame uncluttered).

### Section 11: Footer `[OBSERVED IN VIDEO]`
- **Desktop (`00:58–00:59`):**
  - Rounded crimson card (`#B5133C`, `border-radius: 24px`, horizontal margins `~48px`, bottom spacing above fixed ticker).
  - Top row: Left 2-line `Archivo Expanded` headline `Let's` (white) / `Raise a` (white) `Glass Together.` (yellow); Right `THE WOK / BAR & KITCHEN` white+flame logo.
  - Hairline translucent white divider.
  - 4-column grid:
    - `EXPLORE`: `Food menu`, `Drinks`, `Offers`
    - `RESERVATIONS`: `Book a table`, `Book in 3D view`, `Photo credits`
    - `FIND US`: `Beach Road, Seafront Promenade`, `Your City · 000 000`, `hello@thewok.example`, `+91 00000 00000`, `Instagram ↗`
    - Opening Hours: `Mon · Closed`, `Tue – Thu · 6:30 PM – 1 AM`, `Fri – Sat · 6:30 PM – 2 AM`, `Sun · 5 PM – 1 AM`
  - Bottom hairline divider + copyright bar: `© 2026 The Wok · Bar & Kitchen. All rights reserved.` left, `Please drink responsibly.` right.
- **Mobile (`390×844`, `[OBSERVED IN VIDEO]` `00:58`):**
  - Rounded crimson card (`margin: 0 14px`, generous vertical padding).
  - Top row: `Let's Raise a Glass Together.` left + `THE WOK` logo right.
  - Middle: 2-column grid (`EXPLORE` | `RESERVATIONS`), followed by stacked `FIND US`, stacked opening hours, hairline divider, and stacked copyright + `Please drink responsibly.`
