import { Globe, Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGUAGE_OPTIONS } from '../i18n/types';
import { getThemeIconRotation } from '../utils/animations';
import { NAV_ITEMS, type PageId } from '../utils/navigation';
import type { ThemeMode } from '../utils/theme';
import { BrandLogo } from './BrandLogo';
import { LivePulseDot } from './LivePulseDot';
import { NavbarAuthMenu } from './NavbarAuthMenu';

interface NavbarProps {
  activePage: PageId;
  theme: ThemeMode;
  onNavigate: (page: PageId) => void;
  onToggleTheme: () => void;
}
export function Navbar({
  activePage,
  theme,
  onNavigate,
  onToggleTheme,
}: NavbarProps) {
  const { language, setLanguage, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authDropdownOpen, setAuthDropdownOpen] = useState(false);
  const [themeToggleCount, setThemeToggleCount] = useState(0);
  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Partial<Record<PageId, HTMLAnchorElement | null>>>({});
  const [indicator, setIndicator] = useState<{
    left: number;
    width: number;
    ready: boolean;
  }>({ left: 0, width: 0, ready: false });
  const updateIndicator = useCallback(() => {
    const activeEl = linkRefs.current[activePage];
    const navEl = navRef.current;
    if (!activeEl || !navEl) {
      setIndicator((prev) => (prev.ready ? { ...prev, ready: false } : prev));
      return;
    }
    setIndicator({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    });
  }, [activePage]);
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => updateIndicator());
    const handleResize = () => updateIndicator();
    window.addEventListener('resize', handleResize);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', handleResize);
    };
  }, [updateIndicator, language]);
  const handleNavClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };
  const handleThemeClick = () => {
    setThemeToggleCount((prev) => prev + 1);
    onToggleTheme();
  };
  const iconRotationDeg = getThemeIconRotation(themeToggleCount);
  const handleAuthOpenChange = useCallback((isOpen: boolean) => {
    setAuthDropdownOpen(isOpen);
    if (isOpen) {
      setMobileOpen(false);
    }
  }, []);
  return (
    <header
      className={`sticky top-0 ${
        authDropdownOpen ? 'z-50' : 'z-40'
      } w-full border-b border-[#DDE6EA] dark:border-[#1E343D] bg-[#F8FAFB]/95 dark:bg-[#0B1519]/95 backdrop-blur-md transition-colors duration-300`}
    >
      {/* Prominent 24×07×365 Announcement & Direct-Call Bar */}
      <div className="bg-gradient-to-r from-[#0D5C75] via-[#12627B] to-[#166880] dark:from-[#0B2E3A] dark:via-[#0F3F4F] dark:to-[#145063] text-white border-b border-[#F27D16]/40 transition-colors duration-300">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 sm:gap-4 px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3">
          <div className="inline-flex items-center gap-2.5 rounded-full bg-white/12 border border-white/15 px-3.5 py-1 shadow-xs shrink-0">
            <LivePulseDot size="lg" />
            <span className="font-mono text-base sm:text-lg font-extrabold tracking-widest text-white leading-none">
              {SITE_CONFIG.supportMotif}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {SITE_CONFIG.contact.phones.map((phone) => (
              <a
                key={phone.id}
                href={phone.telHref}
                className="group inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-[#F27D16] border border-white/15 hover:border-[#F27D16] px-3.5 py-1 font-mono text-sm sm:text-base font-bold tracking-wide text-white transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D16]"
              >
                <Phone
                  className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#F27D16] group-hover:text-white transition-colors duration-200 shrink-0"
                  aria-hidden="true"
                />
                <span>{phone.display}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-3 lg:gap-2.5 xl:gap-5 px-3 sm:px-5 lg:px-4 xl:px-8 min-h-[90px] sm:min-h-[98px] py-2">
        {/* Zone 1: Brand Lockup */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166880] rounded-lg shrink-0"
          aria-label={t.brand.goHomeAria}
        >
          <BrandLogo theme={theme} compact liveClock />
        </a>

        {/* Zone 2: Primary Desktop Navigation with Smooth Gliding Active Underline */}
        <nav
          ref={navRef}
          aria-label={t.navbar.primaryNavAria}
          className="relative hidden lg:flex items-center gap-2.5 xl:gap-5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            const label = t.navbar.links[item.id];
            return (
              <a
                key={item.id}
                ref={(el) => {
                  linkRefs.current[item.id] = el;
                }}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-[13px] xl:text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166880] rounded-sm ${
                  isActive
                    ? 'text-[#0D5C75] dark:text-white'
                    : 'text-[#4A626D] dark:text-[#9AB1BC] hover:text-[#0F242C] dark:hover:text-white'
                }`}
              >
                {label}
              </a>
            );
          })}

          {/* Gliding Action Orange (#F27D16) Active Indicator */}
          <span
            aria-hidden="true"
            style={{
              transform: `translateX(${indicator.left}px)`,
              width: `${indicator.width}px`,
              opacity: indicator.ready ? 1 : 0,
            }}
            className="pointer-events-none absolute left-0 -bottom-1 h-0.5 rounded-full bg-[#F27D16] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          />
        </nav>

        {/* Zone 3: Language Switcher + Theme Toggle + Primary Action + Sign In + Mobile Menu Button */}
        <div className="flex items-center gap-1.5 sm:gap-2 xl:gap-2.5 shrink-0">
          {/* Language Switcher (English / ਪੰਜਾਬੀ / हिन्दी) */}
          <div
            role="group"
            aria-label={t.navbar.languageSwitcherAria}
            data-testid="navbar-language-switcher"
            className="inline-flex items-center rounded-lg border border-[#DDE6EA] dark:border-[#243E49] bg-white dark:bg-[#112026] p-0.5 shadow-2xs shrink-0"
          >
            <Globe
              className="hidden xl:block h-3.5 w-3.5 ml-1.5 mr-1 text-[#166880] dark:text-[#6CC4DC] shrink-0"
              aria-hidden="true"
            />
            {LANGUAGE_OPTIONS.map((opt) => {
              const isSelected = language === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLanguage(opt.code)}
                  aria-pressed={isSelected}
                  aria-label={`${opt.nativeLabel} (${opt.englishName})`}
                  title={`${opt.nativeLabel} (${opt.englishName})`}
                  className={`rounded-md px-1.5 xl:px-2 py-1.5 text-[11px] xl:text-xs font-semibold leading-none transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D16] ${
                    isSelected
                      ? 'bg-[#166880] text-white shadow-2xs'
                      : 'text-[#4A626D] dark:text-[#9AB1BC] hover:text-[#0F242C] dark:hover:text-white hover:bg-[#EEF5F7] dark:hover:bg-[#182C34]'
                  }`}
                >
                  <span className="sm:hidden">{opt.compactLabel}</span>
                  <span className="hidden sm:inline">
                    {opt.code === 'en' ? opt.compactLabel : opt.nativeLabel}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleThemeClick}
            aria-label={
              theme === 'dark' ? t.navbar.switchToLight : t.navbar.switchToDark
            }
            title={
              theme === 'dark' ? t.navbar.switchToLight : t.navbar.switchToDark
            }
            className="inline-flex h-9 w-9 xl:h-10 xl:w-10 items-center justify-center rounded-lg border border-[#DDE6EA] dark:border-[#243E49] bg-white dark:bg-[#112026] text-[#0F242C] dark:text-[#F1F6F8] hover:border-[#166880] dark:hover:border-[#2C94B0] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166880] shrink-0"
          >
            <span
              style={{ transform: `rotate(${iconRotationDeg}deg)` }}
              className="inline-flex items-center justify-center transition-transform duration-300 ease-out will-change-transform"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-[#F27D16]" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-[#166880]" aria-hidden="true" />
              )}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-2.5 xl:px-3.5 py-2 xl:py-2.5 text-xs xl:text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#F27D16] dark:focus-visible:ring-offset-[#0B1519]"
          >
            {t.navbar.contactCta}
          </button>

          {/* Far-Right Sign In / Account Dropdown & Reminder Pop-Up */}
          <NavbarAuthMenu
            onOpenChange={handleAuthOpenChange}
            onOpenProfile={() => handleNavClick('profile')}
            onOpenAdmin={() => handleNavClick('admin')}
          />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? t.navbar.closeMenu : t.navbar.openMenu
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex lg:hidden h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-[#DDE6EA] dark:border-[#243E49] bg-white dark:bg-[#112026] text-[#0F242C] dark:text-[#F1F6F8] hover:border-[#166880] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166880] shrink-0"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="ohs-page-enter lg:hidden border-t border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] px-4 py-4 transition-colors duration-300"
        >
          {/* Full-label Language Selector inside Mobile Drawer */}
          <div className="mb-3 pb-3 border-b border-[#DDE6EA] dark:border-[#1E343D]">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#4A626D] dark:text-[#9AB1BC] mb-2">
              <Globe className="h-3.5 w-3.5 text-[#166880] dark:text-[#6CC4DC]" aria-hidden="true" />
              <span>{t.navbar.languageLabel}</span>
            </div>
            <div
              role="group"
              aria-label={t.navbar.languageSwitcherAria}
              className="grid grid-cols-3 gap-1.5"
            >
              {LANGUAGE_OPTIONS.map((opt) => {
                const isSelected = language === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLanguage(opt.code)}
                    aria-pressed={isSelected}
                    className={`rounded-lg px-3 py-2 text-xs font-semibold text-center transition-colors ${
                      isSelected
                        ? 'bg-[#166880] text-white'
                        : 'border border-[#DDE6EA] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] text-[#4A626D] dark:text-[#B4C8D1]'
                    }`}
                  >
                    {opt.nativeLabel}
                  </button>
                );
              })}
            </div>
          </div>
          <nav aria-label={t.navbar.mobileNavAria} className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between rounded-lg px-3.5 py-3 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#166880]/10 dark:bg-[#166880]/25 text-[#0D5C75] dark:text-white'
                      : 'text-[#4A626D] dark:text-[#B4C8D1] hover:bg-[#F1F5F7] dark:hover:bg-[#182B33]'
                  }`}
                >
                  <span>{t.navbar.links[item.id]}</span>
                  {isActive && (
                    <span className="text-xs font-mono text-[#F27D16]">
                      {t.navbar.currentPageBadge}
                    </span>
                  )}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="mt-3 w-full rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-4 py-3 text-sm font-semibold text-white transition-colors"
            >
              {t.navbar.contactCta}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
