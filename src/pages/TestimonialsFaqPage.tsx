import { ArrowRight, CheckCircle2, ChevronDown, Send, Star } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { useAuth } from '../context/AuthContext';
import {
  getLocalizedFaqs,
  getLocalizedServices,
  getLocalizedTestimonials,
} from '../i18n/contentTranslations';
import { useLanguage } from '../i18n/LanguageContext';
import {
  fetchApprovedReviews,
  fetchMyReviews,
  submitCustomerReview,
  type CustomerReview,
} from '../utils/auth';

interface TestimonialsFaqPageProps {
  onRequestService: () => void;
}

export function TestimonialsFaqPage({
  onRequestService,
}: TestimonialsFaqPageProps) {
  const { language, t } = useLanguage();
  const { user, requireAuthForAction, showToast } = useAuth();
  const testimonials = getLocalizedTestimonials(language);
  const faqItems = getLocalizedFaqs(language);
  const services = getLocalizedServices(language);

  const [openFaqId, setOpenFaqId] = useState<string | null>(faqItems[0].id);
  const [approvedReviews, setApprovedReviews] = useState<CustomerReview[]>([]);
  const [myReviews, setMyReviews] = useState<CustomerReview[]>([]);

  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [serviceTag, setServiceTag] = useState(services[0]?.title || 'Online Portal Service');
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    void fetchApprovedReviews().then((list) => {
      if (!cancelled) {
        setApprovedReviews(list);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!user) {
      setMyReviews([]);
      return;
    }
    if (!name.trim()) {
      setName(user.username || user.displayName || '');
    }
    let cancelled = false;
    void fetchMyReviews().then((list) => {
      if (!cancelled) {
        setMyReviews(list);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [user, name]);

  useEffect(() => {
    if (services.length > 0 && !services.some((s) => s.title === serviceTag)) {
      setServiceTag(services[0].title);
    }
  }, [services, serviceTag]);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const handleReviewSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (submitting) return;

    setFormError(null);
    setFormSuccess(null);

    if (name.trim().length < 2) {
      setFormError('Please enter your name (at least 2 characters).');
      return;
    }
    if (quote.trim().length < 10) {
      setFormError('Please write a brief review (at least 10 characters).');
      return;
    }

    const submitAction = async () => {
      setSubmitting(true);
      setFormError(null);
      try {
        const created = await submitCustomerReview({
          name: name.trim(),
          role: role.trim(),
          serviceTag,
          rating,
          quote: quote.trim(),
        });
        setMyReviews((prev) => [created, ...prev]);
        setQuote('');
        setRole('');
        setRating(5);
        setFormSuccess(t.testimonials.submittedSuccess);
        showToast(t.testimonials.submittedSuccess);
      } catch (error) {
        setFormError(
          error instanceof Error ? error.message : 'Failed to submit review.'
        );
      } finally {
        setSubmitting(false);
      }
    };

    requireAuthForAction(() => {
      void submitAction();
    });
  };

  const combinedReviews = [
    ...approvedReviews,
    ...testimonials.map((item) => ({
      id: item.id,
      name: item.name,
      role: item.role,
      serviceTag: item.serviceTag,
      rating: item.rating,
      quote: item.quote,
    })),
  ];

  const pendingMyReviews = myReviews.filter((item) => item.status === 'pending');

  return (
    <div className="space-y-16 pb-20">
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
          {combinedReviews.map((review, idx) => (
            <ScrollReveal key={review.id} index={idx} className="h-full">
              <article className="h-full rounded-xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:border-[#166880]/50 dark:hover:border-[#2C94B0]/50">
                <div>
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

        <div className="mt-10 rounded-2xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] p-6 sm:p-8 transition-colors duration-300">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-left text-[#9E747E] dark:text-[#D6AEB6]">
              {t.testimonials.shareEyebrow}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
              {t.testimonials.shareHeading}
            </h2>
            <p className="mt-1.5 text-sm text-[#4A626D] dark:text-[#9AB1BC]">
              {t.testimonials.shareIntro}
            </p>
          </div>

          <form onSubmit={handleReviewSubmit} noValidate className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="review-name"
                  className="block text-sm font-semibold text-[#0F242C] dark:text-[#F1F6F8]"
                >
                  {t.testimonials.nameLabel}
                </label>
                <input
                  id="review-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.testimonials.namePlaceholder}
                  className="mt-1.5 w-full rounded-lg border border-[#CBD8DE] dark:border-[#284552] bg-white dark:bg-[#0B1519] px-3.5 py-2.5 text-sm text-[#0F242C] dark:text-[#F1F6F8] placeholder:text-[#7A929D] focus:border-[#166880] focus:outline-none focus:ring-2 focus:ring-[#166880]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="review-role"
                  className="block text-sm font-semibold text-[#0F242C] dark:text-[#F1F6F8]"
                >
                  {t.testimonials.roleLabel}
                </label>
                <input
                  id="review-role"
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder={t.testimonials.rolePlaceholder}
                  className="mt-1.5 w-full rounded-lg border border-[#CBD8DE] dark:border-[#284552] bg-white dark:bg-[#0B1519] px-3.5 py-2.5 text-sm text-[#0F242C] dark:text-[#F1F6F8] placeholder:text-[#7A929D] focus:border-[#166880] focus:outline-none focus:ring-2 focus:ring-[#166880]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="review-service"
                  className="block text-sm font-semibold text-[#0F242C] dark:text-[#F1F6F8]"
                >
                  {t.testimonials.serviceLabel}
                </label>
                <select
                  id="review-service"
                  value={serviceTag}
                  onChange={(e) => setServiceTag(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#CBD8DE] dark:border-[#284552] bg-white dark:bg-[#0B1519] px-3.5 py-2.5 text-sm text-[#0F242C] dark:text-[#F1F6F8] focus:border-[#166880] focus:outline-none focus:ring-2 focus:ring-[#166880]/20"
                >
                  {services.map((service) => (
                    <option key={service.id} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <span className="block text-sm font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                {t.testimonials.ratingLabel}
              </span>
              <div className="mt-1.5 inline-flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRating(value)}
                    aria-label={t.testimonials.starsAria(value)}
                    className="rounded-md p-1 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D16]"
                  >
                    <Star
                      className={`h-5 w-5 ${
                        value <= rating
                          ? 'fill-[#F27D16] text-[#F27D16]'
                          : 'text-[#CBD8DE] dark:text-[#334E5B]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="review-quote"
                className="block text-sm font-semibold text-[#0F242C] dark:text-[#F1F6F8]"
              >
                {t.testimonials.quoteLabel}
              </label>
              <textarea
                id="review-quote"
                rows={3}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder={t.testimonials.quotePlaceholder}
                className="mt-1.5 w-full rounded-lg border border-[#CBD8DE] dark:border-[#284552] bg-white dark:bg-[#0B1519] px-3.5 py-2.5 text-sm text-[#0F242C] dark:text-[#F1F6F8] placeholder:text-[#7A929D] focus:border-[#166880] focus:outline-none focus:ring-2 focus:ring-[#166880]/20"
              />
            </div>

            {formError && (
              <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                {formError}
              </p>
            )}

            {formSuccess && (
              <p
                role="status"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{formSuccess}</span>
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F27D16] hover:bg-[#D96B0B] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>
                {submitting ? t.testimonials.submittingButton : t.testimonials.submitButton}
              </span>
            </button>
          </form>

          {pendingMyReviews.length > 0 && (
            <div className="mt-6 pt-5 border-t border-[#DDE6EA] dark:border-[#1E343D] space-y-3">
              {pendingMyReviews.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#F27D16]/30 bg-[#F8FAFB] dark:bg-[#0B1519] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#0F242C] dark:text-[#F1F6F8]">
                      “{item.quote}”
                    </p>
                    <p className="mt-1 text-xs text-[#4A626D] dark:text-[#9AB1BC]">
                      {item.serviceTag} · {item.rating}/5
                    </p>
                  </div>
                  <span className="inline-flex items-center self-start sm:self-center rounded-full border border-[#F27D16]/30 bg-[#F27D16]/12 px-2.5 py-0.5 text-xs font-semibold text-[#C25E07] dark:text-[#FDBA74] whitespace-nowrap">
                    {t.testimonials.pendingBadge}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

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
