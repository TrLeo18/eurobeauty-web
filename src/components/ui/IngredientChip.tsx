interface IngredientChipProps {
  label: string;
}

export function IngredientChip({ label }: IngredientChipProps) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF7F2] border border-[#EAE2D6] px-3 py-1.5 text-xs font-medium text-[#3B2314]">
      <span className="w-1.5 h-1.5 rounded-full bg-[#C59B38] shrink-0" aria-hidden="true" />
      {label}
    </span>
  );
}
