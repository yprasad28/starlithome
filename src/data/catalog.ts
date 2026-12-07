/**
 * STARLIT HOME — PRODUCT & DIGITAL CATALOG (Q1 2027 EVERGREEN)
 * ============================================================
 * Outbound Link Instructions:
 * 1. Physical Picks (`affiliateUrl`):
 *    Replace placeholder URLs with your Amazon Associates SiteStripe short links,
 *    e.g. `https://amzn.to/3AbCdEf`
 * 2. Digital Downloads (`gumroadUrl`):
 *    Replace placeholder URLs with direct Gumroad checkout links using `?wanted=true`,
 *    e.g. `https://starlithome.gumroad.com/l/home-reset-blueprint?wanted=true`
 *
 * Pinterest Deep-Linking (`?pick=<slug>` & `?cat=<category>` & `?admin=1`):
 * - Spotlight a specific product: `/?pick=pantry-bins`
 * - Filter by category tab:       `/?cat=kitchen` | `/?cat=reset` | `/?cat=printables`
 * - Show copy-link pins always:   `/?admin=1`
 */

export type FilterCategory = 'all' | 'kitchen' | 'reset' | 'printables';

export interface PhysicalPick {
  id: string;
  slug: string;
  title: string;
  category: 'kitchen' | 'reset';
  categoryLabel: string;
  badge: string;
  benefit: string;
  spec: string;
  image: string;
  imageAlt: string;
  affiliateUrl: string;
}

export interface DigitalProduct {
  id: string;
  slug: string;
  title: string;
  categories: ('kitchen' | 'reset' | 'printables')[];
  price: string;
  format: string;
  description: string;
  ctaLabel: string;
  gumroadUrl: string;
  artworkType: 'botanical-prints' | 'pantry-blueprint' | 'gallery-guide';
  highlights: string[];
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
      'Love the calm, architectural neutral look, but feel stuck with cold apartment lighting and mismatched storage.',
  },
];

export const PHYSICAL_PICKS: PhysicalPick[] = [
  {
    id: 'bamboo-drawer-organizer',
    slug: 'bamboo-drawer',
    title: '3-Tier Bamboo Drawer Organizer',
    category: 'kitchen',
    categoryLabel: 'Small Kitchen',
    badge: 'Drawer Organization',
    benefit: 'Transforms messy utensil drawers into custom compartments in seconds.',
    spec: 'View details on retailer site',
    image: '/src/assets/images/bamboo_drawer_organizer_1796478664920.jpg',
    imageAlt: 'Pulled-out kitchen drawer fitted with a 3-tier natural bamboo utensil organizer',
    affiliateUrl: 'https://www.amazon.com/s?k=3+tier+bamboo+kitchen+drawer+organizer&tag=starlithome-20',
  },
  {
    id: 'linen-pleated-lamp',
    slug: 'pleated-lamp',
    title: 'Warm Linen Pleated Table Lamp',
    category: 'reset',
    categoryLabel: 'Home Reset',
    badge: 'Cozy Glow',
    benefit: 'Adds soft architectural warmth to dark apartment corners and nightstands.',
    spec: 'View details on retailer site',
    image: '/src/assets/images/linen_pleated_lamp_1796478662288.jpg',
    imageAlt: 'Warm pleated cream linen table lamp with textured ceramic base glowing on an oak console table',
    affiliateUrl: 'https://www.amazon.com/s?k=pleated+linen+ceramic+table+lamp&tag=starlithome-20',
  },
  {
    id: 'glass-spice-jars',
    slug: 'spice-jars',
    title: 'Airtight Glass Spice Jar Set (24 Pack)',
    category: 'kitchen',
    categoryLabel: 'Small Kitchen',
    badge: 'Pantry Essential',
    benefit: 'Includes minimalist waterproof pantry labels for instant countertop cohesion.',
    spec: 'View details on retailer site',
    image: '/src/assets/images/glass_spice_jars_1796478663218.jpg',
    imageAlt: 'Square airtight glass spice jars with bamboo lids and minimalist cream waterproof labels on an oak tray',
    affiliateUrl: 'https://www.amazon.com/s?k=airtight+glass+spice+jars+24+pack+bamboo+lids+labels&tag=starlithome-20',
  },
  {
    id: 'pantry-bins',
    slug: 'pantry-bins',
    title: 'Stackable Airtight Pantry Bins',
    category: 'kitchen',
    categoryLabel: 'Small Kitchen',
    badge: 'Space Saver',
    benefit: 'Makes better use of shelf height and keeps pantry staples easier to see.',
    spec: 'View details on retailer site',
    image: '/src/assets/images/pantry_bins_organizer_1796144160077.jpg',
    imageAlt: 'Clear stackable airtight pantry bins neatly labeled on white oak kitchen shelving',
    affiliateUrl: 'https://www.amazon.com/s?k=stackable+airtight+pantry+storage+containers&tag=starlithome-20',
  },
  {
    id: 'undersink-pullout',
    slug: 'undersink-organizer',
    title: '2-Tier Under-Sink Pull-Out',
    category: 'kitchen',
    categoryLabel: 'Small Kitchen',
    badge: 'Cabinet Organizer',
    benefit: 'Glides cleanly around plumbing so nothing disappears in back.',
    spec: 'View details on retailer site',
    image: '/src/assets/images/undersink_pullout_organizer_1796144161163.jpg',
    imageAlt: 'Matte black 2-tier sliding under-sink cabinet organizer holding amber glass soap bottles and brushes',
    affiliateUrl: 'https://www.amazon.com/s?k=2+tier+under+sink+pull+out+organizer&tag=starlithome-20',
  },
  {
    id: 'magnetic-spice-rack',
    slug: 'magnetic-spice-rack',
    title: 'Magnetic Spice Rack Set',
    category: 'kitchen',
    categoryLabel: 'Small Kitchen',
    badge: 'Space Saver',
    benefit: 'Frees an entire cabinet shelf by mounting cleanly to your fridge.',
    spec: 'View details on retailer site',
    image: '/src/assets/images/magnetic_spice_rack_1796144165300.jpg',
    imageAlt: 'Two matte black magnetic spice shelves mounted on a stainless steel refrigerator with labeled glass spice jars',
    affiliateUrl: 'https://www.amazon.com/s?k=magnetic+spice+rack+organizer+for+refrigerator&tag=starlithome-20',
  },
];

export const DIGITAL_PRODUCTS: DigitalProduct[] = [
  {
    id: 'neutral-botanical-prints',
    slug: 'botanical-prints',
    title: 'Neutral Vintage Botanical Wall Art Set (6 Prints)',
    categories: ['printables', 'reset'],
    price: '$7',
    format: 'Instant ZIP Download',
    description:
      'Includes 5 print ratios (2:3, 3:4, 4:5, 11x14, A4) at 300 DPI. Print at home or local shop today.',
    ctaLabel: 'Download Instant Bundle →',
    gumroadUrl: 'https://starlithome.gumroad.com/l/vintage-botanical-prints?wanted=true',
    artworkType: 'botanical-prints',
    highlights: ['6 archival botanical ink & herbarium studies', '300 DPI crisp print quality', '5 frame ratios included'],
  },
  {
    id: 'home-reset-blueprint',
    slug: 'home-reset-planner',
    title: '2027 Home Reset & Pantry Declutter Blueprint',
    categories: ['reset', 'kitchen', 'printables'],
    price: '$5',
    format: '12-Page Printable PDF',
    description:
      'Zone-by-zone declutter checklist, container sizing chart, and pantry inventory labels.',
    ctaLabel: 'Get the Blueprint →',
    gumroadUrl: 'https://starlithome.gumroad.com/l/home-reset-blueprint?wanted=true',
    artworkType: 'pantry-blueprint',
    highlights: ['Zone-by-zone reset map', 'Exact bin sizing chart', '36 minimalist pantry labels'],
  },
  {
    id: 'gallery-wall-guide',
    slug: 'gallery-wall-guide',
    title: 'Renter-Friendly Gallery Wall Layout Guide',
    categories: ['printables', 'reset'],
    price: '$6',
    format: 'Printable Templates',
    description:
      'Exact measurement templates for damage-free Command strip hanging over sofas and beds.',
    ctaLabel: 'Download Guide →',
    gumroadUrl: 'https://starlithome.gumroad.com/l/gallery-wall-guide?wanted=true',
    artworkType: 'gallery-guide',
    highlights: ['Zero-drill spacing guides', 'Sofa & bed proportion charts', 'Frame size pairing key'],
  },
];

export const CURATION_PILLARS: CurationPillar[] = [
  {
    title: 'Compact Footprint First',
    detail: 'Built for real apartments, small kitchens, and busy homes.',
  },
  {
    title: 'Practicality over hype',
    detail: 'We highlight useful features and encourage you to check current product details before buying.',
  },
  {
    title: 'Zero-Wait Digital Option',
    detail: 'Printable artwork you can download after checkout and print when convenient.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'printables-how',
    question: 'How do the printable wall art downloads work?',
    answer:
      'Immediately after checkout on Gumroad, you receive a high-resolution 300 DPI file pack in 5 standard frame sizes. Print at home, Staples, Walgreens, or any local print shop.',
  },
  {
    id: 'shipping-origin',
    question: 'Where do physical home & kitchen items ship from?',
    answer:
      'Physical product links open Amazon, where you can review current pricing, availability, delivery options, seller information, and return terms before purchasing.',
  },
  {
    id: 'renter-friendly',
    question: 'Are these renter-friendly?',
    answer:
      'Yes. Our wall art guides and kitchen organizers focus on zero-drill, removable, and compact solutions.',
  },
  {
    id: 'find-pin-product',
    question: 'Where can I find the exact product from a Pinterest pin?',
    answer:
      'Use the category filter tabs above or tap the matching pin card—all featured pin collections live right here.',
  },
];
