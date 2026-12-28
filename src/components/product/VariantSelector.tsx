import type { ProductVariant } from '../../types/product';

interface VariantSelectorProps {
  variants: ProductVariant[];
  selectedVariantId: string;
  onSelect: (variant: ProductVariant) => void;
}

export function VariantSelector({
  variants,
  selectedVariantId,
  onSelect,
}: VariantSelectorProps) {
  return (
    <div className="flex flex-col gap-2.5">
      <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#9A8678]">
        Selecciona una variante
      </span>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {variants.map((variant) => {
          const isSelected = variant.id === selectedVariantId;
          return (
            <button
              key={variant.id}
              type="button"
              onClick={() => onSelect(variant)}
              aria-pressed={isSelected}
              className={`text-left rounded-xl px-4 py-3 border transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'bg-[#FAF7F2] border-[#C59B38] ring-1 ring-[#C59B38]/40'
                  : 'bg-white border-[#EAE2D6] hover:border-[#DFC88E]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[#3B2314]">
                  {variant.name}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 text-[11px] font-medium shrink-0 ${
                    variant.inStock ? 'text-[#1E6F43]' : 'text-[#8C631E]'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      variant.inStock ? 'bg-[#1E6F43]' : 'bg-[#8C631E]'
                    }`}
                  />
                  {variant.inStock ? 'Disponible' : 'Sobre pedido'}
                </span>
              </div>
              <p className="text-xs text-[#6E584A] mt-0.5">{variant.subtitle}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
