import { useState, type MouseEvent } from 'react';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { GUIDE_ARTICLES, type GuideCategory } from '../data/guides';
import { SITE_CONFIG } from '../data/site';
import { PageHeaderBanner } from './PageHeaderBanner';

interface GuidesIndexPageProps {
  onNavigate: (path: string) => void;
}

const GUIDE_CATEGORIES: ('All' | GuideCategory)[] = [
  'All',
  'Kitchen Reset',
  'Lighting & Ambience',
  'Gallery Walls',
  'Nursery & Kids',
  'Home Reset',
];

export function GuidesIndexPage({ onNavigate }: GuidesIndexPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GuideCategory>('All');

  const filteredArticles =
    selectedCategory === 'All'
      ? GUIDE_ARTICLES
      : GUIDE_ARTICLES.filter((article) => article.category === selectedCategory);

  const handleArticleClick = (slug: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(`/guides/${slug}`);
  };

  return (
    <div className="bg-[#FAF8F5] text-[#1F2421]">
      <PageHeaderBanner
        eyebrow="Starlit Home Journal &amp; Guides"
        title="Practical Home Reset &amp; Framing Guides"
        subtitle="Step-by-step checklists, rental-friendly storage layouts, and gallery wall sizing formulas designed for compact apartments and cozy family homes."
        onNavigate={onNavigate}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter + Disclosure Note */}
          <div className="flex flex-col gap-5 border-b border-[#1F2421]/10 pb-8 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter guides by topic"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#1F2421]/10 bg-[#EFECE6] p-1.5"
            >
              {GUIDE_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                const count =
                  category === 'All'
                    ? GUIDE_ARTICLES.length
                    : GUIDE_ARTICLES.filter((a) => a.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      isActive
                        ? 'bg-[#2D4F3E] text-[#FAF8F5] shadow-sm'
                        : 'text-[#1F2421]/75 hover:bg-[#FAF8F5]/70 hover:text-[#1F2421]'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`text-[11px] tabular-nums ${
                        isActive ? 'text-[#FAF8F5]/80' : 'text-[#1F2421]/45'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-medium text-[#1F2421]/65 tabular-nums">
              Showing {filteredArticles.length} of {GUIDE_ARTICLES.length} original guides
            </p>
          </div>

          <p className="mt-5 text-xs leading-relaxed text-[#1F2421]/70">
            <strong>Affiliate Disclosure:</strong> {SITE_CONFIG.amazonDisclosureInline}
          </p>

          {/* Guides Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#1F2421]/10 bg-[#EFECE6]/75 p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#1F2421]/20 sm:p-6"
              >
                <a
                  href={`/guides/${article.slug}`}
                  onClick={handleArticleClick(article.slug)}
                  className="block aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#1F2421]/10 bg-[#E8E3D9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E]"
                >
                  <img
                    src={article.coverImage}
                    alt={article.coverAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </a>

                <div className="mt-5 flex flex-1 flex-col">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold tracking-wide text-[#2D4F3E]">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#1F2421]/60">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{article.readTime}</span>
                    </span>
                  </div>

                  <h2 className="mt-2.5 font-editorial text-xl font-semibold leading-snug text-[#1F2421]">
                    <a
                      href={`/guides/${article.slug}`}
                      onClick={handleArticleClick(article.slug)}
                      className="transition-colors hover:text-[#2D4F3E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E]"
                    >
                      {article.title}
                    </a>
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#1F2421]/75">
                    {article.excerpt}
                  </p>

                  <div className="mt-auto pt-5">
                    <a
                      href={`/guides/${article.slug}`}
                      onClick={handleArticleClick(article.slug)}
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-[#1F2421]/15 bg-[#FAF8F5] px-4 py-2 text-sm font-semibold text-[#1F2421] transition-colors hover:border-[#2D4F3E] hover:bg-[#2D4F3E] hover:text-[#FAF8F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E]"
                    >
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      <span>Read Guide</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
