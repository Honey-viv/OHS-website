export type AuthMode = 'signin' | 'signup';

export type PreferredLocation = 'gurugram' | 'himachal' | '';
export type UserRole = 'customer' | 'employee' | 'branch_manager' | 'super_admin';
export type UserBranch = 'gurugram' | 'una' | 'all' | '';
export type InquiryStatus = 'new' | 'contacted' | 'in_progress' | 'resolved' | 'closed';
export type InquiryPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface AuthUser {
  id?: string;
  email: string;
  username?: string;
  displayName: string;
  initial: string;
  phone?: string;
  preferredLocation?: PreferredLocation;
  role?: UserRole;
  branch?: UserBranch;
  isActive?: boolean;
  mode: AuthMode;
  signedInAt: string;
  createdAt?: string;
  inquiryCount?: number;
}

export interface UserInquiry {
  _id: string;
  fullName: string;
  service: string;
  serviceId?: string;
  message: string;
  deskId?: string;
  deskDisplay?: string;
  branch?: 'gurugram' | 'una';
  language?: string;
  status: InquiryStatus;
  priority?: InquiryPriority;
  isAssigned?: boolean;
  createdAt: string;
  updatedAt?: string;
  contactedAt?: string | null;
  resolvedAt?: string | null;
  closedAt?: string | null;
}

export interface ProfileUpdateInput {
  username: string;
  phone: string;
  preferredLocation: PreferredLocation;
}

export interface PasswordUpdateInput {
  currentPassword: string;
  newPassword: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  role: string;
  serviceTag: string;
  rating: number;
  quote: string;
  status?: 'pending' | 'approved' | 'rejected';
  createdAt?: string;
}

export interface ReviewSubmissionInput {
  name: string;
  role: string;
  serviceTag: string;
  rating: number;
  quote: string;
}

export interface AuthCredentialsInput {
  username?: string;
  email: string;
  password: string;
}

export interface AuthValidationMessages {
  usernameRequired?: string;
  usernameTooShort?: string;
  emailRequired: string;
  emailInvalid: string;
  passwordRequired: string;
  passwordTooShort: string;
}

export interface AuthValidationErrors {
  username?: string;
  email?: string;
  password?: string;
}

export const AUTH_STORAGE_KEY = 'ohs-auth-user';
export const REMINDER_DISMISSED_KEY = 'ohs-signin-reminder-dismissed';
export const REMINDER_DELAY_MS = 10000;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const DEFAULT_VALIDATION_MESSAGES: AuthValidationMessages = {
  usernameRequired: 'Please enter a username.',
  usernameTooShort: 'Username must be at least 2 characters.',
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
  messages: AuthValidationMessages = DEFAULT_VALIDATION_MESSAGES,
  mode: AuthMode = 'signin'
): AuthValidationErrors {
  const errors: AuthValidationErrors = {};
  const username = (input.username ?? '').trim();
  const email = input.email.trim();
  const password = input.password;

  if (mode === 'signup') {
    if (!username) {
      errors.username = messages.usernameRequired || DEFAULT_VALIDATION_MESSAGES.usernameRequired;
    } else if (username.length < 2) {
      errors.username = messages.usernameTooShort || DEFAULT_VALIDATION_MESSAGES.usernameTooShort;
    }
  }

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
  return Boolean(errors.username || errors.email || errors.password);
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
    const user: AuthUser = {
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
    if (typeof parsed.id === 'string' && parsed.id) {
      user.id = parsed.id;
    }
    if (typeof parsed.createdAt === 'string' && parsed.createdAt) {
      user.createdAt = parsed.createdAt;
    }
    if (typeof parsed.inquiryCount === 'number') {
      user.inquiryCount = parsed.inquiryCount;
    }
    return user;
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

export interface ApiAuthResponse {
  user: AuthUser;
}

export class ApiAuthError extends Error {
  field?: 'username' | 'email' | 'password' | 'otp' | 'newPassword';

  constructor(
    message: string,
    field?: 'username' | 'email' | 'password' | 'otp' | 'newPassword'
  ) {
    super(message);
    this.name = 'ApiAuthError';
    this.field = field;
  }
}

function getApiBaseUrl(): string {
  const env = (import.meta as { env?: { VITE_API_BASE_URL?: string } }).env;
  return env?.VITE_API_BASE_URL ? env.VITE_API_BASE_URL.replace(/\/+$/, '') : '';
}

export async function apiAuthRequest(
  mode: AuthMode,
  input: AuthCredentialsInput
): Promise<ApiAuthResponse> {
  const endpoint = `${getApiBaseUrl()}/api/auth/${mode === 'signup' ? 'signup' : 'signin'}`;
  const response = await fetch(endpoint, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...(mode === 'signup' ? { username: (input.username ?? '').trim() } : {}),
      email: input.email.trim(),
      password: input.password,
    }),
  });

  const data = (await response.json().catch(() => ({}))) as {
    user?: AuthUser;
    error?: string;
    field?: 'username' | 'email' | 'password';
  };

  if (!response.ok || !data.user) {
    throw new ApiAuthError(
      data.error || 'Authentication failed. Please try again.',
      data.field || 'password'
    );
  }

  return {
    user: data.user,
  };
}

export type ProfileLookupResult =
  | { status: 'ok'; user: AuthUser }
  | { status: 'unauthorized' }
  | { status: 'error' };

export async function fetchAuthenticatedProfile(): Promise<ProfileLookupResult> {
  try {
    const endpoint = `${getApiBaseUrl()}/api/auth/me`;
    const response = await fetch(endpoint, {
      method: 'GET',
      credentials: 'include',
    });

    if (response.status === 401 || response.status === 404) {
      return { status: 'unauthorized' };
    }

    if (!response.ok) {
      return { status: 'error' };
    }

    const data = (await response.json().catch(() => ({}))) as { user?: AuthUser };
    if (!data.user || typeof data.user.email !== 'string') {
      return { status: 'error' };
    }

    return { status: 'ok', user: data.user };
  } catch {
    return { status: 'error' };
  }
}

export async function apiForgotPassword(email: string): Promise<string> {
  const endpoint = `${getApiBaseUrl()}/api/auth/forgot-password`;
  const response = await fetch(endpoint, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest',
    },
    body: JSON.stringify({ email: email.trim() }),
  });

  const data = (await response.json().catch(() => ({}))) as {
    ok?: boolean;
    message?: string;
    error?: string;
    field?: 'email';
  };

  if (!response.ok) {
    throw new ApiAuthError(
      data.error || 'Unable to send reset code. Please try again.',
      data.field || 'email'
    );
  }

  return data.message || 'If an account exists for this email, a 6-digit reset code has been sent.';
}

export async function apiResetPassword(input: {
  email: string;
  otp: string;
  newPassword: string;
}): Promise<string> {
  const endpoint = `${getApiBaseUrl()}/api/auth/reset-password`;
  const response = await fetch(endpoint, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest',
    },
    body: JSON.stringify({
      email: input.email.trim(),
      otp: input.otp.trim(),
      newPassword: input.newPassword,
    }),
  });

  const data = (await response.json().catch(() => ({}))) as {
    ok?: boolean;
    message?: string;
    error?: string;
    field?: 'email' | 'otp' | 'newPassword';
  };

  if (!response.ok) {
    throw new ApiAuthError(
      data.error || 'Unable to reset password. Please try again.',
      data.field || 'otp'
    );
  }

  return data.message || 'Password reset successfully. You can now sign in.';
}

export async function apiSignOut(): Promise<void> {
  try {
    const endpoint = `${getApiBaseUrl()}/api/auth/signout`;
    await fetch(endpoint, {
      method: 'POST',
      credentials: 'include',
    });
  } catch {
  }
}

export async function fetchMyInquiries(): Promise<UserInquiry[]> {
  const endpoint = `${getApiBaseUrl()}/api/inquiries`;
  const response = await fetch(endpoint, {
    method: 'GET',
    credentials: 'include',
  });
  const data = (await response.json().catch(() => ({}))) as {
    inquiries?: UserInquiry[];
    error?: string;
  };
  if (!response.ok) {
    throw new Error(data.error || 'Failed to load inquiries.');
  }
  return Array.isArray(data.inquiries) ? data.inquiries : [];
}

export async function updateUserProfile(
  input: ProfileUpdateInput
): Promise<AuthUser> {
  const endpoint = `${getApiBaseUrl()}/api/auth/me`;
  const response = await fetch(endpoint, {
    method: 'PATCH',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      username: input.username.trim(),
      phone: input.phone.trim(),
      preferredLocation: input.preferredLocation,
    }),
  });
  const data = (await response.json().catch(() => ({}))) as {
    user?: AuthUser;
    error?: string;
    field?: string;
  };
  if (!response.ok || !data.user) {
    throw new Error(data.error || 'Failed to update profile.');
  }
  return data.user;
}

export async function updateUserPassword(
  input: PasswordUpdateInput
): Promise<void> {
  const endpoint = `${getApiBaseUrl()}/api/auth/password`;
  const response = await fetch(endpoint, {
    method: 'PATCH',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(input),
  });
  const data = (await response.json().catch(() => ({}))) as {
    ok?: boolean;
    error?: string;
  };
  if (!response.ok) {
    throw new Error(data.error || 'Failed to update password.');
  }
}

export async function fetchApprovedReviews(): Promise<CustomerReview[]> {
  try {
    const endpoint = `${getApiBaseUrl()}/api/reviews`;
    const response = await fetch(endpoint, { method: 'GET' });
    if (!response.ok) {
      return [];
    }
    const data = (await response.json().catch(() => ({}))) as {
      reviews?: CustomerReview[];
    };
    return Array.isArray(data.reviews) ? data.reviews : [];
  } catch {
    return [];
  }
}

export async function fetchMyReviews(): Promise<CustomerReview[]> {
  try {
    const endpoint = `${getApiBaseUrl()}/api/reviews/mine`;
    const response = await fetch(endpoint, {
      method: 'GET',
      credentials: 'include',
    });
    if (!response.ok) {
      return [];
    }
    const data = (await response.json().catch(() => ({}))) as {
      reviews?: CustomerReview[];
    };
    return Array.isArray(data.reviews) ? data.reviews : [];
  } catch {
    return [];
  }
}

export async function submitCustomerReview(
  input: ReviewSubmissionInput
): Promise<CustomerReview> {
  const endpoint = `${getApiBaseUrl()}/api/reviews`;
  const response = await fetch(endpoint, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: input.name.trim(),
      role: input.role.trim(),
      serviceTag: input.serviceTag.trim(),
      rating: input.rating,
      quote: input.quote.trim(),
    }),
  });
  const data = (await response.json().catch(() => ({}))) as {
    review?: CustomerReview;
    error?: string;
  };
  if (!response.ok || !data.review) {
    throw new Error(data.error || 'Failed to submit review.');
  }
  return data.review;
}
