interface StockBadgeProps {
  inStock: boolean;
  detailed?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

export function StockBadge({
  inStock,
  detailed = false,
  size = 'md',
  className = '',
}: StockBadgeProps) {
  const paddingClass = size === 'sm' ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1 text-xs';

  if (inStock) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full bg-[#EAF5EE] text-[#1E6F43] font-medium tracking-wide ${paddingClass} ${className}`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#1E6F43]" aria-hidden="true" />
        Disponible
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-[#FBF2E1] border border-[#DFC88E] text-[#8C631E] font-medium tracking-wide ${paddingClass} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#8C631E]" aria-hidden="true" />
      {detailed ? 'Agotado • Solo sobre pedido' : 'Solo sobre pedido'}
    </span>
  );
}
