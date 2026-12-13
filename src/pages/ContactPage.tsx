import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { LivePulseDot } from '../components/LivePulseDot';
import { SITE_CONFIG } from '../config/siteConfig';
import { useAuth } from '../context/AuthContext';
import { SERVICES, type ServiceId } from '../data/siteData';
import {
  getLocalizedLocations,
  getLocalizedPhoneLabel,
  getLocalizedServices,
} from '../i18n/contentTranslations';
import { useLanguage } from '../i18n/LanguageContext';
import {
  buildWhatsAppInquiryUrl,
  hasWhatsAppValidationErrors,
  validateWhatsAppInquiry,
  type WhatsAppInquiryErrors,
} from '../utils/showcaseAndForm';

interface ContactPageProps {
  preselectedService?: string;
}

type LocationId = (typeof SITE_CONFIG.locations)[number]['id'];
type PhoneId = (typeof SITE_CONFIG.contact.phones)[number]['id'];

function resolveServiceId(value?: string): ServiceId {
  if (!value) return SERVICES[0].id;
  const byId = SERVICES.find((s) => s.id === value);
  if (byId) return byId.id;
  const byTitle = SERVICES.find((s) => s.title === value);
  if (byTitle) return byTitle.id;
  return SERVICES[0].id;
}

export function ContactPage({ preselectedService }: ContactPageProps) {
  const { language, t } = useLanguage();
  const { user, requireAuthForAction } = useAuth();
  const services = getLocalizedServices(language);
  const locations = getLocalizedLocations(language);

  const [activeLocationId, setActiveLocationId] =
    useState<LocationId>('gurugram');
  const headOffice = locations[0];
  const activeLocation =
    locations.find((loc) => loc.id === activeLocationId) ?? headOffice;

  const [fullName, setFullName] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId>(() =>
    resolveServiceId(preselectedService)
  );
  const [message, setMessage] = useState('');
  const [selectedDeskId, setSelectedDeskId] = useState<PhoneId>(
    SITE_CONFIG.contact.phones[0].id
  );
  const [errors, setErrors] = useState<WhatsAppInquiryErrors>({});
  const [preparedInquiry, setPreparedInquiry] = useState<{
    name: string;
    service: string;
    deskDisplay: string;
    whatsappUrl: string;
  } | null>(null);
  const hiddenLaunchAnchorRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setSelectedServiceId(resolveServiceId(preselectedService));
      setPreparedInquiry(null);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (user && !fullName.trim()) {
      const preferredName = user.username || user.displayName;
      if (preferredName) {
        setFullName(preferredName);
      }
    }
  }, [user, fullName]);

  const activeService =
    services.find((s) => s.id === selectedServiceId) ?? services[0];

  const activeDesk =
    SITE_CONFIG.contact.phones.find((p) => p.id === selectedDeskId) ??
    SITE_CONFIG.contact.phones[0];

  const handleQuickWhatsAppSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateWhatsAppInquiry(
      {
        fullName,
        service: activeService.title,
        message,
      },
      t.contact.validationErrors
    );
    setErrors(validation);
    if (hasWhatsAppValidationErrors(validation)) {
      return;
    }

    const whatsappUrl = buildWhatsAppInquiryUrl(activeDesk.digits, {
      fullName,
      service: activeService.title,
      message,
    });

    const submitInquiry = () => {
      setPreparedInquiry({
        name: fullName.trim(),
        service: activeService.title,
        deskDisplay: activeDesk.display,
        whatsappUrl,
      });

      if (hiddenLaunchAnchorRef.current) {
        hiddenLaunchAnchorRef.current.href = whatsappUrl;
        hiddenLaunchAnchorRef.current.click();
      }

      try {
        const env = (import.meta as { env?: { VITE_API_BASE_URL?: string } }).env;
        const apiBase = env?.VITE_API_BASE_URL ? env.VITE_API_BASE_URL.replace(/\/+$/, '') : '';
        void fetch(`${apiBase}/api/inquiries`, {
          method: 'POST',
          credentials: 'include',
          keepalive: true,
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            fullName: fullName.trim(),
            service: activeService.title,
            serviceId: activeService.id,
            message: message.trim(),
            deskId: activeDesk.id,
            deskDisplay: activeDesk.display,
            branch: user?.preferredLocation === 'himachal' ? 'una' : 'gurugram',
            phone: user?.phone || '',
            language,
            source: 'contact_form',
          }),
        }).catch(() => {
        });
      } catch {
      }
    };

    requireAuthForAction(submitInquiry);
  };

  return (
    <div className="pb-20">
      {/* Page Header */}
      <section className="border-b border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#0E1C22] transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs font-medium text-left text-[#9E747E] dark:text-[#D6AEB6]">
              {t.contact.eyebrow}
            </p>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#166880] px-3 py-1 font-mono text-[11px] font-semibold text-white">
              <LivePulseDot />
              <span>{SITE_CONFIG.supportMotif}</span>
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#0F242C] dark:text-[#F1F6F8] max-w-3xl">
            {t.contact.heading}
          </h1>
          <p className="mt-4 text-base text-[#4A626D] dark:text-[#A5BBC6] max-w-2xl">
            {t.contact.intro}
          </p>
        </div>
      </section>

      {/* Main 2-Column Layout: Left = Direct Contact + Quick WhatsApp | Right = Addresses + Dual-Location Maps */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Column (6 cols): Direct Contact Channels + Quick WhatsApp Message Box */}
          <div className="lg:col-span-6 space-y-6">
            {/* Direct Contact Channels Card */}
            <div className="rounded-2xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-6 sm:p-7 transition-colors duration-300">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-xs font-medium text-left text-[#9E747E] dark:text-[#D6AEB6]">
                  {t.contact.directChannelsEyebrow}
                </p>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#166880] px-3 py-1 font-mono text-[11px] font-semibold text-white">
                  <LivePulseDot />
                  <span>
                    {SITE_CONFIG.supportBadge} {t.contact.supportBadgeSuffix}
                  </span>
                </span>
              </div>

              <h2 className="mt-2 font-display text-2xl font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                {t.contact.channelsHeading}
              </h2>

              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <Phone
                    className="h-5 w-5 mt-0.5 text-[#166880] dark:text-[#6CC4DC] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="w-full space-y-3">
                    <dt className="font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                      {t.contact.phoneWhatsappLabel}
                    </dt>
                    {SITE_CONFIG.contact.phones.map((phone) => (
                      <dd
                        key={phone.id}
                        className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-[#F8FAFB] dark:bg-[#0D1A20] p-3.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-sm font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                            {phone.display}
                          </span>
                          <span className="text-xs text-[#4A626D] dark:text-[#9AB1BC]">
                            {getLocalizedPhoneLabel(phone.id, language)}
                          </span>
                        </div>
                        <div className="mt-2.5 grid grid-cols-2 gap-2">
                          <a
                            href={phone.whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${t.contact.whatsapp} ${phone.display}`}
                            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#166880] hover:bg-[#0D5C75] px-3 py-2 text-xs font-semibold text-white transition-colors"
                          >
                            <MessageCircle
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>{t.contact.whatsapp}</span>
                          </a>
                          <a
                            href={phone.telHref}
                            aria-label={`${t.contact.callNow} ${phone.display}`}
                            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#DDE6EA] dark:border-[#284552] bg-white dark:bg-[#112026] hover:border-[#166880] px-3 py-2 text-xs font-semibold text-[#0F242C] dark:text-[#F1F6F8] transition-colors"
                          >
                            <Phone
                              className="h-3.5 w-3.5 text-[#F27D16]"
                              aria-hidden="true"
                            />
                            <span>{t.contact.callNow}</span>
                          </a>
                        </div>
                      </dd>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail
                    className="h-5 w-5 mt-0.5 text-[#166880] dark:text-[#6CC4DC] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                      {t.contact.emailAddressLabel}
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={SITE_CONFIG.contact.emailHref}
                        className="font-mono text-xs sm:text-sm text-[#166880] dark:text-[#6CC4DC] hover:underline break-all"
                      >
                        {SITE_CONFIG.contact.emailDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    className="h-5 w-5 mt-0.5 text-[#F27D16] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                      {t.contact.operatingHoursLabel}
                    </dt>
                    <dd className="mt-0.5 font-mono text-xs sm:text-sm font-semibold text-[#0D5C75] dark:text-[#6CC4DC]">
                      {SITE_CONFIG.contact.operatingHoursDisplay}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Lightweight Client-Side Quick WhatsApp Message Composer */}
            <div className="rounded-2xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-6 sm:p-7 transition-colors duration-300">
              <div className="flex items-center gap-2 text-xs font-mono text-[#9E747E] dark:text-[#D6AEB6]">
                <MessageCircle
                  className="h-4 w-4 text-[#F27D16]"
                  aria-hidden="true"
                />
                <span>{t.contact.instantInquiryEyebrow}</span>
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                {t.contact.quickWhatsAppHeading}
              </h2>
              <p className="mt-1.5 text-sm text-[#4A626D] dark:text-[#9AB1BC]">
                {t.contact.quickWhatsAppIntro}
              </p>

              {/* Hidden anchor used to open pre-filled WhatsApp URL without window.open */}
              <a
                ref={hiddenLaunchAnchorRef}
                href={SITE_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="sr-only"
                tabIndex={-1}
                aria-hidden="true"
              >
                {t.contact.openWhatsAppHidden}
              </a>

              <form
                onSubmit={handleQuickWhatsAppSubmit}
                noValidate
                className="mt-5 space-y-4"
              >
                <div>
                  <label
                    htmlFor="wa-full-name"
                    className="block text-sm font-semibold text-[#0F242C] dark:text-[#F1F6F8]"
                  >
                    {t.contact.yourNameLabel}{' '}
                    <span className="text-[#F27D16]">*</span>
                  </label>
                  <input
                    id="wa-full-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      setPreparedInquiry(null);
                    }}
                    placeholder={t.contact.yourNamePlaceholder}
                    aria-invalid={Boolean(errors.fullName)}
                    className="mt-1.5 w-full rounded-lg border border-[#CBD8DE] dark:border-[#284552] bg-white dark:bg-[#0B1519] px-3.5 py-2.5 text-sm text-[#0F242C] dark:text-[#F1F6F8] placeholder:text-[#7A929D] focus:border-[#166880] focus:outline-none focus:ring-2 focus:ring-[#166880]/20"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-medium text-left text-[#B91C1C] dark:text-[#FCA5A5]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="wa-service-select"
                      className="block text-sm font-semibold text-[#0F242C] dark:text-[#F1F6F8]"
                    >
                      {t.contact.selectServiceLabel}{' '}
                      <span className="text-[#F27D16]">*</span>
                    </label>
                    <select
                      id="wa-service-select"
                      value={selectedServiceId}
                      onChange={(e) => {
                        setSelectedServiceId(e.target.value as ServiceId);
                        setPreparedInquiry(null);
                      }}
                      aria-invalid={Boolean(errors.service)}
                      className="mt-1.5 w-full rounded-lg border border-[#CBD8DE] dark:border-[#284552] bg-white dark:bg-[#0B1519] px-3.5 py-2.5 text-sm text-[#0F242C] dark:text-[#F1F6F8] focus:border-[#166880] focus:outline-none focus:ring-2 focus:ring-[#166880]/20"
                    >
                      {services.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.title}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1 text-xs font-medium text-left text-[#B91C1C] dark:text-[#FCA5A5]">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="wa-desk-select"
                      className="block text-sm font-semibold text-[#0F242C] dark:text-[#F1F6F8]"
                    >
                      {t.contact.sendToDeskLabel}
                    </label>
                    <select
                      id="wa-desk-select"
                      value={selectedDeskId}
                      onChange={(e) => {
                        setSelectedDeskId(e.target.value as PhoneId);
                        setPreparedInquiry(null);
                      }}
                      className="mt-1.5 w-full rounded-lg border border-[#CBD8DE] dark:border-[#284552] bg-white dark:bg-[#0B1519] px-3.5 py-2.5 text-sm text-[#0F242C] dark:text-[#F1F6F8] focus:border-[#166880] focus:outline-none focus:ring-2 focus:ring-[#166880]/20"
                    >
                      {SITE_CONFIG.contact.phones.map((phone) => (
                        <option key={phone.id} value={phone.id}>
                          {phone.display} (
                          {getLocalizedPhoneLabel(phone.id, language)})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="wa-message"
                    className="block text-sm font-semibold text-[#0F242C] dark:text-[#F1F6F8]"
                  >
                    {t.contact.shortMessageLabel}{' '}
                    <span className="text-[#F27D16]">*</span>
                  </label>
                  <textarea
                    id="wa-message"
                    rows={3}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setPreparedInquiry(null);
                    }}
                    placeholder={t.contact.shortMessagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    className="mt-1.5 w-full rounded-lg border border-[#CBD8DE] dark:border-[#284552] bg-white dark:bg-[#0B1519] px-3.5 py-2.5 text-sm text-[#0F242C] dark:text-[#F1F6F8] placeholder:text-[#7A929D] focus:border-[#166880] focus:outline-none focus:ring-2 focus:ring-[#166880]/20"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-left text-[#B91C1C] dark:text-[#FCA5A5]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-5 py-3 text-sm font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#F27D16] dark:focus-visible:ring-offset-[#112026]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.submitButton}</span>
                </button>
              </form>

              {preparedInquiry && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-[#166880]/30 dark:border-[#2C94B0]/40 bg-[#EEF5F7] dark:bg-[#0D1E26] p-4"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="h-5 w-5 text-[#166880] dark:text-[#6CC4DC] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-left text-[#0F242C] dark:text-[#F1F6F8]">
                        {t.contact.readyHeading(preparedInquiry.deskDisplay)}
                      </p>
                      <p className="mt-1 text-xs text-left text-[#4A626D] dark:text-[#A5BBC6]">
                        {t.contact.readyPreparedFor}{' '}
                        <strong>{preparedInquiry.name}</strong> —{' '}
                        {preparedInquiry.service}. {t.contact.readyFallbackHint}
                      </p>
                      <a
                        href={preparedInquiry.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#166880] hover:bg-[#0D5C75] px-4 py-2 text-xs font-semibold text-white transition-colors"
                      >
                        <MessageCircle
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        <span>{t.contact.openPreFilledChat}</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column (6 cols): Both Full Office Addresses + Tabbed Dual-Location Google Maps */}
          <div className="lg:col-span-6 space-y-6">
            {/* Office Addresses Card */}
            <div className="rounded-2xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-6 sm:p-7 transition-colors duration-300">
              <p className="font-mono text-xs font-medium text-left text-[#9E747E] dark:text-[#D6AEB6]">
                {t.contact.visitOfficesEyebrow}
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                {t.contact.locationsHeading}
              </h2>

              <div className="mt-5 space-y-4">
                {locations.map((loc) => (
                  <div
                    key={loc.id}
                    className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-[#F8FAFB] dark:bg-[#0D1A20] p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <MapPin
                          className="h-4 w-4 mt-1 text-[#F27D16] shrink-0"
                          aria-hidden="true"
                        />
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                              {loc.name}
                            </h3>
                            <span className="font-mono text-[11px] font-medium text-[#166880] dark:text-[#6CC4DC]">
                              · {loc.badge}
                            </span>
                          </div>
                          <p className="mt-1 text-sm leading-relaxed text-left text-[#4A626D] dark:text-[#A5BBC6]">
                            {loc.address}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 pl-6 flex flex-wrap items-center gap-3">
                      <a
                        href={loc.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#166880] dark:text-[#6CC4DC] hover:text-[#F27D16] dark:hover:text-[#F27D16] transition-colors"
                      >
                        <Navigation
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        <span>{t.contact.getDirections}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setActiveLocationId(loc.id)}
                        className="text-xs font-medium text-[#4A626D] dark:text-[#9AB1BC] hover:text-[#0F242C] dark:hover:text-white transition-colors"
                      >
                        {t.contact.viewOnMap}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dual-Location Google Maps Embed with Tab Switcher */}
            <div className="rounded-2xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] overflow-hidden transition-colors duration-300">
              <div className="px-5 pt-5 pb-4 border-b border-[#DDE6EA] dark:border-[#1E343D]">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                    {t.contact.officeMapsHeading}
                  </h3>
                  <span className="font-mono text-xs text-[#9E747E] dark:text-[#D6AEB6]">
                    {t.contact.twoLocationsBadge}
                  </span>
                </div>

                {/* Tab Switcher: Head Office — Gurugram | Branch — Himachal Pradesh */}
                <div
                  role="tablist"
                  aria-label={t.contact.selectMapAria}
                  className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 rounded-xl border border-[#DDE6EA] dark:border-[#243E49] bg-[#F8FAFB] dark:bg-[#0B1519] p-1"
                >
                  {locations.map((loc) => {
                    const isSelected = activeLocation.id === loc.id;
                    return (
                      <button
                        key={loc.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveLocationId(loc.id)}
                        className={`rounded-lg px-3 py-2 text-xs font-semibold text-center whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#166880] text-white shadow-xs'
                            : 'text-[#4A626D] dark:text-[#A5BBC6] hover:text-[#0F242C] dark:hover:text-white hover:bg-[#EEF5F7] dark:hover:bg-[#162B34]'
                        }`}
                      >
                        {loc.tabLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-3 bg-[#F8FAFB] dark:bg-[#0D1A20]">
                <iframe
                  key={activeLocation.id}
                  src={activeLocation.mapEmbedUrl}
                  title={activeLocation.mapTitle}
                  className="w-full h-80 rounded-xl border-0 shadow-sm"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="px-5 py-4 border-t border-[#DDE6EA] dark:border-[#1E343D] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-left text-[#0F242C] dark:text-[#F1F6F8]">
                    {activeLocation.name}
                  </p>
                  <p className="mt-0.5 text-xs text-left text-[#4A626D] dark:text-[#A5BBC6]">
                    {activeLocation.address}
                  </p>
                </div>
                <a
                  href={activeLocation.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-4 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.contact.getDirections}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
