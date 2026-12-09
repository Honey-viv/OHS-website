import {
  CheckCircle2,
  ChevronDown,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  Mail,
  User,
  X,
} from 'lucide-react';
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { useLanguage } from '../i18n/LanguageContext';
import {
  ApiAuthError,
  apiAuthRequest,
  apiSignOut,
  fetchAuthenticatedProfile,
  hasAuthValidationErrors,
  REMINDER_DELAY_MS,
  REMINDER_DISMISSED_KEY,
  shouldShowSignInReminder,
  validateAuthCredentials,
  type AuthMode,
  type AuthUser,
  type AuthValidationErrors,
} from '../utils/auth';

interface NavbarAuthMenuProps {
  onOpenChange?: (isOpen: boolean) => void;
}

function readReminderDismissed(): string | null {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    return window.sessionStorage.getItem(REMINDER_DISMISSED_KEY);
  } catch {
    return null;
  }
}

export function NavbarAuthMenu({ onOpenChange }: NavbarAuthMenuProps) {
  const { t } = useLanguage();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [showReminder, setShowReminder] = useState(false);
  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<AuthValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const dropdownId = useId();
  const emailFieldId = useId();
  const passwordFieldId = useId();

  // Notify Navbar so sticky <header> elevates above the z-40 full-screen backdrop
  useEffect(() => {
    onOpenChange?.(isOpen);
  }, [isOpen, onOpenChange]);

  // Verify httpOnly JWT cookie and hydrate live user profile from MongoDB on mount
  useEffect(() => {
    let cancelled = false;
    void fetchAuthenticatedProfile().then((result) => {
      if (cancelled) return;
      if (result.status === 'ok') {
        setUser(result.user);
      } else if (result.status === 'unauthorized') {
        setUser(null);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Show the anchored reminder pop-up a few seconds after page load when signed out & not dismissed
  useEffect(() => {
    if (isOpen || !shouldShowSignInReminder(user, readReminderDismissed())) {
      setShowReminder(false);
      return;
    }
    const timer = window.setTimeout(() => {
      if (shouldShowSignInReminder(user, readReminderDismissed())) {
        setShowReminder(true);
      }
    }, REMINDER_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [user, isOpen]);

  // Close dropdown on Escape key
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

  // Auto-focus email input when opening signed-out dropdown
  useEffect(() => {
    if (isOpen && !user) {
      const raf = window.requestAnimationFrame(() => {
        emailInputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(raf);
    }
  }, [isOpen, user, mode]);

  // Cleanup toast timer on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3600);
  }, []);

  const persistReminderDismissed = useCallback(() => {
    setShowReminder(false);
    try {
      window.sessionStorage.setItem(REMINDER_DISMISSED_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleToggleDropdown = () => {
    const nextOpen = !isOpen;
    if (nextOpen) {
      setShowReminder(false);
      setErrors({});
      if (user) {
        void fetchAuthenticatedProfile().then((result) => {
          if (result.status === 'ok') {
            setUser(result.user);
          } else if (result.status === 'unauthorized') {
            setUser(null);
          }
        });
      }
    }
    setIsOpen(nextOpen);
  };

  const handleOpenFromReminder = () => {
    persistReminderDismissed();
    setMode('signin');
    setErrors({});
    setIsOpen(true);
  };

  const handleModeChange = (nextMode: AuthMode) => {
    setMode(nextMode);
    setErrors({});
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const validationErrors = validateAuthCredentials(
      { email, password },
      t.auth.validation
    );
    if (hasAuthValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      const { user: authUser } = await apiAuthRequest(mode, {
        email,
        password,
      });

      const profileResult = await fetchAuthenticatedProfile();
      const nextUser =
        profileResult.status === 'ok' ? profileResult.user : authUser;

      setUser(nextUser);
      setEmail('');
      setPassword('');
      setShowPassword(false);
      setErrors({});
      setIsOpen(false);
      persistReminderDismissed();
      showToast(t.auth.signedInToast(nextUser.email));
    } catch (error) {
      if (error instanceof ApiAuthError) {
        setErrors({ [error.field || 'password']: error.message });
      } else {
        setErrors({ password: 'Unable to reach server. Please try again.' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignOut = () => {
    void apiSignOut();
    setUser(null);
    setIsOpen(false);
    showToast(t.auth.signedOutToast);
  };

  const portalRoot = typeof document !== 'undefined' ? document.body : null;

  return (
    <div className="relative shrink-0" data-testid="navbar-auth-container">
      {/* Far-Right Trigger Button (Signed Out: Sign In | Signed In: Avatar Initial + Name) */}
      {user ? (
        <button
          ref={triggerRef}
          type="button"
          onClick={handleToggleDropdown}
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
          onClick={handleToggleDropdown}
          aria-expanded={isOpen}
          aria-controls={dropdownId}
          aria-label={t.auth.signInButton}
          data-testid="navbar-auth-trigger"
          className="inline-flex h-9 xl:h-10 items-center justify-center gap-1.5 rounded-lg border border-[#166880]/40 hover:border-[#F27D16] dark:border-[#2C94B0]/45 dark:hover:border-[#F27D16] bg-white dark:bg-[#112026] px-2 xl:px-3 text-xs xl:text-sm font-semibold text-[#0D5C75] dark:text-[#E6F1F5] hover:text-[#F27D16] dark:hover:text-[#F27D16] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D16]"
        >
          <User className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">{t.auth.signInButton}</span>
        </button>
      )}

      {/* Anchored Email Login Reminder Pop-Up (directly under Sign In button) */}
      {showReminder && !user && !isOpen && (
        <div
          role="dialog"
          aria-label={t.auth.reminderAria}
          data-testid="signin-reminder-popup"
          className="ohs-dropdown-enter origin-top-right absolute right-0 top-[calc(100%+12px)] z-50 w-64 max-w-[calc(100vw-1.5rem)] rounded-xl border border-[#166880]/25 dark:border-[#2C94B0]/35 bg-white dark:bg-[#112026] p-3.5 shadow-xl"
        >
          {/* Small upward pointer arrow */}
          <span
            aria-hidden="true"
            className="absolute -top-[7px] right-4 sm:right-6 h-3.5 w-3.5 rotate-45 border-l border-t border-[#166880]/25 dark:border-[#2C94B0]/35 bg-white dark:bg-[#112026]"
          />

          <div className="relative flex items-start justify-between gap-2">
            <p className="text-left hyphens-none text-xs leading-relaxed text-[#2D454F] dark:text-[#CFE0E7] font-medium">
              {t.auth.reminderMessage}
            </p>
            <button
              type="button"
              onClick={persistReminderDismissed}
              aria-label={t.auth.reminderDismissAria}
              data-testid="signin-reminder-close"
              className="-mr-1 -mt-1 inline-flex h-6 w-6 items-center justify-center rounded-md text-[#5D7580] hover:text-[#0F242C] dark:text-[#9AB1BC] dark:hover:text-white hover:bg-[#EEF5F7] dark:hover:bg-[#182C34] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D16]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleOpenFromReminder}
            data-testid="signin-reminder-cta"
            className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-3 py-2 text-xs font-semibold text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[#F27D16]"
          >
            <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.auth.reminderCta}</span>
          </button>
        </div>
      )}

      {/* Full-Screen Softly Dimmed Backdrop (portaled so sticky header blur never clips it) */}
      {isOpen &&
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

      {/* Compact Self-Contained Dropdown Box */}
      {isOpen && (
        <div
          id={dropdownId}
          role="dialog"
          aria-label={user ? t.auth.accountMenuAria(user.email) : t.auth.dropdownAria}
          data-testid="auth-dropdown-panel"
          className="ohs-dropdown-enter origin-top-right absolute right-0 top-[calc(100%+10px)] z-50 w-72 sm:w-80 max-w-[calc(100vw-1.5rem)] rounded-xl border border-[#DDE6EA] dark:border-[#243E49] bg-white dark:bg-[#112026] p-4 shadow-2xl"
        >
          {/* Small upward pointer arrow */}
          <span
            aria-hidden="true"
            className="absolute -top-[7px] right-4 sm:right-6 h-3.5 w-3.5 rotate-45 border-l border-t border-[#DDE6EA] dark:border-[#243E49] bg-white dark:bg-[#112026]"
          />

          {user ? (
            /* Signed-In Profile Dropdown */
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
          ) : (
            /* Signed-Out Sign In / Create Account Form */
            <div className="relative">
              {/* Sign In / Create Account Tab Toggle */}
              <div
                role="tablist"
                aria-label={t.auth.tabListAria}
                className="grid grid-cols-2 gap-1 rounded-lg bg-[#EEF4F6] dark:bg-[#0B1519] p-1 border border-[#DDE6EA]/80 dark:border-[#1E343D] mb-4"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'signin'}
                  onClick={() => handleModeChange('signin')}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D16] ${
                    mode === 'signin'
                      ? 'bg-[#166880] text-white shadow-2xs'
                      : 'text-[#4A626D] dark:text-[#9AB1BC] hover:text-[#0F242C] dark:hover:text-white'
                  }`}
                >
                  {t.auth.signInTab}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'signup'}
                  onClick={() => handleModeChange('signup')}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D16] ${
                    mode === 'signup'
                      ? 'bg-[#166880] text-white shadow-2xs'
                      : 'text-[#4A626D] dark:text-[#9AB1BC] hover:text-[#0F242C] dark:hover:text-white'
                  }`}
                >
                  {t.auth.createAccountTab}
                </button>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-3">
                {/* Email Input */}
                <div>
                  <label
                    htmlFor={emailFieldId}
                    className="block text-xs font-semibold text-[#1E3742] dark:text-[#CFE0E7] mb-1"
                  >
                    {t.auth.emailLabel}
                  </label>
                  <div className="relative">
                    <Mail
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5D7580] dark:text-[#7D99A6]"
                      aria-hidden="true"
                    />
                    <input
                      ref={emailInputRef}
                      id={emailFieldId}
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder={t.auth.emailPlaceholder}
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full rounded-lg border bg-[#F8FAFB] dark:bg-[#0B1519] pl-9 pr-3 py-2 text-sm text-[#0F242C] dark:text-[#F1F6F8] placeholder:text-[#7B929D] dark:placeholder:text-[#5F7B87] transition-colors focus:outline-none focus:ring-2 focus:ring-[#166880] ${
                        errors.email
                          ? 'border-red-500 dark:border-red-400'
                          : 'border-[#DDE6EA] dark:border-[#243E49]'
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p
                      role="alert"
                      className="mt-1 text-left text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Password Input */}
                <div>
                  <label
                    htmlFor={passwordFieldId}
                    className="block text-xs font-semibold text-[#1E3742] dark:text-[#CFE0E7] mb-1"
                  >
                    {t.auth.passwordLabel}
                  </label>
                  <div className="relative">
                    <Lock
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5D7580] dark:text-[#7D99A6]"
                      aria-hidden="true"
                    />
                    <input
                      id={passwordFieldId}
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete={
                        mode === 'signin' ? 'current-password' : 'new-password'
                      }
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errors.password) {
                          setErrors((prev) => ({
                            ...prev,
                            password: undefined,
                          }));
                        }
                      }}
                      placeholder={t.auth.passwordPlaceholder}
                      aria-invalid={Boolean(errors.password)}
                      className={`w-full rounded-lg border bg-[#F8FAFB] dark:bg-[#0B1519] pl-9 pr-9 py-2 text-sm text-[#0F242C] dark:text-[#F1F6F8] placeholder:text-[#7B929D] dark:placeholder:text-[#5F7B87] transition-colors focus:outline-none focus:ring-2 focus:ring-[#166880] ${
                        errors.password
                          ? 'border-red-500 dark:border-red-400'
                          : 'border-[#DDE6EA] dark:border-[#243E49]'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword
                          ? t.auth.hidePasswordAria
                          : t.auth.showPasswordAria
                      }
                      className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded-md text-[#5D7580] hover:text-[#0F242C] dark:text-[#8CA4B0] dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166880]"
                    >
                      {showPassword ? (
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p
                      role="alert"
                      className="mt-1 text-left text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {errors.password}
                    </p>
                  )}
                </div>

                {/* Action Orange Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  data-testid="auth-submit-button"
                  className="mt-1 inline-flex w-full items-center justify-center rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#F27D16] dark:focus-visible:ring-offset-[#112026]"
                >
                  {t.auth.submitButton}
                </button>
              </form>
            </div>
          )}
        </div>
      )}

      {/* Confirmation Toast (Portaled to body so it floats cleanly above all content) */}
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
              onClick={() => setToastMessage(null)}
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
