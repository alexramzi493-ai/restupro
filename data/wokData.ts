import { MEDIA_MANIFEST } from '@/data/mediaManifest';
import type {
  CocktailItem,
  ComboMeal,
  CravingCategory,
  DailyOpeningRule,
  DiningStripItem,
  Dish,
  MenuCategory,
  MenuChapter,
  NavigationItem,
  RestaurantContact,
  SeatingZone,
  SpecialOffer,
  WeeklyBarEvent,
} from '@/types/restaurant';

/**
 * Single Source of Truth for The Wok — Chinese Kitchen & Cocktail Bar.
 *
 * All prices are stored in integer paise (100 paise = ₹1).
 * Every entity carries a `provenance` tag distinguishing:
 * - 'observed': directly read from screenshots or walkthrough video
 * - 'documented': explicitly specified in repository documentation
 * - 'provisional': culinary-consistent value filled where reference was compressed/unavailable
 */

export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  { id: 'home', label: 'HOME', href: '#hero', sectionId: 'hero' },
  { id: 'cocktails', label: 'COCKTAILS', href: '#cocktail-reel', sectionId: 'cocktail-reel' },
  { id: 'menu', label: 'MENU', href: '#menu-book', sectionId: 'menu-book' },
  { id: 'kitchen', label: 'KITCHEN', href: '#kitchen', sectionId: 'kitchen' },
] as const;

export const ANNOUNCEMENT_TICKER_ITEMS: readonly string[] = [
  'PRIVATE BEACH CABANAS FOR CELEBRATIONS',
  'TEA PAIRING MENU NOW POURING',
  'LIVE WOK STATION EVERY EVENING',
  'DIM SUM BRUNCH · SATURDAY & SUNDAY',
  'SUNSET TABLES OPEN FROM 5:45 PM',
] as const;

export const MENU_CATEGORIES: readonly MenuCategory[] = [
  { id: 'to-start', label: 'TO START', chapterTarget: 'dim-sum' },
  { id: 'from-the-wok', label: 'FROM THE WOK', chapterTarget: 'from-the-wok' },
  { id: 'from-the-roast', label: 'FROM THE ROAST', chapterTarget: 'roast' },
  { id: 'noodles-and-rice', label: 'NOODLES & RICE', chapterTarget: 'noodles-and-rice' },
  { id: 'something-sweet', label: 'SOMETHING SWEET', chapterTarget: 'tasting' },
] as const;

export const DISHES: readonly Dish[] = [
  // ---- 8 Signature Hero Dishes (also featured in Set Your Own Table & Menu Book) ----
  {
    id: 'truffle-xiao-long-bao',
    name: 'Truffle Xiao Long Bao',
    titleLine1: 'TRUFFLE',
    titleLine2: 'XIAO LONG BAO',
    categoryId: 'to-start',
    categoryLabel: 'TO START',
    description:
      'Six soup dumplings, eighteen pleats each, a shaving of black truffle and ginger vinegar.',
    pricePaise: 59500,
    dietary: 'non-veg',
    mediaAssetId: 'food-xlb',
    isSignatureHero: true,
    heroOrder: 0,
    heroTheme: {
      bgInner: 'var(--dish-xlb-bg-inner)',
      bgOuter: 'var(--dish-xlb-bg-outer)',
      haloColor: 'var(--dish-xlb-halo)',
    },
    flavour: {
      tagline: 'Silky, rich, aromatic',
      heat: 1,
      umami: 5,
      sweet: 2,
      tang: 3,
      smoke: 1,
      provenance: 'provisional',
    },
    onThePlate: ['Hand-pleated soup dumplings', 'Black winter truffle', 'Ginger black vinegar'],
    allergens: ['Gluten', 'Soy', 'Pork'],
    pairing: 'Iron Goddess Oolong',
    ingredients: [
      { id: 'xlb-truffle', label: 'Black truffle', note: 'SHAVED FRESH', mediaAssetId: 'ing-truffle', angleDeg: -35, distanceRatio: 1.38 },
      { id: 'xlb-ginger', label: 'Young ginger', note: 'JULIENNED', mediaAssetId: 'ing-ginger', angleDeg: -5, distanceRatio: 1.44 },
      { id: 'xlb-scallion', label: 'Scallion', note: 'FINELY SLICED', mediaAssetId: 'ing-scallion', angleDeg: 28, distanceRatio: 1.42 },
      { id: 'xlb-bokchoy', label: 'Cabbage leaf', note: 'STEAMER LINER', mediaAssetId: 'ing-bokchoy', angleDeg: 58, distanceRatio: 1.34 },
    ],
    provenance: 'observed',
  },
  {
    id: 'red-oil-wontons',
    name: 'Red Oil Wontons',
    titleLine1: 'RED OIL',
    titleLine2: 'WONTONS',
    categoryId: 'to-start',
    categoryLabel: 'TO START',
    description:
      'Silky pork wontons in Sichuan chilli oil and black vinegar, crushed peanuts and sesame.',
    pricePaise: 47500,
    dietary: 'non-veg',
    mediaAssetId: 'food-wontons',
    isSignatureHero: true,
    heroOrder: 1,
    heroTheme: {
      bgInner: 'var(--dish-wontons-bg-inner)',
      bgOuter: 'var(--dish-wontons-bg-outer)',
      haloColor: 'var(--dish-wontons-halo)',
    },
    flavour: {
      tagline: 'Fiery, tangy, nutty',
      heat: 4,
      umami: 4,
      sweet: 2,
      tang: 4,
      smoke: 2,
      provenance: 'observed',
    },
    onThePlate: ['Pork & chive wontons', 'Sichuan chilli oil', 'Chinkiang black vinegar', 'Peanut, sesame, scallion'],
    allergens: ['Gluten', 'Peanut', 'Sesame', 'Soy'],
    pairing: 'Five-Spice Negroni',
    ingredients: [
      { id: 'won-chilli', label: 'Red chilli', note: 'SLOW HEAT', mediaAssetId: 'ing-red-chilli', angleDeg: -42, distanceRatio: 1.4 },
      { id: 'won-garlic', label: 'Garlic', note: 'FRIED GOLDEN', mediaAssetId: 'ing-garlic', angleDeg: -16, distanceRatio: 1.45 },
      { id: 'won-peanuts', label: 'Peanuts', note: 'ROASTED CRUNCH', mediaAssetId: 'ing-peanuts', angleDeg: 10, distanceRatio: 1.46 },
      { id: 'won-scallion', label: 'Scallion', note: 'CRISPY SLICE', mediaAssetId: 'ing-scallion', angleDeg: 38, distanceRatio: 1.38 },
      { id: 'won-sesame', label: 'Sesame', note: 'TOASTED NUTTY', mediaAssetId: 'ing-sesame', angleDeg: 55, distanceRatio: 1.45 },
    ],
    provenance: 'observed',
  },
  {
    id: 'kung-pao-prawns',
    name: 'Kung Pao Prawns',
    titleLine1: 'KUNG PAO',
    titleLine2: 'PRAWNS',
    categoryId: 'from-the-wok',
    categoryLabel: 'FROM THE WOK',
    description:
      'Tiger prawns tossed at full flame with dried chillies, cashews and numbing Sichuan pepper.',
    pricePaise: 89500,
    dietary: 'non-veg',
    mediaAssetId: 'food-kungpao',
    isSignatureHero: true,
    heroOrder: 2,
    heroTheme: {
      bgInner: 'var(--dish-kungpao-bg-inner)',
      bgOuter: 'var(--dish-kungpao-bg-outer)',
      haloColor: 'var(--dish-kungpao-halo)',
    },
    flavour: {
      tagline: 'Numbing, smoky, sweet-hot',
      heat: 4,
      umami: 4,
      sweet: 3,
      tang: 3,
      smoke: 4,
      provenance: 'observed',
    },
    onThePlate: ['Tiger prawns', 'Facing heaven chillies', 'Roasted cashews', 'Sichuan peppercorn'],
    allergens: ['Crustaceans', 'Tree nuts', 'Soy'],
    pairing: 'Sunset Highball',
    ingredients: [
      { id: 'kp-chilli', label: 'Dried chilli', note: 'WOK BLISTERED', mediaAssetId: 'ing-red-chilli', angleDeg: -38, distanceRatio: 1.4 },
      { id: 'kp-cashews', label: 'Cashews', note: 'GOLDEN ROASTED', mediaAssetId: 'ing-cashews', angleDeg: -10, distanceRatio: 1.45 },
      { id: 'kp-pepper', label: 'Sichuan pepper', note: 'MALA NUMBING', mediaAssetId: 'ing-peppercorns', angleDeg: 20, distanceRatio: 1.45 },
      { id: 'kp-scallion', label: 'Spring onion', note: 'CHARRED BATONS', mediaAssetId: 'ing-scallion', angleDeg: 48, distanceRatio: 1.38 },
    ],
    provenance: 'observed',
  },
  {
    id: 'fire-tossed-pak-choi',
    name: 'Fire-Tossed Pak Choi',
    titleLine1: 'FIRE-TOSSED',
    titleLine2: 'PAK CHOI',
    categoryId: 'from-the-wok',
    categoryLabel: 'FROM THE WOK',
    description:
      'Baby pak choi blistered at 400° with golden fried garlic, light soy and dried chillies.',
    pricePaise: 49500,
    dietary: 'veg',
    mediaAssetId: 'food-greens',
    isSignatureHero: true,
    heroOrder: 3,
    heroTheme: {
      bgInner: 'var(--dish-greens-bg-inner)',
      bgOuter: 'var(--dish-greens-bg-outer)',
      haloColor: 'var(--dish-greens-halo)',
    },
    flavour: {
      tagline: 'Crisp, garlicky, clean smoke',
      heat: 2,
      umami: 4,
      sweet: 2,
      tang: 1,
      smoke: 4,
      provenance: 'provisional',
    },
    onThePlate: ['Baby pak choi', 'Golden crispy garlic', 'Dried red chillies', 'Aged light soy'],
    allergens: ['Soy', 'Sesame'],
    pairing: 'Jasmine Gimlet',
    ingredients: [
      { id: 'gr-bokchoy', label: 'Baby pak choi', note: 'WOK CHARRED', mediaAssetId: 'ing-bokchoy', angleDeg: -36, distanceRatio: 1.4 },
      { id: 'gr-garlic', label: 'Crispy garlic', note: 'GOLDEN CHIPS', mediaAssetId: 'ing-garlic', angleDeg: -4, distanceRatio: 1.44 },
      { id: 'gr-chilli', label: 'Dried chilli', note: 'GENTLE WARMTH', mediaAssetId: 'ing-red-chilli', angleDeg: 30, distanceRatio: 1.42 },
      { id: 'gr-sesame', label: 'Sesame oil', note: 'TOASTED FINISH', mediaAssetId: 'ing-sesame', angleDeg: 56, distanceRatio: 1.35 },
    ],
    provenance: 'observed',
  },
  {
    id: 'cantonese-roast-duck',
    name: 'Cantonese Roast Duck',
    titleLine1: 'CANTONESE',
    titleLine2: 'ROAST DUCK',
    categoryId: 'from-the-roast',
    categoryLabel: 'FROM THE ROAST',
    description:
      'Mahogany lacquered skin carved in an arc with house plum sauce, cucumber and scallion.',
    pricePaise: 129500,
    dietary: 'non-veg',
    mediaAssetId: 'food-duck',
    isSignatureHero: true,
    heroOrder: 4,
    heroTheme: {
      bgInner: 'var(--dish-duck-bg-inner)',
      bgOuter: 'var(--dish-duck-bg-outer)',
      haloColor: 'var(--dish-duck-halo)',
    },
    flavour: {
      tagline: 'Crisp-skinned, spiced, glossy',
      heat: 1,
      umami: 5,
      sweet: 4,
      tang: 3,
      smoke: 3,
      provenance: 'provisional',
    },
    onThePlate: ['48-hour air-dried duck', 'Five-spice glaze', 'House plum sauce', 'Cucumber & scallion batons'],
    allergens: ['Soy', 'Gluten'],
    pairing: 'Smoked Lychee Old Fashioned',
    ingredients: [
      { id: 'dk-anise', label: 'Star anise', note: 'FIVE-SPICE GLAZE', mediaAssetId: 'ing-star-anise', angleDeg: -38, distanceRatio: 1.4 },
      { id: 'dk-ginger', label: 'Ginger', note: 'WARM AROMATIC', mediaAssetId: 'ing-ginger', angleDeg: -6, distanceRatio: 1.44 },
      { id: 'dk-scallion', label: 'Scallion', note: 'CRISP BATONS', mediaAssetId: 'ing-scallion', angleDeg: 26, distanceRatio: 1.42 },
      { id: 'dk-garlic', label: 'Roast jus', note: 'SLOW REDUCED', mediaAssetId: 'ing-garlic', angleDeg: 54, distanceRatio: 1.36 },
    ],
    provenance: 'provisional',
  },
  {
    id: 'dan-dan-noodles',
    name: 'Dan Dan Noodles',
    titleLine1: 'DAN DAN',
    titleLine2: 'NOODLES',
    categoryId: 'noodles-and-rice',
    categoryLabel: 'NOODLES & RICE',
    description:
      'Wheat noodles in red chilli-sesame sauce, crispy minced chicken, crushed peanuts and bok choy.',
    pricePaise: 54500,
    dietary: 'non-veg',
    mediaAssetId: 'food-dandan',
    isSignatureHero: true,
    heroOrder: 5,
    heroTheme: {
      bgInner: 'var(--dish-dandan-bg-inner)',
      bgOuter: 'var(--dish-dandan-bg-outer)',
      haloColor: 'var(--dish-dandan-halo)',
    },
    flavour: {
      tagline: 'Velvety, numbing, deeply savoury',
      heat: 4,
      umami: 5,
      sweet: 2,
      tang: 3,
      smoke: 2,
      provenance: 'provisional',
    },
    onThePlate: ['Alkaline wheat noodles', 'Toasted sesame paste', 'Crispy minced chicken', 'Chilli oil & peanuts'],
    allergens: ['Gluten', 'Peanut', 'Sesame', 'Soy'],
    pairing: 'Five-Spice Negroni',
    ingredients: [
      { id: 'dd-chilli', label: 'Chilli oil', note: 'HOUSE INFUSED', mediaAssetId: 'ing-red-chilli', angleDeg: -40, distanceRatio: 1.4 },
      { id: 'dd-peanuts', label: 'Peanuts', note: 'CRUSHED ROAST', mediaAssetId: 'ing-peanuts', angleDeg: -10, distanceRatio: 1.45 },
      { id: 'dd-bokchoy', label: 'Bok choy', note: 'BLANCHED CRISP', mediaAssetId: 'ing-bokchoy', angleDeg: 22, distanceRatio: 1.42 },
      { id: 'dd-pepper', label: 'Sichuan pepper', note: 'FRESH GROUND', mediaAssetId: 'ing-peppercorns', angleDeg: 52, distanceRatio: 1.38 },
    ],
    provenance: 'observed',
  },
  {
    id: 'prawn-wok-fried-rice',
    name: 'Prawn Wok Fried Rice',
    titleLine1: 'PRAWN WOK',
    titleLine2: 'FRIED RICE',
    categoryId: 'noodles-and-rice',
    categoryLabel: 'NOODLES & RICE',
    description:
      'Smoky golden jasmine rice tossed with egg, pink prawns, spring onion and house XO sauce.',
    pricePaise: 54500,
    dietary: 'non-veg',
    mediaAssetId: 'food-friedrice',
    isSignatureHero: true,
    heroOrder: 6,
    heroTheme: {
      bgInner: 'var(--dish-friedrice-bg-inner)',
      bgOuter: 'var(--dish-friedrice-bg-outer)',
      haloColor: 'var(--dish-friedrice-halo)',
    },
    flavour: {
      tagline: 'Smoky, savoury, bright wok hei',
      heat: 2,
      umami: 5,
      sweet: 2,
      tang: 2,
      smoke: 5,
      provenance: 'provisional',
    },
    onThePlate: ['Aged jasmine rice', 'Wild sea prawns', 'House XO sauce', 'Charred spring onion'],
    allergens: ['Crustaceans', 'Egg', 'Soy'],
    pairing: 'Lychee Spritz',
    ingredients: [
      { id: 'fr-lime', label: 'Fresh lime', note: 'BRIGHT FINISH', mediaAssetId: 'ing-lime', angleDeg: -38, distanceRatio: 1.4 },
      { id: 'fr-scallion', label: 'Spring onion', note: 'WOK TOSSED', mediaAssetId: 'ing-scallion', angleDeg: -6, distanceRatio: 1.44 },
      { id: 'fr-garlic', label: 'Fried garlic', note: 'CRISP AROMA', mediaAssetId: 'ing-garlic', angleDeg: 26, distanceRatio: 1.42 },
      { id: 'fr-chilli', label: 'XO chilli', note: 'SAVOURY HEAT', mediaAssetId: 'ing-red-chilli', angleDeg: 54, distanceRatio: 1.36 },
    ],
    provenance: 'observed',
  },
  {
    id: 'mango-pomelo-sago',
    name: 'Mango Pomelo Sago',
    titleLine1: 'MANGO POMELO',
    titleLine2: 'SAGO',
    categoryId: 'something-sweet',
    categoryLabel: 'SOMETHING SWEET',
    description:
      'Chilled Alphonso mango cream layered with sago pearls, fresh mango cubes, pomelo and mint.',
    pricePaise: 39500,
    dietary: 'veg',
    mediaAssetId: 'food-mango',
    isSignatureHero: true,
    heroOrder: 7,
    heroTheme: {
      bgInner: 'var(--dish-mango-bg-inner)',
      bgOuter: 'var(--dish-mango-bg-outer)',
      haloColor: 'var(--dish-mango-halo)',
    },
    flavour: {
      tagline: 'Lush, citrusy, chilled silk',
      heat: 0,
      umami: 1,
      sweet: 5,
      tang: 4,
      smoke: 0,
      provenance: 'provisional',
    },
    onThePlate: ['Alphonso mango puree', 'Crystal sago pearls', 'Ruby pomelo segments', 'Garden mint'],
    allergens: ['Dairy'],
    pairing: 'Blood Orange Hibiscus',
    ingredients: [
      { id: 'mp-mango', label: 'Alphonso mango', note: 'DICED RIPE', mediaAssetId: 'ing-mango', angleDeg: -36, distanceRatio: 1.4 },
      { id: 'mp-mint', label: 'Garden mint', note: 'FRESH SPRIG', mediaAssetId: 'ing-mint', angleDeg: 0, distanceRatio: 1.44 },
      { id: 'mp-lime', label: 'Citrus zest', note: 'BRIGHT LIFT', mediaAssetId: 'ing-lime', angleDeg: 38, distanceRatio: 1.4 },
    ],
    provenance: 'observed',
  },

  // ---- Additional Set Your Own Table & Menu Book Dishes (Non-Hero) ----
  {
    id: 'crispy-spring-rolls',
    name: 'Crispy Spring Rolls',
    titleLine1: 'CRISPY',
    titleLine2: 'SPRING ROLLS',
    categoryId: 'to-start',
    categoryLabel: 'TO START',
    description: 'Golden rolls of cabbage, carrot and glass noodles with sweet chilli dip.',
    pricePaise: 34500,
    dietary: 'veg',
    mediaAssetId: 'food-wontons',
    isSignatureHero: false,
    provenance: 'observed',
  },
  {
    id: 'prawn-har-gow',
    name: 'Crystal Prawn Har Gow',
    titleLine1: 'CRYSTAL PRAWN',
    titleLine2: 'HAR GOW',
    categoryId: 'to-start',
    categoryLabel: 'TO START',
    description: 'Translucent wheat-starch dumplings filled with whole prawn and bamboo shoot.',
    /** Canonical reconciled price: ₹495 observed in Set Your Own Table (Menu Book screenshot showed ₹545; reconciled to single source). */
    pricePaise: 49500,
    dietary: 'non-veg',
    mediaAssetId: 'food-xlb',
    isSignatureHero: false,
    provenance: 'provisional',
  },
  {
    id: 'golden-pot-stickers',
    name: 'Golden Pot Stickers',
    titleLine1: 'GOLDEN POT',
    titleLine2: 'STICKERS',
    categoryId: 'to-start',
    categoryLabel: 'TO START',
    description: 'Pan-crisped dumplings with a lacy golden skirt and toasted sesame soy dip.',
    pricePaise: 44500,
    dietary: 'non-veg',
    mediaAssetId: 'food-wontons',
    isSignatureHero: false,
    provenance: 'observed',
  },
  {
    id: 'jade-spinach-dumplings',
    name: 'Jade Spinach Dumplings',
    titleLine1: 'JADE SPINACH',
    titleLine2: 'DUMPLINGS',
    categoryId: 'to-start',
    categoryLabel: 'TO START',
    description: 'Steamed emerald parcels of water chestnut, shiitake mushroom and glass noodle.',
    pricePaise: 42500,
    dietary: 'veg',
    mediaAssetId: 'food-xlb',
    isSignatureHero: false,
    provenance: 'observed',
  },
  {
    id: 'black-pepper-chicken',
    name: 'Black Pepper Chicken',
    titleLine1: 'BLACK PEPPER',
    titleLine2: 'CHICKEN',
    categoryId: 'from-the-wok',
    categoryLabel: 'FROM THE WOK',
    description: 'Wok-seared chicken thighs glazed in cracked Sarawak black pepper and shallots.',
    pricePaise: 74500,
    dietary: 'non-veg',
    mediaAssetId: 'food-kungpao',
    isSignatureHero: false,
    provenance: 'observed',
  },
  {
    id: 'garlic-broccoli',
    name: 'Garlic Broccoli',
    titleLine1: 'GARLIC',
    titleLine2: 'BROCCOLI',
    categoryId: 'from-the-wok',
    categoryLabel: 'FROM THE WOK',
    description: 'Tender stem broccoli flash-tossed in browned garlic oil and Shaoxing wine.',
    pricePaise: 42500,
    dietary: 'veg',
    mediaAssetId: 'food-greens',
    isSignatureHero: false,
    provenance: 'observed',
  },
  {
    id: 'black-pepper-lamb',
    name: 'Black Pepper Lamb',
    titleLine1: 'BLACK PEPPER',
    titleLine2: 'LAMB',
    categoryId: 'from-the-wok',
    categoryLabel: 'FROM THE WOK',
    description: 'Seared tender lamb strips tossed with crushed peppercorn, curry leaf and scallions.',
    pricePaise: 92500,
    dietary: 'non-veg',
    mediaAssetId: 'food-kungpao',
    isSignatureHero: false,
    provenance: 'observed',
  },
  {
    id: 'sichuan-hot-pot-tofu',
    name: 'Sichuan Hot Pot Tofu',
    titleLine1: 'SICHUAN HOT POT',
    titleLine2: 'TOFU',
    categoryId: 'from-the-wok',
    categoryLabel: 'FROM THE WOK',
    description: 'Silken tofu simmered in fermented broad-bean paste, chilli oil and leeks.',
    pricePaise: 59500,
    dietary: 'veg',
    mediaAssetId: 'food-greens',
    isSignatureHero: false,
    provenance: 'observed',
  },
  {
    id: 'char-siu-roast',
    name: 'Honey-Glazed Char Siu',
    titleLine1: 'HONEY-GLAZED',
    titleLine2: 'CHAR SIU',
    categoryId: 'from-the-roast',
    categoryLabel: 'FROM THE ROAST',
    description: 'Caramelized Cantonese roast glazed with wildflower honey and fermented red bean.',
    pricePaise: 109500,
    dietary: 'non-veg',
    mediaAssetId: 'food-duck',
    isSignatureHero: false,
    provenance: 'provisional',
  },
  {
    id: 'carving-board-for-two',
    name: 'Carving Board for Two',
    titleLine1: 'CARVING BOARD',
    titleLine2: 'FOR TWO',
    categoryId: 'from-the-roast',
    categoryLabel: 'FROM THE ROAST',
    description: 'Half Cantonese roast duck, honey char siu, lotus pancakes and house condiments.',
    pricePaise: 219500,
    dietary: 'non-veg',
    mediaAssetId: 'food-duck',
    isSignatureHero: false,
    provenance: 'provisional',
  },
  {
    id: 'hakka-veg-noodles',
    name: 'Hakka Veg Noodles',
    titleLine1: 'HAKKA VEG',
    titleLine2: 'NOODLES',
    categoryId: 'noodles-and-rice',
    categoryLabel: 'NOODLES & RICE',
    description: 'High-flame tossed noodles with charred cabbage, beansprouts, scallions and dark soy.',
    pricePaise: 44500,
    dietary: 'veg',
    mediaAssetId: 'food-dandan',
    isSignatureHero: false,
    provenance: 'observed',
  },
  {
    id: 'egg-fried-rice',
    name: 'Egg Fried Rice',
    titleLine1: 'EGG FRIED',
    titleLine2: 'RICE',
    categoryId: 'noodles-and-rice',
    categoryLabel: 'NOODLES & RICE',
    description: 'Fragrant jasmine rice wok-tossed over roaring fire with golden egg ribbons and chives.',
    pricePaise: 42500,
    dietary: 'non-veg',
    mediaAssetId: 'food-friedrice',
    isSignatureHero: false,
    provenance: 'observed',
  },
  {
    id: 'hand-pulled-noodle-soup',
    name: 'Hand-Pulled Noodle Soup',
    titleLine1: 'HAND-PULLED',
    titleLine2: 'NOODLE SOUP',
    categoryId: 'noodles-and-rice',
    categoryLabel: 'NOODLES & RICE',
    description: 'Springy pulled wheat noodles in 8-hour aromatic broth with greens and chilli crisp.',
    pricePaise: 49500,
    dietary: 'veg',
    mediaAssetId: 'food-dandan',
    isSignatureHero: false,
    provenance: 'provisional',
  },
  {
    id: 'dry-fried-ho-fun',
    name: 'Dry-Fried Ho Fun',
    titleLine1: 'DRY-FRIED',
    titleLine2: 'HO FUN',
    categoryId: 'noodles-and-rice',
    categoryLabel: 'NOODLES & RICE',
    description: 'Wide flat rice noodles blistered in dark soy with beansprouts and charred chives.',
    pricePaise: 52500,
    dietary: 'veg',
    mediaAssetId: 'food-dandan',
    isSignatureHero: false,
    provenance: 'provisional',
  },
  {
    id: 'coconut-pudding',
    name: 'Coconut Pudding',
    titleLine1: 'COCONUT',
    titleLine2: 'PUDDING',
    categoryId: 'something-sweet',
    categoryLabel: 'SOMETHING SWEET',
    description: 'Silky chilled coconut milk pudding finished with toasted coconut flakes.',
    pricePaise: 34500,
    dietary: 'veg',
    mediaAssetId: 'food-mango',
    isSignatureHero: false,
    provenance: 'observed',
  },
  {
    id: 'sesame-balls',
    name: 'Sesame Balls',
    titleLine1: 'SESAME',
    titleLine2: 'BALLS',
    categoryId: 'something-sweet',
    categoryLabel: 'SOMETHING SWEET',
    description: 'Crisp glutinous rice balls encrusted in toasted sesame with molten black sesame paste.',
    pricePaise: 32500,
    dietary: 'veg',
    mediaAssetId: 'food-mango',
    isSignatureHero: false,
    provenance: 'observed',
  },
  {
    id: 'mango-pancake',
    name: 'Mango Pancake',
    titleLine1: 'MANGO',
    titleLine2: 'PANCAKE',
    categoryId: 'something-sweet',
    categoryLabel: 'SOMETHING SWEET',
    description: 'Thin golden crepe folded around fresh Alphonso mango and whipped cream.',
    pricePaise: 37500,
    dietary: 'veg',
    mediaAssetId: 'food-mango',
    isSignatureHero: false,
    provenance: 'observed',
  },
] as const;

export const DISH_BY_ID: Readonly<Record<string, Dish>> = Object.fromEntries(
  DISHES.map((dish) => [dish.id, dish]),
);

export const SIGNATURE_HERO_DISHES: readonly Dish[] = DISHES.filter(
  (dish) => dish.isSignatureHero,
).sort((a, b) => (a.heroOrder ?? 0) - (b.heroOrder ?? 0));

/** Lookup helper for canonical dish price to prevent price duplication in chapters. */
function dishPrice(dishId: string): number {
  const dish = DISH_BY_ID[dishId];
  if (!dish) {
    throw new Error(`Unknown dish reference in wokData: "${dishId}"`);
  }
  return dish.pricePaise;
}

export const CRAVING_CATEGORIES: readonly CravingCategory[] = [
  { id: 'dim-sum', label: 'Dim Sum', indexLabel: '01', metaLabel: '05 PLATES · ₹425', mediaAssetId: 'food-xlb', tableCategoryTarget: 'to-start', menuChapterTarget: 'dim-sum', sectionTarget: '#set-your-table' },
  { id: 'from-the-wok', label: 'From the Wok', indexLabel: '02', metaLabel: '04 PLATES · ₹495', mediaAssetId: 'food-kungpao', tableCategoryTarget: 'from-the-wok', menuChapterTarget: 'from-the-wok', sectionTarget: '#set-your-table' },
  { id: 'roast', label: 'Roast', indexLabel: '03', metaLabel: '03 PLATES · ₹1,095', mediaAssetId: 'food-duck', tableCategoryTarget: 'from-the-roast', menuChapterTarget: 'roast', sectionTarget: '#set-your-table' },
  { id: 'noodles', label: 'Noodles', indexLabel: '04', metaLabel: '03 PLATES · ₹445', mediaAssetId: 'food-dandan', tableCategoryTarget: 'noodles-and-rice', menuChapterTarget: 'noodles-and-rice', sectionTarget: '#set-your-table' },
  { id: 'rice', label: 'Rice', indexLabel: '05', metaLabel: '03 PLATES · ₹425', mediaAssetId: 'food-friedrice', tableCategoryTarget: 'noodles-and-rice', menuChapterTarget: 'noodles-and-rice', sectionTarget: '#set-your-table' },
  { id: 'cocktails', label: 'Cocktails', indexLabel: '06', metaLabel: '06 POURS · ₹695', mediaAssetId: 'craving-cocktails', tableCategoryTarget: null, menuChapterTarget: 'bar-and-tea', sectionTarget: '#cocktail-reel' },
  { id: 'gimlets', label: 'Gimlets', indexLabel: '07', metaLabel: '02 POURS · ₹725', mediaAssetId: 'craving-gimlets', tableCategoryTarget: null, menuChapterTarget: 'bar-and-tea', sectionTarget: '#cocktail-reel' },
  { id: 'mocktails', label: 'Mocktails', indexLabel: '08', metaLabel: '03 POURS · ₹445', mediaAssetId: 'craving-mocktails', tableCategoryTarget: null, menuChapterTarget: 'bar-and-tea', sectionTarget: '#menu-book' },
  { id: 'tea', label: 'Tea', indexLabel: '09', metaLabel: '03 POTS · ₹345', mediaAssetId: 'craving-tea', tableCategoryTarget: null, menuChapterTarget: 'bar-and-tea', sectionTarget: '#menu-book' },
  { id: 'to-share', label: 'To Share', indexLabel: '10', metaLabel: 'TASTING FOR TWO', mediaAssetId: 'food-mango', tableCategoryTarget: 'something-sweet', menuChapterTarget: 'tasting', sectionTarget: '#menu-book' },
] as const;

export const COMBO_MEALS: readonly ComboMeal[] = [
  {
    id: 'combo-dim-sum-party-box',
    name: 'DIM SUM PARTY BOX',
    badge: "CHEF'S PICK",
    categoryTag: 'STEAMER',
    summary: '4 baskets · 2 teas · for 2',
    rating: 4.9,
    reviewCountLabel: '3.8K',
    originalPricePaise: 218000,
    pricePaise: 169000,
    mediaAssetId: 'combo-dimsum',
    provenance: 'observed',
  },
  {
    id: 'combo-roast-duck-feast',
    name: 'ROAST DUCK FEAST',
    badge: 'SIGNATURE',
    categoryTag: 'ROAST',
    summary: 'Half duck · fried rice · 2 cocktails',
    rating: 4.9,
    reviewCountLabel: '2.1K',
    originalPricePaise: 345000,
    pricePaise: 275000,
    mediaAssetId: 'combo-roastduck',
    provenance: 'observed',
  },
  {
    id: 'combo-wok-spritz-for-two',
    name: 'WOK & SPRITZ FOR TWO',
    badge: 'DATE NIGHT',
    categoryTag: 'WOK',
    summary: '2 wok mains · noodles · 2 spritz',
    rating: 4.8,
    reviewCountLabel: '1.6K',
    originalPricePaise: 269000,
    pricePaise: 219000,
    mediaAssetId: 'combo-wokspritz',
    provenance: 'observed',
  },
  {
    id: 'combo-sunset-table-for-six',
    name: 'SUNSET TABLE FOR SIX',
    badge: 'GROUP',
    categoryTag: 'SHARING',
    summary: 'Hotpot · 6 mains · pitcher',
    rating: 5.0,
    reviewCountLabel: '940',
    originalPricePaise: 890000,
    pricePaise: 699000,
    mediaAssetId: 'combo-sunsettable',
    provenance: 'observed',
  },
] as const;

export const COMBO_BY_ID: Readonly<Record<string, ComboMeal>> = Object.fromEntries(
  COMBO_MEALS.map((combo) => [combo.id, combo]),
);

export const DINING_STRIPS: readonly DiningStripItem[] = [
  { id: 'roast-duck', title: 'Roast Duck', verticalLabel: 'ROAST DUCK', caption: '48-hour air-dried Cantonese duck carved tableside.', mediaAssetId: 'strip-roastduck' },
  { id: 'dim-sum', title: 'Dim Sum', verticalLabel: 'DIM SUM', caption: 'Hand-pleated every morning, steamed in bamboo.', mediaAssetId: 'strip-dimsum' },
  { id: 'wok-station', title: 'Wok Station', verticalLabel: 'WOK STATION', caption: 'Seasoned carbon steel over roaring 400° flame.', mediaAssetId: 'strip-wokstation' },
  { id: 'hand-pulled', title: 'Hand-Pulled', verticalLabel: 'HAND-PULLED', caption: 'Alkaline wheat noodles stretched and cut to order.', mediaAssetId: 'strip-handpulled' },
  { id: 'oolong-service', title: 'Oolong Service', verticalLabel: 'OOLONG SERVICE', caption: 'Gongfu tea infusions poured warm beside the sea.', mediaAssetId: 'strip-oolong' },
  { id: 'sichuan-pantry', title: 'Sichuan Pantry', verticalLabel: 'SICHUAN PANTRY', caption: 'House-infused chilli oils, aged black vinegar and mala spice.', mediaAssetId: 'strip-sichuan' },
  { id: 'dumpling-bar', title: 'Dumpling Bar', verticalLabel: 'DUMPLING BAR', caption: 'Counter seats facing the open bamboo steamer pass.', mediaAssetId: 'strip-dumplingbar' },
  { id: 'the-bar', title: 'The Bar', verticalLabel: 'THE BAR', caption: 'Tea-infused spirits, citrus spritzes and late-night pours.', mediaAssetId: 'strip-thebar' },
  { id: 'long-tables', title: 'Long Tables', verticalLabel: 'LONG TABLES', caption: 'Generous seafront feasts built for sharing plates.', mediaAssetId: 'strip-longtables' },
] as const;

export const MENU_CHAPTERS: readonly MenuChapter[] = [
  {
    id: 'cover',
    label: 'COVER',
    shortCjkLabel: '书',
    cjkTitle: '菜单',
    sealChar: '锅',
    subtitle: 'CHINESE KITCHEN BY THE SEA',
    pageNumbers: ['00', '01'],
    items: [],
  },
  {
    id: 'dim-sum',
    chapterNumber: 'CHAPTER I',
    label: 'DIM SUM',
    shortCjkLabel: '点',
    cjkTitle: '点心',
    sealChar: '点',
    subtitle: 'Folded by hand every morning, steamed to order',
    pageNumbers: ['02', '03'],
    photoAssetId: 'strip-dimsum',
    items: [
      { id: 'mb-xlb', dishId: 'truffle-xiao-long-bao', name: 'Truffle Xiao Long Bao', description: 'Soup dumplings, black truffle, ginger vinegar', pricePaise: dishPrice('truffle-xiao-long-bao'), dietary: 'non-veg', provenance: 'observed' },
      { id: 'mb-hargow', dishId: 'prawn-har-gow', name: 'Crystal Prawn Har Gow', description: 'Translucent wheat-starch skin, bamboo shoot', pricePaise: dishPrice('prawn-har-gow'), dietary: 'non-veg', provenance: 'provisional' },
      { id: 'mb-wontons', dishId: 'red-oil-wontons', name: 'Red Oil Wontons', description: 'Pork & chive, Sichuan chilli oil, black vinegar', pricePaise: dishPrice('red-oil-wontons'), dietary: 'non-veg', provenance: 'observed' },
      { id: 'mb-potstickers', dishId: 'golden-pot-stickers', name: 'Golden Pot Stickers', description: 'Pan-crisped, lacy base, sesame soy dip', pricePaise: dishPrice('golden-pot-stickers'), dietary: 'non-veg', provenance: 'observed' },
      { id: 'mb-spinach', dishId: 'jade-spinach-dumplings', name: 'Jade Spinach Dumplings', description: 'Water chestnut, shiitake, glass noodle', pricePaise: dishPrice('jade-spinach-dumplings'), dietary: 'veg', provenance: 'observed' },
    ],
  },
  {
    id: 'from-the-wok',
    chapterNumber: 'CHAPTER II',
    label: 'FROM THE WOK',
    shortCjkLabel: '镬',
    cjkTitle: '镬炒',
    sealChar: '镬',
    subtitle: 'Full flame, forty seconds, wok hei in every bite',
    pageNumbers: ['04', '05'],
    photoAssetId: 'strip-wokstation',
    items: [
      { id: 'mb-kungpao', dishId: 'kung-pao-prawns', name: 'Kung Pao Prawns', description: 'Tiger prawns, toasted cashews, Sichuan pepper', pricePaise: dishPrice('kung-pao-prawns'), dietary: 'non-veg', provenance: 'observed' },
      { id: 'mb-lamb', dishId: 'black-pepper-lamb', name: 'Black Pepper Lamb', description: 'Seared lamb strips, cracked Sarawak pepper', pricePaise: dishPrice('black-pepper-lamb'), dietary: 'non-veg', provenance: 'observed' },
      { id: 'mb-greens', dishId: 'fire-tossed-pak-choi', name: 'Fire-Tossed Greens', description: 'Baby pak choi, crispy garlic, charred chillies', pricePaise: dishPrice('fire-tossed-pak-choi'), dietary: 'veg', provenance: 'observed' },
      { id: 'mb-tofu', dishId: 'sichuan-hot-pot-tofu', name: 'Sichuan Hot Pot Tofu', description: 'Silken tofu, fermented bean paste, leeks', pricePaise: dishPrice('sichuan-hot-pot-tofu'), dietary: 'veg', provenance: 'observed' },
    ],
  },
  {
    id: 'roast',
    chapterNumber: 'CHAPTER III',
    label: 'ROAST',
    shortCjkLabel: '烧',
    cjkTitle: '烧味',
    sealChar: '烧',
    subtitle: 'Air-dried, glazed and roasted to order, carved at the pass',
    pageNumbers: ['06', '07'],
    photoAssetId: 'strip-roastduck',
    items: [
      { id: 'mb-duck', dishId: 'cantonese-roast-duck', name: 'Cantonese Roast Duck', description: 'Lacquered skin, house plum sauce, pancakes', pricePaise: dishPrice('cantonese-roast-duck'), dietary: 'non-veg', provenance: 'provisional' },
      { id: 'mb-charsiu', dishId: 'char-siu-roast', name: 'Char Siu', description: 'Honey-glazed roast, five-spice caramelization', pricePaise: dishPrice('char-siu-roast'), dietary: 'non-veg', provenance: 'provisional' },
      { id: 'mb-board', dishId: 'carving-board-for-two', name: 'Carving Board for Two', description: 'Roast duck, char siu, cucumber & pickles', pricePaise: dishPrice('carving-board-for-two'), dietary: 'non-veg', provenance: 'provisional' },
    ],
  },
  {
    id: 'noodles-and-rice',
    chapterNumber: 'CHAPTER IV',
    label: 'NOODLES & RICE',
    shortCjkLabel: '面',
    cjkTitle: '面饭',
    sealChar: '面',
    subtitle: 'Pulled, cut and tossed to order',
    pageNumbers: ['08', '09'],
    photoAssetId: 'strip-handpulled',
    items: [
      { id: 'mb-dandan', dishId: 'dan-dan-noodles', name: 'Dan Dan Noodles', description: 'Sesame, minced chicken, chilli oil, peanuts', pricePaise: dishPrice('dan-dan-noodles'), dietary: 'non-veg', provenance: 'observed' },
      { id: 'mb-soup', dishId: 'hand-pulled-noodle-soup', name: 'Hand-Pulled Noodle Soup', description: 'Eight-hour broth, bok choy, toasted sesame', pricePaise: dishPrice('hand-pulled-noodle-soup'), dietary: 'veg', provenance: 'provisional' },
      { id: 'mb-hofun', dishId: 'dry-fried-ho-fun', name: 'Dry-Fried Ho Fun', description: 'Flat rice noodles, beansprouts, aged dark soy', pricePaise: dishPrice('dry-fried-ho-fun'), dietary: 'veg', provenance: 'provisional' },
      { id: 'mb-friedrice', dishId: 'prawn-wok-fried-rice', name: 'Prawn Wok Fried Rice', description: 'Jasmine rice, egg, wild prawns, XO sauce', pricePaise: dishPrice('prawn-wok-fried-rice'), dietary: 'non-veg', provenance: 'observed' },
    ],
  },
  {
    id: 'bar-and-tea',
    chapterNumber: 'CHAPTER V',
    label: 'BAR & TEA',
    shortCjkLabel: '茶',
    cjkTitle: '茶酒',
    sealChar: '茶',
    subtitle: 'Cocktails built on Chinese spirits, teas and spice',
    pageNumbers: ['10', '11'],
    photoAssetId: 'strip-thebar',
    items: [
      { id: 'mb-drink-1', name: 'Smoked Lychee Old Fashioned', description: 'Bourbon, lychee, cherrywood smoke', pricePaise: 79500, dietary: 'veg', provenance: 'observed' },
      { id: 'mb-drink-2', name: 'Five-Spice Negroni', description: 'Gin, bitter vermouth, star anise', pricePaise: 75000, dietary: 'veg', provenance: 'observed' },
      { id: 'mb-drink-3', name: 'Jasmine Gimlet', description: 'Jasmine-infused gin, lime, cane sugar', pricePaise: 72500, dietary: 'veg', provenance: 'observed' },
      { id: 'mb-drink-4', name: 'Sunset Highball', description: 'Baijiu, blood orange, fresh mint', pricePaise: 69500, dietary: 'veg', provenance: 'observed' },
      { id: 'mb-drink-5', name: 'Blood Orange Hibiscus', description: 'Zero-proof blood orange, hibiscus, soda', pricePaise: 44500, dietary: 'veg', provenance: 'observed' },
      { id: 'mb-drink-6', name: 'Iron Goddess Oolong', description: 'Gongfu-style pot, three warm infusions', pricePaise: 34500, dietary: 'veg', provenance: 'observed' },
    ],
  },
  {
    id: 'tasting',
    chapterNumber: 'TASTING',
    label: 'TASTING',
    shortCjkLabel: '宴',
    cjkTitle: '镬气宴',
    sealChar: '宴',
    subtitle: 'THE FIRE TASTING',
    pageNumbers: ['12', '13'],
    items: [],
    tastingNote: {
      courses: [
        'Truffle xiao long bao',
        'Red oil wontons',
        'Kung pao prawns',
        'Cantonese roast duck',
        'Dan dan noodles',
        'Jasmine & lychee sorbet',
      ],
      pricePerGuestPaise: 295000,
      caption: 'PER GUEST · WHOLE TABLE',
    },
  },
] as const;

export const COCKTAIL_REEL_WORDS: readonly string[] = [
  'SERIOUSLY',
  'DANGEROUSLY',
  'MUCH TOO',
  'WILDLY',
] as const;

export const JELLY_RIBBON_TEXT =
  'JASMINE NEGRONI ◆ LYCHEE SPRITZ ◆ CHAMPAGNE NIGHTS ◆ SUNSET SESSIONS ◆ NEON FRIDAYS ◆ SICHUAN RITA ◆ ';

export const COCKTAILS: readonly CocktailItem[] = [
  { id: 'sichuan-rita', indexLabel: '01', name: 'SICHUAN RITA', description: 'Blood orange, chilli salt rim, a sprig of fire.', pricePaise: 74500, mediaAssetId: 'cocktail-01', baseTiltDeg: -1.8, verticalOffsetPx: 14, provenance: 'observed' },
  { id: 'neon-sour', indexLabel: '02', name: 'NEON SOUR', description: 'Hibiscus botanicals, yuzu foam, bright citrus lift.', pricePaise: 72500, mediaAssetId: 'cocktail-02', baseTiltDeg: 1.4, verticalOffsetPx: 26, provenance: 'observed' },
  { id: 'jasmine-negroni', indexLabel: '03', name: 'JASMINE NEGRONI', description: 'Cold-steeped jasmine gin, bitter aperitivo, sweet vermouth.', pricePaise: 75000, mediaAssetId: 'cocktail-03', baseTiltDeg: -1.2, verticalOffsetPx: -12, provenance: 'observed' },
  { id: 'oolong-fashioned', indexLabel: '04', name: 'OOLONG FASHIONED', description: 'Roasted oolong bourbon, smoked rock sugar, orange oil.', pricePaise: 79500, mediaAssetId: 'cocktail-04', baseTiltDeg: 1.6, verticalOffsetPx: 18, provenance: 'observed' },
  { id: 'yuzu-sunset', indexLabel: '05', name: 'YUZU SUNSET', description: 'Japanese yuzu, passionfruit cordial, crisp seafront pour.', pricePaise: 72500, mediaAssetId: 'cocktail-05', baseTiltDeg: -1.5, verticalOffsetPx: -8, provenance: 'observed' },
  { id: 'lychee-spritz', indexLabel: '06', name: 'LYCHEE SPRITZ', description: 'Fresh lychee liqueur, dry sparkling wine, elderflower mist.', pricePaise: 69500, mediaAssetId: 'cocktail-06', baseTiltDeg: 1.2, verticalOffsetPx: 20, provenance: 'observed' },
  { id: 'golden-coupe', indexLabel: '07', name: 'GOLDEN COUPE', description: 'Spiced pear distillate, saffron honey, chilled coupe.', pricePaise: 76500, mediaAssetId: 'cocktail-07', baseTiltDeg: -1.4, verticalOffsetPx: -6, provenance: 'observed' },
  { id: 'champagne-rain', indexLabel: '08', name: 'CHAMPAGNE RAIN', description: 'Brut champagne, white peach essence, chilled gold flute.', pricePaise: 89500, mediaAssetId: 'cocktail-08', baseTiltDeg: 1.8, verticalOffsetPx: 12, provenance: 'observed' },
] as const;

export const SPECIAL_OFFERS: readonly SpecialOffer[] = [
  {
    id: 'offer-todays-special',
    eyebrowScript: "Today's",
    headlinePrimary: 'SPECIAL',
    headlineAccent: 'WOK FEAST',
    scheduleLabel: 'Every Evening · From 6:30 PM',
    badgeTop: 'CHEF',
    badgeHighlight: '₹895',
    badgeBottom: 'LIVE WOK',
    deliveryNote: 'Dine-in & Pre-order',
    ctaLabel: 'ORDER NOW',
    ctaTarget: '#set-your-table',
    dishAssetId: 'food-kungpao',
    floatingIngredientIds: ['ing-red-chilli', 'ing-cashews', 'ing-peppercorns', 'ing-scallion'],
    provenance: 'provisional',
  },
  {
    id: 'offer-dim-sum-brunch',
    eyebrowScript: 'Hand-folded',
    headlinePrimary: 'DIM SUM',
    headlineAccent: 'BRUNCH FEAST',
    scheduleLabel: 'Saturday & Sunday',
    badgeTop: 'UP TO',
    badgeHighlight: 'SAVE 30%',
    badgeBottom: 'OFF',
    deliveryNote: '24/7 Home delivery',
    ctaLabel: 'ORDER NOW',
    ctaTarget: '#set-your-table',
    dishAssetId: 'food-xlb',
    floatingIngredientIds: ['ing-ginger', 'ing-sesame', 'ing-truffle', 'ing-bokchoy', 'ing-scallion'],
    provenance: 'observed',
  },
  {
    id: 'offer-roast-duck',
    eyebrowScript: 'Carved for you',
    headlinePrimary: 'ROAST',
    headlineAccent: 'DUCK',
    scheduleLabel: 'Limited Batch · Nightly Carving',
    badgeTop: 'TABLESIDE',
    badgeHighlight: '20%',
    badgeBottom: 'PAIRING',
    deliveryNote: 'Reserve ahead',
    ctaLabel: 'BOOK A TABLE',
    ctaTarget: '#booking',
    dishAssetId: 'food-duck',
    floatingIngredientIds: ['ing-star-anise', 'ing-ginger', 'ing-scallion'],
    provenance: 'provisional',
  },
  {
    id: 'offer-happy-hour',
    eyebrowScript: 'Sunset pours',
    headlinePrimary: 'HAPPY',
    headlineAccent: 'HOUR',
    scheduleLabel: 'Tue – Fri · 5:45 PM – 8:00 PM',
    badgeTop: 'COCKTAILS',
    badgeHighlight: '2 FOR 1',
    badgeBottom: 'AT THE BAR',
    deliveryNote: 'Terrace & Bar Counter',
    ctaLabel: 'SEE COCKTAILS',
    ctaTarget: '#cocktail-reel',
    dishAssetId: 'food-wontons',
    floatingIngredientIds: ['ing-lime', 'ing-mint', 'ing-red-chilli'],
    provenance: 'provisional',
  },
] as const;

export const WEEKLY_BAR_EVENTS: readonly WeeklyBarEvent[] = [
  { id: 'sunset-sessions', title: 'SUNSET SESSIONS', whenBadge: 'DAILY · 5:45 PM', description: 'Golden-hour spritzes and warm dim sum plates on the seafront terrace.', mediaAssetId: 'mood-sunset-sessions', baseTiltDeg: -2.2, provenance: 'observed' },
  { id: 'after-work', title: 'AFTER WORK', whenBadge: 'TUE – THU', description: 'Two-for-one signature highballs and crispy bar snacks from 6:30 PM.', mediaAssetId: 'mood-after-work', baseTiltDeg: 1.8, provenance: 'observed' },
  { id: 'slow-sundays', title: 'SLOW SUNDAYS', whenBadge: 'SUNDAYS', description: 'Unrushed bamboo steamer brunches, tea pairings and acoustic vinyl.', mediaAssetId: 'mood-slow-sundays', baseTiltDeg: -1.6, provenance: 'observed' },
  { id: 'behind-the-bar', title: 'BEHIND THE BAR', whenBadge: 'WEDNESDAYS', description: 'Small-batch tea infusions, smoked syrups and bartender tasting pours.', mediaAssetId: 'mood-behind-the-bar', baseTiltDeg: 2.1, provenance: 'observed' },
  { id: 'red-room', title: 'RED ROOM', whenBadge: 'THE LOUNGE', description: 'Low amber lighting, deep house vinyl and late-night dumplings.', mediaAssetId: 'mood-red-room', baseTiltDeg: -2.0, provenance: 'observed' },
  { id: 'sichuan-rita-night', title: 'SICHUAN RITA', whenBadge: 'SIGNATURE', description: 'Blood orange, chilli salt rim, a sprig of fire.', mediaAssetId: 'mood-sichuan-rita', baseTiltDeg: 1.4, provenance: 'observed' },
  { id: 'late-night', title: 'LATE NIGHT', whenBadge: 'WEEKENDS', description: 'Last wok toss at 1:30 AM with cold noodles and chilled coupes.', mediaAssetId: 'mood-late-night', baseTiltDeg: -1.9, provenance: 'observed' },
  { id: 'neon-fridays', title: 'NEON FRIDAYS', whenBadge: 'FRIDAY', description: 'Resident DJ sets from 9 PM, glowing glassware and seafront energy.', mediaAssetId: 'mood-neon-fridays', baseTiltDeg: 2.3, provenance: 'observed' },
] as const;

export const SEATING_ZONES: readonly SeatingZone[] = [
  { id: 'bar-counter', label: 'BAR COUNTER', mediaAssetId: 'zone-bar-counter' },
  { id: 'terrace', label: 'TERRACE', mediaAssetId: 'zone-terrace' },
  { id: 'lounge', label: 'LOUNGE', mediaAssetId: 'zone-lounge' },
  { id: 'sunset-deck', label: 'SUNSET DECK', mediaAssetId: 'zone-sunset-deck' },
] as const;

export const BOOKING_SLIDESHOW_ASSET_IDS: readonly string[] = [
  'booking-slide-01',
  'booking-slide-02',
  'booking-slide-03',
] as const;

export const RESERVATION_TIME_SLOTS: readonly string[] = [
  '6:30 PM',
  '7 PM',
  '7:30 PM',
  '8 PM',
  '8:30 PM',
  '9 PM',
  '9:30 PM',
  '10 PM',
  '10:30 PM',
  '11 PM',
] as const;

/**
 * Single configurable opening-hours source of truth.
 * Matches Footer observed schedule (`Mon · Closed`, `Tue–Thu · 6:30 PM – 1 AM`,
 * `Fri–Sat · 6:30 PM – 2 AM`, `Sun · 5 PM – 1 AM`). Marked provisional where
 * Hero screenshot previously displayed `UNTIL 23:30`.
 */
export const OPENING_HOURS: readonly DailyOpeningRule[] = [
  { day: 0, shortLabel: 'SUN', isClosed: false, openMinutes: 17 * 60, closeMinutes: 25 * 60, displayHours: '5 PM – 1 AM' },
  { day: 1, shortLabel: 'MON', isClosed: true, openMinutes: 0, closeMinutes: 0, displayHours: 'Closed' },
  { day: 2, shortLabel: 'TUE', isClosed: false, openMinutes: 18 * 60 + 30, closeMinutes: 25 * 60, displayHours: '6:30 PM – 1 AM' },
  { day: 3, shortLabel: 'WED', isClosed: false, openMinutes: 18 * 60 + 30, closeMinutes: 25 * 60, displayHours: '6:30 PM – 1 AM' },
  { day: 4, shortLabel: 'THU', isClosed: false, openMinutes: 18 * 60 + 30, closeMinutes: 25 * 60, displayHours: '6:30 PM – 1 AM' },
  { day: 5, shortLabel: 'FRI', isClosed: false, openMinutes: 18 * 60 + 30, closeMinutes: 26 * 60, displayHours: '6:30 PM – 2 AM' },
  { day: 6, shortLabel: 'SAT', isClosed: false, openMinutes: 18 * 60 + 30, closeMinutes: 26 * 60, displayHours: '6:30 PM – 2 AM' },
] as const;

export const FOOTER_HOURS_GROUPS: readonly { label: string; hours: string }[] = [
  { label: 'Mon', hours: 'Closed' },
  { label: 'Tue – Thu', hours: '6:30 PM – 1 AM' },
  { label: 'Fri – Sat', hours: '6:30 PM – 2 AM' },
  { label: 'Sun', hours: '5 PM – 1 AM' },
] as const;

export const RESTAURANT_CONTACT: RestaurantContact = {
  brandName: 'THE WOK',
  brandSubtitle: 'CHINESE KITCHEN BY THE SEA',
  barBrandSubtitle: 'BAR & KITCHEN',
  addressLines: ['Beach Road, Seafront Promenade', 'Your City · 000 000'],
  email: 'hello@thewok.example',
  phone: '+91 00000 00000',
  instagramHandle: 'Instagram',
  websiteDisplay: 'WWW.THEWOK.EXAMPLE',
  copyrightYear: 2026,
  disclaimer: 'Please drink responsibly.',
  provenance: 'provisional',
};

/**
 * Validates referential integrity across dishes, categories, chapters, combos,
 * cocktails, events, offers, and media manifest IDs.
 */
export function validateWokData(): string[] {
  const errors: string[] = [];
  const categoryIds = new Set(MENU_CATEGORIES.map((c) => c.id));
  const chapterIds = new Set(MENU_CHAPTERS.map((c) => c.id));
  const dishIds = new Set<string>();

  if (SIGNATURE_HERO_DISHES.length !== 8) {
    errors.push(`Expected 8 signature hero dishes, found ${SIGNATURE_HERO_DISHES.length}`);
  }

  for (const dish of DISHES) {
    if (dishIds.has(dish.id)) {
      errors.push(`Duplicate dish id: ${dish.id}`);
    }
    dishIds.add(dish.id);

    if (!categoryIds.has(dish.categoryId)) {
      errors.push(`Dish "${dish.id}" references unknown categoryId "${dish.categoryId}"`);
    }
    if (!MEDIA_MANIFEST[dish.mediaAssetId]) {
      errors.push(`Dish "${dish.id}" references unknown mediaAssetId "${dish.mediaAssetId}"`);
    }
    if (!Number.isInteger(dish.pricePaise) || dish.pricePaise <= 0) {
      errors.push(`Dish "${dish.id}" has invalid pricePaise: ${dish.pricePaise}`);
    }
    if (dish.flavour) {
      const scores = [
        dish.flavour.heat,
        dish.flavour.umami,
        dish.flavour.sweet,
        dish.flavour.tang,
        dish.flavour.smoke,
      ];
      if (scores.some((s) => !Number.isInteger(s) || s < 0 || s > 5)) {
        errors.push(`Dish "${dish.id}" has flavour score outside [0, 5]`);
      }
    }
    for (const ing of dish.ingredients ?? []) {
      if (!MEDIA_MANIFEST[ing.mediaAssetId]) {
        errors.push(`Dish "${dish.id}" ingredient "${ing.id}" references missing mediaAssetId "${ing.mediaAssetId}"`);
      }
    }
  }

  for (const craving of CRAVING_CATEGORIES) {
    if (!MEDIA_MANIFEST[craving.mediaAssetId]) {
      errors.push(`Craving "${craving.id}" references missing mediaAssetId "${craving.mediaAssetId}"`);
    }
    if (craving.tableCategoryTarget && !categoryIds.has(craving.tableCategoryTarget)) {
      errors.push(`Craving "${craving.id}" references missing tableCategoryTarget "${craving.tableCategoryTarget}"`);
    }
    if (!chapterIds.has(craving.menuChapterTarget)) {
      errors.push(`Craving "${craving.id}" references missing menuChapterTarget "${craving.menuChapterTarget}"`);
    }
  }

  for (const combo of COMBO_MEALS) {
    if (!MEDIA_MANIFEST[combo.mediaAssetId]) {
      errors.push(`Combo "${combo.id}" references missing mediaAssetId "${combo.mediaAssetId}"`);
    }
    if (combo.pricePaise >= combo.originalPricePaise) {
      errors.push(`Combo "${combo.id}" pricePaise must be less than originalPricePaise`);
    }
  }

  for (const strip of DINING_STRIPS) {
    if (!MEDIA_MANIFEST[strip.mediaAssetId]) {
      errors.push(`Dining strip "${strip.id}" references missing mediaAssetId "${strip.mediaAssetId}"`);
    }
  }

  for (const chapter of MENU_CHAPTERS) {
    if (chapter.photoAssetId && !MEDIA_MANIFEST[chapter.photoAssetId]) {
      errors.push(`Menu chapter "${chapter.id}" references missing photoAssetId "${chapter.photoAssetId}"`);
    }
    for (const item of chapter.items) {
      if (item.dishId && !DISH_BY_ID[item.dishId]) {
        errors.push(`Menu item "${item.id}" references unknown dishId "${item.dishId}"`);
      }
    }
  }

  for (const cocktail of COCKTAILS) {
    if (!MEDIA_MANIFEST[cocktail.mediaAssetId]) {
      errors.push(`Cocktail "${cocktail.id}" references missing mediaAssetId "${cocktail.mediaAssetId}"`);
    }
  }

  for (const offer of SPECIAL_OFFERS) {
    if (!MEDIA_MANIFEST[offer.dishAssetId]) {
      errors.push(`Offer "${offer.id}" references missing dishAssetId "${offer.dishAssetId}"`);
    }
    for (const ingId of offer.floatingIngredientIds) {
      if (!MEDIA_MANIFEST[ingId]) {
        errors.push(`Offer "${offer.id}" references missing ingredient "${ingId}"`);
      }
    }
  }

  for (const ev of WEEKLY_BAR_EVENTS) {
    if (!MEDIA_MANIFEST[ev.mediaAssetId]) {
      errors.push(`Bar event "${ev.id}" references missing mediaAssetId "${ev.mediaAssetId}"`);
    }
  }

  for (const zone of SEATING_ZONES) {
    if (!MEDIA_MANIFEST[zone.mediaAssetId]) {
      errors.push(`Seating zone "${zone.id}" references missing mediaAssetId "${zone.mediaAssetId}"`);
    }
  }

  for (const slideId of BOOKING_SLIDESHOW_ASSET_IDS) {
    if (!MEDIA_MANIFEST[slideId]) {
      errors.push(`Booking slideshow references missing asset "${slideId}"`);
    }
  }

  if (OPENING_HOURS.length !== 7) {
    errors.push(`Expected 7 opening-hour rules, found ${OPENING_HOURS.length}`);
  }

  return errors;
}
