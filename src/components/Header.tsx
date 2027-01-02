import { useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import type { AppRoute } from '../App';
import type { FilterCategory } from '../data/catalog';

interface HeaderProps {
  activePage: AppRoute['page'];
  onSelectCategory: (category: FilterCategory, targetId?: string) => void;
  onNavigate: (path: string, hashTargetId?: string) => void;
}

export function Header({ activePage, onSelectCategory, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (category: FilterCategory, targetId: string) => {
    setMobileMenuOpen(false);
    onSelectCategory(category, targetId);
  };

  const handleRouteClick = (path: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  const isGuidesActive = activePage === 'guides' || activePage === 'guide-article';

  return (
    <header className="sticky top-0 z-50 border-b border-[#1F2421]/10 bg-[#FAF8F5]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6 lg:gap-8 lg:px-8">
        {/* Left: Brand Logo Lockup */}
        <a
          href="/"
          onClick={handleRouteClick('/')}
          className="flex shrink-0 items-baseline gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D4F3E]"
          aria-label="Starlit Home — Curated Cozy Living"
        >
          <span className="font-editorial text-lg font-semibold tracking-[0.12em] text-[#1F2421] sm:text-xl">
            STARLIT HOME
          </span>
          <span className="hidden border-l border-[#1F2421]/20 pl-2.5 text-[10px] font-medium tracking-[0.16em] text-[#1F2421]/60 sm:inline-block">
            CURATED COZY LIVING
          </span>
        </a>

        {/* Right: Desktop Smooth-Scroll Links + Guides + Pill CTA */}
        <div className="flex shrink-0 items-center gap-5 lg:gap-7">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 md:flex"
          >
            <button
              type="button"
              onClick={() => handleNavClick('kitchen', 'picks')}
              className="cursor-pointer whitespace-nowrap text-sm font-medium text-[#1F2421]/75 underline-offset-4 transition-colors duration-150 hover:text-[#1F2421] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D4F3E]"
            >
              Small Kitchen
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('reset', 'picks')}
              className="cursor-pointer whitespace-nowrap text-sm font-medium text-[#1F2421]/75 underline-offset-4 transition-colors duration-150 hover:text-[#1F2421] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D4F3E]"
            >
              Home Reset
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('printables', 'printables')}
              className="cursor-pointer whitespace-nowrap text-sm font-medium text-[#1F2421]/75 underline-offset-4 transition-colors duration-150 hover:text-[#1F2421] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D4F3E]"
            >
              Printable Wall Art
            </button>
            <a
              href="/guides"
              onClick={handleRouteClick('/guides')}
              aria-current={isGuidesActive ? 'page' : undefined}
              className={`whitespace-nowrap text-sm font-medium underline-offset-4 transition-colors duration-150 hover:text-[#1F2421] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D4F3E] ${
                isGuidesActive ? 'font-semibold text-[#2D4F3E] underline' : 'text-[#1F2421]/75'
              }`}
            >
              Guides
            </a>
          </nav>

          <button
            type="button"
            onClick={() => handleNavClick('all', 'picks')}
            className="inline-flex min-h-[40px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#2D4F3E] px-4 py-2 text-xs font-semibold tracking-wide text-[#FAF8F5] transition-colors duration-150 hover:bg-[#233F31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E] sm:px-5 sm:text-sm"
          >
            Shop Picks
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-[#1F2421] transition-colors hover:bg-[#EFECE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E] md:hidden"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Compact Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#1F2421]/10 bg-[#FAF8F5] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleNavClick('kitchen', 'picks')}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-md px-3 text-left text-sm font-medium text-[#1F2421] hover:bg-[#EFECE6]"
            >
              <span>Small Kitchen</span>
              <span className="text-xs text-[#1F2421]/50">→</span>
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('reset', 'picks')}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-md px-3 text-left text-sm font-medium text-[#1F2421] hover:bg-[#EFECE6]"
            >
              <span>Home Reset</span>
              <span className="text-xs text-[#1F2421]/50">→</span>
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('printables', 'printables')}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-md px-3 text-left text-sm font-medium text-[#1F2421] hover:bg-[#EFECE6]"
            >
              <span>Printable Wall Art</span>
              <span className="text-xs text-[#1F2421]/50">→</span>
            </button>
            <a
              href="/guides"
              onClick={handleRouteClick('/guides')}
              className="flex min-h-[44px] w-full items-center justify-between rounded-md px-3 text-left text-sm font-medium text-[#1F2421] hover:bg-[#EFECE6]"
            >
              <span>Guides</span>
              <span className="text-xs text-[#1F2421]/50">→</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
