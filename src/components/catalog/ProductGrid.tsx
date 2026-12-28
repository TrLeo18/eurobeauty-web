import { SearchX } from 'lucide-react';
import type { Product } from '../../types/product';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  onResetFilters?: () => void;
}

export function ProductGrid({ products, onResetFilters }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="bg-white border border-[#EAE2D6] rounded-2xl px-6 py-14 text-center flex flex-col items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-[#FAF7F2] border border-[#EAE2D6] flex items-center justify-center text-[#C59B38]">
          <SearchX className="w-6 h-6" aria-hidden="true" />
        </div>
        <h3 className="font-editorial text-xl text-[#3B2314]">
          No encontramos productos con esos filtros
        </h3>
        <p className="text-sm text-[#6E584A] max-w-md">
          Intenta buscar por otra marca, ingrediente clave (como Q10, retinol o biotina) o vuelve a
          ver todas las categorías.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-2 rounded-full bg-[#3B2314] hover:bg-[#52321E] text-white px-5 py-2.5 text-xs font-semibold transition-colors cursor-pointer"
          >
            Ver todos los productos
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 lg:gap-7">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
