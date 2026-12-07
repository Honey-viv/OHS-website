import { ArrowRight, ChevronDown, Star } from 'lucide-react';
import { useState } from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import {
  getLocalizedFaqs,
  getLocalizedTestimonials,
} from '../i18n/contentTranslations';
import { useLanguage } from '../i18n/LanguageContext';

interface TestimonialsFaqPageProps {
  onRequestService: () => void;
}

export function TestimonialsFaqPage({
  onRequestService,
}: TestimonialsFaqPageProps) {
  const { language, t } = useLanguage();
  const testimonials = getLocalizedTestimonials(language);
  const faqItems = getLocalizedFaqs(language);
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqItems[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-16 pb-20">
      {/* Page Header */}
      <section className="border-b border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#0E1C22] transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
          <p className="font-mono text-xs font-medium text-left text-[#9E747E] dark:text-[#D6AEB6]">
            {t.testimonials.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#0F242C] dark:text-[#F1F6F8] max-w-3xl">
            {t.testimonials.heading}
          </h1>
          <p className="mt-4 text-base text-[#4A626D] dark:text-[#A5BBC6] max-w-2xl">
            {t.testimonials.intro}
          </p>
        </div>
      </section>

      {/* 3-Column Testimonials Grid */}
      <section
        aria-labelledby="testimonials-heading"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-medium text-left text-[#9E747E] dark:text-[#D6AEB6]">
              {t.testimonials.feedbackEyebrow}
            </p>
            <h2
              id="testimonials-heading"
              className="mt-2 font-display text-3xl font-semibold text-[#0F242C] dark:text-[#F1F6F8]"
            >
              {t.testimonials.reviewsHeading}
            </h2>
          </div>
          <p className="text-sm text-left text-[#4A626D] dark:text-[#9AB1BC] tabular-nums">
            {t.testimonials.ratingSummary}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((review, idx) => (
            <ScrollReveal key={review.id} index={idx} className="h-full">
              <article className="h-full rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:border-[#166880]/50 dark:hover:border-[#2C94B0]/50">
                <div>
                  {/* Star Rating */}
                  <div
                    className="flex items-center gap-1"
                    aria-label={t.testimonials.starsAria(review.rating)}
                  >
                    {Array.from({ length: review.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-4 w-4 fill-[#F27D16] text-[#F27D16]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <blockquote className="mt-4 text-sm leading-relaxed text-[#3E5560] dark:text-[#B4C8D1]">
                    “{review.quote}”
                  </blockquote>
                </div>

                <div className="mt-6 pt-4 border-t border-[#DDE6EA] dark:border-[#1E343D]">
                  <p className="font-semibold text-sm text-left text-[#0F242C] dark:text-[#F1F6F8]">
                    {review.name}
                  </p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-[#4A626D] dark:text-[#9AB1BC]">
                    <span>{review.role}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#166880] dark:text-[#6CC4DC]">
                      {review.serviceTag}
                    </span>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section
        aria-labelledby="faq-heading"
        className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8"
      >
        <div className="text-left sm:text-center">
          <p className="font-mono text-xs font-medium text-left sm:text-center text-[#9E747E] dark:text-[#D6AEB6]">
            {t.testimonials.faqEyebrow}
          </p>
          <h2
            id="faq-heading"
            className="mt-2 font-display text-3xl font-semibold text-[#0F242C] dark:text-[#F1F6F8]"
          >
            {t.testimonials.faqHeading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-left sm:text-center text-[#4A626D] dark:text-[#A5BBC6]">
            {t.testimonials.faqIntro}
          </p>
        </div>

        <div className="mt-8 divide-y divide-[#DDE6EA] dark:divide-[#1E343D] rounded-2xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] overflow-hidden transition-colors duration-300">
          {faqItems.map((faq) => {
            const isOpen = openFaqId === faq.id;
            const panelId = `${faq.id}-panel`;
            return (
              <div key={faq.id}>
                <h3>
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#F4F8FA] dark:hover:bg-[#152830] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#166880]"
                  >
                    <span className="font-sans text-sm sm:text-base font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-[#166880] dark:text-[#6CC4DC] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    className="px-6 pb-5 pt-1 text-sm leading-relaxed text-[#4A626D] dark:text-[#A5BBC6]"
                  >
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom prompt */}
        <div className="mt-10 rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors duration-300">
          <div>
            <p className="font-display text-xl font-semibold text-left text-[#0F242C] dark:text-[#F1F6F8]">
              {t.testimonials.bottomPromptHeading}
            </p>
            <p className="mt-1 text-sm text-left text-[#4A626D] dark:text-[#A5BBC6]">
              {t.testimonials.bottomPromptBody}
            </p>
          </div>
          <button
            type="button"
            onClick={onRequestService}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-5 py-3 text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>{t.testimonials.contactUs}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
