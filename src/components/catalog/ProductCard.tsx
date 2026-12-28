import { Link } from 'react-router-dom';
import type { Product } from '../../types/product';
import { formatPrice } from '../../utils/whatsapp';
import { StockBadge } from '../ui/StockBadge';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      to={`/producto/${product.slug}`}
      className="group flex flex-col bg-white border border-[#EAE2D6] hover:border-[#C59B38] rounded-xl sm:rounded-2xl overflow-hidden shadow-[0_4px_16px_rgba(59,35,20,0.05)] hover:shadow-[0_12px_28px_rgba(59,35,20,0.09)] hover:-translate-y-1 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B38]"
    >
      {/* Pure White Clean Image Frame (1:1 uniform, object-contain, generous padding) */}
      <div className="relative aspect-square w-full bg-white p-4 sm:p-6 flex items-center justify-center overflow-hidden border-b border-[#EAE2D6]">
        {!product.inStock && (
          <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-10">
            <StockBadge inStock={false} size="sm" />
          </div>
        )}

        <img
          src={product.image}
          alt={`${product.brand} - ${product.name}`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain group-hover:scale-[1.04] transition-transform duration-300"
        />
      </div>

      {/* Minimalist Card Body: Brand, Name, Price in Soles */}
      <div className="flex flex-col flex-1 justify-between p-3.5 sm:p-4.5 gap-2.5">
        <div className="flex flex-col gap-1">
          <span className="text-[10.5px] sm:text-[11px] font-semibold tracking-[0.11em] uppercase text-[#C59B38] truncate">
            {product.brand}
          </span>
          <h3 className="font-sans text-[13px] sm:text-sm font-medium leading-snug text-[#3B2314] group-hover:text-[#A97F22] transition-colors line-clamp-2">
            {product.name}
          </h3>
        </div>

        <div className="flex items-baseline justify-between gap-2 pt-1">
          <span className="text-[15px] sm:text-base font-semibold text-[#3B2314]">
            {product.pricePrefix ? `${product.pricePrefix} ` : ''}
            S/ {formatPrice(product.price)}
            {product.priceSuffix ? (
              <span className="text-xs font-normal text-[#6E584A] ml-1">
                {product.priceSuffix}
              </span>
            ) : null}
          </span>
          <span className="text-[11px] text-[#9A8678] shrink-0">
            {product.content}
          </span>
        </div>
      </div>
    </Link>
  );
}
