/**
 * STARLIT HOME — PRODUCT & DIGITAL CATALOG (Q1 2027 EVERGREEN)
 * ============================================================
 * Outbound Link Audit & Manual Replacement Checklist:
 * 1. Physical Picks (`affiliateUrl` — flagged `needsDirectProductUrl: true`):
 *    Currently these use Amazon search-result fallback URLs (`amazon.com/s?k=...`)
 *    because verified direct ASIN product URLs have not been supplied yet.
 *    Replace each `affiliateUrl` with your verified Amazon Associates SiteStripe
 *    direct product link (e.g. `https://amzn.to/3AbCdEf` or `https://www.amazon.com/dp/ASIN?tag=starlithome-20`)
 *    and set `needsDirectProductUrl: false`.
 * 2. Digital Downloads (`gumroadUrl`):
 *    Add each verified, published Gumroad product URL when ready
 *    (products without a valid `gumroadUrl` remain disabled and flagged incomplete).
 *
 * Pinterest Deep-Linking (`?pick=<slug>` & `?cat=<category>` & `?admin=1`):
 * - Spotlight a specific product: `/?pick=pantry-bins`
 * - Filter by category tab:       `/?cat=kitchen` | `/?cat=reset` | `/?cat=printables`
 * - Show copy-link pins always:   `/?admin=1`
 */

import bambooDrawerImg from '../assets/images/bamboo_drawer_organizer_1796478664920.jpg';
import glassSpiceJarsImg from '../assets/images/glass_spice_jars_1796478663218.jpg';
import linenLampImg from '../assets/images/linen_pleated_lamp_1796478662288.jpg';
import magneticSpiceRackImg from '../assets/images/magnetic_spice_rack_1796144165300.jpg';
import pantryBinsImg from '../assets/images/pantry_bins_organizer_1796144160077.jpg';
import undersinkOrganizerImg from '../assets/images/undersink_pullout_organizer_1796144161163.jpg';
import winterHolidayCoverImg from '../assets/images/winter_holiday_prints_cover.jpg';
import minimalistLineArtCoverImg from '../assets/images/minimalist_line_art_3print_set.jpg';
import neutralBotanical3PrintCoverImg from '../assets/images/neutral_botanical_3print_set.jpg';
import texturedHeart3PrintCoverImg from '../assets/images/textured_heart_3print_set.jpg';
import neutralValentine3PrintCoverImg from '../assets/images/neutral_valentine_3print_set.jpg';
import texturedHeartEntrywayCoverImg from '../assets/images/textured_impasto_heart_entryway_trio.jpg';
import neutralSafariNurseryCoverImg from '../assets/images/neutral_safari_nursery_3print_set.jpg';
import sageSafariNurseryCoverImg from '../assets/images/sage_safari_nursery_3print_set.jpg';
import kitchenPantryInventoryCoverImg from '../assets/images/kitchen_pantry_inventory_kit.jpg';
import stopWastingGroceriesCoverImg from '../assets/images/stop_wasting_groceries_reset_method.jpg';
import valentineLovebirdsPrintCoverImg from '../assets/images/valentine_lovebirds_oil_print.jpg';
import duckGooseDuoRosePrintCoverImg from '../assets/images/duck_goose_duo_rose_print.jpg';
import iLoveYouSoMuchHeartPrintCoverImg from '../assets/images/i_love_you_so_much_heart_print.jpg';
import blushBurgundyTriptychCoverImg from '../assets/images/blush_burgundy_valentine_triptych.jpg';

export type FilterCategory = 'all' | 'kitchen' | 'reset' | 'printables';

export type ProductStatus = 'published' | 'coming-soon';

export type ProductCategory =
  | 'Kitchen Organization'
  | 'Printable Wall Art'
  | 'Home Reset'
  | (string & {});

export interface PhysicalPick {
  id: string;
  slug: string;
  title: string;
  category: 'kitchen' | 'reset';
  categoryLabel: string;
  badge: string;
  benefit: string;
  spec: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  affiliateUrl: string;
  /** True when destination is a search fallback pending a verified direct product/ASIN link */
  needsDirectProductUrl: boolean;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  image: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: string;
  category: ProductCategory;
  status: ProductStatus;
  gumroadUrl?: string;
  featured?: boolean;
  /** Optional mapping to top-level storefront filter tabs */
  filterCategories?: ('kitchen' | 'reset' | 'printables')[];
  /** Optional format tag shown in cards and details (e.g. "6-Page Instant PDF") */
  format?: string;
  /** Up to 3 concise card highlights (falls back to includedPages.slice(0, 3)) */
  highlights?: string[];
  /** Included pages or files displayed in ProductDetail */
  includedPages?: string[];
  /** Optional built-in SVG preview variant for existing Starlit Home printables */
  artworkType?: 'pantry-reset-kit' | 'botanical-prints' | 'pantry-blueprint' | 'gallery-guide';
}

export type DigitalProduct = Product;

export type ProductPurchaseState =
  | { state: 'available'; url: string }
  | { state: 'coming-soon' }
  | { state: 'incomplete' };

export function formatProductPrice(price: number, currency = 'USD'): string {
  const hasDecimals = !Number.isInteger(price);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(price);
}

export function getProductPurchaseState(product: Product): ProductPurchaseState {
  if (product.status === 'coming-soon') {
    return { state: 'coming-soon' };
  }

  const trimmedUrl = product.gumroadUrl?.trim();
  if (!trimmedUrl) {
    return { state: 'incomplete' };
  }

  try {
    const parsed = new URL(trimmedUrl);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return { state: 'available', url: trimmedUrl };
    }
  } catch {
    return { state: 'incomplete' };
  }

  return { state: 'incomplete' };
}

export interface PainPoint {
  number: string;
  title: string;
  description: string;
}

export interface CurationPillar {
  title: string;
  detail: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FILTER_TABS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All Picks' },
  { id: 'kitchen', label: 'Small Kitchen' },
  { id: 'reset', label: 'Home Reset' },
  { id: 'printables', label: 'Printable Wall Art' },
];

export const PAIN_POINTS: PainPoint[] = [
  {
    number: '01',
    title: 'Deep, Cluttered Kitchen Cabinets',
    description:
      'Tired of losing spices and cookware behind overcrowded shelves every time you cook.',
  },
  {
    number: '02',
    title: 'Blank, Boring Rental Walls',
    description:
      'Want warm, designer-inspired wall art without drilling holes or paying for custom framing.',
  },
  {
    number: '03',
    title: 'Harsh Lighting & Visual Clutter',
    description:
      'Want a calm, cohesive neutral home without cold overhead lighting and mismatched storage.',
  },
];

export const PHYSICAL_PICKS: PhysicalPick[] = [
  {
    id: 'bamboo-drawer-organizer',
    slug: 'bamboo-drawer',
    title: '3-Tier Bamboo Drawer Organizer',
    category: 'kitchen',
    categoryLabel: 'Small Kitchen',
    badge: 'Drawer Storage',
    benefit: 'Divides tangled utensils and prep tools into neat, tiered compartments.',
    spec: 'Natural Bamboo · Expandable 3-Tier',
    highlights: [
      'Expandable side panels for custom drawer fit',
      '3-tier layout keeps everyday tools visible',
      'Warm natural bamboo finish',
    ],
    image: bambooDrawerImg,
    imageAlt:
      'Pulled-out cream kitchen drawer fitted with a 3-tier natural bamboo utensil organizer holding wooden spoons and measuring tools',
    affiliateUrl:
      'https://www.amazon.com/s?k=3+tier+bamboo+kitchen+drawer+organizer&tag=starlithome-20',
    needsDirectProductUrl: true,
  },
  {
    id: 'linen-pleated-lamp',
    slug: 'pleated-lamp',
    title: 'Warm Linen Pleated Table Lamp',
    category: 'reset',
    categoryLabel: 'Home Reset',
    badge: 'Ambient Lighting',
    benefit: 'Brings soft, diffused warmth to dim corners, consoles, and nightstands.',
    spec: 'Textured Ceramic Base · Pleated Linen Shade',
    highlights: [
      'Pleated linen shade softens harsh glare',
      'Compact footprint for consoles & nightstands',
      'Warm ceramic texture suits neutral rooms',
    ],
    image: linenLampImg,
    imageAlt:
      'Pleated warm cream linen table lamp with a textured ceramic base glowing on an oak console table',
    affiliateUrl: 'https://www.amazon.com/s?k=pleated+linen+ceramic+table+lamp&tag=starlithome-20',
    needsDirectProductUrl: true,
  },
  {
    id: 'glass-spice-jars',
    slug: 'spice-jars',
    title: 'Airtight Glass Spice Jar Set (24 Pack)',
    category: 'kitchen',
    categoryLabel: 'Small Kitchen',
    badge: 'Pantry Cohesion',
    benefit: 'Includes matching bamboo-lid jars and minimalist labels for uniform spice storage.',
    spec: '24 Glass Jars · Bamboo Lids & Labels',
    highlights: [
      '24 uniform square glass jars save shelf depth',
      'Airtight bamboo lids keep spices fresh',
      'Minimalist pre-printed pantry labels included',
    ],
    image: glassSpiceJarsImg,
    imageAlt:
      'Square airtight glass spice jars with natural bamboo lids and minimalist cream labels arranged on an oak tray',
    affiliateUrl:
      'https://www.amazon.com/s?k=airtight+glass+spice+jars+24+pack+bamboo+lids+labels&tag=starlithome-20',
    needsDirectProductUrl: true,
  },
  {
    id: 'pantry-bins',
    slug: 'pantry-bins',
    title: 'Stackable Airtight Pantry Bins',
    category: 'kitchen',
    categoryLabel: 'Small Kitchen',
    badge: 'Space Saver',
    benefit: 'Stacks cleanly to make use of tall shelf gaps while keeping dry staples visible.',
    spec: 'Clear Stackable Bins · Airtight Lids',
    highlights: [
      'Vertical stacking uses wasted shelf height',
      'Clear sides prevent duplicate grocery buys',
      'Airtight lids for oats, pasta, and grains',
    ],
    image: pantryBinsImg,
    imageAlt:
      'Clear stackable airtight pantry bins neatly labeled with oats, pasta, lentils, and almonds on white oak kitchen shelving',
    affiliateUrl:
      'https://www.amazon.com/s?k=stackable+airtight+pantry+storage+containers&tag=starlithome-20',
    needsDirectProductUrl: true,
  },
  {
    id: 'undersink-pullout',
    slug: 'undersink-organizer',
    title: '2-Tier Under-Sink Pull-Out',
    category: 'kitchen',
    categoryLabel: 'Small Kitchen',
    badge: 'Cabinet Access',
    benefit: 'Slides out smoothly around sink plumbing so back-of-cabinet items stay reachable.',
    spec: 'Matte Steel Frame · 2-Tier Sliding',
    highlights: [
      'L-shaped tier fits around sink plumbing',
      'Smooth pull-out drawer for back-shelf access',
      'Compact matte steel frame for rentals',
    ],
    image: undersinkOrganizerImg,
    imageAlt:
      'Matte black 2-tier sliding under-sink cabinet organizer holding amber glass soap bottles, brushes, and folded linens',
    affiliateUrl:
      'https://www.amazon.com/s?k=2+tier+under+sink+pull+out+organizer&tag=starlithome-20',
    needsDirectProductUrl: true,
  },
  {
    id: 'magnetic-spice-rack',
    slug: 'magnetic-spice-rack',
    title: 'Magnetic Spice Rack Set',
    category: 'kitchen',
    categoryLabel: 'Small Kitchen',
    badge: 'Space Saver',
    benefit: 'Mounts magnetically to the side of your fridge to keep everyday spices close at hand.',
    spec: 'Powder-Coated Steel · Magnetic Mount',
    highlights: [
      'Zero-drill magnetic mount for rental kitchens',
      'Frees cabinet space on fridge side panels',
      'Matte powder-coated steel guardrails',
    ],
    image: magneticSpiceRackImg,
    imageAlt:
      'Two matte black magnetic spice shelves mounted on a stainless steel refrigerator holding labeled glass spice jars',
    affiliateUrl:
      'https://www.amazon.com/s?k=magnetic+spice+rack+organizer+for+refrigerator&tag=starlithome-20',
    needsDirectProductUrl: true,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'pantry-reset-kit',
    slug: 'pantry-reset-kit',
    title: 'Pantry Reset Kit',
    description:
      'Includes 6 printable pages (instant PDF download) covering pantry organization, deep shelf planning, container sizing, minimalist labels, and restocking.',
    price: 5.99,
    currency: 'USD',
    image: pantryBinsImg,
    imageAlt:
      'Pantry Reset Kit cover showing stackable airtight pantry bins with minimalist dry-goods labels on white oak shelving',
    category: 'Kitchen Organization',
    status: 'published',
    gumroadUrl: 'https://starlithome.gumroad.com/l/aorycv',
    featured: true,
    filterCategories: ['kitchen', 'reset', 'printables'],
    format: '6 Printable Pages · Instant PDF',
    artworkType: 'pantry-reset-kit',
    highlights: [
      '6 printable pages (instant PDF download)',
      'Shelf planning & container sizing sheets',
      'Minimalist labels & restocking tracker',
    ],
    includedPages: [
      'Page 1: Pantry organization & declutter reset checklist',
      'Page 2: Deep shelf & cabinet zone layout planner',
      'Page 3: Container sizing & bin measurement reference',
      'Page 4: Minimalist printable dry-goods pantry labels',
      'Page 5: Pantry inventory & restocking tracker',
      'Page 6: Weekly quick-reset & rotation guide',
    ],
  },
  {
    id: 'winter-holiday-prints',
    slug: 'winter-holiday-prints',
    title: 'Winter & Holiday Art Print Collection — Vintage 3-Print Set',
    description:
      '4-page printable PDF with three vintage holiday illustrations on US Letter (8.5 × 11 in) sheets and trim guidance for 8 × 10 in frames.',
    price: 4.99,
    currency: 'USD',
    image: winterHolidayCoverImg,
    imageAlt:
      'Cozy Christmas in 5 Minutes 3-piece vintage printable art set showing framed evergreen wreath, winter evergreen tree, and heirloom gift boxes',
    imageFit: 'contain',
    category: 'Printable Wall Art',
    status: 'published',
    gumroadUrl: 'https://starlithome.gumroad.com/l/htdivz',
    featured: true,
    filterCategories: ['printables', 'reset'],
    format: '4 Printable Pages · Instant PDF',
    highlights: [
      '3 vintage holiday illustrations + printing guide',
      'US Letter (8.5 × 11 in) with 8 × 10 in trim marks',
      'Instant 300 DPI digital PDF download',
    ],
    includedPages: [
      'Page 1: Winter Evergreen Tree with Ribbon (8 × 10 in trim guide)',
      'Page 2: Heirloom Holiday Gift Boxes (8 × 10 in trim guide)',
      'Page 3: Evergreen Wreath & Brass Bell (8 × 10 in trim guide)',
      'Page 4: Cover & Printing Guide (100% scale, 200–300 gsm paper tips)',
    ],
  },
  {
    id: 'minimalist-line-art-set',
    slug: 'minimalist-line-art-set',
    title: 'DIY Minimalist Line Art — 3-Piece Printable Gallery Wall Set',
    description:
      'Coordinating 3-piece minimalist line art gallery wall set (Morning Stillness, Quiet Growth, Slow Rituals) in soothing warm terracotta, sage, and neutral tones.',
    price: 4.99,
    currency: 'USD',
    image: minimalistLineArtCoverImg,
    imageAlt:
      'Three framed minimalist line art prints reading Morning Stillness, Quiet Growth, and Slow Rituals in warm terracotta and sage tones',
    imageFit: 'contain',
    category: 'Printable Wall Art',
    status: 'published',
    gumroadUrl: 'https://starlithome.gumroad.com/l/cjnhoj',
    featured: true,
    filterCategories: ['printables', 'reset'],
    format: '3-Piece Printable Set · Instant PDF',
    highlights: [
      'Morning Stillness, Quiet Growth & Slow Rituals',
      'Warm terracotta, sage, and neutral organic tones',
      'Instant digital download for gallery wall framing',
    ],
    includedPages: [
      'Print 1: Morning Stillness — minimal coffee ritual line art',
      'Print 2: Quiet Growth — botanical foliage with sage & terracotta accents',
      'Print 3: Slow Rituals — pour-over carafe & teacup line art',
      'Coordinating 3-piece gallery wall set (instant digital download)',
    ],
  },
  {
    id: 'neutral-botanical-triptych',
    slug: 'neutral-botanical-triptych',
    title: 'Neutral Botanical Wall Art Set of 3 | Minimalist Floral Printable Gallery Wall Prints',
    description:
      'Delicate terracotta, ivory, and sage wildflower illustrations on soft warm parchment tones—high-resolution printable files for an instant living room, bedroom, or entryway refresh.',
    price: 5.99,
    currency: 'USD',
    image: neutralBotanical3PrintCoverImg,
    imageAlt:
      'Neutral Botanical Wall Art Set of 3 framed prints featuring terracotta poppies, ivory wildflowers, and sage eucalyptus over a cream sofa',
    imageFit: 'contain',
    category: 'Printable Wall Art',
    status: 'published',
    gumroadUrl: 'https://starlithome.gumroad.com/l/rtiidi',
    featured: true,
    filterCategories: ['printables', 'reset'],
    format: 'Set of 3 Printables · Instant Download',
    highlights: [
      '3 coordinating terracotta & ivory botanical prints',
      'High-resolution files for matte paper printing',
      'Cozy neutral, modern organic & Scandinavian style',
    ],
    includedPages: [
      'Print 1: Left Wildflower & Eucalyptus Bouquet on warm parchment',
      'Print 2: Center Terracotta Poppy & Ivory Meadow Study',
      'Print 3: Right Botanical Stem & Blossom Arrangement',
      'Instant high-resolution digital download (no physical prints shipped)',
    ],
  },
  {
    id: 'botanical-heart-triptych',
    slug: 'botanical-heart-triptych',
    title: 'Botanical Heart Wall Art Set of 3 | Romantic Terracotta & Blush Printable Gallery Prints',
    description:
      'Painterly terracotta, crimson, and blush heart bouquets on warm cream parchment backgrounds—a set of 3 coordinating printables for bedrooms, living rooms, or nurseries.',
    price: 5.99,
    currency: 'USD',
    image: texturedHeart3PrintCoverImg,
    imageAlt:
      'Textured Heart Wall Art Set of 3 framed prints showing painterly terracotta, crimson, and blush hearts above a warm neutral bed',
    imageFit: 'cover',
    imagePosition: 'object-[50%_38%]',
    category: 'Printable Wall Art',
    status: 'published',
    gumroadUrl: 'https://starlithome.gumroad.com/l/wrhhsk',
    featured: true,
    filterCategories: ['printables', 'reset'],
    format: 'Set of 3 Printables · Instant Download',
    highlights: [
      '3 painterly terracotta, crimson & blush heart prints',
      'Warm cream parchment backdrop for cozy neutrals',
      'High-resolution digital download for matte printing',
    ],
    includedPages: [
      'Print 1: Painterly Heart Bouquet with delicate botanical stems',
      'Print 2: Layered Impasto Cream & Terracotta Hearts Cluster',
      'Print 3: Cascading Crimson & Blush Heart Stem Study',
      'Instant high-resolution digital download (no physical prints shipped)',
    ],
  },
  {
    id: 'neutral-valentine-triptych',
    slug: 'neutral-valentine-triptych',
    title: "Neutral Valentine's Day Wall Art Set of 3 | Impasto Heart Prints",
    description:
      'Modern textured palette-knife impasto heart wall art set of 3 in warm cream, dusty terracotta, and muted rose on neutral linen—includes 5 scalable 300 DPI print ratios.',
    price: 5.99,
    currency: 'USD',
    image: neutralValentine3PrintCoverImg,
    imageAlt:
      "Neutral Valentine's Wall Art Set of 3 framed prints showing textured impasto hearts in cream, terracotta, and dusty rose above a neutral sofa",
    imageFit: 'contain',
    category: 'Printable Wall Art',
    status: 'published',
    gumroadUrl: 'https://starlithome.gumroad.com/l/qfdoa',
    featured: true,
    filterCategories: ['printables', 'reset'],
    format: 'Set of 3 · 5 Ratios · 300 DPI',
    highlights: [
      '3 palette-knife impasto heart prints on neutral linen',
      '5 scalable 300 DPI print ratios for easy framing',
      'Warm cream, dusty terracotta & muted rose tones',
    ],
    includedPages: [
      'Print 1: Ascending Dusty Rose, Terracotta & Cream Impasto Hearts',
      'Print 2: Center Impasto Heart Bouquet with botanical stems',
      'Print 3: Cascading Soft Blush & Warm Taupe Palette-Knife Hearts',
      '5 scalable 300 DPI print ratios (instant digital download)',
    ],
  },
  {
    id: 'textured-heart-entryway-trio',
    slug: 'textured-heart-entryway-trio',
    title: 'Textured Heart Wall Art | Minimalist Valentine Printable Set of 3',
    description:
      'Minimalist palette-knife impasto heart painting trio in warm earthy terracotta, blush, and deep burgundy—300 DPI digital download with 5 standard framing ratios for entryway consoles or living rooms.',
    price: 4.99,
    currency: 'USD',
    image: texturedHeartEntrywayCoverImg,
    imageAlt:
      'Textured Heart Wall Art Minimalist Valentine Printable Set of 3 showing blush, terracotta, and burgundy impasto heart frames above a cane console',
    imageFit: 'cover',
    imagePosition: 'object-center',
    category: 'Printable Wall Art',
    status: 'published',
    gumroadUrl: 'https://starlithome.gumroad.com/l/cqxsti',
    featured: true,
    filterCategories: ['printables', 'reset'],
    format: 'Set of 3 · 5 Ratios · 300 DPI',
    highlights: [
      'Earthy blush, terracotta & deep burgundy heart trio',
      '5 standard 300 DPI framing ratios included',
      'Print at home or local print shop instantly',
    ],
    includedPages: [
      'Print 1: Soft Blush & Cream Palette-Knife Heart with fine charcoal sketch',
      'Print 2: Warm Earthy Terracotta Impasto Heart Study',
      'Print 3: Deep Burgundy Impasto Heart on warm linen ground',
      '5 standard 300 DPI framing ratios (instant digital download)',
    ],
  },
  {
    id: 'neutral-safari-nursery-trio',
    slug: 'neutral-safari-nursery-trio',
    title: 'Neutral Safari Nursery Wall Art Set of 3 | Minimalist Boho Giraffe, Lion & Zebra Prints',
    description:
      'Scandi folk-art safari nursery wall art set of 3 in warm alabaster, honey ochre, terracotta, and muted sage—includes 5 scalable 300 DPI frame ratios (4×6 up to 24×36 in) plus a print & framing guide.',
    price: 4.99,
    currency: 'USD',
    image: neutralSafariNurseryCoverImg,
    imageAlt:
      'Neutral Safari Nursery Wall Art Set of 3 framed prints showing a minimalist boho giraffe, lion, and zebra in a cozy neutral nursery bedroom',
    imageFit: 'cover',
    imagePosition: 'object-[50%_58%]',
    category: 'Printable Wall Art',
    status: 'published',
    gumroadUrl: 'https://starlithome.gumroad.com/l/julfln',
    featured: true,
    filterCategories: ['printables', 'reset'],
    format: 'Set of 3 · 5 Ratios · 300 DPI',
    highlights: [
      'Scandi folk-art safari portraits for gender-neutral nurseries',
      '5 scalable 300 DPI ratios (4×6 up to 24×36 in)',
      'Includes complete print & framing guide',
    ],
    includedPages: [
      'Print 1: Gentle Giraffe with botanical folk-art accents',
      'Print 2: Friendly Lion in warm honey ochre & terracotta',
      'Print 3: Playful Zebra in soft neutral & muted sage tones',
      '5 scalable 300 DPI frame ratios (4×6 up to 24×36 in) + framing guide',
    ],
  },
  {
    id: 'sage-safari-nursery-trio',
    slug: 'sage-safari-nursery-trio',
    title: 'Sage & Neutral Safari Nursery Wall Art Set of 3 | Scandi Kids Room Prints',
    description:
      'Calm Scandi folk-art safari wall art set of 3 featuring a stylized giraffe on muted sage, gentle lion on warm sand, and playful zebra on soft taupe—300 DPI instant download with 5 scalable frame ratios.',
    price: 4.99,
    currency: 'USD',
    image: sageSafariNurseryCoverImg,
    imageAlt:
      'Sage & Neutral Safari Nursery Wall Art Set of 3 framed prints showing a giraffe on muted sage, lion on warm sand, and zebra on soft taupe above a storage bench',
    imageFit: 'cover',
    imagePosition: 'object-[50%_58%]',
    category: 'Printable Wall Art',
    status: 'published',
    gumroadUrl: 'https://starlithome.gumroad.com/l/nqwjt',
    featured: true,
    filterCategories: ['printables', 'reset'],
    format: 'Set of 3 · 5 Ratios · 300 DPI',
    highlights: [
      'Muted sage, warm sand & soft taupe palette',
      'Stylized giraffe, gentle lion & playful zebra trio',
      '5 scalable 300 DPI ratios for nurseries & playrooms',
    ],
    includedPages: [
      'Print 1: Stylized Giraffe on muted sage with botanical accents',
      'Print 2: Gentle Lion on warm sand with tiny rainbow & clouds',
      'Print 3: Playful Zebra on soft taupe with neutral foliage',
      '5 scalable 300 DPI frame ratios (instant digital download)',
    ],
  },
  {
    id: 'kitchen-pantry-inventory-kit',
    slug: 'kitchen-pantry-inventory-kit',
    title: 'The Kitchen & Pantry Reset Kit | 4 Printable Inventory Templates',
    description:
      'Ink-friendly 20-minute kitchen audit system with 4 Master Inventory Templates (Spice, Pantry, Refrigerator, Freezer) plus a bonus Eat First & 20-Minute Reset Sheet in 5 printable sizes (US Letter, A4, 8×10, Half Letter, A5).',
    price: 4.99,
    currency: 'USD',
    image: kitchenPantryInventoryCoverImg,
    imageAlt:
      'The Kitchen & Pantry Reset Kit showing four minimalist printed inventory templates for Spice, Pantry, Refrigerator, and Freezer on a wooden kitchen counter',
    imageFit: 'cover',
    imagePosition: 'object-center',
    category: 'Kitchen Organization',
    status: 'published',
    gumroadUrl: 'https://starlithome.gumroad.com/l/bbvzxf',
    featured: true,
    filterCategories: ['kitchen', 'reset', 'printables'],
    format: '4 Templates + Bonus · 5 Sizes · 300 DPI',
    highlights: [
      '4 Master Templates: Spice, Pantry, Fridge & Freezer',
      'Bonus Eat First & 20-Minute Reset Sheet included',
      '5 printable sizes: US Letter, A4, 8×10, Half Letter & A5',
    ],
    includedPages: [
      'Template 1: Spice Inventory — track jars, freshness, and refills',
      'Template 2: Pantry Inventory — organize dry goods, cans, and snacks',
      'Template 3: Refrigerator Inventory — monitor fresh items before spoilage',
      'Template 4: Freezer Inventory — track frozen meals, meats, and prep',
      'Bonus Page: Eat First & 20-Minute Reset Sheet (5 PDF sizes included)',
    ],
  },
  {
    id: 'stop-wasting-groceries-method',
    slug: 'stop-wasting-groceries-method',
    title: 'Stop Wasting Groceries: 20-Minute Kitchen & Pantry Reset Method',
    description:
      'A practical 20-minute 3-step kitchen audit system designed to stop duplicate buying and cut food waste—featuring 4 Master Inventory Templates (Spice, Pantry, Refrigerator, Freezer) plus a Bonus Eat First & 20-Minute Reset Sheet in 5 printable sizes.',
    price: 4.99,
    currency: 'USD',
    image: stopWastingGroceriesCoverImg,
    imageAlt:
      'Stop Wasting Groceries 20-Minute Kitchen Reset visual guide showing Step 1 Audit and Inventory, Step 2 Check Fridge and Freezer, and Step 3 Calm Organized Kitchen with 4 printable templates',
    imageFit: 'cover',
    imagePosition: 'object-center',
    category: 'Kitchen Organization',
    status: 'published',
    gumroadUrl: 'https://starlithome.gumroad.com/l/wublqg',
    featured: true,
    filterCategories: ['kitchen', 'reset', 'printables'],
    format: '4 Templates + Bonus · 5 Sizes · 300 DPI',
    highlights: [
      '3-step 20-minute reset to stop duplicate grocery buys',
      '4 Master Templates: Spice, Pantry, Fridge & Freezer',
      'Bonus Eat First & Reset Sheet in 5 printable PDF sizes',
    ],
    includedPages: [
      'Template 1: Spice Inventory — Need to Restock, Item, Expiration Date, Quantity & Notes',
      'Template 2: Pantry Inventory — track dry goods, staples, and shelf stock',
      'Template 3: Refrigerator Inventory — monitor fresh produce before spoilage',
      'Template 4: Freezer Inventory — log frozen meals, meats, and prep',
      'Bonus Page: Eat First & 20-Minute Reset Sheet (US Letter, A4, 8×10, Half Letter, A5)',
    ],
  },
  {
    id: 'valentine-lovebirds-oil-print',
    slug: 'valentine-lovebirds-oil-print',
    title: 'Romantic Duck Lovebirds Oil Painting Printable | Vintage Valentine Wall Art',
    description:
      'Bring a quiet, heirloom touch to Valentine’s Day and every season after. This vintage-inspired textured oil painting captures two white ducks sharing a dusty crimson rose against a muted sage-slate backdrop, packaged in 5 scalable 300 DPI print ratios.',
    price: 2.99,
    currency: 'USD',
    image: valentineLovebirdsPrintCoverImg,
    imageAlt:
      'Valentine Lovebirds Textured Oil Printable framed in oak above a neutral wooden console with pale pink roses showing two white ducks holding a crimson rose',
    imageFit: 'cover',
    imagePosition: 'object-center',
    category: 'Printable Wall Art',
    status: 'published',
    gumroadUrl: 'https://starlithome.gumroad.com/l/glmei',
    featured: true,
    filterCategories: ['printables', 'reset'],
    format: '5 Frame Ratios · 300 DPI · Instant ZIP/PDF',
    highlights: [
      'Vintage impasto oil painting of two duck lovebirds',
      '5 scalable 300 DPI ratios (2:3, 3:4, 4:5, ISO A1–A4, 11×14)',
      'Warm cream, sage-slate & dusty rose heirloom tones',
    ],
    includedPages: [
      'Ratio 2:3 — prints 24×36, 20×30, 16×24, 12×18, or 8×12 in',
      'Ratio 3:4 — prints 18×24, 15×20, 12×16, or 9×12 in',
      'Ratio 4:5 — prints 24×30, 16×20, 12×15, 8×10, or 4×5 in',
      'ISO A-Series (A1–A4) & Ratio 11:14 (11×14 in) + Framing Guide PDF',
    ],
  },
  {
    id: 'duck-goose-duo-rose-print',
    slug: 'duck-goose-duo-rose-print',
    title: 'Cute Duck & Goose Duo With Red Rose | Funny Romantic Valentine Printable Wall Art (5 Ratios)',
    description:
      'A playful, heirloom twist on Valentine’s wall art—two smiling white ducks peeking up from a calm slate blue-gray oil canvas while holding a fresh red rose. Includes 5 scalable 300 DPI print ratios plus a framing guide.',
    price: 2.99,
    currency: 'USD',
    image: duckGooseDuoRosePrintCoverImg,
    imageAlt:
      'Duck and Goose Love Art Printable Oil Painting framed in wood above a console with a red rose showing two smiling ducks sharing a red rose on slate blue-gray',
    imageFit: 'cover',
    imagePosition: 'object-center',
    category: 'Printable Wall Art',
    status: 'published',
    gumroadUrl: 'https://starlithome.gumroad.com/l/duck-goose-duo-rose-print',
    featured: true,
    filterCategories: ['printables', 'reset'],
    format: '5 Frame Ratios · 300 DPI · Instant ZIP/PDF',
    highlights: [
      'Playful impasto oil painting of duck & goose duo',
      '5 scalable 300 DPI ratios (2:3, 3:4, 4:5, ISO A1–A4, 11×14)',
      'Slate blue-gray, creamy white & bold red rose tones',
    ],
    includedPages: [
      'Ratio 2:3 — prints 24×36, 20×30, 16×24, 12×18, or 8×12 in',
      'Ratio 3:4 — prints 18×24, 15×20, 12×16, or 9×12 in',
      'Ratio 4:5 — prints 24×30, 16×20, 12×15, 8×10, or 4×5 in',
      'ISO A-Series (A1–A4) & Ratio 11:14 (11×14 in) + Framing Guide PDF',
    ],
  },
  {
    id: 'i-love-you-so-much-heart-print',
    slug: 'i-love-you-so-much-heart-print',
    title: 'I Love You So Much Heart Wall Art | Minimalist Hand-Lettered Valentine Printable (5 Ratios)',
    description:
      'Simple, tender, and timeless—a warm crimson dry-brush heart with delicate ivory cursive reading "i love you so much" on creamy alabaster paper. Delivered in 5 scalable 300 DPI ratios ready for brass, oak, or walnut frames.',
    price: 2.99,
    currency: 'USD',
    image: iLoveYouSoMuchHeartPrintCoverImg,
    imageAlt:
      'Valentine Heart Wall Art Hand-Lettered Printable in a brushed brass frame showing a crimson heart with ivory script reading i love you so much above a wooden console',
    imageFit: 'cover',
    imagePosition: 'object-center',
    category: 'Printable Wall Art',
    status: 'published',
    gumroadUrl: 'https://starlithome.gumroad.com/l/i-love-you-so-much-heart-print',
    featured: true,
    filterCategories: ['printables', 'reset'],
    format: '5 Frame Ratios · 300 DPI · Instant ZIP/PDF',
    highlights: [
      'Minimalist crimson heart with hand-lettered ivory cursive',
      '5 scalable 300 DPI ratios (2:3, 3:4, 4:5, ISO A1–A4, 11×14)',
      'Warm alabaster backdrop for brass, oak & walnut frames',
    ],
    includedPages: [
      'Ratio 2:3 — prints 24×36, 20×30, 16×24, 12×18, or 8×12 in',
      'Ratio 3:4 — prints 18×24, 15×20, 12×16, or 9×12 in',
      'Ratio 4:5 — prints 24×30, 16×20, 12×15, 8×10, or 4×5 in',
      'ISO A-Series (A1–A4) & Ratio 11:14 (11×14 in) + Framing Guide PDF',
    ],
  },
  {
    id: 'blush-burgundy-valentine-triptych',
    slug: 'blush-burgundy-valentine-triptych',
    title: 'Blush & Burgundy Valentine Triptych | Set of 3 Romantic Quote Prints (5 Ratios)',
    description:
      'An effortless 3-piece gallery wall made to celebrate quiet, lasting love—designed in muted dusty rose-blush, antique oatmeal parchment, and deep oxblood burgundy across 5 scalable 300 DPI print ratios.',
    price: 5.99,
    currency: 'USD',
    image: blushBurgundyTriptychCoverImg,
    imageAlt:
      'Valentine Gallery Wall Set of 3 Printable Quote Prints framed side by side reading my heart always yours, STILL CHOOSING you, and you feel like home',
    imageFit: 'cover',
    imagePosition: 'object-center',
    category: 'Printable Wall Art',
    status: 'published',
    gumroadUrl: 'https://starlithome.gumroad.com/l/blush-burgundy-valentine-triptych',
    featured: true,
    filterCategories: ['printables', 'reset'],
    format: 'Set of 3 Prints · 5 Ratios · 300 DPI',
    highlights: [
      'Set of 3 quote prints: My Heart, Still Choosing You & Home',
      'Dusty blush, oatmeal parchment & deep oxblood palette',
      '5 scalable 300 DPI ratios (2:3, 3:4, 4:5, ISO A1–A4, 11×14)',
    ],
    includedPages: [
      'Print 1: "my heart, always yours" — burgundy script on blush & alabaster stripes',
      'Print 2: "STILL CHOOSING you" — scalloped postage border on oatmeal parchment',
      'Print 3: "you feel like home" — textured oxblood heart on dusty blush stripes',
      '5 vertical 300 DPI ratios (2:3, 3:4, 4:5, ISO A1–A4, 11:14) + Framing Guide PDF',
    ],
  },
];

export const DIGITAL_PRODUCTS: DigitalProduct[] = PRODUCTS;

export const CURATION_PILLARS: CurationPillar[] = [
  {
    title: 'Compact Footprint First',
    detail: 'Selected for real apartments, small kitchens, and narrower shelving.',
  },
  {
    title: 'Practical Material Focus',
    detail: 'Prioritizes simple, durable finishes like bamboo, glass, linen, and steel.',
  },
  {
    title: 'Instant Digital Options',
    detail: 'Original printable art and guides formatted for both US and international A4 frames.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'printables-how',
    question: 'How do the printable wall art downloads work?',
    answer:
      'Immediately after checkout on Gumroad, you receive high-resolution 300 DPI digital files in 5 standard ratios (2:3, 3:4, 4:5, 11×14, and ISO A4) ready to print at home or at a local print shop in the US, UK, Canada, or Australia.',
  },
  {
    id: 'shipping-origin',
    question: 'Where do physical home & kitchen items ship from?',
    answer:
      'Physical picks are third-party products sold on Amazon. Clicking an affiliate link opens Amazon in a new tab where current pricing, regional availability, shipping speed, buyer reviews, and return eligibility are displayed directly on the listing.',
  },
  {
    id: 'renter-friendly',
    question: 'Are these picks renter-friendly?',
    answer:
      'Yes. Our printable layout guides and kitchen organizers emphasize removable, non-invasive, and compact storage setups suited to rentals.',
  },
  {
    id: 'find-pin-product',
    question: 'Where can I find the exact item from a Pinterest pin?',
    answer:
      'Use the category filter tabs above or open the pin URL directly—if you arrived from a specific pin link, the matching product appears in the spotlight box at the top of the edit.',
  },
];
