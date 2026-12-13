import { CheckCircle2, ChevronDown, LayoutDashboard, LogOut, User, X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';

interface NavbarAuthMenuProps {
  onOpenChange?: (isOpen: boolean) => void;
  onOpenProfile?: () => void;
  onOpenAdmin?: () => void;
}

export function NavbarAuthMenu({
  onOpenChange,
  onOpenProfile,
  onOpenAdmin,
}: NavbarAuthMenuProps) {
  const { t } = useLanguage();
  const {
    user,
    modalOpen,
    toastMessage,
    openAuthModal,
    signOut,
    refreshProfile,
    dismissToast,
  } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dropdownId = useId();

  useEffect(() => {
    onOpenChange?.(isOpen);
  }, [isOpen, onOpenChange]);

  useEffect(() => {
    if ((modalOpen || !user) && isOpen) {
      setIsOpen(false);
    }
  }, [modalOpen, user, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleToggleProfile = () => {
    const nextOpen = !isOpen;
    if (nextOpen) {
      void refreshProfile();
    }
    setIsOpen(nextOpen);
  };

  const handleOpenSignIn = () => {
    setIsOpen(false);
    openAuthModal('signin', undefined, 'manual');
  };

  const handleSignOut = () => {
    signOut();
    setIsOpen(false);
  };

  const portalRoot = typeof document !== 'undefined' ? document.body : null;

  return (
    <div className="relative shrink-0" data-testid="navbar-auth-container">
      {user ? (
        <button
          ref={triggerRef}
          type="button"
          onClick={handleToggleProfile}
          aria-expanded={isOpen}
          aria-controls={dropdownId}
          aria-label={t.auth.accountMenuAria(user.email)}
          data-testid="navbar-auth-trigger"
          className="inline-flex h-9 xl:h-10 items-center gap-1.5 sm:gap-2 rounded-lg border border-[#166880]/40 hover:border-[#F27D16] dark:border-[#2C94B0]/50 dark:hover:border-[#F27D16] bg-white dark:bg-[#112026] pl-1.5 pr-2 xl:pl-1.5 xl:pr-2.5 text-xs xl:text-sm font-semibold text-[#0F242C] dark:text-[#F1F6F8] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D16]"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 xl:h-7 xl:w-7 items-center justify-center rounded-md bg-[#166880] text-xs font-bold text-white shrink-0"
          >
            {user.initial}
          </span>
          <span className="hidden sm:inline max-w-[78px] truncate">
            {user.displayName}
          </span>
          <ChevronDown
            className={`hidden sm:block h-3.5 w-3.5 text-[#4A626D] dark:text-[#9AB1BC] transition-transform duration-200 shrink-0 ${
              isOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>
      ) : (
        <button
          ref={triggerRef}
          type="button"
          onClick={handleOpenSignIn}
          aria-expanded={modalOpen}
          aria-label={t.auth.signInButton}
          data-testid="navbar-auth-trigger"
          className="inline-flex h-9 xl:h-10 items-center justify-center gap-1.5 rounded-lg border border-[#166880]/40 hover:border-[#F27D16] dark:border-[#2C94B0]/45 dark:hover:border-[#F27D16] bg-white dark:bg-[#112026] px-2 xl:px-3 text-xs xl:text-sm font-semibold text-[#0D5C75] dark:text-[#E6F1F5] hover:text-[#F27D16] dark:hover:text-[#F27D16] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D16]"
        >
          <User className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">{t.auth.signInButton}</span>
        </button>
      )}

      {isOpen &&
        user &&
        portalRoot &&
        createPortal(
          <div
            aria-hidden="true"
            data-testid="auth-dropdown-backdrop"
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/30 backdrop-blur-[1px] z-40"
          />,
          portalRoot
        )}

      {isOpen && user && (
        <div
          id={dropdownId}
          role="dialog"
          aria-label={t.auth.accountMenuAria(user.email)}
          data-testid="auth-dropdown-panel"
          className="ohs-dropdown-enter origin-top-right absolute right-0 top-[calc(100%+10px)] z-50 w-72 sm:w-80 max-w-[calc(100vw-1.5rem)] rounded-xl border border-[#DDE6EA] dark:border-[#243E49] bg-white dark:bg-[#112026] p-4 shadow-2xl"
        >
          <span
            aria-hidden="true"
            className="absolute -top-[7px] right-4 sm:right-6 h-3.5 w-3.5 rotate-45 border-l border-t border-[#DDE6EA] dark:border-[#243E49] bg-white dark:bg-[#112026]"
          />

          <div className="relative space-y-3.5">
            <div className="flex items-center gap-3 pb-3 border-b border-[#DDE6EA] dark:border-[#1E343D]">
              <div
                aria-hidden="true"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#166880] text-sm font-bold text-white shrink-0"
              >
                {user.initial}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#166880] dark:text-[#6CC4DC]">
                  {t.auth.signedInLabel}
                </p>
                <p className="text-left text-sm font-semibold text-[#0F242C] dark:text-white truncate">
                  {user.displayName}
                </p>
                <p
                  className="text-left text-xs text-[#4A626D] dark:text-[#9AB1BC] truncate"
                  title={user.email}
                >
                  {user.email}
                </p>
              </div>
            </div>

            <p className="text-left hyphens-none text-xs leading-relaxed text-[#4A626D] dark:text-[#9AB1BC]">
              {t.auth.savedInquiriesHint}
            </p>

            {onOpenAdmin && user.role && user.role !== 'customer' && (
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenAdmin();
                }}
                data-testid="auth-admin-button"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0D5C75] hover:bg-[#09475B] px-3.5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D16]"
              >
                <LayoutDashboard className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.auth.adminPortalButton}</span>
              </button>
            )}

            {onOpenProfile && (
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenProfile();
                }}
                data-testid="auth-profile-button"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#166880] hover:bg-[#0D5C75] px-3.5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D16]"
              >
                <User className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.auth.viewProfileButton}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleSignOut}
              data-testid="auth-signout-button"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#DDE6EA] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] hover:border-[#F27D16] hover:text-[#F27D16] px-3.5 py-2.5 text-sm font-semibold text-[#0F242C] dark:text-[#E6F1F5] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D16]"
            >
              <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.auth.signOutButton}</span>
            </button>
          </div>
        </div>
      )}

      {toastMessage &&
        portalRoot &&
        createPortal(
          <div
            role="status"
            aria-live="polite"
            data-testid="auth-toast"
            className="ohs-toast-enter fixed bottom-6 left-1/2 -translate-x-1/2 sm:left-6 sm:translate-x-0 z-[60] flex items-center gap-2.5 rounded-xl border border-[#166880]/30 dark:border-[#2C94B0]/40 bg-[#0D5C75] dark:bg-[#112A33] px-4 py-3 text-sm font-medium text-white shadow-2xl max-w-[calc(100vw-2rem)]"
          >
            <CheckCircle2
              className="h-4 w-4 text-[#F27D16] shrink-0"
              aria-hidden="true"
            />
            <span className="truncate">{toastMessage}</span>
            <button
              type="button"
              onClick={dismissToast}
              aria-label={t.auth.dismissToastAria}
              className="ml-1 inline-flex h-6 w-6 items-center justify-center rounded-md text-white/75 hover:text-white hover:bg-white/10 transition-colors shrink-0"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>,
          portalRoot
        )}
    </div>
  );
}
