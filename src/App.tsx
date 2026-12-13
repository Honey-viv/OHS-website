import { useCallback, useEffect, useState } from 'react';
import { AuthModal } from './components/AuthModal';
import { FloatingContact } from './components/FloatingContact';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AuthProvider, useAuth } from './context/AuthContext';
import type { ServiceId } from './data/siteData';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { AboutPage } from './pages/AboutPage';
import { AdminWorkspace } from './pages/admin/AdminWorkspace';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServicesPage } from './pages/ServicesPage';
import { TestimonialsFaqPage } from './pages/TestimonialsFaqPage';
import {
  buildHashRoute,
  parseHashRoute,
  type AdminSection,
  type PageId,
  type RouteState,
} from './utils/navigation';
import { syncOhsClockDisplays } from './utils/liveClock';
import {
  getNextTheme,
  resolveInitialTheme,
  THEME_STORAGE_KEY,
  type ThemeMode,
} from './utils/theme';

function getInitialThemeFromBrowser(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'light';
  }
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    const prefersDark =
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    return resolveInitialTheme(stored, prefersDark);
  } catch {
    return 'light';
  }
}

function readInitialRoute(): RouteState {
  if (typeof window === 'undefined') {
    return { page: 'home' };
  }
  if (window.location.hash) {
    return parseHashRoute(window.location.hash);
  }
  if (window.location.pathname.startsWith('/admin')) {
    return parseHashRoute(`#${window.location.pathname.slice(1)}`);
  }
  return { page: 'home' };
}

function AppContent() {
  const { language } = useLanguage();
  const { requireAuthForAction } = useAuth();
  const [route, setRoute] = useState<RouteState>(readInitialRoute);
  const [routeTransitionId, setRouteTransitionId] = useState(0);
  const [theme, setTheme] = useState<ThemeMode>(getInitialThemeFromBrowser);
  const [requestedService, setRequestedService] = useState<string | undefined>(
    undefined
  );

  // Sync theme to <html class="dark"> and localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  // Listen to browser hashchange for back/forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHashRoute(window.location.hash);
      setRoute(next);
      setRouteTransitionId((prev) => prev + 1);
      if (!next.sectionId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Synchronize the live top-left navbar clock hands (hour & minute) and localized .ohs-date-line / .ohs-day-line
  useEffect(() => {
    syncOhsClockDisplays(document, new Date(), language);
    const timer = window.setInterval(() => {
      syncOhsClockDisplays(document, new Date(), language);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [language]);

  const navigate = useCallback((page: PageId, sectionId?: ServiceId) => {
    const nextHash = buildHashRoute(page, sectionId);
    setRoute((prev) => {
      if (prev.page !== page) {
        setRouteTransitionId((count) => count + 1);
      }
      return page === 'admin'
        ? { page, adminSection: 'dashboard' }
        : { page, sectionId };
    });
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const navigateAdmin = useCallback(
    (adminSection: AdminSection, inquiryId?: string) => {
      const nextHash = buildHashRoute('admin', undefined, adminSection, inquiryId);
      setRoute({ page: 'admin', adminSection, inquiryId });
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleRequestService = useCallback(
    (serviceTitle?: string) => {
      requireAuthForAction(() => {
        setRequestedService(serviceTitle);
        navigate('contact');
      });
    },
    [navigate, requireAuthForAction]
  );

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => getNextTheme(prev));
  }, []);

  if (route.page === 'admin') {
    return (
      <AdminWorkspace
        section={route.adminSection || 'dashboard'}
        inquiryId={route.inquiryId}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigateAdmin={navigateAdmin}
        onBackToSite={() => navigate('home')}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFB] text-[#0F242C] dark:bg-[#0B1519] dark:text-[#F1F6F8] transition-colors duration-300">
      {/* Ultra-thin Action Orange (#F27D16) route progress bar on every page switch */}
      {routeTransitionId > 0 && (
        <div
          key={routeTransitionId}
          aria-hidden="true"
          className="ohs-route-progress fixed top-0 inset-x-0 z-50 h-[3px] bg-[#F27D16] pointer-events-none shadow-[0_0_8px_rgba(242,125,22,0.55)]"
        />
      )}

      <Navbar
        activePage={route.page}
        theme={theme}
        onNavigate={(page) => navigate(page)}
        onToggleTheme={handleToggleTheme}
      />

      <main className="flex-1">
        <div key={route.page} className="ohs-page-enter">
          {route.page === 'home' && (
            <HomePage
              onNavigate={navigate}
              onRequestService={handleRequestService}
            />
          )}
          {route.page === 'about' && (
            <AboutPage onNavigate={(page) => navigate(page)} />
          )}
          {route.page === 'services' && (
            <ServicesPage
              targetSection={route.sectionId}
              onRequestService={(title) => handleRequestService(title)}
            />
          )}
          {route.page === 'projects' && (
            <ProjectsPage
              onRequestService={(title) => handleRequestService(title)}
            />
          )}
          {route.page === 'testimonials' && (
            <TestimonialsFaqPage
              onRequestService={() => handleRequestService()}
            />
          )}
          {route.page === 'contact' && (
            <ContactPage preselectedService={requestedService} />
          )}
          {route.page === 'profile' && (
            <ProfilePage onRequestService={handleRequestService} />
          )}
        </div>
      </main>

      <Footer theme={theme} onNavigate={navigate} />
      <FloatingContact />
      <AuthModal />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </LanguageProvider>
  );
}
