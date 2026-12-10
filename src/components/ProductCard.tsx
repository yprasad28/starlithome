import { useState } from 'react';
import { AlertTriangle, Check, Clock, ExternalLink, Sparkles } from 'lucide-react';
import {
  formatProductPrice,
  getProductPurchaseState,
  type Product,
} from '../data/catalog';
import { CopyPinLinkButton } from './CopyPinLinkButton';
import { DigitalArtworkPreview } from './DigitalArtworkPreview';

interface ProductCoverProps {
  product: Product;
  showCopyButton?: boolean;
  hideCopyButton?: boolean;
}

export function ProductCover({
  product,
  showCopyButton = false,
  hideCopyButton = false,
}: ProductCoverProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.artworkType) {
    return (
      <DigitalArtworkPreview
        type={product.artworkType}
        slug={product.slug}
        title={product.title}
        showCopyButton={showCopyButton}
        hideCopyButton={hideCopyButton}
      />
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#1F2421]/10 bg-[#E8E3D9]">
      {!hideCopyButton && (
        <CopyPinLinkButton
          slug={product.slug}
          title={product.title}
          alwaysVisible={showCopyButton}
        />
      )}
      {!imgFailed && product.image ? (
        <img
          src={product.image}
          alt={product.imageAlt ?? product.title}
          width={product.imageFit === 'contain' ? 670 : 1200}
          height={product.imageFit === 'contain' ? 1005 : 896}
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className={`aspect-[4/3] h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
            product.imageFit === 'contain' ? 'bg-[#EAE3D7] object-contain p-2' : 'object-cover'
          }`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFECE6] to-[#DFD9CE] p-6 text-center">
          <span className="font-editorial text-lg font-semibold text-[#1F2421]">
            {product.title}
          </span>
          <span className="mt-1 text-xs text-[#1F2421]/60">{product.category}</span>
        </div>
      )}
    </div>
  );
}

interface ProductStatusBadgeProps {
  product: Product;
}

export function ProductStatusBadge({ product }: ProductStatusBadgeProps) {
  const purchaseState = getProductPurchaseState(product);

  if (purchaseState.state === 'coming-soon') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-[#B86B4B]/40 bg-[#FAF8F5] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#B86B4B]">
        <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>Coming Soon</span>
      </span>
    );
  }

  if (purchaseState.state === 'incomplete') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-amber-700/35 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900">
        <AlertTriangle className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>Incomplete · Missing Gumroad URL</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-[#2D4F3E]/25 bg-[#FAF8F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#2D4F3E]">
      {product.featured && <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />}
      <span>{product.featured ? 'Featured · Instant Download' : 'Instant Download'}</span>
    </span>
  );
}

interface ProductPurchaseCtaProps {
  product: Product;
  className?: string;
}

export function ProductPurchaseCta({
  product,
  className = 'w-full xl:flex-1',
}: ProductPurchaseCtaProps) {
  const purchaseState = getProductPurchaseState(product);
  const formattedPrice = formatProductPrice(product.price, product.currency);

  if (purchaseState.state === 'available') {
    return (
      <a
        href={purchaseState.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Get Instant Access to ${product.title} for ${formattedPrice} on Gumroad (opens in a new tab)`}
        className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2D4F3E] px-4 py-2.5 text-center text-sm font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#233F31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E] ${className}`}
      >
        <span>Get Instant Access — {formattedPrice} →</span>
        <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
      </a>
    );
  }

  if (purchaseState.state === 'coming-soon') {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        className={`inline-flex min-h-[44px] cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-[#1F2421]/15 bg-[#FAF8F5]/80 px-4 py-2.5 text-sm font-semibold text-[#1F2421]/55 ${className}`}
      >
        <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Coming Soon</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      disabled
      aria-disabled="true"
      title="Missing Gumroad checkout URL"
      className={`inline-flex min-h-[44px] cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-amber-700/30 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-900/80 ${className}`}
    >
      <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>Checkout Unavailable (Incomplete)</span>
    </button>
  );
}

interface ProductCardProps {
  product: Product;
  isAdminMode?: boolean;
  onSelectProduct: (product: Product) => void;
}

export function ProductCard({
  product,
  isAdminMode = false,
  onSelectProduct,
}: ProductCardProps) {
  const formattedPrice = formatProductPrice(product.price, product.currency);
  const bulletHighlights = (product.highlights ?? product.includedPages ?? []).slice(0, 3);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#1F2421]/10 bg-[#EFECE6]/75 p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#1F2421]/20 sm:p-6">
      <div className="relative">
        <CopyPinLinkButton
          slug={product.slug}
          title={product.title}
          alwaysVisible={isAdminMode}
        />
        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          aria-label={`View details for ${product.title}`}
          className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E]"
        >
          <ProductCover product={product} hideCopyButton />
        </button>
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-wide text-[#2D4F3E]">
            {product.category}
          </span>
          <ProductStatusBadge product={product} />
        </div>

        <h4 className="mt-2.5 font-editorial text-xl font-semibold leading-snug text-[#1F2421]">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="cursor-pointer text-left transition-colors hover:text-[#2D4F3E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E]"
          >
            {product.title}
          </button>
        </h4>

        <p className="mt-2 text-sm leading-relaxed text-[#1F2421]/75">{product.description}</p>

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
            <span className="font-medium text-[#1F2421]/70">
              {product.format ?? 'Digital Download'}
            </span>
            <span className="font-semibold tabular-nums text-[#B86B4B]">{formattedPrice}</span>
          </div>

          <div className="mt-3.5 flex flex-col gap-2.5 xl:flex-row xl:items-center">
            <ProductPurchaseCta product={product} />
            <button
              type="button"
              onClick={() => onSelectProduct(product)}
              className="inline-flex min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border border-[#1F2421]/20 bg-[#FAF8F5] px-4 py-2.5 text-sm font-semibold text-[#1F2421] transition-colors duration-150 hover:border-[#1F2421]/40 hover:bg-[#FAF8F5]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E] xl:w-auto"
            >
              View Details
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
