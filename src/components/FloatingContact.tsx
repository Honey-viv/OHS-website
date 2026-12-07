import { MessageCircle, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { getLocalizedPhoneLabel } from '../i18n/contentTranslations';
import { useLanguage } from '../i18n/LanguageContext';

export function FloatingContact() {
  const { language, t } = useLanguage();
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5">
      {expanded && (
        <div
          id="quick-contact-panel"
          role="region"
          aria-label={t.floating.panelAria}
          className="w-72 rounded-xl border border-[#DDE6EA] dark:border-[#243E49] bg-white dark:bg-[#112026] p-4 shadow-lg"
        >
          <div className="flex items-start justify-between gap-2 mb-3">
            <div>
              <p className="text-sm font-semibold text-left text-[#0F242C] dark:text-[#F1F6F8]">
                {t.floating.quickInquiry}
              </p>
              <p className="font-mono text-[11px] font-semibold text-left text-[#F27D16]">
                {SITE_CONFIG.supportMotif}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label={t.floating.closePanelAria}
              className="rounded-md p-1 text-[#4A626D] dark:text-[#9AB1BC] hover:bg-[#EEF5F7] dark:hover:bg-[#1A3039] transition-colors"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-3">
            {SITE_CONFIG.contact.phones.map((phone) => (
              <div
                key={phone.id}
                className="rounded-lg border border-[#DDE6EA] dark:border-[#1E343D] bg-[#F8FAFB] dark:bg-[#0B1519] p-2.5"
              >
                <p className="text-[11px] text-left text-[#4A626D] dark:text-[#9AB1BC]">
                  {getLocalizedPhoneLabel(phone.id, language)}
                </p>
                <p className="font-mono text-xs font-semibold text-left text-[#0F242C] dark:text-[#F1F6F8]">
                  {phone.display}
                </p>
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  <a
                    href={phone.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.floating.whatsapp} ${phone.display}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#166880] hover:bg-[#0D5C75] px-2.5 py-1.5 text-xs font-semibold text-white transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.floating.whatsapp}</span>
                  </a>
                  <a
                    href={phone.telHref}
                    aria-label={`${t.floating.call} ${phone.display}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#DDE6EA] dark:border-[#284552] bg-white dark:bg-[#112026] hover:border-[#166880] px-2.5 py-1.5 text-xs font-semibold text-[#0F242C] dark:text-[#F1F6F8] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#F27D16]" aria-hidden="true" />
                    <span>{t.floating.call}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        aria-controls="quick-contact-panel"
        aria-label={
          expanded ? t.floating.toggleCloseAria : t.floating.toggleOpenAria
        }
        className="inline-flex items-center gap-2 rounded-full bg-[#F27D16] hover:bg-[#D96B0B] px-4 py-3 text-sm font-semibold text-white shadow-md transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#F27D16] dark:focus-visible:ring-offset-[#0B1519]"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span className="whitespace-nowrap">{t.floating.buttonLabel}</span>
      </button>
    </div>
  );
}
