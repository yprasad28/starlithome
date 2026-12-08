import { ArrowUpRight } from 'lucide-react';
import type { FilterCategory } from '../data/catalog';

interface FooterProps {
  onSelectCategory: (category: FilterCategory, targetId?: string) => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  return (
    <footer className="bg-[#1F2421] text-[#FAF8F5]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[#FAF8F5]/15 pb-10 lg:flex-row lg:items-center">
          <div>
            <p className="font-editorial text-xl font-semibold tracking-[0.1em] text-[#FAF8F5] sm:text-2xl">
              STARLIT HOME{' '}
              <span className="font-sans text-xs font-normal tracking-[0.14em] text-[#FAF8F5]/70 sm:text-sm">
                • Curated Cozy Living
              </span>
            </p>
            <p className="mt-2 text-sm tracking-[0.01em] text-[#FAF8F5]/70">
              Daily neutral home styling, small kitchen resets, and instant printable art.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#FAF8F5]/75 sm:text-sm">
              <button
                type="button"
                onClick={() => onSelectCategory('all', 'picks')}
                className="cursor-pointer whitespace-nowrap transition-colors hover:text-[#FAF8F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F5]"
              >
                All Picks
              </button>
              <button
                type="button"
                onClick={() => onSelectCategory('kitchen', 'picks')}
                className="cursor-pointer whitespace-nowrap transition-colors hover:text-[#FAF8F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F5]"
              >
                Small Kitchen
              </button>
              <button
                type="button"
                onClick={() => onSelectCategory('reset', 'picks')}
                className="cursor-pointer whitespace-nowrap transition-colors hover:text-[#FAF8F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F5]"
              >
                Home Reset
              </button>
              <button
                type="button"
                onClick={() => onSelectCategory('printables', 'printables')}
                className="cursor-pointer whitespace-nowrap transition-colors hover:text-[#FAF8F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F5]"
              >
                Printables
              </button>
              <a
                href="#faq"
                className="whitespace-nowrap transition-colors hover:text-[#FAF8F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F5]"
              >
                FAQ
              </a>
            </nav>

            <a
              href="https://www.pinterest.com/starlithomehaven/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#FAF8F5] px-5 py-2.5 text-sm font-semibold text-[#1F2421] transition-colors duration-150 hover:bg-[#EFECE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F5]"
            >
              <span>Follow @starlithome on Pinterest</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Mandatory FTC Affiliate Disclosure */}
        <div className="mt-8 space-y-4">
          <p className="max-w-4xl text-xs leading-relaxed tracking-[0.01em] text-[#FAF8F5]/70 sm:text-[13px]">
            Affiliate Disclosure: Starlit Home participates in the Amazon Services LLC Associates
            Program. When you shop third-party products through our curated links, we may earn a
            small commission at zero extra cost to you. All printable wall art and organization
            blueprints are original digital designs created by Starlit Home.
          </p>
          <p className="text-xs text-[#FAF8F5]/50">
            © {new Date().getFullYear()} Starlit Home (@starlithome). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
