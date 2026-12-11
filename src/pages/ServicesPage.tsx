import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ListFilter,
  MessageCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { ServiceMediaBanner } from '../components/ServiceMediaBanner';
import { SITE_CONFIG } from '../config/siteConfig';
import { useAuth } from '../context/AuthContext';
import type { ServiceId } from '../data/siteData';
import { getLocalizedServices } from '../i18n/contentTranslations';
import { useLanguage } from '../i18n/LanguageContext';
import { buildServiceWhatsAppUrl } from '../utils/showcaseAndForm';

interface ServicesPageProps {
  targetSection?: ServiceId;
  onRequestService: (serviceTitle: string) => void;
}

export function ServicesPage({
  targetSection,
  onRequestService,
}: ServicesPageProps) {
  const { language, t } = useLanguage();
  const { user, requireAuthForAction } = useAuth();
  const services = getLocalizedServices(language);

  const [activeServiceId, setActiveServiceId] = useState<ServiceId>(
    targetSection ?? 'govt-services'
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToService = (id: ServiceId) => {
    setActiveServiceId(id);
    setMobileMenuOpen(false);
    const el = document.getElementById(`service-${id}`);
    if (el) {
      const yOffset = -92;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (targetSection) {
      setActiveServiceId(targetSection);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(`service-${targetSection}`);
        if (el) {
          const yOffset = -92;
          const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [targetSection]);

  useEffect(() => {
    const elements = services
      .map((s) => document.getElementById(`service-${s.id}`))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id.replace('service-', '') as ServiceId;
          setActiveServiceId(id);
        }
      },
      {
        rootMargin: '-18% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [services]);

  const activeService =
    services.find((s) => s.id === activeServiceId) ?? services[0];

  return (
    <div className="pb-20">
      {/* Page Intro */}
      <section className="border-b border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#0E1C22]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
          <p className="font-mono text-xs font-medium text-left text-[#9E747E] dark:text-[#D6AEB6]">
            {t.services.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#0F242C] dark:text-[#F1F6F8] max-w-3xl">
            {t.services.heading}
          </h1>
          <p className="mt-4 text-base text-[#4A626D] dark:text-[#A5BBC6] max-w-2xl">
            {t.services.intro}
          </p>
        </div>
      </section>

      {/* Mobile Jump-to-Service Control (< lg) — compact single row */}
      <div className="lg:hidden sticky top-16 z-30 border-b border-[#DDE6EA] dark:border-[#1E343D] bg-[#F8FAFB]/95 dark:bg-[#0B1519]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-3 py-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={t.services.jumpMenuAria(activeService.shortTitle)}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#166880]/35 dark:border-[#2C94B0]/45 bg-white dark:bg-[#112026] px-2.5 text-xs font-semibold text-[#0D5C75] dark:text-[#6CC4DC] shrink-0"
            >
              <ListFilter className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.services.jumpButton}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  mobileMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {services.map((service) => {
                const isActive = activeServiceId === service.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => scrollToService(service.id)}
                    className={`h-8 rounded-lg px-2.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#166880] text-white'
                        : 'bg-white dark:bg-[#112026] border border-[#DDE6EA] dark:border-[#243E49] text-[#4A626D] dark:text-[#B4C8D1]'
                    }`}
                  >
                    {service.number}. {service.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="mt-2 rounded-xl border border-[#DDE6EA] dark:border-[#243E49] bg-white dark:bg-[#112026] p-2.5 space-y-1 shadow-md">
              {services.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => scrollToService(service.id)}
                  className="block w-full text-left rounded-lg px-3 py-2 hover:bg-[#EEF5F7] dark:hover:bg-[#182C34]"
                >
                  <p className="text-sm font-semibold text-left text-[#0F242C] dark:text-[#F1F6F8]">
                    {service.number}. {service.title}
                  </p>
                  <p className="text-xs text-left text-[#4A626D] dark:text-[#9AB1BC]">
                    {service.subItems.join(' · ')}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main 2-Column Responsive Layout (25% Sticky Sidebar / 75% Detailed Cards) */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Column: Sticky Quick Service Directory (~25%) */}
          <aside
            aria-label={t.services.quickDirectoryAria}
            className="hidden lg:block lg:col-span-3 sticky top-24"
          >
            <div className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-5">
              <div className="pb-3.5 border-b border-[#DDE6EA] dark:border-[#1E343D]">
                <h2 className="font-display text-lg font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                  {t.services.quickDirectoryTitle}
                </h2>
                <p className="mt-1 text-xs text-left text-[#4A626D] dark:text-[#9AB1BC]">
                  {t.services.quickDirectorySubtitle}
                </p>
              </div>

              <nav
                aria-label={t.services.serviceSectionsAria}
                className="mt-3 space-y-1.5"
              >
                {services.map((service) => {
                  const isActive = activeServiceId === service.id;
                  return (
                    <div
                      key={service.id}
                      className={`rounded-lg transition-colors ${
                        isActive
                          ? 'bg-[#EEF5F7] dark:bg-[#162C36] border border-[#166880]/30 dark:border-[#2C94B0]/40'
                          : 'border border-transparent hover:bg-[#F4F8FA] dark:hover:bg-[#152830]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => scrollToService(service.id)}
                        aria-current={isActive ? 'location' : undefined}
                        className="w-full text-left px-3 py-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166880] rounded-lg"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-sm font-semibold ${
                              isActive
                                ? 'text-[#0D5C75] dark:text-white'
                                : 'text-[#0F242C] dark:text-[#DCE8EE]'
                            }`}
                          >
                            <span className="font-mono text-xs mr-1.5 text-[#F27D16] tabular-nums">
                              {service.number}
                            </span>
                            {service.shortTitle}
                          </span>
                        </div>
                        <ul className="mt-1.5 space-y-1 pl-5 text-xs text-[#4A626D] dark:text-[#9AB1BC]">
                          {service.subItems.map((sub) => (
                            <li key={sub} className="truncate">
                              · {sub}
                            </li>
                          ))}
                        </ul>
                      </button>
                    </div>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Right Column: Detailed Service Cards (~75%) */}
          <div className="lg:col-span-9 space-y-8">
            {services.map((service, idx) => {
              const isHighlighted = activeServiceId === service.id;
              return (
                <ScrollReveal key={service.id} index={idx}>
                  <article
                    id={`service-${service.id}`}
                    className={`group scroll-mt-28 rounded-xl border bg-white dark:bg-[#112026] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg ${
                      isHighlighted
                        ? 'border-[#166880] dark:border-[#2C94B0]'
                        : 'border-[#DDE6EA] dark:border-[#1E343D]'
                    }`}
                  >
                    <ServiceMediaBanner
                      serviceId={service.id}
                      gifPath={service.gifPath}
                      gifAlt={service.gifAlt}
                    />

                    <div className="p-6 sm:p-8">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#4A626D] dark:text-[#9AB1BC]">
                        <span className="font-mono font-semibold text-[#166880] dark:text-[#6CC4DC] tabular-nums">
                          {t.services.serviceLabelPrefix} {service.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{service.categoryMeta}</span>
                        <span aria-hidden="true">·</span>
                        <span>{service.turnaround}</span>
                      </div>

                      <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                        {service.title}
                      </h2>

                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A626D] dark:text-[#A5BBC6]">
                        {service.description}
                      </p>

                      {/* Included Work Checklist */}
                      <div className="mt-6">
                        <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#0F242C] dark:text-[#F1F6F8]">
                          {t.services.whatIsIncluded}
                        </h3>
                        <ul className="mt-3.5 space-y-2.5">
                          {service.included.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-sm text-[#3E5560] dark:text-[#B4C8D1]"
                            >
                              <CheckCircle2
                                className="h-4 w-4 mt-0.5 text-[#166880] dark:text-[#6CC4DC] shrink-0"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 pt-5 border-t border-[#DDE6EA] dark:border-[#1E343D] flex flex-wrap items-center justify-between gap-3">
                        <p className="text-xs text-left text-[#4A626D] dark:text-[#9AB1BC]">
                          {t.services.checklistPrompt}
                        </p>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <a
                            href={buildServiceWhatsAppUrl(
                              SITE_CONFIG.contact.phones[0].digits,
                              service.title
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(event) => {
                              if (!user) {
                                event.preventDefault();
                                const targetUrl = buildServiceWhatsAppUrl(
                                  SITE_CONFIG.contact.phones[0].digits,
                                  service.title
                                );
                                requireAuthForAction(() => {
                                  window.open(targetUrl, '_blank', 'noopener,noreferrer');
                                });
                              }
                            }}
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-4 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#F27D16] dark:focus-visible:ring-offset-[#112026]"
                          >
                            <MessageCircle
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                            <span>{t.services.whatsappForService}</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => onRequestService(service.id)}
                            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#166880] dark:border-[#2C94B0] px-4 py-2.5 text-sm font-semibold text-[#0D5C75] dark:text-[#7CD0E6] hover:bg-[#166880]/8 dark:hover:bg-[#166880]/20 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166880]"
                          >
                            <span>{t.services.contactUs}</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
