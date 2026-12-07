import { ArrowRight, CheckCircle2, Clock, MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { LivePulseDot } from '../components/LivePulseDot';
import { ScrollReveal } from '../components/ScrollReveal';
import { ServiceCarousel } from '../components/ServiceCarousel';
import { SITE_CONFIG } from '../config/siteConfig';
import type { ServiceId } from '../data/siteData';
import {
  getLocalizedPhoneLabel,
  getLocalizedServices,
  getLocalizedWhyChooseUs,
} from '../i18n/contentTranslations';
import { useLanguage } from '../i18n/LanguageContext';
import type { PageId } from '../utils/navigation';

interface HomePageProps {
  onNavigate: (page: PageId, sectionId?: ServiceId) => void;
  onRequestService: (serviceTitle?: string) => void;
}

export function HomePage({ onNavigate, onRequestService }: HomePageProps) {
  const { language, t } = useLanguage();
  const services = getLocalizedServices(language);
  const whyChooseUs = getLocalizedWhyChooseUs(language);

  return (
    <div className="space-y-14 lg:space-y-16 pb-20">
      {/* Hero Section */}
      <section className="border-b border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#0E1C22] transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 md:pt-10 pb-10 lg:pb-12">
          {/* Centered Full-Width Brand Title Banner */}
          <div className="relative text-center w-full mb-8 md:mb-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto h-20 max-w-2xl rounded-full bg-gradient-to-r from-[#166880]/0 via-[#38BDF8]/20 to-[#F27D16]/0 blur-2xl opacity-0 dark:opacity-100 transition-opacity duration-300"
            />
            <h1 className="relative font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-wider uppercase leading-tight">
              <span className="text-[#0D5C75] dark:text-white transition-colors duration-300">
                ODD HOURS
              </span>{' '}
              <span className="bg-gradient-to-r from-[#166880] via-[#2C94B0] to-[#F27D16] dark:from-[#38BDF8] dark:via-[#6CC4DC] dark:to-[#F27D16] bg-clip-text text-transparent">
                SOLUTIONS
              </span>
            </h1>
            <div
              aria-hidden="true"
              className="relative mx-auto mt-3 h-1 w-24 sm:w-32 rounded-full bg-gradient-to-r from-[#166880] via-[#F27D16] to-[#F27D16]"
            />
          </div>

          <div className="grid grid-cols-1 gap-10 lg:gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Proposition */}
            <div className="lg:col-span-7 flex flex-col justify-center min-w-0">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2.5 rounded-full bg-[#166880] dark:bg-[#166880] px-4 py-1.5 font-mono text-xs sm:text-sm font-semibold tracking-wide text-white shadow-xs">
                  <LivePulseDot />
                  <span>{SITE_CONFIG.supportMotif}</span>
                </span>
              </div>

              <h2 className="font-display text-[1.6rem] sm:text-3xl lg:text-[2.35rem] xl:text-[2.65rem] sm:whitespace-nowrap font-semibold leading-[1.15] tracking-tight text-[#0F242C] dark:text-[#F1F6F8]">
                {t.home.heroHeadlinePrefix}{' '}
                <span className="text-[#166880] dark:text-[#4BB3CE]">
                  {t.home.heroHeadlineAccent}
                </span>
              </h2>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#4A626D] dark:text-[#A5BBC6] max-w-xl">
                {t.home.heroIntro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#F27D16] dark:focus-visible:ring-offset-[#0E1C22]"
                >
                  <span>{t.home.exploreServices}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onRequestService()}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#166880] dark:border-[#2C94B0] bg-transparent hover:bg-[#166880]/8 dark:hover:bg-[#166880]/20 px-6 py-3.5 text-sm font-semibold text-[#0D5C75] dark:text-[#7CD0E6] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166880]"
                >
                  <span>{t.home.contactUs}</span>
                </button>
              </div>
            </div>

            {/* Right Visual Identity & Quick Service Index Card */}
            <div className="lg:col-span-5">
              <div className="w-full rounded-2xl border border-[#DDE6EA] dark:border-[#1E343D] bg-[#F8FAFB] dark:bg-[#112026] px-6 pt-6 pb-4 sm:px-8 sm:pt-8 sm:pb-5 transition-colors duration-300">
                <div className="rounded-xl bg-white dark:bg-[#0D1A20] p-5 border border-[#DDE6EA] dark:border-[#243E49] flex items-center justify-center transition-colors duration-300">
                  <BrandLogo size="hero" showWordmark={false} />
                </div>

                <div className="mt-6 flex items-center justify-between text-xs font-mono text-[#4A626D] dark:text-[#9AB1BC]">
                  <span>{t.home.quickDeskJump}</span>
                  <span className="inline-flex items-center gap-1.5 text-[#0D5C75] dark:text-[#6CC4DC]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{SITE_CONFIG.supportBadge}</span>
                  </span>
                </div>

                <ul className="mt-3 divide-y divide-[#DDE6EA] dark:divide-[#1E343D]">
                  {services.map((service) => (
                    <li key={service.id}>
                      <button
                        type="button"
                        onClick={() => onNavigate('services', service.id)}
                        className="group flex w-full items-center justify-between py-3 text-left transition-colors hover:text-[#166880] dark:hover:text-[#6CC4DC]"
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <span className="font-mono text-xs text-[#9E747E] dark:text-[#D6AEB6] tabular-nums">
                            {service.number}
                          </span>
                          <span className="text-sm font-medium text-[#0F242C] dark:text-[#F1F6F8] group-hover:text-[#166880] dark:group-hover:text-[#6CC4DC] truncate">
                            {service.title}
                          </span>
                        </span>
                        <ArrowRight
                          className="h-4 w-4 text-[#4A626D] dark:text-[#8CA3AE] group-hover:translate-x-0.5 group-hover:text-[#F27D16] transition-transform shrink-0"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Service Directory — Positioned Directly Beneath Hero */}
      <section
        aria-labelledby="core-service-directory-heading"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="font-mono text-xs font-medium text-left text-[#9E747E] dark:text-[#D6AEB6]">
              {t.home.coreDirectoryEyebrow}
            </p>
            <h2
              id="core-service-directory-heading"
              className="mt-2 font-display text-2xl sm:text-[1.55rem] md:text-3xl lg:text-[2.1rem] xl:text-4xl sm:whitespace-nowrap font-semibold tracking-tight text-[#0F242C] dark:text-[#F1F6F8]"
            >
              {t.home.coreDirectoryHeading}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#166880] dark:text-[#6CC4DC] hover:text-[#0D5C75] dark:hover:text-white transition-colors self-start sm:self-auto whitespace-nowrap shrink-0"
          >
            <span>{t.home.viewFullDirectory}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* One-Card-at-a-Time Interactive Horizontal Service Slider */}
        <ServiceCarousel
          services={services}
          onExploreService={(serviceId) => onNavigate('services', serviceId)}
          onRequestService={onRequestService}
        />

        {/* Compact Full-Width After-Hours Support Banner */}
        <ScrollReveal className="mt-8">
          <div className="rounded-2xl border border-[#166880]/30 dark:border-[#2C94B0]/30 bg-[#0D5C75] text-white px-6 py-6 sm:px-8 sm:py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-all duration-300 hover:shadow-lg">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-mono text-xs text-left text-[#D6AEB6]">
                  {SITE_CONFIG.supportMotif}
                </p>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-white/90">
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-[#F27D16] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{t.home.afterHoursBullet1}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-white/90">
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-[#F27D16] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{t.home.afterHoursBullet2}</span>
                </span>
              </div>

              <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold leading-snug">
                {t.home.afterHoursHeading}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/85">
                {t.home.afterHoursBody}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onRequestService()}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-6 py-3 text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 self-start lg:self-center"
            >
              <span>{t.home.afterHoursCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </ScrollReveal>
      </section>

      {/* Why Choose Us — 4-Card Highlight Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-left text-[#9E747E] dark:text-[#D6AEB6]">
            {t.home.whyChooseEyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F242C] dark:text-[#F1F6F8]">
            {t.home.whyChooseHeading}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, idx) => (
            <ScrollReveal key={item.number} index={idx} className="h-full">
              <div className="h-full rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:border-[#166880]/45 dark:hover:border-[#2C94B0]/50">
                <div>
                  <span className="font-mono text-sm font-semibold text-[#F27D16] tabular-nums">
                    {item.number}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A626D] dark:text-[#A5BBC6]">
                    {item.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Bottom 24×07×365 Quick-Contact Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="rounded-2xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] px-6 py-10 sm:px-10 sm:py-12 space-y-8 transition-colors duration-300">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold text-[#F27D16]">
                  <LivePulseDot />
                  <span>{SITE_CONFIG.supportMotif}</span>
                </div>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                  {t.home.bottomBannerHeading}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#4A626D] dark:text-[#A5BBC6]">
                  {t.home.bottomBannerBody}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onRequestService()}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-6 py-3.5 text-sm font-semibold text-white transition-colors whitespace-nowrap"
                >
                  <span>{t.home.contactUs}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center justify-center rounded-lg border border-[#DDE6EA] dark:border-[#284552] hover:border-[#166880] px-5 py-3.5 text-sm font-semibold text-[#0F242C] dark:text-[#F1F6F8] transition-colors whitespace-nowrap"
                >
                  {t.home.meetTheTeam}
                </button>
              </div>
            </div>

            {/* Direct 24×07×365 Phone & WhatsApp Desk Strip */}
            <div className="pt-6 border-t border-[#DDE6EA] dark:border-[#1E343D] grid grid-cols-1 md:grid-cols-2 gap-4">
              {SITE_CONFIG.contact.phones.map((phone) => (
                <div
                  key={phone.id}
                  className="rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-[#F8FAFB] dark:bg-[#0D1A20] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-xs text-left text-[#4A626D] dark:text-[#9AB1BC]">
                      {getLocalizedPhoneLabel(phone.id, language)}
                    </p>
                    <p className="font-mono text-base font-semibold text-left text-[#0F242C] dark:text-[#F1F6F8]">
                      {phone.display}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={phone.telHref}
                      aria-label={`${t.home.call} ${phone.display}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#DDE6EA] dark:border-[#284552] bg-white dark:bg-[#112026] hover:border-[#166880] px-3.5 py-2 text-xs font-semibold text-[#0F242C] dark:text-[#F1F6F8] transition-colors whitespace-nowrap"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#F27D16]" aria-hidden="true" />
                      <span>{t.home.call}</span>
                    </a>
                    <a
                      href={phone.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.home.whatsapp} ${phone.display}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#166880] hover:bg-[#0D5C75] px-3.5 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.home.whatsapp}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
