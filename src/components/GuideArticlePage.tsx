import type { MouseEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  ExternalLink,
  Info,
  Sparkles,
} from 'lucide-react';
import {
  PHYSICAL_PICKS,
  PRODUCTS,
  formatProductPrice,
  getProductPurchaseState,
  type Product,
} from '../data/catalog';
import { GUIDE_ARTICLES, getGuideBySlug } from '../data/guides';
import { SITE_CONFIG } from '../data/site';

interface GuideArticlePageProps {
  slug: string;
  onNavigate: (path: string) => void;
  onSelectProduct: (product: Product) => void;
}

export function GuideArticlePage({
  slug,
  onNavigate,
  onSelectProduct,
}: GuideArticlePageProps) {
  const article = getGuideBySlug(slug);

  const handleLink = (path: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  if (!article) {
    return (
      <div className="bg-[#FAF8F5] py-20 text-center text-[#1F2421]">
        <div className="mx-auto max-w-xl px-4">
          <h1 className="font-editorial text-3xl font-semibold">Guide Not Found</h1>
          <p className="mt-3 text-sm text-[#1F2421]/75">
            The requested guide could not be located. Browse our full collection of home reset and
            framing guides below.
          </p>
          <a
            href="/guides"
            onClick={handleLink('/guides')}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2D4F3E] px-5 py-2.5 text-sm font-semibold text-[#FAF8F5]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>View All Guides</span>
          </a>
        </div>
      </div>
    );
  }

  const currentIndex = GUIDE_ARTICLES.findIndex((item) => item.slug === article.slug);
  const prevArticle = currentIndex > 0 ? GUIDE_ARTICLES[currentIndex - 1] : null;
  const nextArticle =
    currentIndex >= 0 && currentIndex < GUIDE_ARTICLES.length - 1
      ? GUIDE_ARTICLES[currentIndex + 1]
      : null;

  const relatedAmazonPicks = article.relatedAmazonSlugs
    .map((pickSlug) => PHYSICAL_PICKS.find((p) => p.slug === pickSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const relatedDigitalProducts = article.relatedDigitalIds
    .map((productId) => PRODUCTS.find((p) => p.id === productId))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <article className="bg-[#FAF8F5] text-[#1F2421]">
      {/* Header Banner */}
      <header className="border-b border-[#1F2421]/10 bg-[#EFECE6]/60 py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <a
            href="/guides"
            onClick={handleLink('/guides')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#2D4F3E] transition-colors hover:text-[#233F31] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D4F3E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Home &amp; Framing Guides</span>
          </a>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold">
            <span className="rounded-full border border-[#B86B4B]/30 bg-[#FAF8F5] px-3 py-1 text-[#B86B4B]">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[#1F2421]/65">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{article.readTime}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-[#1F2421]/65">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{article.publishedDate}</span>
            </span>
          </div>

          <h1 className="mt-4 font-editorial text-3xl font-semibold leading-tight tracking-tight text-[#1F2421] sm:text-5xl">
            {article.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#1F2421]/75 sm:text-lg">
            {article.subtitle}
          </p>
        </div>
      </header>

      {/* Main Article Body */}
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="overflow-hidden rounded-xl border border-[#1F2421]/10 bg-[#EFECE6]">
          <img
            src={article.coverImage}
            alt={article.coverAlt}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        {/* Compliance Note Above Content */}
        {relatedAmazonPicks.length > 0 && (
          <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-[#1F2421]/10 bg-[#EFECE6]/75 px-4 py-3 text-xs leading-relaxed text-[#1F2421]/80">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2D4F3E]" aria-hidden="true" />
            <p>
              <strong>Disclosure:</strong> {SITE_CONFIG.amazonDisclosureExact} Third-party product
              links at the end of this guide are marked <strong>(paid link)</strong>.
            </p>
          </div>
        )}

        {/* Guide Sections */}
        <div className="mt-8 space-y-9">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-editorial text-2xl font-semibold text-[#1F2421] sm:text-3xl">
                {section.heading}
              </h2>

              {section.paragraphs.map((paragraph, index) => (
                <p
                  key={`${section.heading}-p-${index}`}
                  className="text-sm leading-relaxed text-[#1F2421]/80 sm:text-base sm:leading-7"
                >
                  {paragraph}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2.5 rounded-xl border border-[#1F2421]/10 bg-[#EFECE6]/55 p-5">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1F2421]/85"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[#2D4F3E]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.tip && (
                <aside className="rounded-xl border-l-4 border-[#2D4F3E] bg-[#EFECE6]/80 px-5 py-4 text-sm leading-relaxed text-[#1F2421]/85">
                  <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#2D4F3E] uppercase">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Starlit Home Tip</span>
                  </div>
                  <p className="mt-1.5">{section.tip}</p>
                </aside>
              )}
            </section>
          ))}
        </div>

        {/* Related Curated Amazon Picks */}
        {relatedAmazonPicks.length > 0 && (
          <section className="mt-14 border-t border-[#1F2421]/10 pt-10">
            <h2 className="font-editorial text-2xl font-semibold text-[#1F2421] sm:text-3xl">
              Featured Organizers &amp; Accents From This Guide
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#1F2421]/70 sm:text-sm">
              {SITE_CONFIG.amazonDisclosureExact}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {relatedAmazonPicks.map((pick) => (
                <div
                  key={pick.id}
                  className="flex flex-col justify-between rounded-xl border border-[#1F2421]/10 bg-[#EFECE6]/70 p-5"
                >
                  <div className="flex items-start gap-4">
                    <img
                      src={pick.image}
                      alt={pick.imageAlt}
                      className="h-20 w-20 shrink-0 rounded-lg border border-[#1F2421]/10 object-cover"
                    />
                    <div>
                      <span className="text-[11px] font-semibold tracking-wide text-[#2D4F3E] uppercase">
                        {pick.categoryLabel}
                      </span>
                      <h3 className="mt-0.5 font-editorial text-lg font-semibold leading-snug text-[#1F2421]">
                        {pick.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#1F2421]/75">
                        {pick.benefit}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4">
                    <a
                      href={pick.affiliateUrl}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      aria-label={`View ${pick.title} on Amazon (paid link, opens in a new tab)`}
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg bg-[#2D4F3E] px-4 py-2 text-xs font-semibold text-[#FAF8F5] transition-colors hover:bg-[#233F31] sm:text-sm"
                    >
                      <span>View on Amazon →</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <p className="mt-1.5 text-center text-[11px] font-medium text-[#1F2421]/60">
                      (paid link)
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Printable Kits & Art */}
        {relatedDigitalProducts.length > 0 && (
          <section className="mt-12 border-t border-[#1F2421]/10 pt-10">
            <h2 className="font-editorial text-2xl font-semibold text-[#1F2421] sm:text-3xl">
              Original Starlit Home Printable Kits &amp; Art Mentioned
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#1F2421]/70 sm:text-sm">
              Instant 300 DPI digital downloads created by Starlit Home and delivered via Gumroad.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {relatedDigitalProducts.map((product) => {
                const linkState = getProductPurchaseState(product);
                return (
                  <div
                    key={product.id}
                    className="flex flex-col justify-between rounded-xl border border-[#1F2421]/10 bg-[#FAF8F5] p-5"
                  >
                    <div className="flex items-start gap-4">
                      <img
                        src={product.image}
                        alt={product.imageAlt ?? product.title}
                        className="h-24 w-16 shrink-0 rounded-md border border-[#1F2421]/10 object-cover"
                      />
                      <div>
                        <span className="text-[11px] font-semibold text-[#B86B4B]">
                          {formatProductPrice(product.price, product.currency)} · {product.category}
                        </span>
                        <h3 className="mt-0.5 font-editorial text-lg font-semibold leading-snug text-[#1F2421]">
                          {product.title}
                        </h3>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {linkState.state === 'available' && (
                        <a
                          href={linkState.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#2D4F3E] px-3.5 py-2 text-xs font-semibold text-[#FAF8F5] transition-colors hover:bg-[#233F31]"
                        >
                          <span>Get Instant Access →</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-lg border border-[#1F2421]/20 px-3.5 py-2 text-xs font-semibold text-[#1F2421] transition-colors hover:bg-[#EFECE6]"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Guide navigation"
          className="mt-14 grid grid-cols-1 gap-4 border-t border-[#1F2421]/10 pt-8 sm:grid-cols-2"
        >
          {prevArticle ? (
            <a
              href={`/guides/${prevArticle.slug}`}
              onClick={handleLink(`/guides/${prevArticle.slug}`)}
              className="group rounded-xl border border-[#1F2421]/10 bg-[#EFECE6]/55 p-4 transition-colors hover:border-[#2D4F3E]"
            >
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2D4F3E]">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous Guide
              </span>
              <p className="mt-1 font-editorial text-lg font-semibold text-[#1F2421] group-hover:text-[#2D4F3E]">
                {prevArticle.title}
              </p>
            </a>
          ) : (
            <div />
          )}

          {nextArticle && (
            <a
              href={`/guides/${nextArticle.slug}`}
              onClick={handleLink(`/guides/${nextArticle.slug}`)}
              className="group rounded-xl border border-[#1F2421]/10 bg-[#EFECE6]/55 p-4 text-left transition-colors hover:border-[#2D4F3E] sm:text-right"
            >
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2D4F3E] sm:justify-end">
                Next Guide
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <p className="mt-1 font-editorial text-lg font-semibold text-[#1F2421] group-hover:text-[#2D4F3E]">
                {nextArticle.title}
              </p>
            </a>
          )}
        </nav>
      </div>
    </article>
  );
}
