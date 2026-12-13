import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  apiAuthRequest,
  apiSignOut,
  fetchAuthenticatedProfile,
  REMINDER_DELAY_MS,
  REMINDER_DISMISSED_KEY,
  shouldShowSignInReminder,
  updateUserProfile,
  type AuthCredentialsInput,
  type AuthMode,
  type AuthUser,
  type ProfileUpdateInput,
} from '../utils/auth';

type PendingAuthCallback = () => void;

interface AuthContextValue {
  user: AuthUser | null;
  authChecked: boolean;
  modalOpen: boolean;
  modalMode: AuthMode;
  modalPromptReason: 'timer' | 'service' | 'manual';
  toastMessage: string | null;
  openAuthModal: (mode?: AuthMode, onSuccess?: PendingAuthCallback, reason?: 'timer' | 'service' | 'manual') => void;
  closeAuthModal: () => void;
  setModalMode: (mode: AuthMode) => void;
  authenticate: (mode: AuthMode, credentials: AuthCredentialsInput) => Promise<AuthUser>;
  updateProfile: (input: ProfileUpdateInput) => Promise<AuthUser>;
  signOut: () => void;
  refreshProfile: () => Promise<void>;
  showToast: (message: string) => void;
  dismissToast: () => void;
  requireAuthForAction: (action: PendingAuthCallback) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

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

function persistReminderDismissed(): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.sessionStorage.setItem(REMINDER_DISMISSED_KEY, '1');
  } catch {
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const { t } = useLanguage();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<AuthMode>('signup');
  const [modalPromptReason, setModalPromptReason] = useState<'timer' | 'service' | 'manual'>('timer');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const pendingActionRef = useRef<PendingAuthCallback | null>(null);
  const toastTimerRef = useRef<number | null>(null);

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

  const dismissToast = useCallback(() => {
    setToastMessage(null);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const refreshProfile = useCallback(async () => {
    const result = await fetchAuthenticatedProfile();
    if (result.status === 'ok') {
      setUser(result.user);
    } else if (result.status === 'unauthorized') {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    void fetchAuthenticatedProfile().then((result) => {
      if (cancelled) return;
      if (result.status === 'ok') {
        setUser(result.user);
      } else if (result.status === 'unauthorized') {
        setUser(null);
      }
      setAuthChecked(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const openAuthModal = useCallback(
    (
      mode: AuthMode = 'signup',
      onSuccess?: PendingAuthCallback,
      reason: 'timer' | 'service' | 'manual' = 'manual'
    ) => {
      pendingActionRef.current = onSuccess ?? null;
      setModalMode(mode);
      setModalPromptReason(reason);
      setModalOpen(true);
    },
    []
  );

  const closeAuthModal = useCallback(() => {
    pendingActionRef.current = null;
    setModalOpen(false);
    persistReminderDismissed();
  }, []);

  useEffect(() => {
    const isOnAdminRoute =
      typeof window !== 'undefined' &&
      (window.location.hash.startsWith('#admin') ||
        window.location.pathname.startsWith('/admin'));
    if (
      !authChecked ||
      modalOpen ||
      isOnAdminRoute ||
      !shouldShowSignInReminder(user, readReminderDismissed())
    ) {
      return;
    }
    const timer = window.setTimeout(() => {
      if (shouldShowSignInReminder(user, readReminderDismissed())) {
        setModalMode('signup');
        setModalPromptReason('timer');
        setModalOpen(true);
      }
    }, REMINDER_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [authChecked, user, modalOpen]);

  const authenticate = useCallback(
    async (mode: AuthMode, credentials: AuthCredentialsInput): Promise<AuthUser> => {
      const { user: authUser } = await apiAuthRequest(mode, credentials);
      const profileResult = await fetchAuthenticatedProfile();
      const nextUser = profileResult.status === 'ok' ? profileResult.user : authUser;

      setUser(nextUser);
      setModalOpen(false);
      persistReminderDismissed();
      showToast(t.auth.signedInToast(nextUser.email));

      const pending = pendingActionRef.current;
      pendingActionRef.current = null;
      if (pending) {
        pending();
      }

      return nextUser;
    },
    [showToast, t.auth]
  );

  const updateProfile = useCallback(
    async (input: ProfileUpdateInput): Promise<AuthUser> => {
      const updated = await updateUserProfile(input);
      setUser(updated);
      return updated;
    },
    []
  );

  const signOut = useCallback(() => {
    void apiSignOut();
    pendingActionRef.current = null;
    setUser(null);
    showToast(t.auth.signedOutToast);
  }, [showToast, t.auth]);

  const requireAuthForAction = useCallback(
    (action: PendingAuthCallback) => {
      if (user) {
        action();
        return;
      }
      openAuthModal('signup', action, 'service');
    },
    [openAuthModal, user]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        authChecked,
        modalOpen,
        modalMode,
        modalPromptReason,
        toastMessage,
        openAuthModal,
        closeAuthModal,
        setModalMode,
        authenticate,
        updateProfile,
        signOut,
        refreshProfile,
        showToast,
        dismissToast,
        requireAuthForAction,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
