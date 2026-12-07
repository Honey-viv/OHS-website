import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type TouchEvent as ReactTouchEvent,
  type TransitionEvent as ReactTransitionEvent,
} from 'react';
import type { ServiceId, ServiceItem } from '../data/siteData';
import { useLanguage } from '../i18n/LanguageContext';
import {
  AUTO_SLIDE_INTERVAL_MS,
  DEFAULT_DRAG_THRESHOLD_PX,
  getLogicalSlideIndex,
  getSlideProgressPercent,
  resolveDragDirection,
} from '../utils/carousel';
import { ServiceMediaBanner } from './ServiceMediaBanner';

interface ServiceCarouselProps {
  services: ServiceItem[];
  onExploreService: (serviceId: ServiceId) => void;
  onRequestService: (serviceTitle: string) => void;
}

export function ServiceCarousel({
  services,
  onExploreService,
  onRequestService,
}: ServiceCarouselProps) {
  const { t } = useLanguage();
  const total = services.length;

  // Cloned-bookend slides: [clone(last), slide0, slide1, ..., slideN-1, clone(first)]
  const trackSlides = useMemo(() => {
    if (total === 0) return [];
    return [services[total - 1], ...services, services[0]];
  }, [services, total]);

  // Starts at trackIndex 1 -> Service 01
  const [trackIndex, setTrackIndex] = useState(1);
  const [isTransitionEnabled, setIsTransitionEnabled] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [interactionTick, setInteractionTick] = useState(0);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    pointerType: 'mouse' | 'touch' | null;
    startX: number;
    startY: number;
    currentDeltaX: number;
    axisLocked: 'x' | 'y' | null;
  }>({
    active: false,
    pointerType: null,
    startX: 0,
    startY: 0,
    currentDeltaX: 0,
    axisLocked: null,
  });

  const activeIndex = getLogicalSlideIndex(trackIndex, total);
  const progressPercent = getSlideProgressPercent(activeIndex, total);
  const activeService = services[activeIndex] ?? services[0];

  const normalizeIfAtClone = useCallback(() => {
    if (trackIndex === total + 1) {
      setIsTransitionEnabled(false);
      setTrackIndex(1);
    } else if (trackIndex === 0) {
      setIsTransitionEnabled(false);
      setTrackIndex(total);
    }
  }, [trackIndex, total]);

  // Fallback timer to ensure silent reset from clone even when reduced-motion disables CSS transitions
  useEffect(() => {
    if (trackIndex !== 0 && trackIndex !== total + 1) {
      return;
    }
    const fallbackTimer = window.setTimeout(() => {
      normalizeIfAtClone();
    }, 760);
    return () => window.clearTimeout(fallbackTimer);
  }, [trackIndex, total, normalizeIfAtClone]);

  // Re-enable GPU transition on the next animation frame after an instant clone snap
  useEffect(() => {
    if (isTransitionEnabled || isDragging) {
      return;
    }
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setIsTransitionEnabled(true);
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
    };
  }, [isTransitionEnabled, isDragging]);

  const stepTrack = useCallback(
    (delta: -1 | 1) => {
      setIsTransitionEnabled(true);
      setTrackIndex((prev) => {
        const normalized =
          prev === total + 1 ? 1 : prev === 0 ? total : prev;
        return normalized + delta;
      });
      setInteractionTick((t) => t + 1);
    },
    [total]
  );

  const goToServiceIndex = useCallback(
    (serviceIdx: number) => {
      if (serviceIdx < 0 || serviceIdx >= total) return;
      setIsTransitionEnabled(true);
      setTrackIndex(serviceIdx + 1);
      setInteractionTick((t) => t + 1);
    },
    [total]
  );

  // Auto-slide right-to-left every 4.5s; pause on hover, active drag, or reduced motion
  useEffect(() => {
    if (total <= 1 || isHovered || isDragging) {
      return;
    }
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      setIsTransitionEnabled(true);
      setTrackIndex((prev) => {
        const normalized =
          prev === total + 1 ? 1 : prev === 0 ? total : prev;
        return normalized + 1;
      });
    }, AUTO_SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [total, isHovered, isDragging, interactionTick]);

  const clampDragOffset = useCallback((rawDeltaX: number) => {
    const width = viewportRef.current?.clientWidth || 896;
    const maxOffset = width * 0.88;
    return Math.max(-maxOffset, Math.min(maxOffset, rawDeltaX));
  }, []);

  const finishDrag = useCallback(() => {
    const state = dragStateRef.current;
    if (!state.active) return;

    const finalDeltaX = state.currentDeltaX;
    const shouldResolve =
      state.pointerType === 'mouse' || state.axisLocked === 'x';

    dragStateRef.current = {
      active: false,
      pointerType: null,
      startX: 0,
      startY: 0,
      currentDeltaX: 0,
      axisLocked: null,
    };

    setIsDragging(false);
    setDragOffsetPx(0);
    setIsTransitionEnabled(true);

    if (!shouldResolve) {
      return;
    }

    const direction = resolveDragDirection(
      finalDeltaX,
      DEFAULT_DRAG_THRESHOLD_PX
    );
    if (direction !== 0) {
      stepTrack(direction);
    }
  }, [stepTrack]);

  // Global mouse listeners while mouse-dragging so releasing outside viewport snaps cleanly
  useEffect(() => {
    if (!isDragging || dragStateRef.current.pointerType !== 'mouse') {
      return;
    }

    const handleWindowMouseMove = (e: MouseEvent) => {
      const state = dragStateRef.current;
      if (!state.active || state.pointerType !== 'mouse') return;
      const deltaX = clampDragOffset(e.clientX - state.startX);
      state.currentDeltaX = deltaX;
      setDragOffsetPx(deltaX);
    };

    const handleWindowMouseUp = () => {
      finishDrag();
    };

    window.addEventListener('mousemove', handleWindowMouseMove);
    window.addEventListener('mouseup', handleWindowMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleWindowMouseMove);
      window.removeEventListener('mouseup', handleWindowMouseUp);
    };
  }, [isDragging, clampDragOffset, finishDrag]);

  const handleMouseDown = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button, a')) return;

    // Normalize quietly if user grabs mid-clone-wrap
    if (trackIndex === total + 1) {
      setIsTransitionEnabled(false);
      setTrackIndex(1);
    } else if (trackIndex === 0) {
      setIsTransitionEnabled(false);
      setTrackIndex(total);
    }

    dragStateRef.current = {
      active: true,
      pointerType: 'mouse',
      startX: e.clientX,
      startY: e.clientY,
      currentDeltaX: 0,
      axisLocked: 'x',
    };
    setIsTransitionEnabled(false);
    setIsDragging(true);
    setDragOffsetPx(0);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (dragStateRef.current.active && dragStateRef.current.pointerType === 'mouse') {
      finishDrag();
    }
  };

  const handleTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    if ((e.target as HTMLElement).closest('button, a')) return;

    if (trackIndex === total + 1) {
      setIsTransitionEnabled(false);
      setTrackIndex(1);
    } else if (trackIndex === 0) {
      setIsTransitionEnabled(false);
      setTrackIndex(total);
    }

    const touch = e.touches[0];
    dragStateRef.current = {
      active: true,
      pointerType: 'touch',
      startX: touch.clientX,
      startY: touch.clientY,
      currentDeltaX: 0,
      axisLocked: null,
    };
  };

  const handleTouchMove = (e: ReactTouchEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state.active || state.pointerType !== 'touch' || e.touches.length !== 1) {
      return;
    }

    const touch = e.touches[0];
    const dx = touch.clientX - state.startX;
    const dy = touch.clientY - state.startY;

    if (state.axisLocked === null) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) {
        return;
      }
      if (Math.abs(dx) >= Math.abs(dy)) {
        state.axisLocked = 'x';
        setIsTransitionEnabled(false);
        setIsDragging(true);
      } else {
        state.axisLocked = 'y';
        return;
      }
    }

    if (state.axisLocked === 'x') {
      const clamped = clampDragOffset(dx);
      state.currentDeltaX = clamped;
      setDragOffsetPx(clamped);
    }
  };

  const handleTouchEnd = () => {
    finishDrag();
  };

  const handleTransitionEnd = (e: ReactTransitionEvent<HTMLDivElement>) => {
    if (e.target !== trackRef.current || e.propertyName !== 'transform') {
      return;
    }
    normalizeIfAtClone();
  };

  if (total === 0) {
    return null;
  }

  return (
    <div
      className="mt-8 max-w-4xl mx-auto"
      role="region"
      aria-roledescription="carousel"
      aria-label={t.home.carouselRegionAria}
      data-testid="service-carousel"
      data-active-index={activeIndex}
      data-active-service={activeService?.id}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Single-Card Viewport with Bidirectional Mouse Drag & Touch Swipe */}
      <div
        ref={viewportRef}
        data-testid="service-carousel-viewport"
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        className={`relative w-full overflow-hidden rounded-2xl select-none touch-pan-y ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <div
          ref={trackRef}
          onTransitionEnd={handleTransitionEnd}
          style={{
            transform: `translate3d(calc(-${trackIndex * 100}% + ${dragOffsetPx}px), 0, 0)`,
          }}
          className={`flex w-full will-change-transform ${
            isTransitionEnabled && !isDragging
              ? 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
              : 'transition-none'
          }`}
        >
          {trackSlides.map((service, slidePos) => {
            const isClone = slidePos === 0 || slidePos === trackSlides.length - 1;
            const isActiveSlide = slidePos === trackIndex;
            return (
              <div
                key={`${service.id}-${slidePos}`}
                aria-hidden={isClone || !isActiveSlide}
                className="w-full shrink-0 px-0.5 py-0.5"
              >
                <article className="group w-full rounded-2xl border border-[#DDE6EA] dark:border-[#1E343D] bg-white dark:bg-[#112026] grid grid-cols-1 md:grid-cols-2 items-stretch overflow-hidden shadow-xs hover:border-[#166880]/55 dark:hover:border-[#2C94B0]/55 transition-colors duration-300">
                  {/* Left: Animated Service Graphic */}
                  <div className="pointer-events-none">
                    <ServiceMediaBanner
                      serviceId={service.id}
                      gifPath={service.gifPath}
                      gifAlt={service.gifAlt}
                      layout="horizontal"
                    />
                  </div>

                  {/* Right: Service Details & Action Controls */}
                  <div className="p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#4A626D] dark:text-[#9AB1BC]">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-mono font-semibold text-[#F27D16] tabular-nums">
                            {service.number}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{service.categoryMeta}</span>
                        </div>
                        <span className="font-mono text-[11px] font-semibold text-[#166880] dark:text-[#6CC4DC] tabular-nums shrink-0">
                          {service.number} / 0{total}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl sm:text-[1.7rem] font-semibold leading-snug text-[#0F242C] dark:text-[#F1F6F8]">
                        {service.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A626D] dark:text-[#A5BBC6]">
                        {service.summary}
                      </p>

                      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#0D5C75] dark:text-[#7CD0E6]">
                        {service.subItems.map((sub) => (
                          <li key={sub} className="inline-flex items-center gap-1.5">
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-[#F27D16] shrink-0"
                            />
                            <span>{sub}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#DDE6EA] dark:border-[#1E343D] flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        tabIndex={isClone || !isActiveSlide ? -1 : 0}
                        onClick={() => onExploreService(service.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#166880] hover:bg-[#0D5C75] px-4 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#166880] dark:focus-visible:ring-offset-[#112026]"
                      >
                        <span>{t.home.carouselExploreDetails}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        tabIndex={isClone || !isActiveSlide ? -1 : 0}
                        onClick={() => onRequestService(service.id)}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-[#0D5C75] dark:text-[#6CC4DC] hover:text-[#F27D16] dark:hover:text-[#F27D16] transition-colors whitespace-nowrap px-2 py-1.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D16]"
                      >
                        <span>{t.home.carouselRequestWork}</span>
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {/* Smooth Progress Line Indicator */}
      <div className="mt-5">
        <div
          className="h-1 w-full bg-slate-700/40 dark:bg-white/10 rounded-full overflow-hidden"
          role="progressbar"
          aria-label={t.home.carouselProgressAria}
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={activeIndex + 1}
        >
          <div
            data-testid="service-slider-progress-bar"
            style={{ width: `${progressPercent}%` }}
            className="h-full rounded-full bg-[#F27D16] transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />
        </div>

        {/* Clickable 01–05 Step Indicators + Previous / Next Buttons on One Clean Row */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="flex items-center gap-1.5 sm:gap-2"
              role="tablist"
              aria-label={t.home.carouselTablistAria}
            >
              {services.map((service, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    title={service.title}
                    aria-label={t.home.carouselShowServiceAria(
                      service.number,
                      service.title
                    )}
                    onClick={() => goToServiceIndex(idx)}
                    className={`inline-flex h-9 min-w-[2.4rem] items-center justify-center rounded-lg px-2.5 font-mono text-xs font-semibold tabular-nums transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D16] ${
                      isSelected
                        ? 'bg-[#0D5C75] dark:bg-[#166880] text-white shadow-xs ring-1 ring-[#F27D16]'
                        : 'border border-[#DDE6EA] dark:border-[#243E49] bg-white dark:bg-[#112026] text-[#4A626D] dark:text-[#9AB1BC] hover:border-[#166880] hover:text-[#0D5C75] dark:hover:text-white'
                    }`}
                  >
                    <span
                      className={
                        isSelected ? 'text-[#F27D16]' : 'text-current'
                      }
                    >
                      {service.number}
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="hidden sm:inline-block text-xs font-medium text-[#4A626D] dark:text-[#9AB1BC] truncate">
              {activeService?.title}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => stepTrack(-1)}
              aria-label={t.home.carouselPrevAria}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DDE6EA] dark:border-[#243E49] bg-white dark:bg-[#112026] text-[#0F242C] dark:text-[#F1F6F8] hover:border-[#F27D16] hover:text-[#F27D16] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D16]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => stepTrack(1)}
              aria-label={t.home.carouselNextAria}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DDE6EA] dark:border-[#243E49] bg-white dark:bg-[#112026] text-[#0F242C] dark:text-[#F1F6F8] hover:border-[#F27D16] hover:text-[#F27D16] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D16]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
