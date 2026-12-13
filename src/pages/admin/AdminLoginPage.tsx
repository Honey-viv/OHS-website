import { ArrowLeft, Eye, EyeOff, Lock, Mail, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  ApiAuthError,
  apiForgotPassword,
  apiResetPassword,
  hasAuthValidationErrors,
  validateAuthCredentials,
} from '../../utils/auth';

interface AdminLoginPageProps {
  onSuccess: () => void;
  onBackToSite: () => void;
}

export function AdminLoginPage({ onSuccess, onBackToSite }: AdminLoginPageProps) {
  const { user, authenticate, signOut, showToast } = useAuth();
  const [step, setStep] = useState<'login' | 'forgot' | 'verify'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const isNonStaffSignedIn = Boolean(user && (!user.role || user.role === 'customer'));

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting) return;

    const validation = validateAuthCredentials({ email, password });
    if (hasAuthValidationErrors(validation)) {
      setError(validation.email || validation.password || 'Invalid credentials.');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const signedInUser = await authenticate('signin', { email, password });
      if (!signedInUser.role || signedInUser.role === 'customer') {
        setError('This account does not have staff or administrator permissions.');
        return;
      }
      onSuccess();
    } catch (err) {
      if (err instanceof ApiAuthError) {
        setError(err.message);
      } else {
        setError('Unable to reach server. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleSendResetCode = async (event?: FormEvent) => {
    event?.preventDefault();
    if (submitting) return;
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    setError(null);
    setInfo(null);
    try {
      const msg = await apiForgotPassword(email);
      setInfo(msg);
      setStep('verify');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send reset code.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    if (!/^\d{6}$/.test(otp.trim())) {
      setError('Please enter the 6-digit verification code.');
      return;
    }
    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const msg = await apiResetPassword({ email, otp, newPassword });
      setOtp('');
      setNewPassword('');
      setPassword('');
      setStep('login');
      setInfo(msg);
      showToast(msg);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reset password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8FAFB] dark:bg-[#0B1519] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-7 shadow-xl">
        <div className="flex items-center gap-3 pb-4 border-b border-[#DDE6EA] dark:border-[#1E343D]">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D5C75] text-white shrink-0">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#F27D16]">
              Odd Hours Solutions
            </p>
            <h1 className="font-display text-xl font-semibold text-[#0F242C] dark:text-white">
              {step === 'login' ? 'Staff & Admin Portal' : 'Reset Staff Password'}
            </h1>
          </div>
        </div>

        {isNonStaffSignedIn ? (
          <div className="mt-5 space-y-4">
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 flex items-start gap-3">
              <ShieldAlert className="h-5 w-5 text-amber-600 dark:text-amber-300 shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed text-[#0F242C] dark:text-[#F1F6F8]">
                <p className="font-semibold">Access Restricted</p>
                <p className="mt-1 text-[#4A626D] dark:text-[#9AB1BC]">
                  You are currently signed in as customer <strong>{user?.email}</strong>. Sign out
                  to authenticate with an authorized staff or administrator account.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={signOut}
              className="w-full rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-4 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              Sign Out & Switch Account
            </button>
          </div>
        ) : step === 'login' ? (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            {info && (
              <p className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-300">
                {info}
              </p>
            )}

            <div>
              <label
                htmlFor="admin-login-email"
                className="block text-xs font-semibold text-[#1E3742] dark:text-[#CFE0E7] mb-1"
              >
                Staff Email
              </label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5D7580]"
                  aria-hidden="true"
                />
                <input
                  id="admin-login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@oddhourssolutions.in"
                  className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] pl-9 pr-3 py-2.5 text-sm text-[#0F242C] dark:text-[#F1F6F8] focus:border-[#166880] focus:outline-none focus:ring-2 focus:ring-[#166880]/20"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <label
                  htmlFor="admin-login-password"
                  className="block text-xs font-semibold text-[#1E3742] dark:text-[#CFE0E7]"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setError(null);
                    setInfo(null);
                    setStep('forgot');
                  }}
                  className="text-xs font-semibold text-[#166880] dark:text-[#6CC4DC] hover:text-[#F27D16]"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5D7580]"
                  aria-hidden="true"
                />
                <input
                  id="admin-login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] pl-9 pr-9 py-2.5 text-sm text-[#0F242C] dark:text-[#F1F6F8] focus:border-[#166880] focus:outline-none focus:ring-2 focus:ring-[#166880]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center text-[#5D7580]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-[#0D5C75] hover:bg-[#09475B] px-4 py-2.5 text-sm font-semibold text-white transition-colors disabled:opacity-50"
            >
              {submitting ? 'Signing In...' : 'Sign In to Admin Dashboard'}
            </button>
          </form>
        ) : step === 'forgot' ? (
          <form onSubmit={handleSendResetCode} noValidate className="mt-5 space-y-4">
            <p className="text-xs text-[#4A626D] dark:text-[#9AB1BC]">
              Enter your registered email to receive a 6-digit password reset code.
            </p>
            <div>
              <label
                htmlFor="admin-forgot-email"
                className="block text-xs font-semibold text-[#1E3742] dark:text-[#CFE0E7] mb-1"
              >
                Staff Email
              </label>
              <input
                id="admin-forgot-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@oddhourssolutions.in"
                className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-3 py-2.5 text-sm text-[#0F242C] dark:text-[#F1F6F8]"
              />
            </div>
            {error && (
              <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
            >
              {submitting ? 'Sending Code...' : 'Send Reset Code'}
            </button>
            <button
              type="button"
              onClick={() => {
                setError(null);
                setStep('login');
              }}
              className="w-full text-xs font-semibold text-[#4A626D] dark:text-[#9AB1BC] hover:text-[#166880]"
            >
              Back to Sign In
            </button>
          </form>
        ) : (
          <form onSubmit={handleResetSubmit} noValidate className="mt-5 space-y-4">
            {info && (
              <p className="rounded-lg border border-[#166880]/25 bg-[#166880]/10 px-3 py-2 text-xs text-[#0D5C75] dark:text-[#6CC4DC]">
                {info}
              </p>
            )}
            <div>
              <label
                htmlFor="admin-reset-otp"
                className="block text-xs font-semibold text-[#1E3742] dark:text-[#CFE0E7] mb-1"
              >
                6-Digit Verification Code
              </label>
              <input
                id="admin-reset-otp"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="123456"
                className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-3 py-2.5 font-mono text-sm tracking-widest text-[#0F242C] dark:text-[#F1F6F8]"
              />
            </div>
            <div>
              <label
                htmlFor="admin-reset-password"
                className="block text-xs font-semibold text-[#1E3742] dark:text-[#CFE0E7] mb-1"
              >
                New Password
              </label>
              <input
                id="admin-reset-password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] px-3 py-2.5 text-sm text-[#0F242C] dark:text-[#F1F6F8]"
              />
            </div>
            {error && (
              <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
            >
              {submitting ? 'Resetting...' : 'Reset Password'}
            </button>
            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                disabled={submitting}
                onClick={() => void handleSendResetCode()}
                className="font-semibold text-[#166880] dark:text-[#6CC4DC] hover:text-[#F27D16]"
              >
                Resend code
              </button>
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  setStep('login');
                }}
                className="font-semibold text-[#4A626D] dark:text-[#9AB1BC]"
              >
                Back to Sign In
              </button>
            </div>
          </form>
        )}

        <div className="mt-5 pt-4 border-t border-[#DDE6EA] dark:border-[#1E343D] text-center">
          <button
            type="button"
            onClick={onBackToSite}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A626D] dark:text-[#9AB1BC] hover:text-[#166880] dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Return to Odd Hours Solutions Website</span>
          </button>
        </div>
      </div>
    </div>
  );
}
