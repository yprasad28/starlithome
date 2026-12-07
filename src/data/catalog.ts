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
 *    Verify each Gumroad product permalink matches your published listing
 *    (e.g. `https://starlithome.gumroad.com/l/home-reset-blueprint?wanted=true`).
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
  /** True when destination is a search fallback pending a verified direct product/ASIN link */
  needsDirectProductUrl: boolean;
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
    image: magneticSpiceRackImg,
    imageAlt:
      'Two matte black magnetic spice shelves mounted on a stainless steel refrigerator holding labeled glass spice jars',
    affiliateUrl:
      'https://www.amazon.com/s?k=magnetic+spice+rack+organizer+for+refrigerator&tag=starlithome-20',
    needsDirectProductUrl: true,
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
      'Includes 5 print ratios (2:3, 3:4, 4:5, 11×14, and ISO A4) at 300 DPI for US, UK, CA, and AU frame sizes.',
    ctaLabel: 'Get Instant Bundle — $7 →',
    gumroadUrl: 'https://starlithome.gumroad.com/l/vintage-botanical-prints?wanted=true',
    artworkType: 'botanical-prints',
    highlights: [
      '6 original botanical herbarium studies',
      '300 DPI print-ready files',
      'US, UK, CA & AU frame ratios (incl. A4)',
    ],
  },
  {
    id: 'home-reset-blueprint',
    slug: 'home-reset-planner',
    title: '2027 Home Reset & Pantry Declutter Blueprint',
    categories: ['reset', 'kitchen', 'printables'],
    price: '$5',
    format: '12-Page Printable PDF',
    description:
      'Zone-by-zone declutter checklist, container sizing chart, and printable pantry inventory labels.',
    ctaLabel: 'Get the Blueprint — $5 →',
    gumroadUrl: 'https://starlithome.gumroad.com/l/home-reset-blueprint?wanted=true',
    artworkType: 'pantry-blueprint',
    highlights: [
      'Zone-by-zone reset map',
      'Container sizing reference chart',
      '36 minimalist pantry labels',
    ],
  },
  {
    id: 'gallery-wall-guide',
    slug: 'gallery-wall-guide',
    title: 'Renter-Friendly Gallery Wall Layout Guide',
    categories: ['printables', 'reset'],
    price: '$6',
    format: 'Printable Templates',
    description:
      'Measured spacing templates for hanging frames over sofas and beds using removable adhesive strips.',
    ctaLabel: 'Get Layout Guide — $6 →',
    gumroadUrl: 'https://starlithome.gumroad.com/l/gallery-wall-guide?wanted=true',
    artworkType: 'gallery-guide',
    highlights: [
      'Zero-drill spacing templates',
      'Sofa & bed proportion charts',
      'Frame size pairing key',
    ],
  },
];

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
