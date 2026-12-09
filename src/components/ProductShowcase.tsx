import { useState } from 'react';
import { Check, ExternalLink, Info, RotateCcw } from 'lucide-react';
import {
  FILTER_TABS,
  PHYSICAL_PICKS,
  PRODUCTS,
  formatProductPrice,
  type FilterCategory,
  type PhysicalPick,
  type Product,
} from '../data/catalog';
import { CopyPinLinkButton } from './CopyPinLinkButton';
import {
  ProductCover,
  ProductPurchaseCta,
  ProductStatusBadge,
} from './ProductCard';
import { ProductGrid } from './ProductGrid';

interface ProductShowcaseProps {
  activeCategory: FilterCategory;
  selectedPickSlug: string | null;
  isAdminMode: boolean;
  onCategoryChange: (category: FilterCategory) => void;
  onClearPick: () => void;
  onSelectProduct: (product: Product) => void;
}

function PhysicalPickCard({
  pick,
  isAdminMode,
}: {
  pick: PhysicalPick;
  isAdminMode: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const bulletHighlights = pick.highlights.slice(0, 3);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#1F2421]/10 bg-[#EFECE6]/75 p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#1F2421]/20 sm:p-6">
      {/* 4:3 Editorial Photo */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#1F2421]/10 bg-[#E8E3D9]">
        <CopyPinLinkButton slug={pick.slug} title={pick.title} alwaysVisible={isAdminMode} />
        {!imgFailed ? (
          <img
            src={pick.image}
            alt={pick.imageAlt}
            width={1200}
            height={896}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="aspect-[4/3] h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFECE6] to-[#DFD9CE] p-6 text-center">
            <span className="font-editorial text-base font-semibold text-[#1F2421]">
              {pick.title}
            </span>
            <span className="mt-1 text-xs text-[#1F2421]/60">{pick.categoryLabel}</span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-wide text-[#2D4F3E]">
            {pick.categoryLabel}
          </span>
          <span className="inline-flex items-center rounded-full border border-[#B86B4B]/30 bg-[#FAF8F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#B86B4B]">
            {pick.badge}
          </span>
        </div>

        <h4 className="mt-2.5 font-editorial text-xl font-semibold leading-snug text-[#1F2421]">
          {pick.title}
        </h4>

        <p className="mt-2 text-sm leading-relaxed text-[#1F2421]/75">{pick.benefit}</p>

        {bulletHighlights.length > 0 && (
          <ul className="mt-4 space-y-1.5 text-xs font-medium text-[#1F2421]/75">
            {bulletHighlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2D4F3E]" aria-hidden="true" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1F2421]/10 pt-3.5 text-xs">
            <span className="font-medium text-[#1F2421]/70">{pick.spec}</span>
            <span className="font-semibold text-[#B86B4B]">Amazon Pick</span>
          </div>

          <a
            href={pick.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            aria-label={`View ${pick.title} on Amazon (opens in a new tab)`}
            className="mt-3.5 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2D4F3E] px-4 py-2.5 text-sm font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#233F31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E]"
          >
            <span>View on Amazon →</span>
          </a>
        </div>
      </div>
    </article>
  );
}

function PinSpotlightBanner({
  physicalMatch,
  digitalMatch,
  isAdminMode,
  onClearPick,
  onSelectProduct,
}: {
  physicalMatch?: PhysicalPick;
  digitalMatch?: Product;
  isAdminMode: boolean;
  onClearPick: () => void;
  onSelectProduct: (product: Product) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!physicalMatch && !digitalMatch) return null;

  return (
    <div
      role="region"
      aria-label="As Seen in Your Pinterest Pin"
      className="mb-10 rounded-xl border-2 border-[#B86B4B] bg-[#EFECE6] p-5 shadow-sm sm:p-7"
    >
      <div className="flex flex-col justify-between gap-3 border-b border-[#B86B4B]/25 pb-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#B86B4B]">
            AS SEEN IN YOUR PINTEREST PIN
          </p>
          <p className="mt-0.5 text-sm text-[#1F2421]/75">
            Direct match from your Pinterest pin.
          </p>
        </div>

        <button
          type="button"
          onClick={onClearPick}
          className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-1.5 self-start whitespace-nowrap rounded-lg border border-[#1F2421]/20 bg-[#FAF8F5] px-3.5 py-2 text-xs font-semibold text-[#1F2421] transition-colors hover:border-[#1F2421]/40 hover:bg-[#FAF8F5]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E] sm:self-auto"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Show All Curated Picks</span>
        </button>
      </div>

      {physicalMatch && (
        <div className="group mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#1F2421]/10 bg-[#E6E1D7] lg:col-span-5">
            <CopyPinLinkButton
              slug={physicalMatch.slug}
              title={physicalMatch.title}
              alwaysVisible={isAdminMode}
            />
            {!imgFailed ? (
              <img
                src={physicalMatch.image}
                alt={physicalMatch.imageAlt}
                width={1200}
                height={896}
                decoding="async"
                onError={() => setImgFailed(true)}
                className="aspect-[4/3] h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center p-6 text-center">
                <span className="font-editorial text-lg text-[#1F2421]">
                  {physicalMatch.title}
                </span>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="text-[#B86B4B]">{physicalMatch.badge}</span>
              <span aria-hidden="true" className="text-[#1F2421]/30">
                •
              </span>
              <span className="text-[#1F2421]/65">{physicalMatch.categoryLabel}</span>
              <span aria-hidden="true" className="text-[#1F2421]/30">
                •
              </span>
              <span className="text-[#2D4F3E]">{physicalMatch.spec}</span>
            </div>

            <h2 className="mt-2 font-editorial text-2xl font-semibold leading-snug text-[#1F2421] sm:text-3xl">
              {physicalMatch.title}
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-[#1F2421]/80 sm:text-base">
              {physicalMatch.benefit}
            </p>

            {physicalMatch.highlights.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-xs font-medium text-[#1F2421]/75">
                {physicalMatch.highlights.slice(0, 3).map((highlight) => (
                  <li key={highlight} className="flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#2D4F3E]" aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={physicalMatch.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                aria-label={`View ${physicalMatch.title} on Amazon (opens in a new tab)`}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#2D4F3E] px-6 py-3 text-sm font-semibold text-[#FAF8F5] shadow-sm transition-colors duration-150 hover:bg-[#233F31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E] sm:w-auto sm:text-[15px]"
              >
                <span>View on Amazon →</span>
                <ExternalLink className="h-4 w-4 opacity-85" aria-hidden="true" />
              </a>
              <span className="text-xs text-[#1F2421]/65">
                Affiliate link · Third-party listing on Amazon
              </span>
            </div>
          </div>
        </div>
      )}

      {digitalMatch && (
        <div className="group mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <ProductCover product={digitalMatch} showCopyButton={isAdminMode} />
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="tabular-nums text-[#B86B4B]">
                {formatProductPrice(digitalMatch.price, digitalMatch.currency)}
              </span>
              <span aria-hidden="true" className="text-[#1F2421]/30">
                •
              </span>
              <span className="text-[#2D4F3E]">{digitalMatch.category}</span>
              {digitalMatch.format && (
                <>
                  <span aria-hidden="true" className="text-[#1F2421]/30">
                    •
                  </span>
                  <span className="text-[#1F2421]/65">{digitalMatch.format}</span>
                </>
              )}
              <ProductStatusBadge product={digitalMatch} />
            </div>

            <h2 className="mt-2 font-editorial text-2xl font-semibold leading-snug text-[#1F2421] sm:text-3xl">
              {digitalMatch.title}
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-[#1F2421]/80 sm:text-base">
              {digitalMatch.description}
            </p>

            {digitalMatch.includedPages && digitalMatch.includedPages.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-xs font-medium text-[#1F2421]/75">
                {digitalMatch.includedPages.map((page) => (
                  <li key={page} className="flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#2D4F3E]" aria-hidden="true" />
                    <span>{page}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ProductPurchaseCta product={digitalMatch} />
              <button
                type="button"
                onClick={() => onSelectProduct(digitalMatch)}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border border-[#1F2421]/20 bg-[#FAF8F5] px-5 py-2.5 text-sm font-semibold text-[#1F2421] transition-colors duration-150 hover:border-[#1F2421]/40 hover:bg-[#FAF8F5]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E] sm:w-auto"
              >
                View Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function matchesDigitalCategory(product: Product, category: FilterCategory): boolean {
  if (category === 'all' || category === 'printables') {
    return true;
  }
  return product.filterCategories?.includes(category) ?? false;
}

export function ProductShowcase({
  activeCategory,
  selectedPickSlug,
  isAdminMode,
  onCategoryChange,
  onClearPick,
  onSelectProduct,
}: ProductShowcaseProps) {
  const normalizedPick = selectedPickSlug?.toLowerCase() ?? null;
  const physicalMatch = normalizedPick
    ? PHYSICAL_PICKS.find(
        (item) =>
          item.slug.toLowerCase() === normalizedPick || item.id.toLowerCase() === normalizedPick
      )
    : undefined;
  const digitalMatch =
    normalizedPick && !physicalMatch
      ? PRODUCTS.find(
          (item) =>
            item.slug.toLowerCase() === normalizedPick || item.id.toLowerCase() === normalizedPick
        )
      : undefined;

  const filteredPhysical =
    activeCategory === 'all'
      ? PHYSICAL_PICKS
      : activeCategory === 'printables'
        ? []
        : PHYSICAL_PICKS.filter((item) => item.category === activeCategory);

  const filteredDigital = PRODUCTS.filter((item) =>
    matchesDigitalCategory(item, activeCategory)
  );
  const activeTabLabel =
    FILTER_TABS.find((tab) => tab.id === activeCategory)?.label ?? 'All Picks';
  const totalInActiveView = filteredPhysical.length + filteredDigital.length;
  const publishedDigitalCount = filteredDigital.filter(
    (product) => product.status === 'published'
  ).length;
  const comingSoonDigitalCount = filteredDigital.filter(
    (product) => product.status === 'coming-soon'
  ).length;

  const getTabCount = (tabId: FilterCategory) => {
    if (tabId === 'all') return PHYSICAL_PICKS.length + PRODUCTS.length;
    if (tabId === 'printables') return PRODUCTS.length;
    return (
      PHYSICAL_PICKS.filter((i) => i.category === tabId).length +
      PRODUCTS.filter((i) => matchesDigitalCategory(i, tabId)).length
    );
  };

  return (
    <section
      id="picks"
      aria-labelledby="picks-heading"
      className="scroll-mt-20 bg-[#FAF8F5] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Pinterest Pin Deep-Link Spotlight Banner */}
        <PinSpotlightBanner
          physicalMatch={physicalMatch}
          digitalMatch={digitalMatch}
          isAdminMode={isAdminMode}
          onClearPick={onClearPick}
          onSelectProduct={onSelectProduct}
        />

        {/* Section Header + Interactive Filter Tabs */}
        <div className="flex flex-col gap-6 border-b border-[#1F2421]/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B86B4B]">
              THE CURATED EDIT
            </p>
            <h2
              id="picks-heading"
              className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#1F2421] sm:text-4xl"
            >
              Every Pin-Featured Find, Organized by Room.
            </h2>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter curated finds by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#1F2421]/10 bg-[#EFECE6] p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(tab.id)}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E] sm:min-h-[40px] sm:text-sm ${
                    isActive
                      ? 'bg-[#2D4F3E] text-[#FAF8F5] shadow-sm'
                      : 'text-[#1F2421]/75 hover:bg-[#FAF8F5]/70 hover:text-[#1F2421]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[11px] tabular-nums ${
                      isActive ? 'text-[#FAF8F5]/80' : 'text-[#1F2421]/45'
                    }`}
                  >
                    {getTabCount(tab.id)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TIER 1: Curated Third-Party Home & Kitchen Finds */}
        {filteredPhysical.length > 0 && (
          <div className="mt-12">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
              <div>
                <h3 className="font-editorial text-2xl font-semibold text-[#1F2421] sm:text-[1.75rem]">
                  Curated Home &amp; Kitchen Finds (Amazon Affiliate Links)
                </h3>
                <p className="mt-1 text-sm text-[#1F2421]/65">
                  Third-party products selected for compact footprints, neutral finishes, and
                  everyday storage.
                </p>
              </div>
              <span className="shrink-0 text-xs font-medium tabular-nums text-[#1F2421]/60">
                Showing {filteredPhysical.length} of {PHYSICAL_PICKS.length} Amazon{' '}
                {filteredPhysical.length === 1 ? 'pick' : 'picks'} ({totalInActiveView} total in{' '}
                {activeTabLabel})
              </span>
            </div>

            {/* Inline Affiliate Disclosure Near Outbound Recommendations */}
            <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-[#1F2421]/10 bg-[#EFECE6]/75 px-3.5 py-2.5 text-xs leading-relaxed text-[#1F2421]/75">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2D4F3E]" aria-hidden="true" />
              <p>
                Affiliate note: Links below lead to third-party listings on Amazon. As an Amazon
                Associate, Starlit Home may earn a small commission from qualifying purchases at no
                extra cost to you.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {filteredPhysical.map((pick) => (
                <PhysicalPickCard key={pick.id} pick={pick} isAdminMode={isAdminMode} />
              ))}
            </div>
          </div>
        )}

        {/* TIER 2: Instant Printable Wall Art & Planners (Digital Downloads) */}
        {filteredDigital.length > 0 && (
          <div
            id="printables"
            className={
              filteredPhysical.length > 0
                ? 'mt-16 scroll-mt-20 border-t border-[#1F2421]/10 pt-14 sm:mt-20 sm:pt-16'
                : 'mt-12 scroll-mt-20'
            }
          >
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#B86B4B]">
                  ORIGINAL STARLIT HOME DIGITAL DESIGNS
                </p>
                <h3 className="mt-1.5 font-editorial text-2xl font-semibold text-[#1F2421] sm:text-[1.75rem]">
                  Instant Printable Wall Art &amp; Planners (Digital Downloads)
                </h3>
                <p className="mt-1 text-sm text-[#1F2421]/65">
                  Original digital files created by Starlit Home—download immediately and print at
                  home or locally.
                </p>
              </div>
              <span className="shrink-0 text-xs font-medium tabular-nums text-[#1F2421]/60">
                Showing {filteredDigital.length} of {PRODUCTS.length} digital{' '}
                {filteredDigital.length === 1 ? 'item' : 'items'} · {publishedDigitalCount}{' '}
                Published
                {comingSoonDigitalCount > 0 ? ` · ${comingSoonDigitalCount} Coming Soon` : ''}
              </span>
            </div>

            <ProductGrid
              products={filteredDigital}
              isAdminMode={isAdminMode}
              onSelectProduct={onSelectProduct}
              showCategoryFilter={activeCategory === 'all' || activeCategory === 'printables'}
            />
          </div>
        )}
      </div>
    </section>
  );
}
