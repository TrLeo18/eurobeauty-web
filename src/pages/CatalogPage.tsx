import { useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CATEGORIES } from '../data/products';
import { useCatalog } from '../context/CatalogContext';
import type { CategoryId } from '../types/product';
import { CategoryFilter } from '../components/catalog/CategoryFilter';
import { StockToggle } from '../components/catalog/StockToggle';
import { ProductGrid } from '../components/catalog/ProductGrid';
import { analytics } from '../utils/analytics';

interface CatalogPageProps {
  searchQuery: string;
  onClearSearch: () => void;
}

const VALID_CATEGORY_IDS = new Set<string>(CATEGORIES.map((c) => c.id));

function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function CatalogPage({ searchQuery, onClearSearch }: CatalogPageProps) {
  const { products } = useCatalog();
  const [searchParams, setSearchParams] = useSearchParams();

  const rawCat = searchParams.get('categoria') ?? 'todos';
  const selectedCategory: CategoryId = VALID_CATEGORY_IDS.has(rawCat)
    ? (rawCat as CategoryId)
    : 'todos';
  const onlyAvailable = searchParams.get('disponibles') === '1';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [selectedCategory]);

  const categoryAndSearchProducts = useMemo(() => {
    const q = normalizeText(searchQuery.trim());
    return products.filter((product) => {
      if (selectedCategory !== 'todos' && product.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const searchable = normalizeText(
        [
          product.name,
          product.brand,
          product.categoryLabel,
          product.subtitle ?? '',
          product.origin ?? '',
          ...product.ingredients,
          ...(product.variants?.map((v) => `${v.name} ${v.subtitle}`) ?? []),
        ].join(' ')
      );
      return searchable.includes(q);
    });
  }, [products, selectedCategory, searchQuery]);

  const filteredProducts = useMemo(() => {
    if (!onlyAvailable) return categoryAndSearchProducts;
    return categoryAndSearchProducts.filter((p) => p.inStock);
  }, [categoryAndSearchProducts, onlyAvailable]);

  const availableInCurrentView = useMemo(
    () => categoryAndSearchProducts.filter((p) => p.inStock).length,
    [categoryAndSearchProducts]
  );

  useEffect(() => {
    const q = searchQuery.trim();
    if (q.length < 2) return;
    const timer = window.setTimeout(() => {
      analytics.trackSearchProduct(q, filteredProducts.length);
    }, 550);
    return () => window.clearTimeout(timer);
  }, [searchQuery, filteredProducts.length]);

  const handleSelectCategory = (catId: CategoryId) => {
    const next = new URLSearchParams(searchParams);
    if (catId === 'todos') next.delete('categoria');
    else next.set('categoria', catId);
    setSearchParams(next, { replace: true });

    const label = CATEGORIES.find((c) => c.id === catId)?.label ?? 'Todos';
    analytics.trackFilterCategory(label, onlyAvailable);
  };

  const handleToggleAvailable = (onlyAvail: boolean) => {
    const next = new URLSearchParams(searchParams);
    if (onlyAvail) next.set('disponibles', '1');
    else next.delete('disponibles');
    setSearchParams(next, { replace: true });

    const label = CATEGORIES.find((c) => c.id === selectedCategory)?.label ?? 'Todos';
    analytics.trackFilterCategory(label, onlyAvail);
  };

  const handleResetAll = () => {
    setSearchParams({}, { replace: true });
    onClearSearch();
  };

  const currentCatMeta = CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-9 pb-16 sm:pb-20">
      {/* Breadcrumb + Title + Availability Toggle */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5 sm:mb-6">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#C59B38]">
            <Link to="/" className="hover:text-[#3B2314] transition-colors">
              Inicio
            </Link>
            <span>/</span>
            <span>Catálogo 2027</span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-[2rem] font-semibold text-[#3B2314] mt-1">
            {selectedCategory === 'todos'
              ? 'Catálogo de Productos Europeos'
              : currentCatMeta?.label}
          </h1>
          {searchQuery.trim() && (
            <p className="text-xs sm:text-sm text-[#6E584A] mt-1">
              Resultados para{' '}
              <span className="font-semibold text-[#3B2314]">“{searchQuery.trim()}”</span> (
              {filteredProducts.length})
            </p>
          )}
        </div>

        <div className="flex items-center justify-between md:justify-end gap-3">
          <span className="text-xs text-[#9A8678] md:hidden">
            {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'producto' : 'productos'}
          </span>
          <StockToggle
            onlyAvailable={onlyAvailable}
            onChange={handleToggleAvailable}
            totalCount={categoryAndSearchProducts.length}
            availableCount={availableInCurrentView}
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mb-6 sm:mb-8">
        <CategoryFilter
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
        />
      </div>

      {/* Product Grid */}
      <ProductGrid products={filteredProducts} onResetFilters={handleResetAll} />
    </section>
  );
}
