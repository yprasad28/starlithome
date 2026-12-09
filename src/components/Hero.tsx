import { useState } from 'react';
import { FileDown, Globe, ShieldCheck } from 'lucide-react';
import heroNeutralLivingImg from '../assets/images/hero_neutral_living_1796478663615.jpg';
import { PHYSICAL_PICKS, PRODUCTS, type FilterCategory } from '../data/catalog';

interface HeroProps {
  onSelectCategory: (category: FilterCategory, targetId?: string) => void;
}

export function Hero({ onSelectCategory }: HeroProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FAF8F5] pt-8 pb-12 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Clarify Value Proposition */}
          <div className="lg:col-span-7">
            <p className="inline-flex items-center rounded-full border border-[#B86B4B]/30 bg-[#EFECE6] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#B86B4B] sm:text-xs">
              @STARLITHOME • CURATED FOR US, UK, CA &amp; AU HOMES
            </p>

            <h1 className="mt-5 max-w-2xl text-balance font-editorial text-[2rem] leading-[1.12] font-semibold tracking-[-0.015em] text-[#1F2421] sm:text-5xl lg:text-[3.35rem]">
              Warm Neutral Decor, Small Kitchen Organizers &amp; Instant Printable Wall Art.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#1F2421]/75 sm:mt-5 sm:text-[1.0625rem]">
              Skip the endless scroll. Explore practical space-saving organizers and calm neutral
              accents curated for apartments, rentals, and compact homes.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={() => onSelectCategory('all', 'picks')}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-[#2D4F3E] px-6 py-3 text-sm font-semibold text-[#FAF8F5] shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#233F31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E] sm:text-[15px]"
              >
                Explore Curated Picks ↓
              </button>

              <button
                type="button"
                onClick={() => onSelectCategory('printables', 'printables')}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border border-[#1F2421]/25 bg-transparent px-6 py-3 text-sm font-semibold text-[#1F2421] transition-colors duration-150 hover:border-[#1F2421]/50 hover:bg-[#EFECE6]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E] sm:text-[15px]"
              >
                Browse Printables ($5–$7)
              </button>
            </div>

            {/* Micro-Proof Strip */}
            <div className="mt-7 border-t border-[#1F2421]/10 pt-5 sm:mt-8 sm:pt-6">
              <ul className="grid grid-cols-1 gap-3 text-xs font-medium text-[#1F2421]/75 sm:grid-cols-3 sm:gap-4 sm:text-[13px]">
                <li className="flex items-center gap-2">
                  <Globe className="h-4 w-4 shrink-0 text-[#2D4F3E]" aria-hidden="true" />
                  <span>US, UK, CA &amp; AU Friendly</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#2D4F3E]" aria-hidden="true" />
                  <span>Disclosed Affiliate Picks</span>
                </li>
                <li className="flex items-center gap-2">
                  <FileDown className="h-4 w-4 shrink-0 text-[#2D4F3E]" aria-hidden="true" />
                  <span>Instant 300 DPI Downloads</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Warm Architectural Editorial Visual */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-xl border border-[#1F2421]/10 bg-[#EFECE6] p-3 sm:p-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#E4DFD6]">
                {!heroImgFailed ? (
                  <img
                    src={heroNeutralLivingImg}
                    alt="Sunlit neutral living room corner featuring a pleated cream linen table lamp, two framed vintage botanical prints, and natural oak shelving"
                    width={1200}
                    height={896}
                    decoding="async"
                    fetchPriority="high"
                    onError={() => setHeroImgFailed(true)}
                    className="aspect-[4/3] h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFECE6] to-[#DFD9CE] p-6 text-center">
                    <span className="font-editorial text-lg text-[#1F2421]">Starlit Home Edit</span>
                    <span className="mt-1 text-xs text-[#1F2421]/60">
                      Home Reset &amp; Compact Living
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between gap-4 px-1 text-xs text-[#1F2421]/70">
                <span className="font-medium text-[#1F2421]">
                  2027 Home Reset &amp; Small Kitchen Edit
                </span>
                <span className="shrink-0 font-medium tabular-nums text-[#B86B4B]">
                  {PHYSICAL_PICKS.length + PRODUCTS.length} Curated Finds
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
