interface StockToggleProps {
  onlyAvailable: boolean;
  onChange: (onlyAvailable: boolean) => void;
  totalCount: number;
  availableCount: number;
}

export function StockToggle({
  onlyAvailable,
  onChange,
  totalCount,
  availableCount,
}: StockToggleProps) {
  return (
    <div
      className="inline-flex items-center p-1 rounded-full bg-white border border-[#EAE2D6] shrink-0"
      role="group"
      aria-label="Filtrar por disponibilidad"
    >
      <button
        type="button"
        onClick={() => onChange(false)}
        className={`rounded-full px-3 sm:px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
          !onlyAvailable
            ? 'bg-[#F4ECD8] text-[#3B2314] font-semibold'
            : 'text-[#9A8678] hover:text-[#3B2314]'
        }`}
      >
        Todos ({totalCount})
      </button>
      <button
        type="button"
        onClick={() => onChange(true)}
        className={`rounded-full px-3 sm:px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
          onlyAvailable
            ? 'bg-[#F4ECD8] text-[#3B2314] font-semibold'
            : 'text-[#9A8678] hover:text-[#3B2314]'
        }`}
      >
        Solo disponibles ({availableCount})
      </button>
    </div>
  );
}
