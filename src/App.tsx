/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PainPoints } from './components/PainPoints';
import { ProductDetail } from './components/ProductDetail';
import { ProductShowcase } from './components/ProductShowcase';
import { TransformationSection } from './components/TransformationSection';
import {
  DIGITAL_PRODUCTS,
  PHYSICAL_PICKS,
  type FilterCategory,
  type Product,
} from './data/catalog';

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
  category: FilterCategory;
  pickSlug: string | null;
  isAdmin: boolean;
  shouldAutoScroll: boolean;
} {
  if (typeof window === 'undefined') {
    return { category: 'all', pickSlug: null, isAdmin: false, shouldAutoScroll: false };
  }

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
    category: parsedCategory ?? 'all',
    pickSlug: hasMatchedPick ? rawPick : null,
    isAdmin,
    shouldAutoScroll: Boolean(parsedCategory || hasMatchedPick),
  };
}

export default function App() {
  const [initialState] = useState(getInitialUrlState);
  const [activeCategory, setActiveCategory] = useState<FilterCategory>(initialState.category);
  const [selectedPickSlug, setSelectedPickSlug] = useState<string | null>(
    initialState.pickSlug
  );
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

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

  const syncUrlParams = (category: FilterCategory, pickSlug: string | null) => {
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
    const nextUrl = query ? `${window.location.pathname}?${query}` : window.location.pathname;
    window.history.replaceState(null, '', nextUrl);
  };

  const handleSelectCategory = (category: FilterCategory, targetId?: string) => {
    setActiveCategory(category);
    syncUrlParams(category, selectedPickSlug);

    if (targetId) {
      requestAnimationFrame(() => {
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  };

  const handleClearPick = () => {
    setSelectedPickSlug(null);
    setActiveCategory('all');
    syncUrlParams('all', null);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F2421]">
      <Header onSelectCategory={handleSelectCategory} />
      <main>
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
      </main>

      {/* R — Reinforce & Mandatory FTC Disclosure */}
      <Footer onSelectCategory={handleSelectCategory} />

      <ProductDetail
        product={selectedProduct}
        isAdminMode={initialState.isAdmin}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
