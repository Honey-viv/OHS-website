import {
  Calendar,
  CheckCircle2,
  ClipboardList,
  Clock,
  LogOut,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Save,
  User,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { LivePulseDot } from '../components/LivePulseDot';
import { SITE_CONFIG } from '../config/siteConfig';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';
import {
  fetchMyInquiries,
  type PreferredLocation,
  type UserInquiry,
} from '../utils/auth';
import { buildServiceWhatsAppUrl } from '../utils/showcaseAndForm';

interface ProfilePageProps {
  onRequestService: (serviceTitle?: string) => void;
}

type InquiryFilter = 'all' | 'new' | 'contacted' | 'in_progress' | 'resolved' | 'closed';

function formatDate(isoString?: string): string {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function ProfilePage({ onRequestService }: ProfilePageProps) {
  const { t } = useLanguage();
  const { user, authChecked, openAuthModal, updateProfile, signOut, showToast } = useAuth();

  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredLocation, setPreferredLocation] = useState<PreferredLocation>('');
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileSuccess, setProfileSuccess] = useState<string | null>(null);

  const [inquiries, setInquiries] = useState<UserInquiry[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);
  const [filter, setFilter] = useState<InquiryFilter>('all');

  useEffect(() => {
    if (!user) {
      setInquiries([]);
      return;
    }
    setUsername(user.username || user.displayName || '');
    setPhone(user.phone || '');
    setPreferredLocation(user.preferredLocation || '');
  }, [user]);

  useEffect(() => {
    if (!user) {
      return;
    }
    let cancelled = false;
    setLoadingInquiries(true);
    void fetchMyInquiries()
      .then((list) => {
        if (!cancelled) {
          setInquiries(list);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setInquiries([]);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoadingInquiries(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [user]);

  const handleSaveProfile = async (event: FormEvent) => {
    event.preventDefault();
    if (profileSaving) return;

    setProfileError(null);
    setProfileSuccess(null);

    if (username.trim().length < 2) {
      setProfileError(t.auth.validation.usernameTooShort);
      return;
    }

    setProfileSaving(true);
    try {
      await updateProfile({
        username: username.trim(),
        phone: phone.trim(),
        preferredLocation,
      });
      setProfileSuccess(t.profile.profileSavedMessage);
      showToast(t.profile.profileSavedMessage);
    } catch (error) {
      setProfileError(
        error instanceof Error ? error.message : 'Failed to update profile.'
      );
    } finally {
      setProfileSaving(false);
    }
  };

  if (authChecked && !user) {
    return (
      <div className="pb-20">
        <section className="border-b border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#0E1C22] transition-colors duration-300">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
            <p className="font-mono text-xs font-medium text-left text-[#9E747E] dark:text-[#D6AEB6]">
              {t.profile.eyebrow}
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#0F242C] dark:text-[#F1F6F8] max-w-3xl">
              {t.profile.heading}
            </h1>
            <p className="mt-4 text-base text-[#4A626D] dark:text-[#A5BBC6] max-w-2xl">
              {t.profile.intro}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-xl px-4 sm:px-6 pt-12">
          <div className="rounded-2xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-8 text-center shadow-sm">
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#166880]/12 dark:bg-[#2C94B0]/20 text-[#166880] dark:text-[#6CC4DC]">
              <User className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
              {t.profile.signedOutTitle}
            </h2>
            <p className="mt-2 text-sm text-[#4A626D] dark:text-[#9AB1BC]">
              {t.profile.signedOutBody}
            </p>
            <button
              type="button"
              onClick={() => openAuthModal('signup')}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-6 py-3 text-sm font-semibold text-white transition-colors"
            >
              <span>{t.profile.signedOutCta}</span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  const totalCount = inquiries.length;
  const activeCount = inquiries.filter(
    (item) => item.status !== 'resolved' && item.status !== 'closed'
  ).length;
  const resolvedCount = inquiries.filter(
    (item) => item.status === 'resolved' || item.status === 'closed'
  ).length;
  const filteredInquiries =
    filter === 'all'
      ? inquiries
      : inquiries.filter((item) => item.status === filter);

  const statusBadgeClasses = (status: UserInquiry['status']) => {
    if (status === 'resolved') {
      return 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25';
    }
    if (status === 'closed') {
      return 'bg-slate-500/12 text-slate-700 dark:text-slate-300 border-slate-500/25';
    }
    if (status === 'in_progress') {
      return 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/25';
    }
    if (status === 'contacted') {
      return 'bg-[#166880]/12 text-[#0D5C75] dark:text-[#6CC4DC] border-[#166880]/25';
    }
    return 'bg-[#F27D16]/12 text-[#C25E07] dark:text-[#FDBA74] border-[#F27D16]/25';
  };

  const statusLabel = (status: UserInquiry['status']) => {
    if (status === 'resolved') return t.profile.statusResolved;
    if (status === 'closed') return t.profile.statusClosed;
    if (status === 'in_progress') return t.profile.statusInProgress;
    if (status === 'contacted') return t.profile.statusContacted;
    return t.profile.statusNew;
  };

  const statusDescription = (status: UserInquiry['status']) => {
    if (status === 'resolved') return t.profile.statusDescResolved;
    if (status === 'closed') return t.profile.statusDescClosed;
    if (status === 'in_progress') return t.profile.statusDescInProgress;
    if (status === 'contacted') return t.profile.statusDescContacted;
    return t.profile.statusDescNew;
  };

  return (
    <div className="pb-20">
      <section className="border-b border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#0E1C22] transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs font-medium text-left text-[#9E747E] dark:text-[#D6AEB6]">
              {t.profile.eyebrow}
            </p>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#166880] px-3 py-1 font-mono text-[11px] font-semibold text-white">
              <LivePulseDot />
              <span>{SITE_CONFIG.supportMotif}</span>
            </span>
          </div>

          <div className="mt-5 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4 min-w-0">
              <div
                aria-hidden="true"
                className="inline-flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-[#166880] text-2xl font-bold text-white shrink-0 shadow-sm"
              >
                {user?.initial || 'U'}
              </div>
              <div className="min-w-0">
                <h1 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#0F242C] dark:text-[#F1F6F8] truncate">
                  {user?.displayName || ''}
                </h1>
                <p className="mt-0.5 text-sm text-[#4A626D] dark:text-[#9AB1BC] truncate">
                  {user?.email || ''}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-[#9E747E] dark:text-[#D6AEB6]">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {t.profile.memberSinceLabel}: {formatDate(user?.createdAt)}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-[#F8FAFB] dark:bg-[#112026] px-4 py-2.5 text-center">
                  <p className="font-mono text-lg font-bold text-[#0F242C] dark:text-white tabular-nums">
                    {totalCount}
                  </p>
                  <p className="text-[11px] text-[#4A626D] dark:text-[#9AB1BC]">
                    {t.profile.totalRequestsLabel}
                  </p>
                </div>
                <div className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-[#F8FAFB] dark:bg-[#112026] px-4 py-2.5 text-center">
                  <p className="font-mono text-lg font-bold text-[#F27D16] tabular-nums">
                    {activeCount}
                  </p>
                  <p className="text-[11px] text-[#4A626D] dark:text-[#9AB1BC]">
                    {t.profile.activeRequestsLabel}
                  </p>
                </div>
                <div className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-[#F8FAFB] dark:bg-[#112026] px-4 py-2.5 text-center">
                  <p className="font-mono text-lg font-bold text-[#166880] dark:text-[#6CC4DC] tabular-nums">
                    {resolvedCount}
                  </p>
                  <p className="text-[11px] text-[#4A626D] dark:text-[#9AB1BC]">
                    {t.profile.resolvedRequestsLabel}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={signOut}
                className="inline-flex items-center gap-2 rounded-lg border border-[#DDE6EA] dark:border-[#243E49] bg-white dark:bg-[#112026] hover:border-[#F27D16] hover:text-[#F27D16] px-4 py-2.5 text-sm font-semibold text-[#0F242C] dark:text-[#E6F1F5] transition-colors"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>{t.auth.signOutButton}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-6 sm:p-7 transition-colors duration-300">
              <div className="flex items-center gap-2 text-xs font-mono text-[#9E747E] dark:text-[#D6AEB6]">
                <User className="h-4 w-4 text-[#166880] dark:text-[#6CC4DC]" aria-hidden="true" />
                <span>{t.profile.detailsHeading}</span>
              </div>
              <p className="mt-1.5 text-sm text-[#4A626D] dark:text-[#9AB1BC]">
                {t.profile.detailsIntro}
              </p>

              <form onSubmit={handleSaveProfile} noValidate className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="profile-username"
                    className="block text-sm font-semibold text-[#0F242C] dark:text-[#F1F6F8]"
                  >
                    {t.auth.usernameLabel}
                  </label>
                  <div className="relative mt-1.5">
                    <User
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5D7580] dark:text-[#7D99A6]"
                      aria-hidden="true"
                    />
                    <input
                      id="profile-username"
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder={t.auth.usernamePlaceholder}
                      className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#284552] bg-white dark:bg-[#0B1519] pl-9 pr-3.5 py-2.5 text-sm text-[#0F242C] dark:text-[#F1F6F8] placeholder:text-[#7A929D] focus:border-[#166880] focus:outline-none focus:ring-2 focus:ring-[#166880]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="profile-phone"
                    className="block text-sm font-semibold text-[#0F242C] dark:text-[#F1F6F8]"
                  >
                    {t.profile.phoneLabel}
                  </label>
                  <div className="relative mt-1.5">
                    <Phone
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5D7580] dark:text-[#7D99A6]"
                      aria-hidden="true"
                    />
                    <input
                      id="profile-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.profile.phonePlaceholder}
                      className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#284552] bg-white dark:bg-[#0B1519] pl-9 pr-3.5 py-2.5 text-sm text-[#0F242C] dark:text-[#F1F6F8] placeholder:text-[#7A929D] focus:border-[#166880] focus:outline-none focus:ring-2 focus:ring-[#166880]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="profile-office"
                    className="block text-sm font-semibold text-[#0F242C] dark:text-[#F1F6F8]"
                  >
                    {t.profile.preferredOfficeLabel}
                  </label>
                  <div className="relative mt-1.5">
                    <MapPin
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5D7580] dark:text-[#7D99A6]"
                      aria-hidden="true"
                    />
                    <select
                      id="profile-office"
                      value={preferredLocation}
                      onChange={(e) =>
                        setPreferredLocation(e.target.value as PreferredLocation)
                      }
                      className="w-full rounded-lg border border-[#CBD8DE] dark:border-[#284552] bg-white dark:bg-[#0B1519] pl-9 pr-3.5 py-2.5 text-sm text-[#0F242C] dark:text-[#F1F6F8] focus:border-[#166880] focus:outline-none focus:ring-2 focus:ring-[#166880]/20"
                    >
                      <option value="">{t.profile.officeNoneOption}</option>
                      <option value="gurugram">{t.profile.officeGurugramOption}</option>
                      <option value="himachal">{t.profile.officeHimachalOption}</option>
                    </select>
                  </div>
                </div>

                {profileError && (
                  <p
                    role="alert"
                    className="text-xs font-medium text-red-600 dark:text-red-400"
                  >
                    {profileError}
                  </p>
                )}

                {profileSuccess && (
                  <p
                    role="status"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{profileSuccess}</span>
                  </p>
                )}

                <button
                  type="submit"
                  disabled={profileSaving}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#166880] hover:bg-[#0D5C75] px-4 py-2.5 text-sm font-semibold text-white transition-colors"
                >
                  <Save className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {profileSaving
                      ? t.profile.savingProfileButton
                      : t.profile.saveProfileButton}
                  </span>
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-6 sm:p-7 transition-colors duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#9E747E] dark:text-[#D6AEB6]">
                    <ClipboardList
                      className="h-4 w-4 text-[#F27D16]"
                      aria-hidden="true"
                    />
                    <span>{t.profile.inquiriesHeading}</span>
                  </div>
                  <p className="mt-1 text-sm text-[#4A626D] dark:text-[#9AB1BC]">
                    {t.profile.inquiriesIntro}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onRequestService()}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors whitespace-nowrap self-start sm:self-auto"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>{t.profile.newInquiryButton}</span>
                </button>
              </div>

              <div className="mt-5 inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#DDE6EA] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] p-1">
                {(
                  [
                    { id: 'all', label: t.profile.filterAll },
                    { id: 'new', label: t.profile.statusNew },
                    { id: 'contacted', label: t.profile.statusContacted },
                    { id: 'in_progress', label: t.profile.statusInProgress },
                    { id: 'resolved', label: t.profile.statusResolved },
                    { id: 'closed', label: t.profile.statusClosed },
                  ] as const
                ).map((tab) => {
                  const isSelected = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setFilter(tab.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        isSelected
                          ? 'bg-[#166880] text-white'
                          : 'text-[#4A626D] dark:text-[#9AB1BC] hover:text-[#0F242C] dark:hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {loadingInquiries ? (
                <div className="py-12 text-center text-sm text-[#4A626D] dark:text-[#9AB1BC]">
                  {t.profile.loadingInquiries}
                </div>
              ) : filteredInquiries.length === 0 ? (
                <div className="mt-6 rounded-xl border border-dashed border-[#CBD8DE] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] p-8 text-center">
                  <ClipboardList
                    className="mx-auto h-8 w-8 text-[#166880] dark:text-[#6CC4DC]"
                    aria-hidden="true"
                  />
                  <h2 className="mt-3 font-display text-lg font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                    {t.profile.emptyInquiriesTitle}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#4A626D] dark:text-[#9AB1BC] max-w-md mx-auto">
                    {t.profile.emptyInquiriesBody}
                  </p>
                  <button
                    type="button"
                    onClick={() => onRequestService()}
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
                  >
                    <span>{t.profile.emptyInquiriesCta}</span>
                  </button>
                </div>
              ) : (
                <div className="mt-6 space-y-4">
                  {filteredInquiries.map((item) => {
                    const deskPhone =
                      SITE_CONFIG.contact.phones.find((p) => p.id === item.deskId) ||
                      SITE_CONFIG.contact.phones[0];
                    return (
                      <article
                        key={item._id}
                        className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-[#F8FAFB] dark:bg-[#0B1519] p-4 sm:p-5 transition-colors"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-display text-lg font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                                {item.service}
                              </h3>
                              <span
                                title={item._id}
                                className="font-mono text-[11px] text-[#5D7580] dark:text-[#8CA4B0]"
                              >
                                {t.profile.inquiryIdLabel}: #{item._id.slice(-6).toUpperCase()}
                              </span>
                            </div>
                            <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-xs text-[#4A626D] dark:text-[#9AB1BC]">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                                {t.profile.submittedLabel}: {formatDate(item.createdAt)}
                              </span>
                              {item.updatedAt && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span>
                                    {t.profile.updatedLabel}: {formatDate(item.updatedAt)}
                                  </span>
                                </>
                              )}
                              <span aria-hidden="true">·</span>
                              <span>
                                {t.profile.deskLabel}: {item.deskDisplay || deskPhone.display}
                              </span>
                            </p>
                          </div>

                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusBadgeClasses(
                              item.status
                            )}`}
                          >
                            {statusLabel(item.status)}
                          </span>
                        </div>

                        <p className="mt-2 text-xs font-medium text-[#0D5C75] dark:text-[#6CC4DC]">
                          {statusDescription(item.status)}
                          {item.isAssigned && item.status !== 'resolved' && item.status !== 'closed'
                            ? ` · ${t.profile.assignedToTeamLabel}`
                            : ''}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-[#2D454F] dark:text-[#CFE0E7]">
                          {item.message}
                        </p>

                        <div className="mt-4 pt-3 border-t border-[#DDE6EA] dark:border-[#1E343D] flex flex-wrap items-center justify-between gap-3">
                          <span className="text-xs text-[#4A626D] dark:text-[#9AB1BC]">
                            {item.fullName}
                          </span>
                          <a
                            href={buildServiceWhatsAppUrl(deskPhone.digits, item.service)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#166880] dark:text-[#6CC4DC] hover:text-[#F27D16] dark:hover:text-[#F27D16] transition-colors"
                          >
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t.profile.followUpWhatsapp}</span>
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
