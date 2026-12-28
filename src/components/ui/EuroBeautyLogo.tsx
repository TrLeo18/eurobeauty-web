interface EuroBeautyLogoProps {
  variant?: 'header' | 'hero' | 'footer';
  className?: string;
}

export function BotanicalCrown({ className = 'w-9 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 34C32 23 26 11 32 2C38 11 32 23 32 34Z"
        stroke="#C59B38"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30 32C22 28 11 23 7 13C17 12 25 18 30 32Z"
        stroke="#C59B38"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M34 32C42 28 53 23 57 13C47 12 39 18 34 32Z"
        stroke="#C59B38"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function EuroBeautyLogo({ variant = 'header', className = '' }: EuroBeautyLogoProps) {
  if (variant === 'hero') {
    return (
      <div className={`inline-flex flex-col items-center lg:items-start select-none ${className}`}>
        <BotanicalCrown className="w-14 h-8 sm:w-16 sm:h-9 mb-1" />
        <div className="font-editorial text-[2.75rem] sm:text-[3.75rem] leading-[1.06] tracking-[-0.02em] font-semibold">
          <span className="text-[#3B2314]">Euro</span>
          <span className="text-[#C59B38]">Beauty</span>
        </div>
        <svg
          viewBox="0 0 220 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-44 sm:w-56 h-3 mt-0.5"
          aria-hidden="true"
        >
          <path
            d="M4 10.5C64 1.5 148 1.5 216 8"
            stroke="#C59B38"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
        <p className="font-editorial italic text-base sm:text-xl text-[#6E584A] mt-1 tracking-wide">
          — Productos Europeos para ti —
        </p>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <BotanicalCrown className="w-8 h-[19px] sm:w-9 sm:h-[21px] shrink-0" />
      <div className="flex flex-col">
        <span className="font-editorial text-[1.35rem] sm:text-[1.45rem] leading-[1.08] font-semibold tracking-[-0.01em]">
          <span className="text-[#3B2314]">Euro</span>
          <span className="text-[#C59B38]">Beauty</span>
        </span>
        <svg
          viewBox="0 0 140 10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[104px] sm:w-[114px] h-[6px]"
          aria-hidden="true"
        >
          <path
            d="M4 8.5C38 1.5 92 1.5 136 6.5"
            stroke="#C59B38"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
        <span className="font-editorial italic text-[10px] sm:text-[10.5px] leading-tight text-[#6E584A] tracking-[0.02em]">
          Productos Europeos para ti
        </span>
      </div>
    </div>
  );
}
