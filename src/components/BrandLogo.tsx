import { useLanguage } from '../context/LanguageContext';

interface BrandLogoProps {
  inverted?: boolean;
}

export function BrandLogo({ inverted = false }: BrandLogoProps) {
  const { t } = useLanguage();

  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3 select-none">
      {/* Official Fast Auto Glass running-man logo */}
      <span
        className={`relative flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1 shadow-sm ${
          inverted ? 'ring-1 ring-white/25' : 'ring-1 ring-slate-200'
        }`}
      >
        <img
          src="/images/logo.png"
          alt="Fast Auto Glass Logo"
          className="h-full w-full object-contain"
        />
      </span>

      <span className="flex flex-col leading-none">
        <span className="flex items-baseline gap-1 whitespace-nowrap">
          <span
            className={`text-base sm:text-lg font-extrabold italic tracking-tight ${
              inverted ? 'text-red-400' : 'text-red-600'
            }`}
          >
            FAST
          </span>
          <span
            className={`text-base sm:text-lg font-extrabold tracking-tight ${
              inverted ? 'text-white' : 'text-slate-900'
            }`}
          >
            AUTO GLASS
          </span>
        </span>
        <span
          className={`mt-0.5 whitespace-nowrap text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.14em] ${
            inverted ? 'text-blue-200/90' : 'text-blue-700'
          }`}
        >
          {t.nav.mobileTagline}
        </span>
      </span>
    </span>
  );
}
