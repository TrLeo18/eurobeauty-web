import { CATEGORIES } from '../../data/products';
import type { CategoryId } from '../../types/product';

interface CategoryFilterProps {
  selectedCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
}

export function CategoryFilter({
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <div
      className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto lg:flex-wrap no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0"
      role="tablist"
      aria-label="Filtrar por categoría"
    >
      {CATEGORIES.map((category) => {
        const isActive = selectedCategory === category.id;
        return (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectCategory(category.id)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-[13px] font-medium transition-all duration-200 cursor-pointer ${
              isActive
                ? 'bg-[#3B2314] text-white shadow-xs'
                : 'bg-white text-[#6E584A] border border-[#EAE2D6] hover:border-[#C59B38] hover:text-[#3B2314]'
            }`}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
}
