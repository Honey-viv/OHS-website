import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  LANGUAGE_STORAGE_KEY,
  resolveInitialLanguage,
  type Language,
} from './types';
import { UI_TRANSLATIONS, type UiTranslations } from './uiTranslations';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: UiTranslations;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  setLanguage: () => {},
  t: UI_TRANSLATIONS.en,
});

function getInitialLanguageFromBrowser(): Language {
  if (typeof window === 'undefined') {
    return 'en';
  }
  try {
    return resolveInitialLanguage(
      window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
    );
  } catch {
    return 'en';
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(
    getInitialLanguageFromBrowser
  );

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage write errors in sandboxed contexts
    }
  }, [language]);

  const setLanguage = useCallback((nextLang: Language) => {
    setLanguageState(nextLang);
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: UI_TRANSLATIONS[language],
    }),
    [language, setLanguage]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
