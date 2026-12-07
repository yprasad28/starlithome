import { ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#1F2421] text-[#FAF8F5]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[#FAF8F5]/15 pb-10 sm:flex-row sm:items-center">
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

          <a
            href="https://pinterest.com/starlithome"
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FAF8F5] px-5 py-2.5 text-sm font-semibold text-[#1F2421] transition-colors duration-150 hover:bg-[#EFECE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F5]"
          >
            <span>Follow @starlithome on Pinterest for Daily Edits ↗</span>
            <ArrowUpRight className="sr-only" aria-hidden="true" />
          </a>
        </div>

        {/* Mandatory FTC Affiliate Disclosure */}
        <div className="mt-8 space-y-4">
          <p className="max-w-4xl text-xs leading-relaxed tracking-[0.01em] text-[#FAF8F5]/65 sm:text-[13px]">
            As an Amazon Associate I earn from qualifying purchases. Starlit Home may earn a commission when you purchase through eligible affiliate links, at no additional cost to you. Product prices, availability, shipping, and return terms are set by the retailer and may change. Digital products are sold separately through Gumroad.
          </p>
          <p className="text-xs text-[#FAF8F5]/45">
            © {new Date().getFullYear()} Starlit Home (@starlithome). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
