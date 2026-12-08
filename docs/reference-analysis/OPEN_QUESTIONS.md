# OPEN QUESTIONS & UNVERIFIABLE DETAILS — THE WOK

> Every item below cannot be definitively verified from the 14 uploaded reference files (`[UNKNOWN / NOT VERIFIABLE]`) or contains a discrepancy across sources that requires product/client confirmation prior to implementation.

---

## 1. Visual & Media Assets (Critical Blockers for Pixel-Fidelity)

1. **Custom Media Availability vs. Generation:** None of the original production images, transparent food flat-lays, loose ingredient sprites, cocktail/venue photos, or 3 kitchen MP4 videos were included in the uploaded archive.
   - *Question:* Should we generate the full custom image library via **Google Nano Banana** (following the 5-session batch plan in `ASSET_MANIFEST.md`) before building UI, or will you upload any real restaurant photos/videos directly?
2. **Kitchen Video Sources (3 Clips):** Nano Banana generates still imagery, not MP4 video (`kitchen-line.mp4`, `station-fire.mp4`, `station-steam.mp4`).
   - *Question:* Will you provide the 3 kitchen video clips (or authorize animated high-res poster / client footage / alternative video assets), since arbitrary stock substitutes are prohibited?
3. **Logo Asset (`THE WOK`):** The brand mark (stylized wok pan replacing "O" with rising flame + handle) is clearly legible in the video/screenshots, allowing high-fidelity vector SVG reconstruction.
   - *Question:* Do you have the original brand SVG, or should we author an exact vector SVG reconstruction from the reference?

---

## 2. Unshown Interactive Flows & Sub-Views

4. **"Book in 3D" / "Explore the Venue" Action:** Buttons labeled `BOOK IN 3D` (Nav, Booking card, Footer) and `Pick your seat in 3D / EXPLORE THE VENUE →` (Fire & Steam) appear across the site, yet **neither the video nor `PSEUDOCODE.md` shows what opens when clicked**.
   - *Question:* Should `"Book in 3D"` open an interactive 2D/isometric seat-picker modal (letting users pick tables across Bar Counter, Terrace, Lounge, Sunset Deck and syncing to the Booking form), scroll to `#booking`, or be treated as a separate future phase?
5. **Mobile Hamburger Menu Drawer (`≡`):** Observed in the mobile top bar (`TeZWAHCm5yS0aQ_f348c5b7.mp4`), but never opened during the 60s video recording.
   - *Question:* Confirm standard full-height crimson mobile drawer containing `Home`, `Cocktails`, `Menu`, `Kitchen`, `Book in 3D`, `Book a Table`, and live open hours.
6. **"Choose by Craving" Click Action:** Section 02b (`Dim Sum`, `From the Wok`, `Roast`, `Noodles`, `Rice`, `Cocktails`, `Gimlets`, `Mocktails`, `Tea`, `To Share`) was observed in the video (`00:17–00:19`) but not clicked.
   - *Question:* Should tapping a food craving activate that tab in Set Your Own Table (or jump to the matching chapter in Open the Book) and tapping drink cravings jump to Cocktail Reel / Bar & Tea spread?
7. **"Photo Credits" Link in Footer:** Visible under `RESERVATIONS` in the footer (`00:58`), destination not shown. Should it open a lightweight modal?

---

## 3. Content, Pricing & Copy Gaps

8. **Section Ordering Confirmation:** The video shows `Menu Book -> Book a Table -> Cocktail Reel -> Special Offers -> Every Night Has a Mood -> Fire & Steam -> Footer`, whereas `README.md` lists `Cocktail Reel -> Offers -> Menu Book -> Fire & Steam -> Every Night Has a Mood -> Booking`.
   - *Recommendation:* Follow the **actual live site order from the video** (which is also corroborated by screenshot edge overlaps in `06-offers.png` and `09-every-night-has-a-mood.png`). Please confirm.
9. **Complete Dish Copy for Hero Dishes #4–#8 & Full Table Builder Catalog:**
   - Verified in full from screenshots/video: `Truffle Xiao Long Bao (₹595)`, `Red Oil Wontons (₹475)`, `Kung Pao Prawns (₹895)`, `Crispy Spring Rolls (₹345)`, `Prawn Har Gow (₹495 / ₹545)`, `Fire-Tossed Pak Choi (₹495)`, `Black Pepper Chicken (₹745)`, `Garlic Broccoli (₹425)`, `Dan Dan Noodles (₹545)`, `Prawn Wok Fried Rice (₹545)`, `Hakka Veg Noodles (₹445)`, `Egg Fried Rice (₹425)`, `Mango Pomelo Sago (₹395)`, `Coconut Pudding (₹345)`, `Sesame Balls (₹325)`, `Mango Pancake (₹375)`.
   - Partially compressed in video: exact 5-bar Flavour Meter scores (`HEAT/UMAMI/SWEET/TANG/SMOKE`), exact pairing cocktails, and exact allergen lists for Hero dishes #1 and #4–#8; plus the exact Roast chapter dish prices on pages 06–07 (`Cantonese Roast Duck`, `Char Siu`, `Carving Board for Two`) and Slide #4 of the Special Offers carousel (`Happy Hour` details).
   - *Question:* Should we fill the unreadable micro-copy with accurate, culinary-consistent copy derived from the documented dishes (`PROMPTS.md`), or do you have the original `data.js`?
10. **Minor Data Discrepancies to Reconcile:**
    - **Prawn Har Gow Price:** `₹495` in Set Your Own Table (`02-set-your-own-table.png`) vs `₹545` in Menu Book (`07-menu-book.png`). Confirm canonical price (single data source).
    - **Opening Hours Consistency:** Hero pill displays `OPEN NOW · UNTIL 23:30` (`01-hero-rotating-table.png`) while Footer displays `Tue–Thu 6:30 PM – 1 AM`, `Fri–Sat 6:30 PM – 2 AM`, `Sun 5 PM – 1 AM`, `Mon Closed` (`00:58`). Confirm which schedule drives both the Footer and the live Hero pill.
    - **Contact Details:** Footer shows placeholder client info (`Beach Road, Seafront Promenade`, `Your City · 000 000`, `hello@thewok.example`, `+91 00000 00000`, `WWW.THEWOK.EXAMPLE`). Confirm whether to retain these exact reference placeholders.
11. **Typography Exact Secondary Fonts:** `Archivo Expanded` and `Anton` are explicitly documented. The body sans (`Inter`/`Plus Jakarta Sans`), italic script accent (`Hand-folded`, `craving`), and CJK typeface (`Noto Serif SC`) are inferred. Confirm if Google Fonts equivalents are approved.
