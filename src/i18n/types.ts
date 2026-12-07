export type Language = 'en' | 'pa' | 'hi';

export const LANGUAGE_STORAGE_KEY = 'ohs-language';

export interface LanguageOption {
  code: Language;
  nativeLabel: string;
  compactLabel: string;
  englishName: string;
}

export const LANGUAGE_OPTIONS: readonly LanguageOption[] = [
  {
    code: 'en',
    nativeLabel: 'English',
    compactLabel: 'EN',
    englishName: 'English',
  },
  {
    code: 'pa',
    nativeLabel: 'ਪੰਜਾਬੀ',
    compactLabel: 'ਪੰ',
    englishName: 'Punjabi',
  },
  {
    code: 'hi',
    nativeLabel: 'हिन्दी',
    compactLabel: 'हिं',
    englishName: 'Hindi',
  },
] as const;

export function isSupportedLanguage(value: unknown): value is Language {
  return value === 'en' || value === 'pa' || value === 'hi';
}

export function resolveInitialLanguage(stored: string | null | undefined): Language {
  if (isSupportedLanguage(stored)) {
    return stored;
  }
  return 'en';
}
