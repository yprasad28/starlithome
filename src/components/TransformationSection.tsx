import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import pantryBinsImg from '../assets/images/pantry_bins_organizer_1796144160077.jpg';
import {
  CURATION_PILLARS,
  PRODUCTS,
  formatProductPrice,
  type FilterCategory,
  type Product,
} from '../data/catalog';

interface TransformationSectionProps {
  onSelectCategory: (category: FilterCategory, targetId?: string) => void;
  onSelectProduct: (product: Product) => void;
}

function ClutteredShelfDiagram() {
  return (
    <div className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-lg border border-[#1F2421]/10 bg-[#EFECE6] p-3.5">
      <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.1em] text-[#B86B4B]">
        <span>BEFORE · DEEP RENTAL SHELF</span>
        <span className="text-[#1F2421]/55">UNUSED SPACE</span>
      </div>

      {/* Self-contained architectural diagram of unorganized deep shelf */}
      <svg
        viewBox="0 0 320 175"
        role="img"
        aria-label="Diagram showing a cluttered deep shelf with half-open bags, tipped boxes, and unused vertical space"
        className="my-auto w-full"
      >
        {/* Top unused airspace zone */}
        <rect
          x="14"
          y="10"
          width="292"
          height="52"
          rx="4"
          fill="#FAF8F5"
          fillOpacity="0.6"
          stroke="#B86B4B"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        <text
          x="160"
          y="40"
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          fill="#B86B4B"
          letterSpacing="0.8"
        >
          UNUSED VERTICAL HEIGHT
        </text>

        {/* Cluttered mismatched boxes & bags on shelf */}
        {/* Tall tilted box */}
        <g transform="rotate(-7 48 118)">
          <rect
            x="24"
            y="72"
            width="46"
            height="76"
            rx="2"
            fill="#D5CFC3"
            stroke="#1F2421"
            strokeOpacity="0.25"
          />
          <line x1="32" y1="88" x2="62" y2="88" stroke="#1F2421" strokeOpacity="0.25" strokeWidth="2" />
          <line x1="32" y1="96" x2="54" y2="96" stroke="#1F2421" strokeOpacity="0.18" strokeWidth="2" />
        </g>

        {/* Slumped open flour bag */}
        <path
          d="M84 148 L90 98 Q106 88 122 98 L128 148 Z"
          fill="#DFD8CA"
          stroke="#1F2421"
          strokeOpacity="0.25"
        />
        <path d="M96 96 L104 86 L116 95" fill="none" stroke="#B86B4B" strokeWidth="1.5" />

        {/* Overlapping spice bottles buried behind */}
        <rect x="138" y="108" width="20" height="40" rx="3" fill="#C9C1B3" stroke="#1F2421" strokeOpacity="0.25" />
        <rect x="154" y="114" width="22" height="34" rx="3" fill="#D8D1C5" stroke="#1F2421" strokeOpacity="0.25" />
        <rect
          x="184"
          y="122"
          width="38"
          height="26"
          rx="2"
          fill="#CFC8BA"
          stroke="#1F2421"
          strokeOpacity="0.25"
          transform="rotate(6 200 135)"
        />

        {/* Open pasta box lying sideways */}
        <rect x="232" y="102" width="64" height="46" rx="2" fill="#DCD5C7" stroke="#1F2421" strokeOpacity="0.25" />
        <line x1="242" y1="118" x2="284" y2="118" stroke="#1F2421" strokeOpacity="0.2" strokeWidth="2" />
        <line x1="242" y1="126" x2="272" y2="126" stroke="#1F2421" strokeOpacity="0.15" strokeWidth="2" />

        {/* Oak Shelf Plank */}
        <rect x="8" y="148" width="304" height="10" rx="2" fill="#C3B29B" />
      </svg>

      <p className="text-[11px] font-medium leading-snug text-[#1F2421]/75">
        BEFORE: Unorganized Deep Shelf — Hard-to-Reach Back Space
      </p>
    </div>
  );
}

export function TransformationSection({
  onSelectCategory,
  onSelectProduct,
}: TransformationSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const pantryResetKit = PRODUCTS.find((item) => item.slug === 'pantry-reset-kit');
  const upcomingResetCount = PRODUCTS.filter(
    (item) => item.status === 'coming-soon' && item.filterCategories?.includes('reset')
  ).length;

  return (
    <section
      aria-labelledby="curation-heading"
      className="border-y border-[#1F2421]/10 bg-[#EFECE6] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Side-by-Side Before / After Comparison Card */}
          <div className="flex flex-col justify-between rounded-xl border border-[#1F2421]/10 bg-[#FAF8F5] p-5 sm:p-6 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-[0.12em] text-[#B86B4B]">
                  WEEKEND SHELF RESET
                </span>
                <span className="text-xs font-semibold text-[#2D4F3E]">
                  Clear Visual Zoning
                </span>
              </div>

              <h3 className="mt-2 font-editorial text-xl font-semibold leading-snug text-[#1F2421] sm:text-2xl">
                Cluttered Shelf → Calm, Functional Zone
              </h3>
            </div>

            {/* Side-by-Side Before SVG Card & After Local Photo */}
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <ClutteredShelfDiagram />

              <div className="flex flex-col justify-between overflow-hidden rounded-lg border border-[#2D4F3E]/25 bg-[#EFECE6] p-3.5">
                <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.1em] text-[#2D4F3E]">
                  <span>AFTER · PANTRY RESET</span>
                  <span>STACKABLE ZONES</span>
                </div>

                <div className="relative my-2 aspect-[4/3] w-full overflow-hidden rounded-md bg-[#E6E1D7]">
                  {!imgFailed ? (
                    <img
                      src={pantryBinsImg}
                      alt="Organized white oak kitchen shelf with labeled stackable airtight containers holding oats, pasta, lentils, and almonds"
                      width={1200}
                      height={896}
                      loading="lazy"
                      decoding="async"
                      onError={() => setImgFailed(true)}
                      className="aspect-[4/3] h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#E6E1D7] p-4 text-center">
                      <span className="font-editorial text-sm text-[#1F2421]">
                        Calm, Functional Pantry Zone
                      </span>
                    </div>
                  )}
                </div>

                <p className="text-[11px] font-medium leading-snug text-[#1F2421]/80">
                  AFTER: Starlit Home Reset — Visible, Stackable Storage
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 border-t border-[#1F2421]/10 pt-3.5 text-xs text-[#1F2421]/70">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span>
                  Featured reset system: Stackable Pantry Bins +{' '}
                  {pantryResetKit ? pantryResetKit.title : 'Pantry Reset Kit'}
                </span>
                <span className="font-semibold text-[#2D4F3E]">Modular setup</span>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                {pantryResetKit && (
                  <button
                    type="button"
                    onClick={() => onSelectProduct(pantryResetKit)}
                    className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#2D4F3E] px-3.5 py-2 text-xs font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#233F31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E] sm:w-auto"
                  >
                    <span>
                      Explore {pantryResetKit.title} (
                      {formatProductPrice(pantryResetKit.price, pantryResetKit.currency)})
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onSelectCategory('reset', 'printables')}
                  className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#1F2421]/20 bg-[#EFECE6]/70 px-3.5 py-2 text-xs font-semibold text-[#1F2421] transition-colors duration-150 hover:border-[#1F2421]/40 hover:bg-[#EFECE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E] sm:w-auto"
                >
                  <span>
                    {upcomingResetCount > 0
                      ? `Browse Reset & Upcoming Kits (${upcomingResetCount} Coming Soon)`
                      : 'Browse Home Reset Picks'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Curation Standard & Authority Proof */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B86B4B]">
              OUR CURATION STANDARD
            </p>
            <h2
              id="curation-heading"
              className="mt-2 font-editorial text-3xl font-semibold leading-tight tracking-tight text-[#1F2421] sm:text-4xl"
            >
              How We Select Every Item on @starlithome
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#1F2421]/75 sm:text-base">
              Instead of overwhelming 80-item link lists, every organizer, neutral home accent, and
              printable set is chosen around three practical standards.
            </p>

            <div className="mt-7 space-y-5">
              {CURATION_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex items-start gap-4 rounded-xl border border-[#1F2421]/10 bg-[#FAF8F5] p-4 sm:p-5"
                >
                  <div
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2D4F3E] text-[#FAF8F5]"
                    aria-hidden="true"
                  >
                    <Check className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-sans text-base font-semibold text-[#1F2421]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#1F2421]/75">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
