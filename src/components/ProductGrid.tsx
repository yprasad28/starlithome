import { useMemo, useState } from 'react';
import type { Product } from '../data/catalog';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  isAdminMode?: boolean;
  onSelectProduct: (product: Product) => void;
  showCategoryFilter?: boolean;
}

export function ProductGrid({
  products,
  isAdminMode = false,
  onSelectProduct,
  showCategoryFilter = true,
}: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((product) => product.category)));
    return ['All', ...unique];
  }, [products]);

  const activeCategory = categories.includes(selectedCategory) ? selectedCategory : 'All';

  const visibleProducts = useMemo(() => {
    if (activeCategory === 'All') return products;
    return products.filter((product) => product.category === activeCategory);
  }, [activeCategory, products]);

  if (products.length === 0) {
    return null;
  }

  return (
    <div>
      {showCategoryFilter && categories.length > 2 && (
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter digital products by category"
            className="flex flex-wrap items-center gap-2"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === 'All'
                  ? products.length
                  : products.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E] ${
                    isActive
                      ? 'border-[#2D4F3E] bg-[#2D4F3E] text-[#FAF8F5]'
                      : 'border-[#1F2421]/15 bg-[#EFECE6]/70 text-[#1F2421]/75 hover:border-[#1F2421]/30 hover:text-[#1F2421]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[11px] tabular-nums ${
                      isActive ? 'text-[#FAF8F5]/80' : 'text-[#1F2421]/50'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="shrink-0 text-xs font-medium tabular-nums text-[#1F2421]/55">
            Showing {visibleProducts.length} of {products.length} digital{' '}
            {products.length === 1 ? 'item' : 'items'}
          </span>
        </div>
      )}

      <div className="mt-7 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {visibleProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isAdminMode={isAdminMode}
            onSelectProduct={onSelectProduct}
          />
        ))}
      </div>
    </div>
  );
}
