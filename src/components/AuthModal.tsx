import { Eye, EyeOff, Lock, Mail, User, UserPlus, X } from 'lucide-react';
import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import {
  ApiAuthError,
  hasAuthValidationErrors,
  validateAuthCredentials,
  type AuthMode,
  type AuthValidationErrors,
} from '../utils/auth';

export function AuthModal() {
  const { t } = useLanguage();
  const {
    user,
    modalOpen,
    modalMode,
    setModalMode,
    closeAuthModal,
    authenticate,
  } = useAuth();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<AuthValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const usernameInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const titleId = useId();
  const usernameFieldId = useId();
  const emailFieldId = useId();
  const passwordFieldId = useId();

  useEffect(() => {
    if (!modalOpen) {
      setErrors({});
      setShowPassword(false);
      return;
    }
    const raf = window.requestAnimationFrame(() => {
      if (modalMode === 'signup') {
        usernameInputRef.current?.focus();
      } else {
        emailInputRef.current?.focus();
      }
    });
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeAuthModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalOpen, modalMode, closeAuthModal]);

  if (!modalOpen || user || typeof document === 'undefined') {
    return null;
  }

  const handleModeChange = (nextMode: AuthMode) => {
    setModalMode(nextMode);
    setErrors({});
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const validationErrors = validateAuthCredentials(
      { username, email, password },
      t.auth.validation,
      modalMode
    );
    if (hasAuthValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      await authenticate(modalMode, { username, email, password });
      setUsername('');
      setEmail('');
      setPassword('');
      setShowPassword(false);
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

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-testid="centered-auth-modal"
      onClick={closeAuthModal}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="ohs-dropdown-enter relative w-full max-w-md rounded-2xl border border-[#DDE6EA] dark:border-[#243E49] bg-white dark:bg-[#112026] p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#166880]/12 dark:bg-[#2C94B0]/20 text-[#166880] dark:text-[#6CC4DC] shrink-0">
              <UserPlus className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2
                id={titleId}
                className="font-display text-lg font-semibold text-[#0F242C] dark:text-white leading-snug"
              >
                {modalMode === 'signup' ? t.auth.createAccountTab : t.auth.signInTab}
              </h2>
              <p className="text-xs text-[#4A626D] dark:text-[#9AB1BC]">
                {t.auth.reminderMessage}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeAuthModal}
            aria-label={t.auth.reminderDismissAria}
            data-testid="centered-auth-close"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#5D7580] hover:text-[#0F242C] dark:text-[#9AB1BC] dark:hover:text-white hover:bg-[#EEF5F7] dark:hover:bg-[#182C34] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D16]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div
          role="tablist"
          aria-label={t.auth.tabListAria}
          className="grid grid-cols-2 gap-1 rounded-lg bg-[#EEF4F6] dark:bg-[#0B1519] p-1 border border-[#DDE6EA]/80 dark:border-[#1E343D] mb-4"
        >
          <button
            type="button"
            role="tab"
            aria-selected={modalMode === 'signup'}
            onClick={() => handleModeChange('signup')}
            className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D16] ${
              modalMode === 'signup'
                ? 'bg-[#166880] text-white shadow-2xs'
                : 'text-[#4A626D] dark:text-[#9AB1BC] hover:text-[#0F242C] dark:hover:text-white'
            }`}
          >
            {t.auth.createAccountTab}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={modalMode === 'signin'}
            onClick={() => handleModeChange('signin')}
            className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D16] ${
              modalMode === 'signin'
                ? 'bg-[#166880] text-white shadow-2xs'
                : 'text-[#4A626D] dark:text-[#9AB1BC] hover:text-[#0F242C] dark:hover:text-white'
            }`}
          >
            {t.auth.signInTab}
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
          {modalMode === 'signup' && (
            <div>
              <label
                htmlFor={usernameFieldId}
                className="block text-xs font-semibold text-[#1E3742] dark:text-[#CFE0E7] mb-1"
              >
                {t.auth.usernameLabel}
              </label>
              <div className="relative">
                <User
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5D7580] dark:text-[#7D99A6]"
                  aria-hidden="true"
                />
                <input
                  ref={usernameInputRef}
                  id={usernameFieldId}
                  name="username"
                  type="text"
                  required
                  autoComplete="username"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    if (errors.username) {
                      setErrors((prev) => ({ ...prev, username: undefined }));
                    }
                  }}
                  placeholder={t.auth.usernamePlaceholder}
                  aria-invalid={Boolean(errors.username)}
                  className={`w-full rounded-lg border bg-[#F8FAFB] dark:bg-[#0B1519] pl-9 pr-3 py-2.5 text-sm text-[#0F242C] dark:text-[#F1F6F8] placeholder:text-[#7B929D] dark:placeholder:text-[#5F7B87] transition-colors focus:outline-none focus:ring-2 focus:ring-[#166880] ${
                    errors.username
                      ? 'border-red-500 dark:border-red-400'
                      : 'border-[#DDE6EA] dark:border-[#243E49]'
                  }`}
                />
              </div>
              {errors.username && (
                <p
                  role="alert"
                  className="mt-1 text-left text-xs font-medium text-red-600 dark:text-red-400"
                >
                  {errors.username}
                </p>
              )}
            </div>
          )}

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
                className={`w-full rounded-lg border bg-[#F8FAFB] dark:bg-[#0B1519] pl-9 pr-3 py-2.5 text-sm text-[#0F242C] dark:text-[#F1F6F8] placeholder:text-[#7B929D] dark:placeholder:text-[#5F7B87] transition-colors focus:outline-none focus:ring-2 focus:ring-[#166880] ${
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
                autoComplete={modalMode === 'signin' ? 'current-password' : 'new-password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) {
                    setErrors((prev) => ({ ...prev, password: undefined }));
                  }
                }}
                placeholder={t.auth.passwordPlaceholder}
                aria-invalid={Boolean(errors.password)}
                className={`w-full rounded-lg border bg-[#F8FAFB] dark:bg-[#0B1519] pl-9 pr-9 py-2.5 text-sm text-[#0F242C] dark:text-[#F1F6F8] placeholder:text-[#7B929D] dark:placeholder:text-[#5F7B87] transition-colors focus:outline-none focus:ring-2 focus:ring-[#166880] ${
                  errors.password
                    ? 'border-red-500 dark:border-red-400'
                    : 'border-[#DDE6EA] dark:border-[#243E49]'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? t.auth.hidePasswordAria : t.auth.showPasswordAria}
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

          <button
            type="submit"
            disabled={isSubmitting}
            data-testid="centered-auth-submit"
            className="mt-1 inline-flex w-full items-center justify-center rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#F27D16] dark:focus-visible:ring-offset-[#112026]"
          >
            {t.auth.submitButton}
          </button>
        </form>
      </div>
    </div>,
    document.body
  );
}
