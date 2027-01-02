/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { GuideArticlePage } from './components/GuideArticlePage';
import { GuidesIndexPage } from './components/GuidesIndexPage';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PainPoints } from './components/PainPoints';
import { PrivacyPage } from './components/PrivacyPage';
import { ProductDetail } from './components/ProductDetail';
import { ProductShowcase } from './components/ProductShowcase';
import { TransformationSection } from './components/TransformationSection';
import {
  DIGITAL_PRODUCTS,
  PHYSICAL_PICKS,
  type FilterCategory,
  type Product,
} from './data/catalog';
import { getGuideBySlug } from './data/guides';

export type AppRoute =
  | { page: 'home' }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'privacy' }
  | { page: 'guides' }
  | { page: 'guide-article'; slug: string };

const DEFAULT_TITLE = 'Starlit Home — Curated Cozy Living, Small Kitchen Hacks & Printable Art';

function parseRouteFromPathname(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  if (normalized === '/about') return { page: 'about' };
  if (normalized === '/contact') return { page: 'contact' };
  if (normalized === '/privacy') return { page: 'privacy' };
  if (normalized === '/guides') return { page: 'guides' };
  if (normalized.startsWith('/guides/')) {
    const slug = normalized.slice('/guides/'.length).trim();
    if (slug) return { page: 'guide-article', slug };
    return { page: 'guides' };
  }
  return { page: 'home' };
}

function getTitleForRoute(route: AppRoute): string {
  switch (route.page) {
    case 'about':
      return 'About Starlit Home — Curated Cozy Living & Organization';
    case 'contact':
      return 'Contact Starlit Home — Support & Inquiries';
    case 'privacy':
      return 'Privacy Policy — Starlit Home';
    case 'guides':
      return 'Home Reset & Framing Guides — Starlit Home';
    case 'guide-article': {
      const guide = getGuideBySlug(route.slug);
      return guide ? `${guide.title} — Starlit Home` : 'Guide Not Found — Starlit Home';
    }
    default:
      return DEFAULT_TITLE;
  }
}

function normalizeCategoryParam(raw: string | null): FilterCategory | null {
  if (!raw) return null;
  const value = raw.trim().toLowerCase();
  if (value === 'all' || value === 'all-picks') return 'all';
  if (value === 'kitchen' || value === 'small-kitchen') return 'kitchen';
  if (value === 'reset' || value === 'home-reset') return 'reset';
  if (value === 'printables' || value === 'printable-wall-art' || value === 'art') {
    return 'printables';
  }
  return null;
}

function getInitialUrlState(): {
  route: AppRoute;
  category: FilterCategory;
  pickSlug: string | null;
  isAdmin: boolean;
  shouldAutoScroll: boolean;
} {
  if (typeof window === 'undefined') {
    return {
      route: { page: 'home' },
      category: 'all',
      pickSlug: null,
      isAdmin: false,
      shouldAutoScroll: false,
    };
  }

  const route = parseRouteFromPathname(window.location.pathname);
  const params = new URLSearchParams(window.location.search);
  const parsedCategory = normalizeCategoryParam(params.get('cat'));
  const rawPick = params.get('pick')?.trim().toLowerCase() ?? null;
  const isAdmin = params.get('admin') === '1';

  const hasMatchedPick = rawPick
    ? PHYSICAL_PICKS.some(
        (p) => p.slug.toLowerCase() === rawPick || p.id.toLowerCase() === rawPick
      ) ||
      DIGITAL_PRODUCTS.some(
        (d) => d.slug.toLowerCase() === rawPick || d.id.toLowerCase() === rawPick
      )
    : false;

  return {
    route,
    category: parsedCategory ?? 'all',
    pickSlug: hasMatchedPick ? rawPick : null,
    isAdmin,
    shouldAutoScroll: route.page === 'home' && Boolean(parsedCategory || hasMatchedPick),
  };
}

export default function App() {
  const [initialState] = useState(getInitialUrlState);
  const [route, setRoute] = useState<AppRoute>(initialState.route);
  const [activeCategory, setActiveCategory] = useState<FilterCategory>(initialState.category);
  const [selectedPickSlug, setSelectedPickSlug] = useState<string | null>(
    initialState.pickSlug
  );
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    document.title = getTitleForRoute(route);
  }, [route]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRouteFromPathname(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (!initialState.shouldAutoScroll) return;

    const timer = window.setTimeout(() => {
      const target = document.getElementById('picks');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);

    return () => window.clearTimeout(timer);
  }, [initialState.shouldAutoScroll]);

  const syncHomeUrlParams = (category: FilterCategory, pickSlug: string | null) => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);

    if (category === 'all') {
      params.delete('cat');
    } else {
      params.set('cat', category);
    }

    if (pickSlug) {
      params.set('pick', pickSlug);
    } else {
      params.delete('pick');
    }

    const query = params.toString();
    const nextUrl = query ? `/?${query}` : '/';
    window.history.replaceState(null, '', nextUrl);
  };

  const navigateTo = useCallback((targetPath: string, hashTargetId?: string) => {
    if (typeof window === 'undefined') return;

    const normalizedPath = targetPath.startsWith('/') ? targetPath : `/${targetPath}`;
    const nextRoute = parseRouteFromPathname(normalizedPath);

    if (window.location.pathname !== normalizedPath) {
      window.history.pushState(null, '', normalizedPath);
    }
    setRoute(nextRoute);

    requestAnimationFrame(() => {
      if (hashTargetId) {
        const targetElement = document.getElementById(hashTargetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, []);

  const handleSelectCategory = (category: FilterCategory, targetId?: string) => {
    const wasOffHome = route.page !== 'home';
    setActiveCategory(category);

    if (wasOffHome) {
      setRoute({ page: 'home' });
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams();
        if (category !== 'all') params.set('cat', category);
        if (selectedPickSlug) params.set('pick', selectedPickSlug);
        const query = params.toString();
        window.history.pushState(null, '', query ? `/?${query}` : '/');
      }
    } else {
      syncHomeUrlParams(category, selectedPickSlug);
    }

    if (targetId) {
      window.setTimeout(() => {
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, wasOffHome ? 60 : 0);
    }
  };

  const handleClearPick = () => {
    setSelectedPickSlug(null);
    setActiveCategory('all');
    syncHomeUrlParams('all', null);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F2421]">
      <Header
        activePage={route.page}
        onSelectCategory={handleSelectCategory}
        onNavigate={navigateTo}
      />

      <main>
        {route.page === 'home' && (
          <>
            {/* C — Clarify Why They Are Here */}
            <Hero onSelectCategory={handleSelectCategory} />

            {/* L — Label the Problem */}
            <PainPoints />

            {/* O — Overview the Solution */}
            <ProductShowcase
              activeCategory={activeCategory}
              selectedPickSlug={selectedPickSlug}
              isAdminMode={initialState.isAdmin}
              onCategoryChange={(cat) => handleSelectCategory(cat)}
              onClearPick={handleClearPick}
              onSelectProduct={setSelectedProduct}
            />

            {/* S — Sell the Vacation */}
            <TransformationSection
              onSelectCategory={handleSelectCategory}
              onSelectProduct={setSelectedProduct}
            />

            {/* E — Explain Away Concerns */}
            <FaqSection />
          </>
        )}

        {route.page === 'about' && <AboutPage onNavigate={navigateTo} />}
        {route.page === 'contact' && <ContactPage onNavigate={navigateTo} />}
        {route.page === 'privacy' && <PrivacyPage onNavigate={navigateTo} />}
        {route.page === 'guides' && <GuidesIndexPage onNavigate={navigateTo} />}
        {route.page === 'guide-article' && (
          <GuideArticlePage
            slug={route.slug}
            onNavigate={navigateTo}
            onSelectProduct={setSelectedProduct}
          />
        )}
      </main>

      {/* R — Reinforce & Mandatory FTC Disclosure */}
      <Footer onSelectCategory={handleSelectCategory} onNavigate={navigateTo} />

      <ProductDetail
        product={selectedProduct}
        isAdminMode={initialState.isAdmin}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
