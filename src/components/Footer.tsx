import { SITE_CONFIG } from '../config/siteConfig';
import type { ServiceId } from '../data/siteData';
import {
  getLocalizedLocations,
  getLocalizedServices,
} from '../i18n/contentTranslations';
import { useLanguage } from '../i18n/LanguageContext';
import { NAV_ITEMS, type PageId } from '../utils/navigation';
import type { ThemeMode } from '../utils/theme';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  theme: ThemeMode;
  onNavigate: (page: PageId, sectionId?: ServiceId) => void;
}

export function Footer({ theme, onNavigate }: FooterProps) {
  const { language, t } = useLanguage();
  const services = getLocalizedServices(language);
  const locations = getLocalizedLocations(language);

  return (
    <footer className="border-t border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#0D1A20] transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166880] rounded-lg"
            >
              <BrandLogo theme={theme} />
            </a>
            <p className="text-sm font-semibold tracking-wide text-left text-[#0D5C75] dark:text-[#6CC4DC]">
              {t.brand.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[#4A626D] dark:text-[#9AB1BC] max-w-sm">
              {t.footer.aboutBeforeOwner}
              <span className="font-medium text-[#0F242C] dark:text-[#F1F6F8]">
                {t.brand.ownerName}
              </span>
              .
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
              <span className="font-semibold text-[#F27D16]">
                {SITE_CONFIG.supportMotif}
              </span>
              <span aria-hidden="true" className="text-[#9E747E]">
                ·
              </span>
              <a
                href={SITE_CONFIG.domain}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#166880] dark:text-[#6CC4DC] hover:underline"
              >
                {SITE_CONFIG.domainDisplay}
              </a>
            </div>
          </div>

          {/* Site Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#0F242C] dark:text-[#F1F6F8] mb-4">
              {t.footer.pagesHeading}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-[#4A626D] dark:text-[#9AB1BC] hover:text-[#166880] dark:hover:text-white transition-colors"
                  >
                    {t.navbar.links[item.id]}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#admin/dashboard"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('admin');
                  }}
                  className="text-[#4A626D] dark:text-[#9AB1BC] hover:text-[#F27D16] dark:hover:text-[#F27D16] transition-colors"
                >
                  {t.auth.adminPortalButton}
                </a>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#0F242C] dark:text-[#F1F6F8] mb-4">
              {t.footer.coreServicesHeading}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href={`#services/${service.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('services', service.id);
                    }}
                    className="text-[#4A626D] dark:text-[#9AB1BC] hover:text-[#166880] dark:hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#0F242C] dark:text-[#F1F6F8] mb-4">
              {t.footer.contactLocationsHeading}
            </h2>
            <dl className="space-y-2.5 text-sm text-[#4A626D] dark:text-[#9AB1BC]">
              <div>
                <dt className="sr-only">{t.footer.phoneWhatsappLabel}</dt>
                <dd className="space-y-1">
                  <span className="block font-medium text-[#0F242C] dark:text-[#F1F6F8]">
                    {t.footer.phoneWhatsappLabel}
                  </span>
                  <div className="flex flex-col gap-0.5 font-mono text-xs">
                    {SITE_CONFIG.contact.phones.map((phone) => (
                      <a
                        key={phone.id}
                        href={phone.telHref}
                        className="hover:text-[#166880] dark:hover:text-white transition-colors"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </dd>
              </div>
              <div>
                <dt className="sr-only">{t.footer.emailLabel}</dt>
                <dd>
                  <span className="font-medium text-[#0F242C] dark:text-[#F1F6F8]">
                    {t.footer.emailLabel}{' '}
                  </span>
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className="break-all hover:text-[#166880] dark:hover:text-white transition-colors"
                  >
                    {SITE_CONFIG.contact.emailDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="sr-only">{t.footer.headOfficeLabel}</dt>
                <dd>
                  <span className="font-medium text-[#0F242C] dark:text-[#F1F6F8]">
                    {t.footer.headOfficeLabel}{' '}
                  </span>
                  {locations[0].address}
                </dd>
              </div>
              <div>
                <dt className="sr-only">{t.footer.branchOfficeLabel}</dt>
                <dd>
                  <span className="font-medium text-[#0F242C] dark:text-[#F1F6F8]">
                    {t.footer.branchOfficeLabel}{' '}
                  </span>
                  {locations[1].address}
                </dd>
              </div>
              <div>
                <dt className="sr-only">{t.footer.websiteLabel}</dt>
                <dd>
                  <span className="font-medium text-[#0F242C] dark:text-[#F1F6F8]">
                    {t.footer.websiteLabel}{' '}
                  </span>
                  <a
                    href={SITE_CONFIG.domain}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#166880] dark:hover:text-white transition-colors"
                  >
                    {SITE_CONFIG.domainDisplay}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#DDE6EA] dark:border-[#1E343D] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#4A626D] dark:text-[#8CA3AE]">
          <p className="text-left">
            © {new Date().getFullYear()} {t.brand.companyName} (
            {SITE_CONFIG.domainDisplay}). {t.footer.proprietorPrefix}{' '}
            {t.brand.ownerName}.
          </p>
          <p className="font-mono text-left sm:text-right text-[#0D5C75] dark:text-[#6CC4DC]">
            {t.brand.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
