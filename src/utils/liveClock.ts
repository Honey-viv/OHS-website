/**
 * Pure, deterministic helpers for the Odd Hours Solutions live analog clock
 * (hour and minute hands only) and stacked local date/day display
 * (.ohs-date-line, .ohs-day-line).
 */

import type { Language } from '../i18n/types';

const MONTH_NAMES: Record<Language, readonly string[]> = {
  en: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ],
  pa: [
    'ਜਨਵਰੀ',
    'ਫ਼ਰਵਰੀ',
    'ਮਾਰਚ',
    'ਅਪ੍ਰੈਲ',
    'ਮਈ',
    'ਜੂਨ',
    'ਜੁਲਾਈ',
    'ਅਗਸਤ',
    'ਸਤੰਬਰ',
    'ਅਕਤੂਬਰ',
    'ਨਵੰਬਰ',
    'ਦਸੰਬਰ',
  ],
  hi: [
    'जनवरी',
    'फ़रवरी',
    'मार्च',
    'अप्रैल',
    'मई',
    'जून',
    'जुलाई',
    'अगस्त',
    'सितंबर',
    'अक्टूबर',
    'नवंबर',
    'दिसंबर',
  ],
};

const DAY_NAMES: Record<Language, readonly string[]> = {
  en: [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ],
  pa: [
    'ਐਤਵਾਰ',
    'ਸੋਮਵਾਰ',
    'ਮੰਗਲਵਾਰ',
    'ਬੁੱਧਵਾਰ',
    'ਵੀਰਵਾਰ',
    'ਸ਼ੁੱਕਰਵਾਰ',
    'ਸ਼ਨੀਵਾਰ',
  ],
  hi: [
    'रविवार',
    'सोमवार',
    'मंगलवार',
    'बुधवार',
    'गुरुवार',
    'शुक्रवार',
    'शनिवार',
  ],
};

/**
 * Formats a Date into "DD Month YYYY" localized for English, Punjabi, or Hindi.
 */
export function formatLocalDateLine(date: Date, lang: Language = 'en'): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = MONTH_NAMES[lang][date.getMonth()];
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

/**
 * Formats a Date into the full weekday name localized for English, Punjabi, or Hindi.
 */
export function formatLocalDayLine(date: Date, lang: Language = 'en'): string {
  return DAY_NAMES[lang][date.getDay()];
}

export interface ClockHandAngles {
  hourDeg: number;
  minuteDeg: number;
}

/**
 * Computes clockwise rotation angles (in degrees, 0deg = 12 o'clock)
 * for the hour and minute hands of the live OHS navbar clock face.
 */
export function getClockHandAngles(date: Date): ClockHandAngles {
  const hours = date.getHours() % 12;
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();

  const minuteDeg = minutes * 6 + seconds * 0.1;
  const hourDeg = hours * 30 + minutes * 0.5 + seconds * (0.5 / 60);

  return { hourDeg, minuteDeg };
}

/**
 * Synchronizes the live navbar clock hands (hour & minute only) and
 * local date/day elements (.ohs-date-line, .ohs-day-line) so time,
 * language switches, and midnight date rollovers stay accurate.
 */
export function syncOhsClockDisplays(
  root: ParentNode = document,
  now: Date = new Date(),
  lang: Language = 'en'
): void {
  const dateText = formatLocalDateLine(now, lang);
  const dayText = formatLocalDayLine(now, lang);
  const { hourDeg, minuteDeg } = getClockHandAngles(now);

  root.querySelectorAll('.ohs-date-line').forEach((el) => {
    if (el.textContent !== dateText) {
      el.textContent = dateText;
    }
  });

  root.querySelectorAll('.ohs-day-line').forEach((el) => {
    if (el.textContent !== dayText) {
      el.textContent = dayText;
    }
  });

  root.querySelectorAll('.ohs-clock-hour').forEach((el) => {
    el.setAttribute('transform', `rotate(${hourDeg.toFixed(2)} 60 60)`);
  });

  root.querySelectorAll('.ohs-clock-minute').forEach((el) => {
    el.setAttribute('transform', `rotate(${minuteDeg.toFixed(2)} 60 60)`);
  });
}
