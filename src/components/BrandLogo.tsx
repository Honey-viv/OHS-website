import { useLanguage } from '../i18n/LanguageContext';
import {
  formatLocalDateLine,
  formatLocalDayLine,
  getClockHandAngles,
} from '../utils/liveClock';
import type { ThemeMode } from '../utils/theme';

interface BrandLogoProps {
  theme?: ThemeMode;
  compact?: boolean;
  size?: 'compact' | 'default' | 'hero';
  liveClock?: boolean;
  showWordmark?: boolean;
}

// Fixed V-shaped hand angles (~10:08) matching the classic static OHS brand mark
const STATIC_HOUR_DEG = -52;
const STATIC_MINUTE_DEG = 50;

export function BrandLogo({
  compact = false,
  size,
  liveClock = false,
  showWordmark = true,
}: BrandLogoProps) {
  const { language, t } = useLanguage();
  const resolvedSize = size ?? (compact ? 'compact' : 'default');
  const now = new Date();
  const initialDate = formatLocalDateLine(now, language);
  const initialDay = formatLocalDayLine(now, language);
  const { hourDeg, minuteDeg } = liveClock
    ? getClockHandAngles(now)
    : { hourDeg: STATIC_HOUR_DEG, minuteDeg: STATIC_MINUTE_DEG };

  const clockSizeClass =
    resolvedSize === 'hero'
      ? 'h-[88px] w-[88px] sm:h-[96px] sm:w-[96px]'
      : resolvedSize === 'compact'
        ? 'h-10 w-10 sm:h-11 sm:w-11'
        : 'h-14 w-14 sm:h-16 sm:w-16';

  const hsTextClass =
    resolvedSize === 'hero'
      ? 'text-[4.6rem] sm:text-[5rem] leading-none'
      : resolvedSize === 'compact'
        ? 'text-[2.15rem] sm:text-[2.35rem] leading-none'
        : 'text-[3rem] sm:text-[3.4rem] leading-none';

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      {/* Cohesive OHS Emblem: Circular Clock + tight uppercase "HS" vertically centered, with optional centered under-logo live date/day in navbar */}
      <span
        className={`inline-flex flex-col items-center shrink-0 ${
          liveClock ? 'px-1.5' : ''
        }`}
        data-testid={liveClock ? 'ohs-live-logo-lockup' : 'ohs-static-logo-lockup'}
      >
        <span
          className="inline-flex items-center gap-0.5 shrink-0"
          data-testid="ohs-mark-row"
        >
          <svg
            viewBox="0 0 120 120"
            role="img"
            aria-label={
              liveClock ? t.brand.liveLogoAria : t.brand.staticLogoAria
            }
            className={`${clockSizeClass} block shrink-0 drop-shadow-[0_1px_2px_rgba(13,92,117,0.16)]`}
          >
            {/* Split dusty-rose clock dial matching brand palette */}
            <circle cx="60" cy="60" r="54" fill="#EBD0D5" />
            <path d="M60 6 A54 54 0 0 1 60 114 Z" fill="#DFBCC3" />
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="#9E747E"
              strokeWidth="7"
            />

            {/* 24 / 07 / 365 Dial Numerals */}
            <text
              x="60"
              y="36"
              textAnchor="middle"
              fill="#0D5C75"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontWeight="700"
              fontSize="21"
            >
              24
            </text>
            <text
              x="33"
              y="88"
              textAnchor="middle"
              fill="#0D5C75"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontWeight="700"
              fontSize="20"
            >
              07
            </text>
            <text
              x="84"
              y="88"
              textAnchor="middle"
              fill="#0D5C75"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontWeight="700"
              fontSize="19"
            >
              365
            </text>

            {/* Hour Hand (Action Orange) */}
            <g
              className={liveClock ? 'ohs-clock-hour' : undefined}
              transform={`rotate(${hourDeg.toFixed(2)} 60 60)`}
            >
              <polygon points="60,24 55,64 60,70 65,64" fill="#E06D0D" />
            </g>

            {/* Minute Hand (Action Orange) */}
            <g
              className={liveClock ? 'ohs-clock-minute' : undefined}
              transform={`rotate(${minuteDeg.toFixed(2)} 60 60)`}
            >
              <polygon points="60,12 56.5,64 60,72 63.5,64" fill="#F27D16" />
            </g>

            {/* Center Pin */}
            <circle cx="60" cy="60" r="4.5" fill="#F27D16" />
            <circle cx="60" cy="60" r="2" fill="#FFFFFF" />
          </svg>

          <span
            data-testid="ohs-hs-letters"
            className={`font-display font-bold tracking-tight text-[#166880] dark:text-[#4BB3CE] select-none transition-colors duration-300 ${hsTextClass}`}
          >
            HS
          </span>
        </span>

        {/* Stacked 2-Line Live Local Date & Day — strictly in top-left navbar, uppercase & centered cleanly under the full OHS mark */}
        {liveClock && (
          <span
            className="mt-1 flex flex-col items-center text-center px-1"
            data-testid="ohs-live-date-block"
          >
            <span className="ohs-date-line block text-xs sm:text-sm uppercase tracking-wide font-semibold leading-tight text-center text-[#0D5C75] dark:text-[#CBD5E1] whitespace-nowrap transition-colors duration-300">
              {initialDate}
            </span>
            <span className="ohs-day-line block text-xs sm:text-sm uppercase tracking-wide font-semibold leading-tight text-center text-[#F27D16] whitespace-nowrap">
              {initialDay}
            </span>
          </span>
        )}
      </span>

      {showWordmark && (
        <span
          className={`${
            resolvedSize === 'compact' ? 'hidden xl:inline-block' : 'inline-block'
          } border-l border-[#DDE6EA] dark:border-[#243E49] pl-3 font-display text-base font-semibold tracking-tight text-[#0F242C] dark:text-[#F1F6F8] whitespace-nowrap shrink-0 transition-colors duration-300`}
        >
          {t.brand.companyName}
        </span>
      )}
    </span>
  );
}
