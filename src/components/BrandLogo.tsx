import { useLanguage } from '../context/LanguageContext';

interface BrandLogoProps {
  inverted?: boolean;
}

export function BrandLogo({ inverted = false }: BrandLogoProps) {
  const { t } = useLanguage();

  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5 select-none">
      {/* Windshield glass icon inspired by Fast Auto Glass vans */}
      <span
        className={`relative flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl shadow-sm ${
          inverted
            ? 'bg-gradient-to-br from-blue-500 to-blue-700 text-white ring-1 ring-white/20'
            : 'bg-gradient-to-br from-blue-600 to-blue-800 text-white ring-1 ring-blue-900/10'
        }`}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="h-5 w-5 sm:h-6 sm:w-6"
          aria-hidden="true"
        >
          {/* Windshield silhouette */}
          <path
            d="M5.5 22.5L9.2 9.8C9.7 8.1 11.2 7 13 7H19C20.8 7 22.3 8.1 22.8 9.8L26.5 22.5C26.9 23.8 25.9 25 24.6 25H7.4C6.1 25 5.1 23.8 5.5 22.5Z"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          {/* Crisp glass reflection streaks */}
          <path
            d="M11.5 19.5L15.5 11.5"
            stroke="#93C5FD"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M16.5 19.5L18.8 14.8"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white" />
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
