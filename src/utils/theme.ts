export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'ohs-theme';

export function resolveInitialTheme(
  storedValue: string | null,
  prefersDark: boolean
): ThemeMode {
  if (storedValue === 'light' || storedValue === 'dark') {
    return storedValue;
  }
  return prefersDark ? 'dark' : 'light';
}

export function getNextTheme(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}
