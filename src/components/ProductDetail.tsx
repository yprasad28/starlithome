import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import {
  formatProductPrice,
  getProductPurchaseState,
  type Product,
} from '../data/catalog';
import {
  ProductCover,
  ProductPurchaseCta,
  ProductStatusBadge,
} from './ProductCard';

interface ProductDetailProps {
  product: Product | null;
  isAdminMode?: boolean;
  onClose: () => void;
}

export function ProductDetail({
  product,
  isAdminMode = false,
  onClose,
}: ProductDetailProps) {
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const formattedPrice = formatProductPrice(product.price, product.currency);
  const purchaseState = getProductPurchaseState(product);
  const includedPages = product.includedPages ?? [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-detail-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#1F2421]/60 p-4 backdrop-blur-xs sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-[#1F2421]/15 bg-[#FAF8F5] p-5 shadow-xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#1F2421]/15 bg-[#FAF8F5] text-[#1F2421] transition-colors hover:bg-[#EFECE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12 md:gap-8">
          <div className="group md:col-span-5">
            <ProductCover product={product} showCopyButton={isAdminMode} />
          </div>

          <div className="md:col-span-7 md:pr-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="tabular-nums text-[#B86B4B]">{formattedPrice}</span>
              <span aria-hidden="true" className="text-[#1F2421]/30">
                •
              </span>
              <span className="text-[#2D4F3E]">{product.category}</span>
              {product.format && (
                <>
                  <span aria-hidden="true" className="text-[#1F2421]/30">
                    •
                  </span>
                  <span className="text-[#1F2421]/65">{product.format}</span>
                </>
              )}
            </div>

            <div className="mt-2.5">
              <ProductStatusBadge product={product} />
            </div>

            <h2
              id="product-detail-title"
              className="mt-2.5 font-editorial text-2xl font-semibold leading-snug text-[#1F2421] sm:text-3xl"
            >
              {product.title}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#1F2421]/80 sm:text-base">
              {product.description}
            </p>

            {includedPages.length > 0 && (
              <div className="mt-5 rounded-xl border border-[#1F2421]/10 bg-[#EFECE6]/70 p-4">
                <p className="text-xs font-semibold tracking-[0.1em] text-[#1F2421]/70">
                  INCLUDED PAGES &amp; FILES
                </p>
                <ul className="mt-2.5 space-y-2 text-xs font-medium text-[#1F2421]/80 sm:text-sm">
                  {includedPages.map((page) => (
                    <li key={page} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2D4F3E]"
                        aria-hidden="true"
                      />
                      <span>{page}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <ProductPurchaseCta product={product} className="w-full sm:w-auto" />
            </div>

            {purchaseState.state === 'coming-soon' && (
              <p className="mt-2.5 text-xs text-[#1F2421]/65">
                This kit is currently in final preparation. Checkout will open once the final
                printable pack is published.
              </p>
            )}

            {purchaseState.state === 'incomplete' && (
              <p className="mt-2.5 text-xs text-amber-900">
                Product setup incomplete: add a valid Gumroad checkout URL in{' '}
                <code className="font-mono">src/data/catalog.ts</code> to enable purchase.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
