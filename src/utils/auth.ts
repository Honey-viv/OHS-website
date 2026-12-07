export type AuthMode = 'signin' | 'signup';

export interface AuthUser {
  email: string;
  displayName: string;
  initial: string;
  mode: AuthMode;
  signedInAt: string;
}

export interface AuthCredentialsInput {
  email: string;
  password: string;
}

export interface AuthValidationMessages {
  emailRequired: string;
  emailInvalid: string;
  passwordRequired: string;
  passwordTooShort: string;
}

export interface AuthValidationErrors {
  email?: string;
  password?: string;
}

export const AUTH_STORAGE_KEY = 'ohs-auth-user';
export const REMINDER_DISMISSED_KEY = 'ohs-signin-reminder-dismissed';
export const REMINDER_DELAY_MS = 3200;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const DEFAULT_VALIDATION_MESSAGES: AuthValidationMessages = {
  emailRequired: 'Please enter your email address.',
  emailInvalid: 'Please enter a valid email address.',
  passwordRequired: 'Please enter your password.',
  passwordTooShort: 'Password must be at least 6 characters.',
};

export function deriveDisplayNameFromEmail(email: string): string {
  const localPart = email.trim().split('@')[0] ?? '';
  const cleaned = localPart.replace(/[._+-]+/g, ' ').trim();
  if (!cleaned) {
    return 'Member';
  }
  const firstToken = cleaned.split(/\s+/)[0] ?? cleaned;
  const formatted =
    firstToken.charAt(0).toUpperCase() + firstToken.slice(1).toLowerCase();
  return formatted.length > 14 ? `${formatted.slice(0, 14)}` : formatted;
}

export function deriveInitialFromEmail(email: string): string {
  const trimmed = email.trim();
  const match = trimmed.match(/[A-Za-z0-9]/);
  return match ? match[0].toUpperCase() : 'U';
}

export function validateAuthCredentials(
  input: AuthCredentialsInput,
  messages: AuthValidationMessages = DEFAULT_VALIDATION_MESSAGES
): AuthValidationErrors {
  const errors: AuthValidationErrors = {};
  const email = input.email.trim();
  const password = input.password;

  if (!email) {
    errors.email = messages.emailRequired;
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = messages.emailInvalid;
  }

  if (!password) {
    errors.password = messages.passwordRequired;
  } else if (password.length < 6) {
    errors.password = messages.passwordTooShort;
  }

  return errors;
}

export function hasAuthValidationErrors(errors: AuthValidationErrors): boolean {
  return Boolean(errors.email || errors.password);
}

export function createAuthUser(
  email: string,
  mode: AuthMode,
  now: Date = new Date()
): AuthUser {
  const normalizedEmail = email.trim().toLowerCase();
  return {
    email: normalizedEmail,
    displayName: deriveDisplayNameFromEmail(normalizedEmail),
    initial: deriveInitialFromEmail(normalizedEmail),
    mode,
    signedInAt: now.toISOString(),
  };
}

export function parseStoredAuthUser(raw: string | null): AuthUser | null {
  if (!raw) {
    return null;
  }
  try {
    const parsed = JSON.parse(raw) as Partial<AuthUser> | null;
    if (
      !parsed ||
      typeof parsed.email !== 'string' ||
      !EMAIL_PATTERN.test(parsed.email.trim())
    ) {
      return null;
    }
    const email = parsed.email.trim().toLowerCase();
    const mode: AuthMode = parsed.mode === 'signup' ? 'signup' : 'signin';
    return {
      email,
      displayName:
        typeof parsed.displayName === 'string' && parsed.displayName.trim()
          ? parsed.displayName.trim()
          : deriveDisplayNameFromEmail(email),
      initial:
        typeof parsed.initial === 'string' && parsed.initial.trim()
          ? parsed.initial.trim().charAt(0).toUpperCase()
          : deriveInitialFromEmail(email),
      mode,
      signedInAt:
        typeof parsed.signedInAt === 'string' && parsed.signedInAt
          ? parsed.signedInAt
          : new Date(0).toISOString(),
    };
  } catch {
    return null;
  }
}

export function shouldShowSignInReminder(
  user: AuthUser | null,
  dismissedFlag: string | null
): boolean {
  return user === null && dismissedFlag !== '1';
}
