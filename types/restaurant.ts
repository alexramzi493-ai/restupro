/**
 * Canonical domain types for The Wok — Chinese Kitchen & Cocktail Bar.
 *
 * Monetary values are stored as integer minor currency units (paise, where 100 paise = ₹1)
 * to eliminate floating-point drift across order calculations.
 */

export type ProvenanceTag = 'observed' | 'documented' | 'provisional';

export type DietaryType = 'veg' | 'non-veg';

export type TableCategoryId =
  | 'to-start'
  | 'from-the-wok'
  | 'from-the-roast'
  | 'noodles-and-rice'
  | 'something-sweet';

export type CravingCategoryId =
  | 'dim-sum'
  | 'from-the-wok'
  | 'roast'
  | 'noodles'
  | 'rice'
  | 'cocktails'
  | 'gimlets'
  | 'mocktails'
  | 'tea'
  | 'to-share';

export type MenuChapterId =
  | 'cover'
  | 'dim-sum'
  | 'from-the-wok'
  | 'roast'
  | 'noodles-and-rice'
  | 'bar-and-tea'
  | 'tasting';

export type MediaAssetKind = 'image' | 'video' | 'svg';
export type MediaLoadPriority = 'p0-critical' | 'p1-section' | 'p2-deferred';
export type AssetGenerationStatus =
  | 'pending-phase-2'
  | 'authored-svg'
  | 'ready';

export interface MediaAssetEntry {
  id: string;
  kind: MediaAssetKind;
  category:
    | 'food'
    | 'ingredients'
    | 'textures'
    | 'dining'
    | 'cocktails'
    | 'offers'
    | 'videos'
    | 'brand';
  purpose: string;
  aspectRatio: string;
  width: number;
  height: number;
  hasAlpha: boolean;
  desktopSrc: string;
  mobileSrc?: string;
  smallSrc?: string;
  posterSrc?: string;
  priority: MediaLoadPriority;
  generationStatus: AssetGenerationStatus;
  productionSession?: string;
}

export interface FlavourMeter {
  tagline: string;
  /** Each score is an integer in [0, 5] */
  heat: number;
  umami: number;
  sweet: number;
  tang: number;
  smoke: number;
  provenance: ProvenanceTag;
}

export interface DishIngredient {
  id: string;
  label: string;
  note: string;
  mediaAssetId: string;
  /** Radial angle in degrees around the plate during "View the Dish" flyout */
  angleDeg: number;
  /** Distance from plate center expressed as a multiplier of plate radius */
  distanceRatio: number;
}

export interface HeroDishTheme {
  bgInner: string;
  bgOuter: string;
  haloColor: string;
}

export interface Dish {
  id: string;
  name: string;
  titleLine1: string;
  titleLine2: string;
  categoryId: TableCategoryId;
  categoryLabel: string;
  description: string;
  /** Integer paise (e.g. 59500 = ₹595) */
  pricePaise: number;
  dietary: DietaryType;
  mediaAssetId: string;
  isSignatureHero: boolean;
  heroOrder?: number;
  heroTheme?: HeroDishTheme;
  flavour?: FlavourMeter;
  onThePlate?: string[];
  allergens?: string[];
  pairing?: string;
  ingredients?: DishIngredient[];
  provenance: ProvenanceTag;
}

export interface MenuCategory {
  id: TableCategoryId;
  label: string;
  chapterTarget: MenuChapterId;
}

export interface CravingCategory {
  id: CravingCategoryId;
  label: string;
  indexLabel: string;
  metaLabel: string;
  mediaAssetId: string;
  /** Target table tab when navigating within Set Your Own Table, or null for bar/tasting chapters */
  tableCategoryTarget: TableCategoryId | null;
  /** Target chapter in the Menu Book */
  menuChapterTarget: MenuChapterId;
  /** Target section anchor for navigation */
  sectionTarget: '#set-your-table' | '#menu-book' | '#cocktail-reel';
}

export interface MenuBookItem {
  id: string;
  dishId?: string;
  name: string;
  description: string;
  pricePaise: number;
  dietary: DietaryType;
  provenance: ProvenanceTag;
}

export interface MenuChapter {
  id: MenuChapterId;
  chapterNumber?: string;
  label: string;
  shortCjkLabel: string;
  cjkTitle: string;
  sealChar: string;
  subtitle: string;
  pageNumbers: [string, string];
  photoAssetId?: string;
  items: MenuBookItem[];
  tastingNote?: {
    courses: string[];
    pricePerGuestPaise: number;
    caption: string;
  };
}

export interface ComboMeal {
  id: string;
  name: string;
  badge: string;
  categoryTag: string;
  summary: string;
  rating: number;
  reviewCountLabel: string;
  originalPricePaise: number;
  pricePaise: number;
  mediaAssetId: string;
  provenance: ProvenanceTag;
}

export interface CocktailItem {
  id: string;
  indexLabel: string;
  name: string;
  description: string;
  pricePaise: number;
  mediaAssetId: string;
  baseTiltDeg: number;
  verticalOffsetPx: number;
  provenance: ProvenanceTag;
}

export interface DiningStripItem {
  id: string;
  title: string;
  verticalLabel: string;
  caption: string;
  mediaAssetId: string;
}

export interface SpecialOffer {
  id: string;
  eyebrowScript: string;
  headlinePrimary: string;
  headlineAccent: string;
  scheduleLabel: string;
  badgeTop?: string;
  badgeHighlight?: string;
  badgeBottom?: string;
  deliveryNote?: string;
  ctaLabel: string;
  ctaTarget: string;
  dishAssetId: string;
  floatingIngredientIds: string[];
  provenance: ProvenanceTag;
}

export interface WeeklyBarEvent {
  id: string;
  title: string;
  whenBadge: string;
  description: string;
  mediaAssetId: string;
  baseTiltDeg: number;
  provenance: ProvenanceTag;
}

export interface SeatingZone {
  id: 'bar-counter' | 'terrace' | 'lounge' | 'sunset-deck';
  label: string;
  mediaAssetId: string;
}

/** 0 = Sunday, 1 = Monday, ... 6 = Saturday */
export type WeekdayIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface DailyOpeningRule {
  day: WeekdayIndex;
  shortLabel: string;
  isClosed: boolean;
  /** Minutes from 00:00 local time (e.g. 18:30 = 1110). May exceed 1440 for past-midnight closing (e.g. 01:00 next day = 1500). */
  openMinutes: number;
  closeMinutes: number;
  displayHours: string;
}

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  sectionId: string;
}

export interface RestaurantContact {
  brandName: string;
  brandSubtitle: string;
  barBrandSubtitle: string;
  addressLines: [string, string];
  email: string;
  phone: string;
  instagramHandle: string;
  websiteDisplay: string;
  copyrightYear: number;
  disclaimer: string;
  provenance: ProvenanceTag;
}

export interface OrderItemRef {
  kind: 'dish' | 'combo';
  id: string;
  quantity: number;
  slotIndex: number | null;
}

export interface ResolvedOrderLine {
  key: string;
  kind: 'dish' | 'combo';
  id: string;
  name: string;
  unitPricePaise: number;
  lineTotalPaise: number;
  quantity: number;
  mediaAssetId: string;
  slotIndex: number | null;
}

export interface BookingHandoffPayload {
  itemCount: number;
  totalPaise: number;
  formattedTotal: string;
  summaryText: string;
  lines: ResolvedOrderLine[];
}
